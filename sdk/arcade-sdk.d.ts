/**
 * TypeScript & AI-Agent Type Definitions for `/sdk/arcade-sdk.js`.
 */

export interface SaveStatus {
  kind: 'loading' | 'local' | 'session-only' | 'saving' | 'synced' | 'offline';
  uid: null;
  durable: boolean;
  sessionOnly: boolean;
  revision: number;
  allTime: Record<string, number>;
}

export interface SaveClientOptions<TSnapshot> {
  /** Exact snake_case manifest `id` matching `games/<id>/manifest.json`. */
  gameId: string;
  /** Registered slot name from `manifest.json` -> `cloud.saves.slots` (default: `'progress'`). */
  slotId?: string;
  /** Save envelope version (default: `1`). */
  schemaVersion?: number;
  /** Deterministic predicate returning `true` iff `state` is a valid save object. */
  validate?: (state: unknown) => boolean;
  /** Optional conflict resolver combining cloud and local snapshots without losing records. */
  merge?: (cloudState: TSnapshot, localState: TSnapshot) => TSnapshot;
  /** Invoked during `open()` with the initial local snapshot (`snapshot` may be `null`). */
  onIdentity?: (info: { uid: null; loading: boolean; snapshot: TSnapshot | null }) => void;
  /** Invoked whenever a newer cloud save arrives or `reset()` clears progress. */
  onApply?: (snapshot: TSnapshot | null) => void;
  /** Invoked whenever local or cloud sync state changes. */
  onStatus?: (status: SaveStatus) => void;
}

export declare class SaveClient<TSnapshot = Record<string, unknown>> {
  constructor(options: SaveClientOptions<TSnapshot>);
  open(guestSeed?: TSnapshot | null): Promise<this>;
  stage(snapshot: TSnapshot): Promise<boolean>;
  flush(): Promise<boolean>;
  reset(): Promise<boolean>;
  subscribe(listener: (status: SaveStatus) => void): () => void;
  dispose(): void;
}

export declare function createGameSaves<TSnapshot = Record<string, unknown>>(
  options: SaveClientOptions<TSnapshot>
): SaveClient<TSnapshot>;

export interface ScoreClientOptions {
  /** Optional `SaveClient` instance to link automatic checkpoints on `stage()` / `reset()`. */
  saves?: SaveClient<unknown>;
  /** Returns non-negative safe integers keyed by `manifest.json` -> `cloud.leaderboards[].field`. */
  sample: () => Record<string, number>;
  /** Returns `true` while active gameplay is unpaused. */
  isPlaying?: () => boolean;
  /** Periodic checkpoint interval in ms (minimum `15000`, default `30000`). */
  intervalMs?: number;
}

export declare class ScoreClient {
  constructor(options?: ScoreClientOptions);
  checkpoint(): Promise<boolean>;
  flush(): Promise<boolean>;
  dispose(): void;
}

export declare function createGameScores(options?: ScoreClientOptions): ScoreClient;

export type RunOutcome = 'won' | 'lost' | 'completed' | 'quit';

export interface GameAnalyticsOptions {
  /** Exact snake_case manifest `id` matching `games/<id>/manifest.json`. */
  gameId: string;
  /** Returns `true` while the player is actively playing (not paused or on title menu). */
  isPlaying?: () => boolean;
  /** Returns the current mode slug declared in `manifest.json` -> `cloud.events.modes`. */
  mode?: () => string | undefined;
}

export interface GameAnalyticsClient {
  readonly ready: Promise<GameAnalyticsClient>;
  /** Call once after initial assets/canvas finish booting. */
  loaded(): void;
  /** Update the active gameplay mode slug. */
  setMode(mode: string): void;
  /** Record start of a gameplay run (`mode` must be listed in `cloud.events.modes`). */
  start(mode?: string): boolean;
  /** Record end of a gameplay run with a closed outcome enum and optional integer score. */
  end(outcome?: RunOutcome, score?: number): boolean;
  /**
   * Record a bounded gameplay action (`track('game_action', { action: 'boss_defeat', value: 3 })`).
   * Only short lowercase enum strings (`^[a-z0-9_-]{1,32}$`) and safe integers (`0..1e12`) are accepted.
   */
  track(eventName: string, params?: Record<string, string | number>): boolean;
  destroy(): void;
}

export declare function createGameAnalytics(options?: GameAnalyticsOptions): GameAnalyticsClient;
