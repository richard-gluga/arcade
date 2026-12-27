import { createGameAnalytics } from './arcade-sdk.js';
import { validState, recordsFromState } from './contract.js';

const gameId = 'number-nest';
const title = 'Number Nest';
const backupKey = 'number-nest:offline-guest:v1';
const messages = {
  local: 'Saved on device', 'session-only': 'Saved in this tab', unverified: 'Verify your email to sync',
  loading: 'Checking progress…', queued: 'Save queued', sending: 'Saving…', synced: 'Cloud synced',
  conflict: 'Save conflict · open Account', choice: 'Choose a save in Account', error: 'Sync unavailable',
  unsupported: 'Newer save · update required', 'storage-error': 'Device storage unavailable',
};
const summary = s => (s?.stars ?? 0).toLocaleString() + ' stars';

export function connect({ state, restore, active, overlay, ready, mode }) {
  let loading = true, resetting = false, saves, scores;
  const canWrite = () => !loading && !resetting && (!saves || (saves.current() && !saves.blocked && !saves.row.flight?.reset));
  const isPlaying = () => canWrite() && active();
  const analytics = createGameAnalytics({ gameId, isPlaying, mode });
  const status = text => { document.getElementById('status').textContent = text; };
  const checkpoint = () => { if (canWrite()) void scores?.checkpoint({ immediate: true }); };

  // Privacy and scores are launched inside the grown-up pause. Return there
  // on close so a shared dialog can never unpause an intentional pause.
  analytics.ready.then(client => {
    if (!client) return;
    const host = document.querySelector('[data-arcade-analytics]');
    const panel = host?.shadowRoot?.querySelector('section');
    if (!panel) return;
    host.hidden = true;
    new MutationObserver(() => {
      host.hidden = panel.hidden;
      overlay('privacy', !panel.hidden);
    }).observe(panel, { attributes: true, attributeFilter: ['hidden'] });
    ready('privacy', () => { host.hidden = false; client.showSettings(); });
  });

  function save(immediate = false) {
    if (!canWrite()) return;
    if (immediate) checkpoint();
    if (saves) void saves.stage(state(), { immediate }).catch(() => status(messages['storage-error']));
    else {
      try { localStorage.setItem(backupKey, JSON.stringify(state())); }
      catch { status('Playing in memory'); }
    }
  }

  async function init() {
    let seed = null;
    try {
      const value = JSON.parse(localStorage.getItem(backupKey));
      if (validState(value)) seed = value;
    } catch { /* no offline copy */ }
    try {
      const sdk = await import('./arcade-sdk.js');
      saves = sdk.createGameSaves({
        gameId, schemaVersion: 1, validate: validState, merge: chosen => chosen,
        onIdentity(event) {
          loading = event.loading;
          restore(event.snapshot, !loading);
        },
        onApply: snapshot => restore(snapshot, true),
        onStatus: event => status(messages[event.kind] ?? 'Sync pending'),
      });
      scores = sdk.createGameScores({
        saves, isPlaying,
        sample: () => canWrite() && state().stars ? recordsFromState(state()) : null,
      });
      await saves.open(seed);
      if (seed && saves.durable && JSON.stringify(saves.guest?.snapshot) === JSON.stringify(seed)) {
        try { localStorage.removeItem(backupKey); } catch { /* storage denied */ }
      }
      sdk.mountGameMenu({
        gameId, title, accountApi: saves.auth, saves, saveSummary: summary, formatAllTime: summary,
        onOpenChange(open) { if (open) checkpoint(); overlay('account', open); },
        hasActiveRun: () => !!state().seed,
        async beforeNavigate() { checkpoint(); await saves.serial; await saves.flush(); },
        progress: { async reset() {
          checkpoint();
          resetting = true;
          const epoch = saves.epoch;
          await saves.serial;
          if (!saves.current(epoch)) throw Error('Account changed');
          await saves.reset();
          if (!saves.current(epoch)) return;
          if (state().seed) analytics.end('quit');
          if (!saves.uid) {
            try { localStorage.removeItem(backupKey); } catch { /* storage denied */ }
          }
          analytics.track('feature_used', { feature: 'progress_reset' });
          restore(null, false);
        } },
        resetScope: () => saves.uid ? 'Number Nest on this account' : 'Number Nest on this device',
        resetDescription: 'Clear stars, hatched friends and the current question. Account bests and sound settings stay.',
        saveHint: 'Stars, friends and your current nest save automatically.',
        saveDetails: 'Choose one complete nest. Account bests are kept separately.',
      });
      const boards = sdk.mountLeaderboards({
        games: [{ id: gameId, title, hostingPath: '/number-nest/' }],
        loadSummary: () => saves.auth.leaderboardSummary(),
        loadBoard: id => saves.auth.leaderboard(id),
        onOpenChange: open => overlay('ranks', open),
      });
      ready('ranks', () => {
        analytics.track('feature_used', { feature: 'leaderboard' });
        boards.open(gameId, document.getElementById('ranks'));
      });
    } catch {
      scores?.dispose();
      saves?.dispose();
      saves = scores = null;
      loading = false;
      restore(seed, true);
      status('Offline guest');
    }
    analytics.loaded();
  }
  return { init, save, checkpoint, analytics, get saves() { return saves; } };
}
