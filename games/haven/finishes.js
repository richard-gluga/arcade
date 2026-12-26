import * as T from './engine.js';
import { items, roof, ground, green, floor } from './catalogue.js';
import { unpack, isLight } from './design.js';
import { model } from './models.js';
import { brass, metal, dark, oak, tint, pi } from './kit.js';
export const families = [
  'Oak grain',
  'Walnut',
  'Carrara marble',
  'Honed stone',
  'Linen',
  'Velvet',
  'Brushed metal',
  'Polished tile',
  'Pinstripe',
  'Botanical paper',
  'Terrazzo',
  'Basketweave',
];
export const tones = [
  0xfff8ea, 0xece3d7, 0xdcb997, 0xc49668, 0x8e5c43, 0x683c32, 0x403939, 0x282c36, 0xf0d481, 0xdda355,
  0xc86b4b, 0xb0504e, 0xe5afaf, 0xa38aaa, 0x667596, 0x406179, 0x92c3c4, 0x728e7a, 0xb6c6a0, 0x295a4c,
];
export const channels = [
  'Body',
  'Frame & legs',
  'Cushions & accents',
  'Piping & hardware',
  'Glass & glaze',
  'Details',
];
export const code = (n) => n.toString(16).padStart(2, '0');
export function finishAt(p, j) {
  return parseInt(p.m?.slice(j * 2, j * 2 + 2) || '00', 16);
}
export function setFinish(p, j, v) {
  const next = { ...p };
  if (j < 6) {
    const a = Array.from({ length: 6 }, (_, id) => finishAt(p, id));
    a[j] = v;
    next.m = a.map(code).join('');
    if (!a.some(Boolean)) delete next.m;
  } else {
    const map = detailMap(p);
    if (v) map.set(j - 6, v);
    else map.delete(j - 6);
    next.detail = [...map].map(([n, f]) => n.toString(16).padStart(3, '0') + code(f)).join('');
    if (!next.detail) delete next.detail;
  }
  return next;
}
const detailMap = (p) =>
  new Map(
    (p.detail?.match(/.{5}/g) || []).map((s) => [parseInt(s.slice(0, 3), 16), parseInt(s.slice(3), 16)]),
  );
export function channel(part, p, j) {
  const { key, c, m } = part,
    y = m.elements[13];
  if (part.role != null) return part.role;
  if (key === 'glass' || key === 'pool' || key === 'water') return 4;
  if (c === metal || c === brass || key === 'rod' || key === 'ring' || key === 'glow') return 3;
  if (key === 'ball' || key === 'bud' || key === 'cone') return 5;
  if (c === oak || c === dark || key === 'cyl' || (y < 0.26 && p.i >= 48 && p.i < 112)) return 1;
  if (key === 'round' && (Math.abs(m.elements[10]) < 0.25 || m.elements[5] < 0.2)) return 2;
  return 0;
}
function defaultFabric(p, part, slot) {
  const i = p.i;
  if (part.surface) return part.surface;
  if (items[i].category === 'Luxury') return [metal, brass].includes(part.c) ? 7 : 0;
  if (i === 29) return 3;
  if ([2, 3, 30, 261].includes(i)) return 4;
  if (i === 31 || i === 126 || items[i].type === 31 || (i >= 120 && i <= 125)) return 5;
  if ([24, 25, 26, 27].includes(i)) return i === 25 ? 2 : 1;
  if (part.c === brass || part.c === metal) return 7;
  if ((part.key === 'round' && i >= 48 && i < 160) || (part.key === 'round' && i >= 320)) return 5;
  if (
    slot === 1 ||
    part.c === oak ||
    part.c === dark ||
    [1, 4, 5, 43, 45].includes(i) ||
    items[i].group === 'Tables'
  )
    return 1;
  return 0;
}
export function partsFor(p, season = 0, sheltered = false) {
  const item = items[p.i],
    overrides = detailMap(p),
    open = p.v & 1,
    off = p.l === 0;
  const mirror = [132, 133].includes(p.i) || item.type === 32;
  let parts = model(p.i, p.c);
  if (p.plan)
    parts = [{ key: p.i === 36 ? 'glass' : 'box', m: new T.Matrix4(), c: p.c < 0 ? parts[0].c : p.c }];
  const result = [];
  for (let j = 0; j < parts.length; j++) {
    const original = parts[j];
    if (original.motion?.type === 'screen' && open) continue;
    let { key, c, m } = original;
    const [x, y, z] = m.elements.slice(12, 15);
    if (key === 'ao') {
      result.push(original);
      continue;
    }
    if (key === 'halo') {
      if (!off) result.push({ ...original, c: tint(c, (p.l ?? 100) / 100) });
      continue;
    }
    if (off && (key === 'glow' || (p.i === 111 && key === 'cone') || (p.i === 250 && key === 'cone')))
      continue;
    if (open && p.i >= 8 && p.i <= 22) {
      if (p.i === 12 && Math.abs(z) > 0.165) continue;
      const pivot = original.hinge;
      if (pivot != null) {
        const hinge = [19, 20].includes(p.i)
          ? new T.Matrix4().makeTranslation(-pivot * 1.68, 0, 0.27)
          : new T.Matrix4()
              .makeTranslation(pivot, 0, 0)
              .multiply(new T.Matrix4().makeRotationY(-1.35))
              .multiply(new T.Matrix4().makeTranslation(-pivot, 0, 0));
        m = hinge.multiply(m);
      }
    }
    const slot = p.plan ? 0 : channel(original, p, j);
    const finish = overrides.get(j) || finishAt(p, slot);
    let surface = finish ? 1 + Math.floor((finish - 1) / 20) : defaultFabric(p, original, slot);
    if (finish) c = tones[(finish - 1) % 20];
    if (mirror && (key === 'glass' || (p.i === 132 && j === 1))) surface = 13;
    if (key === 'glass' && p.i >= 8 && p.i <= 22 && !finish) surface = 14;
    if ((key === 'pool' || key === 'water') && !finish) surface = 15;
    if (p.i === 36 && key === 'glass') surface = 14;
    if ((item.type === 31 || p.i === 126) && key === 'round') surface = 16;
    if (p.i === 146 && c === 0xff9237) surface = 17;
    if (p.i === 111 && key === 'cone') surface = 18;
    if (
      !sheltered &&
      (season === 2 || season === 3) &&
      item.category === 'Garden' &&
      ['leaf', 'bud', 'rock'].includes(key)
    ) {
      const tone = new T.Color(c);
      if (season === 3 && y > 0.3) c = tone.lerp(new T.Color(0xfffaf4), 0.77).getHex();
      else if (tone.g > tone.r) c = [0xcc6e36, 0xe5ab38, 0x9c442c, 0xd68a24][j % 4];
    }
    if (isLight(p.i) && off && [0xffdc85, 0xffd26a, 0xffc566].includes(c)) c = 0x796b56;
    if (
      green(p) &&
      (p.plan ||
        floor(p.i) ||
        ground(p.i) ||
        p.i === 283 ||
        (p.i === 35 && j === 0) ||
        (p.i === 46 && key === 'box' && y < 0.06) ||
        ([259, 260].includes(p.i) && key === 'box' && Math.abs(y - (p.i === 259 ? 2.08 : 1.48)) < 0.01))
    )
      surface = 19;
    if (sheltered && key === 'leaf') key = 'shelteredLeaf';
    const exposed =
      !sheltered &&
      (surface === 19 ||
        roof(p.i) ||
        ground(p.i) ||
        item.category === 'Garden' ||
        item.category === 'Landscape') &&
      !['water', 'pool', 'glow', 'glass'].includes(key);
    const part = { key, c, m, surface, part: j, exposed };
    if (original.motion && original.motion.type !== 'screen')
      part.motion = { ...original.motion, on: !!open };
    result.push(part);
  }
  return result;
}
export function slabGeometry(p) {
  const pts = unpack(p.plan);
  const shape = new T.Shape(pts.map(({ x, z }) => new T.Vector2(x, -z)));
  const depth = p.i === 256 ? 0.08 : p.i === 35 ? 0.17 : 0.078;
  const geom = new T.ExtrudeGeometry(shape, { depth, bevelEnabled: false, steps: 1 });
  geom.rotateX(-pi / 2);
  if (p.i === 256) geom.translate(0, -depth, 0);
  return geom;
}
