import test from 'node:test';
import assert from 'node:assert/strict';
import {
  initial,
  grid,
  build,
  reason,
  research,
  requirement,
  tick,
  manage,
  scanRange,
  blueprints,
  home,
  field,
  scan,
  collect,
  launch,
} from '../simulation.js';
import { validState, kinds, districtTech, canReplace } from '../contract.js';
import { migrate, command, hold } from '../frontier.js';
import { suggestedSite } from '../guidance.js';
import { planSite, powerAfter } from '../construction.js';
import { craters, survey } from '../surface.js';
import { districts, discoveries, pairs } from '../districts.js';
import {
  choices,
  fitting,
  quote,
  refit,
  partnerFor,
  signals,
  startObservation,
  observation,
  skyStatus,
} from '../development.js';

function run(s, seconds) {
  const events = [];
  for (let i = 0; i < seconds; i++) tick(s, (k, text) => events.push([k, text]));
  assert(validState(s));
  return events;
}
function place(s, kind) {
  const p = suggestedSite(s, kind);
  assert(p, kind + ' ' + reason(s, kind));
  assert(build(s, kind, p), kind);
  return s.buildings.at(-1);
}

test('the 20 district modules have working partners and all 61 structures have two independent two-tier upgrade paths', () => {
  assert.deepEqual(Object.keys(discoveries), districtTech);
  assert.equal(Object.keys(districts).length, 20);
  for (const k of Object.keys(districts)) {
    assert(blueprints[pairs[k][0]]);
    const need = blueprints[k][5];
    assert(!need || discoveries[need]);
  }
  for (const k of kinds) {
    const s = initial('creative', 41);
    const b = s.buildings[0];
    if (k !== 'hub') s.buildings.push({ ...b, kind: k, vein: k === 'mine' ? 'ice' : '', x: 24 });
    const module = s.buildings.at(-1);
    assert.equal(choices[k].length, 2, k);
    for (const path of [1, -1]) {
      assert(refit(s, module, path));
      const first = fitting(module);
      assert.equal(first.tier, 1);
      assert(refit(s, module, path));
      const second = fitting(module);
      assert.equal(second.tier, 2);
      for (const [key, v] of Object.entries(first.bonus)) assert.equal(second.bonus[key], v * 2);
      assert(!refit(s, module, path));
      assert(validState(s));
      assert.deepEqual(migrate(structuredClone(s)), s);
      run(s, 10);
    }
  }
});

test('upgrades charge once, replace the previous effect and turn off when damaged', () => {
  const s = initial('survival', 41),
    solar = s.buildings[1];
  s.stock.science = 80;
  s.stock.alloy = 150;
  assert(!refit(s, solar, 1));
  assert(!refit(s, solar, 0));
  place(s, 'lab');
  const power = grid(s).supply;
  const a = s.stock.alloy;
  assert(refit(s, solar, 1));
  assert.equal(s.stock.alloy, a - 16);
  assert.equal(s.stock.science, 72);
  assert.equal(grid(s).supply, power + 9);
  assert(!refit(s, solar, 1));
  place(s, 'works');
  assert(!refit(s, solar, 1));
  s.x.goods.chips = 4;
  assert(refit(s, solar, 1));
  assert.equal(s.x.goods.chips, 0);
  assert.equal(grid(s).supply, power + 18);
  assert(quote(s, solar, -1).switching);
  s.stock.alloy = 20;
  assert(refit(s, solar, -1));
  assert.equal(grid(s).storage, 480);
  assert.equal(grid(s).supply, power);
  solar.broken = true;
  assert(!grid(s).storage);
  assert(!refit(s, solar, 1));
  s.stock.alloy = 12;
  assert(manage(s, solar, true));
  assert.equal(grid(s).storage, 480);
  assert(manage(s, solar, false));
  assert(!grid(s).storage);
  assert(!refit(s, solar, 1));
});

test('placement, paired production, blackouts, radar range and laser interception use the real grid', () => {
  const s = initial('creative', 44);
  const p = suggestedSite(s, 'heliostat');
  const plan = planSite(s, 'heliostat', p);
  assert.equal(plan.partner.kind, 'solar');
  const before = grid(s).power;
  assert.equal(powerAfter(s, 'heliostat', plan.point), before + 42);
  assert(build(s, 'heliostat', plan.point, 2));
  const furnace = s.buildings.at(-1);
  assert.equal(grid(s).power, before + 42);
  plan.partner.broken = true;
  assert(!partnerFor(s, furnace));
  assert.equal(grid(s).bonus.power, 32);
  s.x.hazard = 'night';
  assert.equal(grid(s).bonus.power, 0);
  const range = scanRange(s);
  place(s, 'uplink');
  assert.equal(scanRange(s), range + 6);
  const live = initial('survival', 40);
  live.tech.push('optics', 'radio', 'ballistics', 'tracking');
  live.x.goods.chips = 4;
  run(live, 100);
  place(live, 'lance');
  live.time = 179;
  live.stock.ammo = 0;
  assert(run(live, 1).some(([k]) => k === 'intercept'));
  assert(live.buildings.every((b) => !b.broken));
});

test('an interrupted observation retains its timer and costs, resumes after repair and grants one permanent perk', () => {
  const s = initial('survival', 45);
  place(s, 'lab');
  const array = place(s, 'seismic');
  assert(partnerFor(s, array));
  assert(!startObservation(s, grid(s)));
  const site = craters(s)[0];
  Object.assign(s.rover, { x: site.x, y: site.y, driving: true });
  s.x.walking = true;
  assert(survey(s, site));
  home(s);
  run(s, 10);
  const price = s.stock.science;
  assert(startObservation(s, grid(s)));
  assert(!startObservation(s, grid(s)));
  assert.equal(s.stock.science, price - 18);
  run(s, 11);
  array.broken = true;
  run(s, 6);
  assert.equal(s.x.sky.remaining, 9);
  const loaded = migrate(JSON.parse(JSON.stringify(s)));
  assert(manage(loaded, loaded.buildings.at(-1), true));
  const power = grid(loaded).power;
  assert(run(loaded, 9).some(([, t]) => t.includes('Echo in the dust')));
  assert.equal(loaded.x.sky.completed, 1);
  assert.equal(grid(loaded).power, power + 5);
  assert(!startObservation(loaded, grid(loaded)));
  run(loaded, 10);
  assert.equal(grid(loaded).power, power + 5);
});

test('v3 migration preserves orientations and in-flight progress without granting discoveries', () => {
  const s = initial('survival', 41);
  const b = place(s, 'lab');
  b.rotation = 2;
  s.site = 2;
  s.rover.driving = true;
  s.seen = [126];
  const v3 = structuredClone(s);
  delete v3.x.sky;
  delete v3.work;
  v3.version = 3;
  assert(validState(v3));
  assert.deepEqual(migrate(v3), s);
  assert(!v3.x.sky);
  assert(!canReplace(s, v3));
  assert(canReplace(v3, s));
  const sandbox = initial('creative', 42);
  const old = structuredClone(sandbox);
  old.version = 3;
  old.tech = old.tech.filter((t) => !districtTech.includes(t));
  delete old.x.sky;
  delete old.work;
  assert(validState(old));
  assert(validState(migrate(old)));
  assert.deepEqual(new Set(migrate(old).tech), new Set(sandbox.tech));
});
test('a survival colony can finish all signals and begin the repeat surveys without material grants', () => {
  const s = initial('survival', 41);
  const act = (...args) => assert.equal(command(s, grid(s), ...args), '', args.join(' '));
  const study = (...keys) => {
    for (const k of keys) assert(research(s, k), k + ' ' + requirement(s, k));
  };
  const buildAll = (...keys) => keys.forEach((k) => place(s, k));
  const harvest = (k, n) => {
    for (let i = 0; i < n; i++) {
      const v = field(s).find((p) => p.kind === k && !s.taken.includes(p.id));
      assert(v, k + ' ' + i);
      Object.assign(s.rover, { driving: true, x: v.x, y: v.y });
      scan(s, true);
      assert.equal(collect(s, v)?.v.id, v.id);
      if (s.x.haul >= hold(s)) home(s);
    }
    home(s);
  };
  const listen = () => {
    const g = grid(s);
    const { m, why, missing } = skyStatus(s, g);
    assert(
      startObservation(s, g),
      [m.name, why, ...missing, JSON.stringify(s.x.goods), JSON.stringify(s.stock)].join(' '),
    );
    const rank = s.x.sky.completed;
    run(s, m.duration);
    assert.equal(s.x.sky.completed, rank + 1, m.name + ' ' + skyStatus(s, grid(s)).why);
  };
  buildAll('lab');
  for (const [k, n] of Object.entries({
    ore: 26,
    gas: 12,
    relic: 10,
    ice: 6,
    rare: 4,
    silicon: 4,
    helium: 4,
  }))
    harvest(k, n);
  for (const v of craters(s).slice(0, 5)) {
    Object.assign(s.rover, { x: v.x, y: v.y, driving: true });
    s.x.walking = true;
    assert(survey(s, v));
    home(s);
  }
  study('cells', 'drilling', 'optics', 'radio', 'ballistics', 'mirrors', 'kinetics', 'thermal');
  buildAll(
    'heliostat',
    'geothermal',
    'works',
    'seismic',
    'uplink',
    'recycler',
    'recycler',
    'lab',
    'lab',
    'lab',
    'works',
    'works',
    'terrace',
    'foundry',
  );
  run(s, 110);
  study('burrowing', 'flight', 'tracking');
  listen();
  listen();
  buildAll('solar', 'repair', 'satellite', 'lance', 'lance', 'lance');
  run(s, 200);
  study('prefab', 'aquatics', 'crystals', 'cooling');
  buildAll(
    'lodge',
    'reef',
    'silica',
    'cryo',
    'refinery',
    'robotics',
    'splitter',
    'park',
    'rocket',
    'tank',
    'tank',
  );
  assert(launch(s, 1));
  const v = field(s)[0];
  Object.assign(s.rover, { x: v.x, y: v.y });
  scan(s, true);
  assert(collect(s, v));
  home(s);
  run(s, 360);
  study('fusion', 'additive', 'confinement', 'particles');
  buildAll('printer', 'yard', 'stellarator');
  const lab = s.buildings.find((b) => b.kind === 'lab');
  assert(refit(s, lab, 1));
  assert(refit(s, lab, 1));
  study('sport', 'curation', 'plasma');
  buildAll('crucible', 'stadium', 'collider');
  run(s, 90);
  listen();
  listen();
  act('assemble');
  act('ship', 'captain', 2);
  for (const site of [5, 1]) {
    act('refuel');
    act('fly', site);
    act('project', 'settle');
    home(s);
  }
  listen();
  study('transmission');
  buildAll('beacon', 'gallery', 'flywheel', 'condenser');
  listen();
  assert.equal(s.x.sky.completed, signals.length);
  const perk = grid(s).bonus;
  const extra = observation(s);
  assert(extra.reward);
  const credits = s.x.goods.credits;
  listen();
  assert(s.x.goods.credits >= credits + extra.reward.credits);
  assert.deepEqual(grid(s).bonus, perk);
  assert(districtTech.every((k) => s.tech.includes(k)));
  assert(Object.keys(districts).every((k) => s.buildings.some((b) => b.kind === k)));
});
