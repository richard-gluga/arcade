import { rides, clamp } from './park.js';

export const fresh = () => ({
  version: 2,
  stamina: 100,
  courage: 45,
  dizzy: 0,
  mute: false,
  best: [0, 0, 0, 0, 0, 0],
  day: 1,
  time: 0,
  tickets: 0,
  errands: [0, 0, 0],
  owned: [false, false, false, false],
  charm: -1,
  featured: false,
  today: 0,
  attempts: 0,
  record: 0,
  showBest: 0,
  festival: 0,
});
const integer = (n, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(n) && n >= 0 && n <= max;
const list = (a, len, check) => Array.isArray(a) && a.length === len && a.every(check);
export function valid(s) {
  if (
    !s ||
    typeof s.mute !== 'boolean' ||
    ![s.stamina, s.courage, s.dizzy].every((n) => integer(n, 100)) ||
    !list(s.best, 6, (n) => integer(n, 3))
  )
    return false;
  if (s.version === 1) return true;
  return (
    s.version === 2 &&
    integer(s.day) &&
    s.day > 0 &&
    integer(s.time, 24) &&
    integer(s.tickets) &&
    list(s.errands, 3, (n) => integer(n, 3)) &&
    list(s.owned, 4, (v) => typeof v === 'boolean') &&
    (s.charm === -1 || (integer(s.charm, 3) && s.owned[s.charm])) &&
    typeof s.featured === 'boolean' &&
    integer(s.today, 63) &&
    integer(s.attempts) &&
    integer(s.record, 14) &&
    integer(s.showBest, 10) &&
    integer(s.festival)
  );
}
export function loadVisit(s) {
  if (!valid(s)) return fresh();
  if (s.version === 2) return s;
  // Keep the whole previous pass, including stamps earned on the original routes.
  const { stamina, courage, dizzy, mute, best } = s;
  return { ...fresh(), stamina, courage, dizzy, mute, best };
}
export const bounded = (n) => clamp(Math.round(n), 0, 100);
export const timeText = (s) =>
  String(9 + Math.floor(s.time / 2)).padStart(2, '0') + (s.time % 2 ? ':30' : ':00');
export const feature = (s) => [5, 0, 2, 4, 1, 3][(s.day - 1) % 6];
export const weather = (s) => ['Sunny', 'Petal breeze', 'Sun showers', 'Golden leaves'][(s.day - 1) % 4];
export const dayCount = (s) => s.today.toString(2).split('1').length - 1;
export function tomorrow(s) {
  s.day++;
  s.time = 0;
  s.stamina = 100;
  s.dizzy = 0;
  s.featured = false;
  s.today = 0;
  s.courage = Math.max(45, Math.round(s.courage * 0.8));
}
export const goods = [
  { name: 'Snow globe', price: 6, detail: 'Gain 8 less dizziness per ride' },
  { name: 'Lucky bear', price: 5, detail: 'Ride with 25 extra courage' },
  { name: 'Pocket tower', price: 8, detail: 'Save 6 stamina per ride' },
  { name: 'Swan music box', price: 10, detail: 'Earn 1 extra ticket per stamp' },
];
export function equip(s, i) {
  if (!goods[i]) return false;
  if (!s.owned[i]) {
    if (s.tickets < goods[i].price) return false;
    s.tickets -= goods[i].price;
    s.owned[i] = true;
  }
  s.charm = s.charm === i ? -1 : i;
  return true;
}
export function errand(s, i, step) {
  if (s.errands[i] !== step || step >= 3) return false;
  s.errands[i]++;
  if (step === 2) {
    s.tickets += 3;
    s.courage = bounded(s.courage + 8);
  }
  return true;
}
export const flavors = [
  {
    title: 'Garden picnic',
    effect: '+70 stamina · −25 dizzy',
    stamina: 70,
    dizzy: -25,
    courage: 0,
    time: 4,
  },
  {
    title: 'Iced lemonade',
    effect: 'Clear dizziness · +15 stamina',
    stamina: 15,
    dizzy: -100,
    courage: 0,
    time: 2,
  },
  {
    title: 'A quiet moment',
    effect: '+25 courage · +5 stamina · −10 dizzy',
    stamina: 5,
    dizzy: -10,
    courage: 25,
    time: 1,
  },
];
export function rest(s, i) {
  const f = flavors[i];
  if (!f || s.time + f.time > 24) return false;
  for (const key of ['stamina', 'dizzy', 'courage']) s[key] = bounded(s[key] + f[key]);
  s.time += f.time;
  return true;
}
export const cost = (s, id) => rides[id].cost - (s.charm === 2 ? 6 : 0);
export const spin = (s, id) => Math.max(0, rides[id].spin - (s.charm === 0 ? 8 : 0));
export const courage = (s) => s.courage + (s.charm === 1 ? 25 : 0);
export const canRide = (s, id) => s.time <= 21 && s.stamina >= cost(s, id) && s.dizzy < 80;
export function condition(s, id) {
  if (s.time > 21) return 'Boarding closed for today';
  if (s.stamina < cost(s, id)) return 'Rest before boarding';
  if (s.dizzy >= 80) return 'Too dizzy to board';
  if (s.dizzy >= 45) return 'Dizzy · Extra sway';
  if (courage(s) < rides[id].nerve) return 'Nervous · Tighter timing';
  if (s.stamina < 45) return 'Tired · Slower controls';
  return 'Ready to ride';
}
