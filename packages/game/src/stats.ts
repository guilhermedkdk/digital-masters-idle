import { BASE_BUDGET, GROWTH_EXPONENT, GROWTH_K, HP_PER_VIT, STAGE_MULTIPLIER } from './balance'
import type { Linear, Sheet, Stage, Stats } from './types'

/** The level curve G(N) that scales every natural stat (GDD 11). */
export function growth(level: number): number {
  return (1 + (level - 1) / GROWTH_K) ** GROWTH_EXPONENT
}

/**
 * The stats a Digimon has on its own: budget `200 × G(N) × E × size/100 × F`, split by the
 * species distribution. `size` is in percent (80 to 180); F is 1 unless the sheet says otherwise.
 */
export function naturalStats(input: {
  stage: Stage
  distribution: Stats
  form?: number
  level: number
  size: number
}): Stats {
  const budget =
    BASE_BUDGET *
    growth(input.level) *
    STAGE_MULTIPLIER[input.stage] *
    (input.size / 100) *
    (input.form ?? 1)
  const { vit, atk, ski, def } = input.distribution
  return { vit: budget * vit, atk: budget * atk, ski: budget * ski, def: budget * def }
}

/** Twice the natural VIT, rounded, at least 1: the HP a Digimon has at full health (VIT1). */
export function maxHp(input: { sheet: Sheet; level: number; size: number }): number {
  const stats = naturalStats({ ...input.sheet, level: input.level, size: input.size })
  return Math.max(1, Math.round(HP_PER_VIT * stats.vit))
}

/**
 * An Alpha intensity at the executor's effective SKI, after `applications` earlier successful
 * applications of its skill (ALN3, ALN8, H21): `min(cap, base + perSki × SKI + perApplication × c)`.
 */
export function linearIntensity(value: Linear, ski: number, applications = 0): number {
  return Math.min(
    value.cap,
    value.base + value.perSki * Math.max(0, ski) + (value.perApplication ?? 0) * applications,
  )
}
