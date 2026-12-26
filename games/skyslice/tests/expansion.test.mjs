import test from 'node:test';
import assert from 'node:assert/strict';
import { makeLevel, step, aim, usePower, forecast } from '../engine.js';
import { award, medal, parseCode, dayCode, portals } from '../adventure.js';
import {
  emptyState,
  validState,
  challenge,
  split,
  size,
  complete,
  mergeRecords,
  progress,
  powers,
  upgrade,
  recordsFromState,
} from '../contract.js';

const valid = (r) => assert(validState({ ...emptyState(), mode: r.mode, run: r }), JSON.stringify(r));
function simulate(r, x, y = 300, vertical = true) {
  const cut = aim(r, x, y, vertical);
  assert(cut);
  const expected = forecast(r, cut);
  r.cut = cut;
  let event;
  for (let n = 0; n < 160 && r.cut; n++)
    step(r, (type, data) => {
      if (['break', 'capture', 'shield', 'split', 'timeout'].includes(type)) event = { type, ...data };
    });
  assert.deepEqual(event, expected);
  valid(r);
  return event;
}
function advance(r, n) {
  for (let i = 0; i < n; i++) step(r);
}
test('Forecast matches close calls, collisions, combo thresholds and efficient star routes', () => {
  const r = makeLevel();
  r.gear = 'Freeze';
  usePower(r);
  const near = simulate(r, 202);
  assert(near.close);
  assert.equal(near.feat, 'Perfect Slice');
  assert.equal(near.riskPoints, 450);
  assert.equal(simulate(r, 225).type, 'break');
  const trim = makeLevel();
  trim.focus = 4;
  for (const x of [10, 20, 30, 40, 96]) simulate(trim, x);
  assert.equal(trim.chain, 1);
  assert(trim.score <= 500);
  const quick = makeLevel(1, null, 'hunt');
  quick.focus = 4;
  simulate(quick, 480, 130, false);
  simulate(quick, 480);
  const slow = makeLevel(1, null, 'hunt');
  slow.focus = 4;
  for (const x of [480, 130, 950, 940, 930, 920, 830]) simulate(slow, x);
  assert.equal(quick.phase, 'clear');
  assert.equal(slow.phase, 'clear');
  assert(quick.score > slow.score);
  assert.equal(medal(quick), 3);
  assert.equal(medal(slow), 2);
});

test('Crystals load one reserve, persist during a cut, and produce distinct timed effects', () => {
  const r = makeLevel();
  r.focus = 4;
  assert.equal(simulate(r, 150).pickup, 'Freeze');
  assert(usePower(r));
  assert(!usePower(r));
  const frozen = structuredClone(r.balls);
  advance(r, 360);
  assert.deepEqual(r.balls, frozen);
  assert.equal(r.effect, null);
  step(r);
  assert.notDeepEqual(r.balls, frozen);
  for (const name of powers) {
    const run = makeLevel();
    run.gear = name;
    assert(usePower(run));
    valid(run);
    if (name === 'Shield') {
      assert.equal(simulate(run, 225, 184).type, 'shield');
      assert.equal(run.lives, 3);
      assert.equal(run.effect, null);
      continue;
    }
    const vx = run.balls[0].vx;
    run.cut = aim(run, 96, 300, true);
    advance(run, 9);
    if (name === 'Magnet') assert(run.balls[0].vx !== vx);
    if (name === 'Lightning') assert(run.cut.extent > 120);
    valid(run);
    const restored = JSON.parse(JSON.stringify(run));
    advance(restored, 60);
    advance(run, 60);
    assert.deepEqual(restored, run);
    valid(run);
    if (name === 'Double') assert.equal(run.score, 1000);
  }
});
test('Walls isolate splitters, ghosts traverse walls, chargers dash and gates transport orbs', () => {
  const twins = makeLevel(4);
  twins.focus = 4;
  simulate(twins, 222, 300, false);
  assert(split(twins));
  assert.equal(size(twins, 0), 12);
  assert.equal(size(twins, twins.balls.length - 1), 12);
  const ghost = makeLevel(7);
  ghost.focus = 4;
  simulate(ghost, 330);
  const old = ghost.balls[2].room;
  ghost.clock = 107;
  step(ghost);
  assert.notEqual(ghost.balls[2].room, old);
  valid(ghost);
  const boost = makeLevel(2);
  boost.clock = 299;
  const x = boost.balls[1].x;
  step(boost);
  assert(Math.abs(x - boost.balls[1].x) > 2);
  const nebula = makeLevel(10);
  const gates = portals(nebula.rooms[0]);
  [nebula.balls[0].x, nebula.balls[0].y] = gates[0];
  step(nebula);
  assert(nebula.balls[0].x > 600);
  valid(nebula);
  const boss = makeLevel(3);
  boss.rooms[0].right = 180;
  assert(!complete(boss));
  boss.rooms[0].right = 110;
  assert(complete(boss));
});
test('Daily boards reproduce codes, enforce each rule, and grant streaks once per UTC day', () => {
  const state = emptyState();
  for (const day of [20000, 20001, 20002, 20003]) {
    const r = makeLevel(1, null, 'daily', day);
    assert.deepEqual(r, makeLevel(1, null, 'daily', parseCode(dayCode(day), day)));
    assert.equal(parseCode(dayCode(day + 1), day), null);
    valid(r);
    if (challenge(day) === 'One Life') {
      simulate(r, r.balls[0].x, r.balls[0].y);
      assert.equal(r.phase, 'lost');
    }
    if (challenge(day) === 'Hyperdrive') {
      const { x, y } = r.balls[0];
      advance(r, 6);
      assert(Math.abs(Math.hypot(r.balls[0].x - x, r.balls[0].y - y) - 18.5) < 0.01);
    }
    if (challenge(day) === 'Five Cuts') {
      for (let n = 0; n < 5; n++) simulate(r, r.balls[0].x, r.balls[0].y);
      assert.equal(r.phase, 'lost');
    }
    if (challenge(day) === 'Golden Hour') {
      r.gem.x = 30;
      r.gem.y = 88;
      const first = r.gem.type;
      const event = simulate(r, 60);
      assert(event.points > 500);
      assert.notEqual(r.gem.type, first);
    }
    const win = makeLevel(1, null, 'daily', day);
    win.balls.forEach((b) => (b.x = 875));
    win.focus = 4;
    const cut = simulate(win, 735);
    assert.equal(win.phase, 'clear');
    for (let i = 0; i < 2; i++) award(state, win, 'clear', cut, day);
    assert.equal(state.calendar.streak, day - 19999);
    award(state, win, 'clear', cut, day + 1);
    assert.equal(state.calendar.day, day);
  }
  assert.equal(parseCode('SKY-20260231'), null);
  assert.equal(parseCode('bad'), null);
  const other = emptyState();
  other.medals = '3' + '0'.repeat(25);
  const merged = mergeRecords(state, other);
  assert(validState(merged));
  assert.equal(merged.medals[0], '3');
  assert.equal(merged.badges, state.badges);
});
test('Legacy scores stay on original boards and older runs keep their original rules', () => {
  const { level, phase, score, lives, chain, focus, balls, rooms, cut } = makeLevel();
  const old = {
    version: 2,
    mode: 'ascent',
    best: { score: 0, levels: 0, blitz: 0, precision: 0, hunt: 0 },
    parked: {},
    run: { mode: 'ascent', level, phase, score, lives, chain, focus, balls, rooms, cut },
  };
  assert(validState(old));
  const s = upgrade(old);
  assert(validState(s));
  s.run.focus = 4;
  for (const x of [10, 20, 30, 40, 96]) simulate(s.run, x);
  assert.equal(s.run.score, 869);
  assert.equal(recordsFromState(s).ascentPoints, 0);
  assert.equal(progress(s.run), 10);
});
