import { piece, wall, roof, items, roofPlant } from './catalogue.js';
import { validPiece } from './contract.js';
export const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
export const rise = (plot, f) => (plot.rise?.[f + 1] ?? 300) / 100;
export function baseY(plot, f) {
  if (f < 0) return -rise(plot, -1);
  let y = 0;
  for (let i = 0; i < f; i++) y += rise(plot, i);
  return y;
}
export const length = (a, b) => Math.hypot(b.x - a.x, b.z - a.z);
export function arc(a, c, b) {
  const steps = Math.min(22, Math.max(4, Math.ceil((length(a, c) + length(c, b)) / 1.3)));
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps,
      u = 1 - t;
    const at = (k) => a[k] * u * u + 2 * c[k] * u * t + b[k] * t * t;
    return { x: at('x'), z: at('z') };
  });
}
export function run(a, b, i = 0, f = 0, width = 100) {
  const d = length(a, b),
    n = Math.ceil(d / 2),
    r = (-Math.atan2(b.z - a.z, b.x - a.x) * 180) / Math.PI;
  if (d < 0.19) return [];
  return Array.from({ length: n }, (_, j) => {
    const v = (j + 0.5) / n;
    return piece(i, a.x + (b.x - a.x) * v, a.z + (b.z - a.z) * v, Math.round(r), {
      f,
      w: Math.max(10, Math.round((50 * d) / n)),
      d: width,
    });
  });
}
export function insideLoop({ x, z }, path) {
  let odd = false;
  for (let i = 0, j = path.length - 1; i < path.length; j = i++) {
    const a = path[i],
      b = path[j];
    if (a.z > z !== b.z > z && x < ((b.x - a.x) * (z - a.z)) / (b.z - a.z) + a.x) odd = !odd;
  }
  return odd;
}
const mid = (points) => ({
  x: Math.round(points.reduce((a, p) => a + p.x, 0) / points.length),
  z: Math.round(points.reduce((a, p) => a + p.z, 0) / points.length),
});
export const unpack = (plan) =>
  plan.match(/.{8}/g).map((pair) => ({
    x: (parseInt(pair.slice(0, 4), 16) - 4000) / 100,
    z: (parseInt(pair.slice(4), 16) - 4000) / 100,
  }));
export function footprint(p) {
  const r = (p.r * Math.PI) / 180,
    s = Math.sin(r),
    c = Math.cos(r);
  return unpack(p.plan).map(({ x, z }) => ({
    x: (p.x + x * p.w * c * (p.v & 2 ? -1 : 1) + z * p.d * s) / 100,
    z: (p.z - x * p.w * s * (p.v & 2 ? -1 : 1) + z * p.d * c) / 100,
  }));
}
export function enclose(path, wallType = 0, f = 0, roofType = 35, finish = 24) {
  if (path.length < 3 || path.length > 64) return [];
  const lines = [];
  let area = 0;
  for (let i = 0; i < path.length; i++) {
    const a = path[i],
      b = path[(i + 1) % path.length];
    area += a.x * b.z - b.x * a.z;
    lines.push(...run(a, b, wallType, f));
  }
  if (Math.abs(area) < 1 || lines.length < 3) return [];
  if (area > 0) for (const p of lines) p.r = (p.r + 180) % 360;
  const { x, z } = mid(path.map((p) => ({ x: p.x * 100, z: p.z * 100 })));
  const hex = (v) => (v + 4000).toString(16).padStart(4, '0');
  const plan = path.map((p) => hex(Math.round(p.x * 100) - x) + hex(Math.round(p.z * 100) - z)).join('');
  const slab = (i, y) => piece(i, x / 100, z / 100, 0, { plan, f, y });
  lines.push(slab(finish, 0));
  if (roofType !== 36 || f === -1) lines.push(slab(256, 300));
  if (roofType >= 0 && f !== -1) lines.push(slab(roofType, 300));
  return lines;
}
// Compact 1 m grid. One byte stores the signed elevation (5 cm units), one nibble the surface.
const side = 41,
  idx = (x, z) => clamp(z, 0, 40) * side + clamp(x, 0, 40);
export const emptyLand = () => '800'.repeat(side * side);
export const tile = (land, x, z) =>
  land ? parseInt(land.slice(idx(x, z) * 3, idx(x, z) * 3 + 3), 16) : 2048;
export function elevation(land, x, z) {
  if (!land) return 0;
  x = clamp(x + 20, 0, 40);
  z = clamp(z + 20, 0, 40);
  const u = Math.floor(x),
    v = Math.floor(z),
    a = x - u,
    b = z - v;
  const q = tile(land, u, v),
    r = tile(land, u + 1, v),
    s = tile(land, u, v + 1),
    t = tile(land, u + 1, v + 1);
  const mix = (p, q, r, s) => (1 - b) * (p * (1 - a) + q * a) + b * (r * (1 - a) + s * a);
  const bed = (cell) => ((cell >> 4) - 128) * 0.05;
  const wet = (cell) => Number((cell & 15) === 4);
  const h = mix(bed(q), bed(r), bed(s), bed(t));
  const water = mix(wet(q), wet(r), wet(s), wet(t));
  // Curve the bank towards the water line halfway between wet and dry
  // samples, even for deep channels. Keep hand-painted heights at the nodes.
  if (water === 0 || water === 1) return h;
  const transition = 4 * water * (1 - water);
  return h * (1 - transition) + transition * (0.24 - 0.64 * water);
}
export const paints = [
  'Grass',
  'Dune sand',
  'Loam',
  'Beach',
  'Water',
  'Limestone',
  'Gravel',
  'Mulch',
  'Wild grass',
];
export const brushes = ['Raise', 'Lower', 'Smooth', 'Flatten', ...paints, 'Forest', 'Meadow', 'Flower bed'];
export function sculpt(land, p, tool, radius = 2, pressure = 9, flat = 0) {
  const src = land || emptyLand(),
    cells = src.match(/.../g),
    u = p.x + 20,
    v = p.z + 20;
  for (let x = Math.max(0, Math.floor(u - radius)); x <= Math.min(40, u + radius); x++)
    for (let z = Math.max(0, Math.floor(v - radius)); z <= Math.min(40, v + radius); z++) {
      const d = Math.hypot(u - x, v - z);
      if (d > radius) continue;
      const at = idx(x, z),
        old = tile(src, x, z),
        height = (old >> 4) - 128,
        w = 0.5 + 0.5 * Math.cos((Math.PI * d) / radius);
      let h = height,
        m = old & 15;
      if (tool < 2) h += pressure * w * (tool === 0 ? 1 : -1);
      else if (tool === 2) {
        const neighbours = [
          tile(src, x - 1, z),
          tile(src, x + 1, z),
          tile(src, x, z - 1),
          tile(src, x, z + 1),
        ];
        h += (neighbours.reduce((s, n) => s + (n >> 4) - 128, 0) / 4 - height) * w;
      } else if (tool === 3) h = flat * 20;
      else {
        m = tool - 4;
        if (m === 4) h = -6;
        if ((old & 15) === 4 && m !== 4) h = 0;
      }
      cells[at] = (((128 + clamp(Math.round(h), -120, 120)) << 4) + m).toString(16).padStart(3, '0');
    }
  return cells.join('');
}
export function plant(p, tool, radius, rand = Math.random) {
  const ids = [
    [161, 162, 164, 165, 166, 168],
    [180, 181, 184, 185, 189, 190, 191],
    [172, 176, 180, 182, 186],
  ][tool - 13];
  const pieces = [];
  const n =
    tool === 13
      ? Math.max(1, Math.round(radius * radius * 0.46))
      : Math.min(36, Math.ceil(radius * radius * 2.6));
  for (let j = 0; j < n; j++) {
    const a = rand() * Math.PI * 2,
      r = Math.sqrt(rand()) * radius,
      sz = 70 + Math.floor(rand() * 46);
    const q = piece(
      ids[Math.floor(rand() * ids.length)],
      p.x + r * Math.cos(a),
      p.z + r * Math.sin(a),
      Math.floor(rand() * 360),
      { w: sz, h: sz, d: sz },
    );
    if (validPiece(q)) pieces.push(q);
  }
  return pieces;
}
export function locateY(plot, p) {
  let y = baseY(plot, p.f) + p.y / 100;
  if (roof(p.i) || roofPlant(p)) y += rise(plot, p.f) - 3;
  if (!p.f && !roofPlant(p) && ['Garden', 'Landscape'].includes(items[p.i].category))
    y += elevation(plot.land, p.x / 100, p.z / 100);
  return y;
}
export function worldPiece(plot, p) {
  const h = wall(p.i) || [45, 257, 258, 2320].includes(p.i) ? (p.h * rise(plot, p.f)) / 3 : p.h;
  return { ...p, f: 0, y: locateY(plot, p) * 100, h };
}
export function groupId(list) {
  const used = new Set(list.map((p) => p.g));
  for (let i = 1; i <= 1200; i++) if (!used.has(i)) return i;
}
export function arrange(list, action, offset = { x: 0, z: 0 }) {
  const center = mid(list),
    axis = action.endsWith('Z') ? 'z' : 'x';
  const sorted = [...list].sort((a, b) => a[axis] - b[axis]);
  const min = sorted[0][axis],
    max = sorted.at(-1)[axis];
  return list.map((p) => {
    const dx = p.x - center.x,
      dz = p.z - center.z;
    if (action === 'move') return { ...p, x: Math.round(p.x + offset.x), z: Math.round(p.z + offset.z) };
    if (action === 'rotate') return { ...p, x: center.x + dz, z: center.z - dx, r: (p.r + 90) % 360 };
    if (action === 'mirror') return { ...p, x: center.x - dx, r: (360 - p.r) % 360, v: (p.v || 0) ^ 2 };
    if (action.startsWith('align')) return { ...p, [axis]: center[axis] };
    return {
      ...p,
      [axis]: Math.round(min + ((max - min) * sorted.indexOf(p)) / Math.max(1, list.length - 1)),
    };
  });
}
export function centerOn(list, p) {
  const center = mid(list);
  return arrange(list, 'move', { x: Math.round(p.x * 100) - center.x, z: Math.round(p.z * 100) - center.z });
}
export const isLight = (i) =>
  [111, 112, 113, 114, 115, 116, 117, 118, 119, 250, 253, 254, 277].includes(i) ||
  [26, 27, 28].includes(items[i]?.type);
export function interaction(i) {
  if (items[i]?.action) return items[i].action;
  const t = items[i]?.type;
  if (i >= 8 && i <= 22) return i < 16 ? 'Window' : 'Door';
  if (isLight(i)) return [111, 250, 277].includes(i) ? 'Fire' : 'Lamp';
  if ((i >= 48 && i < 64) || [244, 245, 249].includes(i) || t <= 5 || [36, 37].includes(t)) return 'Sit';
  if ((i >= 80 && i < 88) || [18, 19].includes(t)) return 'Lie down';
  if ([229, 235, 273].includes(i)) return 'Swim';
  if (i === 144) return 'TV';
  if (i === 146) return 'Watch fish';
  if (i === 143 || i === 312) return 'Stereo';
  if (i === 46 || i === 259) return 'Enjoy view';
  return '';
}
