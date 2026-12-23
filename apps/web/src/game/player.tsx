import { fill, type IconArt, texts, world } from '@dmi/content'
import { BOSS_CYCLE_MS, experienceToNext, hasBossClock, ONLINE_GRACE_MS } from '@dmi/game'
import type { DigimonView, GameState, HuntTotal, InvitedView, PlayerView } from '@dmi/protocol'
import { type FormEvent, type KeyboardEvent, type ReactNode, useCallback, useState } from 'react'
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
  TamerPortrait,
} from '../ui'
import { AccountHero } from './account'
import { dnaFields, type Field, ground, itemFields, nameOf, Tally } from './admin-fields'
import type { Run } from './Game'
import { formatSpan, History, huntCounts } from './history'
import { useLive } from './live'

const words = texts.ui.admin.player
const facts = words.facts

const SECTIONS = ['summary', 'digimon', 'eggs', 'items', 'history'] as const
type Section = (typeof SECTIONS)[number]

const dates = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short' })
const percentOf = (xp: number, level: number) => Math.floor((xp / experienceToNext(level)) * 100)
const levelOf = (level: number) => fill(texts.ui.tamer.level, { level: formatNumber(level) })
const total = (counts: Record<string, number>) =>
  Object.values(counts).reduce((sum, each) => sum + each, 0)

/** A guest as Discord names them: the handle, or the user id until the first sign-in. */
export const handleOf = (entry: InvitedView) =>
  entry.username ? `@${entry.username}` : (entry.discordId ?? '')

/** Who a guest is on Discord, lit once they made their account. */
export function Handle({ entry }: { entry: InvitedView }) {
  return (
    <b
      className={entry.username ? 'allowlist-handle' : 'allowlist-handle numeric'}
      data-joined={entry.account !== null}
    >
      {handleOf(entry)}
    </b>
  )
}

/** Whether the player is in the game now, or how long since their last request. */
export function Presence({ lastSeenAt, now }: { lastSeenAt: number | null; now: number }) {
  if (lastSeenAt === null) return <small className="presence">{words.never}</small>
  const ago = now - lastSeenAt
  const online = ago < ONLINE_GRACE_MS
  return (
    <small className="presence" data-online={online}>
      {online ? words.online : fill(words.seen, { time: formatSpan(ago) })}
    </small>
  )
}

/**
 * A guest's whole account, for the owner of the alpha to look at: only the note on the guest can be
 * changed. It follows the player live, always as their last request left it.
 */
export function PlayerAccount(props: {
  api: Api
  run: Run
  account: string
  guest: InvitedView
  /** Rewrites the note on the guest; false when the server did not take it. */
  onNote: (note: string) => Promise<boolean>
  onBack: () => void
}) {
  const { api, run, account } = props
  const [view, setView] = useState<PlayerView | null>(null)
  const [section, setSection] = useState<Section>('summary')

  const read = useCallback(() => api.player(account), [api, account])
  useLive(run, read, setView)

  const state = view?.state
  return (
    <>
      <div className="player-bar">
        <BackButton art="admin" label={words.back} onClick={props.onBack} />
        {view ? <Presence lastSeenAt={view.lastSeenAt} now={view.state.now} /> : null}
      </div>
      {view && state ? (
        <>
          <AccountHero state={state} />
          <section className="admin-box player-who">
            <div>
              <Handle entry={props.guest} />
              <p className="numeric">
                {fill(facts.since, {
                  group: texts.starterGroups[view.starterGroup] ?? view.starterGroup,
                  date: dates.format(view.createdAt),
                })}
              </p>
            </div>
            <Note guest={props.guest} onSave={props.onNote} />
          </section>
          <fieldset className="admin-chips" aria-label={words.sectionsOf}>
            {SECTIONS.map((each) => (
              <button
                key={each}
                type="button"
                className="chip"
                aria-pressed={each === section}
                onClick={() => setSection(each)}
              >
                {words.sections[each]}
              </button>
            ))}
          </fieldset>
          {section === 'summary' ? <Summary view={view} /> : null}
          {section === 'digimon' ? <Collection state={state} /> : null}
          {section === 'eggs' ? <Eggs state={state} /> : null}
          {section === 'items' ? <Items state={state} /> : null}
          {section === 'history' ? (
            <History api={api} run={run} account={account} now={state.now} />
          ) : null}
        </>
      ) : null}
    </>
  )
}

// What the owner wrote about the guest. The field lies over its own text, which keeps the place at
// the same size read or edited. Enter keeps it, Escape leaves it as it was.
function Note(props: { guest: InvitedView; onSave: (note: string) => Promise<boolean> }) {
  const { note } = props.guest
  const [draft, setDraft] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const label = texts.ui.admin.allowlist
  const who = handleOf(props.guest)
  const text = draft ?? note

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (draft === null || saving) return
    if (draft.trim() !== (note ?? '')) {
      setSaving(true)
      const saved = await props.onSave(draft)
      setSaving(false)
      if (!saved) return
    }
    setDraft(null)
  }
  const onKey = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      event.currentTarget.form?.requestSubmit()
    }
    if (event.key !== 'Escape') return
    // Escape also closes the window; here it only leaves the field.
    event.stopPropagation()
    setDraft(null)
  }
  return (
    <form className="player-note" data-editing={draft !== null} onSubmit={submit}>
      <span className="player-note-text">
        <span data-empty={!text} aria-hidden={draft !== null}>
          {text || label.note}
        </span>
        {draft === null ? null : (
          <textarea
            // biome-ignore lint/a11y/noAutofocus: the click on the pencil asked for this field
            autoFocus
            rows={1}
            value={draft}
            aria-label={fill(label.noteOf, { who })}
            maxLength={60}
            autoComplete="off"
            onFocus={({ target }) =>
              target.setSelectionRange(target.value.length, target.value.length)
            }
            onKeyDown={onKey}
            onChange={(event) => setDraft(event.target.value.replace(/\s*\n\s*/g, ' '))}
          />
        )}
      </span>
      <span className="player-note-keys">
        {draft === null ? (
          <button
            key="edit"
            className="button button-small button-quiet"
            type="button"
            aria-label={fill(label.editNote, { who })}
            onClick={() => setDraft(note ?? '')}
          >
            <ArtIcon name="edit" size={22} />
          </button>
        ) : (
          <>
            <button
              className="button button-small button-primary"
              type="submit"
              disabled={saving}
              aria-label={texts.ui.admin.save}
            >
              <ArtIcon name="check" size={22} />
            </button>
            <button
              className="button button-small button-quiet"
              type="button"
              aria-label={texts.ui.admin.cancel}
              onClick={() => setDraft(null)}
            >
              <Icon name="close" size={18} />
            </button>
          </>
        )}
      </span>
    </form>
  )
}

interface Stat {
  art: IconArt
  label: string
  value: string
}

function Stats({ stats }: { stats: Stat[] }) {
  return (
    <ul className="account-stats player-stats">
      {stats.map((stat) => (
        <li key={stat.label}>
          <ArtIcon name={stat.art} size={32} />
          <strong className="numeric">{stat.value}</strong>
          <span>{stat.label}</span>
        </li>
      ))}
    </ul>
  )
}

function Summary({ view }: { view: PlayerView }) {
  const { state } = view
  const { account, farm, offline } = state
  const team = farm.team.flatMap((id) => state.digimon.filter((each) => each.id === id))
  const milestones =
    state.milestones.account.length + Object.values(state.milestones.tamers).flat().length
  return (
    <>
      <div className="admin-pair">
        <section className="admin-box player-about">
          <Stats
            stats={[
              { art: 'bits', label: facts.bits, value: formatNumber(account.bits) },
              { art: 'medal-gold', label: facts.milestones, value: formatNumber(milestones) },
              {
                art: 'potion',
                label: facts.potion,
                value: account.autoPotion ? `${account.potionThreshold}%` : facts.off,
              },
            ]}
          />
          <div className="player-quota">
            <h4>
              <ArtIcon name="quota" size={28} />
              {texts.ui.admin.quotaTitle}
            </h4>
            <Bar
              value={offline.usedMs}
              max={offline.quotaMs}
              tone="energy"
              label={texts.ui.admin.quotaTitle}
            />
            <p className="admin-quota numeric">
              <span>
                {fill(texts.ui.admin.quotaUsed, { used: formatDuration(offline.usedMs) })}
              </span>
              <span>
                {fill(texts.ui.admin.quotaOf, { quota: formatDuration(offline.quotaMs) })}
              </span>
            </p>
          </div>
        </section>
        <Place state={state} />
      </div>
      <h4 className="sheet-label">{texts.ui.team.title}</h4>
      {team.length ? <Mons digimon={team} /> : <p className="admin-empty">{words.noTeam}</p>}
      <h4 className="sheet-label">{texts.ui.admin.tamersTitle}</h4>
      <ul className="admin-tamers">
        {state.tamers.map((tamer) => (
          <li key={tamer.id} className="admin-tamer" data-active={tamer.id === account.activeTamer}>
            {tamer.id === account.activeTamer ? (
              <span className="admin-tamer-active">{texts.ui.admin.active}</span>
            ) : null}
            <span className="admin-tamer-art">
              <TamerPortrait tamer={tamer.id} height={72} />
            </span>
            <b>{texts.tamers[tamer.id] ?? tamer.id}</b>
            <small className="numeric">
              {levelOf(tamer.level)} ·{' '}
              {fill(words.xp, { percent: percentOf(tamer.xp, tamer.level) })}
            </small>
          </li>
        ))}
      </ul>
      <h4 className="sheet-label">{texts.ui.admin.bossesTitle}</h4>
      <ul className="admin-maps player-maps">
        {world.maps
          .filter((map) => map.boss?.length)
          .map((map) => {
            const at = state.bosses[map.id]
            return (
              <Ground
                key={map.id}
                map={map.id}
                bosses={map.boss}
                title={texts.maps[map.id] ?? map.id}
                look={at === undefined ? 'untouched' : 'beaten'}
              >
                {at === undefined ? null : (
                  <p className="admin-map-state">
                    {fill(facts.ago, { time: formatSpan(state.now - at) })}
                  </p>
                )}
              </Ground>
            )
          })}
      </ul>
      <Altars state={state} totals={view.hunts} />
    </>
  )
}

// The map the farm is on, or was last, with its boss bar and what it gave since the team got there.
function Place({ state }: { state: GameState }) {
  const { farm, hunt } = state
  const { earnings } = farm
  const map = world.maps.find(({ id }) => id === farm.map)
  const resting = farm.status === 'farming' ? null : facts.hub
  const elsewhere = hunt?.status === 'hunting' ? (texts.hunts[hunt.hunt] ?? hunt.hunt) : resting
  return (
    <section className="admin-map player-place" style={ground(farm.map)}>
      <Bosses bosses={map?.boss} />
      <div className="admin-map-info">
        <div className="admin-boss-head">
          <h4>{texts.maps[farm.map] ?? farm.map}</h4>
          {elsewhere ? <p className="admin-map-state">{elsewhere}</p> : null}
        </div>
        {map && hasBossClock(map) ? (
          <Bar
            value={farm.bossClocks[farm.map] ?? 0}
            max={BOSS_CYCLE_MS}
            tone="progress"
            label={facts.bossBar}
          />
        ) : null}
        <Stats
          stats={[
            { art: 'fan', label: facts.victories, value: formatNumber(earnings.victories) },
            { art: 'boss', label: facts.bosses, value: formatNumber(earnings.bossVictories) },
            { art: 'bits', label: facts.bits, value: formatNumber(earnings.bits) },
            { art: 'data', label: facts.dna, value: formatNumber(total(earnings.dna)) },
            { art: 'ticket', label: facts.tickets, value: formatNumber(earnings.tickets) },
            { art: 'egg', label: facts.bossEggs, value: formatNumber(earnings.eggs) },
          ]}
        />
      </div>
    </section>
  )
}

function Bosses({ bosses }: { bosses?: readonly { species: string }[] | null | undefined }) {
  return (
    <span className="admin-map-bosses" aria-hidden="true">
      {bosses?.map((boss, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: a boss pair may repeat a species
        <Portrait key={index} species={boss.species} height={84} />
      ))}
    </span>
  )
}

// Who is fought in a place, over its ground: rimmed in gold once beaten, dim while never tried.
function Ground(props: {
  map: string
  bosses: readonly { species: string }[] | null | undefined
  title: string
  look: 'untouched' | 'beaten' | 'live'
  children?: ReactNode
}) {
  return (
    <li
      className="admin-map"
      data-beaten={props.look === 'beaten'}
      data-look={props.look}
      style={ground(props.map)}
    >
      <Bosses bosses={props.bosses} />
      <div className="admin-map-info">
        <h4>
          {props.look === 'live' ? <span className="live-dot" aria-hidden="true" /> : null}
          {props.title}
        </h4>
        {props.children}
      </div>
    </li>
  )
}

// Every Altar with how many times the player finished it and what it paid them in all; the one
// they are in now shows how far it goes.
function Altars({ state, totals }: { state: GameState; totals: HuntTotal[] }) {
  const { hunt } = state
  return (
    <>
      <h4 className="sheet-label">{texts.ui.huntsScreen.title}</h4>
      <ul className="admin-maps player-maps">
        {world.hunts.map((each) => {
          const done = totals.find((total) => total.hunt === each.id)
          const now = hunt?.status === 'hunting' && hunt.hunt === each.id ? hunt : null
          return (
            <Ground
              key={each.id}
              map="cave"
              bosses={each.boss}
              title={texts.hunts[each.id] ?? each.id}
              look={now ? 'live' : done ? 'beaten' : 'untouched'}
            >
              {now ? (
                <p className="admin-map-state numeric">
                  {now.target === null
                    ? fill(facts.streak, { count: formatNumber(now.victories) })
                    : fill(facts.progress, {
                        count: formatNumber(now.victories),
                        target: formatNumber(now.target),
                      })}
                </p>
              ) : null}
              {done ? (
                <>
                  <p className="player-runs numeric">
                    {done.runs === 1
                      ? facts.runsOne
                      : fill(facts.runs, { count: formatNumber(done.runs) })}
                  </p>
                  <Tally counts={huntCounts(done, 24)} />
                </>
              ) : null}
            </Ground>
          )
        })}
      </ul>
    </>
  )
}

// The tiles of the panel's own collection, without the button: here they are only read.
function Mons({ digimon, team = [] }: { digimon: DigimonView[]; team?: string[] }) {
  return (
    <ul className="admin-mons player-mons">
      {digimon.map((each) => (
        <li
          key={each.id}
          className="admin-mon"
          data-affinity={world.species[each.species]?.affinity ?? 'free'}
        >
          {team.includes(each.id) ? (
            <span className="admin-tamer-active">{texts.ui.team.title}</span>
          ) : null}
          {each.origin ? (
            <GradeGem grade={each.origin.grade} upgrade={each.origin.upgrade} />
          ) : null}
          <span className="admin-mon-art">
            <Portrait species={each.species} height={60} />
          </span>
          <b>
            {nameOf(each.species)}
            {each.favorite ? (
              <span className="player-star" role="img" aria-label={texts.ui.collection.favorite}>
                {' '}
                ★
              </span>
            ) : null}
          </b>
          <small className="numeric">
            {levelOf(each.level)} · {formatSize(each.size)}
          </small>
          <small className="numeric">
            {fill(words.hp, { hp: formatNumber(each.hp), max: formatNumber(each.maxHp) })}
          </small>
          <small className="numeric">
            {each.reserve
              ? fill(words.reserve, { count: formatNumber(each.reserve) })
              : fill(words.xp, { percent: percentOf(each.xp, each.level) })}
          </small>
        </li>
      ))}
    </ul>
  )
}

function Collection({ state }: { state: GameState }) {
  const { team } = state.farm
  const rank = (each: DigimonView) => (team.includes(each.id) ? 0 : 1)
  const digimon = [...state.digimon].sort((a, b) => rank(a) - rank(b) || b.level - a.level)
  return <Mons digimon={digimon} team={team} />
}

interface Pile {
  line: string
  grade: string
  upgrade: number
  count: number
}

// Equal eggs as one tile with how many there are.
function pile(eggs: readonly { line: string; grade: string; upgrade?: number }[]): Pile[] {
  const piles = new Map<string, Pile>()
  for (const { line, grade, upgrade = 0 } of eggs) {
    const key = `${line} ${grade} ${upgrade}`
    const known = piles.get(key)
    if (known) known.count += 1
    else piles.set(key, { line, grade, upgrade, count: 1 })
  }
  return [...piles.values()].sort((a, b) => nameOf(a.line).localeCompare(nameOf(b.line)))
}

function Piles(props: { title: string; eggs: Pile[] }) {
  return (
    <>
      <h4 className="sheet-label">{props.title}</h4>
      {props.eggs.length ? (
        <ul className="admin-lines player-eggs">
          {props.eggs.map((egg) => (
            <li key={`${egg.line} ${egg.grade} ${egg.upgrade}`} className="admin-line">
              <LineArt kind="eggs" line={egg.line} size={56} />
              <b>{nameOf(egg.line)}</b>
              <GradeGem grade={egg.grade} upgrade={egg.upgrade} />
              <small className="numeric">×{formatNumber(egg.count)}</small>
            </li>
          ))}
        </ul>
      ) : (
        <p className="admin-empty">{texts.ui.eggs.none}</p>
      )}
    </>
  )
}

function Eggs({ state }: { state: GameState }) {
  const { incubator, now } = state
  return (
    <>
      <section className="admin-box">
        <h4>{texts.ui.admin.incubatorTitle}</h4>
        {incubator ? (
          <div className="admin-incubator">
            <span className="admin-incubator-egg">
              <LineArt kind="eggs" line={incubator.line} size={68} />
            </span>
            <div>
              <b>{nameOf(incubator.line)}</b>
              <GradeGem grade={incubator.grade} upgrade={incubator.upgrade} />
              <p className="numeric">
                {incubator.readyAt > now
                  ? fill(texts.ui.admin.timeLeft, { time: formatDuration(incubator.readyAt - now) })
                  : texts.ui.admin.readyNow}
              </p>
            </div>
          </div>
        ) : (
          <p>{texts.ui.admin.incubatorEmpty}</p>
        )}
      </section>
      <Piles title={texts.ui.admin.storedTitle} eggs={pile(state.eggs)} />
      {state.bossEggs.length ? (
        <Piles title={words.bossEggsTitle} eggs={pile(state.bossEggs)} />
      ) : null}
    </>
  )
}

function Amounts({ fields }: { fields: Field[] }) {
  return (
    <ul className="admin-fields">
      {fields.map((field) => (
        <li key={field.key} className="admin-field">
          <span className="admin-field-art">{field.art(44)}</span>
          <span className="player-amount">
            <b>{field.name}</b>
            <strong className="numeric">{formatNumber(field.current)}</strong>
          </span>
        </li>
      ))}
    </ul>
  )
}

function Items({ state }: { state: GameState }) {
  const dna = dnaFields(state).filter(({ current }) => current > 0)
  return (
    <>
      <Amounts fields={itemFields(state)} />
      <h4 className="sheet-label">{texts.ui.admin.dnaTitle}</h4>
      {dna.length ? <Amounts fields={dna} /> : <p className="admin-empty">{words.noDna}</p>}
    </>
  )
}
