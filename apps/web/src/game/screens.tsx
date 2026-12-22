import {
  classification,
  fill,
  hub,
  hubArt,
  type IconArt,
  sprites,
  texts,
  world,
} from '@dmi/content'
import {
  BITS_PER_EGG,
  breakChance,
  DNA_PER_EGG,
  EGG_LIMIT,
  experienceToNext,
  fuse,
  hatchDurationMs,
  MAX_UPGRADE,
  type Milestone,
  type PotionKind,
  recycleEnergy,
  SIZE_RANGES,
  sizeRange,
  upgradeCost,
} from '@dmi/game'
import type { AdminAccess, DigimonView, GameState } from '@dmi/protocol'
import {
  type CSSProperties,
  memo,
  type ReactNode,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import type { Api } from '../api'
import { isHunting } from '../battle/scene'
import { expandFrom, Projected } from '../motion'
import {
  ArtIcon,
  BackButton,
  Bar,
  Closeup,
  Confirm,
  DiscordMark,
  Emblem,
  formatDuration,
  formatLevels,
  formatNumber,
  formatSize,
  GradeGem,
  HubDweller,
  Icon,
  LevelSeal,
  LineArt,
  Portrait,
  TamerFigure,
  TamerPortrait,
  useDismiss,
  useNow,
} from '../ui'
import { AccountScreen } from './account'
import { AdminScreen } from './admin'
import type { Act, Run } from './Game'
import { HuntsScreen } from './hunts'
import { IncubatorPod, IncubatorStatus } from './incubator'
import { lineageOf } from './lineage'
import { DigimonFace, POTION_ICONS, PotionsControl } from './panels'
import { DigimonSheet, FavoriteStar, Quality, StatDiamond, StepForm } from './sheet'
import { useStageHp } from './stage-hp'
import { TeamScreen } from './team'
import { DigimonTile } from './tile'

export type ScreenId =
  | 'team'
  | 'collection'
  | 'eggs'
  | 'items'
  | 'tamers'
  | 'maps'
  | 'hunts'
  | 'credits'
  | 'account'
  | 'admin'

/**
 * Opens a screen; `focus` picks the Digimon a team screen or the collection starts on, the box the
 * team screen opens with (`swap`, `add`), or the Hunt report.
 */
export type Open = (screen: ScreenId, focus?: string) => void

/** What every screen of the window gets. */
export interface ScreenProps {
  state: GameState
  api: Api
  act: Act
  run: Run
  /** The server clock, for the part that counts time to read each second (`useNow`). */
  serverNow: () => number
  onOpen: Open
  onClose: () => void
}

const SCREENS: Record<ScreenId, { title: string; icon: IconArt }> = {
  team: { title: texts.ui.teamScreen.title, icon: 'team' },
  collection: { title: texts.ui.collection.title, icon: 'collection' },
  eggs: { title: texts.ui.eggs.title, icon: 'eggs' },
  items: { title: texts.ui.resources.items, icon: 'items' },
  tamers: { title: texts.ui.tamersScreen.title, icon: 'tamers' },
  maps: { title: texts.ui.mapsScreen.title, icon: 'maps' },
  hunts: { title: texts.ui.huntsScreen.title, icon: 'hunts' },
  credits: { title: texts.ui.credits.title, icon: 'credits' },
  account: { title: texts.ui.account.title, icon: 'account' },
  admin: { title: texts.ui.admin.title, icon: 'admin' },
}

/**
 * The screen the player opened, risen over the lower half of the table while the battle runs.
 * Kept between renders: a window is redrawn by what it shows, never by the game around it.
 */
export const Screens = memo(function Screens(
  props: ScreenProps & {
    screen: ScreenId
    focus?: string | undefined
    access: AdminAccess
    onNotify: (text: string) => void
    onLogout: () => void
    onSignedOut: () => void
  },
) {
  const titleId = useId()
  const { title, icon } = SCREENS[props.screen]
  return (
    <section className="screen" aria-labelledby={titleId}>
      <header className="screen-head">
        <ArtIcon name={icon} size={44} />
        <h2 id={titleId}>{title}</h2>
        <button
          className="button button-small screen-close"
          type="button"
          onClick={props.onClose}
          aria-label={texts.ui.nav.close}
        >
          <Icon name="close" size={18} />
        </button>
      </header>
      <div className="screen-scroll">
        {props.screen === 'team' ? <TeamScreen {...props} /> : null}
        {props.screen === 'collection' ? <CollectionScreen {...props} /> : null}
        {props.screen === 'eggs' ? <EggsScreen {...props} /> : null}
        {props.screen === 'items' ? <ItemsScreen {...props} /> : null}
        {props.screen === 'tamers' ? <TamersScreen {...props} /> : null}
        {props.screen === 'maps' ? <MapsScreen {...props} /> : null}
        {props.screen === 'hunts' ? <HuntsScreen {...props} /> : null}
        {props.screen === 'credits' ? <CreditsScreen /> : null}
        {props.screen === 'account' ? <AccountScreen {...props} /> : null}
        {props.screen === 'admin' ? <AdminScreen {...props} /> : null}
      </div>
    </section>
  )
})

const SIZE_MIN = Math.min(...Object.values(SIZE_RANGES).map(({ min }) => min))
const SIZE_MAX = Math.max(...Object.values(SIZE_RANGES).map(({ max }) => max))

// The three emblems of what a form is, each over its kind and name, one to a row.
function ClassRows({ species }: { species: string }) {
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

// Each way forward from the picked Digimon on its platform of light, as the sheet's line draws it,
// without the line itself. A Jogress names its partner, since there is no rail to stand it on.
function PeekNext({ digimon, state }: { digimon: DigimonView; state: GameState }) {
  const { next } = lineageOf(digimon.species, world)
  const forked = next.length > 1
  return (
    <section className="collection-peek-next" aria-label={texts.ui.collection.next}>
      <h4 className="sheet-label">{texts.ui.collection.next}</h4>
      <div className="sheet-panel line collection-peek-line" data-forked={forked}>
        {next.length ? (
          next.map(({ step }) => (
            <div key={step.species} className="collection-peek-step">
              <StepForm step={step} digimon={digimon} state={state} compact={forked} />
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

// The picked Digimon as a small sheet: its name and favorite, the framed portrait beside what it
// is and the quality of its egg, its profile beside its next step, and the way into the full sheet.
function CollectionPeek(props: {
  id?: string | undefined
  digimon: DigimonView
  state: GameState
  api: Api
  act: Act
  onOpen: () => void
}) {
  const { id, digimon, state, api, act, onOpen } = props
  const hp = useStageHp(digimon)
  const species = world.species[digimon.species]
  if (!species) return null
  const name = texts.species[digimon.species] ?? digimon.species
  return (
    <article id={id} className="collection-peek" data-affinity={species.affinity} aria-label={name}>
      <header className="collection-peek-head">
        <span className="collection-peek-title">
          <h3 className="collection-peek-name">{name}</h3>
          <span className="collection-peek-stage">{texts.ui.collection.stage[species.stage]}</span>
        </span>
        <FavoriteStar
          favorite={digimon.favorite}
          name={name}
          onToggle={() => act(() => api.setDigimonFavorite(digimon.id, !digimon.favorite))}
        />
      </header>
      <div className="collection-peek-top">
        <span className={`member collection-peek-face ${hp === 0 ? 'member-fallen' : ''}`}>
          <DigimonFace digimon={digimon} bare />
        </span>
        <div className="collection-peek-facts">
          <ClassRows species={digimon.species} />
          <Quality digimon={digimon} />
        </div>
      </div>
      <div className="collection-peek-bottom">
        <StatDiamond species={digimon.species} />
        <PeekNext digimon={digimon} state={state} />
      </div>
      <button className="button button-primary collection-peek-open" type="button" onClick={onOpen}>
        {texts.ui.collection.open}
      </button>
    </article>
  )
}

type Facet = 'affinity' | 'element' | 'subspecies'
const FACETS: readonly Facet[] = ['affinity', 'element', 'subspecies']
type Filters = Partial<Record<Facet, string>>

function facetOf(species: string, facet: Facet): string | undefined {
  return facet === 'affinity' ? world.species[species]?.affinity : classification[species]?.[facet]
}

// Every id a facet can take, in the order its names are listed.
function facetNames(facet: Facet): Readonly<Record<string, string>> {
  return facet === 'affinity'
    ? texts.ui.collection.affinity
    : facet === 'element'
      ? texts.elements
      : texts.subspecies
}

function facetName(facet: Facet, id: string) {
  return facetNames(facet)[id] ?? id
}

const facetLabel: Record<Facet, string> = {
  affinity: texts.ui.sheet.affinity,
  element: texts.ui.sheet.element,
  subspecies: texts.ui.sheet.subspecies,
}

function FacetEmblem({ facet, id, size }: { facet: Facet; id: string; size: number }) {
  // The facet's ids are the emblem's: `facetOf` reads them from the same classification.
  return <Emblem kind={facet} id={id as never} size={size} />
}

// One filter as a key that opens its list: the kind on top, the pick (or "all") under it. The list
// holds everything the kind can be, each with how many of the Digimon the other filters leave are.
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
              <span className="filter-pick-none" aria-hidden="true" />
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

// The three filters in one row, one list open at a time; a press elsewhere or Escape closes it,
// and Escape then leaves the window open.
function CollectionFilters(props: {
  digimon: DigimonView[]
  filters: Filters
  onChange: (filters: Filters) => void
}) {
  const { digimon, filters } = props
  const [open, setOpen] = useState<Facet | null>(null)
  const row = useRef<HTMLDivElement>(null)
  useDismiss(open !== null, row, () => setOpen(null))
  const optionsOf = (facet: Facet) => {
    const counts = new Map(Object.keys(facetNames(facet)).map((id) => [id, 0]))
    for (const each of digimon) {
      const others = FACETS.every(
        (other) =>
          other === facet || !filters[other] || facetOf(each.species, other) === filters[other],
      )
      const id = facetOf(each.species, facet)
      if (others && id) counts.set(id, (counts.get(id) ?? 0) + 1)
    }
    return [...counts].map(([id, count]) => ({ id, count }))
  }
  return (
    <div ref={row} className="collection-filters">
      {FACETS.map((facet) => (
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

function CollectionScreen(props: ScreenProps & { focus?: string | undefined }) {
  const { state, api, run, act } = props
  // Highest level first; the sort is stable, so ties keep the order they were hatched in.
  const sorted = [...state.digimon].sort((a, b) => b.level - a.level)
  // `focus` opens it on one Digimon: the newborn the incubator's nest shows.
  const [selected, setSelected] = useState(
    () => sorted.find(({ id }) => id === props.focus)?.id ?? sorted[0]?.id ?? '',
  )
  const [filters, setFilters] = useState<Filters>({})
  const [reading, setReading] = useState(false)
  // Set once the player came back from the sheet, so only that return animates the peek.
  const [back, setBack] = useState(false)
  const peekId = useId()
  const sheetId = useId()
  const view = useRef<HTMLDivElement>(null)
  // The sheet grows out of the peek's place.
  const openedFrom = useRef<DOMRect | null>(null)
  const shown = sorted.filter(({ species }) =>
    FACETS.every((facet) => !filters[facet] || facetOf(species, facet) === filters[facet]),
  )
  const digimon =
    (reading ? state.digimon.find(({ id }) => id === selected) : undefined) ??
    shown.find(({ id }) => id === selected) ??
    shown[0]
  useLayoutEffect(() => {
    const from = openedFrom.current
    openedFrom.current = null
    if (reading && from && view.current) expandFrom(view.current, from)
  }, [reading])
  const pick = (id: string) => {
    setSelected(id)
    revealOnPhone(peekId)
  }
  // Either view swaps in where the other was scrolled to, so each opens at its own top.
  const read = (open: boolean) => {
    // The open sheet keeps its Digimon even when an evolution takes it out of the filter.
    if (open && digimon) setSelected(digimon.id)
    if (open) openedFrom.current = document.getElementById(peekId)?.getBoundingClientRect() ?? null
    setReading(open)
    setBack(!open)
    if (!open) return revealOnPhone(peekId)
    requestAnimationFrame(() =>
      document.getElementById(sheetId)?.scrollIntoView?.({ block: 'nearest' }),
    )
  }
  if (reading && digimon) {
    return (
      <div ref={view} className="screen-body collection collection-reading">
        <span className="expand-frame" aria-hidden="true" />
        <BackButton
          id={sheetId}
          art="collection"
          label={texts.ui.collection.back}
          onClick={() => read(false)}
        />
        <DigimonSheet {...props} digimon={digimon} />
      </div>
    )
  }
  return (
    <div className="screen-body screen-fit collection" data-back={back}>
      <CollectionFilters digimon={state.digimon} filters={filters} onChange={setFilters} />
      <div className="collection-room">
        <div className="screen-block collection-list">
          {shown.length ? (
            <ul className="collection-grid">
              {shown.map((each) => (
                <li key={each.id}>
                  <DigimonTile
                    digimon={each}
                    pressed={each.id === digimon?.id}
                    onClick={() => pick(each.id)}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className="collection-none">
              <p className="muted">{texts.ui.collection.none}</p>
              <button
                type="button"
                className="button button-small button-quiet"
                onClick={() => setFilters({})}
              >
                {texts.ui.collection.clear}
              </button>
            </div>
          )}
        </div>
        {digimon ? (
          <Projected id={digimon.id} item={digimon} className="peek-swap">
            {(each) => (
              <CollectionPeek
                id={each.id === digimon.id ? peekId : undefined}
                digimon={each}
                state={state}
                api={api}
                act={act}
                onOpen={() => read(true)}
              />
            )}
          </Projected>
        ) : null}
      </div>
      <Jogress state={state} api={api} act={act} run={run} onFused={setSelected} />
    </div>
  )
}

// Two Champions of a recipe fuse into one (J1): the pair, a plus and the result as a formula,
// the Champions to pick from beside it.
function Jogress(props: {
  state: GameState
  api: Api
  act: Act
  run: ScreenProps['run']
  onFused: (id: string) => void
}) {
  const { state, api, act, run } = props
  const [fusion, setFusion] = useState<string[]>([])
  const [confirming, setConfirming] = useState(false)
  const parents = fusion.flatMap((id) => state.digimon.filter((each) => each.id === id))
  const recipe = (() => {
    const [a, b] = parents.map((each) => each.species)
    return world.recipes.find(({ parents: [x, y] }) => (x === a && y === b) || (x === b && y === a))
  })()
  const [first, second] = parents
  const chips = recipe ? (state.inventory.chips[recipe.chip] ?? 0) : 0
  const preview =
    recipe && first && second
      ? fuse({ first, second, recipe, chips: Math.max(chips, recipe.chipCost) })
      : null
  // J11: the parents may be in the team; the Jogress takes them out.
  const champions = state.digimon.filter(
    ({ species }) => world.species[species]?.stage === 'champion',
  )
  if (champions.length < 2) return null
  const slot = (species: string | undefined) => (
    <span
      className="fusion-slot"
      data-affinity={species ? (world.species[species]?.affinity ?? 'free') : 'free'}
      data-empty={!species}
    >
      {species ? <Portrait species={species} height={60} animate /> : '?'}
    </span>
  )
  return (
    <section className="screen-block fusion" aria-label={texts.ui.collection.fuse}>
      <div className="fusion-formula" aria-hidden="true">
        {slot(first?.species)}
        <span className="fusion-op">+</span>
        {slot(second?.species)}
        <span className="fusion-op">→</span>
        {slot(recipe?.result)}
      </div>
      <div className="fusion-side">
        <div className="screen-block-head">
          <h3 className="screen-block-title">{texts.ui.collection.fuse}</h3>
          <span className="muted small">{texts.ui.collection.fusePick}</span>
        </div>
        <div className="fusion-picks">
          {champions.map((each) => {
            const name = texts.species[each.species] ?? each.species
            const level = fill(texts.ui.team.level, { level: formatNumber(each.level) })
            return (
              <button
                key={each.id}
                type="button"
                className="fusion-pick"
                data-affinity={world.species[each.species]?.affinity ?? 'free'}
                aria-label={`${name} ${level}`}
                aria-pressed={fusion.includes(each.id)}
                onClick={() => {
                  // A confirmation answers one pair; a new pick asks again.
                  setConfirming(false)
                  setFusion((current) =>
                    current.includes(each.id)
                      ? current.filter((id) => id !== each.id)
                      : [...current, each.id].slice(-2),
                  )
                }}
              >
                <Portrait species={each.species} height={30} />
                <span className="fusion-pick-name">{name}</span>
                <LevelSeal level={each.level} />
              </button>
            )
          })}
        </div>
        {recipe && first && second ? (
          <div className="fusion-go">
            {first.level < recipe.level || second.level < recipe.level ? (
              <p className="muted small">
                {fill(texts.ui.collection.fuseLevel, { level: recipe.level })}
              </p>
            ) : chips < recipe.chipCost ? (
              <p className="muted small">
                {fill(texts.ui.collection.fuseChips, {
                  chips: formatNumber(recipe.chipCost),
                  have: formatNumber(chips),
                })}
              </p>
            ) : null}
            <button
              className="button button-primary"
              type="button"
              disabled={
                first.level < recipe.level || second.level < recipe.level || chips < recipe.chipCost
              }
              onClick={() => setConfirming(true)}
            >
              {fill(texts.ui.collection.fuseInto, {
                species: texts.species[recipe.result] ?? recipe.result,
              })}
            </button>
          </div>
        ) : null}
      </div>
      {recipe && first && second && confirming && preview?.kind === 'fused' ? (
        <Confirm
          title={fill(texts.ui.collection.fuseTitle, {
            species: texts.species[recipe.result] ?? recipe.result,
          })}
          confirm={texts.ui.collection.fuseConfirm}
          // J2 and INV8: a favorite parent locks the confirmation for 5 s.
          {...(first.favorite || second.favorite ? { lockSeconds: 5 } : {})}
          onCancel={() => setConfirming(false)}
          onConfirm={async () => {
            setConfirming(false)
            const response = await run(() => api.fuse(first.id, second.id))
            if (response) {
              await act(async () => response.state)
              setFusion([])
              props.onFused(response.result.digimon)
            }
          }}
        >
          <p>
            {fill(texts.ui.collection.fusePreview, {
              level: formatNumber(preview.digimon.level),
              size: formatSize(preview.digimon.size),
              grade: preview.digimon.origin?.grade ?? '',
              chips: formatNumber(recipe.chipCost),
            })}
          </p>
          <p className="error">
            {fill(texts.ui.collection.fuseWarning, {
              first: texts.species[first.species] ?? first.species,
              second: texts.species[second.species] ?? second.species,
            })}
          </p>
          {first.favorite || second.favorite ? (
            <p className="error">{texts.ui.collection.fuseFavorite}</p>
          ) : null}
        </Confirm>
      ) : null}
    </section>
  )
}

type Egg = GameState['eggs'][number]
type EggSort = 'grade' | 'name'

// D first: a grade's place in this list is its rank.
const GRADE_RANK = Object.keys(SIZE_RANGES)

function sortEggs(eggs: Egg[], sort: EggSort) {
  const name = (egg: Egg) => texts.species[egg.line] ?? egg.line
  return [...eggs].sort((a, b) =>
    sort === 'grade'
      ? GRADE_RANK.indexOf(b.grade) - GRADE_RANK.indexOf(a.grade) ||
        b.upgrade - a.upgrade ||
        name(a).localeCompare(name(b))
      : name(a).localeCompare(name(b)) || GRADE_RANK.indexOf(b.grade) - GRADE_RANK.indexOf(a.grade),
  )
}

function EggsScreen({ state, api, act, run, serverNow }: ScreenProps) {
  const [protect, setProtect] = useState(false)
  // BAL4: an attempt that can break the egg unprotected waits for the player's word.
  const [asking, setAsking] = useState<{
    egg: string
    step: 'unprotected' | 'noProtection'
  } | null>(null)
  const [outcome, setOutcome] = useState<string | null>(null)
  const [recycling, setRecycling] = useState(false)
  const [picked, setPicked] = useState<string[]>([])
  const [selected, setSelected] = useState<string | null>(null)
  const [sort, setSort] = useState<EggSort>('grade')
  const energy = state.inventory.energy
  const eggs = sortEggs(state.eggs, sort)
  const pickedEggs = state.eggs.filter((egg) => picked.includes(egg.id) && !egg.favorite)
  const askedEgg = state.eggs.find((egg) => egg.id === asking?.egg)
  const shown = eggs.find((egg) => egg.id === selected) ?? eggs[0]
  const attempt = async (id: string, protectIt: boolean) => {
    const response = await run(() => api.upgradeEgg(id, protectIt))
    if (!response) return
    await act(async () => response.state)
    setOutcome(texts.ui.eggs.outcome[response.result.outcome])
  }
  const recycleWords = {
    count: pickedEggs.length,
    energy: formatNumber(recycleEnergy(pickedEggs)),
  }
  return (
    <div className="screen-body screen-fit eggs">
      {state.bossEggs.length ? <BossEggQueue state={state} act={act} api={api} /> : null}
      <section className="screen-block egg-bay" aria-label={texts.ui.eggs.hatchery}>
        <IncubatorStage
          state={state}
          serverNow={serverNow}
          eggs={sortEggs(state.eggs, 'grade')}
          onIncubate={(id) => act(() => api.incubate(id))}
        />
        <div className="egg-bay-shelf">
          <div className="screen-block-head">
            <p className="egg-bay-energy">
              <ArtIcon name="data" size={26} />
              <span className="egg-bay-energy-count numeric">{formatNumber(energy)}</span>
              <span className="egg-bay-energy-name">{texts.ui.resources.energy}</span>
            </p>
          </div>
          <div className="egg-bay-keys">
            <SortPick
              value={sort}
              options={[
                { id: 'grade', label: texts.ui.eggs.sortGrade },
                { id: 'name', label: texts.ui.eggs.sortName },
              ]}
              disabled={!shown}
              onPick={setSort}
            />
            <button
              type="button"
              className="filter-pick-key egg-bay-recycle-key"
              aria-pressed={recycling}
              data-on={recycling}
              aria-label={texts.ui.eggs.recycleMode}
              title={texts.ui.eggs.recycleMode}
              disabled={!shown}
              onClick={() => {
                setRecycling(!recycling)
                setPicked([])
              }}
            >
              <ArtIcon name="trash" size={26} />
            </button>
          </div>
          {shown ? (
            <>
              <ul className="egg-bay-tray">
                {eggs.map((egg) => (
                  <li key={egg.id}>
                    {recycling ? (
                      <label className="egg-bay-tile" data-marked={picked.includes(egg.id)}>
                        <input
                          className="egg-bay-mark"
                          type="checkbox"
                          checked={picked.includes(egg.id)}
                          disabled={egg.favorite}
                          aria-label={fill(texts.ui.eggs.select, {
                            grade: egg.grade,
                            species: texts.species[egg.line] ?? egg.line,
                          })}
                          onChange={(event) =>
                            setPicked((current) =>
                              event.target.checked
                                ? [...current, egg.id]
                                : current.filter((id) => id !== egg.id),
                            )
                          }
                        />
                        <EggFace egg={egg} />
                      </label>
                    ) : (
                      <button
                        type="button"
                        className="egg-bay-tile"
                        aria-pressed={egg.id === shown.id}
                        aria-label={fill(texts.ui.eggs.pick, {
                          grade: egg.grade,
                          upgrade: egg.upgrade,
                          species: texts.species[egg.line] ?? egg.line,
                        })}
                        onClick={() => {
                          setSelected(egg.id)
                          setOutcome(null)
                        }}
                      >
                        <EggFace egg={egg} />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
              {recycling ? (
                <button
                  className="button button-small button-primary egg-bay-recycle"
                  type="button"
                  disabled={!pickedEggs.length}
                  aria-label={fill(texts.ui.eggs.recycle, recycleWords)}
                  onClick={async () => {
                    // Only eggs still in the list and not favorite: one may have left since it was ticked.
                    await act(() =>
                      api.recycleEggs(
                        pickedEggs.filter((egg) => !egg.favorite).map((egg) => egg.id),
                      ),
                    )
                    setPicked([])
                    setRecycling(false)
                  }}
                >
                  {fill(texts.ui.eggs.recycleGo, recycleWords)}
                  <ArtIcon name="data" size={20} />
                  <span className="numeric">{recycleWords.energy}</span>
                </button>
              ) : null}
            </>
          ) : (
            <p className="egg-bay-empty">
              <span className="egg-bay-empty-eggs" aria-hidden="true">
                <span className="egg-ghost" />
                <span className="egg-ghost" />
                <span className="egg-ghost" />
              </span>
              {texts.ui.eggs.none}
            </p>
          )}
        </div>
        {shown ? (
          <Projected id={shown.id} item={shown} className="peek-swap">
            {(each) => (
              <EggDetail
                egg={each}
                energy={energy}
                incubatorBusy={state.incubator !== null}
                outcome={outcome}
                protect={protect}
                protections={state.inventory.protections}
                onProtect={setProtect}
                onFavorite={() => act(() => api.setEggFavorite(shown.id, !shown.favorite))}
                onIncubate={() => act(() => api.incubate(shown.id))}
                onUpgrade={() => {
                  const covered = protect && state.inventory.protections > 0
                  if (covered || breakChance(shown.upgrade) === 0) {
                    return attempt(shown.id, covered)
                  }
                  setAsking({ egg: shown.id, step: protect ? 'noProtection' : 'unprotected' })
                }}
              />
            )}
          </Projected>
        ) : null}
      </section>
      {askedEgg && asking?.step === 'noProtection' ? (
        <Confirm
          title={texts.ui.eggs.noProtectionTitle}
          confirm={texts.ui.eggs.noProtectionConfirm}
          onCancel={() => setAsking(null)}
          onConfirm={() => setAsking({ egg: askedEgg.id, step: 'unprotected' })}
        >
          <p>{texts.ui.eggs.noProtection}</p>
        </Confirm>
      ) : null}
      {askedEgg && asking?.step === 'unprotected' ? (
        <Confirm
          title={texts.ui.eggs.unprotectedTitle}
          confirm={texts.ui.eggs.unprotectedConfirm}
          onCancel={() => setAsking(null)}
          onConfirm={() => {
            setAsking(null)
            return attempt(askedEgg.id, false)
          }}
        >
          <p>
            {fill(texts.ui.eggs.unprotected, {
              grade: askedEgg.grade,
              species: texts.species[askedEgg.line] ?? askedEgg.line,
              to: askedEgg.upgrade + 1,
              energy: formatNumber(upgradeCost(askedEgg.upgrade)),
              chance: formatNumber(breakChance(askedEgg.upgrade) * 100),
            })}
          </p>
        </Confirm>
      ) : null}
      <DnaLab state={state} api={api} act={act} />
    </div>
  )
}

// An egg on the tray: its painted egg over its upgrade marks, the grade in the corner.
function EggFace({ egg }: { egg: Egg }) {
  return (
    <>
      <GradeGem grade={egg.grade} />
      {egg.favorite ? (
        <span className="egg-bay-favorite" aria-hidden="true">
          ★
        </span>
      ) : null}
      <LineArt kind="eggs" line={egg.line} size={52} />
      <UpgradePips upgrade={egg.upgrade} />
    </>
  )
}

// The pod on its lit floor. Free, it opens the eggs in the filters' list, one fact to a column;
// picking one drops it in.
function IncubatorStage(props: {
  state: GameState
  serverNow: () => number
  eggs: Egg[]
  onIncubate: (id: string) => void
}) {
  const { state, eggs } = props
  const now = useNow(props.serverNow)
  const incubator = state.incubator
  const [open, setOpen] = useState(false)
  const area = useRef<HTMLDivElement>(null)
  const listId = useId()
  useDismiss(open, area, () => setOpen(false))
  const showing = open && !incubator
  return (
    <div
      ref={area}
      className="incubator-stage"
      data-ready={incubator !== null && now >= incubator.readyAt}
    >
      <IncubatorPod
        incubator={incubator}
        now={now}
        label={incubator ? texts.ui.incubator.title : texts.ui.eggs.pickEgg}
        onPress={incubator ? undefined : () => setOpen(!open)}
        open={showing}
        controls={listId}
      />
      {showing ? (
        <ul
          id={listId}
          className="filter-pick-list"
          data-columns
          aria-label={texts.ui.eggs.pickEgg}
        >
          {eggs.length ? (
            eggs.map((egg) => (
              <li key={egg.id} className="filter-pick-cells">
                <button
                  type="button"
                  className="filter-pick-cells"
                  onClick={() => {
                    setOpen(false)
                    props.onIncubate(egg.id)
                  }}
                >
                  <LineArt kind="eggs" line={egg.line} size={30} />
                  <span>{texts.species[egg.line] ?? egg.line}</span>
                  <GradeGem grade={egg.grade} upgrade={egg.upgrade} />
                  <span className="filter-count numeric">
                    {formatDuration(hatchDurationMs(egg.grade))}
                  </span>
                </button>
              </li>
            ))
          ) : (
            <li className="filter-pick-empty">
              <span className="egg-ghost" />
              {texts.ui.eggs.none}
            </li>
          )}
        </ul>
      ) : null}
      <IncubatorStatus incubator={incubator} now={now} kind />
    </div>
  )
}

type SortBy = 'amount' | 'name'

const AMOUNT_OR_NAME: readonly { id: SortBy; label: string }[] = [
  { id: 'amount', label: texts.ui.eggs.sortAmount },
  { id: 'name', label: texts.ui.eggs.sortName },
]

// The collection's filter key for an order: "Ordenar" over the order in use, its list under it.
// An order is always on, so the key never takes a filter's gold.
function SortPick<T extends string>(props: {
  value: T
  options: readonly { id: T; label: string }[]
  disabled?: boolean
  onPick: (id: T) => void
}) {
  const [open, setOpen] = useState(false)
  const area = useRef<HTMLDivElement>(null)
  const listId = useId()
  useDismiss(open, area, () => setOpen(false))
  const current = props.options.find(({ id }) => id === props.value)
  return (
    <div ref={area} className="filter-pick" data-open={open}>
      <button
        type="button"
        className="filter-pick-key"
        aria-expanded={open}
        aria-controls={listId}
        disabled={props.disabled}
        onClick={() => setOpen(!open)}
      >
        <span className="filter-pick-text">
          <span className="filter-pick-label">{texts.ui.eggs.sort}</span>
          <span className="filter-pick-value">{current?.label}</span>
        </span>
        <span className="filter-pick-caret" aria-hidden="true" />
      </button>
      {open ? (
        <ul id={listId} className="filter-pick-list" aria-label={texts.ui.eggs.sort}>
          {props.options.map(({ id, label }) => (
            <li key={id}>
              <button
                type="button"
                aria-pressed={id === props.value}
                onClick={() => {
                  props.onPick(id)
                  setOpen(false)
                }}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

// The DNA of every line in compact tiles, sorted by amount or name; the picked line turns into an
// egg or into energy in the panel beside it.
function DnaLab({ state, api, act }: Pick<ScreenProps, 'state' | 'api' | 'act'>) {
  const [sort, setSort] = useState<SortBy>('amount')
  const [picked, setPicked] = useState<string | null>(null)
  const panelId = useId()
  const nameOf = (line: string) => texts.species[line] ?? line
  const lines = Object.entries(state.dna).sort(([a, x], [b, y]) =>
    sort === 'amount'
      ? y - x || nameOf(a).localeCompare(nameOf(b))
      : nameOf(a).localeCompare(nameOf(b)),
  )
  const current = lines.find(([line]) => line === picked) ?? lines[0]
  return (
    <section className="screen-block egg-lab" aria-label={texts.ui.eggs.dna}>
      {current ? (
        <>
          <div className="egg-lab-list">
            <div className="screen-block-head">
              <h3 className="screen-block-title">{texts.ui.eggs.dna}</h3>
              <SortPick value={sort} options={AMOUNT_OR_NAME} onPick={setSort} />
            </div>
            <ul className="dna-grid">
              {lines.map(([line, amount]) => {
                const eggs = Math.floor(amount / DNA_PER_EGG)
                return (
                  <li key={line}>
                    <button
                      type="button"
                      className="dna-tile"
                      data-ready={eggs > 0}
                      aria-pressed={line === current[0]}
                      aria-label={fill(texts.ui.eggs.dnaPick, {
                        species: nameOf(line),
                        count: formatNumber(amount),
                      })}
                      onClick={() => {
                        setPicked(line)
                        revealOnPhone(panelId)
                      }}
                    >
                      <LineArt kind="dna" line={line} size={36} />
                      <span className="dna-tile-name">{nameOf(line)}</span>
                      <span className="dna-tile-bar">
                        <span
                          className="dna-tile-fill"
                          style={
                            { '--ratio': eggs > 0 ? 1 : amount / DNA_PER_EGG } as CSSProperties
                          }
                        />
                      </span>
                      <span className="dna-tile-count numeric">{formatNumber(amount)}</span>
                      {eggs > 0 ? (
                        <span className="dna-tile-eggs numeric" aria-hidden="true">
                          <LineArt kind="eggs" line={line} size={18} />×{formatNumber(eggs)}
                        </span>
                      ) : null}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
          <Projected id={current[0]} item={current} className="peek-swap">
            {([line, amount]) => (
              <DnaConvert
                id={line === current[0] ? panelId : undefined}
                line={line}
                amount={amount}
                state={state}
                api={api}
                act={act}
              />
            )}
          </Projected>
        </>
      ) : (
        <p className="muted">{texts.ui.resources.noDna}</p>
      )}
    </section>
  )
}

// What the picked DNA becomes: an egg of its line, or energy for any egg. Its tile already shows the
// line and how much of it there is.
function DnaConvert(props: {
  id?: string | undefined
  line: string
  amount: number
  state: GameState
  api: Api
  act: Act
}) {
  const { line, amount, state, api, act } = props
  const name = texts.species[line] ?? line
  // Below an egg's worth, all of it is the natural pick; above, what is left after the eggs.
  const spare = amount < DNA_PER_EGG ? amount : amount % DNA_PER_EGG || DNA_PER_EGG
  const [chosen, setChosen] = useState<{ line: string; count: number } | null>(null)
  const count = Math.min(amount, chosen?.line === line ? chosen.count : spare)
  const choose = (value: number) =>
    setChosen({ line, count: Math.max(0, Math.min(amount, Math.floor(value) || 0)) })
  // Short DNA shows on the tile's bar; only the reasons the tile can't show get words.
  const blocked =
    state.account.bits < BITS_PER_EGG
      ? fill(texts.ui.eggs.missingBits, {
          count: formatNumber(BITS_PER_EGG - state.account.bits),
        })
      : state.eggs.length >= EGG_LIMIT
        ? fill(texts.ui.eggs.trayFull, { limit: EGG_LIMIT })
        : null
  return (
    <article id={props.id} className="dna-convert" aria-label={name}>
      <div className="dna-option">
        <span className="dna-option-art">
          <LineArt kind="eggs" line={line} size={44} />
        </span>
        <div className="dna-option-body">
          <h4>{fill(texts.ui.eggs.eggOf, { species: name })}</h4>
          <p className="dna-cost numeric">
            <span className="dna-cost-part">
              <LineArt kind="dna" line={line} size={20} />
              {fill(texts.ui.eggs.costDna, { count: formatNumber(DNA_PER_EGG) })}
            </span>
            <span className="dna-cost-plus" aria-hidden="true">
              +
            </span>
            <span className="dna-cost-part">
              <ArtIcon name="bits" size={20} />
              {fill(texts.ui.eggs.costBits, { count: formatNumber(BITS_PER_EGG) })}
            </span>
          </p>
          {blocked ? <p className="dna-blocked">{blocked}</p> : null}
        </div>
        <button
          className="button button-primary dna-option-go"
          type="button"
          disabled={amount < DNA_PER_EGG || blocked !== null}
          onClick={() => act(() => api.convertToEgg(line))}
        >
          {texts.ui.eggs.buyEgg}
        </button>
      </div>
      <div className="dna-option">
        <span className="dna-option-art">
          <ArtIcon name="data" size={44} />
        </span>
        <div className="dna-option-body">
          <h4>{texts.ui.eggs.energyTitle}</h4>
          <div className="dna-energy-pick">
            <input
              type="range"
              min={0}
              max={amount}
              value={count}
              aria-hidden="true"
              tabIndex={-1}
              onChange={(event) => choose(Number(event.target.value))}
            />
            <input
              className="energy-amount numeric"
              type="number"
              step={1}
              min={0}
              max={amount}
              value={count}
              aria-label={fill(texts.ui.eggs.energyAmount, { species: name })}
              onChange={(event) => choose(Number(event.target.value))}
            />
          </div>
        </div>
        <button
          className="button dna-option-go"
          type="button"
          disabled={count < 1}
          onClick={() => act(() => api.convertToEnergy(line, count))}
        >
          {fill(texts.ui.eggs.toEnergy, { count: formatNumber(count) })}
        </button>
      </div>
    </article>
  )
}

function UpgradePips({ upgrade }: { upgrade: number }) {
  return (
    <span className="egg-pips" aria-hidden="true">
      {Array.from({ length: MAX_UPGRADE }, (_, step) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: the pips are fixed positions.
        <span key={step} className="egg-pip" data-on={step < upgrade} />
      ))}
    </span>
  )
}

// The egg picked on the tray, in the collection peek's frame: the size it hatches into, its upgrade
// and where it goes next.
function EggDetail(props: {
  egg: Egg
  energy: number
  incubatorBusy: boolean
  outcome: string | null
  protect: boolean
  protections: number
  onProtect: (on: boolean) => void
  onFavorite: () => void
  onUpgrade: () => void
  onIncubate: () => void
}) {
  const { egg, energy, incubatorBusy } = props
  const name = texts.species[egg.line] ?? egg.line
  const range = sizeRange(egg)
  const maxed = egg.upgrade >= MAX_UPGRADE
  const cost = maxed ? 0 : upgradeCost(egg.upgrade)
  const chance = maxed ? 0 : breakChance(egg.upgrade)
  const span = SIZE_MAX - SIZE_MIN
  const at = (size: number) => `${((size - SIZE_MIN) / span) * 100}%`
  return (
    <article className="egg-detail" aria-label={name}>
      <header className="collection-peek-head">
        <h4 className="collection-peek-name">{name}</h4>
        <FavoriteStar favorite={egg.favorite} name={name} onToggle={props.onFavorite} />
      </header>
      <div className="egg-detail-top">
        <span className="egg-detail-art">
          <LineArt kind="eggs" line={egg.line} size={68} />
        </span>
        <div className="egg-detail-facts">
          <GradeGem grade={egg.grade} upgrade={egg.upgrade} />
          <p className="egg-detail-hatch">
            {texts.ui.eggs.hatchIn}{' '}
            <span className="numeric">{formatDuration(hatchDurationMs(egg.grade))}</span>
          </p>
        </div>
      </div>
      <section aria-label={texts.ui.eggs.size}>
        <h5 className="sheet-label">{texts.ui.eggs.size}</h5>
        <span className="size-track">
          <span
            className="size-band"
            data-grade={egg.grade}
            style={{ '--from': at(range.min), '--to': at(range.max) } as CSSProperties}
          />
        </span>
        <span className="egg-detail-range numeric">
          <span>{SIZE_MIN}%</span>
          <span className="egg-detail-range-own">
            {fill(texts.ui.eggs.range, {
              min: formatNumber(range.min),
              max: formatNumber(range.max),
            })}
          </span>
          <span>{SIZE_MAX}%</span>
        </span>
      </section>
      <section aria-label={texts.ui.eggs.upgrades}>
        <h5 className="sheet-label">{texts.ui.eggs.upgrades}</h5>
        <span className="quality-upgrade">
          <span
            className="quality-pips"
            role="img"
            aria-label={fill(texts.ui.sheet.upgradeOf, { upgrade: egg.upgrade, max: MAX_UPGRADE })}
          >
            {Array.from({ length: MAX_UPGRADE }, (_, step) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: the pips are fixed positions.
              <i key={step} data-on={step < egg.upgrade} />
            ))}
          </span>
          <span className="numeric" aria-hidden="true">
            +{egg.upgrade}
          </span>
        </span>
        {maxed ? null : (
          <div className="egg-detail-risk">
            <p className="numeric">
              {chance > 0
                ? fill(texts.ui.eggs.breakRisk, { chance: formatNumber(chance * 100) })
                : texts.ui.eggs.noRisk}
              {' · '}
              <span className="egg-detail-cost">
                {fill(texts.ui.eggs.upgradeCost, { energy: formatNumber(cost) })}
              </span>
            </p>
            <label className="protect">
              <input
                type="checkbox"
                checked={props.protect}
                onChange={(event) => props.onProtect(event.target.checked)}
              />
              <ArtIcon name="protection" size={20} />
              {texts.ui.eggs.protect} ({formatNumber(props.protections)})
            </label>
          </div>
        )}
      </section>
      {props.outcome ? <p className="stamp egg-detail-outcome">{props.outcome}</p> : null}
      <div className="egg-detail-go">
        <button
          className="button"
          type="button"
          disabled={maxed || energy < cost}
          onClick={props.onUpgrade}
        >
          {texts.ui.eggs.upgrade}
        </button>
        <button
          className="button button-primary"
          type="button"
          disabled={incubatorBusy}
          onClick={props.onIncubate}
        >
          {texts.ui.eggs.incubate}
        </button>
      </div>
    </article>
  )
}

// The eggs farm bosses left wait here until the player rescues them (HUNT2, INV17).
function BossEggQueue({ state, act, api }: Pick<ScreenProps, 'state' | 'act' | 'api'>) {
  const words = texts.ui.boss
  return (
    <section className="screen-block boss-queue" aria-label={words.queue}>
      <div className="screen-block-head">
        <h3 className="screen-block-title">
          {words.queue} <span className="numeric muted">{formatNumber(state.bossEggs.length)}</span>
        </h3>
        <button
          className="button button-primary button-small"
          type="button"
          onClick={() => act(() => api.claimBossEggs())}
        >
          {words.rescue}
        </button>
      </div>
      <p className="muted small">{fill(words.queueHint, { limit: EGG_LIMIT })}</p>
      <ul className="egg-list">
        {state.bossEggs.map((egg) => (
          <li key={egg.id}>
            <div className="egg-badge">
              <LineArt kind="eggs" line={egg.line} size={40} />
              <GradeGem grade={egg.grade} />
            </div>
            <span>{texts.species[egg.line] ?? egg.line}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

// The potion shop, then the bag: DNA per line, energy, chips and protections.
function ItemsScreen({ state, act, api }: ScreenProps) {
  return (
    <div className="screen-body screen-fit">
      <PotionsControl state={state} act={act} api={api} />
      <Bag state={state} />
    </div>
  )
}

// Everything the account holds, in compact tiles: potions, chips, energy, tickets, protections, DNA.
function Bag({ state }: { state: GameState }) {
  const [sort, setSort] = useState<SortBy>('amount')
  const entries = [
    ...(Object.entries(state.inventory.potions) as [PotionKind, number][]).map(([kind, count]) => ({
      key: `potion-${kind}`,
      art: <ArtIcon name={POTION_ICONS[kind]} size={36} />,
      name: texts.ui.potions.names[kind],
      count,
      ready: false,
    })),
    ...Object.entries(state.inventory.chips).map(([chip, count]) => ({
      key: chip,
      art: <ArtIcon name="items" size={36} />,
      name: texts.chips[chip] ?? chip,
      count,
      ready: false,
    })),
    {
      key: 'energy',
      art: <ArtIcon name="data" size={36} />,
      name: texts.ui.resources.energy,
      count: state.inventory.energy,
      ready: false,
    },
    {
      key: 'tickets',
      art: <ArtIcon name="ticket" size={36} />,
      name: texts.ui.resources.tickets,
      count: state.inventory.tickets,
      ready: false,
    },
    {
      key: 'protections',
      art: <ArtIcon name="protection" size={36} />,
      name: texts.ui.resources.protections,
      count: state.inventory.protections,
      ready: false,
    },
    ...Object.entries(state.dna).map(([line, count]) => ({
      key: `dna-${line}`,
      art: <LineArt kind="dna" line={line} size={36} />,
      name: fill(texts.ui.resources.lineDna, { species: texts.species[line] ?? line }),
      count,
      ready: count >= DNA_PER_EGG,
    })),
  ]
    .filter(({ count }) => count > 0)
    .sort((a, b) =>
      sort === 'amount'
        ? b.count - a.count || a.name.localeCompare(b.name)
        : a.name.localeCompare(b.name),
    )
  return (
    <section className="screen-block bag" aria-label={texts.ui.resources.bag}>
      <div className="screen-block-head">
        <h3 className="screen-block-title">{texts.ui.resources.bag}</h3>
        <SortPick value={sort} options={AMOUNT_OR_NAME} onPick={setSort} />
      </div>
      {entries.length ? (
        <ul className="bag-grid">
          {entries.map((entry) => (
            <li key={entry.key} className="bag-tile" data-ready={entry.ready}>
              {entry.art}
              <span className="bag-tile-name">{entry.name}</span>
              <span className="bag-tile-count numeric">{formatNumber(entry.count)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted">{texts.ui.resources.bagEmpty}</p>
      )}
    </section>
  )
}

// What a milestone gives, in the player's words.
function rewardText(milestone: Milestone, partner: string | undefined): string {
  const words = texts.ui.tamersScreen
  return [
    milestone.bits ? fill(words.rewardBits, { count: formatNumber(milestone.bits) }) : null,
    milestone.potions
      ? fill(words.rewardPotions, {
          count: milestone.potions.count,
          potion: texts.ui.potions.names[milestone.potions.kind],
        })
      : null,
    milestone.chips ? fill(words.rewardChips, { count: milestone.chips }) : null,
    milestone.protections ? fill(words.rewardProtection, { count: milestone.protections }) : null,
    milestone.partnerEgg && partner
      ? fill(words.rewardEgg, {
          grade: milestone.partnerEgg,
          species: texts.species[partner] ?? '',
        })
      : null,
  ]
    .filter(Boolean)
    .join(' · ')
}

// Bronze for the first stretch of a track, then silver, gold, and the legend medal for its last.
function medalOf(index: number, count: number): IconArt {
  if (index === count - 1) return 'medal-legend'
  if (index < count * 0.3) return 'medal-bronze'
  return index < count * 0.6 ? 'medal-silver' : 'medal-gold'
}

// How far along the line the level sits, in columns: each medal stands at the middle of its own.
function trackReach(milestones: readonly Milestone[], level: number): number {
  const index = milestones.findLastIndex((milestone) => milestone.level <= level)
  if (index < 0) return (level / (milestones[0]?.level ?? 1)) * 0.5
  const from = milestones[index]?.level ?? 0
  const to = milestones[index + 1]?.level
  if (to === undefined) return milestones.length
  return index + 0.5 + (level - from) / (to - from)
}

// A track of milestones, each claimed by hand once its level is reached (PROG5). The account's
// track runs as a line of medals, in two rows when one does not fit; a Tamer's sits as a row of
// tiles on its card.
function MilestoneTrack(props: {
  title: string
  layout: 'line' | 'tiles'
  track: string
  level: number
  milestones: readonly Milestone[]
  claimed: readonly number[]
  partner?: string | undefined
  act: Act
  api: Api
}) {
  const { title, layout, track, level, milestones, claimed, partner, act, api } = props
  const style = {
    '--count': milestones.length,
    '--half': Math.ceil(milestones.length / 2),
    '--reach': trackReach(milestones, level),
  } as CSSProperties
  const line = layout === 'line'
  return (
    <section
      className={`milestones milestones-${layout} ${line ? 'screen-block' : ''}`}
      aria-label={title}
    >
      {line ? (
        <div className="screen-block-head">
          <h3 className="screen-block-title">{title}</h3>
        </div>
      ) : (
        <h4 className="subhead">{title}</h4>
      )}
      <ol className="milestone-track" style={style}>
        {milestones.map((milestone, index) => {
          const done = claimed.includes(milestone.level)
          const reached = level >= milestone.level
          return (
            <li
              key={milestone.level}
              data-state={done ? 'done' : reached ? 'open' : 'locked'}
              style={{ '--i': index } as CSSProperties}
            >
              <span className="milestone-medal">
                <ArtIcon name={medalOf(index, milestones.length)} size={44} />
                {done ? (
                  <span className="milestone-check" aria-hidden="true">
                    ✓
                  </span>
                ) : null}
              </span>
              <span className="milestone-level numeric">
                {fill(texts.ui.tamersScreen.at, { level: milestone.level })}
              </span>
              <span className="milestone-reward">{rewardText(milestone, partner)}</span>
              {done ? (
                <span className="visually-hidden">{texts.ui.tamersScreen.claimed}</span>
              ) : reached ? (
                <button
                  className="button button-small button-primary milestone-claim"
                  type="button"
                  onClick={() => act(() => api.claimMilestone(track, milestone.level))}
                >
                  {texts.ui.tamersScreen.claim}
                </button>
              ) : null}
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function TamersScreen({ state, api, act }: ScreenProps) {
  const [picked, setPicked] = useState(state.account.activeTamer)
  const shown = state.tamers.find(({ id }) => id === picked) ?? state.tamers[0]
  // The world's order keeps each starter group's pair side by side.
  const order = Object.keys(world.tamers)
  const roster = [...state.tamers].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
  const heroId = useId()
  const pick = (id: string) => {
    setPicked(id)
    revealOnPhone(heroId)
  }
  // The Tamer stands on the ground of the map the team farms, or of the first map from the Hub.
  const ground = sprites.backgrounds[state.farm.map] ?? sprites.backgrounds[world.maps[0]?.id ?? '']
  return (
    <div className="screen-body screen-fit tamers">
      <MilestoneTrack
        title={texts.ui.tamersScreen.accountTrack}
        layout="line"
        track="account"
        level={state.account.level}
        milestones={world.tracks.account}
        claimed={state.milestones.account}
        act={act}
        api={api}
      />
      {shown ? (
        <TamerHero
          id={heroId}
          tamer={shown}
          ground={ground}
          active={shown.id === state.account.activeTamer}
          locked={isHunting(state)}
          claimed={state.milestones.tamers[shown.id] ?? []}
          act={act}
          api={api}
        />
      ) : null}
      <ul className="tamer-roster" aria-label={texts.ui.tamersScreen.title}>
        {roster.map((tamer) => {
          const name = texts.tamers[tamer.id] ?? tamer.id
          const active = tamer.id === state.account.activeTamer
          return (
            <li key={tamer.id}>
              <button
                type="button"
                className="tamer-booth"
                data-active={active}
                aria-pressed={tamer.id === shown?.id}
                aria-label={fill(texts.ui.tamersScreen.pick, {
                  tamer: name,
                  level: formatNumber(tamer.level),
                })}
                onClick={() => pick(tamer.id)}
              >
                {active ? (
                  <span className="tamer-active-tag">{texts.ui.tamersScreen.active}</span>
                ) : null}
                <TamerPortrait tamer={tamer.id} height={84} animate={tamer.id === shown?.id} />
                <span className="tamer-booth-name">{name}</span>
                <span className="tamer-booth-level numeric">
                  {fill(texts.ui.tamer.level, { level: formatNumber(tamer.level) })}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

// On a phone the detail sits under its list, out of sight of the tile just tapped.
function revealOnPhone(id: string) {
  if (!window.matchMedia?.('(max-width: 1080px)').matches) return
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  requestAnimationFrame(() =>
    document
      .getElementById(id)
      ?.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' }),
  )
}

// The picked Tamer: on stage with its partner, then its level, passive, own milestones and the
// switch to make it active.
function TamerHero(props: {
  id: string
  tamer: GameState['tamers'][number]
  ground: string | undefined
  active: boolean
  locked: boolean
  claimed: readonly number[]
  act: Act
  api: Api
}) {
  const { id, tamer, active, act, api } = props
  const name = texts.tamers[tamer.id] ?? tamer.id
  const { passive, partner } = world.tamers[tamer.id] ?? {}
  const next = experienceToNext(tamer.level)
  return (
    <section id={id} className="screen-block tamer-hero" aria-label={name}>
      <TamerStage key={tamer.id} tamer={tamer.id} partner={partner} ground={props.ground} />
      <div className="tamer-sheet">
        <div className="tamer-sheet-head">
          <h3 className="tamer-sheet-name">{name}</h3>
          <span className="tamer-sheet-level">
            <span className="numeric">
              {fill(texts.ui.tamer.level, { level: formatNumber(tamer.level) })}
            </span>
            <Bar value={tamer.xp} max={next} tone="xp" label={texts.ui.tamer.xp} />
            <span className="tamer-sheet-xp numeric">
              {formatNumber(tamer.xp)} / {formatNumber(next)}
            </span>
          </span>
        </div>
        {passive ? (
          <span className="tamer-sheet-passive">
            {fill(texts.passives[passive.kind] ?? '', { bonus: Math.round(passive.bonus * 100) })}
          </span>
        ) : null}
        {partner ? (
          <span className="tamer-sheet-partner">
            {texts.ui.tamersScreen.partner}
            <span className="tamer-sheet-partner-name">{texts.species[partner]}</span>
          </span>
        ) : null}
        <MilestoneTrack
          title={fill(texts.ui.tamersScreen.tamerTrack, { tamer: name })}
          layout="tiles"
          track={tamer.id}
          level={tamer.level}
          milestones={world.tracks.tamer}
          claimed={props.claimed}
          partner={partner}
          act={act}
          api={api}
        />
        {active ? (
          <p className="tamer-sheet-active">{texts.ui.tamersScreen.activeNow}</p>
        ) : (
          <button
            className="button button-primary tamer-sheet-go"
            type="button"
            disabled={props.locked}
            title={props.locked ? texts.ui.huntsScreen.lockedNote : undefined}
            onClick={() => act(() => api.setTamer(tamer.id))}
          >
            {fill(texts.ui.tamersScreen.choose, { tamer: name })}
          </button>
        )}
      </div>
    </section>
  )
}

// The Tamer and its partner on the ground of a map. Keyed by the Tamer, so each pick plays the
// arrival again.
function TamerStage(props: {
  tamer: string
  partner: string | undefined
  ground: string | undefined
}) {
  const style = props.ground ? ({ '--ground': `url("${props.ground}")` } as CSSProperties) : {}
  return (
    <div className="tamer-stage" style={style} aria-hidden="true">
      <div className="tamer-stage-cast">
        <div className="tamer-stage-pair">
          {props.partner ? (
            <span className="tamer-stage-partner">
              <Portrait species={props.partner} height={160} animate />
            </span>
          ) : null}
          <span className="tamer-stage-tamer">
            <span className="tamer-stage-ring" />
            <TamerFigure tamer={props.tamer} />
          </span>
        </div>
      </div>
    </div>
  )
}

// A boss of one species twice reads "2× Dracomon", not the name twice.
function bossNames(boss: readonly { species: string }[]): string {
  const counts = new Map<string, number>()
  for (const { species } of boss) counts.set(species, (counts.get(species) ?? 0) + 1)
  return [...counts]
    .map(([species, count]) => {
      const name = texts.species[species] ?? species
      return count > 1 ? `${count}× ${name}` : name
    })
    .join(' + ')
}

// The egg lines a map's enemies drop DNA of, each once.
function linesOf(enemies: readonly string[]): string[] {
  return [...new Set(enemies.flatMap((species) => world.species[species]?.line ?? []))]
}

// Who lives in the Hub, on its card where a map's boss stands: the guard towers over the elders.
const HUB_DWELLERS: [npc: string, height: number][] = [
  ['elecmon', 64],
  ['jijimon', 64],
  ['leomon', 92],
]

// The Hub's card looks at one building of the city on its ground, as the Hub draws them.
function HubTown() {
  const art = hubArt.art[hub.card.art]
  const slices = hubArt.objects.filter((object) => object.art === hub.card.art)
  const left = Math.min(...slices.map(({ x }) => x))
  const top = Math.min(...slices.map(({ y }) => y))
  const { width, height } = hubArt.ground
  // In city pixels: the stylesheet turns them into the card's, so the view grows with the card.
  const city = {
    backgroundImage: `url("${hubArt.ground.file}")`,
    '--w': width,
    '--h': height,
    '--x': hub.card.x,
    '--y': hub.card.y,
  } as CSSProperties
  return (
    <span className="map-ground map-hub-town">
      <span className="map-hub-city" style={city}>
        {art && slices.length > 0 ? (
          <img
            src={art.file}
            width={art.width}
            height={art.height}
            alt=""
            style={{
              left: `${(left / width) * 100}%`,
              top: `${(top / height) * 100}%`,
              width: `${(art.width / width) * 100}%`,
            }}
          />
        ) : null}
      </span>
    </span>
  )
}

// The Hub's sign: a city gate, drawn in the card's ivory.
function HubGate() {
  return (
    <svg className="map-hub-gate" viewBox="0 0 30 30" aria-hidden="true">
      <path d="M3 9.5c4 1 20 1 24 0M6 5.5h18M8.5 9.8V26M21.5 9.8V26M8.5 15.5h13" />
    </svg>
  )
}

function MapsScreen({ state, api, act, onClose }: ScreenProps) {
  const hunting = isHunting(state)
  // A trip ends on the field, so the window gets out of the way once the team is there: on a
  // map's battle or in the Hub's city.
  const arrive = async (trip: () => Promise<GameState>) => {
    if (await act(trip)) onClose()
  }
  const travel = (map: string) => arrive(() => api.farm(map))
  const inHub = state.farm.status === 'stopped' && !hunting
  return (
    <div className="screen-body screen-fit maps">
      {hunting ? <p className="hunt-lock-note">{texts.ui.huntsScreen.lockedNote}</p> : null}
      <ul className="map-list">
        {/* The Hub is no map: a gate under a roof, a building of the city and its residents. */}
        <li className="map-card map-hub" data-map="hub" data-state={inHub ? 'here' : 'open'}>
          <HubTown />
          <div className="map-head map-hub-head">
            <h3>{texts.hub}</h3>
            <span className="map-hub-kind">
              <HubGate />
              {texts.ui.mapsScreen.hubSafe}
            </span>
          </div>
          <div className="map-dwellers">
            {HUB_DWELLERS.map(([npc, height]) => (
              <span key={npc} className="map-standee">
                <HubDweller npc={npc} height={height} animate />
              </span>
            ))}
          </div>
          <p className="map-foot">
            {inHub ? (
              <>
                <span className="live-dot" aria-hidden="true" />
                <span>{texts.ui.mapsScreen.inHub}</span>
              </>
            ) : hunting ? null : (
              <span className="map-go">{texts.ui.mapsScreen.goHub}</span>
            )}
          </p>
          {inHub ? null : (
            <button
              className="map-hit"
              type="button"
              disabled={hunting}
              aria-label={texts.ui.mapsScreen.goHub}
              onClick={() => void arrive(() => api.hub())}
            />
          )}
        </li>
        {world.maps.map((map) => {
          const name = texts.maps[map.id] ?? map.id
          const open = state.maps.includes(map.id)
          const here = state.farm.map === map.id && state.farm.status === 'farming'
          const background = sprites.backgrounds[map.id]
          return (
            <li
              key={map.id}
              className="map-card"
              data-map={map.id}
              data-state={here ? 'here' : open ? 'open' : 'locked'}
            >
              <span
                className="map-ground"
                style={background ? { backgroundImage: `url("${background}")` } : undefined}
              />
              <div className="map-head">
                <h3>{name}</h3>
                <span className="map-levels numeric">{formatLevels(map.levels)}</span>
              </div>
              <span className="map-drops">
                {linesOf(map.enemies).map((line) => (
                  <LineArt key={line} kind="dna" line={line} size={40} />
                ))}
                <span className="visually-hidden">{texts.ui.mapsScreen.rewardDna}</span>
              </span>
              <div className="map-enemies">
                {map.enemies.map((species) => (
                  <span key={species} className="map-standee">
                    <Portrait species={species} height={64} animate={open} />
                  </span>
                ))}
              </div>
              {map.boss ? (
                <div className="map-boss-stage">
                  <span className="map-boss-sprites">
                    {map.boss.map(({ species }, index) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: a boss can repeat a species.
                      <span key={index} className="map-boss-sprite">
                        <Portrait species={species} height={92} animate={open} />
                      </span>
                    ))}
                  </span>
                  <span className="map-boss visually-hidden">
                    {fill(
                      state.bosses[map.id] === undefined
                        ? texts.ui.mapsScreen.boss
                        : texts.ui.mapsScreen.bossDown,
                      { species: bossNames(map.boss) },
                    )}
                  </span>
                </div>
              ) : (
                <p className="map-no-boss">{texts.ui.mapsScreen.noBoss}</p>
              )}
              <p className="map-foot">
                {here ? (
                  <>
                    <span className="live-dot" aria-hidden="true" />
                    <span>{texts.ui.mapsScreen.here}</span>
                  </>
                ) : open ? (
                  hunting ? null : (
                    <>
                      <span>{texts.ui.mapsScreen.travelHint}</span>
                      <span className="map-go">{texts.ui.mapsScreen.travel}</span>
                    </>
                  )
                ) : (
                  <>
                    <ArtIcon name="lock" size={22} />
                    <span>
                      {fill(texts.ui.mapsScreen.locked, { level: map.unlock.accountLevel })}
                    </span>
                  </>
                )}
              </p>
              {open && !here && !hunting ? (
                <button
                  className="map-hit"
                  type="button"
                  aria-label={fill(texts.ui.mapsScreen.travelTo, { map: name })}
                  onClick={() => void travel(map.id)}
                />
              ) : null}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

const CREDITS: { art: IconArt; title: string; text: string }[] = [
  { art: 'fan', title: texts.ui.credits.fanTitle, text: texts.ui.credits.fan },
  { art: 'rights', title: texts.ui.credits.rightsTitle, text: texts.ui.credits.rights },
]

// Tamers and partners of the starter groups, walking the forest under the credits.
const PARADE: [tamer: string, species: string][] = [
  ['tai', 'agumon'],
  ['matt', 'gabumon'],
  ['takato', 'guilmon'],
  ['henry', 'terriermon'],
]

function CreditsScreen() {
  const ground = sprites.backgrounds.forest
  const teamId = useId()
  return (
    <div className="screen-body credits">
      <section
        className="credits-stage"
        style={ground ? ({ '--ground': `url("${ground}")` } as CSSProperties) : undefined}
      >
        <img className="credits-logo" src="/brand/logo.webp" alt={texts.gameTitle} />
        <ul className="credits-parade" aria-hidden="true">
          {PARADE.map(([tamer, species]) => (
            <li key={tamer}>
              <TamerPortrait tamer={tamer} height={96} animate />
              <Portrait species={species} height={72} animate />
            </li>
          ))}
        </ul>
      </section>
      <section className="credits-team" aria-labelledby={teamId}>
        <h3 className="sheet-label" id={teamId}>
          {texts.ui.credits.teamTitle}
        </h3>
        <ul className="credits-members">
          {texts.ui.credits.members.map((member) => (
            <li key={member.name}>
              <span className="credits-discord" aria-hidden="true">
                <DiscordMark size={24} />
              </span>
              <strong>{member.name}</strong>
              <span className="credits-handle">{member.discord}</span>
            </li>
          ))}
        </ul>
      </section>
      <div className="credits-legal">
        {CREDITS.map((credit) => (
          <section key={credit.art} className="credits-card">
            <ArtIcon name={credit.art} size={44} />
            <h3>{credit.title}</h3>
            <p>{credit.text}</p>
          </section>
        ))}
      </div>
    </div>
  )
}
