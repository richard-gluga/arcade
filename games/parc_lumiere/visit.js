import { advance, intensities, bonusFor, unlocked, shortcut } from './campaign.js';
import { rides, clamp } from './park.js';
import { bounded, cost, spin, courage, feature } from './day.js';

export const turns = 14;
export const threshold = 8;
export const acts = [
  ['Summit climb', 'Timber tunnels', 'Ravine rush'],
  ['Liftoff', 'Meteor belt', 'Hyperdrive'],
  ['Smugglers’ bay', 'Crosswinds', 'Fleet battle'],
  ['First pour', 'Sugar rush', 'Whirlwind'],
  ['The foyer', 'Bat gallery', 'Midnight ball'],
  ['Garden trot', 'Flying gallop', 'Star festival'],
];
const pace = [2.95, 3.2, 3.45, 2.85, 3.05, 2.72];
function course(id, seed) {
  let t = 1;
  let previous = 0;
  const random = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  return Array.from({ length: turns }, (_, n) => {
    const act = n < 4 ? 0 : n < 9 ? 1 : 2;
    t += pace[id] * (1.18 - act * 0.16) + 0.46 * (random() - 0.5) + (n === 4 || n === 9 ? 0.95 : 0);
    let side = n % 2 === 0 ? (random() > 0.5 ? 1 : -1) : -previous;
    previous = side;
    if (id === 0 && [4, 7, 10, 12].includes(n)) side = 0;
    const high = n === 0 || (n % 2 === 0 && random() > 0.45) || n % 4 === 3;
    const level = (0.54 + random() * 0.25) * side;
    return { at: t, side, act, level, high };
  });
}
export function board(s, id, level = 1, skip = false) {
  const events = course(id, (s.day * 101 + s.attempts * 1357 + id * 61) >>> 0);
  const mood = clamp((courage(s, id) - rides[id].nerve) / 65, -0.65, 0.65);
  return {
    id,
    level,
    delay: shortcut(s, id, skip)?.wait ?? 0,
    price: skip ? 2 : 0,
    boost: bonusFor(s, id, level),
    path: -1,
    brakes: 7,
    braking: false,
    overdrive: 0,
    secret: false,
    t: 0,
    step: 0,
    hits: 0,
    flash: 0,
    feedback: 0,
    good: false,
    combo: 0,
    chain: 0,
    events,
    duration: events.at(-1).at + 1.9,
    act: 0,
    stageTime: 0,
    wobble: s.dizzy / 100,
    tolerance: clamp((1 + mood * 0.4 - s.dizzy * 0.0026) * intensities[level].aim, 0.64, 1.48),
    response: 0.68 + s.stamina * 0.0045,
    x: 0,
    v: 0,
    y: 0,
    rpm: 0.2,
    angle: 0,
    inside: 0,
    held: false,
    shot: null,
    duck: 0,
    phase: s.attempts * 0.91,
    locked: false,
    night: s.time >= 17,
  };
}
export const next = (a) => a.events[a.step];
export const until = (a) => (next(a)?.at ?? Infinity) - a.t;
export function finish(s, a) {
  const stars = a.hits >= 13 ? 3 : a.hits >= 11 ? 2 : a.hits >= threshold ? 1 : 0;
  const bonus = stars >= 2 && feature(s) === a.id && !s.featured;
  const sweep = stars > 0 && s.today !== 63 && (s.today | (1 << a.id)) === 63;
  const extra = stars
    ? a.boost +
      (a.path === 1 ? 1 : a.path === 2 ? 3 : 0) +
      (a.secret ? 2 : 0) +
      Math.min(4, Math.floor(a.overdrive / 2))
    : 0;
  const tickets =
    stars +
    extra +
    (bonus ? 4 : 0) +
    (sweep ? 6 : 0) +
    (stars && s.charm === 3 ? 1 : 0) +
    (a.chain >= 8 ? 1 : 0);
  if (bonus) s.featured = true;
  if (sweep) s.festival++;
  s.tickets += tickets - a.price;
  s.record = Math.max(s.record, a.chain);
  if (stars) s.today |= 1 << a.id;
  s.best[a.id] = Math.max(s.best[a.id], stars);
  s.courage = bounded(s.courage + (stars ? 4 + a.hits : -5));
  s.stamina = bounded(s.stamina - cost(s, a.id, a.level));
  s.dizzy = bounded(
    s.dizzy + Math.max(0, spin(s, a.id, a.level) + Math.floor(a.overdrive) - Math.floor(a.hits * 0.45)),
  );
  advance(s, 2 + a.delay);
  if (a.secret) s.passage = true;
  const golden = unlocked(s, 2) && !s.gold && s.best.every((v) => v === 3) && !s.crowned;
  if (golden) {
    s.gold = true;
    s.crowned = true;
  }
  if (stars) {
    s.practice[a.id] = Math.min(5, s.practice[a.id] + 1);
    if (a.level >= 1) s.thrills |= 1 << a.id;
    if (a.path >= 0) s.tracks |= 1 << a.path;
    if (a.level === 2 || (a.level === 1 && a.chain >= 6)) s.adrenaline = 5;
  }
  s.attempts++;
  return { stars, bonus, sweep, tickets, extra, golden };
}
export const drift = (a) => a.wobble * (0.17 * Math.sin(a.t * 2.53) + 0.07 * Math.cos(a.t * 4));
export const aim = (a) => clamp(a.x + drift(a), -1, 1);
export function ring(a, j) {
  const e = a.events[j];
  return e.level + e.act * 0.072 * Math.sin((a.t - e.at) * 2.55 + j * 17);
}
export function teaZone(a) {
  const t = a.t + a.phase;
  return (
    0.5 +
    0.197 * Math.sin(t * 1.17) +
    0.114 * Math.sin(t * (1.73 + a.act * 0.18)) +
    0.034 * a.act * Math.cos(t * 2.1)
  );
}
export const balanced = (a) => Math.abs(a.rpm - teaZone(a)) < 0.167 * a.tolerance;
export const teaGoal = (a) => ((next(a)?.at ?? 0) - (a.events[a.step - 1]?.at ?? 0)) * 0.47;
export function ghost(a) {
  const dt = -until(a);
  return {
    dt,
    x: next(a).side * dt * (1.1 + a.act * 0.19 + (a.secret ? 0.22 : 0)) + drift(a),
    y: 0.18 * Math.sin(dt * 3.1),
  };
}
export const framed = (a) => !!next(a) && Math.abs(ghost(a).x) < 0.45 * a.tolerance;
export const chest = (a) => next(a).level + a.act * 0.073 * Math.sin(a.t * 2);
export const sight = (a) =>
  next(a).side * Math.sin(0.68 - until(a) * (1.99 + a.act * 0.32) * a.response) + drift(a);
export const aligned = (a) =>
  !!next(a) && until(a) < 2.32 && Math.abs(sight(a) - chest(a)) < 0.28 * a.tolerance;
export const ducking = (a) => next(a)?.side === 0;
export const lined = (a) =>
  ducking(a) ? a.duck > 0.7 : aim(a) * next(a).side > 0.46 / a.tolerance && a.duck < 0.35;
function award(a, good) {
  a.good = good;
  a.hits += Number(good);
  a.combo = good ? a.combo + 1 : 0;
  a.chain = Math.max(a.chain, a.combo);
  a.feedback = 0.63;
  a.step++;
  a.inside = 0;
  a.locked = false;
  if (next(a)?.act > a.act) {
    a.act++;
    a.stageTime = a.t;
  }
}
// Fixed substeps in the animation loop keep narrow input windows consistent.
export function chooseTrack(a, path) {
  if (a.id !== 0 || a.path !== -1 || path < 0 || path > 2) return;
  a.path = path;
  // Branch choice changes the timing and geometry of the remaining drops.
  for (const [i, e] of a.events.entries()) {
    if (i < 4) continue;
    if (path === 1 && e.side) e.side *= -1;
    if (path === 2) {
      e.side = [0, 1, -1, 0, -1, 1, 0, -1, 1, 0][i - 4];
    }
    e.at = a.t + (e.at - a.t) * [1.09, 0.94, 0.86][path];
  }
  a.duration = a.events.at(-1).at + 1.9;
}
export function tick(a, dt, dir, action, brake = false) {
  a.braking = a.id === 0 && brake && a.brakes > 0;
  if (a.braking) a.brakes = Math.max(0, a.brakes - dt);
  dt *= intensities[a.level].speed * (a.braking ? 0.51 : 1);
  const press = action && !a.held;
  a.held = action;
  a.t += dt;
  a.feedback = Math.max(0, a.feedback - dt);
  a.flash = Math.max(0, a.flash - dt);
  const e = next(a),
    left = until(a);
  switch (a.id) {
    case 0:
      a.x += (dir - a.x) * Math.min(1, dt * 7 * a.response);
      a.duck += (Number(action) - a.duck) * Math.min(1, dt * 10 * a.response);
      if (e && left < 0.46 && lined(a)) a.inside += dt;
      if (left <= 0) award(a, lined(a) && a.inside > 0.12 / a.tolerance);
      break;
    case 1:
      a.v += (dir - a.v) * Math.min(1, dt * 7);
      a.x = clamp(a.x + a.v * dt * 1.71 * a.response, -1, 1);
      if (left <= 0) award(a, Math.abs(aim(a) - ring(a, a.step)) < 0.355 * a.tolerance);
      break;
    case 2:
      if (press && left < 2.32 && !a.shot) {
        a.shot = { x: sight(a), target: chest(a), at: a.t, good: aligned(a) };
      }
      if (a.shot && a.t - a.shot.at >= 0.36) {
        award(a, a.shot.good);
        a.shot = null;
      } else if (!a.shot && left < -0.41) award(a, false);
      break;
    case 3:
      a.rpm = clamp(a.rpm + dt * (action ? 0.73 * a.response : -0.49), 0.02, 1);
      a.angle += dt * (0.6 + a.rpm * 2.5);
      if (a.rpm > 0.84) a.overdrive += dt;
      if (balanced(a)) a.inside += dt;
      if (left <= 0) award(a, a.inside >= teaGoal(a));
      break;
    case 4:
      if (press && left < 1.6 && !a.locked) {
        a.flash = 0.53;
        if (framed(a)) {
          if ([3, 7].includes(a.step)) a.secret = true;
          award(a, true);
        } else a.locked = true;
      }
      if (until(a) < -0.59) award(a, false);
      break;
    case 5:
      if (press && a.y === 0) a.v = 3.66 + 0.47 * a.response;
      a.v -= (a.v > 0 && !action ? 17 : 7.7) * dt;
      a.y = Math.max(0, a.y + dt * a.v);
      if (!a.y) a.v = 0;
      a.angle += dt * (0.59 + a.act * 0.13);
      if (left <= 0)
        award(a, e.high ? a.y >= 0.78 / a.tolerance ** 0.3 : Math.abs(a.y - 0.44) < 0.275 * a.tolerance);
      break;
  }
  return a.t >= a.duration;
}
export const beats = [2.4, 4.5, 6.35, 8.5, 10.1, 11.55, 13.15, 14.5, 15.8, 17.15];
export function showTick(show, dt, action) {
  show.t += dt;
  const left = beats[show.step] - show.t;
  if (action && !show.held && left < 0.76 && !show.locked) {
    show.locked = true;
    if (Math.abs(left) < 0.29) {
      show.hits++;
      show.bursts.push({ at: show.t, index: show.step });
    }
  }
  show.held = action;
  if (left < -0.3) {
    show.step++;
    show.locked = false;
  }
  return show.t >= 20;
}
