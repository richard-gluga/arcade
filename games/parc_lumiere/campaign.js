import { clamp, rides } from './park.js';

export const intensities = [
  { name: 'Gentle', speed: 0.84, aim: 1.22, drain: 0.74, spin: 0.55, bonus: 0 },
  { name: 'Thrilling', speed: 1, aim: 1, drain: 1, spin: 1, bonus: 2 },
  { name: 'Extreme', speed: 1.22, aim: 0.82, drain: 1.32, spin: 1.45, bonus: 5 },
];
export const history = () => ({
  practice: [0, 0, 0, 0, 0, 0],
  thrills: 0,
  secrets: 0,
  gold: false,
  crowned: false,
  celebrated: false,
  adrenaline: 0,
  scores: [0, 0, 0, 0, 0, 0],
  shows: 0,
  todayEvents: 0,
  huntWins: 0,
  tricks: 0,
  passage: false,
  tracks: 0,
  special: 0,
  endings: 0,
  parades: 0,
  treats: 0,
});
export const bits = (n) => n.toString(2).split('1').length - 1;
export function achievements(s) {
  return [
    {
      badge: 12,
      title: 'Peak performer',
      n: Math.min(3, bits(s.thrills)),
      goal: 3,
      task: 'Stamp three different rides on Thrilling or Extreme.',
      reward: 'Aurora Run · special coaster track',
    },
    {
      badge: 8,
      title: 'Secret gardens',
      n: bits(s.secrets),
      goal: 5,
      task: 'Find five hidden sun seals on foot.',
      reward: 'Cloud Regatta · balloon voyage',
    },
    {
      badge: 15,
      title: 'Golden guest',
      n: s.best.filter((x) => x === 3).length,
      goal: 6,
      task: 'Earn three stars on all six rides.',
      reward: 'Golden visitor outfit',
    },
    {
      badge: 13,
      title: 'Friends of Paris',
      n: s.errands.filter((x) => x === 3).length,
      goal: 3,
      task: 'Finish Lucie, Marcel and Zoé’s stories.',
      reward: 'The Midnight Clock · night adventure',
    },
  ];
}
export const unlocked = (s, i) => {
  const b = achievements(s)[i];
  return b.n === b.goal;
};
export const discoveries = [
  {
    name: 'The clockmaker’s balcony',
    point: [788, 426],
    hint: 'Look along the château bridge.',
    story:
      'Behind the stone railing a little clock ticks backwards. A sun seal fits snugly beneath its hands.',
  },
  {
    name: 'Whistle Rock',
    point: [551, 304],
    hint: 'Follow the mine path past the train.',
    story: 'A hollow in the rock sings when the train passes. Something gold rolls out into the light.',
  },
  {
    name: 'The stargazer’s dome',
    point: [1156, 320],
    hint: 'Walk beyond the rocket launch pad.',
    story:
      'The tiny telescope is trained on a sun, even at night. The seal is hiding under the eyepiece.',
  },
  {
    name: 'Rosewood steps',
    point: [520, 685],
    hint: 'Check the path north of Moonlit Manor.',
    story: 'A loose step opens a velvet-lined box. A note reads “For the next sky captain.”',
  },
  {
    name: 'The bandstand',
    point: [797, 804],
    hint: 'Walk down the central avenue.',
    story: 'An old brass drum doubles as a compass. Lift its lid and a golden sun shines back.',
  },
];
export const venues = [
  { name: 'Café du Parc', point: [1130, 891], sprite: 14 },
  { name: 'Carnival arcade', point: [365, 927], sprite: 4 },
  { name: 'Royal Theatre', point: [959, 545], sprite: 0 },
  { name: 'Balloon dock', point: [1094, 415], sprite: 8 },
];
export const stormStart = (s) => (s.day % 3 === 1 ? 12 : s.day % 3 === 2 ? 7 : 16);
export const raining = (s) => s.time >= stormStart(s) && s.time < stormStart(s) + 3;
export function queue(s, id) {
  if (raining(s) && (id === 0 || id === 5)) return -1;
  if (s.time === 0 || (raining(s) && id === 2)) return 0;
  const wave = (s.day * 5 + s.time * 3 + id * 7 + Math.floor(s.time / 3)) % 11;
  return wave < 6 ? 0 : wave < 10 ? 1 : 2;
}
export function nextOpen(s, id) {
  return queue(s, id) < 0 ? stormStart(s) + 3 : s.time;
}
export const timeAt = (n) => String(9 + Math.floor(n / 2)).padStart(2, '0') + (n % 2 ? ':30' : ':00');
export const atm = (s) =>
  raining(s)
    ? 'Rainstorm'
    : s.time >= 19
      ? 'Lantern night'
      : s.time >= 14
        ? 'Sunset'
        : ['Sunny', 'Petal breeze', 'Clear skies', 'Golden leaves'][(s.day - 1) % 4];
export function plan(s) {
  const offset = (s.day - 1) % 3;
  return [
    { id: 3, name: 'Swan parade', at: 4 + offset * 2, span: 3, badge: 2 },
    { id: 2, name: 'Hats off!', at: 10 + offset, span: 4, badge: 7 },
    { id: 6, name: 'Treasure dash', at: 15 + offset, span: 4, badge: 12 },
    { id: 5, name: 'The Midnight Clock', at: 20, span: 4, badge: 13 },
  ];
}
// Time moves only on confirmed activities. Shows can be booked ahead.
export function booking(s, event) {
  const at = Math.max(s.time, event.at);
  if (s.todayEvents & (1 << event.id)) return 'Finished today';
  if (at >= event.at + event.span) return 'Back tomorrow';
  if (event.id === 5 && !unlocked(s, 3)) return 'Complete the three guest stories';
  return '';
}
export const visitorMood = (s, i) =>
  s.dizzy >= 55
    ? 'dizzy'
    : s.stamina < 22
      ? 'tired'
      : i >= 0 && s.courage + 6 * s.practice[i] < rides[i].nerve
        ? 'nervous'
        : s.adrenaline
          ? 'excited'
          : 'calm';
export const adventureDone = (s) =>
  s.scores[5] >= 3 && s.showBest >= 7 && s.scores[4] >= 7 && !!(s.tracks & 4) && s.crowned;
export const finales = [
  {
    name: 'Rose garden',
    colors: ['#ffb829', '#fa5080', '#25b5ff', '#82ff99'],
    description: 'Roses bloom over the towers.',
  },
  {
    name: 'Carnival of swans',
    colors: ['#fff4ca', '#ffa1d2', '#afffbb', '#faaaa1'],
    description: 'The parade returns for a last dance.',
  },
  {
    name: 'Northern lights',
    colors: ['#8fffe1', '#82aaff', '#eb9dff', '#53ff80'],
    description: 'A ribbon of light winds over Paris.',
  },
  {
    name: 'Midnight coronation',
    colors: ['#ffbd39', '#fff1a9', '#cf99ff', '#ffffff'],
    description: 'All twelve bells ring in a new festival.',
  },
];
export const ending = (s) =>
  s.todayEvents & 32 ? 3 : bits(s.today) >= 4 || s.todayEvents & 16 ? 2 : s.todayEvents & 12 ? 1 : 0;
export const bonusFor = (s, id, level) => intensities[level].bonus + (s.adrenaline ? 1 : 0);
export function advance(s, slots) {
  if (slots < 0 || s.time + slots > 24) return false;
  s.time += slots;
  s.adrenaline = Math.max(0, s.adrenaline - slots);
  return true;
}
export function gainSeal(s, i) {
  if (!discoveries[i] || s.secrets & (1 << i)) return false;
  s.secrets |= 1 << i;
  s.tickets += 2;
  return true;
}
export function shortcut(s, id, skip) {
  const delay = queue(s, id);
  if (delay < 0 || (skip && (delay === 0 || s.tickets < 2))) return null;
  const wait = skip ? 0 : delay;
  if (s.time + wait + 2 > 24) return null;
  return { wait, price: skip ? 2 : 0 };
}
export function dinner(s) {
  if (s.tickets < 3 || s.time >= 24) return false;
  advance(s, 1);
  s.treats++;
  s.tickets -= 3;
  s.stamina = clamp(s.stamina + 55, 0, 100);
  s.dizzy = Math.max(0, s.dizzy - 40);
  return true;
}
