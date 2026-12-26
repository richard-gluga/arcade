import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, CONTRACTS } from '../core.js';
import { emptyState, validState } from '../progress.js';
const fresh = (sector = 1, events = []) => { const g = new Game((type, detail) => events.push({ type, detail })); g.start({ sector, seed: 54 }); return g; };
const ring = () => [{x:5,y:4},{x:5,y:3},{x:5,y:2},{x:4,y:2},{x:3,y:2},{x:2,y:2},{x:2,y:3},{x:2,y:4},{x:2,y:5},{x:3,y:5},{x:4,y:5},{x:5,y:5},{x:6,y:5},{x:7,y:5},{x:8,y:5},{x:9,y:5},{x:10,y:5},{x:11,y:5}];
test('Overdrive needs charge, cannot stack, grants free phases and expires only during play', () => {
  const events = [], g = fresh(1, events); assert.equal(g.overdrive(), false); g.addCharge(200); g.addCharge(20);
  assert.equal(events.filter(e => e.type === 'charged').length, 1); assert(g.overdrive()); assert.equal(g.overdrive(), false);
  const length = g.player.length; assert(g.phase()); assert.equal(g.player.length, length); assert.equal(g.cooldown, 1.05);
  g.addCharge(100); assert.equal(g.charge, 0); g.status = 'paused'; g.update(.05); assert.equal(g.overdriveLeft, 7);
  g.status = 'playing'; g.overdriveLeft = .01; g.update(.02); assert.equal(g.overdriveLeft, 0); assert.equal(g.phaseCost, 4);
  assert.equal(g.stats.overdrives, 1);
});
test('a phased closed loop harvests interior flux and destroys an enclosed armored Warden', () => {
  const events = [], g = fresh(4, events); g.player = ring(); g.capacity = g.player.length; g.direction = 1; g.walls = [];
  g.bots = [{ id: 0, alive: true, warden: true, armor: 2, color: '#fff', body: [{ x: 3, y: 3 }] }];
  g.items = [{ x: 4, y: 4, kind: 'flux' }, { x: 8, y: 8, kind: 'flux' }];
  assert(g.phase()); g.step(); assert.equal(g.status, 'playing'); assert.equal(g.bots[0].alive, false); assert.equal(g.stats.loops, 1); assert.equal(g.flux, 1);
  assert(g.items.some(p => p.x === 8 && p.y === 8)); assert.equal(g.contract.done, true); assert(g.shield);
  const loop = events.find(e => e.type === 'loop'); assert.equal(loop.detail.cells.length, 4);
  assert.equal(g.captureLoop({x:5,y:5}, 12), false); assert.equal(g.stats.loops, 1);
});
test('a loop requires a real, continuous enclosed area and an active phase', () => {
  const g = fresh(); g.player = ring(); g.capacity = g.player.length; g.direction = 1; g.bots = []; g.step(); assert.equal(g.status, 'dead');
  const broken = fresh(); broken.player = ring(); broken.player[4] = {x:20,y:20}; assert.equal(broken.captureLoop({x:5,y:5}, 11), false);
  const tiny = fresh(); assert.equal(tiny.captureLoop({x:4,y:5}, 3), false);
  const shield = fresh(); shield.player = ring(); shield.capacity = shield.player.length; shield.direction = 1; shield.bots = [];
  shield.phase(); shield.phaseLeft = .01; shield.update(.02); shield.shield = true; shield.step();
  assert.equal(shield.status, 'playing'); assert.equal(shield.stats.loops, 0, 'A passive shield is not a deliberate phase capture');
});
test('Warden blocks the gate and requires distinct armor hits; a trap bypasses armor', () => {
  const g = fresh(4), boss = g.bots[0]; g.flux = g.target; g.checkGate(); assert.equal(g.gateOpen, false);
  for (let hit = 0; hit < 3; hit++) {
    g.player = [{x:9,y:15}, {x:8,y:15}, {x:7,y:15}, {x:6,y:15}]; g.capacity = 4; g.direction = 0; g.turns = []; boss.body = [{x:10,y:15}];
    g.phaseLeft = .5; g.phaseHits.clear(); g.step();
    assert.equal(boss.alive, hit < 2); assert.equal(boss.armor, Math.max(0, 1 - hit));
    if (hit < 2) { g.player[0] = {x:9,y:15}; g.step(); assert(boss.alive); assert.equal(boss.armor, Math.max(0, 1 - hit)); }
  }
  assert(g.gateOpen);
  const trapped = fresh(8); trapped.flux = trapped.target; trapped.killBot(trapped.bots[0], true); assert(trapped.gateOpen);
});
test('golden rush sparks expire, reward the existing flux score and do not multiply item supply', () => {
  const g = fresh(3); g.bots = []; const before = g.items.length; g.beginRush(); const rush = g.items.filter(i => i.kind === 'rush'); assert(rush.length > 3 && rush.length <= 7);
  for (const item of rush.slice(0, 3)) g.collect(item);
  assert.equal(g.contract.done, true); assert(g.shield); assert.equal(g.flux, 3); assert.equal(g.score, 600);
  g.time = 9.01; g.update(.01); assert.equal(g.items.length, before); assert.equal(g.items.some(i => i.kind === 'rush'), false);
});
test('bonus contract settles once and grants protection without arbitrary score bonuses', () => {
  const events = [], g = fresh(1, events); g.contract = { ...CONTRACTS[1], progress: 0, done: false };
  g.contractProgress('hunt'); const charge = g.charge; g.contractProgress('hunt');
  assert.equal(g.stats.contracts, 1); assert.equal(g.charge, charge); assert.equal(g.score, 0); assert(g.shield);
  assert.equal(events.filter(e => e.type === 'contract').length, 1);
});
test('reinforcements warn first, never spawn on a rider and never revive a Warden', () => {
  const g = fresh(4), bot = g.bots[1]; bot.alive = false; g.time = 16; g.reinforcements(.05);
  assert.equal(bot.alive, false); assert.equal(g.spawnSignals.length, 1); const signal = g.spawnSignals[0];
  g.player = [{x:signal.x,y:signal.y}]; g.reinforcements(3); assert.equal(bot.alive, false); assert.equal(g.spawnSignals.length, 0);
  g.time = 30; g.reinforcements(.05); assert.equal(g.spawnSignals.length, 1); g.reinforcements(3); assert(bot.alive);
  g.bots[0].alive = false; g.time = 50; g.reinforcements(.05); assert.equal(g.spawnSignals.length, 0);
});
test('close calls charge at a bounded cadence and never grant collision immunity', () => {
  const g = fresh(); g.bots = [{ alive: true, body: [{ x: 10, y: 14 }, {x:11,y:14}, {x:12,y:14}] }];
  g.step(); assert.equal(g.stats.closeCalls, 1); assert.equal(g.charge, 7); g.step(); assert.equal(g.stats.closeCalls, 1);
  g.direction = 3; g.step(); assert.equal(g.status, 'dead');
});
test('runtime rewards reset at a sector entry and do not leak into cloud checkpoints', () => {
  const g = fresh(); g.addCharge(100); g.overdrive(); g.contractProgress('combo', 4); const save = g.checkpoint();
  assert(validState({ ...emptyState(), run: save })); assert.deepEqual(Object.keys(save).sort(), ['mode', 'score', 'secondLifeUsed', 'sector', 'upgrades']);
  g.start(save); assert.equal(g.charge, 0); assert.equal(g.overdriveLeft, 0); assert.equal(g.contract.done, false); assert.equal(g.stats.overdrives, 0);
});
