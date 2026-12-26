import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Battle } from '../battle.js';
import {
  launch,
  refit,
  mission,
  equip,
  settleRaid,
  intercept,
  fork,
  withdraw,
  resolveStage,
} from '../campaign.js';
import { relative, value, proceeds, station } from '../flight.js';
import { emptyState, maxHull, stageCount, validState, missions, unlockedMission } from '../progress.js';

function pilot(b) {
  const type = b.type;
  for (let k = 0; k < 1500 && !b.over; k++) {
    let dx = 0,
      dy = 0;
    const t = b.target;
    if (t) b.guide();
    if (!b.pulse && b.foes.some((q) => relative(b, q).d < 405)) b.repel();
    if (b.duration && !b.dash && t) b.evade();
    if (type === 'S' && t) {
      const v = relative(b, t);
      if (v.d < 370 && v.d) {
        dx = (-v.y + v.x * 0.18) / v.d;
        dy = (v.x + v.y * 0.18) / v.d;
      }
    }
    if ('BHD'.includes(type)) {
      if (type === 'B') b.select(b.boss);
      const a = b.time * 1.7;
      if (type !== 'B' || b.aim === b.boss) {
        dx = Math.cos(a);
        dy = Math.sin(a);
      }
    }
    b.step(0.1, dx, dy);
  }
  assert(b.over, 'Stage timed out ' + b.job.id + ' / ' + b.leg);
}
test('72 distinct missions from an empty save through the last commander, paid for through play', () => {
  const s = emptyState(),
    routes = new Set(),
    times = {};
  let total = 0,
    gear = 0,
    stages = 0;
  for (let id = 0; id < missions; id++) {
    const m = mission(id);
    assert.equal(m.route.length, stageCount(id));
    assert.equal(m.route.endsWith('B'), id % 6 === 5);
    routes.add(m.route);
    assert.equal(launch(s, id + 1), false);
    assert(launch(s, id));
    while (s.front.job) {
      const b = new Battle(s);
      assert(validState(s));
      pilot(b);
      stages++;
      total += b.time;
      times[b.type] = (times[b.type] || 0) + b.time;
      const result = resolveStage(s, b);
      assert.notEqual(result.result, 'retry', 'Mission ' + id + ', stage ' + b.leg);
      assert(validState(s));
      assert.equal(resolveStage(s, b), null);
      if (result.result === 'choice') assert(fork(s, 'patch'));
    }
    assert.equal(unlockedMission(s.front), id + 1);
    while (refit(s, gear % 4)) gear++;
  }
  assert.equal(routes.size, 72);
  assert.equal(stages, 409);
  assert.equal(Object.keys(times).length, 9);
  assert(total > 7200 && total < 18000);
  assert.equal(gear, 40);
  assert.equal(s.front.ratings[71], 2);
  console.log('Campaign simulation · ' + stages + ' stages in ' + Math.round(total / 60) + ' active minutes');
});
test('free-flight interception has a real cargo consequence and settles once', () => {
  for (const [action, price] of [
    ['won', 1600],
    ['lost', 500],
    ['toll', 800],
  ]) {
    const s = emptyState();
    s.active = true;
    s.cargo[0] = 10;
    s.value[0] = 1000;
    assert(!intercept(s));
    assert(intercept(s));
    assert(validState(s));
    if (action !== 'toll') s.front.job.phase = 'flight';
    assert(settleRaid(s, action));
    assert.equal(value(s), price);
    assert.equal(s.front.cores, Number(action === 'won'));
    assert(!settleRaid(s, action));
    assert(validState(s));
  }
});
test('retreat, repair, retry and redoubled stakes persist without replaying rewards', () => {
  const s = emptyState();
  assert(!equip(s, 1));
  assert(!refit(s, 0));
  launch(s, 0);
  let b = new Battle(s);
  pilot(b);
  resolveStage(s, b);
  const j = s.front.job;
  const bounty = j.pot;
  assert(fork(s, 'risk'));
  assert(!fork(s, 'patch'));
  b = new Battle(s);
  assert.equal(b.job.risk, true);
  b.harm(999);
  b.step(0.1);
  assert.equal(b.over, 'lost');
  assert.equal(resolveStage(s, b).result, 'retry');
  assert.equal(j.pot, Math.floor(0.65 * bounty));
  assert(validState(s));
  assert(fork(s, 'retry'));
  assert.equal(j.hp, maxHull(s));
  assert(!j.risk);
  const payout = withdraw(s).payout;
  assert.equal(payout, Math.floor(j.pot * 0.65));
  assert(!withdraw(s));
  assert.equal(s.credits, 250 + payout);
  assert.equal(unlockedMission(s.front), 0);
  assert(validState(s));
});
test('timed pulse extracts a vein and damages enemies, dash evades projectiles, towers and drones protect their target', () => {
  const s = emptyState();
  s.front.ratings.fill(2);
  launch(s, 0);
  s.front.job.leg = 1;
  const b = new Battle(s);
  b.x = b.target.x;
  b.y = b.target.y;
  b.charge = b.required * 0.55;
  b.repel();
  b.step(0.05);
  assert.equal(b.tons, 8);
  assert.equal(b.loot, 180);
  assert(b.evade(0, 1));
  assert(!b.evade());
  b.harm(500);
  assert.equal(b.hull, maxHull(s));
  assert.equal(proceeds({ ...s, ...station, value: [100, 0, 0] }), 135);
  withdraw(s);
  assert(equip(s, 2));
  launch(s, 71);
  s.front.job.leg = 5;
  const boss = new Battle(s);
  assert(boss.guards);
  boss.hit(boss.boss, 99999);
  assert.equal(boss.boss.hp, boss.boss.max);
  for (const e of boss.foes.filter((e) => e.guard)) boss.hit(e, 999);
  assert(!boss.guards);
  boss.hit(boss.boss, boss.boss.max * 0.6);
  boss.step(0.1);
  assert(boss.guards && boss.boss.enraged);
});
