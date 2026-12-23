import type { Digimon, Grade, SpeciesDef } from './types'

const GRADE_RANK: Record<Grade, number> = { D: 0, C: 1, B: 2, A: 3, S: 4, SS: 5, SSS: 6 }

/** The species a team rule reads, by id; one missing from it fields once. */
export type TeamLimits = Readonly<Record<string, Pick<SpeciesDef, 'teamLimit'> | undefined>>

const limitOf = (species: TeamLimits, id: string) => species[id]?.teamLimit ?? 1

/**
 * Whether a team fields a form more times than its limit: once, which INV7 asks, or as many as the
 * species declares, like the two Dracomon of H24.
 */
export function hasRepeatedForm(team: readonly string[], species: TeamLimits): boolean {
  return team.some((id) => team.filter((each) => each === id).length > limitOf(species, id))
}

/**
 * The team members an evolution pushes out because their form passes its limit (INV13, H24): the
 * lower level leaves, then the smaller, then the lower original grade; a full tie at the edge of
 * the limit takes all the tied out. Nothing else breaks the tie.
 */
export function formConflicts(
  members: readonly (Pick<Digimon, 'species' | 'level' | 'size' | 'origin'> & { id: string })[],
  species: TeamLimits,
): string[] {
  // An egg-less Digimon (a fusion) ranks under every grade.
  const key = (each: (typeof members)[number]) => [
    each.level,
    each.size,
    each.origin ? GRADE_RANK[each.origin.grade] : -1,
  ]
  const compare = (a: number[], b: number[]) =>
    a.reduce((order, value, index) => order || value - (b[index] ?? 0), 0)
  const out: string[] = []
  for (const id of new Set(members.map((each) => each.species))) {
    const limit = limitOf(species, id)
    const same = members
      .filter((each) => each.species === id)
      .sort((a, b) => compare(key(b), key(a)))
    const last = same[limit - 1]
    const first = same[limit]
    if (!last || !first) continue
    const edge = key(last)
    const tied = compare(edge, key(first)) === 0
    for (const each of same.slice(limit)) out.push(each.id)
    if (tied)
      for (const each of same.slice(0, limit)) if (compare(key(each), edge) === 0) out.push(each.id)
  }
  return members.filter((each) => out.includes(each.id)).map((each) => each.id)
}

export type ReleaseRefusal = 'in-team' | 'favorite' | 'last-digimon'

/**
 * Why a Digimon cannot be released, or null when it can: one on the team fights, a favorite is kept
 * from an accident (INV8) and the last one would leave the account with nobody to field.
 */
export function releaseRefusal(input: {
  digimon: { id: string; favorite: boolean }
  team: readonly string[]
  /** How many Digimon the account has, this one included. */
  owned: number
}): ReleaseRefusal | null {
  if (input.team.includes(input.digimon.id)) return 'in-team'
  if (input.digimon.favorite) return 'favorite'
  return input.owned <= 1 ? 'last-digimon' : null
}

/**
 * The skill order once the team goes from `team` to `next` (C16): the field order until the player
 * sets another. A set one stands: whoever comes in takes the turn of who left, or the last one.
 */
export function carrySkillOrder(input: {
  team: readonly string[]
  skillOrder: readonly string[]
  next: readonly string[]
}): string[] {
  const { team, skillOrder, next } = input
  if (skillOrder.join() === team.join()) return [...next]
  const coming = next.filter((id) => !skillOrder.includes(id))
  const carried = skillOrder.flatMap((id) => (next.includes(id) ? id : (coming.shift() ?? [])))
  return [...carried, ...coming]
}
