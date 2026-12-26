import test from 'node:test';
import assert from 'node:assert/strict';
import {
  initial,
  grid,
  field,
  tick,
  home,
  scan,
  collect,
  move,
  build,
  launch,
  research,
  blueprints,
} from '../simulation.js';
import {
  command,
  facilities,
  crewName,
  migrate,
  colonySites,
  maxBattery,
  hold,
  manufacture,
  forecast,
  awards,
} from '../frontier.js';
import { panel, panels } from '../frontier-ui.js';
import { validState, canReplace, kinds } from '../contract.js';
import { signal, terrain } from '../terrain.js';
import { techNames } from '../catalogue.js';
const run = (s, n) => {
  const log = [];
  while (n-- > 0) tick(s, (k) => log.push(k));
  assert(validState(s));
  return log;
};
const act = (s, ...args) => {
  assert.equal(command(s, grid(s), ...args), '', args.join(' '));
  assert(validState(s), 'save after ' + args.join(' '));
};
const modules = (s, ...keys) => {
  for (const kind of keys)
    s.buildings.push({
      kind,
      x: (s.buildings.length % 25) * 5,
      y: Math.floor(s.buildings.length / 25) * 5,
      broken: false,
      vein: kind === 'mine' ? 'ore' : '',
      rotation: 0,
    });
};
function sample(s, p) {
  Object.assign(s.rover, { driving: true, x: p.x, y: p.y });
  scan(s, true);
  const result = collect(s);
  assert.equal(result?.v.id, p.id);
  assert(validState(s));
  return result;
}
test('legacy journeys preserve asteroid samples, lunar IDs and next arrival on migration', () => {
  const old = initial();
  delete old.x;
  delete old.work;
  old.version = 1;
  for (const b of old.buildings) delete b.rotation;
  old.time = 237;
  old.site = 2;
  old.rover.driving = true;
  old.taken = [3, 120];
  old.seen = [3, 120];
  assert(validState(old));
  const s = migrate(old);
  assert(validState(s));
  assert(canReplace(old, s));
  assert(!canReplace(s, old));
  assert.equal(s.x.arrival, 240);
  home(s);
  assert.deepEqual(s.taken, [3]);
  assert.equal(s.best.expeditions, 1);
  assert(run(s, 3).includes('supply'));
});
test('programmes, roles and amenities affect work, housing and migration', () => {
  const s = initial();
  s.stock.science = 9000;
  assert(build(s, 'lab', { x: 0, y: 6 }));
  const lab = grid(s).lab;
  act(s, 'train', 0);
  act(s, 'train', 0);
  assert(grid(s).lab > lab);
  act(s, 'job', 1);
  assert.equal(s.x.jobs[1], 2);
  assert.equal(new Set(Array.from({ length: 604 }, (_, i) => crewName(s, i))).size, 604);
  modules(s, ...new Set(facilities.flat()), ...Array(6).fill('solar'));
  for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) act(s, 'rank', i);
  assert.equal(new Set(techNames.flat()).size, 100);
  modules(
    s,
    'arcology',
    'apartment',
    'villa',
    'hospital',
    'park',
    'school',
    'cafe',
    'theatre',
    'university',
    'forest',
    'mall',
    'lake',
  );
  assert(grid(s).morale >= 85);
  assert(grid(s).capacity > 200);
  run(s, 30);
  assert(s.stock.crew > 4);
  assert(s.x.badges.includes(9));
  for (const [id] of Object.entries(panels)) assert(!panel(s, id).includes('undefined'), id);
});
test('deterministic fog, garage equipment, astronaut visits and remote stations', () => {
  const s = initial('survival', 333);
  s.stock.alloy = 3000;
  s.x.goods.chips = 50;
  const first = structuredClone(terrain(333));
  assert.notDeepEqual(terrain(444), first);
  assert.deepEqual(terrain(333), first);
  const fog = s.x.fog.length;
  const b = maxBattery(s),
    c = hold(s);
  for (let i = 0; i < 6; i++) act(s, 'rig', i);
  assert(maxBattery(s) > b && hold(s) > c);
  act(s, 'rigSelect', 1);
  s.rover.driving = true;
  act(s, 'park');
  Object.assign(s.rover, { x: 3, y: 0 });
  act(s, 'visit', 0);
  assert.equal(s.stock.science, 8);
  Object.assign(s.rover, s.x.parked);
  act(s, 'park');
  move(s, -1, 0, 0.5);
  assert(s.x.battery < maxBattery(s));
  assert(sample(s, signal(s, 'rare')).qty > 20);
  assert(s.x.fog.length > fog);
  Object.assign(s.rover, { x: 30, y: 0 });
  act(s, 'outpost');
  home(s);
  assert(build(s, 'solar', { x: 34.4, y: 4 }));
  modules(s, 'rail');
  const a = s.stock.alloy;
  run(s, 10);
  assert(s.stock.alloy >= a + 5);
});
test('production, paused lines, conveyor and crew orders spend inputs and fulfil contracts', () => {
  const s = initial();
  modules(
    s,
    'solar',
    'solar',
    'splitter',
    'smelter',
    'foundry',
    'robotics',
    'refinery',
    'belt',
    'drone',
    'crawler',
  );
  Object.assign(s.x.goods, { helium: 10, rare: 4, silicon: 4, regolith: 4 });
  s.seen = [0, 142, 143, 144];
  const a = s.stock.alloy;
  manufacture(s, grid(s), field(s));
  assert(s.stock.alloy > a && s.x.goods.hydrogen === 4 && s.x.goods.robots >= 1 && s.x.goods.fuel >= 8);
  act(s, 'line', 3);
  const f = s.x.goods.fuel;
  run(s, 10);
  assert.equal(s.x.goods.fuel, f);
  act(s, 'contract', 0);
  act(s, 'fulfil');
  assert.equal(s.x.done, 1);
  act(s, 'slots');
  assert.equal(s.cargo.length, 4);
  act(s, 'hire', 1);
  assert.equal(s.stock.crew, 5);
  assert.equal(s.x.training[4], 2);
  act(s, 'aid');
  assert(!run(s, 120).includes('supply'));
});
test('alien signals lead from a station into a lava tube and an irreversible gateway decision', () => {
  const s = initial('survival', 987);
  s.stock.science = 500;
  for (const v of field(s)
    .filter((p) => p.kind === 'relic')
    .slice(0, 3))
    sample(s, v);
  assert.equal(s.x.path, 1);
  sample(s, signal(s, 'station'));
  sample(s, signal(s, 'tube'));
  act(s, 'cave');
  const [vault, gate] = field(s);
  sample(s, vault);
  sample(s, gate);
  act(s, 'policy', 1);
  assert(command(s, grid(s), 'policy', 2));
  for (let i = 0; i < 6; i++) act(s, 'decode', i);
  assert.equal(s.x.path, 4);
  home(s);
  assert(s.taken.includes(801));
  assert(!s.best.expeditions);
  assert(validState(s));
});
test('storm forecasts match impacts, storage buffers night, repair and responses spend supplies', () => {
  for (let seed = 0; seed < 7; seed++) {
    const s = initial('hardcore', seed);
    modules(s, 'battery', 'tunnel', 'rail', 'lab');
    const kind = forecast(s).kind;
    run(s, 100);
    assert.equal(s.x.hazard, kind);
    if (kind === 'night') {
      assert.equal(grid(s).supply, 6);
      assert(grid(s).online);
    }
    if (kind === 'quake') assert(s.buildings.some((b) => b.broken));
    if (kind === 'delay') assert.equal(s.x.arrival, 160);
    s.x.goods.oxygen = 3;
    act(s, 'respond');
    assert.equal(s.x.hazard, '');
    assert.equal(s.x.goods.oxygen, 1);
  }
  const s = initial();
  modules(s, 'repair');
  s.buildings[1].broken = true;
  run(s, 10);
  assert(!s.buildings[1].broken);
});
test('ship design, crew assignment, station, asteroid, Mars and persistent freight', () => {
  const s = initial();
  modules(s, 'solar', 'rocket', 'yard');
  Object.assign(s.x.goods, { parts: 100, robots: 50, fuel: 80, oxygen: 80, hydrogen: 80 });
  s.stock.alloy = 2000;
  act(s, 'ship', 'hull');
  act(s, 'ship', 'captain', 2);
  act(s, 'assemble');
  assert(command(s, grid(s), 'fly', 4));
  for (let i = 0; i < 6; i++) act(s, 'refuel');
  assert(command(s, grid(s), 'fly', 4));
  for (const site of [5, 1, 4]) {
    if (site === 4) act(s, 'refuel');
    act(s, 'fly', site);
    act(s, 'project', 'settle');
    act(s, 'project', 'industry');
    act(s, 'project', 'fleet');
    assert.equal(colonySites(s).length, 4);
    assert(panel(s, 'fleet').includes('Trade fleet'));
    home(s);
  }
  const c = s.x.goods.credits;
  run(s, 30);
  assert(s.x.goods.credits > c);
  assert.equal(s.x.trades, 3);
  assert(s.x.worlds[3].pop);
  assert(s.x.ship.propellant < 60);
  assert(s.x.badges.includes(7));
});
test('creative exploration cannot raise competitive scores, hardcore faces earlier threats', () => {
  const s = initial('creative');
  assert(build(s, 'rocket', { x: 0, y: 6 }));
  assert(launch(s, 1));
  sample(s, field(s)[0]);
  home(s);
  run(s, 600);
  assert.deepEqual(s.best, { settlers: 0, relics: 0, expeditions: 0 });
  assert(!s.x.badges.length);
  assert(!s.x.hazard);
  assert(forecast(initial('hardcore')).in < forecast(initial()).in);
  assert.equal(kinds.length, 61);
  assert.equal(Object.keys(blueprints).length, kinds.length);
  assert.equal(awards.length, 15);
});

test('a survival outpost can finance its way to a trading Mars settlement without resource grants', () => {
  const s = initial('survival', 41);
  const place = (kind) => {
    for (let r = 5; r <= 36; r += 1)
      for (let j = 0; j < 36; j++) {
        const p = { x: Math.cos((j * Math.PI) / 18) * r, y: Math.sin((j * Math.PI) / 18) * r };
        if (build(s, kind, p)) return;
      }
    assert.fail('unable to place ' + kind + ' with ' + JSON.stringify(s.stock));
  };
  const harvest = (k, number) => {
    for (let j = 0; j < number; j++) {
      const v = field(s).find((p) => p.kind === k && !s.taken.includes(p.id));
      sample(s, v);
      if (s.x.haul >= hold(s)) home(s);
    }
    home(s);
  };
  place('lab');
  harvest('ore', 26);
  harvest('gas', 9);
  harvest('relic', 8);
  harvest('ice', 4);
  for (let i = 0; i < 4; i++) place('solar');
  place('works');
  for (const k of ['drilling', 'burrowing', 'flight']) assert(research(s, k));
  for (const k of ['rocket', 'splitter', 'splitter', 'foundry', 'refinery', 'robotics', 'yard']) place(k);
  harvest('rare', 3);
  harvest('silicon', 4);
  harvest('helium', 3);
  assert(grid(s).online);
  run(s, 100);
  act(s, 'assemble');
  act(s, 'ship', 'captain', 2);
  for (const [site, tanks] of [
    [5, 1],
    [1, 1],
    [4, 4],
  ]) {
    for (let i = 0; i < tanks; i++) act(s, 'refuel');
    act(s, 'fly', site);
    act(s, 'project', 'settle');
    if (site === 4) act(s, 'project', 'fleet');
    home(s);
  }
  run(s, 20);
  assert.equal(s.x.trades, 1);
  assert(s.x.worlds[3].pop);
});

test('all contract types, remote rescue and tourist stays have distinct requirements', () => {
  const s = initial('survival', 37);
  modules(s, 'solar', 'solar', 'villa', 'theatre', 'lab', 'rocket');
  s.x.goods.helium = 5;
  s.x.goods.parts = 5;
  s.x.goods.chips = 2;
  s.stock.science = 55;
  for (let i = 0; i < 6; i++) {
    act(s, 'contract', i);
    if (i === 3) {
      assert(command(s, grid(s), 'fulfil'));
      run(s, 30);
    }
    if (i === 5) {
      assert(command(s, grid(s), 'fulfil'));
      sample(s, signal(s, 'wreck'));
      home(s);
    }
    act(s, 'fulfil');
  }
  assert.equal(s.x.done, 6);
  assert.equal(s.stock.crew, 5);
  assert.equal(s.x.jobs[4], 2);
  assert(s.x.goods.credits > 500);
});
test('competition awards a developed colony and crews keep playing past a second race', () => {
  const s = initial('survival', 47);
  s.x.ranks.fill(10);
  s.x.policy = 3;
  s.x.alien = [4];
  modules(s, 'solar', 'arcology', 'apartment', 'park', 'university', 'villa', 'cafe', 'hospital', 'school');
  s.x.done = 15;
  run(s, 600);
  assert(s.x.races);
  assert(s.x.badges.includes(11));
  run(s, 610);
  assert(s.x.rivals.every((v) => v > 0));
  assert(s.stock.crew > 100);
  assert(validState(s));
});
test('restored flights respect the promised second without starting an extra production cycle', () => {
  const s = initial('survival', 17);
  run(s, 2);
  act(s, 'aid');
  run(s, 3);
  act(s, 'aid');
  assert(!run(s, 119).includes('supply'));
  const before = s.stock.alloy;
  assert(run(s, 1).includes('supply'));
  assert.equal(s.stock.alloy, before + 28);
});
