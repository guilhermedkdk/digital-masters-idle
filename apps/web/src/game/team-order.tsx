import { fill, texts } from '@dmi/content'
import type { DigimonView, GameState } from '@dmi/protocol'
import {
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { Icon } from '../ui'
import { dropIndex, moveItem, type Span, shiftOf, travel } from './reorder'

type Axis = 'x' | 'y'

export const MAX_TEAM = 3

export const nameOf = (digimon: DigimonView | undefined) =>
  digimon ? (texts.species[digimon.species] ?? digimon.species) : ''

/** The fielded team in its order, without an id that left the collection. */
export function teamOf(state: GameState): DigimonView[] {
  return state.farm.team.flatMap((id) => {
    const digimon = state.digimon.find((each) => each.id === id)
    return digimon ? [digimon] : []
  })
}

// A press on a Digimon that may become a drag once it travels far enough.
interface Press {
  id: string
  from: number
  pointer: number
  x: number
  y: number
  touch: boolean
  live: boolean
  axis: Axis
  // How far a card passed over steps aside: the held card's own size and the gap after it.
  step: number
  spans: Span[]
  min: number
  max: number
  to: number
  delta: number
}

interface Drag {
  id: string
  from: number
  to: number
  delta: number
  axis: Axis
  step: number
}

const slide = (axis: Axis, offset: number) =>
  offset ? { translate: axis === 'x' ? `${offset}px 0` : `0 ${offset}px` } : undefined

type OrderWords = Record<
  'reorderHint' | 'turnOf' | 'grabbed' | 'movedTo' | 'dropped' | 'cancelled',
  string
>

/**
 * The team as a list the player orders: a Digimon dragged along it, or picked up by its grip from
 * the keyboard, takes a new place, saved once, when it is let go. The rail of the team screen and
 * the hand on the table order the field, and the skill queue the turns, along whichever axis they lie.
 */
export function useTeamOrder(props: {
  team: DigimonView[]
  locked: boolean
  busy: boolean
  onOrder: (order: string[]) => Promise<boolean>
  /** What a screen reader is told when the list orders something else than the field. */
  words?: OrderWords
  labelOf?: (digimon: DigimonView | undefined) => string
}) {
  const { team, locked, busy, onOrder, words = texts.ui.teamScreen, labelOf = nameOf } = props
  const [pending, setPending] = useState<string[] | null>(null)
  const [grab, setGrab] = useState<{ id: string; to: number } | null>(null)
  const [drag, setDrag] = useState<Drag | null>(null)
  const [settle, setSettle] = useState<{ id: string; offset: number; axis: Axis } | null>(null)
  const [said, setSaid] = useState('')
  const press = useRef<Press | null>(null)
  const swallow = useRef(false)
  const refocus = useRef<string | null>(null)
  const slots = useRef(new Map<string, HTMLLIElement>())
  const grips = useRef(new Map<string, HTMLButtonElement>())
  const list = useRef<HTMLOListElement>(null)
  const hintId = useId()
  const saved = pending ?? team.map(({ id }) => id)
  const order = grab ? moveItem(saved, saved.indexOf(grab.id), grab.to) : saved
  const shown = drag ? moveItem(saved, drag.from, drag.to) : order
  const count = saved.length
  const canMove = !locked && !busy && pending === null && count > 1
  const byId = (id: string) => team.find((each) => each.id === id)

  // A Digimon moved in the list loses the focus with its old place; its grip takes it back.
  useLayoutEffect(() => {
    const id = refocus.current
    if (!id) return
    refocus.current = null
    grips.current.get(id)?.focus({ preventScroll: true })
  })

  // The dropped Digimon is drawn where the pointer left it for one frame, then glides home.
  useEffect(() => {
    if (!settle) return
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setSettle(null))
    })
    return () => cancelAnimationFrame(frame)
  }, [settle])

  const commit = async (next: string[], id: string) => {
    if (next.join() === saved.join()) return
    const name = labelOf(byId(id))
    const turn = next.indexOf(id) + 1
    setPending(next)
    const ok = await onOrder(next)
    setPending(null)
    if (ok) setSaid(fill(words.dropped, { name, turn }))
  }

  const begin = (event: PointerEvent<HTMLLIElement>, id: string) => {
    swallow.current = false
    // The keys on a Digimon are no handle.
    if (event.target instanceof Element && event.target.closest('.team-remove, .fan-swap')) return
    // A press on the list puts down a Digimon held from the keyboard.
    if (grab) {
      setGrab(null)
      return
    }
    if (!canMove || (event.pointerType === 'mouse' && event.button !== 0)) return
    const rects = saved.map((each) => slots.current.get(each)?.getBoundingClientRect())
    const from = saved.indexOf(id)
    const [first, second] = rects
    if (!first || !second || rects.some((rect) => !rect)) return
    const axis: Axis =
      Math.abs(second.left - first.left) > Math.abs(second.top - first.top) ? 'x' : 'y'
    const spans = rects.flatMap((rect) =>
      rect
        ? [
            axis === 'x'
              ? { start: rect.left, end: rect.right }
              : { start: rect.top, end: rect.bottom },
          ]
        : [],
    )
    const own = spans[from]
    const head = spans[0]
    const tail = spans.at(-1)
    const next = spans[1]
    if (!own || !head || !tail || !next) return
    press.current = {
      id,
      from,
      pointer: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      touch: event.pointerType !== 'mouse',
      live: false,
      axis,
      step: own.end - own.start + next.start - head.end,
      spans,
      min: head.start - own.start,
      max: tail.start - own.start,
      to: from,
      delta: 0,
    }
  }

  const move = (event: PointerEvent<HTMLLIElement>) => {
    const held = press.current
    if (!held || event.pointerId !== held.pointer) return
    const dx = event.clientX - held.x
    const dy = event.clientY - held.y
    if (!held.live) {
      if (Math.hypot(dx, dy) < (held.touch ? 8 : 4)) return
      // A finger running across the list scrolls the window instead.
      const along = Math.abs(held.axis === 'x' ? dx : dy)
      const across = Math.abs(held.axis === 'x' ? dy : dx)
      if (held.touch && across > along) {
        press.current = null
        return
      }
      held.live = true
      event.currentTarget.setPointerCapture?.(event.pointerId)
    }
    held.delta = Math.min(held.max, Math.max(held.min, held.axis === 'x' ? dx : dy))
    held.to = dropIndex(held.spans, held.from, held.delta)
    setDrag({
      id: held.id,
      from: held.from,
      to: held.to,
      delta: held.delta,
      axis: held.axis,
      step: held.step,
    })
  }

  const end = (event: PointerEvent<HTMLLIElement>) => {
    const held = press.current
    if (!held || event.pointerId !== held.pointer) return
    press.current = null
    if (!held.live) return
    // The click that ends a drag is not a pick.
    swallow.current = true
    setDrag(null)
    // The boss may have been called with the Digimon in hand.
    if (held.to === held.from || !canMove) return
    setSettle({
      id: held.id,
      offset: held.delta - travel(held.spans, held.from, held.to),
      axis: held.axis,
    })
    void commit(moveItem(saved, held.from, held.to), held.id)
  }

  const cancel = () => {
    press.current = null
    setDrag(null)
  }

  const key = (event: KeyboardEvent<HTMLButtonElement>, id: string) => {
    const name = labelOf(byId(id))
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault()
      // While an order is being saved the grip keeps the focus but does nothing.
      if (!canMove) return
      if (!grab) {
        const from = saved.indexOf(id)
        setGrab({ id, to: from })
        setSaid(fill(words.grabbed, { name, turn: from + 1, count }))
        return
      }
      const next = moveItem(saved, saved.indexOf(grab.id), grab.to)
      setGrab(null)
      refocus.current = grab.id
      if (next.join() === saved.join()) {
        setSaid(fill(words.cancelled, { name, turn: grab.to + 1 }))
        return
      }
      void commit(next, grab.id)
      return
    }
    if (!grab) return
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      const turn = saved.indexOf(grab.id) + 1
      setGrab(null)
      refocus.current = grab.id
      setSaid(fill(words.cancelled, { name, turn }))
      return
    }
    const step = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[event.key] ?? 0
    if (!step) return
    event.preventDefault()
    const to = Math.min(count - 1, Math.max(0, grab.to + step))
    refocus.current = grab.id
    setGrab({ ...grab, to })
    setSaid(fill(words.movedTo, { name, turn: to + 1 }))
  }

  const listProps = {
    ref: list,
    'data-settling': settle !== null,
    onBlur: (event: FocusEvent) => {
      // Leaving the list with a Digimon in hand puts it back. A blur to nowhere may be the
      // list moving the focused grip, which takes the focus back before the next frame.
      if (!grab) return
      const next = event.relatedTarget
      if (next instanceof Node) {
        if (!list.current?.contains(next)) setGrab(null)
        return
      }
      requestAnimationFrame(() => {
        if (!list.current?.contains(document.activeElement)) setGrab(null)
      })
    },
  }

  const slotProps = (id: string, index: number) => {
    const lifted = drag?.id === id
    const offset = lifted
      ? drag.delta
      : settle?.id === id
        ? settle.offset
        : drag
          ? shiftOf(index, drag.from, drag.to, drag.step)
          : 0
    return {
      ref: (node: HTMLLIElement | null) => {
        if (node) slots.current.set(id, node)
        else slots.current.delete(id)
      },
      'data-lifted': lifted || grab?.id === id,
      'data-movable': canMove,
      style: slide(drag?.axis ?? settle?.axis ?? 'y', offset),
      onPointerDown: (event: PointerEvent<HTMLLIElement>) => begin(event, id),
      onPointerMove: move,
      onPointerUp: end,
      onPointerCancel: cancel,
      onLostPointerCapture: (event: PointerEvent<HTMLLIElement>) => {
        // A touch's own capture, handed from the card to the slot, bubbles here too.
        if (event.target === event.currentTarget && press.current?.pointer === event.pointerId)
          cancel()
      },
      onClickCapture: (event: MouseEvent) => {
        if (!swallow.current) return
        swallow.current = false
        event.preventDefault()
        event.stopPropagation()
      },
    }
  }

  const gripProps = (id: string) => ({
    ref: (node: HTMLButtonElement | null) => {
      if (node) grips.current.set(id, node)
      else grips.current.delete(id)
    },
    'aria-label': fill(words.turnOf, {
      name: labelOf(byId(id)),
      turn: shown.indexOf(id) + 1,
      count,
    }),
    'aria-describedby': hintId,
    'aria-pressed': grab?.id === id,
    // Busy only for a moment: the grip stays focusable, so the focus survives the save.
    disabled: locked || count < 2,
    'aria-disabled': !canMove,
    onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => key(event, id),
    onKeyUp: (event: KeyboardEvent) => {
      if (event.key === ' ') event.preventDefault()
    },
  })

  return {
    /** The team as the list lays it out now. */
    members: order.flatMap((id) => byId(id) ?? []),
    /** The place each one would take if the held one were let go now, from 1. */
    turnOf: (id: string) => shown.indexOf(id) + 1,
    listProps,
    slotProps,
    gripProps,
    /** What a screen reader is told: how to reorder, and each move made. */
    notes: (
      <>
        <p id={hintId} className="visually-hidden">
          {words.reorderHint}
        </p>
        <p className="visually-hidden" role="status">
          {said}
        </p>
      </>
    ),
  }
}

/** The key on a Digimon of the team that takes it out. The last one never leaves, so it has none. */
export function TeamRemove(props: { digimon: DigimonView; busy: boolean; onRemove: () => void }) {
  return (
    <button
      type="button"
      className="button button-small team-remove"
      aria-label={fill(texts.ui.teamScreen.remove, { name: nameOf(props.digimon) })}
      disabled={props.busy}
      onClick={props.onRemove}
    >
      <Icon name="minus" size={16} />
    </button>
  )
}
