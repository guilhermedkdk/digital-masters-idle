import { and, eq, inArray } from 'drizzle-orm'
import type { FastifyRequest } from 'fastify'
import type { Deps } from '../app'
import { requireAccount } from '../auth/sessions'
import { identities } from '../db/schema'
import { HttpError } from '../http'

/** Per client address: an owner works through a list, nobody else has a reason to be here. */
export const OWNER_LIMIT = { config: { rateLimit: { max: 60, timeWindow: 60_000 } } }

/**
 * Whether the account runs the alpha, with its guest list and the players' accounts: the Discord
 * accounts of OWNER_DISCORD_IDS, and anyone where ADMIN_TOOLS is on.
 */
export async function isOwner(deps: Deps, accountId: string): Promise<boolean> {
  const { db, owners, adminTools } = deps
  if (adminTools) return true
  if (owners.length === 0) return false
  const [owner] = await db
    .select({ accountId: identities.accountId })
    .from(identities)
    .where(
      and(
        eq(identities.accountId, accountId),
        eq(identities.provider, 'discord'),
        inArray(identities.providerUserId, [...owners]),
      ),
    )
  return owner !== undefined
}

/** Refuses a request that does not come from an owner of the alpha. */
export async function requireOwner(deps: Deps, request: FastifyRequest, now: number) {
  const accountId = await requireAccount(deps.db, request, now)
  if (!(await isOwner(deps, accountId))) throw new HttpError(403, 'not-allowed')
}
