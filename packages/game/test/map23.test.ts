import { expect, test } from 'vitest'
import {
  type BattleEvent,
  type BattleLog,
  type Combatant,
  type Sheet,
  simulateBattle,
} from '../src'
import { agumon, fighter, virusTarget, withTrait } from './fixtures'

// The Alpha passives of Maps 2 and 3 (GDD 5.2.3, 5.2.4, 5.4.2, 5.4.3, 5.6.2, 5.6.3) and the order
// of reactions (PC02).

type Hit = Extract<BattleEvent, { kind: 'hit' }>

const hits = (log: BattleLog, side: 'ally' | 'enemy', cause: Hit['cause'] = 'basic') =>
  log.events.flatMap((event) =>
    event.kind === 'hit' && event.cause === cause && event.source.side === side ? [event] : [],
  )

// An enemy that hurts with its basics but never fills its bar.
const brute: Sheet = { ...agumon, basic: { ...agumon.basic, energy: 0 } }

// A brute that takes a long time to fall.
const tank: Sheet = { ...brute, distribution: { vit: 0.7, atk: 0.2, ski: 0.05, def: 0.05 } }

// A tough target that never hurts and never fills its bar.
const dummy: Sheet = { ...virusTarget, distribution: { vit: 0.95, atk: 0, ski: 0, def: 0.05 } }

const every = (sheet: Sheet, intervalMs: number): Sheet => ({
  ...sheet,
  basic: { ...sheet.basic, intervalMs },
})

const farm = (allies: Combatant[], enemies: Combatant[], seed?: string) =>
  simulateBattle({
    mode: 'farm',
    allies: allies as [Combatant],
    enemies: enemies as [Combatant],
    ...(seed === undefined ? {} : { seed }),
  })

test('a strike back resolves right after the impact that sets it off, before the next basic (PC02)', () => {
  const etemon = withTrait(every(brute, 60_000), {
    kind: 'counter',
    every: 3,
    share: 0.4,
    cooldownMs: 3000,
  })
  const log = farm(
    [fighter(etemon, { level: 40 })],
    [fighter(every(tank, 500)), fighter(every(tank, 500))],
  )
  // Two basics at 0.5 s, two at 1 s: the third, from slot 1, sets it off before slot 2 strikes.
  const atOne = log.events.filter((event) => event.kind === 'hit' && event.atMs === 1000)
  expect(atOne.map((event) => event.kind === 'hit' && [event.source.side, event.cause])).toEqual([
    ['enemy', 'basic'],
    ['ally', 'counter'],
    ['enemy', 'basic'],
  ])
})

const recoil = (share: number, cap: number) =>
  ({ kind: 'recoil', share, cap, cooldownMs: 1800 }) as const

test('Cold Recoil: a share of the direct HP lost strikes the aggressor right away, at most every 1.8 s (GOM-B)', () => {
  const gomamon = withTrait(every(tank, 60_000), recoil(0.2, 0.25))
  const log = farm([fighter(gomamon, { level: 20 })], [fighter(every(tank, 500))])
  const recoils = hits(log, 'ally', 'counter')
  // Basics every 0.5 s: the one at 0.5 s sets it off, those up to 2 s fall in the cooldown.
  expect(recoils.slice(0, 3).map(({ atMs }) => atMs)).toEqual([500, 2500, 4500])
  expect(recoils.every(({ origin, target }) => origin === 'recoil' && target.slot === 1)).toBe(true)
  const first = log.events.findIndex((event) => event.kind === 'hit' && event.atMs === 500)
  expect(log.events[first + 1]).toMatchObject({ kind: 'hit', cause: 'counter', atMs: 500 })
})

test('a recoil is the smaller of its share of the HP lost and its cap of the holder ATK (GOM-B, IKK-A)', () => {
  const run = (share: number, cap: number) =>
    hits(
      farm(
        [fighter(withTrait(every(agumon, 60_000), recoil(share, cap)), { level: 30 })],
        [fighter(every(tank, 2000), { level: 30 })],
      ),
      'ally',
      'counter',
    )[0]?.damage ?? 0
  // A cap far above the share: twice the share, twice the recoil, within the rounding.
  expect(Math.abs(run(0.4, 10) - 2 * run(0.2, 10))).toBeLessThanOrEqual(1)
  // A cap below the share: the share no longer matters.
  expect(run(0.4, 0.01)).toBe(run(0.2, 0.01))
  expect(run(0.2, 0.01)).toBeLessThan(run(0.2, 10))
})

test('a recoil never sets off another recoil (GOM-B)', () => {
  const holder = withTrait(every(tank, 2000), recoil(0.2, 0.25))
  const log = farm([fighter(holder)], [fighter(every(holder, 3000))])
  const atTwo = log.events.filter((event) => event.kind === 'hit' && event.atMs === 2000)
  expect(atTwo.map((event) => event.kind === 'hit' && [event.source.side, event.origin])).toEqual([
    ['ally', undefined],
    ['enemy', 'recoil'],
  ])
})

const boss = (allies: Combatant[], enemies: Combatant[], startEnergy = 0) =>
  simulateBattle({
    mode: 'boss',
    allies: allies as [Combatant],
    enemies: enemies as [Combatant],
    startEnergy,
  })

test('a recoil from a skill waits for the end of its hits, which no enemy action splits (H22, GOM-B)', () => {
  const volley: Sheet = {
    ...brute,
    basic: { intervalMs: 2000, energy: 1000, coefficient: 0 },
    skill: {
      executionMs: 1000,
      applicationMs: 500,
      effects: [{ kind: 'damage', target: 'firstEnemy', coefficient: 1, hits: 3 }],
    },
  }
  const gomamon = withTrait(every(tank, 60_000), recoil(0.2, 0.25))
  const log = boss([fighter(volley, { level: 20 })], [fighter(gomamon, { level: 20 })])
  const landing = log.events.filter((event) => event.kind === 'hit' && event.atMs === 2500)
  expect(landing.map((event) => event.kind === 'hit' && [event.cause, event.origin])).toEqual([
    ['skill', undefined],
    ['skill', undefined],
    ['skill', undefined],
    ['counter', 'recoil'],
  ])
})

test('a strike back is direct damage that a recoil answers (provisional)', () => {
  const etemon = withTrait(every(tank, 60_000), {
    kind: 'counter',
    every: 1,
    share: 0.4,
    cooldownMs: 3000,
  })
  const gomamon = withTrait(every(tank, 2000), recoil(0.2, 0.25))
  const log = farm([fighter(gomamon, { level: 20 })], [fighter(etemon, { level: 20 })])
  const atTwo = log.events.filter((event) => event.kind === 'hit' && event.atMs === 2000)
  expect(atTwo.map((event) => event.kind === 'hit' && [event.cause, event.origin])).toEqual([
    ['basic', undefined],
    ['counter', undefined],
    ['counter', 'recoil'],
  ])
})

test('the Draconic Bond also softens a strike back and a recoil, and no other basic guard does (DRU-A, provisional)', () => {
  const etemon = withTrait(every(tank, 60_000), {
    kind: 'counter',
    every: 1,
    share: 0.4,
    cooldownMs: 0,
  })
  const run = (sheet: Sheet, partner = false) => {
    const team = [fighter(sheet, { level: 20 })]
    if (partner) team.push({ ...fighter(every(dummy, 60_000)), species: 'partner' })
    return hits(farm(team, [fighter(etemon, { level: 20 })]), 'enemy', 'counter')[0]?.damage ?? 0
  }
  const plain = every(tank, 2000)
  const bonded: Sheet = { ...plain, bond: { partner: 'partner', basicDamageTaken: 0.85 } }
  const henry = withTrait(plain, {
    kind: 'basicDamageWhileHealthy',
    share: 0,
    factor: 1,
    basicTaken: 0.5,
  })
  expect(run(bonded, true)).toBe(Math.round(run(plain, true) * 0.85))
  expect(run(henry)).toBe(run(plain))
})

// Within a point of `expected`, the rounding of a damage multiplied after the fact.
const near = (actual: number | undefined, expected: number) =>
  expect(Math.abs((actual ?? 0) - expected)).toBeLessThanOrEqual(1)

const layerOf = (factor: number, allies?: number) =>
  ({ kind: 'layer', every: 3, factor, ...(allies === undefined ? {} : { allies }) }) as const

test('Rocky Shell: three basic impacts taken arm a layer that cuts the next one by 30%; that one does not count (GOT-B)', () => {
  const gotsumon = withTrait(every(dummy, 60_000), layerOf(0.7))
  const log = farm([fighter(gotsumon, { level: 10 })], [fighter(tank, { level: 20 })])
  const taken = hits(log, 'enemy').map(({ damage }) => damage)
  const plain = taken[0] ?? 0
  expect(taken.slice(0, 3)).toEqual([plain, plain, plain])
  near(taken[3], plain * 0.7)
  expect(taken.slice(4, 7)).toEqual([plain, plain, plain])
  near(taken[7], plain * 0.7)
  const layers = log.events.filter((event) => event.kind === 'layer' || event.kind === 'layerSpent')
  expect(layers.slice(0, 2)).toEqual([
    {
      kind: 'layer',
      atMs: 6000,
      source: { side: 'ally', slot: 1 },
      target: { side: 'ally', slot: 1 },
      factor: 0.7,
    },
    {
      kind: 'layerSpent',
      atMs: 8000,
      source: { side: 'ally', slot: 1 },
      target: { side: 'ally', slot: 1 },
    },
  ])
})

test('Guardian Shell: the third impact on Gogmamon arms its own layer and a weaker one on each ally (GOG-B)', () => {
  const gogmamon = withTrait(every(dummy, 60_000), layerOf(0.7, 0.85))
  const ally = every(dummy, 60_000)
  const taunt: Sheet = {
    ...every(dummy, 60_000),
    basic: { intervalMs: 60_000, energy: 0, coefficient: 0 },
  }
  // The brute hits Gogmamon in slot 1 only; the ally in slot 2 holds its layer.
  const log = farm(
    [fighter(gogmamon), fighter(ally), fighter(taunt)],
    [fighter(tank, { level: 20 })],
  )
  const armed = log.events.filter((event) => event.kind === 'layer')
  expect(
    armed.slice(0, 3).map((event) => event.kind === 'layer' && [event.target.slot, event.factor]),
  ).toEqual([
    [1, 0.7],
    [2, 0.85],
    [3, 0.85],
  ])
})

test("an ally's layer goes when Gogmamon falls (GOG-B)", () => {
  // Six basics fell it; the third armed the layers.
  const gogmamon = withTrait(every(dummy, 60_000), layerOf(0.7, 0.85))
  const log = farm(
    [fighter(gogmamon), fighter(every(dummy, 60_000))],
    [fighter(tank, { level: 20 })],
  )
  const fall = log.events.find((event) => event.kind === 'defeat')
  const spent = log.events.filter((event) => event.kind === 'layerSpent' && event.target.slot === 2)
  expect(fall).toBeDefined()
  expect(spent[0]?.atMs).toBe(fall?.atMs)
})

test('Frost Armor: three basic impacts arm a layer; the fourth spends it and slows its aggressor by 25% for 4 s (ICE-B)', () => {
  const icemon = withTrait(every(dummy, 60_000), {
    kind: 'slowLayer',
    every: 3,
    intensity: 0.25,
    durationMs: 4000,
  })
  const log = farm([fighter(icemon, { level: 10 })], [fighter(tank, { level: 20 })])
  const ally = { side: 'ally', slot: 1 }
  const enemy = { side: 'enemy', slot: 1 }
  const steps = log.events.filter(
    (event) => event.kind === 'layer' || event.kind === 'layerSpent' || event.kind === 'modifier',
  )
  expect(steps.slice(0, 3)).toEqual([
    { kind: 'layer', atMs: 6000, source: ally, target: ally },
    { kind: 'layerSpent', atMs: 8000, source: ally, target: ally },
    {
      kind: 'modifier',
      atMs: 8000,
      source: ally,
      target: enemy,
      property: 'basicRate',
      direction: 'debuff',
      intensity: 0.25,
      untilMs: 12_000,
    },
  ])
  // It never cuts the damage.
  const taken = hits(log, 'enemy').map(({ damage }) => damage)
  expect(taken[3]).toBe(taken[0])
})

test('Time Distortion: every third natural basic slows the fastest enemy by 25% for 4 s (MET-B)', () => {
  const meteormon = withTrait(brute, {
    kind: 'slowFastest',
    every: 3,
    intensity: 0.25,
    durationMs: 4000,
  })
  const log = farm(
    [fighter(meteormon)],
    [fighter(every(dummy, 60_000), { level: 20 }), fighter(every(dummy, 1000), { level: 20 })],
  )
  const slows = log.events.filter((event) => event.kind === 'modifier')
  expect(slows.slice(0, 2)).toMatchObject([
    {
      atMs: 6000,
      target: { side: 'enemy', slot: 2 },
      property: 'basicRate',
      intensity: 0.25,
      untilMs: 10_000,
    },
    { atMs: 12_000, target: { side: 'enemy', slot: 2 } },
  ])
})

const swiftWings = {
  kind: 'extraImpacts',
  every: 4,
  impacts: [{ coefficient: 0.5, energy: 60, target: 'front' }],
} as const

test('Swift Wings: every fourth natural basic adds an extra basic of 50% on the front enemy, worth 6 energy (HAW-B)', () => {
  const hawkmon = withTrait({ ...brute, basic: { ...brute.basic, energy: 100 } }, swiftWings)
  const log = boss([fighter(hawkmon, { level: 10 })], [fighter(dummy, { level: 30 })])
  const basics = hits(log, 'ally')
  const extras = basics.filter(({ origin }) => origin === 'extra')
  // The extras never count as natural basics, so the fourth and the eighth set them off.
  expect(extras.slice(0, 2).map(({ atMs }) => atMs)).toEqual([8000, 16_000])
  near(extras[0]?.damage, (basics[0]?.damage ?? 0) * 0.5)
  const energy = log.events.flatMap((event) =>
    event.kind === 'energy' && event.side === 'ally' && event.atMs === 8000 ? [event.energy] : [],
  )
  expect(energy).toEqual([400, 460])
})

const aerialArrows = {
  kind: 'extraImpacts',
  every: 4,
  impacts: [
    { coefficient: 0.25, energy: 30, target: 'front' },
    { coefficient: 0.25, energy: 30, target: 'random' },
  ],
} as const

test('Aerial Arrows: two extras of 25%, the first on the front enemy and the second drawn, 3 energy each (AQU-B)', () => {
  const aquilamon = withTrait({ ...brute, basic: { ...brute.basic, energy: 100 } }, aerialArrows)
  const targets = (seed: string) => {
    const log = simulateBattle({
      mode: 'boss',
      allies: [fighter(aquilamon, { level: 10 })],
      enemies: [fighter(dummy, { level: 30 }), fighter(dummy, { level: 30 })],
      seed,
    })
    const extras = hits(log, 'ally').filter(({ origin }) => origin === 'extra')
    const energy = log.events.flatMap((event) =>
      event.kind === 'energy' && event.side === 'ally' && event.atMs === 8000 ? [event.energy] : [],
    )
    return { slots: extras.slice(0, 2).map(({ target }) => target.slot), energy }
  }
  const drawn = ['a', 'b', 'c', 'd', 'e', 'f'].map(targets)
  expect(drawn.every(({ slots }) => slots[0] === 1)).toBe(true)
  expect(new Set(drawn.map(({ slots }) => slots[1]))).toEqual(new Set([1, 2]))
  expect(drawn[0]?.energy).toEqual([400, 430, 460])
})

test('a Taunt holds every extra, the drawn ones too (AQU-B, GAR-B, PC11)', () => {
  const barrage = {
    kind: 'extraImpacts',
    every: 1,
    impacts: [
      { coefficient: 0.25, energy: 30, target: 'random' },
      { coefficient: 0.25, energy: 30, target: 'random' },
    ],
  } as const
  const taunter: Sheet = {
    ...dummy,
    basic: { intervalMs: 60_000, energy: 1000, coefficient: 0 },
    skill: {
      executionMs: 500,
      applicationMs: 100,
      effects: [{ kind: 'taunt', target: 'allEnemies', durationMs: 60_000 }],
    },
  }
  const log = boss(
    [fighter(withTrait(brute, barrage), { level: 10 })],
    [fighter(dummy, { level: 30 }), fighter(taunter, { level: 30 })],
    1000,
  )
  const taunt = log.events.find((event) => event.kind === 'taunt')
  // The first six after the taunt, while the taunter stands.
  const extras = hits(log, 'ally')
    .filter(({ origin, atMs }) => origin === 'extra' && atMs > (taunt?.atMs ?? Infinity))
    .slice(0, 6)
  expect(extras).toHaveLength(6)
  expect(extras.every(({ target }) => target.slot === 2)).toBe(true)
})

test('an extra counts as a basic impact taken, as for a strike back (provisional)', () => {
  const etemon = withTrait(every(dummy, 60_000), {
    kind: 'counter',
    every: 5,
    share: 0.4,
    cooldownMs: 0,
  })
  const log = farm(
    [fighter(withTrait(brute, swiftWings), { level: 10 })],
    [fighter(etemon, { level: 30 })],
  )
  // Four natural basics and the extra of the fourth, at 8 s.
  expect(hits(log, 'enemy', 'counter')[0]?.atMs).toBe(8000)
})

test('Guardian Barrage: every fourth natural basic, an extra of 25% on a drawn enemy, then a shield of 10% SKI on a drawn ally for 5 s, no energy (SIL-A, PC11)', () => {
  const silphymon = withTrait(
    { ...brute, basic: { ...brute.basic, energy: 100 } },
    {
      kind: 'extraImpacts',
      every: 4,
      impacts: [{ coefficient: 0.25, energy: 0, target: 'random' }],
      shield: { coefficient: 0.1, durationMs: 5000 },
    },
  )
  const log = boss(
    [fighter(silphymon, { level: 10 }), fighter(dummy)],
    [fighter(dummy, { level: 30 })],
  )
  // The silent ally in slot 2 and the enemy act after it at 8 s.
  const atEight = log.events.filter((event) => event.atMs === 8000).slice(0, 4)
  expect(
    atEight.map((event) => [event.kind, event.kind === 'hit' ? event.origin : undefined]),
  ).toEqual([
    ['hit', undefined],
    ['energy', undefined],
    ['hit', 'extra'],
    ['shield', undefined],
  ])
  expect(atEight[3]).toMatchObject({ source: { side: 'ally', slot: 1 }, untilMs: 13_000 })
})

test('no Guardian Barrage shield once its impact ended the battle (PC11)', () => {
  const silphymon = withTrait(brute, {
    kind: 'extraImpacts',
    every: 1,
    impacts: [{ coefficient: 0.25, energy: 0, target: 'random' }],
    shield: { coefficient: 0.1, durationMs: 5000 },
  })
  const frail: Sheet = { ...dummy, distribution: { vit: 0.05, atk: 0, ski: 0, def: 0.95 } }
  const log = farm([fighter(silphymon, { level: 30 })], [fighter(frail)])
  expect(log.outcome).toBe('victory')
  expect(log.events.some((event) => event.kind === 'shield')).toBe(false)
})

test("a drawn extra on Gogmamon's ally spends its layer at 85% (GOG-B)", () => {
  const gogmamon = withTrait(every(dummy, 60_000), layerOf(0.7, 0.85))
  const garudamon = withTrait(brute, {
    kind: 'extraImpacts',
    every: 1,
    impacts: [{ coefficient: 1, energy: 0, target: 'random' }],
  })
  const log = farm(
    [fighter(gogmamon, { level: 30 }), fighter(every(dummy, 60_000), { level: 30 })],
    [fighter(garudamon, { level: 10 })],
  )
  const spent = log.events.find((event) => event.kind === 'layerSpent' && event.target.slot === 2)
  const onAlly = hits(log, 'enemy').filter(({ target }) => target.slot === 2)
  const protectedHit = onAlly.find(({ atMs }) => atMs === spent?.atMs)
  const plainHit = onAlly.find(({ atMs }) => atMs !== spent?.atMs)
  expect(spent).toBeDefined()
  near(protectedHit?.damage, (plainHit?.damage ?? 0) * 0.85)
})

const ceaseless = { kind: 'atkStreak', perBasic: 0.05, cap: 0.15 } as const

test('Ceaseless Assault: each basic in a row on one enemy raises ATK 5% for the next, up to 15% (MON-B)', () => {
  const run = (sheet: Sheet) =>
    farm([fighter(sheet, { level: 10 })], [fighter(dummy, { level: 30 })])
  const plain = hits(run(brute), 'ally')[0]?.damage ?? 0
  const log = run(withTrait(brute, ceaseless))
  const taken = hits(log, 'ally').map(({ damage }) => damage)
  expect(taken[0]).toBe(plain)
  near(taken[1], plain * 1.05)
  near(taken[2], plain * 1.1)
  near(taken[3], plain * 1.15)
  near(taken[5], plain * 1.15)
  const stacks = log.events.filter((event) => event.kind === 'stack')
  expect(stacks.map((event) => event.kind === 'stack' && [event.atMs, event.intensity])).toEqual([
    [2000, 0.05],
    [4000, 0.1],
    [6000, 0.15],
  ])
})

test('the streak starts over before the first basic on another enemy (MON-B, STR-B)', () => {
  const frail: Sheet = { ...dummy, distribution: { vit: 0.2, atk: 0, ski: 0, def: 0.8 } }
  const log = farm(
    [fighter(withTrait(brute, ceaseless), { level: 10 })],
    [fighter(frail), fighter(dummy, { level: 30 })],
  )
  const switched = hits(log, 'ally').find(({ target }) => target.slot === 2)
  const reset = log.events.find((event) => event.kind === 'stack' && event.intensity === 0)
  const plain = hits(
    farm([fighter(brute, { level: 10 })], [fighter(dummy, { level: 30 })]),
    'ally',
  )[0]
  expect(reset).toMatchObject({ atMs: switched?.atMs, target: { side: 'enemy', slot: 2 } })
  expect(switched?.damage).toBe(plain?.damage)
  expect(log.events.indexOf(reset as BattleEvent)).toBeLessThan(
    log.events.indexOf(switched as BattleEvent),
  )
})

test('the streak and an ATK buff do not add up: the larger one counts (MON-B, H10)', () => {
  const pumped: Sheet = {
    ...brute,
    basic: { ...brute.basic, energy: 1000 },
    skill: {
      executionMs: 200,
      applicationMs: 100,
      effects: [
        {
          kind: 'buff',
          target: 'self',
          property: 'atk',
          magnitude: { intensity: { base: 0.1, perSki: 0, cap: 0.1 }, durationMs: 60_000 },
        },
      ],
    },
  }
  const run = (sheet: Sheet) =>
    hits(boss([fighter(sheet, { level: 10 })], [fighter(dummy, { level: 30 })], 1000), 'ally').map(
      ({ damage }) => damage,
    )
  const [, buffed] = run(pumped)
  const streaked = run(withTrait(pumped, ceaseless))
  // From the second basic the buff holds; the streak passes it only at 15%, on the fourth.
  expect(streaked.slice(1, 3)).toEqual([buffed, buffed])
  near(streaked[3], ((buffed ?? 0) * 1.15) / 1.1)
})

test('Open Wounds: basics deal 15% more on a target with a Bleed of any origin, never the Bleed (GAO-A)', () => {
  const gaomon: Sheet = {
    ...brute,
    basic: { ...brute.basic, energy: 1000 },
    skill: {
      executionMs: 1000,
      applicationMs: 500,
      effects: [{ kind: 'bleed', target: 'firstEnemy', coefficient: 1, durationMs: 60_000 }],
    },
  }
  const enemy = fighter(every(dummy, 1000), { level: 30 })
  const run = (sheet: Sheet) => boss([fighter(sheet, { level: 10 })], [enemy])
  const plain = run(gaomon)
  const wounded = run(withTrait(gaomon, { kind: 'basicDamageVsBleeding', factor: 1.15 }))
  const [first, second] = hits(wounded, 'ally').map(({ damage }) => damage)
  const [before, after] = hits(plain, 'ally').map(({ damage }) => damage)
  // The first basic comes before the Bleed lands.
  expect(first).toBe(before)
  near(second, (after ?? 0) * 1.15)
  expect(hits(wounded, 'ally', 'bleed')[0]?.damage).toBe(hits(plain, 'ally', 'bleed')[0]?.damage)
})

const presence = { kind: 'defAura', intensity: 0.15 } as const

const selfBuff = (property: 'def' | 'atk', intensity: number): Sheet => ({
  ...every(dummy, 60_000),
  basic: { intervalMs: 60_000, energy: 0, coefficient: 0 },
  skill: {
    executionMs: 200,
    applicationMs: 100,
    effects: [
      {
        kind: 'buff',
        target: 'self',
        property,
        magnitude: {
          intensity: { base: intensity, perSki: 0, cap: intensity },
          durationMs: 120_000,
        },
      },
    ],
  },
})

test('Virus Presence: every living ally, the source too, gets 15% more DEF from the start (GAB-BK-A)', () => {
  const run = (allies: Sheet[]) =>
    boss(
      allies.map((sheet) => fighter(sheet, { level: 10 })),
      [fighter(every(tank, 2000), { level: 20 })],
      1000,
    )
  const aura = run([withTrait(every(dummy, 60_000), presence), every(dummy, 60_000)])
  expect(aura.events.filter((event) => event.kind === 'aura').slice(0, 2)).toEqual([
    {
      kind: 'aura',
      atMs: 0,
      source: { side: 'ally', slot: 1 },
      target: { side: 'ally', slot: 1 },
      intensity: 0.15,
    },
    {
      kind: 'aura',
      atMs: 0,
      source: { side: 'ally', slot: 1 },
      target: { side: 'ally', slot: 2 },
      intensity: 0.15,
    },
  ])
  // Worth a DEF↑ of 15%, which lands at 2.1 s.
  const buffed = run([selfBuff('def', 0.15), every(dummy, 60_000)])
  expect(hits(aura, 'enemy')[1]?.damage).toBe(hits(buffed, 'enemy')[1]?.damage)
})

test('the aura and a DEF↑ do not add up: the larger one counts (GAB-BK-A, H10)', () => {
  const run = (sheet: Sheet) =>
    hits(
      boss([fighter(sheet, { level: 10 })], [fighter(every(tank, 2000), { level: 20 })], 1000),
      'enemy',
    )[1]?.damage
  expect(run(withTrait(selfBuff('def', 0.25), presence))).toBe(run(selfBuff('def', 0.25)))
})

test('a debuff of the PC08 catalog switches the aura off on its carrier; an anticure does not (GAB-BK-A)', () => {
  const debuffer = (property: 'atk' | 'healReceived'): Sheet => ({
    ...every(dummy, 60_000),
    basic: { intervalMs: 60_000, energy: 0, coefficient: 0 },
    skill: {
      executionMs: 200,
      applicationMs: 100,
      effects: [
        {
          kind: 'debuff',
          target: 'firstEnemy',
          property,
          magnitude: { intensity: { base: 0.2, perSki: 0, cap: 0.2 }, durationMs: 3000 },
        },
      ],
    },
  })
  const run = (property: 'atk' | 'healReceived') =>
    boss(
      [fighter(withTrait(every(dummy, 60_000), presence), { level: 10 })],
      [fighter(debuffer(property), { level: 20 }), fighter(every(tank, 2000), { level: 20 })],
      1000,
    ).events.filter((event) => event.kind === 'aura' && event.target.side === 'ally')
  // The first instant is 2 s, the debuff lands at 2.1 s and lasts until 5.1 s.
  expect(run('atk').map((event) => event.kind === 'aura' && [event.atMs, event.intensity])).toEqual(
    [
      [0, 0.15],
      [2100, 0],
      [5100, 0.15],
    ],
  )
  expect(run('healReceived')).toHaveLength(1)
})

test('a taunt holds the aura only until it ends, whatever else happens then (GAB-BK-A, PC08)', () => {
  const taunter: Sheet = {
    ...every(dummy, 60_000),
    basic: { intervalMs: 60_000, energy: 0, coefficient: 0 },
    skill: {
      executionMs: 200,
      applicationMs: 100,
      effects: [{ kind: 'taunt', target: 'allEnemies', durationMs: 3300 }],
    },
  }
  const log = boss(
    [fighter(withTrait(every(dummy, 60_000), presence), { level: 10 })],
    [fighter(taunter, { level: 20 }), fighter(every(tank, 2000), { level: 20 })],
    1000,
  )
  const auras = log.events.filter((event) => event.kind === 'aura' && event.target.side === 'ally')
  // The enemy next acts at 6 s.
  expect(auras.map((event) => event.kind === 'aura' && [event.atMs, event.intensity])).toEqual([
    [0, 0.15],
    [2100, 0],
    [5400, 0.15],
  ])
})

test('the aura goes with its source, and Black auras of one line never add up (GBK-C-A, PAS21)', () => {
  const frail: Sheet = {
    ...every(dummy, 60_000),
    distribution: { vit: 0.05, atk: 0, ski: 0, def: 0.95 },
  }
  const log = farm(
    [
      fighter(withTrait(frail, { kind: 'defAura', intensity: 0.2 })),
      fighter(withTrait(every(dummy, 60_000), presence), { level: 10 }),
    ],
    [fighter(every(tank, 2000), { level: 20 })],
  )
  const fall = log.events.find((event) => event.kind === 'defeat')
  const auras = log.events.filter((event) => event.kind === 'aura')
  expect(
    auras.map(
      (event) =>
        event.kind === 'aura' && [
          event.atMs,
          event.source.slot,
          event.target.slot,
          event.intensity,
        ],
    ),
  ).toEqual([
    [0, 1, 1, 0.2],
    [0, 1, 2, 0.2],
    [fall?.atMs, 2, 2, 0.15],
  ])
})

test('an extra is no natural basic: it sets off no Bleed on its attacker (HAW-B, H33)', () => {
  const bleeder: Sheet = {
    ...every(dummy, 60_000),
    basic: { intervalMs: 60_000, energy: 0, coefficient: 0 },
    skill: {
      executionMs: 200,
      applicationMs: 100,
      effects: [{ kind: 'bleed', target: 'firstEnemy', coefficient: 0.1, durationMs: 60_000 }],
    },
  }
  const log = boss(
    [fighter(withTrait(brute, { ...swiftWings, every: 1 }), { level: 10 })],
    [fighter(bleeder, { level: 30 })],
    1000,
  )
  // Each natural basic after the Bleed lands sets it off once, but the one that ends the battle.
  const natural = hits(log, 'ally').filter(
    ({ origin, atMs }) => !origin && atMs > 2100 && atMs < log.endMs,
  )
  expect(natural.length).toBeGreaterThan(2)
  expect(hits(log, 'enemy', 'bleed').filter(({ atMs }) => atMs < log.endMs)).toHaveLength(
    natural.length,
  )
})
