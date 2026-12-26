import { createGameAnalytics } from './arcade-sdk.js';
import { validState, mergeRecords, recordsFromState, totalMinerals } from './contract.js';
import { STATION_DATA, BODY_DATA } from './data.js';

const GAME_ID = 'starbore';
const TITLE = 'Starbore';
const BACKUP_KEY = 'starbore:offline-guest:v1';

const MESSAGES = {
  loading: 'Checking save',
  local: 'Saved on device',
  offline: 'Offline',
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

function saveSummary(v) {
  if (!v) return 'Fresh rocket';
  const loc = v.landed
    ? `On ${BODY_DATA[v.landed.bodyId]?.name || 'Asteroid'}`
    : v.docked
      ? STATION_DATA[v.station]?.name || 'Station'
      : 'In space';
  const relics = Array.isArray(v.artifacts) ? v.artifacts.length : 0;
  const cargo = totalMinerals(v.cargo);
  return `${loc} · ${(v.credits || 0).toLocaleString()} cr · Drill Lv ${v.upgrades?.drill || 1} · ${cargo} ore · ${relics}/12 relics`;
}

export function connect({ state, hasProgress, restore, active, overlay, status }) {
  let loading = true;
  let resetting = false;
  let saves = null;
  let scores = null;
  let boards = null;
  let privacy = null;

  const available = () =>
    !loading &&
    !resetting &&
    (!saves ||
      (saves.current() &&
        !saves.blocked &&
        !(saves.uid && !saves.row.snapshot && saves.state?.kind === 'loading')));

  const isPlaying = () => available() && active();
  const mode = () => 'expedition';
  const analytics = createGameAnalytics({ gameId: GAME_ID, isPlaying, mode });

  analytics.ready.then((client) => {
    privacy = client;
    const host = document.querySelector('[data-arcade-analytics]');
    const panel = host?.shadowRoot?.querySelector('section');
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
    if (!available() || saves?.row?.flight?.reset) return;
    if (immediate) checkpoint();
    const snap = state();
    if (saves) {
      void saves.stage(snap, { immediate }).catch(() => status('Storage error'));
    } else {
      try {
        localStorage.setItem(BACKUP_KEY, JSON.stringify(snap));
        status('Offline guest');
      } catch {
        status('Session only');
      }
    }
  }

  async function init() {
    let seed = null;
    try {
      const parsed = JSON.parse(localStorage.getItem(BACKUP_KEY));
      if (validState(parsed)) seed = parsed;
    } catch {}

    try {
      const sdk = await import('./arcade-sdk.js');
      saves = sdk.createGameSaves({
        gameId: GAME_ID,
        validate: validState,
        merge: mergeRecords,
        onApply: restore,
        onIdentity: (e) => {
          loading = e.loading;
          restore(e.snapshot);
        },
        onStatus: (e) => status(MESSAGES[e.kind] || 'Check save'),
      });
      scores = sdk.createGameScores({
        saves,
        isPlaying,
        sample: () => (available() && hasProgress() ? recordsFromState(state()) : null),
      });
      await saves.open(seed);
      if (seed && saves.durable && JSON.stringify(saves.guest?.snapshot) === JSON.stringify(seed)) {
        try {
          localStorage.removeItem(BACKUP_KEY);
        } catch {}
      }
      sdk.mountGameMenu({
        gameId: GAME_ID,
        title: TITLE,
        container: document.getElementById('account'),
        accountApi: saves.auth,
        saves,
        onOpenChange: (open) => {
          if (open) checkpoint();
          overlay(open);
        },
        hasActiveRun: hasProgress,
        beforeNavigate: async () => {
          checkpoint();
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
              if (!saves.current(epoch)) throw new Error('Account changed');
              await saves.reset();
              if (saves.current(epoch)) {
                analytics.end('quit');
                if (!saves.uid) {
                  try {
                    localStorage.removeItem(BACKUP_KEY);
                  } catch {}
                }
                restore(null, { reset: true });
                analytics.track('feature_used', { feature: 'progress_reset' });
              }
            } finally {
              resetting = false;
              status(MESSAGES[saves.state?.kind] || 'Check save');
            }
          },
        },
        resetScope: () => (saves.uid ? 'Starbore on this account' : 'Starbore on this device'),
        resetDescription:
          'Reset your rocket, upgrades, credits, cargo, and relics to a fresh expedition. Retained account bests and audio preferences stay.',
        saveHint: 'Saves your ship, upgrades, cargo, relics, and exact dug asteroid state.',
        saveSummary,
        saveDetails:
          'Choose one complete expedition snapshot. Account-best earnings, hauls, minerals mined, and relics stay intact.',
        formatAllTime: (v) =>
          `Earned ${(v.earned || 0).toLocaleString()} cr · Best haul ${(v.haul || 0).toLocaleString()} cr · Mined ${(v.mined || 0).toLocaleString()} · Relics ${v.artifacts || 0}/12`,
      });
      boards = sdk.mountLeaderboards({
        games: [{ id: GAME_ID, title: TITLE, hostingPath: '/starbore/' }],
        loadSummary: () => saves.auth.leaderboardSummary(),
        loadBoard: (id) => saves.auth.leaderboard(id),
        onOpenChange: overlay,
      });
    } catch {
      scores?.dispose();
      saves?.dispose();
      scores = null;
      saves = null;
      loading = false;
      restore(seed);
      status('Offline guest');
    }
    analytics.loaded();
  }

  return {
    init,
    available,
    save,
    checkpoint,
    start: () => analytics.start('expedition'),
    end: (outcome) => analytics.end(outcome),
    track: (action, tier = 0) => analytics.track('starbore_action', { action, tier }),
    feature: (feature) => analytics.track('feature_used', { feature }),
    privacy: () => privacy?.showSettings(),
    boards: (el) => boards?.open(GAME_ID, el),
    get saves() {
      return saves;
    },
    get rankings() {
      return !!boards;
    },
    get settings() {
      return !!privacy;
    },
  };
}
