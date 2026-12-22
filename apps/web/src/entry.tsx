import { fill, sprites, texts, world } from '@dmi/content'
import type { GameState, PendingSignup, SignInOptions } from '@dmi/protocol'
import { type CSSProperties, type FormEvent, useEffect, useId, useState } from 'react'
import { type Api, ApiError } from './api'
import { HoloBackdrop } from './game/backdrop'
import { lineageOf } from './game/lineage'
import { SpeciesTile } from './game/tile'
import { moves } from './motion'
import { preload, speciesFiles, tamerFiles } from './preload'
import {
  AccountMedal,
  Alert,
  ArtIcon,
  Closeup,
  DiscordMark,
  Standing,
  TamerFigure,
  TamerPortrait,
} from './ui'

function errorText(error: unknown): string {
  const code = error instanceof ApiError ? error.code : 'unknown'
  return texts.errors[code] ?? texts.errors.unknown ?? ''
}

const NO_OPTIONS: SignInOptions = { discord: true, guest: false, dev: false }

// The reason an OAuth sign-in came back home with, from `?erro=`; reading it has no side effect,
// so React may call it twice.
function readReturned(): string | null {
  const code = new URLSearchParams(window.location.search).get('erro')
  if (code === null) return null
  return texts.ui.signIn.returned[code] ?? texts.errors.unknown ?? ''
}

/**
 * The title screen: the painted backdrop (one for landscape screens, one for portrait) and the doors
 * the server has open: Discord for the invited, the guest and, in development, any user name.
 */
export function SignIn({ api, onSignedIn }: { api: Api; onSignedIn: () => void }) {
  const [returned] = useState(readReturned)
  const [options, setOptions] = useState<SignInOptions | null>(null)
  const [devUser, setDevUser] = useState('tester')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    // The reason shows once; a reload starts clean.
    const url = new URL(window.location.href)
    if (!url.searchParams.has('erro')) return
    url.searchParams.delete('erro')
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`)
  }, [])

  useEffect(() => {
    let live = true
    api.signInOptions().then(
      (answer) => live && setOptions(answer),
      () => live && setOptions(NO_OPTIONS),
    )
    return () => {
      live = false
    }
  }, [api])

  async function enter(request: () => Promise<void>) {
    setBusy(true)
    try {
      await request()
      onSignedIn()
    } catch (caught) {
      setError(errorText(caught))
      setBusy(false)
    }
  }

  function devLogin(event: FormEvent) {
    event.preventDefault()
    void enter(() => api.devLogin(devUser))
  }

  const alert = error ?? returned
  return (
    <main className="entry entry-title-screen">
      <picture className="entry-art">
        <source media="(max-aspect-ratio: 1/1)" srcSet="/brand/login-mobile.webp" />
        <img src="/brand/login-pc.webp" alt="" />
      </picture>
      <div className="entry-door">
        <h1 className="visually-hidden">{texts.gameTitle}</h1>
        {alert ? <Alert className="entry-alert">{alert}</Alert> : null}
        {options ? (
          <div className="panel entry-card">
            <p className="entry-phase">{texts.ui.signIn.alpha}</p>
            {options.discord ? (
              <a className="entry-discord" href="/api/auth/discord">
                <DiscordMark size={28} />
                {texts.ui.signIn.discord}
              </a>
            ) : null}
            {options.guest ? (
              <>
                {options.discord ? (
                  <p className="entry-or">
                    <span>{texts.ui.signIn.or}</span>
                  </p>
                ) : null}
                <div className="entry-guest">
                  <button
                    className="button entry-guest-button"
                    type="button"
                    disabled={busy}
                    onClick={() => void enter(() => api.guestLogin())}
                  >
                    {texts.ui.signIn.guest}
                  </button>
                  <p className="muted">{texts.ui.signIn.guestNote}</p>
                </div>
              </>
            ) : null}
            {options.dev ? (
              <form className="entry-dev" onSubmit={devLogin}>
                <input
                  aria-label={texts.ui.signIn.devUser}
                  placeholder={texts.ui.signIn.devUser}
                  value={devUser}
                  onChange={(event) => setDevUser(event.target.value)}
                />
                <button className="button button-small" type="submit" disabled={busy}>
                  {texts.ui.signIn.devLogin}
                </button>
              </form>
            ) : null}
          </div>
        ) : null}
      </div>
    </main>
  )
}

// A starter on the stage draws at the share of its art the Tamers' stage gives a partner.
const STARTER_ART = 0.7
// The forms ahead stand whole in one box, as on the sheet's line, so a Champion and an Ultimate
// come out alike.
const AHEAD_FIGURE = { width: 104, height: 84 }
// The close-up's box in a tile narrower than the collection's: on a phone the pairs stand two by two.
const PHONE_TILE = '(max-width: 480px)'
const PHONE_TILE_ART = { width: 84, height: 70 }
// An account is born at this level; the plate's medal shows it before the server says so.
const FIRST_LEVEL = 1
// As long as `create-leave` in the stylesheet.
const LEAVE_MS = 180

function useMedia(query: string): boolean {
  const [matches, setMatches] = useState(() => window.matchMedia?.(query).matches ?? false)
  useEffect(() => {
    const media = window.matchMedia?.(query)
    if (!media) return
    const update = () => setMatches(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])
  return matches
}

// The forms a starter grows into along its first path, the next one first.
function aheadOf(species: string): string[] {
  const [path] = lineageOf(species, world).next
  if (!path) return []
  const [later] = path.later
  return later ? [path.step.species, later.species] : [path.step.species]
}

// Every pick's art, so choosing one never waits for it.
const PICK_FILES = world.starterGroups.flatMap((group) => [
  ...group.tamers.flatMap(tamerFiles),
  ...group.digimon.flatMap((species) => [species, ...aheadOf(species)]).flatMap(speciesFiles),
])

// One starter on the ground and, projected over it, the forms ahead of it as the sheet draws the
// ones still to come. Keyed by the species, so each pick plays the arrival again.
function StarterWing(props: { species: string; side: 'left' | 'right' }) {
  return (
    <div className="create-wing" data-side={props.side}>
      <div className="create-ahead">
        {aheadOf(props.species).map((form, index) => (
          <span
            key={form}
            className="create-ahead-form"
            style={{ '--step': index } as CSSProperties}
          >
            <span className="create-ahead-figure">
              <span className="create-ahead-pad" />
              <Closeup species={form} {...AHEAD_FIGURE} whole />
            </span>
            <span className="create-ahead-name">{texts.species[form] ?? form}</span>
          </span>
        ))}
      </div>
      <span className="create-wing-beam" />
      <span className="create-starter">
        <Standing species={props.species} height={160} art={STARTER_ART} animate />
      </span>
    </div>
  )
}

/**
 * The first choice of an account, laid out as the game's own table: the stage with the chosen pair
 * and Tamer on the first map, the four starter pairs on the table under it, and beside them the
 * Tamer, the plate with the nickname and the start.
 */
export function CreateAccount({
  api,
  onCreated,
  onSignedOut,
}: {
  api: Api
  onCreated: (state: GameState) => void
  onSignedOut: () => void
}) {
  const [groupId, setGroupId] = useState(world.starterGroups[0]?.id ?? '')
  const group = world.starterGroups.find(({ id }) => id === groupId)
  const [tamer, setTamer] = useState(group?.tamers[0] ?? '')
  const [nickname, setNickname] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [signup, setSignup] = useState<PendingSignup | null>(null)
  const hintId = useId()
  const tamerId = useId()
  const tileArt = useMedia(PHONE_TILE) ? PHONE_TILE_ART : undefined

  useEffect(() => preload(PICK_FILES), [])

  useEffect(() => {
    let live = true
    api.pendingSignup().then(
      (answer) => {
        if (!live) return
        setSignup(answer)
        // The suggestion fills an empty field only, never over what the player typed.
        if (answer.nickname) setNickname((typed) => typed || (answer.nickname ?? ''))
      },
      (caught: unknown) => {
        if (live && caught instanceof ApiError && caught.code === 'signed-out') onSignedOut()
      },
    )
    return () => {
      live = false
    }
  }, [api, onSignedOut])

  async function leave() {
    setBusy(true)
    try {
      await api.logout()
    } finally {
      onSignedOut()
    }
  }

  const guest = signup?.provider === 'guest'

  function chooseGroup(id: string) {
    setGroupId(id)
    setTamer(world.starterGroups.find((each) => each.id === id)?.tamers[0] ?? '')
  }

  async function submit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    try {
      const created = await api.createAccount({ nickname, starterGroup: groupId, tamer })
      if (!moves()) return onCreated(created)
      // The screen goes dark first, for the table to light up on.
      setLeaving(true)
      window.setTimeout(() => onCreated(created), LEAVE_MS)
    } catch (caught) {
      // The pending signup expired: only a new sign-in brings it back.
      if (caught instanceof ApiError && caught.code === 'signed-out') {
        onSignedOut()
        return
      }
      setError(errorText(caught))
      setBusy(false)
    }
  }

  const first = world.maps[0]
  const background = first ? sprites.backgrounds[first.id] : undefined
  const [left, right] = group?.digimon ?? []
  return (
    <main className={`entry create-entry${leaving ? ' create-leaving' : ''}`}>
      <HoloBackdrop stage=".create-stage" />
      <form className="create" onSubmit={submit}>
        <section
          className="create-stage"
          aria-label={texts.ui.createAccount.stage}
          style={background ? ({ '--ground': `url("${background}")` } as CSSProperties) : undefined}
        >
          <header className="create-stage-head">
            <h1>{texts.ui.createAccount.title}</h1>
            {first ? (
              <span className="create-stage-map">
                {fill(texts.ui.createAccount.firstMap, { map: texts.maps[first.id] ?? first.id })}
              </span>
            ) : null}
          </header>
          <div className="create-scene" aria-hidden="true">
            {left ? <StarterWing key={left} species={left} side="left" /> : null}
            {tamer ? (
              <span key={tamer} className="create-lead tamer-stage-tamer">
                <span className="tamer-stage-ring" />
                <TamerFigure tamer={tamer} />
              </span>
            ) : null}
            {right ? <StarterWing key={right} species={right} side="right" /> : null}
          </div>
        </section>
        <div className="create-table" role="radiogroup" aria-label={texts.ui.createAccount.group}>
          {world.starterGroups.map((each) => (
            <label key={each.id} className="create-pair">
              <input
                className="visually-hidden"
                type="radio"
                name="starter-group"
                value={each.id}
                checked={each.id === groupId}
                onChange={() => chooseGroup(each.id)}
              />
              <span className="create-pair-name">{texts.starterGroups[each.id]}</span>
              <span className="create-pair-tiles">
                {each.digimon.map((species) => (
                  <SpeciesTile
                    key={species}
                    species={species}
                    level={each.level}
                    animate={each.id === groupId}
                    {...(tileArt ? { art: tileArt } : {})}
                  />
                ))}
              </span>
            </label>
          ))}
        </div>
        <div className="create-side">
          <div className="create-brand">
            <img className="create-logo" src="/brand/logo.webp" alt={texts.gameTitle} />
          </div>
          <div className="panel create-tamer-panel">
            <span className="sheet-label" id={tamerId}>
              {texts.ui.createAccount.tamer}
            </span>
            <div className="create-tamers" role="radiogroup" aria-labelledby={tamerId}>
              {group?.tamers.map((id) => {
                const passive = world.tamers[id]?.passive
                return (
                  <label key={id} className="create-tamer">
                    <input
                      className="visually-hidden"
                      type="radio"
                      name="tamer"
                      value={id}
                      checked={id === tamer}
                      onChange={() => setTamer(id)}
                    />
                    <TamerPortrait tamer={id} height={96} animate={id === tamer} />
                    <span className="create-tamer-name">{texts.tamers[id]}</span>
                    {passive ? (
                      <span className="create-tamer-passive">
                        {fill(texts.passives[passive.kind] ?? '', {
                          bonus: Math.round(passive.bonus * 100),
                        })}
                      </span>
                    ) : null}
                  </label>
                )
              })}
            </div>
            <p className="muted small">{texts.ui.createAccount.alphaTamers}</p>
          </div>
          <div className="panel create-plate">
            <div className="create-plate-head">
              {tamer && first ? (
                <AccountMedal
                  portrait={{ kind: 'tamer', id: tamer }}
                  map={first.id}
                  level={FIRST_LEVEL}
                  percent={0}
                />
              ) : null}
              <label className="create-nickname">
                <span className="sheet-label">{texts.ui.createAccount.nickname}</span>
                <input
                  value={nickname}
                  onChange={(event) => setNickname(event.target.value)}
                  pattern="[A-Za-z0-9_]{3,16}"
                  maxLength={16}
                  required
                  autoComplete="nickname"
                  aria-describedby={hintId}
                />
              </label>
            </div>
            <p className="muted small" id={hintId}>
              {signup?.nickname && nickname === signup.nickname
                ? `${texts.ui.createAccount.suggested} `
                : null}
              {texts.ui.createAccount.nicknameHint}
            </p>
            {signup?.provider === 'discord' ? (
              <div className="create-identity create-identity-discord">
                <span className="create-identity-mark">
                  <DiscordMark size={22} />
                </span>
                <span className="create-identity-text">
                  <strong>{texts.ui.createAccount.discordTitle}</strong>
                  <span className="small">{texts.ui.createAccount.discordNote}</span>
                </span>
                <button
                  className="button button-small button-quiet"
                  type="button"
                  disabled={busy}
                  onClick={() => void leave()}
                >
                  {texts.ui.createAccount.leave}
                </button>
              </div>
            ) : null}
            {guest ? (
              <div className="create-identity create-identity-guest">
                <ArtIcon name="lock" size={36} />
                <span className="create-identity-text">
                  <strong>{texts.ui.createAccount.guestTitle}</strong>
                  <span className="small">{texts.ui.createAccount.guestNote}</span>
                </span>
              </div>
            ) : null}
          </div>
          {error ? <Alert>{error}</Alert> : null}
          <button className="button button-primary create-start" type="submit" disabled={busy}>
            {guest ? texts.ui.createAccount.startGuest : texts.ui.createAccount.start}
          </button>
        </div>
      </form>
    </main>
  )
}
