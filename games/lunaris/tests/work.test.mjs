import assert from 'node:assert/strict';
import test from 'node:test';
import {
  initial,
  grid,
  dist,
  field,
  placement,
  scan,
  build,
  upgrades,
  advance,
  has,
} from '../simulation.js';
import { migrate, command, maxBattery } from '../frontier.js';
import { validState, canReplace } from '../contract.js';
import { beginWork, advanceWork, cancelWork, fieldWork, workTime, conflict } from '../work.js';
import { craters } from '../surface.js';

function run(s, seconds) {
  const g = grid(s);
  const events = advanceWork(s, seconds, g);
  assert(validState(s));
  return events;
}
function start(s, ...args) {
  assert.equal(beginWork(s, ...args), '', args.join(' '));
  assert(validState(s));
  return s.work.at(-1);
}
function reload(s) {
  const restored = migrate(JSON.parse(JSON.stringify(s)));
  assert(validState(restored));
  return restored;
}
const point = { x: 0, y: 6 };
test('a site reserves materials and space, then activates exactly once after saving', () => {
  const s = initial();
  const before = grid(s),
    stock = { ...s.stock };
  const j = start(s, 'build', 'lab', { point, rotation: 3 });
  assert(j.total >= 5);
  assert.equal(s.stock.alloy, stock.alloy - 36);
  assert.equal(placement(s, 'solar', point), 'Site occupied');
  assert.equal(placement(s, 'solar', { x: 0, y: 12 }).startsWith('Beyond'), true);
  assert.equal(grid(s).power, before.power);
  assert(!advance(s));
  assert.deepEqual(run(s, 2.7), []);
  const after = reload(s);
  assert(cancelWork(s, j));
  assert.deepEqual(s.stock, stock);
  assert(!cancelWork(s, j));
  assert.deepEqual(run(after, j.total - 2.71), []);
  assert.equal(grid(after).n.lab, 0);
  assert.equal(run(after, 0.01)[0].action, 'build');
  assert.equal(grid(after).n.lab, 1);
  assert.equal(after.buildings.at(-1).rotation, 3);
  assert.deepEqual(run(after, 10), []);
  assert.equal(after.stock.alloy, stock.alloy - 36);
});
test('research pauses on lost power, while parallel construction and maintenance proceed', () => {
  const s = initial();
  assert(build(s, 'lab', point));
  s.stock.science = 90;
  const j = start(s, 'learn', 'optics');
  assert.equal(s.stock.science, 90 - upgrades.optics[1]);
  assert(beginWork(s, 'learn', 'cells'));
  assert(!has(s, 'optics'));
  run(s, 1);
  const busy = start(s, 'build', 'solar', { point: { x: 0, y: -9 }, rotation: 0 });
  s.buildings[1].broken = true;
  assert(!grid(s).online);
  run(s, busy.total);
  assert.equal(j.left, j.total - 1);
  assert(grid(s).online);
  const loaded = reload(s);
  assert(cancelWork(s, j));
  assert.equal(s.stock.science, 90);
  assert.equal(run(loaded, j.left)[0].action, 'research');
  assert(has(loaded, 'optics'));
  start(loaded, 'rank', 0);
  assert.equal(loaded.x.ranks[0], 0);
  assert.equal(run(loaded, 50)[0].action, 'research');
  assert.equal(loaded.x.ranks[0], 1);
});
test('repairs, salvage and upgrades reserve the correct module across index changes', () => {
  const s = initial('creative');
  s.buildings[3].broken = true;
  start(s, 'scrap', 2);
  start(s, 'repair', 3);
  start(s, 'refit', 4, -1);
  assert(beginWork(s, 'refit', 3, 1));
  assert(beginWork(s, 'scrap', 4));
  assert(s.buildings[3].broken);
  assert.equal(run(s, 4).length, 2);
  assert(!s.buildings[2].broken);
  assert(!s.buildings[3].fit);
  run(s, 1);
  assert.equal(s.buildings[3].fit, -1);
  assert.equal(s.buildings[3].kind, 'hab');
});
test('mining can be interrupted and only pays and scores once, including after reload', () => {
  const s = initial();
  const relic = field(s).find((v) => v.kind === 'relic');
  Object.assign(s.rover, { driving: true, x: relic.x, y: relic.y });
  scan(s, true);
  const j = start(s, 'extract', relic);
  assert(beginWork(s, 'extract', relic));
  assert(beginWork(s, 'home'));
  assert.deepEqual(run(s, j.total - 0.25), []);
  const again = reload(s);
  assert(cancelWork(s, j));
  assert.equal(s.taken.length + s.x.haul + s.stock.science + s.best.relics, 0);
  assert.equal(run(again, 0.25)[0].action, 'discover');
  assert.equal(again.best.relics, 1);
  assert.equal(again.x.haul, 1);
  assert.equal(again.stock.science, 24);
  assert(beginWork(again, 'extract', relic));
  assert(workTime(s, 'extract', relic) > workTime({ ...s, x: { ...s.x, vehicle: 1 } }, 'extract', relic));
});
test('a walking survey waits for analysis, then Base returns to the parked vehicle and follows a clear route even out of charge', () => {
  let s = initial('survival', 456);
  s.rover.x = -35;
  s.rover.y = 0.35;
  s.rover.driving = true;
  s.x.battery = 0;
  assert.equal(command(s, grid(s), 'park'), '');
  const crater = craters(s)[0];
  Object.assign(s.rover, { x: crater.x, y: crater.y });
  const core = start(s, 'core', crater);
  run(s, core.total / 2);
  assert(!s.taken.includes(crater.id));
  run(s, core.total);
  assert(s.taken.includes(crater.id));
  start(s, 'home');
  const g = grid(s);
  advanceWork(s, 0.1, g);
  assert(s.x.walking);
  assert(dist(s.rover, crater) < 0.3);
  s = reload(s);
  let driving = false,
    events = [];
  for (let t = 0; t < 1200 && fieldWork(s); t++) {
    const before = { ...s.rover },
      onFoot = s.x.walking;
    events.push(...advanceWork(s, 0.05, g));
    if (onFoot === s.x.walking) assert(dist(before, s.rover) < 0.3);
    else assert(dist(before, s.x.parked) <= 2.5);
    if (!s.x.walking) {
      driving = true;
      for (const b of s.buildings) assert(dist(s.rover, b) >= (b.kind === 'hub' ? 2.8 : 2.2) - 1e-6);
      if (s.rover.driving) assert.equal(s.x.battery, 0);
    }
  }
  assert(driving);
  assert(!s.rover.driving);
  assert(dist(s.rover, s.buildings[0]) <= 5.1);
  assert.equal(s.x.battery, maxBattery(s));
  assert.equal(events.length, 1);
  assert.equal(events[0].transition, 'dock');
  assert(validState(s));
});
test('the garage, cargo, crews, shipyard, flight and settlement all wait for their timers', () => {
  let s = initial('creative');
  const finish = (op, k, check) => {
    const job = start(s, op, k);
    run(s, 0.1);
    assert(!check());
    s = reload(s);
    run(s, job.total);
    assert(check(), op);
  };
  const j = start(s, 'rigSelect', 1);
  assert(conflict(s, 'drive'));
  run(s, j.total);
  finish('rig', 0, () => s.x.rig[0] === 1);
  finish('train', 0, () => s.x.training[0] === 1);
  finish('hire', 1, () => s.stock.crew === 5);
  finish('slots', 0, () => s.cargo.length === 4);
  assert(build(s, 'yard', { x: 0, y: 6 }));
  assert(build(s, 'rocket', { x: 0, y: -9 }));
  finish('assemble', 0, () => s.x.ship.built);
  finish('refuel', 0, () => s.x.ship.propellant > 0);
  finish('fly', 5, () => s.site === 5);
  const w = start(s, 'project', 'settle');
  assert(beginWork(s, 'home'));
  run(s, w.total);
  assert(s.x.worlds[4].pop > 0);
});
test('a lunar return can be stopped mid-drive and an expedition scores only after landing', () => {
  const s = initial();
  Object.assign(s.rover, { x: 30, y: 3, driving: true });
  const j = start(s, 'home');
  advanceWork(s, 0.1, grid(s));
  assert(s.rover.x < 30 && s.rover.x > 29);
  assert(cancelWork(s, j));
  assert(s.rover.driving);
  s.site = 2;
  s.seen = [120];
  s.taken = [120];
  s.rover.x = s.rover.y = 0;
  const other = start(s, 'home');
  run(s, other.total - 0.25);
  assert.equal(s.best.expeditions, 0);
  assert.equal(run(s, 0.25)[0].action, 'return');
  assert.equal(s.best.expeditions, 1);
  assert.equal(s.site, 0);
});
test('old colonies migrate into an empty work list and cannot replace new saves', () => {
  const { work, ...v4 } = initial();
  v4.version = 4;
  assert(validState(v4));
  const latest = migrate(v4);
  assert.deepEqual(latest.work, []);
  assert(validState(latest));
  assert(!canReplace(latest, v4));
  assert(!validState({ ...v4, work }));
});
test('a radar sweep samples the point where it began, even while driving', () => {
  const s = initial('survival', 456);
  s.rover.driving = true;
  start(s, 'scan');
  assert(beginWork(s, 'scan'));
  s.rover.x = 45;
  run(s, 0.5);
  assert(!s.seen.length);
  run(s, 0.5);
  assert(s.seen.includes(0));
  assert(!s.taken.length);
});
test('freight, emergency response and deliveries reserve inputs before granting outcomes', () => {
  const s = initial('survival', 456);
  const credits = s.x.goods.credits;
  const before = s.stock.alloy;
  const delivery = start(s, 'order', 7);
  assert.equal(s.x.goods.credits, credits - 45);
  assert.equal(s.stock.alloy, before);
  assert(beginWork(s, 'order', 7));
  run(s, delivery.total);
  assert.equal(s.stock.alloy, before + 30);
  s.x.goods.helium = 7;
  assert.equal(command(s, grid(s), 'contract', 0), '');
  const contract = start(s, 'fulfil');
  assert.equal(s.x.goods.helium, 2);
  assert.equal(s.x.done, 0);
  assert(command(s, grid(s), 'contract', 0));
  run(s, contract.total);
  assert.equal(s.x.done, 1);
  assert(s.x.goods.credits > credits - 45);
  s.x.goods.oxygen = 2;
  s.x.hazard = 'leak';
  s.x.until = 20;
  start(s, 'respond');
  assert.equal(s.x.hazard, 'leak');
  assert.equal(s.x.goods.oxygen, 0);
  run(s, 2);
  assert.equal(s.x.hazard, '');
});
test('a field outpost rises at the marked coordinates as the buggy continues exploring', () => {
  const s = initial('creative', 456);
  Object.assign(s.rover, { driving: true, x: 32, y: 0 });
  const j = start(s, 'outpost');
  assert.equal(s.x.colonies, 0);
  s.rover.x = 46;
  run(s, j.total);
  assert.equal(s.x.colonies, 1);
  assert.equal(s.buildings.at(-1).kind, 'outpost');
  assert.equal(s.buildings.at(-1).x, 32);
  assert.equal(s.rover.x, 46);
});
test('the buggy emerges clear of a tunnel and steers around a building under construction', () => {
  const s = initial('creative');
  assert(build(s, 'tunnel', point));
  const site = start(s, 'build', 'lab', { point: { x: 0, y: 12 }, rotation: 0 });
  const j = start(s, 'travel', 5);
  assert(!s.rover.driving);
  run(s, j.total);
  assert(s.rover.driving);
  assert(s.buildings.every((b) => dist(s.rover, b) > 2.2));
  s.rover.y = 20;
  start(s, 'home');
  for (let i = 0; i < 300 && fieldWork(s); i++) {
    advanceWork(s, 0.05, grid(s));
    assert(dist(s.rover, site.key) >= 2.2);
  }
  assert(!s.rover.driving);
  assert(dist(s.rover, s.buildings[0]) <= 5.1);
  assert(validState(s));
});
