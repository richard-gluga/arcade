import test from 'node:test';
import assert from 'node:assert/strict';
import {maxStars} from '../contract.js';
import {friends, garden, rowSize} from '../garden.js';
import {advance, award, deal} from '../reading.js';

test('five right answers grow five flowers and welcome a friend exactly once', () => {
  let state = deal();
  assert.equal(garden(state.stars).latest, null);
  for (let i = 1; i <= 5; i++) {
    assert.equal(award(state), true);
    assert.equal(award(state), false);
    const pond = garden(state.stars, true);
    assert.equal(pond.pads.filter(Boolean).length, i);
    assert.equal(pond.full, i === 5);
    assert.equal(pond.latest, i === 5 ? 'butterfly' : null);
    assert.equal(pond.total, i === 5 ? 1 : 0);
    state = advance(state);
  }
  const restored = garden(state.stars);
  assert.equal(restored.filled, 0);
  assert.equal(restored.full, false);
  assert.equal(restored.latest, 'butterfly');
  assert.deepEqual(restored.blooms.map(b => b.count), [2, 1, 1, 1]);
  assert.deepEqual(garden(advance(state).stars), restored);
  assert.equal(garden(6).pads[0], 'daisy');
});

test('the next set adds to every previous collection and stays bounded', () => {
  assert.equal(new Set(friends).size, 12);
  for (let i = 0; i < friends.length; i++) {
    const stars = rowSize * (i + 1);
    assert.equal(garden(stars).latest, friends[i]);
    assert.equal(garden(stars).visitors.filter(x => x.count).length, i + 1);
    assert.equal(garden(stars + 60).visitors[i].count, 2);
  }
  for (const stars of [0,1,4,5,6,24,59,60,61,65,120,maxStars]) {
    const pond = garden(stars);
    const sum = (total, item) => total + item.count;
    assert.equal(pond.blooms.reduce(sum,0), stars);
    assert.equal(pond.visitors.reduce(sum,0), Math.floor(stars/5));
    assert.equal(pond.pads.length, 5);
    assert.equal(pond.visitors.length, 12);
    assert.equal(pond.blooms.length, 4);
  }
});
