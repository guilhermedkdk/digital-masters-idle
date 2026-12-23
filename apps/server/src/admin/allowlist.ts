import { type AdminAccess, type InvitedView, inviteNoteRequest, inviteRequest } from '@dmi/protocol'
import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import type { Deps } from '../app'
import { invite, listInvited, parseInvitee, setNote, uninvite } from '../auth/allowlist'
import { requireAccount } from '../auth/sessions'
import { HttpError } from '../http'
import { isOwner, OWNER_LIMIT, requireOwner } from './access'

const entryParams = z.object({ id: z.uuid() })

/** The guest list of the alpha in the admin panel, for its owners. */
export function registerAllowlistRoutes(app: FastifyInstance, deps: Deps) {
  const { db, clock, adminTools } = deps

  app.get('/api/admin/access', OWNER_LIMIT, async (request): Promise<AdminAccess> => {
    const accountId = await requireAccount(db, request, clock())
    return { tools: adminTools, allowlist: await isOwner(deps, accountId) }
  })

  app.get('/api/admin/allowlist', OWNER_LIMIT, async (request): Promise<InvitedView[]> => {
    await requireOwner(deps, request, clock())
    return listInvited(db)
  })

  app.post('/api/admin/allowlist', OWNER_LIMIT, async (request): Promise<InvitedView[]> => {
    const now = clock()
    await requireOwner(deps, request, now)
    const { who, note } = inviteRequest.parse(request.body)
    const invitee = parseInvitee(who)
    if (!invitee) throw new HttpError(400, 'invalid-invitee')
    if (!(await invite(db, invitee, note || null, now))) {
      throw new HttpError(409, 'already-invited')
    }
    return listInvited(db)
  })

  app.put('/api/admin/allowlist/:id/note', OWNER_LIMIT, async (request): Promise<InvitedView[]> => {
    await requireOwner(deps, request, clock())
    const { id } = entryParams.parse(request.params)
    const { note } = inviteNoteRequest.parse(request.body)
    if (!(await setNote(db, id, note || null))) throw new HttpError(404, 'not-invited')
    return listInvited(db)
  })

  app.delete('/api/admin/allowlist/:id', OWNER_LIMIT, async (request): Promise<InvitedView[]> => {
    await requireOwner(deps, request, clock())
    const { id } = entryParams.parse(request.params)
    if (!(await uninvite(db, id))) throw new HttpError(404, 'not-invited')
    return listInvited(db)
  })
}
