import { classification, fill, type IconArt, texts, world } from '@dmi/content'
import {
  experienceToNext,
  MAX_DIGIMON_LEVEL,
  naturalStats,
  POTIONS,
  type PotionKind,
} from '@dmi/game'
import type { AccountPortrait, DigimonView, GameState } from '@dmi/protocol'
import { type CSSProperties, memo, useEffect, useId, useRef, useState } from 'react'
import type { Api } from '../api'
import { isTeamLocked } from '../battle/scene'
import { Projected, useTurned } from '../motion'
import {
  AccountMedal,
  ArtIcon,
  Bar,
  Emblem,
  formatNumber,
  Icon,
  type IconName,
  LevelSeal,
  Portrait,
  Steady,
  useCountUp,
  useNow,
} from '../ui'
import type { Act } from './Game'
import { IncubatorNest, IncubatorPod, IncubatorStatus } from './incubator'
import type { LevelUp } from './moments'
import type { Open } from './screens'
import { SkillQueue } from './skill-queue'
import { useStageHp, useStageRisen } from './stage-hp'
import { MAX_TEAM, nameOf, TeamRemove, teamOf, useTeamOrder } from './team-order'
import { fieldIn, TeamPicker } from './team-picker'

/** A door in the plate's options menu: the rare ones, like the credits and leaving. */
export type PlateOption = {
  label: string
  hint: string
  art?: IconArt
  icon?: IconName
  tone?: 'out'
  onClick: () => void
}

/**
 * The player's plate: the account's portrait, its level, the active Tamer, the bits and the
 * options menu. The portrait is the door to changing it.
 */
export const TamerPanel = memo(function TamerPanel(props: {
  state: GameState
  options: PlateOption[]
  onPortrait: () => void
  /** The account as it was before its level went up just now, for the plate to play it. */
  rose?: { key: number; level: number; xp: number } | null
}) {
  const { state, options, rose } = props
  const lined = useTurned(rose?.key, PLATE_LINE_MS)
  const tamer = state.tamers.find(({ id }) => id === state.account.activeTamer)
  if (!tamer) return null
  const { level, xp } = state.account
  const percent = Math.floor((xp / experienceToNext(level)) * 100)
  // The line reads the old level until the medal has been stamped with the new one.
  const read = rose && !lined ? rose : { level, xp }
  const progress = fill(texts.ui.tamer.toNext, {
    percent: Math.floor((read.xp / experienceToNext(read.level)) * 100),
    next: formatNumber(read.level + 1),
  })
  return (
    <section className="panel tamer-panel" aria-label={state.account.nickname}>
      <div className="plate-head">
        <button
          type="button"
          className="plate-portrait"
          aria-label={texts.ui.portrait.change}
          onClick={props.onPortrait}
        >
          <AccountMedal
            portrait={portraitOf(state)}
            map={state.farm.map}
            level={level}
            percent={percent}
            rose={
              rose
                ? {
                    key: rose.key,
                    level: rose.level,
                    ratio: rose.xp / experienceToNext(rose.level),
                    stampMs: STAMP_MS,
                  }
                : null
            }
          />
        </button>
        <div className="plate-id">
          <p className="tamer-nick">{state.account.nickname}</p>
          <p className="plate-tamer">
            <b>{texts.tamers[tamer.id]}</b> ·{' '}
            <span className="numeric">
              {fill(texts.ui.tamer.tamerLevel, { level: formatNumber(tamer.level) })}
            </span>
          </p>
          <p
            key={rose && lined ? rose.key : undefined}
            className={`plate-xp numeric${rose && lined ? ' plate-xp-up' : ''}`}
          >
            <span className="visually-hidden">
              {fill(texts.ui.tamer.account, { level: formatNumber(read.level) })}:{' '}
            </span>
            {progress}
          </p>
        </div>
      </div>
      <PlateOptions options={options} />
      <Bits value={state.account.bits} />
    </section>
  )
})

// What stands for the account: the portrait it picked, or its active Tamer.
function portraitOf(state: GameState): AccountPortrait {
  return state.account.portrait ?? { kind: 'tamer', id: state.account.activeTamer }
}

// The bits tick up to each new total, as the earnings over the field do; a screen reader gets the
// final value whole, the ticking digits are for the eye.
function Bits({ value }: { value: number }) {
  const shown = useCountUp(value)
  return (
    <p className="plate-bits">
      <ArtIcon name="bits" size={30} />
      <span className="plate-bits-value numeric">
        <span className="visually-hidden">{formatNumber(value)}</span>
        <span aria-hidden="true">
          <Steady text={formatNumber(shown)} />
        </span>
      </span>
      <span className="plate-bits-label">{texts.ui.resources.bits}</span>
    </p>
  )
}

// The gear on the plate opens the rare doors; a click elsewhere or Escape closes it.
function PlateOptions({ options }: { options: PlateOption[] }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const menuId = useId()
  useEffect(() => {
    if (!open) return
    const away = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])
  return (
    <div className="plate-options" ref={box}>
      <button
        type="button"
        className="plate-options-toggle"
        aria-label={texts.ui.nav.options}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen(!open)}
      >
        <ArtIcon name="options" size={30} />
      </button>
      {open ? (
        <ul id={menuId} className="plate-options-menu">
          {options.map((option, index) => (
            <li key={option.label} className={option.tone === 'out' ? 'plate-option-out' : ''}>
              <button
                type="button"
                aria-label={option.label}
                aria-describedby={`${menuId}-${index}`}
                onClick={() => {
                  setOpen(false)
                  option.onClick()
                }}
              >
                <span className="plate-option-art">
                  {option.art ? <ArtIcon name={option.art} size={40} /> : null}
                  {option.icon ? <Icon name={option.icon} size={22} /> : null}
                </span>
                <span className="plate-option-words">
                  <strong>{option.label}</strong>
                  <small id={`${menuId}-${index}`}>{option.hint}</small>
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
 * The incubator under the menu, as big as the column allows: the pod opens the eggs, with the egg
 * picker already open when it is free. A Digimon just born takes the panel until the player meets
 * it; the egg it left stays under it for the flare it hatches in.
 */
export const IncubatorPanel = memo(function IncubatorPanel(props: {
  state: GameState
  serverNow: () => number
  onOpen: Open
  born: { id: string; egg: GameState['incubator'] } | null
  onMeet: () => void
}) {
  const { state, onOpen } = props
  const now = useNow(props.serverNow)
  const newborn = props.born ? state.digimon.find(({ id }) => id === props.born?.id) : undefined
  const left = newborn ? (props.born?.egg ?? null) : null
  const incubator = left ?? state.incubator
  return (
    <section className="panel incubator-panel" aria-label={texts.ui.incubator.title}>
      <div className="incubator-panel-pod" inert={newborn !== undefined}>
        <IncubatorPod
          incubator={incubator}
          now={now}
          label={incubator ? texts.ui.incubator.title : texts.ui.incubator.free}
          onPress={() => onOpen('eggs')}
          burst={left !== null}
        />
        <IncubatorStatus incubator={incubator} now={now} />
      </div>
      {newborn ? (
        <IncubatorNest
          key={newborn.id}
          digimon={newborn}
          hatching={left !== null}
          onMeet={props.onMeet}
        />
      ) : null}
    </section>
  )
})

const POTION_KINDS = (Object.keys(POTIONS) as PotionKind[]).reverse()

/** The painted flask of each potion kind. */
export const POTION_ICONS: Record<PotionKind, IconArt> = {
  small: 'potion',
  medium: 'potion-medium',
  large: 'potion-large',
  superior: 'potion-superior',
  ultimate: 'potion-ultimate',
}

const healText = (kind: PotionKind) => {
  const { heal, share } = POTIONS[kind]
  return share > 0
    ? fill(texts.ui.potions.healShare, { share: share * 100 })
    : fill(texts.ui.potions.heal, { hp: formatNumber(heal) })
}

const MAX_BUY = 999

/**
 * The automatic potion and the potion shop. The potion runs up to an HP threshold in steps of ten
 * (ECO9); the team drinks the largest potion it holds (ECO10), so no kind is picked for it. The
 * shop sells one kind at a time, in any quantity the bits cover.
 */
export function PotionsControl(props: { state: GameState; act: Act; api: Api }) {
  const { state, act, api } = props
  const [threshold, setThreshold] = useState(state.account.potionThreshold)
  const [kind, setKind] = useState<PotionKind>('small')
  const [quantity, setQuantity] = useState(1)
  const [bought, setBought] = useState<{
    text: string
    count: number
    kind: PotionKind
    key: number
  } | null>(null)
  const sliderId = useId()
  useEffect(() => setThreshold(state.account.potionThreshold), [state.account.potionThreshold])
  const save = () => {
    if (threshold !== state.account.potionThreshold) void act(() => api.setPotions({ threshold }))
  }
  const name = texts.ui.potions.names[kind]
  const totalOf = (each: PotionKind) => POTIONS[each].price * quantity
  const setCount = (count: number) =>
    setQuantity(Math.max(1, Math.min(MAX_BUY, Math.floor(count) || 1)))
  const buy = async () => {
    await act(() => api.buyPotions(kind, quantity))
    setBought((current) => ({
      text: fill(texts.ui.potions.bought, { count: formatNumber(quantity), potion: name }),
      count: quantity,
      kind,
      key: (current?.key ?? 0) + 1,
    }))
  }
  return (
    <section className="screen-block" aria-label={texts.ui.potions.title}>
      <div className="potion-room">
        <div className="potion-main">
          <div className="screen-block-head">
            <h3 className="screen-block-title">{texts.ui.potions.title}</h3>
          </div>
          <div className="potion-auto" data-off={!state.account.autoPotion}>
            <span className="potion-auto-art">
              <ArtIcon name="auto" size={44} />
            </span>
            <label className="switch">
              <input
                type="checkbox"
                checked={state.account.autoPotion}
                onChange={(event) => act(() => api.setPotions({ auto: event.target.checked }))}
              />
              <span>{texts.ui.potions.auto}</span>
            </label>
            <div className="potion-threshold">
              <label htmlFor={sliderId} className="numeric">
                {fill(texts.ui.potions.threshold, { value: threshold })}
              </label>
              <input
                id={sliderId}
                className="threshold-range"
                style={{ '--value': `${threshold}%` } as CSSProperties}
                type="range"
                min={0}
                max={100}
                step={10}
                value={threshold}
                disabled={!state.account.autoPotion}
                onChange={(event) => setThreshold(Number(event.target.value))}
                onPointerUp={save}
                onKeyUp={save}
              />
            </div>
          </div>
          <ul className="potion-shelf">
            {POTION_KINDS.map((each) => (
              <li key={each}>
                <button
                  type="button"
                  className="potion-tile"
                  aria-pressed={each === kind}
                  onClick={() => setKind(each)}
                >
                  <span className="potion-art">
                    <ArtIcon name={POTION_ICONS[each]} size={52} />
                  </span>
                  <span className="potion-stock numeric" aria-hidden="true">
                    {formatNumber(state.inventory.potions[each])}
                  </span>
                  <span className="visually-hidden">{texts.ui.potions.names[each]}</span>{' '}
                  <span className="visually-hidden">
                    {fill(texts.ui.potions.stock, {
                      count: formatNumber(state.inventory.potions[each]),
                    })}
                  </span>
                  <span className="potion-heal numeric">{healText(each)}</span>
                  <span className="potion-price numeric">
                    <ArtIcon name="bits" size={16} />
                    {formatNumber(POTIONS[each].price)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <Projected id={kind} item={kind} className="peek-swap">
          {(each) => (
            <article className="potion-panel" aria-label={texts.ui.potions.names[each]}>
              <header className="potion-panel-head">
                <span className="potion-panel-art">
                  <ArtIcon name={POTION_ICONS[each]} size={60} />
                  {bought?.kind === each ? (
                    <span key={bought.key} className="potion-bought numeric" aria-hidden="true">
                      +{formatNumber(bought.count)}
                    </span>
                  ) : null}
                  <span className="potion-stock numeric" aria-hidden="true">
                    {formatNumber(state.inventory.potions[each])}
                  </span>
                </span>
                <h4 className="potion-panel-name">{texts.ui.potions.names[each]}</h4>
                <span className="potion-panel-heal numeric">{healText(each)}</span>
              </header>
              <p className="visually-hidden" role="status">
                {bought?.text}
              </p>
              <div className="potion-panel-go">
                <span className="stepper">
                  <button
                    type="button"
                    className="button button-small"
                    aria-label={texts.ui.potions.less}
                    disabled={quantity <= 1}
                    onClick={() => setCount(quantity - 1)}
                  >
                    −
                  </button>
                  <input
                    type="number"
                    className="numeric"
                    aria-label={texts.ui.potions.quantity}
                    min={1}
                    max={MAX_BUY}
                    value={quantity}
                    onChange={(event) => setCount(Number(event.target.value))}
                  />
                  <button
                    type="button"
                    className="button button-small"
                    aria-label={texts.ui.potions.more}
                    onClick={() => setCount(quantity + 1)}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    className="button button-small"
                    aria-label={texts.ui.potions.moreTen}
                    onClick={() => setCount(quantity + 10)}
                  >
                    +10
                  </button>
                </span>
                <button
                  type="button"
                  className="button button-primary"
                  aria-label={fill(texts.ui.potions.buyKind, {
                    count: quantity,
                    potion: texts.ui.potions.names[each],
                  })}
                  disabled={state.account.bits < totalOf(each)}
                  onClick={buy}
                >
                  {fill(texts.ui.potions.buy, {
                    price: formatNumber(totalOf(each)),
                  })}
                </button>
              </div>
            </article>
          )}
        </Projected>
      </div>
    </section>
  )
}

// A level going up, on the card: the seal turns once the bar has run most of its way, and the
// experience and attributes read the old level until the bar starts over (`member-xp-up`).
const SEAL_TURN_MS = 260
const METERS_TURN_MS = 420
// On the plate: the medal is stamped as its ring closes, and the line under the name follows.
const STAMP_MS = 420
const PLATE_LINE_MS = 520

const STATS = ['atk', 'ski', 'def'] as const

/**
 * A Digimon in the painted frame of its affinity: level and portrait in the window, its element in
 * the socket and its name on the plate. The hand adds HP, XP and attributes; `bare` leaves them
 * to the sheet around it. `rise` plays a level that just went up, from how the Digimon was.
 */
export function DigimonFace(props: {
  digimon: DigimonView
  bare?: boolean
  rise?: { key: number; before: DigimonView } | undefined
}) {
  const { digimon, bare, rise } = props
  const species = world.species[digimon.species]
  const statsOf = (each: DigimonView) =>
    species ? naturalStats({ ...species, level: each.level, size: each.size }) : null
  const stats = statsOf(digimon)
  const name = texts.species[digimon.species] ?? digimon.species
  const hp = useStageHp(digimon)
  const risen = useStageRisen(digimon.id)
  const fallen = hp === 0 || risen !== null
  const toNext = experienceToNext(digimon.level)
  const capped = digimon.level >= MAX_DIGIMON_LEVEL
  const sealed = useTurned(rise?.key, SEAL_TURN_MS)
  const turned = useTurned(rise?.key, METERS_TURN_MS)
  const before = rise ? statsOf(rise.before) : null
  // What the meters read: the Digimon as it was, until its level turns.
  const read = rise && !turned ? rise.before : digimon
  const readStats = rise && !turned ? before : stats
  const xpRatio = (each: DigimonView) => each.xp / experienceToNext(each.level)
  return (
    <>
      <span className="member-window">
        <LevelSeal
          key={rise && sealed ? `seal-${rise.key}` : 'seal'}
          level={rise && !sealed ? rise.before.level : digimon.level}
          className={`member-level${rise && sealed ? ' member-level-up' : ''}`}
        />
        <span className="member-art">
          <Portrait
            species={digimon.species}
            height={bare ? 176 : 104}
            animate={!fallen}
            {...(bare ? { art: 1.5 } : {})}
          />
        </span>
        {risen === null || bare ? null : (
          <span
            className="member-back"
            style={{ '--risen': risen } as CSSProperties}
            aria-hidden="true"
            data-paced=""
          >
            <span className="member-art">
              <Portrait species={digimon.species} height={104} />
            </span>
          </span>
        )}
        {bare ? null : (
          <span className="member-meters">
            <span className="member-meter">
              <span className="member-meter-label">{texts.ui.collection.statNames.hp}</span>
              <Bar
                value={hp}
                max={digimon.maxHp}
                label={fill(texts.ui.team.hp, { species: name })}
              />
              <span className="numeric">
                {hp === 0
                  ? texts.ui.team.fallen
                  : `${formatNumber(Math.min(hp, read.maxHp))}/${formatNumber(read.maxHp)}`}
              </span>
            </span>
            <span
              key={rise?.key}
              className={`member-meter${rise ? ' member-xp-up' : ''}`}
              style={rise ? ({ '--was': xpRatio(rise.before) } as CSSProperties) : undefined}
            >
              <span className="member-meter-label">{texts.ui.tamer.xp}</span>
              <Bar
                value={capped ? toNext : digimon.xp}
                max={toNext}
                tone="xp"
                label={fill(texts.ui.team.xp, { species: name })}
              />
              <span className="numeric">
                {read.level >= MAX_DIGIMON_LEVEL
                  ? texts.ui.team.maxLevel
                  : `${Math.floor(xpRatio(read) * 100)}%`}
              </span>
            </span>
            {readStats ? (
              <span className="member-stats">
                {STATS.map((stat, index) => {
                  const gain = stats && before ? stats[stat] - before[stat] : 0
                  return (
                    <span key={stat}>
                      {texts.ui.collection.statNames[stat]}
                      <span className="numeric">{formatNumber(readStats[stat])}</span>
                      {rise && gain > 0 ? (
                        <b
                          key={rise.key}
                          className="member-gain numeric"
                          style={{ '--i': index } as CSSProperties}
                          aria-hidden="true"
                        >
                          +{formatNumber(gain)}
                        </b>
                      ) : null}
                    </span>
                  )
                })}
              </span>
            ) : null}
          </span>
        )}
        {rise ? (
          <span key={`sweep-${rise.key}`} className="member-sweep" aria-hidden="true" />
        ) : null}
      </span>
      <FacePlate species={digimon.species} />
    </>
  )
}

// The painted frame of a face, over it the element and the name.
function FacePlate({ species }: { species: string }) {
  const name = texts.species[species] ?? species
  const element = classification[species]?.element
  return (
    <>
      <img
        className="member-frame"
        src={`/frames/${affinityOf({ species })}.webp`}
        alt=""
        draggable={false}
      />
      {element ? (
        <span className="member-element" title={texts.elements[element]}>
          <Emblem kind="element" id={element} />
        </span>
      ) : null}
      <span className="member-name" data-long={longestWord(name) > 11}>
        {name}
      </span>
    </>
  )
}

/** The framed portrait of a species nobody in particular has: no level, no meters. */
export function SpeciesFace({ species }: { species: string }) {
  return (
    <>
      <span className="member-window">
        <span className="member-art">
          <Portrait species={species} height={176} art={1.5} animate />
        </span>
      </span>
      <FacePlate species={species} />
    </>
  )
}

const longestWord = (name: string) => Math.max(...name.split(' ').map((word) => word.length))

// The frame of a Digimon tells its affinity at a glance.
function affinityOf(digimon: Pick<DigimonView, 'species'>) {
  return world.species[digimon.species]?.affinity ?? 'free'
}

function TeamMember(props: {
  digimon: DigimonView
  onOpen: Open
  rise: { key: number; before: DigimonView } | undefined
}) {
  const { digimon, onOpen } = props
  const hp = useStageHp(digimon)
  const fallen = useStageRisen(digimon.id) !== null || hp === 0
  const name = texts.species[digimon.species] ?? digimon.species
  return (
    <button
      type="button"
      className={`member ${fallen ? 'member-fallen' : ''}`}
      data-affinity={affinityOf(digimon)}
      aria-label={fill(texts.ui.dock.open, { species: name })}
      onClick={() => onOpen('team', digimon.id)}
    >
      <DigimonFace digimon={digimon} rise={props.rise} />
    </button>
  )
}

/**
 * The team in play, fanned in front of the player; a Digimon opens the team panel on its sheet. The
 * hand is edited where it stands, by the same drag, grip and keys as the team panel's rail: the key
 * that swaps a Digimon and a free place open the box of Digimon over the field. Beside the hand, the
 * skills in the order they fire. All of it waits against a boss and while a Hunt runs (HUNT10).
 */
export const TeamDock = memo(function TeamDock({
  state,
  onOpen,
  onTeam,
  risen,
}: {
  state: GameState
  onOpen: Open
  /** Fields the team in this order, its skills in the other; tells whether it was saved. */
  onTeam: (team: string[], skillOrder?: string[]) => Promise<boolean>
  /** The members whose level just went up, for their cards to play it. */
  risen?: { key: number; ups: LevelUp[] } | null
}) {
  const titleId = useId()
  const pickerId = useId()
  const [busy, setBusy] = useState(false)
  // Whose place the box over the field fills; `add` for a free one.
  const [picker, setPicker] = useState<string | null>(null)
  const [pointed, setPointed] = useState<string | null>(null)
  const locked = isTeamLocked(state)
  const team = teamOf(state)
  // Closed for good: it must not come back by itself once the fight is over.
  if (locked && picker) setPicker(null)
  const out = team.find(({ id }) => id === picker)
  const boxed = !locked && (out || (picker === 'add' && team.length < MAX_TEAM))
  const toggle = (place: string) => setPicker((current) => (current === place ? null : place))
  const save = async (next: string[], skillOrder?: string[]) => {
    setBusy(true)
    const saved = await onTeam(next, skillOrder)
    setBusy(false)
    return saved
  }
  const remove = (id: string) => save(state.farm.team.filter((each) => each !== id))
  const order = useTeamOrder({ team, locked, busy, onOrder: (next) => save(next) })
  const vacant = Array.from({ length: Math.max(0, MAX_TEAM - team.length) }, (_, index) => index)
  const riseOf = (id: string) => {
    const up = risen?.ups.find(({ before }) => before.id === id)
    return risen && up ? { key: risen.key, before: up.before } : undefined
  }
  return (
    <>
      <section className="dock" aria-labelledby={titleId}>
        <h2 className="visually-hidden" id={titleId}>
          {texts.ui.team.title}
        </h2>
        {order.notes}
        <ol className="fan" aria-label={texts.ui.teamScreen.places} {...order.listProps}>
          {order.members.map((digimon, index) => {
            const { id } = digimon
            const { style, ...slot } = order.slotProps(id, index)
            return (
              <li
                key={id}
                className="fan-slot"
                data-lit={pointed === id}
                {...slot}
                style={{ ...style, '--slot': index } as CSSProperties}
              >
                <TeamMember digimon={digimon} onOpen={onOpen} rise={riseOf(id)} />
                <button type="button" className="team-grip" {...order.gripProps(id)} />
                {locked ? null : (
                  <button
                    type="button"
                    className="button button-small fan-swap"
                    aria-label={fill(texts.ui.teamScreen.swapOf, { name: nameOf(digimon) })}
                    aria-expanded={picker === id}
                    aria-controls={picker === id ? pickerId : undefined}
                    onClick={() => toggle(id)}
                  >
                    <ArtIcon name="swap" size={24} />
                  </button>
                )}
                {locked || team.length < 2 ? null : (
                  <TeamRemove digimon={digimon} busy={busy} onRemove={() => void remove(id)} />
                )}
              </li>
            )
          })}
          {vacant.map((slot) => (
            <li
              key={`vacant-${slot}`}
              className="fan-slot"
              style={{ '--slot': team.length + slot } as CSSProperties}
            >
              <button
                type="button"
                className="member member-vacant"
                aria-label={texts.ui.dock.vacant}
                aria-expanded={picker === 'add'}
                aria-controls={picker === 'add' ? pickerId : undefined}
                disabled={locked}
                onClick={() => toggle('add')}
              >
                <span>{texts.ui.team.empty}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="dock-side">
          <SkillQueue
            state={state}
            locked={locked}
            busy={busy}
            onOrder={(skillOrder) => save(state.farm.team, skillOrder)}
            onPoint={setPointed}
          />
        </div>
      </section>
      {boxed ? (
        <TeamPicker
          id={pickerId}
          mode={out ? 'swap' : 'add'}
          state={state}
          team={team}
          out={out}
          busy={busy}
          onPick={async (id) => {
            if (await save(fieldIn(state.farm.team, id, out?.id))) setPicker(null)
          }}
          onRemove={async () => {
            if (out && (await remove(out.id))) setPicker(null)
          }}
          onClose={() => setPicker(null)}
        />
      ) : null}
    </>
  )
})

/** The right column, held for the chat that comes after the alpha. */
export const ChatPanel = memo(function ChatPanel() {
  return (
    <section className="panel chat-panel" aria-label={texts.ui.chat.title}>
      <header className="chat-head">
        <ArtIcon name="chat" size={36} />
        <h2>{texts.ui.chat.title}</h2>
        <span className="chat-soon">{texts.ui.chat.soon}</span>
      </header>
      <p className="chat-hint">{texts.ui.chat.hint}</p>
    </section>
  )
})
