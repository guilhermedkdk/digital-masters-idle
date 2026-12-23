import { fill, texts, world } from '@dmi/content'
import { hasRepeatedForm } from '@dmi/game'
import type { DigimonView, GameState } from '@dmi/protocol'
import { type CSSProperties, useEffect, useId, useRef, useState } from 'react'
import { Icon } from '../ui'
import { MAX_TEAM, nameOf } from './team-order'
import { DigimonTile } from './tile'

/** What the box fills: the place of the chosen Digimon, or a free one. */
export type Picker = 'swap' | 'add'

/** The team with `id` in the place of `out`, or in the next free one. */
export const fieldIn = (team: readonly string[], id: string, out: string | undefined) =>
  out ? team.map((each) => (each === out ? id : each)) : [...team, id]

// The rail and the table's own keys stay live beside the box: another Digimon there is another one
// to swap.
const KEEPS_OPEN = '.team-rail, .fan-swap, .member-vacant'

/**
 * The box of the Digimon that can take a place, and nothing else, beside the team screen's rail or
 * over the field above the hand. One click puts one in. It is no modal: what is behind stays in
 * sight, and a press outside it, Escape or its own button close it.
 */
export function TeamPicker(props: {
  id: string
  mode: Picker
  state: GameState
  team: DigimonView[]
  out: DigimonView | undefined
  /** Where the rail ends, in px from the window's left edge; left out over the field. */
  edge?: number | null
  busy: boolean
  onPick: (id: string) => void
  onRemove: () => void
  onClose: () => void
}) {
  const { mode, state, team, out } = props
  const titleId = useId()
  const box = useRef<HTMLElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const close = useRef(props.onClose)
  close.current = props.onClose
  // Read on the first render, before the heading takes the focus.
  const [opener] = useState(() =>
    document.activeElement instanceof HTMLElement ? document.activeElement : null,
  )

  // biome-ignore lint/correctness/useExhaustiveDependencies: a new mode or Digimon is a new box to read.
  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
  }, [mode, out?.id])

  useEffect(() => {
    const node = box.current
    const away = (event: globalThis.PointerEvent) => {
      const target = event.target
      if (!(target instanceof Element) || node?.contains(target) || target.closest(KEEPS_OPEN))
        return
      close.current()
    }
    // Before the window's own Escape, which would close everything.
    const onEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return
      // A Digimon held from the keyboard and the evolution answer Escape themselves first.
      const target = event.target
      if (
        target instanceof Element &&
        target.closest('.evo, [aria-pressed="true"]:is(.team-grip, .skill-grip)')
      )
        return
      event.stopPropagation()
      close.current()
    }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', onEscape, true)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('keydown', onEscape, true)
      if (document.activeElement === document.body || node?.contains(document.activeElement)) {
        opener?.focus({ preventScroll: true })
      }
    }
  }, [opener])

  const title = out
    ? fill(texts.ui.teamScreen.swapOf, { name: nameOf(out) })
    : texts.ui.teamScreen.addTitle
  const staying = team.filter((each) => each.id !== out?.id).map((each) => each.species)
  const pool = state.digimon
    .filter((each) => !state.farm.team.includes(each.id))
    .sort((a, b) => b.level - a.level)
  // A form already at its limit greys out instead of being refused by the server (INV7, H24).
  const blocked = (digimon: DigimonView) =>
    staying.length >= MAX_TEAM || hasRepeatedForm([...staying, digimon.species], world.species)

  return (
    <section
      ref={box}
      id={props.id}
      className="team-picker"
      data-mode={mode}
      data-at={props.edge === undefined ? 'table' : 'rail'}
      aria-labelledby={titleId}
      style={props.edge ? ({ '--rail-edge': `${props.edge}px` } as CSSProperties) : undefined}
    >
      <header className="team-picker-head">
        <h3 id={titleId} ref={heading} tabIndex={-1}>
          {title}
        </h3>
        {out ? (
          <button
            className="button button-small team-picker-remove"
            type="button"
            aria-label={fill(texts.ui.teamScreen.remove, { name: nameOf(out) })}
            disabled={props.busy || team.length < 2}
            onClick={props.onRemove}
          >
            <Icon name="minus" size={16} />
            {texts.ui.teamScreen.removeShort}
          </button>
        ) : null}
        <button
          className="button button-small screen-close"
          type="button"
          aria-label={texts.ui.nav.close}
          onClick={props.onClose}
        >
          <Icon name="close" size={16} />
        </button>
      </header>
      <div className="team-picker-body">
        {pool.length ? (
          <ul className="collection-grid team-picker-grid" aria-label={texts.ui.teamScreen.pool}>
            {pool.map((digimon) => {
              const repeats = blocked(digimon)
              return (
                <li key={digimon.id}>
                  <DigimonTile
                    digimon={digimon}
                    disabled={props.busy || repeats}
                    {...(repeats ? { note: texts.ui.teamScreen.repeated } : {})}
                    onClick={() => props.onPick(digimon.id)}
                  />
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="muted small">{texts.ui.teamScreen.poolEmpty}</p>
        )}
      </div>
    </section>
  )
}
