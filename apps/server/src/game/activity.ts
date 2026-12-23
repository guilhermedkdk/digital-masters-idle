import { randomUUID } from 'node:crypto'
import type { AccountEvent, ActivityPage, HuntTotal, HuntView } from '@dmi/protocol'
import { and, desc, eq, inArray, lt, ne, sql } from 'drizzle-orm'
import type { Database } from '../db/client'
import { accounts, activity } from '../db/schema'

const MINUTE = 60_000
const DAY = 86_400_000
const WRITE_EVERY_MS = MINUTE
/** A stretch of battles on one map stays one row for this long. */
export const STRETCH_MS = 60 * MINUTE
/** How long the history goes back; the end of a Hunt stays for good, for its totals. */
export const HISTORY_MS = 30 * DAY
const PRUNE_EVERY_MS = 60 * MINUTE
// What an account can add between two writes; past it a flood of requests stops filling the table.
const ACCOUNT_CAP = 100
const PAGE = 50
const KIND = sql<AccountEvent['kind']>`${activity.event}->>'kind'`

type Battles = Extract<AccountEvent, { kind: 'battles' }>
type Row = { id: string; accountId: string; at: number; event: AccountEvent }

function join(stretch: Battles, next: Battles): Battles {
  const beaten = { ...stretch.beaten }
  for (const [species, count] of Object.entries(next.beaten)) {
    beaten[species] = (beaten[species] ?? 0) + count
  }
  return {
    ...stretch,
    victories: stretch.victories + next.victories,
    defeats: (stretch.defeats ?? 0) + (next.defeats ?? 0),
    beaten,
  }
}

/**
 * The accounts' history, kept out of the players' way: `record` only touches memory, and what it
 * holds goes to the database in one batch about once a minute, which no request waits for. A write
 * that fails is dropped, never the player's action; a crash loses what was not written yet.
 */
export class ActivityLog {
  private waiting = new Map<string, Row>()
  private counts = new Map<string, number>()
  // Each account's latest stretch of battles, which the next ones join.
  private stretches = new Map<string, Row & { event: Battles }>()
  private latest = 0
  private writtenAt = 0
  private prunedAt = 0
  private writing: Promise<void> = Promise.resolve()

  constructor(
    private readonly db: Database,
    private readonly onError: (error: unknown) => void,
  ) {}

  /** Notes what happened to an account; call it once the request's transaction is committed. */
  record(accountId: string, at: number, events: readonly AccountEvent[]) {
    if (events.length === 0) return
    this.latest = Math.max(this.latest, at)
    for (const event of events) {
      if (event.kind === 'battles') this.fought(accountId, at, event)
      else this.add({ id: randomUUID(), accountId, at, event })
    }
    if (this.latest - this.writtenAt >= WRITE_EVERY_MS) void this.flush()
  }

  /** Writes what is waiting; it never rejects. */
  flush(): Promise<void> {
    this.writtenAt = this.latest
    this.writing = this.writing.then(() => this.write()).catch(this.onError)
    return this.writing
  }

  /** Puts what an account just did in the database, for whoever is reading its history. */
  async flushOf(accountId: string): Promise<void> {
    for (const row of this.waiting.values()) {
      if (row.accountId === accountId) return this.flush()
    }
    return this.writing
  }

  private fought(accountId: string, at: number, event: Battles) {
    const last = this.stretches.get(accountId)
    const joins = last && last.event.map === event.map && at - last.event.from < STRETCH_MS
    const row = joins
      ? { ...last, at, event: join(last.event, event) }
      : { id: randomUUID(), accountId, at, event }
    if (this.add(row)) this.stretches.set(accountId, row)
  }

  private add(row: Row): boolean {
    if (!this.waiting.has(row.id)) {
      const count = this.counts.get(row.accountId) ?? 0
      if (count >= ACCOUNT_CAP) return false
      this.counts.set(row.accountId, count + 1)
    }
    this.waiting.set(row.id, row)
    return true
  }

  private async write() {
    const rows = [...this.waiting.values()]
    this.waiting.clear()
    this.counts.clear()
    for (const [accountId, { event }] of this.stretches) {
      if (this.latest - event.from >= STRETCH_MS) this.stretches.delete(accountId)
    }
    if (rows.length === 0) return
    await this.db.transaction(async (tx) => {
      // An account deleted meanwhile takes its rows along instead of failing everyone's.
      const alive = await tx
        .select({ id: accounts.id })
        .from(accounts)
        .where(inArray(accounts.id, [...new Set(rows.map(({ accountId }) => accountId))]))
        .for('key share')
      const ids = new Set(alive.map(({ id }) => id))
      const kept = rows.filter(({ accountId }) => ids.has(accountId))
      if (kept.length === 0) return
      await tx
        .insert(activity)
        .values(kept)
        .onConflictDoUpdate({
          target: activity.id,
          set: { at: sql`excluded.at`, event: sql`excluded.event` },
        })
    })
    if (this.latest - this.prunedAt < PRUNE_EVERY_MS) return
    this.prunedAt = this.latest
    await this.db
      .delete(activity)
      .where(and(lt(activity.at, this.latest - HISTORY_MS), ne(KIND, 'huntEnded')))
  }
}

/**
 * What an account's finished Hunts added up to. `latest` is the Hunt its game still holds: one that
 * ended before there was a history counts from its report.
 */
export async function huntTotals(
  db: Database,
  accountId: string,
  latest: HuntView | null,
): Promise<HuntTotal[]> {
  const sum = (field: 'victories' | 'chips' | 'protections') =>
    sql<number>`sum((${activity.event}->>${sql.raw(`'${field}'`)})::int)::int`
  const hunt = sql<string>`${activity.event}->>'hunt'`
  const totals = await db
    .select({
      hunt,
      runs: sql<number>`count(*)::int`,
      victories: sum('victories'),
      chips: sum('chips'),
      protections: sum('protections'),
    })
    .from(activity)
    .where(and(eq(activity.accountId, accountId), eq(KIND, 'huntEnded')))
    .groupBy(hunt)
  if (!latest?.report || totals.some((total) => total.hunt === latest.hunt)) return totals
  const { victories, rewards } = latest
  return [...totals, { hunt: latest.hunt, runs: 1, victories, ...rewards }]
}

/** A page of an account's history, newest first. */
export async function readActivity(
  db: Database,
  accountId: string,
  before: number | undefined,
): Promise<ActivityPage> {
  const rows = await db
    .select()
    .from(activity)
    .where(
      and(
        eq(activity.accountId, accountId),
        before === undefined ? undefined : lt(activity.seq, before),
      ),
    )
    .orderBy(desc(activity.seq))
    .limit(PAGE + 1)
  const shown = rows.slice(0, PAGE)
  return {
    entries: shown.map(({ id, at, event }) => ({ id, at, event })),
    older: rows.length > PAGE ? (shown.at(-1)?.seq ?? null) : null,
  }
}
