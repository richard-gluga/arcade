import { routeId, routes, connections, tools, trades, speedName } from './railway.js';

export const crewState = (s, r) => ({
  trade: s.trade,
  tier: s.training[s.trade],
  steam: 65,
  skill: 0,
  tool: 0,
  drone: 0,
  droneClock: 0,
  soaked: 0,
  turbo: 0,
  brake: 0,
  frost: 0,
  velocity: 0,
  links: connections(r.cars),
  branch: routeId(r),
  earned: 0,
  passengers: 0,
  paidStop: false,
  checkpoint: null,
  signalEnded: -Infinity,
  leak: null,
  boss: null,
});
export const systemState = () => ({ ice: 0, armour: 0, repair: 0 });
export const carIndex = (f) => Math.round(f.person);
export const emit = (f, type, args = {}) => f.events.push({ type, ...args });
export const refill = (f, n) => (f.steam = Math.min(100, f.steam + n));
export const live = (f, i) => f.r.cars[i]?.hp > 0 && f.systems[i].ice <= 0 && f.leak?.i !== i;
export function linked(f, i, id) {
  return (f.links[i] === id && live(f, i + 1)) || (f.links[i - 1] === id && live(f, i - 1));
}
export function mend(f, i, n) {
  const c = f.r.cars[i],
    sys = f.systems[i];
  const value = Math.min(sys.max - c.hp, n);
  c.hp += value;
  // Accumulate fractional work until the wave settles.
  f.r.report.repaired = Math.min(1000000, f.r.report.repaired + value);
  if (value > 0) sys.repair = 0.38;
  return n - value;
}
export function extinguish(f, i) {
  const sys = f.systems[i];
  if (!sys.heat) return;
  sys.heat = 0;
  f.r.rescues = Math.min(9999, f.r.rescues + 1);
  refill(f, 12);
  emit(f, 'doused', { i });
}
function seal(f) {
  const { i } = f.leak;
  f.leak = null;
  refill(f, 30);
  f.r.scrap = Math.min(99999, f.r.scrap + 10);
  emit(f, 'seal', { i });
}
export function useSkill(f) {
  if (f.end || f.skill > 0 || f.steam < 30 || f.walk) return false;
  const i = carIndex(f),
    level = f.tier;
  f.steam -= 30;
  f.skill = 11;
  switch (f.trade) {
    case 0:
      mend(f, i, level >= 1 ? 90 : 60);
      if (f.leak?.i === i) seal(f);
      if (level >= 2) f.systems[i].armour = 7;
      if (level >= 3) for (const j of [i - 1, i + 1]) if (f.systems[j]) mend(f, j, 36);
      break;
    case 1:
      f.soaked = level >= 1 ? 7 : 4;
      f.systems.forEach((sys, j) => {
        if (level >= 3 && sys.heat) mend(f, j, 30);
        if (level >= 2) sys.ice = 0;
        extinguish(f, j);
      });
      break;
    case 2:
      f.drone = level >= 1 ? 9 : 6;
      f.droneClock = 0;
      break;
    case 3:
      f.turbo = level >= 1 ? 6 : 4;
      f.brake = level >= 3 ? 6 : 2;
      if (level >= 2) f.burst = 0;
      f.gear = -1;
  }
  emit(f, 'skill', { i, label: trades[f.trade][1] });
  return true;
}
export function power(f) {
  const i = carIndex(f),
    c = f.r.cars[i];
  if (f.end || f.tool > 0 || f.steam < 40 || f.walk || !live(f, i)) return false;
  if ([1, 2, 3, 6, 8].includes(c.type) && !f.foes.length) return false;
  f.steam -= 40;
  f.tool = 9;
  if (!c.type) f.turbo = 5;
  if (c.type === 4) {
    f.shield = Math.min(100, f.shield + 65);
    f.guard = 3;
  }
  if (c.type === 5) f.systems.forEach((_, j) => mend(f, j, 40));
  if (c.type === 7) {
    f.r.scrap = Math.min(99999, f.r.scrap + 16);
    emit(f, 'forge', { i });
  }
  const hits = c.type === 8 ? [f.foes.reduce((a, b) => (a.hp > b.hp ? a : b))] : f.foes;
  if ([1, 2, 3, 6, 8].includes(c.type)) {
    for (const e of hits) {
      if (c.type === 2) e.frozen = 5;
      if (c.type === 6) e.burn = 6;
      e.hp -= c.type === 8 ? 280 : c.type === 3 ? 100 : c.type === 1 ? 65 : 0;
      e.flash = 0.2;
    }
    emit(f, 'shot', { i, kind: c.type, hits: [...hits], special: true });
  }
  emit(f, 'skill', { i, label: tools[c.type][0] });
  return true;
}
export function service(f, i, amount) {
  const sys = f.systems[i],
    c = f.r.cars[i];
  if (sys.heat > 0) {
    f.work = 'Dousing';
    if (sys.heat <= amount * 0.92) extinguish(f, i);
    else sys.heat -= amount * 0.92;
  } else if (sys.ice > 0) {
    f.work = 'Thawing';
    sys.ice = Math.max(0, sys.ice - amount);
    if (!sys.ice) emit(f, 'fixed', { i });
  } else if (f.leak?.i === i) {
    f.work = 'Sealing';
    f.leak.work += amount;
    if (f.leak.work >= 1) seal(f);
  } else if (c.hp < sys.max) {
    f.work = 'Repairing';
    mend(f, i, amount * 26);
    if (c.hp === sys.max) emit(f, 'fixed', { i });
  } else f.work = 'Boosting';
}
export function progress(f) {
  const i = carIndex(f),
    sys = f.systems[i];
  if (f.work === 'Dousing') return 1 - sys.heat;
  if (f.work === 'Thawing') return 1 - sys.ice;
  if (f.work === 'Sealing') return f.leak?.work ?? 1;
  if (f.work === 'Repairing') return f.r.cars[i].hp / sys.max;
  return null;
}
export function journey(f, dt, harm) {
  for (const k of ['skill', 'tool', 'drone', 'soaked', 'turbo', 'brake', 'frost'])
    f[k] = Math.max(0, f[k] - dt);
  for (const sys of f.systems) {
    sys.armour = Math.max(0, sys.armour - dt);
    sys.repair = Math.max(0, sys.repair - dt);
  }
  // Actual wheel speed, including braking lag, decides whether a signal is met.
  const inertia = f.brake > 0 ? 20 : f.frost > 0 || (f.checkpoint && f.branch === 2) ? 1.04 : 1.72;
  f.velocity += Math.max(-inertia * dt, Math.min(inertia * dt, f.gear - f.velocity));
  f.x = 49 * f.velocity;
  refill(f, dt * (f.leak ? 0 : 3.6 + f.velocity * 1.3));
  if (f.drone > 0 && (f.droneClock -= dt) <= 0) {
    f.droneClock = 0.55;
    const i = f.r.cars.reduce(
      (a, c, j) => (c.hp / f.systems[j].max < f.r.cars[a].hp / f.systems[a].max ? j : a),
      0,
    );
    mend(f, i, f.tier >= 2 ? 14 : 7);
    if (f.foes.length) {
      f.foes[0].hp -= f.tier === 3 ? 40 : 20;
      emit(f, 'shot', { i: carIndex(f), kind: 2, hits: [f.foes[0]], drone: true });
    }
  }
  if (f.t >= f.signAt && !f.bolt) {
    f.signAt = Infinity;
    const duration = f.intro?.signalTime ?? 3.6;
    f.checkpoint = { duration, left: duration, steady: 0, target: routes[f.branch][2] };
    emit(f, 'signal');
  }
  if (f.checkpoint) f.checkpoint.steady = onTarget(f) ? f.checkpoint.steady + dt : 0;
  if (f.checkpoint && (f.checkpoint.left -= dt) <= 0) {
    const good = f.checkpoint.steady >= 0.8,
      id = f.branch;
    f.checkpoint = null;
    f.signalEnded = f.t;
    f.storm = Math.max(f.t + 1, f.storm);
    if (good) {
      f.paidStop = true;
      f.r.report.stops = Math.min(48, f.r.report.stops + 1);
      f.earned = [0, 1, 0, 0, 0, 1, 0, 2][id];
      f.passengers = [0, 0, 0, 8, 0, 0, 12, 0][id];
      f.r.report.passengers = Math.min(999, f.r.report.passengers + f.passengers);
      f.r.scrap = Math.min(99999, f.r.scrap + [26, 0, 0, 32, 32, 0, 48, 0][id]);
      if (id === 2) f.shield = Math.min(100, f.shield + 38);
      refill(f, 25);
    } else {
      harm(f, 0, 18 + f.r.wave, true);
      if (id === 2) f.systems[1].ice = 1;
      if (id === 1 || id === 7) harm(f, f.r.cars.length - 1, 20, true);
    }
    emit(f, 'stop', { good, label: good ? routes[id][3] : 'Missed signal • engine hit' });
  }
  // A pressure leak disables one car until serviced. Neglect also harms the boiler.
  if (f.t >= f.leakAt && !f.leak) {
    const i = 1 + Math.floor(f.rand() * (f.r.cars.length - 1));
    f.leak = { i, left: f.intro?.leakTime ?? 8, work: 0 };
    f.leakAt = f.intro ? Infinity : f.t + (f.r.wave <= 3 ? 18 : 13);
    emit(f, 'leak', { i });
  }
  if (f.leak && (f.leak.left -= dt) <= 0) {
    const { i } = f.leak;
    f.leak = null;
    harm(f, i, 32, true);
    harm(f, 0, 26 + f.r.wave * 2, true);
    emit(f, 'rupture', { i });
  }
}
export const onTarget = (f) => Math.abs(f.velocity - f.checkpoint.target) < 0.2;
export const signText = (f) =>
  routes[f.branch][1] + ' • ' + speedName(f.checkpoint.target) + ' · ' + f.checkpoint.left.toFixed(1) + 's';
