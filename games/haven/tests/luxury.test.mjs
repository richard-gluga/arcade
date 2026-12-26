import { test } from 'node:test';
import assert from 'node:assert/strict';
import { items, piece, activityLabel } from '../catalogue.js';
import { validPiece, catalogueSize } from '../contract.js';
import { worldPiece, emptyLand, elevation } from '../design.js';
import { partsFor } from '../finishes.js';
import { poseMatrix } from '../fittings.js';
import { settle, grade } from '../snapping.js';
import { locate } from '../editor.js';

test('Luxury IDs append to the original catalogue, with distinct assemblies and persistent finishes', () => {
  const layouts = new Set();
  assert.equal(items[2319].style, 9);
  for (const item of items.slice(2320)) {
    const p = piece(item.id, 0, 0, 90, { v: 3, m: '0c023f' });
    assert.equal(item.category, 'Luxury');
    assert(validPiece(p));
    assert.equal(p.i, 2320 + layouts.size);
    layouts.add(JSON.stringify(partsFor(p).map((part) => [part.key, part.m.elements])));
  }
  assert.equal(layouts.size, 48);
  assert(!validPiece(piece(catalogueSize)));
});
test('Rotated garage bays support independently chosen cars, reject occupied bays and allow free build', () => {
  const plot = { items: [piece('Showroom garage', 1, 1, 90)] };
  const car = piece('Roadster');
  const a = locate(car, { x: 0.56, z: -0.55 }, null, plot, false);
  assert.equal(a.guide, 'Garage bay');
  assert.deepEqual([a.p.x, a.p.z, a.p.y, a.p.r], [100, -70, 10, 90]);
  plot.items.push(a.p);
  assert(locate(car, { x: 1, z: -0.8 }, null, plot, false).blocked);
  assert.equal(locate(car, { x: 1, z: 2.5 }, null, plot, false).blocked, false);
  assert(!locate(car, { x: 1, z: -0.8 }, null, plot, false, -1, false).blocked);
});
test('Suite footprints snap inside the boundary, avoid overlaps and protect the slab', () => {
  const plot = { items: [], land: emptyLand() };
  const { p } = settle(plot, piece('Tennis court', 19, 19, 90));
  assert.deepEqual([p.x, p.z], [900, 1400]);
  assert(settle({ ...plot, items: [p] }, piece('Private gym', 8, 14)).blocked);
  const slab = piece(24);
  const { p: lift } = settle({ ...plot, items: [slab] }, piece('Glass elevator'));
  assert.equal(lift.y, 8);
  const land = grade({ ...plot, items: [slab, lift] }, [lift]).land;
  assert.equal(elevation(land, 0, 0), 0);
  assert.equal(worldPiece({ rise: [245, 315, 440, 330] }, { ...lift, f: 1 }).y, 323);
  assert(Math.abs(worldPiece({ rise: [245, 315, 440, 330] }, { ...lift, f: 1 }).h - 440 / 3) < 1e-5);
});
test('The ten pins fall after the ball arrives and resetting preserves the original layout', () => {
  const lane = piece('Bowling alley');
  const pins = partsFor(lane).filter((a) => a.motion?.type === 'pins');
  assert.equal(new Set(pins.map((p) => [p.motion.x, p.motion.z].join())).size, 10);
  assert.equal(activityLabel(lane), 'Roll ball');
  assert.equal(activityLabel({ ...lane, v: 3 }), 'Reset pins');
  const { motion, m } = pins[0];
  assert(poseMatrix(motion, 1, true).clone().multiply(m).equals(m));
  assert(!poseMatrix(motion, 3, true).clone().multiply(m).equals(m));
  assert(poseMatrix(motion, 3, false).clone().multiply(m).equals(m));
  const panel = partsFor(piece('Four-car garage')).find((a) => a.motion?.type === 'door');
  assert(poseMatrix(panel.motion, 2, true).clone().multiply(panel.m).elements[13] > 2.65);
});
