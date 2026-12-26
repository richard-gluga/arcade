import test from 'node:test';
import assert from 'node:assert/strict';
import { aim, step, makeLevel, selectMode } from '../engine.js';
import {
  validState,
  emptyState,
  extraRun,
  upgrade,
  recordsFromState,
  progress,
  target,
  modes,
  ticksPerSecond,
  blitzTicks,
  patterns,
} from '../contract.js';

const make = (mode) => makeLevel(1, null, mode);
const valid = (run) => validState({ ...emptyState(), mode: run.mode, run });
function slice(r, x, y, vertical = true) {
  r.cut = aim(r, x, y, vertical);
  assert(r.cut);
  const events = [];
  for (let t = 0; t < 150 && r.cut; t++)
    step(r, (name, data) => {
      if (name !== 'bounce') events.push({ name, data });
    });
  assert.equal(r.cut, null);
  assert(valid(r));
  return events;
}

test('Blitz charges regular time during slow motion, penalizes breaks and times out mid-beam', () => {
  const r = make('blitz');
  r.focus = 4;
  for (let t = 0; t < ticksPerSecond; t++) step(r);
  assert.equal(r.ticks, blitzTicks - ticksPerSecond);
  r.chain = 9;
  slice(r, r.balls[0].x, r.balls[0].y);
  assert.equal(r.ticks, 56 * ticksPerSecond - 1);
  assert.equal(r.chain, 0);
  r.ticks = 2;
  const expired = slice(r, 56, 100);
  assert.deepEqual(
    expired.map((e) => e.name),
    ['timeout'],
  );
  assert.equal(r.phase, 'timeout');
  assert.equal(r.score, 0);
  const another = make('blitz');
  another.ticks = 45;
  slice(another, 225, 184);
  assert.equal(another.phase, 'timeout');
  assert.equal(another.ticks, 0);
});

test('Blitz awards a 500 point clear bonus, carries a capped streak and clock, and refreshes slow time', () => {
  const r = make('blitz');
  r.chain = 8;
  r.focus = 4;
  r.balls.forEach((b) => {
    b.x = 850;
  });
  const events = slice(r, 576, 300);
  assert.deepEqual(
    events.map((e) => e.name),
    ['capture', 'clear'],
  );
  assert.equal(r.score, 11900);
  const next = makeLevel(2, r);
  assert(valid(next));
  assert.equal(next.focus, -1);
  assert.equal(next.ticks, r.ticks);
  assert.equal(next.score, r.score);
  assert.equal(slice(next, 96, 300)[0].data.multiplier, 3);
});

test('Star Hunt rewards a multi-star split, a capture and a direct hit exactly once', () => {
  const r = make('hunt');
  r.focus = 4;
  const split = slice(r, 480, 300)[0].data;
  assert.equal(split.empty, null);
  assert.equal(r.score, 1400);
  assert.equal(progress(r), 2);
  const capture = slice(r, 166, 300)[0].data;
  assert.equal(capture.starPoints, 300);
  assert.equal(progress(r), 3);
  const direct = slice(r, 830, 300)[0].data;
  assert.equal(direct.starPoints, 600);
  assert.equal(progress(r), 4);
  assert.equal(r.phase, 'clear');
  assert.equal(r.score, split.points + capture.points + direct.points + 750 + 600);
  const broken = make('hunt');
  broken.balls[0].x = 480;
  slice(broken, 480, 184);
  assert.equal(broken.stars, 0);
  assert.equal(broken.lives, 2);
});

test('Precision spends a cut on a split or break, and a clear with the last cut wins', () => {
  const r = make('precision');
  slice(r, 96, 300);
  assert.equal(r.score, 200);
  slice(r, 480, 300);
  assert.equal(r.cuts, 6);
  assert.equal(r.rooms.length, 2);
  for (let i = 0; i < 6; i++) slice(r, r.balls[0].x, r.balls[0].y);
  assert.equal(r.phase, 'lost');
  assert.equal(r.cuts, 0);
  for (const cuts of [1, 8]) {
    const win = make('precision');
    win.cuts = cuts;
    win.balls.forEach((b) => {
      b.x = 820;
    });
    slice(win, 576, 300);
    assert.equal(win.phase, 'clear');
    assert.equal(win.score, 8000 + 400 * (cuts - 1));
  }
});

test('Switching modes preserves all unfinished beams and migrates the original run exactly', () => {
  const a = make('ascent');
  a.cut = aim(a, 400, 300, true);
  step(a);
  const { mode, ...legacy } = a;
  for (const k of Object.keys(extraRun())) delete legacy[k];
  Object.assign(a, extraRun(), { legacy: true });
  const v1 = { version: 1, best: { levels: 0, score: 256 }, run: legacy };
  assert(validState(v1));
  let state = upgrade(v1);
  assert.deepEqual(state.run, a);
  for (const mode of ['hunt', 'blitz', 'precision']) {
    state = selectMode(state, mode);
    assert.equal(state.run, null);
    const r = (state.run = make(mode));
    r.cut = aim(r, 150, 333, true);
    step(r);
    r.score = mode.length * 100;
    assert(validState(state));
  }
  assert.deepEqual(recordsFromState(state), {
    ...emptyState().best,
    score: 256,
    huntPoints: 400,
    blitzPoints: 500,
    precisionPoints: 900,
  });
  const loaded = selectMode(JSON.parse(JSON.stringify(state)), 'ascent');
  assert.deepEqual(loaded.run, a);
  assert.deepEqual(loaded.parked.precision, state.run);
  assert(validState(loaded));
  for (const patch of [{ stars: 16 }, { stars: 15 }, { ticks: -1 }, { mode: 'blitz' }])
    assert(!valid({ ...make('hunt'), ...patch }));
  for (const patch of [{ phase: 'timeout' }, { ticks: 7201 }, { ticks: 0 }, { chain: 10 }, { lives: 3 }])
    assert(!valid({ ...make('blitz'), ...patch }));
  for (const cuts of [-1, 0, 9, 1.5]) assert(!valid({ ...make('precision'), cuts }));
  assert(!validState({ ...loaded, parked: { ascent: a } }));
  assert(!validState({ ...loaded, parked: { hunt: make('blitz') } }));
});

// Find legal cuts by simulating candidate beams at the current time and after short waits.
for (const mode of ['hunt', 'precision'])
  test('Every ' + modes[mode].title + ' board can be cleared under its own rules', () => {
    let previous;
    for (let level = 1; level <= modes[mode].levels; level++) {
      const r = makeLevel(level, previous, mode);
      r.focus = 4;
      for (let move = 0; move < 12 && r.phase === 'live'; move++) {
        const probe = structuredClone(r);
        let best;
        for (let wait = 0; wait < 9; wait++) {
          const locations = [];
          if (mode === 'hunt') locations.push(...patterns[level - 1]);
          else for (let j = 1; j < 20; j++) locations.push([j * 48, 300], [480, j * 30]);
          for (const [x, y] of locations)
            for (const vertical of [true, false]) {
              if (!aim(probe, x, y, vertical)) continue;
              const candidate = structuredClone(probe);
              slice(candidate, x, y, vertical);
              if (progress(candidate) > progress(r) && (!best || progress(candidate) > progress(best)))
                best = candidate;
            }
          if (mode === 'hunt' && best) break;
          for (let t = 0; t < 60; t++) step(probe);
        }
        assert(best, 'Valid move at level ' + level);
        Object.assign(r, best);
      }
      assert.equal(r.phase, 'clear', 'Level ' + level);
      assert(progress(r) >= target(level, mode));
      assert(r.score > (previous?.score || 0));
      previous = r;
    }
  });
