import { emit } from './crew.js';

// The parallel line is a separate target lane. The player's automated guns
// stay on the swarm, so breaking the missile locks is an optional skill shot.
export function rival(wave, express) {
  if (![5, 8, 11].includes(wave)) return null;
  const duration = express ? 5 : wave === 5 ? 8 : 7;
  return {
    duration,
    left: duration,
    open: false,
    exit: 0,
    won: false,
    paid: 0,
    racks: [-1, 0, 1].map((lane, i) => ({ rack: true, lane, i, hp: 1, x: 0, y: 0.58 })),
  };
}
export function racks(f) {
  return f.raid?.open ? f.raid.racks.filter((e) => e.hp > 0) : [];
}
export function rob(f, hits) {
  if (!f.raid?.open || !hits.length) return;
  const raid = f.raid;
  for (const e of hits) {
    e.hp = 0;
    emit(f, 'breach', { e });
  }
  const bonus = hits.length * 5 + (hits.length === 3 ? 10 : 0);
  f.r.scrap = Math.min(99999, f.r.scrap + bonus);
  raid.paid += bonus;
  raid.won = raid.racks.every((e) => !e.hp);
  if (raid.won) {
    raid.open = false;
    emit(f, 'heist', { label: 'Train disarmed • +' + raid.paid + ' scrap' });
  }
}
export function raidStep(f, dt, harm) {
  const raid = f.raid;
  if (!raid) return;
  if (!raid.won && raid.left > 0) {
    raid.open = f.t >= 0.85;
    raid.left = Math.max(0, raid.left - dt);
    if (raid.left === 0) {
      for (const e of racks(f)) {
        const i = Math.round((e.i * (f.r.cars.length - 1)) / 2);
        harm(f, i, 8 + f.r.wave, false);
        emit(f, 'barrage', { e, i });
        e.gone = true;
      }
      raid.open = false;
    }
  } else raid.exit += dt;
  // The rival pulls alongside, keeps pace, then falls away behind us.
  const approach = Math.max(0, 1 - f.t / 0.9);
  const exit = Math.max(0, raid.exit - 0.45);
  const center = 32 * Math.cos(f.t * 0.75) - 0.4 * f.x + 475 * (approach ** 2 - exit ** 2);
  for (const e of raid.racks) e.x = center + e.lane * 65;
  if (raid.exit > 1.6) f.raid = null;
}
