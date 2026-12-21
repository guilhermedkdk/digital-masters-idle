import { describe, expect, it } from 'vitest'
import { sampleState } from '../test/state'
import { levelUps, newborn } from './moments'

describe('levelUps', () => {
  it('tells the team members whose level went up, as they were before', () => {
    const before = sampleState()
    const after = sampleState()
    const [, gabumon] = after.digimon
    if (gabumon) gabumon.level = 6
    expect(levelUps(before, after)).toEqual([{ slot: 2, level: 6, before: before.digimon[1] }])
  })

  it('counts the slots as the field does, skipping a member that is gone', () => {
    const before = sampleState()
    const after = sampleState()
    after.farm.team = ['gone', 'd2']
    const [, gabumon] = after.digimon
    if (gabumon) gabumon.level = 5
    expect(levelUps(before, after).map(({ slot }) => slot)).toEqual([1])
  })

  it('leaves out who is off the team, who kept the level and who changed form', () => {
    const before = sampleState()
    const after = sampleState()
    after.farm.team = ['d1']
    const [agumon, gabumon] = after.digimon
    if (agumon) Object.assign(agumon, { species: 'greymon', level: 5 })
    if (gabumon) gabumon.level = 9
    expect(levelUps(before, after)).toEqual([])
  })
})

describe('newborn', () => {
  it('is the newest Digimon of the species the last egg hatched into', () => {
    const state = sampleState()
    const [agumon] = state.digimon
    if (agumon) state.digimon.push({ ...agumon, id: 'd3', level: 1 })
    state.sinceLastVisit.hatched = ['agumon']
    expect(newborn(state)?.id).toBe('d3')
  })

  it('is nobody when no egg hatched', () => {
    expect(newborn(sampleState())).toBeNull()
  })
})
