import { test } from 'node:test';
import assert from 'node:assert/strict';
import { piece } from '../catalogue.js';
import { locate, newPiece, Studio } from '../editor.js';
import { drawSnap, ends, followTerrain, grade, settle, changeSupport } from '../snapping.js';
import { baseY, enclose, locateY, elevation, sculpt, tile } from '../design.js';
import { shapeLand, forms, linear } from '../landforms.js';
import { validPlot } from '../contract.js';

const lot = (...items) => ({ name: 'Workshop', light: 1, items });
const snap = (plot, id, x, z, r = 0, extras = {}) =>
  locate({ ...newPiece(id, 0), r, ...extras }, { x, z }, null, plot, false);
const point = { x: 0, z: 0 };

test('Snap ends, T junctions and corners on the same level, including rotated or scaled parts', () => {
  const plot = lot(piece(1, 0, 0, 0, { w: 140, y: 20 }));
  for (const [x, z, r, cx, cz] of [
    [2.35, 0.2, 0, 240, 0],
    [1.3, 0.85, 90, 140, 100],
    [0.12, 0.95, 90, 10, 100],
  ]) {
    const { p, guide } = snap(plot, 0, x, z, r);
    assert(guide);
    assert.deepEqual([p.x, p.z, p.y], [cx, cz, 20]);
  }
  assert(snap(plot, 0, 0, 0).blocked);
  const fence = lot(piece(220, 0, 0, 35));
  const joint = snap(fence, 221, 1.7, -1.1, 35);
  assert.equal(joint.guide, 'End joined');
  assert(
    Math.hypot(
      ends(joint.p)[0].x - ends(fence.items[0])[1].x,
      ends(joint.p)[0].z - ends(fence.items[0])[1].z,
    ) < 1,
  );
  assert(!snap(plot, 0, 2.3, 0.15, 0, { f: 1 }).guide);
  assert.equal(locate(newPiece(0, 0), { x: 2.35, z: 0.15 }, null, plot, false, -1, false).p.z, 15);
  assert.equal(snap(lot(piece(24)), 25, 0.1, 2.13).p.z, 200);
  assert.equal(snap(lot(piece(210)), 212, -1.93, 0.15).p.x, -200);
});

test('Room outlines find existing walls, close corners and align successive points', () => {
  const plot = lot(piece(0));
  assert.equal(drawSnap({ x: 1.18, z: 0.12 }, [], plot, 0).x, 1);
  assert.equal(drawSnap({ x: 2.15, z: 6 }, [{ x: 2, z: 4 }], plot, 0).x, 2);
  const path = [
    { x: 2, z: 2 },
    { x: 2, z: 4 },
    { x: 5, z: 4 },
  ];
  assert.equal(drawSnap({ x: 2.36, z: 2.08 }, path, plot, 0, true).guide, 'Close room');
});
test('Furniture rests on the real floor or deck, slides clear of walls and other scaled cabinets', () => {
  assert.equal(snap(lot(), 48, 0, 0).p.y, 0);
  const room = enclose([
    { x: -3, z: -3 },
    { x: 3, z: -3 },
    { x: 3, z: 3 },
    { x: -3, z: 3 },
  ]);
  assert.equal(snap(lot(...room), 48, 0, 0).p.y, 8);
  assert.equal(snap(lot(piece(259)), 48, 0, 0).p.y, 215);
  assert.equal(snap(lot(piece(260, 0, 0, 0, { h: 200 })), 48, 0, 0).p.y, 310);
  assert.equal(snap(lot(piece(1)), 88, 0, 0.21).p.z, 57);
  assert.equal(snap(lot(piece(88, 0, 0, 0, { w: 120 })), 88, 0.94, 0.08).p.x, 111);
  assert.equal(snap(lot(piece(88, 0, 0, 0, { f: 1 })), 88, 0.94, 0.08).p.x, 95);
  assert.equal(snap(lot(piece(0, 0, 0, 0, { y: 80 })), 32, 1.5, 0).p.y, 380);
  const custom = lot(piece(64, 0, 0, 0, { f: 1 }));
  custom.rise = [300, 360, 400, 310];
  const result = locate(newPiece(140, 1), point, { id: 0, point, y: 4.04 }, custom, false);
  assert.equal(baseY(custom, 1), 3.6);
  assert.equal(result.p.y, 44);
  assert.equal(settle(custom, { ...result.p, f: 0 }, -1).p.y, 0);
});
test('Tabletop decor travels with a resized, rotated or removed table and undo restores the group', () => {
  const table = piece(64),
    vase = piece(140, 0.2, 0, 0, { y: 44 });
  const plot = lot(table, vase, piece(48, 4, 0));
  const moved = changeSupport(plot, 0, { ...table, x: 100, z: 200, r: 90, h: 200 });
  assert.deepEqual(moved.items[1], { ...vase, x: 100, z: 180, r: 90, y: 89 });
  assert.equal(moved.items[2], plot.items[2]);
  assert.equal(changeSupport(plot, 0, null).items[0].y, 0);
  const s = new Studio({ active: 0, placed: 2, plots: [plot] });
  assert(s.place(0, { ...table, x: 300 }));
  assert.equal(s.plot.items[1].x, 320);
  s.rewind();
  assert.deepEqual(s.plot, plot);
});
test('Every landform round-trips at plot edges and remains brush-editable', () => {
  for (const [k, [name, tip, span, h]] of forms.entries()) {
    const path = linear(k) ? [{ x: -20, z: 20 }, point, { x: 20, z: -18 }] : [point];
    const land = shapeLand(null, k, path, span, h);
    assert(validPlot({ ...lot(), land }), name);
    assert.notEqual(elevation(land, 0, 0), 0, name);
    assert.equal(elevation(sculpt(land, point, 3, 2, 2, 0), 0, 0), 0);
    if (k === 0 || k === 2) assert.equal(tile(land, 20, 20) & 15, 4);
  }
});
test('Terrain conforms to a new level foundation, leaves homes intact and lifts outdoor objects', () => {
  const hill = shapeLand(null, 1, [point], 6, 5);
  const floor = piece(24, 0, 0, 0, { y: 200 });
  const flat = grade({ ...lot(floor), land: hill }, [floor]);
  assert.equal(elevation(flat.land, 0.5, 0.5), 2);
  assert.equal(snap(flat, 48, 0, 0).p.y, 208);
  const lake = shapeLand(null, 2, [point], 6, 2);
  assert.equal(elevation(followTerrain(flat, lake).land, 0.5, 0.5), 2);
  const moved = followTerrain(lot(piece(48), piece(165)), hill);
  assert(Math.abs(locateY(moved, moved.items[0]) - elevation(hill, 0, 0)) < 0.005);
  assert.equal(locateY(moved, moved.items[1]), elevation(hill, 0, 0));
  const water = { ...lot(), land: lake };
  assert(Math.abs(locateY(water, snap(water, 207, 0, 0).p) + 0.05) < 0.001);
});

test('Direct endpoint taps extend runs, and floors, windows, columns and beams share wall anchors', () => {
  const lot1 = lot(piece(0));
  assert.equal(snap(lot1, 0, 1.1, 0.1).p.x, 200);
  assert.equal(snap(lot1, 24, 0.1, 0.85).p.z, 100);
  assert.equal(snap(lot1, 8, 0.15, 0.15).replace, 0);
  assert.equal(snap(lot1, 41, 0.9, 0.1).p.x, 100);
  assert.equal(snap(lot(piece(41)), 42, 2.05, 0.05).p.y, 300);
  const chair = piece(57),
    floor = piece(25);
  const floored = changeSupport(lot(chair), 1, floor);
  assert.equal(floored.items[0].y, 8);
  assert.equal(changeSupport(floored, 1, null).items[0].y, 0);
});
