import { buildings, moatWater } from './surfaces.js';
import { T, tau, group, piece, random, tint, light, shadow, unlit, halo, paint } from './geometry.js';
import { liveries, livery } from './art.js';

const stone = 0xb7ae99,
  ivory = 0xe2d4b7,
  slate = 0x55596a,
  lead = 0x252d43,
  iron = 0x364253,
  gold = 0xf5bc57,
  oak = 0x764126,
  wood = 0xab6134,
  lightWood = 0xcc8b49;
const pi = Math.PI;
const roofColor = () => liveries[livery][0];
const bannerColor = () => liveries[livery][1];
export const wind = { value: 0 };
const silk = paint.clone();
silk.onBeforeCompile = (shader) => {
  shader.uniforms.wind = wind;
  shader.vertexShader =
    'uniform float wind;\n' +
    shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
    #include <begin_vertex>
    float phase=wind*5.+modelMatrix[3].x*.87+modelMatrix[3].z-position.x*14.;
    transformed.z+=position.x*(.118*sin(phase)+.04*sin(phase*2.2+position.y*11.));
    transformed.y+=position.x*(.031*sin(phase+position.y*5.)-.02);
    transformed.x-=position.x*.031*(1.+cos(phase));
    vNormal=normalize(vNormal + normalMatrix*vec3(.6*position.x*cos(phase),.035,0.));
  `,
    );
};
export function pennant(parent, x, y, z, length = 0.52, red = false) {
  const root = group(parent, x, y, z);
  const pole = piece(root, 'standard', (s) => {
    s.drum(oak, 0, 0.24, 0, 0.012, 0.008, 0.51, 7);
    s.drum(gold, 0, 0.535, 0, 0.025, 0, 0.09, 7);
    s.orb(gold, 0, 0.495, 0, 0.023);
  });
  pole.scale.setScalar(length / 0.52);
  const flag = piece(
    root,
    'banner' + (red ? 'raider' : livery),
    (s) => {
      const a = red ? 0xb82a19 : bannerColor();
      for (let i = 0; i < 20; i++) {
        const end = (j, h) => [
          0.025 * j,
          0.48 - 0.014 * Math.sin(j * 0.27) - h * (0.219 - 0.0027 * j),
          0.015 * Math.sin(j * 0.35),
        ];
        for (const [top, bottom, c] of [
          [0, 0.09, gold],
          [0.09, 0.89, a],
          [0.89, 1, gold],
        ]) {
          const p = end(i, top),
            q = end(i + 1, top),
            r = end(i + 1, bottom),
            d = end(i, bottom);
          s.tri(c, p, q, r);
          s.tri(c, r, d, p);
        }
      }
      const a0 = [0.173, 0.457, 0.021],
        b0 = [0.166, 0.295, 0.021];
      for (const side of [-1, 1]) {
        const c = [0.173 + side * 0.071, 0.376, 0.024];
        s.tri(gold, a0, c, b0);
        s.tri(gold, [0.173, 0.456, -0.018], [c[0], c[1], -0.018], [0.166, 0.296, -0.018]);
      }
    },
    silk,
  );
  flag.scale.setScalar(length / 0.52);
  return flag;
}
function battlements(s, x, z, y, r, n = 10, c = ivory) {
  s.drum(slate, x, y - 0.093, z, r * 0.82, r * 1.04, 0.115, 16);
  s.drum(c, x, y - 0.014, z, r * 1.05, r * 1.05, 0.078, 16);
  s.drum(lead, x, y + 0.027, z, r * 0.86, r * 0.86, 0.009, 16);
  for (let i = 0; i < n; i++) {
    const a = (tau * i) / n;
    s.box(
      c,
      x + r * 0.896 * Math.sin(a),
      y + 0.074,
      z + r * 0.896 * Math.cos(a),
      (r * 3.3) / n,
      0.13,
      r * 0.29,
      0,
      a,
    );
  }
}
function turret(s, x, z, r, h, roof, wall, trim = ivory) {
  s.drum(slate, x, h * 0.12, z, r * 1.16, r, 0.24 * h, 16);
  s.drum(wall, x, h * 0.6, z, r, r, h * 0.8, 16);
  for (const y of [0.21, 0.36, 0.84, 0.93, 1])
    s.drum(y === 0.84 ? slate : trim, x, h * y, z, r * 1.07, r * 1.07, 0.024, 16);
  for (let i = 0; i < 8; i++) {
    const a = (tau * i) / 8,
      b = Math.sin(a),
      d = Math.cos(a);
    s.box(lead, x + b * r * 0.992, h * 0.68, z + d * r * 0.992, r * 0.29, 0.19 * h, 0.012, 0, a);
    if (i % 2 === 0)
      s.box(0xffbc52, x + b * r * 1.025, h * 0.68, z + d * r * 1.025, r * 0.145, h * 0.14, 0.01, 0, a);
  }
  if (roof) {
    s.drum(gold, x, h + 0.025, z, r * 1.26, r * 1.26, 0.034, 16);
    const peak = r * 2.45;
    for (let i = 0; i < 4; i++) {
      const b = 1 - i / 4;
      s.drum(
        tint(roof, 0.84 + i * 0.099),
        x,
        h + 0.047 + (peak * (i + 0.5)) / 4,
        z,
        r * 1.38 * b,
        r * 1.25 * (b - 0.25),
        peak * 0.258,
        12,
      );
    }
    s.drum(gold, x, h + peak + 0.045, z, r * 0.11, 0, r * 0.82, 8);
    s.orb(gold, x, h + peak + 0.087, z, r * 0.115);
  } else battlements(s, x, z, h, r * 1.12, 8, trim);
}
function arch(s, z, h, width, portcullis = false) {
  s.box(lead, 0, 0.19, z, width, 0.38, 0.04);
  for (let i = 0; i <= 10; i++) {
    const a = (pi * i) / 10;
    s.box(
      ivory,
      Math.cos(a) * width * 0.55,
      h + Math.sin(a) * width * 0.55,
      z + 0.02,
      width * 0.21,
      0.08,
      0.07,
      0,
      0,
      a - pi / 2,
    );
  }
  for (const d of [-1, 1]) s.box(ivory, d * width * 0.55, h / 2, z + 0.02, 0.08, h, 0.07);
  s.drum(lead, 0, h, z, width * 0.5, width * 0.5, 0.03, 20, pi / 2);
  for (let i = -3; i <= 3; i++) {
    const y = h + Math.sqrt(1 - (i * i) / 13) * width * 0.44;
    s.box(
      portcullis ? iron : i % 2 ? oak : wood,
      i * width * 0.135,
      y / 2,
      z + 0.036,
      width * (portcullis ? 0.069 : 0.126),
      y,
      0.035,
    );
  }
  for (const y of [0.095, 0.26, 0.36]) s.box(portcullis ? slate : lead, 0, y, z + 0.062, width, 0.03, 0.025);
}
function keep(s, level, style) {
  const home = [stone, 0xeaced0, 0x737591][style],
    trim = [ivory, gold, 0xbabaf1][style],
    roof = roofColor();
  s.box(slate, 0, 0.092, 0, 1.34, 0.18, 1.13);
  s.box(home, 0, 0.35, 0, 1.2, 0.52, 1.02);
  s.box(trim, 0, 0.59, 0, 1.23, 0.05, 1.07);
  const h = 1.15 + 0.15 * (level - 1);
  s.box(home, 0, h * 0.55, -0.065, 0.72, h, 0.65);
  for (const y of [0.65, h - 0.045, h + 0.11]) s.box(trim, 0, y, -0.065, 0.79, 0.056, 0.701);
  for (const d of [-1, 1]) {
    for (let i = -1; i <= 1; i++) {
      s.box(lead, i * 0.19, h - 0.205, d * 0.329 - 0.065, 0.081, 0.207, 0.024);
      s.box(0xffce6b, i * 0.19, h - 0.2, d * 0.343 - 0.065, 0.035, 0.17, 0.009);
      s.box(lead, d * 0.367, h - 0.205, i * 0.19 - 0.065, 0.019, 0.207, 0.08);
    }
    for (let i = -2; i < 3; i++) {
      s.box(trim, i * 0.182, 0.68, d * 0.473, 0.1, 0.141, 0.102);
      s.box(trim, d * 0.556, 0.68, i * 0.172, 0.102, 0.141, 0.089);
    }
    for (const side of [-1, 1]) {
      const x = d * 0.524,
        z = 0.427 * side;
      turret(
        s,
        x,
        z,
        0.164,
        (side === 1 ? 0.735 : 0.958) + 0.105 * (level - 1),
        style === 2 && side === 1 ? null : roof,
        home,
        trim,
      );
      s.box(bannerColor(), x, 0.468, z + 0.165, 0.124, 0.214, 0.012);
      s.tri(
        bannerColor(),
        [x - 0.062, 0.362, z + 0.174],
        [x + 0.062, 0.362, z + 0.174],
        [x, 0.291, z + 0.175],
      );
      for (const sign of [-1, 1]) {
        s.box(gold, x + sign * 0.058, 0.462, z + 0.173, 0.009, 0.21, 0.008);
        s.tri(gold, [x, 0.537, z + 0.175], [x + sign * 0.048, 0.45, z + 0.175], [x, 0.379, z + 0.175]);
      }
      s.box(gold, x, 0.576, z + 0.175, 0.151, 0.018, 0.024);
    }
    if (level > 1 || style === 1) turret(s, d * 0.31, -0.266, 0.113, h + 0.18, roof, home, trim);
  }
  s.drum(roof, 0, h + 0.34, -0.065, 0.615, 0.047, 0.47, 4, 0, pi / 4);
  for (const d of [-1, 1])
    for (const j of [-1, 1]) {
      s.beam(
        gold,
        [d * 0.422, h + 0.108, j * 0.422 - 0.065],
        [d * 0.071, h + 0.542, j * 0.071 - 0.065],
        0.011,
        0.006,
      );
      turret(s, d * 0.352, j * 0.293 - 0.065, 0.082, h + 0.094, roof, home, trim);
    }
  for (const d of [-1, 1]) {
    s.box(trim, d * 0.31, h - 0.101, 0.282, 0.047, 0.379, 0.076);
    for (let j = -1; j < 2; j++) {
      s.box(trim, j * 0.19, h - 0.094, d * 0.337 - 0.065, 0.109, 0.023, 0.053);
      s.box(gold, j * 0.19, h - 0.202, d * 0.363 - 0.065, 0.009, 0.152, 0.013);
    }
  }
  // Carved gables and copper-capped dormers on both faces of the hall.
  for (const side of [-1, 1]) {
    for (const x of [-0.163, 0.163]) {
      const z = side * 0.345 - 0.065;
      s.box(trim, x, h + 0.207, z, 0.125, 0.141, 0.146);
      s.box(lead, x, h + 0.208, z + side * 0.076, 0.077, 0.094, 0.014);
      s.box(0xffc368, x, h + 0.209, z + side * 0.083, 0.04, 0.081, 0.008);
      for (const d of [-1, 1]) {
        s.box(roof, x + d * 0.045, h + 0.314, z, 0.127, 0.023, 0.179, 0, 0, -d * 0.7);
        s.box(gold, x + d * 0.045, h + 0.31, z + side * 0.09, 0.124, 0.012, 0.011, 0, 0, -d * 0.7);
      }
    }
    for (let i = -1; i <= 1; i++) {
      const z = side * 0.365 - 0.065;
      s.box(trim, i * 0.19, h - 0.318, z, 0.115, 0.024, 0.045);
      for (const d of [-1, 1]) {
        s.box(trim, i * 0.19 + d * 0.049, h - 0.206, z, 0.012, 0.205, 0.031);
        s.box(trim, i * 0.19 + d * 0.026, h - 0.093, z, 0.079, 0.019, 0.033, 0, 0, -d * 0.67);
      }
    }
  }
  s.drum(gold, 0, h + 0.113, -0.065, 0.528, 0.511, 0.04, 4, 0, pi / 4);
  turret(s, 0, -0.08, 0.151, h + 0.511, roof, home, trim);
  s.box(home, 0, 0.31, 0.535, 0.59, 0.611, 0.175);
  arch(s, 0.627, 0.297, 0.315);
  for (let i = -2; i <= 2; i++) s.box(trim, i * 0.125, 0.67, 0.584, 0.07, 0.13, 0.093);
  for (let i = 0; i < 3; i++)
    s.box(tint(stone, 1 - 0.07 * i), 0, 0.055 - i * 0.017, 0.732 + i * 0.061, 0.48, 0.082 - i * 0.017, 0.117);
}
function rampart(s, level, mask) {
  const h = 0.39 + level * 0.11;
  const spans = [];
  if (!mask) mask = 3;
  for (let i = 0; i < 4; i++) if (mask & (1 << i)) spans.push(i);
  s.box(stone, 0, h / 2, 0, 0.368, h, 0.368);
  const rng = random(315);
  for (const i of spans) {
    const axis = i > 1,
      d = i % 2 ? 1 : -1;
    const brick = (c, a, y, b, w, h, l) =>
      s.box(c, axis ? b : a * d, y, axis ? a * d : b, axis ? l : w, h, axis ? w : l);
    brick(0x807872, 0.25, 0.077, 0, 0.502, 0.148, 0.428);
    brick(stone, 0.25, 0.152, 0, 0.502, 0.031, 0.437);
    brick(0x796f65, 0.251, h / 2, 0, 0.505, h, 0.321);
    for (const side of [-1, 1]) {
      // Tapered stone supports and corbels under the parapet.
      for (const [y, w, depth, height] of [
        [0.115, 0.129, 0.123, 0.23],
        [h * 0.61, 0.102, 0.091, h * 0.49],
        [h - 0.068, 0.161, 0.122, 0.073],
      ])
        brick(stone, 0.364, y, side * 0.177, w, height, depth);
      for (let j = 0; j < 4 + level; j++)
        for (let k = 0; k < 2; k++) {
          const count = 4 + level;
          brick(
            tint(stone, 0.73 + rng() * 0.36),
            0.125 + 0.25 * k,
            ((j + 0.5) * h) / count,
            0.157 * side,
            0.243,
            (h / count) * 0.93,
            0.04,
          );
        }
    }
    brick(level === 3 ? gold : ivory, 0.25, h, 0, 0.514, 0.052, 0.402);
    for (const k of [0.13, 0.41]) brick(stone, k, h + 0.074, 0, 0.146, 0.12, 0.36);
  }
}
export function causeway(s, x, z) {
  s.box(slate, x, 0.018, z, 1.27, 0.135, 0.84);
  for (let i = -5; i <= 5; i++) s.box(i % 2 ? stone : ivory, x + i * 0.119, 0.09, z, 0.117, 0.043, 0.8);
  for (const d of [-1, 1]) {
    s.box(stone, x, 0.147, z + 0.411 * d, 1.34, 0.175, 0.082);
    for (const a of [-0.57, 0.57]) s.box(ivory, x + a, 0.219, z + 0.411 * d, 0.124, 0.274, 0.141);
  }
}
function machinery(s, k) {
  if (k === 'cannon') {
    s.drum(lead, 0, 0.612, 0, 0.128, 0.104, 0.758, 16, pi / 2 - 0.175);
    s.orb(iron, 0, 0.545, -0.355, 0.132);
    for (const z of [-0.25, -0.08, 0.21, 0.36])
      s.drum(z === 0.36 ? iron : gold, 0, 0.612 + 0.17 * z, z, 0.137, 0.137, 0.046, 16, pi / 2 - 0.175);
    s.drum(0x080b11, 0, 0.677, 0.391, 0.089, 0.089, 0.013, 16, pi / 2 - 0.175);
  } else {
    s.box(oak, 0, 0.6, 0, 0.155, 0.102, 0.84);
    for (const d of [-1, 1]) {
      s.beam(wood, [0, 0.64, 0.208], [d * 0.44, 0.65, 0.024], 0.053, 0.018);
      s.beam(ivory, [d * 0.44, 0.65, 0.024], [0, 0.652, -0.28], 0.009);
    }
    s.beam(gold, [0, 0.65, -0.38], [0, 0.65, 0.445], 0.023);
    s.beam(iron, [0, 0.65, 0.41], [0, 0.65, 0.555], 0.068, 0);
  }
  for (const d of [-1, 1]) {
    s.box(wood, d * 0.15, 0.514, 0, 0.079, 0.138, 0.58);
    s.drum(iron, d * 0.218, 0.47, -0.1, 0.162, 0.162, 0.055, 14, 0, 0, pi / 2);
    s.drum(gold, d * 0.22, 0.47, -0.1, 0.063, 0.063, 0.075, 10, 0, 0, pi / 2);
  }
}
function house(s, kind, level) {
  const farm = kind === 'farm',
    forge = kind === 'forge',
    stall = kind === 'market';
  if (farm) {
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 4; j++)
        s.drum(
          (i + j) % 2 ? 0xe3a33a : 0xffcd65,
          -0.38 + i * 0.11,
          0.119,
          0.16 + j * 0.088,
          0.049,
          0.044,
          0.209,
          5,
        );
    s.drum(ivory, 0, 0.391, -0.105, 0.292, 0.184, 0.76, 12);
    s.drum(roofColor(), 0, 0.923, -0.105, 0.32, 0.025, 0.357, 12);
    s.box(oak, 0, 0.171, 0.15, 0.136, 0.301, 0.073);
    return;
  }
  const roof = forge ? slate : kind === 'market' ? 0xc43e2b : roofColor();
  s.box(stone, 0, 0.27, 0, 0.713, 0.526, 0.613);
  for (const d of [-1, 1]) {
    s.box(oak, 0.323 * d, 0.31, 0.307, 0.054, 0.56, 0.056);
    s.box(oak, 0.323 * d, 0.31, -0.307, 0.054, 0.56, 0.056);
    s.box(lead, 0.183 * d, 0.306, 0.316, 0.091, 0.124, 0.026);
    s.box(0xffad39, 0.183 * d, 0.305, 0.333, 0.061, 0.087, 0.01);
    s.box(oak, d * 0.349, 0.476, 0, 0.051, 0.06, 0.666);
    s.box(wood, 0, 0.5, 0.307 * d, 0.75, 0.068, 0.048);
    s.tri(stone, [-0.34, 0.526, d * 0.306], [0.34, 0.526, d * 0.306], [0, 0.862, d * 0.306]);
    for (let j = 0; j < 6; j++)
      s.box(
        stall && j % 2 ? ivory : tint(roof, 1 - 0.032 * j),
        d * 0.222,
        0.674,
        -0.36 + j * 0.144,
        0.616,
        0.071,
        0.146,
        0,
        0,
        -d * 0.68,
      );
  }
  s.box(oak, 0, 0.143, 0.328, 0.197, 0.295, 0.058);
  if (stall) {
    for (let i = 0; i < 6; i++)
      s.box(i % 2 ? ivory : 0xca3829, -0.31 + 0.124 * i, 0.459, 0.433, 0.125, 0.031, 0.301, 0.39);
    s.box(oak, 0, 0.129, 0.51, 0.68, 0.214, 0.115);
    for (let i = 0; i < 8; i++) s.orb(i % 2 ? 0x88ae34 : 0xc53413, -0.282 + i * 0.078, 0.259, 0.508, 0.044);
  }
  if (forge) {
    s.box(slate, -0.175, 0.506, -0.178, 0.175, 1.04, 0.157);
    s.box(lead, -0.175, 1.02, -0.178, 0.216, 0.086, 0.186);
    s.box(0xed5622, 0, 0.115, 0.36, 0.145, 0.159, 0.011);
    s.box(iron, 0.234, 0.185, 0.434, 0.165, 0.065, 0.104);
    s.box(iron, 0.234, 0.129, 0.434, 0.068, 0.145, 0.071);
  }
  if (kind === 'barracks')
    for (const d of [-1, 1]) {
      s.drum(bannerColor(), d * 0.238, 0.264, 0.364, 0.119, 0.119, 0.042, 10, pi / 2);
      s.drum(gold, d * 0.238, 0.264, 0.396, 0.046, 0.046, 0.029, 10, pi / 2);
    }
  if (level > 1) s.box(gold, 0, 0.53, 0, 0.801, 0.046, 0.731);
}
export const heights = {
  keep: 2.15,
  wall: 0.7,
  moat: 0.1,
  archer: 1.33,
  cannon: 0.81,
  frost: 1.67,
  market: 0.91,
  farm: 1.14,
  barracks: 1.16,
  forge: 1.15,
  ballista: 0.83,
  oil: 0.1,
  cauldron: 0.64,
  spike: 0.38,
  bridge: 0.16,
  gate: 1.07,
};
export function castle(parent, b, mask = 0, style = 0, preview = false, frozen = false) {
  const root = group(parent),
    { kind: k, level: l } = b,
    actions = [];
  const key = [k, l, livery, frozen, k === 'wall' ? mask : '', k === 'keep' ? style : ''].join('/');
  const detail = (name, design) => {
    const m = piece(root, key + name, design, preview ? halo : buildings);
    m.castShadow = m.receiveShadow = !preview;
    return m;
  };
  const fixed = (root.userData.fixed = []);
  if (!preview) fixed.push(shadow(root, k === 'keep' ? 2.78 : 1.86));
  const flag = (x, y, z, size) => {
    const f = pennant(root, x, y, z, size);
    actions.push((t) => (f.rotation.y = 0.32 * Math.sin(3 * t + x) + 0.29));
  };
  const core = detail('core', (s) => {
    if (k === 'keep') return keep(s, l, style);
    if (k === 'wall') return rampart(s, l, mask);
    if (k === 'gate') {
      for (const d of [-1, 1]) turret(s, d * 0.366, 0, 0.136, 0.75 + 0.095 * l, null, stone);
      s.box(stone, 0, 0.663, 0, 0.791, 0.301, 0.288);
      arch(s, 0.121, 0.351, 0.432, true);
      s.box(ivory, 0, 0.779, 0, 0.8, 0.047, 0.331);
      for (const d of [-1, 1]) {
        s.box(roofColor(), 0, 0.854, d * 0.094, 0.801, 0.062, 0.243, d * 0.58);
        s.box(gold, 0, 0.805, d * 0.186, 0.78, 0.019, 0.013);
      }
      s.drum(gold, 0, 0.925, 0, 0.023, 0.023, 0.75, 8, 0, 0, pi / 2);
      s.box(gold, 0, 0.665, 0.157, 0.133, 0.133, 0.034, 0, 0, pi / 4);
      s.box(bannerColor(), 0, 0.665, 0.179, 0.088, 0.088, 0.021, 0, 0, pi / 4);
      s.orb(gold, 0, 0.665, 0.193, 0.023);
      return;
    }
    if (['moat', 'oil', 'bridge', 'spike'].includes(k)) {
      s.box(lead, 0, 0.028, 0, 0.99, 0.046, 0.99);
      s.box(
        frozen
          ? 0x92dbf6
          : k === 'moat'
            ? 0x1784b2
            : k === 'oil'
              ? 0x301b34
              : k === 'bridge'
                ? 0x194160
                : oak,
        0,
        0.055,
        0,
        0.914,
        0.019,
        0.912,
      );
      for (const d of [-1, 1])
        for (let i = 0; i < 6; i++) {
          s.box(k === 'oil' ? wood : slate, d * 0.463, 0.077, -0.407 + i * 0.163, 0.069, 0.09, 0.158);
          if (k === 'spike' || k === 'bridge')
            s.box(iron, -0.406 + i * 0.165, 0.075, d * 0.462, 0.153, 0.084, 0.069);
        }
      if (frozen) {
        for (let i = 0; i < 5; i++) {
          const a = i * 1.24;
          s.beam(0xe1fbff, [0, 0.071, 0], [Math.cos(a) * 0.37, 0.071, Math.sin(a) * 0.39], 0.013, 0.003, 3);
        }
      } else if (k === 'oil')
        for (let i = 0; i < 6; i++)
          s.box(0x976a9e, Math.sin(i * 8) * 0.222, 0.069, -0.358 + i * 0.121, 0.165, 0.004, 0.015);
      return;
    }
    s.box(0x807872, 0, 0.054, 0, 0.824, 0.104, 0.789);
    s.box(stone, 0, 0.106, 0, 0.839, 0.024, 0.801);
    if (k === 'archer') {
      turret(s, 0, 0, 0.312, 0.83 + 0.115 * l, null, stone);
      const y = (0.83 + 0.115 * l) * 0.665;
      for (const d of [-1, 1]) {
        s.box(bannerColor(), 0, y, d * 0.321, 0.156, 0.23, 0.017);
        s.tri(
          bannerColor(),
          [-0.078, y - 0.113, d * 0.326],
          [0.078, y - 0.113, d * 0.326],
          [0, y - 0.178, d * 0.326],
        );
        s.box(gold, 0, y + 0.114, d * 0.326, 0.184, 0.021, 0.034);
        for (const side of [-1, 1]) {
          s.box(gold, side * 0.07, y, d * 0.331, 0.009, 0.226, 0.009);
          s.tri(
            gold,
            [0, y + 0.079, d * 0.334],
            [side * 0.052, y - 0.009, d * 0.334],
            [0, y - 0.093, d * 0.334],
          );
        }
      }
    } else if (k === 'cannon' || k === 'ballista') {
      s.drum(stone, 0, 0.176, 0, 0.425, 0.378, 0.23, 12);
      s.drum(l > 1 ? gold : iron, 0, 0.29, 0, 0.397, 0.398, 0.051, 12);
    } else if (k === 'cauldron') {
      for (const x of [-0.25, 0.25]) s.box(wood, x, 0.277, 0, 0.079, 0.47, 0.283);
      s.drum(iron, 0, 0.365, 0, 0.224, 0.34, 0.362, 14);
      s.drum(lead, 0, 0.56, 0, 0.38, 0.38, 0.05, 14);
      s.drum(0xff6824, 0, 0.587, 0, 0.317, 0.317, 0.01, 14);
    } else if (k === 'frost') {
      s.drum(stone, 0, 0.236, 0, 0.352, 0.241, 0.384, 8);
      s.drum(lead, 0, 0.574, 0, 0.238, 0.148, 0.411, 8);
      for (const y of [0.41, 0.8]) s.drum(gold, 0, y, 0, 0.247, 0.247, 0.062, 8);
      for (let i = 0; i < 5; i++)
        s.drum(
          0x7672c4,
          0.204 * Math.sin((i * tau) / 5),
          0.9,
          0.204 * Math.cos((i * tau) / 5),
          0.067,
          0,
          0.461,
          6,
        );
    } else house(s, k, l);
    if (l > 1) for (const d of [-1, 1]) s.box(gold, d * 0.4, 0.133, 0, 0.041, 0.045, 0.803);
  });
  fixed.push(core);
  if ((k === 'moat' || k === 'bridge') && !frozen && !preview) {
    const pool = piece(root, 'waterline', (s) => s.box(0xffffff, 0, 0.068, 0, 0.908, 0.004, 1), moatWater);
    pool.receiveShadow = true;
  }
  if (k === 'keep') {
    const windows = piece(
      root,
      'illuminated' + l,
      (s) => {
        for (let i = -1; i <= 1; i++)
          for (const d of [-1, 1]) {
            const y = 0.95 + (l - 1) * 0.15;
            s.box(0xffcf65, i * 0.19, y, d * 0.35 - 0.065, 0.037, 0.174, 0.009);
            s.box(0xffcd53, d * 0.382, y, i * 0.19 - 0.065, 0.009, 0.171, 0.037);
          }
      },
      unlit,
    );
    fixed.push(windows);
    actions.push((t, active, night) => (windows.visible = !!night));
    flag(0, 2.095 + 0.15 * (l - 1), -0.081, 0.564);
    if (l === 3) for (const x of [-0.524, 0.524]) flag(x, 1.58, -0.427, 0.38);
  } else if (k === 'archer' || k === 'barracks' || k === 'gate')
    flag(0.286, k === 'archer' ? 1 + 0.11 * l : 0.891, -0.13, 0.37);
  if (k === 'farm') {
    const rotor = detail('rotor', (s) => {
      for (let i = 0; i < 4; i++) {
        const a = (i * pi) / 2;
        s.box(oak, 0.221 * Math.cos(a), 0.221 * Math.sin(a), 0, 0.494, 0.032, 0.035, 0, 0, a);
        s.box(ivory, 0.288 * Math.cos(a), 0.288 * Math.sin(a), 0.018, 0.335, 0.088, 0.016, 0, 0, a);
      }
      s.orb(gold, 0, 0, 0.016, 0.071);
    });
    rotor.position.set(0, 0.72, 0.235);
    actions.push((t) => (rotor.rotation.z = t * 0.56));
  }
  if (k === 'spike') {
    const tips = detail('teeth', (s) => {
      for (let i = -2; i <= 2; i++)
        for (let j = -2; j <= 2; j++) s.drum(0xb8c7ce, i * 0.169, 0.131, j * 0.169, 0.061, 0, 0.286, 6);
    });
    actions.push((t, active) => (tips.scale.y = 1 - 0.84 * active));
  }
  if (k === 'bridge')
    for (const d of [-1, 1]) {
      const deck = detail('deck' + d, (s) => {
        for (let j = 0; j < 4; j++)
          s.box(j % 2 ? wood : lightWood, 0, 0.015, -d * (0.05 + j * 0.104), 0.827, 0.074, 0.102);
      });
      deck.position.set(0, 0.123, d * 0.421);
      actions.push((t, active) => (deck.rotation.x = d * active * 1.27));
    }
  if (k === 'frost') {
    const crystal = detail('crystal', (s) => {
      s.drum(0x34aafa, 0, -0.141, 0, 0.001, 0.191, 0.282, 6);
      s.drum(0x83edff, 0, 0.212, 0, 0.191, 0, 0.424, 6);
    });
    const glow = light(root, 0x269aff, 0, 1.31, 0, 1.45);
    actions.push((t) => {
      crystal.rotation.y = t;
      glow.position.y = crystal.position.y = 1.258 + 0.067 * Math.cos(t * 2);
    });
  }
  let sentry;
  if (k === 'archer') {
    sentry = detail('sentry', (s) => {
      const deck = 0.83 + 0.115 * l;
      for (const side of [-1, 1]) {
        const x = side * 0.036;
        s.box(iron, x, deck + 0.101, 0.105, 0.048, 0.151, 0.05);
        s.box(oak, x, deck + 0.053, 0.124, 0.061, 0.053, 0.094);
        s.box(lead, side * 0.026, deck + 0.391, 0.171, 0.017, 0.012, 0.009);
        s.box(iron, side * 0.059, deck + 0.382, 0.11, 0.023, 0.055, 0.054);
      }
      s.drum(gold, 0, deck + 0.4, 0.106, 0.079, 0.079, 0.012, 10);
      s.drum(oak, 0.048, deck + 0.288, 0.039, 0.036, 0.036, 0.17, 7, 0, 0, -0.24);
      for (let i = 0; i < 3; i++)
        s.drum(ivory, 0.043 + 0.022 * i, deck + 0.37 + i * 0.014, 0.039, 0.007, 0.007, 0.104, 5, 0, 0, -0.24);
      s.drum(0x235847, 0, 1.09 + 0.115 * l, 0.108, 0.061, 0.061, 0.188, 9);
      s.orb(0xe6ac72, 0, 1.216 + 0.115 * l, 0.106, 0.07);
      s.drum(iron, 0, 1.278 + 0.115 * l, 0.106, 0.083, 0.046, 0.108, 9);
      for (const d of [-1, 1])
        s.beam(
          gold,
          [-0.104, 1.161 + 0.115 * l, 0.244],
          [-0.101, 1.16 + 0.115 * l + d * 0.149, 0.171],
          0.014,
          0.008,
        );
      s.drum(gold, 0, 1.15 + 0.115 * l, 0.106, 0.069, 0.069, 0.016, 10);
      for (const d of [-1, 1]) {
        s.beam(oak, [d * 0.051, 1.148 + 0.115 * l, 0.12], [-0.095, 1.159 + 0.115 * l, 0.213], 0.022);
        s.beam(
          ivory,
          [-0.101, 1.16 + 0.115 * l + d * 0.149, 0.171],
          [-0.101, 1.16 + 0.115 * l, 0.134],
          0.004,
        );
      }
    });
  }
  let weapon;
  if (k === 'cannon' || k === 'ballista') {
    const pivot = group(root);
    pivot.rotation.y = -1.26;
    const gun = detail('weapon', (s) => machinery(s, k));
    pivot.add(gun);
    weapon = { pivot, gun };
  }
  const lights = [];
  if (['keep', 'wall', 'gate', 'forge', 'cauldron', 'archer', 'barracks'].includes(k)) {
    const z =
      k === 'keep' ? 0.694 : k === 'cauldron' ? 0 : k === 'gate' ? 0.193 : k === 'wall' ? 0.259 : 0.332;
    const y = k === 'keep' ? 0.41 : k === 'cauldron' ? 0.622 : 0.439;
    const xs = k === 'keep' ? [-0.237, 0.237] : k === 'gate' ? [-0.366, 0.366] : [0.069];
    piece(
      root,
      key + 'flame',
      (s) => {
        for (const x of xs) s.orb(0xffd878, x, y, z, 0.029, 0.065, 0.03);
      },
      unlit,
    );
    fixed.push(
      detail('sconces', (s) => {
        for (const x of xs) {
          if (k !== 'cauldron') s.box(lead, x, y - 0.105, z - 0.061, 0.028, 0.029, 0.138);
          s.drum(lead, x, y - 0.074, z, 0.014, 0.04, 0.09, 8);
          s.drum(gold, x, y - 0.029, z, 0.046, 0.046, 0.015, 8);
          for (let j = 0; j < 5; j++) {
            const a = (j * tau) / 5;
            s.beam(
              iron,
              [x, y - 0.09, z],
              [x + 0.042 * Math.sin(a), y + 0.024, z + 0.042 * Math.cos(a)],
              0.006,
            );
          }
        }
      }),
    );
    for (const x of xs) lights.push(light(root, 0xff9426, x, y, z + 0.038, 0.59));
  }
  let direction = -1.26;
  let open = 0;
  root.userData.update = (t, active, shot, night, dt = 1 / 60, motion = true) => {
    open += (Number(!!active) - open) * (motion ? 1 - Math.exp(-dt * 10) : 1);
    for (const animate of actions) animate(t, open, night);
    const turret = weapon?.pivot || sentry;
    if (turret) {
      if (shot) direction = Math.atan2(shot.x - (b.pos % 15), shot.y - Math.floor(b.pos / 15));
      const turn = direction - turret.rotation.y;
      turret.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * (motion ? 1 - Math.exp(-dt * 29) : 1);
      const kick = motion && shot ? (1 - Math.exp(-shot.age * 85)) * Math.exp(-shot.age * 14) : 0;
      if (weapon) weapon.gun.position.z = -0.19 * kick;
      if (sentry) sentry.position.y = -0.037 * kick;
    }
    for (const glow of lights)
      glow.scale.setScalar((night || k === 'cauldron' ? 1.08 : 0.37) + 0.04 * Math.sin(t * 13));
  };
  if (preview)
    root.traverse((o) => {
      if (o.isMesh) {
        o.material = halo;
        o.castShadow = false;
      }
    });
  return root;
}
