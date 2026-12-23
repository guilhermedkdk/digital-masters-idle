import { DEFEAT_COUNT_MS, DEFEAT_REST_MS, DEFEAT_TOLD_MS, REST_MS } from '@dmi/game'
import type { BattleScene } from './scene'
import { FRESH_WALK_MS, WALK_MS } from './walk'

/** The VS cut, from its first frame to the battle's first: what a boss fight is staged late by. */
export const INTRO_MS = 2250
// The cut's bands leave, then the energy plates drop in.
const VS_OUT_MS = 1900
const VS_GONE_MS = INTRO_MS + 200
const HUD_IN_MS = 2000
// The last blow and its deletion play out before the outcome covers the field.
const OUTRO_DELAY_MS = 1000
const OUTRO_HOLD_MS = 3000
const OUTRO_OUT_MS = 420
const OUTRO_MS = OUTRO_DELAY_MS + OUTRO_HOLD_MS + OUTRO_OUT_MS
// The field's mood turns a little before the outcome's band comes in.
const MOOD_LEAD_MS = 300
// A stage running late stands this long after a battle before the team walks on, in place of the
// whole rest: the last deletion still plays out, and each battle wins back some of the lag.
const BEAT_MS = 300
// A lost farm battle: its last blow plays out, then the defeat is told and the count runs.
const FALL_DELAY_MS = 800
const FALL_MS = DEFEAT_TOLD_MS + DEFEAT_COUNT_MS
// The band closes in the last moments of the count.
const FALL_OUT_MS = 170
// A battle further ahead than any rest, clock drift included, is one a defeat put off.
const LONG_REST_MS = REST_MS + 500

// A farm or a Hunt: what the scenes of one sequence share, the key up to its battle's count.
const runOf = (scene: BattleScene) => scene.key.slice(0, scene.key.lastIndexOf('-'))

const endOf = (scene: BattleScene) => scene.startsAt + scene.log.endMs

const lagOf = (scene: BattleScene) => scene.lagMs ?? 0

const isLostFarm = (scene: BattleScene) => scene.kind === 'farm' && scene.log.outcome === 'defeat'

/** Server time a scene leaves the stage: its end there, and its outcome when it plays one. */
export function heldUntil(scene: BattleScene): number {
  if (isLostFarm(scene)) return endOf(scene) + FALL_MS
  return endOf(scene) + (scene.staging?.outro ? OUTRO_MS : 0)
}

/** A defeat told over the field, in server time: the word, then the count to the next battle. */
export interface Fall {
  opensAt: number
  countsAt: number
  endsAt: number
}

/**
 * The defeat the stage tells with `scene` on it: the scene's own once it is lost, or the one before
 * it when the page opened in the middle of the count.
 */
export function fallOf(scene: BattleScene | null, now: number): Fall | null {
  if (!scene) return null
  const endsAt = isLostFarm(scene) ? heldUntil(scene) : null
  const waits = scene.waits === true && now < scene.startsAt
  // A boss opens with its cut, which comes before the walk of a common battle would.
  const resumesAt = scene.staging?.introAt ?? scene.startsAt - (DEFEAT_REST_MS - FALL_MS)
  const until = waits ? resumesAt : endsAt
  if (until === null) return null
  return {
    opensAt: until - FALL_MS + FALL_DELAY_MS,
    countsAt: until - DEFEAT_COUNT_MS,
    endsAt: until,
  }
}

/** Where a defeat is at one instant. */
export interface FallMoment {
  phase: 'before' | 'told' | 'count' | 'out' | 'over'
  /** Whole seconds left on the count, from its first to 1. */
  left: number
  /** How much of the team is back, from 0 to 1. */
  risen: number
  /** When any of it changes next; null once it is over. */
  nextAt: number | null
}

/** What a defeat shows at `now`, on the server clock. */
export function fallAt(fall: Fall, now: number): FallMoment {
  const seconds = DEFEAT_COUNT_MS / 1000
  if (now < fall.opensAt) return { phase: 'before', left: seconds, risen: 0, nextAt: fall.opensAt }
  if (now < fall.countsAt) return { phase: 'told', left: seconds, risen: 0, nextAt: fall.countsAt }
  if (now >= fall.endsAt) return { phase: 'over', left: 0, risen: 1, nextAt: null }
  const left = Math.ceil((fall.endsAt - now) / 1000)
  const outAt = fall.endsAt - FALL_OUT_MS
  const turnsAt = fall.endsAt - (left - 1) * 1000
  return {
    phase: now < outAt ? 'count' : 'out',
    left,
    risen: (seconds - left + 1) / seconds,
    nextAt: now < outAt ? Math.min(outAt, turnsAt) : fall.endsAt,
  }
}

/**
 * The scene to put on the stage, given the one on it and the one the state now tells.
 *
 * A boss fight seen before it starts opens with the VS cut and so runs up to `INTRO_MS` late; a
 * Hunt keeps that lag through all its battles. A farm boss that follows a battle on the stage always
 * opens with it, however long ago the fight began on the server: the player called it. It also takes
 * the place of a common battle the stage has not begun yet. A scene stays on the stage until it is
 * over there, though the state has moved on: a farm boss through its outcome too. The farm battle
 * that follows is then staged whole, from the walk to it, as late as that takes; the battles after it
 * win the lag back on their rests. A lost farm battle stays through its count too, and the stage opens
 * afresh on the battle after it. A state that changes before the battle really ended is the player's
 * doing, and takes the stage at once; so does leaving the map, even from an outcome, and so does the
 * battle that starts at `restartAt`, which the stage opens afresh.
 */
export function stageScene(input: {
  shown: BattleScene | null
  live: BattleScene | null
  now: number
  /** How long the team walks to a battle of a map (`walkMsTo`). */
  walkMs?: (map: string, index: number) => number
  /** When the battle of a team that just changed starts, on the state's own clock. */
  restartAt?: number | null
}): BattleScene | null {
  const { shown, live, now, walkMs = () => WALK_MS } = input
  if (shown && live?.key === shown.key) return shown
  if (live?.kind === 'farm' && live.startsAt === input.restartAt) return { ...live, fresh: true }
  const over = shown !== null && now >= endOf(shown) - lagOf(shown)
  const moved = shown?.kind === 'farm' && (live?.kind !== 'farm' || live.map !== shown.map)
  const ahead = shown !== null && now < shown.startsAt
  const bossNext = live?.kind === 'farm' && live.mode === 'boss'
  if (shown && over && !moved && now < heldUntil(shown) && !(ahead && bossNext)) return shown
  if (!live) return null
  const postponed = live.kind === 'farm' && live.startsAt - now > LONG_REST_MS
  if (live.mode === 'boss') {
    const carried =
      shown?.staging && live.kind === 'hunt' && runOf(shown) === runOf(live) ? lagOf(shown) : null
    const follows = bossNext && shown !== null && runOf(shown) === runOf(live)
    const opens =
      follows ||
      (carried === null && now < live.startsAt && (live.kind === 'farm' || live.index === 0))
    const lagMs = carried ?? (opens ? Math.max(0, now + INTRO_MS - live.startsAt) : 0)
    const startsAt = live.startsAt + lagMs
    return {
      ...live,
      startsAt,
      lagMs,
      ...(postponed ? { waits: true } : {}),
      staging: { introAt: opens ? startsAt - INTRO_MS : null, outro: live.kind === 'farm' },
    }
  }
  if (postponed) return { ...live, waits: true }
  if (!shown || !over || runOf(shown) !== runOf(live) || live.index <= shown.index) return live
  if (isLostFarm(shown) && live.index === shown.index + 1) {
    const startsAt = Math.max(live.startsAt, heldUntil(shown) + FRESH_WALK_MS)
    return {
      ...live,
      startsAt,
      fresh: true,
      ...(startsAt > live.startsAt ? { lagMs: startsAt - live.startsAt } : {}),
    }
  }
  const startsAt = Math.max(
    live.startsAt,
    heldUntil(shown) + BEAT_MS + walkMs(live.map, live.index),
  )
  // On time, the battle is the state's own: one the farm fought past is joined under way.
  if (startsAt === live.startsAt) return live
  return {
    ...live,
    startsAt,
    lagMs: startsAt - live.startsAt,
    // The battles the stage never showed are walked past in one go.
    ...(live.index > shown.index + 1 ? { from: shown.index } : {}),
  }
}

/** What surrounds a boss fight at one instant. */
export interface ShowPhase {
  /** The VS cut: `in` while its bands hold the stage, `out` while they leave. */
  vs: 'in' | 'out' | null
  /** Whether the fighters are still behind the cut. */
  veiled: boolean
  /** Whether the energy plates are up. */
  hud: boolean
  /** The outcome over the field: `in` while it holds, `out` while it leaves. */
  outro: 'in' | 'out' | null
  /** How the field itself is lit. */
  mood: 'vs' | 'victory' | 'none'
}

/** The phase of a staged boss fight at `now`, on the server clock. */
export function showAt(scene: BattleScene, now: number): ShowPhase {
  const staging = scene.staging
  const intro = staging?.introAt == null ? Number.POSITIVE_INFINITY : now - staging.introAt
  const outroTime = staging?.outro ? now - endOf(scene) - OUTRO_DELAY_MS : Number.NEGATIVE_INFINITY
  // A defeat tells itself (`fallAt`).
  const lost = scene.log.outcome === 'defeat'
  const left = outroTime - OUTRO_HOLD_MS
  const veiled = intro >= 0 && intro < VS_OUT_MS
  const { outcome } = scene.log
  return {
    vs: intro >= 0 && intro < VS_GONE_MS ? (veiled ? 'in' : 'out') : null,
    veiled,
    hud: intro >= HUD_IN_MS && outroTime < 0,
    outro: !lost && outroTime >= 0 && left < OUTRO_OUT_MS ? (left < 0 ? 'in' : 'out') : null,
    mood: veiled
      ? 'vs'
      : outcome === 'victory' && outroTime >= -MOOD_LEAD_MS && left < 0
        ? 'victory'
        : 'none',
  }
}

/** Server time the outcome of a staged boss fight comes in. */
export function outroAt(scene: BattleScene): number {
  return endOf(scene) + OUTRO_DELAY_MS
}

/**
 * When a scene's walks end. The team of a boss fight arrives behind the VS cut; after a farm boss
 * it holds its ground through the outcome, and the battle that follows walks it on. A stage running
 * late cuts the rest after a battle down to the walk.
 */
export function walkWindow(
  scene: BattleScene,
  /** How long the walk on to the next battle takes. */
  walkOutMs: number,
): { arrivesAt: number; leavesAt: number } {
  const staging = scene.staging
  const rest = staging ? REST_MS : Math.max(REST_MS - lagOf(scene), BEAT_MS + walkOutMs)
  return {
    arrivesAt: staging?.introAt == null ? scene.startsAt : staging.introAt + VS_OUT_MS - 150,
    leavesAt: staging?.outro ? Number.POSITIVE_INFINITY : endOf(scene) + rest,
  }
}
