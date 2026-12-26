import {
  width,
  height,
  extraRun,
  size,
  dayNumber,
  world,
  splitter,
  split,
  challenge,
  count,
  complete,
  scoreLimit,
  moreWaves,
  patterns,
  ticksPerSecond,
  blitzTicks,
  cutsPerBoard,
  finished,
  recordsFromState,
} from './contract.js';

import { drop, randomSeed, powerInfo, enemy, par, portals, cycle } from './adventure.js';
export const tick = 1 / ticksPerSecond;
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const starts = [
  [225, 184, 0.59],
  [714, 155, 2.41],
  [548, 452, -2.63],
  [155, 418, -0.85],
  [439, 105, 1.11],
  [844, 357, -2.15],
  [386, 317, -0.64],
];

export function selectMode(state, mode) {
  if (mode === state.mode) return state;
  const parked = { ...state.parked };
  if (state.run && !finished(state.run)) parked[state.mode] = state.run;
  const run = parked[mode] || null;
  delete parked[mode];
  return { ...state, mode, run, parked, best: recordsFromState(state) };
}

// Generate separated starts across the board, with a different pattern per wave.
// The first two orbs retain their positions and motion in the idle preview.
function infiniteBalls(level, wave) {
  const n = count(level, 'infinite', wave);
  const random = randomSeed(Math.imul(level, 2654435761) + Math.imul(wave, 65537));
  const rows = Math.max(1, Math.round(Math.sqrt((n * height) / width)));
  const balls = [];
  for (let row = 0; row < rows; row++) {
    const columns = Math.floor(n / rows) + Number(row < n % rows);
    for (let col = 0; col < columns; col++) {
      const x = 64 + ((col + 0.27 + 0.46 * random()) * (width - 128)) / columns;
      const y = 48 + ((row + 0.27 + 0.46 * random()) * (height - 96)) / rows;
      const angle = (Math.floor(random() * 4) * Math.PI) / 2 + 0.4 + random() * 0.77;
      const speed = 154 + Math.min(58, level * 5) + random() * 24;
      balls.push({ x, y, vx: speed * Math.cos(angle), vy: speed * Math.sin(angle), room: 0 });
    }
  }
  return balls;
}

export function nextBoard(previous) {
  return makeLevel(previous.level + (moreWaves(previous) ? 0 : 1), previous);
}

export function makeLevel(level = 1, previous = null, mode = previous?.mode ?? 'ascent', day = dayNumber()) {
  const infinite = mode === 'infinite';
  const continuing = infinite && previous?.level === level && moreWaves(previous);
  const wave = continuing ? previous.wave + 1 : 1;
  const balls =
    infinite && level > 1
      ? infiniteBalls(level, wave)
      : starts.slice(0, count(level, mode)).map(([x, y, angle], i) => {
          const speed = 164 + Math.min(11, level - 1) * 13 + 12 * (i % 3);
          return { x, y, vx: speed * Math.cos(angle), vy: speed * Math.sin(angle), room: 0 };
        });
  const r = {
    ...extraRun(),
    legacy: previous?.legacy ?? false,
    gear: previous?.gear ?? null,
    mode,
    level,
    phase: 'live',
    score: previous?.score ?? 0,
    lives:
      mode === 'blitz' || mode === 'precision'
        ? null
        : continuing
          ? previous.lives
          : Math.min(3, (previous?.lives ?? 2) + 1),
    ...(infinite && { wave }),
    chain: mode === 'blitz' ? (previous?.chain ?? 0) : 0,
    ...(mode === 'blitz' && { ticks: previous?.ticks ?? blitzTicks }),
    ...(mode === 'hunt' && { stars: 0 }),
    ...(mode === 'precision' && { cuts: cutsPerBoard }),
    focus: -1,
    balls,
    rooms: [{ left: 0, right: width, top: 0, bottom: height }],
    cut: null,
  };
  if (r.legacy) return r;
  if (mode === 'daily') {
    r.day = day;
    const rule = challenge(day);
    if (rule === 'One Life') r.lives = 1;
    if (rule === 'Five Cuts') {
      r.cuts = 5;
      r.lives = null;
    }
    const random = randomSeed(day * 65537 + 1883);
    balls.forEach((b, i) => {
      b.x = 115 + i * 310 + Math.floor(random() * 117);
      b.y = 100 + Math.floor(random() * 400);
      const angle = random() * 2 * Math.PI;
      b.vx = 185 * Math.cos(angle);
      b.vy = 185 * Math.sin(angle);
    });
  }
  if (mode === 'precision' && level > 1) {
    balls[1].y = level % 2 ? 365 : 455;
    balls[0].x = 190 + level * 23;
  }
  if (world(r) === 1) {
    const vertical = level !== 5;
    const line = level === 4 ? 380 : level === 5 ? 300 : 480;
    const a = r.rooms[0],
      b = { ...a };
    if (vertical) a.right = b.left = line;
    else a.bottom = b.top = line;
    r.rooms.push(b);
    for (const orb of balls) orb.room = Number((vertical ? orb.x : orb.y) > line);
  }
  r.gem = drop(r);
  return r;
}

// The first gesture launches the balls from the positions visible in the preview.
export function drift(r, time) {
  if (r.mode === 'daily' || r.level > 1) return;
  r.balls.forEach((b, i) => {
    const [x, y, angle] = starts[i],
      d = 54 * Math.sin(time * 0.65 + i * 3);
    b.x = x + d * Math.cos(angle);
    b.y = y + d * Math.sin(angle);
  });
}

export function aim(r, x, y, vertical) {
  if (r.phase !== 'live' || r.cut) return null;
  const room = r.rooms.findIndex((a) => x > a.left && y > a.top && x < a.right && y < a.bottom);
  if (room === -1) return null;
  const a = r.rooms[room],
    dx = vertical ? 10 : 0,
    dy = vertical ? 0 : 10;
  return {
    x: clamp(Math.round(x), a.left + dx, a.right - dx),
    y: clamp(Math.round(y), a.top + dy, a.bottom - dy),
    room,
    vertical,
    extent: 0,
  };
}

export function segment(r, cut, length = cut.extent) {
  const a = r.rooms[cut.room],
    { x, y } = cut;
  return cut.vertical
    ? [x, Math.max(a.top, y - length), x, Math.min(a.bottom, y + length)]
    : [Math.max(a.left, x - length), y, Math.min(a.right, x + length), y];
}

function advance(b, room, dt, radius, hit) {
  b.x += b.vx * dt;
  b.y += b.vy * dt;
  const x = clamp(b.x, room.left + radius, room.right - radius);
  const y = clamp(b.y, room.top + radius, room.bottom - radius);
  if (x !== b.x) {
    b.vx *= -1;
    hit(x - Math.sign(b.vx) * radius, y);
  }
  if (y !== b.y) {
    b.vy *= -1;
    hit(x, y - Math.sign(b.vy) * radius);
  }
  // Reflect the overshoot too, so a bounce doesn't lose travel time.
  b.x = clamp(2 * x - b.x, room.left + radius, room.right - radius);
  b.y = clamp(2 * y - b.y, room.top + radius, room.bottom - radius);
}

export const starReach = 26;
const contains = (a, x, y) => a && x >= a.left && x <= a.right && y >= a.top && y <= a.bottom;
export const aligned = (c, x, y) => Math.abs(c.vertical ? c.x - x : c.y - y) <= starReach;
function collect(r, cut, room, empty) {
  const stars = [];
  patterns[r.level - 1].forEach(([x, y], i) => {
    if (r.stars & (1 << i) || !contains(room, x, y)) return;
    const direct = aligned(cut, x, y);
    if (!direct && !contains(empty, x, y)) return;
    r.stars |= 1 << i;
    stars.push({ x, y, direct });
  });
  return stars;
}

export const efficiency = (r) =>
  r.mode === 'hunt' && !r.legacy ? 600 * Math.max(0, par(r) + 2 - r.tries) : 0;
export const bonus = (r) =>
  r.cuts !== undefined ? 400 * r.cuts : r.mode === 'blitz' ? 500 : 250 * r.lives + efficiency(r);
export const multiplier = (r) => 1 + Math.max(0, r.chain - 1) * 0.25;

function seal(r, emit) {
  const c = r.cut,
    a = r.rooms[c.room],
    first = { ...a },
    second = { ...a };
  if (c.vertical) first.right = second.left = c.x;
  else first.bottom = second.top = c.y;
  const inside = r.balls.filter((b) => b.room === c.room);
  const far = inside.filter((b) => (c.vertical ? b.x > c.x : b.y > c.y));
  r.cut = null;
  let empty = null;
  if (far.length && far.length !== inside.length) {
    r.rooms[c.room] = first;
    for (const b of far) b.room = r.rooms.length;
    r.rooms.push(second);
  } else {
    empty = far.length ? first : second;
    r.rooms[c.room] = far.length ? second : first;
  }

  let twins = false;
  if (!empty && splitter(r) && !split(r)) {
    const b = r.balls[0];
    if (r.balls.filter((other) => other.room === b.room).length === 1) {
      twins = true;
      r.balls.push({ ...b, vx: -b.vy, vy: b.vx });
    }
  }
  const stars = r.mode === 'hunt' ? collect(r, c, a, empty) : [];
  const area = empty ? ((empty.right - empty.left) * (empty.bottom - empty.top)) / (width * height) : 0;
  const golden = r.mode === 'daily' && challenge(r.day) === 'Golden Hour';
  let pickup = null;
  if (r.gem && contains(empty, r.gem.x, r.gem.y)) {
    if (!r.gear) {
      pickup = r.gear = r.gem.type;
      r.drops++;
      r.gem = golden ? drop(r) : null;
    } else r.gem = drop(r);
  }
  const meaningful = r.legacy ? area > 0 : r.mode === 'hunt' ? stars.length > 0 : area >= 0.05;
  const close = meaningful && r.near && !r.legacy;
  r.near = false;
  if (r.cuts !== undefined) r.cuts--;
  else if (meaningful) r.chain = Math.min(r.mode === 'blitz' ? 9 : 5, r.chain + 1);
  const starPoints = stars.reduce((sum, star, i) => sum + (star.direct ? 600 : 300) + (i ? 200 : 0), 0);
  const feat =
    r.legacy || !meaningful ? '' : area >= 0.3 ? 'Mega Capture' : area >= 0.15 ? 'Perfect Slice' : '';
  const riskPoints = (close ? 150 : 0) + (feat === 'Mega Capture' ? 800 : feat ? 300 : 0);
  const factor = (meaningful ? multiplier(r) : 1) * (r.effect === 'Double' ? 2 : 1);
  // The constellation is the objective. Empty trimming earns no extra points in Star Hunt.
  const base = r.mode === 'hunt' && !r.legacy ? 0 : r.mode === 'precision' ? 20000 * area ** 2 : 5000 * area;
  const points = r.legacy
    ? Math.round(base * factor) + starPoints
    : Math.round((base + starPoints + riskPoints + (pickup && golden ? 500 : 0)) * factor);
  r.score = Math.min(scoreLimit(r.mode), r.score + points);
  if (complete(r)) {
    r.phase = 'clear';
    r.score = Math.min(scoreLimit(r.mode), r.score + bonus(r));
  } else if (r.cuts === 0) r.phase = 'lost';
  const data = {
    ...c,
    empty,
    area,
    points,
    multiplier: factor,
    stars,
    starPoints,
    close,
    feat,
    riskPoints,
    pickup,
    twins,
  };
  emit(empty || stars.length ? 'capture' : 'split', data);
  if (r.phase === 'clear') emit('clear', data);
}

export function usePower(r) {
  if (!r.gear || r.effect || r.phase !== 'live') return false;
  r.effect = r.gear;
  r.gear = null;
  r.remaining = powerInfo[r.effect][3];
  return true;
}
function phaseThrough(r, b) {
  const a = r.rooms[b.room];
  if (!r.balls.some((other) => other !== b && other.room === b.room)) return;
  for (let j = 0; j < r.rooms.length; j++) {
    if (j === b.room) continue;
    const p = r.rooms[j];
    if ((a.right === p.left || p.right === a.left) && Math.min(p.bottom, a.bottom) > Math.max(p.top, a.top)) {
      b.x = a.right === p.left ? p.left + 18 : p.right - 18;
      b.y = clamp(b.y, p.top + 18, p.bottom - 18);
    } else if (
      (a.bottom === p.top || p.bottom === a.top) &&
      Math.min(a.right, p.right) > Math.max(a.left, p.left)
    ) {
      b.y = a.bottom === p.top ? p.top + 18 : p.bottom - 18;
      b.x = clamp(b.x, p.left + 18, p.right - 18);
    } else continue;
    b.room = j;
    return;
  }
}
function moveOrbs(r, dt, emit) {
  const t = cycle(r),
    zone = world(r);
  if (zone === 0) dt *= 1 + Math.min(0.32, r.clock / 9000);
  if (zone === 2 && t >= 510) dt *= 1.5;
  if (r.mode === 'daily' && challenge(r.day) === 'Hyperdrive') dt *= 2;
  for (const [i, b] of r.balls.entries()) {
    const kind = enemy(r, i);
    if (kind === 'Phantom' && t === 108 && !r.cut) phaseThrough(r, b);
    const room = r.rooms[b.room];
    if (r.effect === 'Magnet') {
      const target = { x: (room.left + room.right) / 2, y: (room.top + room.bottom) / 2 };
      const speed = Math.hypot(b.vx, b.vy);
      const vx = b.vx + clamp(target.x - b.x, -180, 180) * dt * 3,
        vy = b.vy + clamp(target.y - b.y, -180, 180) * dt * 3;
      const scale = speed / Math.hypot(vx, vy);
      b.vx = vx * scale;
      b.vy = vy * scale;
    }
    const dash = kind === 'Charger' && t >= 300 && t < 342;
    advance(b, room, dt * (dash ? 2.5 : 1), size(r, i), (x, y) => emit('bounce', { i, x, y }));
    if (zone === 3 && !r.cut) {
      const gates = portals(room);
      if (gates)
        for (let k = 0; k < 2; k++) {
          if (Math.hypot(b.x - gates[k][0], b.y - gates[k][1]) > 23) continue;
          const [x, y] = gates[1 - k],
            speed = Math.hypot(b.vx, b.vy),
            pad = size(r, i);
          // Exit beyond the rim, facing toward the chamber centre.
          b.vx = Math.abs(b.vx) * (k ? 1 : -1);
          b.vy = Math.abs(b.vy) * (k ? 1 : -1);
          b.x = clamp(x + (b.vx * 31) / speed, room.left + pad, room.right - pad);
          b.y = clamp(y + (b.vy * 31) / speed, room.top + pad, room.bottom - pad);
          emit('warp', { i, x, y });
          break;
        }
    }
  }
}

export function elapse(r, ticks, emit) {
  r.ticks = Math.max(0, r.ticks - ticks);
  if (!r.ticks) {
    r.cut = null;
    r.phase = 'timeout';
    emit('timeout', {});
  }
}

// The orbs move independently. Only a growing beam is vulnerable. Time dilation
// slows their travel and leaves the beam speed and the input clock unchanged.
export function step(r, emit = () => {}) {
  if (r.phase !== 'live') return;
  if (r.mode === 'blitz') {
    elapse(r, 1, emit);
    if (r.phase === 'timeout') return;
  }
  r.clock = Math.min(1e9, r.clock + 1);
  const dt = r.focus > 0 ? tick * 0.25 : tick;
  if (r.focus > 0) r.focus = Math.max(0, r.focus - tick);
  if (r.effect !== 'Freeze') moveOrbs(r, dt, emit);
  if (r.remaining && --r.remaining === 0) r.effect = null;
  const c = r.cut;
  if (!c) return;
  if (c.extent === 0) r.tries = Math.min(100000, r.tries + 1);
  // Keep a usable timing window when the board gets crowded.
  const boost = r.mode === 'infinite' ? clamp((r.balls.length - 5) * 30, 0, 525) : 0;
  c.extent += (875 + boost) * tick * (r.effect === 'Lightning' ? 2 : 1);
  const [x, y, x2, y2] = segment(r, c);
  for (const [i, b] of r.balls.entries()) {
    if (b.room !== c.room) continue;
    const px = clamp(b.x, x, x2),
      py = clamp(b.y, y, y2);
    const gap = Math.hypot(b.x - px, b.y - py) - size(r, i) - 1;
    if (gap <= 8) r.near = true;
    if (gap <= 0) {
      r.cut = null;
      r.near = false;
      if (r.effect === 'Shield') {
        r.effect = null;
        emit('shield', { x: px, y: py });
        return;
      }
      r.breaks = Math.min(r.tries, r.breaks + 1);
      r.chain = 0;
      if (r.mode === 'blitz') {
        r.ticks = Math.max(0, r.ticks - 3 * ticksPerSecond);
        if (!r.ticks) r.phase = 'timeout';
      } else if (r.cuts !== undefined) {
        if (--r.cuts === 0) r.phase = 'lost';
      } else if (--r.lives === 0) r.phase = 'lost';
      emit('break', { x: px, y: py });
      return;
    }
  }
  const a = r.rooms[c.room];
  if (c.vertical ? y === a.top && y2 === a.bottom : x === a.left && x2 === a.right) seal(r, emit);
}

// Simulate only the current shot. The preview uses the same bounce and power timing as play.
export function forecast(r, cut) {
  if (!cut) return null;
  const sim = structuredClone(r);
  sim.cut = { ...cut };
  let outcome;
  for (let i = 0; i < 140 && sim.cut; i++)
    step(sim, (type, data) => {
      if (['capture', 'split', 'break', 'shield', 'timeout'].includes(type)) outcome = { type, ...data };
    });
  return outcome;
}
