import { type SpriteStrip, walkStep } from '@dmi/content'
import { Sprite, Texture } from 'pixi.js'

// The battle's diagonal on the stage, down for each pixel across: the path the team walks, and the
// line both sides face each other and lunge along.
const DIAGONAL = walkStep[1] / walkStep[0]

// The one shadow every figure casts: how dark it is, how flat it lies on the ground and how far
// it leans from the light the maps were painted under.
const SHADOW_ALPHA = 0.32
const SHADOW_FLAT = 0.62
const SHADOW_SKEW = -1.15
// A leap lightens the shadow: down to this share of it, once the drawing is this far over the
// ground, in shares of its standing height.
const LIGHTEST = 0.5
const HIGHEST = 0.9

/** Where one frame stands, in strip pixels down from its strip's ground point. */
export interface Footing {
  /** The pose's own base line: how far the drawing came down from where it stood. */
  sunk: number
  /** The ground under the pose. */
  down: number
  /** How much of its darkness the shadow keeps: a leap lightens it. */
  shade: number
}

const STANDING: Footing = { sunk: 0, down: 0, shade: 1 }

/** One frame of a strip, ready to draw, and where it stands. */
export interface Shown {
  strip: SpriteStrip
  texture: Texture
  footing: Footing
}

/** Puts a frame on a sprite, its ground point on the sprite's origin, at `artScale` stage pixels per art pixel. */
export function show(sprite: Sprite, shown: Pick<Shown, 'strip' | 'texture'>, artScale: number) {
  const { strip, texture } = shown
  sprite.texture = texture
  sprite.anchor.set(strip.anchor.x / strip.frameWidth, strip.anchor.y / strip.frameHeight)
  sprite.scale.set(artScale / strip.scale)
}

/**
 * Where each frame of a strip stands. A strip of whole frames stands on its ground point. An
 * action's frames are cut to their drawing, and the first is the standing pose: a lunge runs along
 * the battle's diagonal, so how far the drawing's weight went across says how far up or down the
 * stage the ground under it is, and what its lowest pixel rises above that is a leap.
 */
export function footings(strip: Pick<SpriteStrip, 'anchor' | 'frames' | 'trim'>): Footing[] {
  const first = strip.trim?.[0]
  if (!strip.trim || !first) return Array<Footing>(strip.frames).fill(STANDING)
  const highest = Math.max(1, (strip.anchor.y - first.top) * HIGHEST)
  return strip.trim.map((frame) => {
    const along = (frame.centre - first.centre) * DIAGONAL
    const sunk = frame.top + frame.height - (first.top + first.height)
    // The ground under a pose is never above its own base line.
    const down = Math.max(along, sunk)
    return { sunk, down, shade: 1 - Math.min(1, (down - sunk) / highest) * (1 - LIGHTEST) }
  })
}

/** A sprite for `castShadow`: black, and leaning from the light. It shares its figure's texture. */
export function createShadow(): Sprite {
  const shadow = new Sprite(Texture.EMPTY)
  shadow.tint = 0x000000
  shadow.skew.x = SHADOW_SKEW
  return shadow
}

/**
 * Lays `shadow` on the ground at (x, y) as the shadow of what `body` shows: the drawing itself,
 * flat on the ground. `body` already holds its frame; `footing` is where that frame stands, for
 * an action. The shadow stays on the ground when `body` is lifted off it.
 */
export function castShadow(
  shadow: Sprite,
  body: Sprite,
  x: number,
  y: number,
  presence = 1,
  footing = STANDING,
) {
  const { texture, anchor, scale } = body
  shadow.texture = texture
  shadow.anchor.set(anchor.x, anchor.y + footing.sunk / texture.orig.height)
  shadow.scale.set(scale.x, scale.y * SHADOW_FLAT)
  shadow.position.set(x, y + footing.down * scale.y)
  shadow.alpha = SHADOW_ALPHA * footing.shade * presence
}

// A hop of joy takes this long; a win is two of them.
const HOP_MS = 380
const HOP_ART_PX = 16

/** How high the feet are `since` ms into the two hops of a win, in art pixels; 0 outside them. */
export function hopAt(since: number): number {
  return since > 0 && since < HOP_MS * 2
    ? Math.abs(Math.sin((since / HOP_MS) * Math.PI)) * HOP_ART_PX
    : 0
}
