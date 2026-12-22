import {
  cardFrameArt,
  emblemArt,
  iconArt,
  lineArt,
  moveArt,
  moveKinds,
  sprites,
  world,
} from '@dmi/content'

const asked = new Set<string>()

/**
 * Brings art into the browser's cache before the screen that shows it, behind whatever the current
 * screen is asking for. It takes no memory: nothing is decoded until it is drawn.
 */
export function preload(files: readonly string[]) {
  for (const file of files) {
    if (asked.has(file)) continue
    asked.add(file)
    const picture = new Image()
    picture.fetchPriority = 'low'
    picture.src = file
  }
}

/** Both strips of a Tamer: a figure turns on the one and stands on the other. */
export function tamerFiles(tamer: string): string[] {
  const strips = sprites.tamers[tamer]
  return strips ? [strips.turn.file, strips.idle.file] : []
}

/** The strip a species faces the camera on. */
export function speciesFiles(species: string): string[] {
  const file = sprites.species[species]?.se.idle.file
  return file ? [file] : []
}

/** Whoever a map's battles bring in, boss included, and the blows they strike. */
export function enemyFiles(map: string): string[] {
  const def = world.maps.find(({ id }) => id === map)
  if (!def) return []
  const species = new Set([...def.enemies, ...(def.boss ?? []).map((each) => each.species)])
  const files = [...species].flatMap((id) => {
    const strips = sprites.species[id]?.se
    const looks = sprites.attacks[id]
    return [
      ...(strips ? [strips.idle, strips.hit, strips.fall, strips.skill] : []).flatMap((strip) =>
        strip.shadow ? [strip.file, strip.shadow.file] : [strip.file],
      ),
      ...(looks ? [looks.basic.effect, looks.skill.effect] : []).flatMap(
        (effect) => sprites.effects[effect]?.file ?? [],
      ),
    ]
  })
  return [...new Set(files)]
}

/** What the game's windows draw, besides the player's own Digimon. */
export const windowFiles: readonly string[] = [
  ...Object.keys(iconArt).map((icon) => `/icons/${icon}.webp`),
  ...Object.entries(emblemArt).flatMap(([kind, ids]) =>
    Object.keys(ids).map((id) => `/emblems/${kind}-${id}.webp`),
  ),
  ...Object.keys(moveArt).flatMap((element) =>
    moveKinds.map((kind) => `/moves/${element}-${kind}.webp`),
  ),
  ...Object.keys(cardFrameArt).map((affinity) => `/frames/${affinity}.webp`),
  ...Object.keys(lineArt).flatMap((line) => [`/eggs/${line}.webp`, `/dna/${line}.webp`]),
  ...Object.keys(sprites.tamers).flatMap(tamerFiles),
  ...Object.values(sprites.backgrounds),
]
