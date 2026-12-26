import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, validState } from '../progress.js';
import { departure, embark, tick, settle, cast } from '../train.js';
import {
  aimKey,
  aimStep,
  beginAim,
  tag,
  fire,
  supplyReady,
  takeSupply,
  combatStep,
  onKill,
  payload,
} from '../lockshot.js';
import { racks } from '../raid.js';

function encounter(wave = 1, mode = 0) {
  const s = emptyState();
  if (mode) s.best.wave = 12;
  embark(s, 123, mode);
  s.run.wave = wave;
  s.run.relics = [1, 2, 5].slice(0, Math.floor((wave - 1) / 3));
  const f = departure(s);
  f.next = Infinity;
  const advance = (seconds) => {
    for (let i = 0; i < Math.round(seconds * 60); i++) tick(f, s, 1 / 60);
  };
  return { s, f, advance };
}
function drones(f, count = 5) {
  return (f.foes = Array.from({ length: count }, (_, j) => ({
    x: j * 38,
    y: 0.54,
    hp: 500,
    max: 500,
    type: 0,
    flash: 0,
    burn: 0,
  })));
}

test('A single tap fires immediately, then focus works throughout the reload', () => {
  const { f } = encounter();
  const [first, second] = drones(f);
  assert(beginAim(f, first, 7));
  assert(fire(f));
  assert(Math.abs(first.hp - 483.8) < 1e-8);
  assert.equal(f.reload, 4);
  assert(!fire(f));
  assert(!beginAim(f, second, 8));
  assert.equal(f.mark, second);
  assert.equal(second.hp, 500);
  combatStep(f, 4);
  assert(beginAim(f, second, 8));
  second.gone = true;
  assert(!fire(f));
  assert.equal(f.reload, 0);
  assert.equal(f.shots, 1);
});

test('Hold uses bounded slow motion, three unique contacts and only one salvo', () => {
  const { f } = encounter();
  const [a, b, c, d] = drones(f);
  assert(aimKey(f));
  assert(!tag(f, a));
  assert(!tag(f, { ...b }));
  assert(aimStep(f, 0.23) < 0.08);
  assert.deepEqual(f.aim.locks, [a, b]);
  aimStep(f, 0.23);
  assert(!tag(f, d));
  assert(!beginAim(f, b, 9));
  aimStep(f, 1.15);
  assert(!f.aim);
  assert.equal(f.bestLock, 3);
  assert.equal(f.shots, 1);
  assert.equal(a.hp, b.hp);
  assert.equal(b.hp, c.hp);
  assert(Math.abs(500 - a.hp - 12 * 1.35 * 1.3) < 1e-7);
  assert.equal(d.hp, 500);
  assert.equal(aimStep(f, 0.1), 0.1);
  assert(!fire(f));
});

test('Moving clear charges a single shot. Blocking alone gives no stored lightning', () => {
  for (const dodge of [false, true]) {
    const { f, advance } = encounter();
    f.storm = 0;
    advance(0.2);
    if (dodge) f.gear = -1;
    else f.guard = 6;
    advance(4.8);
    assert.equal(f.charged, dodge);
    const [a, b, c, d] = drones(f);
    beginAim(f, a, 1);
    fire(f);
    assert.equal(f.charged, false);
    assert.equal(b.hp < 500, dodge);
    assert.equal(c.hp < 500, dodge);
    assert.equal(d.hp, 500);
    assert.equal(a.hp < 480, dodge);
  }
});

test('Lockshot takes ammo from the occupied car and falls back safely on a jam', () => {
  for (let kind = 0; kind <= 8; kind++) {
    const { f } = encounter();
    if (!kind) f.person = 0;
    else f.r.cars[1].type = kind;
    f.r.cars[0].hp -= 20;
    const hull = f.r.cars[0].hp;
    const [a, b, c, d] = drones(f);
    a.type = 3;
    beginAim(f, a, 1);
    assert(fire(f));
    if (kind === 0) assert(a.y > 0.7);
    if (kind === 1) assert(a.hp < 484);
    if (kind === 2) assert.equal(a.frozen, 1.6);
    if (kind === 3) assert(b.hp < 500 && c.hp < 500 && d.hp === 500);
    if (kind === 4) assert.equal(f.shield, 5);
    if (kind === 5) assert.equal(f.r.cars[0].hp, hull + 6);
    if (kind === 6) assert(b.burn > 1 && c.burn === 0);
    if (kind === 7) {
      for (let j = 0; j < 10; j++) {
        combatStep(f, 4);
        beginAim(f, a, 1);
        fire(f);
      }
      assert.equal(f.r.scrap, 12);
    }
    if (kind === 8) assert.equal(a.hp, 476);
    f.systems[f.person].ice = 1;
    assert.equal(payload(f), 0);
  }
});

test('One supply per fight, deferred through warnings and credited only after a clear', () => {
  const { s, f } = encounter();
  f.kills = 3;
  f.t = 15;
  assert(!supplyReady(f));
  f.t = 17;
  assert(supplyReady(f));
  for (const key of ['bolt', 'aim', 'checkpoint', 'leak', 'practice']) {
    f[key] = {};
    assert(!takeSupply(f, 1));
    f[key] = null;
  }
  f.systems[1].heat = 1;
  assert(!supplyReady(f));
  f.systems[1].heat = 0;
  assert(!takeSupply(f, 2));
  assert(takeSupply(f, 1));
  assert(!takeSupply(f, 0));
  assert.equal(f.r.scrap, 15);
  assert.equal(s.run.scrap, 0);
  assert.equal(departure(s).supply, null);
  f.end = 'clear';
  settle(s, f);
  assert.equal(s.run.scrap, 75);
  assert(validState(s));
  assert.equal(departure(s).supply, null);
  assert(!settle(s, f));
});
test('Supply effects wait for targets, expire with the wave and respect caps', () => {
  for (const id of ['stasis', 'rapid', 'escort', 'repair', 'shield']) {
    const { f, s } = encounter(6);
    assert.deepEqual(f.choices, departure(s).choices);
    f.choices = [id, 'scrap'];
    f.kills = 3;
    f.reload = 3;
    f.shield = 90;
    assert(takeSupply(f, 0));
    combatStep(f, 0.1);
    if (id === 'rapid') assert.equal(f.reload, 1.4);
    if (id === 'shield') assert.equal(f.shield, 100);
    if (id === 'repair') {
      f.r.cars[1].hp -= 3;
      onKill(f);
      assert.equal(f.r.cars[1].hp, 84);
    }
    const [a, b] = drones(f);
    combatStep(f, 0.1);
    if (id === 'escort') {
      assert(a.hp < 500 && b.hp === 500);
      const hp = a.hp;
      combatStep(f, 1);
      assert.equal(a.hp, hp);
    }
    if (id === 'stasis') assert(a.frozen && b.frozen);
    assert(!departure(s).supply);
  }
});
test('Three rival racks can be swept in one pass, without stealing regular targets', () => {
  for (const wave of [5, 8, 11])
    for (const mode of [0, 1]) {
      const { f, advance } = encounter(wave, mode);
      advance(1);
      const [a, b, c] = racks(f);
      const [enemy] = drones(f, 1);
      assert(beginAim(f, c, 2));
      assert(!tag(f, enemy));
      assert.equal(f.mark, null);
      assert(tag(f, b) && tag(f, a));
      assert(fire(f));
      assert.equal(f.raid.paid, 25);
      assert.equal(f.r.scrap, 25);
      assert.equal(enemy.hp, 500);
      assert(!beginAim(f, a, 1));
      assert.equal(racks(f).length, 0);
      f.foes = [];
      advance(7.2);
      assert(!f.events.some((e) => e.type === 'barrage'));
      assert.equal(f.events.filter((e) => e.type === 'heist').length, 1);
    }
});
test('Only surviving racks fire. A well-timed Burst blocks the volley', () => {
  for (const block of [false, true]) {
    const { f, advance } = encounter(5);
    advance(1);
    assert(aimKey(f));
    assert(fire(f));
    assert.equal(f.r.scrap, 5);
    assert.equal(racks(f).length, 2);
    advance(6.5);
    f.shield = 0;
    if (block) assert(cast(f));
    advance(0.65);
    assert.equal(f.events.filter((e) => e.type === 'barrage').length, 2);
    assert.equal(f.r.report.damage > 0, !block);
    assert(!racks(f).length);
  }
});
