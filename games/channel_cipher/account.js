// Shared arcade accounts, cloud saves, automatic leaderboard scores, and analytics bridge.

import { createGameAnalytics } from './arcade-sdk.js';
import { validSave as validState, mergeSaves as mergeRecords } from './case.js';
import { recordsFromState, computeScore } from './case.js';
import { LOCATIONS } from './contract.js';
import { DEST_BY_ID } from './data-world.js';

const GAME_ID = 'channel-cipher';
const TITLE = 'The Channel Cipher';
const BACKUP_KEY = 'channel-cipher:offline-guest:v1';

const MESSAGES = {
  loading: 'Checking save…',
  local: 'Saved on device',
  offline: 'Offline guest',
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
  if (!v) return 'Fresh passport';
  const place = DEST_BY_ID[v.loc]?.short || 'Paris';
  const stamps = Array.isArray(v.stamps) ? v.stamps.length : 0;
  const visited = Array.isArray(v.visited) ? v.visited.length : 1;
  const chapter = v.intel?.story;
  const prefix = chapter && v.phase === 'active' ? 'Chapter ' + (chapter.chapter + 1) + ' · ' : '';
  return (
    prefix +
    `Day ${v.day || 1} · ${place} · ${visited}/${LOCATIONS.length} stops · ${stamps}/6 ciphers · ${computeScore(v)} pts`
  );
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
    if (!validState(snap)) {
      status('Sync unavailable');
      return;
    }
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
        schemaVersion: 1,
        validate: validState,
        merge: mergeRecords,
        onApply: restore,
        onIdentity: (e) => {
          loading = e.loading;
          restore(e.snapshot);
        },
        onStatus: (e) => status(MESSAGES[e.kind] || 'Sync pending'),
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
              status(MESSAGES[saves.state?.kind] || 'Sync pending');
            }
          },
        },
        resetScope: () =>
          saves.uid ? 'The Channel Cipher on this account' : 'The Channel Cipher on this device',
        resetDescription:
          'Reset your passport, visited destinations, solved puzzles, and travel stipend to Day 1 in Paris. Retained account bests and audio preferences stay.',
        saveHint: 'Saves at each story checkpoint, including your decisions, discoveries and seals.',
        saveSummary,
        saveDetails:
          'Choose one complete travel investigation snapshot. Account-best score, places, trivia, and puzzles survive resets.',
        formatAllTime: (v) =>
          `Score ${(v.score || 0).toLocaleString()} pts · ${v.places || 0}/27 places · ${v.trivia || 0}/27 trivia · ${v.puzzles || 0}/8 puzzles`,
      });
      boards = sdk.mountLeaderboards({
        games: [{ id: GAME_ID, title: TITLE, hostingPath: '/channel-cipher/' }],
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
    end: (outcome, score) => analytics.end(outcome, score),
    track: (action, region = 'paris') => analytics.track('cipher_action', { action, region }),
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
