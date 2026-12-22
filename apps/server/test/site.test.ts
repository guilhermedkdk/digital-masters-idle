import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, expect, test } from 'vitest'
import { startServer, type TestServer } from './harness'

let server: TestServer
let root: string

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), 'dmi-site-'))
  await mkdir(join(root, 'assets'))
  await mkdir(join(root, 'maps'))
  await writeFile(join(root, 'index.html'), '<!doctype html><title>DMI</title>')
  await writeFile(join(root, 'assets', 'index-abc123.js'), 'console.log(1)')
  await writeFile(join(root, 'maps', 'forest.webp'), 'webp')
  await writeFile(join(root, 'art-version.txt'), 'abc123')
  server = await startServer({ site: root })
})

afterEach(async () => {
  await server.close()
  await rm(root, { recursive: true, force: true })
})

const get = (url: string) => server.app.inject({ method: 'GET', url })

test('the site is served from the API process when it is given a folder', async () => {
  const response = await get('/')

  expect(response.statusCode).toBe(200)
  expect(response.body).toContain('<title>DMI</title>')
  expect(response.headers['cache-control']).toBe('no-cache')
  expect(response.headers['content-security-policy']).toContain("default-src 'self'")
})

test('hashed bundles are cached for good and the rest is revalidated', async () => {
  expect((await get('/assets/index-abc123.js')).headers['cache-control']).toBe(
    'public, max-age=31536000, immutable',
  )
  expect((await get('/maps/forest.webp')).headers['cache-control']).toBe('no-cache')
})

test('art asked for by its version is cached for good', async () => {
  const response = await get('/art/abc123/maps/forest.webp')

  expect(response.statusCode).toBe(200)
  expect(response.body).toBe('webp')
  expect(response.headers['content-type']).toBe('image/webp')
  expect(response.headers['cache-control']).toBe('public, max-age=31536000, immutable')
})

test('a tab from before an update still gets its art, only not cached for good', async () => {
  const response = await get('/art/older/maps/forest.webp')

  expect(response.body).toBe('webp')
  expect(response.headers['cache-control']).toBe('no-cache')
})

test('missing art is never cached for good', async () => {
  expect((await get('/art/abc123/maps/nowhere.webp')).headers['cache-control']).toBe('no-cache')
})

test('an unknown page gets the site and an unknown API path stays a JSON 404', async () => {
  const page = await get('/qualquer/coisa')
  const api = await get('/api/nada')

  expect(page.statusCode).toBe(200)
  expect(page.body).toContain('<title>DMI</title>')
  expect(api.statusCode).toBe(404)
  expect(api.json()).toEqual({ error: 'not-found' })
})

test('API answers carry the same security headers as the site', async () => {
  const response = await get('/api/health')

  expect(response.json()).toEqual({ status: 'ok' })
  expect(response.headers['x-content-type-options']).toBe('nosniff')
  expect(response.headers['cross-origin-resource-policy']).toBe('same-origin')
})
