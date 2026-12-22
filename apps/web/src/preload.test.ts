import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { sprites, world } from '@dmi/content'
import { expect, test } from 'vitest'
import { enemyFiles, speciesFiles, tamerFiles, windowFiles } from './preload'

test('every file asked for ahead of its screen exists', () => {
  const files = [
    ...windowFiles,
    ...world.maps.flatMap(({ id }) => enemyFiles(id)),
    ...Object.keys(sprites.tamers).flatMap(tamerFiles),
    ...Object.keys(sprites.species).flatMap(speciesFiles),
  ]
  const missing = files.filter(
    (file) => !existsSync(resolve(import.meta.dirname, `../public${file}`)),
  )
  expect(missing).toEqual([])
})
