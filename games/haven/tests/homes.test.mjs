import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Studio } from '../editor.js';
import { piece } from '../catalogue.js';
import { initial, starter } from '../plots.js';
import { progress, collection, slots, openSlot, namedHome } from '../homes.js';
import { validState, validHome, homeSlotId } from '../contract.js';

test('Old saves retain all three houses, the current home and the player record', () => {
  const old = { ...initial(), placed: 430, active: 2 };
  old.plots[2] = { ...starter(2), name: 'Hilltop', site: 8, weather: 4, clock: 725 };
  const restored = collection(old, []);
  assert.deepEqual(restored, old);
  assert.deepEqual(progress(restored), old);
  assert.equal(
    openSlot(restored, () => false),
    3,
  );
  assert.equal(
    openSlot(restored, (i) => i === 3),
    4,
  );
  assert.equal(namedHome(old.plots[0], '   '), null);
});

test('A duplicate is independent and switching keeps separate undo and redo branches', () => {
  const studio = new Studio(initial());
  const original = structuredClone(studio.plot);
  assert(studio.switchHome(5, namedHome(studio.plot, ' Courtyard ')));
  assert.equal(studio.plot.name, 'Courtyard');
  assert.notEqual(studio.plot.household, studio.state.plots[0].household);
  assert.notEqual(studio.plot.items[0], studio.state.plots[0].items[0]);
  assert.equal(studio.state.placed, 0);
  assert(!studio.switchHome(5, starter(1)));
  assert(!studio.switchHome(8, starter(1)));
  assert(!studio.switchHome(7));
  assert(!studio.rewind());
  assert(studio.change(0, piece(173), 1));
  assert(studio.rewind());
  assert(studio.switchHome(0));
  assert.deepEqual(studio.plot, original);
  assert(!studio.rewind(true));
  assert(studio.edit({ ...studio.plot, name: 'Orchard' }));
  assert(studio.switchHome(5));
  assert(studio.rewind(true));
  assert.equal(studio.plot.items[0].i, 173);
  assert.equal(studio.state.placed, 1);
  assert(studio.switchHome(0));
  assert(studio.rewind());
  assert.deepEqual(studio.plot, original);
});

test('Eight homes with separate terrain, sky and household fields round-trip without sharing a capacity limit', () => {
  const studio = new Studio(initial());
  const homes = [];
  for (const i of slots.slice(3)) {
    const copy = namedHome(studio.state.plots[0], 'Haven ' + i);
    copy.site = i;
    copy.weather = i;
    copy.land = '800'.repeat(1681);
    copy.items = Array.from({ length: 1200 }, (_, j) => piece(180 + (j % 5)));
    copy.household[0].name = 'Resident ' + i;
    assert(studio.switchHome(i, copy));
    homes[i] = { version: 1, plot: studio.plot };
    assert(validHome(homes[i]));
    assert.equal(homeSlotId(i), 'home-' + (i + 1));
    assert(!studio.place(1200, piece(120), 1));
  }
  const main = progress(studio.state);
  assert(validState(main));
  assert.equal(main.version, 2);
  assert.equal(main.active, 7);
  assert.equal(main.plots.length, 3);
  assert.equal(
    openSlot(studio.state, () => false),
    undefined,
  );
  const restored = collection(main, homes);
  assert.deepEqual(restored, studio.state);
  homes[7] = null;
  assert.equal(collection(main, homes).active, 0);
  assert.equal(collection(main, homes).plots[6].household[0].name, 'Resident 6');
});
