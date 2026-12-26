import test from 'node:test';
import assert from 'node:assert/strict';
import {
  initial,
  grid,
  build,
  connection,
  placement,
  scan,
  fields,
  home,
  manage,
} from '../simulation.js';
import { planSite, modelName, powerAfter } from '../construction.js';
import { migrate } from '../frontier.js';
import { validState, canReplace, kinds } from '../contract.js';

test('planning is free, the snap and power preview agree with construction, and free placement is exact', () => {
  const s = initial('survival', 23),
    before = structuredClone(s);
  const raw = { x: 0.4, y: 6.4 };
  const plan = planSite(s, 'lab', raw);
  assert.deepEqual(plan.point, { x: 0, y: 6 });
  assert.equal(plan.link.parent.kind, 'hub');
  assert.equal(plan.link.type, 'corridor');
  for (const p of plan.points) assert.equal(placement(s, 'lab', p), '');
  assert.deepEqual(planSite(s, 'lab', raw, false).point, raw);
  assert.equal(planSite(s, 'lab', { x: 2.22, y: 7.9 }).alignment, 'Grid');
  assert(planSite(s, 'lab', { x: 0, y: 0 }).error);
  for (const n of [-1, 4, 1.5, NaN, '1']) assert(!build(s, 'lab', plan.point, n));
  assert.deepEqual(s, before);
  const power = powerAfter(s, 'lab');
  assert(build(s, 'lab', plan.point, 2));
  const lab = s.buildings.at(-1);
  assert.equal(grid(s).power, power);
  assert.equal(modelName(lab), 'lab-2');
  assert.deepEqual(connection(s.buildings, lab, lab.kind, s.buildings.length - 1), plan.link);
  assert(!build(s, 'lab', plan.point, 3));
  assert.equal(s.stock.alloy, before.stock.alloy - 36);
  assert(validState(s));
});
test('a shaft provides a 12 m snap inside its extended reach, and damaged anchors cannot connect', () => {
  const s = initial('creative', 1);
  const shaft = { x: 0, y: 6 };
  assert(build(s, 'tunnel', shaft, 1));
  const anchor = s.buildings.at(-1);
  const route = planSite(s, 'solar', { x: 0.43, y: 17.76 });
  assert.deepEqual(route.point, { x: 0, y: 18 });
  assert.equal(route.link.type, 'tunnel');
  assert.equal(route.link.parent, anchor);
  assert.equal(route.error, '');
  assert(!connection(s.buildings, { x: 0, y: 20.1 }, 'lab'));
  anchor.broken = true;
  assert(!connection(s.buildings, route.point, 'solar'));
  assert(!build(s, 'solar', route.point, 2));
  assert(manage(s, anchor, true));
  assert(build(s, 'solar', route.point, 2));
  assert(validState(s));
});
test('a rotated utility uses a cable and an extractor can only lock to a surveyed seam', () => {
  const s = initial('creative', 1);
  const raw = { x: -9.8, y: 6.15 };
  assert(planSite(s, 'mine', raw).error);
  s.rover.driving = true;
  scan(s, true);
  home(s);
  const mine = planSite(s, 'mine', raw);
  assert.equal(mine.alignment, 'Seam');
  assert.deepEqual(mine.point, { x: fields[0][0].x, y: fields[0][0].y });
  assert.equal(mine.link.type, 'power');
  assert(build(s, 'mine', mine.point, 3));
  assert.equal(s.buildings.at(-1).vein, 'ice');
  assert(validState(s));
});
test('all buildable models have four legal orientations and survive save restoration', () => {
  for (const kind of kinds.filter((k) => !['hub', 'outpost'].includes(k))) {
    for (let rotation = 0; rotation < 4; rotation++) {
      const s = initial('creative', 21);
      s.seen = [0];
      const site = kind === 'mine' ? fields[0][0] : { x: 0, y: 6 };
      assert(build(s, kind, site, rotation), kind);
      const v = migrate(JSON.parse(JSON.stringify(s)));
      assert(validState(v));
      assert.equal(v.buildings.at(-1).rotation, rotation);
      assert.equal(modelName(v.buildings.at(-1)), kind + (rotation ? '-' + rotation : ''));
    }
  }
});
test('older frontier colonies keep their stock, positions and discoveries at the original heading', () => {
  const s = initial('survival', 1);
  s.seen = [0];
  assert(build(s, 'lab', { x: 0, y: 6 }));
  const { sky, ...x } = s.x;
  const legacy = { ...s, x, version: 2, buildings: s.buildings.map(({ rotation, ...b }) => b) };
  delete legacy.work;
  const before = structuredClone(legacy);
  assert(validState(legacy));
  assert.deepEqual(migrate(legacy), s);
  assert.deepEqual(legacy, before);
  assert(canReplace(legacy, s));
  assert(!canReplace(s, legacy));
});
