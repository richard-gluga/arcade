import { decide } from '../realm.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { cell, emptyState, campaign, lands, maximum, terrain, validState, limit } from '../contract.js';
import {
  start,
  place,
  modify,
  learn,
  stats,
  begin,
  tick,
  cast,
  volley,
  point,
  trails,
  fortified,
} from '../siege.js';

const finish = (r, command = false) => {
  const f = begin(r);
  for (let n = 0; n < 5400 && !f.outcome; n++) {
    tick(f, 1 / 60, () => 0.5);
    if (command && f.units.length >= 3 && !f.cool) volley(f, point(f.units[1].pos));
    if (command && f.units.length && !f.cast)
      cast(f, f.units.find((u) => u.type === 'trebuchet') || f.units[0]);
    f.events.length = 0;
  }
  assert(f.outcome, 'All enemies can reach a closed keep');
  return f;
};
test('One pass, two bridges and four exposed gates take distinct routes', () => {
  assert.deepEqual(
    lands.map((id) => trails(start(id)).length),
    [1, 2, 4, 3, 2, 3, 3],
  );
  const pass = start('pass');
  assert(!place(pass, 'wall', cell(4, 4)));
  assert(place(pass, 'wall', cell(4, 5)));
  assert(trails(pass)[0].includes(cell(4, 5)));
  const river = start('river');
  assert(!place(river, 'archer', cell(3, 3)));
  for (const path of trails(river)) {
    assert(!path.some((p) => terrain('river', p) === 'water'));
    assert(path.some((p) => terrain('river', p) === 'bridge'));
  }
  const r = start('plains');
  assert(place(r, 'keep', cell(8, 5)));
  assert(!place(r, 'keep', cell(1, 1)));
  assert(place(r, 'wall', cell(6, 5)));
  assert(!trails(r)[0].includes(cell(6, 5)));
  assert(place(r, 'archer', cell(6, 4)));
  assert(fortified(r, r.built[2]));
});
test('Moats slow raiders and sealed walls can still be breached', () => {
  const a = start('pass'),
    b = start('pass');
  assert(place(b, 'moat', cell(4, 5)));
  assert(finish(b).time > finish(a).time);
  const r = start('plains');
  for (const [x, y] of [
    [6, 5],
    [8, 5],
    [7, 4],
    [7, 6],
  ])
    assert(place(r, 'wall', cell(x, y)));
  const f = finish(r);
  assert.equal(f.outcome, 'lost');
  assert(f.run.built.length < 5);
  assert(r.built.every((b) => b.hp === maximum(b)));
});
test('Research prerequisites, sell and repair are transactional', () => {
  const r = start('pass');
  r.lore = 7;
  assert(!place(r, 'frost', cell(8, 4)));
  assert(!learn(r, 'winter'));
  assert(learn(r, 'ice'));
  assert(!learn(r, 'ice'));
  assert(place(r, 'frost', cell(8, 4)));
  assert(!place(r, 'archer', cell(8, 4)));
  const b = r.built[1];
  assert(!stats(r, b).radius);
  assert(learn(r, 'winter'));
  assert(stats(r, b).radius > 0);
  assert.equal(r.lore, 2);
  b.hp--;
  assert(modify(r, b, 'repair'));
  assert(!modify(r, b, 'repair'));
  assert(modify(r, b, 'upgrade'));
  assert.equal(b.hp, maximum(b));
  const before = structuredClone(r);
  assert(!modify(r, b, 'upgrade'));
  assert(!modify(r, r.built[0], 'sell'));
  assert.deepEqual(r, before);
  assert(modify(r, b, 'sell'));
  assert(!modify(r, b, 'sell'));
});
test('Flying units bypass river paths, cannon shells and moats. Volleys have a cooldown.', () => {
  const r = start('river');
  r.cleared = 4;
  place(r, 'cannon', cell(2, 4));
  place(r, 'moat', cell(1, 3));
  const f = begin(r);
  f.queue = ['bat', 'bat'];
  tick(f, 0.01);
  assert.equal(f.units[0].hp, f.units[0].max);
  assert(f.units[0].y > 3);
  assert(volley(f, point(cell(0, 3))));
  assert(!volley(f, point(cell(0, 3))));
});
for (const mode of ['siege', 'campaign', 'endless'])
  for (const land of mode === 'endless' ? ['pass'] : lands)
    test(
      mode === 'endless'
        ? 'Endless mode continues with real formations and keeps a valid checkpoint past the Ash King'
        : land + ' ' + mode + ' is winnable through ordinary upgrades and research',
      () => {
        let r = start(land, mode, mode === 'campaign' && land !== 'pass' ? 'ranger' : 'paladin');
        const waves = mode === 'endless' ? 14 : limit(r),
          s = emptyState();
        for (const chapter of mode === 'endless' ? campaign : campaign.slice(0, campaign.indexOf(land)))
          s.crowns[chapter] = 1;

        const x = land === 'pass' ? 8 : 7;
        assert.equal(finish(r).outcome, 'lost');
        for (const [dx, y, k] of [
          [2, 8, 'market'],
          [-1, 4, 'cannon'],
          [0, 6, 'archer'],
        ])
          place(r, k, cell(x + dx, y));
        for (let wave = 1; wave <= waves; wave++) {
          for (const skill of ['bows', 'fire', 'ballistics', 'powder', 'bomb', 'ice', 'winter', 'masonry'])
            if (learn(r, skill)) break;
          if (wave >= 7) {
            modify(r, r.built[0], 'repair');
            modify(r, r.built[0], 'upgrade');
          }
          for (const kind of ['archer', 'ballista', 'cannon', 'frost'])
            for (const b of r.built) if (b.kind === kind) modify(r, b, 'upgrade');
          for (const [dx, y, k] of [
            [1, 4, 'ballista'],
            [0, 4, 'archer'],
            [1, 6, 'frost'],
            [-1, 6, 'cannon'],
            [-2, 4, 'archer'],
            [2, 5, 'archer'],
            [0, 3, 'ballista'],
            [-1, 3, 'archer'],
            [1, 3, 'archer'],
            [2, 4, 'frost'],
          ])
            place(r, k, cell(x + dx, y));
          assert(validState({ ...s, run: r }));
          const f = finish(r, true);
          assert.equal(f.outcome, wave === limit(r) ? 'won' : 'clear', land + ' wave ' + wave);
          assert.equal(r.cleared, wave - 1);
          assert.equal(f.run.cleared, wave);
          assert(f.run.score > r.score);
          const settled = structuredClone(f.run);
          tick(f, 1);
          assert.deepEqual(f.run, settled);
          r = f.run;
          if (r.event) decide(r, 2);
        }
      },
    );
