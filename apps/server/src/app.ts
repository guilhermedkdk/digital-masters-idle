import type { World } from '@dmi/game'
import cookie from '@fastify/cookie'
import rateLimit from '@fastify/rate-limit'
import Fastify, { type FastifyServerOptions } from 'fastify'
import { registerAllowlistRoutes } from './admin/allowlist'
import { registerPlayerRoutes } from './admin/players'
import { registerAdminRoutes } from './admin/routes'
import type { OAuthProviders } from './auth/oauth'
import { registerAuthRoutes } from './auth/routes'
import type { Database } from './db/client'
import { ActivityLog } from './game/activity'
import { registerGameRoutes } from './game/routes'
import { HttpError, registerErrorHandler, registerOriginCheck } from './http'
import { registerSite } from './site'

/** Everything the app talks to, so tests can hand in PGlite, a fake Discord and their own clock. */
export interface Deps {
  db: Database
  oauth: OAuthProviders
  clock: () => number
  world: World
  secureCookies: boolean
  devLogin: boolean
  guestLogin: boolean
  adminTools: boolean
  /** The Discord user ids that manage the guest list. */
  owners: readonly string[]
}

/** Builds the HTTP app without listening, so tests drive it through `inject`. */
export function buildApp(
  deps: Deps &
    Pick<FastifyServerOptions, 'logger' | 'trustProxy'> & {
      /** The built site's folder, served next to the API; without it a proxy in front serves the site. */
      site?: string | undefined
    },
) {
  const { logger, trustProxy, site, ...rest } = deps
  const app = Fastify({ logger: logger ?? false, trustProxy: trustProxy ?? false })

  app.register(cookie)
  // Only routes that declare `config.rateLimit` are limited, per client address.
  app.register(rateLimit, {
    global: false,
    errorResponseBuilder: () => new HttpError(429, 'too-many-requests'),
  })
  registerErrorHandler(app)
  registerOriginCheck(app)
  if (site) registerSite(app, site)
  app.get('/api/health', async () => ({ status: 'ok' as const }))
  const activity = new ActivityLog(rest.db, (error) =>
    app.log.error({ err: error }, 'the accounts history was not written'),
  )
  app.addHook('onClose', () => activity.flush())
  app.register(async (scope) => {
    registerAuthRoutes(scope, rest)
    registerGameRoutes(scope, rest, activity)
    registerAllowlistRoutes(scope, rest)
    registerPlayerRoutes(scope, rest, activity)
    if (rest.adminTools) registerAdminRoutes(scope, rest, activity)
  })

  return app
}
