import { type HubPointId, type IconArt, sprites, texts, world } from '@dmi/content'
import { type BattleLog, HUNT_LINK_MS, OUT_OF_COMBAT_MS } from '@dmi/game'
import type { AdminAccess, GameState } from '@dmi/protocol'
import {
  memo,
  type Ref,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { type Api, ApiError } from '../api'
import { DefeatShow } from '../battle/DefeatShow'
import { OutcomeWord } from '../battle/OutcomeWord'
import {
  type BattleScene,
  type BattleView,
  type BossSpoils,
  farmScene,
  huntScene,
  isHunting,
  nextAction,
} from '../battle/scene'
import { fallOf, heldUntil, stageScene } from '../battle/show'
import { walkMsTo } from '../battle/walk'
import type { HubView } from '../hub/view'
import { moves, Projected, whenDrawn } from '../motion'
import { enemyFiles, preload, speciesFiles, windowFiles } from '../preload'
import { Alert, ArtIcon } from '../ui'
import { HoloBackdrop } from './backdrop'
import { HuntStatus } from './hunts'
import { type LevelUp, levelUps, newborn } from './moments'
import { ChatPanel, IncubatorPanel, type PlateOption, TamerPanel, TeamDock } from './panels'
import { type Open, type ScreenId, Screens } from './screens'
import { type BossClock, BossComing, MapEarningsPeek, NextNotice } from './stage-head'
import { StageHpProvider } from './stage-hp'
import { useStageLoot } from './stage-loot'
import { StageOptions, useStageEffects } from './stage-options'

const POLL_MS = 30_000
// Half the window in which a Hunt battle still counts: a missing request ends the Hunt (HUNT10).
const HUNT_POLL_MS = HUNT_LINK_MS / 2
const AFTER_BATTLE_MS = 800
const RETRY_MS = 4000
// A Hunt battle's result: shorter than the rest before the next battle, which already shows behind it.
const BOSS_RESULT_MS = 2500
const TOAST_MS = 3500
// The table lights up once, as the game comes in: its last part is lit by then.
const ARRIVAL_MS = 900
// A level going up plays on the card and on the field, then on the plate: over by then.
const LEVEL_UP_MS = 2000
const ACCOUNT_UP_MS = 1500

const walkMs = (map: string, index: number) => walkMsTo(sprites.walks[map], index)

// Who fights and under which Tamer: another answer means the server dropped the battle under way.
const lineupOf = ({ farm, digimon, account }: GameState) =>
  [
    account.activeTamer,
    ...farm.team.map((id) => `${id}:${digimon.find((each) => each.id === id)?.species}`),
  ].join()

/** Runs a request and hands back the new state, or the player-facing reason it was refused. */
export type Run = <T>(request: () => Promise<T>) => Promise<T | null>

/** Runs a request that answers the game state and applies it; null when it failed. */
export type Act = (request: () => Promise<GameState>) => Promise<GameState | null>

// The screen each point of the Hub opens; the shop is the potions on top of Itens.
const HUB_SCREEN: Record<HubPointId, ScreenId> = {
  shop: 'items',
  eggs: 'eggs',
  hunts: 'hunts',
  maps: 'maps',
}

const MENU: { id: ScreenId; icon: IconArt; label: string }[] = [
  { id: 'team', icon: 'team', label: texts.ui.nav.team },
  { id: 'eggs', icon: 'eggs', label: texts.ui.nav.eggs },
  { id: 'maps', icon: 'maps', label: texts.ui.nav.maps },
  { id: 'hunts', icon: 'hunts', label: texts.ui.nav.hunts },
  { id: 'collection', icon: 'collection', label: texts.ui.nav.collection },
  { id: 'items', icon: 'items', label: texts.ui.nav.items },
  { id: 'tamers', icon: 'tamers', label: texts.ui.nav.tamers },
]

/**
 * The game screen: a table with the battle on its field and the team in front of the player.
 * Whatever the player opens rises over the lower half while the battle keeps running above it;
 * every action returns the new state, which replaces the old one.
 */
export function Game(props: {
  api: Api
  initial: GameState
  Battle: BattleView
  Hub: HubView
  onSignedOut: () => void
}) {
  const { api, Battle, Hub, onSignedOut } = props
  const [state, setState] = useState(props.initial)
  const [offset, setOffset] = useState(props.initial.now - Date.now())
  // `request` counts the openings, so asking again for the window already open starts it afresh.
  const [open, setOpen] = useState<{
    screen: ScreenId
    focus?: string | undefined
    request?: number
  } | null>(null)
  const [error, setError] = useState<string | null>(null)
  // What of the admin panel the server opens to this account; closed until it answers.
  const [access, setAccess] = useState<AdminAccess>({ tools: false, allowlist: false })
  useEffect(() => {
    let live = true
    api.adminAccess().then(
      (answer) => live && setAccess(answer),
      () => undefined,
    )
    return () => {
      live = false
    }
  }, [api])
  const admin = access.tools || access.allowlist
  useEffect(() => preload(enemyFiles(state.farm.map)), [state.farm.map])
  useEffect(() => {
    preload([
      ...windowFiles,
      ...props.initial.digimon.flatMap((each) => speciesFiles(each.species)),
    ])
  }, [props.initial])
  const [toast, setToast] = useState<{ text: string; key: number } | null>(null)
  const [arriving, setArriving] = useState(moves)
  useEffect(() => {
    const timer = window.setTimeout(() => setArriving(false), ARRIVAL_MS)
    return () => window.clearTimeout(timer)
  }, [])
  const [, setTick] = useState(0)

  // The state as last applied, for what the next one changes.
  const stateRef = useRef(props.initial)
  // Counts the levels that went up, so one never passes for the one before it.
  const moment = useRef(0)
  // A Digimon just born stands where the incubator was until the player meets it; `egg` is the
  // egg it left, when it hatched with the game open.
  const [born, setBorn] = useState<{ id: string; egg: GameState['incubator'] } | null>(() => {
    const digimon = newborn(props.initial)
    return digimon ? { id: digimon.id, egg: null } : null
  })
  const [risen, setRisen] = useState<{ key: number; ups: LevelUp[] } | null>(null)
  const [rose, setRose] = useState<{ key: number; level: number; xp: number } | null>(null)
  useEffect(() => {
    if (!risen) return
    const timer = window.setTimeout(() => setRisen(null), LEVEL_UP_MS)
    return () => window.clearTimeout(timer)
  }, [risen])
  useEffect(() => {
    if (!rose) return
    const timer = window.setTimeout(() => setRose(null), ACCOUNT_UP_MS)
    return () => window.clearTimeout(timer)
  }, [rose])

  const serverNow = useCallback(() => Date.now() + offset, [offset])

  // The boss fight on the stage, for what a response says it paid.
  const stagedRef = useRef<BattleScene | null>(null)
  // When the battle of a team that just changed starts, for the stage to open afresh on it.
  const restartAt = useRef<number | null>(null)
  const [spoils, setSpoils] = useState<(BossSpoils & { key: string }) | null>(null)

  // When the request behind the state on screen left.
  const appliedAt = useRef(0)

  const apply = useCallback((next: GameState, sentAt: number) => {
    // The server read its clock somewhere between the request leaving and its answer arriving. The
    // offset holds still while it fits that window, so no clock on the screen twitches with each
    // answer's delay.
    const receivedAt = Date.now()
    setOffset((current) => Math.min(next.now - sentAt, Math.max(next.now - receivedAt, current)))
    const earned = next.sinceLastVisit
    const boss = stagedRef.current
    // The response that settles a staged farm boss tells its spoils, for the outcome to count.
    if (boss?.staging?.outro && earned.bossVictories > 0) {
      const { bits, dna, tickets, eggs } = earned
      setSpoils({ key: boss.key, bits, dna, tickets, eggs })
    }
    const before = stateRef.current
    // An answer overtaken by a later request tells the farm as it was before it.
    if (sentAt <= appliedAt.current && next.now < before.now) return
    appliedAt.current = sentAt
    stateRef.current = next
    setState(next)
    if (before.farm.status === 'farming' && lineupOf(before) !== lineupOf(next)) {
      restartAt.current = next.farm.nextBattleAt
    }
    const hatched = newborn(next)
    if (hatched) setBorn({ id: hatched.id, egg: before.incubator })
    // A new egg takes the incubator back.
    else if (next.incubator && next.incubator.startedAt !== before.incubator?.startedAt) {
      setBorn(null)
    }
    if (!moves()) return
    const ups = levelUps(before, next)
    if (ups.length > 0) {
      moment.current += 1
      setRisen({ key: moment.current, ups })
    }
    if (next.account.level > before.account.level) {
      const { level, xp } = before.account
      moment.current += 1
      setRose({ key: moment.current, level, xp })
    }
  }, [])

  const run: Run = useCallback(
    async (request) => {
      try {
        const result = await request()
        setError(null)
        return result
      } catch (caught) {
        const code = caught instanceof ApiError ? caught.code : 'unknown'
        if (code === 'signed-out') onSignedOut()
        setError(texts.errors[code] ?? texts.errors.unknown ?? '')
        return null
      }
    },
    [onSignedOut],
  )

  const act = useCallback(
    async (request: () => Promise<GameState>) => {
      const sentAt = Date.now()
      const next = await run(request)
      if (next) apply(next, sentAt)
      return next
    },
    [run, apply],
  )

  const refresh = useCallback(() => act(() => api.me()), [act, api])

  const hunting = isHunting(state)
  // A slow heartbeat, in a hidden tab too: the game open is the player online, and a Hunt or a farm
  // that stops asking counts as a disconnection (HUNT6, HUNT10, DEV-40). Each beat is armed by the
  // answer to the one before: a browser wakes timers that arm each other in a hidden tab only once a
  // minute, longer than either tolerance.
  const beatMs = hunting ? HUNT_POLL_MS : POLL_MS
  useEffect(() => {
    let live = true
    let timer = 0
    const arm = () => {
      timer = window.setTimeout(async () => {
        await refresh()
        if (live) arm()
      }, beatMs)
    }
    arm()
    return () => {
      live = false
      window.clearTimeout(timer)
    }
  }, [refresh, beatMs])

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === 'visible') void refresh()
    }
    const clock = window.setInterval(() => setTick((tick) => tick + 1), 1000)
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.clearInterval(clock)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [refresh])

  const live = useMemo(() => huntScene(state, world) ?? farmScene(state, world), [state])
  const liveRef = useRef<BattleScene | null>(null)
  liveRef.current = live
  // What the stage shows: a boss fight a little late, and any battle until it is over on it.
  const scene = stageScene({
    shown: stagedRef.current,
    live,
    now: serverNow(),
    walkMs,
    restartAt: restartAt.current,
  })
  stagedRef.current = scene
  const held = scene !== null && scene.key !== live?.key
  const heldKey = held ? scene.key : null
  useEffect(() => {
    const shown = stagedRef.current
    if (heldKey === null || !shown) return
    const timer = window.setTimeout(
      () => setTick((tick) => tick + 1),
      Math.max(0, heldUntil(shown) - serverNow()) + 30,
    )
    return () => window.clearTimeout(timer)
  }, [heldKey, serverNow])
  // The map's earnings as far as the stage has played: while it holds a battle the state moved
  // past, what that battle and the ones after it paid waits for it.
  const paidRef = useRef({ map: state.farm.map, earnings: state.farm.earnings })
  if (!held) paidRef.current = { map: state.farm.map, earnings: state.farm.earnings }
  const paid = paidRef.current
  // The same object while the defeat is the same, so what tells it is not redrawn for nothing.
  const falling = fallOf(scene, serverNow())
  const fallEndsAt = falling?.endsAt
  // biome-ignore lint/correctness/useExhaustiveDependencies: when it ends tells one from another.
  const fall = useMemo(() => falling, [fallEndsAt])

  // A Hunt that ends while the player watches opens its report, once its last battle has played.
  const huntWas = useRef(state.hunt?.status)
  useEffect(() => {
    if (held) return
    const was = huntWas.current
    huntWas.current = state.hunt?.status
    if (was === 'hunting' && state.hunt?.status === 'ended') {
      setClosing(false)
      setOpen({ screen: 'hunts', focus: 'report' })
    }
  }, [state.hunt?.status, held])

  const [bossResult, setBossResult] = useState<{
    outcome: BattleLog['outcome']
    until: number
  } | null>(null)
  const farmTimer = useRef<number | null>(null)
  const stageRef = useRef<HTMLElement>(null)
  const [effects, setEffects] = useStageEffects()
  const onEnd = useCallback(
    (key: string) => {
      // The next state stages the next battle at once, so the boss outcome is kept apart.
      // A farm boss plays its own outcome; a Hunt battle only stamps the field, and the last one
      // leaves its outcome to the report.
      const ended = stagedRef.current?.key === key ? stagedRef.current : null
      if (ended?.mode === 'boss' && !ended.staging?.outro && !ended.huntEnds) {
        const until = ended.startsAt + ended.log.endMs + BOSS_RESULT_MS
        setBossResult({ outcome: ended.log.outcome, until })
      }
      // A newer battle's end replaces the retry an older one left pending: a battle shorter than
      // that retry would otherwise end unheard and freeze the stage until the slow heartbeat.
      if (farmTimer.current !== null) window.clearTimeout(farmTimer.current)
      // Ask for the next battle until the farm moves past this one; a failed request or a
      // response from just before the battle's end would otherwise freeze the stage.
      const settle = (delay: number) => {
        farmTimer.current = window.setTimeout(() => {
          farmTimer.current = null
          if (liveRef.current?.key !== key) return
          void refresh()
          settle(RETRY_MS)
        }, delay)
      }
      // A battle staged late was settled that long ago.
      settle(Math.max(0, AFTER_BATTLE_MS - (ended?.lagMs ?? 0)))
    },
    [refresh],
  )
  useEffect(
    () => () => {
      if (farmTimer.current !== null) window.clearTimeout(farmTimer.current)
    },
    [],
  )

  // A window on its way out still shows, but it is closed: the table under it takes clicks at once.
  const [closing, setClosing] = useState(false)
  const shown = closing ? null : open

  const onOpen: Open = useCallback((screen, focus) => {
    setClosing(false)
    setOpen((current) => ({ screen, focus, request: (current?.request ?? 0) + 1 }))
  }, [])

  // A short word over the field, for what a closed window just did there.
  const notify = useCallback(
    (text: string) => setToast((current) => ({ text, key: (current?.key ?? 0) + 1 })),
    [],
  )
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), TOAST_MS)
    return () => window.clearTimeout(timer)
  }, [toast])

  // The window stays until the player closes it: its own button, its menu door again or Escape.
  // It folds back into its menu door; with motion reduced, or no animations (tests), it just goes.
  // A view transition held its last frame instead, but the page ignored clicks until it ended.
  const floatRef = useRef<HTMLDivElement>(null)
  const close = useCallback(() => {
    if (!moves()) {
      setOpen(null)
      return
    }
    setClosing(true)
  }, [])
  const closed = useCallback(() => {
    setOpen(null)
    setClosing(false)
  }, [])
  // In case the way out never reports its end.
  useEffect(() => {
    if (!closing) return
    const timer = window.setTimeout(closed, 400)
    return () => window.clearTimeout(timer)
  }, [closing, closed])

  // The window is projected from the menu door it came from: where the door stands against the
  // window's box, for the light to leave from. With no door lit, it leaves from the whole edge.
  const menuRef = useRef<HTMLElement>(null)
  const openScreen = open?.screen
  useLayoutEffect(() => {
    const float = floatRef.current
    if (!float || !openScreen) return
    const door = menuRef.current?.querySelector('[aria-pressed="true"]')?.getBoundingClientRect()
    const box = float.getBoundingClientRect()
    const gaps = {
      top: door && door.top - box.top,
      right: door && box.right - door.right,
      bottom: door && box.bottom - door.bottom,
      left: door && door.left - box.left,
    }
    for (const [side, gap] of Object.entries(gaps)) {
      if (gap === undefined) float.style.removeProperty(`--door-${side}`)
      else float.style.setProperty(`--door-${side}`, `${Math.max(0, gap)}px`)
    }
    if (!moves()) return
    // The light waits for the window to be drawn whole, unseen: begun with the window still being
    // drawn, it would reach the eye half done.
    float.dataset.held = float.querySelector('.float-stack > [data-over]') ? 'swap' : 'open'
    const giveUp = whenDrawn(float, () => delete float.dataset.held)
    return () => {
      giveUp()
      delete float.dataset.held
    }
  }, [openScreen])
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, close])
  const shownScreen = shown?.screen
  const toggle = useCallback(
    (screen: ScreenId) => {
      if (shownScreen === screen) return close()
      setClosing(false)
      setOpen({ screen })
    },
    [shownScreen, close],
  )

  const logout = useCallback(async () => {
    const done = await run(async () => {
      await api.logout()
      return true
    })
    if (done) onSignedOut()
  }, [run, api, onSignedOut])

  const onLogout = useCallback(() => void logout(), [logout])

  // Kept between renders so the plate skips the clock's every second.
  const options = useMemo<PlateOption[]>(
    () => [
      {
        label: texts.ui.nav.account,
        hint: texts.ui.nav.accountHint,
        art: 'account',
        onClick: () => toggle('account'),
      },
      {
        label: texts.ui.nav.credits,
        hint: texts.ui.nav.creditsHint,
        art: 'credits',
        onClick: () => toggle('credits'),
      },
      ...(admin
        ? [
            {
              label: texts.ui.admin.open,
              hint: texts.ui.admin.openHint,
              art: 'admin',
              onClick: () => toggle('admin'),
            } satisfies PlateOption,
          ]
        : []),
      {
        label: texts.ui.nav.logout,
        hint: texts.ui.nav.logoutHint,
        icon: 'logout',
        tone: 'out',
        onClick: onLogout,
      },
    ],
    [toggle, onLogout, admin],
  )
  const onPortrait = useCallback(() => onOpen('account', 'portrait'), [onOpen])
  const bornId = born?.id
  const onMeet = useCallback(() => {
    setBorn(null)
    if (bornId) onOpen('collection', bornId)
  }, [bornId, onOpen])
  const fieldRisen = useMemo(
    () => risen?.ups.map(({ slot, level }) => ({ slot, level })) ?? null,
    [risen],
  )
  const farmMap = state.farm.map
  const onResume = useCallback(() => void act(() => api.farm(farmMap)), [act, api, farmMap])
  const onTeam = useCallback(
    async (team: string[], skillOrder?: string[]) =>
      (await act(() => api.setTeam(team, skillOrder))) !== null,
    [act, api],
  )
  const onCallBoss = useCallback(() => {
    const shown = stagedRef.current
    if (shown?.kind !== 'farm') return act(() => api.callBoss())
    // A battle the team still walks to has not been seen: the boss may take its place.
    const seen = serverNow() < shown.startsAt ? shown.index - 1 : shown.index
    return act(() => api.callBoss(seen))
  }, [act, api, serverNow])

  const now = serverNow()
  // The count after a defeat brings the team back whole, so there the boss is met with full HP. A
  // battle still being fought tells nothing of how it ends.
  const down = falling !== null && now >= falling.opensAt
  const dry = !down && Object.values(state.inventory.potions).every((count) => count === 0)
  // What follows is kept between renders, so each part is redrawn by what it shows and not by the
  // clock's every second.
  const next = useMemo(() => nextAction(state), [state])
  const badgeEggs = next.kind === 'convert' || next.kind === 'incubate' || state.bossEggs.length > 0
  const badgeMaps = next.kind === 'resume'
  const badge = useMemo(() => ({ eggs: badgeEggs, maps: badgeMaps }), [badgeEggs, badgeMaps])
  const bossClock = useMemo(() => bossClockOf(state, live), [state, live])
  // A Hunt's last battle may still be on the stage after the Hunt ended.
  const huntName =
    state.hunt && (hunting || scene?.kind === 'hunt') ? (texts.hunts[state.hunt.hunt] ?? '') : null
  const mapName = huntName ?? texts.maps[scene?.map ?? state.farm.map] ?? ''
  const stageTitle =
    scene?.mode === 'boss' && scene.kind === 'farm'
      ? `${texts.ui.battle.boss} · ${mapName}`
      : mapName
  const bossShown = scene?.mode === 'boss'
  const dnaPaid = Object.values(paid.earnings.dna).reduce((sum, amount) => sum + amount, 0)
  const loot = useStageLoot({
    map: paid.map,
    bits: paid.earnings.bits,
    dna: dnaPaid,
    stage: stageRef,
  })
  const mapDef = hunting
    ? undefined
    : world.maps.find(({ id }) => id === (scene?.map ?? state.farm.map))
  const { nickname, activeTamer } = state.account
  const stageTamer = useMemo(() => ({ id: activeTamer, name: nickname }), [activeTamer, nickname])
  const stageSpoils = spoils?.key === scene?.key ? spoils : null
  const bill = useMemo(
    () => ({
      title: stageTitle,
      team: { name: nickname, tamer: activeTamer, tamerName: texts.tamers[activeTamer] ?? '' },
      spoils: stageSpoils,
    }),
    [stageTitle, nickname, activeTamer, stageSpoils],
  )

  return (
    <StageHpProvider scene={scene} fall={fall} serverNow={serverNow}>
      <div className={`game${open ? ' game-open' : ''}${arriving ? ' game-arriving' : ''}`}>
        <HoloBackdrop />
        <img className="game-logo" src="/brand/logo.webp" alt={texts.gameTitle} />
        <TamerPanel state={state} options={options} onPortrait={onPortrait} rose={rose} />

        <aside className="game-left">
          <GameMenu shown={shownScreen} badge={badge} onToggle={toggle} ref={menuRef} />
          <IncubatorPanel
            state={state}
            serverNow={serverNow}
            onOpen={onOpen}
            born={born}
            onMeet={onMeet}
          />
        </aside>

        <main className="game-center">
          <section className="stage" aria-label={mapName} ref={stageRef}>
            <div className="stage-head">
              <h2 className="stage-map">{stageTitle}</h2>
              {state.hunt && hunting ? (
                <HuntStatus state={state} hunt={state.hunt} api={api} act={act} />
              ) : (
                <MapEarningsPeek map={paid.map} earnings={paid.earnings} landed={loot.landed} />
              )}
              {
                // With the boss on the stage there is no clock left to read.
                mapDef?.boss?.length && !bossShown ? (
                  <BossComing
                    map={mapDef.id}
                    clock={bossClock}
                    serverNow={serverNow}
                    dry={dry}
                    onCall={onCallBoss}
                    onOpen={onOpen}
                  />
                ) : null
              }
              {bossShown ? null : <NextNotice action={next} onOpen={onOpen} />}
              {scene ? <StageOptions effects={effects} onChange={setEffects} /> : null}
            </div>
            <div className="stage-view">
              <Battle
                scene={scene}
                serverNow={serverNow}
                onEnd={onEnd}
                effects={effects}
                risen={fieldRisen}
                tamer={stageTamer}
                bill={bill}
              />
              {fall ? <DefeatShow fall={fall} serverNow={serverNow} /> : null}
              {!scene && state.farm.status === 'stopped' && !hunting ? (
                <StageHub state={state} Hub={Hub} onResume={onResume} onOpen={onOpen} />
              ) : null}
              {bossResult && now < bossResult.until ? (
                <div className="stage-result">
                  <OutcomeWord
                    outcome={bossResult.outcome}
                    text={texts.ui.battle[bossResult.outcome]}
                  />
                </div>
              ) : null}
              {toast ? (
                <p key={toast.key} className="stage-toast" role="status">
                  {toast.text}
                </p>
              ) : null}
            </div>
            {loot.layer}
            {arriving ? <span className="stage-light" aria-hidden="true" /> : null}
          </section>

          <TeamDock state={state} onOpen={onOpen} onTeam={onTeam} risen={risen} />

          {error ? <Alert className="game-error">{error}</Alert> : null}
        </main>

        {open ? (
          <div
            className={`float${closing ? ' float-closing' : ''}`}
            ref={floatRef}
            onAnimationEnd={(event) => {
              if (closing && event.target === event.currentTarget) closed()
            }}
          >
            {
              // One window gives way to the next without closing: the new one is projected over it.
              <Projected id={open.screen} item={open} className="float-stack">
                {(each) => (
                  <Screens
                    key={`${each.screen}-${each.focus ?? ''}-${each.request ?? 0}`}
                    screen={each.screen}
                    focus={each.focus}
                    state={state}
                    api={api}
                    act={act}
                    run={run}
                    serverNow={serverNow}
                    onOpen={onOpen}
                    onClose={close}
                    access={access}
                    onNotify={notify}
                    onLogout={onLogout}
                    onSignedOut={onSignedOut}
                  />
                )}
              </Projected>
            }
            <span className="float-light" aria-hidden="true" />
          </div>
        ) : null}

        <aside className="game-chat">
          <ChatPanel />
        </aside>
      </div>
    </StageHpProvider>
  )
}

// The menu's doors, redrawn only when the window they open or a badge changes.
const GameMenu = memo(function GameMenu(props: {
  shown: ScreenId | undefined
  badge: Partial<Record<ScreenId, boolean>>
  onToggle: (screen: ScreenId) => void
  ref: Ref<HTMLElement>
}) {
  const { shown, badge, onToggle } = props
  return (
    <nav className="game-menu" aria-label={texts.ui.nav.menu} ref={props.ref}>
      {MENU.map(({ id, icon, label }) => (
        <button
          key={id}
          type="button"
          className="menu-button"
          aria-pressed={shown === id || (id === 'collection' && shown === 'book')}
          onClick={() => onToggle(id)}
        >
          <ArtIcon name={icon} size={56} />
          <span>{label}</span>
          {badge[id] ? <span className="menu-badge" aria-hidden="true" /> : null}
        </button>
      ))}
    </nav>
  )
})

// The server adds a farm battle and its rest to the boss clock only once the battle is settled
// (HUNT5): what the state tells already counts the rest up to the next battle's start. So the
// clock runs on from that start, and during the rest before it reads that much less. Out of the
// map it is paused, a full one too, until ten minutes out of combat reset every clock (HUNT6).
function bossClockOf(state: GameState, live: BattleScene | null): BossClock {
  const { farm } = state
  const ms = farm.bossClocks[farm.map] ?? 0
  const runs = farm.status === 'farming' && !farm.bossCalled && live?.mode === 'farm'
  const resetsAt =
    farm.status === 'stopped' && farm.leftAt !== null ? farm.leftAt + OUT_OF_COMBAT_MS : null
  return { ms, since: runs ? farm.nextBattleAt : null, resetsAt, called: farm.bossCalled }
}

// The stopped farm: the Tamer walking the Hub's city with the team healed. Walking is never
// needed: farming again and every screen stay one click away.
const StageHub = memo(function StageHub(props: {
  state: GameState
  Hub: HubView
  onResume: () => void
  onOpen: Open
}) {
  const { state, Hub, onOpen } = props
  const tamer = state.account.activeTamer
  const onPoint = useCallback((point: HubPointId) => onOpen(HUB_SCREEN[point]), [onOpen])
  return (
    <div className="stage-hub">
      <Hub key={tamer} tamer={tamer} onPoint={onPoint} />
      <div className="stage-hub-foot">
        <p className="stage-hub-hint">
          {texts.ui.battle.stoppedHint} <span className="stage-hub-keys">{texts.ui.hub.hint}</span>
          <span className="stage-hub-touch">{texts.ui.hub.hintTouch}</span>
        </p>
        <div className="stage-hub-actions">
          <button className="button button-primary" type="button" onClick={props.onResume}>
            {texts.ui.battle.resume}
          </button>
          <button className="button" type="button" onClick={() => onOpen('maps')}>
            {texts.ui.battle.otherMap}
          </button>
        </div>
      </div>
    </div>
  )
})
