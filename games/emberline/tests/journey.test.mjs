import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, validState } from '../progress.js';
import { embark, departure, tick, settle, purchase, send } from '../train.js';
import { power, useSkill, journey, progress } from '../crew.js';
import {
  switchLine,
  routeId,
  routes,
  prepare,
  discover,
  shunt,
  connections,
  links,
  tools,
} from '../railway.js';
import { awaken } from '../guardians.js';
function station(wave = 2) {
  const s = emptyState();
  embark(s, 871);
  Object.assign(s.run, {
    wave,
    stage: 'station',
    scrap: 2600,
    relics: [3, 5, 8].slice(0, Math.floor((wave - 1) / 3)),
  });
  return s;
}
function drive(s, f, t) {
  for (let i = 0; i < t * 60 && !f.end; i++) tick(f, s, 1 / 60);
}
test('All junctions lock, check actual speed and pay their reward at most once', () => {
  for (const [id, route] of routes.entries()) {
    const s = station([2, 4, 7, 10][id >> 1]);
    const r = s.run;
    assert(switchLine(r, id % 2));
    assert.equal(routeId(r), id);
    r.stage = 'fight';
    assert.equal(switchLine(r, 0), false);
    const f = departure(s);
    f.gear = route[2];
    f.next = f.storm = f.leakAt = Infinity;
    drive(s, f, f.signAt + 0.25);
    assert(f.checkpoint);
    drive(s, f, f.checkpoint.left + 0.1);
    assert(f.paidStop);
    assert.equal(f.r.report.stops, 1);
    const scrap = f.r.scrap;
    drive(s, f, 5);
    assert.equal(f.r.scrap, scrap);
    assert.equal(r.report.stops, 0);
    f.end = 'clear';
    settle(s, f);
    assert(validState(s));
    assert.equal(s.run.report.stops, 1);
    assert.equal(s.cinders, 1 + f.earned);
    assert.equal(s.run.report.passengers, f.passengers);
    assert.equal(settle(s, f), undefined);
    assert.equal(switchLine(s.run, 0), false);
  }
  const f = departure(station());
  f.checkpoint = { left: 0.01, steady: 0, target: 1 };
  f.gear = 1;
  let hits = 0;
  journey(f, 1 / 60, () => hits++);
  assert.equal(hits, 1);
  assert(!f.paidStop);
});
test('Training, kit selection, unique crew effects, steam and cooldowns', () => {
  for (let i = 0; i < 4; i++) {
    const s = emptyState();
    assert.equal(prepare(s, i, true), false);
    s.cinders = 15;
    for (let j = 0; j < 3; j++) assert(prepare(s, i, true));
    assert.equal(s.cinders, 0);
    assert(!prepare(s, i, true));
    embark(s, 774);
    assert(!prepare(s, i, false));
    const f = departure(s);
    f.systems[1].heat = 1;
    f.r.cars[1].hp = 0;
    f.burst = 10;
    assert(useSkill(f));
    assert.equal(f.steam, i === 1 ? 47 : 35); // Dousing returns 12 steam.
    assert(!useSkill(f));
    if (!i) {
      assert.equal(f.r.cars[1].hp, 84);
      assert(f.systems[1].armour > 0);
    }
    if (i === 1) {
      assert.equal(f.r.rescues, 1);
      assert.equal(f.r.cars[1].hp, 30);
    }
    if (i === 2) {
      drive(s, f, 0.65);
      assert(f.drone > 0 && f.r.cars[1].hp > 0);
    }
    if (i === 3) assert(f.turbo > 0 && f.burst === 0 && f.gear === -1);
  }
});
test('Each car has a usable power gated by position, steam and disabled systems', () => {
  for (let id = 0; id < tools.length; id++) {
    const s = station();
    if (id) assert(purchase(s, 'couple', id));
    const f = departure(s);
    f.person = f.dest = id ? 3 : 0;
    f.foes = [{ hp: 1000 }];
    f.systems[f.person].ice = 1;
    assert(!power(f));
    f.systems[f.person].ice = 0;
    assert(power(f));
    assert(!power(f));
    assert.equal(f.steam, 25);
    f.tool = 0;
    assert(!power(f));
    if (id === 8) assert.equal(f.foes[0].hp, 720);
  }
});
test('Shunting protects the locomotive and records adjacent discoveries once', () => {
  for (const [id, [a, b]] of links.entries()) {
    const s = station(),
      r = s.run;
    if (a) purchase(s, 'couple', a);
    purchase(s, 'couple', b);
    if (!a) assert(shunt(r, 3, 1));
    assert(connections(r.cars).includes(id));
    assert(discover(s) & (1 << id));
    assert.equal(discover(s), 0);
    assert(!shunt(r, 0, 1));
    assert(!shunt(r, 1, 0));
    r.stage = 'fight';
    assert(!shunt(r, 1, 2));
    assert(validState(s));
  }
});
test('A leaking car can be saved by the engineer or rupture and damage the engine', () => {
  const s = station(),
    a = departure(s),
    b = departure(s);
  for (const f of [a, b]) {
    f.storm = f.next = Infinity;
    f.manual = true;
    drive(s, f, f.leakAt + 0.25);
    assert(f.leak);
  }
  send(a, a.leak.i);
  drive(s, a, 1);
  assert(progress(a) > 0);
  drive(s, a, 7);
  drive(s, b, b.leak.left + 0.1);
  assert(!a.leak);
  assert.equal(a.r.report.damage, 0);
  assert(b.r.report.damage > 0);
  assert(a.r.scrap > b.r.scrap);
});
test('Four guardians have separately breakable modules, phase changes and dodgeable attacks', () => {
  for (let d = 0; d < 4; d++) {
    const s = station(3 + d * 3),
      f = departure(s);
    f.next = f.storm = f.leakAt = f.signAt = Infinity;
    const boss = { type: 5, x: 0, y: 0.8, hp: 2000, max: 2000, age: 0, slow: 0, burn: 0, flash: 0 };
    f.foes.push(boss);
    awaken(f, boss);
    const part = f.foes[1];
    assert(part.part);
    part.hp = 0;
    boss.hp = 970;
    drive(s, f, 0.6);
    assert.equal(boss.phase, 2);
    assert.equal(boss.armoured, false);
    assert.equal(f.r.report.parts, 1);
    if (d === 2) {
      assert(f.bolt);
      f.gear = -1;
      drive(s, f, 1.95);
      assert.equal(f.dodges, 1);
    }
    if (d === 1) assert(f.frost > 0);
    assert(boss.aim);
    f.gear = 1;
    drive(s, f, f.boss.aim.left + 0.1);
    assert(f.events.some((x) => x.type === 'evade'));
    assert(!f.systems.some((sys) => sys.heat || sys.ice));
  }
});
test('All five couplers change live damage, speed or resources and go offline when their neighbour fails', () => {
  function sample(id, connected) {
    const [a, b] = links[id],
      s = station();
    const types = id === 4 ? [0, 8, 1] : [0, a, b];
    s.run.cars = types.map((type) => ({ type, hp: 84, rank: 1, path: 0 }));
    const f = departure(s);
    const i = id === 2 ? 1 : types.length - 1 - (id === 4 ? 1 : 0);
    const neighbour = id === 2 ? 2 : i - 1;
    if (!connected) f.systems[neighbour].ice = 1;
    f.systems.forEach((x) => (x.clock = 30));
    f.r.cars[0].hp = f.systems[0].max;
    f.systems[i].clock = 0;
    f.manual = true;
    f.next = Infinity;
    f.foes.push({
      x: 0,
      y: 1,
      type: 0,
      hp: 1000,
      max: 1000,
      age: 0,
      i: 0,
      slow: 5,
      burn: 0,
      flash: 0,
      attack: 0,
    });
    drive(s, f, id === 3 ? 0.36 / f.tempo : id === 2 ? 0.55 : 0.05);
    return { damage: 1000 - f.foes[0].hp, shield: f.shield, steam: f.steam, scrap: f.r.scrap };
  }
  for (let id = 0; id < 5; id++) {
    const active = sample(id, true),
      off = sample(id, false);
    if (id === 1) assert(active.shield > off.shield);
    else assert.equal(active.damage, (id === 0 ? 3 : 2) * off.damage);
    if (id === 2) assert.equal(off.scrap - active.scrap, 1);
    if (id === 4) assert(Math.abs(off.steam - active.steam - 2) < 0.0001);
  }
});
