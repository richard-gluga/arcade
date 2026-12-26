import { createGameAnalytics } from './arcade-sdk.js';
import { validState, mergeRecords, recordsFromState } from './contract.js';
import { realms } from './siege.js';

const gameId = 'crownfall',
  title = 'Crownfall',
  backup = 'crownfall:offline-guest:v1';
const messages = {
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
const summary = (v) =>
  (v?.run ? realms[v.run.land].name + ' · Wave ' + (v.run.cleared + 1) : 'No active siege') +
  (v?.crowns ? ' · ' + Object.values(v.crowns).filter(Boolean).length + '/7 lands' : '');
export function connect({ state, live, restore, active, overlay, status }) {
  let loading = true,
    resetting = false,
    saves,
    scores,
    boards,
    privacy;
  const available = () =>
    !loading &&
    !resetting &&
    (!saves ||
      (saves.current() &&
        !saves.blocked &&
        !(saves.uid && !saves.row.snapshot && saves.state?.kind === 'loading')));
  const isPlaying = () => available() && active();
  const mode = () => (live()?.mode === 'siege' ? live().land : live()?.mode);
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
    if (!available() || saves?.row.flight?.reset) return;
    if (immediate) checkpoint();
    if (saves) void saves.stage(state(), { immediate }).catch(() => status('Storage error'));
    else
      try {
        localStorage.setItem(backup, JSON.stringify(state()));
        status('Offline guest');
      } catch {
        status('Session only');
      }
  }
  async function init() {
    let seed = null;
    try {
      const v = JSON.parse(localStorage.getItem(backup));
      if (validState(v)) seed = v;
    } catch {}
    try {
      const sdk = await import('./arcade-sdk.js');
      saves = sdk.createGameSaves({
        gameId,
        validate: validState,
        merge: mergeRecords,
        onApply: restore,
        onIdentity: (e) => {
          loading = e.loading;
          restore(e.snapshot);
        },
        onStatus: (e) => status(messages[e.kind] || 'Check save'),
      });
      scores = sdk.createGameScores({
        saves,
        isPlaying,
        sample: () => (available() && live() ? recordsFromState({ ...state(), run: live() }) : null),
      });
      await saves.open(seed);
      if (seed && saves.durable && JSON.stringify(saves.guest?.snapshot) === JSON.stringify(seed))
        try {
          localStorage.removeItem(backup);
        } catch {}
      sdk.mountGameMenu({
        gameId,
        title,
        container: document.getElementById('account'),
        accountApi: saves.auth,
        saves,
        onOpenChange: (open) => {
          if (open) checkpoint();
          overlay(open);
        },
        hasActiveRun: () => !!state().run,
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
              if (!saves.current(epoch)) throw Error('Account changed');
              await saves.reset();
              if (saves.current(epoch)) {
                if (live()) analytics.end('quit');
                if (!saves.uid)
                  try {
                    localStorage.removeItem(backup);
                  } catch {}
                restore(null);
                analytics.track('feature_used', { feature: 'progress_reset' });
              }
            } finally {
              resetting = false;
              status(messages[saves.state?.kind] || 'Check save');
            }
          },
        },
        resetScope: () => (saves.uid ? 'Crownfall on this account' : 'Crownfall on this device'),
        resetDescription:
          'Erase your castle, campaign, relic collection and local records. Account bests and sound settings stay.',
        saveHint: 'Resume at the planning phase before the current wave.',
        saveSummary: summary,
        saveDetails:
          'Choose a complete castle. Campaign victories, discovered relics and records combine across saves.',
        formatAllTime: (v) =>
          Object.entries(realms)
            .map(([id, land]) => land.name + ' ' + (v[id] || 0))
            .join(' · ') +
          ' · Crowns ' +
          (v.crowns || 0) +
          ' · Endless ' +
          (v.survival || 0),
      });
      boards = sdk.mountLeaderboards({
        games: [{ id: gameId, title, hostingPath: '/crownfall/' }],
        loadSummary: () => saves.auth.leaderboardSummary(),
        loadBoard: (id) => saves.auth.leaderboard(id),
        onOpenChange: overlay,
      });
    } catch {
      scores?.dispose();
      saves?.dispose();
      scores = saves = null;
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
    start: () => analytics.start(mode()),
    end: (outcome) => analytics.end(outcome),
    track: (action, wave) => analytics.track('siege_action', { action, wave }),
    feature: (feature) => analytics.track('feature_used', { feature }),
    privacy: () => privacy?.showSettings(),
    boards: (el) => boards?.open(gameId, el),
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
