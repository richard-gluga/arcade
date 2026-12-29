import { distance } from './promenade.js';
import { discoveries } from './campaign.js';
export function performer(s, t) {
  const period = Math.min(2, Math.floor(s.time / 8));
  const n = (s.day + period) % 3;
  const i = [3, 0, 1][n];
  const side = (s.day + period) % 2 ? -1 : 1;
  const x = 795 + side * (101 + 61 * Math.sin(t * 0.64));
  return {
    i,
    period,
    point: [x, 593 + 42 * Math.cos(t * 0.64)],
    available: !(s.special & (1 << period)),
    name: ['Pip the juggler', 'Colette the magician', 'Bastien the drummer'][n],
    kind: n,
  };
}
export function surprise(s, t) {
  const f = performer(s, t);
  if (!f.available) return;
  s.special |= 1 << f.period;
  s.tricks++;
  if (f.kind === 0) {
    s.tickets += 2;
    return 'Pip tosses you two tickets. “A little luck for the midway!”';
  }
  if (f.kind === 1) {
    s.dizzy = Math.max(0, s.dizzy - 25);
    return 'Colette plucks a dizzy spell from your ear. Dizziness drops by 25.';
  }
  s.adrenaline = 5;
  return 'Bastien gives you the drumsticks. The crowd joins in! Adrenaline for the next 150 park minutes.';
}
export const trailStops = [
  { point: [788, 426], clue: 'Château bridge' },
  { point: [519, 476], clue: 'Pirate jetty' },
  { point: [1035, 752], clue: 'Carousel gate' },
  { point: [455, 828], clue: 'Manor steps' },
  { point: [1096, 498], clue: 'Teacup garden' },
  { point: [795, 873], clue: 'Grand avenue' },
];
export function makeHunt(s) {
  return {
    left: 42,
    index: 0,
    targets: Array.from({ length: 4 }, (_, j) => trailStops[(s.day + j * 5) % 6]),
  };
}
export function trailFrame(hunt, dt, pos) {
  hunt.left = Math.max(0, hunt.left - dt);
  if (hunt.left && distance(pos, hunt.targets[hunt.index].point) < 48) hunt.index++;
  return !hunt.left || hunt.index === hunt.targets.length;
}
export function trailPrize(s, hunt) {
  if (hunt.index !== 4 || s.todayEvents & 64) return false;
  s.todayEvents |= 64;
  s.huntWins++;
  s.tickets += 7;
  return true;
}
export function findHidden(s, pos) {
  return discoveries.findIndex((d, i) => !(s.secrets & (1 << i)) && distance(pos, d.point) < 38);
}
