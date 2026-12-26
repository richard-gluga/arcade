import {mergeRecords, recordsFromState, validState} from './contract.js';

const gameId = 'wobble-workshop', title = 'Wombat’s Wobble Workshop';
const guestKey = 'wobble-workshop:guest:v1';
const messages = {
  local:'Saved on this device', synced:'Cloud saved', offline:'Offline · saved on this device',
  queued:'Waiting for cloud sync', sending:'Saving…', loading:'Opening the workshop…',
  unverified:'Verify your email for cloud saves', choice:'Choose a save in Account',
  conflict:'Choose a save in Account', unsupported:'Newer save preserved · session only',
  'session-only':'Session only', 'storage-error':'Storage unavailable · session only',
  blocked:'Account saves unavailable', error:'Cloud unavailable',
};

export function theme(root) {
  if (!root) return;
  const skin = document.createElement('link');
  skin.rel = 'stylesheet';
  skin.href = new URL('./launcher.css', import.meta.url).href;
  root.append(skin);
}

export function platform({apply, current, playing, block}) {
  let saves, scores, pending, resetting = false, loading = true, invalid = false;
  const status = text => document.getElementById('save-status').textContent = text;
  const sample = () => !loading && !resetting && current() ? recordsFromState(current()) : null;
  const checkpoint = () => scores?.checkpoint({immediate:true});

  function stage() {
    if (loading || resetting || !current()) return;
    if (saves) {
      pending = saves.stage(current()).catch(() => status(messages['storage-error']));
    } else if (!invalid) {
      try { localStorage.setItem(guestKey, JSON.stringify(current())); }
      catch { status(messages['storage-error']); }
    }
  }

  async function reset() {
    if (loading || resetting) throw Error('Please wait for your account.');
    const epoch = saves.epoch;
    const flush = checkpoint();
    resetting = true;
    block('reset', true);
    await flush;
    await pending;
    if (loading || saves.epoch !== epoch) throw Error('Account changed. Reload to review.');
    await saves.reset();
    if (loading || saves.epoch !== epoch) throw Error('Account changed. Reload to review.');
    if (!saves.uid && !invalid) localStorage.removeItem(guestKey);
    location.reload();
  }

  async function open() {
    let guest = null;
    try {
      const raw = localStorage.getItem(guestKey);
      if (raw) {
        const saved = JSON.parse(raw);
        if (validState(saved)) guest = saved;
        else invalid = true;
      }
    } catch { invalid = true; }

    try {
      const sdk = await import('./arcade-sdk.js');
      saves = sdk.createGameSaves({
        gameId, schemaVersion: 1, validate: validState, merge: mergeRecords,
        onStatus: value => status(messages[value.kind] ?? 'Check Account for save details'),
        onIdentity: value => {
          loading = value.loading;
          apply(loading ? null : value.snapshot, loading);
        },
        onApply: state => apply(state, false),
      });
      scores = sdk.createGameScores({saves, sample, isPlaying: playing});
      const container = document.getElementById('account');
      sdk.mountGameMenu({
        gameId, title, accountApi: saves.auth, saves, container, progress: {reset},
        onOpenChange: open => block('account', open),
        saveHint: 'Your village and workshop progress travel with your account.',
        saveSummary: s => s.repairs + ' repairs',
        saveDetails: 'Your puzzle and finished repairs are saved. Sound settings stay on this device.',
        formatAllTime: s => (s.repairs || 0) + ' repairs',
        resetDescription: 'Clear the village and current repair. Account bests and sound settings stay.',
        resetScope: () => saves.uid ? 'Wombat’s Wobble Workshop on my account' : 'Wombat’s Wobble Workshop guest progress',
        resetContext: () => 'Only Wombat’s Wobble Workshop resets.',
        hasActiveRun: () => playing(),
        beforeNavigate: async () => { await checkpoint(); await pending; await saves.flush(); },
      });
      container.querySelector('a')?.remove();
      const root = container.querySelector('[data-arcade-menu]')?.shadowRoot;
      theme(root);
      const launcher = root?.getElementById('launcher-toggle');
      if (launcher) new MutationObserver(() => block('launcher', launcher.ariaExpanded === 'true'))
        .observe(launcher, {attributes: true, attributeFilter: ['aria-expanded']});
      const rankings = sdk.mountLeaderboards({
        games:[{id: gameId, title, hostingPath: '/wobble-workshop/'}],
        loadSummary: () => saves.auth.leaderboardSummary(),
        loadBoard: id => saves.auth.leaderboard(id),
        onOpenChange: open => block('rankings', open),
      });
      const button = document.getElementById('scores');
      button.hidden = false;
      button.onclick = () => rankings.open(gameId, button);
      await saves.open(guest);
    } catch {
      loading = false;
      if (saves) saves.blocked = true;
      status(invalid || saves ? 'Session only' : 'Local play · account unavailable');
      apply(saves ? null : guest, false);
    }
  }

  return {open, stage, checkpoint};
}
