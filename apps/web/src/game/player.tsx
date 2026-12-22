import { fill, texts, world } from '@dmi/content'
import { BOSS_CYCLE_MS, experienceToNext, ONLINE_GRACE_MS } from '@dmi/game'
import type { DigimonView, GameState, InvitedView, PlayerView } from '@dmi/protocol'
import { Fragment, type ReactNode, useCallback, useState } from 'react'
import type { Api } from '../api'
import {
  BackButton,
  formatDuration,
  formatNumber,
  formatSize,
  GradeGem,
  LineArt,
  Portrait,
  TamerPortrait,
} from '../ui'
import { AccountHero } from './account'
import { dnaFields, type Field, itemFields, nameOf } from './admin-fields'
import type { Run } from './Game'
import { formatSpan, History } from './history'
import { useLive } from './live'

const words = texts.ui.admin.player
const facts = words.facts

const SECTIONS = ['summary', 'digimon', 'eggs', 'items', 'history'] as const
type Section = (typeof SECTIONS)[number]

const dates = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' })
const percentOf = (xp: number, level: number) => Math.floor((xp / experienceToNext(level)) * 100)
const levelOf = (level: number) => fill(texts.ui.tamer.level, { level: formatNumber(level) })
const total = (counts: Record<string, number>) =>
  Object.values(counts).reduce((sum, each) => sum + each, 0)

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
 * A guest's whole account, for the owner of the alpha to look at: nothing here changes it. It
 * follows the player live, always as their last request left it.
 */
export function PlayerAccount(props: {
  api: Api
  run: Run
  account: string
  guest: InvitedView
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
          {section === 'summary' ? <Summary view={view} guest={props.guest} /> : null}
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

type Fact = [name: string, value: ReactNode]

function Facts(props: { title: string; rows: Fact[] }) {
  return (
    <section className="admin-box player-facts">
      <h4>{props.title}</h4>
      <dl>
        {props.rows.map(([name, value]) => (
          <Fragment key={name}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </Fragment>
        ))}
      </dl>
    </section>
  )
}

function placeOf({ farm, hunt }: GameState): string {
  if (hunt?.status === 'hunting') return texts.hunts[hunt.hunt] ?? hunt.hunt
  return farm.status === 'farming' ? (texts.maps[farm.map] ?? farm.map) : facts.hub
}

function Summary({ view, guest }: { view: PlayerView; guest: InvitedView }) {
  const { state } = view
  const { account, farm, hunt, offline } = state
  const team = farm.team.flatMap((id) => state.digimon.filter((each) => each.id === id))
  const { earnings } = farm
  const milestones =
    state.milestones.account.length + Object.values(state.milestones.tamers).flat().length
  const bossBar = Math.min(1, (farm.bossClocks[farm.map] ?? 0) / BOSS_CYCLE_MS)
  const bosses = world.maps.filter((map) => map.boss?.length)
  return (
    <>
      <div className="admin-pair">
        <Facts
          title={facts.account}
          rows={[
            [facts.now, placeOf(state)],
            [facts.bits, formatNumber(account.bits)],
            [facts.discord, guest.username ? `@${guest.username}` : guest.discordId],
            ...(guest.note ? [[facts.note, guest.note] satisfies Fact] : []),
            [facts.created, dates.format(view.createdAt)],
            [facts.group, texts.starterGroups[view.starterGroup] ?? view.starterGroup],
            [
              facts.potion,
              account.autoPotion
                ? fill(facts.potionAt, { value: account.potionThreshold })
                : facts.off,
            ],
            [facts.milestones, formatNumber(milestones)],
          ]}
        />
        <Facts
          title={texts.maps[farm.map] ?? farm.map}
          rows={[
            [facts.victories, formatNumber(earnings.victories)],
            [facts.bosses, formatNumber(earnings.bossVictories)],
            [facts.bits, formatNumber(earnings.bits)],
            [facts.dna, formatNumber(total(earnings.dna))],
            [facts.tickets, formatNumber(earnings.tickets)],
            [facts.bossEggs, formatNumber(earnings.eggs)],
            [facts.bossBar, `${Math.floor(bossBar * 100)}%`],
            [
              facts.offline,
              `${formatDuration(offline.usedMs)} / ${formatDuration(offline.quotaMs)}`,
            ],
          ]}
        />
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
      <div className="admin-pair">
        <Facts
          title={texts.ui.admin.bossesTitle}
          rows={bosses.map((map): Fact => {
            const at = state.bosses[map.id]
            return [texts.maps[map.id] ?? map.id, at === undefined ? facts.no : dates.format(at)]
          })}
        />
        {hunt ? (
          <Facts
            title={texts.hunts[hunt.hunt] ?? hunt.hunt}
            rows={[
              [facts.started, dates.format(hunt.startedAt)],
              [
                facts.result,
                hunt.report ? words.history.huntResults[hunt.report.result] : facts.running,
              ],
              [facts.victories, formatNumber(hunt.victories)],
              [facts.chips, formatNumber(hunt.rewards.chips)],
              [texts.ui.resources.protections, formatNumber(hunt.rewards.protections)],
            ]}
          />
        ) : null}
      </div>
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
              <span className="player-star" title={texts.ui.collection.favorite}>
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
          <span className="admin-field-art">{field.art}</span>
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
