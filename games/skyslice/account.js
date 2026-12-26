import { validState, mergeRecords } from './contract.js';

const SAVE_KEY = 'arcade.skyslice.save.v4';
const LEGACY_KEY = 'skyslice:offline-guest:v1';

/**
 * Zero-telemetry, offline-first save adapter for Open Slop Arcade.
 * Persists game state under `arcade.skyslice.*` in localStorage (wrapped in try/catch
 * for strict privacy sandboxes) and emits a local `arcade:save` CustomEvent on `window`
 * that an optional sandbox host shim can bridge via postMessage without coupling
 * public game source to any network SDK or parent frame.
 */
export function connect({ state, restore, status, onServicesChange }) {
  let ready = false;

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

  function writeStored(snapshot) {
    try {
      const serialized = JSON.stringify(snapshot);
      localStorage.setItem(SAVE_KEY, serialized);
      window.dispatchEvent(new CustomEvent('arcade:save', { detail: { key: SAVE_KEY, payload: serialized } }));
      status('Saved locally');
    } catch {
      status('Session only');
    }
  }

  function save() {
    if (!ready) return;
    writeStored(state());
  }

  async function init() {
    const seed = readStored();
    ready = true;
    restore(seed);
    status(seed ? 'Saved locally' : 'Ready to play');

    window.addEventListener('arcade:load-save', (ev) => {
      try {
        const incoming = typeof ev.detail?.payload === 'string' ? JSON.parse(ev.detail.payload) : ev.detail?.payload;
        if (!validState(incoming)) return;
        const current = state();
        const merged = validState(current) ? mergeRecords(current, incoming) : incoming;
        writeStored(merged);
        restore(merged);
        status('Cloud save loaded');
      } catch {
        /* ignore malformed external payloads */
      }
    });

    onServicesChange?.();
  }

  return {
    init,
    available: () => ready,
    save,
    checkpoint: () => {},
    start: () => {},
    end: () => {},
    quitDaily: () => {},
    feature: () => {},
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
