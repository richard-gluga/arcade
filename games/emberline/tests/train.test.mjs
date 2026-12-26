import test from 'node:test';
import assert from 'node:assert/strict';
import {
  embark,
  departure,
  records,
  settle,
  tick,
  cast,
  send,
  study,
  choices,
  claim,
  purchase,
  carX,
  hull,
  catalog,
} from '../train.js';
import { emptyState, validState } from '../progress.js';

function start(seed = 923) {
  const s = emptyState();
  assert(embark(s, seed));
  return s;
}
function play(s, f, seconds, fn = () => {}) {
  for (let i = 0; i < seconds * 60 && !f.end; i++) {
    fn(f, i);
    tick(f, s, 1 / 60);
    f.events.length = 0;
  }
}
test('Throttle moves the train off a locked strike and earns credit', () => {
  const s = start(),
    a = departure(s),
    b = departure(s);
  play(s, a, a.storm + 3.5);
  play(s, b, b.storm + 3.5);
  assert(a.bolt?.left > 1);
  assert.deepEqual(a.bolt, b.bolt);
  a.gear = 1;
  play(s, a, 2);
  play(s, b, 2);
  assert.equal(a.dodges, 1);
  assert.equal(b.dodges, 0);
  assert.equal(carX(a, 0) - carX(b, 0), 49);
  assert.equal(b.systems[2].heat, 1);
  assert.equal(s.run.scrap, 0);
});
test('Engineer reaches both ends, douses before repairs, then boosts', () => {
  const s = start(),
    f = departure(s);
  f.next = 99;
  f.storm = 99;
  f.r.cars[2].hp = 0;
  f.systems[2].heat = 1;
  send(f, 2);
  play(s, f, 0.8);
  assert.equal(f.work, 'Dousing');
  assert.equal(f.r.cars[2].hp, 0);
  play(s, f, 1);
  assert.equal(f.work, 'Repairing');
  assert.equal(f.r.rescues, 1);
  play(s, f, 5);
  assert.equal(f.work, 'Boosting');
  assert.equal(f.r.cars[2].hp, hull(s, f.r.cars[2]));
  for (let i = 0; i < 60; i++) tick(f, s, 1 / 60, -1);
  assert.equal(f.person, 0);
  assert(cast(f));
  assert(!cast(f));
  tick(f, s, 1 / 60, 0, true);
  assert.equal(f.work, 'Boosting');
  assert.equal(f.r.rescues, 1);
});
test('Station purchases, rank gates and path specialization cover the catalogue', () => {
  for (let i = 0; i < catalog.length; i++)
    for (const path of [1, 2]) {
      const s = start(),
        r = s.run;
      r.scrap = 3000;
      assert.equal(purchase(s, 'couple', i), false);
      r.stage = 'station';
      if (i) assert(purchase(s, 'couple', i));
      const j = i ? 3 : 0;
      assert(purchase(s, 'upgrade', j));
      assert(!purchase(s, 'upgrade', j));
      assert(purchase(s, 'upgrade', j, path));
      assert(purchase(s, 'upgrade', j));
      assert(purchase(s, 'upgrade', j));
      assert(!purchase(s, 'upgrade', j));
      assert.equal(r.cars[j].path, path);
      assert(validState(s));
      r.stage = 'fight';
      const f = departure(s);
      play(s, f, 38);
      assert.equal(f.end, 'clear');
      settle(s, f);
      assert(validState(s));
    }
});
test('No salvage of the engine or the last attacking car, no duplicate rewards', () => {
  const s = start(),
    f = departure(s);
  play(s, f, 50);
  const before = structuredClone(s);
  assert.deepEqual(before, start());
  assert(settle(s, f));
  const after = structuredClone(s);
  assert(!settle(s, f));
  assert.deepEqual(s, after);
  assert(purchase(s, 'couple', 7));
  assert(!purchase(s, 'salvage', 0));
  assert(!purchase(s, 'salvage', 1));
  assert(purchase(s, 'salvage', 2));
  assert(validState(s));
  assert(!study(s, 2));
});
test('A complete seeded crossing with reloads, all bosses, drafts and permanent progress', () => {
  let s = start(68438);
  for (let wave = 1; wave <= 12; wave++) {
    const f = departure(s);
    assert.equal(records(f).wave, wave - 1);
    let boss = false;
    play(s, f, 150, () => {
      if (f.bolt && Math.abs(carX(f, f.bolt.i) - f.bolt.x) < 30) f.gear = f.x > 0 ? -1 : 1;
      boss ||= f.foes.some((e) => e.type === 5);
      if (f.foes.length >= 3 || f.foes.some((e) => e.type === 5)) cast(f);
      const job = f.r.cars.findIndex((c, i) => f.systems[i].heat || c.hp < f.systems[i].max - 15);
      send(f, job >= 0 ? job : 1);
    });
    assert.equal(boss, wave % 3 === 0);
    assert.equal(f.end, 'clear');
    settle(s, f);
    assert.equal(s.best.wave, wave);
    assert(validState(s));
    if (!s.run) break;
    const r = s.run;
    if (r.stage === 'draft') {
      const picks = choices(r);
      assert.equal(new Set(picks).size, 3);
      assert.deepEqual(choices(structuredClone(r)), picks);
      assert(claim(r, picks[0]));
      assert(!claim(r, picks[0]));
    }
    if (r.cars.length < 6) purchase(s, 'couple', [3, 6, 8][r.cars.length - 3]);
    for (const i of [1, 1, 3, 4, 5]) purchase(s, 'upgrade', i, 1);
    r.stage = 'fight';
    s = JSON.parse(JSON.stringify(s));
    assert(validState(s));
  }
  assert.equal(s.best.wave, 12);
  assert.equal(s.run, null);
  assert.equal(s.cinders, 24);
  const score = s.best.score;
  for (let i = 0; i < 4; i++) assert(study(s, 4));
  assert(!study(s, 4));
  assert(embark(s, 6, 1));
  assert.equal(s.best.score, score);
  const f = departure(s);
  f.r.cars[0].hp = 0;
  tick(f, s, 1 / 60);
  assert.equal(f.end, 'lost');
  settle(s, f);
  assert.equal(s.run, null);
  assert(validState(s));
});
