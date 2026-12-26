import { pi, tau, tint, pick, oak, dark, white, ivory, metal, brass, leaf, terracotta } from './kit.js';
export function interior(k, i) {
  const { r, box, round, ball, rock, cyl, pot, cone, stick, group, add, color, glass, glow, shadow } = k;
  const sage = 0x6a9180,
    clay = 0xce795c,
    navy = 0x405567,
    linen = 0xefe2c3,
    pink = 0xde9d91;
  const cloth = color([linen, sage, clay, navy, pink, 0xe4ac4a][(i - 48) % 6]),
    wood = color(oak),
    ceramic = color(white);
  function legs(w, d, h, c = dark, size = 0.072, flared = 0) {
    for (const x of [-w / 2, w / 2])
      for (const z of [-d / 2, d / 2])
        stick(c, x * (1 + flared), 0.03, z * (1 + flared), x, h, z, size, 'box');
  }
  function pillow(x, y, z, c, tilt = 0.12, w = 0.44) {
    round(c, x, y, z, w, 0.43, 0.178, -0.21, 0, tilt);
    ball(tint(c, 0.79), x, y, z + 0.088, 0.04, 0.04, 0.032);
  }
  function books(x, y, z, n, stack = false) {
    let u = 0;
    for (let j = 0; j < n; j++) {
      const c = color(pick([sage, clay, navy, pink, ivory, 0xb99e64], r)),
        h = 0.216 + r() * 0.139,
        w = 0.047 + r() * 0.059;
      if (stack) {
        box(c, x, y + u + w / 2, z, h, w, 0.214, 0, r() * 0.33);
        box(white, x, y + u + w / 2, z + 0.01, h - 0.02, w * 0.64, 0.216, 0, 0.104);
      } else {
        box(c, x + u + w / 2, y + h / 2, z, w - 0.005, h, 0.18);
        box(brass, x + u + w / 2, y + h * 0.72, z + 0.09, w * 0.69, 0.013, 0.007);
      }
      u += w;
    }
  }
  function vase(x, y, z, c, s = 1) {
    group(
      x,
      y,
      z,
      0,
      () => {
        ball(c, 0, 0.144, 0, 0.272, 0.281, 0.272);
        cyl(c, 0, 0.291, 0, 0.114, 0.123, 0.114);
        cyl(tint(c, 0.55), 0, 0.354, 0, 0.088, 0.006, 0.088);
      },
      s,
    );
  }
  function lamp(x, y, z, h, c) {
    cyl(brass, x, y + 0.03, z, 0.34, 0.058, 0.34);
    cyl(brass, x, y + h / 2, z, 0.035, h, 0.035);
    pot(c, x, y + h, z, 0.48, 0.36, 0.48, pi);
    cyl(0xffdc85, x, y + h - 0.181, z, 0.41, 0.021, 0.41);
    add('halo', 0xffc566, x, y + h - 0.1, z + 0.22, 1.39, 1.27, 1);
  }
  function sink(x, y, z) {
    round(metal, x, y, z, 0.631, 0.035, 0.39);
    round(0x9daeb0, x, y + 0.016, z, 0.55, 0.03, 0.32);
    cyl(metal, x, y + 0.17, z - 0.223, 0.046, 0.34, 0.046);
    cyl(metal, x, y + 0.337, z - 0.141, 0.043, 0.2, 0.043, pi / 2);
  }
  function screen(x, y, z, w, h) {
    round(color(metal), x, y, z, w, h, 0.059);
    glass(0x1e3246, x, y, z + 0.036, w - 0.067, h - 0.067, 0.029);
    cyl(metal, x, y - 0.5 * h, z, 0.067, 0.26, 0.067);
    box(metal, x, y - 0.5 * h - 0.12, z, 0.46, 0.04, 0.21);
  }
  if (i < 64) {
    const n = i - 48,
      w = [2.22, 1, 2.82, 2.46, 1.67, 0.67, 2.23, 2.12, 0.52, 0.53, 0.44, 1.51, 0.58, 0.65, 0.62, 0.88][n],
      d = n < 8 ? 0.91 : 0.52;
    shadow(0, 0, w * 1.69, d * 1.95);
    if (n === 5 || n === 15) {
      ball(cloth, 0, n === 5 ? 0.242 : 0.32, 0, w, 0.57, w);
      if (n === 15) ball(cloth, 0, 0.541, -0.172, w * 0.86, 0.56, w * 0.69, -0.53);
      else cyl(tint(cloth, 1.15), 0, 0.457, 0, 0.52, 0.111, 0.52);
      return;
    }
    if (n < 8) {
      const count = n === 1 ? 1 : [0, 2, 3].includes(n) ? 3 : 2;
      legs(w - 0.28, d - 0.24, 0.27, oak, 0.094, 0.075);
      round(tint(cloth, 0.81), 0, 0.343, 0, w, 0.304, d);
      for (let j = 0; j < count; j++) {
        const u = (w - 0.27) / count,
          x = (j + 0.5 - count / 2) * u;
        round(cloth, x, 0.52, 0.073, u - 0.018, 0.183, 0.762);
        stick(tint(cloth, 0.78), x - u * 0.43, 0.543, 0.45, x + u * 0.43, 0.543, 0.45, 0.015);
        k.parts.at(-1).role = 3;
        if (n !== 6 && (n !== 7 || j === 0)) round(cloth, x, 0.766, -0.334, u - 0.017, 0.704, 0.305, -0.131);
        if (n === 3)
          for (let a = -1; a <= 1; a++)
            ball(tint(cloth, 0.64), x + a * 0.163, 0.837, -0.172, 0.05, 0.05, 0.053);
      }
      for (const s of [-1, 1]) {
        if (n !== 7 || s < 0) round(cloth, s * (w / 2 - 0.094), 0.58, 0, 0.196, 0.52, d + 0.03);
        if (n !== 1 && n !== 7)
          pillow(s * (w / 2 - 0.413), 0.813, -0.04, s === 1 ? 0xe5a85b : sage, -s * 0.16);
      }
      if (n === 2) {
        round(cloth, 0.87, 0.367, 0.94, 0.98, 0.433, 1.068);
        round(cloth, 0.87, 0.547, 0.935, 0.97, 0.162, 1.04);
      }
    } else {
      const h = n === 10 ? 0.79 : n === 14 ? 0.342 : 0.458;
      if (n === 12) {
        cyl(metal, 0, h / 2, 0, 0.09, h, 0.09);
        for (let j = 0; j < 5; j++)
          stick(metal, 0, 0.11, 0, 0.34 * Math.sin(j * 1.257), 0.04, 0.34 * Math.cos(j * 1.257), 0.053);
      } else legs(w - 0.151, d - 0.133, h, oak, 0.058, 0.24);
      if (n === 10) cyl(cloth, 0, h, 0, w, 0.102, w);
      else round(cloth, 0, h, 0, w, 0.116, d);
      if ([8, 9, 12, 13].includes(n)) {
        for (const x of [-1, 1])
          stick(oak, x * (w / 2 - 0.057), h, -0.211, x * (w / 2 - 0.057), h + 0.51, -0.289, 0.047);
        if (n === 8 || n === 13) {
          for (let a = -2; a <= 2; a++) stick(oak, a * 0.065, h, -0.217, a * 0.065, h + 0.434, -0.269, 0.027);
          round(cloth, 0, h + 0.51, -0.28, w, 0.148, 0.083);
        } else round(cloth, 0, h + 0.322, -0.263, w, 0.427, 0.11, -0.131);
      }
      if (n === 13) for (const x of [-0.253, 0.253]) stick(oak, x, 0.04, -0.49, x, 0.04, 0.44, 0.06);
    }
    return;
  }
  if (i < 72) {
    const n = i - 64,
      [w, h, d] = [
        [1.28, 0.44, 0.67],
        [1.28, 0.77, 1.28],
        [2, 0.791, 0.96],
        [2.53, 0.81, 1.05],
        [0.66, 0.61, 0.56],
        [1.46, 0.793, 0.716],
        [1.43, 0.883, 0.4],
        [0.589, 0.59, 0.494],
      ][n];
    shadow(0, 0, w * 1.58, d * 1.58);
    if (n === 1 || n === 4) {
      cyl(wood, 0, h - 0.043, 0, w, 0.104, w);
      cyl(wood, 0, h * 0.5, 0, w * 0.158, h, w * 0.158);
      cyl(wood, 0, 0.07, 0, w * 0.57, 0.12, w * 0.57);
    } else {
      legs(w - 0.24, d - 0.17, h, n === 0 ? metal : dark, n === 3 ? 0.134 : 0.076);
      round(wood, 0, h - 0.049, 0, w, 0.105, d);
      if ([0, 6].includes(n)) box(wood, 0, 0.15, 0, w - 0.18, 0.046, d - 0.09);
      if (n === 5 || n === 7) {
        box(wood, 0, h - 0.21, 0, w - 0.05, 0.24, d - 0.06);
        ball(brass, 0, h - 0.22, d / 2, 0.068, 0.068, 0.069);
      }
      if (n === 3) box(wood, 0, 0.26, 0, w - 0.14, 0.124, 0.134);
    }
    return;
  }
  if (i < 80) {
    const n = i - 72,
      w = [1.28, 1.54, 1.53, 1.15, 2, 1.18, 1.46, 0.84][n],
      h = [2.17, 0.79, 2.31, 0.72, 0.58, 2.06, 1.09, 1.86][n],
      d = n === 2 ? 0.73 : 0.43;
    shadow(0, 0, w * 1.64, d * 2);
    if (n !== 7) box(tint(wood, 0.51), 0, h / 2, -d / 2, w, h, 0.055);
    for (const s of [-1, 1]) box(wood, s * (w / 2 - 0.04), h / 2, 0, 0.081, h, d);
    const shelves = [5, 2, 1, 2, 1, 4, 3, 4][n];
    for (let j = 0; j <= shelves; j++) {
      const y = 0.08 + ((h - 0.11) * j) / shelves;
      box(wood, 0, y, 0, w, 0.066, d + 0.023);
      if (j === shelves) break;
      if ([0, 1, 7].includes(n)) {
        if (n === 0 || j % 2 === 0) books(-w / 2 + 0.12, y + 0.034, 0.058, n === 0 ? 9 : 5);
        if (j % 2 === 1) vase(w / 2 - 0.29, y + 0.033, 0.031, clay);
      } else if (n === 5) for (let a = -1; a <= 1; a++) vase(a * 0.31, y + 0.051, 0, a === 0 ? ivory : sage);
      else
        for (const s of [-1, 1]) {
          round(
            tint(wood, 1.14),
            s * w * 0.241,
            y + (h / shelves) * 0.456,
            0.031,
            w * 0.47,
            h / shelves - 0.073,
            d,
          );
          ball(
            brass,
            s * (n === 2 ? 0.1 : w * 0.241),
            y + (h / shelves) * 0.45,
            d / 2 + 0.045,
            0.072,
            0.072,
            0.057,
          );
        }
    }
    if (n === 5) for (const s of [-1, 1]) box(wood, s * 0.05, h / 2, d / 2, 0.05, h, 0.087);
    return;
  }
  if (i < 88) {
    const n = i - 80,
      w = [1.83, 1.12, 1.92, 1.17, 0.84, 1.88, 1.22, 2.21][n],
      d = n === 4 ? 1.4 : 2.19;
    shadow(0, 0, w * 1.56, d * 1.51);
    legs(w - 0.23, d - 0.25, 0.34, oak, 0.106);
    const tall = [2, 3, 6].includes(n);
    if (tall || n === 4) legs(w - 0.069, d - 0.069, n === 4 ? 1.1 : 2.01, oak, 0.073);
    if (n === 2)
      for (const s of [-1, 1]) {
        box(oak, (s * (w - 0.06)) / 2, 2, 0, 0.068, 0.094, d);
        box(oak, 0, 2, (s * (d - 0.06)) / 2, w, 0.088, 0.068);
        round(white, s * w * 0.47, 1.21, -d * 0.36, 0.114, 1.74, 0.47);
      }
    if (n === 4)
      for (const s of [-1, 1])
        for (let a = -4; a <= 4; a++) box(white, s * 0.4, 0.672, a * 0.155, 0.032, 0.81, 0.03);
    if (!tall) round(n === 5 ? cloth : oak, 0, 0.55, -d / 2, w, 0.98, 0.154);
    for (const y of n === 3 ? [0, 1.17] : n === 6 ? [1.17] : [0]) {
      round(n === 5 ? cloth : oak, 0, y + 0.318, 0, w, 0.189, d);
      round(white, 0, y + 0.511, 0, w - 0.1, 0.236, d - 0.13);
      round(cloth, 0, y + 0.644, d * 0.146, w - 0.066, 0.174, d * 0.635);
      round(tint(cloth, 0.73), 0, y + 0.732, d * 0.322, w - 0.04, 0.038, 0.337);
      for (const s of [-1, 1])
        round(linen, s * w * 0.226, y + 0.677, -d * 0.312, w * 0.411, 0.191, 0.423, 0.085, 0, -s * 0.077);
    }
    if (n === 3 || n === 6)
      for (let a = 0; a < 6; a++) box(oak, w / 2, 0.18 + a * 0.26, 0.02, 0.13, 0.081, 0.51);
    return;
  }
  if (i < 100) {
    const n = i - 88,
      w = n === 4 || n === 8 ? 1.86 : n === 7 ? 1.15 : 0.94,
      h = n === 3 || n === 7 ? 2.15 : n === 10 ? 0.47 : n === 5 ? 0.83 : 1,
      d = n === 5 ? 0.407 : n === 4 ? 0.94 : 0.729;
    const c = color([sage, sage, navy, ivory, sage, ivory, metal, oak, oak, metal, metal, oak][n]);
    if (n === 6) {
      box(c, 0, 0.517, 0, 0.467, 0.97, 0.34);
      box(c, 0, 0.126, 0, 0.94, 0.224, 0.69);
      return;
    }
    shadow(0, 0, w * 1.41, d * 1.86);
    round(tint(c, 0.79), 0, h / 2, 0, w, h, d);
    const halves = [0, 1, 4, 5, 7].includes(n);
    for (let s = 0; s < (halves ? 2 : 1); s++) {
      const x = halves ? ((s - 0.5) * w) / 2 : 0;
      round(c, x, h * 0.51, d / 2, w * (halves ? 0.479 : 0.968), h - 0.113, 0.067);
      box(brass, halves ? (s - 0.5) * 0.18 : x, h * 0.73, d / 2 + 0.06, n === 3 ? 0.63 : 0.08, 0.033, 0.039);
    }
    if (![3, 5, 7, 10].includes(n)) round(ivory, 0, h, 0, w + 0.056, 0.076, d + 0.085);
    if (n === 1) sink(0, 1.052, 0.061);
    if (n === 2) {
      for (const x of [-0.22, 0.22])
        for (const z of [-0.172, 0.172]) cyl(metal, x, 1.053, z, 0.263, 0.038, 0.263);
      for (let j = -2; j <= 2; j++) ball(brass, j * 0.159, 0.847, 0.413, 0.07, 0.07, 0.07);
    }
    if ([2, 9, 10].includes(n)) glass(0x26394c, 0, h * 0.443, d / 2 + 0.048, w * 0.76, h * 0.466, 0.044);
    if (n === 3) box(metal, 0, h * 0.68, d / 2 + 0.034, w, 0.03, 0.029);
    if (n === 11) {
      round(metal, 0, 1.35, 0, 0.61, 0.65, 0.54);
      box(brass, 0, 1.52, 0.29, 0.48, 0.11, 0.13);
      cyl(white, 0, 1.13, 0.31, 0.14, 0.169, 0.143);
    }
    return;
  }
  if (i < 108) {
    const n = i - 100;
    shadow(0, 0, 1.75, 1.43);
    if (n === 0 || n === 7) {
      const w = n === 0 ? 1.9 : 1.41;
      pot(ceramic, 0, 0.38, 0, w, 0.694, 1.03);
      cyl(0x93d9df, 0, 0.732, 0, w * 0.887, 0.048, 0.877);
      stick(brass, w * 0.39, 0.1, -0.24, w * 0.39, 0.99, -0.24, 0.051);
      stick(brass, w * 0.39, 0.99, -0.24, w * 0.33, 0.99, 0, 0.05);
    } else if (n === 1) {
      box(ceramic, 0, 0.13, 0, 1.22, 0.15, 1.07);
      glass(0x7badbc, 0, 1.18, -0.5, 1.21, 2.22, 0.085);
      for (const x of [-0.58, 0.58]) for (const z of [-0.49, 0.49]) box(metal, x, 1.18, z, 0.05, 2.27, 0.05);
      cyl(brass, 0, 2.13, 0, 0.36, 0.072, 0.356);
      stick(brass, 0, 2.16, 0, 0, 2.16, -0.48, 0.052);
    } else if (n === 2 || n === 4) {
      if (n === 2) round(oak, 0, 0.45, 0, 1.03, 0.785, 0.648);
      else cyl(white, 0, 0.476, 0, 0.225, 0.84, 0.23);
      pot(ceramic, 0, 0.871, 0, 0.893, 0.23, 0.636);
      sink(0, 0.993, 0);
    } else if (n === 3) {
      pot(white, 0, 0.28, 0.117, 0.506, 0.452, 0.643);
      cyl(ceramic, 0, 0.526, 0.117, 0.512, 0.086, 0.684);
      round(ceramic, 0, 0.644, -0.246, 0.61, 0.604, 0.22);
    } else if (n === 5) {
      round(ceramic, 0, 0.533, 0, 0.937, 1.04, 0.782);
      cyl(metal, 0, 0.474, 0.426, 0.673, 0.119, 0.673, pi / 2);
      cyl(navy, 0, 0.474, 0.5, 0.552, 0.089, 0.552, pi / 2);
    } else {
      for (const s of [-1, 1]) box(oak, s * 0.369, 0.855, 0, 0.068, 1.69, 0.064);
      for (let j = 0; j < 5; j++) box(oak, 0, 0.291 + j * 0.316, 0, 0.72, 0.048, 0.064);
      round(cloth, 0, 1.24, 0.073, 0.496, 0.667, 0.067);
    }
    return;
  }
  if (i === 108) {
    round(color(dark), 0, 0.64, 0, 1.66, 1.204, 0.6);
    for (let a = 0; a < 28; a++) {
      box(white, (a - 13.5) * 0.054, 0.817, 0.4, 0.052, 0.033, 0.24);
      if (a % 7 !== 2 && a % 7 !== 6) box(metal, (a - 13) * 0.054, 0.855, 0.344, 0.032, 0.054, 0.154);
    }
    box(dark, 0, 0.774, 0.387, 1.627, 0.093, 0.317);
  } else if (i === 109) {
    for (const s of [-1, 1]) stick(oak, 0.51 * s, 0, 0, 0, 1.89, 0, 0.062);
    stick(oak, 0, 0, -0.593, 0, 1.81, 0, 0.06);
    group(0, 1.167, 0.04, 0, () => interior(k, 129), 0.73);
  } else if (i === 110) {
    legs(1.45, 0.61, 0.8);
    box(wood, 0, 0.789, 0, 1.67, 0.08, 0.79);
    screen(0, 1.26, -0.215, 0.98, 0.6);
    box(metal, 0, 0.851, 0.148, 0.649, 0.044, 0.204);
  } else if (i === 111) {
    round(color(0xd0bca1), 0, 0.73, 0, 1.815, 1.414, 0.536);
    box(dark, 0, 1.42, 0, 1.971, 0.148, 0.69);
    box(0x37242a, 0, 0.64, 0.277, 1.245, 1.026, 0.063);
    for (let j = -3; j <= 3; j++)
      cone(j % 2 ? 0xff873f : 0xffc24a, j * 0.106, 0.408, 0.39, 0.192, 0.23 + r() * 0.563, 0.27);
    add('halo', 0xff7c21, 0, 0.52, 0.54, 2, 1.48, 1);
  } else if (i < 120) {
    if (i === 112 || i === 114) lamp(0, 0, 0, i === 112 ? 1.638 : 0.632, ceramic);
    if (i === 113) {
      cyl(metal, 0, 0.038, 0, 0.56, 0.078, 0.56);
      stick(metal, 0, 0, 0, 0, 1.57, 0, 0.043);
      stick(metal, 0, 1.57, 0, 0.413, 1.8, 0, 0.04);
      pot(color(sage), 0.421, 1.678, 0, 0.424, 0.324, 0.428, pi, 0, 0.41);
    }
    if ([115, 116, 119].includes(i)) {
      cyl(metal, 0, 0.438, 0, 0.027, 0.91, 0.028);
      if (i === 116)
        for (let j = 0; j < 6; j++) {
          const x = 0.483 * Math.sin((j * pi) / 3),
            z = 0.483 * Math.cos((j * pi) / 3);
          stick(color(brass), 0, 0.096, 0, x, 0.109, z, 0.04);
          cyl(0xffdf91, x, 0.214, z, 0.12, 0.24, 0.12);
        }
      else if (i === 119) ball(ceramic, 0, 0, 0, 0.729, 0.768, 0.729);
      else cone(cloth, 0, 0, 0, 0.692, 0.501, 0.694);
    }
    if (i === 117) {
      box(color(metal), 0, 0.1, -0.11, 0.33, 0.56, 0.09);
      glow(0xffce7b, 0, 0.09, 0.033, 0.241, 0.375, 0.26);
      cone(metal, 0, 0.397, 0.041, 0.525, 0.258, 0.539);
    }
    if (i === 118)
      for (let j = -1; j < 2; j++) {
        const h = 0.145 + (j + 1) * 0.091;
        cyl(ceramic, j * 0.153, h / 2, 0, 0.137, h, 0.137);
        ball(0xffab3b, j * 0.153, h + 0.046, 0, 0.064, 0.131, 0.056);
      }
    add('halo', 0xffc255, 0, 0.082, 0.17, 1.52, 1.47, 1);
  } else if (i < 128) {
    if (i === 125) pillow(0, 0.214, 0, cloth);
    else if (i === 126) {
      stick(brass, -1, 2.29, 0, 1, 2.29, 0, 0.046);
      for (const s of [-1, 1])
        for (let a = 0; a < 6; a++)
          round(
            tint(cloth, 0.84 + r() * 0.32),
            s * (0.914 - a * 0.091),
            1.14,
            0.055 * (a % 2),
            0.143,
            2.26,
            0.128,
          );
    } else if (i === 127) {
      for (let j = 0; j < 15; j++) box(cloth, 0, 0.1 * j, 0, 1.42, 0.097, 0.065, -0.135);
    } else {
      const c = color([0xc26b40, 0x78958b, linen, 0xcaa161, 0xa74a3f][i - 120]);
      if (i === 123 || i === 120)
        for (let j = 0; j < 10; j++)
          cyl(j % 2 ? tint(c, 0.8) : c, 0, 0.096 + j * 0.002, 0, 2.46 - 0.234 * j, 0.017, 2.46 - 0.234 * j);
      else {
        box(c, 0, 0.103, 0, 2.52, 0.023, 1.8);
        for (const s of [-1, 1]) {
          box(white, 0, 0.116, s * 0.772, 2.32, 0.008, 0.034);
          box(white, s * 1.16, 0.116, 0, 0.034, 0.008, 1.55);
          for (let j = -12; j <= 12; j++) box(ivory, s * 1.317, 0.1, j * 0.07, 0.12, 0.014, 0.033);
        }
        if (i === 121) for (let j = -3; j <= 3; j++) box(ivory, j * 0.31, 0.119, 0, 0.118, 0.01, 1.55);
        if (i === 124)
          for (let j = -1; j <= 1; j++) {
            box(ivory, j * 0.691, 0.124, 0, 0.439, 0.008, 0.441, 0, 0.785);
            box(navy, j * 0.691, 0.13, 0, 0.278, 0.008, 0.279, 0, 0.785);
          }
      }
    }
  } else if (i <= 131) {
    const print = (n) => {
      box(wood, 0, 0, 0, 1.24, 0.978, 0.067);
      box(white, 0, 0, 0.039, 1.154, 0.893, 0.031);
      box([0x9ebfc0, 0xf4b886, linen][n], 0, 0, 0.057, 1, 0.747, 0.018);
      cyl(n === 0 ? white : clay, 0.154, 0.11, 0.082, 0.39, 0.016, 0.39, pi / 2);
      if (n === 2) {
        box(sage, -0.19, 0, 0.101, 0.392, 0.645, 0.026);
        cyl(navy, 0.093, -0.154, 0.132, 0.29, 0.018, 0.29, pi / 2);
      } else
        for (let j = 0; j < 3; j++)
          cone(
            [sage, pineColor, navy][j],
            (j - 1) * 0.268,
            -0.137 - j * 0.066,
            0.099 + j * 0.016,
            0.468,
            0.46 - j * 0.131,
            0.049,
          );
    };
    if (i === 131)
      for (let j = 0; j < 3; j++) group((j - 1) * 0.774, j === 1 ? 0.24 : 0, 0, 0, () => print(j), 0.583);
    else print(i - 128);
  } else if (i === 132 || i === 134) {
    cyl(wood, 0, 0, 0, 0.984, 0.088, 0.984, pi / 2);
    cyl(i === 134 ? ivory : 0x94b8c1, 0, 0, 0.047, 0.877, 0.061, 0.877, pi / 2);
    if (i === 134)
      for (const a of [-1.139, 0.72])
        stick(metal, 0, 0, 0.09, Math.sin(a) * 0.34, Math.cos(a) * 0.34, 0.09, 0.033);
  } else if (i === 133) {
    box(color(brass), 0, 0, 0, 0.927, 1.44, 0.086);
    glass(0x8ca8ae, 0, 0, 0.057, 0.822, 1.339, 0.047);
  } else if (i === 135) {
    box(wood, 0, 0, 0, 1.37, 0.068, 0.314);
    books(-0.55, 0.04, 0, 5);
    vase(0.35, 0.035, 0, sage);
  } else if (i === 136) books(0, 0, 0, 3, true);
  else if (i === 137) {
    ball(ceramic, 0, 0.126, 0, 0.291, 0.237, 0.248);
    cone(ceramic, 0.15, 0.156, 0, 0.124, 0.224, 0.121, 0, 0, -0.74);
    for (const s of [-1, 1]) pot(white, s * 0.257, 0.076, 0.125, 0.147, 0.13, 0.133);
  } else if (i === 138) {
    pot(ceramic, 0, 0.061, 0, 0.481, 0.125, 0.446);
    for (let j = 0; j < 8; j++)
      ball(
        pick([0xff4b37, 0xffb130, 0xaacf44], r),
        r() * 0.28 - 0.14,
        0.139 + r() * 0.069,
        r() * 0.26 - 0.13,
        0.133,
        0.133,
        0.13,
      );
  } else if (i <= 141) {
    vase(0, 0, 0, ceramic, 1.25);
    if (i === 140)
      for (let j = 0; j < 13; j++) {
        const x = r() * 0.483 - 0.241,
          z = r() * 0.481 - 0.24,
          y = 0.54 + r() * 0.29;
        stick(leaf, 0, 0.37, 0, x, y, z, 0.017);
        ball(pick([pink, ivory, clay], r), x, y, z, 0.111, 0.116, 0.109);
      }
    if (i === 141) {
      vase(0.268, 0, 0.068, clay, 0.822);
      vase(-0.281, 0, 0, sage);
    }
  } else if (i === 142) {
    ball(color(navy), 0, 0.339, 0, 0.441, 0.441, 0.441);
    cyl(brass, 0, 0.107, 0, 0.05, 0.217, 0.05);
    cyl(oak, 0, 0.027, 0, 0.281, 0.054, 0.281);
    add('ring', brass, 0, 0.339, 0, 0.563, 0.563, 0.563, 0, 0.48);
  } else if (i === 143) {
    box(wood, 0, 0.071, 0, 0.52, 0.142, 0.45);
    cyl(metal, 0, 0.154, 0, 0.395, 0.036, 0.395);
    cyl(clay, 0, 0.18, 0, 0.112, 0.014, 0.112);
  } else if (i === 144) screen(0, 0.562, 0, 1.543, 0.87);
  else if (i === 145) {
    box(metal, 0, 0.019, 0, 0.51, 0.035, 0.337);
    glass(color(navy), 0, 0.163, -0.186, 0.51, 0.336, 0.035, -0.23);
  } else if (i === 146) {
    glass(color(0x35979b), 0, 0.38, 0, 1.115, 0.625, 0.429);
    for (const y of [0.061, 0.697]) box(metal, 0, y, 0, 1.18, 0.073, 0.51);
    for (let j = 0; j < 5; j++) {
      const x = r() * 0.78 - 0.39,
        y = 0.22 + r() * 0.31;
      ball(0xff9237, x, y, 0.22, 0.18, 0.09, 0.051);
      cone(0xff9237, x + 0.106, y, 0.221, 0.102, 0.103, 0.053, 0, 0, pi / 2);
    }
  } else if (i === 147) {
    pot(wood, 0, 0.096, 0, 0.678, 0.153, 0.21);
    stick(dark, 0, 0, 0, 0, 0.689, 0, 0.022);
    cone(white, -0.06, 0.413, 0, 0.39, 0.449, 0.048);
  } else if (i < 156) {
    const c = color(leaf),
      p = [0.56, 0.37, 0.34, 0.21, 0.45, 0.436, 0.26, 0.21][i - 148];
    pot(i === 148 ? ivory : terracotta, 0, p * 0.433, 0, p, p * 0.866, p);
    cyl(dark, 0, p * 0.87, 0, p * 0.926, 0.019, p * 0.926);
    if (i === 151) {
      for (let a = -1; a <= 1; a++)
        round(c, a * 0.081, 0.324, 0, 0.089, a ? 0.207 : 0.426, 0.104, 0, 0, -a * 0.356);
    } else
      for (let j = 0; j < 14; j++) {
        const a = j * 2.4,
          y = p * (i === 154 ? -0.18 - r() * 2 : 1.5 + r() * (i === 150 ? 0.87 : 2.2)),
          x = Math.sin(a) * p * 0.81,
          z = Math.cos(a) * p * 0.81;
        stick(leaf, 0, p * 0.84, 0, x, y, z, 0.016);
        const w = p * (i === 149 ? 0.19 : i === 152 ? 0.367 : 0.73);
        ball(
          i === 155 ? color(pink) : tint(c, 0.7 + r() * 0.59),
          x,
          y,
          z,
          w,
          i === 149 ? p * 1.641 : w * 0.257,
          w * 1.41,
          0.632,
          a,
        );
      }
    if (i === 154) for (const s of [-1, 1]) stick(oak, p * 0.5 * s, p * 0.83, 0, 0, 1.06, 0, 0.021);
  } else if (i === 156) {
    pot(wood, 0, 0.231, 0, 0.545, 0.456, 0.532);
    for (let j = 0; j < 6; j++)
      cyl(tint(wood, 0.76), 0, 0.07 + j * 0.071, 0, 0.43 + j * 0.024, 0.014, 0.43 + j * 0.024);
  } else if (i === 157) {
    cyl(wood, 0, 0.936, 0, 0.07, 1.87, 0.071);
    cyl(wood, 0, 0.046, 0, 0.476, 0.096, 0.476);
    for (let a = 0; a < 6; a++) stick(wood, 0, 1.4, 0, Math.sin(a) * 0.29, 1.695, Math.cos(a) * 0.29, 0.048);
  } else if (i === 158)
    for (let j = 0; j < 10; j++)
      cyl(wood, (j % 4) * 0.144 - 0.2, Math.floor(j / 4) * 0.15 + 0.086, 0, 0.144, 0.42, 0.144, pi / 2);
  else {
    ball(cloth, 0, 0.118, 0, 1.147, 0.226, 0.903);
    add('ring', cloth, 0, 0.213, 0, 1.08, 0.9, 2.4, pi / 2);
  }
}
const pineColor = 0x385a55;
