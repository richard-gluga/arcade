import * as T from './vendor/three/0.180.0/three.module.min.js';
export { T };
export const tau = 2 * Math.PI,
  clamp = T.MathUtils.clamp;
export const vector = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const group = (parent, x = 0, y = 0, z = 0) => {
  const node = new T.Group();
  node.position.set(x, y, z);
  parent?.add(node);
  return node;
};
export function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
    return (seed >>> 0) / 4294967296;
  };
}
export function tint(hex, gain) {
  return new T.Color(hex).multiplyScalar(gain);
}
const primitives = new Map(),
  built = new Map();
function primitive(id, make) {
  if (!primitives.has(id)) primitives.set(id, make());
  return primitives.get(id);
}
const up = vector(0, 1, 0),
  euler = new T.Euler(),
  quat = new T.Quaternion(),
  v = vector(),
  norm = vector(),
  color = new T.Color();
// Assemble many detailed pieces into a single indexed draw per moving part.
// Position, normal and albedo are baked into the part's local coordinates.
export class Sculpt {
  positions = [];
  normals = [];
  colors = [];
  indices = [];
  add(g, c, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
    const { position: p, normal: n } = g.attributes,
      base = this.positions.length / 3;
    color.set(c);
    if (rx !== quat) quat.setFromEuler(euler.set(rx, ry, rz, 'YXZ'));
    for (let i = 0; i < p.count; i++) {
      v.set(p.getX(i) * w, p.getY(i) * h, p.getZ(i) * d).applyQuaternion(quat);
      norm
        .set(n.getX(i) / w, n.getY(i) / h, n.getZ(i) / d)
        .applyQuaternion(quat)
        .normalize();
      this.positions.push(x + v.x, y + v.y, z + v.z);
      this.normals.push(norm.x, norm.y, norm.z);
      this.colors.push(color.r, color.g, color.b);
    }
    if (g.index) for (const i of g.index.array) this.indices.push(i + base);
    else for (let i = 0; i < p.count; i++) this.indices.push(i + base);
    return this;
  }
  box(c, x, y, z, w, h, d, rx, ry, rz) {
    return this.add(
      primitive('box', () => new T.BoxGeometry()),
      c,
      x,
      y,
      z,
      w,
      h,
      d,
      rx,
      ry,
      rz,
    );
  }
  drum(c, x, y, z, rb, rt, h, sides = 12, rx, ry, rz) {
    const ratio = +(rt / rb).toFixed(3);
    const shape = primitive('drum' + sides + '-' + ratio, () => new T.CylinderGeometry(ratio, 1, 1, sides));
    return this.add(shape, c, x, y, z, rb, h, rb, rx, ry, rz);
  }
  orb(c, x, y, z, w, h = w, d = w, rx, ry, rz) {
    return this.add(
      Math.max(w, h, d) <= 0.075
        ? primitive('detail-orb', () => new T.SphereGeometry(1, 7, 4))
        : primitive('orb', () => new T.SphereGeometry(1, 10, 7)),
      c,
      x,
      y,
      z,
      w,
      h,
      d,
      rx,
      ry,
      rz,
    );
  }
  stone(c, x, y, z, w, h = w, d = w, rx, ry, rz) {
    return this.add(
      primitive('stone', () => new T.DodecahedronGeometry(1)),
      c,
      x,
      y,
      z,
      w,
      h,
      d,
      rx,
      ry,
      rz,
    );
  }
  beam(c, a, b, r, end = r, sides = 7) {
    const delta = vector(...b).sub(vector(...a)),
      len = delta.length();
    if (len < 0.00001) return this;
    quat.setFromUnitVectors(up, delta.normalize());
    return this.drum(c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, r, end, len, sides, quat);
  }
  tri(c, a, b, d) {
    const i = this.positions.length / 3;
    color.set(c);
    const n = vector(...b)
      .sub(vector(...a))
      .cross(vector(...d).sub(vector(...a)))
      .normalize();
    for (const p of [a, b, d]) {
      this.positions.push(...p);
      this.normals.push(n.x, n.y, n.z);
      this.colors.push(color.r, color.g, color.b);
    }
    this.indices.push(i, i + 1, i + 2);
    return this;
  }
  finish() {
    const g = new T.BufferGeometry();
    for (const [name, data] of [
      ['position', this.positions],
      ['normal', this.normals],
      ['color', this.colors],
    ])
      g.setAttribute(name, new T.Float32BufferAttribute(data, 3));
    g.setIndex(this.indices);
    g.computeBoundingSphere();
    return g;
  }
}
export const paint = new T.MeshPhongMaterial({
  vertexColors: true,
  shininess: 19,
  specular: 0x1f2326,
  side: T.DoubleSide,
});
export const unlit = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide });
export const halo = new T.MeshBasicMaterial({
  vertexColors: true,
  transparent: true,
  opacity: 0.48,
  depthWrite: false,
  side: T.DoubleSide,
});
export function sculpt(key, design) {
  if (!built.has(key)) {
    const sculpt = new Sculpt();
    design(sculpt);
    const geo = sculpt.finish();
    geo.userData.shared = true;
    built.set(key, geo);
  }
  return built.get(key);
}
export function piece(parent, key, design, material = paint) {
  const mesh = new T.Mesh(sculpt(key, design), material);
  mesh.receiveShadow = mesh.castShadow = material === paint;
  parent.add(mesh);
  return mesh;
}
export function release(node) {
  node.traverse((o) => {
    if (o.isInstancedMesh) o.dispose();
    if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose();
    if (o.material?.userData.owned) {
      o.material.map?.dispose();
      o.material.dispose();
    }
  });
  node.removeFromParent();
}
export function owned(mat) {
  mat.userData.owned = true;
  return mat;
}
export function fadeTexture(cutoff) {
  const s = 64,
    buf = new Uint8Array(s * s * 4);
  for (let j = 0; j < s; j++)
    for (let i = 0; i < s; i++) {
      const d = Math.hypot(i - 31.5, j - 31.5) / 32;
      buf.set([255, 255, 255, Math.round(255 * Math.pow(Math.max(0, 1 - d), cutoff))], 4 * (j * s + i));
    }
  const tex = new T.DataTexture(buf, s, s);
  tex.magFilter = T.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
const shade = new T.MeshBasicMaterial({
  map: fadeTexture(1.55),
  color: 0x111428,
  transparent: true,
  opacity: 0.78,
  depthWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: -1,
});
export function shadow(parent, size, z = size) {
  const geometry = primitive('shade', () => new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2));
  geometry.userData.shared = true;
  const m = new T.Mesh(geometry, shade);
  m.scale.set(size, 1, z);
  m.position.y = 0.018;
  parent.add(m);
  return m;
}
const glow = fadeTexture(2.6),
  lamps = new Map();
export function light(parent, color, x, y, z, scale) {
  if (!lamps.has(color))
    lamps.set(
      color,
      new T.SpriteMaterial({
        map: glow,
        color,
        blending: T.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
    );
  const lamp = new T.Sprite(lamps.get(color));
  lamp.geometry.userData.shared = true;
  lamp.position.set(x, y, z);
  lamp.scale.setScalar(scale);
  parent.add(lamp);
  return lamp;
}
