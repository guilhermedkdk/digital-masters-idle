import { type ActivityPage, activityQuery, type PlayerView } from '@dmi/protocol'
import { eq } from 'drizzle-orm'
import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import type { Deps } from '../app'
import { accounts } from '../db/schema'
import { type ActivityLog, huntTotals, readActivity } from '../game/activity'
import { NOTHING_NEW, readState } from '../game/state'
import { HttpError } from '../http'
import { OWNER_LIMIT, requireOwner } from './access'

const playerParams = z.object({ id: z.uuid() })

/** The players' accounts and their history in the admin panel, for the owners of the alpha. */
export function registerPlayerRoutes(app: FastifyInstance, deps: Deps, activity: ActivityLog) {
  const { db, clock, world } = deps

  // Never settles: a settlement would count as the player's own visit, putting their farm online
  // and closing their Hunt. The read-only snapshot takes no lock and lets nothing here write.
  app.get('/api/admin/players/:id', OWNER_LIMIT, async (request): Promise<PlayerView> => {
    const now = clock()
    await requireOwner(deps, request, now)
    const { id } = playerParams.parse(request.params)
    // A Hunt that just ended counts at once.
    await activity.flushOf(id)
    return db.transaction(
      async (tx) => {
        const [account] = await tx.select().from(accounts).where(eq(accounts.id, id))
        if (!account) throw new HttpError(404, 'account-not-found')
        const state = await readState(tx, id, now, world, NOTHING_NEW)
        return {
          id,
          createdAt: account.createdAt.getTime(),
          lastSeenAt: account.lastSeenAt,
          starterGroup: account.starterGroup,
          state,
          hunts: await huntTotals(tx, id, state.hunt),
        }
      },
      { isolationLevel: 'repeatable read', accessMode: 'read only' },
    )
  })

  app.get(
    '/api/admin/players/:id/activity',
    OWNER_LIMIT,
    async (request): Promise<ActivityPage> => {
      await requireOwner(deps, request, clock())
      const { id } = playerParams.parse(request.params)
      const { before } = activityQuery.parse(request.query)
      // The first page shows what just happened, still in memory.
      if (before === undefined) await activity.flushOf(id)
      return readActivity(db, id, before)
    },
  )
}
