import type { InvitedView } from '@dmi/protocol'
import { and, asc, eq, inArray, isNull, or } from 'drizzle-orm'
import type { Database } from '../db/client'
import { accounts, allowlist, identities, pendingSignups, sessions } from '../db/schema'
import type { OAuthUser } from './oauth'

/** Who an invite names: a Discord user id, or a handle still waiting for its first sign-in. */
export type Invitee = { kind: 'id'; discordId: string } | { kind: 'handle'; username: string }

// A Discord user id is a snowflake: 17 to 20 digits.
const DISCORD_ID = /^\d{17,20}$/
// A Discord handle: 2 to 32 of a-z, 0-9, "_" and ".".
const HANDLE = /^[a-z0-9_.]{2,32}$/

/**
 * Reads what the owner typed: a user id, or a handle in any case, with or without the "@". Digits
 * alone are an id; a handle made only of digits needs the "@".
 */
export function parseInvitee(text: string): Invitee | null {
  const typed = text.trim()
  if (DISCORD_ID.test(typed)) return { kind: 'id', discordId: typed }
  const username = typed.replace(/^@/, '').toLowerCase()
  return HANDLE.test(username) ? { kind: 'handle', username } : null
}

function rowOf(invitee: Invitee) {
  return invitee.kind === 'id'
    ? eq(allowlist.discordId, invitee.discordId)
    : eq(allowlist.username, invitee.username)
}

/** Puts someone on the list; false when the list already has them. */
export async function invite(
  db: Database,
  invitee: Invitee,
  note: string | null,
  now: number,
): Promise<boolean> {
  const [known] = await db.select({ id: allowlist.id }).from(allowlist).where(rowOf(invitee))
  if (known) return false
  await db.insert(allowlist).values({
    ...(invitee.kind === 'id' ? { discordId: invitee.discordId } : { username: invitee.username }),
    note,
    createdAt: new Date(now),
  })
  return true
}

/**
 * Takes entries off the list and signs their Discord users out: the account stays, and a new
 * invite brings the player back to it.
 */
async function remove(db: Database, where: ReturnType<typeof rowOf>): Promise<boolean> {
  const removed = await db
    .delete(allowlist)
    .where(where)
    .returning({ discordId: allowlist.discordId })
  const ids = removed.flatMap(({ discordId }) => (discordId ? [discordId] : []))
  if (ids.length > 0) {
    const theirs = and(eq(identities.provider, 'discord'), inArray(identities.providerUserId, ids))
    await db
      .delete(sessions)
      .where(
        inArray(
          sessions.accountId,
          db.select({ id: identities.accountId }).from(identities).where(theirs),
        ),
      )
    await db
      .delete(pendingSignups)
      .where(
        and(eq(pendingSignups.provider, 'discord'), inArray(pendingSignups.providerUserId, ids)),
      )
  }
  return removed.length > 0
}

/** Removes one entry by its id on the list; false when there is none. */
export function uninvite(db: Database, id: string): Promise<boolean> {
  return remove(db, eq(allowlist.id, id))
}

/** Rewrites an entry's note, null for none; false when there is no such entry. */
export async function setNote(db: Database, id: string, note: string | null): Promise<boolean> {
  const changed = await db
    .update(allowlist)
    .set({ note })
    .where(eq(allowlist.id, id))
    .returning({ id: allowlist.id })
  return changed.length > 0
}

/**
 * Whether this Discord user may sign in. A match by handle binds the entry to the user id, and a
 * bound entry follows the user's current handle, so the list reads as Discord shows them.
 */
export async function admit(
  db: Database,
  user: OAuthUser,
  owners: readonly string[],
): Promise<boolean> {
  const username = user.name?.toLowerCase() ?? null
  const byHandle = username
    ? and(eq(allowlist.username, username), isNull(allowlist.discordId))
    : undefined
  const rows = await db
    .select()
    .from(allowlist)
    .where(or(eq(allowlist.discordId, user.id), byHandle))
  const bound = rows.find(({ discordId }) => discordId === user.id)
  const waiting = rows.find(({ discordId }) => discordId === null)

  if (bound) {
    // Invited both by id and by handle: one entry is enough.
    if (waiting) await db.delete(allowlist).where(eq(allowlist.id, waiting.id))
    if (username && bound.username !== username) {
      await db.update(allowlist).set({ username }).where(eq(allowlist.id, bound.id))
    }
    return true
  }
  if (waiting) {
    await db.update(allowlist).set({ discordId: user.id }).where(eq(allowlist.id, waiting.id))
    return true
  }
  return owners.includes(user.id)
}

/** The list in the order people were invited, each with the account they made. */
export async function listInvited(db: Database): Promise<InvitedView[]> {
  const rows = await db
    .select({
      id: allowlist.id,
      username: allowlist.username,
      discordId: allowlist.discordId,
      note: allowlist.note,
      account: {
        id: accounts.id,
        nickname: accounts.nickname,
        lastSeenAt: accounts.lastSeenAt,
        portrait: accounts.portrait,
        activeTamer: accounts.activeTamer,
      },
    })
    .from(allowlist)
    .leftJoin(
      identities,
      and(eq(identities.provider, 'discord'), eq(identities.providerUserId, allowlist.discordId)),
    )
    .leftJoin(accounts, eq(accounts.id, identities.accountId))
    .orderBy(asc(allowlist.createdAt), asc(allowlist.id))
  return rows.map(({ account, ...entry }) => {
    if (!account) return { ...entry, account }
    const { activeTamer, portrait, ...rest } = account
    return {
      ...entry,
      account: { ...rest, portrait: portrait ?? { kind: 'tamer', id: activeTamer } },
    }
  })
}

export const ALLOWLIST_USAGE =
  'usage: allowlist add <@handle | discord-id> [note...] | allowlist remove <@handle | discord-id> | allowlist list'

const nameOf = (invitee: Invitee) =>
  invitee.kind === 'id' ? invitee.discordId : `@${invitee.username}`

/** Runs one allowlist command from the command line and returns what to print. */
export async function runAllowlist(db: Database, args: string[], now: number): Promise<string> {
  const [verb, who, ...note] = args
  if (verb === 'list' && who === undefined) {
    const rows = await listInvited(db)
    if (rows.length === 0) return 'nobody is invited'
    return rows
      .map((row) =>
        [row.username ? `@${row.username}` : null, row.discordId, row.note]
          .filter((part) => part)
          .join('  '),
      )
      .join('\n')
  }
  const invitee = who === undefined ? null : parseInvitee(who)
  if (!invitee) throw new Error(ALLOWLIST_USAGE)
  if (verb === 'add') {
    const added = await invite(db, invitee, note.join(' ') || null, now)
    return added ? `invited ${nameOf(invitee)}` : `${nameOf(invitee)} was already invited`
  }
  if (verb === 'remove' && note.length === 0) {
    const removed = await remove(db, rowOf(invitee))
    return removed ? `removed ${nameOf(invitee)}` : `${nameOf(invitee)} was not invited`
  }
  throw new Error(ALLOWLIST_USAGE)
}
