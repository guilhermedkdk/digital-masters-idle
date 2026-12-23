import { fill, type IconArt, texts } from '@dmi/content'
import type { AccountEvent, ActivityEntry } from '@dmi/protocol'
import { type ReactNode, useCallback, useState } from 'react'
import type { Api } from '../api'
import { ArtIcon, formatNumber, GradeGem, LineArt, Portrait, TamerPortrait } from '../ui'
import { type Count, ground, nameOf, Tally } from './admin-fields'
import type { Run } from './Game'
import { useLive } from './live'
import { POTION_ICONS } from './panels'

const words = texts.ui.admin.player
const lines = words.history

const DAY = 86_400_000
const dayOf = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long' })
const timeOf = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' })

const mapName = (id: string) => texts.maps[id] ?? id
const huntName = (id: string) => texts.hunts[id] ?? id
const tamerName = (id: string) => texts.tamers[id] ?? id
const eggName = (line: string) => fill(lines.egg, { line: nameOf(line) })

/** A stretch of time in one unit: "3 dias", "5 h", "12 min". */
export function formatSpan(ms: number): string {
  const minutes = Math.floor(ms / 60_000)
  if (minutes < 1) return words.now
  if (minutes < 60) return fill(texts.ui.admin.minutes, { count: minutes })
  const hours = Math.floor(minutes / 60)
  if (hours < 48) return fill(texts.ui.admin.hours, { count: hours })
  return fill(words.days, { count: formatNumber(Math.floor(hours / 24)) })
}

/** What a Hunt paid, by its art. */
export function huntCounts(
  paid: { victories: number; chips: number; protections: number },
  size: number,
): Count[] {
  const count = (art: IconArt, label: string, many: number): Count => ({
    key: art,
    art: <ArtIcon name={art} size={size} />,
    label,
    count: many,
  })
  return [
    count('fan', words.facts.victories, paid.victories),
    count('items', words.facts.chips, paid.chips),
    count('protection', texts.ui.resources.protections, paid.protections),
  ]
}

interface Line {
  /** What it happened to, in a box of `ART` px. */
  art: ReactNode
  text: string
  grade?: { grade: string; upgrade?: number }
  /** What came of it, drawn. */
  more?: ReactNode
}

const ART = 44
const icon = (name: IconArt) => <ArtIcon name={name} size={34} />
const mon = (species: string) => <Portrait species={species} height={ART} />
const egg = (line: string) => <LineArt kind="eggs" line={line} size={40} />
const place = (map: string) => <span className="player-thumb" style={ground(map)} />

function lineOf(event: AccountEvent): Line {
  switch (event.kind) {
    case 'battles':
      return {
        art: place(event.map),
        text: fill(event.victories === 1 ? lines.battlesOne : lines.battles, {
          map: mapName(event.map),
          count: formatNumber(event.victories),
        }),
        more: (
          <span className="player-loot">
            <Tally
              counts={Object.entries(event.beaten)
                .sort(([, a], [, b]) => b - a)
                .map(([species, count]) => ({
                  key: species,
                  art: <Portrait species={species} height={30} />,
                  label: nameOf(species),
                  count,
                }))}
            />
            {event.defeats ? (
              <small>{fill(lines.defeats, { count: formatNumber(event.defeats) })}</small>
            ) : null}
          </span>
        ),
      }
    case 'boss':
      return {
        art: icon('boss'),
        text: fill(event.won ? lines.bossWon : lines.bossLost, { map: mapName(event.map) }),
        more:
          event.tickets || event.eggs.length ? (
            <span className="player-loot">
              {event.tickets ? (
                <Tally
                  counts={[
                    {
                      key: 'ticket',
                      art: <ArtIcon name="ticket" size={26} />,
                      label: words.facts.tickets,
                      count: event.tickets,
                    },
                  ]}
                />
              ) : null}
              {event.eggs.map((each, index) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: two eggs may be the same
                <span key={index}>
                  <LineArt kind="eggs" line={each.line} size={28} />
                  <span className="visually-hidden">{eggName(each.line)}</span>
                  <GradeGem grade={each.grade} />
                </span>
              ))}
            </span>
          ) : null,
      }
    case 'returned':
      return { art: icon('log'), text: fill(lines.returned, { time: formatSpan(event.awayMs) }) }
    case 'map':
      return { art: place(event.map), text: fill(lines.map, { map: mapName(event.map) }) }
    case 'hub':
      return { art: icon('session'), text: lines.hub }
    case 'huntStarted':
      return {
        art: icon('hunts'),
        text: fill(lines.huntStarted, { hunt: huntName(event.hunt) }),
        more: (
          <small>
            {event.target === null
              ? lines.huntAll
              : fill(lines.huntTarget, { count: formatNumber(event.target) })}
          </small>
        ),
      }
    case 'huntEnded':
      return {
        art: icon('hunts'),
        text: `${huntName(event.hunt)}: ${lines.huntResults[event.result].toLowerCase()}`,
        more: <Tally counts={huntCounts(event, 24)} />,
      }
    case 'team':
      return {
        art: icon('team'),
        text: lines.team,
        more: (
          <span className="player-loot">
            {event.species.map((species, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: a team may hold two of one species
              <span key={index}>
                <Portrait species={species} height={36} />
                <span className="visually-hidden">{nameOf(species)}</span>
              </span>
            ))}
          </span>
        ),
      }
    case 'tamer':
      return {
        art: <TamerPortrait tamer={event.tamer} height={ART} />,
        text: fill(lines.tamer, { tamer: tamerName(event.tamer) }),
      }
    case 'bought':
      return {
        art: icon(POTION_ICONS[event.potion]),
        text: fill(lines.bought, {
          potion: texts.ui.potions.names[event.potion],
          count: formatNumber(event.quantity),
        }),
      }
    case 'eggMade':
      return {
        art: egg(event.line),
        text: fill(lines.eggMade, { egg: eggName(event.line) }),
        grade: event,
      }
    case 'energyMade':
      return {
        art: <LineArt kind="dna" line={event.line} size={40} />,
        text: fill(lines.energyMade, {
          line: nameOf(event.line),
          count: formatNumber(event.quantity),
        }),
      }
    case 'upgraded':
      return {
        art: egg(event.line),
        text: fill(lines.upgraded[event.outcome], { egg: eggName(event.line) }),
        grade: event,
      }
    case 'recycled':
      return {
        art: icon('trash'),
        text: fill(lines.recycled, { count: formatNumber(event.eggs) }),
        more: <small>{fill(lines.energy, { count: formatNumber(event.energy) })}</small>,
      }
    case 'incubated':
      return {
        art: egg(event.line),
        text: fill(lines.incubated, { egg: eggName(event.line) }),
        grade: event,
      }
    case 'hatched':
      return {
        art: mon(event.species),
        text: fill(lines.hatched, { species: nameOf(event.species) }),
      }
    case 'evolved':
      return {
        art: mon(event.to),
        text: fill(lines.evolved, { from: nameOf(event.from), to: nameOf(event.to) }),
      }
    case 'fused':
      return {
        art: mon(event.into),
        text: fill(lines.fused, {
          first: nameOf(event.parents[0]),
          second: nameOf(event.parents[1]),
          into: nameOf(event.into),
        }),
      }
    case 'released':
      return {
        art: mon(event.species),
        text: fill(lines.released, { species: nameOf(event.species) }),
        more: <small>{fill(lines.releasedBits, { count: formatNumber(event.bits) })}</small>,
      }
    case 'bossEggs':
      return { art: icon('egg'), text: fill(lines.bossEggs, { count: formatNumber(event.eggs) }) }
    case 'milestone':
      return {
        art: icon('medal-gold'),
        text:
          event.track === 'account'
            ? fill(lines.accountMilestone, { level: event.level })
            : fill(lines.tamerMilestone, { level: event.level, tamer: tamerName(event.track) }),
      }
    default: {
      // A line a newer server writes, on a page still open from before it.
      const unknown: never = event
      return { art: icon('log'), text: String((unknown as { kind: string }).kind) }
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

function timesOf({ at, event }: ActivityEntry): string {
  const end = timeOf.format(at)
  const start = event.kind === 'battles' ? timeOf.format(event.from) : end
  return start === end ? end : `${start} – ${end}`
}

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
                  <span className="player-event-art" aria-hidden="true">
                    {line.art}
                  </span>
                  <div className="player-event">
                    <p>
                      {line.text}
                      {line.grade ? <GradeGem {...line.grade} /> : null}
                    </p>
                    {line.more}
                  </div>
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
