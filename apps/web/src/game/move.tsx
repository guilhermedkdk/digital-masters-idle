import { classification, texts, world } from '@dmi/content'
import type { CSSProperties, ReactNode } from 'react'
import { ArtIcon, MoveIcon } from '../ui'
import {
  describeEffects,
  describeTiming,
  describeTrait,
  describeTraits,
  type Executor,
  skillKind,
  skillMark,
  traitMark,
} from './skill'

/** One move as a row: its painted icon, what it is and does, and its main number. */
export function Move(props: {
  kind: 'basic' | 'skill' | 'trait'
  label: string
  hint?: string
  name: string
  icon: ReactNode
  mark: string | null
  style?: CSSProperties
  children: ReactNode
}) {
  return (
    <section
      className="sheet-move"
      data-kind={props.kind}
      aria-label={props.label}
      style={props.style}
    >
      <span className="sheet-move-icon">{props.icon}</span>
      <div className="sheet-move-body">
        <h5 className="sheet-move-head" title={props.hint}>
          <span className="sheet-move-kind">{props.label}</span>
          <span className="sheet-move-name">{props.name}</span>
        </h5>
        {props.children}
      </div>
      {props.mark ? <span className="sheet-move-mark numeric">{props.mark}</span> : null}
    </section>
  )
}

/** A form's skill, with its numbers at the executor's SKI; `brief` leaves its timing out. */
export function SkillMove(props: { species: string; executor: Executor; brief?: boolean }) {
  const { species, executor } = props
  const sheet = world.species[species]
  const element = classification[species]?.element
  if (!sheet) return null
  return (
    <Move
      kind="skill"
      label={texts.ui.sheet.skill}
      hint={texts.ui.sheet.skillHint}
      name={texts.skills[species] ?? texts.ui.sheet.skillUnnamed}
      icon={element ? <MoveIcon element={element} kind={skillKind(sheet)} size={44} /> : null}
      mark={skillMark(sheet, executor)}
    >
      <ul className="sheet-effects">
        {describeEffects(sheet, executor).map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {describeTraits(sheet).map((line) => (
        <p key={line}>{line}</p>
      ))}
      {props.brief ? null : <p className="sheet-move-note">{describeTiming(sheet)}</p>}
    </Move>
  )
}

/** A form's passive; nothing for a form without one (PAS3). */
export function TraitMove({ species }: { species: string }) {
  const sheet = world.species[species]
  const trait = sheet && describeTrait(sheet)
  if (!trait) return null
  return (
    <Move
      kind="trait"
      label={texts.ui.sheet.trait}
      hint={texts.ui.sheet.traitHint}
      name={texts.traits[species] ?? ''}
      icon={<ArtIcon name="trait" size={44} />}
      mark={traitMark(sheet)}
    >
      <p>{trait}</p>
    </Move>
  )
}
