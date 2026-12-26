import test from 'node:test';
import assert from 'node:assert/strict';
import { newRound, placeWall, advance, divide } from '../corral.js';

test('Together retracts a divider and leaves both balls in one room', () => {
  const s = newRound();
  s.freeze = 3;
  placeWall(s, 240, 240);
  assert.equal(advance(s, 0.7), 'retract');
  assert.equal(s.rooms.length, 1);
  assert.equal(s.rooms[0].balls.length, 2);
  assert.equal(s.percent, 0);
  assert.equal(s.shields, 4);
  s.vertical = false;
  placeWall(s, 240, 180);
  assert.equal(advance(s, 0.7), 'built');
  assert.equal(s.rooms[0].y, 180);
  assert.equal(s.percent, 37);
  placeWall(s, 240, 300);
  assert.equal(advance(s, 0.7), 'won');
  assert.equal(s.percent, 75);
  assert.equal(s.rooms.length, 1);
  assert.equal(s.rooms[0].balls.length, 2);
  placeWall(s, 180, 225);
  assert.equal(s.wall, null);
  assert.equal(advance(s, 2), undefined);
});

test('Land Grab preserves occupied halves, counts only empty areas and bounces inside new walls', () => {
  const s = newRound(1, 'Land Grab');
  s.freeze = 2;
  placeWall(s, 240, 240);
  assert.equal(advance(s, 0.7), 'built');
  assert.deepEqual(
    s.rooms.map((r) => r.balls.length),
    [1, 1],
  );
  assert.equal(s.percent, 0);
  placeWall(s, 48, 240);
  assert.equal(advance(s, 0.7), 'built');
  assert.equal(s.percent, 10);
  placeWall(s, 24, 240);
  assert.equal(s.wall, null);
  for (let i = 0; i < 600; i++) {
    advance(s, 0.05);
    for (const room of s.rooms) {
      const [b] = room.balls;
      assert.ok(b.x >= room.x + 12 && b.x <= room.x + room.w - 12);
      assert.ok(b.y >= room.y + 12 && b.y <= room.y + room.h - 12);
    }
  }
});

test('A ball intercepting a wall costs just one shield and a lost round cannot restart itself', () => {
  const s = newRound();
  const [b] = s.rooms[0].balls;
  b.x = 125;
  b.y = 176;
  b.vx = 225;
  b.vy = 0;
  placeWall(s, 156, 176);
  assert.equal(advance(s, 0.25), 'hit');
  assert.equal(s.shields, 3);
  assert.equal(s.percent, 0);
  s.freeze = 2;
  for (const outcome of ['hit', 'hit', 'lost']) {
    placeWall(s, b.x, b.y);
    assert.equal(advance(s, 0.2), outcome);
  }
  assert.equal(s.ended, true);
  assert.equal(s.shields, 0);
  assert.equal(advance(s, 0.4), undefined);
});

test('The freeze charge expires and collisions exchange momentum', () => {
  const s = newRound();
  const [a, b] = s.rooms[0].balls;
  Object.assign(a, { x: 203, y: 220, vx: 140, vy: 0 });
  Object.assign(b, { x: 263, y: 220, vx: -120, vy: 0 });
  s.freeze = 1;
  advance(s, 0.7);
  assert.equal(a.x, 203);
  advance(s, 0.5);
  assert.equal(a.vx, -120);
  assert.equal(b.vx, 140);
  const next = newRound(2);
  assert.equal(next.rooms[0].balls.length, 3);
  assert.equal(next.shields, 4);
  assert.equal(next.canFreeze, true);
});

test('A completed round finishes once and offers a harder board in the same mode', () => {
  const results = [];
  const game = divide(
    {
      cue() {},
      finish(won, msg) {
        results.push([won, msg]);
      },
    },
    { mode: 'Land Grab', level: 1 },
  );
  game.keys.f();
  game.keys[' ']();
  game.tap(240, 180);
  game.tick(0.7);
  assert.deepEqual(game.disabled(), ['Freeze']);
  game.tap(240, 300);
  game.tick(0.7);
  game.tick(2);
  assert.equal(results.length, 1);
  assert.equal(results[0][0], true);
  assert.deepEqual(game.next, { mode: 'Land Grab', level: 2 });
});
