import type { BattleLog } from '@dmi/game'
import { expect, test } from 'vitest'
import type { BattleScene } from './scene'
import { fallAt, fallOf, heldUntil, INTRO_MS, showAt, stageScene, walkWindow } from './show'

function log(outcome: BattleLog['outcome'] = 'victory'): BattleLog {
  return {
    outcome,
    endMs: 8000,
    start: { allies: [{ maxHp: 100, hp: 100 }], enemies: [{ maxHp: 100, hp: 100 }] },
    events: [],
    end: { allies: [100], enemies: [0] },
  }
}

function scene(over: Partial<BattleScene> = {}): BattleScene {
  const index = over.index ?? 4
  const kind = over.kind ?? 'farm'
  return {
    key: `${kind}-run-${index}`,
    index,
    kind,
    mode: 'boss',
    map: 'forest',
    log: log(),
    startsAt: 10_000,
    allies: [{ species: 'agumon', size: 100 }],
    enemies: [{ species: 'goblimon', size: 100, level: 8 }],
    ...over,
  }
}

test('a common battle goes on the stage as the state tells it', () => {
  const farm = scene({ mode: 'farm' })
  expect(stageScene({ shown: null, live: farm, now: 9_000 })).toBe(farm)
  expect(stageScene({ shown: farm, live: null, now: 9_000 })).toBeNull()
})

test('the battle of a team that just changed takes the stage afresh, even from a boss outcome', () => {
  const shown = scene({ staging: { introAt: null, outro: true } })
  const live = scene({ index: 5, mode: 'farm', startsAt: 21_000 })
  const input = { shown, live, now: 19_000 }
  expect(stageScene(input)).toBe(shown)
  const fresh = stageScene({ ...input, restartAt: 21_000 })
  expect(fresh).toMatchObject({ key: live.key, startsAt: 21_000, fresh: true })
  // It stays as it is while it plays.
  expect(stageScene({ ...input, shown: fresh, restartAt: 21_000 })).toBe(fresh)
})

test('a boss seen before it starts opens with the VS cut, as late as the cut needs', () => {
  // Seen 1.1 s before its start: the cut takes 2.25 s, so the fight is staged 1.15 s late.
  const staged = stageScene({ shown: null, live: scene(), now: 8_900 })
  expect(staged).toMatchObject({
    startsAt: 8_900 + INTRO_MS,
    lagMs: INTRO_MS - 1_100,
    staging: { introAt: 8_900, outro: true },
  })
  // The same battle told again keeps its staging.
  expect(staged && stageScene({ shown: staged, live: scene(), now: 9_500 })).toBe(staged)
})

test('a boss seen with time to spare starts on time, its cut just before', () => {
  expect(stageScene({ shown: null, live: scene(), now: 5_000 })).toMatchObject({
    startsAt: 10_000,
    lagMs: 0,
    staging: { introAt: 10_000 - INTRO_MS },
  })
})

test('a boss joined under way has no cut and no lag', () => {
  expect(stageScene({ shown: null, live: scene(), now: 12_000 })).toMatchObject({
    startsAt: 10_000,
    lagMs: 0,
    staging: { introAt: null, outro: true },
  })
})

test('a called boss opens with the cut whole, however late the stage gets to it', () => {
  const live = scene({ index: 5, startsAt: 20_000 })
  const cut = { lagMs: INTRO_MS + 700, staging: { introAt: 20_700, outro: true } }
  // The answer that tells the boss took longer than the rest.
  const onTime = scene({ mode: 'farm' })
  expect(stageScene({ shown: onTime, live, now: 20_700 })).toMatchObject(cut)
  // The stage itself runs late: its battle ends there after the boss began on the server.
  const late = scene({ mode: 'farm', startsAt: 12_700, lagMs: 2_700 })
  expect(stageScene({ shown: late, live, now: 20_699 })).toBe(late)
  expect(stageScene({ shown: late, live, now: 20_700 })).toMatchObject(cut)
})

test('a common battle still ahead on a late stage gives its place to the boss', () => {
  // The server fought it already; the player only saw the team walking there.
  const ahead = scene({ mode: 'farm', startsAt: 30_000, lagMs: 20_000 })
  const live = scene({ index: 5, startsAt: 29_000 })
  expect(stageScene({ shown: ahead, live, now: 28_000 })).toMatchObject({ mode: 'boss', index: 5 })
  expect(stageScene({ shown: ahead, live, now: 30_000 })).toBe(ahead)
})

test('a farm boss holds the stage through its outcome, though the farm moved on', () => {
  const boss = stageScene({ shown: null, live: scene(), now: 8_900 })
  if (!boss?.staging) throw new Error('not staged')
  const next = scene({ mode: 'farm', index: 5, startsAt: 20_000 })
  const reallyEnded = 10_000 + 8_000
  expect(stageScene({ shown: boss, live: next, now: reallyEnded + 100 })).toBe(boss)
  expect(stageScene({ shown: boss, live: next, now: heldUntil(boss) - 1 })).toBe(boss)
  // Only the player stops the farm: the Hub never waits for an outcome.
  expect(stageScene({ shown: boss, live: null, now: heldUntil(boss) - 1 })).toBeNull()
  expect(heldUntil(boss)).toBe(boss.startsAt + 8_000 + 4_420)
})

test('the farm battle after a boss is staged whole, once the outcome left and the team walked', () => {
  const boss = stageScene({ shown: null, live: scene(), now: 8_900 })
  if (!boss) throw new Error('not staged')
  // On the server it starts when the rest ends, long before the outcome leaves the stage.
  const next = scene({ mode: 'farm', index: 5, startsAt: 10_000 + 8_000 + 2_000 })
  const walkMs = () => 1_000
  const staged = stageScene({ shown: boss, live: next, now: heldUntil(boss), walkMs })
  const startsAt = heldUntil(boss) + 300 + 1_000
  expect(staged).toEqual({ ...next, startsAt, lagMs: startsAt - next.startsAt })
  // A farm boss does not walk the team on: the battle that follows does.
  expect(walkWindow(boss, 1_000).leavesAt).toBe(Number.POSITIVE_INFINITY)
})

test('a stage running late plays each battle whole and wins the lag back on the rests', () => {
  const walkMs = () => 1_000
  const late = scene({ mode: 'farm', index: 5, startsAt: 24_000, lagMs: 4_000 })
  const stagedEnd = 24_000 + 8_000
  const next = scene({ mode: 'farm', index: 6, startsAt: stagedEnd - 4_000 + 2_000 })
  // The state moved on while the stage still plays the battle: it stays until it is over there.
  expect(stageScene({ shown: late, live: next, now: stagedEnd - 1, walkMs })).toBe(late)
  // The rest of 2 s is cut to the walk and a beat, 0.7 s of the lag won back.
  expect(stageScene({ shown: late, live: next, now: stagedEnd, walkMs })).toMatchObject({
    startsAt: stagedEnd + 1_300,
    lagMs: 3_300,
  })
  expect(walkWindow(late, 1_000).leavesAt).toBe(stagedEnd + 1_300)

  // With little lag left the next battle is on time again, and the rest is whole.
  const nearly = scene({ mode: 'farm', index: 5, startsAt: 20_500, lagMs: 500 })
  const onTime = scene({ mode: 'farm', index: 6, startsAt: 20_500 + 8_000 - 500 + 2_000 })
  expect(stageScene({ shown: nearly, live: onTime, now: 28_500, walkMs })).toBe(onTime)
  expect(walkWindow(nearly, 1_000).leavesAt).toBe(onTime.startsAt)
})

test('a battle the late stage never showed is walked past, to the one the farm is on', () => {
  const late = scene({ mode: 'farm', index: 5, startsAt: 24_000, lagMs: 6_000 })
  const live = scene({ mode: 'farm', index: 7, startsAt: 31_000 })
  expect(stageScene({ shown: late, live, now: 32_000 })).toMatchObject({
    startsAt: 33_300,
    lagMs: 2_300,
    from: 5,
  })
})

test('a stage on time joins the battle the farm is on, however far it moved', () => {
  const shown = scene({ mode: 'farm', index: 5 })
  const live = scene({ mode: 'farm', index: 40, startsAt: 500_000 })
  expect(stageScene({ shown, live, now: 501_000 })).toBe(live)
})

test('a state that changes before the boss really ended takes the stage at once', () => {
  const boss = stageScene({ shown: null, live: scene(), now: 8_900 })
  const other = scene({ mode: 'farm', index: 0, key: 'farm-other-0', startsAt: 15_000 })
  expect(stageScene({ shown: boss, live: other, now: 14_000 })).toBe(other)
  expect(stageScene({ shown: boss, live: null, now: 14_000 })).toBeNull()
})

test('another farm takes the stage as the state tells it, even after a boss', () => {
  const boss = stageScene({ shown: null, live: scene(), now: 8_900 })
  if (!boss) throw new Error('not staged')
  const other = scene({ mode: 'farm', index: 0, key: 'farm-other-0', startsAt: 20_000 })
  expect(stageScene({ shown: boss, live: other, now: heldUntil(boss) })).toBe(other)
})

test('a move to another map takes the stage at once, even from a boss outcome', () => {
  const boss = stageScene({ shown: null, live: scene(), now: 8_900 })
  if (!boss) throw new Error('not staged')
  // The farm's count goes on across maps; the battle on the new map is a new one all the same.
  const moved = scene({ mode: 'farm', index: 5, map: 'mountain', key: 'farm-run-mountain-5' })
  expect(stageScene({ shown: boss, live: moved, now: heldUntil(boss) - 1_000 })).toBe(moved)
})

test('a Hunt opens with the cut on its first battle and keeps that lag through the others', () => {
  const first = stageScene({
    shown: null,
    live: scene({ kind: 'hunt', index: 0 }),
    now: 9_750,
  })
  expect(first).toMatchObject({ lagMs: 2_000, staging: { introAt: 9_750, outro: false } })
  const second = scene({ kind: 'hunt', index: 1, startsAt: 20_000 })
  // The first battle stays until it is over on the stage, then the second comes in as late.
  expect(stageScene({ shown: first, live: second, now: 19_000 })).toBe(first)
  expect(stageScene({ shown: first, live: second, now: 20_100 })).toMatchObject({
    startsAt: 22_000,
    lagMs: 2_000,
    staging: { introAt: null, outro: false },
  })
})

test('a Hunt joined after its first battle has no cut', () => {
  const live = scene({ kind: 'hunt', index: 3 })
  expect(stageScene({ shown: null, live, now: 9_000 })).toMatchObject({
    lagMs: 0,
    staging: { introAt: null, outro: false },
  })
})

test('the cut veils the fighters, then the plates come up for the fight', () => {
  const boss = stageScene({ shown: null, live: scene(), now: 8_900 })
  if (!boss) throw new Error('not staged')
  const at = (ms: number) => showAt(boss, 8_900 + ms)
  expect(at(100)).toEqual({ vs: 'in', veiled: true, hud: false, outro: null, mood: 'vs' })
  expect(at(1_950)).toEqual({ vs: 'out', veiled: false, hud: false, outro: null, mood: 'none' })
  expect(at(2_100)).toMatchObject({ vs: 'out', hud: true })
  expect(at(3_000)).toEqual({ vs: null, veiled: false, hud: true, outro: null, mood: 'none' })
})

test('a farm boss ends on its outcome: the plates leave, the band holds and goes', () => {
  const boss = stageScene({ shown: null, live: scene(), now: 12_000 })
  if (!boss) throw new Error('not staged')
  const after = (ms: number) => showAt(boss, 18_000 + ms)
  expect(after(500)).toMatchObject({ hud: true, outro: null, mood: 'none' })
  expect(after(800)).toMatchObject({ hud: true, outro: null, mood: 'victory' })
  expect(after(1_000)).toMatchObject({ hud: false, outro: 'in', mood: 'victory' })
  expect(after(4_100)).toMatchObject({ outro: 'out', mood: 'none' })
  expect(after(4_500)).toMatchObject({ outro: null })

  // A defeat is told apart, the same way after any farm battle.
  const lost = { ...boss, log: log('defeat') }
  expect(showAt(lost, 18_000 + 2_000)).toMatchObject({ hud: false, outro: null, mood: 'none' })
})

// The server puts the battle after a defeat 14 s away: 2.4 s for the word, 10 s for the count and
// the walk back in.
const lostFarm = scene({ mode: 'farm', log: log('defeat') })
const afterLoss = scene({ mode: 'farm', index: 5, startsAt: 18_000 + 14_000 })

test('a lost farm battle holds the stage through its count, then the farm opens afresh', () => {
  const at = (now: number) => stageScene({ shown: lostFarm, live: afterLoss, now })
  expect(at(18_100)).toBe(lostFarm)
  expect(at(18_000 + 12_399)).toBe(lostFarm)
  expect(at(18_000 + 12_400)).toEqual({ ...afterLoss, fresh: true })
  // The Hub and an Altar never wait for it.
  expect(stageScene({ shown: lostFarm, live: null, now: 20_000 })).toBeNull()
  const hunt = scene({ kind: 'hunt', index: 0, startsAt: 20_000 })
  expect(stageScene({ shown: lostFarm, live: hunt, now: 20_000 })).toMatchObject({ kind: 'hunt' })
})

test('a boss staged late and lost still counts its ten seconds whole', () => {
  const boss = stageScene({ shown: null, live: scene({ log: log('defeat') }), now: 8_900 })
  if (!boss) throw new Error('not staged')
  const until = boss.startsAt + 8_000 + 12_400
  expect(fallOf(boss, 20_000)).toEqual({
    opensAt: until - 11_600,
    countsAt: until - 10_000,
    endsAt: until,
  })
  const next = stageScene({ shown: boss, live: afterLoss, now: until })
  expect(next).toMatchObject({ startsAt: until + 1_500, fresh: true })
})

test('a page opened in the middle of the count joins it', () => {
  const waiting = stageScene({ shown: null, live: afterLoss, now: 25_000 })
  expect(waiting).toEqual({ ...afterLoss, waits: true })
  const fall = fallOf(waiting, 25_000)
  expect(fall?.endsAt).toBe(18_000 + 12_400)
  expect(fall && fallAt(fall, 25_000)).toMatchObject({ phase: 'count', left: 6 })
  // Once the battle starts, only its own defeat counts; an ordinary rest is no defeat.
  expect(fallOf(waiting, afterLoss.startsAt)).toBeNull()
  expect(fallOf(stageScene({ shown: null, live: scene(), now: 8_000 }), 8_000)).toBeNull()
})

test('the count goes from ten to one, a second each, and brings the team back whole', () => {
  const fall = fallOf(lostFarm, 18_000)
  if (!fall) throw new Error('no fall')
  const at = (ms: number) => fallAt(fall, 18_000 + ms)
  expect(at(500)).toMatchObject({ phase: 'before', nextAt: 18_800 })
  expect(at(800)).toMatchObject({ phase: 'told', risen: 0, nextAt: 20_400 })
  expect(at(2_400)).toEqual({ phase: 'count', left: 10, risen: 0.1, nextAt: 21_400 })
  expect(at(3_400)).toMatchObject({ phase: 'count', left: 9 })
  expect(at(11_400)).toMatchObject({ phase: 'count', left: 1, risen: 1 })
  expect(at(12_300)).toMatchObject({ phase: 'out', left: 1, nextAt: 30_400 })
  expect(at(12_400)).toMatchObject({ phase: 'over', nextAt: null })
})

test('a Hunt battle keeps its plates up and plays no outcome', () => {
  const live = scene({ kind: 'hunt', index: 2 })
  const staged = stageScene({ shown: null, live, now: 9_000 })
  if (!staged) throw new Error('not staged')
  expect(showAt(staged, 9_500)).toMatchObject({ vs: null, hud: true })
  expect(showAt(staged, 19_500)).toEqual({
    vs: null,
    veiled: false,
    hud: true,
    outro: null,
    mood: 'none',
  })
})

test('the team arrives behind the cut, and a Hunt walks on over the whole rest', () => {
  const boss = stageScene({ shown: null, live: scene(), now: 8_900 })
  if (!boss) throw new Error('not staged')
  expect(walkWindow(boss, 1_000).arrivesAt).toBe(8_900 + 1_750)
  const hunt = stageScene({ shown: null, live: scene({ kind: 'hunt', index: 2 }), now: 9_000 })
  if (!hunt) throw new Error('not staged')
  expect(walkWindow(hunt, 1_000)).toEqual({ arrivesAt: 10_000, leavesAt: 10_000 + 8_000 + 2_000 })
  // A common battle on time is as the walk itself tells it.
  const farm = scene({ mode: 'farm' })
  expect(walkWindow(farm, 1_700)).toEqual({ arrivesAt: 10_000, leavesAt: 10_000 + 8_000 + 2_000 })
})
