import { test } from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, CIPHER_PUZZLES, LOCATION_REGION } from '../contract.js';
import { newCase, mergeSaves, recordsFromState, validSave, pursuitLead, conclusion } from '../case.js';
import {
  chapters,
  decisions,
  newStory,
  advanceStory,
  currentScene,
  progress,
  validStory,
} from '../serial.js';
import { wings, galleries, moveTeam, sweep } from '../backstage.js';
import { rotate, circuit, power } from '../relay.js';
import { airRoute } from '../flight.js';
import { exchanges } from '../duel.js';

function filled() {
  const s = {
    ...emptyState(),
    phase: 'active',
    stamps: [0, 1, 2, 3, 4, 5],
    puzzles: [...CIPHER_PUZZLES],
    intel: { ...newCase(510), clues: 15, route: 'trap', resolved: true, story: newStory() },
  };
  s.best = recordsFromState(s);
  return s;
}
test('The entire case can be saved after every scene on every combination of routes', () => {
  const outcomes = new Set(),
    encounters = new Set();
  for (let bits = 0; bits < 16; bits++) {
    const s = filled(),
      c = s.intel;
    c.route = bits & 8 ? 'trap' : 'tail';
    c.proof = c.route === 'tail';
    let count = 0;
    while (c.story.chapter < chapters.length) {
      const ch = chapters[c.story.chapter];
      assert.ok(Object.hasOwn(LOCATION_REGION, ch.loc));
      const [type, title, level, intro, twist] = currentScene(c);
      const lead = pursuitLead(s);
      if (type === 'vault') {
        assert.equal(c.story.chapter, 11);
        assert.equal(lead, undefined);
      } else {
        assert.equal(lead.action, 'episode');
        assert.equal(lead.loc, ch.loc);
        assert.ok(title && intro.includes('|'));
        if (!['fork', 'exposure'].includes(type)) assert.ok(twist.includes('|'));
        if (type === 'duel') assert.ok(exchanges(level, c.seed).length >= 4);
        if (type === 'flight') assert.ok(airRoute(level).length >= 10);
        if (type === 'sneak') assert.ok(galleries[level]);
        if (type === 'pair') assert.ok(wings[level]);
      }
      encounters.add(type + level);
      advanceStory(c, 1 + ((bits >> level) & 1), 75);
      assert.equal(progress(c.story), ++count);
      assert.equal(c.story.bonus, 75 * count);
      if (c.story.chapter === chapters.length) s.phase = 'solved';
      s.best = recordsFromState(s);
      assert.ok(validSave(s));
      assert.deepEqual(mergeSaves(s, emptyState()), s);
    }
    assert.equal(
      count,
      chapters.reduce((n, ch) => n + ch.scenes.length, 0),
    );
    outcomes.add(conclusion(s).join());
  }
  assert.equal(outcomes.size, 16);
  for (const [type, n] of [
    ['sneak', 8],
    ['pair', 8],
    ['duel', 9],
    ['flight', 6],
    ['exposure', 3],
    ['relay', 9],
  ])
    for (let i = 0; i < n; i++) assert.ok(encounters.has(type + i), type + i);
});
test('Story checkpoints reject invalid positions, bonuses and unearned decisions. Previous cases still work.', () => {
  const s = filled();
  for (const broken of [
    null,
    0,
    {},
    { ...newStory(), scene: -1 },
    { ...newStory(), chapter: 13 },
    { ...newStory(), chapter: 5 },
    { ...newStory(), scene: 9 },
    { ...newStory(), chapter: 0.1 },
    { ...newStory(), bonus: 1 },
    { ...newStory(), extra: 1 },
    ...decisions.map((k) => ({ ...newStory(), [k]: 2 })),
  ]) {
    assert.ok(!validStory(broken));
    s.intel.story = broken;
    assert.ok(!validSave(s));
  }
  delete s.intel.story;
  assert.ok(validSave(s));
  assert.equal(pursuitLead(s), undefined);
});
test('Every seeded relay can be routed. A disconnected socket cannot solve it.', () => {
  for (let level = 0; level < 9; level++)
    for (let seed = 0; seed < 512; seed++) {
      const m = circuit(level, seed);
      for (const [i, mask] of m.tiles.entries()) {
        let q = mask;
        for (let n = 0; n < 4 && q !== m.tree[i]; n++) q = rotate(q);
        assert.equal(q, m.tree[i]);
        m.tiles[i] = q;
      }
      assert.ok(power(m).complete);
      m.tiles[m.start] &= 14;
      assert.equal(power(m).lit.size, 0);
    }
});

function solve(board, step, pair = true) {
  const items = [...board].flatMap((c, i) => (c === '*' ? [i] : []));
  const start = {
    heroes: pair ? [board.indexOf('A'), board.indexOf('B')] : [board.indexOf('A')],
    open: 0,
    col: 0,
    path: '',
  };
  const list = [start],
    seen = new Set();
  for (const { heroes, open, col, path } of list) {
    if (heroes.every((i) => board[i] === 'E') && col === (1 << items.length) - 1) return path;
    for (let p = 0; p < heroes.length; p++)
      for (let d = 0; d < 4; d++) {
        const next = step(board, heroes, open, p, d);
        if (!next) continue;
        const item = items.indexOf(next.heroes[p]);
        next.col = col | (item < 0 ? 0 : 1 << item);
        const key = [...next.heroes, next.open, next.col].join();
        if (seen.has(key)) continue;
        seen.add(key);
        next.path = path + (d + 4 * p);
        list.push(next);
      }
  }
  return null;
}
test('All rooms have routes collecting every item. Both partners must use their gates.', () => {
  for (const maps of [galleries, wings])
    for (const [i, rows] of maps.entries()) {
      const b = rows.join(''),
        pair = maps === wings;
      assert.ok(rows.length === 7 && rows.every((r) => r.length === 9));
      const path = solve(b, moveTeam, pair);
      assert.ok(path, 'No path in room ' + i);
      if (pair) {
        let team = { heroes: [b.indexOf('A'), b.indexOf('B')], open: 0 };
        for (const d of path) team = moveTeam(b, team.heroes, team.open, +d > 3 ? 1 : 0, +d % 4);
        assert.equal(team.open, 3, 'A shutter could be skipped in room ' + i);
      } else {
        for (let n = 0; n < 4; n++)
          for (const l of sweep(b, n * 1.7))
            assert.ok(l.cells.every((j) => j >= 0 && j < b.length && !['#', 'T'].includes(b[j])));
      }
    }
});

test('Power pulses take the shortest connected route and stop at gaps', () => {
  // A loop around the four cells of a small relay. Both branches meet on the right.
  const machine = { n: 2, start: 0, end: 3, tiles: [13, 9, 6, 7] };
  assert.deepEqual(power(machine).distance, [0, 1, 1, 2]);
  assert.ok(power(machine).complete);
  machine.tiles[1] = 8;
  assert.deepEqual(power(machine).distance, [0, 3, 1, 2]);
  machine.tiles[3] = 5;
  assert.deepEqual(power(machine).distance, [0, -1, 1, 2]);
  assert.equal(power(machine).complete, false);
  machine.tiles[0] = 12;
  assert.deepEqual(power(machine).distance, [-1, -1, -1, -1]);
});
