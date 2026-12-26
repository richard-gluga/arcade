import assert from 'node:assert/strict';
import { test } from 'node:test';
import { items, piece } from '../catalogue.js';
import { model } from '../models.js';
import { capacity, validPlot, validState, catalogueSize } from '../contract.js';
import { Studio, locate, newPiece } from '../editor.js';
import { initial, room } from '../plots.js';

test('All pieces have a named, finite 3D model with a stable ID', () => {
  assert.equal(items.length, catalogueSize);
  assert.equal(new Set(items.map((i) => i.name)).size, items.length);
  for (const { id, name } of items) {
    assert.equal(piece(name).i, id);
    const shapes = model(id);
    assert(shapes.length);
    const painted = model(id, 0xff00ff);
    assert(
      shapes.some((p, j) => p.c !== painted[j].c),
      name,
    );
    assert(
      shapes.every((p) => p.m.elements.every(Number.isFinite) && Number.isInteger(p.c)),
      name,
    );
  }
});
test('Starter homes and every room kit fit the same contract', () => {
  const state = initial();
  assert(validState(state));
  assert.deepEqual(state.plots[2].items, []);
  for (const index of [0, 1, 2, 3]) {
    const items = room(0, 0, index);
    assert.equal(items.length, 17);
    assert(validPlot({ ...state.plots[0], items }));
  }
});
test('Undo, branching, capacity and reset-independent personal records', () => {
  const studio = new Studio(initial());
  studio.state.active = 2;
  const p = piece('Lavender');
  assert(studio.change(0, p, 1));
  assert(studio.change(0, { ...p, r: 90 }));
  assert(studio.rewind());
  assert.equal(studio.plot.items[0].r, 0);
  assert(studio.rewind());
  assert.equal(studio.plot.items.length, 0);
  assert(studio.rewind(true));
  studio.change(0, null);
  assert(!studio.rewind(true));
  assert.equal(studio.state.placed, 1);
  studio.edit({ ...studio.plot, items: Array(capacity).fill(p) });
  assert(!studio.change(capacity, p, 1));
  assert.equal(studio.state.placed, 1);
  assert(validState(studio.state));
});
test('Snap walls, flooring and tabletop pieces without losing height or orientation', () => {
  const plot = { items: [piece(1, 1, 0, 90), piece(64, 0, 2), piece(24, 2, 2)] };
  const pos = { x: 1.1, z: 2.31 };
  const snap = (i, id) => locate(newPiece(i, 0), pos, { id, point: pos, y: 1 }, plot, true);
  assert.deepEqual(snap(9, 0), { p: piece(9, 1, 0, 90), replace: 0 });
  assert.equal(snap(140, 1).p.y, 100);
  assert.equal(snap(27, 2).replace, 2);
  assert.equal(snap(0, 1).p.x, 100);
  assert.equal(locate(newPiece(160, 0), { x: -25, z: 0 }, null, plot, false), null);
});
