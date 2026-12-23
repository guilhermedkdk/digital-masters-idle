import { beforeFrame, displayTimed, onPace, skipsFrames } from './frames'

// A step longer than this is a pause (a stall, a long task), not motion to catch up on.
const MAX_STEP_MS = 100

/**
 * Moves every animation of the page (CSS animations, transitions and `element.animate`) on the
 * game's frame clock while it skips display frames, and returns what hands them back. Left alone, a
 * single one makes the browser put the whole screen together on every display frame, 144 times a
 * second on a fast monitor. An animation needs nothing of its own to be on the clock.
 */
export function pacePageMotion(): () => void {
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
      const state = animation.playState
      // One the page itself paused is not ours to move, nor is one that is over.
      if (held.has(animation) ? state !== 'paused' : state !== 'running') continue
      const end = animation.effect?.getComputedTiming().endTime
      if (typeof end === 'number') moving.push({ animation, end })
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
