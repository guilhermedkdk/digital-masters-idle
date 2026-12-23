import { texts } from '@dmi/content'
import { memo, useEffect, useState } from 'react'
import { OutcomeBand, OutcomeWord } from './OutcomeWord'
import { type Fall, type FallMoment, fallAt } from './show'

// The last seconds of the count, in gold.
const LAST = 3

// Where the defeat is now, read again only when something in it changes.
function useFall(fall: Fall, serverNow: () => number): FallMoment {
  const [tick, setTick] = useState(0)
  const moment = fallAt(fall, serverNow())
  const { nextAt } = moment
  // biome-ignore lint/correctness/useExhaustiveDependencies: a timer a hair early waits once more.
  useEffect(() => {
    if (nextAt === null) return
    const timer = window.setTimeout(
      () => setTick((current) => current + 1),
      Math.max(0, nextAt - serverNow()) + 4,
    )
    return () => window.clearTimeout(timer)
  }, [nextAt, serverNow, tick])
  return moment
}

/**
 * A lost farm battle over the field, common or the boss's: the band tells the defeat, then counts the
 * seconds until the farm starts over on the map. It wears the look of a boss's outcome.
 */
export const DefeatShow = memo(function DefeatShow(props: { fall: Fall; serverNow: () => number }) {
  const { phase, left } = useFall(props.fall, props.serverNow)
  if (phase === 'before' || phase === 'over') return null
  const words = texts.ui.battle
  const told = phase === 'told'
  return (
    <div
      className="boss-show"
      data-outcome="defeat"
      data-mood="defeat"
      data-outro={phase === 'out' ? 'out' : 'in'}
      data-counting={!told}
      data-paced
    >
      <div className="boss-outro">
        <OutcomeBand />
        <div className="boss-title">
          <span className="boss-kicker">{told ? words.kicker.defeat : words.kicker.restart}</span>
          {told ? (
            <OutcomeWord outcome="defeat" text={words.defeat} />
          ) : (
            <span key={left} className="defeat-count" data-last={left <= LAST}>
              <OutcomeWord outcome="defeat" text={String(left)} />
            </span>
          )}
        </div>
      </div>
    </div>
  )
})
