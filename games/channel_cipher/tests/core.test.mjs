import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LOCATIONS,
  PUZZLES,
  CIPHER_PUZZLES,
  emptyState,
  validState,
  computeScore,
  recordsFromState,
} from '../contract.js';
import { DESTINATIONS, DEST_BY_ID, CIPHER_STAMPS } from '../data-world.js';
import { SPOTS, SPOTS_BY_LOC } from '../data-spots.js';
import { getRoutes, spendFunds, canAfford, formatMoney, formatClock } from '../transit.js';
import { PUZZLE_DEFS, availableTools, toolFor, TOOLS, rotateGears, nextGearHint } from '../puzzles.js';

test('World roster defines all 27 destinations, 108 spots, 27 trivia items, and 6 cipher stamps', () => {
  assert.equal(DESTINATIONS.length, 27);
  assert.equal(LOCATIONS.length, 27);
  assert.equal(SPOTS.length, 108);
  assert.equal(CIPHER_STAMPS.length, 6);
  assert.equal(CIPHER_PUZZLES.length, 6);
  assert.equal(PUZZLES.length, 8);
  assert.deepEqual(Object.keys(PUZZLE_DEFS), [...PUZZLES]);
  for (const [index, id] of CIPHER_PUZZLES.entries()) {
    assert.equal(PUZZLE_DEFS[id].stampIndex, index);
    assert.equal(PUZZLE_DEFS[id].loc, CIPHER_STAMPS[index].loc);
    assert.ok(SPOTS_BY_LOC[PUZZLE_DEFS[id].loc].some((spot) => spot.puzzle === id));
  }

  for (const id of LOCATIONS) {
    const dest = DEST_BY_ID[id];
    assert.ok(dest, `Missing destination ${id}`);
    assert.ok(dest.mx > 0 && dest.mx < 1 && dest.my > 0 && dest.my < 1, `Map coords out of bounds for ${id}`);
    assert.equal(SPOTS_BY_LOC[id].length, 4, `Expected 4 hotspots for ${id}`);
    assert.equal(dest.trivia.choices.length, 3, `Expected 3 trivia choices for ${id}`);
    assert.ok(dest.trivia.answer >= 0 && dest.trivia.answer < 3);
    for (const sp of SPOTS_BY_LOC[id]) {
      assert.ok(sp.x >= 5 && sp.x <= 95 && sp.y >= 10 && sp.y <= 92, `Hotspot bounds off for ${sp.title}`);
    }
  }
});

test('Realistic public transport routes cover Paris, Navigo Pass, Eurostar, London Oyster cap, excursions, and Oxford', () => {
  const s = emptyState();
  s.phase = 'active';

  // Paris intra-city: Eiffel -> Louvre offers Metro, Bus, Batobus (both on Seine!), and Walk
  const parisRoutes = getRoutes('eiffel', 'louvre', s);
  const modes = parisRoutes.map((r) => r.mode);
  assert.ok(
    modes.includes('metro') && modes.includes('bus') && modes.includes('boat') && modes.includes('walk'),
  );
  assert.equal(parisRoutes.find((r) => r.mode === 'metro').costCents, 250);
  assert.equal(parisRoutes.find((r) => r.mode === 'walk').costCents, 0);

  // Navigo Day Pass zeroes Paris Metro/RER/Bus fares on the same day
  s.navigoDay = s.day;
  assert.equal(getRoutes('eiffel', 'louvre', s).find((r) => r.mode === 'metro').costCents, 0);
  assert.equal(getRoutes('eiffel', 'versailles', s).find((r) => r.id === 'rer-c-versailles').costCents, 0);
  assert.equal(getRoutes('eiffel', 'disneyland', s).find((r) => r.id === 'rer-a-disney').costCents, 0);

  // Eurostar crossing Paris -> Channel
  const crossing = getRoutes('louvre', 'eurostar', s);
  assert.equal(crossing.length, 2);
  assert.equal(crossing[0].durationMin, 136);
  assert.equal(crossing[0].costCents, 7800);

  // London Tube, Bus, Riverboat + £8.50 Oyster Daily Cap!
  s.loc = 'westminster';
  s.region = 'london';
  s.oysterDay = s.day;
  s.oysterSpentPence = 750; // £7.50 spent so far -> next £2.80 Tube ride capped to £1.00!
  const ldnRoutes = getRoutes('westminster', 'tower', s);
  assert.ok(ldnRoutes.some((r) => r.mode === 'boat'));
  assert.equal(ldnRoutes.find((r) => r.mode === 'tube').costCents, 100);
  s.oysterSpentPence = 850; // Daily cap reached -> £0.00!
  assert.equal(getRoutes('westminster', 'tower', s).find((r) => r.mode === 'tube').costCents, 0);

  // London Excursions & Oxford Day Trip
  assert.ok(getRoutes('westminster', 'hampton-court', s).some((r) => r.id === 'swr-hampton'));
  assert.ok(getRoutes('british-museum', 'wb-studio', s).some((r) => r.id === 'lnr-wb'));
  const oxRoutes = getRoutes('mayfair', 'bodleian', s);
  assert.ok(oxRoutes.some((r) => r.id === 'gwr-oxford' && r.durationMin < 65));
  assert.ok(oxRoutes.some((r) => r.id === 'oxford-tube'));

  // Cross-currency automatic card conversion never strands player when other wallet has funds
  const lowEur = { ...s, eurCents: 100, gbpPence: 5000 };
  assert.equal(canAfford(lowEur, 2500, 'EUR'), true);
  const res = spendFunds(lowEur, 2500, 'EUR');
  assert.equal(res.eurCents, 0);
  assert.equal(res.converted, true);
  assert.ok(res.gbpPence < 5000);

  assert.equal(formatMoney(280, 'GBP'), '£2.80');
  assert.equal(formatClock(540), '09:00');
});

test('Hampton Court 1690 Hedge Maze is solvable from S to G', () => {
  const grid = PUZZLE_DEFS['hampton-maze'].grid;
  let start = null;
  let goal = null;
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c] === 'S') start = [r, c];
      if (grid[r][c] === 'G') goal = [r, c];
    }
  }
  assert.ok(start && goal);
  const q = [start];
  const seen = new Set([start.join(',')]);
  let found = false;
  while (q.length) {
    const [r, c] = q.shift();
    if (r === goal[0] && c === goal[1]) {
      found = true;
      break;
    }
    for (const [dr, dc] of [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ]) {
      const nr = r + dr;
      const nc = c + dc;
      const k = `${nr},${nc}`;
      if (grid[nr]?.[nc] && grid[nr][nc] !== '#' && !seen.has(k)) {
        seen.add(k);
        q.push([nr, nc]);
      }
    }
  }
  assert.equal(found, true, 'Hampton Court Hedge Maze must have a valid path from S to G');
});

test('Full playthrough scoring reaches maximum cleanly and stays valid', () => {
  const s = emptyState();
  s.phase = 'solved';
  s.loc = 'oxford-science';
  s.region = 'oxford';
  s.visited = [...LOCATIONS];
  s.spots = SPOTS.map((sp) => sp.id);
  s.trivia = [...LOCATIONS];
  s.experiences = [...LOCATIONS];
  s.puzzles = [...PUZZLES];
  s.stamps = [0, 1, 2, 3, 4, 5];
  s.best = recordsFromState(s);
  assert.equal(validState(s), true);
  assert.equal(computeScore(s), 19070);
});

test('Old passports unlock the right tools, even when the optional chase was skipped', () => {
  const s = emptyState();
  assert.equal(availableTools(s), 1);
  s.phase = 'active';
  s.puzzles.push('eiffel-dial');
  assert.equal(availableTools(s), 2);
  s.puzzles = [];
  for (const index of [1, 3, 2, 0, 5, 4]) {
    s.stamps.push(index);
    s.puzzles.push(CIPHER_PUZZLES[index]);
    s.best = recordsFromState(s);
    assert.equal(validState(s), true);
    assert.equal(availableTools(s), Math.min(6, 2 + s.stamps.length));
  }
  assert.deepEqual(
    [...new Set(SPOTS.map(toolFor))].sort(),
    TOOLS.map((_, i) => i),
  );
  assert.ok(SPOTS.filter((spot) => spot.puzzle).every((spot) => toolFor(spot) === 0));
});

test('Every vault position can be recovered using at most three hints', () => {
  for (let n = 0; n < 512; n++) {
    let d = [n % 8, (n >> 3) % 8, n >> 6];
    for (let i = 0; i < 3 && d.some(Boolean); i++) {
      const [, gear, turns] = nextGearHint(d).match(/gear (\d) clockwise (\d)/);
      d = rotateGears(d, gear - 1, +turns);
    }
    assert.deepEqual(d, [0, 0, 0]);
  }
});

test('Every map pin has a usable route from any other stop', () => {
  for (const from of LOCATIONS)
    for (const to of LOCATIONS) {
      if (from === to) continue;
      const route = getRoutes(from, to, emptyState())[0];
      assert.ok(route && route.km > 0 && route.durationMin > 0, from + ' → ' + to);
    }
});
