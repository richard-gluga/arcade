import { pi, tint, pick, oak, dark, ivory, metal, brass, white, terracotta } from './kit.js';
export function architecture(k, i) {
  const { box, round, ball, cyl, stick, add, glass, glow, color, r, group, shadow, cone } = k;
  const cream = 0xffedd0,
    stone = 0xb0987c,
    trim = 0xfff5df,
    teal = 0x3a7466;
  function masonry(x, y, z, w, h, depth, base, rows, cols) {
    box(tint(base, 0.72), x, y, z, w, h, depth - 0.04);
    for (let j = 0; j < rows; j++) {
      const u = w / cols,
        off = (j % 2) * 0.5;
      for (let a = 0; a < cols + off; a++) {
        const left = Math.max(0, a - off),
          right = Math.min(cols, a + 1 - off);
        box(
          tint(base, 0.79 + r() * 0.43),
          x - w / 2 + ((left + right) * u) / 2,
          y - h / 2 + ((j + 0.5) * h) / rows,
          z,
          (right - left) * u - 0.015,
          h / rows - 0.018,
          depth + r() * 0.018,
        );
      }
    }
  }
  function pane(x, y, z, w, h, cols, rows, frame = ivory) {
    const paneStart = k.parts.length;
    glass(0x6d999a, x, y, z, w, h, 0.042);
    for (const s of [-1, 1]) {
      box(frame, x + (s * w) / 2, y, z, 0.077, h + 0.09, 0.135);
      box(frame, x, y + (s * h) / 2, z, w + 0.13, 0.075, 0.14);
    }
    for (let col = 1; col < cols; col++) box(frame, x - w / 2 + (col * w) / cols, y, z, 0.04, h, 0.08);
    for (let row = 1; row < rows; row++) box(frame, x, y - h / 2 + (row * h) / rows, z, w, 0.04, 0.08);
    const tagPane = () => {
      for (const part of k.parts.slice(paneStart)) part.hinge = x - w / 2;
    };
    if (rows === 1) {
      glass(0x88bfcd, x, y + h * 0.187, z + 0.026, w - 0.081, h * 0.58, 0.013);
      glass(0x668d8e, x, y - h * 0.304, z + 0.026, w - 0.081, h * 0.35, 0.013);
      for (const f of [-0.28, -0.08])
        glass(0xbce4e4, x + w * f, y + 0.16 * h, z + 0.036, w * 0.056, h * 0.5, 0.007, 0, 0, -0.47);
      tagPane();
      return;
    }
    for (let a = 0; a < cols; a++) {
      const cx = x - w / 2 + ((a + 0.5) * w) / cols;
      glass(0xaad1ce, cx, y + h / 2 - (h / rows) * 0.5, z + 0.023, w / cols - 0.07, h / rows - 0.06, 0.012);
      glass(0xffcc85, cx, y - h / 2 + (h / rows) * 0.5, z + 0.023, w / cols - 0.07, h / rows - 0.06, 0.012);
    }
    tagPane();
  }
  function siding(x, y, z, w, h, c, type) {
    if (type === 2 || type === 3)
      return masonry(
        x,
        y,
        z,
        w,
        h,
        0.22,
        c,
        Math.max(1, Math.round(h * (type === 2 ? 3 : 5))),
        type === 2 ? 4 : 5,
      );
    box(c, x, y, z, w, h, 0.2);
    if (type === 1 || type === 4)
      for (let a = 0; a < 12; a++) {
        const shade = tint(c, 0.87 + r() * 0.22);
        if (type === 1)
          box(shade, x, y - h / 2 + ((a + 0.5) * h) / 12, z + 0.1, w, h / 12 - 0.009, 0.045, 0.07);
        else box(shade, x - w / 2 + ((a + 0.5) * w) / 12, y, z + 0.1, w / 12 - 0.012, h, 0.055);
      }
    if (type === 5) {
      box(ivory, x, y - 0.24, z, w, 0.085, 0.29);
      for (let j = 0; j < 6; j++)
        box(ivory, x - w / 2 + ((j + 0.5) * w) / 6, y - 0.82, z + 0.1, 0.05, 1.1, 0.055);
    }
  }
  function rim(x, y, z, rad, frame) {
    for (let n = 0; n < 20; n++) {
      const a = (n * pi) / 20,
        b = ((n + 1) * pi) / 20;
      stick(
        frame,
        x + Math.cos(a) * rad,
        y + Math.sin(a) * rad,
        z,
        x + Math.cos(b) * rad,
        y + Math.sin(b) * rad,
        z,
        0.105,
      );
    }
  }
  if (i < 24) {
    const plaster = color([cream, 0xa7c6bb, 0xbfae99, 0xba694f, oak, 0xb5bf9b][i] ?? cream);
    if (i < 7) siding(0, i === 6 ? 0.59 : 1.5, 0, 2, i === 6 ? 1.18 : 3, plaster, i);
    else if (i === 12) {
      // A circular reveal with two functioning sashes.
      for (let j = 0; j < 48; j++) {
        const x = (j + 0.5) / 24 - 1,
          cap = Math.sqrt(Math.max(0, 0.67 ** 2 - x * x));
        box(plaster, x, (1.65 - cap) / 2, 0, 1 / 24 + 0.001, 1.65 - cap, 0.2);
        box(plaster, x, 3 - (1.35 - cap) / 2, 0, 1 / 24 + 0.001, 1.35 - cap, 0.2);
      }
      for (const s of [-1, 1]) {
        add('ring', teal, 0, 1.65, s * 0.13, 1.47, 1.47, 1.47);
        cyl(0xffca85, 0, 1.65, s * 0.2, 1.24, 0.08, 1.24, pi / 2);
        for (let j = 0; j < 2; j++) box(trim, 0, 1.65, s * 0.26, 1.3, 0.055, 0.05, 0, 0, (j * pi) / 2);
      }
    } else {
      const door = i === 7 || i >= 16,
        arch = [7, 15, 16].includes(i),
        open = i === 7 || i === 23;
      const width = [10, 11, 18, 19, 20, 7, 23].includes(i) ? 1.66 : i === 8 ? 1.06 : 1.29;
      const foot = door ? 0 : i === 10 ? 0.21 : i === 14 ? 1.38 : 0.79,
        top = arch ? 2.69 : 2.5;
      const frame = color(i === 11 || i === 14 || i === 19 ? metal : i === 16 ? dark : trim);
      const panel = color([teal, 0xa35a41, ivory, metal, oak, 0x8f9e92, 0x565450, ivory][i - 16] ?? teal);
      for (const s of [-1, 1]) {
        box(cream, (s * (1 + width / 2)) / 2, 1.5, 0, 1 - width / 2, 3, 0.2);
        box(
          frame,
          s * (width / 2 + 0.025),
          (foot + top) / 2 - (arch ? width / 4 : 0),
          0,
          0.105,
          top - foot - (arch ? width / 2 : 0),
          0.32,
        );
      }
      if (foot) box(cream, 0, foot / 2, 0, width, foot, 0.2);
      box(cream, 0, (top + 3) / 2, 0, width, 3 - top, 0.2);
      box(trim, 0, foot + 0.013, 0, width + 0.32, 0.115, 0.45);
      if (arch) {
        const radius = width / 2,
          mid = top - radius;
        for (let j = 0; j < 24; j++) {
          const u = (j + 0.5) / 12 - 1,
            cap = radius * (1 - Math.sqrt(1 - u * u));
          box(cream, u * radius, top - cap / 2, 0, width / 24 + 0.002, cap + 0.001, 0.204);
          if (!open) {
            box(
              door ? panel : 0xffca8b,
              u * radius,
              (mid + top - cap) / 2,
              0,
              width / 24 + 0.002,
              radius - cap + 0.015,
              0.145,
            );
            if (door) k.parts.at(-1).hinge = -radius;
          }
        }
        for (const s of [-1, 1]) rim(0, mid, s * 0.135, radius, frame);
      } else box(frame, 0, top, 0, width + 0.24, 0.115, 0.33);
      if (!door || [18, 19].includes(i)) {
        const h = top - foot - (arch ? width / 2 : 0),
          z = i === 9 ? 0.31 : 0.025;
        pane(
          0,
          foot + h / 2,
          z,
          width,
          h,
          i === 11 ? 1 : i === 10 ? 4 : 2,
          i === 11 || i === 19 ? 1 : 3,
          i === 8 ? dark : frame,
        );
        if (i === 9) {
          for (const s of [-1, 1]) box(cream, 0, foot + h / 2 + (s * h) / 2, 0.19, width + 0.18, 0.15, 0.54);
          for (const s of [-1, 1]) box(panel, (s * width) / 2, foot + h / 2, 0.15, 0.1, h, 0.35);
        }
        if (i === 8 || i === 13) {
          for (const s of [-1, 1]) {
            const x = s * (width / 2 + 0.253);
            box(tint(panel, 0.72), x, 1.65, 0.158, 0.36, 1.76, 0.079);
            for (let j = 0; j < 10; j++) box(panel, x, 0.93 + j * 0.158, 0.21, 0.3, 0.138, 0.06, 0.18);
            for (const b of [0, 1]) box(dark, x, 1.05 + b * 1.17, 0.246, 0.32, 0.055, 0.04);
          }
        }
      } else if (!open) {
        const leafStart = k.parts.length;
        const h = top - (arch ? width / 2 : 0);
        box(panel, 0, h / 2, 0, width, h, 0.145);
        for (const s of [-1, 1]) {
          for (let j = 0; j < 6; j++)
            box(
              tint(panel, 0.8 + r() * 0.36),
              -width / 2 + ((j + 0.5) * width) / 6,
              h / 2,
              s * 0.075,
              width / 6 - 0.009,
              h,
              0.042,
            );
          if (i === 16 || i === 21) {
            cyl(brass, 0, 1.64, s * 0.115, 0.59, 0.059, 0.59, pi / 2);
            cyl(0xffdb90, 0, 1.64, s * 0.15, 0.48, 0.03, 0.48, pi / 2);
            for (let a = 0; a < 2; a++) box(dark, 0, 1.64, s * 0.17, 0.48, 0.04, 0.03, 0, 0, (a * pi) / 2);
          }
          if (i === 20) stick(dark, -width / 2, 0.16, s * 0.12, width / 2, 2.34, s * 0.12, 0.1, 'box');
          if (i === 17)
            for (const a of [-1, 1])
              for (const y of [0.65, 1.81]) box(tint(panel, 1.28), a * 0.28, y, s * 0.119, 0.46, 0.81, 0.06);
          if (i === 22)
            for (let a = 0; a < 4; a++) box(metal, 0, 0.48 + a * 0.48, s * 0.127, width, 0.028, 0.05);
          for (const y of [0.27, i === 21 ? 1.17 : h - 0.17])
            box(tint(panel, 0.69), 0, y, s * 0.118, width, 0.085, 0.05);
          ball(brass, 0.42, 1.04, s * 0.18, 0.137, 0.139, 0.139);
        }
        for (const part of k.parts.slice(leafStart)) part.hinge = -width / 2;
      }
    }
    if (i !== 6) box(trim, 0, 2.95, 0, 2, 0.105, 0.263);
    if (!(i === 7 || i >= 16)) {
      box(stone, 0, 0.129, 0, 2, 0.26, 0.235);
      box(trim, 0, 0.286, 0, 2, 0.07, 0.27);
    }
    shadow(0, 0, 3, 1.15);
    return;
  }
  if (i < 32) {
    const n = i - 24,
      c = color([0xd09b66, 0x85543d, 0xe5bc90, 0xb37b4e, ivory, 0xe6dfd3, 0xd3bfa6, 0x909c8f][n]);
    box(tint(c, 0.62), 0, 0.026, 0, 2, 0.07, 2);
    const cols = n < 3 ? 1 : n === 7 ? 1 : 4,
      rows = n < 3 ? 10 : cols;
    for (let a = 0; a < cols; a++)
      for (let b = 0; b < rows; b++) {
        const x = ((a + 0.5) * 2) / cols - 1,
          z = ((b + 0.5) * 2) / rows - 1;
        if (n === 3)
          for (let j = -1; j <= 1; j++)
            box(
              tint(c, 0.85 + r() * 0.35),
              x + j * 0.165 * ((a + b) % 2),
              0.07,
              z + j * 0.165 * ((a + b + 1) % 2),
              0.494,
              0.03,
              0.16,
              0,
              (pi / 2) * ((a + b) % 2),
            );
        else
          box(
            n === 4 && (a + b) % 2 ? metal : tint(c, 0.92 + r() * 0.16),
            x,
            0.07,
            z,
            2 / cols - 0.006,
            0.03,
            2 / rows - 0.005,
          );
      }
    if (n === 6)
      for (let j = 0; j < 70; j++)
        k.rock(pick([dark, ivory, teal], r), r() * 2 - 1, 0.086, r() * 2 - 1, 0.05, 0.005, 0.056);
    return;
  }
  // Roof modules cover a 4 × 6 m core, including their own gable ends.
  function gable(style, tile) {
    const height = style === 34 ? 1.55 : 2.13;
    const slope = Math.atan(height / 2),
      length = 2.33 / Math.cos(slope);
    for (const s of [-1, 1]) {
      for (let j = 0; j < 22; j++) {
        const w = 4 * (1 - j / 22);
        box(cream, 0, ((j + 0.5) * height) / 22, 2.99 * s, w, height / 22 + 0.005, 0.18);
      }
      box(dark, 0, 0.05, 3.1 * s, 4, 0.126, 0.12);
      for (let j = -1; j <= 1; j++)
        box(oak, j * 0.94, (height - Math.abs(j)) / 2, s * 3.1, 0.102, height - Math.abs(j), 0.103);
      if (style !== 34) {
        cyl(trim, 0, 0.85, s * 3.17, 0.91, 0.121, 0.91, pi / 2);
        cyl(0x425354, 0, 0.85, s * 3.24, 0.72, 0.11, 0.72, pi / 2);
        cyl(0xffcb7f, 0, 0.85, s * 3.305, 0.57, 0.044, 0.57, pi / 2);
        for (let j = 0; j < 2; j++) box(trim, 0, 0.85, s * 3.34, 0.59, 0.054, 0.045, 0, 0, (j * pi) / 2);
      }
      box(dark, s * 1.165, height - (1.165 * height) / 2, 0, length, 0.17, 6.68, 0, 0, -s * slope);
      for (let j = 0; j < 13; j++) {
        const u = (j + 0.48) / 13,
          x = s * u * 2.33,
          y = height * (1 - u * 1.165) + 0.169;
        const n = style === 33 ? 14 : 17;
        for (let a = 0; a < n; a++) {
          const z = -3.33 + ((a + 0.5) * 6.66) / n;
          box(
            tint(tile, 0.73 + r() * 0.5),
            x,
            y + r() * 0.017,
            z,
            length / 13 + 0.064,
            0.108,
            6.66 / n - 0.006,
            0,
            0,
            -s * (slope - 0.112),
          );
        }
      }
      for (const end of [-1, 1]) {
        box(
          trim,
          s * 1.15,
          height - (1.15 * height) / 2 + 0.04,
          end * 3.369,
          length + 0.03,
          0.245,
          0.157,
          0,
          0,
          -s * slope,
        );
        box(
          tint(tile, 0.74),
          s * 1.153,
          height - (1.153 * height) / 2 + 0.215,
          end * 3.4,
          length + 0.06,
          0.124,
          0.18,
          0,
          0,
          -s * slope,
        );
      }
      box(trim, s * 2.32, -height * 0.165 + 0.006, 0, 0.143, 0.21, 6.82);
    }
    for (let j = 0; j < 18; j++)
      cyl(tint(tile, 1.09 + r() * 0.24), 0, height + 0.2, (j - 8.5) * 0.385, 0.35, 0.39, 0.35, pi / 2);
  }
  if (i < 40) {
    const tile = color(
      [0xb55635, 0x495667, 0x966546, 0x59636a, 0x588483, 0x455762, 0x7e5940, 0xb55635][i - 32],
    );
    if (i < 35) gable(i, tile);
    if (i === 35 || i === 36) {
      if (i === 36) glass(tile, 0, 0.03, 0, 4.1, 0.18, 6.1);
      else box(tile, 0, 0.03, 0, 4.37, 0.23, 6.37);
      for (const s of [-1, 1]) {
        box(trim, 2.12 * s, 0.04, 0, 0.145, 0.32, 6.35);
        box(trim, 0, 0.04, 3.12 * s, 4.34, 0.32, 0.145);
      }
      if (i === 36) for (let j = -3; j <= 3; j++) box(white, 0, 0.15, j, 4.18, 0.129, 0.09);
    }
    if (i === 37)
      for (let j = 0; j < 19; j++)
        box(tint(tile, 0.86 + r() * 0.3), 0, 0.095 * j, 0, 4.6 - j * 0.24, 0.148, 6.6 - j * 0.24);
    if (i === 38) {
      box(oak, 0, 0.51, 0, 4.62, 0.161, 6.48, 0, 0, 0.272);
      for (let j = -6; j <= 6; j++)
        box(tint(tile, 0.88 + r() * 0.25), j * 0.34, 0.636 + j * 0.095, 0, 0.35, 0.11, 6.56, 0, 0, 0.33);
    }
    if (i === 39) {
      box(cream, 0, 0.51, 0, 1.51, 1.53, 1.55);
      pane(0, 0.67, 0.82, 1.08, 1.02, 2, 2, dark);
      group(0, 1.31, 0, 0, () => gable(34, tile), 0.393);
    }
    return;
  }
  const c = color(i === 40 ? 0xb48067 : i === 42 ? oak : trim);
  function rails(z) {
    for (const s of [-1, 1]) box(c, 0.944 * s, 0.59, z, 0.12, 1.19, 0.12);
    box(c, 0, 1.053, z, 2, 0.123, 0.134);
    box(c, 0, 0.24, z, 2, 0.092, 0.098);
    for (let j = -4; j <= 4; j++) box(c, j * 0.188, 0.647, z, 0.053, 0.84, 0.053);
  }
  if (i === 40) {
    masonry(0, 1.32, 0, 0.84, 2.64, 0.77, c, 14, 2);
    for (const y of [2.5, 2.68]) box(cream, 0, y, 0, 1.01, 0.144, 0.935);
    for (const x of [-0.242, 0.242]) {
      cyl(terracotta, x, 2.95, 0, 0.31, 0.58, 0.31);
      cyl(dark, x, 3.23, 0, 0.39, 0.1, 0.39);
    }
  }
  if (i === 41) {
    box(c, 0, 1.5, 0, 0.19, 3, 0.19);
    for (const y of [0.25, 2.83]) box(c, 0, y, 0, 0.33, 0.358, 0.33);
    for (const s of [-1, 1]) stick(c, 0, 2.32, 0, s * 0.66, 2.94, 0, 0.108, 'box');
  }
  if (i === 42) box(c, 0, 0.09, 0, 4, 0.18, 0.18);
  if (i === 43 || i === 45) {
    const n = i === 43 ? 3 : 15;
    for (let j = 0; j < n; j++) {
      box(c, 0, (n - j) * 0.099, (j - n / 2) * 0.266, i === 43 ? 2 : 1.21, (n - j) * 0.198, 0.278);
      box(oak, 0, (n - j) * 0.198, (j - n / 2) * 0.266, i === 43 ? 2.04 : 1.23, 0.052, 0.29);
    }
    if (i === 45)
      for (const s of [-1, 1]) {
        stick(c, 0.57 * s, 3.9, -2, 0.57 * s, 1, 1.82, 0.09);
        for (let j = 0; j < 8; j++) box(c, 0.57 * s, 3.4 - j * 0.4, -2 + j * 0.53, 0.064, 1, 0.064);
      }
  }
  if (i === 44 || i === 46) rails(i === 46 ? 0.67 : 0);
  if (i === 46) {
    box(oak, 0, 0.02, 0, 2, 0.17, 1.45);
    for (const s of [-1, 1]) group(0.94 * s, 0, 0, pi / 2, () => rails(0), 0.72);
  }
  if (i === 47) group(0, 0.31, 0, 0, () => pane(0, 0, 0, 1.34, 1.86, 2, 3, c), 1, -pi / 2);
}
