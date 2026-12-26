import { test } from 'node:test';
import assert from 'node:assert/strict';
import { piece } from '../catalogue.js';
import { starter } from '../plots.js';
import { walkmap, local } from '../walkmap.js';
import { walker, label, openThreshold, inDoor } from '../walk.js';
import { createLife } from '../life.js';
import { resident } from '../residents.js';

test('Both furnished homes start facing a reachable entrance, and a closed door stops a long step', () => {
  for (const n of [0, 1]) {
    const map = walkmap(starter(n)),
      player = walker(map);
    const a = player.start({ x: 0, z: 1.65 }, 0, false);
    assert(!map.indoor[map.toCell(a)]);
    const b = player.move(a, 0, -4);
    assert(b.z > 2.25 && b.z < 2.4);
    assert(!inDoor(map.doors[0].p, b));
    const held = walker(map, () => true);
    assert(held.move(b, 0, -1).z < 1.5);
    map.doors[0].p.v = 1;
    assert.equal(label(map.doors[0].p), 'Close door');
    const c = player.move(b, 0, -1);
    assert(c.z < 1.5 && map.indoor[map.toCell(c)]);
    assert(c.y > 0);
  }
});
test('Rotated mirrored doors block passage and clear line of sight is required to close them', () => {
  for (const r of [0, 45, 90, 180, 270]) {
    const p = piece(18, 2, 0, r, { v: 2, w: 125, d: 80 });
    const player = walker(walkmap({ items: [p] }));
    const a = { ...local(p, 0, 1.25), y: 0 },
      b = local(p, 0, -1.25);
    const d = { x: b.x - a.x, z: b.z - a.z };
    const ray = { origin: a, direction: { x: d.x / 2, z: d.z / 2 } };
    assert(!openThreshold(p, ray, 0.9));
    assert(Math.abs(openThreshold(p, ray, 3) - 1) < 0.001);
    const stop = player.move(a, d.x, d.z);
    assert(Math.hypot(stop.x - b.x, stop.z - b.z) > 1);
    p.v = 3;
    const end = player.move(a, d.x, d.z);
    assert(Math.hypot(end.x - b.x, end.z - b.z) < 0.01);
  }
});
test('Slide along walls, stop at furniture, water, plot limits and upper floor edges', () => {
  const p = walker(walkmap({ items: [piece(0), piece(48, 4, 0), piece(24, 0, 0, 0, { f: 1 })] }));
  const a = p.move(p.safe({ x: 0, z: 2, f: 0 }), 0.6, -3);
  assert(a.z > 0.25 && a.x > 0.55);
  assert(p.move(p.safe({ x: 4, z: 2, f: 0 }), 0, -3).z > 0.25);
  assert(p.move(p.safe({ x: 0, z: 0, f: 1 }), 0, 8).z < 1.13);
  assert(p.move(p.safe({ x: 3, z: 11, f: 0 }), 44, 0).x <= 19.75);
  assert(!walker(walkmap(starter(1))).safe({ x: 0, z: 6, f: 0 }, 0.05));
  assert(!walker(walkmap({ items: [], land: '804'.repeat(1681) })).start({ x: 0, z: 0 }, 0, false));
});
test('Stairs offer both directions only where there is a usable landing', () => {
  const m = walkmap(starter(1)),
    p = walker(m),
    stair = m.stairs[0];
  const arrival = p.landing(stair.to).stair.from;
  assert(!m.doors.some(({ p }) => inDoor(p, arrival)));
  assert(!p.landing({ ...stair.from, z: 2.5 }, stair.id));
  m.doors.forEach(({ p }) => (p.v = 1));
  assert.equal(p.landing(stair.from).label, 'Go upstairs');
  assert.equal(p.landing(stair.to).label, 'Go downstairs');
  assert.equal(p.landing({ ...stair.from, z: 14 }, stair.id), undefined);
  assert.equal(walkmap({ items: [piece(45)] }).stairs.length, 0);
});
test('A greeting pauses a routine without changing the save or losing the activity on a switch change', () => {
  for (const kind of [0, 4, 10, 11]) {
    const plot = {
      light: 1,
      household: [resident(0, kind)],
      items: [piece(144, 0, -2), piece(48, 0, 1, 180), piece(17, 3, 4)],
    };
    const before = structuredClone(plot),
      life = createLife(plot);
    life.tick(2);
    const a = life.actors[0],
      q = { ...a, z: a.z + 0.7 },
      job = a.job;
    assert.equal(life.greet(0, { ...q, x: a.x + 5 }, 'wave'), false);
    assert.equal(life.greet(0, q, kind ? 'cuddle' : 'wave'), true);
    const start = life.status()[0];
    life.tick(0.8);
    assert.deepEqual(life.status()[0], start);
    life.reset({ ...plot, items: plot.items.map((p) => ({ ...p, v: 1 })) });
    assert.equal(life.actors[0].job, job);
    assert.equal(life.map.doors[0].p.v, 1);
    assert.equal(label(life.map.doors[0].p), 'Close door');
    life.tick(5);
    assert(!life.actors[0].visitor);
    assert.deepEqual(plot, before);
  }
});
