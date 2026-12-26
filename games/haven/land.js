import * as T from './engine.js';
import { kit, batch, discard, pi, tau, leaf, pine, ivory, oak, dark, pick, random, tint } from './kit.js';
import { elevation, tile, insideLoop, footprint } from './design.js';
import { surfaceMaterial } from './surfaces.js';
import { garden } from './garden.js';

export const sites = [
  'Rosehill meadow',
  'Ocean cliffs',
  'Snowy mountains',
  'Cherry valley',
  'Tropical island',
  'Woodland lake',
  'Tuscan vineyard',
  'City penthouse',
  'Desert oasis',
];
export const seasons = ['Spring', 'Summer', 'Autumn', 'Winter'];
const soil = [0x91b653, 0xc6a671, 0x744434, 0xf9dda2, 0x329ba3, 0xe1dacb, 0x998e82, 0x87522e, 0x61963d];
const waterSites = [1, 4, 5, 8];
export function landscape(scene, mats) {
  const groundGeometry = new T.PlaneGeometry(42, 42, 84, 84);
  groundGeometry.rotateX(-pi / 2);
  const count = groundGeometry.attributes.position.count;
  const colors = new T.Float32BufferAttribute(new Float32Array(count * 3), 3);
  groundGeometry.setAttribute('color', colors);
  const groundMat = new T.MeshLambertMaterial({ vertexColors: true });
  groundMat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, mats.uniforms);
    sh.vertexShader =
      'varying vec3 soilPos;\n' +
      sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nsoilPos=position;');
    sh.fragmentShader =
      'uniform float wet, snowCover, rain, seconds;varying vec3 soilPos;\n' +
      sh.fragmentShader.replace(
        '#include <color_fragment>',
        `
   #include <color_fragment>
   float patchiness=.47+.19*sin(soilPos.x*2.6+sin(soilPos.z*2.))+.22*sin(soilPos.z*1.42+sin(soilPos.x*3.1))+.08*cos(soilPos.z*9.);
   float puddle=smoothstep(.65,.82,patchiness)*wet;
   diffuseColor.rgb*=1.-.35*wet;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.28,.35)+.04*rain*sin(soilPos.x*52.+seconds*4.),puddle*.68);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.89,.93,1.),.96*smoothstep(.21,.81,snowCover+patchiness*.39-.18));
   vec2 q=floor(soilPos.xz*58.);
   diffuseColor.rgb*=.88+.23*fract(52.982*fract(dot(q,vec2(.06711,.00583))))+.044*sin(soilPos.x*3.+sin(soilPos.z*6.));
  `,
      );
  };
  const ground = new T.Mesh(groundGeometry, groundMat);
  ground.receiveShadow = true;
  scene.add(ground);
  let previous = '',
    relief = '',
    context,
    water;
  function base(plot, cellar) {
    const site = plot.site || 0,
      season = plot.season || 0;
    const winter = season === 3 || site === 2;
    const stamp = [site, season].join();
    if (stamp !== previous) {
      previous = stamp;
      discard(context);
      context = scenery(mats, site, season);
      scene.add(context);
    }
    context.visible = !cellar;
    const holes = plot.items.filter((p) => p.f < 0 && p.plan && p.i < 32).map(footprint);

    const key = [stamp, plot.land, cellar, JSON.stringify(holes)].join(':');
    if (key === relief) return;
    relief = key;
    const pos = groundGeometry.attributes.position,
      c = new T.Color();
    const baseColor = [
      soil[0],
      0x91a95a,
      0xdce8ee,
      0x96b35d,
      0xf0d49b,
      0x6f9043,
      0xa4ab4e,
      0xaaa5a0,
      0xe5b575,
    ][site];
    const wet = [];
    const stone = new T.Color(0x716c67),
      ice = new T.Color(0xf3f7fc),
      bank = new T.Color(0xd7bd8d);
    const reeds = kit(743);
    const random = reeds.r;
    const isWet = (x, z) => (tile(plot.land, Math.round(x + 20), Math.round(z + 20)) & 15) === 4;
    for (let j = 0; j < count; j++) {
      const x = pos.getX(j),
        z = pos.getZ(j),
        id = tile(plot.land, Math.round(x + 20), Math.round(z + 20)) & 15;
      let h = elevation(plot.land, x, z) - 0.01;
      if (holes.some((loop) => insideLoop({ x, z }, loop)) || cellar) h = -6.14;
      pos.setY(j, h);
      c.set(id ? soil[id] || baseColor : baseColor);
      if (!id && season === 2) c.lerp(new T.Color(0xc78843), 0.37);
      if (id === 5 && h > 1) {
        const ridge = 0.5 + 0.5 * Math.sin(x * 4 + 2 * z + Math.sin(4 * z) + h * 2);
        c.lerp(stone, 0.44 + 0.54 * ridge);
        const cap = h + 0.34 * Math.sin(2 * x + z) - 0.22 * Math.cos(z * 2.4);
        c.lerp(ice, Math.min(1, Math.max(0, (cap - 3.35) * 1.74)));
      }
      if (id === 4) c.lerp(bank, 0.87);
      if (winter) c.lerp(new T.Color(0xeff6ff), 0.87);
      c.multiplyScalar(
        0.97 + 0.067 * Math.sin(x * 0.55 + z * 0.77) + 0.056 * Math.sin(z * 2.56 + Math.sin(x * 4.51)),
      );
      colors.setXYZ(j, c.r, c.g, c.b);
    }
    // One continuous reflective sheet meets the sloping riverbed. Keep
    // nearby dry depressions dry, and shade shallows from the bed depth.
    const shores = [];
    for (let x = -20; x <= 20; x++)
      for (let z = -20; z <= 20; z++) {
        const paint = tile(plot.land, x + 20, z + 20) & 15;
        const h = elevation(plot.land, x, z);
        if (paint === 4) wet.push([x, z]);
        else if (
          (paint === 1 || paint === 6 || paint === 3) &&
          h >= 0 &&
          (isWet(x - 1, z) || isWet(x + 1, z) || isWet(x, z - 1) || isWet(x, z + 1))
        )
          shores.push([x, z]);
        if (paint === 5 && h > 1.1 && h < 3.9 && random() < 0.26) {
          const scale = 0.5 + random() * 1.15;
          for (let j = 0; j < 4; j++) {
            const a = x + random() * 0.8 - 0.4,
              b = z + random() * 0.8 - 0.4;
            const d = scale * (1 - 0.16 * j),
              y = elevation(plot.land, a, b);
            reeds.add(
              'stone',
              tint(y > 3.48 ? 0xe0e0e0 : 0x837972, 0.65 + 0.6 * random()),
              a,
              y - 0.28 * d,
              b,
              d,
              1.52 * d,
              d * 0.81,
              0.37,
              random() * pi,
            );
          }
        }
      }
    for (const [x, z] of shores) {
      const clump = random() > 0.62;
      for (let j = 0; j < 4; j++) {
        const a = x + (random() - 0.5) * 0.54,
          b = z + (random() - 0.5) * 0.54;
        const y = elevation(plot.land, a, b);
        if (clump) {
          const h = 0.28 + random() * 0.52;
          reeds.cone(
            j % 2 ? 0x7f963d : 0xa9af51,
            a,
            y + h / 2 - 0.04,
            b,
            0.064,
            h + 0.08,
            0.082,
            0,
            0,
            random() * 0.49 - 0.245,
          );
          if (j === 1) reeds.cyl(0x8c593a, a, y + h, b, 0.043, 0.16, 0.043);
        } else {
          const d = 0.13 + random() * 0.27;
          reeds.rock(
            pick([0xd3b993, 0x8e8a7b, 0xb2afa5], random),
            a,
            y,
            b,
            d,
            d * 0.62,
            d * 0.82,
            0,
            random() * pi,
          );
        }
      }
    }
    pos.needsUpdate = colors.needsUpdate = true;
    groundGeometry.computeVertexNormals();
    groundGeometry.computeBoundingSphere();
    discard(water);
    water = batch([{ parts: reeds.parts }], mats);
    if (wet.length && !cellar) {
      const geometry = groundGeometry.clone();
      const surface = geometry.attributes.position,
        tone = geometry.attributes.color;
      const deep = new T.Color(0x167b90),
        shallow = new T.Color(0x6adecd),
        foam = new T.Color(0xd6ffea);
      const indices = [],
        coverage = new Uint8Array(count);
      for (const [x, z] of wet) {
        const center = (z + 21) * 2 * 85 + (x + 21) * 2;
        for (let oz = -2; oz <= 2; oz++) for (let ox = -2; ox <= 2; ox++) coverage[center + oz * 85 + ox] = 1;
      }
      for (let i = 0; i < count; i++) {
        const x = pos.getX(i),
          z = pos.getZ(i),
          h = pos.getY(i);
        surface.setY(i, -0.05);
        c.copy(deep).lerp(shallow, Math.min(1, Math.max(0, 1 + h * 1.02)));
        if (h > -0.19) c.lerp(foam, 0.69);
        c.multiplyScalar(0.94 + 0.075 * Math.sin(2 * x + 3 * z));
        tone.setXYZ(i, c.r, c.g, c.b);
        if (
          i % 85 < 84 &&
          i < count - 85 &&
          coverage[i] &&
          coverage[i + 1] &&
          coverage[i + 85] &&
          coverage[i + 86]
        )
          indices.push(i, i + 85, i + 1, i + 85, i + 86, i + 1);
      }
      geometry.setIndex(indices);
      geometry.computeVertexNormals();
      geometry.computeBoundingSphere();
      const original = surfaceMaterial(mats, 'water', 15),
        mat = original.clone();
      mat.onBeforeCompile = original.onBeforeCompile;
      mat.customProgramCacheKey = original.customProgramCacheKey;
      mat.vertexColors = true;
      const sheet = new T.Mesh(geometry, mat);
      sheet.receiveShadow = true;
      sheet.userData = { owned: true, temporary: true };
      water.add(sheet);
    }
    water.visible = !cellar;
    scene.add(water);
  }
  // Omit distant scenery on the camera side when orbiting. Keep the
  // foreground terrain continuous, including at the widest phone zoom.
  function frame(camera, free) {
    const forward = camera.getWorldDirection(new T.Vector3());
    const len = Math.hypot(forward.x, forward.z);
    for (const mesh of context?.children || []) {
      const attr = mesh.instanceMatrix;
      if (!attr) continue;
      const values = attr.array,
        original = (mesh.userData.original ??= values.slice());
      let dirty = false;
      for (let i = 0; i < values.length; i += 16) {
        const x = original[i + 12],
          z = original[i + 14];
        if (Math.hypot(x, z) < 30) continue;
        const obstructs = !free && len > 0.33 && x * forward.x + z * forward.z < -len * 22;
        const y = obstructs ? -150 : original[i + 13];
        if (values[i + 13] !== y) {
          values[i + 13] = y;
          dirty = true;
        }
      }
      if (dirty) {
        attr.needsUpdate = true;
        mesh.frustumCulled = false;
      }
    }
  }
  return { base, ground, frame };
}
function scenery(mats, site, season) {
  const k = kit(737 + site),
    { r, box, cyl, ball, cone, rock, leafball, group } = k;
  const wet = waterSites.includes(site);
  const high = site === 1 || site === 7;
  const land = [0x8fae4f, 0x6d9660, 0xd9e8ee, 0x769e51, 0xefd39b, 0x688245, 0xb3ae55, 0x91918c, 0xd89d5e][
    site
  ];
  if (!site) return new T.Group();
  if (wet) k.add('water', site === 4 ? 0x2fbcca : 0x4188a5, 0, site === 1 ? -2.82 : -0.86, 0, 234, 0.21, 234);
  else box(land, 0, site === 7 ? -18.44 : -0.45, 0, 210, 0.602, 210);
  if (site === 7) {
    box(0x49505d, 0, -9.13, 0, 42, 18, 42);
    for (let j = 0; j < 4; j++)
      group(0, 0, 0, (j * pi) / 2, () => {
        for (let a = 0; a < 21; a++) {
          box(0x38383c, a * 2 - 20, 0.549, 20.88, 0.05, 1.09, 0.076);
          k.glass(0x89bfcd, a * 2 - 19, 0.51, 20.9, 2, 1, 0.023);
        }
        box(ivory, 0, 1.08, 20.88, 42, 0.07, 0.084);
      });
  } else {
    box(land, 0, high ? -5.15 : -0.62, 0, 42, high ? 10 : 1, 42);
    if (wet)
      for (let a = 0; a < 4; a++)
        group(0, 0, 0, (a * pi) / 2, () => {
          for (let j = -10; j <= 10; j++) {
            k.add(
              'stone',
              site === 1 ? 0x978374 : land,
              j * 2,
              high ? -2.34 : -1.03,
              20.65,
              5,
              high ? 4.89 + r() * 0.68 : 2.37,
              2.6 + r() * 2.6,
            );
            if (high) ball(land, j * 2, -0.184, 20.26, 4.25, 0.85, 2 + r() * 2.47);
          }
        });
  }
  for (let j = 0; j < 68; j++) {
    const a = (tau * j) / 68,
      d = site === 7 ? 34 + 20 * r() : 43 + 31 * r(),
      x = d * Math.sin(a),
      z = d * Math.cos(a);
    if (site === 7) {
      const h = 12 + r() * 26;
      const color = pick([0x415573, 0x74929d, 0x738899, 0xb6c0b7, 0x817c81], r);
      box(color, x, -18 + h / 2, z, 6, h, 5);
      box(0x636b77, x, h - 17, z, 2, 2, 1.8);
      for (let b = 0; b < h / 2; b++) {
        const glow = r() < 0.16 ? k.glow : box;
        glow(glow === box ? 0x9cbfcd : 0xffcc80, x, -17 + 2 * b, z - Math.sign(z) * 2.51, 5.41, 0.62, 0.035);
        box(0x9cbfcd, x - Math.sign(x) * 3.01, -17 + 2 * b, z, 0.035, 0.62, 4.42);
      }
    } else if (!(wet && z < 0 && site !== 5 && site !== 8)) {
      const h = site === 2 ? 16 + 22 * r() : 5 + 11 * r();
      if (site === 2 || site === 3) {
        const w = 16 + 14 * r();
        cone(site === 3 ? 0x819a87 : 0x778792, x, h / 2 - 3, z, w, h, w);
        cone(0xf0f6fe, x, h * 0.832 - 2.95, z, w * 0.352, h * 0.34, w * 0.352);
      } else ball(tint(land, 0.77 + r() * 0.33), x, -3.32, z, 21, h * 1.88, 18);
    }
  }
  if (site === 1) {
    // Two projecting bluffs frame a view across the bay.
    for (const sign of [-1, 1]) {
      const x = sign === 1 ? 13 : -32;
      for (let j = 0; j < 18; j++) {
        const z = -37 - r() * 6;
        const y = 0.6 + r() * 1.5;
        const u = x + sign * j * 0.8;
        rock(0x907868, u, y - 5, z, 6, 12, 9);
        ball(0x728742, u, y, z, 5, 0.93, 6);
        if (j % 4 === 0) cone(0x435f49, u, y + 1.6, z, 0.91, 3.45, 0.95);
      }
    }
    const x = -32,
      z = -39;
    cyl(ivory, x, 4.46, z, 2.07, 6.55, 2.07);
    for (const y of [3.4, 6.36]) cyl(0xc65137, x, y, z, 2.08, 1.44, 2.08);
    cyl(dark, x, 7.97, z, 2.7, 0.46, 2.7);
    cyl(0xffd991, x, 8.68, z, 1.74, 1.19, 1.74);
    cone(0x943b30, x, 9.82, z, 2.59, 1.32, 2.59);
    for (const x of [-22, 0, 20]) {
      const z = -49 - r() * 7;
      ball(ivory, x, -2.8, z, 3.84, 1.31, 1.42);
      cyl(dark, x, -0.48, z, 0.092, 4.86, 0.092);
      k.stick(ivory, x, 0.29, z, x + 1.45, -1.77, z, 0.87, 'box');
    }
  }
  if (site === 4 || site === 1 || site === 8) {
    for (let j = 0; j < 11; j++) {
      const x = (j % 2 ? 1 : -1) * (20.35 + r() * 0.48),
        z = -18 + r() * 36;
      group(x, 0.04, z, j, () => garden(k, site === 1 ? 163 : 169), 0.8 + r() * 0.52);
    }
  }
  const species = [161, 163, 166, 160, 169, 165, 163, 163, 169][site];
  for (let j = 0; j < 64; j++) {
    const a = (tau * j) / 64,
      d = 22.4 + r() * 5;
    const x = d * Math.sin(a),
      z = d * Math.cos(a);
    if (site === 7 || Math.max(Math.abs(x), Math.abs(z)) < 21.1) continue;
    if (wet && site !== 8 && site !== 5) continue;
    if (site === 6) {
      for (let b = 0; b < 4; b++) leafball(0x66823f, x + b * 0.42, 0.63, z, 1, 1.37, 1);
      continue;
    }
    if (site === 8 && j % 4) continue;
    group(x, wet ? -0.62 : -0.33, z, a, () => garden(k, species), 0.87 + r() * 0.73);
  }
  if (site === 6) {
    for (let i = 0; i < 12; i++)
      for (let j = 0; j < 16; j++) {
        const x = -20 + j * 2.64,
          z = -23 - i * 1.93;
        box(dark, x, 0.619, z, 0.086, 1.46, 0.086);
        leafball(i % 2 ? 0x798f3c : 0x587836, x, 1.07, z, 3.02, 1.104, 1.24);
      }
    for (const x of [-18, -14, 14, 18]) group(x, 0, -20.93, 0, () => garden(k, 163), 1.53);
  }
  if (site === 8) k.add('pool', 0x31b8ae, -18, 0.025, -17, 13, 0.12, 10);
  return batch(
    [
      {
        parts: k.parts
          .filter((p) => !['bud', 'ao', 'halo'].includes(p.key))
          .map((p) =>
            p.key === 'water' || p.key === 'pool'
              ? { ...p, surface: 15 }
              : p.key === 'leaf' && (season === 3 || site === 2)
                ? { ...p, c: 0xe0edfc }
                : p,
          ),
      },
    ],
    mats,
    { cast: false },
  );
}
