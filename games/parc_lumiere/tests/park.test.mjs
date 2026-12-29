import test from 'node:test';
import assert from 'node:assert/strict';
import { rides, plaza, count } from '../park.js';
import { places, route, move, distance, guest } from '../promenade.js';
import {
  fresh,
  valid,
  loadVisit,
  rest,
  canRide,
  condition,
  tomorrow,
  errand,
  equip,
  feature,
  weather,
  cost,
  spin,
} from '../day.js';
import {
  aim,
  board,
  finish,
  tick,
  next,
  until,
  teaZone,
  ring,
  aligned,
  framed,
  turns,
  showTick,
  beats,
} from '../visit.js';

function simulate(state, id, hz = 60, mode = 'play') {
  const a = board(state, id);
  let done = false;
  while (!done) {
    const e = next(a),
      left = until(a);
    let dir = 0,
      go = false;
    if (mode === 'play' && e) {
      if (id === 0) {
        dir = e.side;
        go = !dir;
      }
      if (id === 1) {
        const error = ring(a, a.step) - aim(a);
        dir = Math.abs(error) > 0.105 ? Math.sign(error) : 0;
      }
      if (id === 2) go = aligned(a) && !a.shot;
      if (id === 3) go = a.rpm < teaZone(a);
      if (id === 4) go = framed(a);
      if (id === 5) go = e.high ? left < 0.48 : left < 0.33 && left > 0.28;
    }
    if (mode === 'hold') {
      dir = 1;
      go = true;
    }
    done = tick(a, 1 / hz, dir, go);
    assert.ok(a.t < a.duration + 1);
  }
  assert.equal(a.step, turns);
  assert.ok(a.duration > 38 && a.duration < 58);
  return a;
}
test('path network connects the whole park and manual movement stays on paths', () => {
  for (const p of [plaza, ...places]) {
    for (const q of places) {
      const path = route(p, q);
      if (p === q) assert.equal(path.length, 0);
      else assert.ok(distance(path.at(-1), q) < 1);
    }
  }
  let p = plaza;
  for (let i = 0; i < 60; i++) p = move(p, 0, -4);
  assert.ok(distance(p, places[10]) < 24);
  for (let i = 0; i < 100; i++) p = move(p, -4, 0);
  assert.ok(p[0] > 750);
  for (let i = 0; i < 12; i++) assert.ok(guest(i, 1).every(Number.isFinite));
});
for (const [id, r] of rides.entries()) {
  test(r.name + ' rewards responsive play and rejects idle and continuous holds', () => {
    for (const hz of [30, 60, 120]) {
      const s = fresh();
      assert.ok(canRide(s, id));
      const good = simulate(s, id, hz);
      assert.ok(good.hits >= 13, 'hits = ' + good.hits);
      assert.equal(finish(s, good).stars, 3);
      assert.equal(s.stamina, 100 - r.cost);
      for (const mode of ['idle', 'hold']) {
        const bad = simulate(s, id, hz, mode);
        assert.equal(finish(s, bad).stars, 0);
        assert.equal(s.best[id], 3);
      }
      assert.notDeepEqual(board(s, id).events, good.events);
    }
  });
}
test('14 successful actions and planned breaks can sweep all six in a single day', () => {
  let s = fresh();
  for (const id of [5, 0, 1, 3, 4, 2]) {
    if (!canRide(s, id)) {
      if (s.stamina < cost(s, id)) rest(s, 0);
      if (s.dizzy >= 80) rest(s, 1);
    }
    assert.ok(canRide(s, id));
    const out = finish(s, simulate(s, id));
    assert.ok(out.stars > 0);
    assert.equal(out.bonus, id === 5);
    assert.equal(out.sweep, id === 2);
    s = JSON.parse(JSON.stringify(s));
    assert.ok(valid(s));
  }
  assert.equal(count(s), 6);
  assert.equal(s.festival, 1);
  assert.ok(s.time <= 24);
  s.time = 24;
  assert.equal(canRide(s, 1), false);
  const old = { ...s };
  tomorrow(s);
  assert.equal(count(s), 6);
  assert.equal(s.time, 0);
  assert.equal(s.today, 0);
  assert.notEqual(feature(s), feature(old));
  assert.notEqual(weather(s), weather(old));
  assert.equal(s.tickets, old.tickets);
});
test('café spends time and conditions change control and boarding', () => {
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
  assert.ok(canRide(s, 1));
  assert.equal(s.time, 7);
  s.time = 23;
  assert.equal(rest(s, 0), false);
  assert.equal(canRide(s, 5), false);
});
test('one-time errands and equipment cannot duplicate tickets', () => {
  const s = fresh();
  assert.equal(equip(s, 0), false);
  for (let i = 0; i < 3; i++) {
    for (let step = 0; step < 3; step++) assert.ok(errand(s, i, step));
    assert.equal(errand(s, i, 2), false);
  }
  assert.equal(s.tickets, 9);
  equip(s, 0);
  assert.equal(spin(s, 0), 16);
  equip(s, 0);
  equip(s, 0);
  assert.equal(s.tickets, 3);
  assert.ok(valid(s));
});
test('timed fireworks reward deliberate launches', () => {
  for (const play of [true, false]) {
    const show = { t: 0, step: 0, hits: 0, bursts: [], locked: false, held: false };
    while (!showTick(show, 1 / 30, play ? Math.abs(beats[show.step] - show.t) < 0.1 : true)) {}
    assert.equal(show.hits, play ? 10 : 0);
  }
});
test('old stamps carry forward and malformed saves reset safely', () => {
  const s = { version: 1, stamina: 71, courage: 60, dizzy: 27, best: [1, 0, 2, 1, 0, 3], mute: true };
  assert.deepEqual(loadVisit(s), { ...fresh(), ...s, version: 3 });
  for (const bad of [
    null,
    {},
    { mute: 1 },
    { stamina: -1 },
    { best: [0, 0, 4, 0, 0, 0] },
    { time: 25 },
    { tickets: -1 },
    { charm: 2 },
    { owned: [true] },
    { day: 0 },
    { errands: [4, 1, 1] },
  ]) {
    const candidate = bad && Object.keys(bad).length ? { ...fresh(), ...bad } : bad;
    assert.equal(valid(candidate), false);
    assert.deepEqual(loadVisit(candidate), fresh());
  }
});
