import { type AdminAccess, type InvitedView, inviteRequest } from '@dmi/protocol'
import { and, eq, inArray } from 'drizzle-orm'
import type { FastifyInstance, FastifyRequest } from 'fastify'
import { z } from 'zod'
import type { Deps } from '../app'
import { invite, listInvited, parseInvitee, uninvite } from '../auth/allowlist'
import { requireAccount } from '../auth/sessions'
import { identities } from '../db/schema'
import { HttpError } from '../http'

const entryParams = z.object({ id: z.uuid() })
// Per client address: an owner works through a list, nobody else has a reason to be here.
const LIMIT = { config: { rateLimit: { max: 60, timeWindow: 60_000 } } }

/**
 * The guest list of the alpha in the admin panel, the one part of it that exists on the hosted
 * site: open to the Discord accounts of OWNER_DISCORD_IDS, and to anyone where ADMIN_TOOLS is on.
 */
export function registerAllowlistRoutes(app: FastifyInstance, deps: Deps) {
  const { db, clock, owners, adminTools } = deps

  async function managesAllowlist(accountId: string): Promise<boolean> {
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

  async function requireOwner(request: FastifyRequest, now: number) {
    const accountId = await requireAccount(db, request, now)
    if (!(await managesAllowlist(accountId))) throw new HttpError(403, 'not-allowed')
  }

  app.get('/api/admin/access', LIMIT, async (request): Promise<AdminAccess> => {
    const accountId = await requireAccount(db, request, clock())
    return { tools: adminTools, allowlist: await managesAllowlist(accountId) }
  })

  app.get('/api/admin/allowlist', LIMIT, async (request): Promise<InvitedView[]> => {
    await requireOwner(request, clock())
    return listInvited(db)
  })

  app.post('/api/admin/allowlist', LIMIT, async (request): Promise<InvitedView[]> => {
    const now = clock()
    await requireOwner(request, now)
    const { who, note } = inviteRequest.parse(request.body)
    const invitee = parseInvitee(who)
    if (!invitee) throw new HttpError(400, 'invalid-invitee')
    if (!(await invite(db, invitee, note || null, now))) {
      throw new HttpError(409, 'already-invited')
    }
    return listInvited(db)
  })

  app.delete('/api/admin/allowlist/:id', LIMIT, async (request): Promise<InvitedView[]> => {
    await requireOwner(request, clock())
    const { id } = entryParams.parse(request.params)
    if (!(await uninvite(db, id))) throw new HttpError(404, 'not-invited')
    return listInvited(db)
  })
}
