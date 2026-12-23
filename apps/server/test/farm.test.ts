import type { GameState } from '@dmi/protocol'
import { eq } from 'drizzle-orm'
import { afterEach, beforeEach, expect, test } from 'vitest'
import { accounts, digimon, farms, inventory } from '../src/db/schema'
import { newPlayer, startServer, type TestServer } from './harness'

let server: TestServer
const HOUR = 3_600_000

beforeEach(async () => {
  server = await startServer()
})

afterEach(async () => {
  await server.close()
})

// Fixes the farm seed so the battles of a test are always the same.
async function fixSeed() {
  await server.db.update(farms).set({ id: '00000000-0000-4000-8000-000000000001' })
}

test('time away pays the farm on the next request, and only once', async () => {
  const { browser } = await newPlayer(server, 'taichi')
  await fixSeed()
  server.advance(10 * 60_000)

  const first = (await browser.request('GET', '/api/me')).json<GameState>()
  expect(first.sinceLastVisit.victories).toBeGreaterThan(0)
  expect(first.account.bits).toBe(1000 + first.sinceLastVisit.bits)
  for (const line of Object.keys(first.dna))
    expect(['tentomon', 'palmon', 'betamon']).toContain(line)
  expect(first.digimon.some(({ xp }) => xp > 0)).toBe(true)
  expect(first.account.xp).toBeGreaterThan(0)

  const again = (await browser.request('GET', '/api/me')).json<GameState>()
  expect(again.sinceLastVisit.victories).toBe(0)
  expect(again.dna).toEqual(first.dna)
})

test('without requests the farm goes offline after two minutes and pays half from then on', async () => {
  // PROG11 to PROG14; the two minutes are provisional (DEV-40). A strong team, so it lasts.
  const { browser } = await newPlayer(server, 'taichi')
  await fixSeed()
  await server.db.update(digimon).set({ level: 40 })
  await server.db
    .update(inventory)
    .set({ item: 'potion:superior', quantity: 1000 })
    .where(eq(inventory.item, 'potion:small'))
  server.advance(HOUR)

  const back = (await browser.request('GET', '/api/me')).json<GameState>()
  // The team drinks the largest potion it holds (ECO10).
  expect(back.inventory.potions.superior).toBeLessThan(1000)
  expect(back.sinceLastVisit.offlineMs).toBeGreaterThan(HOUR - 3 * 60_000)
  expect(back.sinceLastVisit.offlineMs).toBeLessThanOrEqual(HOUR)
  expect(back.offline).toEqual({ usedMs: back.sinceLastVisit.offlineMs, quotaMs: 6 * HOUR })

  // The player keeps coming back every minute: the farm stays online.
  server.advance(60_000)
  const online = (await browser.request('GET', '/api/me')).json<GameState>()
  expect(online.sinceLastVisit.offlineMs).toBe(0)
})

test('changing the team restarts the battle with the new members', async () => {
  const { browser, state } = await newPlayer(server, 'taichi')
  const [agumon] = state.digimon
  if (!agumon) throw new Error('no starter')

  const changed = await browser.request('PUT', '/api/team', { digimon: [agumon.id] })
  expect(changed.json<GameState>().farm).toMatchObject({
    team: [agumon.id],
    // Another encounter, after the walk to it.
    nextBattleAt: server.now() + 2000,
    battleIndex: state.farm.battleIndex + 1,
  })

  const unknown = await browser.request('PUT', '/api/team', {
    digimon: ['00000000-0000-4000-8000-0000000000ff'],
  })
  expect(unknown.json()).toEqual({ error: 'digimon-not-found' })
})

test('the skill order is saved apart from the field order, without a new battle', async () => {
  const { browser, state } = await newPlayer(server, 'taichi')
  const [first, second] = state.digimon.map(({ id }) => id)
  if (!first || !second) throw new Error('no starters')
  expect(state.farm).toMatchObject({ team: [first, second], skillOrder: [first, second] })

  const swapped = await browser.request('PUT', '/api/team', {
    digimon: [first, second],
    skillOrder: [second, first],
  })
  expect(swapped.json<GameState>().farm).toMatchObject({
    team: [first, second],
    skillOrder: [second, first],
    // Common battles use no skill, so the one under way goes on.
    nextBattleAt: state.farm.nextBattleAt,
    battleIndex: state.farm.battleIndex,
  })

  // Another formation keeps the order the player set.
  const moved = await browser.request('PUT', '/api/team', { digimon: [second, first] })
  expect(moved.json<GameState>().farm).toMatchObject({
    team: [second, first],
    skillOrder: [second, first],
    battleIndex: state.farm.battleIndex + 1,
  })

  const solo = await browser.request('PUT', '/api/team', { digimon: [second] })
  expect(solo.json<GameState>().farm).toMatchObject({ team: [second], skillOrder: [second] })

  const mismatch = await browser.request('PUT', '/api/team', {
    digimon: [first, second],
    skillOrder: [first, first],
  })
  expect(mismatch.statusCode).toBe(400)
})

test('the Hub stops the farm and heals every Digimon', async () => {
  const { browser } = await newPlayer(server, 'taichi')
  await server.db.update(digimon).set({ hp: 10 })

  const hub = (await browser.request('POST', '/api/hub')).json<GameState>()
  expect(hub.farm.status).toBe('stopped')
  expect(hub.digimon.every(({ hp, maxHp }) => hp === maxHp)).toBe(true)

  server.advance(HOUR)
  const later = (await browser.request('GET', '/api/me')).json<GameState>()
  expect(later.sinceLastVisit.victories).toBe(0)

  const back = (await browser.request('PUT', '/api/farm', { map: 'forest' })).json<GameState>()
  expect(back.farm).toMatchObject({ map: 'forest', status: 'farming', nextBattleAt: server.now() })
})

test('a locked map refuses the farm', async () => {
  const { browser } = await newPlayer(server, 'taichi')
  const locked = await browser.request('PUT', '/api/farm', { map: 'mountain' })

  expect(locked.statusCode).toBe(409)
  expect(locked.json()).toEqual({ error: 'map-locked' })
})

test('a new account starts with bits and Small potions, and buys any of the five', async () => {
  // ECO7, ECO8, ECO27 and ECO28.
  const { browser } = await newPlayer(server, 'taichi')
  await browser.request('POST', '/api/hub')
  const start = (await browser.request('GET', '/api/me')).json<GameState>()
  expect(start.account.bits).toBe(1000)
  expect(start.inventory.potions).toEqual({
    small: 20,
    medium: 0,
    large: 0,
    superior: 0,
    ultimate: 0,
  })

  const broke = await browser.request('POST', '/api/shop/potions', {
    potion: 'ultimate',
    quantity: 2,
  })
  expect(broke.json()).toEqual({ error: 'not-enough-bits' })

  const bought = (
    await browser.request('POST', '/api/shop/potions', { potion: 'medium', quantity: 2 })
  ).json<GameState>()
  expect(bought.inventory.potions.medium).toBe(2)
  expect(bought.account.bits).toBe(850)
})

test('the automatic potion is the player’s: under which HP, in steps of ten, and whether at all', async () => {
  // ECO9: no choice of potion in the MVP (ECO10).
  const { browser } = await newPlayer(server, 'taichi')
  const set = (
    await browser.request('PUT', '/api/potions', { threshold: 80, auto: false })
  ).json<GameState>()
  expect(set.account).toMatchObject({ potionThreshold: 80, autoPotion: false })
  const [row] = await server.db.select().from(accounts)
  expect(row).toMatchObject({ potionThreshold: 80, autoPotion: false })
  const odd = await browser.request('PUT', '/api/potions', { threshold: 85 })
  expect(odd.statusCode).toBe(400)
})

test('a team that falls while the player is away farms on, and the time away is not lost', async () => {
  const { browser } = await newPlayer(server, 'taichi')
  await fixSeed()
  // A level-1 pair cannot hold the line against the glacier forever.
  await server.db.update(farms).set({ map: 'glacier' })
  server.advance(HOUR)

  const state = (await browser.request('GET', '/api/me')).json<GameState>()
  expect(state.sinceLastVisit.defeats).toBeGreaterThan(1)
  expect(state.sinceLastVisit.offlineMs).toBeGreaterThan(HOUR - 4 * 60_000)
  expect(state.farm).toMatchObject({ status: 'farming', map: 'glacier', leftAt: null })
  const [row] = await server.db.select().from(farms).where(eq(farms.map, 'glacier'))
  expect(row?.status).toBe('farming')
})

test('a defeat heals who is off the team too, and a victory does not', async () => {
  const { browser } = await newPlayer(server, 'taichi')
  await fixSeed()
  const me = async () => (await browser.request('GET', '/api/me')).json<GameState>()
  const [fighter, bench] = (await me()).digimon
  if (!fighter || !bench) throw new Error('no pair')
  await browser.request('PUT', '/api/team', { digimon: [fighter.id] })
  await server.db.update(digimon).set({ hp: 1 }).where(eq(digimon.id, bench.id))
  const benchHp = (state: GameState) => state.digimon.find(({ id }) => id === bench.id)?.hp

  await server.db.update(digimon).set({ level: 60 }).where(eq(digimon.id, fighter.id))
  server.advance(60_000)
  const won = await me()
  expect(won.sinceLastVisit).toMatchObject({ defeats: 0 })
  expect(won.sinceLastVisit.victories).toBeGreaterThan(0)
  expect(benchHp(won)).toBe(1)

  await server.db.update(digimon).set({ level: 1 }).where(eq(digimon.id, fighter.id))
  await server.db.update(farms).set({ map: 'glacier' })
  server.advance(60_000)
  const lost = await me()
  expect(lost.sinceLastVisit.defeats).toBeGreaterThan(0)
  expect(benchHp(lost)).toBe(bench.maxHp)
})

test('the team keeps the wounds of the battles it fought after a defeat', async () => {
  // One settlement may hold a defeat and what came after it: only the bench is healed there.
  const { browser } = await newPlayer(server, 'taichi')
  await fixSeed()
  await server.db.delete(inventory)
  let wounded = false
  for (let minute = 0; minute < 60 && !wounded; minute++) {
    server.advance(60_000)
    const state = (await browser.request('GET', '/api/me')).json<GameState>()
    const team = state.digimon.filter(({ id }) => state.farm.team.includes(id))
    wounded = state.sinceLastVisit.defeats > 0 && team.some(({ hp, maxHp }) => hp < maxHp)
  }
  expect(wounded).toBe(true)
})

test('the map tally adds up what the farm pays there, survives the Hub and starts over on another map', async () => {
  const { browser } = await newPlayer(server, 'taichi')
  await fixSeed()
  await server.db.update(accounts).set({ level: 40 })
  await server.db.update(digimon).set({ level: 40 })
  const me = async () => (await browser.request('GET', '/api/me')).json<GameState>()
  expect((await me()).farm.earnings).toEqual({
    victories: 0,
    bossVictories: 0,
    bits: 0,
    dna: {},
    tickets: 0,
    eggs: 0,
  })

  let bits = 0
  let victories = 0
  for (let step = 0; step < 6; step++) {
    server.advance(30_000)
    const state = await me()
    bits += state.sinceLastVisit.bits
    victories += state.sinceLastVisit.victories
  }
  const forest = (await me()).farm.earnings
  expect(forest.victories).toBe(victories)
  expect(forest.victories).toBeGreaterThan(0)
  expect(forest.bits).toBe(bits)
  expect(Object.keys(forest.dna).length).toBeGreaterThan(0)

  // The Hub and back to the same map keeps the tally.
  await browser.request('POST', '/api/hub')
  const back = (await browser.request('PUT', '/api/farm', { map: 'forest' })).json<GameState>()
  expect(back.farm.earnings).toEqual(forest)

  const mountain = (
    await browser.request('PUT', '/api/farm', { map: 'mountain' })
  ).json<GameState>()
  expect(mountain.farm.earnings.victories).toBe(0)
  expect(mountain.farm.earnings.bits).toBe(0)
})
