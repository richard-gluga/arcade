import { worldLimit } from './contract.js';
export const radius = (site) => (site ? 18 : worldLimit);
export function random(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
export const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const district = (x, y) =>
  y < -88
    ? 'Polar ice shelf'
    : x < -76
      ? 'Kepler highlands'
      : y > 80
        ? 'Tycho basin'
        : x > 74
          ? 'Sea of glass'
          : Math.hypot(x, y) > 38
            ? 'Outer mare'
            : 'Mare Serenitatis';
export const marks = {
  wreck: 'Crashed lander',
  station: 'Abandoned station',
  tube: 'Lava tube',
  vault: 'Buried installation',
  gate: 'Star gate',
  lake: 'Frozen lake',
  silicon: 'Silicon',
  regolith: 'Regolith',
  helium: 'Helium-3',
  rare: 'Rare ore',
};
export const rough = (p) => p.x < -76 || p.y > 80;
const cells = (x, y) =>
  Math.max(0, Math.min(39, Math.floor((x + 160) / 8))) +
  40 * Math.max(0, Math.min(39, Math.floor((y + 160) / 8)));
export function reveal(s, p, r) {
  if (s.site) return;
  const fog = new Set(s.x.fog);
  for (let i = -r; i <= r; i += 4)
    for (let j = -r; j <= r; j += 4) if (i * i + j * j <= r * r) fog.add(cells(p.x + i, p.y + j));
  if (fog.size !== s.x.fog.length) s.x.fog = Array.from(fog);
}
export const cellCenter = (i) => ({ x: (i % 40) * 8 - 156, y: Math.floor(i / 40) * 8 - 156 });
let cache;
export function terrain(seed) {
  if (cache?.seed === seed) return cache;
  const rng = random(seed),
    deposits = [],
    features = [];
  const add = (kind, x, y) => deposits.push({ x, y, kind, id: 138 + deposits.length });
  const roll = (a, b) => a + (b - a) * rng();
  add('wreck', Math.round(roll(44, 60)), -12);
  add('station', -48, Math.round(roll(16, 34)));
  add('tube', Math.round(roll(-85, -55)), -59);
  add('lake', 12, -110);
  add('helium', 20, 50);
  add('rare', -91, 6);
  add('silicon', 56, 19);
  for (let i = 0; i < 510; i++) {
    const x = roll(-155, 155),
      y = roll(-155, 155);
    if (Math.max(Math.abs(x), Math.abs(y)) < 43 || deposits.some((p) => distance(p, { x, y }) < 5)) {
      i--;
      continue;
    }
    const pool =
      y < -88
        ? ['ice', 'helium', 'ice', 'lake', 'gas']
        : x < -76
          ? ['ore', 'rare', 'regolith', 'rare', 'relic']
          : y > 80
            ? ['regolith', 'helium', 'ore', 'relic', 'gas']
            : x > 74
              ? ['silicon', 'silicon', 'gas', 'regolith', 'relic']
              : ['ice', 'ore', 'regolith', 'silicon', 'gas'];
    add(pool[i % 5], x, y);
  }
  for (let i = 0; i < 24; i++)
    features.push({ kind: 'crater', x: roll(-150, 150), y: roll(56, 150), r: roll(3, 17) });
  for (let i = 0; i < 105; i++)
    features.push({
      kind: 'peak',
      x: -110 + Math.sin(i / 10) * 21 + roll(-12, 12),
      y: i * 3 - 156,
      r: roll(1.1, 5),
    });
  const caves = [
    { kind: 'vault', x: -9, y: -7, id: 800 },
    { kind: 'gate', x: 10, y: 12, id: 801 },
  ];
  while (caves.length < 18) {
    const p = {
      kind: caves.length % 2 ? 'rare' : 'ice',
      x: roll(-17, 17),
      y: roll(-17, 17),
      id: 800 + caves.length,
    };
    if (Math.hypot(p.x, p.y) > 4 && caves.every((v) => distance(p, v) > 4.2)) caves.push(p);
  }
  // Keep these after all existing random draws so old colonies keep their geography.
  const craters = [
    { kind: 'crater', x: -13, y: 6.5, r: 3.3 },
    { kind: 'crater', x: 21, y: -12, r: 5.2 },
    { kind: 'crater', x: 32, y: 34, r: 6.8 },
    ...features.filter((v) => v.kind === 'crater'),
  ];
  features.push(...craters.slice(0, 3));
  // Reserve 704–730 in the existing discovery catalogue, between local seams and caves.
  const names = ['Echo', 'Beacon', 'Meridian', 'Faraday', 'Janus', 'Lyra', 'Umbra', 'Horizon', 'Mirage'];
  craters.forEach((v, i) => {
    v.id = 704 + i;
    v.name =
      names[i % names.length] +
      (i >= names.length ? ' ' + (1 + Math.floor(i / names.length)) : '') +
      ' crater';
    v.mineral = ['rare', 'silicon', 'helium'][i % 3];
  });
  cache = { seed, deposits, features, caves, craters };
  return cache;
}
export const signal = (s, kind) => terrain(s.x.seed).deposits.find((p) => p.kind === kind);
export const coordinates = (p) => Math.round(p.x) + ', ' + Math.round(p.y);
