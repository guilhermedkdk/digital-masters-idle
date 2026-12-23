import { world } from '@dmi/content'
import type { GameState } from '@dmi/protocol'
import { eq } from 'drizzle-orm'
import { afterEach, beforeEach, expect, test } from 'vitest'
import { accounts, digimon, farms, inventory, tamers } from '../src/db/schema'
import { type Browser, newPlayer, startServer, type TestServer } from './harness'

let server: TestServer
let browser: Browser
let created: GameState
let accountId: string

beforeEach(async () => {
  server = await startServer()
  const player = await newPlayer(server, 'taichi')
  browser = player.browser
  created = player.state
  const [account] = await server.db.select({ id: accounts.id }).from(accounts)
  if (!account) throw new Error('no account')
  accountId = account.id
})

afterEach(async () => {
  await server.close()
})

const me = async () => (await browser.request('GET', '/api/me')).json<GameState>()
const known = async () => (await me()).knownSpecies.toSorted()
const strong = () => server.db.update(digimon).set({ level: 60 })
const stock = (item: string, quantity: number) =>
  server.db.insert(inventory).values({ accountId, item, quantity })

test('a new account knows only the Digimon it has', () => {
  expect(created.knownSpecies.toSorted()).toEqual(['agumon', 'gabumon'])
})

test('a species enters the book once defeated, and stays there', async () => {
  await strong()
  server.advance(30_000)
  const first = await me()
  expect(first.sinceLastVisit.victories).toBeGreaterThan(0)
  const forest = world.maps[0]?.enemies ?? []
  const met = first.knownSpecies.filter((each) => forest.includes(each))
  expect(met.length).toBeGreaterThan(0)

  await browser.request('POST', '/api/hub')
  expect(await known()).toEqual(expect.arrayContaining(met))
})

test('a lost battle teaches nothing', async () => {
  await server.db.update(digimon).set({ level: 1, size: 50, hp: 1 })
  await server.db.update(farms).set({ map: 'glacier' })
  server.advance(60_000)
  const state = await me()
  expect(state.sinceLastVisit.victories).toBe(0)
  expect(state.sinceLastVisit.defeats).toBeGreaterThan(0)
  expect(state.knownSpecies.toSorted()).toEqual(['agumon', 'gabumon'])
})

test('a beaten farm boss and a beaten Hunt pair enter the book', async () => {
  await strong()
  await server.db.update(tamers).set({ level: 10 })
  await server.db
    .update(farms)
    .set({ nextBattleAt: server.now(), bossClocks: { forest: 10 * 60_000 } })
  await browser.request('POST', '/api/boss')
  server.advance(60_000)
  const beaten = await me()
  expect(beaten.sinceLastVisit.bossVictories).toBe(1)
  expect(beaten.knownSpecies).toEqual(expect.arrayContaining(['goblimon', 'impmon']))

  await server.db.update(accounts).set({ level: 15 })
  await stock('ticket', 1)
  expect((await me()).knownSpecies).not.toContain('terriermon')
  await browser.request('POST', '/api/hunt', { hunt: 'hr1', target: 1 })
  for (let step = 0; step < 60; step++) {
    server.advance(5000)
    const { hunt } = await me()
    if (hunt?.status === 'ended') break
  }
  expect((await me()).hunt?.report?.result).toBe('target')
  expect(await known()).toEqual(expect.arrayContaining(['tentomon', 'terriermon']))
})

test('the form an evolution leaves and the parents of a Jogress stay in the book', async () => {
  await stock('chip:evolution', 400)
  const [agumon] = await server.db.select().from(digimon).where(eq(digimon.species, 'agumon'))
  if (!agumon) throw new Error('no agumon')
  await server.db.update(digimon).set({ level: 20 }).where(eq(digimon.id, agumon.id))
  const evolved = await browser.request('POST', `/api/digimon/${agumon.id}/evolve`, {
    to: 'greymon',
  })
  expect(evolved.statusCode).toBe(200)
  expect(await known()).toEqual(['agumon', 'gabumon', 'greymon'])

  const [first, second] = await server.db
    .insert(digimon)
    .values(
      ['exveemon', 'stingmon'].map((species) => ({ accountId, species, level: 75, size: 100 })),
    )
    .returning({ id: digimon.id })
  const fused = await browser.request('POST', '/api/fusion', {
    first: first?.id,
    second: second?.id,
  })
  expect(fused.statusCode).toBe(200)
  expect(await known()).toEqual(
    ['agumon', 'exveemon', 'gabumon', 'greymon', 'paildramon', 'stingmon'].toSorted(),
  )
})
