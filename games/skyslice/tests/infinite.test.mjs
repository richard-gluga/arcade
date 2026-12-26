import test from 'node:test';
import assert from 'node:assert/strict';
import { aim, makeLevel, nextBoard, selectMode, step, forecast, usePower } from '../engine.js';
import {
  emptyState,
  validState,
  upgrade,
  finished,
  cleared,
  recordsFromState,
  waveCapacity,
  size,
  waves,
  goal,
} from '../contract.js';

const start = (level = 1) => makeLevel(level, null, 'infinite');
const state = (run) => ({ ...emptyState(), mode: 'infinite', run });
const shoot = (r, x, y, vertical = true) => {
  r.cut = aim(r, x, y, vertical);
  assert.ok(r.cut);
  for (let i = 0; i < 140 && r.cut; i++) step(r);
  assert.equal(r.cut, null);
  assert.ok(validState(state(r)));
};

test('Infinite opens with two balls, adds one, heals on clear, and ends only on the final break', () => {
  const r = start();
  assert.equal(r.balls.length, 2);
  assert.equal(goal(r), 70);
  shoot(r, r.balls[0].x, r.balls[0].y);
  assert.equal(r.lives, 2);
  r.focus = 4;
  shoot(r, 480, 276, false);
  shoot(r, 480, 120, false);
  assert.equal(r.phase, 'clear');
  assert.equal(finished(r), false);
  const second = nextBoard(r);
  assert.equal(second.score, r.score);
  assert.equal(second.level, 2);
  assert.equal(second.balls.length, 3);
  assert.equal(second.lives, 3);
  assert.equal(second.focus, -1);
  for (const lives of [2, 1, 0]) {
    shoot(second, second.balls[0].x, second.balls[0].y);
    assert.equal(second.lives, lives);
    assert.equal(finished(second), lives === 0);
  }
  const parked = selectMode(state(second), 'ascent');
  assert.ok(!parked.parked.infinite);
  assert.equal(parked.best.infinitePoints, second.score);
  assert.equal(parked.best.stages, 1);
  assert.equal(parked.best.ascentPoints, 0);
});

test('Every clear through stage 150 carries points, adds one ball per stage and never wins the run', () => {
  let r = start();
  let previous = 0;
  for (let level = 1; level <= 150; level++) {
    let total = 0;
    for (let wave = 1; wave <= waves(level); wave++) {
      assert.equal(r.level, level);
      assert.equal(r.wave, wave);
      assert.equal(r.score, previous);
      assert.ok(validState(state(r)));
      assert.ok(r.balls.length <= waveCapacity);
      total += r.balls.length;
      for (let i = 0; i < r.balls.length; i++) {
        const b = r.balls[i];
        for (const a of r.balls.slice(0, i)) assert.ok(Math.hypot(b.x - a.x, b.y - a.y) > 2 * size(r, i));
      }
      // Model a final capture while the orbs are confined to one side.
      for (const ball of r.balls) ball.x = 780 + ball.x * 0.1;
      r.lives = 2;
      r.gear = 'Freeze';
      assert.ok(usePower(r));
      shoot(r, 701, 300);
      assert.equal(r.phase, 'clear');
      assert.equal(finished(r), false);
      assert.ok(r.score > previous);
      previous = r.score;
      assert.equal(cleared(r), level - Number(wave < waves(level)));
      assert.equal(recordsFromState(state(r)).stages, cleared(r));
      r = nextBoard(r);
      assert.equal(r.lives, wave < waves(level) ? 2 : 3);
    }
    assert.equal(total, level + 1);
  }
  assert.ok(previous > 999999);
  assert.equal(nextBoard(start(10000)).level, 10000);
});

test('Large boards survive a mid-cut save, mode changes, and a crowded bounce without losing precision', () => {
  const r = start(waveCapacity - 1);
  for (let i = 0; i < 320; i++) step(r);
  const cut = aim(r, 12, 300, true);
  assert.ok(forecast(r, cut));
  r.cut = cut;
  r.cut.extent = 5;
  const parked = selectMode(state(r), 'ascent');
  assert.ok(validState(parked));
  const serialized = JSON.stringify(parked);
  assert.ok(Buffer.byteLength(serialized) < 32768);
  const restored = selectMode(upgrade(JSON.parse(serialized)), 'infinite').run;
  for (let i = 0; i < 480; i++) {
    step(r);
    step(restored);
  }
  assert.deepEqual(restored, r);
  assert.ok(validState(state(r)));
  for (const bad of [
    { wave: 0 },
    { wave: 2 },
    { level: 0 },
    { legacy: true },
    { balls: r.balls.slice(1) },
    { balls: [...r.balls, r.balls[0]] },
  ])
    assert.ok(!validState(state({ ...r, ...bad })));
  const old = state(start());
  old.version = 3;
  delete old.best.stages;
  delete old.best.infinitePoints;
  assert.ok(!validState(old));
  assert.ok(!validState({ ...old, mode: 'ascent', run: null, parked: { infinite: old.run } }));
});
