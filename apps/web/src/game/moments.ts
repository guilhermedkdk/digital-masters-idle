import type { DigimonView, GameState } from '@dmi/protocol'

/** A team member whose level went up: its slot on the field, the new level and how it was before. */
export interface LevelUp {
  slot: number
  level: number
  before: DigimonView
}

/**
 * The team members whose level went up from one state to the next. Slots count only the members
 * found, as the field does; a Digimon that changed form is a new arrival, not a level.
 */
export function levelUps(before: GameState, after: GameState): LevelUp[] {
  const was = new Map(before.digimon.map((each) => [each.id, each]))
  const team = after.farm.team.flatMap((id) => after.digimon.filter((each) => each.id === id))
  return team.flatMap((now, index) => {
    const old = was.get(now.id)
    return old && old.species === now.species && now.level > old.level
      ? [{ slot: index + 1, level: now.level, before: old }]
      : []
  })
}

/**
 * The Digimon the state says was just born. The state names only the species (INV12), and the
 * list comes in the order the Digimon were made, so it is the last of that species.
 */
export function newborn(state: GameState): DigimonView | null {
  const species = state.sinceLastVisit.hatched.at(-1)
  if (!species) return null
  return state.digimon.findLast((each) => each.species === species) ?? null
}
