import { classification, fill, texts, world } from '@dmi/content'
import type { DigimonView, GameState } from '@dmi/protocol'
import { type CSSProperties, useId } from 'react'
import { MoveIcon } from '../ui'
import { skillKind } from './skill'
import { nameOf, teamOf, useTeamOrder } from './team-order'

// Shorter names than this are not set any larger.
const SHORT_NAME = 10

const skillOf = (digimon: DigimonView | undefined) =>
  (digimon && texts.skills[digimon.species]) ?? texts.ui.sheet.skillUnnamed

const labelOf = (digimon: DigimonView | undefined) =>
  fill(texts.ui.skillOrder.of, { skill: skillOf(digimon), species: nameOf(digimon) })

/**
 * The team's skills in the order they fire once the energy bar fills (C16), dragged like the team
 * itself. It lies down or stands up with the room it is given.
 */
export function SkillQueue(props: {
  state: GameState
  locked: boolean
  busy: boolean
  onOrder: (skillOrder: string[]) => Promise<boolean>
  /** Tells whose skill the pointer or the focus is on. */
  onPoint?: (id: string | null) => void
}) {
  const { state, locked, busy, onOrder, onPoint } = props
  const titleId = useId()
  const fielded = teamOf(state)
  const { skillOrder } = state.farm
  // Whoever the order does not know fires last, as in the battle.
  const turn = ({ id }: DigimonView) => {
    const index = skillOrder.indexOf(id)
    return index < 0 ? skillOrder.length : index
  }
  const team = [...fielded].sort((a, b) => turn(a) - turn(b))
  const order = useTeamOrder({
    team,
    locked,
    busy,
    onOrder,
    words: texts.ui.skillOrder,
    labelOf,
  })
  if (!team.length) return null
  return (
    <section className="skill-queue" aria-labelledby={titleId}>
      <h4 className="sheet-label skill-queue-title" id={titleId}>
        {texts.ui.skillOrder.title}
      </h4>
      {order.notes}
      <ol className="skill-queue-list" aria-label={texts.ui.skillOrder.list} {...order.listProps}>
        {order.members.map((digimon, index) => {
          const { id, species } = digimon
          const sheet = world.species[species]
          const element = classification[species]?.element
          const name = skillOf(digimon)
          return (
            <li
              key={id}
              className="skill-turn"
              {...order.slotProps(id, index)}
              onPointerEnter={() => onPoint?.(id)}
              onPointerLeave={() => onPoint?.(null)}
              onFocus={() => onPoint?.(id)}
              onBlur={() => onPoint?.(null)}
            >
              <span className="skill-turn-face">
                <span className="turn-numeral numeric" aria-hidden="true">
                  {order.turnOf(id)}
                </span>
                {sheet && element ? (
                  <MoveIcon element={element} kind={skillKind(sheet)} size={36} />
                ) : null}
                <span
                  className="skill-turn-text"
                  style={{ '--len': Math.max(name.length, SHORT_NAME) } as CSSProperties}
                >
                  <span className="skill-turn-name">{name}</span>
                  <span className="skill-turn-owner">{nameOf(digimon)}</span>
                </span>
                <button type="button" className="skill-grip" {...order.gripProps(id)} />
              </span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
