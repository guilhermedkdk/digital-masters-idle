import type { DigimonView } from '@dmi/protocol'
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from 'react'
import type { BattleScene } from '../battle/scene'
import { type Fall, fallAt } from '../battle/show'
import { allyHpAt } from '../battle/staging'

interface Staged {
  hp: number
  /** How much of a fallen Digimon is back, from 0 to 1, while a defeat is told. */
  risen: number | null
}

// The HP on the stage by Digimon id. A store, so a blow redraws the meters that show it and not
// the whole game.
function createStore() {
  let current: ReadonlyMap<string, Staged> = new Map()
  const listeners = new Set<() => void>()
  return {
    of: (id: string) => current.get(id),
    set: (next: ReadonlyMap<string, Staged>) => {
      current = next
      for (const listener of listeners) listener()
    },
    subscribe: (listener: () => void) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}

const StageHp = createContext(createStore())

/** Lets every meter inside read the HP of the battle on the stage (`useStageHp`). */
export function StageHpProvider(props: {
  scene: BattleScene | null
  /** The defeat told over the field, whose count brings the team back. */
  fall: Fall | null
  serverNow: () => number
  children: ReactNode
}) {
  const { scene, fall, serverNow } = props
  const [store] = useState(createStore)
  useEffect(() => {
    if (!scene) {
      store.set(new Map())
      return
    }
    let timer: number | undefined
    const read = () => {
      const now = serverNow()
      const { hp, nextAt: blowAt } = allyHpAt({ log: scene.log, atMs: now - scene.startsAt })
      const moment = fall ? fallAt(fall, now) : null
      const risen =
        moment && moment.phase !== 'before' && moment.phase !== 'over' ? moment.risen : null
      store.set(
        new Map(
          scene.allies.flatMap(({ id }, index) => {
            const left = hp[index]
            const full = scene.log.start.allies[index]?.maxHp
            if (id === undefined || left === undefined || full === undefined) return []
            const shown = risen === null ? left : Math.round(full * risen)
            return [[id, { hp: shown, risen }] as const]
          }),
        ),
      )
      const waits = [
        ...(blowAt === null ? [] : [scene.startsAt + blowAt]),
        ...(moment?.nextAt == null ? [] : [moment.nextAt]),
      ]
      if (waits.length === 0) return
      timer = window.setTimeout(read, Math.max(0, Math.min(...waits) - serverNow()) + 1)
    }
    read()
    return () => window.clearTimeout(timer)
  }, [store, scene, fall, serverNow])
  return <StageHp value={store}>{props.children}</StageHp>
}

/**
 * The HP of a Digimon as the player sees it now: the server only tells it at the end of each
 * battle, so one who is fighting has the HP of the stage.
 */
export function useStageHp(digimon: Pick<DigimonView, 'id' | 'hp' | 'maxHp'>): number {
  const store = useContext(StageHp)
  const staged = useSyncExternalStore(store.subscribe, () => store.of(digimon.id)?.hp)
  return Math.min(staged ?? digimon.hp, digimon.maxHp)
}

/** How much of a fallen Digimon the count after a defeat has brought back; null out of one. */
export function useStageRisen(id: string): number | null {
  const store = useContext(StageHp)
  return useSyncExternalStore(store.subscribe, () => store.of(id)?.risen ?? null)
}
