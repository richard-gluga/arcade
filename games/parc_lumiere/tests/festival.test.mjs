import assert from 'node:assert/strict';
import test from 'node:test';
import { board, chooseTrack, finish, tick } from '../visit.js';
import { fresh, tomorrow, loadVisit, valid, spin, cost, canRide, courage } from '../day.js';
import {
  queue,
  shortcut,
  stormStart,
  advance,
  unlocked,
  ending,
  finales,
  adventureDone,
  dinner,
  gainSeal,
  discoveries,
  visitorMood,
} from '../campaign.js';
import {
  games,
  startGame,
  current,
  updateGame,
  available,
  attend,
  completeGame,
  revealAt,
  playingPattern,
  hats,
  lane,
} from '../festival.js';
import { findHidden, surprise, trailPrize, trailFrame, makeHunt } from '../outings.js';
import { route, distance } from '../promenade.js';
import { plaza } from '../park.js';

function play(id, mode, dt, seed = 57) {
  const g = startGame(id, seed);
  for (let elapsed = 0; elapsed < 90; elapsed += dt) {
    let dir = 0,
      go = mode === 'hold',
      tap = null;
    const u = current(g);
    if (mode === 'responsive' && !g.flash) {
      if (id === 0 && g.t > 0.31) tap = lane(u.slot);
      if (id === 1) go = !g.flight && g.power < u.peg - 0.01;
      if (id === 2 && g.t > revealAt(g)) {
        const rabbit = hats(g).find((h) => h.n === u.slot);
        assert.equal(rabbit.x, lane(u.side));
        tap = rabbit.x;
      }
      if (id === 3) dir = Math.abs(g.x - u.x) < 0.059 ? 0 : Math.sign(u.x - g.x);
      if (id === 4) go = g.y + g.v * 0.22 > u.y;
      if (id === 5 && !playingPattern(g)) tap = lane(u.pattern[g.notes]);
    }
    if (updateGame(g, dt, dir, go, tap)) return g;
  }
  assert.fail('Activity did not finish');
}
for (const [id, game] of games.entries()) {
  test(game.name + ' rewards skill and finishes when left idle', () => {
    for (const hz of [20, 60, 120]) {
      for (const seed of [13, 77, 185]) {
        const g = play(id, 'responsive', 1 / hz, seed);
        assert.equal(g.hits, game.rounds);
        assert.ok(play(id, 'idle', 1 / hz, seed).hits < game.goal);
        assert.ok(play(id, 'hold', 1 / hz, seed).hits < game.goal);
        const s = fresh();
        assert.deepEqual(completeGame(s, g), { won: true, record: true, tickets: 5 });
        assert.equal(s.scores[id], game.rounds);
        assert.ok(valid(s));
      }
    }
  });
}
test('Intensity, adrenaline, practice and paid food affect the next decision', () => {
  const s = fresh();
  for (let i = 0; i < 6; i++) {
    assert.ok(cost(s, i, 0) < cost(s, i, 1) && cost(s, i, 1) < cost(s, i, 2));
    assert.ok(spin(s, i, 0) < spin(s, i, 2));
    assert.ok(board(s, i, 0).tolerance > board(s, i, 2).tolerance);
  }
  const initial = spin(s, 0),
    nerve = courage(s, 0);
  const out = finish(s, { ...board(s, 0, 2), hits: 11 });
  assert.equal(out.extra, 5);
  assert.ok(spin(s, 0) < initial);
  assert.equal(courage(s, 0), nerve + 15 + 6 + 15);
  assert.equal(s.adrenaline, 5);
  assert.ok(dinner(s));
  assert.equal(s.adrenaline, 4);
  advance(s, 4);
  assert.equal(s.adrenaline, 0);
  s.dizzy = 60;
  assert.equal(visitorMood(s, 0), 'dizzy');
});
test('Queues, express fares, storms and the end of day are enforced', () => {
  const s = fresh();
  s.time = stormStart(s);
  for (const id of [0, 5]) {
    assert.equal(queue(s, id), -1);
    assert.ok(!canRide(s, id));
  }
  assert.ok(canRide(s, 2));
  advance(s, 3);
  assert.ok(canRide(s, 0));
  s.time = 22;
  const id = [0, 1, 2, 3, 4, 5].find((i) => queue(s, i) > 0);
  assert.equal(shortcut(s, id, false), null);
  assert.equal(shortcut(s, id, true), null);
  s.tickets = 2;
  assert.deepEqual(shortcut(s, id, true), { wait: 0, price: 2 });
  finish(s, board(s, id, 1, true));
  assert.equal(s.tickets, 0);
  assert.equal(s.time, 24);
  assert.ok(!advance(s, 1));
  assert.ok(!attend(s, 0));
  assert.ok(!canRide(s, 0));
});
test('The brake is limited and the track switch changes only future turns', () => {
  const a = board(fresh(), 0);
  for (let i = 0; i < 480; i++) tick(a, 1 / 60, 0, false, true);
  assert.equal(a.brakes, 0);
  assert.ok(a.t < 5);
  const times = a.events.map((e) => e.at);
  chooseTrack(a, 2);
  assert.deepEqual(
    a.events.slice(0, 4).map((e) => e.at),
    times.slice(0, 4),
  );
  assert.ok(a.events.at(-1).at < times.at(-1));
  chooseTrack(a, 1);
  assert.equal(a.path, 2);
});
test('Campaign unlocks persist through further stamps and new days', () => {
  const s = fresh();
  finish(s, { ...board(s, 0, 0), hits: 13 });
  assert.equal(s.thrills, 0);
  for (const id of [5, 2, 4, 0, 1, 3]) {
    const a = board(s, id);
    if (!id) chooseTrack(a, 2);
    finish(s, { ...a, hits: 13, secret: id === 4 });
    assert.equal(unlocked(s, 0), ![5, 2].includes(id));
    tomorrow(s);
  }
  assert.ok(s.crowned && s.gold && s.passage);
  s.gold = false;
  finish(s, { ...board(s, 0), hits: 13 });
  assert.ok(!s.gold);
  assert.ok(!attend(s, 4));
  assert.ok(!attend(s, 5));
  for (const [i, d] of discoveries.entries()) {
    assert.ok(distance(route(plaza, d.point).at(-1), d.point) < 1);
    assert.equal(findHidden(s, d.point), i);
    assert.ok(gainSeal(s, i));
    assert.ok(!gainSeal(s, i));
  }
  assert.ok(attend(s, 4));
  completeGame(s, play(4, 'responsive', 1 / 30));
  s.errands.fill(3);
  assert.ok(attend(s, 5));
  assert.equal(s.time, 21);
  completeGame(s, play(5, 'responsive', 1 / 30));
  assert.ok(!attend(s, 5));
  assert.ok(!adventureDone(s));
  s.showBest = 7;
  assert.ok(adventureDone(s));
  tomorrow(s);
  assert.ok(adventureDone(s) && valid(s) && !available(s, 5));
});
test('Different visits lead to all four fireworks palettes', () => {
  const s = fresh();
  assert.equal(ending(s), 0);
  for (const [id, k] of [
    [3, 1],
    [4, 2],
    [5, 3],
  ]) {
    completeGame(s, play(id, 'responsive', 1 / 60));
    assert.equal(ending(s), k);
  }
  tomorrow(s);
  s.today = 15;
  assert.equal(ending(s), 2);
  for (const f of finales) for (const color of f.colors) assert.match(color, /^#[0-9a-f]{6}$/i);
});
test('Scheduled games, street acts and treasure chases reset daily', () => {
  const s = fresh();
  assert.ok(surprise(s, 0));
  assert.equal(surprise(s, 2), undefined);
  assert.ok(attend(s, 3));
  assert.equal(s.time, 5);
  assert.ok(attend(s, 6));
  assert.ok(!attend(s, 3));
  assert.ok(surprise(s, 0));
  const h = makeHunt(s);
  assert.ok(trailFrame(h, 42, h.targets[0].point));
  assert.ok(!trailPrize(s, h));
  const retry = makeHunt(s);
  retry.targets.forEach(({ point }, i) => assert.equal(trailFrame(retry, 3, point), i === 3));
  assert.ok(trailPrize(s, retry));
  assert.ok(!trailPrize(s, retry));
  assert.ok(!attend(s, 6));
  tomorrow(s);
  assert.ok(attend(s, 6));
  assert.equal(s.huntWins, 1);
});
test('V2 migration keeps guest stories, earned stars and purchases without fabricating thrill stamps', () => {
  const old = {
    ...fresh(),
    version: 2,
    best: Array(6).fill(3),
    errands: [1, 2, 3],
    tickets: 8,
    charm: 1,
    owned: [false, true, false, false],
  };
  const s = loadVisit(old);
  assert.equal(s.version, 3);
  assert.ok(s.gold && s.crowned);
  assert.ok(!s.thrills);
  for (const key of ['tickets', 'best', 'errands', 'charm', 'owned']) assert.deepEqual(s[key], old[key]);
  assert.deepEqual(loadVisit(JSON.parse(JSON.stringify(s))), s);
  s.scores[2] = 5;
  assert.ok(!valid(s));
  assert.deepEqual(loadVisit(s), fresh());
});
