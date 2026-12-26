import test from 'node:test';
import assert from 'node:assert/strict';
import {
  initial,
  advance,
  grid,
  objectiveText,
  rewardText,
  requirement,
  tick,
  meteorCount,
  fields,
  scan,
  collect,
  home,
  field,
} from '../simulation.js';
import { addCrew, command, manufacture, contracts, techCost, waterReserve } from '../frontier.js';
import { signal } from '../terrain.js';
import { panel } from '../frontier-ui.js';
import { nextStep } from '../guidance.js';
import { validState } from '../contract.js';

function install(s, ...kinds) {
  for (const kind of kinds)
    s.buildings.push({
      kind,
      x: 5 * s.buildings.length,
      y: 0,
      broken: false,
      rotation: 0,
      vein: kind === 'mine' ? 'ore' : '',
    });
}
function recover(s, point) {
  Object.assign(s.rover, { driving: true, x: point.x, y: point.y });
  scan(s, true);
  assert.equal(collect(s, point)?.v, point);
}
function run(s, seconds) {
  const events = [];
  for (let i = 0; i < seconds; i++) tick(s, (action, message) => events.push([action, message]));
  return events;
}

test('early fieldwork counts once, account records and passive output cannot complete missions', () => {
  const s = initial('survival', 0);
  assert.equal(s.stock.alloy, 100);
  s.chapter = 2;
  install(s, 'lab', 'mine', 'works', 'solar');
  s.tech.push('drilling', 'burrowing');
  s.best.relics = 10;
  run(s, 20);
  assert(!advance(s));
  recover(s, fields[0][2]);
  assert.equal(objectiveText(s, 2, 2), 'Lunar ore · 1 / 2');
  assert(!advance(s));
  recover(s, fields[0][5]);
  const { alloy, science } = s.stock;
  assert.equal(rewardText(2), '+18 alloy · +18 science');
  assert(advance(s));
  assert(!advance(s));
  assert.equal(s.stock.alloy, alloy + 18);
  assert.equal(s.stock.science, science + 18);
  s.stock.science = 1000;
  for (const i of [3, 4]) recover(s, fields[0][i]);
  assert.match(requirement(s, 'flight'), /2 \/ 3/);
  recover(s, fields[0][9]);
  home(s);
  assert.equal(requirement(s, 'flight'), '');
  assert(validState(s));
});

test('the guide uses unmined ore to fund the launch pad and checks crew seats against lost bays', () => {
  const s = initial('survival', 0);
  s.chapter = 4;
  s.tech.push('drilling', 'burrowing', 'flight');
  install(s, 'lab', 'tunnel', 'solar', 'hab');
  s.taken.push(704);
  s.seen.push(704);
  addCrew(s, 4);
  s.cargo = ['crew', 'alloy', 'crew'];
  s.x.disabled = true;
  assert.equal(nextStep(s).action, 'cargo');
  s.cargo = ['crew', 'crew', 'alloy'];
  s.stock.alloy = 30;
  assert.equal(nextStep(s).action, 'drive');
  s.rover.driving = true;
  scan(s, true);
  assert.equal(nextStep(s).target.kind, 'ore');
  assert(validState(s));
});

test('a warning precedes the night deficit and stored power bridges it', () => {
  const s = initial('survival', 0);
  install(s, 'lab', 'works', 'mine');
  assert.equal(grid(s).solar, 14);
  assert.equal(grid(s).power, 3);
  assert.equal(grid(s).nightBalance, -1);
  s.time = 99;
  assert.match(run(s, 1).find(([k]) => k === 'warning')[1], /Night in 20s/);
  const buffered = structuredClone(s);
  install(buffered, 'battery');
  run(s, 20);
  run(buffered, 20);
  assert.equal(grid(s).solar, 10);
  assert(!grid(s).online);
  assert(grid(buffered).online);
  const reserve = buffered.x.power;
  run(buffered, 5);
  assert.equal(buffered.x.power, reserve - 5);
  s.tech.push('cells');
  assert.equal(grid(s).solar, 15);
  assert(grid(s).online);
  const creative = initial('creative', 0);
  const day = grid(creative).solar;
  creative.time = 120;
  assert.equal(grid(creative).solar, day);
  assert.equal(meteorCount(creative), 0);
});

test('shower forecast matches impact count and a spare interceptor needs another battery or laser', () => {
  for (const extra of [null, 'turret', 'lance']) {
    const s = initial('survival', 0);
    s.time = 339;
    s.x.arrival = 400;
    s.stock.ammo = 5;
    install(s, 'solar', 'turret');
    if (extra) install(s, extra);
    assert.equal(meteorCount(s), 3);
    assert.match(panel(s, 'safety'), /3 incoming/);
    const events = run(s, 21);
    assert.match(events.find(([k]) => k === 'warning')[1], /3 meteors/);
    assert.equal(events.filter(([k]) => k === 'intercept').length, extra ? 3 : 2);
    assert.equal(events.filter(([k]) => k === 'hit').length, extra ? 0 : 1);
    assert.equal(s.stock.ammo, extra === 'turret' ? 2 : 3);
  }
});

test('programme ranks reward investment in science and working facilities without rolling back earned ranks', () => {
  const s = initial('survival', 0);
  install(s, 'lab', 'solar');
  s.stock.science = 850;
  const costs = [];
  for (let level = 1; level <= 10; level++) {
    const cost = techCost(s, 3).science;
    if (level === 4 || level === 8) {
      const facility = level === 4 ? 'works' : 'smelter';
      install(s, facility);
      s.buildings.at(-1).broken = true;
      const before = s.stock.science;
      assert.match(command(s, grid(s), 'rank', 3), /facility/);
      assert.equal(s.stock.science, before);
      s.buildings.at(-1).broken = false;
    }
    assert.equal(command(s, grid(s), 'rank', 3), '');
    costs.push(cost);
  }
  assert(costs.every((value, i) => !i || value > costs[i - 1]));
  assert.equal(s.stock.science, 0);
  s.buildings.at(-1).broken = true;
  assert.equal(s.x.ranks[3], 10);
  assert(validState(s));
});

test('even maximum freight bonuses do not turn resold imports into free credits', () => {
  for (const [index, order, kind] of [
    [0, 2, 'helium'],
    [1, 3, 'parts'],
  ]) {
    const s = initial('survival', 0);
    s.x.ranks[8] = 10;
    const goods = s.x.goods;
    goods.credits = 2000;
    for (let i = 0; i < 2; i++) {
      assert.equal(command(s, grid(s), 'contract', index), '');
      while (goods[kind] < contracts[index][kind]) assert.equal(command(s, grid(s), 'order', order), '');
      assert.equal(command(s, grid(s), 'fulfil'), '');
    }
    assert.equal(goods[kind], 0);
    assert(goods.credits < 2000);
  }
});

test('the wreck awards its pilot only once, even if the buggy stays there', () => {
  const s = initial('survival', 0);
  const wreck = signal(s, 'wreck');
  Object.assign(s.rover, { driving: true, x: wreck.x, y: wreck.y });
  assert.equal(command(s, grid(s), 'contract', 5), '');
  run(s, 2);
  assert(command(s, grid(s), 'fulfil'));
  recover(s, wreck);
  assert.equal(command(s, grid(s), 'fulfil'), '');
  run(s, 2);
  assert.match(command(s, grid(s), 'contract', 5), /already/);
  assert.equal(s.stock.crew, 5);
  assert(validState(s));
});

test('industry runs faster with mined feedstock and protects drinking water across simultaneous lines', () => {
  const s = initial('survival', 1);
  install(s, 'solar', 'solar', 'splitter', 'splitter', 'foundry', 'smelter');
  addCrew(s, 4);
  s.stock.ice = 8;
  s.x.goods.silicon = 0;
  const batch = () => {
    s.time += 10;
    manufacture(s, grid(s), field(s));
  };
  const alloy = s.stock.alloy;
  batch();
  assert.equal(s.stock.ice, waterReserve(s));
  assert.equal(s.stock.alloy, alloy);
  batch();
  assert.equal(s.stock.alloy, alloy + 7);
  assert.equal(s.x.goods.chips, 0);
  s.x.goods.silicon++;
  batch();
  assert.equal(s.x.goods.chips, 3);
  assert.equal(s.stock.ice, 6);
  assert.equal(s.x.goods.hydrogen, 4);
});
