import { pi, tau, oak, dark, ivory, white, metal, brass, terracotta, leaf, tint } from './kit.js';
import { architecture } from './architecture.js';
import { garden } from './garden.js';
export function details(k, id) {
  const n = id - 256,
    { color, box, round, ball, cyl, pot, stick, cone, add, rock, group, shadow } = k;
  const c = color(
    n < 16
      ? oak
      : n < 32
        ? 0xa2876b
        : [0x4e988c, 0xfbddd0, 0xe8b866, 0x9f91b3, 0xc17844, 0x9a613b, 0x7391ad, 0xb3cfcc][n % 8],
  );
  switch (n) {
    case 0:
      box(color(ivory), 0, -0.04, 0, 2, 0.08, 2);
      break;
    case 1:
      cyl(metal, 0, 1.59, 0, 0.144, 3.18, 0.144);
      for (let j = 0; j < 18; j++)
        group(0, j / 6, 0, (-j * pi) / 10, () => {
          box(c, 0.552, 0.105, 0, 1.063, 0.115, 0.356);
          cyl(brass, 1, 0.594, 0, 0.036, 1, 0.036);
          stick(metal, 1, 1.09, 0, 0.95, 1.26, 0.31, 0.066);
        });
      break;
    case 2:
      for (let j = 0; j < 18; j++) {
        const y = (j + 1) / 6,
          z = 2.21 - j * 0.259,
          w = 3.34 - 0.052 * j;
        box(c, 0, y / 2, z, w, y, 0.26);
        box(ivory, 0, y, z, w + 0.06, 0.046, 0.306);
        for (const a of [-1, 1]) {
          cyl(ivory, a * (w / 2 - 0.04), y + 0.425, z, 0.093, 0.86, 0.093);
          stick(dark, a * (w / 2 - 0.04), y + 0.85, z, a * (w / 2 - 0.066), y + 1.017, z - 0.259, 0.086);
        }
      }
      break;
    case 3:
    case 4: {
      const y = n === 3 ? 2.08 : 1.48;
      for (const a of [-1, 1]) for (const b of [-1, 1]) box(dark, a * 1.91, y / 2, b * 1.41, 0.13, y, 0.13);
      for (let j = 0; j < 15; j++) box(c, 0, y, -1.4 + j * 0.2, 4, 0.142, 0.195);
      if (n === 3) for (let j = 0; j < 3; j++) group(0, y, 0, (j * pi) / 2, () => architecture(k, 44));
      else
        for (let j = 0; j < 9; j++) box(c, 1.43, j * 0.084, 3.57 - j * 0.27, 1.138, (j + 1) * 0.165, 0.274);
      break;
    }
    case 5:
      for (let j = 0; j < 5; j++)
        for (let a = 0; a < 4; a++)
          box(tint(c, 0.81 + k.r() * 0.34), -0.75 + a * 0.5, j * 0.2 + 0.1, 0, 0.488, 0.19, 0.42);
      break;
    case 6:
      k.glass(0x9bcbcf, 0, 0.533, 0, 2, 1, 0.052);
      for (const x of [-0.978, 0.978]) box(c, x, 0.562, 0, 0.045, 1.124, 0.087);
      box(c, 0, 1.11, 0, 2, 0.053, 0.084);
      break;
    case 7:
      for (const x of [-0.928, 0.928]) {
        cyl(c, x, 1, 0, 0.154, 2, 0.154);
        box(ivory, x, 2, 0, 0.213, 0.09, 0.21);
      }
      for (let j = 0; j < 22; j++)
        box(
          c,
          0.925 * Math.cos((j * pi) / 21),
          2 + 0.925 * Math.sin((j * pi) / 21),
          0,
          0.165,
          0.182,
          0.159,
          0,
          0,
          (j * pi) / 21,
        );
      break;
    case 8:
      box(c, 0, 0.052, 0, 1, 0.104, 0.5);
      break;
    case 9:
      pot(c, 0, 0.246, 0, 0.1, 0.492, 0.1);
      break;
    case 10:
      for (const x of [-0.475, 0.475]) {
        box(c, x, 0.272, 0, 0.044, 0.544, 0.05);
        box(c, 0, x * 0.525 + 0.272, 0, 1, 0.044, 0.05);
      }
      break;
    case 11:
      cyl(c, 0, 0.426, 0, 0.082, 0.852, 0.082);
      for (let j = 0; j < 6; j++) ball(c, 0, 0.082 + j * 0.137, 0, 0.148, 0.152, 0.148);
      break;
    case 12:
      round(c, 0, 0.083, 0, 0.672, 0.166, 0.657);
      break;
    case 13:
      cyl(c, 0, 0.037, 0, 0.043, 0.074, 0.043);
      ball(c, 0, 0.077, 0, 0.08, 0.036, 0.08);
      break;
    case 14:
      box(c, 0, 0.022, 0, 1.3, 0.044, 0.267);
      break;
    case 15:
      for (let j = 0; j < 18; j++) {
        box(c, (j - 8.5) * 0.055, 0.5, 0, 0.029, 1, 0.022);
        box(c, 0, j * 0.055, 0.02, 1, 0.024, 0.022);
      }
      break;
    case 16:
    case 18: {
      const h = n === 16 ? 2.29 : 1.08;
      for (let j = 0; j < 34; j++) {
        const a = k.r() * pi;
        rock(tint(c, 0.89 + k.r() * 0.36), Math.cos(a), k.r() * 0.7 * h, -Math.sin(a), 0.812, h, 0.969);
      }
      add('pool', 0x3ca6bd, 0, 0.081, 0.75, 2.51, 0.164, 2.37);
      for (let j = 0; j < 19; j++) {
        const f = j / 18;
        add('water', j % 2 ? 0x81cfdd : 0xb1edf4, (f - 0.5) * 1.13, h * 0.523, 0.14, 0.076, h, 0.143, 0.22);
        ball(white, (f - 0.5) * 1.13, 0.17 + k.r() * 0.115, 0.415, 0.21, 0.196, 0.243);
      }
      break;
    }
    case 17:
      box(c, 0, 0.12, 0, 5, 0.24, 3);
      add('water', 0x38aeb7, 0, 0.256, 0, 4.88, 0.09, 3);
      add('water', 0x76c7d2, 0, 0.151, -1.5, 4.88, 0.3, 0.08);
      for (const x of [-2.48, 2.48]) box(ivory, x, 0.279, 0, 0.086, 0.12, 3);
      break;
    case 19:
      garden(k, 228);
      for (let i = 0; i < 7; i++)
        ball(i % 2 ? 0xff7434 : white, k.r() * 2 - 1, 0.146, k.r() - 0.5, 0.23, 0.074, 0.123);
      break;
    case 20:
      box(c, 0, 0.469, 0, 3, 0.938, 0.826);
      box(white, 0, 0.947, 0, 3.1, 0.063, 0.88);
      group(0.48, 0.09, 0.542, 0, () => garden(k, 251));
      round(metal, -0.84, 0.985, 0, 0.637, 0.025, 0.476);
      break;
    case 21:
      box(c, 0, 0.48, 0, 1.3, 0.96, 1.18);
      ball(terracotta, 0, 1.012, 0, 1.53, 1.281, 1.538);
      round(dark, 0, 1.182, 0.637, 0.851, 0.461, 0.073);
      cyl(metal, 0, 1.81, 0, 0.183, 0.67, 0.183);
      break;
    case 22:
    case 23:
      garden(k, 248);
      if (n === 22) cone(c, 0, 2.86, 0, 4.82, 1.32, 4.82);
      else
        for (const x of [-1.35, 1.35])
          for (let i = 0; i < 9; i++) round(c, x + i * 0.02, 1.16, i * 0.245 - 0.98, 0.18, 2.32, 0.28);
      break;
    case 24:
    case 25:
    case 26:
    case 27:
      box(n === 25 ? color(0xe4c78b) : c, 0, 0.035, 0, 2, 0.073, 2);
      if (n === 24) for (let j = 0; j < 2; j++) box(0x6a6661, j - 0.5, 0.078, 0, 0.91, 0.034, 1.98);
      if (n === 26) for (let j = 0; j < 7; j++) box(oak, 0, 0.081, j * 0.28 - 0.84, 1.88, 0.08, 0.224);
      if (n === 27)
        for (let j = 0; j < 4; j++)
          box(ivory, (j % 2) - 0.5, 0.077, Math.floor(j / 2) - 0.5, 0.977, 0.032, 0.977);
      break;
    case 28:
    case 29:
    case 30:
    case 31:
      for (let a = 0; a < 4; a++)
        group(a * 0.452 - 0.68, 0, k.r() * 0.38, a, () => garden(k, [185, 180, 183, 187][n - 28]), 0.72);
      break;
    case 32:
      box(c, 0, 0.083, 0, 0.017, 0.166, 0.014);
      box(white, 0, 0.158, 0.013, 0.019, 0.032, 0.018);
      break;
    case 33:
      pot(c, 0, 0.086, 0, 0.043, 0.132, 0.043);
      cyl(ivory, 0, 0.01, 0, 0.029, 0.02, 0.029);
      box(white, 0, 0.15, 0, 0.064, 0.008, 0.021);
      break;
    case 34:
      round(c, 0, 0.018, 0, 0.173, 0.036, 0.123);
      round(ivory, 0, 0.05, 0, 0.112, 0.049, 0.081);
      break;
    case 35:
    case 36:
    case 39:
    case 47:
    case 61:
    case 62: {
      const h = [0.09, 0.174, 0.115, 0.192, 0.237, 0.123][[35, 36, 39, 47, 61, 62].indexOf(n)];
      cyl(c, 0, h / 2, 0, 0.078, h, 0.078);
      cyl(brass, 0, h, 0, 0.05, 0.036, 0.05);
      if (n === 36) box(metal, 0.016, h + 0.021, 0, 0.072, 0.017, 0.014);
      if (n === 62)
        for (let j = 0; j < 6; j++)
          stick(dark, 0, h, 0, k.r() * 0.166 - 0.09, h + 0.143, k.r() * 0.14 - 0.07, 0.005);
      if (n === 61 || n === 35) ball(c, 0, 0.069, 0, 0.139, 0.12, 0.139);
      break;
    }
    case 37:
      ball(c, 0, 0.035, 0, 0.091, 0.069, 0.146);
      cyl(dark, 0, 0.025, 0.093, 0.027, 0.139, 0.027, pi / 2);
      for (let i = 0; i < 6; i++) box(metal, 0, 0.075, i * 0.016 - 0.04, 0.059, 0.034, 0.009);
      break;
    case 38:
    case 63:
      cyl(c, 0, 0.061, 0, 0.122, n === 63 ? 0.656 : 0.304, 0.122, 0, 0, pi / 2);
      cyl(ivory, 0, 0.061, 0, 0.129, 0.067, 0.129, 0, 0, pi / 2);
      break;
    case 40:
    case 41:
    case 42:
    case 43:
      cyl(c, 0, 0.012, 0.074, 0.023, 0.154, 0.023, pi / 2);
      if (n === 40) box(0x9dabae, 0, 0.012, -0.079, 0.049, 0.009, 0.192);
      if (n === 41)
        for (let j = 0; j < 4; j++) box(0x929596, j * 0.008 - 0.012, 0.012, -0.041, 0.005, 0.01, 0.092);
      if (n === 42) ball(0xc1c3ca, 0, 0.014, -0.055, 0.062, 0.025, 0.115);
      if (n === 43) round(oak, 0, 0.012, -0.064, 0.068, 0.017, 0.131);
      break;
    case 44:
    case 45:
      cyl(c, 0, 0.042, 0, 0.257, n === 44 ? 0.159 : 0.052, 0.257);
      cyl(metal, 0, n === 44 ? 0.123 : 0.071, 0, 0.222, 0.008, 0.222);
      box(dark, 0.196, 0.059, 0, 0.202, 0.038, 0.039);
      break;
    case 46:
      round(c, 0, 0.021, 0, 0.392, 0.042, 0.275);
      add('ring', brass, 0.201, 0.024, 0, 0.103, 0.103, 0.028, pi / 2);
      break;
    case 48:
    case 49:
      for (const a of n === 48 ? [-1, 1] : [1])
        group(a * 0.068, 0, 0, 0, () => {
          box(c, 0, 0.01, 0, 0.133, 0.02, 0.192);
          box(ivory, 0, 0.023, 0, 0.126, 0.017, 0.184);
          if (n === 49) box(c, 0, 0.036, 0, 0.132, 0.01, 0.19);
          else for (let j = 0; j < 9; j++) box(dark, 0, 0.033, j * 0.016 - 0.057, 0.089, 0.002, 0.003);
        });
      break;
    case 50:
    case 57:
      for (const a of [-1, 1]) {
        add('ring', c, a * 0.04, 0.041, 0, 0.077, 0.077, 0.026);
        box(metal, a * 0.073, 0.042, -0.051, 0.008, 0.008, 0.11);
      }
      box(c, 0, 0.04, 0, 0.022, 0.01, 0.01);
      if (n === 57) add('ring', metal, 0, 0.071, 0, 0.146, 0.17, 0.025);
      break;
    case 51:
      cyl(c, 0, 0.009, 0, 0.018, 0.167, 0.018, pi / 2);
      cone(brass, 0, 0.009, 0.091, 0.018, 0.023, 0.018, pi / 2);
      break;
    case 52:
      box(c, 0, 0.11, 0, 0.173, 0.22, 0.04);
      box(ivory, 0, 0.11, 0.024, 0.138, 0.184, 0.017);
      ball(leaf, 0, 0.12, 0.035, 0.122, 0.08, 0.006);
      break;
    case 53:
      cyl(c, 0, 0.083, 0, 0.154, 0.06, 0.154, pi / 2);
      cyl(ivory, 0, 0.083, 0.032, 0.13, 0.012, 0.13, pi / 2);
      box(dark, 0, 0.1, 0.043, 0.007, 0.049, 0.01);
      box(dark, 0.019, 0.083, 0.043, 0.044, 0.006, 0.01);
      break;
    case 54:
      box(c, 0, 0.022, 0, 0.31, 0.044, 0.26);
      box(ivory, 0, 0.05, 0, 0.283, 0.017, 0.187);
      break;
    case 55:
      cyl(c, 0, 0.062, 0, 0.104, 0.124, 0.104);
      for (let j = 0; j < 7; j++)
        stick(j % 2 ? brass : dark, 0, 0.073, 0, k.r() * 0.12 - 0.06, 0.219, k.r() * 0.107 - 0.055, 0.011);
      break;
    case 56:
      round(c, 0, 0.132, 0, 0.667, 0.264, 0.177);
      for (const a of [-1, 1]) {
        cyl(metal, a * 0.201, 0.132, 0.099, 0.19, 0.023, 0.19, pi / 2);
        cyl(dark, a * 0.201, 0.132, 0.113, 0.097, 0.008, 0.097, pi / 2);
      }
      box(0x7fdbbb, 0, 0.149, 0.094, 0.127, 0.037, 0.013);
      break;
    case 58:
    case 59:
      cyl(c, 0, 0.047, 0, 0.103, n === 58 ? 0.119 : 0.062, 0.103);
      add('ring', c, 0.053, 0.045, 0, 0.069, 0.071, 0.043);
      cyl(dark, 0, n === 58 ? 0.108 : 0.08, 0, 0.084, 0.006, 0.084);
      break;
    case 60:
      cyl(c, 0, 0.066, 0, 0.011, 0.13, 0.011);
      ball(c, 0, 0.155, 0, 0.092, 0.123, 0.092);
      cyl(c, 0, 0.006, 0, 0.085, 0.009, 0.085);
      break;
  }
}
