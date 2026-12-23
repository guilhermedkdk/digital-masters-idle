import { fill, texts } from '@dmi/content'
import type { DigimonView, GameState } from '@dmi/protocol'
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { Closeup, formatDuration, formatNumber, formatSize, GradeGem, LineArt } from '../ui'

type Incubator = GameState['incubator']

// The lid lifts, the egg drops in and the lid seals: the length of `pod-drop` and `pod-lid`.
const DROP_MS = 1300
// The newborn's room in the nest: this share of the panel's height, within these bounds.
const NEST_ART = { share: 0.48, min: 40, max: 150 }
// Under this height the panel is the phone's strip, and the newborn stands at its left end.
const NEST_STRIP_PX = 140
// Its picture there, at most: beyond this the name runs out of room.
const NEST_STRIP_ART = 92

function podState(incubator: Incubator, now: number, open: boolean, dropping: boolean) {
  if (!incubator) return open ? 'open' : 'free'
  if (now >= incubator.readyAt) return 'ready'
  return dropping ? 'inserting' : 'busy'
}

/**
 * The incubator as a thing: a glass pod on a lit stand. Empty, a hologram egg waits in it; with an
 * egg, the egg floats and wobbles, and the slot on the stand fills with the time gone. An egg that
 * arrives while the pod is on screen drops in under the lid. With `onPress` the pod is a button;
 * `burst` flares the glass, as the egg in it hatches.
 */
export function IncubatorPod(props: {
  incubator: Incubator
  now: number
  label: string
  onPress?: (() => void) | undefined
  open?: boolean
  controls?: string
  burst?: boolean
}) {
  const { incubator, now } = props
  const key = incubator ? `${incubator.line}:${incubator.startedAt}` : null
  // Kept from the last render, so an empty pod that gains an egg knows to play the drop.
  const [seen, setSeen] = useState(key)
  const [dropping, setDropping] = useState<string | null>(null)
  if (key !== seen) {
    setSeen(key)
    if (key && seen === null) setDropping(key)
  }
  useEffect(() => {
    if (!dropping) return
    const timer = setTimeout(() => setDropping(null), DROP_MS)
    return () => clearTimeout(timer)
  }, [dropping])
  const state = podState(incubator, now, props.open ?? false, dropping === key)
  const ratio = incubator
    ? Math.min(1, (now - incubator.startedAt) / (incubator.readyAt - incubator.startedAt))
    : 0
  const parts = (
    <>
      <PodParts line={incubator?.line} ratio={Math.max(0, ratio)} />
      {props.burst ? <span className="incubator-pod-burst" /> : null}
    </>
  )
  return props.onPress ? (
    <button
      type="button"
      className="incubator-pod"
      data-state={state}
      aria-label={props.label}
      aria-expanded={props.controls ? (props.open ?? false) : undefined}
      aria-controls={props.controls}
      onClick={props.onPress}
    >
      {parts}
    </button>
  ) : (
    <span className="incubator-pod" data-state={state} role="img" aria-label={props.label}>
      {parts}
    </span>
  )
}

function PodParts({ line, ratio }: { line: string | undefined; ratio: number }) {
  const face = useId()
  return (
    <>
      <span className="incubator-pod-floor" />
      <svg className="incubator-pod-base" viewBox="0 0 144 62" aria-hidden="true">
        <defs>
          <linearGradient id={face} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#21406b" />
            <stop offset="1" stopColor="#0c2447" />
          </linearGradient>
        </defs>
        <polygon
          points="14,0 130,0 144,14 144,52 134,62 10,62 0,52 0,14"
          fill={`url(#${face})`}
          stroke="#3a5a84"
          strokeWidth="1.5"
        />
        <polygon points="14,0 130,0 136,6 8,6" fill="rgb(181 240 255 / 0.18)" />
        <rect x="20" y="17" width="34" height="5" rx="1" fill="rgb(79 216 255 / 0.25)" />
        <rect x="90" y="17" width="34" height="5" rx="1" fill="rgb(79 216 255 / 0.25)" />
        <circle className="incubator-pod-led" cx="72" cy="20" r="4" />
        <rect
          x="20"
          y="36"
          width="104"
          height="10"
          rx="2"
          fill="#050d1a"
          stroke="rgb(79 216 255 / 0.35)"
        />
        <rect
          className="incubator-pod-slot"
          x="22"
          y="38"
          width="100"
          height="6"
          rx="1"
          style={{ transform: `scaleX(${ratio})` }}
        />
      </svg>
      <span className="incubator-pod-collar" />
      <span className="incubator-pod-glass">
        <span className="incubator-pod-fluid" />
        {line ? (
          <>
            <span className="incubator-pod-bubbles">
              <i className="incubator-pod-bubble" />
              <i className="incubator-pod-bubble" />
              <i className="incubator-pod-bubble" />
              <i className="incubator-pod-bubble" />
            </span>
            <span className="incubator-pod-egg">
              <LineArt kind="eggs" line={line} size={84} />
            </span>
          </>
        ) : (
          <>
            <span className="egg-ghost incubator-pod-ghost" />
            <span className="incubator-pod-scan" />
          </>
        )}
      </span>
      <span className="incubator-pod-cap" />
    </>
  )
}

/**
 * What the pod holds, under it: the line and its grade, and the time left until it is ready. A ready
 * egg says nothing more; the pod already glows. `kind` puts "Incubadora" on top.
 */
export function IncubatorStatus(props: { incubator: Incubator; now: number; kind?: boolean }) {
  const { incubator, now } = props
  if (!incubator && !props.kind) return null
  const ready = incubator ? now >= incubator.readyAt : false
  const time = incubator ? formatDuration(incubator.readyAt - now) : ''
  return (
    <p className="incubator-pod-status">
      {props.kind ? <span className="incubator-pod-kind">{texts.ui.incubator.title}</span> : null}
      {incubator ? (
        <>
          <span className="incubator-pod-line">
            {texts.species[incubator.line] ?? incubator.line}
            <GradeGem grade={incubator.grade} upgrade={incubator.upgrade} />
          </span>
          {ready ? (
            // The egg hatches by itself on the next request after its time (INV12).
            <span className="visually-hidden">{texts.ui.incubator.hatching}</span>
          ) : (
            <span className="incubator-pod-time numeric">
              <span aria-hidden="true">{time}</span>
              <span className="visually-hidden">{fill(texts.ui.incubator.left, { time })}</span>
            </span>
          )}
        </>
      ) : null}
    </p>
  )
}

/**
 * A Digimon just born, standing where its pod was until the player meets it: the panel turns into
 * a small stage, and a touch opens the newborn in the collection. `hatching` plays it out of the
 * pod's flare, for an egg that hatched in front of the player.
 */
export function IncubatorNest(props: {
  digimon: DigimonView
  hatching: boolean
  onMeet: () => void
}) {
  const { digimon } = props
  const root = useRef<HTMLButtonElement>(null)
  const [room, setRoom] = useState({ width: 258, height: 260 })
  useLayoutEffect(() => {
    const node = root.current
    if (!node) return
    const measure = () => {
      const { width, height } = node.getBoundingClientRect()
      if (width > 0 && height > 0) setRoom({ width: Math.round(width), height: Math.round(height) })
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  const strip = room.height < NEST_STRIP_PX
  const art = strip
    ? {
        width: Math.min(NEST_STRIP_ART, room.height - 8),
        height: Math.min(NEST_STRIP_ART, room.height - 8),
      }
    : {
        width: room.width - 48,
        height: Math.round(
          Math.max(NEST_ART.min, Math.min(NEST_ART.max, room.height * NEST_ART.share)),
        ),
      }
  const name = texts.species[digimon.species] ?? digimon.species
  return (
    <button
      ref={root}
      type="button"
      className="incubator-nest"
      data-strip={strip || undefined}
      data-hatching={props.hatching || undefined}
      aria-label={fill(texts.ui.incubator.born, { species: name })}
      onClick={props.onMeet}
    >
      <span className="incubator-nest-stand">
        <span className="incubator-nest-floor" />
        <span className="incubator-nest-born">
          <Closeup species={digimon.species} width={art.width} height={art.height} animate whole />
        </span>
      </span>
      <span className="incubator-pod-line">
        {name}
        {digimon.origin ? (
          <GradeGem grade={digimon.origin.grade} upgrade={digimon.origin.upgrade} />
        ) : null}
      </span>
      <span className="incubator-nest-facts numeric">
        {fill(texts.ui.team.level, { level: formatNumber(digimon.level) })} · {texts.ui.sheet.size}{' '}
        {formatSize(digimon.size)}
      </span>
      <span className="incubator-nest-light" aria-hidden="true" />
    </button>
  )
}
