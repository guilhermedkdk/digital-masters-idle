import { useSyncExternalStore } from 'react'

/** How many frames a second the game asks of the browser; `display` is every one the monitor has. */
export type FrameRate = 30 | 60 | 'display'

/** The rates the player can pick, slowest first. */
export const FRAME_RATES: readonly FrameRate[] = [30, 60, 'display']

const STORE_KEY = 'dmi.frameRate'
const DEFAULT_RATE: FrameRate = 60
// Display frames in a row taken to time the monitor.
const SAMPLES = 12
// The display is timed again this often, sooner after the first reading: a page still loading
// reads it as slower than it is, and the window may have moved to another monitor.
const RETIME_MS = 10_000
const FIRST_RETIME_MS = 2000
// Readings this close are the same display.
const SAME = 0.1

/**
 * How many frames of `frameMs` go by for each frame at `rate`: whole frames, so what is drawn stays
 * evenly spaced on any display.
 */
export function strideOf(frameMs: number, rate: FrameRate): number {
  if (rate === 'display') return 1
  return Math.max(1, Math.round(1000 / rate / frameMs))
}

/**
 * The display's frame from the `gaps` between frames taken in a row. A gap well over the shortest is
 * a dropped frame; the rest are averaged, because a browser that rounds its time stamps to the
 * millisecond (Firefox) reads a 6.94 ms frame as gaps of 6 and 7.
 */
export function frameOf(gaps: readonly number[]): number {
  const shortest = Math.min(...gaps)
  const whole = gaps.filter((gap) => gap < shortest * 1.5)
  return whole.reduce((sum, gap) => sum + gap, 0) / whole.length
}

/** What is known of the display's frame: its length, and whether a slower reading is pending. */
export interface Timing {
  ms: number
  doubted: boolean
}

/**
 * The display's frame after a new `reading`. A faster one is always true; a slower one may be a
 * busy moment, so it counts only the second time in a row.
 */
export function retimed(known: Timing, reading: number): Timing {
  if (!known.ms || reading < known.ms * (1 - SAME)) return { ms: reading, doubted: false }
  if (reading <= known.ms * (1 + SAME)) return { ms: known.ms, doubted: false }
  return known.doubted ? { ms: reading, doubted: false } : { ms: known.ms, doubted: true }
}

type Listener = (now: number) => void

function stored(): FrameRate {
  try {
    const saved = window.localStorage.getItem(STORE_KEY)
    return FRAME_RATES.find((rate) => String(rate) === saved) ?? DEFAULT_RATE
  } catch {
    return DEFAULT_RATE
  }
}

let rate: FrameRate = typeof window === 'undefined' ? DEFAULT_RATE : stored()
// Zero until the display has been timed: until then every display frame is taken.
let timing: Timing = { ms: 0, doubted: false }
// While sampling, every display frame is taken, to time the gaps between them.
let sampling = true
let gaps: number[] = []
let lastFrame = 0
let retimeAt = 0
let frame = 0
let timer = 0
// The time of the frame a sleeping clock is waiting for; zero while it takes every display frame.
let wanted = 0
// Display frames the timer aims past the wanted one. A browser at rest hands a request the frame
// already under way, a busy one hands it the next: the aim follows whichever came last.
let late = 0
const listeners = new Set<Listener>()
const early = new Set<Listener>()
const watchers = new Set<() => void>()

const stride = () => (timing.ms ? strideOf(timing.ms, rate) : 1)
const visible = () => document.visibilityState !== 'hidden'

const unheard = () => listeners.size === 0 && early.size === 0

function plan(from: number) {
  if (frame || timer || unheard() || !visible()) return
  const every = sampling ? 1 : stride()
  if (every === 1) {
    frame = requestAnimationFrame(run)
    return
  }
  // Asking for every display frame just to skip most would wake the page for nothing: sleep until
  // half a display frame from the one wanted, then take it.
  wanted = from + every * timing.ms
  timer = window.setTimeout(
    () => {
      timer = 0
      const at = wanted
      frame = requestAnimationFrame(run)
      for (const listener of [...early]) listener(at)
    },
    Math.max(0, wanted + (late - 0.5) * timing.ms - performance.now()),
  )
}

function run(now: number) {
  frame = 0
  const slept = wanted > 0
  if (slept) {
    const off = Math.round((now - wanted) / timing.ms)
    if (off < 0) late = 1
    else if (off > 0) late = 0
    wanted = 0
  }
  if (!sampling && now >= retimeAt) sampling = true
  if (sampling) time(now)
  try {
    // No timer ran ahead of a frame taken straight from the display.
    if (!slept) for (const listener of [...early]) listener(now)
    for (const listener of [...listeners]) listener(now)
  } finally {
    // A listener that throws must not stop the clock for everything else.
    plan(now)
  }
}

function time(now: number) {
  // Two stamps on one display frame say nothing about the display.
  if (lastFrame && now - lastFrame > 2) gaps.push(now - lastFrame)
  lastFrame = now
  if (gaps.length < SAMPLES) return
  const before = timing.ms
  timing = retimed(timing, frameOf(gaps))
  retimeAt = now + (before ? RETIME_MS : FIRST_RETIME_MS)
  sample(false)
  if (timing.ms !== before) changed()
}

function sample(on: boolean) {
  sampling = on
  gaps = []
  lastFrame = 0
}

function halt() {
  cancelAnimationFrame(frame)
  window.clearTimeout(timer)
  frame = 0
  timer = 0
  wanted = 0
}

function changed() {
  for (const watcher of [...watchers]) watcher()
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    halt()
    // The window may come back on another monitor.
    timing = { ms: 0, doubted: false }
    sample(true)
    changed()
    plan(performance.now())
  })
}

/**
 * Calls `listener` on every frame of the game's one clock, with the display's own time. Everything
 * that draws on its own rides this clock, so two parts never make the browser draw twice. Nothing
 * runs in a hidden tab.
 */
export function onFrame(listener: Listener): () => void {
  listeners.add(listener)
  plan(performance.now())
  return () => {
    listeners.delete(listener)
    if (unheard()) halt()
  }
}

/**
 * Calls `listener` once for every frame of the clock, before the browser starts on it, with the
 * time that frame will have. An animation moved inside the frame costs the browser a second, empty
 * frame right after; moved here it costs none.
 */
export function beforeFrame(listener: Listener): () => void {
  early.add(listener)
  plan(performance.now())
  return () => {
    early.delete(listener)
    if (unheard()) halt()
  }
}

/** The time between two frames of the clock, in ms. */
export function frameMs(): number {
  return timing.ms ? stride() * timing.ms : 1000 / 60
}

/** Whether the clock is skipping frames of the display, which a CSS animation would not. */
export function skipsFrames(): boolean {
  return stride() > 1
}

/** Whether the display's rate is known yet; it is timed over the clock's first frames. */
export function displayTimed(): boolean {
  return timing.ms > 0
}

/** Calls `watcher` when the rate or the display changes. */
export function onPace(watcher: () => void): () => void {
  watchers.add(watcher)
  return () => {
    watchers.delete(watcher)
  }
}

/** The rate the player picked, kept in this browser. */
export function frameRate(): FrameRate {
  return rate
}

/** Changes the rate for everything on the clock, at once. */
export function setFrameRate(next: FrameRate) {
  rate = next
  try {
    window.localStorage.setItem(STORE_KEY, String(next))
  } catch {
    // A browser that refuses storage still keeps the rate until the page closes.
  }
  changed()
}

/** The picked rate, for the screen that changes it. */
export function useFrameRate(): FrameRate {
  return useSyncExternalStore(onPace, frameRate)
}
