import { fill, texts } from '@dmi/content'
import type { DigimonView } from '@dmi/protocol'
import { useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { isHunting, isTeamLocked } from '../battle/scene'
import { ArtIcon } from '../ui'
import { useMedia } from '../use-media'
import type { ScreenProps } from './screens'
import { DigimonSheet } from './sheet'
import { SkillQueue } from './skill-queue'
import { MAX_TEAM, nameOf, TeamRemove, teamOf, useTeamOrder } from './team-order'
import { fieldIn, type Picker, TeamPicker } from './team-picker'
import { DigimonTile } from './tile'

// On a PC the sheet already fills the window, so the skills go up to its top bar.
const PC = '(min-width: 1081px)'

/**
 * The team in play as a rail beside the sheet of the chosen one, edited where it stands: the rail
 * is the order on the field and a drag sets it; the tab on a Digimon opens a box beside the rail
 * that swaps it or fills a place. Every change starts the battle again (SPEC, "Equipe"). At the
 * window's top, or under the rail on a phone, the skills in the order they fire, which is another
 * one (C16).
 */
export function TeamScreen(props: ScreenProps & { focus?: string | undefined }) {
  const { state, api, act } = props
  const team = teamOf(state)
  const locked = isTeamLocked(state)
  const [selected, setSelected] = useState(props.focus ?? team[0]?.id)
  const [picker, setPicker] = useState<Picker | null>(null)
  const [busy, setBusy] = useState(false)
  const [host, setHost] = useState<Element | null>(null)
  const [head, setHead] = useState<Element | null>(null)
  const [edge, setEdge] = useState<number | null>(null)
  const root = useRef<HTMLDivElement>(null)
  const pickerId = useId()
  const digimon = team.find(({ id }) => id === selected) ?? team[0]
  // A Hunt or a boss that comes while the box is open closes it for good (HUNT10).
  if (locked && picker) setPicker(null)
  const open = locked || (picker === 'swap' && !digimon) ? null : picker

  // The box lies over the window's body, not inside what scrolls under it. Looked up only once a
  // box opens: found on arrival, it would redraw the whole screen a second time for nothing.
  const boxed = open !== null
  useLayoutEffect(() => {
    if (boxed) setHost(root.current?.closest('.screen') ?? null)
  }, [boxed])

  const pc = useMedia(PC)
  useLayoutEffect(() => {
    const slot = root.current?.closest('.screen')?.querySelector('.screen-head-slot')
    setHead(pc ? (slot ?? null) : null)
  }, [pc])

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

  const save = async (next: string[], skillOrder?: string[]) => {
    setBusy(true)
    const saved = await act(() => api.setTeam(next, skillOrder))
    setBusy(false)
    return saved !== null
  }
  const pick = async (id: string) => {
    const out = open === 'swap' ? digimon?.id : undefined
    if (!(await save(fieldIn(state.farm.team, id, out)))) return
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

  const skills = (
    <SkillQueue
      state={state}
      locked={locked}
      busy={busy}
      onOrder={(skillOrder) => save(state.farm.team, skillOrder)}
    />
  )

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
          onOrder={(next) => save(next)}
        />
        <div className="team-main">
          {locked ? (
            <p className="muted small">
              {isHunting(state) ? texts.ui.huntsScreen.lockedNote : texts.ui.teamScreen.bossLocked}
            </p>
          ) : null}
          {digimon ? <DigimonSheet {...props} digimon={digimon} /> : null}
        </div>
        {head ? createPortal(skills, head) : skills}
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
