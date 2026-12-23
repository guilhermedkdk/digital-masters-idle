import { fill, type IconArt, texts, world } from '@dmi/content'
import { type Grade, MAX_DIGIMON_LEVEL, SIZE_RANGES, sizeRange } from '@dmi/game'
import type { AdminAccess, AdminCommand, DigimonView, GameState } from '@dmi/protocol'
import { type KeyboardEvent, type ReactNode, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Api } from '../api'
import {
  ArtIcon,
  BackButton,
  Bar,
  formatDuration,
  formatNumber,
  formatSize,
  GradeGem,
  Icon,
  LineArt,
  Portrait,
  RemoveButton,
  TamerPortrait,
  useNow,
} from '../ui'
import { byName, dnaFields, type Field, ground, itemFields, LINES, nameOf } from './admin-fields'
import { AllowlistTab } from './allowlist'
import type { Act, Run } from './Game'

const words = texts.ui.admin
const GRADES = Object.keys(SIZE_RANGES) as Grade[]
const MAX_UPGRADE = 10
// The account and Tamer levels the server takes (packages/protocol).
const MAX_LEVEL = 200
// Seconds of farming before the boss bar fills, for "boss soon".
const SOON = [10, 30, 60, 180]
const ABSENCES = [15, 60, 180, 360, 1440]
const EGG_COUNTS = [1, 5, 10, 20]
const BITS_STEPS = [10_000, 100_000, 1_000_000]
const LEVEL_PRESETS = [1, 15, 60, MAX_LEVEL]
const NOTICE_MS = 4000
// How many changes the save bar and its notice show before the rest becomes a count.
const CHANGES_SHOWN = 6

// Everything below is read from the world, so new species, lines, maps and chips show up here
// without touching this screen.
const SPECIES = Object.keys(world.species).sort(byName)

type Tab = 'clock' | 'account' | 'digimon' | 'eggs' | 'resources' | 'allowlist'
// The shortcuts that rewrite the account, in development only.
const TOOL_TABS: { id: Tab; art: IconArt }[] = [
  { id: 'clock', art: 'log' },
  { id: 'account', art: 'tamers' },
  { id: 'digimon', art: 'collection' },
  { id: 'eggs', art: 'eggs' },
  { id: 'resources', art: 'items' },
]
const ALLOWLIST_TAB: { id: Tab; art: IconArt } = { id: 'allowlist', art: 'lock' }

// Says something in the window; with `art` that is what shows, and the text is for screen readers.
type Say = (text: string, art?: ReactNode) => void

// Sends one command. On success it says `done` in the window, or closes the window and says it
// over the field when the change plays out there; it tells whether the server took it.
type Send = (
  command: AdminCommand,
  done?: string,
  how?: { close?: boolean; art?: ReactNode },
) => Promise<boolean>

interface TabProps {
  state: GameState
  serverNow: () => number
  send: Send
  say: Say
  // The window's foot, where a tab's save bar goes.
  foot: HTMLElement | null
}

/**
 * The admin panel. On the hosted site it holds the alpha's guest list alone, with the account of
 * each player behind it, for its owners; in development it also has the shortcuts that rewrite the signed-in account, so a scenario can be
 * checked by hand without waiting for the farm, the incubator or the boss bar. The server says
 * which of the two this account may open.
 */
export function AdminScreen(props: {
  state: GameState
  api: Api
  act: Act
  run: Run
  serverNow: () => number
  access: AdminAccess
  onClose: () => void
  onNotify: (text: string) => void
}) {
  const { api, act, access } = props
  const shown = [...(access.tools ? TOOL_TABS : []), ...(access.allowlist ? [ALLOWLIST_TAB] : [])]
  const [picked, setTab] = useState<Tab | null>(null)
  const tab = shown.find((each) => each.id === picked)?.id ?? shown[0]?.id
  const [notice, setNotice] = useState<{ text: string; art: ReactNode; key: number } | null>(null)
  const [foot, setFoot] = useState<HTMLElement | null>(null)
  const id = useId()
  const tabs = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), NOTICE_MS)
    return () => clearTimeout(timer)
  }, [notice])

  const say: Say = (text, art) =>
    setNotice((current) => ({ text, art, key: (current?.key ?? 0) + 1 }))
  const send: Send = async (command, done, how) => {
    let taken = false
    await act(async () => {
      const next = await api.admin(command)
      taken = true
      return next
    })
    if (!taken || !done) return taken
    if (how?.close) {
      props.onNotify(done)
      props.onClose()
    } else say(done, how?.art)
    return true
  }

  // A new tab starts at its top, and on the phone its label slides fully into the strip.
  const choose = (next: Tab) => {
    setTab(next)
    setNotice(null)
    const scroller = tabs.current?.closest('.screen-scroll')
    if (scroller) scroller.scrollTop = 0
    tabs.current
      ?.querySelector(`[data-tab="${next}"]`)
      ?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' })
  }

  // Arrow keys walk the tabs, as a tab list should.
  const onKey = (event: KeyboardEvent) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    const at = shown.findIndex((each) => each.id === tab)
    const step = event.key === 'ArrowRight' ? 1 : -1
    const next = shown[(at + step + shown.length) % shown.length]
    if (!next) return
    choose(next.id)
    tabs.current?.querySelector<HTMLButtonElement>(`[data-tab="${next.id}"]`)?.focus()
  }

  const tabProps: TabProps = { state: props.state, serverNow: props.serverNow, send, say, foot }
  // One tab alone needs no strip: the owner on the hosted site sees just the guest list.
  const strip = shown.length > 1
  return (
    <div className="screen-body admin">
      {strip ? (
        <div className="admin-tabs" role="tablist" aria-label={words.title} ref={tabs}>
          {shown.map((each) => (
            <button
              key={each.id}
              type="button"
              role="tab"
              className="admin-tab"
              id={`${id}-${each.id}`}
              data-tab={each.id}
              aria-selected={tab === each.id}
              aria-controls={`${id}-panel`}
              tabIndex={tab === each.id ? 0 : -1}
              onClick={() => choose(each.id)}
              onKeyDown={onKey}
            >
              <ArtIcon name={each.art} size={30} />
              {words.tabs[each.id]}
            </button>
          ))}
        </div>
      ) : null}
      <div
        className="admin-pane"
        id={`${id}-panel`}
        {...(strip ? { role: 'tabpanel', 'aria-labelledby': `${id}-${tab}` } : {})}
      >
        {tab === 'clock' ? <ClockTab {...tabProps} /> : null}
        {tab === 'account' ? <AccountTab {...tabProps} api={api} run={props.run} /> : null}
        {tab === 'digimon' ? <DigimonTab {...tabProps} /> : null}
        {tab === 'eggs' ? <EggsTab {...tabProps} /> : null}
        {tab === 'resources' ? <ResourcesTab {...tabProps} /> : null}
        {tab === 'allowlist' ? (
          <AllowlistTab api={api} run={props.run} say={say} serverNow={props.serverNow} />
        ) : null}
      </div>
      <div className="admin-foot" ref={setFoot}>
        {notice ? (
          <p key={notice.key} className="admin-notice" role="status">
            <ArtIcon name="check" size={22} />
            {notice.art ? (
              <span className="admin-notice-art" aria-hidden="true">
                {notice.art}
              </span>
            ) : null}
            <span className={notice.art ? 'visually-hidden' : undefined}>{notice.text}</span>
          </p>
        ) : null}
      </div>
    </div>
  )
}

function Head(props: { title: string; action?: ReactNode }) {
  return (
    <div className="admin-head">
      <h3>{props.title}</h3>
      {props.action}
    </div>
  )
}

const gradeName = (grade: Grade, upgrade: number) => (upgrade ? `${grade}+${upgrade}` : grade)

const absenceLabel = (minutes: number) =>
  minutes < 60
    ? fill(words.minutes, { count: minutes })
    : fill(words.hours, { count: formatNumber(minutes / 60) })

const soonLabel = (seconds: number) =>
  seconds < 60
    ? fill(words.seconds, { count: seconds })
    : fill(words.minutes, { count: seconds / 60 })

// Every shortcut that makes time pass: the boss of the farmed map, time away, the day's offline
// quota and the egg in the incubator.
function ClockTab({ state, serverNow, send }: TabProps) {
  const now = useNow(serverNow)
  const [minutes, setMinutes] = useState(60)
  const [seconds, setSeconds] = useState(30)
  const { usedMs, quotaMs } = state.offline
  const farmed = world.maps.find(({ id }) => id === state.farm.map)
  const farmedName = texts.maps[state.farm.map] ?? state.farm.map
  const incubator = state.incubator
  return (
    <>
      <section className="admin-map admin-boss" style={ground(state.farm.map)}>
        <span className="admin-map-bosses" aria-hidden="true">
          {farmed?.boss?.map((boss, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: a boss pair may repeat a species
            <Portrait key={index} species={boss.species} height={84} animate />
          ))}
        </span>
        <div className="admin-map-info">
          <div className="admin-boss-head">
            <h4>{fill(words.bossTitle, { map: farmedName })}</h4>
            {farmed?.boss?.length ? (
              <button
                className="button button-primary"
                type="button"
                aria-label={fill(words.bossNow, { map: farmedName })}
                onClick={() =>
                  void send({ kind: 'bossNow' }, fill(words.bossCalled, { map: farmedName }), {
                    close: true,
                  })
                }
              >
                {words.callBoss}
              </button>
            ) : null}
          </div>
          {farmed?.boss?.length ? (
            <div className="admin-inline">
              <fieldset className="admin-chips" aria-label={words.soonFor}>
                {SOON.map((each) => (
                  <button
                    key={each}
                    type="button"
                    className="chip"
                    aria-pressed={seconds === each}
                    onClick={() => setSeconds(each)}
                  >
                    {soonLabel(each)}
                  </button>
                ))}
              </fieldset>
              <button
                className="button button-small"
                type="button"
                onClick={() =>
                  void send(
                    { kind: 'bossSoon', seconds },
                    fill(words.soonDone, { map: farmedName, time: soonLabel(seconds) }),
                    { close: true },
                  )
                }
              >
                {fill(words.soonGo, { time: soonLabel(seconds) })}
              </button>
            </div>
          ) : (
            <p className="admin-map-state">{words.noBoss}</p>
          )}
        </div>
      </section>
      <div className="admin-pair">
        <section className="admin-box">
          <h4>
            <ArtIcon name="log" size={28} />
            {words.absenceTitle}
          </h4>
          <fieldset className="admin-chips" aria-label={words.absenceFor}>
            {ABSENCES.map((each) => (
              <button
                key={each}
                type="button"
                className="chip"
                aria-pressed={minutes === each}
                onClick={() => setMinutes(each)}
              >
                {absenceLabel(each)}
              </button>
            ))}
          </fieldset>
          <button
            className="button button-small"
            type="button"
            onClick={() =>
              void send(
                { kind: 'absence', minutes },
                fill(words.absenceDone, { time: absenceLabel(minutes) }),
                { close: true },
              )
            }
          >
            {fill(words.absenceGo, { time: absenceLabel(minutes) })}
          </button>
        </section>
        <section className="admin-box">
          <h4>
            <ArtIcon name="quota" size={28} />
            {words.quotaTitle}
          </h4>
          <Bar value={usedMs} max={quotaMs} tone="energy" label={words.quotaTitle} />
          <p className="admin-quota numeric">
            <span>{fill(words.quotaUsed, { used: formatDuration(usedMs) })}</span>
            <span>{fill(words.quotaOf, { quota: formatDuration(quotaMs) })}</span>
          </p>
          <button
            className="button button-small"
            type="button"
            disabled={usedMs === 0}
            onClick={() => void send({ kind: 'resetOffline' }, words.offlineReset)}
          >
            {words.resetOffline}
          </button>
        </section>
      </div>
      <section className="admin-box">
        <h4>
          <ArtIcon name="eggs" size={28} />
          {words.incubatorTitle}
        </h4>
        {incubator ? (
          <div className="admin-incubator">
            <span className="admin-incubator-egg">
              <LineArt kind="eggs" line={incubator.line} size={68} />
            </span>
            <div>
              <p>
                {fill(words.eggOf, {
                  line: nameOf(incubator.line),
                  grade: gradeName(incubator.grade, incubator.upgrade),
                })}
              </p>
              <p className="admin-big numeric">
                {incubator.readyAt > now
                  ? fill(words.timeLeft, { time: formatDuration(incubator.readyAt - now) })
                  : words.readyNow}
              </p>
              <button
                className="button button-small"
                type="button"
                disabled={incubator.readyAt <= now}
                onClick={() =>
                  void send(
                    { kind: 'hatchNow' },
                    fill(words.hatched, { line: nameOf(incubator.line) }),
                    { close: true },
                  )
                }
              >
                {words.hatchNow}
              </button>
            </div>
          </div>
        ) : (
          <p>{words.incubatorEmpty}</p>
        )}
      </section>
    </>
  )
}

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Tiles with the picked one's editor beside them. On the phone the editor sits under the tiles, so
// a pick brings it into view; on the PC it is already there and nothing moves.
function useSplit() {
  const split = useRef<HTMLDivElement>(null)
  const reveal = () =>
    requestAnimationFrame(() =>
      split.current?.lastElementChild?.scrollIntoView({
        block: 'nearest',
        behavior: still() ? 'auto' : 'smooth',
      }),
    )
  return { split, reveal }
}

const affinityOf = (species: string) => world.species[species]?.affinity ?? 'free'

// The collection as a grid; the picked Digimon opens beside it to change its level and size.
function DigimonTab({ state, send }: TabProps) {
  const [adding, setAdding] = useState(false)
  const [picked, setPicked] = useState(state.digimon[0]?.id)
  const { split, reveal } = useSplit()
  const pick = (id: string) => {
    setPicked(id)
    reveal()
  }
  if (adding) return <AddDigimon send={send} onBack={() => setAdding(false)} />
  const current = state.digimon.find(({ id }) => id === picked) ?? state.digimon[0]
  return (
    <>
      <Head title={words.digimonTitle} />
      <div className="admin-split" ref={split}>
        <ul className="admin-mons">
          <li>
            <button
              className="admin-mon admin-mon-add"
              type="button"
              onClick={() => setAdding(true)}
            >
              <ArtIcon name="add" size={40} />
              <b>{words.add}</b>
            </button>
          </li>
          {state.digimon.map((digimon) => (
            <li key={digimon.id}>
              <button
                className="admin-mon"
                type="button"
                data-affinity={affinityOf(digimon.species)}
                aria-pressed={digimon.id === current?.id}
                onClick={() => pick(digimon.id)}
              >
                {digimon.origin ? (
                  <GradeGem grade={digimon.origin.grade} upgrade={digimon.origin.upgrade} />
                ) : null}
                <span className="admin-mon-art">
                  <Portrait species={digimon.species} height={60} />
                </span>
                <b>{nameOf(digimon.species)}</b>
                <small className="numeric">
                  {fill(texts.ui.tamer.level, { level: digimon.level })} ·{' '}
                  {formatSize(digimon.size)}
                </small>
              </button>
            </li>
          ))}
        </ul>
        {current ? (
          <EditDigimon
            key={current.id}
            digimon={current}
            onTeam={state.farm.team.includes(current.id)}
            send={send}
          />
        ) : (
          <p className="admin-empty">{words.noDigimon}</p>
        )}
      </div>
    </>
  )
}

function EditDigimon(props: { digimon: DigimonView; onTeam: boolean; send: Send }) {
  const { digimon, send } = props
  const [level, setLevel] = useState(digimon.level)
  const [size, setSize] = useState(digimon.size)
  const [grade, setGrade] = useState<Grade>(digimon.origin?.grade ?? 'C')
  const [upgrade, setUpgrade] = useState(digimon.origin?.upgrade ?? 0)
  const name = nameOf(digimon.species)
  const affinity = affinityOf(digimon.species)
  const regraded = grade !== digimon.origin?.grade || upgrade !== (digimon.origin?.upgrade ?? 0)
  const same = level === digimon.level && size === digimon.size && !regraded
  return (
    <section className="admin-editor" aria-label={name}>
      <div className="admin-editor-head">
        <span className="admin-editor-art" data-affinity={affinity}>
          <Portrait species={digimon.species} height={80} animate />
        </span>
        <div>
          <h4>{name}</h4>
          <p>{texts.ui.collection.affinity[affinity]}</p>
        </div>
        <RemoveButton
          label={fill(words.removeDigimon, { species: name })}
          confirm={words.removeConfirm}
          cancel={words.cancel}
          disabled={props.onTeam}
          onRemove={() =>
            void send(
              { kind: 'removeDigimon', digimon: digimon.id },
              fill(words.removedDigimon, { species: name }),
            )
          }
        />
      </div>
      <GradePicker grade={grade} onGrade={setGrade} />
      <Stepper
        label={words.upgrade}
        value={upgrade}
        max={MAX_UPGRADE}
        onChange={setUpgrade}
        shown
      />
      <LevelSlider value={level} onChange={setLevel} />
      <SizeSlider value={size} onChange={setSize} range={sizeRange({ grade, upgrade })} />
      <button
        className="button button-primary"
        type="button"
        disabled={same}
        onClick={() =>
          void send(
            {
              kind: 'editDigimon',
              digimon: digimon.id,
              level,
              size,
              ...(regraded ? { origin: { grade, upgrade } } : {}),
            },
            fill(words.savedDigimon, { species: name }),
            { art: <Portrait species={digimon.species} height={40} /> },
          )
        }
      >
        {fill(words.saveDigimon, { species: name })}
      </button>
    </section>
  )
}

const middle = ({ min, max }: { min: number; max: number }) => Math.round((min + max) / 2)

// The species as portraits; the picked one opens beside them, as a Digimon of the collection does,
// to set its grade, upgrade, level and size.
function AddDigimon({ send, onBack }: { send: Send; onBack: () => void }) {
  const [query, setQuery] = useState('')
  const [species, setSpecies] = useState(SPECIES[0] ?? '')
  const [grade, setGrade] = useState<Grade>('C')
  const [upgrade, setUpgrade] = useState(0)
  const [level, setLevel] = useState(1)
  const [size, setSize] = useState(middle(sizeRange({ grade: 'C', upgrade: 0 })))
  const { split, reveal } = useSplit()
  const range = sizeRange({ grade, upgrade })
  const choose = (id: string) => {
    setSpecies(id)
    reveal()
  }
  const pick = (next: { grade?: Grade; upgrade?: number }) => {
    const nextGrade = next.grade ?? grade
    const nextUpgrade = next.upgrade ?? upgrade
    setGrade(nextGrade)
    setUpgrade(nextUpgrade)
    setSize(middle(sizeRange({ grade: nextGrade, upgrade: nextUpgrade })))
  }
  const wanted = query.trim().toLowerCase()
  const found = SPECIES.filter((id) => nameOf(id).toLowerCase().includes(wanted))
  const name = nameOf(species)
  const affinity = affinityOf(species)
  return (
    <>
      <Head
        title={words.addTitle}
        action={<BackButton art="admin" label={words.back} onClick={onBack} />}
      />
      <input
        className="admin-search"
        type="search"
        value={query}
        placeholder={words.search}
        aria-label={words.search}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div className="admin-split" ref={split}>
        {found.length ? (
          <ul className="admin-species">
            {found.map((id) => (
              <li key={id}>
                <button
                  className="admin-species-pick"
                  type="button"
                  data-affinity={affinityOf(id)}
                  aria-pressed={id === species}
                  onClick={() => choose(id)}
                >
                  <span className="admin-mon-art">
                    <Portrait species={id} height={52} />
                  </span>
                  <b>{nameOf(id)}</b>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="admin-empty">{words.noMatch}</p>
        )}
        <section className="admin-editor" aria-label={name}>
          <div className="admin-editor-head">
            <span className="admin-editor-art" data-affinity={affinity}>
              <Portrait species={species} height={80} animate />
            </span>
            <div>
              <h4>{name}</h4>
              <p>{texts.ui.collection.affinity[affinity]}</p>
            </div>
          </div>
          <GradePicker grade={grade} onGrade={(next) => pick({ grade: next })} />
          <Stepper
            label={words.upgrade}
            value={upgrade}
            max={MAX_UPGRADE}
            onChange={(next) => pick({ upgrade: next })}
            shown
          />
          <LevelSlider value={level} onChange={setLevel} />
          <SizeSlider value={size} onChange={setSize} range={range} />
          <button
            className="button button-primary"
            type="button"
            disabled={!species}
            onClick={() =>
              void send(
                { kind: 'addDigimon', species, level, size, grade, upgrade },
                fill(words.added, { species: name }),
                { art: <Portrait species={species} height={40} /> },
              )
            }
          >
            {fill(words.addGo, { species: name })}
          </button>
        </section>
      </div>
    </>
  )
}

function LevelSlider(props: { value: number; onChange: (value: number) => void }) {
  const presets = [1, 25, 50, MAX_DIGIMON_LEVEL].map((value) => ({
    value,
    label: value === MAX_DIGIMON_LEVEL ? words.max : String(value),
  }))
  return (
    <Slider
      label={words.level}
      shown={formatNumber(props.value)}
      value={props.value}
      min={1}
      max={MAX_DIGIMON_LEVEL}
      onChange={props.onChange}
      presets={presets}
    />
  )
}

function SizeSlider(props: {
  value: number
  onChange: (value: number) => void
  range: { min: number; max: number } | null
}) {
  const presets = props.range
    ? [
        { value: props.range.min, label: words.minOfGrade },
        { value: props.range.max, label: words.maxOfGrade },
      ]
    : []
  return (
    <Slider
      label={words.size}
      shown={formatSize(props.value)}
      value={props.value}
      min={50}
      max={200}
      step={0.5}
      onChange={props.onChange}
      presets={presets}
    />
  )
}

function Slider(props: {
  label: string
  shown: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  presets: { value: number; label: string }[]
}) {
  const id = useId()
  return (
    <div className="admin-slider">
      <label htmlFor={id}>
        <span>{props.label}</span>
        <b className="numeric">{props.shown}</b>
      </label>
      <input
        id={id}
        type="range"
        min={props.min}
        max={props.max}
        step={props.step ?? 1}
        value={props.value}
        onChange={(event) => props.onChange(Number(event.target.value))}
      />
      {props.presets.length ? (
        <div className="admin-chips">
          {props.presets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              className="chip"
              aria-pressed={props.value === preset.value}
              onClick={() => props.onChange(preset.value)}
            >
              {preset.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function GradePicker(props: { grade: Grade; onGrade: (grade: Grade) => void }) {
  return (
    <fieldset className="admin-grades" aria-label={words.grade}>
      {GRADES.map((grade) => (
        <button
          key={grade}
          type="button"
          aria-pressed={grade === props.grade}
          aria-label={`${words.grade} ${grade}`}
          onClick={() => props.onGrade(grade)}
        >
          <GradeGem grade={grade} />
        </button>
      ))}
    </fieldset>
  )
}

// `shown` writes the label beside the buttons, for a stepper that stands alone.
function Stepper(props: {
  label: string
  value: number
  min?: number
  max?: number | undefined
  step?: number
  shown?: boolean
  onChange: (value: number) => void
}) {
  const min = props.min ?? 0
  const max = props.max ?? Number.MAX_SAFE_INTEGER
  const step = props.step ?? 1
  const clamp = (value: number) => Math.min(max, Math.max(min, Math.round(value)))
  return (
    <span className="admin-stepper">
      {props.shown ? <span className="admin-stepper-label">{props.label}</span> : null}
      <button
        type="button"
        aria-label={`${words.less}: ${props.label}`}
        disabled={props.value <= min}
        onClick={() => props.onChange(clamp(props.value - step))}
      >
        <Icon name="minus" size={16} />
      </button>
      <input
        type="number"
        inputMode="numeric"
        className="numeric"
        aria-label={props.label}
        value={props.value}
        min={min}
        max={props.max}
        onChange={(event) => props.onChange(clamp(Number(event.target.value) || 0))}
      />
      <button
        type="button"
        aria-label={`${words.more}: ${props.label}`}
        disabled={props.value >= max}
        onClick={() => props.onChange(clamp(props.value + step))}
      >
        <Icon name="plus" size={16} />
      </button>
    </span>
  )
}

// The lines as their painted eggs, each with how many are stored; the picked one opens beside them,
// as a Digimon of the collection does, to spawn more.
function EggsTab({ state, send }: TabProps) {
  const [line, setLine] = useState(LINES[0] ?? '')
  const [grade, setGrade] = useState<Grade>('C')
  const [upgrade, setUpgrade] = useState(0)
  const [count, setCount] = useState(5)
  const { split, reveal } = useSplit()
  const stored = new Map<string, number>()
  for (const egg of state.eggs) stored.set(egg.line, (stored.get(egg.line) ?? 0) + 1)
  const name = nameOf(line)
  const go = count === 1 ? words.spawnGoOne : words.spawnGo
  const done = count === 1 ? words.spawnedOne : words.spawned
  return (
    <>
      <Head
        title={words.spawnTitle}
        action={
          <p className="numeric">
            {fill(words.storedOf, { count: formatNumber(state.eggs.length) })}
          </p>
        }
      />
      <div className="admin-split" ref={split}>
        <ul className="admin-lines admin-egg-lines">
          {LINES.map((each) => {
            const many = stored.get(each)
            return (
              <li key={each}>
                <button
                  className="admin-line"
                  type="button"
                  aria-pressed={each === line}
                  onClick={() => {
                    setLine(each)
                    reveal()
                  }}
                >
                  <LineArt kind="eggs" line={each} size={64} />
                  <b>{nameOf(each)}</b>
                  {many ? (
                    <span className="admin-line-count numeric">×{formatNumber(many)}</span>
                  ) : null}
                </button>
              </li>
            )
          })}
        </ul>
        <section className="admin-editor" aria-label={name}>
          <div className="admin-editor-head">
            <span className="admin-editor-art">
              <LineArt kind="eggs" line={line} size={72} />
            </span>
            <h4>{name}</h4>
          </div>
          <GradePicker grade={grade} onGrade={setGrade} />
          <Stepper
            label={words.upgrade}
            value={upgrade}
            max={MAX_UPGRADE}
            onChange={setUpgrade}
            shown
          />
          <fieldset className="admin-chips" aria-label={words.count}>
            {EGG_COUNTS.map((each) => (
              <button
                key={each}
                type="button"
                className="chip"
                aria-pressed={count === each}
                onClick={() => setCount(each)}
              >
                {each}
              </button>
            ))}
          </fieldset>
          <button
            className="button button-primary"
            type="button"
            onClick={() =>
              void send(
                { kind: 'addEggs', line, grade, upgrade, count },
                fill(done, { count, line: name }),
                {
                  art: (
                    <>
                      <LineArt kind="eggs" line={line} size={36} />
                      <b className="admin-delta numeric">+{count}</b>
                    </>
                  ),
                },
              )
            }
          >
            {fill(go, { count, line: name, grade: gradeName(grade, upgrade) })}
          </button>
        </section>
      </div>
    </>
  )
}

// A change waiting to be saved: the thing itself and how much of it comes or goes.
function Change({ field, value }: { field: Field; value: number }) {
  const delta = value - field.current
  return (
    <li className="admin-change">
      <span className="admin-change-art">{field.art(34)}</span>
      <span>
        <small>{field.name}</small>
        <b className="admin-delta numeric" data-down={delta < 0}>
          {delta < 0 ? '−' : '+'}
          {formatNumber(Math.abs(delta))}
        </b>
      </span>
    </li>
  )
}

function useDrafts(fields: Field[], { send, say, foot }: Pick<TabProps, 'send' | 'say' | 'foot'>) {
  const [drafts, setDrafts] = useState<Record<string, number>>({})
  const [saving, setSaving] = useState(false)
  const draftOf = (field: Field) => drafts[field.key] ?? field.current
  const changed = fields.filter((field) => draftOf(field) !== field.current)
  const shown = changed.slice(0, CHANGES_SHOWN)
  const more =
    changed.length > shown.length
      ? fill(words.changesMore, { count: changed.length - shown.length })
      : null
  const set = (key: string, value: number) => setDrafts((current) => ({ ...current, [key]: value }))
  const undo = () => setDrafts({})
  const save = async () => {
    setSaving(true)
    for (const field of changed) {
      if (!(await send(field.command(draftOf(field))))) {
        setSaving(false)
        return
      }
    }
    setSaving(false)
    setDrafts({})
    say(
      fill(words.saved, { list: changed.map(({ name }) => name).join(', ') }),
      <>
        {shown.map((field) => (
          <span key={field.key} className="admin-change-art">
            {field.art(34)}
          </span>
        ))}
        {more}
      </>,
    )
  }
  const bar =
    changed.length && foot
      ? createPortal(
          <div className="admin-savebar">
            <ul className="admin-changes" aria-label={words.changes}>
              {shown.map((field) => (
                <Change key={field.key} field={field} value={draftOf(field)} />
              ))}
              {more ? <li>{more}</li> : null}
            </ul>
            <span className="admin-savebar-actions">
              <button className="button button-small button-quiet" type="button" onClick={undo}>
                {words.undo}
              </button>
              <button
                className="button button-small button-primary"
                type="button"
                disabled={saving}
                onClick={() => void save()}
              >
                {words.save}
              </button>
            </span>
          </div>,
          foot,
        )
      : null
  return { draftOf, set, changed, bar }
}

function FieldTile(props: {
  field: Field
  value: number
  changed: boolean
  onChange: (value: number) => void
}) {
  const { field } = props
  return (
    <li className="admin-field" data-changed={props.changed}>
      <span className="admin-field-art">{field.art(44)}</span>
      <b>{field.name}</b>
      <Stepper
        label={fill(words.quantityOf, { name: field.name })}
        value={props.value}
        max={field.max}
        onChange={props.onChange}
      />
    </li>
  )
}

// Bits, the inventory and each line's DNA with their counts; changes wait for Save.
function ResourcesTab(props: TabProps) {
  const { state } = props
  const bits: Field = {
    key: 'bits',
    name: words.bits,
    art: (size) => <ArtIcon name="bits" size={size} />,
    current: state.account.bits,
    command: (value) => ({ kind: 'bits', bits: value }),
  }
  const items = itemFields(state)
  const dna = dnaFields(state)
  const drafts = useDrafts([bits, ...items, ...dna], props)
  const bitsNow = drafts.draftOf(bits)
  const tile = (field: Field) => (
    <FieldTile
      key={field.key}
      field={field}
      value={drafts.draftOf(field)}
      changed={drafts.changed.includes(field)}
      onChange={(value) => drafts.set(field.key, value)}
    />
  )
  return (
    <>
      <section className="admin-box" data-changed={bitsNow !== bits.current}>
        <h4>{words.bits}</h4>
        <p className="admin-amount numeric">
          <ArtIcon name="bits" size={32} />
          {formatNumber(bitsNow)}
        </p>
        <div className="admin-chips">
          {BITS_STEPS.map((step) => (
            <button
              key={step}
              type="button"
              className="chip"
              onClick={() => drafts.set(bits.key, bitsNow + step)}
            >
              {fill(words.bitsAdd, { amount: formatNumber(step) })}
            </button>
          ))}
          <button type="button" className="chip" onClick={() => drafts.set(bits.key, 0)}>
            {words.zero}
          </button>
        </div>
      </section>
      <Head title={words.inventoryTitle} />
      <ul className="admin-fields">{items.map(tile)}</ul>
      <Head title={words.dnaTitle} />
      <ul className="admin-fields">{dna.map(tile)}</ul>
      {drafts.bar}
    </>
  )
}

// The account's level, each Tamer's level, the bosses it has beaten and a fresh test account.
function AccountTab(props: TabProps & { api: Api; run: Run }) {
  const { state, send } = props
  const level: Field = {
    key: 'level',
    name: words.accountLevel,
    art: (size) => <ArtIcon name="medal-gold" size={size} />,
    current: state.account.level,
    max: MAX_LEVEL,
    command: (value) => ({ kind: 'accountLevel', level: value }),
  }
  const tamers: Field[] = state.tamers.map((tamer) => ({
    key: `tamer:${tamer.id}`,
    name: texts.tamers[tamer.id] ?? tamer.id,
    art: (size) => <TamerPortrait tamer={tamer.id} height={size} />,
    current: tamer.level,
    max: MAX_LEVEL,
    command: (value) => ({ kind: 'tamerLevel', tamer: tamer.id, level: value }),
  }))
  const drafts = useDrafts([level, ...tamers], props)
  const levelNow = drafts.draftOf(level)
  return (
    <>
      <section className="admin-box admin-strip" data-changed={levelNow !== level.current}>
        <h4>
          <ArtIcon name="medal-gold" size={28} />
          {words.accountLevel}
        </h4>
        <Stepper
          label={words.accountLevel}
          value={levelNow}
          min={1}
          max={MAX_LEVEL}
          onChange={(value) => drafts.set(level.key, value)}
        />
        <div className="admin-chips">
          {LEVEL_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              className="chip"
              aria-pressed={levelNow === preset}
              onClick={() => drafts.set(level.key, preset)}
            >
              {preset}
            </button>
          ))}
        </div>
      </section>
      <Head title={words.tamersTitle} />
      <ul className="admin-tamers">
        {tamers.map((tamer) => (
          <li
            key={tamer.key}
            className="admin-tamer"
            data-active={tamer.key === `tamer:${state.account.activeTamer}`}
            data-changed={drafts.changed.includes(tamer)}
          >
            {tamer.key === `tamer:${state.account.activeTamer}` ? (
              <span className="admin-tamer-active">{words.active}</span>
            ) : null}
            <span className="admin-tamer-art">{tamer.art(72)}</span>
            <b>{tamer.name}</b>
            <Stepper
              label={fill(words.tamerLevelOf, { tamer: tamer.name })}
              value={drafts.draftOf(tamer)}
              min={1}
              max={MAX_LEVEL}
              onChange={(value) => drafts.set(tamer.key, value)}
            />
          </li>
        ))}
      </ul>
      <Head title={words.bossesTitle} />
      <ul className="admin-maps">
        {world.maps
          .filter((map) => map.boss?.length)
          .map((map) => {
            const name = texts.maps[map.id] ?? map.id
            const beaten = state.bosses[map.id] !== undefined
            return (
              <li key={map.id} className="admin-map" data-beaten={beaten} style={ground(map.id)}>
                <span className="admin-map-bosses" aria-hidden="true">
                  {map.boss?.map((boss, index) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: a boss pair may repeat a species
                    <Portrait key={index} species={boss.species} height={84} />
                  ))}
                </span>
                <div className="admin-map-info">
                  <h4>{name}</h4>
                  <button
                    className="button button-small button-quiet"
                    type="button"
                    aria-label={fill(beaten ? words.resetBossOn : words.markDefeatedOn, {
                      map: name,
                    })}
                    onClick={() =>
                      void send(
                        { kind: beaten ? 'resetBoss' : 'defeatBoss', map: map.id },
                        fill(beaten ? words.bossReset : words.markedDefeated, { map: name }),
                      )
                    }
                  >
                    {beaten ? words.resetBoss : words.markDefeated}
                  </button>
                </div>
              </li>
            )
          })}
      </ul>
      <TestAccount api={props.api} run={props.run} />
      {drafts.bar}
    </>
  )
}

function TestAccount(props: { api: Api; run: Run }) {
  const [group, setGroup] = useState(world.starterGroups[0]?.id ?? '')
  const groupTamers = world.starterGroups.find(({ id }) => id === group)?.tamers ?? []
  const [tamer, setTamer] = useState(groupTamers[0] ?? '')
  const create = async () => {
    const created = await props.run(() =>
      props.api.createTestAccount({ starterGroup: group, tamer }),
    )
    // The session cookie now points at the new account; a fresh load starts its game clean.
    if (created) window.location.reload()
  }
  return (
    <section className="admin-box admin-strip">
      <h4>
        <ArtIcon name="add" size={28} />
        {words.testAccount}
      </h4>
      <fieldset className="admin-chips" aria-label={words.group}>
        {world.starterGroups.map((each) => (
          <button
            key={each.id}
            type="button"
            className="chip"
            aria-pressed={each.id === group}
            onClick={() => {
              setGroup(each.id)
              setTamer(each.tamers[0] ?? '')
            }}
          >
            {texts.starterGroups[each.id] ?? each.id}
          </button>
        ))}
      </fieldset>
      <fieldset className="admin-chips" aria-label={words.tamer}>
        {groupTamers.map((each) => (
          <button
            key={each}
            type="button"
            className="chip"
            aria-pressed={each === tamer}
            onClick={() => setTamer(each)}
          >
            {texts.tamers[each] ?? each}
          </button>
        ))}
      </fieldset>
      <button
        className="button button-small admin-strip-go"
        type="button"
        onClick={() => void create()}
      >
        {words.create}
      </button>
    </section>
  )
}
