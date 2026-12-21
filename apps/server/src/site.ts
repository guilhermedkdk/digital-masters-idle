import { relative, sep } from 'node:path'
import fastifyStatic from '@fastify/static'
import type { FastifyInstance } from 'fastify'

// The same headers as apps/web/security-headers.conf, which nginx sends on the VPS; keep the two
// in step.
const SECURITY_HEADERS = {
  'content-security-policy':
    "default-src 'self'; img-src 'self' data: blob:; connect-src 'self' data: blob:; worker-src 'self' blob:; style-src 'self'; font-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'same-origin',
  'cross-origin-opener-policy': 'same-origin',
  'cross-origin-resource-policy': 'same-origin',
  'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'strict-transport-security': 'max-age=31536000',
} as const

/**
 * Serves the built site from `root` next to the API, for a host that runs one process (Render).
 * Unknown pages get the site, so it handles them; unknown API paths stay a JSON 404.
 */
export function registerSite(app: FastifyInstance, root: string) {
  app.addHook('onSend', async (_request, reply) => {
    reply.headers(SECURITY_HEADERS)
  })
  app.register(fastifyStatic, {
    root,
    setHeaders: (reply, path) => {
      // Vite puts a content hash in every name under assets/, so those never change.
      const hashed = relative(root, path).startsWith(`assets${sep}`)
      reply.header('cache-control', hashed ? 'public, max-age=31536000, immutable' : 'no-cache')
    },
  })
  app.setNotFoundHandler((request, reply) => {
    const page =
      (request.method === 'GET' || request.method === 'HEAD') && !request.url.startsWith('/api/')
    if (!page) return reply.status(404).send({ error: 'not-found' })
    return reply.header('cache-control', 'no-cache').sendFile('index.html')
  })
}
