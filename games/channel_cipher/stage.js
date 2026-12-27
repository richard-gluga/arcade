// An isolated stage owns one interaction, its animation clock and input listeners.
import * as audio from './audio.js';
import { PUZZLE_DEFS, CHASES, toolFor, TOOLS } from './puzzles.js';
import { DEST_BY_ID } from './data-world.js';

import { scope, rubbing, forgery, bells, books } from './encounters.js';
import { rose, wheel, vault } from './instruments.js';
import { train } from './train.js';
import { chase } from './chase.js';
import { market } from './market.js';
import { rooftops } from './roof.js';
import { maze } from './maze.js';
import { scan, hook } from './gadgets.js';

const games = { scope, rose, forgery, bells, books, wheel, train, maze };
const pursuits = { scope: 'market', bells: 'river', train: 'roof', vault: 'escape' };

export function createStage(actions) {
  const $ = (id) => document.getElementById(id);
  const root = $('stage'),
    field = $('playfield'),
    controls = $('controls');
  const checkpoints = new Map();
  let frame, current, paused, last, abort;
  function pause() {
    if (root.hidden) return;
    paused = true;
    $('unpause').hidden = false;
    field.inert = controls.inert = root.querySelector('header').inert = true;
    $('unpause').focus();
    audio.updateMix(true, true);
  }
  function resume() {
    paused = false;
    $('unpause').hidden = true;
    field.inert = controls.inert = root.querySelector('header').inert = false;
    field.focus({ preventScroll: true });
    last = performance.now();
    audio.updateMix(false, false);
  }
  function reset() {
    cancelAnimationFrame(frame);
    abort?.abort();
    current = null;
    audio.setPursuit(false);
    root.hidden = true;
    $('shell').inert = false;
    field.replaceChildren();
    controls.replaceChildren();
    audio.updateMix(false, false);
  }
  function leave() {
    reset();
    $('dockTaskBtn').focus({ preventScroll: true });
  }
  function animate(t) {
    frame = requestAnimationFrame(animate);
    if (!paused && !document.hidden) current?.tick?.(Math.max(0, Math.min(0.07, (t - last) / 1000)));
    last = t;
  }
  function hint() {
    if (!current?.hint) return;
    actions.hint();
    $('instruction').textContent = current.hint();
  }
  $('stagePause').onclick = pause;
  $('unpause').onclick = resume;
  $('stageHint').onclick = () => {
    hint();
    field.focus();
  };
  $('leave').onclick = leave;
  window.addEventListener('blur', pause);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
  });

  function key(e) {
    if (e.key === 'Tab') return;
    const k = e.key.toLowerCase();
    if (k === 'escape' || k === 'p') {
      e.preventDefault();
      return paused ? resume() : pause();
    }
    if (paused) {
      if (k === 'enter' || k === ' ') {
        e.preventDefault();
        resume();
      }
      return;
    }
    if (k === 'h') return hint();
    if (e.target.closest('button') && (k === ' ' || k === 'enter')) return;
    const dir = { arrowleft: 0, a: 0, arrowup: 1, w: 1, arrowright: 2, d: 2, arrowdown: 3, s: 3 }[k];
    if (current?.key && current.key(k, dir) !== false) e.preventDefault();
  }
  function mount(def, setup, done) {
    reset();
    abort = new AbortController();
    root.hidden = false;
    $('shell').inert = true;
    $('stagePlace').textContent = DEST_BY_ID[def.loc].short;
    $('stageTitle').textContent = def.title;
    $('instruction').textContent = '';
    $('tally').textContent = '';
    field.style.setProperty('--scene', `url(./assets/${def.loc}.webp)`);
    field.className = def.kind;
    audio.setPursuit(['chase', 'train'].includes(def.kind));
    const signal = abort.signal;
    const ctx = {
      intel: actions.intel(),
      field,
      controls,
      say: (text) => {
        $('instruction').textContent = text;
      },
      tally: (text) => {
        if ($('tally').textContent !== text) $('tally').textContent = text;
      },
      on: (el, event, handler) => el.addEventListener(event, handler, { signal }),
      done: () => {
        if (!signal.aborted) {
          leave();
          done();
        }
      },
    };
    current = setup(ctx);
    $('stageHint').hidden = !current?.hint;
    resume();

    frame = requestAnimationFrame(animate);
  }
  function open(id) {
    const def =
      id === 'vault' ? { loc: 'bodleian', title: 'The Meridian Vault', kind: 'vault' } : PUZZLE_DEFS[id];
    const checkpoint = checkpoints.get(id) || {};
    checkpoints.set(id, checkpoint);
    const pursuit = pursuits[def.kind];
    function complete() {
      checkpoints.delete(id);
      if (id === 'vault') actions.escape();
      else actions.finish(id);
    }
    function follow() {
      if (!pursuit) return complete();
      checkpoint.pursuit = true;
      mount(
        { loc: def.loc, title: CHASES[pursuit].title, kind: 'chase' },
        (ctx) =>
          pursuit === 'market'
            ? market(ctx)
            : pursuit === 'river'
              ? chase(ctx, pursuit, checkpoint)
              : rooftops(ctx, pursuit === 'roof', checkpoint),
        complete,
      );
    }
    if (checkpoint.pursuit) return follow();
    mount(
      def,
      (ctx) => {
        if (id === 'vault') return vault(ctx, ctx.done);
        if (def.kind === 'train') return train(ctx, checkpoint);
        return games[def.kind](ctx);
      },
      follow,
    );
  }
  function investigate(spot) {
    const tool = toolFor(spot);
    const encounters = {
      0: rubbing,
      1: (ctx) => scan(ctx, spot, false),
      3: (ctx) => scan(ctx, spot, true),
      4: (ctx) => wheel(ctx, true),
      5: (ctx) => hook(ctx, spot),
    };
    mount(
      { loc: spot.locId, title: tool ? TOOLS[tool][0] : 'Meridian plaque', kind: 'gadget' },
      encounters[tool],
      () => actions.collect(spot),
    );
  }
  return {
    mount,
    race(kind, done) {
      mount(
        { loc: CHASES[kind].scene, title: CHASES[kind].title, kind: 'chase' },
        (ctx) => chase(ctx, kind, {}),
        done,
      );
    },
    open,
    investigate,
    get active() {
      return !root.hidden;
    },
    pause,
    key,
    reset() {
      checkpoints.clear();
      reset();
    },
  };
}
