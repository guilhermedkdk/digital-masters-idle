import { type IconArt, sprites, texts, world } from '@dmi/content'
import { POTIONS } from '@dmi/game'
import type { AdminCommand, GameState } from '@dmi/protocol'
import type { CSSProperties, ReactNode } from 'react'
import { ArtIcon, formatNumber, LineArt } from '../ui'
import { POTION_ICONS } from './panels'

export const nameOf = (id: string) => texts.species[id] ?? id
export const byName = (a: string, b: string) => nameOf(a).localeCompare(nameOf(b))

/** Every line of the world, by name. */
export const LINES = [...new Set(Object.values(world.species).map(({ line }) => line))].sort(byName)

/** The painted ground of a map, for the `--ground` of the plate it stands under. */
export function ground(map: string): CSSProperties | undefined {
  const url = sprites.backgrounds[map]
  return url ? ({ '--ground': `url("${url}")` } as CSSProperties) : undefined
}

export interface Count {
  key: string
  art: ReactNode
  /** What is counted, for a screen reader: the art says it to everyone else. */
  label: string
  count: number
}

/** Counts told by their art, in one row. */
export function Tally({ counts }: { counts: Count[] }) {
  return (
    <ul className="tally">
      {counts.map((each) => (
        <li key={each.key}>
          {each.art}
          <span className="visually-hidden">{each.label}</span>
          <b className="numeric">×{formatNumber(each.count)}</b>
        </li>
      ))}
    </ul>
  )
}

/** A number an account holds, with the command that changes it in development. */
export interface Field {
  key: string
  name: string
  art: (size: number) => ReactNode
  current: number
  max?: number
  command: (value: number) => AdminCommand
}

const POTION_KINDS = Object.keys(POTIONS) as (keyof typeof POTIONS)[]

/** The items of an account, the ones it has none of included. */
export function itemFields(state: GameState): Field[] {
  const item = (id: string, name: string, art: IconArt, current: number): Field => ({
    key: `item:${id}`,
    name,
    art: (size) => <ArtIcon name={art} size={size} />,
    current,
    command: (quantity) => ({ kind: 'item', item: id, quantity }),
  })
  return [
    ...POTION_KINDS.map((kind) =>
      item(
        `potion:${kind}`,
        texts.ui.potions.names[kind],
        POTION_ICONS[kind],
        state.inventory.potions[kind] ?? 0,
      ),
    ),
    item('protection', texts.ui.resources.protections, 'protection', state.inventory.protections),
    item('energy', texts.ui.resources.energy, 'data', state.inventory.energy),
    item('ticket', texts.ui.resources.tickets, 'ticket', state.inventory.tickets),
    ...world.chips.map((chip) =>
      item(`chip:${chip}`, texts.chips[chip] ?? chip, 'items', state.inventory.chips[chip] ?? 0),
    ),
  ]
}

/** The DNA of each line. */
export function dnaFields(state: GameState): Field[] {
  return LINES.map((line) => ({
    key: `dna:${line}`,
    name: nameOf(line),
    art: (size) => <LineArt kind="dna" line={line} size={size} />,
    current: state.dna[line] ?? 0,
    command: (amount) => ({ kind: 'dna', line, amount }),
  }))
}
