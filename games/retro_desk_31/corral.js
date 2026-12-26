// All positions are in the same 480-unit square as the pack canvas.
import { range, rand, clamp } from './board.js';

const width = 480;
const radius = 10;
const goal = 75;
const diameter = 2 * radius;
const axes = ['x', 'y'];
const sides = { x: 'w', y: 'h' };
const palette = ['#ff6564', '#62e3ff', '#ffc251', '#86eca1', '#e494ff', '#ff9fc4'];

export function newRound(level = 1, mode = 'Together') {
  const count = Math.min(6, level + 1);
  const balls = range(count).map((i) => {
    const theta = (i / count + 0.5 / count) * 2 * Math.PI;
    const angle = ((rand(50) + 20) * Math.PI) / 180;
    const speed = 132 + Math.min(100, (level - 1) * 11) + rand(18);
    return {
      x: 240 + Math.sin(theta) * 126,
      y: 240 + Math.cos(theta) * 126,
      vx: Math.cos(angle) * speed * (rand(2) ? 1 : -1),
      vy: Math.sin(angle) * speed * (rand(2) ? 1 : -1),
      color: palette[i],
    };
  });
  return {
    level,
    mode,
    rooms: [{ x: 0, y: 0, w: width, h: width, balls }],
    wall: null,
    vertical: true,
    shields: 4,
    percent: 0,
    freeze: 0,
    canFreeze: true,
    notice: '',
    remaining: 0,
    ended: false,
  };
}

function message(state, text) {
  state.notice = text;
  state.remaining = 1.4;
}

function roomAt(state, x, y) {
  return state.rooms.find((r) => r.x < x && x < r.x + r.w && r.y < y && y < r.y + r.h);
}

function guide(state, x, y) {
  const room = roomAt(state, x, y);
  if (!room) return;
  const [axis, along] = state.vertical ? ['x', 'y'] : ['y', 'x'];
  const pos = state.vertical ? x : y;
  // Leave enough clearance for a ball to rebound on either side.
  if (pos - room[axis] < diameter + 6 || room[axis] + room[sides[axis]] - pos < diameter + 6) return;
  return { room, axis, along, pos, start: room[along], end: room[along] + room[sides[along]] };
}

export function placeWall(state, x, y) {
  if (state.ended || state.wall) return;
  const line = guide(state, x, y);
  if (!line) {
    message(state, 'Aim inside a room, away from its edges.');
    return;
  }
  const center = state.vertical ? y : x;
  state.remaining = 0;
  state.wall = { ...line, lo: center, hi: center };
}

function contain(b, room) {
  for (const axis of axes) {
    const low = room[axis] + radius + 2,
      high = room[axis] + room[sides[axis]] - radius - 2;
    const v = 'v' + axis;
    if (b[axis] < low) {
      b[axis] = low;
      b[v] = Math.abs(b[v]);
    }
    if (b[axis] > high) {
      b[axis] = high;
      b[v] = -Math.abs(b[v]);
    }
  }
}
function rebound(a, b) {
  const dx = b.x - a.x,
    dy = b.y - a.y,
    d = Math.hypot(dx, dy);
  if (d >= diameter || d === 0) return;
  const nx = dx / d,
    ny = dy / d;
  const impulse = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
  if (impulse > 0) {
    a.vx -= impulse * nx;
    a.vy -= impulse * ny;
    b.vx += impulse * nx;
    b.vy += impulse * ny;
  }
  const shift = (diameter - d) / 2;
  a.x -= nx * shift;
  a.y -= ny * shift;
  b.x += nx * shift;
  b.y += ny * shift;
}
function drift(room, dt) {
  for (const [i, b] of room.balls.entries()) {
    b.x += dt * b.vx;
    b.y += dt * b.vy;
    for (let j = 0; j < i; j++) rebound(b, room.balls[j]);
  }
  for (const b of room.balls) contain(b, room);
}
function grow(state, dt) {
  const wall = state.wall;
  const { room, axis, along, pos, start, end } = wall;
  wall.lo = Math.max(start, wall.lo - dt * 382);
  wall.hi = Math.min(end, wall.hi + dt * 382);
  const strike = room.balls.some(
    (b) => Math.hypot(b[axis] - pos, b[along] - clamp(b[along], wall.lo, wall.hi)) <= radius + 2,
  );
  if (strike) {
    state.wall = null;
    state.shields--;
    message(state, 'Wall hit! One shield lost.');
    if (!state.shields) {
      state.ended = true;
      return 'lost';
    }
    return 'hit';
  }
  if (wall.lo > start || wall.hi < end) return;
  state.wall = null;
  const size = sides[axis];
  const before = { ...room, [size]: pos - room[axis], balls: room.balls.filter((b) => b[axis] < pos) };
  const after = {
    ...room,
    [axis]: pos,
    [size]: room[axis] + room[size] - pos,
    balls: room.balls.filter((b) => b[axis] >= pos),
  };
  const kept = [before, after].filter((r) => r.balls.length);
  if (kept.length === 2 && state.mode === 'Together') {
    message(state, 'Balls on both sides! The wall retracted.');
    return 'retract';
  }
  state.rooms.splice(state.rooms.indexOf(room), 1, ...kept);
  const area = state.rooms.reduce((sum, r) => sum + r.w * r.h, 0);
  state.percent = Math.floor((100 * (width * width - area)) / (width * width));
  if (state.percent >= goal) {
    state.ended = true;
    return 'won';
  }
  if (kept.length === 2) message(state, 'Room split. Fence off the empty space.');
  return 'built';
}

// Substep even on slower phones so a ball cannot tunnel through a growing tip.
export function advance(state, seconds) {
  if (state.ended) return;
  let event;
  while (seconds > 0 && !state.ended) {
    const dt = Math.min(1 / 120, seconds);
    const moving = Math.max(0, dt - state.freeze);
    state.freeze = Math.max(0, state.freeze - dt);
    state.remaining = Math.max(0, state.remaining - dt);
    if (moving > 0) for (const room of state.rooms) drift(room, moving);
    if (state.wall) event = grow(state, dt);
    seconds -= dt;
  }
  return event;
}

function drawRoom(g, r, frozen) {
  g.rect(r.x, r.y, r.w, r.h, '#a8d5dd');
  g.rect(r.x + 2, r.y + 2, r.w - 4, r.h - 4, frozen ? '#183858' : '#0b2039');
  const c = g.ctx;
  c.save();
  c.beginPath();
  c.rect(r.x + 2, r.y + 2, r.w - 4, r.h - 4);
  c.clip();
  for (let i = 0; i < width; i += 24) {
    g.line(i, 0, i, 480, '#244058', 1);
    g.line(0, i, 480, i, '#244058', 1);
  }
  for (let i = 0; i < 480; i += 48) for (let j = 0; j < 480; j += 48) g.rect(i - 1, j - 1, 3, 3, '#426080');
  for (const b of r.balls) {
    if (!frozen)
      for (let i = 5; i > 0; i--)
        g.dot(b.x - b.vx * 0.052 * i, b.y - b.vy * 0.052 * i, 8 - i, b.color + '55');
    g.gem(b.x, b.y, radius, b.color);
    g.dot(b.x - 2, b.y - 4, 2, '#fff');
    if (frozen) {
      c.strokeStyle = '#d6fbff';
      c.lineWidth = 2;
      c.beginPath();
      c.arc(b.x, b.y, 14, 0, Math.PI * 2);
      c.stroke();
    }
  }
  c.restore();
}

function drawBoundary(g, line, preview) {
  const { axis, pos, lo, hi } = line;
  const at = (n) => (axis === 'x' ? [pos, n] : [n, pos]);
  if (preview) {
    g.ctx.setLineDash([7, 6]);
    g.line(...at(lo), ...at(hi), '#ffe16bce', 2);
    g.ctx.setLineDash([]);
  } else {
    g.line(...at(lo), ...at(hi), '#f38c24', 6);
    g.line(...at(lo), ...at(hi), '#ffef8d', 3);
    for (const n of [lo, hi]) g.dot(...at(n), 4, '#fffce1');
  }
}

export function divide(g, { mode = 'Together', level = 1 } = {}) {
  const state = newRound(level, mode);
  let cursor = null;
  const toggle = () => {
    if (!state.wall) state.vertical = !state.vertical;
  };
  function freeze() {
    if (!state.canFreeze) return;
    state.freeze = 3;
    state.canFreeze = false;
    g.cue('flag');
  }
  const steer = (dx, dy) => () => {
    const { x, y } = cursor || { x: 240, y: 240 };
    cursor = { x: clamp(x + dx, 1, 479), y: clamp(y + dy, 1, 479) };
  };
  const tap = (x, y) => placeWall(state, x, y);
  return {
    tip: 'Build walls to seal off empty space. A hit costs a shield. Freeze stops the balls for three seconds. Use Mode to switch between one room and separate rooms.',
    help: 'Keep the balls in one room and capture 75% by sealing off empty strips. In Land Grab mode, you can also split rooms. A ball hitting a growing wall costs a shield.\nClick or tap to build. Right-click or Space turns the wall. Arrow keys aim and Enter builds. Freeze stops the balls for three seconds once per round.',
    modes: ['Together', 'Land Grab'],
    next: { mode, level: level + 1 },
    buttons: {
      '↕ Vertical': () => {
        if (!state.wall) state.vertical = true;
      },
      '↔ Horizontal': () => {
        if (!state.wall) state.vertical = false;
      },
      Freeze: freeze,
    },
    pressed: () => (state.vertical ? '↕ Vertical' : '↔ Horizontal'),
    disabled: () => (state.canFreeze ? [] : ['Freeze']),
    keys: {
      ' ': toggle,
      f: freeze,
      ArrowLeft: steer(-8, 0),
      ArrowUp: steer(0, -8),
      ArrowDown: steer(0, 8),
      ArrowRight: steer(8, 0),
      Enter: () => tap(cursor?.x ?? 240, cursor?.y ?? 240),
    },
    hover(x, y) {
      cursor = x == null ? null : { x, y };
    },
    rightClick: toggle,
    tap,
    tick(dt) {
      const event = advance(state, dt);
      if (event === 'lost') g.finish(false, 'Shields down  ·  ' + state.percent + '% claimed');
      if (event === 'won') g.finish(true, 'Round ' + level + ' clear!  ' + state.percent + '%');
      if (event === 'built') g.cue('flag');
      if (event === 'hit') g.cue('lose');
      if (event === 'retract') g.cue('close');
    },
    draw() {
      g.fill('#11645f');
      for (let i = -480; i < 480; i += 12) g.line(i, 0, i + 480, 480, '#23857e', 3);
      for (const r of state.rooms) drawRoom(g, r, state.freeze > 0);
      if (state.wall) drawBoundary(g, state.wall, false);
      else if (cursor) {
        const { x, y } = cursor;
        const path = guide(state, x, y);
        if (path) {
          drawBoundary(g, { ...path, lo: path.start, hi: path.end }, true);
          g.dot(x, y, 6, '#ffdc60');
          g.dot(x, y, 3, '#12192e');
        } else if (roomAt(state, x, y)) {
          g.line(x - 5, y - 5, x + 5, y + 5, '#ff978a');
          g.line(x + 5, y - 5, x - 5, y + 5, '#ff978a');
        }
      }
      g.meters([
        'Round ' + level,
        state.percent + '% / ' + goal + '%',
        state.shields + (state.shields === 1 ? ' shield' : ' shields'),
      ]);
      g.status(
        state.remaining
          ? state.notice
          : state.freeze
            ? 'Frozen  ·  ' + state.freeze.toFixed(1) + ' s'
            : mode === 'Together'
              ? 'Keep all balls in one room. Tap to build.'
              : 'Land Grab  ·  Split rooms and seal empty areas.',
      );
    },
  };
}
