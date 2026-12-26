import test from 'node:test';
import assert from 'node:assert/strict';
import { Flight, relative, price, changeShip, jump, sell, upgrade, value, worlds } from '../flight.js';
import { capacity, emptyState, load, validState } from '../progress.js';

function until(f, done, seconds = 15) {
  for (let n = 0; n < seconds * 60; n++) {
    if (done()) return;
    f.step(1 / 60);
  }
  assert.fail('Flight did not reach the expected state');
}
function cut(f, perfect = false) {
  assert(f.mine());
  if (perfect) {
    until(f, () => f.hot);
    f.mine();
  }
  until(f, () => !f.working);
  assert(validState(f.snapshot()));
}
test('first contract, timing, sale, upgrade, repeat prevention and bounded hold', () => {
  const events = [],
    s = emptyState(),
    f = new Flight(s, (e) => events.push(e));
  f.step(0.05);
  assert.deepEqual(s, emptyState());
  cut(f, true);
  assert.equal(s.contract, 1);
  assert.equal(s.credits, 650);
  assert.equal(value(s), 432);
  assert.equal(s.best.earned, 400);
  assert.equal(s.best.haul, 0);
  assert(upgrade(s, 0));
  assert(!upgrade(s, 0));
  assert.equal(s.best.earned, 400);
  while (!f.full) cut(f);
  assert(!f.mine());
  assert.equal(load(s), capacity(s));
  assert.equal(events.filter((e) => e === 'start').length, 1);
  const amount = value(s);
  assert.equal(sell(s).amount, amount);
  assert.equal(s.contract, 2);
  assert.equal(s.best.earned, amount + 900);
  assert.equal(s.best.haul, amount);
  assert.equal(sell(s), null);
  assert(validState(s));
});
test('prices are locked on extraction, redeploying a smaller ship cannot discard cargo', () => {
  const s = emptyState();
  s.credits = 1e6;
  assert(changeShip(s, 1));
  const f = new Flight(s);
  while (!f.full) cut(f);
  assert(!changeShip(s, 0));
  assert(!jump(s, 3));
  const amount = value(s),
    before = price(s, 0);
  assert(jump(s, 1));
  assert(price(s, 0) > before);
  assert.equal(sell(s).amount, amount);
  assert(changeShip(s, 0));
  const wallet = s.credits;
  assert(changeShip(s, 1));
  assert.equal(s.credits, wallet);
  assert(jump(s, 0));
  assert.equal(s.credits, wallet);
});
test('scanner doubles marked seams and cannot reroll until cooldown', () => {
  const s = emptyState(),
    f = new Flight(s);
  assert(f.target.rich);
  assert(f.scan());
  assert(!f.scan());
  cut(f);
  assert.equal(value(s), 576);
  const resumed = new Flight(f.snapshot());
  assert.equal(resumed.rocks[0].tons, f.rocks[0].tons);
  assert.equal(resumed.rocks[0].kind, f.rocks[0].kind);
  assert(!resumed.preview);
  assert.equal(resumed.s.best.tons, 8);
});
test('all signals reachable on starter drive, unique rewards, next galaxy keeps the fleet', () => {
  const s = emptyState();
  s.credits = 1e6;
  assert(!jump(s, 4));
  assert(changeShip(s, 1));
  assert(upgrade(s, 1));
  for (let i = 0; i < worlds.length; i++) {
    if (i) assert(jump(s, i));
    const f = new Flight(s);
    f.scan();
    f.steer(f.signal);
    until(f, () => f.discovered);
    assert.equal(s.best.surveys, i + 1);
    const wallet = s.credits;
    f.step(1 / 60);
    assert.equal(s.credits, wallet);
    assert(validState(f.snapshot()));
  }
  assert(jump(s, 4));
  assert.equal(s.cycle, 1);
  assert.equal(s.fleet, 3);
  assert.equal(s.parts[1], 1);
  assert.equal(s.signals, 0);
  assert.equal(s.unlocked, 0);
  assert.equal(s.best.surveys, 4);
  assert(validState(s));
});
test('wrapping distances and local vent damage depend on ship position', () => {
  assert.equal(relative({ x: 1790, y: 0 }, { x: -1790, y: 0 }).d, 20);
  for (const flee of [false, true]) {
    const s = emptyState();
    s.credits = 5000;
    jump(s, 1);
    const f = new Flight(s);
    f.scan();
    f.vent = { x: f.x, y: f.y, left: 1 };
    for (let i = 0; i < 65; i++) f.step(1 / 60, flee ? 1 : 0, 0);
    assert.equal(f.scanLeft === 0, !flee);
  }
});
test('a complete frontier can be funded through mining and trading alone', () => {
  const s = emptyState();
  let sales = 0;
  for (let i = 0; i < 4; i++) {
    if (i) assert(jump(s, i));
    const f = new Flight(s);
    f.scan();
    f.steer(f.signal);
    until(f, () => f.discovered);
    const next = worlds[i + 1]?.fee || 0;
    for (let attempts = 0; s.credits < next && attempts < 120; attempts++) {
      cut(f, true);
      if (f.full) {
        sell(s);
        sales++;
      }
    }
    if (load(s)) sell(s);
    assert(s.credits >= next);
  }
  assert(jump(s, 4));
  assert(validState(s));
  assert(sales >= 3 && sales < 30);
});

test('three precise cuts trigger a timed ore rush and docking grants one sale premium', async () => {
  const { station, docked, proceeds } = await import('../flight.js');
  const events = [],
    s = emptyState(),
    f = new Flight(s, (e) => events.push(e));
  cut(f, true);
  cut(f, true);
  cut(f, true);
  assert.equal(f.rush, 12);
  assert.equal(events.filter((e) => e === 'rush').length, 1);
  f.steer(station);
  until(f, () => events.includes('dock'));
  assert(docked(f.snapshot()));
  const payout = Math.round(value(s) * 1.25);
  assert.equal(proceeds(s), payout);
  assert.equal(sell(s).amount, payout);
  assert.equal(sell(s), null);
  until(f, () => !f.rush);
});
