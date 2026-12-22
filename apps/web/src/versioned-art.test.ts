import { expect, test } from 'vitest'
import { versionPaths } from '../versioned-art'

const at = (code: string) => versionPaths(code, ['icons', 'maps'], 'abc')

test('an art path gets the version whatever quotes it stands in', () => {
  expect(at('src="/icons/egg.webp"')).toBe('src="/art/abc/icons/egg.webp"')
  expect(at('`/icons/egg.webp`')).toBe('`/art/abc/icons/egg.webp`')
  expect(at('{"ground":"/maps/forest/g/"}')).toBe('{"ground":"/art/abc/maps/forest/g/"}')
  expect(at('url(/maps/forest.webp)')).toBe('url(/art/abc/maps/forest.webp)')
})

test('what is not art keeps its path', () => {
  for (const code of ["'/api/maps/x'", "'./maps/x'", "'/mapsy/x'", 'a /icons/ b'])
    expect(at(code)).toBe(code)
})
