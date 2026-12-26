import { trees, boulders, valley, terrainDepth, liquid } from './surfaces.js';
import {
  T,
  group,
  random,
  clamp,
  sculpt,
  piece,
  tint,
  tau,
  owned,
  paint,
  light,
  vector,
} from './geometry.js';
import { terrain, cell, col, row } from './contract.js';
import { realms } from './siege.js';
import { causeway, pennant } from './architecture.js';
import { ship } from './figures.js';

// Value noise shared by the terrain, stone and vegetation. Stable across save/reload.
const mix = (a, b, t) => a + (b - a) * t;
function smooth(t) {
  t = clamp(t, 0, 1);
  return t * t * (3 - 2 * t);
}
const field = new Float32Array(65536);
const dice = random(9314);
for (let i = 0; i < field.length; i++) field[i] = dice();
function sample(x, y) {
  return field[(x & 255) | ((y & 255) << 8)];
}
function noise(x, z) {
  const a = Math.floor(x),
    b = Math.floor(z),
    u = smooth(x - a),
    v = smooth(z - b);
  return mix(mix(sample(a, b), sample(a + 1, b), u), mix(sample(a, b + 1), sample(a + 1, b + 1), u), v);
}
const palette = {
  pass: [0x568438, 0xadbe4d, 0x77808d, 0xd5b66e],
  river: [0x3c7a3d, 0x9bbc49, 0x697882, 0xcead6c],
  plains: [0x939138, 0xdbbd5b, 0x89765f, 0xe4bc7c],
  forest: [0x155649, 0x58a554, 0x555373, 0xbda367],
  coast: [0x478547, 0x9dc555, 0x6d747c, 0xdfb676],
  tundra: [0x89afc6, 0xe4f5ff, 0x7693a3, 0x98b8d3],
  volcano: [0x382839, 0x875452, 0x403345, 0x995641],
};
const tile = (land, x, z) => terrain(land, cell(clamp(Math.round(x), 0, 14), clamp(Math.round(z), 0, 10)));
function channel(land, x, z) {
  if (land === 'coast') return 5.53 - Math.abs(x - 7) + 0.078 * Math.sin(z * 4);
  if (land === 'river' || land === 'volcano') {
    const d = Math.abs(Math.abs(x - 7) - 4) - 0.55 + 0.048 * Math.sin(z * 3.1);
    return land === 'volcano'
      ? Math.min(d, Math.max(Math.abs(x - 6.5) - 2, Math.abs(Math.abs(z - 5) - 3) - 0.44))
      : d;
  }
  return 10;
}
function road(land, x, z) {
  const h = Math.abs(z - 5),
    v = Math.abs(x - 7);
  if (land === 'pass') return Math.max(h, x - 10);
  if (land === 'river' || land === 'coast') {
    const n = land === 'river' ? 2 : 1;
    return Math.min(
      Math.max(x - 7, Math.abs(z - 5 + n)),
      Math.max(7 - x, Math.abs(z - 5 - n)),
      Math.max(v, h - n),
    );
  }
  if (land === 'forest') return Math.min(Math.max(h, v - 4), Math.max(Math.abs(v - 4), h - 3));
  if (land === 'tundra') return Math.min(h, Math.max(v, z - 5));
  if (land === 'volcano') return Math.min(h, Math.max(v, 5 - z));
  return Math.min(h, v);
}
function elevation(land, x, z) {
  const gap = channel(land, x, z);
  if (gap < 0.135) return mix(-0.613, 0, smooth((gap + 0.14) * 3.65));
  const dx = Math.abs(x - 7),
    dz = Math.abs(z - 5);
  const edge = Math.max(dx - 7.2, dz - 5.3);
  const r = tile(land, x, z) === 'rock';
  const n = noise(x * 0.47, z * 0.47),
    rough = noise(x * 1.35, z * 1.35);
  const outside = smooth(edge * 0.81);
  let rise = outside * (0.36 + 1.2 * n + 0.5 * rough);
  if (road(land, x, z) < 0.47 && !r && edge < 3) return rise * 0.33;
  if (r) {
    const rim =
      land === 'pass' ? [1, 2, 2, 1, 0, 1, 2, 3, 4, 4, 4, 4, 3, 2, 1][clamp(Math.round(x), 0, 14)] : 0;
    const slope = land === 'pass' ? Math.min(1.35, (dz - rim) * 0.32) : 0.46;
    rise += slope * (0.76 + 1.52 * n + rough * 0.754);
  }
  if (land === 'volcano' && edge > 0) rise += 2.7 * outside * rough;
  if (edge > 1.6)
    rise += smooth((edge - 1.6) / 9) * (0.65 + n * 3.41 + rough * 1.86) * (land === 'plains' ? 0.24 : 1.3);
  // Blend the distant river into a valley instead of cutting sheer walls through the skyline.
  if (land === 'river') rise *= mix(1, smooth((gap - 0.1) * 0.34), smooth((dz - 5.2) * 0.41));
  return rise;
}
function grain(land) {
  // A continuous albedo map gives tiles a common ground surface, with worn tracks
  // and finer detail than the height mesh. Outside the valley, vertex colors take over.
  const snow = land === 'tundra',
    n = 1024,
    bytes = new Uint8Array(n * n * 4);
  const [a, b, , d] = palette[land].map((k) => new T.Color(k).convertLinearToSRGB().multiplyScalar(255));
  const rng = random(374);
  for (let j = 0, k = 0; j < n; j++) {
    const z = (j * 22) / n - 6;
    for (let i = 0; i < n; i++) {
      const x = (i * 22) / n - 4;
      const fleck = rng() - 0.5,
        n1 = noise(x * 0.84, z * 0.84),
        n2 = noise(x * 2.3, z * 2.3),
        n3 = noise(x * 7, z * 7);
      const scale = clamp(n1 * 0.55 + n2 * 0.27 + n3 * 0.19 + fleck * 0.22, 0, 1);
      const track = road(land, x, z) + 0.18 * (n3 - 0.5) + 0.19 * (n2 - 0.5) + fleck * 0.094;
      const wear = 1 - smooth((track - 0.227) * 5.2);
      const edge = channel(land, x, z);
      const amount = clamp(wear * 0.92 + Math.max(0, 0.21 - edge) * 2.3, 0, 1);
      const gain =
        0.87 + n3 * 0.21 + fleck * (snow ? 0.065 : 0.161) + (Math.abs(track - 0.209) < 0.038 ? -0.079 : 0);
      bytes[k++] = Math.min(255, mix(mix(a.r, b.r, scale), d.r, amount) * gain);
      bytes[k++] = Math.min(255, mix(mix(a.g, b.g, scale), d.g, amount) * gain);
      bytes[k++] = Math.min(255, mix(mix(a.b, b.b, scale), d.b, amount) * gain);
      bytes[k++] = 255;
    }
  }
  const tex = new T.DataTexture(bytes, n, n);
  tex.colorSpace = T.SRGBColorSpace;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.magFilter = T.LinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}
function ground(parent, land) {
  const n = 146,
    extent = (i) => {
      const a = (i - n / 2) / 5;
      return Math.abs(a) < 10 ? a : Math.sign(a) * (10 + (Math.abs(a) - 10) ** 2.16);
    };
  const pos = [],
    indices = [],
    uv = [],
    colors = [];
  const rock = new T.Color(palette[land][2]),
    snow = new T.Color(0xdce9f4);
  // Seed each plant on the actual triangles. The noise alone misses the sub-tile relief.
  const anchors = Array.from({ length: 32 * 32 }, () => []);
  const lava = land === 'volcano',
    white = new T.Color(0xffffff);
  for (let j = 0; j <= n; j++)
    for (let i = 0; i <= n; i++) {
      const idx = j * (n + 1) + i;
      const x = 7 + extent(i) + 0.104 * (noise(i, j) - 0.5),
        z = 5 + extent(j) + 0.104 * (noise(j, i + 1) - 0.5);
      const h = elevation(land, x, z);
      const t = noise(x * 3.91, z * 3.91);
      const y = h > 0.06 ? h + Math.min(0.33, h * 0.24) * (t - 0.41) : h;
      pos.push(x, y, z);
      uv.push((x + 4) / 22, (z + 6) / 22);
      const steep = clamp(h * 1.68, 0, 1);
      const crag = rock.clone().multiplyScalar(0.64 + t * 0.61);
      if (!lava)
        crag.lerp(snow, smooth((y + (noise(x, z) - 0.52) * 1.37 - (land === 'tundra' ? 0.58 : 2.67)) / 0.87));
      const col = white.clone().lerp(crag, steep);
      if (channel(land, x, z) < 0.12) col.multiplyScalar(0.62);
      colors.push(col.r, col.g, col.b, steep);
      if (i < n && j < n) indices.push(idx, idx + n + 1, idx + 1, idx + 1, idx + n + 1, idx + n + 2);
    }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.setAttribute('strata', new T.Float32BufferAttribute(colors, 4));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mat = owned(new T.MeshLambertMaterial({ map: grain(land) }));
  mat.onBeforeCompile = valley;
  const mesh = new T.Mesh(geo, mat);
  mesh.receiveShadow = mesh.castShadow = true;
  mesh.customDepthMaterial = terrainDepth;
  parent.add(mesh);
  const point = (i) => vector(pos[3 * i], pos[3 * i + 1], pos[3 * i + 2]);
  // Index triangles by their footprint once for all the vegetation queries.
  for (let i = 0; i < indices.length; i += 3) {
    const a = point(indices[i]),
      b = point(indices[i + 1]),
      c = point(indices[i + 2]);
    const triangle = new T.Triangle(a, b, c);
    for (
      let x = Math.max(-9, Math.floor(Math.min(a.x, b.x, c.x)));
      x <= Math.min(22, Math.floor(Math.max(a.x, b.x, c.x)));
      x++
    )
      for (
        let z = Math.max(-11, Math.floor(Math.min(a.z, b.z, c.z)));
        z <= Math.min(20, Math.floor(Math.max(a.z, b.z, c.z)));
        z++
      )
        anchors[(z + 11) * 32 + x + 9].push(triangle);
  }
  const ray = new T.Ray(vector(), vector(0, -1, 0)),
    hit = vector();
  return (x, z) => {
    ray.origin.set(x, 22, z);
    for (const { a, b, c } of anchors[(Math.floor(z) + 11) * 32 + Math.floor(x) + 9])
      if (ray.intersectTriangle(a, b, c, false, hit)) return hit.y;
    return elevation(land, x, z);
  };
}
function water(parent, land) {
  const geo = new T.PlaneGeometry(83, 83).rotateX(-Math.PI / 2);
  const mat = owned(liquid(land));
  const surface = new T.Mesh(geo, mat);
  surface.position.set(7, -0.095, 5);
  surface.receiveShadow = true;
  parent.add(surface);
}
function pine(s, snow, n) {
  const rng = random(390 + n);
  s.drum(0x5a3825, 0, 0.469, 0, 0.052, 0.023, 0.925, 6);
  const base = [0x125242, 0x18563b, 0x124739, 0x366727][n % 4];
  for (let k = 0; k < 6; k++) {
    const y = 0.19 + 0.152 * k,
      r = 0.39 - k * 0.045;
    const top = [0, y + 0.419, 0],
      points = [];
    for (let j = 0; j < 14; j++) {
      const a = (j * tau) / 14 + k * 0.52,
        wide = r * (j % 2 ? 0.71 : 0.85 + 0.27 * rng());
      points.push([wide * Math.sin(a), y + (j % 2 ? 0.117 : 0) + rng() * 0.069, wide * Math.cos(a)]);
    }
    for (let j = 0; j < 14; j++) {
      const a = points[j],
        b = points[(j + 1) % 14];
      const tone = 0.68 + rng() * 0.6 + k * 0.129;
      s.tri(tint(base, tone), a, b, top);
      if (j % 2 === 0) {
        const left = points[(j + 13) % 14],
          outer = [a[0] * 1.23, a[1] - 0.082, a[2] * 1.23];
        const bud = [a[0] * 0.63, a[1] + 0.213, a[2] * 0.63];
        s.tri(tint(base, tone * 1.36), outer, b, bud);
        s.tri(tint(base, tone * 0.93), left, outer, bud);
      }
      // Independent trailing boughs break up each conical tier.
      const middle = [(a[0] + b[0]) * 0.55, (a[1] + b[1]) * 0.5, (a[2] + b[2]) * 0.55];
      const tip = [middle[0] * (1 + 0.35 * rng()), middle[1] - 0.13 * rng(), middle[2] * (1 + 0.21 * rng())];
      const node = [middle[0] * 0.51, middle[1] + 0.2, middle[2] * 0.51];
      s.tri(tint(base, tone * 0.75), node, a, tip);
      s.tri(tint(base, tone * 1.31), node, tip, b);
      if (snow)
        s.tri(
          0xd3edff,
          [a[0] * 0.86, a[1] + 0.087, a[2] * 0.86],
          [b[0] * 0.86, b[1] + 0.087, b[2] * 0.86],
          [0, y + 0.431, 0],
        );
    }
  }
}
function grove(s, n) {
  s.drum(0x593b2a, 0, 0.379, 0, 0.106, 0.042, 0.779, 7);
  const color = [0x39856a, 0x744592, 0x2d6b52, 0x229475][n % 4];
  const rng = random(n + 194);
  for (let i = 0; i < 5; i++) {
    const x = Math.sin(i * 1.26),
      z = Math.cos(i * 1.26);
    s.beam(0x673923, [0, 0.27 + i * 0.063, 0], [x * 0.42, 0.79, z * 0.42], 0.051, 0.018, 6);
    for (let j = 0; j < 3; j++) {
      const h = 0.68 + j * 0.247 + rng() * 0.12;
      s.stone(
        tint(color, 0.53 + h * 0.56 + rng() * 0.55),
        x * (0.52 - 0.064 * j),
        h,
        z * (0.52 - 0.064 * j),
        0.175,
        0.116 + rng() * 0.13,
        0.184,
        0.21,
        rng() * 3,
      );
    }
  }
  for (let i = 0; i < 6; i++) {
    const a = (i * tau) / 5,
      r = i === 5 ? 0 : 0.258;
    s.stone(
      tint(color, i === 5 ? 1.47 : 0.8 + i * 0.09),
      r * Math.sin(a),
      i === 5 ? 1.114 : 0.854,
      r * Math.cos(a),
      0.35,
      0.37,
      0.38,
      0.33,
      a,
    );
  }
}
function scatter(root, land, low, height) {
  const rng = random(1437),
    snow = land === 'tundra',
    lava = land === 'volcano',
    forest = land === 'forest',
    dry = land === 'plains';
  const batches = new Map(),
    materials = new Map(),
    dummy = new T.Object3D();
  const put = (key, design, x, y, z, w, h = w, d = w, tilt = 0) => {
    const geometry = sculpt(key, design);
    if (!batches.has(geometry)) {
      batches.set(geometry, []);
      materials.set(geometry, key.startsWith('crag') ? boulders : key.startsWith('grass') ? paint : trees);
    }
    dummy.position.set(x, y, z);
    dummy.rotation.set(tilt, rng() * tau, tilt * 0.51);
    dummy.scale.set(w, h, d);
    dummy.updateMatrix();
    batches.get(geometry).push(dummy.matrix.clone());
  };
  const rubble = (x, y, z, w, h, n) =>
    put(
      'crag' + land + n,
      (s) => {
        const stone = palette[land][2];
        s.stone(tint(stone, 0.63 + n * 0.141), 0, 0.26, 0, 0.73, 0.84, 0.674, 0.16, n * 0.93, 0.28);
        s.stone(tint(stone, 0.97 + n * 0.066), 0.24, 0.186, 0.313, 0.593, 0.691, 0.536, 0.3, 0.3);
        if (snow) s.stone(0xe3f5fe, 0, 0.876, 0, 0.566, 0.175, 0.523, 0, 0.34, 0.12);
      },
      x,
      y,
      z,
      w,
      h,
      w,
      rng() * 0.28 - 0.14,
    );
  const density = low ? 0.6 : 1.1;
  for (let i = 0; i < 1540 * density; i++) {
    const x = rng() * 31 - 8.5,
      z = rng() * 29 - 9.5,
      h = height(x, z);
    if (channel(land, x, z) < 0.05 || road(land, x, z) < 0.52) continue;
    const dist = Math.max(Math.abs(x - 7) - 7, Math.abs(z - 5) - 5);
    const kind = tile(land, x, z);
    if (dist < -0.23 && !['rock', 'wood'].includes(kind)) continue;
    if (dist < 0 && kind === 'rock' && h < 0.66) continue;
    const n = Math.floor(rng() * 4);
    if (lava || ((kind === 'rock' || h > 1.67) && rng() < 0.49)) {
      const size = dist < 0 ? 0.14 + rng() * 0.33 : 0.18 + rng() * 0.47;
      rubble(x, h - 0.19, z, size, size * (0.9 + rng() * 0.46), n);
    } else if ((!dry || rng() < 0.16) && h < 3.8) {
      const size = (0.469 + rng() * 0.772) * (kind === 'wood' ? 0.83 : 1);
      put(
        forest ? 'oak' + n : 'pine' + n + snow,
        (s) => (forest ? grove(s, n) : pine(s, snow, n)),
        x,
        h - 0.079,
        z,
        size,
        size * (0.91 + rng() * 0.3),
        size,
      );
    }
  }
  if (forest)
    for (const x of [3, 11])
      for (let z = 1; z <= 9; z++) {
        if (z === 5) continue;
        const i = z % 4;
        put('oak' + i, (s) => grove(s, i), x, 0, z, 0.813);
        light(root, 0x30ffcf, x, 0.333, z + 0.218, 0.922);
      }
  for (let i = 0; i < 1560 * density; i++) {
    const x = rng() * 19 - 2,
      z = rng() * 15 - 2,
      h = height(x, z);
    const edge = channel(land, x, z),
      path = road(land, x, z);
    if (h > 0.025 || edge < 0.022) continue;
    const kind = Math.floor(rng() * 4);
    if (lava || snow || edge < 0.22 || path < 0.485 || rng() < 0.13) {
      const size = (edge < 0.21 ? 0.21 : 0.03) + rng() * (edge < 0.21 ? 0.15 : 0.064);
      if (!snow || rng() < 0.08) rubble(x, h, z, size, size * (path < 0.46 ? 0.22 : 0.514), kind);
    } else {
      put(
        'grass' + land + kind,
        (s) => {
          const gen = random(43 + kind),
            col = dry ? 0xf3b743 : forest ? 0x5fc095 : 0x9ab741;
          for (let k = 0; k < 16; k++) {
            const x = gen() * 0.26,
              z = gen() * 0.26,
              h = gen() * 0.092 + 0.04;
            s.tri(
              tint(col, 0.47 + gen() * 0.72),
              [x, 0, z],
              [x + 0.027, 0, z + 0.014],
              [x + 0.041, h, z + 0.02],
            );
            if (kind === 1 && k % 5 === 0)
              s.stone(forest ? 0xb297ff : k === 0 ? 0xffd46a : 0xfff3d1, x + 0.04, h, z, 0.021);
          }
        },
        x,
        h - 0.008,
        z,
        0.52 + rng() * 0.66,
        dry ? 1.37 : 0.81,
        0.78,
      );
    }
  }
  for (const [geo, matrices] of batches) {
    const mesh = new T.InstancedMesh(geo, materials.get(geo), matrices.length);
    matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
    mesh.receiveShadow = true;
    mesh.castShadow = mesh.material !== paint;
    mesh.customDepthMaterial = terrainDepth;
    root.add(mesh);
  }
}
export function landscape(parent, land, low) {
  const root = group(parent),
    update = [],
    staticRoot = group(root);
  const height = ground(staticRoot, land);
  if (['volcano', 'river', 'coast'].includes(land)) water(root, land);
  scatter(staticRoot, land, low, height);
  if (land === 'river')
    piece(staticRoot, 'crossings', (s) => {
      causeway(s, 3, 3);
      causeway(s, 11, 7);
    });
  for (const pos of realms[land].gates) {
    const x = col(pos),
      z = row(pos);
    const flag = pennant(root, x, 0, z, 0.89, true);
    update.push((t) => (flag.rotation.y = 0.55 * Math.sin(t * 3 + x + z)));
    if (land === 'coast') {
      const craft = ship(root),
        d = x < 7 ? 1 : -1;
      craft.rotation.y = d === 1 ? 0 : Math.PI;
      update.push((t, f) => {
        const returning = f && f.spawned > 0 && f.spawned % 6 === 0;
        const far = returning ? Math.min(f.clock, 2.4 - f.clock) : f && !f.spawned ? f.clock : 0;
        craft.position.set(x - d * (1.42 + far * 1.56), -0.069 + 0.048 * Math.sin(t * 2), z);
        craft.rotation.z = 0.052 * Math.sin(t * 2.34);
      });
    }
  }
  if (land === 'volcano')
    for (const x of [3, 11]) for (let z = 0; z < 11; z += 2) light(root, 0xff6117, x, 0.03, z, 1.91);
  return {
    root,
    staticRoot,
    animate: (t, f) => {
      for (const fn of update) fn(t, f);
    },
  };
}
