import { rides, clamp } from './park.js';

export const duration = 26;
export const turns = 10;
export const when = (n) => 3 + 2.35 * n;
export const schedule = [-1, 1, 1, -1, -1, 1, -1, 1, 1, -1];
export const flavors = [
  {
    title: 'Picnic in the gardens',
    effect: 'Full stamina · Less dizzy',
    stamina: 100,
    dizzy: -25,
    courage: 0,
  },
  {
    title: 'Lemonade by the lake',
    effect: 'Clear dizziness · +25 stamina',
    stamina: 25,
    dizzy: -100,
    courage: 0,
  },
  { title: 'A quiet moment', effect: '+20 courage · +10 stamina', stamina: 10, dizzy: -15, courage: 20 },
];
const bounded = (n) => clamp(Math.round(n), 0, 100);
export function rest(state, id) {
  const choice = flavors[id];
  for (const k of ['stamina', 'dizzy', 'courage']) state[k] = bounded(state[k] + choice[k]);
}
export function condition(s, id) {
  const r = rides[id];
  if (s.stamina < r.cost) return 'Rest before boarding';
  if (s.dizzy >= 80) return 'Too dizzy to board';
  if (s.dizzy >= 45) return 'Dizzy · Extra sway';
  if (s.courage < r.nerve) return 'Nervous · Tighter timing';
  if (s.stamina < 45) return 'Tired · Slower reactions';
  return 'Ready to ride';
}
export const canRide = (s, id) => s.stamina >= rides[id].cost && s.dizzy < 80;
export function board(s, id) {
  const mood = clamp((s.courage - rides[id].nerve) / 70, -0.6, 0.6);
  return {
    id,
    t: 0,
    step: 0,
    hits: 0,
    flash: 0,
    feedback: 0,
    good: false,
    wobble: s.dizzy / 100,
    tolerance: 1 + mood * 0.38 - s.dizzy * 0.002,
    response: 0.74 + s.stamina * 0.004,
    x: 0,
    v: 0,
    y: 0,
    rpm: 0.2,
    angle: 0,
    inside: 0,
    held: false,
    shotAt: -1,
  };
}
export function finish(s, a) {
  const r = rides[a.id];
  const stars = a.hits >= 8 ? 3 : a.hits >= 5 ? 2 : 1;
  const spin = r.spin + Math.round(a.wobble * 4) - Math.floor(a.hits * 0.6);
  const nerve = 3 + a.hits + Math.round(r.nerve / 10);
  s.best[a.id] = Math.max(s.best[a.id], stars);
  s.courage = bounded(s.courage + nerve);
  s.stamina = bounded(s.stamina - r.cost);
  s.dizzy = bounded(s.dizzy + spin);
  return stars;
}
export function drift(a) {
  return a.wobble * (0.15 * Math.sin(a.t * 2.53) + 0.065 * Math.cos(a.t * 4));
}
export function aim(a) {
  return clamp(a.x + drift(a), -1, 1);
}
export function teaZone(t) {
  return 0.51 + 0.21 * Math.sin(t * 1.1) + 0.115 * Math.sin(t * 1.96);
}
export const balanced = (a) => Math.abs(a.rpm - teaZone(a.t)) < 0.16 * a.tolerance;
export function ghost(a) {
  const dt = a.t - when(a.step);
  return { dt, x: schedule[a.step] * dt * 1.4 + drift(a), y: 0.13 * Math.sin(dt * 3.1) };
}
export const framed = (a) => a.step < turns && Math.abs(ghost(a).x) < 0.45 * a.tolerance;

function award(a, good) {
  a.good = good;
  a.hits += Number(good);
  a.feedback = 0.6;
  a.step++;
  a.inside = 0;
}

// One shot per press. Inputs are integrated in seconds so the same aiming
// and jump windows apply on the desktop and on high-refresh displays.
export function tick(a, dt, dir, action) {
  const press = action && !a.held;
  a.held = action;
  a.t += dt;
  a.feedback = Math.max(0, a.feedback - dt);
  a.flash = Math.max(0, a.flash - dt);
  const sign = schedule[a.step],
    diff = a.t - when(a.step);
  switch (a.id) {
    case 0:
      a.x += (dir - a.x) * Math.min(1, dt * 7 * a.response);
      if (diff > -0.44 && dir === sign) a.inside += dt;
      if (a.step < turns && diff >= 0)
        award(a, aim(a) * sign > 0.46 / a.tolerance && a.inside > 0.13 / a.tolerance);
      break;
    case 1:
    case 2: {
      const inertia = a.id === 1 ? 7 : 4.8;
      a.v += (dir - a.v) * Math.min(1, dt * inertia);
      a.x = clamp(a.x + a.v * dt * 1.62 * a.response, -1, 1);
      if (a.step < turns && diff >= 0) award(a, Math.abs(aim(a) - 0.7 * sign) < 0.39 * a.tolerance);
      break;
    }
    case 3:
      a.rpm = clamp(a.rpm + dt * (action ? 0.7 * a.response : -0.49), 0.02, 1);
      a.angle += dt * (0.6 + a.rpm * 2.5);
      if (balanced(a)) a.inside += dt;
      if (a.step < turns && diff >= 0) award(a, a.inside > 0.92);
      break;
    case 4:
      if (press && !a.flash && a.step < turns) {
        a.flash = 0.62;
        if (framed(a)) award(a, true);
      }
      if (a.step < turns && a.t - when(a.step) > 0.68) award(a, false);
      break;
    case 5:
      if (press && a.y === 0) a.v = 4.05 * a.response;
      a.v -= 8.6 * dt;
      a.y = Math.max(0, a.y + dt * a.v);
      if (!a.y) a.v = 0;
      a.angle += dt * 0.65;
      if (a.step < turns && diff >= 0) award(a, a.y > 0.48 / a.tolerance);
      break;
  }
  return a.t >= duration;
}
