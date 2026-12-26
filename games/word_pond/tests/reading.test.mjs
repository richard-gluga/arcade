import test from 'node:test';
import assert from 'node:assert/strict';
import {advance, award, current, deal, matches, pair, soundsLike} from '../reading.js';
import {maxStars, mergeRecords, validState, words} from '../contract.js';

test('a full deck is followed by another with no repeat, and the last star settles once', () => {
  let state = deal();
  assert.equal(current(state), 'cat');
  assert.deepEqual([...new Set(words.map(w => w.length))], [3, 4]);
  for (let i = 0; i < 10; i++) {
    const seen = new Set();
    for (let n = 0; n < words.length; n++) {
      const target = current(state);
      seen.add(target);
      assert.ok(validState(state));
      assert.ok(award(state));
      assert.ok(!award(structuredClone(state)));
      assert.ok(validState(state));
      state = advance(state);
      assert.notEqual(current(state), target);
    }
    assert.equal(seen.size, 24);
    assert.equal(state.stars, (i+1)*24);
  }
  state.stars = maxStars;
  assert.ok(award(state));
  assert.equal(state.stars, maxStars);
});

test('whole words, common homophones and short replies work, unrelated speech does not', () => {
  for (const word of words) {
    assert.ok(matches(word, word.toUpperCase() + '!'));
    assert.ok(matches(word, 'It’s a ' + word));
    assert.ok(matches(word, word + ', ' + word));
    assert.ok(!matches(word, 'I did not say ' + word));
    for (const other of words) if (word !== other) assert.ok(!matches(word, other));
    const options = pair(word);
    assert.ok(options.includes(word));
    assert.notEqual(options[0], options[1]);
    assert.ok(!options.includes('mug') || !options.includes('cup'));
  }
  for (const wrong of ['cattle','scat','cats','catfish','cat2','', 'dog cat']) assert.ok(!matches('cat', wrong));
  assert.ok(matches('sun', 'the son'));
  assert.ok(matches('bee', 'be'));
});

test('waiting and changing words never add stars or resurrect completed rounds', () => {
  const state = deal();
  const skipped = advance(state);
  assert.equal(skipped.stars, 0);
  assert.ok(award(skipped));
  const next = advance(structuredClone(skipped));
  assert.equal(next.stars, 1);
  assert.equal(next.done, false);
  assert.deepEqual(mergeRecords(state, skipped), {...state, stars: 1});
  assert.throws(() => mergeRecords(state, null));
});

test('each sound approximation points to just one card, including after a restart', () => {
  assert.deepEqual(Object.keys(soundsLike), words);
  for (const [target, forms] of Object.entries(soundsLike)) {
    for (const form of forms) {
      assert.deepEqual(words.filter(word => matches(word, form)), [target]);
      assert.ok(matches(target, 'Um, I think it’s a ' + form + '!'));
      assert.ok(matches(target, form + ' ' + target));
    }
  }
  for (const [target, attempt] of [
    ['cat', 'c-c-cat'], ['dog', 'd-d-doggy'], ['sun', 'suuuun'], ['fish', 'fiss'],
    ['frog', 'ff-fwog'], ['crab', 'cwab'], ['tree', 't-t-twee'], ['plum', 'pwum'],
    ['lamb', 'wamb'], ['moon', 'mooooon'], ['star', 'stah'],
  ]) assert.ok(matches(target, attempt), attempt);
});

test('short words still need a full, relevant answer', () => {
  for (const input of ['', null, '   ', 'catfish', 'cap', 'c', 'ca', 'cut', 'bat', 'mat', 'that',
    'cat hat', 'cat and dog', 'we saw a tat', 'cat cat cat cat', 'c-c-c-c', 'cat音'])
    assert.equal(matches('cat', input), false);
  assert.equal(matches('car', 'tar'), false);
  assert.equal(matches('cup', 'cap'), false);
  assert.equal(matches('frog', 'dog'), false);
});
