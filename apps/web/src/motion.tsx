import { type ReactNode, useEffect, useState } from 'react'

// Long enough for any projection to finish, should its end never be reported.
const PROJECTION_MS = 600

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
    <div className={`projected${props.className ? ` ${props.className}` : ''}`}>
      {under ? (
        <div className="projected-layer" key={under.id} inert>
          {children(under.item)}
        </div>
      ) : null}
      <div
        className="projected-layer"
        key={id}
        data-over={under ? true : undefined}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) setLeaving(null)
        }}
      >
        {children(item)}
      </div>
      {under ? <span className="projected-light" key={`light-${id}`} aria-hidden="true" /> : null}
    </div>
  )
}
