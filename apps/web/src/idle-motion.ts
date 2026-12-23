import { beforeFrame, displayTimed, onPace, skipsFrames } from './frames'

// A step longer than this is a pause (a stall, a long task), not motion to catch up on.
const MAX_STEP_MS = 100
// Marks motion that plays on its own while the player only watches: a bar moving, loot flying.
const PACED = '[data-paced]'

const ends = new WeakMap<Animation, number | null>()

// When the animation is over, in its own time: never for an endless one, and null for one the
// clock leaves with the browser.
function endOf(animation: Animation): number | null {
  const known = ends.get(animation)
  if (known !== undefined) return known
  let end: number | null = null
  const effect = animation.effect
  if (effect instanceof KeyframeEffect) {
    const timing = effect.getComputedTiming()
    if (animation instanceof CSSAnimation && timing.iterations === Number.POSITIVE_INFINITY)
      end = Number.POSITIVE_INFINITY
    else if (effect.target?.closest(PACED) && typeof timing.endTime === 'number')
      end = timing.endTime
  }
  ends.set(animation, end)
  return end
}

/**
 * Moves the page's idle motion on the game's frame clock while it skips display frames, and returns
 * what hands it back: the endless CSS animations, and whatever plays under `data-paced`. Left
 * alone, one of them makes the browser put the whole screen together on every display frame, 144
 * times a second on a fast monitor. What the player sets off (openings, hovers) stays with the
 * browser, which keeps it smooth while the page is busy.
 */
export function paceIdleMotion(): () => void {
  if (typeof document.getAnimations !== 'function') return () => {}
  const held = new WeakSet<Animation>()
  let last = 0
  let stop: (() => void) | null = null

  const step = (at: number) => {
    // Still on the clock only so it can time the display.
    if (!skipsFrames()) return
    const elapsed = last ? Math.min(Math.max(at - last, 0), MAX_STEP_MS) : 0
    last = at
    // Every read before the first write: reading a CSS animation's state right after another was
    // moved makes the browser work the styles out again, once for each.
    const moving: { animation: Animation; end: number }[] = []
    for (const animation of document.getAnimations()) {
      const end = endOf(animation)
      if (end === null) continue
      const state = animation.playState
      // One the page itself paused is not ours to move, nor is one that is over.
      if (held.has(animation) ? state === 'paused' : state === 'running')
        moving.push({ animation, end })
    }
    for (const { animation, end } of moving) {
      if (!held.has(animation)) {
        animation.pause()
        held.add(animation)
        continue
      }
      const time = animation.currentTime
      if (typeof time !== 'number') continue
      // A paused animation never ends by itself, and what waits on its end would wait forever.
      if (time + elapsed >= end) animation.finish()
      else animation.currentTime = time + elapsed
    }
  }

  const release = () => {
    last = 0
    for (const animation of document.getAnimations()) {
      if (held.delete(animation) && animation.playState === 'paused') animation.play()
    }
  }

  const sync = () => {
    if (skipsFrames() || !displayTimed()) {
      stop ??= beforeFrame(step)
      if (!skipsFrames()) release()
      return
    }
    stop?.()
    stop = null
    release()
  }
  const unwatch = onPace(sync)
  sync()
  return () => {
    unwatch()
    stop?.()
    release()
  }
}
