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
import { allyHpAt } from '../battle/staging'

// The HP on the stage by Digimon id. A store, so a blow redraws the meters that show it and not
// the whole game.
function createStore() {
  let current: ReadonlyMap<string, number> = new Map()
  const listeners = new Set<() => void>()
  return {
    of: (id: string) => current.get(id),
    set: (next: ReadonlyMap<string, number>) => {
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
  serverNow: () => number
  children: ReactNode
}) {
  const { scene, serverNow } = props
  const [store] = useState(createStore)
  useEffect(() => {
    if (!scene) {
      store.set(new Map())
      return
    }
    let timer: number | undefined
    const read = () => {
      const { hp, nextAt } = allyHpAt({ log: scene.log, atMs: serverNow() - scene.startsAt })
      store.set(
        new Map(
          scene.allies.flatMap(({ id }, index) => {
            const left = hp[index]
            return id !== undefined && left !== undefined ? [[id, left] as const] : []
          }),
        ),
      )
      if (nextAt === null) return
      timer = window.setTimeout(read, Math.max(0, scene.startsAt + nextAt - serverNow()) + 1)
    }
    read()
    return () => window.clearTimeout(timer)
  }, [store, scene, serverNow])
  return <StageHp value={store}>{props.children}</StageHp>
}

/**
 * The HP of a Digimon as the player sees it now: the server only tells it at the end of each
 * battle, so one who is fighting has the HP of the stage.
 */
export function useStageHp(digimon: Pick<DigimonView, 'id' | 'hp' | 'maxHp'>): number {
  const store = useContext(StageHp)
  const staged = useSyncExternalStore(store.subscribe, () => store.of(digimon.id))
  return Math.min(staged ?? digimon.hp, digimon.maxHp)
}
