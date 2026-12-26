import { test } from 'node:test';
import assert from 'node:assert/strict';
import { items, piece } from '../catalogue.js';
import { model } from '../models.js';
import { setFinish, finishAt, partsFor, slabGeometry } from '../finishes.js';
import {
  run,
  arc,
  enclose,
  footprint,
  insideLoop,
  baseY,
  locateY,
  worldPiece,
  sculpt,
  elevation,
  arrange,
  centerOn,
  emptyLand,
} from '../design.js';
import { validPlot, validPiece, validState } from '../contract.js';
import { initial } from '../plots.js';
test('Ten collections have 2,000 different assemblies before paint', () => {
  const signatures = new Set();
  for (const { id, name } of items.slice(320, 2320)) {
    const key = model(id)
      .map((p) => p.key + ':' + p.m.elements.map((n) => Math.round(n * 1000)))
      .join('|');
    assert(!signatures.has(key), name);
    signatures.add(key);
  }
  assert.equal(signatures.size, 2000);
});
test('Dense plots fit the slot with terrain, finishes, groups and new IDs', () => {
  const state = initial();
  for (const p of state.plots) {
    Object.assign(p, {
      site: 8,
      land: emptyLand(),
      pet: 2,
      weather: 4,
      season: 2,
      rise: [500, 300, 340, 285],
      clock: 59,
    });
    p.items = Array.from({ length: 1200 }, (_, i) =>
      piece(2367, -20, 20, 355, { f: -1, m: 'f01232000290', l: 185, v: 3, g: i + 1 }),
    );
    assert(validPlot(p));
  }
  assert(validState(state));
  assert(Buffer.byteLength(JSON.stringify(state)) < 524288);
});
test('Plans close in metres with floor, roof and basement, including non-rectangular cutouts', () => {
  const corners = [
    { x: 0, z: 0 },
    { x: 5, z: 0 },
    { x: 5, z: 2 },
    { x: 1, z: 4 },
  ];
  const kit = enclose(corners);
  assert(kit.every(validPiece));
  const slab = kit.at(-3);
  const shape = slabGeometry(slab);
  assert(shape.attributes.position.count > 0);
  assert(insideLoop({ x: 1, z: 1 }, footprint(slab)));
  assert(!insideLoop({ x: 4, z: 3.7 }, footprint(slab)));
  const plot = { rise: [265, 380, 285, 300] };
  assert.equal(baseY(plot, -1), -2.65);
  assert.equal(worldPiece(plot, kit[0]).h, 380 / 3);
  assert.equal(locateY(plot, kit.at(-1)), 3.8);
  assert.equal(enclose(corners, 2, -1).at(-1).i, 256);
  assert.equal(run(corners[0], corners[1]).length, 3);
  assert(arc(corners[0], corners[2], corners[3]).length > 4);
});
test('Terrain strokes, groups and part-level overrides are immutable and bounded', () => {
  const pt = { x: 0, z: 0 },
    hill = sculpt(null, pt, 0, 3, 10),
    pond = sculpt(hill, pt, 8, 3);
  assert.equal(elevation(hill, 0, 0), 0.5);
  assert(elevation(pond, 0, 0) < 0);
  assert.equal(elevation(sculpt(hill, pt, 3, 2, 0, 2), 0, 0), 2);
  assert(elevation(sculpt(hill, pt, 2, 3), 0, 0) < 0.5);
  const sofa = piece(320),
    set = [sofa, piece(120, 1, 1), piece(304, 4, 4)];
  assert.equal(arrange(set, 'spaceX')[1].x, 200);
  assert.equal(arrange(set, 'mirror')[0].v, 2);
  assert.equal(centerOn(set, pt)[0].x, -167);
  const p = setFinish(setFinish(sofa, 0, 240), 7, 121);
  assert(validPiece(p));
  assert.equal(finishAt(p, 0), 240);
  assert.equal(partsFor(p).find((v) => v.part === 1).surface, 7);
  assert.equal(sofa.m, undefined);
  assert(!validPiece({ ...p, detail: '000ff' }));
});
