// The canvas uses world units. Blit directly to its device-pixel backing store.
export function sheet(w, h, scale = 1) {
  const c = document.createElement('canvas');
  c.width = Math.ceil(w * scale);
  c.height = Math.ceil(h * scale);
  const g = c.getContext('2d');
  g.scale(scale, scale);
  return g;
}
export const TAU = Math.PI * 2;
export function box(g, x, y, w, h, color, r = 0) {
  g.fillStyle = color;
  if (!r) return g.fillRect(x, y, w, h);
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
}
export function dot(g, x, y, r, c) {
  if (r <= 0) return;
  g.fillStyle = c;
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.fill();
}
export function line(g, x, y, X, Y, col, w = 1) {
  g.strokeStyle = col;
  g.lineWidth = w;
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(X, Y);
  g.stroke();
}
export function gradient(g, x, y, X, Y, ...colors) {
  const v = g.createLinearGradient(x, y, X, Y);
  colors.forEach((c, i) => v.addColorStop(i / (colors.length - 1), c));
  return v;
}
export const fade = (g, top, bottom, ...colors) => gradient(g, 0, top, 0, bottom, ...colors);
const lights = new Map();
export function glow(g, x, y, r, color, h = r) {
  if (r <= 0 || h <= 0) return;
  if (!lights.has(color)) {
    const l = sheet(128, 128);
    const v = l.createRadialGradient(64, 64, 0, 64, 64, 64);
    v.addColorStop(0, color);
    v.addColorStop(
      0.34,
      color.slice(0, 7) +
        Math.round(parseInt(color.slice(7) || 'ff', 16) * 0.44)
          .toString(16)
          .padStart(2, '0'),
    );
    v.addColorStop(1, color.slice(0, 7) + '00');
    box(l, 0, 0, 128, 128, v);
    lights.set(color, l.canvas);
  }
  g.drawImage(lights.get(color), x - r, y - h, r * 2, h * 2);
}
export function flare(g, x, y, size, color = '#ffac40') {
  g.save();
  g.globalCompositeOperation = 'lighter';
  glow(g, x, y, size, color + 'a0');
  glow(g, x, y, size * 1.55, color + '8a', size * 0.09);
  glow(g, x, y, size * 0.29, '#fff5d5fa');
  g.restore();
}
export function gem(g, x, y, r, c) {
  g.save();
  g.translate(x, y);
  g.rotate(Math.PI * 0.25);
  box(g, -r * 0.7, -r * 0.7, r * 1.4, r * 1.4, c);
  g.restore();
}
export function meter(g, x, y, w, h, value, tint) {
  box(g, x - w / 2 - 0.5, y - 0.5, w + 1, h + 1, '#0a111cf2', h * 0.45);
  box(g, x - w / 2, y, w, h, '#51272e', h * 0.4);
  if (value > 0)
    box(g, x - w / 2, y, w * Math.min(1, value), h, fade(g, y, y + h, '#ffffff', tint, tint), h * 0.35);
}
// Each atlas keeps the original transparent contours. Coordinates in the source
// drawings remain independent of the texture resolution shipped to the player.
const textures = {};
export const worlds = ['suncrest', 'glasswater', 'wilds', 'ash'];
const frames = {
  stock: [
    [12, 20, 874, 388],
    [892, 87, 875, 322],
    [14, 445, 873, 385],
    [887, 557, 879, 272],
  ],
  coaches: [
    [9, 38, 872, 379],
    [897, 14, 870, 401],
    [15, 455, 862, 371],
    [879, 505, 883, 320],
  ],
  apparatus: [
    [12, 0, 870, 416],
    [898, 0, 868, 420],
    [9, 435, 874, 418],
    [894, 468, 876, 384],
  ],
  turrets: [
    [10, 2, 2070, 365],
    [10, 377, 2070, 371],
  ],
  wayside: [
    [0, 3, 779, 480],
    [793, 104, 743, 340],
    [0, 514, 757, 485],
    [769, 516, 767, 481],
  ],
  engineers: [
    [106, 0, 476, 623],
    [684, 0, 492, 623],
    [100, 628, 482, 626],
    [696, 628, 508, 626],
  ],
  skyborne: [
    [27, 74, 368, 257],
    [416, 75, 420, 252],
    [896, 19, 286, 358],
    [3, 436, 419, 277],
    [428, 428, 353, 317],
    [784, 397, 470, 350],
    [0, 752, 398, 469],
    [377, 781, 437, 395],
    [725, 851, 529, 307],
  ],
};
export const ready = Promise.all(
  [...Object.keys(frames), ...worlds].map(async (name) => {
    const image = new Image();
    image.src = new URL('./assets/' + name + '.webp', import.meta.url);
    await image.decode();
    textures[name] = image;
  }),
);
export function panoramaImage(z) {
  return textures[worlds[z]];
}
// Trace the narrow gaps between the last three airframes once per texture.
const masks = {
  6: 'M0 752 H380 L376 941 L398 982 V1221 H0Z',
  7: 'M377 781 H814 V1018 L724 1130 V1176 H400 V979 L377 940Z',
  8: 'M725 1158 V1130 L832 1005 L850 851 H1254 V1158Z',
};
const sprites = new Map();
export function part(g, name, n, x, y, w, h) {
  const [sx, sy, sw, sh] = frames[name][n];
  const m = g.getTransform();
  const factor = w * Math.hypot(m.a, m.b) < sw * 0.29 ? 0.35 : 1;
  const id = name + n + '-' + factor;
  if (!sprites.has(id)) {
    const b = sheet(sw * factor, sh * factor);
    b.scale(b.canvas.width / sw, b.canvas.height / sh);
    b.translate(-sx, -sy);
    b.imageSmoothingQuality = 'high';
    if (name === 'skyborne' && masks[n]) b.clip(new Path2D(masks[n]));
    b.drawImage(textures[name], sx, sy, sw, sh, sx, sy, sw, sh);
    sprites.set(id, b.canvas);
  }
  g.drawImage(sprites.get(id), x - w / 2, y - h / 2, w, h);
}
// Continuous exhaust texture built from lit wisps, with softer, darker cores.
const clouds = [];
export function vapor(g, x, y, size, opacity, angle, white = false) {
  const i = white ? 1 : 0;
  if (!clouds[i]) {
    const b = sheet(144, 144);
    for (let j = 0; j < 58; j++) {
      const a = j * 2.4,
        d = 40 * Math.sqrt(j / 58);
      const u = 72 + Math.cos(a) * d,
        v = 72 + Math.sin(a) * d;
      glow(b, u, v, 22 + 9 * Math.sin(j * 22), white ? '#d5e9fe70' : '#3530457f');
      glow(b, u + 2, v - 5, 18, white ? '#fff9ea43' : '#e2b3873d');
    }
    clouds[i] = b.canvas;
  }
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  g.globalAlpha *= opacity;
  g.drawImage(clouds[i], -size, -size, 2 * size, 2 * size);
  g.restore();
}
export function plume(g, x, y, t, drift, opacity = 1) {
  for (let j = 0; j < 22; j++) {
    const age = ((t * 9 + j) % 22) / 22;
    const u = x - drift * age ** 1.3 + Math.sin(age * 25 + t) * 3 * age;
    const v = y - (34 + Math.sin(t + age * 10) * 4) * Math.sqrt(age);
    vapor(g, u, v, 7 + 22 * Math.sqrt(age), opacity * (1 - age) ** 1.5, t * 0.55 + j * 7);
    vapor(g, u + 1, v - 6, 4 + 16 * Math.sqrt(age), opacity * 0.43 * (1 - age), j * 3 - t * 0.45, true);
  }
}
