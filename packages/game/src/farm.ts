import {
  alphaExperiencePerEnemy,
  BOSS_ABSENCE_MS,
  BOSS_CYCLE_MS,
  BOSS_START_ENERGY,
  bitsPerEnemy,
  DAY_MS,
  DAY_START_MS,
  DEFEAT_REST_MS,
  DNA_ODDS,
  DROP_SCALE,
  experiencePerEnemy,
  FARM_BOSS,
  OFFLINE_QUOTA_MS,
  OFFLINE_REWARD,
  OUT_OF_COMBAT_MS,
  POTIONS,
  REST_MS,
  SETTLEMENT_LOOKBACK_MS,
} from './balance'
import { simulateBattle } from './battle'
import { drawGrade } from './eggs'
import { gainDigimonExperience, gainExperience } from './progression'
import { createRandom, type Random } from './random'
import { maxHp } from './stats'
import type {
  BattleLog,
  BattleMode,
  BossMember,
  Combatant,
  Farm,
  FarmMember,
  MapDef,
  Passive,
  PotionKind,
  Settlement,
  SpeciesDef,
  Team,
  World,
} from './types'

function speciesOf(world: World, id: string): SpeciesDef {
  const species = world.species[id]
  if (!species) throw new Error(`Unknown species ${id}`)
  return species
}

function mapOf(world: World, id: string): MapDef {
  const map = world.maps.find((each) => each.id === id)
  if (!map) throw new Error(`Unknown map ${id}`)
  return map
}

function toTeam(combatants: Combatant[]): Team | null {
  const [first, second, third] = combatants
  if (!first) return null
  if (!second) return [first]
  if (!third) return [first, second]
  return [first, second, third]
}

// Rebuilds the one-to-three tuple after the members were copied and changed.
function toFarmTeam(members: FarmMember[]): Farm['team'] {
  const [first, second, third] = members
  if (!first) throw new Error('A farm team needs at least one member')
  if (!second) return [first]
  if (!third) return [first, second]
  return [first, second, third]
}

/** A member's max HP at its level and size. */
export function fullHp(world: World, member: FarmMember): number {
  const { species, level, size } = member.digimon
  return maxHp({ sheet: speciesOf(world, species), level, size })
}

function add(counts: Record<string, number>, key: string, amount: number) {
  if (amount === 0) return
  counts[key] = (counts[key] ?? 0) + amount
}

/** Whether the map runs a boss clock: a Farm map with a boss does (HUNT5). */
export function hasBossClock(map: MapDef): boolean {
  return Boolean(map.boss?.length)
}

// A full bar waits for the player without piling up more bosses (HUNT5). The stored clock counts
// the rest ahead too, so it may pass the cycle by the longest one: taking that back never empties
// the bar.
const BOSS_CLOCK_CAP = BOSS_CYCLE_MS + DEFEAT_REST_MS

type BossState = Pick<Farm, 'map' | 'bossClocks' | 'bossCalled'>

// A called boss keeps the bar full while it waits for the battle under way, and empties it when its
// own battle comes up: the clock left tells one from the other.
const bossWaits = (farm: BossState) => farm.bossCalled && Boolean(farm.bossClocks[farm.map])

/** Whether the battle at `nextBattleAt` is the called boss's own, no longer waiting for its turn. */
export function isBossUp(farm: BossState): boolean {
  return farm.bossCalled && !farm.bossClocks[farm.map]
}

// What the farmed map's clock reads at `now`: a settled battle counted its rest up to
// `nextBattleAt`, so the battle under way adds the time it ran and a rest not yet over gives back
// what is left of it.
function bossClockAt(
  farm: Pick<Farm, 'map' | 'status' | 'nextBattleAt' | 'bossClocks' | 'bossCalled'>,
  now: number,
): number {
  if (bossWaits(farm)) return BOSS_CYCLE_MS
  const clock = farm.bossClocks[farm.map] ?? 0
  const farmed = farm.status === 'farming' && !farm.bossCalled ? now - farm.nextBattleAt : 0
  return Math.min(BOSS_CYCLE_MS, Math.max(0, clock + farmed))
}

/**
 * The farm once the player calls the boss of its map at `now` (HUNT5): the battle under way goes on
 * to its end and the boss is the next one, a new cycle waiting for that fight to end. Between two
 * battles the boss takes the one ahead, never sooner than a rest from the call. So it does with a
 * battle the player has not `seen` yet, which is dropped: a stage running late would show it whole
 * before the boss. Null while the bar is not full, the boss was already called or the team is out of
 * the map. Call it on a settled farm.
 */
export function callBoss(input: {
  farm: Pick<Farm, 'map' | 'status' | 'nextBattleAt' | 'battleIndex' | 'bossClocks' | 'bossCalled'>
  world: World
  now: number
  /** The last battle begun on the player's stage, by its index; the one under way when not told. */
  seen?: number | undefined
}): Pick<Farm, 'nextBattleAt' | 'bossClocks' | 'bossCalled'> | null {
  const { farm, now, seen = farm.battleIndex } = input
  if (farm.status !== 'farming' || !hasBossClock(mapOf(input.world, farm.map))) return null
  if (farm.bossCalled || bossClockAt(farm, now) < BOSS_CYCLE_MS) return null
  const { [farm.map]: _, ...bossClocks } = farm.bossClocks
  if (farm.nextBattleAt < now && seen >= farm.battleIndex) {
    return {
      nextBattleAt: farm.nextBattleAt,
      bossClocks: { ...bossClocks, [farm.map]: BOSS_CYCLE_MS },
      bossCalled: true,
    }
  }
  return {
    nextBattleAt: Math.max(farm.nextBattleAt, now + REST_MS),
    bossClocks,
    bossCalled: true,
  }
}

function dnaFound(random: Random): number {
  let roll = random.integer(1, DROP_SCALE)
  for (const { amount, chance } of DNA_ODDS) {
    roll -= chance
    if (roll <= 0) return amount
  }
  return 1
}

/** The server day an instant belongs to; the offline quota renews when it turns (PROG18). */
export function serverDay(at: number): number {
  return Math.floor((at - DAY_START_MS) / DAY_MS)
}

const dayStart = (day: number) => day * DAY_MS + DAY_START_MS

// The enemies of a common battle: how many by the map's weights, distinct species in a drawn
// formation, all at one level drawn from the map's range (PVE5, PVE6, PVE14, PVE20).
function commonEnemies(map: MapDef, hatched: boolean, random: Random): BossMember[] {
  const weights = map.encounters
    ? hatched
      ? map.encounters.afterHatch
      : map.encounters.beforeHatch
    : [1]
  let roll = random.integer(
    1,
    weights.reduce((sum, weight) => sum + weight, 0),
  )
  let count = 1
  for (const [index, weight] of weights.entries()) {
    roll -= weight
    if (roll <= 0) {
      count = index + 1
      break
    }
  }
  const level = random.integer(map.levels.min, map.levels.max)
  const pool = [...map.enemies]
  const enemies: BossMember[] = []
  while (enemies.length < count && pool.length) {
    const [species = ''] = pool.splice(random.integer(0, pool.length - 1), 1)
    enemies.push({ species, level, size: 100 })
  }
  return enemies
}

/**
 * A fight with skills against a set encounter, both bars starting at 60 (B1, B6): a Farm boss or a
 * Hunt. Only the living members fight; null when none is left.
 */
export function advancedBattle(input: {
  world: World
  team: readonly FarmMember[]
  skillOrder: readonly (1 | 2 | 3)[]
  enemies: readonly BossMember[]
  enemySkillOrder?: readonly (1 | 2 | 3)[]
  passive: Passive | undefined
  seed: string
}): BattleLog | null {
  const slots = input.team.flatMap((member, index) => (member.hp > 0 ? [index + 1] : []))
  const allies = toTeam(allyCombatants(input.world, input.team))
  if (!allies) return null
  // The order counts team slots; on the field the living are renumbered from 1.
  const skillOrder = input.skillOrder
    .filter((slot) => slots.includes(slot))
    .map((slot) => (slots.indexOf(slot) + 1) as 1 | 2 | 3)
  const enemies = toTeam(
    input.enemies.map((member) => ({
      species: member.species,
      sheet: speciesOf(input.world, member.species),
      level: member.level,
      size: member.size,
    })),
  )
  if (!enemies) throw new Error('An encounter needs at least one enemy')
  return simulateBattle({
    mode: 'boss',
    allies,
    enemies,
    ...(input.passive ? { tamer: input.passive } : {}),
    skillOrder,
    startEnergy: BOSS_START_ENERGY,
    ...(input.enemySkillOrder ? { enemySkillOrder: input.enemySkillOrder } : {}),
    seed: input.seed,
  })
}

// The living members as fighters, in slot order.
function allyCombatants(world: World, team: readonly FarmMember[]): Combatant[] {
  return team
    .filter((member) => member.hp > 0)
    .map(({ digimon, hp }) => ({
      species: digimon.species,
      sheet: speciesOf(world, digimon.species),
      level: digimon.level,
      size: digimon.size,
      ...(digimon.origin ? { grade: digimon.origin.grade } : {}),
      hp,
    }))
}

/**
 * Potions between battles: in slot order, each living member drinks at once until it reaches the
 * threshold or the stock runs out, always the largest potion left (ECO10). Changes the team and the
 * stock in place and returns how many it drank. A fractional heal goes up to the next whole HP
 * (provisional, DEV-41).
 */
export function drinkPotions(
  world: World,
  team: FarmMember[],
  potions: Record<PotionKind, number>,
  threshold: number,
): number {
  let used = 0
  for (const member of team) {
    const full = fullHp(world, member)
    while (member.hp > 0 && member.hp < threshold * full) {
      const kind = (Object.keys(POTIONS) as PotionKind[]).find((each) => potions[each] > 0)
      if (!kind) break
      const { heal, share } = POTIONS[kind]
      member.hp = Math.min(full, Math.ceil(member.hp + heal + share * full))
      potions[kind] -= 1
      used += 1
    }
  }
  return used
}

const hatchedBy = (farm: Pick<Farm, 'firstHatchAt'>, at: number) =>
  farm.firstHatchAt !== null && at >= farm.firstHatchAt

// One farm battle: the living members against the boss when it was called, or else common enemies
// drawn from the seed and the battle index. The generator comes back positioned after the enemy
// draws, for the drops of a victory.
function farmBattle(input: {
  world: World
  map: MapDef
  farm: { team: readonly FarmMember[] } & Pick<Farm, 'skillOrder'>
  boss: boolean
  hatched: boolean
  passive: Passive | undefined
  seed: string
  index: number
}) {
  const fighters = input.farm.team.filter((member) => member.hp > 0)
  const allies = toTeam(allyCombatants(input.world, input.farm.team))
  if (!allies) return null
  const random = createRandom(`${input.seed}:${input.index}`)
  // The battle draws from a stream of its own, so the draws of the farm keep their values.
  const battleSeed = `${input.seed}:${input.index}:battle`
  const tamer = input.passive ? { tamer: input.passive } : {}
  const boss = input.map.boss
  if (boss?.length && input.boss) {
    const log = advancedBattle({
      world: input.world,
      team: input.farm.team,
      skillOrder: input.farm.skillOrder,
      enemies: boss,
      ...(input.map.bossSetup ? { enemySkillOrder: input.map.bossSetup.skillOrder } : {}),
      passive: input.passive,
      seed: battleSeed,
    })
    if (!log) return null
    return { mode: 'boss' as const, fighters, random, enemies: boss, log }
  }
  const enemies = commonEnemies(input.map, input.hatched, random)
  const team = toTeam(
    enemies.map(({ species, level, size }) => ({
      species,
      sheet: speciesOf(input.world, species),
      level,
      size,
    })),
  )
  if (!team) throw new Error(`Map ${input.map.id} has no enemies`)
  const log = simulateBattle({ mode: 'farm', allies, enemies: team, ...tamer, seed: battleSeed })
  return { mode: 'farm' as const, fighters, random, enemies, log }
}

/**
 * The battle the farm is fighting now, as the next settlement will apply it; null when stopped.
 */
export function nextFarmBattle(input: { farm: Farm; world: World; seed: string }): {
  mode: BattleMode
  startsAt: number
  index: number
  enemies: readonly BossMember[]
  log: BattleLog
} | null {
  if (input.farm.status !== 'farming') return null
  const map = mapOf(input.world, input.farm.map)
  const battle = farmBattle({
    world: input.world,
    map,
    farm: input.farm,
    boss: isBossUp(input.farm),
    hatched: hatchedBy(input.farm, input.farm.nextBattleAt),
    passive: input.world.tamers[input.farm.tamer.id]?.passive,
    seed: input.seed,
    index: input.farm.battleIndex,
  })
  if (!battle) return null
  return {
    mode: battle.mode,
    startsAt: input.farm.nextBattleAt,
    index: input.farm.battleIndex,
    enemies: battle.enemies,
    log: battle.log,
  }
}

/**
 * The boss clocks once the team leaves the farm at `now` (for the Hub, another map, a Hunt, or a
 * new team or Tamer that starts the battle over). The clock pauses at that moment, a full one too
 * (HUNT6). A boss whose battle is up is given up, its clock at zero (B7.1); one still waiting for the
 * battle under way is only called off, its bar full. Call it on a settled farm.
 */
export function bossClocksOnLeave(input: {
  farm: Pick<Farm, 'map' | 'status' | 'nextBattleAt' | 'bossClocks' | 'bossCalled'>
  world: World
  now: number
}): Record<string, number> {
  const { farm } = input
  const map = input.world.maps.find(({ id }) => id === farm.map)
  if (!map || farm.status !== 'farming' || !hasBossClock(map)) return farm.bossClocks
  const { [map.id]: _, ...others } = farm.bossClocks
  const kept = bossClockAt(farm, input.now)
  return kept > 0 ? { ...others, [map.id]: kept } : others
}

/**
 * The farm once who fights changes at `now` (another team, order, form or Tamer): the battle under
 * way is dropped unpaid and the team walks one rest to the next encounter, never back into the one
 * it left. A stopped farm only gives up its called boss. Call it on a settled farm.
 */
export function restartFarm(input: {
  farm: Pick<Farm, 'map' | 'status' | 'nextBattleAt' | 'battleIndex' | 'bossClocks' | 'bossCalled'>
  world: World
  now: number
}): Pick<Farm, 'nextBattleAt' | 'battleIndex' | 'bossClocks' | 'bossCalled'> {
  const { farm, world, now } = input
  const bossClocks = bossClocksOnLeave(input)
  if (farm.status !== 'farming') {
    return { nextBattleAt: now, battleIndex: farm.battleIndex, bossClocks, bossCalled: false }
  }
  // The stored clock counts the rest ahead, as after a settled battle (`bossClockAt`).
  const clocks = hasBossClock(mapOf(world, farm.map))
    ? { ...bossClocks, [farm.map]: (bossClocks[farm.map] ?? 0) + REST_MS }
    : bossClocks
  return {
    nextBattleAt: now + REST_MS,
    battleIndex: farm.battleIndex + 1,
    bossClocks: clocks,
    bossCalled: false,
  }
}

/**
 * The boss clocks left at `now`: more than a minute without a request, or ten minutes out of combat,
 * resets every map's clock, not only the one left (HUNT6).
 */
export function bossClocksAfterAbsence(
  farm: Pick<Farm, 'bossClocks' | 'lastSeenAt' | 'status' | 'leftAt'>,
  now: number,
): Record<string, number> {
  const offline = now - farm.lastSeenAt > BOSS_ABSENCE_MS
  const outOfCombat =
    farm.status === 'stopped' && farm.leftAt !== null && now - farm.leftAt > OUT_OF_COMBAT_MS
  return offline || outOfCombat ? {} : farm.bossClocks
}

/**
 * Computes everything the farm earned since the last settlement: the battles that ended by `now`.
 * A battle still running at `now` is left out and replays identically next time, because each
 * battle's draws come from `seed` and its index.
 *
 * A battle that starts after `onlineUntil` is offline: it pays half, meets no boss and spends the
 * daily quota, after which the farm waits for the next server day (the responsible's decision for
 * the alpha, DEV-40). Online farm time on a Farm map fills its boss clock, and the boss comes only
 * when the player calls it (HUNT5, `callBoss`). When the whole team falls, to common enemies or to
 * the boss, the farm waits `DEFEAT_REST_MS` and starts over on the same map with everyone at full
 * HP, online or not (the responsible's decision over B7 and B7.1, DEV-75).
 */
export function settleFarm(input: {
  farm: Farm
  now: number
  world: World
  seed: string
}): Settlement {
  const { world } = input
  const map = mapOf(world, input.farm.map)
  const passive = world.tamers[input.farm.tamer.id]?.passive

  const team: FarmMember[] = input.farm.team.map((member) => ({ ...member }))
  let tamer = { ...input.farm.tamer }
  let account = { ...input.farm.account }
  const potions = { ...input.farm.potions }
  let offline = { ...input.farm.offline }
  let { nextBattleAt, battleIndex } = input.farm
  const { status, leftAt } = input.farm
  let bossWaiting = bossWaits(input.farm)
  let bossUp = isBossUp(input.farm)
  let clocks = { ...input.farm.bossClocks }
  let bossClockMs = clocks[map.id] ?? 0
  // Farm time older than the lookback is lost, offline by then, so the boss clocks start over.
  const oldest = input.now - SETTLEMENT_LOOKBACK_MS
  if (status === 'farming' && nextBattleAt < oldest) {
    clocks = {}
    bossClockMs = 0
    bossWaiting = false
    bossUp = false
    nextBattleAt = oldest
  }
  const report: Omit<Settlement, 'farm'> = {
    victories: 0,
    beaten: {},
    bossVictories: 0,
    bossDefeats: 0,
    defeats: 0,
    bits: 0,
    dna: {},
    tickets: 0,
    potionsUsed: 0,
    offlineMs: 0,
    eggs: [],
  }

  // Offline rewards pay half; the fractions add up inside the settlement instead of being lost per
  // battle, down to the unit of each reward: hundredths of experience, whole bits and DNA
  // (provisional, DEV-40).
  const carried = new Map<string, number>()
  const pay = (key: string, amount: number, factor: number, unit = 1) => {
    if (factor === 1) return amount
    const total = (carried.get(key) ?? 0) + amount * factor
    const paid = Math.floor(Math.round(total * 1e6) / 1e6 / unit) * unit
    carried.set(key, total - paid)
    return Math.round(paid * 100) / 100
  }
  const spendOffline = (online: boolean, from: number, until: number) => {
    if (online) return
    offline.usedMs += until - from
    report.offlineMs += until - from
  }

  const countFarmed = (ms: number) => {
    if (hasBossClock(map)) bossClockMs = Math.min(BOSS_CLOCK_CAP, bossClockMs + ms)
  }

  while (status === 'farming' && nextBattleAt < input.now) {
    const online = nextBattleAt < input.farm.onlineUntil
    if (!online) {
      // Time away resets the cycles even when the spent quota leaves no battle to fight (HUNT6).
      clocks = {}
      bossClockMs = 0
      bossWaiting = false
      bossUp = false
      const day = serverDay(nextBattleAt)
      if (day !== offline.day) offline = { day, usedMs: 0 }
      if (offline.usedMs >= OFFLINE_QUOTA_MS) {
        // Out of quota, the farm waits for the next day.
        nextBattleAt = Math.min(dayStart(day + 1), input.now)
        continue
      }
    }
    const index = battleIndex
    const battle = farmBattle({
      world,
      map,
      farm: { team, skillOrder: input.farm.skillOrder },
      boss: bossUp,
      hatched: hatchedBy(input.farm, nextBattleAt),
      passive,
      seed: input.seed,
      index,
    })
    if (!battle) {
      for (const member of team) member.hp = fullHp(world, member)
      continue
    }
    const { fighters, random, log } = battle
    const endsAt = nextBattleAt + log.endMs
    if (endsAt > input.now) break

    battleIndex += 1
    bossUp = false
    fighters.forEach((member, index) => {
      member.hp = log.end.allies[index] ?? 0
    })
    const lost = log.outcome === 'defeat'
    if (lost && battle.mode === 'boss') report.bossDefeats += 1
    else if (lost) report.defeats += 1

    // An impasse earns nothing (provisional, DEV-05) and the farm moves on to the next battle.
    if (log.outcome === 'victory') {
      const farmBoss = battle.mode === 'boss'
      const factor = online ? 1 : OFFLINE_REWARD
      const experienceWorth = farmBoss ? FARM_BOSS.experience : 1
      const bitsWorth = farmBoss ? FARM_BOSS.bits : 1
      // Every member that started the battle earns the whole reward, even if it fell in it; the
      // Tamer and the account earn it once (XP9, BAL2). Each Digimon and the Tamer earn the same
      // XP-Alpha; the account keeps the XP-B (provisional, DEV-47). Bits and DNA come once per enemy
      // (ECO14), and a boss member draws its bits as a common enemy before the multiplier (HUNT3).
      for (const enemy of battle.enemies) {
        const experience = experienceWorth * alphaExperiencePerEnemy(enemy.level)
        const accountExperience = experienceWorth * experiencePerEnemy(enemy.level)
        for (const member of fighters) {
          const amount = pay(`xp:${team.indexOf(member)}`, experience, factor, 0.01)
          const before = fullHp(world, member)
          member.digimon = gainDigimonExperience(member.digimon, amount)
          // A level up keeps the share of HP (VIT1); HP stays whole for now (DEV-41).
          const after = fullHp(world, member)
          if (after !== before) member.hp = Math.ceil((after * member.hp) / before)
        }
        tamer = gainExperience(tamer, pay('tamer', experience, factor, 0.01))
        account = gainExperience(account, pay('account', accountExperience, factor, 0.01))
        report.bits += pay('bits', bitsWorth * bitsPerEnemy(enemy.level, random), factor)
        const { line } = speciesOf(world, enemy.species)
        const hit = (chance: number) => random.integer(1, DROP_SCALE) <= chance
        if (farmBoss) {
          // An evolved member pays DNA and eggs of its Rookie line, at the same odds (PVE23).
          add(report.dna, line, FARM_BOSS.dna)
          if (hit(FARM_BOSS.eggChance)) report.eggs.push({ line, grade: drawGrade(random) })
        } else {
          add(report.dna, line, pay(`dna:${line}`, dnaFound(random), factor))
          add(report.beaten, enemy.species, 1)
        }
      }
      if (farmBoss) {
        report.bossVictories += 1
        // One ticket roll per victory of the pair, apart from the egg and DNA draws (HUNT8).
        const ticket = createRandom(`${input.seed}:${index}:ticket`)
        if (ticket.integer(1, DROP_SCALE) <= map.ticketChance) report.tickets += 1
      } else report.victories += 1
    }

    // Whoever fell is back with full HP for the next battle, the whole team too after a defeat. The
    // responsible's decisions of 2026-12-05 and 2026-12-22 override the approved B5, B7 and B7.1
    // until game design revises them (DEV-28, DEV-75).
    for (const member of team) if (member.hp <= 0) member.hp = fullHp(world, member)

    if (input.farm.autoPotion) {
      report.potionsUsed += drinkPotions(world, team, potions, input.farm.potionThreshold)
    }
    const restEnds = endsAt + (lost ? DEFEAT_REST_MS : REST_MS)
    spendOffline(online, nextBattleAt, restEnds)
    // Neither the boss fight nor offline time counts (HUNT5).
    if (online && battle.mode === 'farm') countFarmed(restEnds - nextBattleAt)
    nextBattleAt = restEnds
    if (bossWaiting) {
      bossWaiting = false
      // A team that fell before its boss came starts over on a common battle, the bar still full.
      if (!lost) {
        bossUp = true
        bossClockMs = 0
      }
    }
  }

  if (bossClockMs > 0) clocks[map.id] = bossClockMs
  else delete clocks[map.id]
  clocks = bossClocksAfterAbsence(
    { bossClocks: clocks, lastSeenAt: input.farm.lastSeenAt, status, leftAt },
    input.now,
  )
  // An absence that empties the bar calls off the boss that waited on it.
  if (bossWaiting && !clocks[map.id]) bossWaiting = false

  return {
    ...report,
    farm: {
      ...input.farm,
      team: toFarmTeam(team),
      tamer,
      account,
      potions,
      offline,
      lastSettledAt: input.now,
      nextBattleAt,
      battleIndex,
      bossClocks: clocks,
      bossCalled: bossWaiting || bossUp,
      leftAt,
      status,
    },
  }
}
