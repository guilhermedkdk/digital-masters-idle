import type { Grade, HuntResult, PotionKind } from '@dmi/game'
import { z } from 'zod'

const id = z.string().min(1)
const potionKind = z.enum(['small', 'medium', 'large', 'superior', 'ultimate'])

/** Creates the account of a pending signup. */
export const createAccountRequest = z.object({
  nickname: z.string().regex(/^[A-Za-z0-9_]{3,16}$/),
  starterGroup: id,
  tamer: id,
})

/** Signs in without Discord, in local development only. */
export const devLoginRequest = z.object({ user: id })

/** Deletes the signed-in account; the nickname, typed again, confirms it. */
export const deleteAccountRequest = z.object({ nickname: z.string() })

/** The ways in that the server has open, for the sign-in screen. */
export interface SignInOptions {
  discord: boolean
  guest: boolean
  dev: boolean
}

/** What of the admin panel the signed-in account may open. */
export interface AdminAccess {
  /** The shortcuts that rewrite the account: development only. */
  tools: boolean
  /** The alpha's guest list: the owner's Discord accounts, and development. */
  allowlist: boolean
}

/** Invites someone to the alpha: a Discord handle, with or without the "@", or a user id. */
export const inviteRequest = z.object({
  who: z.string().trim().min(1).max(40),
  note: z.string().trim().max(60).optional(),
})

/** Rewrites the note of an entry; an empty one takes it off. */
export const inviteNoteRequest = inviteRequest.pick({ note: true }).required()

/** One entry of the alpha's guest list. */
export interface InvitedView {
  id: string
  /** The Discord handle, without the "@"; null for an invite by id not yet used. */
  username: string | null
  /** Null until an invite by handle signs in for the first time. */
  discordId: string | null
  note: string | null
  /** The account this Discord user made, if any. */
  account: {
    id: string
    nickname: string
    lastSeenAt: number | null
    /** The portrait the game shows for them: the one they picked, or their active Tamer. */
    portrait: AccountPortrait
  } | null
}

/** A signed-in identity still choosing its nickname, with a suggestion from the provider. */
export interface PendingSignup {
  provider: string
  nickname: string | null
}

/** Why an OAuth sign-in came back home, in the `erro` query of `/`. */
export type SignInError =
  | 'nao-convidado'
  | 'login-cancelado'
  | 'login-expirado'
  | 'login-falhou'
  | 'login-indisponivel'

/**
 * The farm team, one to three Digimon in field order, and the same Digimon in the order their
 * skills run (C16). When omitted, the skill order stays as the player set it, or follows the field.
 */
export const teamRequest = z
  .object({
    digimon: z.array(z.uuid()).min(1).max(3),
    skillOrder: z.array(z.uuid()).min(1).max(3).optional(),
  })
  .refine(
    ({ digimon, skillOrder }) =>
      !skillOrder ||
      (skillOrder.length === digimon.length &&
        new Set(skillOrder).size === skillOrder.length &&
        skillOrder.every((each) => digimon.includes(each))),
    { message: 'the skill order is a permutation of the team' },
  )

export const tamerRequest = z.object({ tamer: id })

/**
 * What stands for an account wherever it shows: one of its Tamers, or the species of a Digimon of
 * its collection. Never an image the player sends.
 */
export const portrait = z.object({ kind: z.enum(['tamer', 'species']), id })

export type AccountPortrait = z.infer<typeof portrait>

/** Picks the account's portrait; null goes back to showing the active Tamer. */
export const portraitRequest = z.object({ portrait: portrait.nullable() })

export const farmRequest = z.object({ map: id })

/**
 * Calls the boss of the farmed map (HUNT5). `seen` is the index of the last battle begun on the
 * player's stage, which may run behind the farm.
 */
export const bossRequest = z.object({ seen: z.number().int().min(-1).optional() })

/**
 * Enters a Hunt with the farm team, skill order and Tamer, locked until it ends: a number of
 * victories, or every ticket the account holds (HUNT10).
 */
export const huntRequest = z.object({
  hunt: id,
  target: z.union([z.number().int().min(1).max(10_000), z.literal('all')]),
})

/**
 * The automatic potion: the percent of HP it drinks up to, in steps of ten, and whether at all
 * (ECO9). The team always drinks the largest potion it holds (ECO10).
 */
export const potionsRequest = z
  .object({
    threshold: z.number().int().min(0).max(100).multipleOf(10).optional(),
    auto: z.boolean().optional(),
  })
  .refine((settings) => Object.values(settings).some((value) => value !== undefined), {
    message: 'change at least one setting',
  })

export const buyPotionsRequest = z.object({
  potion: potionKind,
  quantity: z.number().int().min(1).max(1000),
})

/** DNA of one line into an egg of that line, or into as much energy. */
export const conversionRequest = z.discriminatedUnion('reward', [
  z.object({ line: id, reward: z.literal('egg') }),
  z.object({ line: id, reward: z.literal('energy'), quantity: z.number().int().min(1) }),
])

export const upgradeRequest = z.object({ protect: z.boolean() })

export const recycleRequest = z.object({ eggs: z.array(z.uuid()).min(1).max(100) })

export const favoriteRequest = z.object({ favorite: z.boolean() })

export const incubateRequest = z.object({ egg: z.uuid() })

export const evolveRequest = z.object({ to: id })

export const fuseRequest = z.object({ first: z.uuid(), second: z.uuid() })

/** Claims a milestone of the account's track or of one Tamer's track. */
export const milestoneRequest = z.object({
  track: z.union([z.literal('account'), id]),
  level: z.number().int().min(1),
})

export const presetRequest = z.object({ name: z.string().trim().min(1).max(20) })

const grade = z.enum(['D', 'C', 'B', 'A', 'S', 'SS', 'SSS'])
const level = z.number().int().min(1).max(200)
// XP3: a Digimon stops at level 100; the account and the Tamer have no cap.
const digimonLevel = z.number().int().min(1).max(100)
const size = z.number().min(50).max(200)
const quantity = z.number().int().min(0).max(1_000_000_000)

/**
 * A change the admin panel makes to the signed-in account, in development only. The server checks
 * every id against the world.
 */
export const adminCommand = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('bits'), bits: quantity }),
  z.object({ kind: z.literal('accountLevel'), level }),
  z.object({ kind: z.literal('tamerLevel'), tamer: id, level }),
  // `potion:<kind>`, `protection`, `energy`, `ticket` or `chip:<id>`, as the inventory keeps them.
  z.object({ kind: z.literal('item'), item: id, quantity }),
  z.object({ kind: z.literal('dna'), line: id, amount: quantity }),
  z.object({
    kind: z.literal('addDigimon'),
    species: id,
    level: digimonLevel,
    size,
    grade,
    upgrade: z.number().int().min(0).max(10),
  }),
  z.object({
    kind: z.literal('editDigimon'),
    digimon: z.uuid(),
    level: digimonLevel.optional(),
    size: size.optional(),
    // The grade and the upgrade go together, as the egg that hatched it had them.
    origin: z.object({ grade, upgrade: z.number().int().min(0).max(10) }).optional(),
  }),
  // Takes a Digimon out of the collection; one on the team has to leave it first.
  z.object({ kind: z.literal('removeDigimon'), digimon: z.uuid() }),
  z.object({
    kind: z.literal('addEggs'),
    line: id,
    grade,
    upgrade: z.number().int().min(0).max(10),
    count: z.number().int().min(1).max(100),
  }),
  z.object({ kind: z.literal('hatchNow') }),
  z.object({ kind: z.literal('bossNow') }),
  // The boss bar fills after this many seconds of farming.
  z.object({
    kind: z.literal('bossSoon'),
    seconds: z
      .number()
      .int()
      .min(5)
      .max(9 * 60),
  }),
  z.object({ kind: z.literal('defeatBoss'), map: id }),
  // Forgets the win, so the first victory over the map's boss can be played again.
  z.object({ kind: z.literal('resetBoss'), map: id }),
  // Moves the account's clocks back, as if the player had been away that long.
  z.object({
    kind: z.literal('absence'),
    minutes: z
      .number()
      .int()
      .min(1)
      .max(3 * 24 * 60),
  }),
  z.object({ kind: z.literal('resetOffline') }),
])

export type AdminCommand = z.infer<typeof adminCommand>

/** A throwaway account for manual tests, signed in at once. */
export const testAccountRequest = z.object({ starterGroup: id, tamer: id })

/** What the farm and the Hunt earned since the previous request of the account. */
export interface SinceLastVisit {
  victories: number
  bossVictories: number
  /** Boss fights lost; the farm started over on the map. */
  bossDefeats: number
  /** Battles lost to common enemies; the farm started over on the map. */
  defeats: number
  bits: number
  dna: Record<string, number>
  /** Hunt tickets the farm bosses gave (HUNT8). */
  tickets: number
  /** Chips and protections of Hunt victories (HUNT11). */
  chips: Record<string, number>
  protections: number
  potionsUsed: number
  /** Farm time spent offline, which paid half. */
  offlineMs: number
  /** Eggs a farm boss dropped into the rescue queue (HUNT2). */
  eggs: { line: string; grade: Grade }[]
  /** Species of the eggs that hatched meanwhile. */
  hatched: string[]
}

/** What the farm paid on its current map since the team got there; another map starts it over. */
export interface MapEarnings {
  victories: number
  bossVictories: number
  bits: number
  dna: Record<string, number>
  tickets: number
  /** Boss eggs sent to the rescue queue. */
  eggs: number
}

/** A Digimon of the account, with its HP in the farm. */
export interface DigimonView {
  id: string
  species: string
  level: number
  xp: number
  /** Experience past level 100 (XP5), without effect on power. */
  reserve: number
  size: number
  hp: number
  maxHp: number
  origin: { grade: Grade; upgrade: number } | null
  favorite: boolean
}

/** A saved team the player can put back in play (INV9, INV14). */
export interface PresetView {
  id: string
  name: string
  team: string[]
  skillOrder: string[]
  tamer: string
  potionThreshold: number
  autoPotion: boolean
  /** Whether it can be applied: a preset that lost a Digimon or repeats a form is blocked (INV14). */
  valid: boolean
}

/**
 * The account's Hunt: the sequence under way, or the last one until the next entry. Its team,
 * skill order and Tamer are the farm's, and `nextHuntBattle` replays the battle in progress from
 * `id`, `battleIndex` and `nextBattleAt` (HUNT10).
 */
export interface HuntView {
  /** Seeds the Hunt's battles. */
  id: string
  hunt: string
  status: 'hunting' | 'ended'
  /** Victories wanted; null repeats until the tickets run out. */
  target: number | null
  /** Victories so far, each one a ticket spent. */
  victories: number
  startedAt: number
  nextBattleAt: number
  battleIndex: number
  /** What the victories gave so far (HUNT11). */
  rewards: { chips: number; protections: number }
  /** Set once the sequence ended, for the closing report (HUNT12). */
  report: { result: HuntResult; endedAt: number; durationMs: number; ticketsLeft: number } | null
}

/** Everything the client shows, after the settlement of the request. */
export interface GameState {
  now: number
  account: {
    nickname: string
    level: number
    xp: number
    bits: number
    activeTamer: string
    /** The portrait the player picked; null shows the active Tamer. */
    portrait: AccountPortrait | null
    potionThreshold: number
    autoPotion: boolean
    /** When the account's first egg hatched; the farm meets more enemies from then on (PVE14). */
    firstHatchAt: number | null
  }
  tamers: { id: string; level: number; xp: number }[]
  digimon: DigimonView[]
  /** Every species the account has or had, and every one it defeated, in no order. */
  knownSpecies: string[]
  eggs: { id: string; line: string; grade: Grade; upgrade: number; favorite: boolean }[]
  /** Boss eggs waiting for room, oldest first (HUNT2, INV17). */
  bossEggs: { id: string; line: string; grade: Grade }[]
  incubator: {
    line: string
    grade: Grade
    upgrade: number
    startedAt: number
    readyAt: number
  } | null
  inventory: {
    potions: Record<PotionKind, number>
    protections: number
    chips: Record<string, number>
    energy: number
    /** Hunt tickets, with no cap nor expiry (HUNT8). */
    tickets: number
  }
  dna: Record<string, number>
  farm: {
    id: string
    map: string
    /** Digimon ids in field order: slot 1 is the front line. */
    team: string[]
    /** The same ids in the order their skills run. */
    skillOrder: string[]
    status: 'farming' | 'stopped'
    nextBattleAt: number
    battleIndex: number
    /** Online farm time toward the next boss per map, out of a 10-minute cycle (HUNT5, HUNT6). */
    bossClocks: Record<string, number>
    /**
     * Whether the player called the boss (HUNT5). With time on the map's clock it waits for the
     * battle under way; with none, the battle at `nextBattleAt` is against it.
     */
    bossCalled: boolean
    /** When the team left combat for the Hub; null while it farms. */
    leftAt: number | null
    earnings: MapEarnings
  }
  /** Offline farm time spent today, out of the daily quota. */
  offline: { usedMs: number; quotaMs: number }
  /** Maps the account can farm. */
  maps: string[]
  /** Hunts the account level opens (HUNT9). */
  hunts: string[]
  hunt: HuntView | null
  /** When each beaten boss last fell, by map. */
  bosses: Record<string, number>
  /** Claimed milestone levels: the account's, and each Tamer's by id. */
  milestones: { account: number[]; tamers: Record<string, number[]> }
  presets: PresetView[]
  sinceLastVisit: SinceLastVisit
}

/**
 * A player's account as its owner of the alpha sees it: read as the player's last request left it,
 * never settled, so looking changes nothing in their game.
 */
export interface PlayerView {
  id: string
  createdAt: number
  lastSeenAt: number | null
  starterGroup: string
  state: GameState
  /** What each Hunt they finished added up to, whatever its end; a Hunt never entered is absent. */
  hunts: HuntTotal[]
}

/** Every finished run of one Hunt together. */
export interface HuntTotal {
  hunt: string
  runs: number
  victories: number
  chips: number
  protections: number
}

/** Something the player did or the game did for them, as the account's history keeps it. */
export type AccountEvent =
  /**
   * A stretch of farm on one map, up to an hour, with the common enemies beaten by species and how
   * many times the team fell to them.
   */
  | {
      kind: 'battles'
      map: string
      from: number
      victories: number
      defeats?: number
      beaten: Record<string, number>
    }
  | {
      kind: 'boss'
      map: string
      won: boolean
      tickets: number
      eggs: { line: string; grade: Grade }[]
    }
  /** The first request after a while away. */
  | { kind: 'returned'; awayMs: number }
  | { kind: 'map'; map: string }
  | { kind: 'hub' }
  | { kind: 'huntStarted'; hunt: string; target: number | null }
  | {
      kind: 'huntEnded'
      hunt: string
      result: HuntResult
      victories: number
      chips: number
      protections: number
    }
  /** The species fielded, in field order. */
  | { kind: 'team'; species: string[] }
  | { kind: 'tamer'; tamer: string }
  | { kind: 'bought'; potion: PotionKind; quantity: number }
  | { kind: 'eggMade'; line: string; grade: Grade }
  | { kind: 'energyMade'; line: string; quantity: number }
  | {
      kind: 'upgraded'
      line: string
      grade: Grade
      /** The egg's upgrade after a success, or the one it tried from. */
      upgrade: number
      outcome: 'success' | 'failure' | 'protected' | 'destroyed'
    }
  | { kind: 'recycled'; eggs: number; energy: number }
  | { kind: 'incubated'; line: string; grade: Grade; upgrade: number }
  | { kind: 'hatched'; species: string }
  | { kind: 'evolved'; from: string; to: string }
  | { kind: 'fused'; parents: [string, string]; into: string }
  | { kind: 'released'; species: string; bits: number }
  | { kind: 'bossEggs'; eggs: number }
  /** `track` is `account` or a Tamer's id. */
  | { kind: 'milestone'; track: string; level: number }

/** One line of an account's history; `at` is its last moment. */
export interface ActivityEntry {
  id: string
  at: number
  event: AccountEvent
}

/** Which page of the history to read: the entries older than `before`. */
export const activityQuery = z.object({
  before: z.coerce.number().int().positive().optional(),
})

/** A page of an account's history, newest first; `older` asks for the next one, null at the end. */
export interface ActivityPage {
  entries: ActivityEntry[]
  older: number | null
}

/** An action that produced a result besides the new state. */
export interface ActionResponse<T> {
  state: GameState
  result: T
}

export type UpgradeResponse = ActionResponse<{
  outcome: 'success' | 'failure' | 'protected' | 'destroyed'
}>

export type HatchResponse = ActionResponse<{ digimon: string }>

/** An evolution, with the team members it pushed out because their form repeated (INV13). */
export type EvolveResponse = ActionResponse<{ removed: string[] }>
