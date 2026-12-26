import test from 'node:test';
import assert from 'node:assert/strict';
import { Belt } from '../belt.js';
import { emptyState, load, validState, missions, newJob, maxHull } from '../progress.js';
import { docked, jump, relative, sell, station, value } from '../flight.js?belt=1';

function until(f, done, limit = 15, hz = 60) {
  for (let i = 0; i < limit * hz; i++) {
    if (done()) return;
    f.step(1 / hz);
  }
  assert.fail('Timed out at ' + f.time.toFixed(2) + 's');
}
function approach(hz = 60) {
  const log = [];
  const f = new Belt(emptyState(), (e, d) => log.push([e, d]));
  f.mine();
  until(f, () => f.hot, 6, hz);
  f.mine();
  assert.equal(load(f.s), 8);
  f.mine();
  until(f, () => f.raid, 7, hz);
  assert(f.working && f.work > 0 && f.raiders.length > 0);
  assert.equal(f.raid.phase, 'flight');
  assert.equal(log.filter(([e]) => e === 'attack').length, 1);
  assert(validState(f.snapshot()));
  return { f, log };
}
test('Moving seams collide across the map edge. Steering in range keeps the beam on. Early taps stall it.', () => {
  const f = new Belt(emptyState());
  const a = f.rocks[5],
    b = f.rocks[6];
  Object.assign(a, { x: 1760, y: 30, vx: 72, vy: 0, r: 60 });
  Object.assign(b, { x: -1760, y: 30, vx: -55, vy: 0, r: 60 });
  f.mine();
  f.step(1 / 60);
  assert(a.vx < 0 && b.vx > 0);
  assert(relative(a, b).d >= 109);
  until(f, () => f.work > 0.21);
  const before = f.work;
  f.step(0.02, 1, 0);
  assert(f.working && f.work > before);
  f.mine();
  assert(f.jam > 0 && f.work < before);
  for (let i = 0; i < 10; i++) f.mine();
  assert.equal(load(f.s), 0);
  assert.equal(f.mine(f.target), false);
});
test('Contest an active green beam. Both sides can win the same deposit exactly once.', () => {
  for (const early of [true, false]) {
    const log = [];
    const f = new Belt(emptyState(), (e, data) => log.push([e, data]));
    f.step(1 / 60);
    const r = f.rivals[0].target;
    if (!early) {
      f.launch();
      until(f, () => f.rivals[0].cut > 0.88);
    }
    f.mine(r);
    until(f, () => f.contested);
    if (early) {
      until(f, () => f.hot);
      f.mine();
      assert.equal(load(f.s), r.tons);
      assert.equal(value(f.s), Math.round(108 * r.tons * 1.5 * 1.25));
      assert(log.some(([e, d]) => e === 'break' && d.contested));
    } else {
      until(f, () => !f.working);
      assert.equal(load(f.s), 0);
      assert(log.some(([e, d]) => e === 'claimed' && d.stolen));
    }
    assert.equal(f.s.replacements[r.id], 1);
    assert(f.rocks[r.id].clock > 0);
    assert(validState(f.snapshot()));
  }
});
test('A live interception allows finishing a real cut under fire, but blocks trading and travel until resolved', () => {
  const { f, log } = approach();
  assert.equal(sell(f.s), null);
  assert.equal(jump(f.s, 1), false);
  const cargo = load(f.s);
  until(f, () => f.hot);
  f.mine();
  assert(load(f.s) > cargo && f.raid);
  assert(log.some(([e]) => e === 'shot'));
  const before = value(f.s);
  f.fight(f.raiders[0]);
  until(f, () => !f.raid);
  assert.equal(log.find(([e]) => e === 'settled')[1].result, 'won');
  assert.equal(f.s.front.cores, 1);
  assert.equal(f.s.front.kills, 1);
  // Ore types round independently.
  assert(Math.abs(value(f.s) - before * 1.6) <= 1);
  f.finish('won');
  assert.equal(f.s.front.cores, 1);
  assert.equal(f.shots.length, 0);
  assert(sell(f.s));
  assert(validState(f.snapshot()));
});
test('Switching to guns preserves a fading cut. Boost escapes with ore and no bounty at 15 and 60 FPS.', () => {
  for (const hz of [15, 60]) {
    const { f, log } = approach(hz);
    const ore = value(f.s),
      target = f.target;
    const work = f.work;
    f.fight();
    f.step(1 / hz);
    assert(!f.working && f.firing && target.cut > 0 && target.cut < work);
    f.mine(target);
    assert(f.working && f.work > 0 && !f.firing);
    f.run(0, 0);
    until(f, () => !f.raid, 4, hz);
    assert(log.some(([e, d]) => e === 'settled' && d.result === 'escaped'));
    assert.equal(value(f.s), ore);
    assert.equal(f.s.front.cores, 0);
    assert(validState(f.snapshot()));
  }
});
test('Cover blocks a bolt. A damaged ship reloads into danger and can lose cargo value, never its upgrades.', () => {
  const { f } = approach();
  const o = f.rocks[6];
  Object.assign(o, { x: f.x + 100, y: f.y, r: 55, vx: 0, vy: 0 });
  const shot = { x: o.x, y: o.y, vx: 0, vy: 0, life: 1, damage: 25 };
  f.shots.push(shot);
  f.combat(0.01);
  assert.equal(f.shots.length, 0);
  assert.equal(f.integrity, 100);
  f.shots.push({ ...shot, x: f.x, life: 1 });
  f.combat(0.01);
  assert.equal(f.integrity, 75);
  const saved = f.snapshot();
  const restored = new Belt(saved);
  assert.equal(restored.integrity, 75);
  assert.equal(restored.raid.id, missions);
  const ore = value(saved),
    bank = saved.credits;
  until(restored, () => !restored.raid, 40);
  assert.equal(value(saved), Math.round(ore / 2));
  assert.equal(saved.credits, bank);
  assert.equal(saved.front.cores, 0);
  assert(validState(restored.snapshot()));
});
test('Old pirate hails resume seamlessly. Station protection ends the chase before a sale.', () => {
  const s = emptyState();
  s.active = true;
  s.cargo[0] = 8;
  s.value[0] = 288;
  s.front.job = newJob(missions, maxHull(s));
  s.x = station.x + 230;
  s.y = station.y;
  const f = new Belt(s);
  assert(f.raid && f.raiders.length);
  assert.equal(f.raid.phase, 'flight');
  f.steer(station);
  until(f, () => !f.raid);
  assert(docked(f.snapshot()));
  assert.equal(sell(s).amount, 360);
  assert(validState(s));
});
