import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react'

// Long enough for any projection to finish, should its end never be reported.
const PROJECTION_MS = 600
const DRAWN_FRAMES = 3
// A picture slower than this is not waited for.
const PICTURES_MS = 160

/** Whether the page animates: not with motion reduced, nor without an animation engine (tests). */
export function moves(): boolean {
  if (typeof document === 'undefined' || typeof document.getAnimations !== 'function') return false
  return !(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? true)
}

/**
 * False for `ms` after `key` turns up, then true: for what changes a beat into the animation that
 * `key` starts. With no key it is true.
 */
export function useTurned(key: number | undefined, ms: number): boolean {
  const [turned, setTurned] = useState(key)
  useEffect(() => {
    if (key === undefined) return setTurned(undefined)
    const timer = window.setTimeout(() => setTurned(key), ms)
    return () => window.clearTimeout(timer)
  }, [key, ms])
  return key === undefined || turned === key
}

/**
 * Grows a view out of the place it was opened from: its content is uncovered while a frame of
 * light (its `.expand-frame` child) runs from that place to the view's edges.
 */
export function expandFrom(view: HTMLElement, from: DOMRect) {
  if (!view.animate || !moves()) return
  const box = view.getBoundingClientRect()
  const inset = [
    from.top - box.top,
    box.right - from.right,
    box.bottom - from.bottom,
    from.left - box.left,
  ].map((each) => `${Math.max(0, each)}px`)
  const timing = { duration: 360, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
  view.animate(
    [{ clipPath: `inset(${inset.join(' ')})` }, { clipPath: 'inset(0px 0px 0px 0px)' }],
    timing,
  )
  view.querySelector<HTMLElement>(':scope > .expand-frame')?.animate(
    [
      { top: inset[0], right: inset[1], bottom: inset[2], left: inset[3], opacity: 1 },
      { top: '0px', right: '0px', bottom: '0px', left: '0px', opacity: 1, offset: 0.7 },
      { top: '0px', right: '0px', bottom: '0px', left: '0px', opacity: 0 },
    ],
    { ...timing, duration: 520 },
  )
}

/**
 * Calls `then` once `view` has been drawn whole: its pictures in and decoded, and the frames it
 * takes out. For a light that must not leave over a view the page is still busy drawing, which
 * would show it half done. Returns the way to give up.
 */
export function whenDrawn(view: HTMLElement, then: () => void): () => void {
  let waits = 2
  let over = false
  const done = () => {
    waits -= 1
    if (waits === 0 && !over) then()
  }
  // The third frame only starts once the first is out.
  let frames = 0
  let frame = requestAnimationFrame(function next() {
    frames += 1
    if (frames < DRAWN_FRAMES) frame = requestAnimationFrame(next)
    else done()
  })
  const pictures = [...view.querySelectorAll('img')].map((picture) => picture.decode())
  for (const each of view.querySelectorAll<HTMLElement>('[style*="background-image"]')) {
    const file = /url\("(.+?)"\)/.exec(each.style.backgroundImage)?.[1]
    if (!file) continue
    const picture = new Image()
    picture.src = file
    pictures.push(picture.decode())
  }
  let settled = false
  const settle = () => {
    if (settled) return
    settled = true
    done()
  }
  const late = window.setTimeout(settle, PICTURES_MS)
  void Promise.allSettled(pictures).then(settle)
  return () => {
    over = true
    cancelAnimationFrame(frame)
    window.clearTimeout(late)
  }
}

/**
 * Projects new content over the content it replaces: what was shown stays underneath, inert,
 * until the light has crossed it, so nothing behind shows through in between. The first content
 * just appears; the stylesheet gives each place its own light (`[data-over]`, `.projected-light`).
 */
export function Projected<T>(props: {
  /** What tells one content from the next. */
  id: string
  item: T
  className?: string
  children: (item: T) => ReactNode
}) {
  const { id, item, children } = props
  const [shown, setShown] = useState({ id, item })
  const [leaving, setLeaving] = useState<{ id: string; item: T } | null>(null)
  if (shown.id !== id) {
    setShown({ id, item })
    setLeaving(moves() ? shown : null)
  } else if (shown.item !== item) {
    setShown({ id, item })
  }
  useEffect(() => {
    if (!leaving) return
    const timer = window.setTimeout(() => setLeaving(null), PROJECTION_MS)
    return () => window.clearTimeout(timer)
  }, [leaving])

  const under = leaving && leaving.id !== id ? leaving : null
  return (
    <div
      className={`projected${props.className ? ` ${props.className}` : ''}`}
      onAnimationEnd={(event) => {
        // Over once the layer and its light are both done: the light may outlast the layer, and
        // taken away with it would vanish in the middle of its fade.
        const parts = [...event.currentTarget.children]
        if (!(event.target instanceof Element) || !parts.includes(event.target)) return
        const busy = parts.some((part) =>
          part.getAnimations().some((each) => each.playState !== 'finished'),
        )
        if (!busy) setLeaving(null)
      }}
    >
      {under ? (
        <div className="projected-layer" key={under.id} inert>
          {children(under.item)}
        </div>
      ) : null}
      <div className="projected-layer" key={id} data-over={under ? true : undefined}>
        {children(item)}
      </div>
      {under ? <span className="projected-light" key={`light-${id}`} aria-hidden="true" /> : null}
    </div>
  )
}

/** How far a place on the stage (a map, a Hunt's cave, the Hub) has come in. */
export type PlaceState = 'wait' | 'in' | 'shown'

/**
 * A place on the stage shows only once all of it is in: until then the field keeps the status
 * scan, then the place opens from its middle behind the frame of light. The host of the canvas
 * carries `data-place={state}`, and `curtain` goes right after it. `clear` drops both with no
 * place left to show. All three may be called every frame: only a change renders.
 */
export function usePlace(initial: PlaceState = 'shown') {
  const [state, setState] = useState<PlaceState>(initial)
  const current = useRef(initial)
  const set = useCallback((next: PlaceState) => {
    if (current.current === next) return
    current.current = next
    setState(next)
  }, [])
  const wait = useCallback(() => set('wait'), [set])
  const clear = useCallback(() => set('shown'), [set])
  const arrive = useCallback(() => {
    if (current.current === 'wait') set(moves() ? 'in' : 'shown')
  }, [set])
  const curtain =
    state === 'wait' ? (
      <span className="place-wait" aria-hidden="true">
        <span className="status-scan" data-on="true" />
      </span>
    ) : state === 'in' ? (
      <span className="place-light" aria-hidden="true" onAnimationEnd={() => set('shown')} />
    ) : null
  return { state, wait, arrive, clear, curtain }
}
