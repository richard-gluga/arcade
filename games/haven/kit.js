import { surfaceMaterial } from './surfaces.js';
import * as T from './engine.js';
export const pi = Math.PI,
  tau = 2 * pi,
  deg = pi / 180;
export function random(seed) {
  let n = seed;
  return () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
    return n / 4294967296;
  };
}
export const tint = (c, k) => new T.Color(c).multiplyScalar(k).getHex();
export const pick = (array, r) => array[Math.floor(array.length * r())];
export const oak = 0xb47849,
  dark = 0x603e32,
  ivory = 0xfff1d2,
  metal = 0x394142,
  brass = 0xdca14c,
  leaf = 0x64904b,
  pine = 0x365e43,
  white = 0xfffbeb,
  terracotta = 0xbf5f3f;
const matrix = (x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) =>
  new T.Matrix4().compose(
    new T.Vector3(x, y, z),
    new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')),
    new T.Vector3(w, h, d),
  );
export function transform(p) {
  return matrix(
    p.x / 100,
    p.f * 3 + p.y / 100,
    p.z / 100,
    ((p.v & 2 ? -1 : 1) * p.w) / 100,
    p.h / 100,
    p.d / 100,
    0,
    p.r * deg,
  );
}
// An item is an assembly of local transforms. Batch all copies by primitive
// while retaining a reverse index from each picked instance to its item.
export function kit(seed, paint = -1) {
  const parts = [],
    r = random(300 + seed * 73);
  let base = new T.Matrix4();
  function group(x, y, z, angle, draw, scale = 1, tilt = 0) {
    const parent = base;
    base = base.clone().multiply(matrix(x, y, z, scale, scale, scale, tilt, angle));
    draw();
    base = parent;
  }
  function add(key, c, ...args) {
    parts.push({ key, c, m: base.clone().multiply(matrix(...args)) });
  }
  const shape =
    (key) =>
    (c, ...a) =>
      add(key, c, ...a);
  const box = shape('box'),
    round = shape('round'),
    ball = shape('ball'),
    rock = shape('rock'),
    cyl = shape('cyl'),
    leafball = shape('leaf'),
    cone = shape('cone'),
    pot = shape('pot'),
    glow = shape('glow'),
    glass = shape('glass');
  function stick(c, x, y, z, a, b, d, diam = 0.07, key = 'rod') {
    const line = new T.Vector3(a - x, b - y, d - z),
      len = line.length();
    const m = new T.Matrix4().compose(
      new T.Vector3((a + x) / 2, (b + y) / 2, (d + z) / 2),
      new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), line.normalize()),
      new T.Vector3(diam, len + 0.008, diam),
    );
    parts.push({ key, c, m: base.clone().multiply(m) });
  }
  const shadow = (x, z, w, d, y = 0.011) => add('ao', 0x301c1a, x, y, z, w, d, 1, -pi / 2);
  return {
    parts,
    r,
    group,
    box,
    round,
    ball,
    rock,
    cyl,
    cone,
    pot,
    glow,
    glass,
    stick,
    leafball,
    shadow,
    add,
    color: (c) => (paint < 0 ? c : paint),
  };
}
function radial() {
  const c = document.createElement('canvas');
  c.width = c.height = 96;
  const ctx = c.getContext('2d'),
    g = ctx.createRadialGradient(48, 48, 0, 48, 48, 48);
  for (const [d, v] of [
    [0, 0.68],
    [0.38, 0.51],
    [0.7, 0.18],
    [1, 0],
  ])
    g.addColorStop(d, 'rgba(255,255,255,' + v + ')');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 96, 96);
  return new T.CanvasTexture(c);
}
function canopy() {
  const g = new T.IcosahedronGeometry(0.5, 1),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const f = 1 + Math.sin(x * 85 + y * 40 + z * 79) * 0.12;
    p.setXYZ(i, x * f, y * f, z * f);
  }
  g.computeVertexNormals();
  return g;
}
const cube = new T.BoxGeometry(),
  basic = new T.MeshLambertMaterial({ flatShading: true });
const shapes = {
  box: cube,
  round: new T.RoundedBoxGeometry(1, 1, 1, 1, 0.15),
  ball: new T.SphereGeometry(0.5, 12, 8),
  rock: new T.OctahedronGeometry(0.5),
  bud: new T.IcosahedronGeometry(0.5, 0),
  leaf: canopy(),
  stone: new T.IcosahedronGeometry(0.5, 1),
  rod: new T.CylinderGeometry(0.5, 0.5, 1, 6),
  cyl: new T.CylinderGeometry(0.5, 0.5, 1, 16),
  cone: new T.ConeGeometry(0.5, 1, 12),
  pot: new T.CylinderGeometry(0.5, 0.34, 1, 16),
  glass: cube,
  glow: cube,
  halo: new T.PlaneGeometry(),
  ao: new T.PlaneGeometry(),
  pool: new T.CylinderGeometry(0.5, 0.5, 1, 36),
  water: cube,
  ring: new T.TorusGeometry(0.46, 0.04, 6, 32),
  arch: new T.CylinderGeometry(0.5, 0.5, 1, 32, 1, false, -pi / 2, pi),
  wedge: new T.CylinderGeometry(0.5, 0.5, 1, 3, 1, false, 0, tau),
};
shapes.shelteredLeaf = shapes.leaf;
export function materials() {
  const soft = radial();
  const mats = {
    uniforms: {
      seconds: { value: 0 },
      wet: { value: 0 },
      rain: { value: 0 },
      gust: { value: 0 },
      snowCover: { value: 0 },
      havenEnv: { value: null },
      hasEnv: { value: 0 },
    },
    default: basic,
    ball: new T.MeshLambertMaterial(),
    round: new T.MeshLambertMaterial(),
    glow: new T.MeshBasicMaterial(),
    glass: new T.MeshStandardMaterial({ roughness: 0.21, metalness: 0.12, emissive: 0x1c140a }),
    ao: new T.MeshBasicMaterial({ map: soft, transparent: true, depthWrite: false, opacity: 0.81 }),
    halo: new T.MeshBasicMaterial({
      map: soft,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      side: T.DoubleSide,
      opacity: 0.35,
    }),
    water: new T.MeshStandardMaterial({ roughness: 0.26, metalness: 0.12, emissive: 0x052022 }),
  };
  mats.pool = mats.water;
  return mats;
}
export function batch(entries, mats, { cast = true, preview = false } = {}) {
  const buckets = new Map(),
    group = new T.Group();
  for (const { parts, transform, index } of entries) {
    for (const part of parts) {
      const key = part.key + ':' + (part.surface || 0) + ':' + (part.exposed ? 1 : 0);
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push([part, transform, index]);
    }
  }
  const color = new T.Color(),
    mat = new T.Matrix4();
  for (const [bucket, rows] of buckets) {
    const [key, id, exposed] = bucket.split(':');
    const material = surfaceMaterial(mats, key, +id, +exposed);
    const mesh = new T.InstancedMesh(shapes[key], material, rows.length);
    mesh.userData.parts = new Int32Array(rows.length);
    mesh.userData.parts.fill(-1);
    mesh.userData.ids = new Int32Array(rows.length);
    const soft = key === 'ao' || key === 'halo';
    mesh.userData.soft = soft;
    mesh.castShadow = cast && !soft && key !== 'glass' && key !== 'glow';
    mesh.receiveShadow = !soft;
    if (preview && !soft) {
      mesh.material = material.clone();
      mesh.material.transparent = true;
      mesh.material.opacity = 0.74;
      mesh.userData.temporary = true;
    }
    for (let j = 0; j < rows.length; j++) {
      const [part, world, id] = rows[j];
      if (world) {
        mat.multiplyMatrices(world, part.m);
        // Instance winding is shared. Reflect the local X axis back on these
        // symmetric primitives to avoid inverting all outward faces.
        if (world.determinant() < 0) for (let q = 0; q < 3; q++) mat.elements[q] *= -1;
        mesh.setMatrixAt(j, mat);
      } else mesh.setMatrixAt(j, part.m);
      mesh.setColorAt(j, color.set(part.c));
      if (part.motion && world && !preview)
        (group.userData.fittings ??= []).push({ mesh, index: j, world, part, motion: part.motion });
      mesh.userData.ids[j] = id;
      mesh.userData.parts[j] = part.part ?? -1;
    }
    group.add(mesh);
  }
  return group;
}
export function discard(group) {
  if (!group) return;
  group.removeFromParent();
  group.traverse((m) => {
    if (m.userData.owned) m.geometry.dispose();
    if (m.isInstancedMesh) m.dispose();
    if (m.userData.temporary) m.material.dispose();
  });
}
