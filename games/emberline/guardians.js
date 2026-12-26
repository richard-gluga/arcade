import { emit } from './crew.js';
import { district, bossPlan } from './railway.js';

export function awaken(f, boss) {
  const zone = district(f.r.wave);
  f.boss = boss;
  // A separate selectable part powers the guardian's secondary attack.
  const hp = Math.round(boss.hp * 0.21);
  Object.assign(boss, { zone, phase: 1, clock: 1.8, aim: null, y: zone === 3 ? 0.55 : 0.77, armoured: true });
  const part = { ...boss, part: true, hp, max: hp, parent: boss };
  f.foes.push(part);
  emit(f, 'boss');
  if (zone === 1) f.burst = Math.max(f.burst, 5);
  if (zone === 2) f.shield = 0;
}
export function guardian(f, e, dt, harm, width, carX) {
  if (e.part) {
    const core = e.parent;
    e.x = core.x + (core.zone === 3 ? -51 : core.zone === 0 ? 27 : 0);
    e.y = core.y + (core.zone === 1 ? 0.16 : core.zone === 2 ? -0.14 : 0.05);
    return;
  }
  const zone = e.zone;
  if (e.armoured && f.foes.some((part) => part.parent === e && part.hp <= 0)) e.armoured = false;
  if (e.phase === 1 && e.hp < e.max * 0.5) {
    e.phase = 2;
    e.clock = 0.35;
    // The second phase changes the track or leaves a job for the engineer.
    if (zone === 0 && e.armoured) f.systems[f.systems.length - 1].ice = 1;
    if (zone === 1) f.frost = 6;
    if (zone === 2) {
      f.storm = f.t;
      f.shield = 0;
    }
    if (zone === 3 && e.armoured) harm(f, f.r.cars.length - 1, 22, true);
    emit(f, 'phase');
  }
  const enraged = e.phase === 2;
  const t = e.age;
  // The bird drops to the catwalk, the queen floats, the storm fills the sky.
  const x =
    zone === 3
      ? Math.sin(t * 0.76) * width * 0.16 - f.x * 0.44
      : zone === 2
        ? Math.sin(t * 0.54) * width * 0.16
        : Math.sin(t * (zone === 0 ? 1.5 : 0.7)) * width * 0.29;
  const y = zone === 3 ? 0.54 : zone === 2 ? 0.77 : 0.63 + 0.087 * Math.sin(t * 2);
  const dive = zone === 0 && e.aim && e.aim.left < 1;
  const ram = zone === 3 && enraged && e.aim && e.aim.left < 1;
  e.x += ((dive ? e.aim.x : ram ? width * 0.3 : x) - e.x) * dt * (dive ? 6 : 3.4);
  e.y += ((dive ? 0.085 : y) - e.y) * dt * (dive ? 5 : 3);
  if (!e.aim && (e.clock -= dt) <= 0 && !f.checkpoint && !f.bolt) {
    const i = zone === 3 && enraged ? 0 : Math.floor(f.rand() * f.r.cars.length);
    e.aim = {
      i,
      x: carX(f, i),
      left: f.intro ? (enraged ? 2.5 : 3.1) : (enraged ? 1.65 : 2.15) - f.r.difficulty * 0.18,
    };
    emit(f, 'tell', { i });
  }
  if (!e.aim || (e.aim.left -= dt) > 0) return;
  const { i, x: lock } = e.aim;
  e.aim = null;
  e.clock = enraged ? 1.15 : 1.9;
  if (zone === 2 && enraged) f.storm = Math.min(f.storm, f.t + 0.5);
  if (f.guard > 0 || Math.abs(carX(f, i) - lock) > 30) {
    emit(f, 'evade');
    return;
  }
  const power = (22 + zone * 5) * (enraged ? 1.35 : 1) * (f.r.difficulty ? 1.35 : 1);
  harm(f, i, power, zone === 0 || zone === 3);
  if (zone === 1) f.systems[i].ice = 1;
  if (zone === 2) f.shield = 0;
  if (e.armoured) {
    const j = (i + 1) % f.r.cars.length;
    if (zone === 1) f.systems[j].ice = 1;
    else harm(f, j, power * 0.55, zone === 3);
    if (zone === 2) f.storm = f.t;
    if (zone === 0) f.systems[i].ice = 1;
  }
  emit(f, 'sting', { i, e });
}
export const attackName = (e) => bossPlan[e.zone][e.phase];
