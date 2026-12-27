import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import {
  newCase,
  dossier,
  advanceFox,
  nextFox,
  pursuitLead,
  validSave,
  mergeSaves,
  conclusion,
} from '../case.js';
import { emptyState, CIPHER_PUZZLES, recordsFromState } from '../contract.js';

test('All browser modules parse and load local scripts and styles', () => {
  const root = join(import.meta.dirname, '..');
  const files = readdirSync(root, { recursive: true }).filter((path) => /\.m?js$/.test(path));
  for (const file of files) execFileSync(process.execPath, ['--check', join(root, file)]);
  for (const file of ['index.html', ...files.filter((p) => p.endsWith('.js'))]) {
    assert.doesNotMatch(
      readFileSync(join(root, file), 'utf8'),
      /vendor\/(analytics|saves|game-menu)|<(script|link|img|iframe)[^>]+(src|href)=["']https?:\/\//i,
    );
  }
});

function fresh(seed = 0) {
  const s = { ...emptyState(), phase: 'active', intel: newCase(seed), puzzles: ['eiffel-dial'] };
  s.best = recordsFromState(s);
  return s;
}
test('A fresh photo and print have exactly one match and all clues are reachable', () => {
  for (let seed = 0; seed < 65536; seed++) {
    const d = dossier(newCase(seed));
    const matches = [0, 1, 2].filter((i) => d.hat(i) === d.hat(d.who) && d.print(i) === d.print(d.who));
    assert.equal(matches.length, 1);
    assert.equal(new Set(d.locations).size, 4);
  }
});
test('Old saves, new saves and merges retain a valid passport without mixing cases', () => {
  const a = fresh(12),
    b = emptyState();
  assert.ok(validSave(a) && validSave(b));
  assert.deepEqual(mergeSaves(a, b), a);
  assert.equal(mergeSaves(b, a).intel, undefined);
  for (const invalid of [
    { kit: 8 },
    { fox: 'unknown' },
    { route: 'other' },
    { clues: 16 },
    { heat: -1 },
    { stolen: 1 },
    { seed: 1.1 },
    { seconds: Infinity },
    { fake: 0 },
  ]) {
    assert.equal(validSave({ ...a, intel: { ...a.intel, ...invalid } }), false);
  }
});
test('Rival chases, steals, falls for traps, respects disguise and freezes in Relaxed', () => {
  const s = fresh(),
    c = s.intel;
  c.heat = 2;
  c.seconds = 1;
  advanceFox(s);
  assert.equal(c.fox, s.loc);
  assert.ok(c.stolen);
  c.trapped = true;
  c.seconds = 1;
  advanceFox(s);
  assert.ok(!c.stolen && !c.heat && !c.trapped);
  c.heat = 3;
  c.fox = 'louvre';
  c.kit = 2;
  c.seconds = 1;
  advanceFox(s);
  assert.equal(c.heat, 0);
  assert.equal(c.stolen, false);
  c.relaxed = true;
  const saved = structuredClone(c);
  for (let i = 0; i < 80; i++) advanceFox(s);
  assert.deepEqual(c, saved);
  c.relaxed = false;
  c.seconds = 1;
  const next = nextFox(c);
  advanceFox(s);
  assert.equal(c.fox, next);
});
test('Cases route through the quay, the board and one London branch before the vault', () => {
  const s = fresh(),
    c = s.intel;
  assert.equal(pursuitLead(s).action, 'clue');
  s.stamps = [0, 1, 2, 3, 4, 5];
  s.puzzles.push(...CIPHER_PUZZLES);
  const index = dossier(c).locations.indexOf('seine');
  c.clues = 15 ^ (1 << index);
  assert.equal(pursuitLead(s).action, 'bike');
  c.ride = true;
  assert.equal(pursuitLead(s).action, 'clue');
  c.clues = 15;
  assert.equal(pursuitLead(s).action, 'board');
  c.route = 'tail';
  assert.equal(pursuitLead(s).puzzle, 'hampton-maze');
  c.route = 'trap';
  assert.equal(pursuitLead(s).action, 'raid');
  c.resolved = true;
  assert.equal(pursuitLead(s), undefined);
  const endings = new Set();
  for (const [route, proof, seed] of [
    ['trap', false, 0],
    ['trap', true, 0],
    ['tail', true, 0],
    ['tail', true, 256],
  ]) {
    Object.assign(c, { route, proof, seed });
    endings.add(conclusion(s)[0]);
  }
  assert.equal(endings.size, 4);
});

import { robbery, proofVisible } from '../rewind.js';
import { swingPoint } from '../roof.js';
import { bankStunts, stuntTotal, computeScore, recordsFromState as caseRecords } from '../case.js';

test('Scrubbing the handoff is reversible and the statue blocks the front camera', () => {
  const frames = Array.from({ length: 91 }, (_, i) => robbery(i / 10));
  for (let i = 90; i >= 0; i--) assert.deepEqual(robbery(i / 10), frames[i]);
  assert.ok(robbery(4).key < 0 && robbery(5.35).key > 0);
  assert.ok(robbery(4.675).height > robbery(4).height);
  assert.equal(proofVisible(4.6, false), false);
  assert.equal(proofVisible(3.8, true), false);
  assert.equal(proofVisible(4.6, true), true);
  assert.equal(proofVisible(5.6, true), false);
});
test('The hook clears the street with a fixed rope length and a symmetric arc', () => {
  for (let i = 0; i <= 128; i++) {
    const p = swingPoint(i / 100);
    assert.ok(Math.abs(Math.hypot(p.x, p.y) - 245) < 1e-8);
  }
  assert.ok(swingPoint(1.28).x - swingPoint(0).x > 230);
  assert.equal(swingPoint(0).y, swingPoint(1.28).y);
  assert.ok(swingPoint(0.64).y > swingPoint(0).y);
});
test('Old cases accept stunt points. Replaying a course keeps only its highest bonus', () => {
  const s = fresh(),
    before = computeScore(s);
  bankStunts(s, 'cafe', 75);
  bankStunts(s, 'cafe', 25);
  bankStunts(s, 'market', 25);
  bankStunts(s, 'unknown', 60);
  assert.equal(stuntTotal(s), 100);
  s.best = caseRecords(s);
  assert.equal(s.best.score, before + 100);
  assert.ok(validSave(s));
  assert.deepEqual(mergeSaves(s, fresh()), s);
  bankStunts(s, 'market', 1800);
  assert.equal(stuntTotal(s), 1275);
  for (const invalid of [
    null,
    [],
    [...s.intel.stunts, 1],
    s.intel.stunts.map(() => 1201),
    s.intel.stunts.map(() => -1),
  ]) {
    assert.equal(validSave({ ...s, intel: { ...s.intel, stunts: invalid } }), false);
  }
});
