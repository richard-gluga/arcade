import { createGameAnalytics } from './arcade-sdk.js';
import { validState, mergeRecords, recordsFromState } from './contract.js';
const gameId = 'lunaris',
  title = 'Lunaris',
  backup = 'lunaris:guest-recovery:1';
const labels = {
  loading: 'Checking save',
  local: 'Saved on device',
  offline: 'Saved offline',
  queued: 'Save queued',
  synced: 'Cloud synced',
  sending: 'Saving…',
  conflict: 'Save conflict',
  choice: 'Choose a save',
  unsupported: 'Update needed',
  unverified: 'Verify email',
  'session-only': 'Session only',
  'storage-error': 'Storage error',
  error: 'Sync unavailable',
};
export function connect({ current, restore, overlay, active, status }) {
  let locked = true,
    resetting = false,
    saves,
    scores,
    boards,
    privacy;
  const available = () =>
    !locked &&
    !resetting &&
    (!saves ||
      (saves.current() &&
        !saves.blocked &&
        !(saves.uid && !saves.row.snapshot && saves.state?.kind === 'loading')));
  const isPlaying = () => available() && active() && current().started;
  const mode = () => (current().x.mode === 'survival' ? 'colony' : current().x.mode);
  const analytics = createGameAnalytics({ gameId, isPlaying, mode });
  analytics.ready.then((client) => {
    privacy = client;
    const host = document.querySelector('[data-arcade-analytics]'),
      panel = host?.shadowRoot.querySelector('section');
    if (!panel) return;
    host.hidden = panel.hidden;
    new MutationObserver(() => {
      host.hidden = panel.hidden;
      overlay(!panel.hidden);
    }).observe(panel, { attributes: true, attributeFilter: ['hidden'] });
  });
  function checkpoint() {
    if (available()) void scores?.checkpoint({ immediate: true });
  }
  function save(immediate = false) {
    if (!available() || !current().started || saves?.row.flight?.reset) return;
    if (immediate) checkpoint();
    if (saves) {
      void saves.stage(current(), { immediate }).catch(() => status('Storage error'));
    } else {
      try {
        localStorage.setItem(backup, JSON.stringify(current()));
        status('Offline guest');
      } catch {
        status('Session only');
      }
    }
  }
  function end(outcome) {
    if (current().started && (current().chapter < 6 || outcome === 'completed')) analytics.end(outcome);
    checkpoint();
  }
  async function init() {
    let local = null;
    try {
      const v = JSON.parse(localStorage.getItem(backup));
      if (validState(v)) local = v;
    } catch {}
    try {
      const sdk = await import('./arcade-sdk.js');
      saves = sdk.createGameSaves({
        gameId,
        validate: validState,
        merge: mergeRecords,
        onApply: (v) => restore(v),
        onIdentity: (e) => {
          locked = e.loading;
          restore(e.snapshot);
        },
        onStatus: (e) => status(labels[e.kind] || 'Check save'),
      });
      scores = sdk.createGameScores({
        saves,
        isPlaying,
        sample: () => (available() && current().started ? recordsFromState(current()) : null),
      });
      await saves.open(local);
      if (local && saves.durable && JSON.stringify(saves.guest?.snapshot) === JSON.stringify(local))
        try {
          localStorage.removeItem(backup);
        } catch {}
      sdk.mountGameMenu({
        gameId,
        title,
        container: document.querySelector('#account'),
        accountApi: saves.auth,
        saves,
        onOpenChange: (open) => {
          if (open) save(true);
          overlay(open);
        },
        hasActiveRun: () => current().started,
        beforeNavigate: async () => {
          save(true);
          await saves.serial;
          await saves.flush();
        },
        progress: {
          reset: async () => {
            checkpoint();
            resetting = true;
            const epoch = saves.epoch;
            try {
              await saves.serial;
              if (!saves.current(epoch)) throw Error('Account changed');
              await saves.reset();
              if (saves.current(epoch)) {
                end('quit');
                if (!saves.uid)
                  try {
                    localStorage.removeItem(backup);
                  } catch {}
                restore(null);
                analytics.track('feature_used', { feature: 'progress_reset' });
              }
            } finally {
              resetting = false;
            }
          },
        },
        resetScope: () => (saves.uid ? 'Lunaris on this account' : 'Lunaris on this device'),
        resetDescription:
          'Erase the colony, research and buggy discoveries. Account bests and sound settings stay.',
        saveHint: 'The game saves after actions and during exploration.',
        saveSummary: (v) =>
          v ? v.stock.crew + ' crew · ' + v.buildings.length + ' structures' : 'New colony',
        saveDetails: 'Choose one complete colony. Research, cargo and expeditions stay together.',
        formatAllTime: (v) =>
          (v.settlers || 0) +
          ' settlers · ' +
          (v.relics || 0) +
          ' artefacts · ' +
          (v.expeditions || 0) +
          ' expeditions',
      });
      boards = sdk.mountLeaderboards({
        games: [{ id: gameId, title, hostingPath: '/lunaris/' }],
        loadSummary: () => saves.auth.leaderboardSummary(),
        loadBoard: (id) => saves.auth.leaderboard(id),
        onOpenChange: overlay,
      });
    } catch {
      saves?.dispose();
      saves = null;
      scores = null;
      locked = false;
      restore(local);
      status('Offline guest');
    }
    analytics.loaded();
  }
  return {
    init,
    available,
    save,
    checkpoint,
    end,
    begin() {
      if (!current().started && available()) {
        current().started = true;
        analytics.start(mode());
        save();
      }
    },
    feature: (feature) => analytics.track('feature_used', { feature }),
    track: (action) => analytics.track('lunar_action', { action }),
    privacy: () => privacy?.showSettings(),
    boards: (el) => boards?.open(gameId, el),
    get saves() {
      return saves;
    },
  };
}
