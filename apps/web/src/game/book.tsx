import { fill, texts, world } from '@dmi/content'
import { MAX_DIGIMON_LEVEL, naturalStats, type Stage } from '@dmi/game'
import { useId, useState } from 'react'
import { Projected } from '../motion'
import { BackButton, revealOnPhone } from '../ui'
import { type Facet, type Filters, NoneLeft, passes, SpeciesFilters } from './filters'
import { SpeciesFace } from './panels'
import { ClassRows, PeekMoves, PeekNext } from './peek'
import type { ScreenProps } from './screens'
import { LaterForm, StatDiamond } from './sheet'
import { SpeciesKey } from './tile'

const FACETS: readonly Facet[] = ['stage', 'affinity', 'element', 'subspecies']
const STAGES = Object.keys(texts.ui.collection.stage) as Stage[]

// The world lists its species in the order the game got them.
const ORDER = Object.keys(world.species)
const stageOf = (species: string) => world.species[species]?.stage

/**
 * The book: every species the account has met, by stage. A species enters once the player has a
 * Digimon of it or defeats one, and never leaves.
 */
export function BookScreen({ state, onOpen }: Pick<ScreenProps, 'state' | 'onOpen'>) {
  const [filters, setFilters] = useState<Filters>({})
  const [picked, setPicked] = useState<string | null>(null)
  const peekId = useId()
  const known = ORDER.filter((species) => state.knownSpecies.includes(species))
  const shown = known.filter((species) => passes(species, filters))
  const filtered = Object.values(filters).some(Boolean)
  // In reading order: the first tile of the first stage is the one the page opens on.
  const shelves = STAGES.map((stage) => ({
    stage,
    species: shown.filter((species) => stageOf(species) === stage),
    known: known.filter((species) => stageOf(species) === stage).length,
    total: ORDER.filter((species) => stageOf(species) === stage).length,
  })).filter(({ species }) => species.length || !filtered)
  const open =
    shown.find((species) => species === picked) ??
    shelves.find((each) => each.species[0])?.species[0]
  return (
    <div className="screen-body screen-fit collection book">
      <div className="collection-head">
        <BackButton
          art="collection"
          label={texts.ui.collection.back}
          onClick={() => onOpen('collection')}
        />
        <SpeciesFilters facets={FACETS} species={known} filters={filters} onChange={setFilters} />
      </div>
      <div className="collection-room">
        <div className="screen-block collection-list">
          {shown.length ? (
            <div className="book-shelves">
              {shelves.map(({ stage, species, known, total }) => (
                <section key={stage} aria-label={texts.ui.collection.stage[stage]}>
                  <h3 className="sheet-label book-shelf-label">
                    {texts.ui.collection.stage[stage]}
                    <span className="sheet-label-more numeric">
                      {fill(texts.ui.book.count, { known, total })}
                    </span>
                  </h3>
                  <ul className="collection-grid">
                    {species.map((each) => (
                      <li key={each}>
                        <SpeciesKey
                          species={each}
                          pressed={each === open}
                          onClick={() => {
                            setPicked(each)
                            revealOnPhone(peekId)
                          }}
                        />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          ) : (
            <NoneLeft onClear={() => setFilters({})} />
          )}
        </div>
        {open ? (
          <Projected id={open} item={open} className="peek-swap">
            {(species) => (
              <SpeciesPeek id={species === open ? peekId : undefined} species={species} />
            )}
          </Projected>
        ) : null}
      </div>
    </div>
  )
}

// The collection's peek for a species with no Digimon behind it: what every one of them shares,
// with the numbers of its skill at the highest level.
function SpeciesPeek({ id, species }: { id: string | undefined; species: string }) {
  const sheet = world.species[species]
  if (!sheet) return null
  const name = texts.species[species] ?? species
  const { ski } = naturalStats({ ...sheet, level: MAX_DIGIMON_LEVEL, size: 100 })
  return (
    <article id={id} className="collection-peek" data-affinity={sheet.affinity} aria-label={name}>
      <header className="collection-peek-head">
        <span className="collection-peek-title">
          <h3 className="collection-peek-name">{name}</h3>
          <span className="collection-peek-stage">{texts.ui.collection.stage[sheet.stage]}</span>
        </span>
      </header>
      <div className="collection-peek-top">
        <span className="member collection-peek-face">
          <SpeciesFace species={species} />
        </span>
        <div className="collection-peek-facts">
          <ClassRows species={species} />
        </div>
      </div>
      <div className="collection-peek-bottom">
        <StatDiamond species={species} />
        <PeekNext species={species} form={(step) => <LaterForm step={step} compact />} />
      </div>
      <PeekMoves
        species={species}
        executor={{ ski, level: MAX_DIGIMON_LEVEL }}
        note={fill(texts.ui.sheet.atLevel, { level: MAX_DIGIMON_LEVEL })}
      />
    </article>
  )
}
