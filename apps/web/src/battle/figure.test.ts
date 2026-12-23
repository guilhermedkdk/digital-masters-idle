import { expect, test } from 'vitest'
import { footings } from './figure'

// An action cut frame by frame: it opens standing, 20 px wide and 40 tall, in a 100 × 60 frame
// whose ground point is 2 px above the standing pose's lowest pixel.
const strip = {
  anchor: { x: 50, y: 48 },
  frames: 4,
  trim: [
    { x: 0, left: 40, top: 10, width: 20, height: 40, centre: 50 },
    { x: 20, left: 70, top: 6, width: 24, height: 60, centre: 82 },
    { x: 44, left: 6, top: 0, width: 24, height: 34, centre: 18 },
    { x: 68, left: 28, top: 0, width: 24, height: 20, centre: 40 },
  ],
}

test('a lunge keeps its shadow under it, down the stage or up it', () => {
  const [standing, down, up] = footings(strip)
  expect(standing).toEqual({ sunk: 0, down: 0, shade: 1 })
  // Facing the camera, the second frame's weight goes 32 px right and its claws 16 px down: on
  // the ground, 16 px down the stage.
  expect(down).toEqual({ sunk: 16, down: 16, shade: 1 })
  // Facing away, the third goes 32 px left and its lowest pixel 16 px up: still on the ground.
  expect(up).toEqual({ sunk: -16, down: -16, shade: 1 })
})

test('a drawing that leaps leaves its shadow on the ground, lighter', () => {
  // The fourth frame went 10 px left, 5 px up the stage, and ends 30 px above where it stood:
  // 25 px over the ground, of the 34.2 that would lighten its shadow to a half.
  const leap = footings(strip)[3]
  expect(leap).toMatchObject({ sunk: -30, down: -5 })
  expect(leap?.shade).toBeCloseTo(1 - (25 / 34.2) * 0.5)
})

test('a body that falls flat takes the ground to where it lies', () => {
  // Its weight stays where it stood while its lowest pixel comes 12 px down: no hole under it.
  const fallen = footings({
    ...strip,
    trim: [
      { x: 0, left: 40, top: 10, width: 20, height: 40, centre: 50 },
      { x: 20, left: 30, top: 42, width: 40, height: 20, centre: 50 },
    ],
  })[1]
  expect(fallen).toEqual({ sunk: 12, down: 12, shade: 1 })
})

test('a strip of whole frames stands on its ground point', () => {
  expect(footings({ anchor: strip.anchor, frames: 3 })).toEqual([
    { sunk: 0, down: 0, shade: 1 },
    { sunk: 0, down: 0, shade: 1 },
    { sunk: 0, down: 0, shade: 1 },
  ])
})
