/**
 * Open Slop Arcade — Zero-Telemetry Offline Local Save & Compatibility SDK.
 *
 * Replaces legacy platform Firebase Auth/Firestore/Analytics vendor bundles with
 * 100% offline localStorage persistence (`arcade.<slug>.*`) and dispatches local
 * `arcade:save` / `arcade:load-save` CustomEvents so an external sandbox host
 * bridge can sync saves via postMessage without any network or parent-window
 * coupling inside public game code.
 */

const emptyRow = () => ({
  generation: 0,
  snapshot: null,
  baseline: null,
  dirty: false,
  flight: null,
  conflict: null,
  backup: null,
  guestDecision: false,
});

function cloneData(val) {
  return val === undefined || val === null ? val : structuredClone(val);
}

export function createGameAnalytics() {
  return {
    ready: Promise.resolve(null),
    loaded() {},
    track: () => false,
    start: () => false,
    end: () => false,
    setMode() {},
    showSettings() {},
  };
}

export class LocalStore {
  async open() {}
  async get(key) {
    try {
      const raw = globalThis.localStorage?.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }
  async update(key, updater) {
    const prev = await this.get(key);
    const next = updater(prev);
    try {
      globalThis.localStorage?.setItem(key, JSON.stringify(next));
    } catch {
      /* session fallback */
    }
    return next;
  }
}

export class SessionStore {
  constructor() {
    this.mem = new Map();
  }
  async open() {}
  async get(key) {
    return cloneData(this.mem.get(key) ?? null);
  }
  async update(key, updater) {
    const next = updater(await this.get(key));
    this.mem.set(key, cloneData(next));
    return next;
  }
}

export function accounts() {
  return {
    ready: async () => {},
    currentUser: () => null,
    subscribe(fn) {
      queueMicrotask(() => fn(null));
      return () => {};
    },
    persistence: () => 'local',
    leaderboardSummary: async () => ({ games: [] }),
    leaderboard: async () => ({ board: null, rows: [] }),
  };
}

export class SaveClient {
  constructor({
    gameId,
    slotId = 'progress',
    schemaVersion = 1,
    validate = () => true,
    merge,
    onStatus = () => {},
    onIdentity = () => {},
    onApply = () => {},
  } = {}) {
    this.gameId = gameId || 'game';
    this.slug = String(this.gameId).replace(/-/g, '_');
    this.slotId = slotId;
    this.schemaVersion = schemaVersion;
    this.validate = validate;
    this.merge = merge;
    this.onStatus = onStatus;
    this.onIdentity = onIdentity;
    this.onApply = onApply;
    this.auth = accounts();
    this.uid = null;
    this.epoch = 1;
    this.ready = false;
    this.blocked = false;
    this.durable = true;
    this.disposed = false;
    this.serial = Promise.resolve(true);
    this.row = emptyRow();
    this.guest = emptyRow();
    this.scores = new ScoreClient();
    this.listeners = new Set();
    this.storageKey = `arcade.${this.slug}.${this.slotId}`;
  }

  current(epoch = this.epoch, uid = this.uid) {
    return !this.disposed && epoch === this.epoch && uid === this.uid;
  }

  subscribe(listener) {
    this.listeners.add(listener);
    if (this.state) listener(this.state);
    return () => this.listeners.delete(listener);
  }

  emitStatus(kind, extra = {}) {
    this.state = {
      kind,
      uid: null,
      durable: this.durable,
      sessionOnly: !this.durable,
      revision: this.row.generation || 1,
      allTime: {},
      ...extra,
    };
    this.onStatus(this.state);
    for (const fn of this.listeners) fn(this.state);
  }

  readLocalSnapshot() {
    const candidateKeys = [
      this.storageKey,
      `more-ai-slop:guest:${this.gameId}:${this.slotId}`,
      `${this.gameId}:offline-guest:v1`,
      `${this.gameId}:guest:v1`,
    ];
    for (const k of candidateKeys) {
      try {
        const raw = globalThis.localStorage?.getItem(k);
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        const snap = parsed && typeof parsed === 'object' && 'snapshot' in parsed && 'generation' in parsed
          ? parsed.snapshot
          : parsed;
        if (snap !== null && snap !== undefined && this.validate(snap)) {
          return snap;
        }
      } catch {
        /* ignore storage errors */
      }
    }
    return null;
  }

  writeLocalSnapshot(snap) {
    try {
      const serialized = JSON.stringify(snap);
      globalThis.localStorage?.setItem(this.storageKey, serialized);
      globalThis.dispatchEvent?.(
        new CustomEvent('arcade:save', { detail: { key: this.storageKey, payload: serialized } })
      );
      this.durable = true;
    } catch {
      this.durable = false;
    }
  }

  async open(guestSeed = null) {
    this.emitStatus('loading');
    this.onIdentity({ uid: null, loading: true, snapshot: null });

    let snap = this.readLocalSnapshot();
    if (!snap && guestSeed && this.validate(guestSeed)) {
      snap = cloneData(guestSeed);
      this.writeLocalSnapshot(snap);
    }

    this.row = { ...emptyRow(), snapshot: cloneData(snap), generation: snap ? 1 : 0 };
    this.guest = cloneData(this.row);
    this.ready = true;
    this.onIdentity({ uid: null, loading: false, snapshot: cloneData(snap) });
    this.emitStatus(this.durable ? 'local' : 'session-only');

    if (typeof globalThis.addEventListener === 'function') {
      globalThis.addEventListener('arcade:load-save', (ev) => {
        if (this.disposed) return;
        try {
          const incoming = typeof ev.detail?.payload === 'string' ? JSON.parse(ev.detail.payload) : ev.detail?.payload;
          if (!incoming || !this.validate(incoming)) return;
          const merged = this.row.snapshot && this.merge ? this.merge(cloneData(this.row.snapshot), incoming) : incoming;
          if (!this.validate(merged)) return;
          this.row.snapshot = cloneData(merged);
          this.row.generation += 1;
          this.writeLocalSnapshot(merged);
          this.onApply(cloneData(merged));
          this.emitStatus('local');
        } catch {
          /* ignore malformed external save */
        }
      });
    }
    return this;
  }

  stage(snapshot) {
    if (!this.ready || this.blocked || this.disposed) return Promise.resolve(false);
    if (!this.validate(snapshot)) {
      return Promise.reject(new Error('Invalid game save snapshot.'));
    }
    const nextSnap = cloneData(snapshot);
    const work = async () => {
      if (this.disposed) return false;
      this.row.snapshot = nextSnap;
      this.row.generation += 1;
      this.guest = cloneData(this.row);
      this.writeLocalSnapshot(nextSnap);
      this.emitStatus(this.durable ? 'local' : 'session-only');
      return true;
    };
    this.serial = this.serial.catch(() => {}).then(work);
    return this.serial;
  }

  async flush() {
    await this.serial;
    return true;
  }

  async reset() {
    await this.serial;
    this.row = emptyRow();
    this.guest = emptyRow();
    try {
      globalThis.localStorage?.removeItem(this.storageKey);
    } catch {
      /* ignore */
    }
    this.onApply(null);
    this.emitStatus(this.durable ? 'local' : 'session-only');
    return true;
  }

  dispose() {
    this.disposed = true;
  }
}

export function createGameSaves(options) {
  return new SaveClient(options);
}

export class ScoreClient {
  subscribe(fn) {
    fn({ kind: 'guest' });
    return () => {};
  }
  async checkpoint() {}
  async flush() {}
  dispose() {}
}

export function createGameScores(opts = {}) {
  const client = new ScoreClient();
  if (opts?.saves) opts.saves.scores = client;
  return client;
}

export function mountGameMenu({ container } = {}) {
  if (container && container.id && container.id !== 'body' && container !== globalThis.document?.body) {
    container.hidden = true;
  }
  const fallback = globalThis.document?.getElementById?.('account-fallback');
  if (fallback) fallback.hidden = true;
  return {
    open() {},
    close() {},
    openSocial() {},
    expand() {},
    collapse() {},
    isOpen: false,
    isExpanded: false,
    destroy() {},
  };
}

export function mountLeaderboards() {
  return null;
}

export function createProgressStorage({ gameId, keys }) {
  const slug = String(gameId || 'game').replace(/-/g, '_');
  const allowed = new Set(keys || []);
  const mem = new Map();
  const ns = (k) => `arcade.${slug}.${k}`;
  const check = (k) => {
    if (!allowed.has(k)) throw new Error(`Key '${k}' outside progress storage adapter.`);
  };
  return {
    getItem(k) {
      check(k);
      try {
        return globalThis.localStorage ? globalThis.localStorage.getItem(ns(k)) ?? globalThis.localStorage.getItem(k) : mem.get(k) ?? null;
      } catch {
        return mem.get(k) ?? null;
      }
    },
    setItem(k, v) {
      check(k);
      const s = String(v);
      mem.set(k, s);
      try {
        globalThis.localStorage?.setItem(ns(k), s);
        globalThis.dispatchEvent?.(new CustomEvent('arcade:save', { detail: { key: ns(k), payload: s } }));
      } catch {
        /* session only */
      }
    },
    removeItem(k) {
      check(k);
      mem.delete(k);
      try {
        globalThis.localStorage?.removeItem(ns(k));
        globalThis.localStorage?.removeItem(k);
      } catch {
        /* ignore */
      }
    },
    reset() {
      for (const k of allowed) this.removeItem(k);
    },
    dispose() {},
  };
}

export function validRecord(record, metric) {
  return (
    record === null ||
    (!!record &&
      Object.keys(record).sort().join(',') === 'game,metric,mode,rules,runId,value' &&
      record.game === metric.game &&
      record.metric === metric.id &&
      record.mode === metric.mode &&
      record.rules === metric.rules &&
      typeof record.runId === 'string' &&
      /^[a-zA-Z0-9_-]{8,80}$/.test(record.runId) &&
      Number.isSafeInteger(record.value) &&
      record.value >= metric.min &&
      record.value <= metric.max)
  );
}

export function bestRecord(a, b, metric) {
  if (!validRecord(a, metric) || !validRecord(b, metric)) throw new Error('Incompatible personal record.');
  if (!a || !b) return cloneData(a || b);
  const better = metric.direction === 'min' ? a.value < b.value : a.value > b.value;
  return cloneData(a.value === b.value ? (a.runId < b.runId ? a : b) : better ? a : b);
}

export class ConversationClient {
  constructor(opts = {}) {
    this.opts = opts;
    this.blocked = false;
    this.busy = false;
    this.state = { kind: 'ready', quota: { personalRemaining: 999, globalLimitReached: false, reason: null } };
  }
  async connect() {
    if (globalThis.__ARCADE_LOT_OFFLINE_AI__) {
      await globalThis.__ARCADE_LOT_OFFLINE_AI__.connect(this);
      return;
    }
    this.opts.onStatus?.(this.state);
  }
  async open(snapshot, scene) {
    return this.send(snapshot, { kind: 'open', scene });
  }
  async send(snapshot, selection) {
    if (globalThis.__ARCADE_LOT_OFFLINE_AI__) {
      return globalThis.__ARCADE_LOT_OFFLINE_AI__.send(this, snapshot, selection);
    }
  }
  clearMemory() {
    globalThis.__ARCADE_LOT_OFFLINE_AI__?.clearMemory?.();
  }
  stopSpeech() {}
  dispose() {}
}

export function createGameConversations(opts) {
  return new ConversationClient(opts);
}

export {
  validState as validateNeonStrikeSave,
  mergeRecords as mergeNeonStrikeRecords,
  scoreMetric as NEON_STRIKE_METRIC,
} from './neon-strike-contract.js';
