import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fresh, validState, MAX_STARS } from '../contract.js';
import { begin, mode, question, solve } from '../game.js';
import { clips } from '../voice.js';

test('counting, addition, subtraction, retries, hatches and repeat visits stay playable with either key set', () => {
  const seen = new Set();
  let previous;
  let state = fresh();
  for (let i = 0; i < 1500; i++) {
    assert.equal(!!state.seed, i % 5 !== 0);
    state = begin(state, () => i / 1500);
    assert(validState(state));
    assert.equal(begin(state), state);
    const q = question(state);
    assert.deepEqual(question(structuredClone(state)), q);
    seen.add(q.total);
    assert.equal(mode(state.step), state.step < 5 ? 'count' : 'add');
    assert.equal(q.kind, state.step < 3 ? 'count' : state.step % 2 ? 'add' : 'subtract');
    const removing = q.kind === 'subtract';
    assert.equal(removing ? q.left - q.right : q.left + q.right, q.total);
    if (removing) {
      assert.equal(q.left, previous.total);
      assert.equal(q.right, previous.right);
      assert.equal(q.total, previous.left);
    }
    if (q.kind !== 'count') {
      const clip = clips[q.left + (removing ? '-' : '+') + q.right];
      assert(clip && clip[1] > 0 && clip[1] <= 1.5);
    }
    assert(q.left >= 1 && q.left <= (removing ? 9 : 5) && q.right <= 5);
    assert(q.total >= 1 && q.total <= (state.step < 5 ? 3 : state.step < 10 ? 5 : 9));
    previous = q;
    assert(q.choices.every(n => n > 0 && n < 10));
    assert.equal(q.choices.filter(n => n === q.total).length, 1);
    assert.equal(solve(state, q.choices.find(n => n !== q.total)), state);
    state = solve(state, q.total);
    assert.equal(state.stars, i + 1);
    assert.equal(state.step, (i + 1) % 15);
    assert(validState(state));
  }
  assert.equal(seen.size, 9);
});

test('terminal snapshot earns nothing on restore and bounded scores keep looping', () => {
  let state = { ...fresh(), stars: MAX_STARS };
  assert.equal(solve(state, 1), state);
  for (let i = 0; i < 30; i++) {
    state = begin(state, () => 0);
    state = solve(state, question(state).total);
    assert.equal(state.stars, MAX_STARS);
    assert(validState(state));
  }
});

test('before the first hatch, one plus one and two minus one show inverse operations', () => {
  const start = [0,1,2,3,4].map(step => question({step, seed:376, stars:step}));
  assert.deepEqual(start.map(q => q.total), [2,1,3,2,1]);
  assert.deepEqual(start.slice(3).map(q => [q.left, q.kind, q.right]), [[1,'add',1],[2,'subtract',1]]);
});
