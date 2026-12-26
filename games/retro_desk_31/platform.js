import { createGameAnalytics } from './arcade-sdk.js';
import { emptyState, limits, mergeRecords, validState } from './progress.js';
import { env, blocked, top, desk, $, message } from './ui.js';
import { mountDrive } from './disk.js';
import { quiet } from './audio.js';
const gameId = 'win31',
  title = 'RetroDesk 3.1 Simulator',
  guestKey = 'win31:records:v1';
let scores,
  menu,
  boards,
  session = false,
  resetting = false,
  record = emptyState(),
  status = 'loading';
export let saves;
const playing = () =>
  session && env.ready && !blocked() && top()?.id !== 'manager' && !!top() && !top().finished;
const analytics = createGameAnalytics({
  gameId,
  isPlaying: playing,
  mode: () => (session ? 'desktop' : undefined),
});
export const feature = (feature) => analytics.track('feature_used', { feature });
export const account = () =>
  menu ? menu.open() : message('Account', 'Account services are unavailable. Guest play is still available.');
export const leaderboard = () =>
  boards ? boards.open(gameId, document.activeElement) : message('Scores', 'Leaderboards are offline.');
export function begin() {
  if (!session) {
    session = true;
    analytics.start('desktop');
  }
}
export function end() {
  if (session) {
    analytics.end('completed');
    session = false;
  }
}
export function inspect() {
  return { state: structuredClone(record), saveState: status, ready: env.ready };
}
export function checkpoint() {
  if (env.ready && !resetting) void scores?.checkpoint({ immediate: true });
}
env.checkpoint = checkpoint;
function report(state) {
  status = state.kind;
  $('#status').textContent = status;
}
export function score(key, value, won = false, finish = false) {
  if (!env.ready || resetting) return;
  if (value > record.best[key] || won) {
    record.best[key] = Math.min(limits[key], Math.max(record.best[key], value));
    if (won) record.best.wins = Math.min(limits.wins, record.best.wins + 1);
    if (saves) void saves.stage(structuredClone(record)).catch(() => report({ kind: 'storage-error' }));
    else
      try {
        localStorage.setItem(guestKey, JSON.stringify(record));
      } catch {}
  }
  if (finish || won) checkpoint();
}
const restore = (s) => {
  record = validState(s) ? structuredClone(s) : emptyState();
};
function overlay(state) {
  env.overlay = state;
  desk.inert = state || !env.ready;
  quiet('overlay', state);
  if (state) checkpoint();
}
export async function connect() {
  desk.inert = true;
  let guest = null;
  try {
    guest = JSON.parse(localStorage.getItem(guestKey));
    if (!validState(guest)) guest = null;
  } catch {}
  try {
    const sdk = await import('./arcade-sdk.js');
    saves = sdk.createGameSaves({
      gameId,
      schemaVersion: 1,
      validate: validState,
      merge: mergeRecords,
      onApply: restore,
      onStatus: report,
      onIdentity(state) {
        env.ready = !state.loading && !resetting;
        desk.inert = !env.ready || env.overlay;
        if (state.loading) {
          end();
          env.resetSession?.();
        } else mountDrive(state.uid, !!state.uid && saves.auth.persistence?.() !== 'local');
        restore(state.snapshot);
      },
    });
    scores = sdk.createGameScores({
      saves,
      sample: () => (env.ready && !resetting ? { ...record.best } : null),
      isPlaying: playing,
    });
    menu = sdk.mountGameMenu({
      gameId,
      title,
      container: $('#account'),
      accountApi: saves.auth,
      saves,
      onOpenChange: overlay,
      hasActiveRun: () => session,
      beforeNavigate: async () => {
        checkpoint();
        await saves.serial;
        await saves.flush();
      },
      saveHint: 'Game records sync. Documents and drawings stay in this browser.',
      saveSummary: (s) => (s ? s.best.wins + ' wins · ' + s.best.mines + ' tiles cleared' : 'No games yet'),
      saveDetails: 'Merge keeps the higher record for each game.',
      formatAllTime: (b) =>
        b.wins +
        ' wins · ' +
        b.mines +
        ' tiles · ' +
        b.solitaire +
        ' Solitaire cards · ' +
        b.freecell +
        ' FreeCell cards · ' +
        b.reversi +
        ' discs',
      resetDescription: 'Clear game progress. Device files, settings and account bests stay intact.',
      resetScope: () => (saves.uid ? 'Simulator progress for this account' : 'Guest game progress'),
      progress: {
        reset: async () => {
          checkpoint();
          resetting = true;
          try {
            await saves.serial;
            await saves.reset();
            restore(null);
            feature('progress_reset');
          } catch (e) {
            resetting = false;
            throw e;
          }
        },
      },
    });
    boards = sdk.mountLeaderboards({
      games: [{ id: gameId, title, hostingPath: '/win31/' }],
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
    saves = scores = null;
    mountDrive(null);
    restore(guest);
    env.ready = true;
    desk.inert = false;
    report({ kind: 'offline' });
  }
  analytics.loaded();
}
