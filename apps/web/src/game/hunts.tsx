import { fill, sprites, texts, world } from '@dmi/content'
import {
  DROP_SCALE,
  HUNT_CHIP_ODDS,
  HUNT_PROTECTION_CHANCE,
  type HuntDef,
  type HuntResult,
  type PotionKind,
  prepareHunt,
} from '@dmi/game'
import type { DigimonView, GameState, HuntView } from '@dmi/protocol'
import { type CSSProperties, useLayoutEffect, useRef, useState } from 'react'
import type { Api } from '../api'
import { OutcomeWord } from '../battle/OutcomeWord'
import { fieldTeam, isHunting } from '../battle/scene'
import { expandFrom } from '../motion'
import {
  ArtIcon,
  BackButton,
  Bar,
  Confirm,
  Emblem,
  formatDuration,
  formatNumber,
  LevelSeal,
  Portrait,
  TamerPortrait,
} from '../ui'
import type { Act, Run } from './Game'
import { POTION_ICONS } from './panels'
import type { Open } from './screens'
import { teamOf } from './team-order'

const words = texts.ui.huntsScreen

const STAGES = ['rookie', 'champion'] as const

// The battle's lettering for each way a Hunt ends: a paid target reads as a victory, a fall as a
// defeat, the rest quietly, in the impasse's steel.
const RESULT_LOOK = {
  target: 'victory',
  tickets: 'victory',
  defeat: 'defeat',
  impasse: 'impasse',
  gaveUp: 'impasse',
  disconnected: 'impasse',
} as const satisfies Record<HuntResult, 'victory' | 'defeat' | 'impasse'>

// The bits a victory throws off the word, as the farm boss's outcome throws them.
const BITS = Array.from({ length: 16 }, (_, index) => {
  const angle = (index / 16) * Math.PI * 2 + (index % 3) * 0.2
  const reach = 90 + ((index * 37) % 70)
  return {
    '--x': `${Math.round(Math.cos(angle) * reach)}px`,
    '--y': `${Math.round(Math.sin(angle) * reach * 0.7 + 40)}px`,
    '--r': `${(index % 2 ? 1 : -1) * (120 + index * 20)}deg`,
    '--s': `${5 + (index % 3) * 2}px`,
    '--c': ['#59d0ff', '#bfeeff', '#ffd23f', '#fff'][index % 4],
  } as CSSProperties
})

const percentOf = (chance: number) => formatNumber((chance / DROP_SCALE) * 100)

const nameOf = (species: string) => texts.species[species] ?? species

const cave = sprites.backgrounds.cave
const caveStyle = cave ? { backgroundImage: `url("${cave}")` } : undefined

function ticketsText(count: number): string {
  return count === 1
    ? words.ticketsLeftOne
    : fill(words.ticketsLeft, { count: formatNumber(count) })
}

// The pair's skills in the order they fire, by name: "Terriermon → Tentomon".
function skillsOf(def: HuntDef): string {
  return def.skillOrder.map((slot) => nameOf(def.boss[slot - 1]?.species ?? '')).join(' → ')
}

/**
 * The Hunts by ticket (HUNT12): the six pairs by stage with what each one fights with and pays, the
 * entry facing the pair, the sequence under way and the report of the last one.
 */
export function HuntsScreen(props: {
  state: GameState
  api: Api
  act: Act
  run: Run
  focus?: string | undefined
  onOpen: Open
  onClose: () => void
}) {
  const { state } = props
  // The entry grows out of the card it was picked on, and that card settles on the way back.
  const [picked, setPicked] = useState<{ id: string; from: DOMRect | null } | null>(null)
  const [back, setBack] = useState<string | null>(null)
  const hunt = state.hunt
  const hunting = isHunting(state)
  if (hunt?.report && hunt.status === 'ended' && props.focus === 'report') {
    return <HuntReport {...props} hunt={hunt} report={hunt.report} />
  }
  const def = world.hunts.find(({ id }) => id === picked?.id)
  if (def && !hunting) {
    const cancel = () => {
      setPicked(null)
      setBack(def.id)
    }
    return <HuntEntry {...props} def={def} from={picked?.from ?? null} onCancel={cancel} />
  }
  return (
    <div className="screen-body hunts hunt-board">
      {hunt && hunting ? (
        <section className="screen-block hunt-live" aria-label={words.inProgress}>
          <div className="screen-block-head">
            <h3 className="screen-block-title">
              <span className="live-dot" aria-hidden="true" /> {texts.hunts[hunt.hunt]}
            </h3>
          </div>
          <HuntStatus state={state} hunt={hunt} api={props.api} act={props.act} />
          <p className="muted small">{words.lockedNote}</p>
        </section>
      ) : null}
      <section className="screen-block hunt-purse" aria-label={words.tickets}>
        <p className="hunt-purse-tickets">
          <ArtIcon name="ticket" size={44} />
          <span className="hunt-purse-count numeric">{formatNumber(state.inventory.tickets)}</span>
          <span className="hunt-purse-name">{words.tickets}</span>
        </p>
        <HuntLoot />
      </section>
      <ul className="hunt-list" aria-label={words.title}>
        {STAGES.flatMap((stage) => world.hunts.filter((each) => each.stage === stage)).map(
          (each) => (
            <HuntCard
              key={each.id}
              def={each}
              state={state}
              back={each.id === back}
              onPick={(from) => setPicked({ id: each.id, from })}
            />
          ),
        )}
      </ul>
    </div>
  )
}

// What one victory pays, the same in the six Hunts (HUNT11), shown as the loot itself: the chips'
// range and the protection's chance, with the full odds in the hover and for a screen reader.
function HuntLoot() {
  const amounts = HUNT_CHIP_ODDS.map(({ amount }) => amount)
  const range = { min: Math.min(...amounts), max: Math.max(...amounts) }
  const odds = HUNT_CHIP_ODDS.map(({ amount, chance }) =>
    fill(words.chipOdd, { count: amount, percent: percentOf(chance) }),
  )
  const percent = percentOf(HUNT_PROTECTION_CHANCE)
  const chips = fill(words.chipsLoot, range)
  const protection = fill(words.protectionLoot, { percent })
  return (
    <p className="hunt-purse-loot">
      <span className="subhead">{words.rewards}</span>
      <span className="hunt-loot" title={[chips, ...odds].join('\n')}>
        <ArtIcon name="items" size={30} />
        <span className="numeric" aria-hidden="true">
          {fill(words.chipsRange, range)}
        </span>
        <span className="visually-hidden">{chips}</span>
        <span className="visually-hidden">
          {odds.map((odd) => (
            <span key={odd}>{odd}</span>
          ))}
        </span>
      </span>
      <span className="hunt-loot" title={protection}>
        <ArtIcon name="protection" size={30} />
        <span className="numeric" aria-hidden="true">
          {fill(words.protectionShort, { percent })}
        </span>
        <span className="visually-hidden">{protection}</span>
      </span>
    </p>
  )
}

// Who stands on one side of the arena, at the scale they fight at on a PC's field: the pair in
// their boss aura and at their size, or the team with the Tamer behind it. Under each fighter, the
// place its skill fires in and, for the team, its level and HP; the names are for screen readers.
function HuntPairSide(props: { def: HuntDef; down?: boolean }) {
  const { def } = props
  return (
    <ol className="hunt-side-row" aria-label={fill(words.skills, { order: skillsOf(def) })}>
      {def.boss.map((member, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: the slot is the identity of a pair member.
        <li key={index} className="hunt-fighter" data-down={props.down}>
          <span className="map-standee">
            <span className="map-boss-sprite">
              <Portrait
                species={member.species}
                height={220}
                art={member.size / 100}
                animate={!props.down}
              />
            </span>
          </span>
          <span className="hunt-fighter-name">
            <span className="hunt-slot numeric">
              {def.skillOrder.findIndex((slot) => slot === index + 1) + 1}
            </span>
            <span className="visually-hidden">{nameOf(member.species)}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}

function HuntTeamSide(props: {
  state: GameState
  team: DigimonView[]
  /** The HP each one enters with, in the team's order; shows the bars. */
  heal?: number[]
  down?: boolean
  cheer?: boolean
}) {
  const { state, team, heal } = props
  const tamer = state.account.activeTamer
  const order = state.farm.skillOrder
  return (
    <ol
      className="hunt-side-row hunt-side-team"
      aria-label={fill(words.skills, {
        order: order
          .map((id) => nameOf(team.find((each) => each.id === id)?.species ?? ''))
          .join(' → '),
      })}
      data-cheer={props.cheer}
    >
      {team.map((digimon, index) => {
        const species = nameOf(digimon.species)
        const fallen = digimon.hp === 0
        return (
          <li
            key={digimon.id}
            className="hunt-fighter"
            data-down={props.down || (heal !== undefined && fallen)}
            data-affinity={world.species[digimon.species]?.affinity ?? 'free'}
          >
            <span className="map-standee">
              <Portrait species={digimon.species} height={200} art={1} animate={!props.down} />
            </span>
            <span className="hunt-fighter-name">
              <span className="hunt-slot numeric">{order.indexOf(digimon.id) + 1}</span>
              <span className="visually-hidden">{species}</span>
              <LevelSeal level={digimon.level} />
            </span>
            {heal ? (
              <span className="hunt-fighter-hp">
                <Bar
                  value={digimon.hp}
                  max={digimon.maxHp}
                  ahead={heal[index]}
                  label={fill(texts.ui.team.hp, { species })}
                />
                {fallen ? <span className="hunt-fighter-fallen">{words.fallen}</span> : null}
              </span>
            ) : null}
          </li>
        )
      })}
      <li className="hunt-fighter hunt-fighter-tamer" data-down={props.down}>
        <span className="map-standee">
          <TamerPortrait tamer={tamer} height={200} art={1} animate={!props.down} />
        </span>
        <span className="visually-hidden">{texts.tamers[tamer] ?? tamer}</span>
      </li>
    </ol>
  )
}

// The Hunt's sign over its side of the arena, the same as on its card.
function HuntSign({ def }: { def: HuntDef }) {
  return (
    <div className="map-head hunt-arena-sign">
      <h3>
        <Emblem kind="affinity" id={def.affinity} size={30} />
        <span className="visually-hidden">{texts.hunts[def.id] ?? def.id}</span>
        <span aria-hidden="true">{texts.ui.collection.affinity[def.affinity]}</span>
      </h3>
      <span className="map-levels numeric">
        {words.stage[def.stage]} · {fill(words.level, { level: def.boss[0]?.level ?? 0 })}
      </span>
    </div>
  )
}

// Each Hunt is a window like a map's: the pair standing in the glow of its affinity, named by it.
function HuntCard(props: {
  def: HuntDef
  state: GameState
  back: boolean
  onPick: (from: DOMRect | null) => void
}) {
  const { def, state } = props
  const card = useRef<HTMLLIElement>(null)
  const name = texts.hunts[def.id] ?? def.id
  const open = state.hunts.includes(def.id)
  const hunting = isHunting(state)
  const here = hunting && state.hunt?.hunt === def.id
  const ground = sprites.backgrounds.cave
  return (
    <li
      ref={card}
      className="map-card hunt-card"
      data-affinity={def.affinity}
      data-back={props.back || undefined}
      data-state={here ? 'here' : open ? 'open' : 'locked'}
    >
      <span
        className="map-ground"
        style={ground ? { backgroundImage: `url("${ground}")` } : undefined}
      />
      <span className="hunt-glow" aria-hidden="true" />
      <div className="map-head">
        <h3>
          <span className="visually-hidden">{name}</span>
          <span aria-hidden="true">{texts.ui.collection.affinity[def.affinity]}</span>
        </h3>
        <span className="map-levels numeric">
          {words.stage[def.stage]} · {fill(words.level, { level: def.boss[0]?.level ?? 0 })}
        </span>
      </div>
      <span className="map-drops">
        <Emblem kind="affinity" id={def.affinity} size={36} />
      </span>
      <div className="map-boss-stage">
        <span className="map-boss-sprites">
          {def.boss.map(({ species }, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: the slot is the identity of a pair member.
            <span key={index} className="map-boss-sprite">
              <Portrait species={species} height={120} animate={open} />
            </span>
          ))}
        </span>
        <span className="visually-hidden">{fill(words.duo, { names: skillsOf(def) })}</span>
      </div>
      <p className="map-foot">
        {here ? (
          <>
            <span className="live-dot" aria-hidden="true" />
            <span>{words.here}</span>
          </>
        ) : open ? (
          hunting ? null : (
            <>
              <span>{words.prepareHint}</span>
              <span className="map-go">{words.prepare}</span>
            </>
          )
        ) : (
          <>
            <ArtIcon name="lock" size={22} />
            <span>{fill(words.locked, { level: def.unlock.accountLevel })}</span>
          </>
        )}
      </p>
      {open && !hunting ? (
        <button
          className="map-hit"
          type="button"
          aria-label={fill(words.prepareTo, { hunt: name })}
          onClick={() => props.onPick(card.current?.getBoundingClientRect() ?? null)}
        />
      ) : null}
    </li>
  )
}

// The entry: the pair facing the team on the cave's ground, with the healing of HUNT10 on the team's
// bars, then the target, what a victory pays and the go.
function HuntEntry(props: {
  def: HuntDef
  state: GameState
  api: Api
  act: Act
  run: Run
  from: DOMRect | null
  onCancel: () => void
  onClose: () => void
}) {
  const { def, state, from } = props
  const view = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (from && view.current) expandFrom(view.current, from)
  }, [from])
  const name = texts.hunts[def.id] ?? def.id
  const title = fill(words.confirmTitle, { hunt: name })
  const tickets = state.inventory.tickets
  const [all, setAll] = useState(false)
  const [count, setCount] = useState(1)
  const team = teamOf(state)
  const { team: fielded } = fieldTeam(state)
  // The same entry the server runs: the fallen come back with 1 HP, then potions toward full.
  const prepared = fielded
    ? prepareHunt({ team: fielded, potions: state.inventory.potions, world })
    : null
  const notFull = team.some((digimon) => digimon.hp < digimon.maxHp)
  const short =
    prepared?.team.some((member, index) => member.hp < (team[index]?.maxHp ?? 0)) ?? false
  const potionsUsed = prepared?.potionsUsed ?? 0
  const drunk = (Object.keys(POTION_ICONS) as PotionKind[])
    .map((kind) => ({
      kind,
      count: (state.inventory.potions[kind] ?? 0) - (prepared?.potions[kind] ?? 0),
    }))
    .filter(({ count }) => count > 0)
  const heal = prepared?.team.map((member) => member.hp) ?? team.map((digimon) => digimon.hp)
  const healNote = [
    words.hpWarning,
    potionsUsed === 1
      ? words.potionsSpentOne
      : potionsUsed > 1
        ? fill(words.potionsSpent, { count: formatNumber(potionsUsed) })
        : '',
    short ? words.potionsShort : '',
  ]
    .filter(Boolean)
    .join(' ')
  const tamer = state.account.activeTamer
  const passive = world.tamers[tamer]?.passive
  const most = Math.max(1, tickets)
  const setTarget = (value: number) => setCount(Math.max(1, Math.min(most, Math.floor(value) || 1)))
  const enter = async () => {
    const next = await props.run(() => props.api.hunt(def.id, all ? 'all' : count))
    if (!next) return
    await props.act(async () => next)
    props.onClose()
  }
  return (
    <div ref={view} className="screen-body hunts hunt-flow">
      <span className="expand-frame" aria-hidden="true" />
      <BackButton art="hunts" label={words.back} onClick={props.onCancel} />
      <section className="hunt-entry" role="dialog" aria-label={title}>
        <div className="map-card hunt-arena" data-affinity={def.affinity}>
          <span className="map-ground" style={caveStyle} />
          <div className="hunt-arena-side hunt-arena-foe">
            <HuntSign def={def} />
            <HuntPairSide def={def} />
          </div>
          <div className="boss-mark hunt-arena-vs" aria-hidden="true">
            <span>{texts.ui.battle.versus}</span>
          </div>
          <div className="hunt-arena-side hunt-arena-ours">
            <div className="map-head hunt-arena-sign">
              <h3>{words.team}</h3>
              {passive ? (
                <span className="map-levels">
                  {fill(texts.passives[passive.kind] ?? '', {
                    bonus: Math.round(passive.bonus * 100),
                  })}
                </span>
              ) : null}
            </div>
            {notFull ? (
              <p className="hunt-heal" data-short={short} title={healNote}>
                {drunk.map(({ kind, count }) => (
                  <span key={kind} className="hunt-pill numeric" aria-hidden="true">
                    <ArtIcon name={POTION_ICONS[kind]} size={22} />
                    {fill(words.potionsCost, { count: formatNumber(count) })}
                  </span>
                ))}
                {short ? (
                  <span className="hunt-pill hunt-heal-short" aria-hidden="true">
                    <ArtIcon name="potion" size={22} />!
                  </span>
                ) : null}
                <span className="visually-hidden">{healNote}</span>
              </p>
            ) : null}
            <HuntTeamSide state={state} team={team} heal={heal} />
          </div>
        </div>
        <div className="screen-block hunt-deck">
          {tickets < 1 ? (
            <HuntNoTicket />
          ) : (
            <fieldset className="filter-group hunt-target">
              <legend className="subhead">{words.target}</legend>
              <button
                type="button"
                className="filter-chip"
                aria-pressed={!all}
                onClick={() => setAll(false)}
              >
                {words.targetCount}
              </button>
              <span className="stepper" data-off={all}>
                <button
                  type="button"
                  className="button button-small"
                  aria-label={words.less}
                  disabled={all || count <= 1}
                  onClick={() => setTarget(count - 1)}
                >
                  −
                </button>
                <input
                  type="number"
                  className="numeric"
                  aria-label={words.targetCount}
                  min={1}
                  max={most}
                  value={count}
                  disabled={all}
                  onChange={(event) => setTarget(Number(event.target.value))}
                />
                <button
                  type="button"
                  className="button button-small"
                  aria-label={words.more}
                  disabled={all || count >= most}
                  onClick={() => setTarget(count + 1)}
                >
                  +
                </button>
              </span>
              <button
                type="button"
                className="filter-chip"
                aria-pressed={all}
                aria-label={fill(words.targetAllCount, { count: formatNumber(tickets) })}
                onClick={() => setAll(true)}
              >
                {words.targetAll}
                <span className="filter-count numeric">{formatNumber(tickets)}</span>
              </button>
            </fieldset>
          )}
          <HuntLoot />
          <button
            className="button button-primary hunt-deck-go"
            type="button"
            disabled={tickets < 1 || team.length === 0}
            onClick={enter}
          >
            {words.enter}
          </button>
        </div>
      </section>
    </div>
  )
}

// No ticket left: an empty ticket where the target or the repeat would be.
function HuntNoTicket() {
  return (
    <p className="hunt-no-ticket">
      <span className="hunt-no-ticket-art">
        <ArtIcon name="ticket" size={30} />
      </span>
      <span>{words.noTickets}</span>
    </p>
  )
}

/**
 * Where the Hunt under way stands: victories toward the target, what they paid, the tickets left
 * and the way out, which asks first. Each pill says itself twice: in words, and short for the one
 * line of a phone's stage head.
 */
export function HuntStatus(props: { state: GameState; hunt: HuntView; api: Api; act: Act }) {
  const { state, hunt, api, act } = props
  const [asking, setAsking] = useState(false)
  return (
    <div className="hunt-status">
      <span className="hunt-pill numeric">
        <span className="hunt-long">
          {hunt.target === null
            ? fill(words.progressAll, { count: formatNumber(hunt.victories) })
            : fill(words.progress, {
                count: formatNumber(hunt.victories),
                target: formatNumber(hunt.target),
              })}
        </span>
        <span className="hunt-short" aria-hidden="true">
          {hunt.target === null
            ? fill(words.progressAllShort, { count: formatNumber(hunt.victories) })
            : fill(words.progressShort, {
                count: formatNumber(hunt.victories),
                target: formatNumber(hunt.target),
              })}
        </span>
        {hunt.target === null ? (
          <span className="hunt-pill-hint hunt-long">{words.progressAllHint}</span>
        ) : null}
      </span>
      <span className="hunt-pill hunt-rewards numeric">
        <ArtIcon name="items" size={20} />
        <span className="hunt-long">
          {fill(words.rewardChips, { count: formatNumber(hunt.rewards.chips) })}
        </span>
        <span className="hunt-short" aria-hidden="true">
          {fill(words.rewardShort, { count: formatNumber(hunt.rewards.chips) })}
        </span>
        <ArtIcon name="protection" size={20} />
        <span className="hunt-long">
          {fill(words.rewardProtections, { count: formatNumber(hunt.rewards.protections) })}
        </span>
        <span className="hunt-short" aria-hidden="true">
          {fill(words.rewardShort, { count: formatNumber(hunt.rewards.protections) })}
        </span>
      </span>
      <span className="hunt-pill numeric">
        <ArtIcon name="ticket" size={20} />
        <span className="hunt-long">{ticketsText(state.inventory.tickets)}</span>
        <span className="hunt-short" aria-hidden="true">
          {formatNumber(state.inventory.tickets)}
        </span>
      </span>
      <button
        className="button button-small button-danger"
        type="button"
        onClick={() => setAsking(true)}
      >
        {words.giveUp}
      </button>
      {asking ? (
        <Confirm
          title={words.giveUpTitle}
          confirm={words.giveUp}
          onCancel={() => setAsking(false)}
          onConfirm={() => {
            setAsking(false)
            void act(() => api.giveUpHunt())
          }}
        >
          <p>{words.giveUpBody}</p>
        </Confirm>
      ) : null}
    </div>
  )
}

// The closing report (HUNT12): the result lettered on a band across the arena like a farm boss's
// outcome, whoever won still on their feet, what it paid on the band's plate, and the way to go
// again.
function HuntReport(props: {
  state: GameState
  hunt: HuntView
  report: NonNullable<HuntView['report']>
  api: Api
  act: Act
  run: Run
  onOpen: Open
  onClose: () => void
}) {
  const { state, hunt, report } = props
  const def = world.hunts.find(({ id }) => id === hunt.hunt)
  const canRepeat = state.inventory.tickets > 0 && state.hunts.includes(hunt.hunt)
  const target = hunt.target ?? 'all'
  const look = RESULT_LOOK[report.result]
  const won = look === 'victory'
  const repeat = async () => {
    const next = await props.run(() => props.api.hunt(hunt.hunt, target))
    if (!next) return
    await props.act(async () => next)
    props.onClose()
  }
  const spoils = [
    { key: 'victories', art: 'hunts', label: words.victories, value: hunt.victories, plus: false },
    { key: 'chips', art: 'items', label: words.chips, value: hunt.rewards.chips, plus: true },
    {
      key: 'protections',
      art: 'protection',
      label: words.protections,
      value: hunt.rewards.protections,
      plus: true,
    },
  ] as const
  return (
    <div className="screen-body hunts hunt-flow">
      <BackButton art="hunts" label={words.back} onClick={() => props.onOpen('hunts')} />
      <section className="hunt-report" aria-label={words.report}>
        <div className="map-card hunt-arena hunt-arena-report" data-affinity={def?.affinity}>
          <span className="map-ground" style={caveStyle} />
          {def ? <HuntSign def={def} /> : null}
          <div className="hunt-arena-sides">
            {def ? (
              <div className="hunt-arena-side hunt-arena-foe">
                <HuntPairSide def={def} down={won} />
              </div>
            ) : null}
            <div className="hunt-arena-side hunt-arena-ours">
              <HuntTeamSide
                state={state}
                team={teamOf(state)}
                down={look === 'defeat'}
                cheer={won}
              />
            </div>
          </div>
          <div className="boss-show hunt-report-show" data-outcome={look} data-outro="in">
            <div className="boss-outro">
              {won ? <div className="boss-rays" aria-hidden="true" /> : null}
              <div className="boss-band-edge" aria-hidden="true">
                <div className="boss-band boss-band-win">
                  <div className="boss-lines" />
                </div>
              </div>
              <div className="boss-title">
                <span className="boss-kicker">{words.results[report.result]}</span>
                <OutcomeWord outcome={look} text={words.resultWord[report.result]} />
              </div>
              {won ? (
                <div className="boss-bits" aria-hidden="true">
                  {BITS.map((style, index) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: the bits never reorder.
                    <i className="boss-bit" key={index} style={style} />
                  ))}
                </div>
              ) : null}
              <ul className="boss-spoils">
                {spoils.map((spoil, index) => (
                  <li key={spoil.key} style={{ '--i': index } as CSSProperties}>
                    <ArtIcon name={spoil.art} size={34} />
                    <span className="boss-spoil-amount numeric">
                      {spoil.plus ? '+' : ''}
                      {formatNumber(spoil.value)}
                    </span>
                    <small>{spoil.label}</small>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="hunt-flow-foot">
          <dl className="hunt-report-facts">
            <div>
              <dt>{words.duration}</dt>
              <dd className="numeric">{formatDuration(report.durationMs)}</dd>
            </div>
            <div>
              <dt>{words.ticketsRemaining}</dt>
              <dd className="numeric">{formatNumber(report.ticketsLeft)}</dd>
            </div>
          </dl>
          {state.inventory.tickets < 1 ? (
            <HuntNoTicket />
          ) : (
            <button
              className="button button-primary"
              type="button"
              disabled={!canRepeat}
              title={fill(words.repeatHint, {
                target:
                  target === 'all'
                    ? words.repeatAll
                    : fill(words.repeatCount, { count: formatNumber(target) }),
              })}
              onClick={repeat}
            >
              {words.repeat}
            </button>
          )}
        </div>
      </section>
    </div>
  )
}
