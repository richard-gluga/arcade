import test from 'node:test';
import assert from 'node:assert/strict';
import { validState, kinds } from '../contract.js';
import { initial, collect, build, dist, grid, move, scan, field, home } from '../simulation.js';
import { command, embark } from '../frontier.js';
import {
  nearbyAction,
  craters,
  enter,
  passages,
  remaining,
  roomFor,
  roomTypes,
  survey,
  walkInside,
  walkRoute,
} from '../surface.js';
const park = (s) => command(s, grid(s), 'park');
function walk(s, goal, range) {
  const path = walkRoute(s, goal, range);
  assert(path);
  for (const p of path) {
    for (let n = 0; n < 2000 && dist(p, s.rover) > 0.13; n++)
      move(s, p.x - s.rover.x, p.y - s.rover.y, 1 / 30);
    assert(dist(p, s.rover) <= 0.13, 'reachable waypoint');
  }
  assert(dist(s.rover, goal) < range + 0.13);
}

test('walking from the base leaves the vehicle parked and uses no charge, even at the sector boundary', () => {
  const s = initial('survival', 27);
  for (const [x, y] of [
    [-3.75, 4.95],
    [160, 160],
    [-160, 160],
    [160, -160],
  ]) {
    Object.assign(s.rover, { x, y });
    const parked = { x, y, heading: s.rover.heading };
    assert.equal(park(s), '');
    assert(s.x.walking && s.rover.driving);
    assert.deepEqual(s.x.parked, parked);
    assert(dist(s.rover, parked) > 1);
    assert(validState(s));
    assert.equal(park(s), '');
    assert.deepEqual(s.rover, { ...parked, driving: true });
  }
  home(s);
  assert.equal(park(s), '');
  const charge = s.x.battery;
  walk(s, s.buildings[3], 3.5);
  assert(park(s));
  assert.equal(s.x.battery, charge);
  walk(s, s.x.parked, 2.86);
  assert.equal(park(s), '');
  assert.equal(s.x.walking, false);
  home(s);
  s.x.vehicle = 4;
  assert(park(s));
  assert(!s.rover.driving && !s.x.walking);
});
test('all module types have interiors and only intact corridors and tunnels lead to another room', () => {
  for (const k of kinds) assert(roomTypes.includes(roomFor(k)[0]));
  const s = initial('creative', 28);
  assert(build(s, 'tunnel', { x: 0, y: 6 }, 2));
  assert(build(s, 'lab', { x: 0, y: 18 }, 1));
  const [hub, solar, , , hab, tunnel, lab] = s.buildings;
  assert.equal(park(s), '');
  assert.equal(enter(s, lab), null);
  walk(s, hub, 3.49);
  const room = enter(s, hub);
  assert(room.first);
  walkInside(room, 1, 0, 3);
  assert.equal(room.x, 2.84);
  assert(passages(s, hub).some((v) => v.module === hab && v.type === 'corridor'));
  assert(!passages(s, hub).some((v) => v.module === solar));
  assert(!enter(s, solar, hub));
  assert(enter(s, tunnel, hub));
  assert(enter(s, lab, tunnel));
  assert(dist(s.rover, lab) < 4);
  assert(enter(s, tunnel, lab));
  lab.broken = true;
  assert(!enter(s, lab, tunnel));
  assert(!passages(s, tunnel).some((v) => v.module === lab));
  assert(validState(s));
});
test('returning to the same module does not repeat its science or credits', () => {
  const s = initial('survival', 31);
  park(s);
  const hub = s.buildings[0];
  walk(s, hub, 3.49);
  assert(enter(s, hub).first);
  assert(!enter(s, hub).first);
  assert.equal(s.stock.science, 8);
  assert.equal(s.x.goods.credits, 90);
  assert(validState(s));
});
test('crater samples and hand collection have distinct one-time rewards and share the discovery catalogue', () => {
  const s = initial('survival', 31);
  const sites = craters(s);
  assert.equal(sites.length, 27);
  const ids = [...sites, ...field(s), ...field(s, 6)].map((v) => v.id);
  assert.equal(new Set(ids).size, ids.length);
  const echo = remaining(s)[0];
  assert(!survey(s, echo));
  park(s);
  assert(!survey(s, echo));
  walk(s, echo, 2.5);
  assert.deepEqual(survey(s, echo), { qty: 4, science: 15 });
  assert(!survey(s, echo));
  scan(s, true);
  const prompt = nearbyAction(s);
  assert.equal(prompt.label, 'Collect');
  assert.equal(prompt.item.kind, 'ice');
  assert.equal(collect(s, prompt.item).analysis, 3);
  assert(!collect(s, prompt.item));
  assert.equal(s.stock.science, 18);
  assert.equal(s.x.haul, 1);
  assert(validState(s));
  embark(s, 1);
  park(s);
  assert(!craters(s).length);
  assert(!survey(s, echo));
  home(s);
  assert(!s.x.walking);
  assert.equal(remaining(s).length, 26);
  assert(s.taken.includes(echo.id));
  assert(!s.finds.includes('sample'));
  assert(validState(s));
});
