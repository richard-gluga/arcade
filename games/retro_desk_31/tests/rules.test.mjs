import assert from 'node:assert/strict';
import test from 'node:test';
import { deal, move, survey, flips } from '../rules.js';
import { emptyState, mergeRecords, validState } from '../progress.js';
test('first survey is safe, flags protect tiles and open areas flood to a win', () => {
  for (const [w, h, n] of [
    [9, 9, 10],
    [16, 16, 40],
    [30, 16, 99],
  ]) {
    const board = survey(w, h, n);
    board.flags.add(0);
    board.clear(0);
    assert.equal(board.bombs.size, 0);
    board.clear(1);
    assert.equal(board.bombs.size, n);
    assert(!board.open.has(0));
    assert.equal(board.value(1), 0);
    board.flags.clear();
    let last;
    for (let i = 0; i < w * h; i++) if (!board.bombs.has(i)) last = board.clear(i);
    assert.equal(last, 'won');
    assert.equal(board.open.size, w * h - n);
    assert.equal(board.clear([...board.bombs][0]), 'lost');
  }
});
test('both deals conserve 52 cards, protect hidden cards and enforce suit and rank', () => {
  for (const free of [false, true]) {
    const state = deal(free);
    assert.equal(new Set([...state.columns.flat(), ...state.stock]).size, 52);
    assert.equal(state.stock.length, free ? 0 : 24);
    state.hidden.fill(0);
    state.columns[0] = [0];
    state.columns[1] = [14];
    state.columns[2] = [1];
    assert(!move(state, 't0', 0, 't2'));
    assert(move(state, 't0', 0, 't1'));
    assert(!move(state, 't1', 1, 'h1'));
    assert(move(state, 't1', 1, 'h0'));
    assert(move(state, 't2', 0, 'h0'));
    assert.equal(state.hidden[1], 0);
    assert.equal(state.home[0].length, 2);
    if (free) {
      state.columns[0] = [10, 22];
      state.columns[1] = [24];
      state.columns[2] = [12];
      state.cells = [[1], [2], [3], [4]];
      assert(!move(state, 't0', 0, 't1'));
      state.cells[0] = [];
      assert(move(state, 't0', 0, 't1'));
    }
  }
});
test('reversi correctly brackets lines and does not wrap across edges', () => {
  const board = Array(64).fill(0);
  board[27] = board[36] = -1;
  board[28] = board[35] = 1;
  assert.deepEqual(flips(board, 19, 1), [27]);
  assert.deepEqual(flips(board, 19, -1), []);
  board[8] = -1;
  board[9] = 1;
  assert.deepEqual(flips(board, 7, 1), []);
});
test('record merge cannot lower a best or accept files', () => {
  const s = emptyState();
  s.best.mines = 11;
  assert.deepEqual(mergeRecords(emptyState(), s), s);
  assert(!validState({ ...s, file: 'x' }));
});
