import test from 'node:test';
import assert from 'node:assert/strict';
import {
  initial,
  grid,
  tick,
  build,
  manage,
  placement,
  scan,
  move,
  collect,
  home,
  launch,
  fields,
  research,
  advance,
  archive,
} from '../simulation.js';
import { craters, survey } from '../surface.js';
import { command } from '../frontier.js';
import { validState } from '../contract.js';

function wait(s, seconds) {
  const log = [];
  while (seconds-- > 0) tick(s, (k) => log.push(k));
  assert(validState(s));
  return log;
}
function get(s, site) {
  s.rover.driving = true;
  s.rover.x = site.x;
  s.rover.y = site.y;
  scan(s, true);
  const result = collect(s);
  assert.equal(result.v.id, site.id);
  assert.equal(collect(s), null);
  assert(validState(s));
}
test('a crew can reach orbit using only fieldwork, production, deliveries and mission rewards', () => {
  const s = initial();
  s.started = true;
  assert(build(s, 'lab', { x: 0, y: 6 }));
  for (const i of [0, 1, 3]) get(s, fields[0][i]);
  home(s);
  assert(advance(s));
  assert(advance(s));
  for (const i of [2, 5, 4, 9]) get(s, fields[0][i]);
  home(s);
  assert(build(s, 'works', { x: 10, y: 3 }));
  assert(research(s, 'drilling'));
  assert(build(s, 'mine', { x: -10, y: 6 }));
  assert(advance(s));
  assert(build(s, 'solar', { x: -11, y: -4 }));
  assert(research(s, 'ballistics'));
  assert(build(s, 'arms', { x: 0, y: -9 }));
  assert(build(s, 'turret', { x: 6, y: -10 }));
  assert(!advance(s));
  wait(s, 40);
  assert(advance(s));
  s.cargo = ['crew', 'crew', 'alloy'];
  wait(s, 80);
  assert.equal(s.stock.crew, 8);
  assert(build(s, 'hab', { x: 11, y: -4 }));
  const events = wait(s, 120);
  assert(events.includes('intercept'));
  assert(s.stock.ice > 48);
  assert.equal(s.stock.crew, 12);
  assert(research(s, 'burrowing'));
  assert(build(s, 'tunnel', { x: 6, y: 10 }));
  assert(!advance(s));
  assert.equal(command(s, grid(s), 'park'), '');
  const crater = craters(s)[0];
  Object.assign(s.rover, { x: crater.x, y: crater.y });
  assert(survey(s, crater));
  home(s);
  assert(advance(s));
  assert(build(s, 'solar', { x: 16, y: 10 }));
  assert(research(s, 'flight'));
  assert(build(s, 'rocket', { x: 18, y: 4 }));
  const discoveries = [...s.taken];
  for (let i = 1; i <= 3; i++) {
    assert(launch(s, i));
    assert(!launch(s, i));
    get(s, fields[i][0]);
    home(s);
    assert.deepEqual(s.taken, discoveries);
  }
  assert(advance(s));
  assert(!advance(s));
  assert.equal(s.best.expeditions, 3);
  assert.equal(s.best.settlers, 8);
  assert.equal(s.chapter, 6);
  assert(validState(s));
});
test('a mine needs a surveyed seam. The buggy collects each signal once and artefacts unlock lasting upgrades', () => {
  const s = initial(),
    p = { x: -10, y: 6 };
  assert(!build(s, 'mine', p));
  assert(!build(s, 'lab', s.buildings[0]));
  assert(!build(s, 'lab', { x: 34, y: 2 }));
  s.tech.push('drilling');
  assert.match(placement(s, 'mine', p), /surveyed/);
  s.rover.driving = true;
  assert(scan(s, true) >= 2);
  assert.equal(scan(s, true), 0);
  for (let j = 0; j < 24; j++) move(s, -1, 0.16, 0.05);
  assert.equal(collect(s).v.kind, 'ice');
  home(s);
  assert(build(s, 'mine', p));
  const power = grid(s).power;
  get(s, fields[0][4]);
  assert.deepEqual(archive(s), [0]);
  assert.equal(grid(s).power, power + 2);
});
test('power outage, impact, repair, shelter and emergency alloy recovery', () => {
  const s = initial();
  assert(!manage(s, s.buildings[0], false));
  assert(build(s, 'lab', { x: 0, y: 6 }));
  s.buildings[1].broken = true;
  s.stock.alloy = 0;
  assert(!manage(s, s.buildings[1], true));
  assert(!grid(s).online);
  wait(s, 80);
  assert(manage(s, s.buildings[1], true));
  assert(grid(s).online);
  assert(wait(s, 100).includes('hit'));
  const b = s.buildings.find((b) => b.broken);
  assert(manage(s, b, true));
  s.tech = ['burrowing'];
  wait(s, 35);
  assert(build(s, 'tunnel', { x: 6, y: 9 }));
  assert(grid(s).sheltered(s.buildings.at(-1)));
});
test('repeat cargo respects bed capacity, missed crew, and the return trip requires a sample', () => {
  const s = initial();
  s.cargo = ['crew', 'crew', 'crew'];
  wait(s, 120);
  assert.equal(s.stock.crew, 10);
  s.cargo = ['crew', 'gas', 'ammo'];
  const gas = s.stock.gas;
  wait(s, 120);
  assert(s.stock.gas >= gas + 14);
  assert.equal(s.stock.crew, 10);
  assert.equal(s.stock.ammo, 4);
  assert(!launch(s, 2));
  for (const b of s.buildings) if (b.broken) assert(manage(s, b, true));
  s.tech.push('flight');
  assert(build(s, 'rocket', { x: 0, y: 6 }));
  assert(launch(s, 1));
  home(s);
  assert.equal(s.best.expeditions, 0);
});
