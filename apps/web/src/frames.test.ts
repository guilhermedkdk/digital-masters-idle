import { describe, expect, it } from 'vitest'
import { frameOf, retimed, strideOf } from './frames'

const hz = (rate: number) => 1000 / rate

describe('strideOf', () => {
  it('draws every display frame when the display is no faster than the rate asked', () => {
    expect(strideOf(hz(60), 60)).toBe(1)
    // A 60 Hz display never measures as exactly 16.67 ms.
    expect(strideOf(16.2, 60)).toBe(1)
    expect(strideOf(17.1, 60)).toBe(1)
    expect(strideOf(hz(75), 60)).toBe(1)
  })

  it('skips whole display frames on a faster display, so the frames stay evenly spaced', () => {
    expect(strideOf(hz(144), 60)).toBe(2)
    expect(strideOf(hz(120), 60)).toBe(2)
    expect(strideOf(hz(240), 60)).toBe(4)
    expect(strideOf(hz(144), 30)).toBe(5)
    expect(strideOf(hz(60), 30)).toBe(2)
  })

  it('follows the display when asked to', () => {
    expect(strideOf(hz(144), 'display')).toBe(1)
    expect(strideOf(hz(60), 'display')).toBe(1)
  })

  it('gives the stage its 30 frames out of whatever the clock ticks at', () => {
    // 144 Hz capped at 60 ticks every second display frame; at 30, every fifth.
    expect(strideOf(2 * hz(144), 30)).toBe(2)
    expect(strideOf(5 * hz(144), 30)).toBe(1)
    expect(strideOf(hz(60), 30)).toBe(2)
  })
})

describe('retimed', () => {
  const display = hz(144)

  it('takes the first reading as it comes', () => {
    expect(retimed({ ms: 0, doubted: false }, 16.7)).toEqual({ ms: 16.7, doubted: false })
  })

  it('takes a faster reading at once: a loading page only ever reads the display as slower', () => {
    expect(retimed({ ms: 33.4, doubted: false }, display)).toEqual({ ms: display, doubted: false })
  })

  it('takes a slower reading only the second time in a row, so one busy moment changes nothing', () => {
    const once = retimed({ ms: display, doubted: false }, 16.7)
    expect(once).toEqual({ ms: display, doubted: true })
    expect(retimed(once, 16.7)).toEqual({ ms: 16.7, doubted: false })
    expect(retimed(once, display + 0.2)).toEqual({ ms: display, doubted: false })
  })
})

describe('frameOf', () => {
  it('reads a 144 Hz display through time stamps rounded to the millisecond', () => {
    // Frames 6.94 ms apart, each stamp cut to the whole millisecond.
    const gaps = [6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7]
    expect(frameOf(gaps)).toBeCloseTo(hz(144), 1)
    expect(strideOf(frameOf(gaps), 60)).toBe(2)
    expect(strideOf(frameOf(gaps), 30)).toBe(5)
  })

  it('leaves dropped frames out of the reading', () => {
    expect(frameOf([6.9, 13.9, 7, 6.9, 27.8, 7])).toBeCloseTo(6.95, 2)
  })
})
