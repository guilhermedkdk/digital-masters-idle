import { type Application, Ticker } from 'pixi.js'
import { onFrame } from './frames'

/**
 * Draws `app` on the game's frame clock and returns what stops it. The application must come up with
 * `autoStart: false`: PixiJS's own ticker asks the browser for every display frame and only then
 * skips the ones over its limit. `asleep` says there is nothing to draw this frame.
 */
export function runStage(app: Application, asleep: () => boolean = () => false): () => void {
  // The system ticker (pointer checks, texture collection) would ask for every display frame too.
  Ticker.system.autoStart = false
  Ticker.system.stop()
  return onFrame((now) => {
    Ticker.system.update(now)
    if (!asleep()) app.ticker.update(now)
  })
}
