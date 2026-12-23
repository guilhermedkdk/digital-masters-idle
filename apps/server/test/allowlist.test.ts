import type { GameState, InvitedView } from '@dmi/protocol'
import { afterEach, expect, test } from 'vitest'
import { ALLOWLIST_USAGE, runAllowlist } from '../src/auth/allowlist'
import { Browser, newPlayer, signInWithDiscord, startServer, type TestServer } from './harness'

const TAICHI = '123456789012345678'
const YAMATO = '223456789012345678'
const OWNER = '999999999999999999'

let server: TestServer

afterEach(async () => {
  await server.close()
})

const cli = (...args: string[]) => runAllowlist(server.db, args, server.now())

async function signUp(browser: Browser, nickname: string) {
  const created = await browser.request('POST', '/api/account', {
    nickname,
    starterGroup: 'adventure',
    tamer: 'tai',
  })
  expect(created.statusCode).toBe(201)
}

async function owner() {
  const browser = new Browser(server.app)
  await signInWithDiscord(browser, OWNER, 'dk')
  await signUp(browser, 'dono')
  return browser
}

test('an id added from the command line can sign up, and one removed cannot', async () => {
  server = await startServer()
  expect(await cli('add', TAICHI, 'Taichi', 'do', 'Discord')).toBe(`invited ${TAICHI}`)
  expect(await cli('add', TAICHI)).toBe(`${TAICHI} was already invited`)
  expect(await cli('list')).toBe(`${TAICHI}  Taichi do Discord`)

  const browser = new Browser(server.app)
  await signInWithDiscord(browser, TAICHI)
  expect((await browser.request('GET', '/api/me')).json()).toEqual({ error: 'signup-pending' })

  expect(await cli('remove', TAICHI)).toBe(`removed ${TAICHI}`)
  expect(await cli('remove', TAICHI)).toBe(`${TAICHI} was not invited`)
  expect(await cli('list')).toBe('nobody is invited')
  expect((await browser.request('GET', '/api/me')).json()).toEqual({ error: 'signed-out' })
})

test('a handle is invited with or without the "@", in any case', async () => {
  server = await startServer()
  expect(await cli('add', '@Taichi.Yagami', 'amigo')).toBe('invited @taichi.yagami')
  expect(await cli('add', 'taichi.yagami')).toBe('@taichi.yagami was already invited')

  const stranger = await signInWithDiscord(new Browser(server.app), YAMATO, 'yamato')
  expect(stranger.headers.location).toBe('/?erro=nao-convidado')

  const browser = new Browser(server.app)
  const invited = await signInWithDiscord(browser, TAICHI, 'taichi.yagami')
  expect(invited.headers.location).toBe('/')
  expect((await browser.request('GET', '/api/me')).json()).toEqual({ error: 'signup-pending' })
  expect(await cli('list')).toBe(`@taichi.yagami  ${TAICHI}  amigo`)
})

test('an invite by handle belongs to whoever used it first', async () => {
  server = await startServer()
  await cli('add', '@taichi')
  const taichi = new Browser(server.app)
  await signInWithDiscord(taichi, TAICHI, 'taichi')
  await signUp(taichi, 'taichi')

  // Taichi changed his handle and someone else took the old one.
  const squatter = await signInWithDiscord(new Browser(server.app), YAMATO, 'taichi')
  expect(squatter.headers.location).toBe('/?erro=nao-convidado')

  const back = new Browser(server.app)
  await signInWithDiscord(back, TAICHI, 'taichi_novo')
  expect((await back.request('GET', '/api/me')).statusCode).toBe(200)
  expect(await cli('list')).toBe(`@taichi_novo  ${TAICHI}`)
})

test('someone invited by id and by handle ends up as one entry', async () => {
  server = await startServer()
  await cli('add', TAICHI)
  await cli('add', '@taichi')
  await signInWithDiscord(new Browser(server.app), TAICHI, 'taichi')

  expect(await cli('list')).toBe(`@taichi  ${TAICHI}`)
})

test('leaving the list signs the player out and keeps the account for a new invite', async () => {
  server = await startServer()
  await cli('add', '@taichi')
  const taichi = new Browser(server.app)
  await signInWithDiscord(taichi, TAICHI, 'taichi')
  await signUp(taichi, 'taichi')

  expect(await cli('remove', '@taichi')).toBe('removed @taichi')
  expect((await taichi.request('GET', '/api/me')).json()).toEqual({ error: 'signed-out' })
  const refused = await signInWithDiscord(taichi, TAICHI, 'taichi')
  expect(refused.headers.location).toBe('/?erro=nao-convidado')

  await cli('add', '@taichi')
  await signInWithDiscord(taichi, TAICHI, 'taichi')
  expect((await taichi.request('GET', '/api/me')).json<GameState>().account.nickname).toBe('taichi')
})

test('what is not a handle, an id or a command is refused with the usage', async () => {
  server = await startServer()
  await expect(cli('add', 'não é um @')).rejects.toThrow(ALLOWLIST_USAGE)
  await expect(cli('add')).rejects.toThrow(ALLOWLIST_USAGE)
  await expect(cli('list', 'extra')).rejects.toThrow(ALLOWLIST_USAGE)
  await expect(cli()).rejects.toThrow(ALLOWLIST_USAGE)
})

test('an owner gets in without an invite and manages the list from the game', async () => {
  server = await startServer({ owners: [OWNER] })
  const dk = await owner()
  expect((await dk.request('GET', '/api/admin/access')).json()).toEqual({
    tools: false,
    allowlist: true,
  })

  const added = await dk.request('POST', '/api/admin/allowlist', { who: '@Taichi', note: 'amigo' })
  expect(added.statusCode).toBe(200)
  expect(added.json<InvitedView[]>()).toMatchObject([
    { username: 'taichi', discordId: null, note: 'amigo', account: null },
  ])

  const twice = await dk.request('POST', '/api/admin/allowlist', { who: 'taichi' })
  expect(twice.statusCode).toBe(409)
  expect(twice.json()).toEqual({ error: 'already-invited' })
  const nonsense = await dk.request('POST', '/api/admin/allowlist', { who: 'um nome qualquer' })
  expect(nonsense.statusCode).toBe(400)
  expect(nonsense.json()).toEqual({ error: 'invalid-invitee' })

  const taichi = new Browser(server.app)
  await signInWithDiscord(taichi, TAICHI, 'taichi')
  await signUp(taichi, 'taichi')
  const list = (await dk.request('GET', '/api/admin/allowlist')).json<InvitedView[]>()
  expect(list).toMatchObject([
    { username: 'taichi', discordId: TAICHI, account: { nickname: 'taichi' } },
  ])

  const note = `/api/admin/allowlist/${list[0]?.id}/note`
  const noted = await dk.request('PUT', note, { note: ' testa no celular ' })
  expect(noted.json<InvitedView[]>()).toMatchObject([{ note: 'testa no celular' }])
  const cleared = await dk.request('PUT', note, { note: '' })
  expect(cleared.json<InvitedView[]>()).toMatchObject([{ username: 'taichi', note: null }])

  const removed = await dk.request('DELETE', `/api/admin/allowlist/${list[0]?.id}`)
  expect(removed.json()).toEqual([])
  expect((await taichi.request('GET', '/api/me')).json()).toEqual({ error: 'signed-out' })
  const refused = await signInWithDiscord(taichi, TAICHI, 'taichi')
  expect(refused.headers.location).toBe('/?erro=nao-convidado')

  // The account waited: a new invite brings the player back to it.
  await dk.request('POST', '/api/admin/allowlist', { who: TAICHI })
  await signInWithDiscord(taichi, TAICHI, 'taichi')
  expect((await taichi.request('GET', '/api/me')).statusCode).toBe(200)

  const gone = await dk.request('DELETE', `/api/admin/allowlist/${list[0]?.id}`)
  expect(gone.statusCode).toBe(404)
})

test('a player who is not an owner neither sees nor changes the list', async () => {
  server = await startServer({ owners: [OWNER] })
  const { browser } = await newPlayer(server, 'taichi')
  expect((await browser.request('GET', '/api/admin/access')).json()).toEqual({
    tools: false,
    allowlist: false,
  })

  for (const [method, url, body] of [
    ['GET', '/api/admin/allowlist', undefined],
    ['POST', '/api/admin/allowlist', { who: '@yamato' }],
    ['PUT', '/api/admin/allowlist/7f3c0a52-6d0b-4c57-9a43-0d6f0f0f0f0f/note', { note: 'oi' }],
    ['DELETE', '/api/admin/allowlist/7f3c0a52-6d0b-4c57-9a43-0d6f0f0f0f0f', undefined],
  ] as const) {
    const refused = await browser.request(method, url, body)
    expect(refused.statusCode).toBe(403)
    expect(refused.json()).toEqual({ error: 'not-allowed' })
  }
  const signedOut = await new Browser(server.app).request('GET', '/api/admin/allowlist')
  expect(signedOut.statusCode).toBe(401)
})

test('with no owner set, nobody manages the list on the hosted site', async () => {
  server = await startServer()
  const { browser } = await newPlayer(server, 'taichi')
  expect((await browser.request('GET', '/api/admin/allowlist')).statusCode).toBe(403)
})

test('in development the admin tools open the list to the dev login', async () => {
  server = await startServer({ devLogin: true, adminTools: true })
  const browser = new Browser(server.app)
  await browser.request('POST', '/api/auth/dev', { user: 'tester' })
  await signUp(browser, 'tester')

  expect((await browser.request('GET', '/api/admin/access')).json()).toEqual({
    tools: true,
    allowlist: true,
  })
  const added = await browser.request('POST', '/api/admin/allowlist', { who: TAICHI })
  expect(added.json<InvitedView[]>()).toMatchObject([{ discordId: TAICHI, username: null }])
})
