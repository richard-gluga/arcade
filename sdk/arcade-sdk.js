/**
 * Open Slop Arcade — Public Offline-First Game SDK (`/sdk/arcade-sdk.js`).
 *
 * SPDX-License-Identifier: MIT
 *
 * Safe, zero-dependency browser game helper for public `games/<id>/` titles:
 *   - Runs 100% offline inside a strict `connect-src 'none'` iframe sandbox or
 *     local static dev server (`python3 -m http.server 8000`).
 *   - Persists guest progress locally in `localStorage` (`arcade.<id>.<slot>`)
 *     with automatic in-memory fallback when browser storage is restricted.
 *   - Emits strictly schema-bounded `CustomEvent`s on `window` (`arcade:slot-ready`,
 *     `arcade:save`, `arcade:reset-save`, `arcade:score`, `arcade:event`) so an
 *     optional storefront host can sync Cloud Saves, Top-100 Leaderboards, and
 *     opt-out-capable anonymous gameplay events without ever exposing tokens,
 *     user IDs, emails, or network access to game scripts.
 *
 * Security Note for Contributors:
 *   Never perform direct network requests or cross-frame DOM access inside
 *   `games/<id>/`. The storefront host ignores caller-supplied `gameId`s, pins
 *   all messages to the active game's manifest slug, rate-limits traffic, and
 *   validates every save slot, score field, and event enum on the server.
 */

const MAX_SAVE_CHARS = 1048576;
const SLUG_RE = /^[a-z0-9]+(?:[_-][a-z0-9]+)*$/;
const EVENT_NAME_RE = /^[a-z][a-z0-9_]{1,39}$/;
const ENUM_VALUE_RE = /^[a-z0-9]+(?:[_-][a-z0-9]+)*$/;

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

function stableJson(value) {
  return JSON.stringify(value, (_k, item) =>
    item && typeof item === 'object' && !Array.isArray(item)
      ? Object.fromEntries(Object.keys(item).sort().map((key) => [key, item[key]]))
      : item
  );
}

function sanitizeEventParams(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const entries = Object.entries(raw);
  if (entries.length > 6) return null;
  const clean = {};
  for (const [k, v] of entries) {
    if (!/^[a-z][a-z0-9_]{0,23}$/.test(k)) return null;
    if (k === '__proto__' || k === 'constructor' || k === 'prototype') return null;
    if (typeof v === 'string') {
      if (v.length < 1 || v.length > 32 || !ENUM_VALUE_RE.test(v)) return null;
      clean[k] = v;
    } else if (typeof v === 'number') {
      if (!Number.isSafeInteger(v) || v < 0 || v > 1e12) return null;
      clean[k] = v;
    } else {
      // Reject booleans, nested objects, arrays, functions, or free-form prose/PII
      return null;
    }
  }
  return clean;
}

/**
 * Bounded, zero-PII gameplay event tracker.
 *
 * Only closed-enum identifiers (`^[a-z0-9_-]{1,32}$`) and non-negative safe integers
 * declared in `manifest.json` (`cloud.events`) are forwarded by the storefront host,
 * and only when the player has not turned off Usage Analytics in Privacy settings.
 */
export function createGameAnalytics({
  gameId = 'game',
  isPlaying = () => false,
  mode = () => undefined,
} = {}) {
  const bootAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
  let hasLoaded = false;
  let activeMode = undefined;
  let runActive = false;
  let disposed = false;
  let pendingPlayMs = 0;
  let lastTickAt = bootAt;
  let wasPlaying = false;

  // Client-side token bucket (max 24 custom events/min, burst 10)
  let tokens = 10;
  let lastTokenAt = Date.now();

  function takeToken() {
    const now = Date.now();
    tokens = Math.min(10, tokens + ((now - lastTokenAt) * 24) / 60000);
    lastTokenAt = now;
    if (tokens < 1) return false;
    tokens -= 1;
    return true;
  }

  function currentMode() {
    try {
      const m = typeof mode === 'function' ? mode() : mode;
      if (typeof m === 'string' && m.length <= 32 && ENUM_VALUE_RE.test(m)) return m;
    } catch {
      /* ignore */
    }
    return activeMode;
  }

  function checkActive() {
    try {
      return (
        !disposed &&
        !globalThis.document?.hidden &&
        (typeof globalThis.document?.hasFocus !== 'function' || globalThis.document.hasFocus()) &&
        Boolean(isPlaying())
      );
    } catch {
      return false;
    }
  }

  function emitHostEvent(kind, payload = {}) {
    if (disposed || typeof globalThis.dispatchEvent !== 'function') return false;
    globalThis.dispatchEvent(
      new CustomEvent('arcade:event', {
        detail: { gameId, kind, ...payload },
      })
    );
    return true;
  }

  function flushPlayTime(reason = 'periodic') {
    const ms = Math.min(60000, Math.floor(pendingPlayMs));
    pendingPlayMs = 0;
    if (ms >= 1000) {
      emitHostEvent('play_time', { activeTimeMs: ms, reason });
    }
  }

  const tickTimer =
    typeof globalThis.window !== 'undefined' && typeof setInterval === 'function'
      ? setInterval(() => {
          const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
          const active = checkActive();
          const elapsed = Math.max(0, now - lastTickAt);
          if (wasPlaying && active && elapsed <= 2500) {
            pendingPlayMs += elapsed;
          }
          lastTickAt = now;
          wasPlaying = active;
          if (!active && pendingPlayMs >= 1000) {
            flushPlayTime('pause');
          } else if (pendingPlayMs >= 30000) {
            flushPlayTime('periodic');
          }
        }, 1000)
      : null;

  const onVisibility = () => {
    if (globalThis.document?.hidden) {
      flushPlayTime('hidden');
      wasPlaying = false;
    }
  };
  globalThis.document?.addEventListener?.('visibilitychange', onVisibility);

  const client = {
    loaded() {
      if (hasLoaded || disposed) return;
      hasLoaded = true;
      const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
      const loadTimeMs = Math.max(0, Math.min(600000, Math.round(now - bootAt)));
      emitHostEvent('loaded', { loadTimeMs });
    },
    setMode(nextMode) {
      if (typeof nextMode === 'string' && nextMode.length <= 32 && ENUM_VALUE_RE.test(nextMode)) {
        activeMode = nextMode;
      }
    },
    start(nextMode) {
      const m =
        typeof nextMode === 'string' && nextMode.length <= 32 && ENUM_VALUE_RE.test(nextMode)
          ? nextMode
          : currentMode() || 'standard';
      activeMode = m;
      runActive = true;
      if (!takeToken()) return false;
      return emitHostEvent('run_start', { mode: m });
    },
    end(outcome = 'completed', score) {
      if (!runActive && activeMode === undefined) return false;
      if (!['won', 'lost', 'completed', 'quit'].includes(outcome)) return false;
      flushPlayTime('end');
      runActive = false;
      const m = currentMode() || 'standard';
      const cleanScore =
        Number.isSafeInteger(score) && score >= 0 && score <= 1e12 ? score : undefined;
      if (!takeToken()) return false;
      return emitHostEvent('run_end', {
        mode: m,
        outcome,
        ...(cleanScore !== undefined ? { score: cleanScore } : {}),
      });
    },
    track(eventName, params = {}) {
      if (typeof eventName !== 'string' || !EVENT_NAME_RE.test(eventName)) return false;
      const cleanParams = sanitizeEventParams(params);
      if (!cleanParams || !takeToken()) return false;
      return emitHostEvent('track', { event: eventName, params: cleanParams });
    },
    showSettings() {},
    destroy() {
      disposed = true;
      if (tickTimer) clearInterval(tickTimer);
      globalThis.document?.removeEventListener?.('visibilitychange', onVisibility);
    },
  };

  client.ready = Promise.resolve(client);
  return client;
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
    const cleanGameId = typeof gameId === 'string' && SLUG_RE.test(gameId) ? gameId : 'game';
    const cleanSlotId =
      typeof slotId === 'string' && /^[a-z][a-z0-9_-]{0,23}$/.test(slotId) ? slotId : 'progress';
    this.gameId = cleanGameId;
    this.slug = cleanGameId.replace(/-/g, '_');
    this.slotId = cleanSlotId;
    this.schemaVersion = Number.isSafeInteger(schemaVersion) && schemaVersion >= 1 ? schemaVersion : 1;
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
    this.scores = null;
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
      uid: this.uid,
      durable: this.durable,
      sessionOnly: !this.durable,
      revision: this.row.generation || 1,
      allTime: this.row.baseline?.allTime ?? {},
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
        const snap =
          parsed && typeof parsed === 'object' && 'snapshot' in parsed && 'generation' in parsed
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

  writeLocalSnapshot(snap, { emit = true } = {}) {
    try {
      const serialized = JSON.stringify(snap);
      if (serialized.length > MAX_SAVE_CHARS) return;
      globalThis.localStorage?.setItem(this.storageKey, serialized);
      if (emit) {
        globalThis.dispatchEvent?.(
          new CustomEvent('arcade:save', {
            detail: {
              key: this.storageKey,
              slotId: this.slotId,
              schemaVersion: this.schemaVersion,
              payload: serialized,
            },
          })
        );
      }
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
      this.writeLocalSnapshot(snap, { emit: false });
    }

    this.row = { ...emptyRow(), snapshot: cloneData(snap), generation: snap ? 1 : 0 };
    this.guest = cloneData(this.row);
    this.ready = true;
    this.onIdentity({ uid: null, loading: false, snapshot: cloneData(snap) });
    this.emitStatus(this.durable ? 'local' : 'session-only');

    if (typeof globalThis.addEventListener === 'function') {
      this._onLoadSave = (ev) => {
        if (this.disposed) return;
        const targetSlot = ev.detail?.slotId || 'progress';
        if (targetSlot !== this.slotId) return;
        try {
          const incoming =
            typeof ev.detail?.payload === 'string' ? JSON.parse(ev.detail.payload) : ev.detail?.payload;
          if (!incoming || !this.validate(incoming)) return;
          const hadLocal = Boolean(this.row.snapshot);
          const merged =
            hadLocal && this.merge ? this.merge(cloneData(incoming), cloneData(this.row.snapshot)) : incoming;
          const chosen = this.validate(merged) ? merged : incoming;
          const differedFromIncoming = stableJson(chosen) !== stableJson(incoming);
          if (!hadLocal || stableJson(chosen) !== stableJson(this.row.snapshot)) {
            this.row.snapshot = cloneData(chosen);
            this.row.generation += 1;
            this.onApply(cloneData(chosen));
          }
          // Only re-emit back to parent if local merge added progress beyond the cloud baseline
          this.writeLocalSnapshot(chosen, { emit: differedFromIncoming });
          this.emitStatus(ev.detail?.cloud ? 'synced' : 'local');
        } catch {
          /* ignore malformed external save */
        }
      };

      this._onSyncStatus = (ev) => {
        if (this.disposed) return;
        const targetSlot = ev.detail?.slotId || 'progress';
        if (targetSlot !== this.slotId) return;
        if (ev.detail?.kind) {
          if (ev.detail.allTime) {
            this.row.baseline = { ...(this.row.baseline || {}), allTime: ev.detail.allTime };
          }
          this.emitStatus(ev.detail.kind);
        }
      };

      globalThis.addEventListener('arcade:load-save', this._onLoadSave);
      globalThis.addEventListener('arcade:sync-status', this._onSyncStatus);
    }

    // Request initial cloud/parent save for this specific slot
    globalThis.dispatchEvent?.(
      new CustomEvent('arcade:slot-ready', {
        detail: { slotId: this.slotId, schemaVersion: this.schemaVersion },
      })
    );

    if (!this.scores) {
      this.scores = new ScoreClient();
    }
    return this;
  }

  stage(snapshot) {
    if (!this.ready || this.blocked || this.disposed) return Promise.resolve(false);
    if (!this.validate(snapshot)) {
      return Promise.reject(new Error('Invalid game save snapshot.'));
    }
    void this.scores?.checkpoint();
    const nextSnap = cloneData(snapshot);
    const work = async () => {
      if (this.disposed) return false;
      const unchanged = this.row.snapshot && stableJson(nextSnap) === stableJson(this.row.snapshot);
      this.row.snapshot = nextSnap;
      this.row.generation += 1;
      this.guest = cloneData(this.row);
      this.writeLocalSnapshot(nextSnap, { emit: !unchanged });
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
    await this.scores?.checkpoint();
    this.row = emptyRow();
    this.guest = emptyRow();
    try {
      globalThis.localStorage?.removeItem(this.storageKey);
    } catch {
      /* ignore */
    }
    globalThis.dispatchEvent?.(
      new CustomEvent('arcade:reset-save', { detail: { slotId: this.slotId } })
    );
    this.onApply(null);
    this.emitStatus(this.durable ? 'local' : 'session-only');
    return true;
  }

  dispose() {
    this.disposed = true;
    this.scores?.dispose?.();
    if (this._onLoadSave) globalThis.removeEventListener?.('arcade:load-save', this._onLoadSave);
    if (this._onSyncStatus) globalThis.removeEventListener?.('arcade:sync-status', this._onSyncStatus);
  }
}

export function createGameSaves(options) {
  return new SaveClient(options);
}

export class ScoreClient {
  constructor(opts = {}) {
    this.sample = typeof opts.sample === 'function' ? opts.sample : null;
    this.isPlaying = typeof opts.isPlaying === 'function' ? opts.isPlaying : () => false;
    this.intervalMs = Math.max(15000, Number(opts.intervalMs) || 30000);
    this.disposed = false;
    this.best = {};
    this.listeners = new Set();

    if (this.sample) {
      this.timer = setInterval(() => {
        if (!this.disposed && !globalThis.document?.hidden && this.isPlaying()) {
          void this.checkpoint();
        }
      }, this.intervalMs);
      this._onVis = () => {
        if (globalThis.document?.hidden) void this.checkpoint();
      };
      globalThis.document?.addEventListener?.('visibilitychange', this._onVis);
    }
  }

  subscribe(fn) {
    this.listeners.add(fn);
    fn({ kind: 'ready' });
    return () => this.listeners.delete(fn);
  }

  async checkpoint() {
    if (this.disposed || !this.sample) return false;
    try {
      const records = this.sample();
      if (!records || typeof records !== 'object' || Array.isArray(records)) return false;
      const entries = Object.entries(records);
      if (entries.length > 16) return false;
      let improved = false;
      const clean = {};
      for (const [k, v] of entries) {
        if (!/^[a-zA-Z][a-zA-Z0-9_]{0,31}$/.test(k)) continue;
        if (Number.isSafeInteger(v) && v >= 0 && v <= 1e12) {
          const prev = this.best[k] ?? 0;
          const next = Math.max(prev, v);
          clean[k] = next;
          if (next > prev) {
            this.best[k] = next;
            improved = true;
          }
        }
      }
      if (improved && Object.keys(clean).length > 0) {
        globalThis.dispatchEvent?.(new CustomEvent('arcade:score', { detail: { records: clean } }));
      }
      return improved;
    } catch {
      return false;
    }
  }

  async prepareReset() {
    await this.checkpoint();
  }

  async flush() {
    return this.checkpoint();
  }

  dispose() {
    this.disposed = true;
    if (this.timer) clearInterval(this.timer);
    if (this._onVis) globalThis.document?.removeEventListener?.('visibilitychange', this._onVis);
  }
}

export function createGameScores(opts = {}) {
  const client = new ScoreClient(opts);
  if (opts?.saves) {
    opts.saves.scores?.dispose?.();
    opts.saves.scores = client;
  }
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
        return globalThis.localStorage
          ? globalThis.localStorage.getItem(ns(k)) ?? globalThis.localStorage.getItem(k)
          : mem.get(k) ?? null;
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
    this.saves = opts.saves || null;
    this.onStatus = opts.onStatus || (() => {});
    this.onResult = opts.onResult || (() => {});
    this.speechEnabled = opts.speechEnabled || (() => false);
    this.onSpeech = opts.onSpeech || (() => {});
    this.blocked = false;
    this.busy = false;
    this.session = { sessionId: 'local-session', careerId: 'local-career', memoryGeneration: 1 };
    this.result = null;
    this.cloudAvailable = false;
    this.pendingRpc = new Map();
    this.state = {
      kind: 'ready',
      quota: { personalRemaining: 999, globalLimitReached: false, reason: null },
    };

    if (typeof globalThis.addEventListener === 'function') {
      this._onRpcResult = (ev) => {
        const d = ev.detail;
        if (!d?.reqId || !this.pendingRpc.has(d.reqId)) return;
        const entry = this.pendingRpc.get(d.reqId);
        this.pendingRpc.delete(d.reqId);
        if (d.error) entry.reject(Object.assign(new Error(d.error.message || 'RPC error'), d.error));
        else entry.resolve(d.result);
      };
      this._onSpeechChunk = (ev) => {
        if (ev.detail?.chunk) {
          try {
            this.onSpeech(ev.detail.chunk);
          } catch {
            /* ignore audio chunk handler errors */
          }
        }
      };
      globalThis.addEventListener('arcade:lot-result', this._onRpcResult);
      globalThis.addEventListener('arcade:lot-speech', this._onSpeechChunk);
    }
  }

  rpc(op, data = {}, timeoutMs = 32000) {
    if (typeof globalThis.dispatchEvent !== 'function' || globalThis.parent === globalThis) {
      return Promise.reject(new Error('No parent RPC host'));
    }
    const reqId = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        if (this.pendingRpc.has(reqId)) {
          this.pendingRpc.delete(reqId);
          reject(new Error('RPC timeout'));
        }
      }, timeoutMs);
      this.pendingRpc.set(reqId, {
        resolve: (v) => {
          clearTimeout(timer);
          resolve(v);
        },
        reject: (e) => {
          clearTimeout(timer);
          reject(e);
        },
      });
      globalThis.dispatchEvent(
        new CustomEvent('arcade:lot-call', { detail: { reqId, op, data } })
      );
    });
  }

  async connect() {
    try {
      const session = await this.rpc('lotSession', {}, 4500);
      if (session && session.sessionId && !session.availability && !session.quota?.reason) {
        this.cloudAvailable = true;
        this.session = session;
        this.blocked = false;
        if (session.conversation && !this.result) {
          this.result = session.conversation;
          this.onResult(this.result, { restored: true, dialogueOnly: true });
        }
        this.state = { kind: 'ready', quota: session.quota };
        this.onStatus(this.state);
        return;
      }
    } catch {
      /* guest or offline: fall through cleanly to built-in offline director */
    }
    this.cloudAvailable = false;
    if (globalThis.__ARCADE_LOT_OFFLINE_AI__) {
      await globalThis.__ARCADE_LOT_OFFLINE_AI__.connect(this);
      return;
    }
    this.onStatus(this.state);
  }

  open(snapshot, scene) {
    return this.send(snapshot, { kind: 'open', scene });
  }

  select(snapshot, choiceId) {
    const convId = this.result?.conversationId || 'local-conv';
    const rev = this.result?.revision || 1;
    return this.send(snapshot, {
      kind: 'select',
      conversationId: convId,
      expectedRevision: rev,
      choiceId,
    });
  }

  async send(snapshot, selection) {
    if (this.cloudAvailable && this.session?.sessionId) {
      this.busy = true;
      this.onStatus({ kind: 'thinking', quota: this.state?.quota });
      try {
        const operationId = globalThis.crypto?.randomUUID?.() || `op-${Date.now()}`;
        const res = await this.rpc(
          'lotTurn',
          {
            snapshot,
            selection: { ...selection, operationId, sessionId: this.session.sessionId },
            speech: Boolean(this.speechEnabled()),
          },
          42000
        );
        if (res && res.lines) {
          this.result = res;
          if (res.save?.state && this.saves) {
            this.saves.writeLocalSnapshot(res.save.state, { emit: false });
          }
          this.busy = false;
          this.onResult(res, { restored: false });
          this.state = { kind: 'ready', quota: res.quota || this.state?.quota };
          this.onStatus(this.state);
          return res;
        }
      } catch {
        this.cloudAvailable = false;
      } finally {
        this.busy = false;
      }
    }

    if (globalThis.__ARCADE_LOT_OFFLINE_AI__) {
      return globalThis.__ARCADE_LOT_OFFLINE_AI__.send(this, snapshot, selection);
    }
    return null;
  }

  async call(op, data = {}) {
    if (this.cloudAvailable) {
      try {
        return await this.rpc(op, data, 15000);
      } catch {
        /* fallback */
      }
    }
    if (op === 'lotHistory') {
      return {
        memoryGeneration: this.session?.memoryGeneration || 1,
        conversations: globalThis.__ARCADE_LOT_OFFLINE_AI__?.getHistory?.() || [],
        after: null,
      };
    }
    return {};
  }

  async exportHistory() {
    const page = await this.call('lotHistory', {
      careerId: this.session?.careerId || 'local-career',
      after: null,
    });
    return {
      gameId: 'lot-legend-v2',
      careerId: this.session?.careerId || 'local-career',
      conversations: page?.conversations || [],
    };
  }

  async clearMemory() {
    if (this.cloudAvailable && this.session?.sessionId) {
      try {
        await this.rpc('lotMemory', {
          sessionId: this.session.sessionId,
          operationId: globalThis.crypto?.randomUUID?.() || `mem-${Date.now()}`,
          expectedGeneration: this.session.memoryGeneration,
        });
      } catch {
        /* ignore */
      }
    }
    this.result = null;
    globalThis.__ARCADE_LOT_OFFLINE_AI__?.clearMemory?.();
    this.onResult(null, { cleared: true });
  }

  stopSpeech() {
    if (this.cloudAvailable) {
      globalThis.dispatchEvent?.(new CustomEvent('arcade:lot-stop-speech'));
    }
  }

  dispose() {
    if (this._onRpcResult) globalThis.removeEventListener?.('arcade:lot-result', this._onRpcResult);
    if (this._onSpeechChunk) globalThis.removeEventListener?.('arcade:lot-speech', this._onSpeechChunk);
  }
}

export function createGameConversations(opts) {
  return new ConversationClient(opts);
}
