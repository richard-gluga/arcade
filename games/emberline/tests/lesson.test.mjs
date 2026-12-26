import test from 'node:test';
import assert from 'node:assert/strict';
import { Lesson } from '../lesson.js';

function complete(l, step, choice = 0) {
  assert.equal(l.step, step);
  assert(l.page.options[choice]);
  const before = JSON.stringify(l.f);
  l.advance(60);
  assert.equal(JSON.stringify(l.f), before, 'unlimited reading time');
  assert.equal(l.act(99), false);
  assert.equal(l.act(choice), true);
  assert.equal(l.act(choice), false, 'ignore repeated input during an action');
  assert(l.feedback);
  for (let i = 0; i < 180 && l.busy; i++) l.advance(i % 2 ? 1 / 60 : 0.075);
  assert(!l.busy);
  assert.notEqual(l.step, step);
}

test('practice uses the crossing rules for both speeds, purchases and signals', () => {
  for (const fast of [0, 1])
    for (const upgrade of [0, 1])
      for (const branch of [0, 1]) {
        const l = new Lesson();
        complete(l, 'focus');
        assert.equal(l.f.kills, 1);
        assert(l.f.bolt);
        complete(l, 'dodge', fast);
        assert.equal(l.f.dodges, 1);
        assert(l.f.systems[2].heat);
        complete(l, 'fire');
        assert.equal(l.f.person, 2);
        assert.equal(l.f.r.rescues, 1);
        assert(l.f.r.cars[2].hp < l.f.systems[2].max);
        complete(l, 'repair');
        assert.equal(l.f.r.cars[2].hp, l.f.systems[2].max);
        assert(l.f.skill > 0);
        complete(l, 'shield');
        assert(l.f.shield >= 65 && l.f.tool > 0);
        assert.equal(l.f.foes.length, 3);
        complete(l, 'burst');
        assert.equal(l.f.end, 'clear');
        assert.equal(l.state.run.stage, 'station');
        assert.equal(l.state.cinders, 1);
        const balance = l.state.run.scrap;
        complete(l, 'station', upgrade);
        assert.equal(l.f.r.cars.length, upgrade ? 3 : 4);
        assert.equal(l.f.r.cars[1].rank, 1 + upgrade);
        assert.equal(l.f.r.scrap, balance - (upgrade ? 35 : 55));
        const remaining = l.f.r.scrap;
        complete(l, 'route', branch);
        assert.equal(l.f.branch, branch);
        const key = l.page.options[0].key;
        assert.equal(l.f.gear + (key === 'W' ? 1 : -1), l.f.checkpoint.target);
        complete(l, 'signal');
        assert(l.f.paidStop);
        assert.equal(l.f.r.scrap, remaining + (branch ? 0 : 26));
        assert.equal(l.f.earned, branch);
        assert.equal(l.step, 'done');
        assert.equal(l.act(0), false);
      }
});
