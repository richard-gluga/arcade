import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyState } from '../progress.js';
import { embark, departure, tick, targetsFor } from '../train.js';

function contact(x, hp = 100) {
  return { x, y: 0.8, type: 0, hp, max: hp, i: 0, age: 0, slow: 0, flash: 0, burn: 0, attack: 0, frozen: 10 };
}
function range(kind, foes, { path = 0, linked = false } = {}) {
  const s = emptyState();
  embark(s, 42);
  s.run.wave = 7;
  // Place the test weapon behind the shield unless we're checking Live rail.
  const i = linked ? 1 : 2;
  s.run.cars[1].type = 4;
  Object.assign(s.run.cars[i], { type: kind, path, rank: path ? 3 : 1 });
  const f = departure(s);
  f.next = f.storm = f.leakAt = f.signAt = Infinity;
  f.systems[i].clock = 0;
  f.manual = true;
  f.foes = foes;
  return { f, step: (dt = 0.01) => tick(f, s, dt), shot: () => f.events.find((e) => e.type === 'shot') };
}

test('Vulcan fires twice before the railgun reloads and respects a marked target', () => {
  const near = contact(-65),
    far = contact(130);
  const { f, step } = range(1, [near, far]);
  step();
  assert.equal(near.hp, 94);
  f.mark = far;
  step(0.44);
  assert.equal(far.hp, 92.8);
  assert.equal(near.hp, 94);
});

test('Railgun aims at the strongest and spends only the remainder of the round on penetration', () => {
  const light = contact(-65, 10),
    strong = contact(120, 25),
    second = contact(0, 20);
  const { f, step, shot } = range(8, [light, strong, second]);
  assert.equal(targetsFor(f, 2)[0], strong);
  step();
  assert.deepEqual(shot().hits, [strong]);
  assert.deepEqual(shot().pierced, [{ from: strong, to: second }]);
  assert.equal(second.hp, 9);
  assert.equal(light.hp, 10);
  assert.equal(f.systems[2].clock, 1.54);
  step(1.5);
  assert.equal(f.kills, 1);
});

test('Live rail spends flux on a second slug only when the primary contact survives', () => {
  for (const hp of [100, 30]) {
    const target = contact(0, hp);
    const { f, step } = range(8, [target], { linked: true });
    step();
    assert.equal(target.hp, hp - (hp === 100 ? 72 : 36));
    assert.equal(Math.floor(f.steam), hp === 100 ? 63 : 65);
  }
});

test('Arc tower takes the closest unstruck contact at each hop from the mark', () => {
  const foes = [-65, 10, 42, 65, 100].map((x) => contact(x));
  const { f, step, shot } = range(3, foes);
  f.mark = foes[4];
  step();
  assert.deepEqual(shot().hits, [foes[4], foes[3], foes[2]]);
  assert.equal(foes[0].hp, 100);
});
test('Cryo tank chills just the local cluster, with extended time on Deep ice', () => {
  const foes = [-65, -15, 8].map((x) => contact(x));
  const { step } = range(2, foes, { path: 1 });
  step();
  assert.equal(foes[0].slow, 4);
  assert.equal(foes[1].slow, 4);
  assert.ok(foes[2].slow <= 0);
});
test('Guidance reacquires a moving target after a kill, then damages the cluster once at impact', () => {
  const [first, next, edge, outside] = [-65, -30, 110, 150].map((x) => contact(x));
  const { f, step } = range(6, [first, next, edge, outside]);
  step();
  assert.equal(f.rockets[0].target, first);
  first.hp = 0;
  step(0.2);
  assert.equal(f.rockets[0].target, next);
  next.x = 35;
  step(0.24);
  assert.equal(next.hp, 100);
  assert.equal(edge.hp, 100);
  step(0.02);
  assert.equal(f.rockets.length, 0);
  assert.equal(next.hp, 72);
  assert.equal(edge.hp, 72);
  assert.equal(outside.hp, 100);
  step(0.2);
  assert.equal(next.hp, 72);
  assert.equal(f.events.filter((e) => e.type === 'blast').length, 1);
});
test('Cluster increases missile radius while Napalm ignites the smaller blast area', () => {
  for (const path of [1, 2]) {
    const core = contact(-65),
      edge = contact(60);
    const { step } = range(6, [core, edge], { path });
    step();
    step(0.44);
    step(0.02);
    assert.equal(core.burn > 0, path === 2);
    assert.equal(edge.hp < 100, path === 1);
    assert.ok(edge.burn <= 0);
  }
});
