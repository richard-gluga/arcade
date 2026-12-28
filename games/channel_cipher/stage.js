import { icon } from './icons.js';
import { rewind } from './rewind.js';
// An isolated stage owns one interaction, its animation clock and input listeners.
import * as audio from './audio.js';
import { PUZZLE_DEFS, CHASES, toolFor, TOOLS } from './puzzles.js';
import { DEST_BY_ID } from './data-world.js';

import { scope, rubbing, forgery, bells, books } from './encounters.js';
import { rose, wheel, vault } from './instruments.js';
import { train } from './train.js';
import { chase } from './chase.js';
import { cafe } from './cafe.js';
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
  for (const [id, glyph] of [
    ['leave', 'left'],
    ['stageHint', 'hint'],
    ['stagePause', 'pause'],
  ]) {
    const el = $(id);
    el.innerHTML = icon(glyph);
    el.title = el.getAttribute('aria-label');
  }
  $('unpause').innerHTML = '<span>' + icon('play') + ' Resume</span>';
  const checkpoints = new Map();
  let frame, current, paused, last, abort;
  let slow = 0,
    badgeTime = 0;
  let frozen = [];
  const stunt = $('stunt');
  const steady = () =>
    document.documentElement.classList.contains('steady') ||
    matchMedia('(prefers-reduced-motion: reduce)').matches;
  function pause() {
    if (root.hidden || paused) return;
    paused = true;
    frozen = field.getAnimations({ subtree: true }).filter((a) => a.playState === 'running');
    for (const a of frozen) a.pause();
    $('unpause').hidden = false;
    field.inert = controls.inert = root.querySelector('header').inert = true;
    $('unpause').focus();
    audio.updateMix(true, true);
  }
  function resume() {
    paused = false;
    for (const a of frozen) a.play();
    frozen = [];
    $('unpause').hidden = true;
    field.inert = controls.inert = root.querySelector('header').inert = false;
    field.focus({ preventScroll: true });
    last = performance.now();
    audio.updateMix(false, false);
  }
  function reset() {
    cancelAnimationFrame(frame);
    abort?.abort();
    slow = badgeTime = 0;
    stunt.hidden = true;
    frozen = [];
    field.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    current = null;
    audio.setPursuit(false);
    root.hidden = true;
    $('shell').inert = false;
    delete field.dataset.beat;
    delete field.dataset.pose;
    delete field.dataset.act;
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
    if (!paused && !document.hidden) {
      const dt = Math.max(0, Math.min(0.07, (t - last) / 1000));
      slow = Math.max(0, slow - dt);
      if (badgeTime > 0 && (badgeTime -= dt) <= 0) stunt.hidden = true;
      current?.tick?.(dt * (slow > 0 ? 0.34 : 1));
    }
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
    if (e.target.matches('input[type=range]') && k.startsWith('arrow')) return;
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
    if (def.caption) $('stagePlace').textContent = def.caption;
    $('stageTitle').textContent = def.title;
    $('instruction').textContent = '';
    $('tally').textContent = '';
    field.style.setProperty('--scene', `url(./assets/${def.loc}.webp)`);
    field.className = def.kind;
    audio.setPursuit(def.pursuit || ['cafe', 'chase', 'train'].includes(def.kind));
    const signal = abort.signal;
    const reduced = steady();
    // Return focus after a tap. Keep Tab navigation and native activation intact.
    root.addEventListener(
      'click',
      (e) => {
        if (e.detail && e.target.closest('#controls button,#playfield button') && !paused && !signal.aborted)
          field.focus({ preventScroll: true });
      },
      { signal },
    );
    let chain = 0,
      points = 0;
    function impact(sound = 'thud') {
      audio.impact(sound);
      if (reduced) return;
      field.animate(
        [
          { transform: 'scale(1.028) translate(-.7%,.4%)' },
          { transform: 'scale(1.016) translate(.55%,-.35%)' },
          { transform: 'none' },
        ],
        { duration: 198, easing: 'ease-out' },
      );
    }
    const ctx = {
      reduced,
      impact,
      miss() {
        chain = 0;
        impact();
      },
      perfect(label, dramatic = true) {
        chain = Math.min(chain + 1, 5);
        const gain = Math.min(1200 - points, 25 * chain);
        points += gain;
        stunt.textContent = label;
        const badge = document.createElement('strong');
        badge.textContent = '×' + chain + (gain ? '  +' + gain : '');
        stunt.append(badge);
        stunt.hidden = false;
        badgeTime = 0.93;
        if (dramatic && !reduced) {
          slow = 0.4;
          field.animate(
            [{ transform: 'none' }, { transform: 'scale(1.057)', offset: 0.28 }, { transform: 'none' }],
            { duration: 570, easing: 'ease-out' },
          );
        }
        audio.impact('rush');
        audio.sfx('spot');
      },
      intel: actions.intel(),
      field,
      controls,
      say: (text) => {
        if ($('instruction').textContent !== text) $('instruction').textContent = text;
      },
      tally: (text) => {
        if ($('tally').textContent !== text) $('tally').textContent = text;
      },
      on: (el, event, handler) => el.addEventListener(event, handler, { signal }),
      done: (answer) => {
        if (!signal.aborted) {
          if (points && def.kind !== 'episode') actions.award(def.course || def.kind, points);
          leave();
          done(answer, points);
        }
      },
    };
    current = setup(ctx);
    if (!reduced)
      field.animate(
        [
          { opacity: 0.72, transform: 'scale(1.025)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 240, easing: 'ease-out' },
      );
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
      if (def.kind === 'forgery') {
        checkpoint.film = true;
        return mount({ loc: def.loc, title: 'The stolen key', kind: 'rewind' }, rewind, complete);
      }
      if (!pursuit) return complete();
      checkpoint.pursuit = true;
      mount(
        { loc: def.loc, title: CHASES[pursuit].title, kind: 'chase', course: pursuit },
        (ctx) =>
          pursuit === 'market'
            ? market(ctx)
            : pursuit === 'river'
              ? chase(ctx, pursuit, checkpoint)
              : rooftops(ctx, pursuit === 'roof', checkpoint),
        complete,
      );
    }
    if (checkpoint.pursuit || checkpoint.film) return follow();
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
    intro() {
      mount({ loc: 'eiffel', title: 'Café Étoile', kind: 'cafe' }, cafe, () => open('eiffel-dial'));
    },
    race(kind, done) {
      mount(
        { loc: CHASES[kind].scene, title: CHASES[kind].title, kind: 'chase', course: kind },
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
