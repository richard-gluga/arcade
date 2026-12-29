import test from 'node:test';
import assert from 'node:assert/strict';
import { fresh, valid, rides, count, route } from '../park.js';
import {
  board,
  canRide,
  condition,
  duration,
  finish,
  rest,
  tick,
  when,
  teaZone,
  schedule,
  aim,
  turns,
} from '../visit.js';

function simulate(state, id, rate = 60, auto = true) {
  const a = board(state, id);
  let done = false;
  while (!done) {
    const sign = schedule[a.step] ?? 0;
    const diff = when(a.step) - a.t;
    let dir = sign,
      go = false;
    if (id === 1 || id === 2) {
      const error = sign * 0.7 - aim(a);
      dir = Math.abs(error) > 0.13 ? Math.sign(error) : 0;
    } else if (id === 3) go = a.rpm < teaZone(a.t);
    else if (id === 4) go = diff < 0.08;
    else if (id === 5) go = diff < 0.39;
    done = tick(a, 1 / rate, auto ? dir : 0, auto && go);
    assert.ok(a.t < duration + 1);
  }
  assert.equal(a.step, turns);
  return a;
}
test('all six entrances reachable from the plaza and from every other ride', () => {
  for (const from of [null, 0, 1, 2, 3, 4, 5])
    rides.forEach((ride, i) => {
      const path = route(from, i);
      if (from === i) assert.equal(path.length, 0);
      else assert.deepEqual(path.at(-1), ride.gate);
      assert.equal(canRide(fresh(), i), true);
    });
});
for (const [id, r] of rides.entries()) {
  test(r.name + ' rewards deliberate inputs at different frame rates', () => {
    for (const hz of [30, 60, 120]) {
      const s = fresh();
      const good = simulate(s, id, hz);
      const idle = simulate(s, id, hz, false);
      assert.ok(good.hits >= 8, 'hits = ' + good.hits);
      assert.ok(good.hits > idle.hits);
      assert.equal(finish(s, good), 3);
      assert.equal(s.stamina, 100 - r.cost);
      assert.ok(s.courage > 45);
      assert.ok(s.dizzy >= 0);
      finish(s, idle);
      assert.equal(s.best[id], 3);
    }
  });
}
test('full day, rest and reload preserve the pass and cap gauges', () => {
  let s = fresh();
  for (const id of [3, 1, 0, 2, 5, 4]) {
    if (!canRide(s, id)) {
      rest(s, 0);
      rest(s, 1);
    }
    assert.ok(canRide(s, id));
    finish(s, simulate(s, id));
    s = JSON.parse(JSON.stringify(s));
    assert.ok(valid(s));
  }
  assert.equal(count(s), 6);
  for (let i = 0; i < 20; i++) rest(s, 2);
  assert.deepEqual([s.stamina, s.courage, s.dizzy], [100, 100, 0]);
});
test('nerves, stamina and dizziness affect the challenge and eligibility', () => {
  const s = fresh(),
    base = board(s, 1);
  assert.match(condition(s, 1), /Nervous/);
  rest(s, 2);
  assert.ok(board(s, 1).tolerance > base.tolerance);
  s.stamina = 31;
  assert.equal(canRide(s, 1), false);
  assert.ok(board(s, 1).response < base.response);
  rest(s, 0);
  s.dizzy = 88;
  assert.equal(canRide(s, 3), false);
  assert.ok(board(s, 1).wobble > base.wobble);
  rest(s, 1);
  assert.equal(canRide(s, 1), true);
});
test('corrupt or out of range saves do not load', () => {
  for (const bad of [
    null,
    {},
    { ...fresh(), mute: 1 },
    { ...fresh(), stamina: -1 },
    { ...fresh(), courage: 101 },
    { ...fresh(), best: [1] },
    { ...fresh(), best: [0, 0, 4, 0, 0, 0] },
  ])
    assert.equal(valid(bad), false);
});
