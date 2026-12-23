import { expect, test } from 'vitest'
import {
  bossClocksOnLeave,
  callBoss,
  DEFEAT_REST_MS,
  type Farm,
  maxHp,
  nextFarmBattle,
  restartFarm,
  type Sheet,
  settleFarm,
  simulateBattle,
  type World,
} from '../src'
import { agumon, fighter, gabumon, quiet, virusTarget } from './fixtures'
import { digimon, farm, potions, testWorld } from './world'

// The lair boss is a level-5 Agumon: G(5) = 1.08^1.5 = 1.1224, so one enemy of its level is worth
// round(11.2) = 11 experience and round(5.6) = 6 bits (provisional, ECO33 pending).

const CYCLE = 10 * 60_000

// A farm whose first battle is against the boss the player called (HUNT5).
function due(overrides: Partial<Farm>) {
  return { start: farm({ map: 'lair', bossCalled: true, ...overrides }), seed: 'farm-1' }
}

test('the boss the player called comes with the energy bar, skills and the HP of the farm', () => {
  const { start, seed } = due({
    team: [
      { digimon: digimon('agumon', 1), hp: 0 },
      { digimon: digimon('agumon', 30), hp: 100 },
    ],
  })
  const next = nextFarmBattle({ farm: start, world: testWorld, seed })

  expect(next).toMatchObject({
    mode: 'boss',
    enemies: [{ species: 'agumon', level: 5, size: 100 }],
  })
  // A member at 0 HP stays out; the other enters with what it had left.
  expect(next?.log.start.allies).toEqual([{ maxHp: 258, hp: 100 }])
  expect(next?.log.events.some((event) => event.kind === 'energy')).toBe(true)
})

test('a full bar never brings the boss by itself: the farm goes on, the bar full, for hours', () => {
  // HUNT5: no roll and no boss without the click, and nothing piles up while the bar waits.
  const start = farm({ map: 'lair', ...strongTeam(), bossClocks: { lair: CYCLE } })
  const { farm: after, ...report } = settleFarm({
    farm: start,
    now: 3 * 3_600_000,
    world: testWorld,
    seed: 'farm-1',
  })

  expect(report).toMatchObject({ bossVictories: 0, bossDefeats: 0 })
  expect(report.victories).toBeGreaterThan(1000)
  expect(nextFarmBattle({ farm: after, world: testWorld, seed: 'farm-1' })?.mode).toBe('farm')
  expect(callBoss({ farm: after, world: testWorld, now: 3 * 3_600_000 })).not.toBeNull()
})

test('a called boss waits for the battle under way, which ends and pays, and is the next one', () => {
  // The responsible's decision of 2026-12-22 (DEV-72): the click never interrupts a battle.
  const start = farm({
    map: 'lair',
    ...strongTeam(),
    nextBattleAt: 50_000,
    battleIndex: 7,
    bossClocks: { lair: CYCLE - 1000, arena: 30_000 },
  })
  // The bar fills in the middle of a battle: a second of it is what was missing.
  expect(callBoss({ farm: start, world: testWorld, now: 50_999 })).toBeNull()
  const called = { ...start, ...callBoss({ farm: start, world: testWorld, now: 51_000 }) }
  expect(called).toMatchObject({ nextBattleAt: 50_000, battleIndex: 7, bossCalled: true })
  // The same battle goes on, with the same enemies and blows, the bar full meanwhile.
  expect(nextFarmBattle({ farm: called, world: testWorld, seed: 'farm-1' })).toEqual(
    nextFarmBattle({ farm: start, world: testWorld, seed: 'farm-1' }),
  )
  expect(called.bossClocks).toEqual({ lair: CYCLE, arena: 30_000 })

  const { farm: after, ...report } = settleFarm({
    farm: called,
    now: 52_500,
    world: testWorld,
    seed: 'farm-1',
  })
  expect(report).toMatchObject({ victories: 1, bossVictories: 0 })
  expect(nextFarmBattle({ farm: after, world: testWorld, seed: 'farm-1' })).toMatchObject({
    mode: 'boss',
    startsAt: 54_000,
    index: 8,
  })
  // One call spends the whole wait: the next cycle starts from zero.
  expect(after.bossClocks).toEqual({ arena: 30_000 })
})

test('called between two battles, the boss takes the one ahead, a rest away from the call', () => {
  const start = farm({ map: 'lair', nextBattleAt: 50_000, bossClocks: { lair: CYCLE + 2000 } })
  const called = { ...start, ...callBoss({ farm: start, world: testWorld, now: 49_000 }) }
  expect(nextFarmBattle({ farm: called, world: testWorld, seed: 'farm-1' })).toMatchObject({
    mode: 'boss',
    startsAt: 51_000,
  })
  // In the count after a defeat the boss waits for the count.
  const fallen = farm({ map: 'lair', nextBattleAt: 60_000, bossClocks: { lair: CYCLE + 14_000 } })
  expect(callBoss({ farm: fallen, world: testWorld, now: 49_000 })).toMatchObject({
    nextBattleAt: 60_000,
    bossClocks: {},
  })
})

test('a battle the player has not seen yet gives its place to the called boss', () => {
  // The stage may run some battles late: the one under way here is still ahead there.
  const start = farm({
    map: 'lair',
    nextBattleAt: 50_000,
    battleIndex: 7,
    bossClocks: { lair: CYCLE },
  })
  const call = (seen: number) => callBoss({ farm: start, world: testWorld, now: 51_000, seen })
  expect(call(6)).toEqual({ nextBattleAt: 53_000, bossClocks: {}, bossCalled: true })
  expect(call(7)).toMatchObject({ nextBattleAt: 50_000, bossClocks: { lair: CYCLE } })
})

test('a team that falls before its called boss comes starts over on a common battle, the bar full', () => {
  const start = farm({
    map: 'arena',
    team: [{ digimon: digimon('agumon', 1), hp: 130 }],
    bossClocks: { arena: CYCLE },
  })
  const called = { ...start, ...callBoss({ farm: start, world: testWorld, now: 1 }) }
  const battle = nextFarmBattle({ farm: called, world: testWorld, seed: 'farm-1' })
  if (!battle) throw new Error('no battle')
  const fellAt = battle.log.endMs
  const fallen = settleFarm({ farm: called, now: fellAt, world: testWorld, seed: 'farm-1' })

  expect(fallen).toMatchObject({ defeats: 1, bossDefeats: 0, farm: { bossCalled: false } })
  expect(nextFarmBattle({ farm: fallen.farm, world: testWorld, seed: 'farm-1' })?.mode).toBe('farm')
  expect(callBoss({ farm: fallen.farm, world: testWorld, now: fellAt })).not.toBeNull()
})

test('a minute away empties the bar and calls off the boss that waited on it', () => {
  // HUNT6. The battle under way stays the common one it was.
  const start = farm({ map: 'lair', bossClocks: { lair: CYCLE }, lastSeenAt: 0 })
  const called = { ...start, ...callBoss({ farm: start, world: testWorld, now: 1 }) }
  const wall = { ...called, nextBattleAt: 60_000 }
  const { farm: after } = settleFarm({ farm: wall, now: 60_001, world: testWorld, seed: 'farm-1' })
  expect(after).toMatchObject({ bossCalled: false, bossClocks: {} })
})

test('the boss is called only from its own map, in farm, and once per bar', () => {
  const full = farm({ map: 'lair', bossClocks: { lair: CYCLE } })
  const call = (changes: Partial<Farm>) =>
    callBoss({ farm: { ...full, ...changes }, world: testWorld, now: 0 })
  expect(call({})).not.toBeNull()
  expect(call({ status: 'stopped', leftAt: 0 })).toBeNull()
  expect(call({ map: 'arena' })).toBeNull()
  expect(call({ map: 'forest', bossClocks: { forest: CYCLE } })).toBeNull()
  expect(call({ ...call({}) })).toBeNull()
  expect(call({ nextBattleAt: -1, bossCalled: true })).toBeNull()
})

test('a full bar stays full when the team leaves during the rest it already counted', () => {
  // The settled clock counts the rest ahead, which leaving gives back.
  const start = farm({ map: 'lair', ...strongTeam(), bossClocks: { lair: CYCLE } })
  const { farm: resting } = settleFarm({ farm: start, now: 2000, world: testWorld, seed: 'farm-1' })
  expect(resting.nextBattleAt).toBe(4000)
  expect(bossClocksOnLeave({ farm: resting, world: testWorld, now: 2000 })).toEqual({ lair: CYCLE })
  expect(callBoss({ farm: resting, world: testWorld, now: 2000 })).not.toBeNull()
})

test('a team that changes walks to another encounter and keeps its boss clock', () => {
  // The battle that started at 0 is dropped at 5 s: 5 s farmed, whatever the changes in a row.
  const start = farm({ map: 'lair', ...strongTeam(), bossClocks: { lair: 60_000 } })
  const restarted = { ...start, ...restartFarm({ farm: start, world: testWorld, now: 5000 }) }
  expect(restarted).toMatchObject({ nextBattleAt: 7000, battleIndex: start.battleIndex + 1 })

  const read = (each: Farm, now: number) =>
    bossClocksOnLeave({ farm: each, world: testWorld, now }).lair
  expect(read(restarted, 5000)).toBe(65_000)
  const again = { ...restarted, ...restartFarm({ farm: restarted, world: testWorld, now: 6000 }) }
  expect(read(again, 6000)).toBe(66_000)
})

test('changing the team gives a called boss up, and moves nothing on a stopped farm', () => {
  const called = farm({ map: 'lair', ...strongTeam(), bossCalled: true })
  const after = { ...called, ...restartFarm({ farm: called, world: testWorld, now: 5000 }) }
  expect(after.bossCalled).toBe(false)
  expect(bossClocksOnLeave({ farm: after, world: testWorld, now: 5000 })).toEqual({})

  const stopped = farm({ map: 'lair', status: 'stopped', bossClocks: { lair: 60_000 } })
  expect(restartFarm({ farm: stopped, world: testWorld, now: 5000 })).toMatchObject({
    battleIndex: stopped.battleIndex,
    bossClocks: { lair: 60_000 },
  })
})

test('beating a farm boss pays 5 DNA, five times the bits and three times the experience', () => {
  // HUNT2 and HUNT3: no chip nor protection (HUNT4).
  const { start, seed } = due({})
  const boss = nextFarmBattle({ farm: start, world: testWorld, seed })
  if (!boss) throw new Error('expected the boss')

  const { farm: after, ...report } = settleFarm({
    farm: start,
    now: boss.log.endMs,
    world: testWorld,
    seed,
  })

  expect(boss.log.outcome).toBe('victory')
  expect(report).toMatchObject({
    victories: 0,
    bossVictories: 1,
    bossDefeats: 0,
    dna: { agumon: 5 },
  })
  expect(after).toMatchObject({
    status: 'farming',
    battleIndex: 1,
    nextBattleAt: boss.log.endMs + 2000,
    bossClocks: {},
    bossCalled: false,
    // Three times the XP-Alpha of level 5, 11.93, for the Digimon and the Tamer, and three times
    // its XP-B, 32.2, for the account (HUNT3, XP10).
    team: [{ digimon: { level: 50, xp: 35.79 }, hp: boss.log.end.allies[0] }],
    tamer: { level: 1, xp: 35.79 },
    account: { level: 1, xp: 96.6 },
  })
  // The boss counts as a boss victory, not among the common enemies beaten.
  expect(report).toMatchObject({ bossVictories: 1, beaten: {} })
  // Five times one level-5 draw of 27 to 31 bits (HUNT3, ECO33).
  expect(report.bits % 5).toBe(0)
  expect(report.bits).toBeGreaterThanOrEqual(135)
  expect(report.bits).toBeLessThanOrEqual(155)
  // A new cycle starts after the boss, and the next battle is a common one.
  expect(nextFarmBattle({ farm: after, world: testWorld, seed })?.mode).toBe('farm')
})

test('losing to a farm boss starts the farm over on the map, healed, with its clock at zero', () => {
  // The responsible's decision of 2026-12-22 over B7.1 (DEV-75): no Hub and no manual return, and
  // never back into the fight lost. The boss is a level-50 Agumon.
  const { start, seed } = due({
    map: 'arena',
    team: [
      { digimon: digimon('agumon', 1), hp: 60 },
      { digimon: digimon('gabumon', 1), hp: 0 },
    ],
  })
  const paused = { ...start, bossClocks: { lair: 60_000 } }
  const boss = nextFarmBattle({ farm: paused, world: testWorld, seed })
  if (!boss) throw new Error('expected the boss')
  const endsAt = boss.log.endMs

  const { farm: after, ...report } = settleFarm({
    farm: paused,
    now: endsAt + 5000,
    world: testWorld,
    seed,
  })

  expect(boss.log.outcome).toBe('defeat')
  expect(report).toMatchObject({ bossVictories: 0, bossDefeats: 1, defeats: 0, bits: 0, dna: {} })
  expect(after).toMatchObject({
    map: 'arena',
    status: 'farming',
    leftAt: null,
    nextBattleAt: endsAt + DEFEAT_REST_MS,
    battleIndex: 1,
    bossClocks: { lair: 60_000 },
    bossCalled: false,
    team: [
      { hp: maxHp({ sheet: agumon, level: 1, size: 100 }) },
      { hp: maxHp({ sheet: gabumon, level: 1, size: 100 }) },
    ],
  })
  expect(nextFarmBattle({ farm: after, world: testWorld, seed })?.mode).toBe('farm')
})

test('an impasse with the boss earns nothing and the farm goes on', () => {
  // Two walls with no ATK nor SKI never finish each other: the battle stops at the 120 s cap.
  const wall = { ...agumon, distribution: { vit: 0.5, atk: 0, ski: 0, def: 0.5 } }
  const world: World = {
    ...testWorld,
    species: { ...testWorld.species, wall: { ...wall, line: 'wall', state: 'approved' } },
    maps: [
      {
        id: 'stalemate',
        enemies: ['wall'],
        levels: { min: 1, max: 1 },
        ticketChance: 0,
        boss: [{ species: 'wall', level: 1, size: 100 }],
        unlock: { accountLevel: 1 },
      },
    ],
  }
  const { start, seed } = due({
    map: 'stalemate',
    team: [{ digimon: digimon('wall', 1), hp: 100 }],
  })
  const { farm: after, ...report } = settleFarm({ farm: start, now: 125_000, world, seed })

  expect(report).toMatchObject({ bossVictories: 0, bossDefeats: 0, bits: 0, dna: {} })
  expect(after).toMatchObject({
    status: 'farming',
    battleIndex: 1,
    nextBattleAt: 122_000,
    bossClocks: {},
  })
})

test('the skills of the boss fight run in the chosen order, skipping the fallen', () => {
  // Quiet allies and an inert boss, so that only the order of the skills changes the battle.
  const approved = (sheet: Sheet, line: string) => ({ ...sheet, line, state: 'approved' as const })
  const world: World = {
    ...testWorld,
    species: {
      ...testWorld.species,
      quietAgumon: approved(quiet(agumon), 'agumon'),
      quietGabumon: approved(quiet(gabumon), 'gabumon'),
      target: approved(virusTarget, 'target'),
    },
    maps: [
      {
        id: 'den',
        enemies: ['gabumon'],
        levels: { min: 1, max: 1 },
        ticketChance: 0,
        boss: [{ species: 'target', level: 1, size: 100 }],
        unlock: { accountLevel: 1 },
      },
    ],
  }
  const hp = (sheet: Sheet) => maxHp({ sheet, level: 1, size: 100 })
  const { start, seed } = due({
    map: 'den',
    team: [
      { digimon: digimon('agumon', 1), hp: 0 },
      { digimon: digimon('quietGabumon', 1), hp: hp(gabumon) },
      { digimon: digimon('quietAgumon', 1), hp: hp(agumon) },
    ],
    skillOrder: [3, 1, 2],
  })
  const next = nextFarmBattle({ farm: start, world, seed })
  const fight = (skillOrder: readonly (1 | 2 | 3)[]) =>
    simulateBattle({
      mode: 'boss',
      allies: [fighter(quiet(gabumon)), fighter(quiet(agumon))],
      enemies: [fighter(virusTarget)],
      tamer: { kind: 'atk', bonus: 0.1 },
      skillOrder,
      // Every boss fight starts both bars at 60 (B6).
      startEnergy: 600,
    })

  // Agumon, third in the team and second on the field, goes first.
  expect(next?.log).toEqual(fight([2, 1]))
  expect(next?.log).not.toEqual(fight([1, 2]))
})

test('settling in steps fills the same bar as settling once', () => {
  const start = farm({ map: 'lair', ...strongTeam() })
  const settle = (from: Farm, now: number) =>
    settleFarm({ farm: from, now, world: testWorld, seed: 'farm-1' }).farm
  for (const until of [500_000, 2 * 3_600_000]) {
    expect(settle(settle(start, 0.3 * until), until)).toEqual(settle(start, until))
  }
})

test('offline the boss never shows up, and a full bar starts over', () => {
  // PROG12 and HUNT6: no boss offline, and time away resets the cycle.
  const start = farm({ map: 'lair', ...strongTeam(), bossClocks: { lair: CYCLE }, onlineUntil: 0 })
  const away = settleFarm({ farm: start, now: 3_600_000, world: testWorld, seed: 'farm-1' })

  expect(away.bossVictories).toBe(0)
  expect(away.victories).toBe(900)
  expect(away.farm.bossClocks).toEqual({})
})

test('time away resets the clock even when the offline quota of the day is spent', () => {
  const start = farm({
    map: 'lair',
    bossClocks: { lair: CYCLE - 1 },
    onlineUntil: 0,
    // The server day turns at 3 h UTC, so the first hour of the epoch is still day -1.
    offline: { day: -1, usedMs: 6 * 3_600_000 },
  })
  const away = settleFarm({ farm: start, now: 3_600_000, world: testWorld, seed: 'farm-1' })

  expect(away.victories).toBe(0)
  expect(away.farm.bossClocks).toEqual({})
})

// `count` boss fights of a strong team, each on its own battle index, added up.
function bossRuns(count: number, world: World = testWorld) {
  const total = { bossVictories: 0, tickets: 0, eggs: [] as { line: string; grade: string }[] }
  let dna = 0
  for (let battleIndex = 0; battleIndex < count; battleIndex++) {
    const start = farm({ map: 'lair', ...strongTeam(), battleIndex, bossCalled: true })
    const boss = nextFarmBattle({ farm: start, world, seed: 'farm-1' })
    if (!boss) throw new Error('expected the boss')
    const paid = settleFarm({ farm: start, now: boss.log.endMs, world, seed: 'farm-1' })
    total.bossVictories += paid.bossVictories
    total.tickets += paid.tickets
    total.eggs.push(...paid.eggs)
    dna += paid.dna.agumon ?? 0
  }
  return { ...total, dna }
}

test('a farm boss victory rolls once for a Hunt ticket, at the chance of its map', () => {
  // HUNT8: one roll per victory of the pair, not per member; the lair has Map 3's 35%. Common
  // victories give none, and the boss drops no chip (HUNT4).
  const { bossVictories, tickets } = bossRuns(280)

  expect(bossVictories).toBe(280)
  expect(tickets / bossVictories).toBeGreaterThan(0.25)
  expect(tickets / bossVictories).toBeLessThan(0.45)
  const common = settleFarm({
    farm: farm({ team: [{ digimon: digimon('agumon', 100), hp: 10_000 }] }),
    now: 3_600_000,
    world: testWorld,
    seed: 'farm-1',
  })
  expect(common.victories).toBeGreaterThan(20)
  expect(common.tickets).toBe(0)
})

test('a farm boss drops an egg of its line one time in twenty, at +0', () => {
  // HUNT2: 5% per boss, at the universal grade odds.
  const { eggs } = bossRuns(280)

  expect(eggs.length).toBeGreaterThan(4)
  expect(eggs.length).toBeLessThan(30)
  expect(eggs.every((egg) => egg.line === 'agumon')).toBe(true)
  expect(eggs.every((egg) => ['D', 'C', 'B', 'A', 'S'].includes(egg.grade))).toBe(true)
})

test('an evolved farm boss pays DNA and eggs of its Rookie line at the usual odds', () => {
  // PVE23: 5 DNA and a 5% egg, as any farm boss.
  const world: World = {
    ...testWorld,
    species: {
      ...testWorld.species,
      greymon: { ...agumon, stage: 'champion', line: 'agumon', state: 'approved' },
    },
    maps: testWorld.maps.map((map) =>
      map.id === 'lair' ? { ...map, boss: [{ species: 'greymon', level: 5, size: 100 }] } : map,
    ),
  }
  const { bossVictories, eggs, dna } = bossRuns(280, world)

  expect(bossVictories).toBe(280)
  expect(dna).toBe(5 * bossVictories)
  expect(eggs.length).toBeGreaterThan(6)
  expect(eggs.length).toBeLessThan(34)
  expect(eggs.every((egg) => egg.line === 'agumon')).toBe(true)
})

test('a map without a boss never meets one', () => {
  const { farm: after, bossVictories } = settleFarm({
    farm: farm(),
    now: 3_600_000,
    world: testWorld,
    seed: 'farm-1',
  })

  expect(bossVictories).toBe(0)
  expect(after.bossClocks).toEqual({})
})

test('each map keeps its own clock: only the map in farm runs, the others wait paused', () => {
  // HUNT6: a clock per map, never shared or carried over.
  const start = farm({ map: 'lair', bossClocks: { arena: CYCLE - 1 } })
  const { farm: after } = settleFarm({ farm: start, now: 2000, world: testWorld, seed: 'farm-1' })

  expect(after.bossClocks).toEqual({ arena: CYCLE - 1, lair: 4000 })
})

// A team that wins every battle in 2 s, then rests 2 s: a battle starts every 4 s.
const strongTeam = (): Partial<Farm> => ({
  team: [{ digimon: digimon('agumon', 100), hp: 10_000 }],
  potions: potions({ superior: 1_000 }),
})

// The farm from `from` to `until` as a player online sees it: a request every second. Returns the
// farm then and when the bar first let the player call the boss, if it did.
function play(start: Farm, from: number, until: number) {
  let current = start
  let readyAt: number | null = null
  for (let now = from + 1000; now <= until; now += 1000) {
    current = settleFarm({ farm: current, now, world: testWorld, seed: 'farm-1' }).farm
    if (readyAt === null && callBoss({ farm: current, world: testWorld, now })) readyAt = now
  }
  return { farm: current, readyAt }
}

test('a cycle split by the Hub fills when its tenth minute is farmed, not before', () => {
  // HUNT5 and HUNT6: nine and a half minutes on the map, a minute at the Hub, then back.
  const first = play(farm({ map: 'lair', ...strongTeam() }), 0, 570_000)
  expect(first.readyAt).toBeNull()
  const kept = bossClocksOnLeave({ farm: first.farm, world: testWorld, now: 570_000 })
  expect(kept).toEqual({ lair: 570_000 })
  const hub = { ...first.farm, status: 'stopped' as const, leftAt: 570_000, bossClocks: kept }
  const waited = settleFarm({ farm: hub, now: 630_000, world: testWorld, seed: 'farm-1' }).farm
  expect(waited.bossClocks).toEqual({ lair: 570_000 })
  const back = { ...waited, status: 'farming' as const, leftAt: null, nextBattleAt: 630_000 }
  expect(play(back, 630_000, 700_000).readyAt).toBe(660_000)
})

test("leaving the map keeps the farm time it really had, not the battle's end or the rest ahead", () => {
  // HUNT6: the clock pauses when the team leaves, so the battle under way counts up to that moment.
  const fighting = farm({ map: 'lair', bossClocks: { lair: 60_000 }, nextBattleAt: 10_000 })
  expect(bossClocksOnLeave({ farm: fighting, world: testWorld, now: 15_000 })).toEqual({
    lair: 65_000,
  })

  // Settled, a battle already counts the rest up to the next one: leaving before then gives it back.
  const resting = farm({ map: 'lair', bossClocks: { lair: 60_000 }, nextBattleAt: 20_000 })
  expect(bossClocksOnLeave({ farm: resting, world: testWorld, now: 18_000 })).toEqual({
    lair: 58_000,
  })

  // Only the map in farm moves, and nothing moves when the farm is already stopped.
  const others = farm({ map: 'lair', bossClocks: { arena: 30_000 }, nextBattleAt: 0 })
  expect(bossClocksOnLeave({ farm: others, world: testWorld, now: 5000 })).toEqual({
    arena: 30_000,
    lair: 5000,
  })
  const stopped = farm({ ...fighting, status: 'stopped', leftAt: 9000 })
  expect(bossClocksOnLeave({ farm: stopped, world: testWorld, now: 15_000 })).toEqual({
    lair: 60_000,
  })
  // A map without a boss has no clock to keep.
  const plain = farm({ map: 'forest', nextBattleAt: 0 })
  expect(bossClocksOnLeave({ farm: plain, world: testWorld, now: 5000 })).toEqual({})
})

test('leaving once the boss was called gives it up, with its clock at zero', () => {
  // B7.1: giving up equals a defeat, in the fight or in the rest before it.
  const start = farm({ map: 'lair', bossClocks: { lair: CYCLE, arena: 30_000 } })
  const called = { ...start, ...callBoss({ farm: start, world: testWorld, now: 0 }) }
  for (const now of [1000, 3000]) {
    expect(bossClocksOnLeave({ farm: called, world: testWorld, now })).toEqual({ arena: 30_000 })
  }
})

test('a full bar waits paused out of the map, and ten minutes out of combat reset it too', () => {
  // HUNT6 holds for a full bar as for any other.
  const start = farm({ map: 'lair', bossClocks: { lair: CYCLE }, nextBattleAt: 0 })
  const kept = bossClocksOnLeave({ farm: start, world: testWorld, now: 5000 })
  expect(kept).toEqual({ lair: CYCLE })
  const hub = { ...start, status: 'stopped' as const, leftAt: 5000, bossClocks: kept }
  const at = (now: number) => settleFarm({ farm: hub, now, world: testWorld, seed: '' }).farm
  expect(at(605_000).bossClocks).toEqual({ lair: CYCLE })
  expect(at(605_001).bossClocks).toEqual({})
})

test('a defeat keeps the bar where it is, the count before the next battle included', () => {
  const start = farm({
    map: 'arena',
    team: [{ digimon: digimon('agumon', 1), hp: 130 }],
    bossClocks: { arena: 60_000, lair: 120_000 },
  })
  const battle = nextFarmBattle({ farm: start, world: testWorld, seed: 'farm-1' })
  if (!battle) throw new Error('no battle')
  const fellAt = battle.log.endMs
  const at = (now: number) => {
    const { farm: after } = settleFarm({ farm: start, now, world: testWorld, seed: 'farm-1' })
    return bossClocksOnLeave({ farm: after, world: testWorld, now })
  }
  for (const later of [0, 5000, DEFEAT_REST_MS]) {
    expect(at(fellAt + later)).toEqual({ arena: 60_000 + fellAt + later, lair: 120_000 })
  }
})

test('a full bar stays full through the count after a defeat', () => {
  const start = farm({
    map: 'arena',
    team: [{ digimon: digimon('agumon', 1), hp: 130 }],
    bossClocks: { arena: CYCLE },
  })
  const fellAt = nextFarmBattle({ farm: start, world: testWorld, seed: 'farm-1' })?.log.endMs ?? 0
  const { farm: after } = settleFarm({ farm: start, now: fellAt, world: testWorld, seed: 'farm-1' })
  expect(bossClocksOnLeave({ farm: after, world: testWorld, now: fellAt })).toEqual({
    arena: CYCLE,
  })
})

test('leaving while the called boss still waits only calls it off: the bar stays full', () => {
  const start = farm({ map: 'lair', bossClocks: { lair: CYCLE } })
  const called = { ...start, ...callBoss({ farm: start, world: testWorld, now: 500 }) }
  expect(bossClocksOnLeave({ farm: called, world: testWorld, now: 1000 })).toEqual({ lair: CYCLE })
  expect(restartFarm({ farm: called, world: testWorld, now: 1000 }).bossCalled).toBe(false)
})

test('more than a minute without a request resets every clock, even at the Hub', () => {
  // HUNT6: offline for more than 1 min, the brief-disconnection tolerance, resets the progress,
  // although the farm itself stays online a while longer (DEV-40).
  const stopped = farm({
    status: 'stopped',
    leftAt: 0,
    bossClocks: { lair: 60_000 },
    lastSeenAt: 0,
    onlineUntil: 120_000,
  })

  expect(
    settleFarm({ farm: stopped, now: 60_000, world: testWorld, seed: '' }).farm.bossClocks,
  ).toEqual({ lair: 60_000 })
  expect(
    settleFarm({ farm: stopped, now: 60_001, world: testWorld, seed: '' }).farm.bossClocks,
  ).toEqual({})
})
