import {
  range,
  rand,
  near,
  steer,
  directions,
  clamp,
  ink,
  red,
  green,
  blue,
  sky,
  gold,
  ivory,
} from './board.js';
import { shuffle } from './rules.js';
function kiln(g) {
  const width = 9,
    height = 14;
  const colors = [gold, sky, '#ff8b69', '#8df295', '#c899ff'];
  const pieces = [
    [
      [0, 0],
      [1, 0],
    ],
    [
      [0, 0],
      [1, 0],
      [0, 1],
    ],
    [
      [0, 0],
      [-1, 0],
      [1, 0],
    ],
    [
      [0, 0],
      [1, 0],
      [0, 1],
      [1, 1],
    ],
    [
      [0, 0],
      [0, 1],
      [0, 2],
      [1, 1],
      [-1, 1],
    ],
  ];
  let board = Array(width * height).fill(0),
    x,
    y,
    shape,
    color,
    delay = 0,
    lines = 0,
    next = rand(5),
    ready = false;
  function fits(u, v, p = shape) {
    return p.every(
      ([a, b]) =>
        a + u >= 0 && a + u < width && b + v >= 0 && b + v < height && !board[a + u + width * (b + v)],
    );
  }
  function spawn() {
    x = 4;
    y = 0;
    color = next + 1;
    shape = pieces[next];
    next = rand(5);
    delay = 0.7;
    if (!fits(x, y)) g.finish(false, 'Kiln full  ·  ' + lines + ' rows');
  }
  spawn();
  function step() {
    if (fits(x, y + 1)) {
      y++;
      return;
    }
    for (const [a, b] of shape) board[x + a + width * (y + b)] = color;
    for (let j = 0; j < height; j++)
      if (board.slice(j * width, (j + 1) * width).every(Boolean)) {
        board.splice(j * width, width);
        board.unshift(...Array(width).fill(0));
        lines++;
        g.cue('flag');
      }
    if (lines >= 10) g.finish(true, 'Ten rows fused!');
    else spawn();
  }
  function move(d) {
    ready = true;
    if (d === 1) step();
    else if (d === 3) {
      const rotated = shape.map(([a, b]) => [-b, a]);
      for (const [u, v] of [
        [0, 0],
        [1, 0],
        [-1, 0],
        [0, 1],
        [2, 0],
      ])
        if (fits(x + u, y + v, rotated)) {
          shape = rotated;
          x += u;
          y += v;
          return;
        }
    } else if (fits(x + directions[d][0], y)) x += directions[d][0];
  }
  function drop() {
    ready = true;
    while (fits(x, y + 1)) y++;
    step();
  }
  return {
    help: 'Fuse 10 full rows before the glass reaches the top. Use left and right to steer, up to rotate, down for one step and Drop or Space to land. Tap the left or right side to move and the center to rotate.',
    buttons: { ...steer(move), Drop: drop },
    keys: { ' ': drop },
    tap(u) {
      move(u < 150 ? 2 : u > 330 ? 0 : 3);
    },
    tick(dt) {
      if (!ready || (delay -= dt) > 0) return false;
      delay = 0.64 - lines * 0.035;
      step();
    },
    draw() {
      g.fill('#16203c');
      const block = (u, v, c) => g.tile(8 + u * 33, 9 + v * 33, 33, 33, c ? colors[c - 1] : '#293b58');
      board.forEach((c, i) => block(i % width, Math.floor(i / width), c));
      let end = y;
      while (fits(x, end + 1)) end++;
      for (const [a, b] of shape) {
        g.dot(24 + (x + a) * 33, 25 + (end + b) * 33, 6, ivory);
        block(x + a, y + b, color);
      }
      g.text('NEXT', 392, 55, 24, sky);
      for (const [a, b] of pieces[next]) g.tile(376 + a * 31, 97 + b * 31, 31, 31, colors[next]);
      g.text('ROWS', 392, 267, 22, sky);
      g.text(lines + '/10', 392, 318, 38, gold);
      g.text('↑ Turn', 392, 417, 23);
      g.status(ready ? 'Complete rows to fuse the glass' : 'Tap or use an arrow to start');
    },
  };
}
function ribbon(g) {
  const n = 20,
    player = [63, 62, 61],
    rival = [336, 337, 338];
  let apple = 146,
    d = 0,
    wanted = 0,
    ready = false,
    delay = 0,
    turn = 0;
  function steerTo(v) {
    if ((d + 2) % 4 !== v) wanted = v;
    ready = true;
  }
  function legal(i) {
    return i >= 0 && !player.includes(i) && !rival.includes(i);
  }
  function advance(who, i) {
    who.unshift(i);
    if (i !== apple) who.pop();
    else {
      if (who.length >= 11) {
        g.finish(who === player, who === player ? 'You won the race!' : 'Rival wins');
        return true;
      }
      apple = shuffle(range(400).filter(legal))[0];
      g.cue('flag');
    }
  }
  function step() {
    d = wanted;
    const next = near(player[0], n)[d];
    if (!legal(next)) {
      g.finish(false, 'Collision!');
      return;
    }
    if (advance(player, next)) return;
    if (++turn % 3 === 0) return;
    const moves = shuffle(near(rival[0], n).filter(legal));
    const dist = (i) => Math.abs((i % n) - (apple % n)) + Math.abs(Math.floor(i / n) - Math.floor(apple / n));
    if (moves.length) advance(rival, moves.sort((a, b) => dist(a) - dist(b))[0]);
    else if (rival.length > 3) rival.pop();
  }
  return {
    help: 'Guide the green ribbon to eight fruits before the purple rival. Avoid the edges and both trails. Use the arrows or tap toward a destination to turn. You move faster than your rival.',
    buttons: steer(steerTo),
    tap(x, y) {
      const dx = x - (player[0] % n) * 24 - 12,
        dy = y - Math.floor(player[0] / n) * 24 - 12;
      steerTo(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 0 : 2) : dy > 0 ? 1 : 3);
    },
    tick(dt) {
      if (!ready || (delay -= dt) > 0) return false;
      delay = 0.19;
      step();
    },
    draw() {
      g.fill('#12303c');
      for (let i = 0; i < 400; i++) g.dot((i % n) * 24 + 12, Math.floor(i / n) * 24 + 12, 1, '#446377');
      for (const who of [player, rival])
        who.forEach((p, i) => {
          const x = (p % n) * 24,
            y = Math.floor(p / n) * 24;
          g.tile(x, y, 24, 24, who === player ? '#65ef8e' : '#c59afa');
          if (!i) {
            g.rect(x + 5, y + 6, 4, 6, ink);
            g.rect(x + 14, y + 6, 4, 6, ink);
          }
        });
      const x = (apple % n) * 24 + 12,
        y = Math.floor(apple / n) * 24 + 12;
      g.gem(x, y, 12, '#ff5747');
      g.line(x, y - 7, x + 5, y - 12, gold, 4);
      g.status(
        (ready ? '' : 'Arrow to go  ·  ') +
          'Green ' +
          (player.length - 3) +
          ' / 8  ·  Violet ' +
          Math.max(0, rival.length - 3) +
          ' / 8',
      );
    },
  };
}
function slalom(g) {
  let x = 240,
    target = x,
    dist = 0,
    gates = 0,
    jump = 0,
    hearts = 4,
    speed = 112,
    ready = false,
    stun = 0;
  const course = range(26).map((i) => {
    const mid = clamp(240 + Math.sin(i * 0.92) * 123 + rand(45) - 22, 100, 380);
    return { mid, y: 220 + i * 175, tree: mid > 240 ? rand(130) + 30 : 320 + rand(130), ramp: i % 4 === 1 };
  });
  function aim(u) {
    target = clamp(u, 23, 457);
    ready = true;
  }
  function turn(d) {
    if (d === 3) speed = 185;
    else if (d === 1) speed = 92;
    aim(target + directions[d][0] * 59);
  }
  function lift() {
    ready = true;
    if (!jump) jump = 0.65;
  }
  return {
    help: 'Cross 15 blue gates before the bottom. Tap the snow to steer. Left and right change your line. Up accelerates, down brakes. Jump over trees with Space or the Jump button. Gold ramps launch you automatically.',
    buttons: { ...steer(turn), Jump: lift },
    keys: { ' ': lift },
    tap: aim,
    tick(dt) {
      if (!ready) return false;
      jump = Math.max(0, jump - dt);
      stun = Math.max(0, stun - dt);
      const last = dist;
      dist += speed * dt * (stun ? 0.35 : 1);
      x += clamp(target - x, -240 * dt, 240 * dt);
      for (const b of course) {
        if (last < b.y && dist >= b.y && Math.abs(x - b.mid) < 72) {
          gates++;
          g.cue('flag');
        }
        if (last < b.y - 73 && dist >= b.y - 73) {
          if (!jump && Math.abs(x - b.tree) < 23) {
            hearts--;
            stun = 0.65;
            g.cue('lose');
            if (!hearts) {
              g.finish(false, 'Out of energy');
              return;
            }
          }
          if (b.ramp && Math.abs(x - 240) < 32) lift();
        }
      }
      if (dist >= 4690)
        g.finish(gates >= 15, (gates >= 15 ? 'Qualified! ' : 'Finish  ·  ') + gates + ' gates');
    },
    draw() {
      g.fill('#effbff');
      for (let j = 0; j < 80; j++) {
        const u = (j * 157) % 480,
          v = (((j * 73 - dist) % 480) + 480) % 480;
        g.line(u, v, u - 4, v + 9, '#c5dbec');
      }
      for (const { mid, y, tree, ramp } of course) {
        const v = 136 + y - dist;
        if (v < 0 || v > 620) continue;
        for (const u of [mid - 72, mid + 72]) {
          g.rect(u - 2, v - 28, 5, 32, blue);
          g.rect(u, v - 26, 19, 13, blue);
          g.rect(u, v - 21, 19, 3, sky);
        }
        g.line(mid - 69, v, mid + 69, v, '#91b9ef', 2);
        g.rect(tree - 4, v - 96, 8, 24, '#8c4425');
        for (let i = 0; i < 9; i++)
          g.rect(tree - 2 * i, v - 124 + i * 5, 4 * i + 3, 6, i % 4 ? green : '#3fa982');
        if (ramp) {
          g.tile(208, v - 82, 64, 19, gold);
          g.text('▲', 240, v - 73, 16, ink);
        }
      }
      const y = 136 - Math.sin((jump / 0.65) * Math.PI) * 30;
      g.rect(x - 16, 134, 32, 7, '#9ab5c6');
      for (const j of [-1, 1]) {
        g.line(x + j * 6, y - 15, x + j * 9, y + 13, ink, 5);
        g.line(x + j * 8, y - 5, x + j * 21, y + 7, blue, 3);
      }
      g.tile(x - 12, y - 22, 24, 23, stun ? gold : red);
      g.gem(x, y - 25, 10, blue);
      g.rect(0, 0, 480, 8, blue);
      g.rect(0, 0, (480 * dist) / 4690, 8, gold);
      g.status(
        ready
          ? 'Gates ' + gates + '/15   ·   ' + '♥'.repeat(hearts) + '   ·   ' + Math.floor(dist / 4) + ' m'
          : 'Tap the snow or steer to start',
      );
    },
  };
}
function links(g) {
  let hole = 0,
    total = 0,
    shots = 0,
    aim,
    ball,
    target,
    pond,
    sand,
    flight,
    wind;
  function tee() {
    shots = 0;
    flight = aim = null;
    ball = [90 + rand(300), 425];
    target = [90 + rand(300), 55];
    pond = [120 + rand(240), 218 + rand(75), 40 + rand(22)];
    sand = [80 + rand(320), 107 + rand(75), 30];
    wind = rand(45) - 22;
  }
  tee();
  const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  function swing() {
    if (flight || !aim) return;
    const len = distance(ball, aim),
      power = Math.min(len, distance(ball, sand) < sand[2] ? 112 : 223);
    if (!len) return;
    const to = ball.map((v, i) => v + ((aim[i] - v) * power) / len);
    to[0] += (wind * power) / 220;
    flight = { to, t: 0 };
    aim = null;
    shots++;
    total++;
    g.cue('deal');
  }
  return {
    help: 'Tap a landing point, then Swing. A full drive covers 223 yards. Sand limits the next shot to 112. Wind shifts the ball sideways in proportion to distance. Water and out-of-bounds cost a penalty stroke. Finish nine holes in 36 strokes or fewer.',
    buttons: {
      Swing: swing,
      'Aim at pin'() {
        if (!flight) aim = target;
      },
    },
    keys: { ' ': swing },
    tap(x, y) {
      if (!flight) aim = [x, y];
    },
    tick(dt) {
      if (!flight) return false;
      flight.t += dt * 1.45;
      if (flight.t < 1) return;
      const to = flight.to;
      flight = null;
      if (distance(to, pond) < pond[2] || to.some((v) => v < 12 || v > 468)) {
        total++;
        shots++;
        g.cue('lose');
      } else ball = to;
      if (distance(ball, target) < 13) {
        g.cue('flag');
        hole++;
        if (hole === 9)
          g.finish(total <= 36, (total <= 36 ? 'Course won! ' : 'Course complete  ·  ') + total + ' strokes');
        else tee();
      }
    },
    draw() {
      g.fill('#0c7189');
      g.rect(12, 12, 456, 456, '#408652');
      for (let i = 0; i < 9; i++) g.rect(20 + i * 49, 13, 27, 454, '#509554');
      for (let i = 0; i < 40; i++) g.dot(30 + randFixed(i), 28 + i * 11, 2, '#c5db80');
      g.dot(...pond, '#0d6a9f');
      g.dot(pond[0], pond[1], pond[2] - 6, '#399ed3');
      g.dot(...sand, '#edcf95');
      g.dot(...target, 43, '#8acb73');
      g.dot(...target, 9, ink);
      g.line(...target, target[0], target[1] - 37, ivory);
      g.rect(target[0], target[1] - 37, 26, 15, red);
      if (aim) {
        g.line(...ball, ...aim, ivory, 2);
        g.dot(...aim, 7, gold);
      }
      let [x, y] = ball;
      if (flight) {
        x += (flight.to[0] - x) * flight.t;
        y += (flight.to[1] - y) * flight.t;
      }
      g.dot(x + 4, y + 5, 7, '#24554b');
      g.gem(x, y - (flight ? 45 * Math.sin(flight.t * Math.PI) : 0), 9, 'white');
      g.tile(20, 18, 115, 34, ink);
      g.text('Wind ' + (wind < 0 ? '←' : '→') + Math.abs(wind), 77, 36, 17);
      g.text(Math.ceil(distance(ball, target)) + ' yd', 410, 443, 22);
      g.status(
        'Hole ' +
          Math.min(hole + 1, 9) +
          '  ·  Shot ' +
          (shots + 1) +
          '  ·  Total ' +
          total +
          '/36  ·  ' +
          (flight ? 'Flying' : aim ? 'Swing' : 'Tap to aim'),
      );
    },
  };
}
function randFixed(i) {
  return (i * 181) % 420;
}
export const action = { links, kiln, ribbon, slalom };
