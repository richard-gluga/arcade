import test from 'node:test';
import assert from 'node:assert/strict';
import { aim, step, makeLevel, tick } from '../engine.js';
import { validState, emptyState, recordsFromState, target, captured, levels } from '../contract.js';

const valid = (run) => validState({ ...emptyState(), run });
function settle(r, cut) {
  r.cut = cut;
  for (let i = 0; i < 150 && r.cut; i++) step(r);
  assert.equal(r.cut, null);
  return r;
}

test('a hit anywhere along a forming beam removes one heart, even on the final tick', () => {
  const r = makeLevel();
  r.balls[0].x = 111;
  r.balls[0].y = 580;
  r.cut = aim(r, 115, 100, true);
  r.cut.extent = 495;
  step(r);
  assert.equal(r.lives, 2);
  assert.equal(r.cut, null);
  assert.equal(captured(r.rooms), 0);
  for (let i = 0; i < 2; i++) {
    const b = r.balls[1];
    settle(r, aim(r, b.x, b.y, false));
  }
  assert.equal(r.phase, 'lost');
  const stable = structuredClone(r);
  step(r);
  assert.deepEqual(r, stable);
  assert(valid(r));
});

test('empty slices award points while separated balls stay in different rooms', () => {
  const r = makeLevel();
  settle(r, aim(r, 96, 300, true));
  assert.equal(r.score, 500);
  assert.equal(aim(r, 20, 130, false), null);
  settle(r, aim(r, 385, 300, true));
  assert.equal(r.rooms.length, 2);
  assert.equal(r.balls[0].room, 0);
  assert.equal(r.balls[1].room, 1);
  for (let i = 0; i < 3600; i++) {
    step(r);
    assert(valid(r));
  }
  assert.equal(r.score, 500);
});

test('slow time affects travel only and an in-flight save resumes exactly', () => {
  const a = makeLevel(),
    b = makeLevel();
  a.focus = 4;
  a.cut = aim(a, 100, 250, true);
  b.cut = aim(b, 100, 250, true);
  for (let i = 0; i < 25; i++) {
    step(a);
    step(b);
  }
  assert(valid(a));
  assert.equal(a.cut.extent, b.cut.extent);
  assert(Math.abs(a.balls[0].x - 225 - (b.balls[0].x - 225) / 4) < 1e-6);
  const resumed = JSON.parse(JSON.stringify(a));
  for (let i = 0; i <= 4 / tick; i++) {
    step(a);
    step(resumed);
  }
  assert.deepEqual(a, resumed);
  assert.equal(a.focus, 0);
  for (const patch of [
    { balls: [] },
    { rooms: [a.rooms[0], a.rooms[0]] },
    { focus: 9 },
    { score: NaN },
    { lives: 0 },
    { phase: 'clear' },
    { cut: { ...aim(a, 155, 255, true), room: 8 } },
  ])
    assert(!valid({ ...a, ...patch }));
});

test('all twelve levels can be cleared by legal cuts and keep coherent saves', () => {
  let previous;
  for (let i = 1; i <= levels; i++) {
    const r = makeLevel(i, previous);
    for (let move = 0; move < 90 && r.phase === 'live'; move++) {
      const candidates = [];
      for (const { left, right, top, bottom } of r.rooms) {
        for (let j = 1; j < 10; j++)
          for (const vertical of [true, false]) {
            const x = left + (right - left) * (vertical ? j / 10 : 0.5),
              y = top + (bottom - top) * (vertical ? 0.5 : j / 10);
            const copy = structuredClone(r);
            settle(copy, aim(copy, x, y, vertical));
            if (copy.lives === r.lives) candidates.push(copy);
          }
      }
      const best = candidates.sort((a, b) => b.score - a.score || b.rooms.length - a.rooms.length)[0];
      if (best) Object.assign(r, best);
      else for (let t = 0; t < 36; t++) step(r);
      assert(valid(r));
      assert(Buffer.byteLength(JSON.stringify(r)) < 4000);
    }
    assert.equal(r.phase, 'clear', 'level ' + i);
    assert(captured(r.rooms) * 100 + 1e-8 >= target(i));
    assert.equal(recordsFromState({ run: r }).clears, i);
    assert(r.score > (previous?.score || 0));
    previous = r;
  }
});
