import type { AccountEvent, ActivityPage, GameState, InvitedView, PlayerView } from '@dmi/protocol'
import { asc, eq, ne } from 'drizzle-orm'
import { afterEach, expect, test, vi } from 'vitest'
import { accounts, activity, digimon, farms, inventory } from '../src/db/schema'
import { ActivityLog, HISTORY_MS, STRETCH_MS } from '../src/game/activity'
import { Browser, newPlayer, signInWithDiscord, startServer, type TestServer } from './harness'

const OWNER = '999999999999999999'
const MINUTE = 60_000

let server: TestServer

afterEach(async () => {
  await server.close()
})

async function start() {
  server = await startServer({ owners: [OWNER] })
  const owner = new Browser(server.app)
  await signInWithDiscord(owner, OWNER, 'dk')
  await owner.request('POST', '/api/account', {
    nickname: 'dono',
    starterGroup: 'adventure',
    tamer: 'tai',
  })
  const { browser: player, state } = await newPlayer(server, 'taichi')
  const [row] = await server.db
    .select({ id: accounts.id })
    .from(accounts)
    .where(eq(accounts.nickname, 'taichi'))
  if (!row) throw new Error('no account')
  return { owner, player, state, id: row.id }
}

// One request per step, as the open game does battle after battle.
async function play(browser: Browser, minutes: number) {
  for (let step = 0; step < minutes; step++) {
    server.advance(MINUTE)
    await browser.request('GET', '/api/me')
  }
}

async function history(owner: Browser, id: string, before?: number) {
  const query = before === undefined ? '' : `?before=${before}`
  const page = await owner.request('GET', `/api/admin/players/${id}/activity${query}`)
  expect(page.statusCode).toBe(200)
  return page.json<ActivityPage>()
}

const kinds = (page: ActivityPage) => page.entries.map(({ event }) => event.kind)

test('an owner opens the account of a guest from the list', async () => {
  const { owner, player, id } = await start()
  await player.request('POST', '/api/shop/potions', { potion: 'small', quantity: 1 })

  const list = (await owner.request('GET', '/api/admin/allowlist')).json<InvitedView[]>()
  expect(list).toMatchObject([{ account: { id, nickname: 'taichi', lastSeenAt: server.now() } }])

  const answer = await owner.request('GET', `/api/admin/players/${id}`)
  expect(answer.statusCode).toBe(200)
  const { sinceLastVisit: _, ...mine } = (await player.request('GET', '/api/me')).json<GameState>()
  expect(answer.json<PlayerView>()).toMatchObject({
    id,
    createdAt: expect.any(Number),
    lastSeenAt: server.now(),
    starterGroup: 'adventure',
    state: mine,
  })
})

test('looking at an account changes nothing in it, not even its last visit', async () => {
  const { owner, id } = await start()
  const rows = async () => ({
    account: await server.db.select().from(accounts).where(eq(accounts.id, id)),
    farm: await server.db.select().from(farms).where(eq(farms.accountId, id)),
    digimon: await server.db.select().from(digimon).where(eq(digimon.accountId, id)),
    items: await server.db.select().from(inventory).where(eq(inventory.accountId, id)),
  })
  const before = await rows()

  server.advance(3 * 60 * MINUTE)
  expect((await owner.request('GET', `/api/admin/players/${id}`)).statusCode).toBe(200)
  await history(owner, id)

  expect(await rows()).toEqual(before)
})

test('only an owner sees an account and its history', async () => {
  const { player, owner, id } = await start()
  for (const url of [`/api/admin/players/${id}`, `/api/admin/players/${id}/activity`]) {
    const refused = await player.request('GET', url)
    expect(refused.statusCode).toBe(403)
    expect(refused.json()).toEqual({ error: 'not-allowed' })
    expect((await new Browser(server.app).request('GET', url)).statusCode).toBe(401)
  }
  const nobody = '7f3c0a52-6d0b-4c57-9a43-0d6f0f0f0f0f'
  expect((await owner.request('GET', `/api/admin/players/${nobody}`)).statusCode).toBe(404)
})

test('the farm of an hour is one line of the history, with the enemies beaten', async () => {
  const { owner, player, id } = await start()
  // Strong and stocked enough to never fall, whatever the farm draws.
  await server.db.update(digimon).set({ level: 60 }).where(eq(digimon.accountId, id))
  await server.db.update(inventory).set({ quantity: 5000 }).where(eq(inventory.accountId, id))
  await play(player, 30)

  const page = await history(owner, id)
  expect(page.entries).toHaveLength(1)
  const [entry] = page.entries
  if (entry?.event.kind !== 'battles') throw new Error('expected battles')
  expect(entry).toMatchObject({ at: server.now(), event: { map: 'forest' } })
  expect(entry.event.from).toBe(server.now() - 30 * MINUTE)
  expect(entry.event.victories).toBeGreaterThan(10)
  const beaten = Object.values(entry.event.beaten).reduce((sum, count) => sum + count, 0)
  expect(beaten).toBeGreaterThanOrEqual(entry.event.victories)

  await play(player, 40)
  expect(kinds(await history(owner, id))).toEqual(['battles', 'battles'])
})

test('the defeats of an hour of farm go on its line, not one line each', async () => {
  const { owner, player, id } = await start()
  // The farm goes on by itself after each defeat (DEV-75), so a weak team falls again and again.
  await server.db.update(digimon).set({ level: 1 }).where(eq(digimon.accountId, id))
  await server.db.update(farms).set({ map: 'glacier' }).where(eq(farms.accountId, id))
  await play(player, 10)

  const page = await history(owner, id)
  expect(kinds(page)).toEqual(['battles'])
  const event = page.entries[0]?.event
  expect(event?.kind === 'battles' && event.defeats).toBeGreaterThan(2)
})

test('what the player does shows newest first, and a refused action does not', async () => {
  const { owner, player, id } = await start()
  await player.request('POST', '/api/shop/potions', { potion: 'small', quantity: 2 })
  const refused = await player.request('POST', '/api/shop/potions', {
    potion: 'ultimate',
    quantity: 1000,
  })
  expect(refused.statusCode).toBe(409)
  await player.request('PUT', '/api/tamer', { tamer: 'matt' })
  await player.request('POST', '/api/hub')
  await player.request('PUT', '/api/farm', { map: 'forest' })

  const events = (await history(owner, id)).entries.map(({ event }) => event)
  expect(events).toEqual<AccountEvent[]>([
    { kind: 'map', map: 'forest' },
    { kind: 'hub' },
    { kind: 'tamer', tamer: 'matt' },
    { kind: 'bought', potion: 'small', quantity: 2 },
  ])
})

test('a boss called and beaten shows apart from the common battles', async () => {
  const { owner, player, id } = await start()
  await server.db.update(digimon).set({ level: 50 }).where(eq(digimon.accountId, id))
  await server.db
    .update(farms)
    .set({ nextBattleAt: server.now(), bossClocks: { forest: 10 * MINUTE } })
    .where(eq(farms.accountId, id))
  expect((await player.request('POST', '/api/boss')).statusCode).toBe(200)
  await play(player, 1)

  const { entries } = await history(owner, id)
  expect(entries.filter(({ event }) => event.kind === 'boss')).toMatchObject([
    { event: { map: 'forest', won: true } },
  ])
})

test('an Altar shows when it starts and how it ends', async () => {
  const { owner, player, id } = await start()
  await server.db.update(accounts).set({ level: 15 }).where(eq(accounts.id, id))
  await server.db.update(digimon).set({ level: 60 }).where(eq(digimon.accountId, id))
  await server.db.insert(inventory).values({ accountId: id, item: 'ticket', quantity: 1 })
  const entered = await player.request('POST', '/api/hunt', { hunt: 'hr1', target: 1 })
  expect(entered.statusCode).toBe(200)
  for (let step = 0; step < 24; step++) {
    server.advance(5000)
    await player.request('GET', '/api/me')
  }

  const events = (await history(owner, id)).entries.map(({ event }) => event)
  expect(events).toMatchObject([
    { kind: 'huntEnded', hunt: 'hr1', result: 'target', victories: 1 },
    { kind: 'huntStarted', hunt: 'hr1', target: 1 },
  ])
})

test('the finished Altars add up, also past the end of the history', async () => {
  const { owner, id } = await start()
  const log = new ActivityLog(server.db, (error) => {
    throw error
  })
  const ended = (hunt: string, victories: number): AccountEvent => ({
    kind: 'huntEnded',
    hunt,
    result: 'tickets',
    victories,
    chips: victories * 2,
    protections: 1,
  })
  const totals = async () =>
    (await owner.request('GET', `/api/admin/players/${id}`)).json<PlayerView>().hunts
  expect(await totals()).toEqual([])

  const at = server.now()
  log.record(id, at, [ended('hr1', 3), { kind: 'hub' }, ended('hr1', 4), ended('hr2', 1)])
  await log.flush()
  log.record(id, at + HISTORY_MS + STRETCH_MS, [{ kind: 'hub' }])
  await log.flush()

  expect(await server.db.select().from(activity)).toHaveLength(4)
  const byHunt = (await totals()).sort((a, b) => a.hunt.localeCompare(b.hunt))
  expect(byHunt).toEqual([
    { hunt: 'hr1', runs: 2, victories: 7, chips: 14, protections: 2 },
    { hunt: 'hr2', runs: 1, victories: 1, chips: 2, protections: 1 },
  ])
})

test('coming back after a while says how long the player was away', async () => {
  const { owner, player, id } = await start()
  await play(player, 1)
  server.advance(3 * 60 * MINUTE)
  await player.request('GET', '/api/me')

  const { entries } = await history(owner, id)
  expect(entries.find(({ event }) => event.kind === 'returned')?.event).toEqual({
    kind: 'returned',
    awayMs: 3 * 60 * MINUTE,
  })
})

test('a longer history comes in pages', async () => {
  const { owner, id } = await start()
  const log = new ActivityLog(server.db, (error) => {
    throw error
  })
  for (let level = 1; level <= 60; level++) {
    log.record(id, server.now(), [{ kind: 'milestone', track: 'account', level }])
  }
  await log.flush()

  const first = await history(owner, id)
  expect(first.entries).toHaveLength(50)
  expect(first.entries[0]?.event).toMatchObject({ level: 60 })
  const second = await history(owner, id, first.older ?? undefined)
  expect(second.entries.map(({ event }) => 'level' in event && event.level)).toEqual([
    10, 9, 8, 7, 6, 5, 4, 3, 2, 1,
  ])
  expect(second.older).toBeNull()
})

test('the history is written in batches, once a minute, and not per request', async () => {
  const { id } = await start()
  const log = new ActivityLog(server.db, (error) => {
    throw error
  })
  const insert = vi.spyOn(server.db, 'transaction')
  const at = server.now()
  const event: AccountEvent = { kind: 'hub' }
  log.record(id, at, [event])
  await log.flush()
  for (let second = 1; second < 60; second++) log.record(id, at + second * 1000, [event])
  expect(insert).toHaveBeenCalledTimes(1)
  log.record(id, at + MINUTE, [event])
  await log.flush()
  expect(insert).toHaveBeenCalledTimes(2)
  insert.mockRestore()
  expect(await server.db.select().from(activity)).toHaveLength(61)
})

test('a database failure reaches the log, never the player', async () => {
  const { id } = await start()
  const failures: unknown[] = []
  const log = new ActivityLog(server.db, (error) => failures.push(error))
  const broken = vi.spyOn(server.db, 'transaction').mockRejectedValueOnce(new Error('down'))
  log.record(id, server.now(), [{ kind: 'hub' }])
  await log.flush()
  broken.mockRestore()
  expect(failures).toHaveLength(1)

  log.record(id, server.now(), [{ kind: 'hub' }])
  await log.flush()
  expect(await server.db.select().from(activity)).toHaveLength(1)
})

test('a deleted account takes its history along and does not hold back the others', async () => {
  const { player, id } = await start()
  const [other] = await server.db
    .select({ id: accounts.id })
    .from(accounts)
    .where(ne(accounts.id, id))
  if (!other) throw new Error('no other account')
  const log = new ActivityLog(server.db, (error) => {
    throw error
  })
  log.record(id, server.now(), [{ kind: 'hub' }])
  await log.flush()
  log.record(id, server.now(), [{ kind: 'hub' }])
  log.record(other.id, server.now(), [{ kind: 'hub' }])
  await player.request('DELETE', '/api/account', { nickname: 'taichi' })
  await log.flush()

  const rows = await server.db.select().from(activity)
  expect(rows.map(({ accountId }) => accountId)).toEqual([other.id])
})

test('a flood from one account is capped, and old lines leave', async () => {
  const { id } = await start()
  const log = new ActivityLog(server.db, (error) => {
    throw error
  })
  const at = server.now()
  log.record(id, at, [{ kind: 'hub' }])
  await log.flush()
  log.record(id, at, new Array(500).fill({ kind: 'hub' }))
  await log.flush()
  expect(await server.db.select().from(activity)).toHaveLength(101)

  log.record(id, at + HISTORY_MS + STRETCH_MS, [{ kind: 'hub' }])
  await log.flush()
  const left = await server.db.select().from(activity).orderBy(asc(activity.seq))
  expect(left.map((row) => row.at)).toEqual([at + HISTORY_MS + STRETCH_MS])
})
