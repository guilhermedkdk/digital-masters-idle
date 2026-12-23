import { fill, type IconArt, texts } from '@dmi/content'
import type { AccountEvent, ActivityEntry } from '@dmi/protocol'
import { useCallback, useState } from 'react'
import type { Api } from '../api'
import { ArtIcon, formatNumber } from '../ui'
import { nameOf } from './admin-fields'
import type { Run } from './Game'
import { useLive } from './live'

const words = texts.ui.admin.player
const lines = words.history

const DAY = 86_400_000
const dayOf = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long' })
const timeOf = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' })

const mapName = (id: string) => texts.maps[id] ?? id
const huntName = (id: string) => texts.hunts[id] ?? id
const tamerName = (id: string) => texts.tamers[id] ?? id
const eggName = (egg: { line: string; grade: string; upgrade?: number }) =>
  fill(lines.egg, {
    line: nameOf(egg.line),
    grade: egg.upgrade ? `${egg.grade}+${egg.upgrade}` : egg.grade,
  })

/** A stretch of time in one unit: "3 dias", "5 h", "12 min". */
export function formatSpan(ms: number): string {
  const minutes = Math.floor(ms / 60_000)
  if (minutes < 1) return words.now
  if (minutes < 60) return fill(texts.ui.admin.minutes, { count: minutes })
  const hours = Math.floor(minutes / 60)
  if (hours < 48) return fill(texts.ui.admin.hours, { count: hours })
  return fill(words.days, { count: formatNumber(Math.floor(hours / 24)) })
}

interface Line {
  art: IconArt
  text: string
  detail?: string
}

function lineOf(event: AccountEvent): Line {
  switch (event.kind) {
    case 'battles':
      return {
        art: 'maps',
        text: fill(lines.battles, {
          map: mapName(event.map),
          count: formatNumber(event.victories),
        }),
        detail: [
          ...Object.entries(event.beaten)
            .sort(([, a], [, b]) => b - a)
            .map(([species, count]) => `${nameOf(species)}\u00a0×${formatNumber(count)}`),
          ...(event.defeats ? [fill(lines.defeats, { count: formatNumber(event.defeats) })] : []),
        ].join(' · '),
      }
    case 'boss':
      return {
        art: 'boss',
        text: fill(event.won ? lines.bossWon : lines.bossLost, { map: mapName(event.map) }),
        detail: [
          ...(event.tickets ? [fill(lines.tickets, { count: event.tickets })] : []),
          ...event.eggs.map(eggName),
        ].join(' · '),
      }
    case 'returned':
      return { art: 'log', text: fill(lines.returned, { time: formatSpan(event.awayMs) }) }
    case 'map':
      return { art: 'maps', text: fill(lines.map, { map: mapName(event.map) }) }
    case 'hub':
      return { art: 'session', text: lines.hub }
    case 'huntStarted':
      return {
        art: 'hunts',
        text: fill(lines.huntStarted, { hunt: huntName(event.hunt) }),
        detail:
          event.target === null
            ? lines.huntAll
            : fill(lines.huntTarget, { count: formatNumber(event.target) }),
      }
    case 'huntEnded':
      return {
        art: 'hunts',
        text: `${huntName(event.hunt)}: ${lines.huntResults[event.result].toLowerCase()}`,
        detail: fill(lines.huntPaid, {
          victories: formatNumber(event.victories),
          chips: formatNumber(event.chips),
          protections: formatNumber(event.protections),
        }),
      }
    case 'team':
      return {
        art: 'team',
        text: fill(lines.team, { species: event.species.map(nameOf).join(', ') }),
      }
    case 'tamer':
      return { art: 'tamers', text: fill(lines.tamer, { tamer: tamerName(event.tamer) }) }
    case 'bought':
      return {
        art: 'potion',
        text: fill(lines.bought, {
          potion: texts.ui.potions.names[event.potion],
          count: formatNumber(event.quantity),
        }),
      }
    case 'eggMade':
      return { art: 'egg', text: fill(lines.eggMade, { egg: eggName(event) }) }
    case 'energyMade':
      return {
        art: 'data',
        text: fill(lines.energyMade, {
          line: nameOf(event.line),
          count: formatNumber(event.quantity),
        }),
      }
    case 'upgraded':
      return { art: 'egg', text: fill(lines.upgraded[event.outcome], { egg: eggName(event) }) }
    case 'recycled':
      return {
        art: 'trash',
        text: fill(lines.recycled, { count: formatNumber(event.eggs) }),
        detail: fill(lines.energy, { count: formatNumber(event.energy) }),
      }
    case 'incubated':
      return { art: 'eggs', text: fill(lines.incubated, { egg: eggName(event) }) }
    case 'hatched':
      return { art: 'eggs', text: fill(lines.hatched, { species: nameOf(event.species) }) }
    case 'evolved':
      return {
        art: 'collection',
        text: fill(lines.evolved, { from: nameOf(event.from), to: nameOf(event.to) }),
      }
    case 'fused':
      return {
        art: 'collection',
        text: fill(lines.fused, {
          first: nameOf(event.parents[0]),
          second: nameOf(event.parents[1]),
          into: nameOf(event.into),
        }),
      }
    case 'bossEggs':
      return { art: 'egg', text: fill(lines.bossEggs, { count: formatNumber(event.eggs) }) }
    case 'milestone':
      return {
        art: 'medal-gold',
        text:
          event.track === 'account'
            ? fill(lines.accountMilestone, { level: event.level })
            : fill(lines.tamerMilestone, { level: event.level, tamer: tamerName(event.track) }),
      }
    default: {
      // A line a newer server writes, on a page still open from before it.
      const unknown: never = event
      return { art: 'log', text: String((unknown as { kind: string }).kind) }
    }
  }
}

const dayStart = (at: number) => new Date(at).setHours(0, 0, 0, 0)

function dayName(day: number, today: number): string {
  if (day === today) return lines.today
  // Half a day of slack keeps "yesterday" right across a clock change.
  if (today - day < 1.5 * DAY) return lines.yesterday
  return dayOf.format(day)
}

type Shown = { entries: ActivityEntry[]; older: number | null }

// The newest page over what is already shown, keeping the older pages the owner opened. With no
// entry in common there is a gap between the two, so the older ones are asked for again.
function withLatest(shown: Shown | null, latest: Shown): Shown {
  if (!shown) return latest
  const ids = new Set(latest.entries.map(({ id }) => id))
  const rest = shown.entries.filter(({ id }) => !ids.has(id))
  if (rest.length === 0 || rest.length === shown.entries.length) return latest
  return { entries: [...latest.entries, ...rest], older: shown.older }
}

const timesOf = ({ at, event }: ActivityEntry) =>
  event.kind === 'battles'
    ? `${timeOf.format(event.from)} – ${timeOf.format(at)}`
    : timeOf.format(at)

/** What the account did lately, newest first and by day; the top is live, the past comes in pages. */
export function History(props: { api: Api; run: Run; account: string; now: number }) {
  const { api, run, account } = props
  const [shown, setShown] = useState<Shown | null>(null)
  const [loading, setLoading] = useState(false)

  const read = useCallback(() => api.playerActivity(account), [api, account])
  useLive(run, read, (latest) => setShown((current) => withLatest(current, latest)))

  async function more(before: number) {
    setLoading(true)
    const page = await run(() => api.playerActivity(account, before))
    setLoading(false)
    if (!page) return
    setShown((current) =>
      current?.older === before
        ? { entries: [...current.entries, ...page.entries], older: page.older }
        : current,
    )
  }

  if (!shown) return null
  const { entries, older } = shown
  if (entries.length === 0) return <p className="admin-empty">{lines.empty}</p>
  const today = dayStart(props.now)
  const days: { day: number; entries: ActivityEntry[] }[] = []
  for (const entry of entries) {
    const day = dayStart(entry.at)
    const last = days.at(-1)
    if (last?.day === day) last.entries.push(entry)
    else days.push({ day, entries: [entry] })
  }
  return (
    <>
      {days.map((group) => (
        <section key={group.entries[0]?.id} className="player-day">
          <h4 className="sheet-label">{dayName(group.day, today)}</h4>
          <ol>
            {group.entries.map((entry) => {
              const line = lineOf(entry.event)
              return (
                <li key={entry.id}>
                  <ArtIcon name={line.art} size={28} />
                  <span className="player-event">
                    <b>{line.text}</b>
                    {line.detail ? <small>{line.detail}</small> : null}
                  </span>
                  <time className="numeric" dateTime={new Date(entry.at).toISOString()}>
                    {timesOf(entry)}
                  </time>
                </li>
              )
            })}
          </ol>
        </section>
      ))}
      {older === null ? null : (
        <button
          className="button button-small player-more"
          type="button"
          disabled={loading}
          onClick={() => void more(older)}
        >
          {lines.older}
        </button>
      )}
    </>
  )
}
