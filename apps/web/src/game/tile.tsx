import { classification, texts, world } from '@dmi/content'
import type { DigimonView } from '@dmi/protocol'
import type { CSSProperties, ReactNode } from 'react'
import { ArtIcon, Closeup, Emblem, GradeCrest, LevelSeal } from '../ui'
import { useStageHp } from './stage-hp'

// The close-up is laid out for a tile of this size and centred in any other.
const ART = { width: 132, height: 108 }

// Shorter names than this are not set any larger.
const SHORT_NAME = 6

// The plate sets a name as large as its length lets it be on the tile.
const plateStyle = (name: string) =>
  ({ '--len': Math.max(name.length, SHORT_NAME) }) as CSSProperties

// The field a tile draws its Digimon on: the close-up over the faint emblem of its element.
function TileField(props: {
  species: string
  width: number
  height: number
  animate?: boolean
  children?: ReactNode
}) {
  const element = classification[props.species]?.element
  return (
    <span className="digi-tile-art digi-field">
      {element ? (
        <img
          className="digi-tile-backdrop"
          src={`/emblems/element-${element}.webp`}
          alt=""
          draggable={false}
        />
      ) : null}
      <Closeup
        species={props.species}
        width={props.width}
        height={props.height}
        animate={props.animate === true}
      />
      {props.children}
    </span>
  )
}

// What every tile shows of its Digimon, owned or only offered.
function TileFace(props: {
  species: string
  /** Left out for a species with no Digimon behind it. */
  level?: number
  art?: { width: number; height: number } | undefined
  animate?: boolean
  turn?: number | undefined
  /** The marks only an owned Digimon has, under the emblems. */
  marks?: ReactNode
  children?: ReactNode
}) {
  const { species, turn } = props
  const affinity = world.species[species]?.affinity ?? 'free'
  const element = classification[species]?.element
  const name = texts.species[species] ?? species
  return (
    <span className="digi-tile-face">
      <TileField species={species} {...(props.art ?? ART)} animate={props.animate === true}>
        {turn ? (
          <span className="turn-numeral digi-tile-turn numeric" aria-hidden="true">
            {turn}
          </span>
        ) : null}
      </TileField>
      {props.level === undefined ? null : <LevelSeal level={props.level} />}
      {turn ? null : (
        <span className="digi-tile-marks">
          <Emblem kind="affinity" id={affinity} size={22} />
          {element ? <Emblem kind="element" id={element} size={22} /> : null}
          {props.marks}
        </span>
      )}
      {props.children}
      <span className="digi-tile-name" style={plateStyle(name)}>
        {name}
      </span>
    </span>
  )
}

/**
 * A Digimon the player owns as the one tile of the game: its close-up on the field of its affinity
 * with its element faint behind, the level seal, the marks of what it is and its name on the plate.
 * The collection lists them, the box beside the rail offers them and the rail holds the team in
 * them: there `turn`, the place on the field, stands hollow over the corner in the marks' stead.
 */
export function DigimonTile(props: {
  digimon: DigimonView
  pressed?: boolean
  disabled?: boolean
  /** Why it cannot be picked, over the close-up. */
  note?: string
  turn?: number
  /** On the team: the tile glows and carries the team's emblem, where a list mixes both. */
  onTeam?: boolean
  onClick: () => void
}) {
  const { digimon, pressed } = props
  const hp = useStageHp(digimon)
  return (
    <button
      type="button"
      className="digi-tile"
      data-affinity={world.species[digimon.species]?.affinity ?? 'free'}
      data-fallen={hp === 0}
      data-team={props.onTeam}
      aria-pressed={pressed}
      disabled={props.disabled}
      onClick={props.onClick}
    >
      <TileFace
        species={digimon.species}
        level={digimon.level}
        animate={pressed === true}
        turn={props.turn}
        marks={digimon.origin ? <GradeCrest grade={digimon.origin.grade} /> : null}
      >
        {digimon.favorite ? (
          <span className="digi-tile-star">
            <span aria-hidden="true">★</span>
            <span className="visually-hidden">{texts.ui.collection.favorite}</span>
          </span>
        ) : null}
        {props.onTeam ? (
          <span className="digi-tile-team">
            <ArtIcon name="team" size={30} />
            <span className="visually-hidden">{texts.ui.collection.onTeam}</span>
          </span>
        ) : null}
        {props.note ? <span className="digi-tile-note">{props.note}</span> : null}
      </TileFace>
    </button>
  )
}

/**
 * The tile of a species nobody owns yet, where a screen offers it (the starter pairs): the same
 * face, and no button of its own. `art` is the close-up's box in a tile smaller than the collection's.
 */
export function SpeciesTile(props: {
  species: string
  level: number
  animate?: boolean
  art?: { width: number; height: number }
}) {
  return (
    <span className="digi-tile" data-affinity={world.species[props.species]?.affinity ?? 'free'}>
      <TileFace
        species={props.species}
        level={props.level}
        animate={props.animate === true}
        art={props.art}
      />
    </span>
  )
}

/** A species to pick in the book: the tile with no level and no marks of an owned Digimon. */
export function SpeciesKey(props: { species: string; pressed: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      className="digi-tile"
      data-affinity={world.species[props.species]?.affinity ?? 'free'}
      aria-pressed={props.pressed}
      onClick={props.onClick}
    >
      <TileFace species={props.species} animate={props.pressed} />
    </button>
  )
}
