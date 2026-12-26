import { emptyState, mergeRecords, validState, recordsFromState } from './progress.js';
const gameId = 'last-encore',
  title = 'The Last Encore',
  guestKey = 'last-encore:guest:v1';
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
export let saveStatus = 'Loading…';
function status(state) {
  saveStatus =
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
  const label = document.getElementById('status');
  if (label) label.textContent = saveStatus;
}
export function persist(state) {
  if (!ready()) return;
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
      sample: () => (ready() ? recordsFromState(get()) : null),
      isPlaying: active,
    });
    sdk.mountGameMenu({
      gameId,
      title,
      container: document.getElementById('account'),
      accountApi: saves.auth,
      saves,
      onOpenChange: overlay,
      hasActiveRun: () => ['active','interlude'].includes(get().phase),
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

          } finally {
            resetting = false;
          }
        },
      },
      saveHint: 'Clues, chapter choices and completed puzzles save automatically.',
      saveSummary: s => s ? 'Chapter ' + ((s.chapter || 0)+1) + ' · ' + (s.clues.length+(s.trail?.length || 0)) + ' clues' : 'No case',
      saveDetails: 'Choose one investigation. Account bests survive resets.',
      formatAllTime: b => (b.score || 0) + ' investigation points',
      resetDescription: 'Erase this investigation and local records. Keep audio settings and account bests.',
      resetScope: () =>
        saves.uid ? 'The Last Encore progress on my account' : 'The Last Encore guest progress on this device',
    });
    rankings = sdk.mountLeaderboards({
      games: [{ id: gameId, title, hostingPath: '/last-encore/' }],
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
