import { classification, texts, world } from '@dmi/content'
import { useId, useRef, useState } from 'react'
import { Emblem, useDismiss } from '../ui'

/** Something a species is that a list can be narrowed by. */
export type Facet = 'stage' | 'affinity' | 'element' | 'subspecies'

/** What a list is narrowed to, one pick a facet at most. */
export type Filters = Partial<Record<Facet, string>>

function facetOf(species: string, facet: Facet): string | undefined {
  return facet === 'stage' || facet === 'affinity'
    ? world.species[species]?.[facet]
    : classification[species]?.[facet]
}

/** Whether a species passes every filter picked, `but` one left out. */
export function passes(species: string, filters: Filters, but?: Facet): boolean {
  return Object.entries(filters).every(
    ([facet, id]) => facet === but || !id || facetOf(species, facet as Facet) === id,
  )
}

// Every id a facet can take, in the order its names are listed.
const facetNames: Record<Facet, Readonly<Record<string, string>>> = {
  stage: texts.ui.collection.stage,
  affinity: texts.ui.collection.affinity,
  element: texts.elements,
  subspecies: texts.subspecies,
}

function facetName(facet: Facet, id: string) {
  return facetNames[facet][id] ?? id
}

const facetLabel: Record<Facet, string> = {
  stage: texts.ui.sheet.stage,
  affinity: texts.ui.sheet.affinity,
  element: texts.ui.sheet.element,
  subspecies: texts.ui.sheet.subspecies,
}

// A stage has no emblem: its rows are names alone.
function FacetEmblem({ facet, id, size }: { facet: Facet; id: string; size: number }) {
  if (facet === 'stage') return null
  // The facet's ids are the emblem's: `facetOf` reads them from the same classification.
  return <Emblem kind={facet} id={id as never} size={size} />
}

// One filter as a key that opens its list: the kind on top, the pick (or "all") under it. The list
// holds everything the kind can be, each with how many of the list the other filters leave are.
function FilterPick(props: {
  facet: Facet
  value: string | undefined
  options: { id: string; count: number }[]
  open: boolean
  onToggle: () => void
  onPick: (id: string | undefined) => void
}) {
  const { facet, value, options, open } = props
  const listId = useId()
  return (
    <div className="filter-pick" data-open={open}>
      <button
        type="button"
        className="filter-pick-key"
        aria-expanded={open}
        aria-controls={listId}
        data-on={value !== undefined}
        onClick={props.onToggle}
      >
        {value ? <FacetEmblem facet={facet} id={value} size={28} /> : null}
        <span className="filter-pick-text">
          <span className="filter-pick-label">{facetLabel[facet]}</span>
          <span className="filter-pick-value">
            {value ? facetName(facet, value) : texts.ui.collection.allOf[facet]}
          </span>
        </span>
        <span className="filter-pick-caret" aria-hidden="true" />
      </button>
      {open ? (
        <ul id={listId} className="filter-pick-list" aria-label={facetLabel[facet]}>
          <li>
            <button
              type="button"
              aria-pressed={value === undefined}
              onClick={() => props.onPick(undefined)}
            >
              {facet === 'stage' ? null : <span className="filter-pick-none" aria-hidden="true" />}
              {texts.ui.collection.allOf[facet]}
            </button>
          </li>
          {options.map(({ id, count }) => (
            <li key={id}>
              <button
                type="button"
                aria-pressed={value === id}
                data-none={count === 0}
                onClick={() => props.onPick(id)}
              >
                <FacetEmblem facet={facet} id={id} size={26} />
                {facetName(facet, id)}
                <span className="filter-count numeric" aria-hidden="true">
                  {count}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

/**
 * The filters of a list of species in one row, one list open at a time; a press elsewhere or Escape
 * closes it, and Escape then leaves the window open.
 */
export function SpeciesFilters(props: {
  facets: readonly Facet[]
  /** The species of the list, one entry for each thing listed. */
  species: readonly string[]
  filters: Filters
  onChange: (filters: Filters) => void
}) {
  const { facets, species, filters } = props
  const [open, setOpen] = useState<Facet | null>(null)
  const row = useRef<HTMLDivElement>(null)
  useDismiss(open !== null, row, () => setOpen(null))
  const optionsOf = (facet: Facet) => {
    const counts = new Map(Object.keys(facetNames[facet]).map((id) => [id, 0]))
    for (const each of species) {
      const id = facetOf(each, facet)
      if (id && passes(each, filters, facet)) counts.set(id, (counts.get(id) ?? 0) + 1)
    }
    return [...counts].map(([id, count]) => ({ id, count }))
  }
  return (
    <div ref={row} className="collection-filters">
      {facets.map((facet) => (
        <FilterPick
          key={facet}
          facet={facet}
          value={filters[facet]}
          options={optionsOf(facet)}
          open={open === facet}
          onToggle={() => setOpen(open === facet ? null : facet)}
          onPick={(id) => {
            props.onChange({ ...filters, [facet]: id })
            setOpen(null)
          }}
        />
      ))}
    </div>
  )
}

/** What a filtered list says when nothing passes, with the way back to all of it. */
export function NoneLeft({ onClear }: { onClear: () => void }) {
  return (
    <div className="collection-none">
      <p className="muted">{texts.ui.collection.none}</p>
      <button type="button" className="button button-small button-quiet" onClick={onClear}>
        {texts.ui.collection.clear}
      </button>
    </div>
  )
}
