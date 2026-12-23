import { world } from '@dmi/content'
import { expect, test } from 'vitest'
import { NOW, sampleState } from '../test/state'
import { farmScene, huntScene, nextAction, stayingAllies } from './scene'

test("the farm stages the map's boss once the player calls it, not when its bar fills", () => {
  const state = sampleState()
  expect(farmScene(state, world)?.mode).toBe('farm')

  state.farm.bossClocks = { [state.farm.map]: 10 * 60_000 }
  expect(farmScene(state, world)?.mode).toBe('farm')

  state.farm.bossClocks = {}
  state.farm.bossCalled = true
  // Gabumon has fallen: Agumon faces the forest boss alone.
  expect(farmScene(state, world)).toMatchObject({
    mode: 'boss',
    allies: [{ species: 'agumon' }],
    enemies: [{ species: 'goblimon' }, { species: 'impmon' }],
  })
})

test('a farm moved to another map stages another battle, though its count goes on', () => {
  const here = sampleState()
  const moved = sampleState()
  moved.farm.map = 'mountain'
  expect(farmScene(moved, world)?.index).toBe(farmScene(here, world)?.index)
  expect(farmScene(moved, world)?.key).not.toBe(farmScene(here, world)?.key)
})

test('a battle that starts again is another battle, even with the same count', () => {
  // Sending the team out again from the Hub keeps the count.
  const fighting = sampleState()
  const restarted = sampleState()
  restarted.farm.nextBattleAt = fighting.farm.nextBattleAt + 700
  expect(farmScene(restarted, world)?.index).toBe(farmScene(fighting, world)?.index)
  expect(farmScene(restarted, world)?.key).not.toBe(farmScene(fighting, world)?.key)
})

test('a boss called in the count after a defeat is another battle, though it starts when the common one would', () => {
  const waiting = sampleState()
  const called = sampleState()
  called.farm.bossCalled = true
  expect(farmScene(called, world)?.startsAt).toBe(farmScene(waiting, world)?.startsAt)
  expect(farmScene(called, world)?.key).not.toBe(farmScene(waiting, world)?.key)
})

test('an egg ready before the battle counts as the first hatch, as the server will record it', () => {
  // PVE14: the server hatches the egg on the next request and dates the hatch at its readyAt.
  const waiting = sampleState()
  const readyAt = waiting.farm.nextBattleAt - 1
  waiting.incubator = { line: 'agumon', grade: 'C', upgrade: 0, startedAt: 0, readyAt }
  const hatched = sampleState()
  hatched.account.firstHatchAt = readyAt
  const before = sampleState()

  const enemies = (state: typeof waiting) =>
    farmScene(state, world)?.enemies.map(({ species }) => species)
  expect(enemies(hatched)).not.toEqual(enemies(before))
  expect(enemies(waiting)).toEqual(enemies(hatched))
})

test('a boss called during a battle leaves that battle on the stage, blow by blow', () => {
  const fighting = sampleState()
  fighting.farm.bossClocks = { [fighting.farm.map]: 10 * 60_000 }
  const called = sampleState()
  called.farm = { ...fighting.farm, bossCalled: true }
  expect(farmScene(called, world)).toEqual(farmScene(fighting, world))
})

test('a Hunt under way is staged like a boss fight against its pair, on the cave ground', () => {
  const state = sampleState()
  expect(huntScene(state, world)).toBeNull()

  state.farm.status = 'stopped'
  state.hunt = {
    id: 'hunt-1',
    hunt: 'hr1',
    status: 'hunting',
    target: null,
    victories: 0,
    startedAt: NOW - 1000,
    nextBattleAt: NOW - 1000,
    battleIndex: 0,
    rewards: { chips: 0, protections: 0 },
    report: null,
  }
  // Gabumon has fallen and stays out until the Hub (HUNT10).
  expect(huntScene(state, world)).toMatchObject({
    key: 'hunt-hunt-1-0',
    mode: 'boss',
    map: 'cave',
    allies: [{ species: 'agumon' }],
    enemies: [
      { species: 'tentomon', size: 120 },
      { species: 'terriermon', size: 120 },
    ],
  })
  // Only the battle that ends the sequence leaves its outcome to the report.
  state.inventory.tickets = 5
  const scene = huntScene(state, world)
  expect(scene?.huntEnds).toBe(scene?.log.outcome !== 'victory')
  state.hunt.target = 1
  expect(huntScene(state, world)?.huntEnds).toBe(true)
  // The farm stopped for the Hunt, not for the player to bring it back.
  expect(nextAction(state).kind).not.toBe('resume')
})

test('the team stays on the stage between battles, except whoever left, grew or changed slot', () => {
  const guilmon = { species: 'guilmon', size: 100 }
  const terriermon = { species: 'terriermon', size: 110 }
  const before = [
    { key: 'ally-1', ...guilmon },
    { key: 'ally-2', ...terriermon },
    { key: 'enemy-1', ...guilmon },
  ]
  const staying = (allies: (typeof guilmon)[]) => [...stayingAllies(before, { allies })]

  expect(staying([guilmon, terriermon])).toEqual(['ally-1', 'ally-2'])
  expect(staying([terriermon, guilmon])).toEqual([])
  expect(staying([{ ...guilmon, size: 101 }, terriermon])).toEqual(['ally-2'])
  expect(stayingAllies(before, null).size).toBe(0)
})
