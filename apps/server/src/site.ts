import { existsSync, readFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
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

// The version of the art in the site's folder, which its pages put in the art's address.
function artVersion(root: string): string | null {
  const file = join(root, 'art-version.txt')
  return existsSync(file) ? readFileSync(file, 'utf8').trim() : null
}

/**
 * Serves the built site from `root` next to the API, for a host that runs one process (Render).
 * Unknown pages get the site, so it handles them; unknown API paths stay a JSON 404.
 */
export function registerSite(app: FastifyInstance, root: string) {
  const version = artVersion(root)
  app.addHook('onSend', async (_request, reply) => {
    reply.headers(SECURITY_HEADERS)
  })
  app.register(fastifyStatic, {
    root,
    setHeaders: (reply, path) => {
      const file = relative(root, path).split(sep).join('/')
      // Vite puts a content hash in every name under assets/, and the art's address carries its
      // version, so neither ever changes. Only this version's: under another one the file may be
      // the wrong art, and a cache would keep it.
      const [url] = reply.request.url.split('?')
      const kept = file.startsWith('assets/') || url === `/art/${version}/${file}`
      reply.header('cache-control', kept ? 'public, max-age=31536000, immutable' : 'no-cache')
    },
  })
  // Any version gets the art there is: a tab opened before an update keeps its pictures.
  app.get<{ Params: { '*': string } }>('/art/:version/*', (request, reply) =>
    reply.sendFile(request.params['*']),
  )
  app.setNotFoundHandler((request, reply) => {
    const page =
      (request.method === 'GET' || request.method === 'HEAD') && !request.url.startsWith('/api/')
    if (!page) return reply.status(404).send({ error: 'not-found' })
    return reply.header('cache-control', 'no-cache').sendFile('index.html')
  })
}
