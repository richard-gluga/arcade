import { pi, tau, tint, brass, white, metal, ivory, dark, oak, leaf } from './kit.js';
import { items } from './catalogue.js';

// Each collection has its own frame, textile, accent, hardware and silhouette.
export const schemes = [
  [0xdbae79, 0xe8e1d3, 0x80a599, 0x475754],
  [0x77533d, 0xc9c4a5, 0x58705d, 0x3c3631],
  [0xe4b58c, 0xffedcc, 0x408caa, 0xc47650],
  [0xe5d2ae, 0xb7c8df, 0xc68787, 0xb68955],
  [0x442e2b, 0xd9c3b1, 0x6c786b, 0xd4ac68],
  [0x936547, 0x855445, 0x505b65, 0x353a3d],
  [0x855939, 0xa3ac81, 0xdb897f, 0xc69753],
  [0xfff9e8, 0xacc5ce, 0x48658a, 0xc2a572],
  [0x35313e, 0x236b64, 0xcc856e, 0xe8b458],
  [0x9e6b39, 0xf2e8cf, 0xb77952, 0x62513d],
];
const signs = [-1, 1];
export function collection(k, id) {
  const { type: t, format: n, style: s } = items[id];
  const { box, round, cyl, stick, ball, pot, glow, glass, add, shadow, group, leafball, color } = k;
  const [wood, fabric, accent, trim] = schemes[s];
  const main = color(
    t < 6 || (t >= 18 && t < 21) || (t >= 26 && t <= 31) || t === 36 || t === 37 ? fabric : wood,
  );
  const textile = t <= 5 || (t >= 26 && t <= 31) || t === 36 || t === 37 ? main : fabric;
  const span = [0.78, 1, 1.25, 1.47, 1.15][n],
    scale = [0.93, 0.82, 1, 1.04, 1.03, 1.01, 0.97, 1.05, 0.98, 0.89][s];
  const lift = scale * [0.89, 1, 0.95, 1.1, 1.045][n];
  const frame = s === 5 || s === 8 ? trim : wood;
  const pad = [0, 3, 4, 6, 7, 8].includes(s) ? round : box;
  // Carved, slatted, geometric, woven and fluted fascias used across the suite.
  function face(x, y, z, w, h, c = main) {
    const thick = Math.min(0.044, h * 0.16);
    pad(c, x, y, z, w, h, 0.067);
    k.parts.at(-1).role = 0;
    const line = (u, v, a, b, d = thick) =>
      stick(trim, x + w * u, y + h * v, z + 0.043, x + w * a, y + h * b, z + 0.043, d, 'box');
    if (s === 0) {
      line(-0.46, -0.33, 0.46, -0.33);
      line(-0.46, 0.34, 0.46, 0.34);
    }
    if (s === 1) {
      for (let i = -2; i <= 2; i++) line(i * 0.153, -0.46, i * 0.153, 0.46);
      line(-0.48, 0, 0.48, 0);
    }
    if (s === 2) {
      for (let i = -1; i <= 1; i++)
        add('ring', accent, x + i * w * 0.28, y, z + 0.04, w * 0.23, h * 0.74, 0.05);
    }
    if (s === 3) {
      for (const u of signs) {
        line(-0.41, 0.35 * u, 0.41, 0.35 * u);
        line(0.41 * u, -0.35, 0.41 * u, 0.35);
      }
      for (let a = 0; a < 5; a++)
        ball(
          trim,
          x + Math.sin((a * tau) / 5) * h * 0.1,
          y + Math.cos((a * tau) / 5) * h * 0.1,
          z + 0.054,
          h * 0.15,
          h * 0.15,
          0.04,
        );
    }
    if (s === 4) for (let i = 0; i < 13; i++) line(-0.45 + 0.075 * i, -0.47, -0.45 + 0.075 * i, 0.47, 0.018);
    if (s === 5) for (const u of signs) line(-0.45, u * 0.42, 0.45, -u * 0.42);
    if (s === 6)
      for (let i = -1; i <= 1; i++) for (const u of signs) line(i * 0.3 + u * 0.13, -0.44, i * 0.3, 0.44);
    if (s === 7) for (let i = -3; i <= 3; i++) line(-0.46, i * 0.12, 0.46, i * 0.12, 0.014);
    if (s === 8) for (let i = -4; i <= 4; i++) line(0, -0.46, i * 0.108, 0.45 - Math.abs(i) * 0.045, 0.018);
    if (s === 9)
      for (let i = -4; i <= 4; i++)
        for (const u of signs) line(i * 0.096 - u * 0.056, -0.45, i * 0.096 + u * 0.056, 0.45, 0.016);
  }
  function legs(w, d, h, c = frame) {
    const thickness = s === 1 ? 0.106 : s === 5 ? 0.044 : 0.066;
    for (const x of signs)
      for (const z of signs) {
        const u = x * (w / 2 - 0.078),
          v = z * (d / 2 - 0.075);
        const lean = [0.068, 0, 0.028, 0.02, 0, 0, 0.05, 0.02, -0.063, 0.013][s];
        stick(
          c,
          u + x * lean,
          0.02,
          v + z * lean,
          u,
          h,
          v,
          thickness,
          s === 3 || s === 6 || s === 0 ? 'rod' : 'box',
        );
        k.parts.at(-1).role = 1;
        if (s === 3 || s === 6)
          for (const f of [0.24, 0.78])
            ball(c, u + x * lean * (1 - f), f * h, v + z * lean * (1 - f), 0.093, 0.08, 0.093);
        if (s === 8 || s === 4) cyl(trim, u + x * lean, 0.045, v + z * lean, 0.079, 0.09, 0.079);
      }
    if ([1, 5, 7, 9].includes(s))
      for (const x of signs) box(c, x * (w / 2 - 0.078), 0.055, 0, 0.075, 0.07, d - 0.08);
  }
  function pillow(x, y, z, w = 0.38) {
    round(accent, x, y, z, w, 0.36, 0.16, -0.24, 0, x * 0.18);
    k.parts.at(-1).role = 2;
    ball(trim, x, y, z + 0.085, 0.037, 0.037, 0.025);
  }
  function base(w, d) {
    shadow(0, 0, 1.7 * w, 1.77 * d);
  }
  if (t < 6 || t === 36 || t === 37) {
    const w = span * ([2.1, 0.87, 2, 0.55, 0.73, 1.48][t] ?? (t === 36 ? 0.77 : 0.69)),
      d = t === 36 ? 1.98 : t === 2 ? 1.06 : t >= 3 ? 0.6 : 0.84;
    const y = (t === 36 ? 0.23 : 0.35) * lift,
      h = (t === 3 ? 0.65 : 0.55) * lift;
    base(w, d);
    legs(w, d, y - 0.04);
    face(0, y - 0.065, d / 2 - 0.05, w, 0.125, wood);
    box(wood, 0, y - 0.072, 0, w - 0.01, 0.116, d - 0.03);
    const count = t === 0 || t === 2 || t === 5 ? [2, 3, 4, 5, 2][n] : n === 4 ? 2 : 1;
    for (let i = 0; i < count; i++) {
      const x = ((i + 0.5) / count - 0.5) * w;
      pad(main, x, y + 0.07, 0, w / count - 0.016, 0.156, d);
      k.parts.at(-1).role = 0;
      if (t !== 4 && t !== 5)
        pad(
          t === 3 ? wood : main,
          x,
          y + h * 0.65,
          -d / 2 + 0.048,
          w / count - 0.01,
          h,
          0.16,
          t === 36 ? -0.63 : -0.14,
        );
      if (t === 0 || t === 1 || t === 2) pillow(x, y + 0.295, -d * 0.19, Math.min(0.38, (w / count) * 0.7));
    }
    if (t !== 4 && t !== 5) face(0, y + h * 0.61, -d * 0.5 - 0.07, w, h * 0.83, wood);
    if (![3, 4, 5, 36].includes(t))
      for (const x of signs)
        pad(t === 37 ? wood : main, (x * (w - 0.104)) / 2, y + 0.23, 0, 0.117, 0.28, d * 0.94);
    if (t === 4 || t === 5)
      for (let i = 0; i <= n + 1; i++)
        ball(trim, w * ((i + 0.5) / (n + 2) - 0.5), y + 0.154, 0, 0.032, 0.018, 0.032);
    if (n === 4) box(wood, 0, y + 0.092, 0, 0.08, 0.21, d);
    return;
  }
  if (t < 12 || t === 38) {
    const w = span * ([1.9, 1.18, 1.32, 0.53, 1.45, 0.67][t - 6] ?? 1.31),
      d = t === 6 ? 0.94 : t === 10 ? 0.37 : t === 38 ? 0.89 : 0.59;
    const y = lift * ([0.79, 0.42, 0.75, 0.58, 0.82, 0.48][t - 6] ?? 0.76);
    base(w, d);
    legs(w, d, y - 0.05);
    if (n === 0 || n === 4 || (s === 2 && t === 11)) cyl(main, 0, y - 0.04, 0, w * 1.21, 0.08, d * 1.2);
    else pad(main, 0, y - 0.04, 0, w, 0.08, d);
    face(0, y - 0.153, d / 2 - 0.087, w - 0.13, 0.154);
    if (t === 8 || t === 9 || n === 4) {
      box(wood, (w - 0.47) / 2, y * 0.53, 0, 0.38, y * 0.7, d * 0.84);
      for (let i = 0; i < 3; i++) {
        box(main, (w - 0.47) / 2, y * (0.26 + 0.22 * i), d * 0.43, 0.36, y * 0.2, 0.028);
        ball(trim, (w - 0.47) / 2, y * (0.26 + 0.22 * i), d * 0.47, 0.042, 0.042, 0.042);
      }
    }
    if (n === 3) box(accent, 0, y + 0.005, 0, w * 0.26, 0.013, d * 1.09);
    return;
  }
  if (t < 18 || (t >= 21 && t < 25)) {
    const w = span * ([1.45, 1.8, 1, 0.98, 0.81, 1.25][t - 12] ?? (t === 21 ? 2 : 1.05));
    const h = lift * ([2.11, 0.84, 1.84, 1.3, 1.54, 0.57][t - 12] ?? (t === 23 ? 2.12 : 0.88));
    const d = t === 17 ? 0.27 : t === 14 ? 0.36 : t === 21 ? 0.97 : 0.57;
    if (t !== 17) {
      base(w, d);
      legs(w, d, 0.17);
    }
    const bottom = t === 17 ? 0.02 : 0.135;
    const rows = t === 14 ? 4 + (n % 3) : t === 16 ? 5 : t === 17 ? 2 : t === 13 ? 1 : 2;
    box(wood, 0, (h + bottom) / 2, -d / 2 + 0.025, w, h - bottom, 0.043);
    for (const u of signs) box(main, (u * (w - 0.055)) / 2, (h + bottom) / 2, 0, 0.055, h - bottom, d);
    for (let j = 0; j <= rows; j++)
      box(
        j === rows && t >= 21 ? ivory : main,
        0,
        bottom + ((h - bottom) * j) / rows,
        0,
        w + 0.023,
        0.054,
        d + 0.023,
      );
    if (t === 14 || t === 17) {
      for (let j = 0; j < rows; j++)
        for (let q = 0; q < 3 + n; q++) {
          const b = ((h - bottom) / rows) * (0.56 + (q % 3) * 0.095);
          box(
            [accent, trim, fabric][(q + j) % 3],
            0.103 * q - w / 2 + 0.137,
            bottom + ((h - bottom) * j) / rows + 0.027 + b / 2,
            0,
            0.09,
            b,
            0.204,
          );
        }
      face(0, h, -0.036, w, 0.12, main);
    } else {
      const cols = 1 + (n % 3);
      for (let i = 0; i < cols; i++)
        for (let j = 0; j < rows; j++) {
          const x = w * ((i + 0.5) / cols - 0.5),
            y = bottom + ((h - bottom) * (j + 0.5)) / rows;
          face(x, y, d / 2, w / cols - 0.024, (h - bottom) / rows - 0.023);
          cyl(trim, x, y + 0.094, d / 2 + 0.068, 0.035, 0.157, 0.035, 0, 0, pi / 2);
        }
    }
    if (t === 24) {
      box(frame, 0, h + 0.679, -0.252, w * 0.92, 0.95, 0.074);
      glass(0xcae2e7, 0, h + 0.679, -0.211, w * 0.83, 0.862, 0.012);
      for (const x of signs) ball(trim, x * w * 0.31, h + 0.083, 0, 0.071, 0.071, 0.071);
    }
    if (t === 22 || t === 24) {
      round(t === 22 ? metal : white, 0, h + 0.052, 0, w * 0.7, 0.117, 0.386);
      round(0x96b4bc, 0, h + 0.11, 0, w * 0.61, 0.012, 0.31);
      cyl(trim, 0, h + 0.186, -0.214, 0.04, 0.36, 0.04);
      cyl(trim, 0, h + 0.35, -0.14, 0.036, 0.18, 0.036, pi / 2);
    }
    return;
  }
  if (t < 21) {
    const w = (t === 20 ? 0.81 : 1.66) * span,
      d = t === 20 ? 1.37 : 2.13;
    base(w, d);
    legs(w, d, 0.28);
    box(wood, 0, 0.276, 0, w, 0.238, d);
    face(0, lift * 0.67, -d / 2, w, 0.96 * lift, wood);
    round(ivory, 0, 0.46, 0, w - 0.04, 0.206, d - 0.05);
    pad(main, 0, 0.562, 0.17 * d, w + 0.025, 0.139, 0.676 * d);
    for (const a of signs) round(accent, a * w * 0.238, 0.614, -d * 0.311, w * 0.41, 0.155, 0.42);
    if (t !== 18)
      for (const a of signs)
        for (const b of signs) {
          const h = (t === 19 ? 2.21 : 1.05) * lift;
          cyl(frame, a * w * 0.5, h / 2, b * d * 0.5, 0.063, h, 0.063);
          box(wood, 0, h, b * d * 0.5, w, 0.053, 0.061);
          box(wood, a * w * 0.5, h, 0, 0.059, 0.06, d);
          if (t === 20)
            for (let i = 0; i < 8; i++)
              cyl(wood, a * w * 0.5, h * 0.64, ((i + 0.5) / 8 - 0.5) * d, 0.03, h * 0.7, 0.03);
          else pad(fabric, a * w * 0.46, h * 0.54, b * d * 0.455, 0.235, h * 0.88, 0.19);
        }
    return;
  }
  if (t === 25) {
    base(1.89 * span, 0.89);
    legs(1.5 * span, 0.65, 0.22);
    pot(main, 0, 0.369, 0, 1.93 * span, 0.49, 0.914);
    cyl(white, 0, 0.61, 0, 1.94 * span, 0.068, 0.916);
    add('pool', 0x75bfc7, 0, 0.646, 0, 1.73 * span, 0.017, 0.786);
    face(0, 0.381, 0.406, 0.91 * span, 0.21);
    cyl(trim, 0.64 * span, 0.656, 0, 0.064, 0.45, 0.064);
    return;
  }
  if (t < 29) {
    const h = (t === 26 ? 1.49 : t === 27 ? 0.65 : 0.35) * lift,
      w = 0.44 * span;
    cyl(frame, 0, h / 2, 0, 0.04, h, 0.04);
    cyl(wood, 0, t === 27 ? h : 0.045, 0, w * 0.75, 0.071, w * 0.75);
    const y = t === 27 ? 0 : h;
    const shells = 1 + (n === 4 ? 1 : 0);
    for (let a = 0; a < shells; a++) {
      const x = (a - (shells - 1) * 0.5) * w;
      stick(trim, 0, h * 0.5, 0, x, y, 0, 0.025);
      if (s === 1 || s === 2) ball(main, x, y, 0, w, 0.553, w);
      else pot(main, x, y, 0, w, 0.434, w, pi);
      for (let j = 0; j < s + 3; j++) {
        const u = (tau * j) / (s + 3);
        stick(
          trim,
          x + Math.cos(u) * w * 0.5,
          y - 0.213,
          Math.sin(u) * w * 0.5,
          x + Math.cos(u) * w * 0.35,
          y + 0.213,
          Math.sin(u) * w * 0.35,
          0.015,
        );
      }
      glow(0xffd26a, x, y - 0.233, 0, 0.148, 0.092, 0.139);
      add('halo', 0xffdd89, x, y - 0.24, 0.135, 1.28, 1.28, 1);
    }
    return;
  }
  if (t === 29) {
    const w = 2.2 * span,
      d = 1.56 * lift;
    box(main, 0, 0.024, 0, w, 0.03, d);
    box(accent, 0, 0.044, 0, w - 0.14, 0.014, d - 0.14);
    box(main, 0, 0.056, 0, w - 0.21, 0.013, d - 0.21);
    for (let i = 0; i < s + 2; i++)
      add(
        'ring',
        trim,
        ((i + 0.5) / (s + 2) - 0.5) * w * 0.83,
        0.068,
        0,
        (w * 0.69) / (s + 2),
        d * 0.68,
        0.021,
        pi / 2,
      );
    for (let i = 0; i < 24; i++) box(fabric, ((i + 0.5) / 24 - 0.5) * w, 0.016, 0, 0.023, 0.012, d + 0.14);
    return;
  }
  if (t === 30) {
    round(main, 0, 0.199, 0, 0.51 * span, 0.391 * lift, 0.173);
    for (let i = 0; i <= s; i++)
      ball(trim, ((i + 0.5) / (s + 1) - 0.5) * 0.39 * span, 0.201, 0.087, 0.028, 0.027, 0.021);
    return;
  }
  if (t === 31) {
    cyl(frame, 0, 1.05, 0, 0.048, 2 * span, 0.048, 0, 0, pi / 2);
    for (const a of signs)
      for (let j = 0; j < s + 5; j++) {
        const x = a * span * (0.45 + (0.49 * j) / (s + 5));
        round(j % 2 ? main : tint(main, 0.85), x, 0, 0.043 * (j % 2), 0.183, 2.06, 0.092);
        box(trim, x, -0.426, 0.102, 0.127, 0.067, 0.027);
      }
    return;
  }
  if (t < 34) {
    face(0, 0, 0, 1.34 * span, 1.13 * lift);
    const w = 1.04 * span,
      h = 0.843 * lift;
    if (t === 32) glass(0xa2bac1, 0, 0, 0.087, w, h, 0.066);
    else {
      box(fabric, 0, 0, 0.091, w, h, 0.032);
      ball(accent, 0.16 * span, 0.125, 0.109, 0.29, 0.29, 0.024);
      for (let j = 0; j <= s + 1; j++)
        ball(
          j % 2 ? trim : main,
          (j / (s + 1) - 0.5) * w * 0.69,
          -0.16,
          0.119 + j * 0.003,
          w * 0.31,
          h * (0.28 + (j % 3) * 0.1),
          0.016,
        );
    }
    return;
  }
  if (t <= 35) {
    const w = 0.592 * span,
      h = (t === 35 ? 0.82 : 0.49) * lift;
    pot(main, 0, h / 2, 0, w, h, w);
    cyl(trim, 0, h, 0, w * 1.06, 0.045, w * 1.06);
    if (t === 35) {
      ball(main, 0, h * 0.47, 0, w * 1.26, h * 0.84, w * 1.26);
      cyl(main, 0, h * 0.93, 0, w * 0.58, h * 0.36, w * 0.58);
    }
    for (let j = 0; j < s + 6; j++) {
      const a = (tau * j) / (s + 6);
      if (t === 34)
        leafball(
          j % 2 ? leaf : 0x46693a,
          w * 0.31 * Math.sin(a),
          h + 0.228,
          w * 0.31 * Math.cos(a),
          0.174,
          0.634,
          0.179,
          0.67,
          a,
        );
      else stick(trim, 0, h * 0.17, 0, w * 0.59 * Math.sin(a), h * 0.54, w * 0.59 * Math.cos(a), 0.032);
    }
    return;
  }
  const w = 2.61 * span,
    d = 2.43,
    h = 2.46 * lift;
  base(w, d);
  for (const a of signs) for (const b of signs) cyl(main, a * w * 0.44, h / 2, b * d * 0.44, 0.126, h, 0.126);
  for (const a of signs) face(0, h - 0.171, a * d * 0.44, w, 0.298);
  k.cone(trim, 0, h + 0.28, 0, w * 1.52, 0.79, d * 1.52);
  for (let i = 0; i < 8; i++)
    stick(
      wood,
      0,
      h + 0.691,
      0,
      Math.cos((pi * i) / 4) * w * 0.74,
      h - 0.112,
      Math.sin((pi * i) / 4) * d * 0.74,
      0.064,
    );
}
