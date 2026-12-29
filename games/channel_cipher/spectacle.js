import { oval, stroke, path, ink, gold, mint, cut, glow, enamel } from './actors.js';

// A four-point catchlight used on gilt edges and on the path of recovered clues.
export function star(g, x, y, r, colour = '#fff4ba') {
  if (r <= 0) return;
  g.save();
  g.translate(x, y);
  g.scale(r, r);
  cut(g, colour, 'M0 -1Q.08 -.1 .77 0Q.08 .1 0 1Q-.07 .1 -.77 0Q-.08 -.1 0 -1');
  g.restore();
}
export function ring(g, x, y, r, width, color, start = 0, length = Math.PI * 2) {
  g.beginPath();
  g.arc(x, y, r, start, start + length);
  g.lineWidth = width;
  g.strokeStyle = color;
  g.stroke();
}
export function orbit(g, x, y, r, t) {
  ring(g, x, y, r, 4, ink);
  ring(g, x, y, r, 2.7, mint);
  for (let i = 0; i < 3; i++) {
    const a = t * 2.3 + (i * 2 * Math.PI) / 3;
    ring(g, x, y, r + 6, 2, '#fff1ac', a - 0.55, 0.55);
    const u = x + (r + 6) * Math.cos(a),
      v = y + (r + 6) * Math.sin(a);
    star(g, u, v, 6 + 2 * Math.cos(t * 4 + i));
  }
}
export function flare(g, x, y, time, r = 90, c = gold) {
  if (time <= 0 || time >= 1) return;
  const p = Math.sqrt(time);
  g.save();
  g.translate(x, y);
  g.globalAlpha *= 1 - time;
  glow(g, 0, 0, r * (1 - time));
  for (let j = 0; j < 14; j++) {
    g.rotate(2.4);
    const l = p * r * (0.65 + 0.4 * Math.sin(j * 17));
    path(g, j % 2 ? c : '#fff7c3', l, 0, l * 0.5, 3 * (1 - p), l * (p * 0.75), 0, l * 0.5, -3 * (1 - p));
    if (j % 2 === 0) star(g, l, 0, 9 * (1 - time), c);
  }
  ring(g, 0, 0, r * p * 0.67, 4 * (1 - time), c);
  g.restore();
}
// A cone of light and motes confined to its moving pool.
export function lamp(g, x, y, len, t, w = 120) {
  g.save();
  g.translate(x, y);
  const light = enamel(g, 0, len, ['#ffe99e73', '#ffa33326', '#f0912506']);
  path(g, light, -27, 0, -w, len, w, len, 27, 0);
  oval(g, '#ffd67531', 0, len, w, 13);
  for (let i = 0; i < 20; i++) {
    const p = 1 - ((i * 0.183 + t * (0.07 + 0.01 * (i % 5))) % 1);
    const u = Math.sin(i * 17 + t * 0.5) * (18 + p * (w - 22));
    oval(g, '#ffe7a498', u, p * len, Math.sin(p * Math.PI) * (1 + (i % 3) * 0.3));
  }
  stroke(g, ink, 5, 0, -760, 0, -32);
  for (let i = 0; i < 4; i++) oval(g, i % 2 ? '#edbd6a' : '#512738', 0, i * 4 - 42, 6, 3);
  cut(
    g,
    enamel(g, -34, 34, ['#e49140', '#693537', '#301c2b']),
    'M-43 0Q-21 -7 -16 -24L-6 -31H6L16 -24Q21 -7 43 0Z',
    ink,
    3,
  );
  cut(g, '#f6be5c', 'M-32 -4L-14 -22L-7 -26L-14 -6 M25 -4L12 -21L16 -20L33 -3');
  oval(g, gold, 0, 0, 43, 6);
  oval(g, '#6e3222', 0, 1, 39, 4);
  oval(g, '#fff6c3', 0, 4, 17, 9);
  glow(g, 0, 8, 104);
  star(g, -15, 2, 9 + 4 * Math.sin(t * 2));
  g.restore();
}

export function birds(g, x, y, t, count = 5) {
  for (let i = 0; i < count; i++) {
    g.save();
    g.translate(x - i * 35, y + Math.sin(i * 4) * 14 + Math.sin(t * 2 + i) * 4 - i * 3);
    const s = 0.62 + 0.28 * Math.cos(i * 3);
    g.scale(s, s * (0.2 + Math.cos(t * 7 + i * 2)));
    cut(g, '#15203bd9', 'M0 0Q-10 -13 -22 -8Q-10 -8 0 6Q8 -7 23 -9Q12 -13 0 0');
    g.restore();
  }
}
