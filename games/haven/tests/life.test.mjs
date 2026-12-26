import { test } from 'node:test';
import assert from 'node:assert/strict';
import { piece } from '../catalogue.js';
import { resident, members } from '../residents.js';
import { validPlot } from '../contract.js';
import { room, starter } from '../plots.js';
import { walkmap } from '../walkmap.js';
import { createLife } from '../life.js';
import { cast } from '../characters.js';
import * as T from '../engine.js';
import { discard } from '../kit.js';
const plot = (items = [], kinds = [0], light = 1) => ({
  items,
  name: 'Test',
  light,
  household: kinds.map((k, j) => resident(j, k)),
});
test('Legacy plots, pets, the roster limit and every 3D rig remain valid', () => {
  assert.equal(members({ pet: 2 })[0].kind, 8);
  assert.equal(members({ pet: 1 })[0].kind, 4);
  assert.deepEqual(members({}), []);
  const full = plot(
    [],
    Array.from({ length: 12 }, (_, i) => i),
  );
  assert(validPlot(full));
  assert(!validPlot({ ...full, pet: 1 }));
  for (const field of [
    { kind: 12 },
    { name: ' ' },
    { trait: 10 },
    { kind: 5, trait: 5 },
    { name: 'one\ntwo' },
    { style: 8 },
    { tone: 8 },
    { extra: true },
  ])
    assert(!validPlot({ ...full, household: [{ ...resident(0), ...field }] }));
  const model = cast(members(full), { default: new T.MeshLambertMaterial() });
  const sim = createLife(full);
  sim.tick(3);
  model.draw(sim.actors, () => true, false);
  for (const mesh of model.group.children) assert(mesh.instanceMatrix.array.every(Number.isFinite));
  discard(model.group);
});
test('Only a doorway connects the room to the garden, with working stairs and elevator stops', () => {
  const inside = { x: 0, z: 0, f: 0 },
    outside = { x: 0, z: 6, f: 0 };
  for (const door of [true, false]) {
    const map = walkmap(plot(room(0, 0).map((p) => (p.i === 16 && !door ? { ...p, i: 0 } : p))));
    map.search(inside);
    const end = map.nearby(outside, 0.2, true);
    assert.equal(end > 0, door);
    if (door) assert(map.path(end).some((q) => q.z === 3 && q.x > 0.52));
  }
  const stairs = walkmap(starter(1));
  assert.equal(stairs.search(outside), 0); // This point is underwater at the Lake House.
  stairs.search({ x: 0, z: 3, f: 0 });
  assert(stairs.path(stairs.nearby({ x: 0, z: 1, f: 1 }, 2, true)).some((q) => q.stairs));
  const lift = walkmap(plot([piece(2320), piece(2320, 0, 0, 0, { f: 1 }), piece(24, 0, 2, 0, { f: 1 })]));
  lift.search(outside);
  assert.equal(lift.path(lift.nearby({ x: 0, z: 2, f: 1 }, 0.3, true)).filter((q) => q.lift).length, 2);
});
test('A movie buff uses a facing sofa. Removing the TV cancels the task without altering the furniture.', () => {
  const p = plot([piece(144, 0, -2), piece(48, 0, 1, 180)]);
  p.household[0].trait = 1;
  const orig = structuredClone(p),
    life = createLife(p);
  life.tick(6);
  assert.equal(life.status()[0].label, 'Watching TV');
  assert(life.actors[0].job.sit);
  assert.equal(life.actors[0].job.screen, 0);
  assert.deepEqual(p, orig);
  life.reset({ ...p, items: p.items.slice(1) });
  life.tick(1);
  assert.notEqual(life.status()[0].key, 'tv');
  const blocked = createLife({ ...p, items: [...p.items, piece(0, 0, -1)] });
  blocked.tick(6);
  assert.notEqual(blocked.status()[0].key, 'tv');
});
test('Residents choose swimming lanes, gym equipment and beds in response to the layout and time', () => {
  const swim = createLife(plot([piece(229, 0, 0, 90)], [0, 1]));
  swim.tick(6);
  const first = swim.status();
  assert(first.every((a) => a.phase === 'doing' && a.key === 'swim'));
  assert(Math.abs(first[0].z - first[1].z) > 1);
  swim.tick(3);
  assert(Math.abs(swim.status()[0].x - first[0].x) > 0.4);
  const gym = createLife(plot([piece(2322)]));
  gym.tick(9);
  assert.equal(gym.status()[0].key, 'run');
  const night = createLife(plot([piece(80), piece(229, 5, 0)], [0], 3));
  night.tick(9);
  assert.equal(night.status()[0].key, 'sleep');
});
test('Shared activities are reciprocal and pets initiate independent activities', () => {
  for (const [kinds, expected] of [
    [[0, 0], ['chat chat']],
    [
      [0, 4],
      ['pet cuddle', 'feed treat'],
    ],
    [
      [4, 8],
      ['greet greet', 'chase chase'],
    ],
  ]) {
    const life = createLife(plot([], kinds)),
      events = new Set();
    for (let j = 0; j < 155; j++) {
      life.tick(1);
      const [a, b] = life.status();
      if (a.phase === 'doing' && b.phase === 'doing' && a.partner === 1 && b.partner === 0)
        events.add(a.key + ' ' + b.key);
    }
    for (const action of expected) assert(events.has(action), action);
  }
});
