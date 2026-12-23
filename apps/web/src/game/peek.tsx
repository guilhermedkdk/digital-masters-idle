import { classification, texts, world } from '@dmi/content'
import type { ReactNode } from 'react'
import { Closeup, Emblem } from '../ui'
import { type LineageStep, lineageOf } from './lineage'
import { SkillMove, TraitMove } from './move'
import type { Executor } from './skill'

/** The three emblems of what a form is, each over its kind and name, one to a row. */
export function ClassRows({ species }: { species: string }) {
  const entry = world.species[species]
  const kind = classification[species]
  if (!entry) return null
  const row = (label: string, emblem: ReactNode, value: string) => (
    <div>
      {emblem}
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
  return (
    <dl className="sheet-panel collection-peek-class" aria-label={texts.ui.sheet.classification}>
      {row(
        texts.ui.sheet.affinity,
        <Emblem kind="affinity" id={entry.affinity} size={32} />,
        texts.ui.collection.affinity[entry.affinity],
      )}
      {kind ? (
        <>
          {row(
            texts.ui.sheet.element,
            <Emblem kind="element" id={kind.element} size={32} />,
            texts.elements[kind.element],
          )}
          {row(
            texts.ui.sheet.subspecies,
            <Emblem kind="subspecies" id={kind.subspecies} size={32} />,
            texts.subspecies[kind.subspecies],
          )}
        </>
      ) : null}
    </dl>
  )
}

/**
 * Each way forward from a form on its platform of light, as the sheet's line draws it, without the
 * line itself. A Jogress names its partner, since there is no rail to stand it on.
 */
export function PeekNext(props: {
  species: string
  /** Draws one way forward, small: `StepForm` for a Digimon, `LaterForm` for a species. */
  form: (step: LineageStep) => ReactNode
}) {
  const { next } = lineageOf(props.species, world)
  return (
    <section className="collection-peek-next" aria-label={texts.ui.collection.next}>
      <h4 className="sheet-label">{texts.ui.collection.next}</h4>
      <div className="sheet-panel line collection-peek-line">
        {next.length ? (
          next.map(({ step }) => (
            <div key={step.species} className="collection-peek-step">
              {props.form(step)}
              {step.partner ? (
                <span className="collection-peek-partner">
                  <span aria-hidden="true">+</span>
                  <Closeup species={step.partner} width={28} height={26} whole />
                  {texts.species[step.partner] ?? step.partner}
                </span>
              ) : null}
            </div>
          ))
        ) : (
          <p className="muted small collection-peek-last">{texts.ui.collection.lastStage}</p>
        )}
      </div>
    </section>
  )
}

/** What a form does in battle: its skill and its passive, in the sheet's rows. */
export function PeekMoves(props: {
  species: string
  executor: Executor
  /** The level the numbers stand for, over the rows, when no Digimon gives it. */
  note?: string
}) {
  const { species, executor, note } = props
  return (
    <section className="collection-peek-moves" aria-label={texts.ui.sheet.moves}>
      {note ? (
        <h4 className="sheet-label">
          {texts.ui.sheet.moves}
          <span className="sheet-label-more">{note}</span>
        </h4>
      ) : null}
      <div className="sheet-panel sheet-moves">
        <SkillMove species={species} executor={executor} brief />
        <TraitMove species={species} />
      </div>
    </section>
  )
}
