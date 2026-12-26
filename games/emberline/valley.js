import { rng } from './train.js';
import { box, dot, line, glow, flare, fade, sheet, panoramaImage, part } from './art.js';

// The sky sits at infinity. Rain, layered rooftops, the viaduct and
// signal lights travel at successively larger fractions of wheel speed.
const skyFocus = [0.38, 0.18, 0.76, 0.21];
export function horizon(g, w, h, z, dist, title = false) {
  const tex = panoramaImage(z);
  const ratio = tex.width / tex.height;
  const rw = Math.max(w * (z === 0 ? 1.32 : 1.08), h * ratio),
    rh = rw / ratio;
  const x =
    (w - rw) * (z === 0 && w / h > 1.2 ? 0.51 : skyFocus[z]) -
    Math.sin(dist * 0.00064) * Math.min(w * 0.03, (rw - w) * 0.11);
  const y = (h - rh) * 0.58;
  g.drawImage(tex, x, y, rw, rh);
  const vig = g.createRadialGradient(
    w * 0.5,
    h * 0.48,
    Math.min(w, h) * 0.16,
    w * 0.5,
    h * 0.49,
    Math.hypot(w, h) * 0.56,
  );
  vig.addColorStop(0, '#05081700');
  vig.addColorStop(1, '#050a207e');
  box(g, 0, 0, w, h, vig);
  box(
    g,
    0,
    0,
    w,
    h,
    fade(
      g,
      0,
      h,
      title ? '#030b15c0' : '#020a13b8',
      title ? '#07112108' : '#0a13234d',
      '#030b1a08',
      '#040b2199',
    ),
  );
}
function rooftops(z, near) {
  const g = sheet(640, 96, 3);
  const rand = rng(831 + near + z);
  for (let i = 0; i < 13; i++) {
    const x = i * 50,
      size = (0.49 + rand() * 0.51) * (near ? 1 : 0.82);
    const y = 89 - 71 * size;
    for (const u of [x, x < 180 ? x + 640 : x - 640]) {
      if (u >= -60 && u <= 700) part(g, 'wayside', z === 1 ? 3 : 2, u, y + 35 * size, 110 * size, 72 * size);
    }
  }
  g.globalCompositeOperation = 'destination-in';
  box(g, 0, 0, 640, 96, fade(g, 0, 96, '#0000', '#000', '#000', '#0000'));
  g.globalCompositeOperation = 'source-atop';
  box(g, 0, 0, 640, 96, fade(g, 0, 96, '#10233c00', near ? '#08122788' : '#17304d45', '#07111ef3'));
  return g.canvas;
}
function viaduct() {
  const g = sheet(128, 102, 5);
  const iron = fade(g, 2, 75, '#394958', '#102030', '#030713');
  for (const x of [0, 64]) {
    box(g, x + 4, 10, 10, 93, iron);
    line(g, x + 12, 49, x + 45, 10, '#112332', 6);
    line(g, x + 12, 46, x + 43, 10, '#3d4d57', 0.8);
    box(g, x + 5, 13, 1.2, 80, '#3a5161');
    for (let j = 0; j < 9; j++) box(g, x + 7, j * 8 + 19, 8, 2, '#070f1b');
    box(g, x + 2, 23, 14, 4, iron);
    for (const y of [14, 17, 19]) {
      box(g, x, y, 64, 1.6, '#07101d');
      box(g, x, y, 64, 0.5, '#49535e');
    }
  }
  box(g, 0, 0, 128, 14, fade(g, 0, 14, '#697887', '#101b28', '#394554', '#101623'));
  box(g, 0, 0, 128, 0.85, '#bfedff');
  box(g, 0, 1.8, 128, 1, '#075775');
  box(g, 0, 10, 128, 1, '#030912');
  for (let j = 0; j < 8; j++) {
    const x = j * 16;
    box(g, x, 3, 15, 6, '#0b1119');
    box(g, x + 1, 3.6, 14, 0.6, '#40535e');
    box(g, x + 2, 6, 10, 0.9, j % 4 === 2 ? '#ff5038' : '#356681');
    box(g, x + 3, 12, 8, 0.6, '#61727b');
    if (j % 4 === 2) glow(g, x + 7, 6, 11, '#fa362560', 3);
  }
  return g.canvas;
}
let structure;
export function bridge(g, w, y, dist) {
  structure ??= viaduct();
  for (let x = -dist % 128; x < w; x += 128) g.drawImage(structure, x, y, 128.08, 102);
}
export function lantern(g, x, y, scale = 1) {
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  box(g, -4, -1.6, 8, 3.2, '#0a121d', 0.4);
  box(g, -3, -0.6, 6, 1.2, '#e3fbff');
  flare(g, 0, 0, 8, '#5adfff');
  g.restore();
}
export function panorama() {
  let backdrop,
    cacheKey,
    last = -1,
    mid,
    near;
  return (g, w, h, rail, z, dist, t, title) => {
    const depth = Math.min(h, rail * 1.23);
    const key = [z, w, h, rail, title, g.canvas.width].join('/');
    if (cacheKey !== key) {
      const b = sheet(w * 1.06, depth, g.canvas.width / w);
      horizon(b, w * 1.06, depth, z, 0, title);
      backdrop = b.canvas;
      cacheKey = key;
    }
    g.drawImage(backdrop, -w * (0.03 + Math.sin(dist * 0.00064) * 0.029), 0, w * 1.06, depth);
    if (last !== z) {
      mid = rooftops(z, 0);
      near = rooftops(z, 1);
      last = z;
    }
    // Fade to shadow behind the viaduct, including tall portrait screens.

    box(g, 0, rail, w, h - rail, fade(g, rail, depth, '#0a102000', '#080e1d'));
    for (let x = -(dist * 0.105) % 640; x < w; x += 640) g.drawImage(mid, x, rail - 70, 640.1, 96);
    glow(g, w * 0.45, rail - 18, w * 0.8, ['#79e5ff44', '#a0ddff40', '#ff8eca38', '#ff4f253a'][z], 24);
    const offset = dist * 0.36;
    for (let x = -offset % 640; x < w; x += 640) g.drawImage(near, x, rail - 54, 640.1, 96);
    box(g, 0, rail - 26, w, 68, fade(g, rail - 26, rail + 25, '#0a132200', '#0815267d', '#07101b'));
    if (z === 0) {
      g.save();
      g.lineWidth = 0.33;
      g.strokeStyle = '#a1e4ff49';
      g.beginPath();
      for (let j = 0; j < 134; j++) {
        const y = rail * ((t * (0.74 + (j % 5) * 0.149) + j * 0.381966) % 1);
        const x = w - ((dist * 0.3 + j * 17.82 + y * 0.19) % w);
        g.moveTo(x, y);
        g.lineTo(x - 0.8, y + 3 + (j % 6));
      }
      g.stroke();
      g.restore();
    } else
      for (let j = 0; j < 45; j++) {
        const a = (t * (0.08 + (j % 4) * 0.017) + j * 0.493) % 1;
        const x = w - ((dist * 0.37 + j * 113 + Math.sin(j * 400) * 19 + w) % w);
        const y = z === 1 ? rail * a : rail - 12 - a * a * rail * 0.77;
        const r = 0.12 + (j % 6) * 0.065;
        g.globalAlpha = Math.sin(a * Math.PI) * 0.8;
        if (j % 5 === 0) glow(g, x, y, r * 7, z === 1 ? '#deecff5e' : '#ff9f4690');
        dot(g, x, y, r, z === 1 ? '#e6ffff' : '#ff7a58');
      }
    g.globalAlpha = 1;
    // Lamps at speed provide a moving pool of light along the track.
    for (let x = (-(dist * 0.94) % 260) + 16; x < w + 24; x += 260) {
      if (x < -24) continue;
      box(g, x - 1.4, rail - 33, 2.8, 34, '#171a27');
      box(g, x + 0.7, rail - 33, 0.5, 34, '#365469');
      line(g, x, rail - 24, x + 7, rail - 32, '#171a27', 1.2);
      box(g, x - 2.5, rail - 34, 13, 1.7, '#191b29');
      lantern(g, x + 8, rail - 29, 1.25);
    }
  };
}
