import { type CSSProperties, useLayoutEffect, useRef, useState } from 'react'

type Point = readonly [number, number]

interface Drawing {
  width: number
  height: number
  // Where the stage's foot meets the table: the floor's horizon.
  foot: number | null
  traces: Point[][]
}

const NOTHING: Drawing = { width: 0, height: 0, foot: null, traces: [] }
// How far a trace turns before a corner, cut at 45° like a circuit's.
const CORNER = 10
// Two traces that run together sit this far apart.
const BUNDLE = 6
// The layout's phone breakpoint (layout.css).
const PHONE = '(max-width: 1080px)'

/**
 * The room behind the table: a projector floor spreading from the stage's foot with no edge, and
 * data traces running in from the screen's edges, through the gaps between the panels, to the
 * stage. It measures the layout around it, so it follows every width.
 */
export function HoloBackdrop() {
  const own = useRef<HTMLDivElement>(null)
  const [drawing, setDrawing] = useState<Drawing>(NOTHING)

  useLayoutEffect(() => {
    const root = own.current?.parentElement
    // Without layout (tests) there is nothing to measure.
    if (!root || typeof ResizeObserver === 'undefined') return
    const measure = () => setDrawing(draw(root))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    for (const part of root.querySelectorAll('.stage, .game-chat, .game-left')) {
      observer.observe(part)
    }
    return () => observer.disconnect()
  }, [])

  const { width, height, foot, traces } = drawing
  return (
    <div className="holo-backdrop" ref={own} aria-hidden="true">
      {foot === null ? null : (
        <>
          <div className="holo-floor" style={{ top: foot } as CSSProperties}>
            <div className="holo-grid" />
          </div>
          <div className="holo-horizon" style={{ top: foot - 1 } as CSSProperties} />
        </>
      )}
      {traces.length ? (
        <svg
          className="holo-traces"
          aria-hidden="true"
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
        >
          {traces.map((points, index) => {
            const path = chamfer(points)
            const run = 5 + (index % 4) * 1.6
            return (
              <g key={path}>
                <path className="holo-trace" d={path} />
                <path
                  className="holo-pulse"
                  d={path}
                  pathLength={100}
                  style={{
                    animationDuration: `${run.toFixed(1)}s`,
                    animationDelay: `${(-(index * 1.7) % run).toFixed(1)}s`,
                  }}
                />
              </g>
            )
          })}
          {traces.map((points) => {
            const [x, y] = points[points.length - 1] as Point
            return (
              <rect
                key={`${x},${y}`}
                className="holo-node"
                x={x - 3}
                y={y - 3}
                width={6}
                height={6}
              />
            )
          })}
        </svg>
      ) : null}
    </div>
  )
}

const rectOf = (root: Element, selector: string) => {
  const box = root.querySelector(selector)?.getBoundingClientRect()
  return box?.width ? box : null
}

function draw(root: Element): Drawing {
  const width = window.innerWidth
  const height = window.innerHeight
  const stage = rectOf(root, '.stage')
  if (!stage) return { ...NOTHING, width, height }
  const foot = Math.round(stage.bottom)
  const left = rectOf(root, '.game-left')
  const plate = rectOf(root, '.tamer-panel')
  const logo = rectOf(root, '.game-logo')
  const chat = rectOf(root, '.game-chat')
  // The phone stacks everything in one column: the floor alone, with no gutters to run through.
  if (!left || window.matchMedia?.(PHONE).matches) return { width, height, foot, traces: [] }

  const traces: Point[][] = []
  const lowest = foot - 160

  // Left: from the screen's edge through the gaps of the left column, down the gutter, into the
  // stage's left side.
  const gutterLeft = Math.round((left.right + stage.left) / 2)
  const doors = [...root.querySelectorAll('.menu-button')].map((door) =>
    door.getBoundingClientRect(),
  )
  const rows = [...new Set(doors.map((door) => Math.round(door.top)))].sort((a, b) => a - b)
  const rowGaps = rows.slice(1).map((top) => {
    const above = doors.filter((door) => door.bottom <= top + 1)
    return (Math.max(...above.map((door) => door.bottom)) + top) / 2
  })
  const gaps = [
    logo && plate ? (logo.bottom + plate.top) / 2 : null,
    plate && doors.length ? (plate.bottom + Math.min(...doors.map((door) => door.top))) / 2 : null,
    rowGaps[Math.floor(rowGaps.length / 2)] ?? null,
    doors.length ? Math.max(...doors.map((door) => door.bottom)) + 8 : null,
  ].filter((y): y is number => y !== null)
  // Each enters a little below its gap; those pushed to the stage's foot stack upwards.
  const enters = gaps.map((gap) => Math.round(Math.min(gap + 100, lowest)))
  for (let index = enters.length - 2; index >= 0; index--) {
    enters[index] = Math.min(enters[index] as number, (enters[index + 1] as number) - 40)
  }
  gaps.forEach((gap, index) => {
    const y = Math.round(gap)
    const enter = enters[index] as number
    traces.push([
      [0, y],
      [gutterLeft, y],
      [gutterLeft, enter],
      [stage.left, enter],
    ])
    // The plate's gap carries a pair.
    if (index === 1) {
      traces.push([
        [0, y + BUNDLE],
        [gutterLeft + BUNDLE, y + BUNDLE],
        [gutterLeft + BUNDLE, enter - BUNDLE],
      ])
    }
  })

  // Right: behind the chat's glass, down the gutter, into the stage's right side.
  if (chat && chat.left > stage.right) {
    const gutterRight = Math.round((stage.right + chat.left) / 2)
    const high = Math.round(chat.top + 130)
    const low = Math.round(Math.min(chat.top + 620, foot - 300))
    traces.push(
      [
        [width, high],
        [gutterRight, high],
        [gutterRight, high + 150],
        [stage.right, high + 150],
      ],
      [
        [width, high + BUNDLE],
        [gutterRight - BUNDLE, high + BUNDLE],
        [gutterRight - BUNDLE, high + 150 - BUNDLE],
      ],
      [
        [width, low],
        [gutterRight, low],
        [gutterRight, Math.min(low + 80, foot - 200)],
        [stage.right, Math.min(low + 80, foot - 200)],
      ],
    )
    traces.push([
      [gutterLeft, height],
      [gutterLeft, foot + 40],
    ])
    traces.push([
      [gutterRight, height],
      [gutterRight, foot + 40],
    ])
    // Between Editar and Trocar, from the far edge.
    const keys = [...root.querySelectorAll('.dock-action')].map((key) =>
      key.getBoundingClientRect(),
    )
    if (keys.length === 2) {
      const [first, second] = keys as [DOMRect, DOMRect]
      const y = Math.round((first.bottom + second.top) / 2)
      traces.push([
        [width, y],
        [Math.round(first.left - 8), y],
      ])
    }
  }

  // Two short leads from the top edge into the stage's head.
  if (stage.top > 8) {
    const middle = (stage.left + stage.right) / 2
    for (const x of [middle - 240, middle + 160]) {
      traces.push([
        [Math.round(x), 0],
        [Math.round(x), Math.round(stage.top)],
      ])
    }
  }
  return { width, height, foot, traces }
}

// Turns a polyline of straight runs into a path whose corners are cut at 45°.
function chamfer(points: Point[]): string {
  const out: Point[] = [points[0] as Point]
  for (let index = 1; index < points.length - 1; index++) {
    const [ax, ay] = points[index - 1] as Point
    const [bx, by] = points[index] as Point
    const [cx, cy] = points[index + 1] as Point
    const before = Math.hypot(bx - ax, by - ay) || 1
    const after = Math.hypot(cx - bx, cy - by) || 1
    const inCut = Math.min(CORNER, before / 2)
    const outCut = Math.min(CORNER, after / 2)
    out.push(
      [bx - ((bx - ax) / before) * inCut, by - ((by - ay) / before) * inCut],
      [bx + ((cx - bx) / after) * outCut, by + ((cy - by) / after) * outCut],
    )
  }
  out.push(points[points.length - 1] as Point)
  return `M${out.map(([x, y]) => `${Math.round(x)} ${Math.round(y)}`).join(' L')}`
}
