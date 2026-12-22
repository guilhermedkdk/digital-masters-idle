import { useEffect, useRef } from 'react'
import type { Run } from './Game'

const EVERY_MS = 5_000

/**
 * Reads something now and again every few seconds, for as long as it is on screen: a hidden tab
 * stops asking and catches up when it comes back. Only the first read reports a failure; the ones
 * after it just try again, and never clear an error the owner is reading.
 */
export function useLive<T>(
  run: Run,
  read: () => Promise<T>,
  onAnswer: (answer: T) => void,
  on = true,
) {
  const latest = useRef(onAnswer)
  latest.current = onAnswer
  useEffect(() => {
    if (!on) return
    let live = true
    let first = true
    let asking = false
    let timer: number | undefined
    const ask = async () => {
      if (asking || document.visibilityState === 'hidden') return
      asking = true
      window.clearTimeout(timer)
      const answer = await (first ? run(read) : read().catch(() => null))
      first = false
      asking = false
      if (!live) return
      if (answer !== null) latest.current(answer)
      timer = window.setTimeout(ask, EVERY_MS)
    }
    void ask()
    document.addEventListener('visibilitychange', ask)
    return () => {
      live = false
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', ask)
    }
  }, [run, read, on])
}
