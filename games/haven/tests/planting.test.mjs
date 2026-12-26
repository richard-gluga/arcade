import { test } from 'node:test';
import assert from 'node:assert/strict';
import { piece, green, roofPlant, planting, items } from '../catalogue.js';
import { gardenLayout, insidePlate, sitsOn, sheltered, cover, plateHeight } from '../planting.js';
import { locateY, enclose, sculpt } from '../design.js';
import { changeSupport, dimensions, followTerrain } from '../snapping.js';
import { partsFor } from '../finishes.js';
import { Studio, locate, newPiece } from '../editor.js';
import { activities } from '../activities.js';
import { walkmap } from '../walkmap.js';
import { validPlot } from '../contract.js';
const lot = (...items) => ({ name: 'Retreat', light: 1, items });
const plant = (plot, id, point = { x: 0, z: 0 }, index = 0, extra = {}) =>
  locate({ ...newPiece(id, 0), ...extra }, { x: 7, z: 5 }, { id: index, point }, plot, false);

test('The full garden and indoor plant collections can root on an upstairs balcony', () => {
  const balcony = piece(46, 1, 2, 43, { f: 1, y: 5, h: 200, w: 150, v: 2 });
  const plot = lot(balcony);
  const ids = items.filter((it) => planting(it.id));
  assert.equal(ids.length, 160);
  for (const it of ids) {
    const { p, guide } = plant(plot, it.id, { x: 1.2, z: 2.2 });
    assert.deepEqual([p.x, p.z, p.y, p.f], [120, 220, 26, 1], it.name);
    assert(guide.startsWith('On balcony'));
    assert(sitsOn(plot, p, balcony));
  }
  const tree = plant(plot, 160, { x: 1, z: 2 }).p;
  assert(tree.h < 100);
  assert(insidePlate(balcony, plant(plot, 180, { x: 2.34, z: 1.3 }).p));
  assert(locate(newPiece(180, 1), { x: 0, z: 0 }, null, plot, false).blocked);
  assert(!locate(newPiece(180, 1), { x: 0, z: 0 }, null, plot, false, -1, false).blocked);
});

test('Rotating, resizing and moving a deck carries plants using the original planting point', () => {
  const deck = piece(46, 0, 0);
  const plot = lot(deck, piece(180, 0, 0, 0, { y: 70 }));
  plot.items.push(plant(plot, 195, { x: 0.5, z: 0 }).p);
  const moved = changeSupport(plot, 0, { ...deck, f: 1, r: 90, x: 320, z: 105, w: 200, h: 200 });
  const [support, other, p] = moved.items;
  assert.deepEqual([p.x, p.z, p.r, p.y, p.f], [320, 5, 90, 21, 1]);
  assert(sitsOn(moved, p, support));
  assert.deepEqual(other, plot.items[1]);
  assert.equal(changeSupport(plot, 0, null).items.at(-1).y, 0);
});

test('Roof plants follow ceiling changes, ignore terrain, and never block a room or attract residents below', () => {
  const roof = piece(35, 0, 0, 0, { y: 300, f: 1 });
  const plot = { ...lot(roof, piece(24, 0, 0, 0, { f: 1 })), rise: [300, 360, 400, 310] };
  const top = plant(plot, 160).p;
  assert(roofPlant(top));
  assert.equal(top.y, 315);
  assert(Math.abs(locateY(plot, top) - 7.75) < 0.001);
  const before = walkmap(plot);
  plot.items.push(top);
  plot.rise[2] = 440;
  assert(sitsOn(plot, top, roof));
  const after = walkmap(plot);
  assert.deepEqual(after.walk, before.walk);
  assert(!activities(plot, after).some((job) => job.id === 2));
  const removed = changeSupport(plot, 0, null);
  assert(!roofPlant(removed.items.at(-1)));
  assert.equal(removed.items.at(-1).y, 9);
  const low = lot({ ...roof, f: 0 });
  low.items.push(plant(low, 172).p);
  const changed = followTerrain(low, sculpt(undefined, { x: 0, z: 0 }, 0));
  assert.equal(locateY(changed, changed.items[1]), locateY(low, low.items[1]));
});

test('An indoor bed is protected from weather and a new tree fits under the ceiling', () => {
  const plot = lot(piece(24), piece(256, 0, 0, 0, { y: 300 }));
  const p = plant(plot, 160).p;
  assert(p.h < 100 && p.h === p.w && p.w === p.d);
  assert(p.h * dimensions(160).top + p.y < 300);
  assert.equal(plant(plot, 160, undefined, 0, { w: 80 }).p.h, 100);
  assert(sheltered(plot, p, plot.items.filter(cover)));
  assert(!sheltered(plot, { ...p, x: 400 }, plot.items.filter(cover)));
  assert(partsFor(p, 3, true).every((part) => !part.exposed && part.key !== 'leaf'));
  plot.items.push(p);
  const job = activities(plot, walkmap(plot)).find((j) => j.kind === 'garden');
  assert.equal(job.outside, false);
});

test('Four editable borders follow concave, rotated, mirrored custom roofs and preserve their finish', () => {
  const shape = enclose([
    { x: -3, z: -3 },
    { x: 3, z: -3 },
    { x: 3, z: 0 },
    { x: 0, z: 0 },
    { x: 0, z: 3 },
    { x: -3, z: 3 },
  ]);
  const roof = { ...shape.at(-1), v: 2, r: 29, w: 141, d: 124, m: '05' };
  const plot = lot(roof);
  for (const style of [1, 2, 3, 4]) {
    const { next, count } = gardenLayout(plot, 0, style);
    const [turf, ...plants] = next.items;
    assert.equal(turf.v, 3);
    assert.equal(plateHeight(turf), 0.17);
    assert.equal(partsFor(turf)[0].surface, 19);
    assert(count > 8 && count === plants.length);
    assert(plants.every((p) => sitsOn(next, p, turf)));
    assert(validPlot(JSON.parse(JSON.stringify(next))));
    const cleared = gardenLayout(next, 0, -1).next;
    assert.deepEqual(cleared.items[0], roof);
    assert.deepEqual(cleared.items.slice(1), plants);
    assert.equal(gardenLayout(next, 0, style).count, 0);
  }
});

test('Converting a pitched roof or glass canopy is one undoable edit and a lawn uses no extra slots', () => {
  for (const i of [32, 33, 34, 36, 37, 38]) {
    const plot = lot(piece(i, 0, 0, 0, { y: 300 }));
    if (i !== 36) assert(plant(plot, 180).blocked);
    const studio = new Studio({ active: 0, plots: [plot], placed: 0 });
    const lawn = gardenLayout(plot, 0, 0);
    assert.equal(lawn.next.items.length, 1);
    assert(green(lawn.next.items[0]));
    const { next, count } = gardenLayout(plot, 0, 3);
    assert(studio.edit(next, count));
    assert.equal(studio.plot.items[0].i, 35);
    assert.equal(studio.state.placed, studio.plot.items.length - 1);
    assert(studio.rewind());
    assert.deepEqual(studio.plot, plot);
    assert(studio.rewind(true));
    assert.deepEqual(studio.plot, next);
  }
});

test('Sculpting leaves a supported bed level and removing an upstairs balcony lowers its pots', () => {
  const plot = lot(piece(46, 0, 0, 0, { y: 158 }), piece(46, 0, 0, 0, { f: 1 }));
  plot.items.push(plant(plot, 180).p, plant(plot, 195, undefined, 1).p);
  const raised = followTerrain(plot, sculpt(undefined, { x: 0, z: 0 }, 0, 2, 10));
  assert(sitsOn(raised, raised.items[2], raised.items[0]));
  const removed = changeSupport(raised, 1, null);
  assert.equal(removed.items.at(-1).f, 0);
  assert(sitsOn(removed, removed.items.at(-1), removed.items[0]));
});
