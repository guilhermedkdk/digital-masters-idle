import { fill, texts, world } from '@dmi/content'
import { hasRepeatedForm } from '@dmi/game'
import type { DigimonView, GameState } from '@dmi/protocol'
import { type CSSProperties, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { isHunting } from '../battle/scene'
import { ArtIcon, Icon } from '../ui'
import type { ScreenProps } from './screens'
import { DigimonSheet } from './sheet'
import { MAX_TEAM, nameOf, TeamRemove, teamOf, useTeamOrder } from './team-order'
import { DigimonTile } from './tile'

// What the box beside the rail is filling: the place of the chosen Digimon, or a free one.
type Picker = 'swap' | 'add'

/**
 * The team in play as a rail beside the sheet of the chosen one, edited where it stands: the rail
 * is the order on the field and a drag sets it; the tab on a Digimon opens a box beside the rail
 * that swaps it or fills a place. Every change starts the battle again (SPEC, "Equipe").
 */
export function TeamScreen(props: ScreenProps & { focus?: string | undefined }) {
  const { state, api, act } = props
  const team = teamOf(state)
  const locked = isHunting(state)
  const asked = props.focus === 'swap' || props.focus === 'add' ? props.focus : null
  const [selected, setSelected] = useState(asked ? team[0]?.id : (props.focus ?? team[0]?.id))
  const [picker, setPicker] = useState<Picker | null>(asked)
  const [busy, setBusy] = useState(false)
  const [host, setHost] = useState<Element | null>(null)
  const [edge, setEdge] = useState<number | null>(null)
  const root = useRef<HTMLDivElement>(null)
  const pickerId = useId()
  const digimon = team.find(({ id }) => id === selected) ?? team[0]
  // A Hunt that starts while the box is open closes it (HUNT10).
  const open = locked || (picker === 'swap' && !digimon) ? null : picker

  // The box lies over the window's body, not inside what scrolls under it. Looked up only once a
  // box opens: found on arrival, it would redraw the whole screen a second time for nothing.
  const boxed = open !== null
  useLayoutEffect(() => {
    if (boxed) setHost(root.current?.closest('.screen') ?? null)
  }, [boxed])

  // The box starts where the rail ends, whatever width the window leaves the rail.
  useLayoutEffect(() => {
    const node = root.current
    if (!open || !host || !node) return
    const measure = () => {
      const rail = node.querySelector('.team-rail')
      if (!rail) return
      setEdge(Math.round(rail.getBoundingClientRect().right - host.getBoundingClientRect().left))
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [open, host])

  const save = async (next: string[]) => {
    setBusy(true)
    const saved = await act(() => api.setTeam(next))
    setBusy(false)
    return saved !== null
  }
  const pick = async (id: string) => {
    const out = open === 'swap' ? digimon?.id : undefined
    const current = state.farm.team
    const next = out ? current.map((each) => (each === out ? id : each)) : [...current, id]
    if (!(await save(next))) return
    setSelected(id)
    setPicker(null)
  }
  const remove = async (id: string) => {
    if (await save(state.farm.team.filter((each) => each !== id))) setPicker(null)
  }
  // The tab of the Digimon the box is open for closes it; another one's moves the box there.
  const swap = (id: string) => {
    setPicker(open === 'swap' && digimon?.id === id ? null : 'swap')
    setSelected(id)
  }

  return (
    <div ref={root} className="screen-body team-screen">
      <div className="team-layout">
        <TeamRail
          team={team}
          locked={locked}
          busy={busy}
          selected={digimon?.id}
          picker={open}
          pickerId={pickerId}
          onSelect={setSelected}
          onVacant={() => setPicker((current) => (current === 'add' ? null : 'add'))}
          onSwap={swap}
          onRemove={remove}
          onOrder={save}
        />
        <div className="team-main">
          {locked ? <p className="muted small">{texts.ui.huntsScreen.lockedNote}</p> : null}
          {digimon ? <DigimonSheet {...props} digimon={digimon} /> : null}
        </div>
      </div>
      {open && host
        ? createPortal(
            <TeamPicker
              id={pickerId}
              mode={open}
              state={state}
              team={team}
              out={open === 'swap' ? digimon : undefined}
              edge={edge}
              busy={busy}
              onPick={pick}
              onRemove={() => digimon && void remove(digimon.id)}
              onClose={() => setPicker(null)}
            />,
            host,
          )
        : null}
    </div>
  )
}

// The rail: each Digimon at its place on the field, then the places still free.
function TeamRail(props: {
  team: DigimonView[]
  locked: boolean
  busy: boolean
  selected: string | undefined
  picker: Picker | null
  pickerId: string
  onSelect: (id: string) => void
  onVacant: () => void
  onSwap: (id: string) => void
  onRemove: (id: string) => void
  onOrder: (team: string[]) => Promise<boolean>
}) {
  const { team, locked, picker, pickerId } = props
  const order = useTeamOrder(props)
  const vacant = Array.from({ length: Math.max(0, MAX_TEAM - team.length) }, (_, index) => index)
  return (
    <nav className="team-rail" aria-label={texts.ui.team.title}>
      {order.notes}
      <ol className="team-rail-list" aria-label={texts.ui.teamScreen.places} {...order.listProps}>
        {order.members.map((digimon, index) => {
          const { id } = digimon
          const swapping = picker === 'swap' && id === props.selected
          return (
            <li key={id} className="team-rail-slot" {...order.slotProps(id, index)}>
              <DigimonTile
                digimon={digimon}
                pressed={id === props.selected}
                turn={order.turnOf(id)}
                onClick={() => props.onSelect(id)}
              />
              <button
                type="button"
                className="team-grip"
                {...order.gripProps(id)}
                onClick={() => props.onSelect(id)}
              />
              {locked || team.length < 2 ? null : (
                <TeamRemove
                  digimon={digimon}
                  busy={props.busy}
                  onRemove={() => props.onRemove(id)}
                />
              )}
              <button
                type="button"
                className="team-rail-swap"
                aria-label={fill(texts.ui.teamScreen.swapOf, { name: nameOf(digimon) })}
                aria-expanded={swapping}
                aria-controls={swapping ? pickerId : undefined}
                disabled={locked}
                onClick={() => props.onSwap(id)}
              >
                <ArtIcon name="swap" size={24} />
              </button>
            </li>
          )
        })}
        {vacant.map((slot) => (
          <li key={`vacant-${slot}`} className="team-rail-slot">
            <button
              type="button"
              className="team-rail-vacant"
              aria-label={texts.ui.dock.vacant}
              aria-expanded={picker === 'add'}
              aria-controls={picker === 'add' ? pickerId : undefined}
              disabled={locked}
              onClick={props.onVacant}
            >
              {texts.ui.team.empty}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  )
}

// The box beside the rail: the Digimon that can take a place, and nothing else. One click puts
// one in. It is no modal: the sheet stays in sight, and a press outside it, Escape or its own
// button close it.
function TeamPicker(props: {
  id: string
  mode: Picker
  state: GameState
  team: DigimonView[]
  out: DigimonView | undefined
  /** Where the rail ends, in px from the window's left edge. */
  edge: number | null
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
    // The rail stays live beside the box: another Digimon there is another one to swap.
    const away = (event: globalThis.PointerEvent) => {
      const target = event.target
      if (!(target instanceof Element) || node?.contains(target) || target.closest('.team-rail'))
        return
      close.current()
    }
    // Before the window's own Escape, which would close everything.
    const onEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return
      // A Digimon held from the keyboard and the evolution answer Escape themselves first.
      const target = event.target
      if (target instanceof Element && target.closest('.evo, .team-grip[aria-pressed="true"]'))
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
