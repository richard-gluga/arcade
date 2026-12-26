import { items, floor, ground, roof, gardenBase, piece, planting, roofPlant, pitched } from './catalogue.js';
import { baseY, locateY, rise, elevation, footprint, insideLoop, clamp, unpack } from './design.js';
import { validPiece } from './contract.js';

const rad = Math.PI / 180;
const round = Math.round;
export const bedTypes = [
  ['Wildflowers', 'Lavender, daisies, poppies and meadow grasses', [180, 181, 188, 184, 182, 201, 180, 186]],
  ['Fern garden', 'Hostas, ferns, hydrangeas and boxwood', [203, 200, 172, 201, 203, 174, 200]],
  ['Kitchen garden', 'Potted herbs, vegetables and citrus', [195, 198, 197, 195, 168, 195, 196, 198]],
  ['Courtyard', 'Leafy pots, succulents and flowering plants', [149, 151, 153, 204, 155, 150, 152, 200]],
];
export const plantSupport = (i) => gardenBase(i) || ground(i) || [280, 281].includes(i);
export function surfaceName(i) {
  return roof(i) ? 'Roof' : i === 46 ? 'Balcony' : floor(i) ? 'Floor' : i === 260 ? 'Landing' : 'Deck';
}
// Local plate dimensions in metres. Ignore rails, rafters, stair treads and rims.
function halfSize(i) {
  if (i === 46) return [0.88, 0.6];
  if (i === 259 || i === 260) return [2, 1.5];
  if (roof(i) && i !== 256) return [2.035, 3.035];
  return [1, 1];
}
export function plateHeight(q) {
  if (q.plan) return q.i === 35 ? 0.17 : 0.078;
  return (
    {
      35: 0.145,
      36: 0.12,
      46: 0.105,
      259: 2.151,
      260: 1.551,
      212: 0.0575,
      218: 0.0575,
      219: 0.0575,
      283: 0.093,
      208: 0.07,
      209: 0.05,
      211: 0.07,
      213: 0.05,
      214: 0.0465,
      215: 0.0465,
      216: 0.07,
      217: 0.05,
      280: 0.1,
      281: 0.07,
    }[q.i] ?? (floor(q.i) ? 0.085 : 0.06)
  );
}
function worldPoint(q, x, z) {
  const c = Math.cos(q.r * rad),
    s = Math.sin(q.r * rad);
  x *= q.w * (q.v & 2 ? -1 : 1);
  z *= q.d;
  return { x: round(q.x + c * x + s * z), z: round(q.z - s * x + c * z) };
}
function localPoint(q, p) {
  const c = Math.cos(q.r * rad),
    s = Math.sin(q.r * rad),
    dx = p.x - q.x,
    dz = p.z - q.z;
  return [((dx * c - dz * s) / q.w) * (q.v & 2 ? -1 : 1), (dx * s + dz * c) / q.d];
}
export function insidePlate(q, p, margin = 0) {
  if (q.plan) return insideLoop({ x: p.x / 100, z: p.z / 100 }, footprint(q));
  const [x, z] = localPoint(q, p),
    [w, d] = halfSize(q.i);
  return Math.abs(x) <= w + margin / q.w && Math.abs(z) <= d + margin / q.d;
}
export function setPlantState(p, value) {
  p.v = ((p.v || 0) & 2) | Number(value);
  if (!p.v) delete p.v;
  return p;
}
export function onPlate(plot, p, q) {
  p.f = q.f;
  setPlantState(p, roof(q.i));
  const terrain =
    !q.f && !roof(q.i) && items[p.i].category === 'Garden' ? elevation(plot.land, p.x / 100, p.z / 100) : 0;
  const level = baseY(plot, q.f) + (roof(q.i) ? rise(plot, q.f) - 3 : 0);
  p.y = round((locateY(plot, q) - level - terrain) * 100 + plateHeight(q) * q.h);
  return p;
}
export function sitsOn(plot, p, q) {
  return (
    planting(p.i) &&
    p.f === q.f &&
    roofPlant(p) === roof(q.i) &&
    insidePlate(q, p, 3) &&
    Math.abs((locateY(plot, p) - locateY(plot, q)) * 100 - plateHeight(q) * q.h) < 2
  );
}
export function plantAt(plot, p, q, point, grid) {
  let x = round(point.x * 100),
    z = round(point.z * 100);
  const step = grid ? 25 : 5;
  Object.assign(p, { x: round(x / step) * step, z: round(z / step) * step });
  if (q.plan) {
    if (!insidePlate(q, p)) Object.assign(p, { x, z });
    if (!insidePlate(q, p)) return null;
  } else {
    const [u, v] = localPoint(q, p),
      [w, d] = halfSize(q.i);
    const inset = q.i === 46 ? 0.17 : roof(q.i) ? 0.14 : 0.025;
    const bound = (t, r) => clamp(t, -Math.max(0, r - inset), Math.max(0, r - inset));
    Object.assign(p, worldPoint(q, bound(u, w), bound(v, d)));
  }
  onPlate(plot, p, q);
  return validPiece(p) ? { p, guide: 'On ' + surfaceName(q.i).toLowerCase() } : null;
}
// An upper slab, a ceiling or a roof keeps the seasons out of an indoor bed.
export const cover = (q) => floor(q.i) || pitched(q.i) || [35, 36, 256].includes(q.i);
export function headroom(plot, p, covers) {
  const y = locateY(plot, p);
  let space = Infinity;
  for (const q of covers) {
    if (p === q || q.f < p.f) continue;
    const gap = locateY(plot, q) - y;
    if (gap > 0.35 && gap < space && insidePlate(q, p)) space = gap;
  }
  return space;
}
export const sheltered = (plot, p, covers) => Number.isFinite(headroom(plot, p, covers));
export function gardenLayout(plot, id, choice) {
  const old = plot.items[id];
  if (!old || (!gardenBase(old.i) && !pitched(old.i))) return;
  const q = { ...old };
  if (pitched(q.i) || q.i === 36) q.i = 35;
  const fill = choice >= 0;
  setPlantState(q, fill);
  const list = plot.items.slice();
  list[id] = q;
  const next = { ...plot, items: list };
  if (old.i !== q.i)
    for (const [index, p] of plot.items.entries()) {
      if (sitsOn(plot, p, old)) list[index] = onPlate(next, { ...p }, q);
    }
  if (choice <= 0) return { next, count: 0 };
  const family = bedTypes[choice - 1][2];
  const polygon = q.plan ? footprint(q) : null;
  const limit = (axis, half) => {
    if (!polygon) return [-half, half];
    const vals = polygon.map((pt) => localPoint(q, { x: pt.x * 100, z: pt.z * 100 })[axis]);
    return [Math.min(...vals), Math.max(...vals)];
  };
  const [w, d] = halfSize(q.i);
  const [x0, x1] = limit(0, w),
    [z0, z1] = limit(1, d);
  const width = ((x1 - x0) * q.w) / 100,
    depth = ((z1 - z0) * q.d) / 100;
  const compact = Math.min(width, depth) < 1.7;
  const cols = Math.min(12, Math.max(1, round(width / (compact ? 0.55 : 0.85))));
  const rows = Math.min(12, Math.max(1, round(depth / (compact ? 0.55 : 0.85))));
  const existing = list.filter(
    (p) =>
      p !== q &&
      p.f === q.f &&
      (planting(p.i) || items[p.i].category === 'Furnish' || items[p.i].category === 'Luxury') &&
      Math.abs(locateY(plot, p) - locateY(plot, q) - (plateHeight(q) * q.h) / 100) < 0.37,
  );
  let count = 0;
  for (let j = 0; j < rows; j++)
    for (let k = 0; k < cols; k++) {
      // Keep a path down the centre and leave access to a balcony door.
      if (j && k && j !== rows - 1 && k !== cols - 1) continue;
      if (q.i === 46 && k !== 0 && k !== cols - 1 && j === 0) continue;
      const u = (k + 0.5) / cols,
        v = (j + 0.5) / rows;
      const pos = worldPoint(q, x0 + (x1 - x0) * u, z0 + (z1 - z0) * v);
      if (!insidePlate(q, pos) || existing.some((p) => Math.hypot(p.x - pos.x, p.z - pos.z) < 47)) continue;
      if (
        polygon &&
        ![
          [-12, 0],
          [12, 0],
          [0, -12],
          [0, 12],
        ].every(([x, z]) => insideLoop({ x: (pos.x + x) / 100, z: (pos.z + z) / 100 }, polygon))
      )
        continue;
      const i = family[(j * 5 + k * 3) % family.length];
      const factor = i === 196 || i === 197 ? 0.5 : i === 168 ? 0.68 : 1;
      const scale = clamp(
        round(Math.min(width / cols, depth / rows) * factor * (77 + ((k * 11 + j * 7) % 20))),
        15,
        95,
      );
      const angle = (q.r + (i === 196 || i === 197 ? 0 : j * 59 + k * 137)) % 360;
      const p = onPlate(plot, piece(i, 0, 0, angle, { ...pos, w: scale, d: scale, h: scale }), q);
      if (!validPiece(p)) continue;
      list.push(p);
      count++;
    }
  return { next, count };
}

// Meadow detail is visual only. A lawn keeps its original selection target,
// consumes no extra build slots and retains the original finish underneath.
export function turfDetail(q, k, exposed) {
  const [w, d] = halfSize(q.i),
    height = plateHeight(q);
  const poly = q.plan ? unpack(q.plan) : null;
  const limits = (field, r) => {
    if (!poly) return [-r, r];
    const values = poly.map((p) => p[field]);
    return [Math.min(...values), Math.max(...values)];
  };
  const [x0, x1] = limits('x', w),
    [z0, z1] = limits('z', d);
  const n = Math.min(125, Math.ceil((x1 - x0) * (z1 - z0) * 4));
  const r = k.r;
  for (let j = 0; j < n; j++) {
    const x = x0 + r() * (x1 - x0),
      z = z0 + r() * (z1 - z0);
    if (poly && !insideLoop({ x, z }, poly)) continue;
    const h = 0.05 + r() * 0.082;
    for (const sign of [-1, 1])
      k.rock(
        sign < 0 ? 0x7aaf40 : 0xaacb5c,
        x + 0.021 * sign,
        height + 0.026,
        z,
        0.048,
        h,
        0.032,
        0,
        r(),
        -0.48 * sign,
      );
    if (j % 4 === 0) k.ball(j % 3 ? 0xfffbe5 : 0xffdd63, x, height + h * 0.65, z, 0.084, 0.046, 0.08);
  }
  for (const part of k.parts) part.exposed = exposed;
  return k.parts;
}
