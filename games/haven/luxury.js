import { pi, tau, brass, metal, white, oak, ivory, dark } from './kit.js';

// Shared fittings are drawn in metres, both independently and inside suites.
const ink = 0x1a2130,
  steel = 0x8999a9,
  aqua = 0x4bede7,
  red = 0xe43c49,
  berry = 0x81233b,
  frost = 0xcee9f2,
  grape = 0x483975,
  rose = 0xff479b,
  sand = 0xeac59c,
  coal = 0x10111a;
const sides = [-1, 1];
export function luxury(k, n) {
  const { box: B, round: R, ball: O, cyl: C, stick: S, glass: G, glow: L, group: at, color: paint } = k;
  const last = () => k.parts.at(-1);
  const surface = (s) => (last().surface = s);
  const moving = (type, draw, data = {}) => {
    const first = k.parts.length;
    draw();
    for (let j = first; j < k.parts.length; j++) k.parts[j].motion = { type, ...data };
  };
  const row = (count, step, draw) => {
    for (let j = 0; j < count; j++) draw((j - (count - 1) / 2) * step, j);
  };
  const feet = (x, z, y, c = metal, w = 0.075) => {
    for (const i of sides) for (const j of sides) B(c, i * x, y / 2, j * z, w, y, w);
  };
  const ring = (c, x, y, z, r) => k.add('ring', c, x, y, z, r, r, r, -pi / 2);
  function base(w, d, c = ink, s = 8) {
    B(c, 0, 0.05, 0, w, 0.1, d);
    surface(s);
    k.shadow(0, 0, w * 1.25, d * 1.25);
  }
  function room(w, d, c, wallColor = ink, floorType = 8) {
    base(w, d, c, floorType);
    const z = 0.09 - d / 2;
    B(wallColor, 0, 1.5, z, w, 2.8, 0.18);
    B(brass, 0, 0.22, z + 0.1, w, 0.12, 0.06);
    B(metal, 0, 2.86, z + 0.08, w, 0.21, 0.34);
    L(ivory, 0, 2.74, z + 0.2, w - 0.22, 0.045, 0.075);
    for (const a of sides) {
      B(wallColor, a * (w / 2 - 0.09), 1.5, z + d * 0.21, 0.18, 2.8, d * 0.42);
      for (let j = 0; j < 7; j++)
        B(brass, a * (w / 2 - 0.19), 1.5, z + 0.26 + j * d * 0.055, 0.045, 2.74, 0.056);
      R(wallColor, a * (w / 2 - 0.11), 0.45, d * 0.21, 0.2, 0.7, d * 0.58);
      B(brass, a * (w / 2 - 0.11), 0.83, d * 0.21, 0.215, 0.055, d * 0.58);
    }
  }
  function elevator() {
    const frame = paint(brass);
    base(2, 2, ivory, 3);
    B(ink, 0, 1.5, -0.95, 2, 2.87, 0.1);
    G(frost, 0, 1.55, -0.88, 1.73, 2.38, 0.04);
    surface(13);
    B(ink, 0, 2.87, 0, 2, 0.22, 2);
    L(white, 0, 2.75, 0, 1.64, 0.06, 1.68);
    feet(0.94, 0.94, 2.99, frame, 0.12);
    for (const a of sides) {
      G(frost, a * 0.95, 1.46, 0, 0.06, 2.7, 1.8);
      surface(14);
      S(frame, a * 0.84, 0.96, -0.87, a * 0.84, 0.96, 0.85, 0.06);
      B(frame, a * 0.788, 1.43, 0.935, 0.29, 2.68, 0.11);
      B(ink, a * 0.78, 1.42, 1, 0.16, 0.58, 0.04);
      for (const b of sides)
        C(b > 0 ? aqua : brass, a * 0.78, 1.42 + b * 0.114, 1.027, 0.084, 0.035, 0.084, pi / 2);
      B(frame, a * 0.6, 1.44, 0.92, 0.05, 2.68, 0.065);
      B(frame, 0, 2.73 + a * 0.2, 0.975, 1.97, 0.057, 0.056);
      S(aqua, a * 0.082, 2.69, 1.01, 0, 2.79, 1.01, 0.03);
    }
    B(frame, 0, 1, -0.78, 1.8, 0.06, 0.06);
    B(frame, 0, 0.1, 0.92, 2, 0.04, 0.16);
  }
  function bowling() {
    room(4, 13, paint(0x483450), 0x2b2442);
    const wood = [0xc08951, 0xe1ae68, 0xefbe80, 0xe6af68];
    row(12, 0.104, (x, j) => {
      B(wood[(j * 7) % 4], x, 0.158, -0.15, 0.103, 0.09, 11.5);
      surface(1);
    });
    row(7, 0.138, (x) => k.cone(ink, x, 0.206, 2.54 + Math.abs(x) * 0.75, 0.07, 0.13, 0.015, -pi / 2));
    B(white, 0, 0.208, 4, 1.26, 0.01, 0.042);
    for (const a of sides) {
      R(metal, a * 0.76, 0.125, -0.15, 0.25, 0.047, 11.5);
      B(ink, a * 0.92, 0.176, -0.15, 0.105, 0.15, 11.5);
      L(aqua, a * 0.92, 0.254, -0.15, 0.04, 0.02, 11.5);
      for (let j = 0; j < 4; j++) B(paint(berry), a * 1.39, 0.147, -4.6 + j * 2.54, 0.8, 0.09, 2.5);
      row(5, 0.31, (x) =>
        L(a > 0 ? aqua : rose, 1.32 * a + x * 0.51, 1.62, -6.29, 0.09, 1.53, 0.06, 0, 0, a * 0.29),
      );
    }
    for (let i = 0; i < 4; i++)
      row(i + 1, 0.295, (x, j) => {
        const z = -4.45 - i * 0.27;
        moving(
          'pins',
          () =>
            at(x, 0.205, z, 0, () => {
              C(white, 0, 0.08, 0, 0.115, 0.16, 0.115);
              O(white, 0, 0.15, 0, 0.14, 0.18, 0.14);
              C(red, 0, 0.242, 0, 0.077, 0.08, 0.077);
              C(white, 0, 0.239, 0, 0.078, 0.016, 0.078);
              O(white, 0, 0.32, 0, 0.105, 0.13, 0.105);
            }),
          { x, z, delay: i * 0.045 + j * 0.01 },
        );
      });
    moving('bowl', () => O(rose, 0, 0.334, 4.86, 0.26, 0.26, 0.26));
    R(ink, 1.43, 0.37, 4.35, 0.6, 0.52, 1.89);
    row(4, 0.34, (z, j) => O([red, grape, aqua, brass][j], 1.43, 0.72, 4.35 + z, 0.27, 0.27, 0.27));
    R(ink, 0, 2, -6.2, 1.85, 1.16, 0.14);
    for (const a of sides) L(aqua, 0, 2, -6.1, 0.105, 0.94, 0.03, 0, 0, a * 0.75);
    row(5, 0.37, (x) => L(rose, x, 1.31, -6.12, 0.31, 0.07, 0.05));
  }
  function car(i) {
    const convertible = i === 1 || i === 4,
      tall = i === 2,
      vintage = i === 4,
      sport = i === 0 || i === 3,
      color =
        n === 5
          ? [0xc42c3b, 0xefb343, 0x47797d, 0xeee1cf][i]
          : paint([red, 0xf1b540, 0x287479, 0xeee1cf, 0x266457, 0x3e4866][i]),
      roof = tall ? 1.75 : sport ? 1.27 : 1.43,
      body = tall ? 0.96 : vintage ? 0.71 : 0.79,
      len = [4.3, 3.89, 4.6, 4.56, 4.1, 4.81][i];
    k.shadow(0, 0, 2.66, len * 1.37);
    R(ink, 0, 0.32, 0, 1.85, 0.28, len - 0.04);
    R(color, 0, (body + 0.32) / 2, 0, 1.89, body - 0.26, len);
    R(color, 0, body - 0.05, 1.22, 1.73, 0.22, len * 0.37, sport ? 0.12 : 0.06);
    R(ink, 0, 0.453, len / 2, 0.91, 0.193, 0.065);
    row(7, 0.109, (x) => B(steel, x, 0.45, len / 2 + 0.039, 0.018, 0.15, 0.018));
    if (!convertible) {
      R(0x263b4b, 0, (body + roof) / 2, -0.23, 1.61, roof - body, tall ? 3.34 : 2.23);
      R(color, 0, roof, -0.31, 1.54, 0.114, tall ? 3.02 : i === 3 ? 1.69 : 1.54);
      G(frost, 0, roof + 0.06, -0.25, 1.11, 0.018, 1.05);
    } else {
      R(dark, 0, body, -0.24, 1.5, 0.11, 1.59);
      for (const a of sides) R(sand, a * 0.39, body + 0.225, -0.55, 0.61, 0.63, 0.18, -0.15);
    }
    const front = tall ? 1.35 : 0.98;
    G(
      0x88aabc,
      0,
      (body + roof) / 2,
      front,
      1.48,
      0.075,
      Math.hypot(0.74, roof - body),
      Math.atan2(roof - body, 0.74),
    );
    for (const a of sides) {
      S(color, a * 0.73, body, front + 0.37, a * 0.7, roof, front - 0.37, 0.075);
      B(color, a * 0.82, body, -0.12, 0.085, 0.124, 2.87);
      R(ink, a * 0.86, body + 0.04, 0.67, 0.31, 0.13, 0.21);
      R(steel, a * 0.95, body - 0.118, -0.27, 0.03, 0.046, 0.27);
      if (tall) B(ink, a * 0.61, roof + 0.1, -0.27, 0.061, 0.093, 2.74);
      for (const b of sides) {
        const z = b * len * 0.315;
        C(coal, a * 0.903, 0.333, z, 0.666, 0.24, 0.666, 0, 0, pi / 2);
        C(steel, a * 1.032, 0.333, z, 0.448, 0.044, 0.448, 0, 0, pi / 2);
        C(ink, a * 1.061, 0.333, z, 0.295, 0.029, 0.295, 0, 0, pi / 2);
        for (let j = 0; j < 3; j++) B(ivory, a * 1.08, 0.333, z, 0.025, 0.389, 0.045, (j * pi) / 3);
      }
      if (vintage) C(white, a * 0.66, 0.65, len / 2, 0.248, 0.11, 0.248, pi / 2);
      else L(white, a * 0.631, body - 0.158, len / 2, 0.387, 0.094, 0.05, 0, 0, a * 0.17);
      L(red, a * 0.62, 0.56, -len / 2, 0.44, 0.113, 0.053);
    }
    if (sport) {
      for (const a of sides) B(metal, a * 0.48, body + 0.09, -len * 0.424, 0.07, 0.24, 0.08);
      R(i === 0 ? ink : color, 0, body + 0.233, -len * 0.424, 1.73, 0.08, 0.37);
    }
    if (vintage) B(ivory, 0, body + 0.069, 1.3, 0.24, 0.055, 1.52, 0.06);
  }
  function garage() {
    room(14, 7, 0x8c9399, paint(0x343942));
    row(5, 3.4, (x) => {
      B(white, x, 0.107, 0.03, 0.065, 0.013, 6.55);
      B(metal, x, 1.5, 3.35, 0.26, 2.82, 0.29);
      L(ivory, x, 1.51, 3.51, 0.068, 2.42, 0.028);
      B(steel, x, 1.49, -3.24, 0.15, 2.83, 0.21);
    });
    B(ink, 0, 2.88, 3.35, 14, 0.23, 0.31);
    row(4, 3.4, (x, j) => {
      L(white, x, 2.88, 3.526, 2.31, 0.053, 0.03);
      G(0x70a1b4, x, 1.55, -3.29, 3.14, 2.04, 0.08);
      if (n === 5) at(x, 0.1, -0.05, 0, () => car(j));
      R(ink, x, 0.17, -2.64, 1.96, 0.14, 0.27);
      moving('door', () => {
        G(frost, x, 1.42, 3.32, 3.138, 2.64, 0.068);
        surface(14);
        for (let u = 0; u < 6; u++) B(steel, x, 0.15 + 0.508 * u, 3.4, 3.15, 0.055, 0.058);
        B(ink, x, 0.363, 3.445, 0.45, 0.07, 0.04);
      });
    });
  }
  function gym(i) {
    const accent = paint(0xc77a49);
    const wheel = (x, y, z, r, c = ink) => C(c, x, y, z, r, 0.12, r, 0, 0, pi / 2);
    const weights = (x, y, z, size) => {
      S(steel, x - size, y, z, x + size, y, z, 0.047);
      for (const a of sides) {
        wheel(x + a * (size - 0.045), y, z, size > 0.6 ? 0.406 : 0.171);
        wheel(x + a * (size + 0.013), y, z, size > 0.6 ? 0.24 : 0.092, accent);
      }
    };
    if (i === 0) {
      R(metal, 0, 0.124, 0.05, 0.93, 0.248, 2.1);
      R(ink, 0, 0.236, 0.05, 0.71, 0.055, 1.96);
      for (const a of sides) {
        S(accent, a * 0.413, 0.18, -0.74, a * 0.413, 1.27, -0.55, 0.09);
        S(ink, a * 0.413, 1.04, -0.58, a * 0.413, 1.01, 0.12, 0.078);
      }
      R(metal, 0, 1.27, -0.59, 0.96, 0.43, 0.1, -0.53);
      L(aqua, 0, 1.28, -0.522, 0.61, 0.23, 0.02, -0.53);
      row(5, 0.14, (x) => B(steel, 0, 0.268, 0.11 + x, 0.57, 0.006, 0.019));
    } else if (i === 1) {
      for (const a of sides) R(ink, 0, 0.055, a * 0.54, 0.66, 0.11, 0.15);
      S(metal, 0, 0.107, -0.54, 0, 0.107, 0.54, 0.078);
      S(accent, 0, 0.11, 0.54, 0, 1.21, -0.48, 0.135);
      S(metal, 0, 0.097, -0.53, 0, 0.91, 0.29, 0.081);
      R(ink, 0, 0.938, 0.27, 0.38, 0.112, 0.32);
      R(ink, 0, 1.21, -0.48, 0.61, 0.11, 0.18);
      wheel(0, 0.403, -0.347, 0.527);
      wheel(0, 0.395, 0.11, 0.23, steel);
      for (const a of sides) {
        S(steel, 0, 0.39, 0.1, a * 0.16, 0.39 + a * 0.13, 0.11, 0.043);
        B(ink, a * 0.216, 0.39 + a * 0.13, 0.11, 0.16, 0.04, 0.135);
      }
    } else if (i === 2) {
      feet(0.965, 0.21, 1.1, metal, 0.087);
      for (let y = 0.16; y < 1.2; y += 0.391) {
        R(accent, 0, y, 0, 2.11, 0.08, 0.54);
        row(4, 0.492, (x) => weights(x, y + 0.123, 0, 0.18));
      }
    } else if (i === 3) {
      feet(0.254, 0.54, 0.43);
      R(paint(berry), 0, 0.48, 0, 0.61, 0.14, 1.7);
      for (const a of sides) {
        B(metal, a * 0.562, 0.55, -0.5, 0.106, 1.1, 0.14);
        R(metal, a * 0.562, 0.05, -0.5, 0.256, 0.1, 0.89);
      }
      weights(0, 1.126, -0.5, 0.905);
    } else if (i === 4) {
      C(ink, 0, 0.18, 0, 0.85, 0.36, 0.85);
      C(steel, 0, 0.604, 0, 0.112, 0.69, 0.112);
      C(paint(berry), 0, 1.34, 0, 0.53, 1.32, 0.53);
      for (const a of sides) C(ink, 0, 1.34 + a * 0.52, 0, 0.535, 0.096, 0.535);
      B(ivory, 0, 1.64, 0.266, 0.13, 0.107, 0.018);
    } else if (i === 5) {
      feet(0.36, 0.96, 0.27);
      R(accent, 0, 0.278, 0, 0.863, 0.13, 2.38);
      R(ivory, 0, 0.431, 0.23, 0.69, 0.214, 1.23);
      for (const a of sides) {
        S(ink, a * 0.32, 0.32, -1, a * 0.32, 0.84, -1, 0.065);
        S(metal, a * 0.29, 0.383, 0.45, a * 0.31, 0.78, 1.07, 0.026);
        R(ink, a * 0.24, 0.61, 0.67, 0.12, 0.23, 0.186);
      }
      S(metal, -0.32, 0.84, -1, 0.32, 0.84, -1, 0.071);
    } else if (i === 6) {
      for (const a of sides) B(ink, 0, 0.11, a * 0.99, 0.66, 0.22, 0.115);
      B(steel, 0, 0.22, 0, 0.13, 0.15, 2.32);
      R(accent, 0, 0.38, 0.44, 0.48, 0.173, 0.39);
      wheel(0, 0.457, -0.82, 0.604);
      S(steel, 0, 0.38, -0.84, 0, 0.88, -0.45, 0.075);
      S(ink, -0.31, 0.88, -0.45, 0.31, 0.88, -0.45, 0.072);
      for (const a of sides) B(metal, a * 0.188, 0.33, -0.281, 0.21, 0.088, 0.32, 0.53);
    } else {
      R(paint(0x61948b), 0, 0.02, 0, 0.85, 0.04, 2.07);
      C(ivory, 0, 0.191, -0.82, 0.324, 0.82, 0.324, 0, 0, pi / 2);
      for (const a of sides) R(berry, a * 0.176, 0.124, -0.446, 0.25, 0.208, 0.181);
      ring(brass, 0, 0.046, 0.29, 0.52);
    }
  }
  function gymRoom() {
    room(8, 6, 0x525661, ink, 4);
    row(5, 1.51, (x) => {
      G(frost, x, 1.443, -2.8, 1.47, 2.12, 0.031);
      surface(13);
    });
    [
      [-3, -1.21, 0],
      [-1.88, -1.21, 0],
      [-0.33, -1.57, 1],
      [1.48, -2.34, 2],
      [3.15, -1.58, 4],
      [1.38, -0.9, 3],
      [-2.49, 1.36, 5],
      [-0.92, 1.4, 6],
      [2.14, 1.52, 7],
    ].forEach(([x, z, i]) => at(x, 0.1, z, 0, () => gym(i)));
  }
  function court(tennis) {
    const d = tennis ? 22 : 16,
      end = d / 2;
    base(12, d, tennis ? 0x487661 : 0x303747);
    B(paint(tennis ? 0x4583a1 : 0xcc8e56), 0, 0.106, 0, 10, 0.012, d - 2, 0);
    surface(tennis ? 4 : 1);
    const line = (x, z, w, l) => B(white, x, 0.12, z, w, 0.012, l);
    line(0, 0, 10, 0.065);
    for (const a of sides) {
      line(a * 5, 0, 0.07, d - 2);
      line(0, a * (end - 1), 10, 0.075);
      if (tennis) {
        line(a * 3.92, 0, 0.069, 20);
        line(0, a * 5.56, 7.84, 0.065);
        C(ink, a * 5.33, 0.66, 0, 0.13, 1.16, 0.13);
      } else {
        B(berry, 0, 0.116, a * 5.39, 3.42, 0.006, 3.2);
        ring(white, 0, 0.124, a * 3.78, 2.58);
        for (const b of sides) line(b * 1.7, a * 5.4, 0.07, 3.2);
        line(0, a * 3.8, 3.4, 0.07);
        S(ink, 0, 0.1, a * 7.69, 0, 3.68, a * 7.69, 0.162);
        S(ink, 0, 3.4, a * 7.69, 0, 3.4, a * 6.77, 0.14);
        G(frost, 0, 3.41, a * 6.71, 1.82, 1.01, 0.068);
        ring(red, 0, 3.13, a * 6.386, 0.61);
        row(8, tau / 8, (t) =>
          S(
            white,
            0.26 * Math.sin(t),
            3.12,
            a * 6.386 + 0.26 * Math.cos(t),
            0.16 * Math.sin(t + 0.6),
            2.77,
            a * 6.386 + 0.16 * Math.cos(t + 0.6),
            0.015,
          ),
        );
      }
      for (let j = 0; j < 7; j++) C(metal, j * 1.96 - 5.88, 1.31, a * (end - 0.09), 0.075, 2.42, 0.075);
      row(9, 0.256, (y) => B(metal, 0, 1.32 + y, a * (end - 0.09), 11.85, 0.021, 0.025));
    }
    if (tennis) {
      line(0, 0, 0.067, 11.1);
      row(47, 0.221, (x) => B(ink, x, 0.665, 0, 0.018, 0.923, 0.02));
      row(8, 0.126, (y) => B(ink, 0, 0.67 + y, 0, 10.64, 0.02, 0.02));
      B(white, 0, 1.14, 0, 10.68, 0.071, 0.044);
      for (let j = 0; j < 3; j++) O(0xe2fa56, 4.53 - j * 0.18, 0.178, 6 + 0.17 * j, 0.124, 0.124, 0.124);
    } else {
      ring(white, 0, 0.124, 0, 3.14);
      O(0xf37932, 1.12, 0.28, -0.03, 0.32, 0.32, 0.32);
    }
  }
  function speakers() {
    R(paint(coal), 0, 0.751, 0, 0.72, 1.502, 0.66);
    for (const y of [0.46, 1.12]) {
      const d = y < 1 ? 0.542 : 0.38;
      C(steel, 0, y, 0.343, d, 0.034, d, pi / 2);
      C(ink, 0, y, 0.37, d * 0.86, 0.039, d * 0.86, pi / 2);
      O(coal, 0, y, 0.413, d * 0.48, d * 0.48, 0.103);
    }
    L(rose, 0, 0.119, 0.344, 0.326, 0.033, 0.017);
  }
  function booth() {
    R(ink, 0, 0.485, 0, 2.61, 0.97, 0.842);
    R(paint(grape), 0, 0.496, 0.421, 2.39, 0.701, 0.075);
    for (const a of sides) {
      C(metal, a * 0.716, 0.991, 0, 0.672, 0.046, 0.672);
      C(coal, a * 0.716, 1.032, 0, 0.553, 0.043, 0.553);
      C(aqua, a * 0.716, 1.062, 0, 0.196, 0.024, 0.196);
      S(brass, a * 0.992, 1.053, -0.174, a * 0.803, 1.082, 0.113, 0.031);
    }
    row(14, 0.135, (x, j) =>
      moving('pulse', () => L(j % 2 ? aqua : rose, x, 0.51, 0.47, 0.081, 0.12 + 0.433 * k.r(), 0.041), {
        phase: j * 0.44,
      }),
    );
    row(5, 0.095, (x) => {
      B(steel, x, 1, 0, 0.023, 0.061, 0.55);
      R(white, x, 1.062, k.r() * 0.352 - 0.18, 0.075, 0.074, 0.06);
    });
  }
  function dance() {
    base(4, 4, ink);
    row(8, 0.482, (x, i) =>
      row(8, 0.482, (z, j) => {
        moving(
          'pulse',
          () =>
            L(
              [paint(rose), 0x7859ee, aqua, 0xffb55e][(i + 2 * j + Math.floor(i / 3)) % 4],
              x,
              0.122,
              z,
              0.445,
              0.046,
              0.445,
            ),
          { phase: Math.hypot(x, z) * 2 },
        );
      }),
    );
  }
  function discoBall() {
    C(metal, 0, 0.98, 0, 0.036, 0.47, 0.036);
    O(paint(frost), 0, 0.431, 0, 0.847, 0.847, 0.847);
    surface(13);
    row(5, 0.144, (y, j) =>
      row(12, tau / 12, (a, i) => {
        const r = Math.sqrt(0.43 ** 2 - y ** 2);
        moving(
          'pulse',
          () =>
            L(
              (j + i) % 2 ? aqua : rose,
              Math.sin(a) * r,
              0.431 + y,
              Math.cos(a) * r,
              0.102,
              0.102,
              0.049,
              0,
              a,
            ),
          { phase: a + y * 5 },
        );
      }),
    );
  }
  function couch() {
    R(ink, 0, 0.19, 0, 2.55, 0.38, 0.901);
    R(paint(grape), 0, 0.634, -0.36, 2.661, 0.841, 0.273);
    row(3, 0.812, (x) => R(paint(grape), x, 0.462, 0.056, 0.796, 0.236, 0.802));
    for (const a of sides) R(paint(grape), a * 1.267, 0.489, 0.065, 0.201, 0.56, 0.85);
    B(brass, 0, 0.243, 0.464, 2.396, 0.052, 0.051);
  }
  function disco() {
    room(8, 7, ink, 0x211639);
    at(0, 0.1, 0.923, 0, dance);
    at(0, 0.1, -1.72, 0, booth);
    for (const a of sides) {
      at(a * 2.79, 0.1, -2.7, 0, speakers);
      at(a * 3.18, 0.1, 1.12, (-a * pi) / 2, couch);
      row(4, 0.41, (x) => L(aqua, a * 1.24 + x, 1.41, -3.25, 0.098, 2.35, 0.066, 0, 0, a * 0.36));
      B(steel, a * 3.63, 1.45, -1.04, 0.093, 2.8, 0.093);
    }
    B(metal, 0, 2.86, -1.04, 7.34, 0.103, 0.094);
    at(0, 1.651, -1.04, 0, discoBall);
  }
  function chair() {
    R(ink, 0, 0.21, 0, 0.94, 0.42, 0.94);
    R(paint(berry), 0, 0.794, -0.381, 0.91, 1.16, 0.297, -0.19);
    R(paint(berry), 0, 0.49, 0.05, 0.79, 0.231, 0.793);
    for (const a of sides) {
      R(paint(berry), a * 0.446, 0.47, 0.082, 0.176, 0.51, 0.86);
      C(ink, a * 0.446, 0.731, 0.357, 0.119, 0.027, 0.119);
    }
  }
  function screen() {
    R(coal, 0, 1.58, -3.181, 4.68, 2.041, 0.134);
    moving('screen', () => {
      B(0x1e3967, 0, 1.58, -3.09, 4.5, 1.91, 0.041);
      C(0xffcb87, 0.714, 1.834, -3.04, 0.56, 0.044, 0.56, pi / 2);
      row(5, 0.78, (x, i) =>
        k.cone(i % 2 ? 0x8784bd : 0x654678, x, 1.393 - (i % 2) * 0.11, -2.98, 1.41, 1.21, 0.042),
      );
      L(0x3c8fbb, 0, 0.843, -2.94, 4.5, 0.414, 0.046);
      row(4, 0.064, (y, i) => L(sand, 0.699, 0.852 + y, -2.914, 0.25 + i * 0.123, 0.034, 0.01));
    });
  }
  function cinema() {
    room(7, 7, 0x402132, coal, 6);
    screen();
    for (const a of sides) {
      at(a * 2.85, 0.1, -2.46, 0, speakers);
      row(5, 0.203, (x) => C(paint(berry), a * 2.865 + x, 1.5, -3.029, 0.26, 2.78, 0.26));
    }
    row(3, 1.53, (z, j) => {
      const y = 0.1 + j * 0.189;
      if (j) {
        B(ink, 0, y / 2, 0.94 + z, 5.6, y, 1.53);
        L(brass, 0, y - 0.05, 1.711 + z, 5.51, 0.03, 0.015);
      }
      row(4, 1.248, (x) => at(x, y, 0.94 + z, pi, chair));
    });
  }
  function bar() {
    R(ink, 0, 0.53, 0, 3.17, 1.06, 0.738);
    row(23, 0.131, (x) => B(paint(oak), x, 0.53, 0.38, 0.088, 0.914, 0.042));
    R(ivory, 0, 1.123, 0, 3.4, 0.128, 0.918);
    surface(3);
    S(brass, -1.58, 0.268, 0.56, 1.58, 0.268, 0.56, 0.046);
    row(4, 0.251, (x, i) => bottle(x - 0.757, 1.18, 0.027, i));
    for (const a of sides) {
      C(brass, 0.82 + a * 0.171, 1.298, 0, 0.022, 0.21, 0.022);
      k.pot(frost, 0.82 + a * 0.171, 1.431, 0, 0.142, 0.159, 0.142);
    }
  }
  function bottle(x, y, z, i) {
    const c = [0x22423a, berry, 0x70431e, 0x2c6049][i % 4];
    C(c, x, y + 0.154, z, 0.134, 0.308, 0.134);
    C(c, x, y + 0.34, z, 0.064, 0.151, 0.064);
    C(i % 2 ? sand : ivory, x, y + 0.17, z, 0.139, 0.128, 0.139);
    C(brass, x, y + 0.42, z, 0.069, 0.06, 0.069);
  }
  function wines() {
    B(paint(dark), 0, 1.21, -0.183, 2.39, 2.42, 0.095);
    for (const a of sides) B(paint(oak), a * 1.17, 1.21, 0, 0.09, 2.42, 0.49);
    row(5, 0.558, (y, j) => {
      B(paint(oak), 0, 1.202 + y, 0, 2.34, 0.078, 0.531);
      L(0xffcd73, 0, 1.159 + y, 0.196, 2.29, 0.02, 0.059);
      if (j < 4) row(7, 0.309, (x, i) => bottle(x, 1.241 + y, 0.013, i + j));
    });
  }
  function billiards() {
    feet(1.1, 0.49, 0.759, dark, 0.183);
    R(paint(dark), 0, 0.765, 0, 2.88, 0.274, 1.628);
    B(0x1c775f, 0, 0.905, 0, 2.61, 0.044, 1.356);
    surface(6);
    for (const a of sides) {
      B(brass, 0, 0.79, a * 0.819, 2.73, 0.036, 0.025);
      row(3, 1.298, (x) => C(coal, x, 0.936, a * 0.69, 0.141, 0.023, 0.141));
    }
    for (let i = 0; i < 5; i++)
      row(i + 1, 0.088, (z, j) =>
        O(
          [red, grape, brass, coal, frost][(j + 2 * i) % 5],
          -0.313 - i * 0.079,
          0.971,
          z,
          0.086,
          0.086,
          0.086,
        ),
      );
    O(white, 0.67, 0.971, 0, 0.09, 0.09, 0.09);
    S(oak, -1.23, 0.96, -0.5, 1.04, 0.988, -0.34, 0.027);
  }
  function piano() {
    for (const [x, z] of [
      [-0.58, 0.52],
      [0.58, 0.52],
      [0.22, -0.844],
    ]) {
      C(coal, x, 0.41, z, 0.132, 0.758, 0.132);
      O(brass, x, 0.07, z, 0.138, 0.14, 0.138);
    }
    R(paint(coal), 0, 0.834, 0.169, 1.62, 0.362, 1.184);
    C(paint(coal), 0.191, 0.834, -0.482, 1.237, 0.362, 1.41);
    R(ink, 0, 0.78, 0.897, 1.62, 0.148, 0.358);
    row(27, 0.055, (x) => B(white, x, 0.869, 0.925, 0.052, 0.042, 0.263));
    row(26, 0.055, (x, j) => {
      if (![2, 6].includes(j % 7)) B(coal, x, 0.915, 0.864, 0.026, 0.066, 0.167);
    });
    row(12, 0.078, (x) => B(brass, x, 1.03, -0.149, 0.03, 0.04, 1.47));
    B(paint(coal), 0, 1.366, -0.146, 1.72, 0.068, 1.748, 0, 0, -0.436);
    S(brass, -0.426, 1, 0.457, -0.627, 1.64, 0.527, 0.039);
    C(coal, 0, 0.243, 1.373, 0.215, 0.451, 0.215);
    R(berry, 0, 0.501, 1.373, 0.75, 0.132, 0.442);
  }
  function sauna() {
    base(3, 2.6, paint(oak), 1);
    row(18, 0.163, (x) => B(paint(0xb87540), x, 1.21, -1.223, 0.155, 2.4, 0.114));
    for (const a of sides) {
      B(dark, a * 1.421, 1.214, 0, 0.121, 2.428, 2.59);
      row(14, 0.176, (y) => B(oak, a * 1.34, 1.233 + y, 0, 0.068, 0.148, 2.426));
      G(frost, a * 1.043, 1.213, 1.208, 0.81, 2.278, 0.056);
      surface(14);
      B(brass, a * 0.641, 1.16, 1.21, 0.041, 2.32, 0.065);
    }
    for (let j = 0; j < 2; j++) {
      R(dark, 0, 0.31 + j * 0.216, -0.232 - j * 0.598, 2.677, 0.411 + j * 0.429, 0.584);
      row(5, 0.109, (z) => B(sand, 0, 0.536 + j * 0.436, -0.232 - j * 0.598 + z, 2.677, 0.076, 0.095));
    }
    C(ink, -0.962, 0.386, 0.69, 0.571, 0.59, 0.571);
    row(7, 0.068, (x) => k.rock(steel, -0.962 + x, 0.715, 0.593 + k.r() * 0.19, 0.16, 0.192, 0.193));
    L(0xffc45b, 0, 2.232, -1.121, 2.72, 0.09, 0.078);
  }
  function spa() {
    base(3.4, 2.6, paint(steel), 3);
    for (const a of sides) {
      R(paint(ivory), a * 1.54, 0.366, 0, 0.32, 0.732, 2.6);
      surface(3);
      R(paint(ivory), 0, 0.366, a * 1.171, 2.82, 0.732, 0.258);
      surface(3);
      R(ink, a * 0.65, 0.75, -1.154, 0.71, 0.124, 0.266);
    }
    k.add('water', 0x46bfce, 0, 0.58, 0, 2.879, 0.141, 2.113);
    row(22, 0.113, (x) => {
      const d = 0.064 + k.r() * 0.069;
      O(frost, x, 0.65, k.r() * 1.933 - 0.951, d, d * 0.793, d);
    });
    S(brass, 1.31, 0.902, 0.204, 1.31, 0.902, 0.909, 0.044);
    for (const z of [0.204, 0.909]) S(brass, 1.31, 0.902, z, 1.51, 0.692, z, 0.044);
  }
  function massage() {
    feet(0.34, 0.871, 0.658, oak, 0.119);
    R(paint(sand), 0, 0.736, 0, 0.994, 0.21, 2.236);
    R(white, 0, 0.871, 0.39, 1, 0.076, 1.144);
    surface(5);
    C(ivory, 0, 1.044, 0.677, 0.264, 0.728, 0.264, 0, 0, pi / 2);
    ring(ivory, 0, 0.864, -0.761, 0.497);
    row(4, 0.139, (z) => O(ink, 0, 0.944, z + 0.147, 0.14, 0.067, 0.106));
  }
  function aquarium() {
    R(paint(ink), 0, 0.335, 0, 3.21, 0.67, 0.856);
    B(0x126979, 0, 1.376, -0.358, 3.146, 1.413, 0.117);
    G(0x74bccf, 0, 1.376, 0, 3.16, 1.4, 0.797);
    surface(14);
    R(paint(ink), 0, 2.125, 0, 3.237, 0.134, 0.894);
    L(aqua, 0, 2.047, 0.169, 3.06, 0.044, 0.126);
    row(18, 0.164, (x, j) => {
      k.rock([0x37805d, 0x44899a, 0xf48e6c][j % 3], x, 0.799, 0.01, 0.246, 0.219 + k.r() * 0.688, 0.267);
      if (j % 2) {
        const y = 1.18 + k.r() * 0.647;
        O(j % 3 ? 0xff9934 : 0xffdd49, x, y, 0.162, 0.224, 0.123, 0.082);
        k.cone(ivory, x - 0.113, y, 0.162, 0.151, 0.096, 0.088, 0, 0, -pi / 2);
      }
    });
  }
  function helicopter() {
    const c = paint(0xbd3c37);
    O(c, 0, 1.298, 0.496, 1.896, 1.905, 3.492);
    O(0x293f54, 0, 1.469, 1.072, 1.793, 1.571, 2.492);
    S(c, 0, 1.511, -0.313, 0, 1.924, -3.907, 0.397);
    B(c, 0, 2.21, -3.803, 0.128, 1.313, 0.51, -0.291);
    B(ivory, 0, 1.921, -3.423, 1.868, 0.064, 0.36);
    C(metal, 0, 2.323, 0, 0.219, 0.768, 0.219);
    moving('rotor', () => {
      for (let j = 0; j < 2; j++) B(ink, 0, 2.678, 0, 7.612, 0.064, 0.231, 0, (j * pi) / 2);
    });
    B(ink, 0.173, 2.28, -3.806, 0.053, 1.474, 0.117, 0.792);
    B(ink, 0.173, 2.28, -3.806, 0.053, 1.474, 0.117, -0.792);
    for (const a of sides) {
      S(ink, a * 0.86, 0.065, -0.993, a * 0.86, 0.065, 1.682, 0.13);
      S(ink, a * 0.86, 0.065, 1.682, a * 0.86, 0.251, 1.912, 0.13);
      for (const b of sides)
        S(metal, a * 0.86, 0.092, 0.487 + b * 0.68, a * 0.517, 0.71, 0.487 + b * 0.68, 0.09);
      B(white, a * 0.824, 1.222, 0.834, 0.149, 0.112, 1.453);
      L(a > 0 ? red : aqua, a * 0.917, 1.239, 0.242, 0.107, 0.104, 0.202);
    }
    S(c, 0, 0.961, 2.178, 0, 2.144, 1.608, 0.079);
  }
  function putting() {
    base(6, 9, 0x498048, 4);
    C(paint(0x86ae4b), 0, 0.116, 0, 5.356, 0.031, 8.394);
    for (const a of sides) C(sand, a * 2, 0.127, a * 1.566, 1.331, 0.04, 1.99);
    C(ink, 0.662, 0.148, -2.438, 0.235, 0.032, 0.235);
    S(ivory, 0.662, 0.112, -2.438, 0.662, 1.942, -2.438, 0.048);
    B(red, 0.934, 1.731, -2.438, 0.531, 0.397, 0.069);
    row(3, 0.162, (x) => O(white, x, 0.182, 2.981, 0.1, 0.1, 0.1));
  }
  function cabana() {
    base(6, 5, paint(oak), 1);
    feet(2.764, 2.24, 2.779, dark, 0.146);
    row(13, 0.396, (z) => B(oak, 0, 2.843, z, 6, 0.127, 0.217));
    for (const a of sides) {
      at(a * 1.281, 0.121, 0.373, 0, massage);
      for (const b of sides)
        row(5, 0.079, (x) => C(ivory, a * 2.761 + x, 1.511, b * 2.242, 0.138, 2.713, 0.176));
    }
    at(0, 0.1, -1.901, 0, bar);
  }
  switch (n) {
    case 0:
      return elevator();
    case 1:
      return bowling();
    case 2:
      return gymRoom();
    case 3:
    case 11:
      return court(n === 3);
    case 4:
      return disco();
    case 5:
    case 15:
      return garage();
    case 6:
      return cinema();
    case 7:
      room(7, 6, 0xe5d6ca, 0x544644, 3);
      at(-1.7, 0.1, -1.376, 0, sauna);
      at(1.532, 0.1, -1.213, 0, spa);
      at(0, 0.1, 1.729, pi / 2, massage);
      break;
    case 8:
      room(6, 5, oak, 0x4c2524, 2);
      for (const a of sides) at(a * 1.304, 0.1, -1.991, 0, wines);
      at(0, 0.1, 0.671, 0, bar);
      break;
    case 9:
      room(7, 6, oak, dark, 2);
      at(0, 0.1, 0.717, 0, billiards);
      at(0, 0.1, -2.174, 0, couch);
      for (const a of sides) at(a * 2.61, 0.1, -1.42, (a * pi) / 2, wines);
      break;
    case 10:
      base(10, 10, metal, 4);
      ring(white, 0, 0.118, 0, 8.81);
      B(white, 0, 0.138, 0, 2.519, 0.065, 0.418);
      for (const a of sides) B(white, a * 1.325, 0.138, 0, 0.43, 0.065, 3.896);
      row(16, tau / 16, (a) =>
        L(brass, 4.628 * Math.cos(a), 0.198, 4.628 * Math.sin(a), 0.236, 0.134, 0.236),
      );
      at(0, 0.12, 0, 0, helicopter);
      break;
    case 12:
      return cabana();
    case 13:
      room(6, 5, 0x755049, ink, 1);
      row(18, 0.279, (x, j) => R(j % 2 ? steel : grape, x, 1.552, -2.24, 0.241, 1.941, 0.128));
      for (const a of sides) at(a * 2.186, 0.1, -1.578, 0, speakers);
      at(0, 0.1, -1.252, 0, booth);
      at(-1.123, 0.1, 0.579, 0.45, piano);
      at(2, 0.1, 0.792, -pi / 2, couch);
      break;
    case 14:
      return putting();
    case 30:
      return helicopter();
    case 31:
      R(paint(ivory), 0, 0.781, 0, 0.62, 1.562, 0.37);
      R(ink, 0, 1.167, 0.198, 0.48, 0.447, 0.061);
      L(aqua, 0, 1.184, 0.235, 0.315, 0.151, 0.012);
      k.add('ring', ink, 0.356, 0.67, 0, 0.411, 0.899, 0.584);
      B(metal, 0.456, 1.144, 0, 0.09, 0.287, 0.174);
      break;
    case 32:
      return dance();
    case 33:
      return booth();
    case 34:
      return discoBall();
    case 35:
      return bar();
    case 36:
      return couch();
    case 37:
      return speakers();
    case 38:
      return piano();
    case 39:
      return chair();
    case 40:
      return sauna();
    case 41:
      return spa();
    case 42:
      return massage();
    case 43:
      return aquarium();
    case 44:
      return wines();
    case 45:
      return billiards();
    case 46:
      R(paint(grape), 0, 0.957, 0, 0.929, 1.914, 0.746);
      B(ink, 0, 1.372, 0.372, 0.793, 0.675, 0.113);
      moving('screen', () =>
        row(6, 0.097, (x, i) =>
          L(i % 2 ? aqua : rose, x, 1.38 + 0.182 * Math.sin(i), 0.439, 0.069, 0.087, 0.037),
        ),
      );
      L(rose, 0, 1.827, 0.381, 0.728, 0.087, 0.024);
      B(metal, 0, 0.937, 0.491, 0.921, 0.123, 0.425);
      S(coal, -0.214, 0.981, 0.5, -0.214, 1.111, 0.5);
      O(red, -0.214, 1.129, 0.5, 0.119, 0.119, 0.119);
      row(3, 0.101, (x) => C(aqua, 0.19 + x, 0.999, 0.491, 0.079, 0.046, 0.079));
      break;
    case 47:
      row(3, tau / 3, (a) => S(brass, Math.cos(a) * 0.662, 0.019, Math.sin(a) * 0.662, 0, 1.233, 0, 0.083));
      at(
        0,
        1.444,
        0,
        0,
        () => {
          C(paint(ivory), 0, 0, 0, 0.367, 1.519, 0.367);
          for (const a of sides) C(metal, 0, a * 0.683, 0, 0.442, 0.149, 0.442);
          C(0x2d4864, 0, 0.771, 0, 0.39, 0.02, 0.39);
          C(ink, 0, -0.88, 0, 0.136, 0.26, 0.136);
        },
        1,
        -0.941,
      );
      break;
    default:
      if (n < 24) gym(n - 16);
      else car(n - 24);
  }
}
