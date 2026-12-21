import type { GameState } from '@dmi/protocol'
import { eq } from 'drizzle-orm'
import { afterEach, beforeEach, expect, test } from 'vitest'
import { digimon, farms, inventory, tamers } from '../src/db/schema'
import { type Browser, newPlayer, startServer, type TestServer } from './harness'

let server: TestServer
let browser: Browser

beforeEach(async () => {
  server = await startServer()
  browser = (await newPlayer(server, 'taichi')).browser
})

afterEach(async () => {
  await server.close()
})

const me = async () => (await browser.request('GET', '/api/me')).json<GameState>()

// A fixed seed whose boss roll hits on the battle that starts now, a full cycle in (HUNT5).
const bossNow = (map: string) =>
  server.db.update(farms).set({
    id: '00000000-0000-4000-8000-000000000003',
    map,
    nextBattleAt: server.now(),
    bossClocks: { [map]: 10 * 60_000 },
  })

test('the forest boss shows up in the farm and pays DNA, opening no map', async () => {
  await server.db.update(digimon).set({ level: 50 })
  await server.db.update(tamers).set({ level: 10 })
  await bossNow('forest')
  server.advance(60_000)

  const state = await me()
  expect(state.sinceLastVisit.bossVictories).toBe(1)
  // The forest boss is Goblimon and Impmon (PVE13): 5 DNA of each line (HUNT2).
  expect(state.dna.goblimon).toBeGreaterThanOrEqual(5)
  expect(state.dna.impmon).toBeGreaterThanOrEqual(5)
  expect(state.bosses).toEqual({ forest: server.now() })
  // Maps open by account level only (PVE20, DEV-38).
  expect(state.maps).toEqual(['forest'])
  expect(state.farm).toMatchObject({ status: 'farming', map: 'forest' })
  // The clock counts again from the boss, a battle or two of the minute.
  expect(state.farm.bossClocks.forest).toBeGreaterThan(0)
  expect(state.farm.bossClocks.forest).toBeLessThan(60_000)
})

test('losing to the boss sends the team to the Hub, healed, with the clock at zero', async () => {
  // B7.1. A level-5 pair cannot beat the glacier boss, Icemon and Garurumon at level 25.
  await bossNow('glacier')
  let state = await me()
  for (let second = 0; second < 130 && state.sinceLastVisit.bossDefeats === 0; second++) {
    server.advance(1000)
    state = await me()
  }

  expect(state.sinceLastVisit).toMatchObject({ bossVictories: 0, bossDefeats: 1, defeated: false })
  expect(state.farm).toMatchObject({ status: 'stopped', map: 'glacier', bossClocks: {} })
  expect(state.bosses).toEqual({})
  expect(state.digimon.every(({ hp, maxHp }) => hp === maxHp)).toBe(true)

  // The return is manual: the farm stays put until the player sends the team out.
  server.advance(5 * 60_000)
  const after = await me()
  expect(after.sinceLastVisit).toMatchObject({ victories: 0, bossDefeats: 0, defeated: false })
  expect(after.farm).toMatchObject({ status: 'stopped', map: 'glacier' })
})

test('leaving the map in the middle of the boss fight gives it up and zeroes its clock', async () => {
  // B7.1: giving up is a defeat. The boss fight starts now and is still on when the player leaves.
  await server.db.update(digimon).set({ level: 50 })
  await bossNow('forest')
  await server.db.update(farms).set({ bossClocks: { forest: 10 * 60_000, mountain: 120_000 } })

  await browser.request('POST', '/api/hub')
  const state = await me()

  expect(state.farm.status).toBe('stopped')
  expect(state.farm.bossClocks).toEqual({ mountain: 120_000 })
})

test('changing the Tamer in the middle of the boss fight gives it up too, without a rerun', async () => {
  // B7.1: a new team or Tamer drops the battle under way; against the boss that is giving up.
  await server.db.update(digimon).set({ level: 50 })
  await bossNow('forest')

  const changed = await browser.request('PUT', '/api/tamer', { tamer: 'matt' })
  expect(changed.statusCode).toBe(200)
  const state = await me()

  expect(state.farm.status).toBe('farming')
  expect(state.farm.bossClocks).toEqual({})
})

test('the Hub pauses the boss clock, and ten minutes out of combat reset it', async () => {
  // HUNT6: leaving combat pauses the map's clock; more than 10 min out of it, online, resets it.
  // A starter pair falls in the first minutes of Map 1 (DEV-22), so the team is strong here.
  await server.db.update(digimon).set({ level: 50 })
  server.advance(60_000)
  expect((await me()).farm.bossClocks.forest).toBeGreaterThan(0)

  // The clock keeps the minute farmed to the moment the team left, the battle under way included
  // and the rest still ahead left out.
  const left = (await browser.request('POST', '/api/hub')).json<GameState>()
  expect(left.farm.bossClocks).toEqual({ forest: 60_000 })
  server.advance(60_000)
  const back = (await browser.request('PUT', '/api/farm', { map: 'forest' })).json<GameState>()
  expect(back.farm.bossClocks).toEqual({ forest: 60_000 })

  await browser.request('POST', '/api/hub')
  // Online all along: a request every minute keeps the player within the tolerance.
  for (let minute = 0; minute < 11; minute++) {
    server.advance(60_000)
    await me()
  }
  const reset = (await browser.request('PUT', '/api/farm', { map: 'forest' })).json<GameState>()
  expect(reset.farm.bossClocks).toEqual({})
})

test('nine and a half minutes, the Hub, then back: the tenth minute farmed rolls for the boss', async () => {
  // HUNT5 and HUNT6 through the routes, a request every 10 s as an open page makes. A strong team
  // with potions to spare, so it lasts whatever the seed: a fall would pause the clock (HUNT6).
  await server.db.update(digimon).set({ level: 50 })
  await server.db
    .update(inventory)
    .set({ item: 'potion:superior', quantity: 1000 })
    .where(eq(inventory.item, 'potion:small'))
  const wait = async (ms: number) => {
    for (let spent = 0; spent < ms; spent += 10_000) {
      server.advance(Math.min(10_000, ms - spent))
      await me()
    }
  }
  await wait(570_000)
  const hub = (await browser.request('POST', '/api/hub')).json<GameState>()
  expect(hub.farm.bossClocks).toEqual({ forest: 570_000 })
  await wait(60_000)
  expect((await me()).farm.bossClocks).toEqual({ forest: 570_000 })

  await browser.request('PUT', '/api/farm', { map: 'forest' })
  await wait(25_000)
  // Short of ten minutes there is no roll yet.
  const before = await me()
  expect(before.farm.earnings.bossVictories).toBe(0)
  expect(before.farm.bossClocks.forest).toBeGreaterThan(590_000)
  await wait(60_000)
  // Past them the roll came: the boss was met (won or lost) or the miss started a new cycle.
  const after = await me()
  expect(after.farm.bossClocks.forest ?? 0).toBeLessThan(90_000)
})

test('a team that falls to common enemies keeps its clock at the Hub, paused where it fell', async () => {
  // HUNT6: the defeat takes the team out of combat, which pauses the clock; only a boss defeat
  // zeroes it (B7.1). Level-1 starters fall on Map 1 within minutes.
  await browser.request('POST', '/api/hub')
  await server.db.update(digimon).set({ level: 1 })
  const sent = (await browser.request('PUT', '/api/farm', { map: 'forest' })).json<GameState>()
  let state = sent
  for (let step = 0; step < 54 && state.farm.status === 'farming'; step++) {
    server.advance(10_000)
    state = await me()
  }
  expect(state.farm.status).toBe('stopped')
  const fellAt = state.farm.leftAt ?? 0
  expect(state.farm.bossClocks).toEqual({ forest: fellAt - sent.now })

  // Online at the Hub, a request every 10 s: five minutes later the clock still waits there.
  for (let step = 0; step < 30; step++) {
    server.advance(10_000)
    await me()
  }
  expect((await me()).farm.bossClocks).toEqual({ forest: fellAt - sent.now })
})

test('short stays on a map add up on its clock to the second, battle or not', async () => {
  // HUNT6: in and out of the map, the clock pauses where it was and runs on from there.
  await server.db.update(digimon).set({ level: 50 })
  await browser.request('POST', '/api/hub')
  const stays = [5000, 2000, 7000, 31_000]
  let farmed = 0
  for (const stay of stays) {
    await browser.request('PUT', '/api/farm', { map: 'forest' })
    server.advance(stay)
    farmed += stay
    const hub = (await browser.request('POST', '/api/hub')).json<GameState>()
    expect(hub.farm.bossClocks).toEqual({ forest: farmed })
    server.advance(3000)
  }
})

test('an absence resets the boss clocks of an account left without a team', async () => {
  // HUNT6 holds when no team is left to settle a farm, after a fusion took the last of it.
  await server.db.update(farms).set({
    team: [],
    status: 'stopped',
    leftAt: server.now(),
    bossClocks: { forest: 9 * 60_000 },
  })
  server.advance(5 * 60_000)

  expect((await me()).farm.bossClocks).toEqual({})
})

test('the alpha opens every Tamer from the start, and any of them can be active', async () => {
  // PROG10, in the test profile the responsible chose for the alpha.
  await browser.request('POST', '/api/hub')
  const state = await me()
  expect(state.tamers).toHaveLength(8)
  const switched = (
    await browser.request('PUT', '/api/tamer', { tamer: 'davis' })
  ).json<GameState>()
  expect(switched.account.activeTamer).toBe('davis')
  const stranger = await browser.request('PUT', '/api/tamer', { tamer: 'ai' })
  expect(stranger.json()).toEqual({ error: 'tamer-not-found' })
})
