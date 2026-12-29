import { plaza, rides, clamp } from './park.js';

// Coordinates refer to the paving in the 1586 × 992 painting. Intersections
// are shared between free movement, click-to-walk and guest routes.
export const friends = [
  {
    name: 'Lucie',
    role: 'Château guide',
    pos: [844, 505],
    item: [1035, 822],
    what: 'winged key',
    hint: 'My key flew off! I last heard it jingling just south of the carousel.',
    thanks: 'You found it! Now I can wind the château clock.',
  },
  {
    name: 'Marcel',
    role: 'Pastry chef',
    pos: [492, 432],
    item: [798, 888],
    what: 'macaron',
    hint: 'I lost the last pink macaron down the long tree-lined avenue. Will you help me find it?',
    thanks: 'Merci! The tower of macarons is complete.',
  },
  {
    name: 'Zoé',
    role: 'Photographer',
    pos: [1003, 599],
    item: [427, 866],
    what: 'butterfly',
    hint: 'I’m after a glimpse of a rare blue butterfly. Check the flowers below the haunted house.',
    thanks: 'What a shot! Look at those iridescent wings.',
  },
  { name: 'Rémi', role: 'Souvenir shop', pos: [736, 680] },
];
export const castle = [794, 351];
export const places = [...rides.map((r) => r.gate), ...friends.map((f) => f.pos), castle];
const nodes = [
  plaza,
  ...places,
  [607, 546],
  [540, 546],
  [541, 599],
  [629, 647],
  [960, 545],
  [1057, 550],
  [1046, 614],
  [949, 652],
  [803, 677],
  [795, 503],
  [797, 804],
  [795, 935],
  [1035, 822],
  [427, 866],
  [1130, 891],
  [365, 927],
  [519, 476],
  [1094, 415],
  [453, 403],
  [788, 426],
  [1156, 320],
  [520, 685],
  [989, 707],
  [723, 520],
  [877, 520],
  [551, 304],
];
const roads = [
  [0, 12, 13, 3, 28, 8, 30, 1, 37],
  [13, 14, 15, 0, 16, 17, 4, 29, 2, 32],
  [17, 18, 9, 19, 0, 20, 22, 23],
  [20, 10, 15, 14, 33, 5, 25, 27],
  [19, 34, 6, 24, 26],
  [0, 21, 31, 11],
  [21, 7, 36, 16, 9],
  [12, 35, 21],
  [35, 0, 36],
  [19, 20, 15],
  [8, 3],
  [4, 17],
  [5, 27],
  [6, 26],
  [9, 34],
  [15, 33],
  [16, 18],
];
const edges = roads.flatMap((row) => row.slice(1).map((b, i) => [row[i], b]));
export const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const mix = (a, b, u) => a.map((x, i) => x + (b[i] - x) * u);
function nearest(p) {
  let best = { d: Infinity };
  for (const [i, j] of edges) {
    const a = nodes[i],
      b = nodes[j],
      dx = b[0] - a[0],
      dy = b[1] - a[1];
    const t = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy));
    const q = mix(a, b, t),
      d = distance(p, q);
    if (d < best.d) best = { i, j, d, q };
  }
  return best;
}
export function move(p, x, y) {
  const dest = [p[0] + x, p[1] + y],
    { q, d } = nearest(dest);
  const radius = dest[1] > 500 && distance(plaza, dest) < 172 ? 51 : 28;
  return d <= radius ? dest : mix(q, dest, radius / d);
}
// Connect arbitrary points to either end of the road they are on.
export function route(from, to) {
  const a = nearest(from),
    b = nearest(to);
  if (distance(from, b.q) < 2) return [];
  if (a.i === b.i && a.j === b.j) return [b.q];
  const cost = nodes.map(() => Infinity),
    prev = [],
    todo = new Set(nodes.keys());
  for (const i of [a.i, a.j]) cost[i] = distance(from, nodes[i]);
  while (todo.size) {
    let n;
    for (const i of todo) if (n === undefined || cost[i] < cost[n]) n = i;
    todo.delete(n);
    for (const [i, j] of edges) {
      if (i !== n && j !== n) continue;
      const k = i === n ? j : i,
        d = cost[n] + distance(nodes[k], nodes[n]);
      if (d >= cost[k]) continue;
      cost[k] = d;
      prev[k] = n;
    }
  }
  let n = cost[b.i] + distance(nodes[b.i], b.q) < cost[b.j] + distance(nodes[b.j], b.q) ? b.i : b.j;
  const path = [b.q];
  while (n !== undefined) {
    if (distance(nodes[n], path[0]) > 1) path.unshift(nodes[n]);
    n = prev[n];
  }
  return path;
}
export function guest(i, t) {
  const [a, b] = edges[[0, 3, 8, 9, 12, 20, 21, 26, 29, 32, 35, 38][i]];
  const u = Math.sin(t * (0.37 + (i % 4) * 0.062) + i * 5);
  return [
    ...mix(nodes[a], nodes[b], 0.5 + 0.49 * u),
    (nodes[a][0] < nodes[b][0] ? 1 : -1) * Math.sign(Math.cos(t * (0.37 + (i % 4) * 0.062) + i * 5)),
  ];
}
