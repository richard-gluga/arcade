import { pi, tau, tint, pick, oak, dark, ivory, metal, white, leaf, pine, terracotta } from './kit.js';
export function garden(k, i) {
  const { r, box, round, cyl, ball, rock, stick, group, add, shadow, color, cone, pot, leafball, glow } = k;
  const stone = 0x9d9383,
    rose = 0xff6783,
    grass = 0x83a938;
  const greens = [0x46783c, 0x76ad39, 0x8dba3e, 0x517b33],
    petals = [0xffc9dd, 0xff829b, 0xf89aaf, 0xffadbe];
  function cluster(x, y, z, w, h, d, c, n = 20) {
    leafball(tint(c, 0.8), x, y, z, w, h, d);
    for (let j = 0; j < n; j++) {
      const a = r() * tau,
        b = r() * 2 - 1,
        u = Math.sqrt(1 - b * b) * 0.48,
        f = 0.12 + r() * 0.26;
      add(
        'bud',
        tint(c, 0.77 + r() * 0.5 + b * 0.23),
        x + Math.cos(a) * u * w,
        y + b * h * 0.47,
        z + Math.sin(a) * u * d,
        w * f,
        h * f,
        d * f,
      );
    }
  }
  function tufts(x, y, z, h, c, count = 10) {
    for (let j = 0; j < count; j++) {
      const a = j * 2.4,
        f = 0.5 + r() * 0.5;
      rock(
        tint(c, 0.68 + r() * 0.68),
        x + h * 0.22 * Math.sin(a),
        y + h * f * 0.385,
        z + h * 0.22 * Math.cos(a),
        h * 0.25,
        h * f,
        h * 0.115,
        0.25 + r() * 0.95,
        a,
      );
    }
  }
  function bloom(x, y, z, c, size = 0.15) {
    for (let j = 0; j < 5; j++) {
      const a = (j * tau) / 5;
      rock(
        tint(c, 0.78 + r() * 0.39),
        x + Math.sin(a) * size * 0.35,
        y,
        z + Math.cos(a) * size * 0.35,
        size * 0.64,
        size * 0.51,
        size * 0.69,
        -0.32,
        a,
      );
    }
    rock(0xffbd34, x, y + 0.17 * size, z, size * 0.48, size * 0.48, size * 0.48);
  }
  function blossoms(x, y, z, w, h, d, c, count) {
    for (let j = 0; j < count; j++) {
      const a = j * 2.4,
        b = r(),
        t = Math.sqrt(1 - b * b) * 0.53;
      const px = x + Math.sin(a) * w * t,
        py = y + h * b * 0.54,
        pz = z + Math.cos(a) * d * t;
      if (i === 172 || i === 178) cluster(px, py, pz, 0.27, 0.24, 0.23, tint(c, 0.82 + r() * 0.47), 5);
      else bloom(px, py, pz, tint(c, 0.7 + r() * 0.6), 0.13 + r() * 0.086);
    }
  }
  if (i < 172) {
    const n = i - 160,
      c = color(
        [
          0xffa1b6, 0xaac846, 0x497644, 0xe46739, 0x7dac36, 0x90bc45, 0x45746a, 0x82af39, 0x8ebc37, 0x75a13b,
          0xffeddd, 0x396953,
        ][n],
      );
    const bark = n === 1 ? 0xfdeace : 0x694431,
      h = [4.9, 6, 4.3, 3.8, 5.4, 4.5, 5.8, 3.5, 2.5, 4.3, 4.4, 5.5][n];
    shadow(0, 0, h * 0.88, h * 0.79);
    shadow(0, 0, 1.64, 1.56);
    if ([2, 6, 11].includes(n)) {
      stick(dark, 0, 0, 0, 0, h * 0.69, 0, 0.235);
      for (let j = 0; j < 6; j++) {
        const w = (1 - j * 0.133) * h * (n === 2 ? 0.251 : 0.51);
        cone(tint(c, 0.75 + j * 0.096), 0, h * (0.32 + j * 0.094), 0, w, 0.438 * h, w);
        for (let a = 0; a < 9; a++)
          rock(
            tint(c, 0.55 + r() * 0.6 + j * 0.075),
            w * 0.34 * Math.cos(a * 2.4),
            h * (0.197 + j * 0.094),
            w * 0.34 * Math.sin(a * 2.4),
            w * 0.34,
            h * 0.219,
            w * 0.375,
            0.26,
            a * 2.4,
          );
      }
      return;
    }
    if (n === 9) {
      for (let j = 0; j < 14; j++) pot(oak, Math.sin(j * 0.22) * 0.36, j * 0.31, 0, 0.41, 0.42, 0.41);
      for (let j = 0; j < 14; j++)
        group(
          0,
          4.18,
          0,
          j * 2.4,
          () => {
            for (let a = 0; a < 6; a++)
              rock(
                tint(c, 0.8 + r() * 0.42),
                0,
                -0.079 * a * a + 0.29 * a,
                0.259 + a * 0.33,
                0.58,
                0.165,
                0.91,
                a * 0.25 - 0.78,
              );
          },
          0.72 + r() * 0.51,
        );
      return;
    }
    const spread = n === 1 ? 0.246 : n === 5 ? 0.49 : n === 0 ? 0.526 : 0.429;
    stick(bark, 0, -0.06, 0, 0.047, h * 0.29, 0, h * 0.08);
    stick(bark, 0.047, h * 0.28, 0, -0.15, h * 0.71, 0.07, h * 0.052);
    for (let a = 0; a < 5; a++)
      stick(bark, 0.03, 0.28, 0.01, Math.sin(a * 2.4) * 0.46, 0.014, Math.cos(a * 2.4) * 0.48, h * 0.038);
    for (let a = 0; a < 13; a++) {
      const angle = a * 2.4,
        dist = spread * h * (0.52 + r() * 0.34) * (1 - a * 0.042),
        x = Math.sin(angle) * dist,
        z = Math.cos(angle) * dist,
        y = h * (0.56 + 0.026 * a + 0.094 * r());
      const w = h * spread * (0.61 + 0.38 * r()),
        hh = n === 1 ? w * 1.42 : w * 0.79;
      stick(bark, 0, h * (0.24 + a * 0.021), 0, x * 0.64, y * 0.745, z * 0.64, h * 0.034);
      stick(bark, x * 0.64, y * 0.74, z * 0.64, x, y, z, h * 0.022);
      stick(bark, x * 0.64, y * 0.74, z * 0.64, x * 0.67 + 0.28, y * 0.93, z * 0.67 + 0.24, h * 0.017);
      const shade = n === 0 && k.color(-1) === -1 ? pick(petals, r) : tint(c, 0.74 + r() * 0.52);
      cluster(x, y, z, w, hh, w, shade, n === 0 ? 48 : 23);
      if (n === 0 || n === 10 || n === 4)
        for (let j = 0; j < 64; j++) {
          const a = j * 2.4,
            b = r() * 2 - 1,
            u = Math.sqrt(1 - b * b) * (0.46 + r() * 0.19),
            f = 0.056 + r() * 0.13;
          rock(
            tint(shade, 0.94 + r() * 0.6 + b * 0.29),
            x + Math.cos(a) * u * w,
            y + b * hh * 0.58,
            z + Math.sin(a) * u * w,
            w * f,
            w * f * 0.45,
            w * f * 0.69,
            r() * pi,
            a,
          );
        }
      if (n === 5)
        for (let b = 0; b < 9; b++)
          rock(
            tint(c, 0.63 + r() * 0.6),
            x + r() * w - w / 2,
            y - 0.83,
            z + r() * w - w / 2,
            0.39,
            1.83 + r(),
            0.39,
          );
      if (n === 7 || n === 8)
        for (let b = 0; b < 6; b++)
          ball(
            n === 7 ? 0xff4220 : 0xffd641,
            x + w * 0.49 * Math.sin(b),
            y - 0.115,
            z + w * 0.49 * Math.cos(b),
            0.16,
            0.17,
            0.16,
          );
    }
    if (n === 0 || n === 10)
      for (let a = 0; a < 70; a++)
        rock(tint(c, 0.93 + r() * 0.44), r() * 4.3 - 2.15, 0.014, r() * 4.3 - 2.15, 0.092, 0.017, 0.068);
    return;
  }
  if (i < 180) {
    const c = color([0xa9a3ff, rose, grass, 0x609532, 0x74a632, 0x497555, 0xff6099, 0x84a537][i - 172]);
    shadow(0, 0, 1.89, 1.4);
    if (i === 175) {
      stick(oak, 0, 0, 0, 0, 1.46, 0, 0.14);
      cluster(0, 1.39, 0, 1.11, 1.12, 1.11, c);
      cluster(0, 0.47, 0, 0.74, 0.67, 0.71, c);
    } else if (i === 176 || i === 174) {
      const w = i === 176 ? 2 : 1;
      round(tint(c, 0.8), 0, 0.57, 0, w, 1.13, 0.72);
      for (let a = 0; a < 34; a++)
        rock(
          tint(c, 0.76 + r() * 0.55),
          (r() - 0.5) * w,
          0.4 + r() * 0.6,
          (r() - 0.5) * 0.69,
          0.34,
          0.42,
          0.28,
        );
    } else {
      const flower = [172, 173, 178].includes(i);
      cluster(0, 0.45, 0, 1.3, 0.9, 1.07, flower ? 0x5d923e : c, 37);
      if (flower) blossoms(0, 0.45, 0, 1.3, 0.89, 1.01, c, 25);
    }
    return;
  }
  if (i < 192) {
    const c = color(
      [
        0x9562d4,
        white,
        0xff5e65,
        0xffbe21,
        0xf83339,
        0x6488f3,
        0xffb4bf,
        0xf88aea,
        white,
        0xff9934,
        0x776ad1,
        0x776cff,
      ][i - 180],
    );
    const tall = [180, 185, 187, 190].includes(i),
      h = i === 183 ? 1.56 : tall ? 0.83 : 0.54;
    shadow(0, 0, 1.26, 1);
    for (let a = 0; a < (i === 183 ? 5 : tall ? 16 : 11); a++) {
      const x = r() - 0.5,
        z = r() * 0.77 - 0.385,
        y = h * (0.56 + r() * 0.56);
      stick(pine, x * 0.75, 0, z * 0.75, x, y, z, 0.022);
      tufts(x, 0, z, 0.32, leaf, 4);
      if (tall)
        for (let b = 0; b < 5; b++)
          rock(
            tint(c, 0.84 + b * 0.14),
            x + 0.021 * Math.sin(b * 3),
            y - 0.22 + b * 0.062,
            z,
            0.113,
            0.129,
            0.092,
          );
      else if (i === 182) pot(c, x, y, z, 0.16, 0.18, 0.16);
      else if (i === 183)
        group(
          x,
          y,
          z,
          r(),
          () => {
            bloom(0, 0, 0, c, 0.35);
            ball(dark, 0, 0.057, 0, 0.217, 0.123, 0.217);
          },
          1,
          1.18,
        );
      else
        bloom(
          x,
          y,
          z,
          i === 188 ? color(pick([rose, white, 0xffca00, 0x9281eb], r)) : c,
          i === 186 ? 0.257 : 0.15,
        );
    }
    return;
  }
  if (i < 200) {
    const c = color([0xff6c67, rose, leaf, leaf, 0xfba351, 0xf26036, 0xffab74, 0xf689ab][i - 192]);
    if (i === 193 || i === 194) {
      for (let a = 0; a < 5; a++) {
        let x = 0;
        for (let b = 0; b < 12; b++) {
          x += r() * 0.34 - 0.17;
          rock(
            tint(i === 194 ? c : leaf, 0.65 + r() * 0.64),
            x,
            0.18 + b * 0.21,
            0.09 + r() * 0.11,
            0.49,
            0.45,
            0.35,
          );
          if (i === 193 && r() > 0.42) bloom(x, 0.27 + b * 0.21, 0.34, c, 0.191);
        }
      }
      return;
    }
    const planter = i === 192 || i === 196 || i === 197,
      h = i === 192 ? 0.26 : 0.47,
      w = i === 192 ? 1.54 : planter ? 2 : 0.56,
      d = i === 192 ? 0.4 : planter ? 1 : 0.55;
    if (planter) {
      box(dark, 0, h * 0.5, 0, w, h, d);
      for (const s of [-1, 1])
        for (let a = 0; a < 3; a++)
          box(oak, 0, ((a + 0.5) * h) / 3, (s * d) / 2, w + 0.05, h / 3 - 0.01, 0.055);
    } else {
      pot(terracotta, 0, h / 2, 0, w, h, d);
      cyl(tint(terracotta, 1.26), 0, h, 0, w * 1.09, 0.08, d * 1.09);
      if (i === 199) for (const s of [-1, 1]) stick(metal, s * 0.27, h, 0, 0, 1.45, 0, 0.022);
    }
    for (let j = 0; j < 12; j++) {
      const x = (r() - 0.5) * w * 0.94,
        z = (r() - 0.5) * d;
      tufts(x, h, z, 0.285, i === 195 ? c : pick(greens, r), 5);
      if (i !== 195) bloom(x, h + 0.21 + r() * 0.14, z, tint(c, 0.72 + r() * 0.63), 0.155);
    }
    return;
  }
  if (i < 208) {
    const c = color([leaf, 0xc5b942, 0x7f9141, 0x739d68, 0x80bc9d, 0x8daf47, leaf, 0xffadc4][i - 200]);
    if (i >= 206) {
      for (let j = 0; j < 5; j++)
        cyl(
          i === 206 ? c : leaf,
          Math.sin(j * 2.4) * 0.357,
          0.07,
          Math.cos(j * 2.4) * 0.35,
          0.47,
          0.035,
          0.43,
        );
      if (i === 207) bloom(0, 0.15, 0, c, 0.36);
    } else if (i === 205)
      for (let j = 0; j < 7; j++) {
        const x = r() - 0.5,
          z = r() - 0.5,
          y = 1.8 + r() * 2;
        cyl(c, x, y / 2, z, 0.086, y, 0.086);
        for (let a = 0; a < 6; a++) {
          cyl(leaf, x, (y * a) / 6, z, 0.1, 0.051, 0.1);
          if (a > 2) tufts(x, (y * a) / 6, z, 0.67, c, 5);
        }
      }
    else {
      for (let j = 0; j < 4; j++)
        tufts(r() * 0.56 - 0.28, 0, r() * 0.56 - 0.28, [0.68, 0.82, 1.23, 0.49, 0.28][i - 200], c);
      if (i === 202)
        for (let j = 0; j < 5; j++) {
          const x = r() - 0.5;
          stick(leaf, x, 0, 0, x, 1.14, 0, 0.034);
          cyl(oak, x, 1.15, 0, 0.08, 0.32, 0.08);
        }
    }
    return;
  }
  if (i < 220) {
    const c = color(
      [
        0xd6c2a5,
        0xd1be93,
        0xb36948,
        0xdaceb6,
        0xb58456,
        0xf3d48e,
        0x9cbc51,
        0x846042,
        stone,
        0xebd7ae,
        0xdec59d,
        oak,
      ][i - 208],
    );
    if (i === 217) cyl(c, 0, 0.012, 0, 2, 0.078, 2);
    else if (i !== 211) box(tint(c, 0.81), 0, 0.006, 0, 2, 0.038, 2);
    if (i === 208 || i === 211 || i === 216) {
      const n = i === 211 ? 2 : i === 216 ? 6 : 3;
      for (let j = 0; j < n * n; j++) {
        const w = 2 / n;
        add(
          'stone',
          tint(c, 0.76 + r() * 0.44),
          ((j % n) + 0.5) * w - 1,
          0.03,
          (Math.floor(j / n) + 0.5) * w - 1,
          w * (0.85 + r() * 0.23),
          0.08,
          w * (0.88 + r() * 0.24),
          0,
          r() * pi,
        );
      }
    } else if ([210, 212, 218, 219].includes(i)) {
      const rows = i === 218 ? 2 : 9,
        cols = i === 210 ? 4 : i === 218 ? 2 : 1;
      for (let a = 0; a < rows; a++)
        for (let b = 0; b < cols; b++)
          box(
            tint(c, 0.78 + r() * 0.43),
            ((b + 0.5) * 2) / cols - 1,
            0.027,
            ((a + 0.5) * 2) / rows - 1,
            2 / cols - 0.018,
            0.061,
            2 / rows - 0.014,
          );
    } else
      for (let a = 0; a < 56; a++) {
        const u = r() * tau,
          d = r() * 0.92;
        rock(tint(c, 0.68 + r() * 0.63), Math.cos(u) * d, 0.032, Math.sin(u) * d, 0.135, 0.029, 0.072);
      }
    return;
  }
  if (i < 228) {
    const c = color([ivory, oak, 0x8c603c, stone, metal, oak, white, oak][i - 220]);
    const h = i === 226 ? 2.36 : i === 227 || i === 222 ? 1.8 : 1.04;
    shadow(0, 0, 3, 1);
    for (const s of [-1, 1]) {
      box(c, s * 0.947, h * 0.5, 0, 0.12, h, 0.14);
      if (i === 220 || i === 221) cone(c, s * 0.947, h + 0.073, 0, 0.195, 0.16, 0.195);
    }
    if (i === 223)
      for (let a = 0; a < 5; a++)
        for (let b = 0; b < 4; b++)
          round(tint(c, 0.69 + r() * 0.54), (b - 1.5) * 0.49, 0.1 + a * 0.21, 0, 0.51, 0.216, 0.42);
    else if (i === 226) {
      box(c, 0, h, 0, 2.31, 0.14, 0.65);
      for (let j = -4; j <= 4; j++) box(c, j * 0.253, h + 0.142, 0, 0.11, 0.19, 0.86);
      for (const s of [-1, 1])
        for (let j = 0; j < 12; j++) {
          rock(leaf, s * 0.93, 0.1 + j * 0.21, 0.14, 0.54, 0.48, 0.45);
          bloom(s * 0.93, 0.28 + j * 0.21, 0.29, rose);
        }
    } else {
      for (const y of [0.19, h - 0.29]) box(c, 0, y, -0.063, 2, 0.11, 0.097);
      if (i === 221 || i === 225) stick(c, -0.89, 0.18, 0, 0.89, h - 0.28, 0, 0.092, 'box');
      if (i !== 225)
        for (let j = -4; j <= 4; j++) {
          const u = h + (i === 221 ? Math.cos(j * 0.36) * 0.17 : 0);
          box(
            c,
            j * 0.2,
            u * 0.48,
            0.03,
            i === 224 || i === 227 ? 0.045 : i === 222 ? 0.193 : 0.135,
            u * 0.9,
            0.062,
          );
          if (i === 220 || i === 224) cone(c, j * 0.2, u * 0.943, 0.03, 0.175, 0.144, 0.097);
          if (i === 227) box(c, 0, ((j + 4.5) * h) / 9, 0.067, 2, 0.051, 0.053);
        }
    }
    return;
  }
  if (i < 236) {
    const c = color(i === 230 || i === 231 ? 0xdfceac : i === 234 || i === 235 ? oak : 0x48bcb3);
    if ([228, 232, 235].includes(i)) {
      const tub = i === 235;
      const w = tub ? 2.46 : i === 232 ? 2.2 : 4.68,
        d = w * 0.766,
        h = tub ? 0.81 : 0.051;
      if (tub) cyl(c, 0, 0.39, 0, w + 0.28, 0.78, d + 0.28);
      add('pool', tub ? 0x68d4cd : c, 0, h - 0.035, 0, w, 0.077, d);
      for (let j = 0; j < 31; j++) {
        const a = (j * tau) / 31,
          x = w * 0.5 * Math.cos(a),
          z = d * 0.5 * Math.sin(a);
        if (tub) box(tint(c, 0.71 + r() * 0.48), x, h / 2, z, 0.186, h + 0.11, 0.25, 0, -a);
        else {
          add(
            'stone',
            tint(stone, 0.64 + r() * 0.68),
            x,
            0.061,
            z,
            0.36 + r() * 0.42,
            0.23 + r() * 0.36,
            0.46,
            0,
            a,
          );
          if (j % 4 === 0) tufts(x, 0.077, z, 0.39 + r() * 0.58, grass);
        }
        add(
          'water',
          0x9ce3d6,
          r() * w * 0.56 - w * 0.28,
          h + 0.009,
          r() * d * 0.7 - d * 0.35,
          0.044 + r() * 0.34,
          0.004,
          0.023,
        );
      }
      if (i === 228)
        for (let a = 0; a < 10; a++) {
          const x = Math.sin(2.4 * a),
            z = Math.cos(2.4 * a) * 1.16;
          cyl(tint(leaf, 0.8 + r() * 0.48), x, 0.072, z, 0.48, 0.046, 0.39);
          if (a % 3 === 0) bloom(x, 0.145, z, rose, 0.23);
        }
    } else if (i === 229 || i === 233) {
      const w = i === 229 ? 4 : 2,
        d = i === 229 ? 6 : 2;
      add('water', c, 0, 0.017, 0, w, 0.074, d);
      if (i === 229)
        for (const s of [-1, 1]) {
          box(ivory, 0, 0.05, s * 3, w + 0.41, 0.16, 0.26);
          box(ivory, s * 2, 0.05, 0, 0.27, 0.16, d);
          for (let j = 0; j < 11; j++)
            box(0xabeee8, s * 0.91, 0.066, j * 0.501 - 2.5, 0.22 + r() * 0.56, 0.006, 0.024);
        }
    } else if (i === 234) {
      for (let j = -7; j <= 7; j++)
        box(tint(c, 0.8 + r() * 0.35), 0, 0.53 - j * j * 0.009, j * 0.271, 1.53, 0.123, 0.268, j * 0.07);
      for (const s of [-1, 1])
        for (let j = -3; j <= 3; j++) {
          box(c, 0.69 * s, 0.87 - j * j * 0.055, j * 0.653, 0.082, 0.81, 0.083);
          box(c, 0.69 * s, 1.25 - j * j * 0.055, j * 0.653, 0.098, 0.085, 0.689, j * 0.16);
        }
    } else {
      cyl(c, 0, 0.34, 0, 0.33, 0.69, 0.33);
      for (let a = 0; a < (i === 230 ? 3 : 1); a++) {
        const w = i === 231 ? 0.97 : 2.13 - a * 0.69,
          y = a * 0.63 + 0.38;
        pot(c, 0, y, 0, w, 0.36, w);
        add('pool', 0x5bcbcb, 0, y + 0.18, 0, w * 0.9, 0.036, w * 0.9);
        if (i === 230) cyl(c, 0, y + 0.3, 0, 0.24, 0.61, 0.24);
      }
    }
    return;
  }
  if (i < 244) {
    const c = color([stone, 0xb6a994, 0x83796c, 0x86924f, 0x92b944, 0x938576, stone, oak][i - 236]);
    shadow(0, 0, 2, 1.51);
    if (i >= 242)
      for (let j = -4; j <= 4; j++)
        cyl(tint(c, 0.8 + r() * 0.4), j * 0.22, 0.13, 0, 0.22, 0.26 + r() * 0.08, 0.22);
    else if (i === 240) ball(c, 0, -0.15, 0, 3, 2, 2.57);
    else
      for (let a = 0; a < [1, 17, 4, 1, 1, 7][i - 236]; a++) {
        const w = i === 237 ? 0.22 : i === 236 || i === 239 ? 1.2 : 0.66;
        add(
          'stone',
          tint(c, 0.67 + r() * 0.55),
          a ? r() * 1.6 - 0.8 : 0,
          w * 0.19,
          a ? r() - 0.5 : 0,
          w,
          w * (0.45 + r() * 0.56),
          w * 0.85,
          0,
          r() * pi,
        );
        if (i === 241) tufts(r() - 0.5, 0.14, r() - 0.5, 0.56, leaf);
      }
    return;
  }
  const c = color(
    [oak, ivory, oak, 0xfca96f, ivory, oak, stone, metal, 0x9a4031, metal, oak, 0x7d9b86][i - 244],
  );
  shadow(0, 0, 2.73, 1.93);
  if (i <= 246) {
    for (const x of [-0.77, 0.77]) for (const z of [-0.24, 0.24]) box(metal, x, 0.21, z, 0.07, 0.42, 0.077);
    for (let a = -2; a <= 2; a++) box(c, 0, 0.457, a * 0.129, 1.96, 0.097, 0.121);
    if (i === 244)
      for (let a = 0; a < 4; a++) box(c, 0, 0.58 + a * 0.155, -0.33 - a * 0.038, 1.96, 0.132, 0.09, -0.21);
    if (i === 245) {
      round(c, 0, 0.5, 0, 1.35, 0.14, 0.73);
      round(c, 0.74, 0.75, 0, 0.17, 0.73, 0.73, 0, 0, -0.65);
    }
    if (i === 246) {
      box(c, 0, 0.81, 0, 2.09, 0.131, 1.01);
      for (const s of [-1, 1]) {
        box(c, 0, 0.455, s * 0.78, 2.02, 0.115, 0.354);
        for (const x of [-0.72, 0.72]) box(c, x, 0.38, s * 0.46, 0.105, 0.95, 0.127, -s * 0.72);
      }
    }
  } else if (i === 247) {
    cyl(metal, 0, 0.04, 0, 0.71, 0.08, 0.71);
    cyl(oak, 0, 1.19, 0, 0.058, 2.38, 0.058);
    cone(c, 0, 2.42, 0, 3, 0.92, 3);
    for (let j = 0; j < 12; j++)
      stick(ivory, 0, 2.885, 0, Math.sin((j * pi) / 6) * 1.51, 1.96, Math.cos((j * pi) / 6) * 1.51, 0.036);
  } else if (i === 248 || i === 249 || i === 254) {
    for (const x of [-1.72, 1.72]) {
      if (i === 248) for (const z of [-1.38, 1.38]) box(c, x, 1.3, z, 0.19, 2.61, 0.19);
      else box(c, x, 1.3, 0, 0.097, 2.61, 0.104);
    }
    if (i === 248) {
      for (const z of [-1.38, 1.38]) box(c, 0, 2.61, z, 4, 0.198, 0.189);
      for (let j = -5; j <= 5; j++) box(c, j * 0.354, 2.78, 0, 0.128, 0.193, 3.87);
    } else if (i === 249) {
      box(c, 0, 2.54, 0, 3.6, 0.18, 0.17);
      for (const x of [-0.81, 0.81]) stick(dark, x, 0.56, 0, x, 2.53, 0, 0.03);
      box(c, 0, 0.52, 0, 1.79, 0.119, 0.63);
      box(c, 0, 0.79, -0.278, 1.79, 0.56, 0.09);
    } else
      for (let j = -6; j <= 6; j++) {
        const x = j * 0.28,
          y = 2.01 + j * j * 0.014;
        if (j < 6) stick(metal, x, y, 0, x + 0.28, 2.01 + (j + 1) ** 2 * 0.014, 0, 0.021);
        glow(0xffdf8b, x, y - 0.075, 0, 0.106, 0.132, 0.106);
        add('halo', 0xffac3e, x, y, 0, 0.82, 0.82, 1);
      }
  } else if (i === 250) {
    for (let j = 0; j < 13; j++) {
      const a = (j * tau) / 13;
      round(tint(c, 0.8 + r() * 0.4), Math.sin(a) * 0.66, 0.17, Math.cos(a) * 0.66, 0.31, 0.34, 0.24, 0, a);
    }
    for (let j = 0; j < 8; j++)
      cone(
        j % 2 ? 0xff7c1e : 0xffda24,
        r() * 0.5 - 0.25,
        0.3,
        r() * 0.5 - 0.25,
        0.22,
        0.43 + r() * 0.57,
        0.229,
      );
    add('halo', 0xff9b28, 0, 0.45, 0.31, 2, 2, 1);
  } else if (i === 251) {
    for (const x of [-0.49, 0.49]) box(metal, x, 0.4, 0, 0.083, 0.81, 0.45);
    round(c, 0, 0.96, 0, 1.32, 0.6, 0.61);
    box(metal, 0, 0.92, 0, 1.75, 0.085, 0.71);
    box(ivory, 0, 1.04, 0.34, 0.82, 0.06, 0.08);
  } else if (i === 252) {
    box(oak, 0, 0.58, 0, 0.13, 1.17, 0.13);
    round(c, 0, 1.21, 0, 0.51, 0.42, 0.76);
    box(metal, 0, 1.25, 0.383, 0.33, 0.05, 0.03);
    box(white, 0.26, 1.42, 0, 0.028, 0.41, 0.038);
    box(0xff4336, 0.26, 1.59, 0.09, 0.033, 0.12, 0.2);
  } else if (i === 253) {
    cyl(c, 0, 0.459, 0, 0.093, 0.92, 0.093);
    glow(0xffdf96, 0, 0.98, 0, 0.24, 0.31, 0.24);
    for (const x of [-0.13, 0.13]) for (const z of [-0.13, 0.13]) box(c, x, 0.98, z, 0.026, 0.35, 0.023);
    cone(c, 0, 1.22, 0, 0.54, 0.23, 0.54);
    add('halo', 0xffaf32, 0, 1, 0.135, 1.61, 1.61, 1);
  } else {
    box(c, 0, 1, 0, 2.6, 2, 2);
    for (let j = -6; j <= 6; j++) box(tint(c, 0.92 + r() * 0.2), j * 0.195, 1, 1.016, 0.181, 2, 0.054);
    box(ivory, 0, 0.899, 1.067, 1.11, 1.8, 0.112);
    for (const s of [-1, 1]) {
      box(dark, s * 0.74, 2.32, 0, 1.71, 0.129, 2.46, 0, 0, -s * 0.43);
      stick(oak, -0.53, 0.15, 1.14, 0.53, 1.63, 1.14, 0.084);
    }
    for (let j = 0; j < 9; j++) box(ivory, 0, 2.04 + j * 0.072, 0, 2.6 - j * 0.28, 0.076, 2);
  }
}
