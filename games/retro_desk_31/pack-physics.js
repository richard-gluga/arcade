import { divide } from './corral.js';
import { range, rand, clamp, ink, sky, blue, ivory, gold } from './board.js';
function ball(x, y, speed) {
  const angle = ((rand(55) + 18) * Math.PI) / 180;
  return {
    x,
    y,
    vx: Math.cos(angle) * speed * (rand(2) ? 1 : -1),
    vy: Math.sin(angle) * speed * (rand(2) ? 1 : -1),
  };
}
function bounce(b, room, dt) {
  b.x += b.vx * dt;
  b.y += b.vy * dt;
  for (const axis of ['x', 'y']) {
    const lo = room[axis] + 9,
      hi = room[axis] + room[axis === 'x' ? 'w' : 'h'] - 9;
    if (b[axis] < lo || b[axis] > hi) {
      b[axis] = clamp(b[axis], lo, hi);
      b['v' + axis] *= -1;
    }
  }
}
const field = { x: 0, y: 0, w: 480, h: 480 };
function valve(g) {
  const balls = range(6).map((i) => ({ ...ball(i % 2 ? 390 : 90, 37 + i * 73, 131 + rand(38)), hot: i < 3 }));
  let gate = 240,
    time = 120,
    ready = false;
  function move(y) {
    gate = clamp(y, 48, 432);
    ready = true;
  }
  const up = () => move(gate - 32),
    down = () => move(gate + 32);
  const sorted = () => balls.filter((b) => b.hot === b.x < 240).length;
  return {
    help: 'Move the opening in the center partition to sort the particles. Keep red on the left and blue on the right. Tap anywhere to position the gate or use up and down. Sort all six before the timer expires.',
    buttons: { '↑': up, '↓': down },
    tap(x, y) {
      move(y);
    },
    tick(dt) {
      if (!ready) return false;
      time -= dt;
      for (const b of balls) {
        const left = b.x < 240;
        bounce(b, field, dt);
        if (Math.abs(b.y - gate) > 39 && Math.abs(b.x - 240) < 10 && left === b.vx > 0) {
          b.x = left ? 230 : 250;
          b.vx *= -1;
        } else if (left !== b.x < 240) g.cue('flag');
      }
      if (sorted() === 6) g.finish(true, 'All particles sorted!');
      else if (time <= 0) g.finish(false, 'Time up  ·  ' + sorted() + ' / 6');
    },
    draw() {
      g.fill('#462131');
      g.rect(240, 0, 240, 480, blue);
      g.text('HOT', 120, 230, 43, '#a74b51');
      g.text('COLD', 360, 230, 43, '#5788be');
      g.tile(234, -6, 12, gate - 42, ivory);
      g.tile(234, gate + 48, 12, 486 - gate - 48, ivory);
      g.text('↔', 240, gate, 32, gold);
      for (const b of balls) g.gem(b.x, b.y, 11, b.hot ? '#fc4749' : sky);
      g.status(
        ready
          ? sorted() + ' / 6 sorted  ·  ' + Math.ceil(time) + ' seconds'
          : 'Tap to move the gate  ·  Red left, blue right',
      );
    },
  };
}
export const physics = { divide, valve };
