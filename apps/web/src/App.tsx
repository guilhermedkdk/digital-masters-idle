import { texts } from '@dmi/content'
import type { GameState } from '@dmi/protocol'
import { type ReactNode, useCallback, useEffect, useState } from 'react'
import { type Api, ApiError } from './api'
import type { BattleView } from './battle/scene'
import { CreateAccount, SignIn } from './entry'
import { Game } from './game/Game'
import type { HubView } from './hub/view'
import { Alert } from './ui'

type Phase =
  | { kind: 'loading' }
  | { kind: 'signed-out' }
  | { kind: 'signup' }
  | { kind: 'unreachable'; message: string; network: boolean }
  | { kind: 'game'; state: GameState }

function phaseFor(error: unknown): Phase {
  const code = error instanceof ApiError ? error.code : 'unknown'
  if (code === 'signup-pending') return { kind: 'signup' }
  if (code === 'signed-out') return { kind: 'signed-out' }
  return {
    kind: 'unreachable',
    message: texts.errors[code] ?? texts.errors.unknown ?? '',
    network: code === 'network',
  }
}

async function firstPhase(api: Api): Promise<Phase> {
  try {
    return { kind: 'game', state: await api.me() }
  } catch (error) {
    return phaseFor(error)
  }
}

// The network message promises a retry on its own.
const RETRY_MS = 5000

// Without a Hub view the stopped farm shows only its buttons, as in the tests, where jsdom
// cannot draw.
const NoHub: HubView = () => null

const NOW = Promise.resolve()

// The logo at the window's middle and, under it, the scan of work going on and what went wrong.
// index.html draws the same markup before the script runs, so the first frame never changes.
function StatusScreen({ busy, children }: { busy: boolean; children?: ReactNode }) {
  return (
    <main className="status" aria-busy={busy}>
      <h1 className="status-title">
        <img src="/brand/logo.webp" width={640} height={287} alt={texts.gameTitle} />
      </h1>
      <div className="status-foot">
        <span className="status-scan" data-on={busy} />
        {children}
      </div>
    </main>
  )
}

/**
 * The site root: the server's answer to /api/me decides between sign-in, signup and the game.
 * `ready` holds the first screen back, so its text is never drawn in a fallback font first.
 */
export function App({
  api,
  Battle,
  Hub = NoHub,
  ready = NOW,
}: {
  api: Api
  Battle: BattleView
  Hub?: HubView
  ready?: Promise<unknown>
}) {
  const [phase, setPhase] = useState<Phase>({ kind: 'loading' })
  const [busy, setBusy] = useState(true)

  const load = useCallback(async () => {
    setBusy(true)
    const [next] = await Promise.all([firstPhase(api), ready])
    setPhase(next)
    setBusy(false)
  }, [api, ready])

  useEffect(() => {
    void load()
  }, [load])

  useEffect(() => {
    if (phase.kind !== 'unreachable' || !phase.network || busy) return
    const timer = setTimeout(() => void load(), RETRY_MS)
    return () => clearTimeout(timer)
  }, [phase, busy, load])

  const signedOut = useCallback(() => setPhase({ kind: 'signed-out' }), [])

  switch (phase.kind) {
    case 'loading':
      return <StatusScreen busy />
    case 'unreachable':
      return (
        <StatusScreen busy={busy}>
          <div className="panel entry-card status-card">
            <Alert>{phase.message}</Alert>
            <button
              className="button button-primary"
              type="button"
              disabled={busy}
              onClick={() => void load()}
            >
              {texts.ui.signIn.retry}
            </button>
          </div>
        </StatusScreen>
      )
    case 'signed-out':
      return <SignIn api={api} onSignedIn={load} />
    case 'signup':
      return (
        <CreateAccount
          api={api}
          onCreated={(state) => setPhase({ kind: 'game', state })}
          onSignedOut={signedOut}
        />
      )
    case 'game':
      return (
        <Game api={api} initial={phase.state} Battle={Battle} Hub={Hub} onSignedOut={signedOut} />
      )
    default: {
      const unknown: never = phase
      throw new Error(`Unknown phase ${JSON.stringify(unknown)}`)
    }
  }
}
