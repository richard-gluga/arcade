import { clamp } from './park.js';
import { advance, booking, plan, unlocked } from './campaign.js';

export const games = [
  {
    name: 'Lucky ducks',
    badge: 4,
    stage: 'Carnival arcade',
    action: 'Splash',
    goal: 6,
    rounds: 10,
    how: 'Splash the yellow duck before it dives. Tap it or move the sight and press the action button. Purple pirates are decoys.',
  },
  {
    name: 'Royal ring toss',
    badge: 15,
    stage: 'Carnival arcade',
    action: 'Hold & release',
    goal: 4,
    rounds: 8,
    how: 'Hold to build power. Release as the landing shadow slides under the crown to loop the peg.',
  },
  {
    name: 'Hats off!',
    badge: 7,
    stage: 'Royal Theatre',
    action: 'Reveal',
    goal: 3,
    rounds: 4,
    how: 'Watch the rabbit disappear, then track its hat as the magician shuffles. Tap a hat or pick with arrows and reveal.',
  },
  {
    name: 'Swan parade',
    badge: 2,
    stage: 'Grande Avenue',
    action: '',
    goal: 7,
    rounds: 12,
    how: 'Move your basket left or right to catch bouquets from the floats. Touch and drag to guide it. Avoid the storm clouds.',
  },
  {
    name: 'Cloud Regatta',
    badge: 8,
    stage: 'Paris from above',
    action: 'Hold to rise',
    goal: 7,
    rounds: 12,
    how: 'Hold to rise and release to glide down. Fly your balloon into the bright lanterns. Dodge the storm clouds.',
  },
  {
    name: 'The Midnight Clock',
    badge: 13,
    stage: 'Château belfry',
    action: 'Chime',
    goal: 3,
    rounds: 4,
    how: 'Lucie found the clock’s secret. Repeat the glowing bells in order to bring its hands back to midnight. Tap each bell or use arrows and Chime.',
  },
];
export const lane = (i) => [-0.62, 0, 0.62][i];
export function startGame(id, seed) {
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const pick = () => Math.floor(rand() * 3);
  const steps = [];
  let last = pick();
  for (let j = 0; j < games[id].rounds; j++) {
    last = (last + 1 + (rand() > 0.5 ? 1 : 0)) % 3;
    let side = last;
    const swaps = Array.from({ length: 3 + j }, () => {
      const pair = pick();
      const a = pair === 2 ? 0 : pair,
        b = pair === 2 ? 2 : pair + 1;
      if (side === a) side = b;
      else if (side === b) side = a;
      return [a, b];
    });
    steps.push({
      slot: last,
      side,
      swaps,
      pattern: Array.from({ length: 3 + j }, pick),
      peg: 0.25 + rand() * 0.6,
      x: lane(last) + rand() * 0.16 - 0.08,
      y: 0.36 + rand() * 0.35,
    });
  }
  return {
    id,
    steps,
    t: 0,
    elapsed: 0,
    index: 0,
    hits: 0,
    cursor: 1,
    x: 0,
    y: 0.54,
    v: 0,
    goalX: null,
    held: false,
    lastDir: 0,
    flash: 0,
    correct: false,
    power: 0,
    flight: 0,
    notes: 0,
    pulse: 0,
    lit: -1,
  };
}
export const current = (g) => g.steps[g.index];
export const roundSpan = (g) =>
  [
    2.25 - g.index * 0.075,
    6,
    5 + g.index * 0.5,
    2.28 - g.index * 0.048,
    3.36 - g.index * 0.063,
    8 + g.index,
  ][g.id];
export const roundProgress = (g) => g.t / roundSpan(g);
export const shuffleSpeed = (g) => 0.65 - g.index * 0.06;
export const revealAt = (g) => 1.55 + current(g).swaps.length * shuffleSpeed(g);
export function hats(g) {
  const step = current(g),
    order = [0, 1, 2];
  let f = (g.t - 1.55) / shuffleSpeed(g);
  for (const [a, b] of step.swaps) {
    if (f <= 0) break;
    if (f < 1) {
      const ease = (1 - Math.cos(Math.PI * f)) * 0.5;
      const poses = order.map((n, i) => ({ n, x: lane(i), lift: 0 }));
      for (const [i, j] of [
        [a, b],
        [b, a],
      ]) {
        poses[i].x = lane(i) + (lane(j) - lane(i)) * ease;
        poses[i].lift = (i === a ? 1 : -1) * Math.sin(Math.PI * f);
      }
      return poses;
    }
    [order[a], order[b]] = [order[b], order[a]];
    f--;
  }
  return order.map((n, i) => ({ n, x: lane(i), lift: 0 }));
}
export const playingPattern = (g) => g.t < 0.85 + current(g).pattern.length * 0.78;
export function litNote(g) {
  if (g.pulse > 0) return g.lit;
  const n = (g.t - 0.65) / 0.78;
  return n >= 0 && n % 1 < 0.69 ? (current(g).pattern[Math.floor(n)] ?? -1) : -1;
}
export const stormLane = (g) => (current(g).x > 0 ? -0.55 : 0.55);
export const cloudY = (g) => (current(g).y > 0.53 ? 0.33 : 0.74);
export const duckReady = (g) => g.t > 0.23 && roundProgress(g) < 1;
export function stage(g) {
  if (g.flash) return g.correct ? 'Bravo!' : g.hazard ? 'Storm cloud!' : 'Miss';
  return [
    'Find the yellow duck',
    g.flight ? 'Watch it fly' : g.held ? 'Release over the crown' : 'Hold to aim',
    g.id === 2 && g.t >= revealAt(g) ? 'Pick a hat' : g.t < 1.55 ? 'Follow the rabbit' : 'Watch the hats',
    'Catch the flowers',
    g.held ? 'Rising' : 'Gliding',
    g.id === 5 && !playingPattern(g)
      ? 'Your turn · ' + g.notes + ' / ' + current(g).pattern.length
      : 'Watch the bells',
  ][g.id];
}
function judge(g, good) {
  g.correct = good;
  g.flash = 0.72;
  if (good) g.hits++;
}
export function updateGame(g, dt, dir, go, tap = null) {
  const press = go && !g.held,
    release = !go && g.held;
  const change = dir && g.lastDir !== dir;
  g.held = go;
  g.lastDir = dir;
  g.elapsed += dt;
  g.pulse = Math.max(0, g.pulse - dt);
  if (g.flash) {
    g.flash = Math.max(0, g.flash - dt);
    if (!g.flash) {
      if (++g.index === g.steps.length) {
        g.index--;
        return true;
      }
      g.t = g.power = g.flight = g.notes = 0;
      g.cursor = 1;
      g.lit = -1;
      g.hazard = false;
    }
    return false;
  }
  g.t += dt;
  const s = current(g);
  if (change) g.cursor = clamp(g.cursor + dir, 0, 2);
  if (tap !== null) g.cursor = clamp(Math.round(tap / 0.62) + 1, 0, 2);
  const choose = press || tap !== null;
  switch (g.id) {
    case 0:
      if (choose && duckReady(g)) judge(g, g.cursor === s.slot);
      else if (roundProgress(g) >= 1) judge(g, false);
      break;
    case 1:
      if (g.flight) {
        g.flight += dt;
        if (g.flight >= 0.72) judge(g, Math.abs(g.power - s.peg) < 0.105);
      } else if (release && g.power > 0) g.flight = 0.001;
      else if (go) g.power = clamp(g.power + dt * (0.52 + g.index * 0.022));
      if (!g.flash && !g.flight && roundProgress(g) >= 1) judge(g, false);
      break;
    case 2:
      if (g.t >= revealAt(g) && choose) judge(g, g.cursor === s.side);
      else if (g.t > revealAt(g) + 4) judge(g, false);
      break;
    case 3:
      if (dir) g.goalX = null;
      const target = g.goalX === null ? dir : clamp((g.goalX - g.x) * 8, -1, 1);
      g.x = clamp(g.x + target * dt * 1.4, -0.85, 0.85);
      if (roundProgress(g) >= 1) {
        g.hazard = Math.abs(g.x - stormLane(g)) <= 0.23;
        judge(g, Math.abs(g.x - s.x) < 0.255 && !g.hazard);
      }
      break;
    case 4:
      g.v += ((go ? -0.36 : 0.31) - g.v) * dt * 4;
      g.y = clamp(g.y + g.v * dt, 0.24, 0.8);
      if (roundProgress(g) >= 1) {
        g.hazard = Math.abs(g.y - cloudY(g)) <= 0.089;
        judge(g, Math.abs(g.y - s.y) < 0.12 && !g.hazard);
      }
      break;
    case 5:
      if (!playingPattern(g) && choose) {
        g.lit = g.cursor;
        g.pulse = 0.25;
        if (s.pattern[g.notes] !== g.cursor) judge(g, false);
        else if (++g.notes === s.pattern.length) judge(g, true);
      } else if (g.t > roundSpan(g) + 4) judge(g, false);
  }
  return false;
}
export function available(s, id) {
  if (id === 4 && !unlocked(s, 1)) return 'Find all five sun seals';
  const e = plan(s).find((e) => e.id === id);
  if (e) return booking(s, e);
  return s.time >= 24 ? 'Back tomorrow' : '';
}
export function attend(s, id) {
  if (available(s, id)) return false;
  const e = plan(s).find((e) => e.id === id);
  if (e) advance(s, Math.max(0, e.at - s.time));
  advance(s, Math.min(1, 24 - s.time));
  return true;
}
export function completeGame(s, g) {
  const { id, hits } = g,
    won = hits >= games[id].goal;
  const record = hits > s.scores[id];
  const tickets = won ? 3 + (hits === games[id].rounds ? 2 : 0) : hits >= 2 ? 1 : 0;
  s.tickets += tickets;
  s.scores[id] = Math.max(s.scores[id], hits);
  s.shows++;
  if (won) {
    s.todayEvents |= 1 << id;
    if (id === 3) s.parades++;
    if (id === 5) s.courage = 100;
    if (id === 4) s.adrenaline = 4;
  }
  return { won, record, tickets };
}
