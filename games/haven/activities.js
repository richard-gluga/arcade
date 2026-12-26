import { items, roofPlant, planting } from './catalogue.js';
import { locateY } from './design.js';
import { dimensions } from './snapping.js';
import { rad, local, distance } from './walkmap.js';

const pi = Math.PI;
export const angleTo = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
export const actionText = {
  shelter: 'Sheltering indoors',
  doze: 'Dozing',
  tv: 'Watching TV',
  film: 'Watching a film',
  swim: 'Swimming laps',
  spa: 'Enjoying the hot tub',
  sit: 'Taking a break',
  read: 'Reading',
  cook: 'Cooking',
  snack: 'Having a snack',
  coffee: 'Having coffee',
  wash: 'Washing up',
  sleep: 'Sleeping',
  music: 'Playing piano',
  paint: 'Painting',
  work: 'Working',
  garden: 'Watering plants',
  look: 'Watching fish',
  dance: 'Dancing',
  run: 'Using the treadmill',
  stretch: 'Stretching',
  weights: 'Lifting weights',
  stargaze: 'Stargazing',
  sniff: 'Sniffing around',
  nap: 'Napping',
  play: 'Playing',
  groom: 'Grooming',
  walk: 'Exploring',
  rest: 'Taking it easy',
  feed: 'Feeding',
  treat: 'Having a treat from',
  chat: 'Chatting with',
  pet: 'Petting',
  cuddle: 'Getting a pat from',
  greet: 'Greeting',
  chase: 'Playing with',
  follow: 'Following',
  fish: 'Watching the pond',
  game: 'Playing arcade games',
  billiards: 'Playing pool',
  bowl: 'Bowling',
  tennis: 'Practising tennis',
};
export const favourites = [
  [],
  ['tv', 'film', 'game'],
  ['run', 'weights', 'swim', 'stretch', 'tennis', 'bowl', 'billiards'],
  ['cook', 'wash', 'coffee', 'snack'],
  ['read', 'sleep'],
  ['garden', 'fish'],
  ['chat', 'dance'],
  ['music', 'dance'],
  ['pet', 'look'],
  ['paint', 'stargaze', 'work'],
];
export const petFavourites = [
  ['sniff', 'look', 'fish'],
  ['chase', 'play', 'follow'],
  ['cuddle', 'follow'],
  ['nap', 'rest'],
  ['groom', 'sniff'],
];
export function activities(plot, map) {
  const seats = [],
    screens = [],
    tables = [],
    jobs = [];
  for (const [id, p] of plot.items.entries()) {
    if (roofPlant(p)) continue;
    const { i } = p,
      { type } = items[i],
      r = p.r * rad,
      y = locateY(plot, p);
    const at = (x, z, h) => ({ ...local(p, x, z), y: y + (h * p.h) / 100 });
    function add(kind, x, z, extra = {}) {
      const job = { kind, id, slot: String(id), point: local(p, x, z), yaw: r + pi, ...extra };
      jobs.push(job);
      return job;
    }
    if (i === 144) screens.push({ id, p, point: local(p), yaw: r });
    if ([65, 66, 67, 92, 96, 246, 2355].includes(i) || [6, 21, 38].includes(type)) tables.push(local(p));
    if (
      (i >= 48 && i < 64) ||
      [244, 245, 249, 2356, 2359].includes(i) ||
      type <= 5 ||
      [36, 37].includes(type)
    ) {
      const big = i < 56 || i === 245 || i === 2356 || type <= 2 || type === 36;
      const h = i === 58 ? 0.74 : i >= 48 && i <= 55 ? 0.61 : i === 2356 || i === 2359 ? 0.58 : 0.48;
      const count = [48, 50, 51, 52, 54, 59, 244, 2356].includes(i) || [0, 5].includes(type) ? 2 : 1;
      for (let k = 0; k < count; k++) {
        const x = count === 1 ? 0 : (k ? 1 : -1) * 0.346;
        seats.push({
          id,
          slot: id + '-' + k,
          point: local(p, x, big ? 0.79 : 0.57),
          target: at(x, big ? 0.108 : 0.026, h),
          yaw: r,
          sit: true,
          range: 0.68,
        });
      }
    }
    if ([80, 81, 82, 83, 85, 87, 2362].includes(i) || [18, 19].includes(type)) {
      const d = dimensions(i);
      const target = at(0, 0.06, i === 2362 ? 0.94 : 0.7);
      for (const side of [-1, 1])
        add('sleep', side * (d.w + 0.32), 0.26, { target, yaw: r, range: 0.48, lying: true });
    }
    if ([229, 273].includes(i)) {
      const infinity = i === 273,
        along = infinity ? 2.5 : 3,
        wide = infinity ? 1.5 : 2;
      for (const sign of [-1, 1]) {
        const lane = wide * 0.45 * sign;
        const q = (x, z, h) => (infinity ? at(z, x, h) : at(x, z, h));
        const start = q(lane, along + 0.53, 0),
          target = q(lane, along - 0.83, infinity ? 0.31 : 0.075),
          far = q(lane, -along + 0.83, infinity ? 0.31 : 0.075);
        jobs.push({
          kind: 'swim',
          id,
          slot: id + '-' + sign,
          point: start,
          target,
          far,
          yaw: angleTo(target, far),
          range: 0.85,
        });
      }
    }
    if ([235, 2361, 2327].includes(i)) {
      const x = i === 2327 ? 1.53 : 0,
        z = i === 2327 ? -1.21 : 0;
      add('spa', x, z + 1.66, { target: at(x, z, i === 235 ? 0.84 : i === 2327 ? 0.76 : 0.66), yaw: r });
    }
    if (i === 159) add('nap', 0, 0.73, { animal: true, target: at(0, 0, 0.175), yaw: r });
    if ([146, 2363].includes(i)) add('look', 0, 1.19, { both: true });
    if ([228, 232, 275].includes(i)) add('fish', 0, i === 232 ? 1.35 : 2.18, { both: true, outside: true });
    if ([90, 276, 277, 251].includes(i)) add('cook', 0, 0.76);
    if ([89, 104].includes(i) || type === 22) add('wash', 0, 0.76);
    if ([99, 2355, 2328].includes(i)) add('coffee', 0, i === 2328 ? 1.59 : 0.83);
    if ([108, 2358].includes(i))
      add('music', 0, i === 108 ? 0.73 : 1.35, i === 2358 ? { target: at(0, 1.37, 0.56), sit: true } : {});
    if (i === 109) add('paint', 0, 0.94);
    if ([69, 110, 145].includes(i) || type === 8) add('work', 0, 0.89);
    if (i === 2367) add('stargaze', 0, 1.02, { outside: true });
    if ([143, 312, 2353, 2357].includes(i)) add('dance', 0, 1.24);
    if ([2324, 2352].includes(i))
      for (const x of [-0.83, 0.83]) add('dance', x, i === 2324 ? 1 : 0, { slot: id + '-' + x, yaw: r });
    if (i === 2326)
      for (const x of [-0.624, 0.624])
        add('film', x, 3.26, { target: at(x, 2.37, 1.07), sit: true, slot: id + '-' + x });
    if (i === 2366) add('game', 0, 1.01);
    if (i === 2321) add('bowl', 0, 5.96);
    if ([2329, 2365].includes(i)) add('billiards', 0, i === 2329 ? 2.11 : 1.25);
    if (i === 2323)
      for (const sign of [-1, 1])
        add('tennis', 0, sign * 8, { slot: id + '-' + sign, yaw: sign > 0 ? r + pi : r, outside: true });
    if (i === 2322 || i === 2336) {
      const x = i === 2322 ? -3 : 0,
        z = i === 2322 ? -1.21 : 0;
      add('run', x, z + 1.41, { target: at(x, z, i === 2322 ? 0.365 : 0.265) });
    }
    if (i === 2322 || i === 2343)
      add('stretch', i === 2322 ? 2.14 : 0, i === 2322 ? 1.52 : 0, { slot: id + '-mat' });
    if (i === 2338) add('weights', 0, 1.04);
    if (planting(i) && ![154, 192, 193, 194, 199, 206, 207].includes(i)) {
      const outside = !map.indoor[map.toCell(local(p))];
      add('garden', 0, 0.895, { outside });
      add('sniff', 0, 0.605, { animal: true, outside });
    }
    if ([160, 161, 164, 167, 168, 148, 149, 150, 151, 152, 153, 156, 253].includes(i))
      add('sniff', 0.52, 0.47, { animal: true });
  }
  for (const seat of seats) {
    const a = seat.target;
    jobs.push({ ...seat, kind: 'sit' }, { ...seat, kind: 'read' });
    if (tables.some((b) => distance(a, b) < 1.64 && map.clear(a, b))) jobs.push({ ...seat, kind: 'snack' });
  }
  for (const screen of screens) {
    const b = screen.point;
    const front = local(screen.p, 0, 2.08);
    jobs.push({
      kind: 'tv',
      id: screen.id,
      slot: String(screen.id),
      yaw: screen.yaw + pi,
      point: front,
      screen: screen.id,
    });
    for (const seat of seats) {
      const a = seat.target,
        d = distance(a, b),
        yaw = angleTo(a, b);
      if (
        d > 0.92 &&
        d < 6.8 &&
        Math.cos(yaw - seat.yaw) > 0.42 &&
        Math.cos(yaw - screen.yaw) < -0.44 &&
        map.clear(a, b)
      )
        jobs.push({ ...seat, yaw, kind: 'tv', screen: screen.id });
    }
  }
  return jobs;
}
