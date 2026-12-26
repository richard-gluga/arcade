import { emptyState, mergeRecords, validState, recordsFromState, load } from './progress.js';
const gameId = 'driftforge',
  title = 'Driftforge',
  guestKey = 'driftforge:guest:v1';
export let saves;
let scores,
  rankings,
  loading = true,
  resetting = false;
export const ready = () => !loading && !resetting;
export const leaders = (button) => rankings?.open(gameId, button);
export const checkpoint = () => {
  if (ready()) void scores?.checkpoint({ immediate: true });
};
function status(state) {
  document.getElementById('status').textContent =
    {
      local: 'Saved on device',
      queued: 'Save queued',
      synced: 'Cloud synced',
      sending: 'Saving…',
      loading: 'Loading…',
      choice: 'Choose save in Account',
      conflict: 'Save conflict · Account',
      unsupported: 'Update required',
      unverified: 'Verify to sync',
      'session-only': 'Session only',
      'storage-error': 'Storage unavailable',
      offline: saves?.uid ? 'Offline · sync pending' : 'Offline guest',
      error: 'Sync unavailable',
    }[state.kind] || 'Sync pending';
}
export function persist(f) {
  if (!ready()) return;
  const state = f.snapshot();
  if (!validState(state)) {
    status({ kind: 'error' });
    return;
  }
  if (saves) {
    void saves.stage(state).catch(() => status({ kind: 'storage-error' }));
    return;
  }
  try {
    localStorage.setItem(guestKey, JSON.stringify(state));
    status({ kind: 'local' });
  } catch {
    status({ kind: 'storage-error' });
  }
}
export async function connect({ get, restore, overlay, active, feature }) {
  let guest;
  try {
    guest = JSON.parse(localStorage.getItem(guestKey));
  } catch {}
  if (!validState(guest)) guest = null;
  try {
    const sdk = await import('./arcade-sdk.js');
    saves = sdk.createGameSaves({
      gameId,
      schemaVersion: 1,
      validate: validState,
      merge: mergeRecords,
      onStatus: status,
      onApply: restore,
      onIdentity: (state) => {
        loading = state.loading;
        restore(state.snapshot);
      },
    });
    scores = sdk.createGameScores({
      saves,
      sample: () => (ready() ? recordsFromState(get().s) : null),
      isPlaying: active,
    });
    sdk.mountGameMenu({
      gameId,
      title,
      container: document.getElementById('account'),
      accountApi: saves.auth,
      saves,
      onOpenChange: overlay,
      hasActiveRun: () => get().s.active,
      beforeNavigate: async () => {
        checkpoint();
        await saves.serial;
        await saves.flush();
      },
      progress: {
        reset: async () => {
          checkpoint();
          resetting = true;
          try {
            await saves.serial;
            await saves.reset();
            if (!saves.uid)
              try {
                localStorage.removeItem(guestKey);
              } catch {}
            restore(emptyState());
            feature('progress_reset');
          } catch (e) {
            resetting = false;
            throw e;
          }
        },
      },
      saveHint:
        'Cargo, ships and campaign stages save automatically. Reload restarts an unfinished stage or cut.',
      saveSummary: (s) =>
        s
          ? `Sector ${s.world + 1} · ${s.front?.ratings.filter(Boolean).length || 0}/72 missions · ${s.credits} credits · ${load(s)} t`
          : 'No flight',
      saveDetails: 'Choose a whole expedition. Account bests survive resets.',
      formatAllTime: (b) =>
        `${b.earned || 0} credits earned · ${b.haul || 0} best haul · ${b.tons || 0} t mined · ${b.surveys || 0} signals`,
      resetDescription:
        'Erase your fleet, campaign, cargo, credits and discoveries. Keep sound preferences and account bests.',
      resetScope: () =>
        saves.uid ? 'Driftforge progress on my account' : 'Driftforge guest progress on this device',
    });
    rankings = sdk.mountLeaderboards({
      games: [{ id: gameId, title, hostingPath: '/driftforge/' }],
      loadSummary: () => saves.auth.leaderboardSummary(),
      loadBoard: (id) => saves.auth.leaderboard(id),
      onOpenChange: overlay,
    });
    await saves.open(guest);
    if (guest && saves.durable && validState(saves.guest?.snapshot))
      try {
        localStorage.removeItem(guestKey);
      } catch {}
  } catch {
    loading = false;
    saves = null;
    scores = null;
    restore(guest);
    status({ kind: 'offline' });
  }
}
