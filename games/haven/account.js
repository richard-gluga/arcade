import { createGameAnalytics } from './arcade-sdk.js';
import {
  validState,
  validHome,
  homeSlotId,
  originalSlots,
  mergeRecords,
  recordsFromState,
} from './contract.js';
import { collection, progress, slots } from './homes.js';
const recovery = 'haven:guest-recovery:1';
const recoveryKey = (i) => (i < originalSlots ? recovery : recovery + ':' + homeSlotId(i));
const extraSlots = slots.slice(originalSlots);
export const homeSaves = [];
export let saves;
let scores,
  rankings,
  session = false;
const gameId = 'haven',
  title = 'Haven';
const statusLabels = {
  loading: 'Loading…',
  local: 'Saved on device',
  offline: 'Saved offline',
  queued: 'Save queued',
  synced: 'Cloud synced',
  sending: 'Saving…',
  conflict: 'Save conflict',
  choice: 'Choose save',
  unsupported: 'Update needed',
  unverified: 'Verify email',
  'session-only': 'Session only',
  'storage-error': 'Storage error',
  error: 'Sync unavailable',
};
export function account({ active, state, restore, updateHome, status, overlay, container }) {
  const analytics = createGameAnalytics({
    gameId,
    isPlaying: () => session && active(),
    mode: () => 'creative',
  });
  let privacy,
    locked = true,
    resetting = false;
  const checkpoint = () => {
    if (!locked && !resetting) void scores?.checkpoint({ immediate: true });
  };
  const begin = () => {
    if (!session && !locked && !resetting) {
      session = true;
      analytics.start('creative');
    }
  };
  const end = () => {
    checkpoint();
    if (session) analytics.end('quit');
    session = false;
  };
  const feature = (feature) => analytics.track('feature_used', { feature });
  const track = (action) => analytics.track('home_design', { action });
  const clients = () => [saves, ...extraSlots.map((i) => homeSaves[i])];
  const current = () => clients().every((c) => c?.ready && c.current() && c.uid === saves.uid);
  const slotStatus = (i) => (i < originalSlots ? saves : homeSaves[i]);
  // A signed-in device without a local copy must first distinguish a free
  // slot from a house that is still downloading. Offline play remains local.
  const checking = (c) => c?.uid && !c.row.snapshot && !c.row.baseline && c.state?.kind === 'loading';
  function report() {
    if (locked || !saves) return;
    const root = saves.state;
    const s = root?.choice || saves.blocked ? root : slotStatus(state().active)?.state;
    if (!root?.choice && extraSlots.some((i) => homeSaves[i].row.conflict)) {
      status('Review My homes');
      return;
    }
    const busy = clients().find((c) =>
      ['queued', 'sending', 'offline', 'storage-error', 'error'].includes(c.state?.kind),
    );
    const waitingForRead = clients().find(checking);
    const visible = s?.choice || s?.kind === 'unsupported' ? s : busy?.state || waitingForRead?.state || s;
    status(statusLabels[visible?.kind] || 'Loading…');
  }
  let waiting = -1;
  function apply(snapshot) {
    session = false;
    const next = collection(
      snapshot,
      homeSaves.map((c) => c?.row.snapshot),
    );
    waiting = snapshot?.active >= originalSlots && !next.plots[snapshot.active] ? snapshot.active : -1;
    restore(next);
  }
  function identity(e) {
    if (e.loading) {
      if (!locked) {
        session = false;
        waiting = -1;
        locked = true;
        restore(collection(null, []));
      }
      return;
    }
    if (current()) {
      locked = false;
      apply(saves.row.snapshot);
      report();
    }
  }
  function applyHome(i, value) {
    if (locked || !current()) return;
    const resume = i === waiting && !session && value?.plot;
    if (i === waiting) waiting = -1;
    updateHome(i, value?.plot || null, !!resume);
  }
  function changed(i, s) {
    // Resolve only a first download into a completely empty, unopened slot.
    // Imports, remote revisions, deletions and competing edits need a choice.
    const c = homeSaves[i];
    if (
      c &&
      s.kind === 'choice' &&
      s.choice?.type === 'candidate' &&
      !s.choice.local &&
      !c.row.dirty &&
      !c.row.snapshot &&
      !c.row.baseline &&
      !state().plots[i] &&
      !c.row.flight
    ) {
      void c.resolve('cloud').catch(report);
    }
    report();
  }
  async function removeHome(index) {
    if (locked || resetting || !extraSlots.includes(index) || state().active !== index)
      throw Error('The home changed.');
    const c = homeSaves[index];
    end();
    if (!c) {
      localStorage.removeItem(recoveryKey(index));
      updateHome(index, null, false);
      save();
      return;
    }
    if (!current() || c.blocked || c.row.conflict) throw Error('Check this save first.');
    const epoch = c.epoch;
    resetting = true;
    try {
      await c.serial;
      if (!current() || epoch !== c.epoch || state().active !== index || c.row.conflict || c.blocked)
        throw Error('The home changed.');
      await c.reset();
      if (current() && c.epoch === epoch && !c.uid)
        try {
          localStorage.removeItem(recoveryKey(index));
        } catch {}
    } finally {
      resetting = false;
      // A sent deletion stays retired while its acknowledgement is pending.
      if (
        current() &&
        epoch === c.epoch &&
        c.row.snapshot === null &&
        (c.row.flight?.reset || c.row.baseline?.deleted || !c.uid)
      ) {
        updateHome(index, null, false);
        save();
        report();
      }
    }
  }
  function save(action) {
    if (locked || resetting) return;
    waiting = -1;
    if (action) track(action);
    const main = progress(state());
    const index = main.active;
    const writes = [[0, main]];
    if (index >= originalSlots) writes.unshift([index, { version: 1, plot: state().plots[index] }]);
    for (const [i, data] of writes) {
      if (saves) {
        void slotStatus(i)
          .stage(data)
          .then((ok) => {
            if (!ok) report();
          })
          .catch(() => status('Storage error'));
      } else {
        try {
          localStorage.setItem(recoveryKey(i), JSON.stringify(data));
          status('Saved on device');
        } catch {
          status('Session only');
          return;
        }
      }
    }
  }
  async function connect() {
    const local = [];
    for (const i of [0, ...extraSlots]) {
      try {
        const v = JSON.parse(localStorage.getItem(recoveryKey(i)));
        if (i === 0 ? validState(v) : validHome(v)) local[i] = v;
      } catch {}
    }
    try {
      const sdk = await import('./arcade-sdk.js');
      saves = sdk.createGameSaves({
        gameId,
        schemaVersion: 1,
        validate: validState,
        merge: mergeRecords,
        onApply: apply,
        onStatus: report,
        onIdentity: identity,
      });
      for (const i of extraSlots) {
        homeSaves[i] = sdk.createGameSaves({
          gameId,
          slotId: homeSlotId(i),
          schemaVersion: 1,
          validate: validHome,
          merge: (chosen) => chosen,
          onApply: (v) => applyHome(i, v),
          onStatus: (s) => changed(i, s),
          onIdentity: identity,
        });
      }
      // All slots use one account quota document. Serialize transports to
      // avoid competing Firestore transactions during sign-in and reconnect.
      let requests = Promise.resolve();
      for (const c of clients()) {
        const transport = c.transport;
        c.transport = (...args) => {
          const pending = requests.then(() => transport(...args));
          requests = pending.catch(() => {});
          return pending;
        };
      }
      scores = sdk.createGameScores({
        saves,
        isPlaying: () => session && active(),
        sample: () => (locked || resetting || !session ? null : recordsFromState(state())),
      });
      sdk.mountGameMenu({
        gameId,
        title,
        container,
        accountApi: saves.auth,
        saves,
        onOpenChange(open) {
          if (open) checkpoint();
          overlay(open);
        },
        hasActiveRun: () => session,
        beforeNavigate: async () => {
          end();
          await Promise.all(clients().map((c) => c.serial));
          await Promise.all(clients().map((c) => c.flush()));
        },
        progress: {
          reset: async () => {
            end();
            resetting = true;
            const epoch = saves.epoch;
            try {
              await Promise.all(clients().map((c) => c.serial));
              if (!current() || saves.epoch !== epoch) throw Error('Account changed');
              if (clients().some((c) => c.blocked || c.row.conflict || (c.uid && !c.row.baseline)))
                throw Error('Resolve pending save choices before resetting all homes.');
              for (const i of [...extraSlots, 0]) {
                const c = slotStatus(i);
                if (!current() || saves.epoch !== epoch) throw Error('Account changed');
                if (i === 0 || c.row.snapshot || c.row.dirty || c.row.flight) await c.reset();
                if (!current() || saves.epoch !== epoch) throw Error('Account changed');
                if (!saves.uid)
                  try {
                    localStorage.removeItem(recoveryKey(i));
                  } catch {}
              }
              apply(null);
              feature('progress_reset');
            } catch (error) {
              if (current() && saves.epoch === epoch) apply(saves.row.snapshot);
              throw error;
            } finally {
              resetting = false;
            }
          },
        },
        resetDescription:
          'Reset all eight home slots, including your extra homes. Keep device settings and account bests.',
        resetScope: () => (saves.uid ? 'Haven designs on my account' : 'Haven guest designs on this device'),
        saveHint: 'Your homes autosave after each edit. Check My homes for additional slot choices.',
        saveSummary: (v) => (v ? v.plots.map((p) => p.items.length).join(' / ') + ' pieces' : 'New homes'),
        saveDetails: 'Choose a version of slots 1–3 and the last open slot. Manage slots 4–8 in My homes.',
        formatAllTime: (v) => (v.placed || 0) + ' pieces placed',
      });
      rankings = sdk.mountLeaderboards({
        games: [{ id: gameId, title, hostingPath: '/haven/' }],
        loadSummary: () => saves.auth.leaderboardSummary(),
        loadBoard: (id) => saves.auth.leaderboard(id),
        onOpenChange: overlay,
      });
      await Promise.all(
        [0, ...extraSlots].map(async (i) => {
          const c = slotStatus(i);
          await c.open(local[i] || null);
          if (local[i] && c.durable && JSON.stringify(c.guest?.snapshot) === JSON.stringify(local[i]))
            try {
              localStorage.removeItem(recoveryKey(i));
            } catch {}
        }),
      );
    } catch (error) {
      for (const c of clients()) c?.dispose?.();
      homeSaves.length = 0;
      saves = scores = null;
      locked = false;
      restore(collection(local[0], local));
      status('Offline guest');
    }
    analytics.loaded();
  }
  analytics.ready.then((client) => {
    privacy = client;
    const host = document.querySelector('[data-arcade-analytics]'),
      panel = host?.shadowRoot.querySelector('section');
    if (!panel) return;
    host.hidden = true;
    new MutationObserver(() => {
      host.hidden = panel.hidden;
      overlay(!panel.hidden);
    }).observe(panel, { attributes: true, attributeFilter: ['hidden'] });
  });
  return {
    connect,
    removeHome,
    pending(i) {
      return slotStatus(i)?.row.conflict;
    },
    unavailable(i) {
      const c = slotStatus(i);
      return !!(checking(c) || c?.blocked || c?.row.conflict || c?.row.flight?.reset);
    },
    slotLabel(i) {
      return statusLabels[slotStatus(i)?.state?.kind] || '';
    },
    checking(i) {
      return !!checking(slotStatus(i));
    },
    async resolveHome(i, choice) {
      if (i < originalSlots || !current()) return;
      await homeSaves[i].resolve(choice);
    },
    checkpoint,
    begin,
    end,
    feature,
    track,
    save,
    get ready() {
      return !locked && !resetting;
    },
    get privacy() {
      return privacy;
    },
    get boards() {
      return rankings;
    },
  };
}
