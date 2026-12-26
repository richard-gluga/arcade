import test from 'node:test';
import assert from 'node:assert/strict';
import { entries, volumes, packCommands } from '../collection.js';
import { floors, walk, slide, mazes } from '../pack-mazes.js';
import { generation, winningLines, strategy, chooseChess } from '../pack-strategy.js';
import { Chess } from '../vendor/chess.js';
import { physics } from '../pack-physics.js';
import { action } from '../pack-action.js';
import { cards, count21, tableau } from '../pack-cards.js';
import { range } from '../board.js';
import {
  puzzles,
  pipeGrid,
  flood,
  rotate,
  edgeGrid,
  edgeScore,
  challenge,
  calculate,
  stoneFits,
  jumps,
} from '../pack-puzzles.js';
import { racks } from '../racks.js';
test('All four volumes have seven unique games with working commands', () => {
  assert.deepEqual(
    volumes.map((v) => v.length),
    [7, 7, 7, 7],
  );
  const factories = { ...mazes, ...strategy, ...action, ...physics, ...puzzles, ...cards };
  assert.equal(Object.keys(factories).length, 26);
  assert.equal(new Set(entries.map(([id]) => id)).size, 28);
  for (const [id, name, ref, mark, hint] of entries) {
    assert.ok(name && hint && ref);
    if (!['mines', 'freecell'].includes(id)) {
      assert.ok(mark);
      assert.equal(typeof factories[id], 'function');
    }
    assert.equal(packCommands[ref.toLowerCase().replace(/[^a-z0-9]/g, '')], id);
  }
});
test('Aces, tableau dependencies and uncovered rows', () => {
  assert.equal(count21([0, 13, 8]), 21);
  assert.equal(count21([0, 13, 12]), 12);
  assert.equal(count21([0, 12]), 21);
  for (const [mode, n, exposed] of [
    ['summit', 28, 10],
    ['fairway', 35, 7],
    ['thirteen', 28, 7],
  ]) {
    const layout = tableau(mode);
    assert.equal(layout.length, n);
    assert.equal(layout.filter((t) => !t.below.length).length, exposed);
    assert.ok(layout.every((t, i) => t.below.every((j) => j > i && j < n)));
  }
});
test('Generated boards have complete solutions and rotations preserve the connections', () => {
  for (let i = 0; i < 100; i++) {
    const grid = pipeGrid(6);
    assert.equal(flood(grid, 6).size, 36);
    assert.equal(edgeScore(edgeGrid()), 12);
    const { order, values, ops, target } = challenge();
    assert.equal(
      order.slice(1).reduce((v, j, d) => calculate(v, values[j], ops[d]), values[order[0]]),
      target,
    );
  }
  for (const mask of range(16)) assert.equal(rotate(rotate(rotate(rotate(mask)))), mask);
  assert.equal(stoneFits([1, 2, 3], [1, 1, 3]), true);
  assert.equal(stoneFits([1, 2, 3], [3, 2, 1]), false);
  assert.equal(stoneFits('*', [1, 2, 3]), true);
  const b = Array(49).fill(1);
  b[24] = 0;
  assert.deepEqual(jumps(b, 10), [24]);
});
test('Every letter rack has enough distinct valid spellings', () => {
  for (const [tiles, list] of Object.entries(racks)) {
    const words = new Set(list.split(' '));
    assert.ok(words.size >= 7);
    for (const word of words) {
      let available = tiles;
      for (const c of word) {
        assert.ok(available.includes(c));
        available = available.replace(c, '');
      }
    }
  }
});
test('All depots can be cleared without bypassing locked doors or missing stars', () => {
  for (const f of floors) {
    const field = f.join('').split('');
    assert.equal(field.length, 121);
    const queue = [{ field, pos: field.indexOf('@'), keys: 0 }],
      seen = new Set();
    let cleared = false;
    for (const s of queue) {
      const key = s.pos + ':' + s.keys + ':' + s.field.join('');
      if (seen.has(key)) continue;
      seen.add(key);
      if (s.won) {
        assert.ok(!s.field.includes('*'));
        cleared = true;
        break;
      }
      for (const d of range(4)) {
        const next = walk(s, d);
        if (next) queue.push(next);
      }
    }
    assert.ok(cleared);
  }
  const tiles = [
    [0, 0, 2, 2],
    [2, 1, 1, 1],
  ];
  assert.equal(slide(tiles, 0, 0), undefined);
  assert.equal(slide(tiles, 0, 2), undefined);
  assert.deepEqual(slide(tiles, 0, 1)[0], [0, 1, 2, 2]);
});
test('All winning lines, colony oscillation and a legal computer checkmate', () => {
  assert.equal(winningLines(3, 3, 3, 3).length, 49);
  assert.equal(winningLines(7, 6, 1, 4).length, 69);
  const line = range(25).map((i) => Number(i >= 11 && i <= 13));
  assert.deepEqual(generation(generation(line, 5), 5), line);
  const pos = new Chess();
  for (const move of ['f3', 'e5', 'g4']) pos.move(move);
  const before = pos.fen(),
    computer = chooseChess(pos);
  assert.equal(pos.fen(), before);
  pos.move(computer);
  assert.equal(pos.isCheckmate(), true);
});

test('Bloom accepts a seed and spends just one planting action per cell', () => {
  let notice;
  const game = strategy.bloom({
    status: (value) => (notice = value),
    fill() {},
    rect() {},
    gem() {},
  });
  game.tap(12, 12);
  game.tap(12, 12);
  game.draw();
  assert.match(notice, /3 seeds/);
});
