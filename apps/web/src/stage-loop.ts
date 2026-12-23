import { type Application, Ticker } from 'pixi.js'
import { frameMs, onFrame, strideOf } from './frames'

// The art moves at a few frames a second; 30 is plenty for the walk and the numbers.
const STAGE_FPS = 30

/**
 * Draws `app` on the game's frame clock, 30 times a second, and returns what stops it. The
 * application must come up with `autoStart: false`: PixiJS's own ticker asks the browser for every
 * display frame and only then skips the ones over its limit. `asleep` says there is nothing to
 * draw this frame.
 */
export function runStage(app: Application, asleep: () => boolean = () => false): () => void {
  // The system ticker (pointer checks, texture collection) would ask for every display frame too.
  Ticker.system.autoStart = false
  Ticker.system.stop()
  let ticks = 0
  return onFrame((now) => {
    ticks += 1
    if (ticks % strideOf(frameMs(), STAGE_FPS) !== 0) return
    Ticker.system.update(now)
    if (!asleep()) app.ticker.update(now)
  })
}
