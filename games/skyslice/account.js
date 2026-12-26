import { validState, mergeRecords, recordsFromState } from './contract.js';
import { createGameAnalytics } from '../../sdk/arcade-sdk.js';

const SAVE_KEY = 'arcade.skyslice.save.v4';
const LEGACY_KEY = 'skyslice:offline-guest:v1';

/**
 * Zero-telemetry, offline-first save & score adapter for Open Slop Arcade.
 * Persists game state under `arcade.skyslice.*` in localStorage (wrapped in try/catch
 * for strict privacy sandboxes) and emits bounded `arcade:slot-ready`, `arcade:save`,
 * and `arcade:score` CustomEvents on `window` so an optional sandbox host shim can
 * sync cloud saves and Top-100 leaderboards via postMessage without coupling public
 * game source to any network SDK or parent frame.
 */
export function connect({ state, restore, status, onServicesChange }) {
  let ready = false;
  const bestSent = {};
  const analytics = createGameAnalytics({
    gameId: 'skyslice',
    mode: () => state()?.mode || 'ascent',
    isPlaying: () => Boolean(ready && state()?.run?.phase === 'live'),
  });

  function readStored() {
    try {
      const raw = localStorage.getItem(SAVE_KEY) || localStorage.getItem(LEGACY_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return validState(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }

  function writeStored(snapshot, { emit = true, label = 'Saved locally' } = {}) {
    try {
      const serialized = JSON.stringify(snapshot);
      localStorage.setItem(SAVE_KEY, serialized);
      if (emit) {
        window.dispatchEvent(
          new CustomEvent('arcade:save', {
            detail: {
              key: SAVE_KEY,
              slotId: 'progress',
              schemaVersion: 1,
              payload: serialized,
            },
          })
        );
      }
      status(label);
    } catch {
      status('Session only');
    }
  }

  function emitScoreCheckpoint() {
    if (!ready) return;
    try {
      const records = recordsFromState(state());
      let improved = false;
      const clean = {};
      for (const [k, v] of Object.entries(records || {})) {
        if (Number.isSafeInteger(v) && v >= 0) {
          const prev = bestSent[k] ?? 0;
          const next = Math.max(prev, v);
          clean[k] = next;
          if (next > prev) {
            bestSent[k] = next;
            improved = true;
          }
        }
      }
      if (improved && Object.keys(clean).length > 0) {
        window.dispatchEvent(new CustomEvent('arcade:score', { detail: { records: clean } }));
      }
    } catch {
      /* ignore */
    }
  }

  function save() {
    if (!ready) return;
    writeStored(state(), { emit: true });
    emitScoreCheckpoint();
  }

  async function init() {
    const seed = readStored();
    ready = true;
    restore(seed);
    status(seed ? 'Saved locally' : 'Ready to play');

    window.addEventListener('arcade:load-save', (ev) => {
      const slotId = ev.detail?.slotId || 'progress';
      if (slotId !== 'progress') return;
      try {
        const incoming =
          typeof ev.detail?.payload === 'string' ? JSON.parse(ev.detail.payload) : ev.detail?.payload;
        if (!validState(incoming)) return;
        const current = state();
        const merged = validState(current) ? mergeRecords(current, incoming) : incoming;
        const differed = JSON.stringify(merged) !== JSON.stringify(incoming);
        writeStored(merged, {
          emit: differed,
          label: ev.detail?.cloud ? 'Cloud synced' : 'Saved locally',
        });
        restore(merged);
      } catch {
        /* ignore malformed external payloads */
      }
    });

    window.addEventListener('arcade:sync-status', (ev) => {
      if ((ev.detail?.slotId || 'progress') !== 'progress') return;
      if (ev.detail?.kind === 'synced') status('Cloud synced');
    });

    window.dispatchEvent(
      new CustomEvent('arcade:slot-ready', { detail: { slotId: 'progress', schemaVersion: 1 } })
    );

    analytics.loaded();
    onServicesChange?.();
  }

  return {
    init,
    available: () => ready,
    save,
    checkpoint: emitScoreCheckpoint,
    start: () => {
      analytics.start(state()?.mode || 'ascent');
    },
    end: (outcome = 'completed') => {
      emitScoreCheckpoint();
      analytics.end(outcome, state()?.run?.score);
    },
    quitDaily: () => {
      emitScoreCheckpoint();
      analytics.end('quit', state()?.run?.score);
    },
    feature: (feat) => {
      if (typeof feat === 'string') analytics.track('feature_used', { feature: feat });
    },
    privacy: () => {},
    boards: () => {},
    get saves() {
      return null;
    },
    get rankings() {
      return false;
    },
    get settings() {
      return false;
    },
  };
}
