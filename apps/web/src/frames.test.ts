import { describe, expect, it } from 'vitest'
import { frameOf, retimed, strideOf } from './frames'

const hz = (rate: number) => 1000 / rate

describe('strideOf', () => {
  it('skips whole display frames down to 30 a second, so the frames stay evenly spaced', () => {
    expect(strideOf(hz(60))).toBe(2)
    expect(strideOf(hz(120))).toBe(4)
    expect(strideOf(hz(144))).toBe(5)
    expect(strideOf(hz(240))).toBe(8)
  })

  it('reads through a display that never measures as exactly its rate', () => {
    expect(strideOf(16.2)).toBe(2)
    expect(strideOf(17.1)).toBe(2)
  })

  it('draws every display frame when the display is no faster than the game', () => {
    expect(strideOf(hz(30))).toBe(1)
    expect(strideOf(hz(24))).toBe(1)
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
    expect(strideOf(frameOf(gaps))).toBe(5)
  })

  it('leaves dropped frames out of the reading', () => {
    expect(frameOf([6.9, 13.9, 7, 6.9, 27.8, 7])).toBeCloseTo(6.95, 2)
  })
})
