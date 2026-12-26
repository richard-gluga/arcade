import { box, line, dot, glow, flare, gem, fade, part } from './art.js';
import { horizon, bridge, lantern } from './valley.js';
import { car, engineer, deck } from './sprites.js';
import { district, routes, routeId } from './railway.js';
const ink = '#11172e',
  gold = '#ff653c',
  light = '#b7f3ff',
  mint = '#7ef4df',
  teal = '#357273';
function chart(g, r, t) {
  const active = routeId(r);
  for (let i = 0; i < 4; i++) {
    const x = 13 + i * 113;
    for (let b = 0; b < 2; b++) {
      const y = b ? 79 : 28,
        id = i * 2 + b;
      const visited = i <= district(r.wave) && b === ((r.routes >> i) & 1);
      const color = visited ? routes[id][5] : '#9f9fc6';
      for (let w = 4; w > 0; w -= 3) {
        let col = w === 4 ? ink : color;
        line(g, x, 53, x + 24, y, col, w);
        line(g, x + 24, y, x + 90, y, col, w);
        line(g, x + 90, y, x + 113, 53, col, w);
      }
      for (let u = 28; u < 86; u += 6) box(g, x + u, y - 2, 1, 5, color);
      if (active === id) {
        glow(g, x + 57, y, 23, color + 'c0');
        part(g, 'wayside', 0, x + 57, y - 5, 40, 23);
        dot(g, x + 57, y + 4, 5, ink);
        dot(g, x + 57, y + 4, 3, light);
        dot(g, x + 26 + ((t * 16) % 60), y, 2, light);
      } else {
        dot(g, x + 57, y, 7, ink);
        dot(g, x + 57, y, 4, color);
        dot(g, x + 57, y, 2, ink);
      }
    }
    dot(g, x, 53, 6, ink);
    dot(g, x, 53, 4, i <= district(r.wave) ? gold : '#838ab3');
  }
  dot(g, 465, 53, 7, ink);
  dot(g, 465, 53, 4, light);
}
function platform(g, r, t, model, win, trade) {
  const travel = win ? Math.max(0, 1 - t / 2) ** 2 * 410 : 0;
  for (let j = 0; j < 7; j++) {
    const x = 8 + j * 83;
    box(g, x - 1, 18, 2, 72, ink);
    line(g, x - 5, 19, x + 7, 19, ink, 2);
    lantern(g, x + 3, 23);
    g.beginPath();
    g.moveTo(x, 18);
    g.quadraticCurveTo(x + 42, 38, x + 83, 18);
    g.strokeStyle = ink;
    g.lineWidth = 0.6;
    g.stroke();
    for (let i = 1; i < 9; i++) {
      const a = i / 9;
      flare(g, x + a * 83, 19 + 40 * a * (1 - a), 3, i % 2 ? '#86d9fe' : '#ff732e');
    }
  }
  part(g, 'wayside', 0, 70, 47, 135, 79);
  part(g, 'wayside', 1, 416, 65, 84, 43);
  bridge(g, 480, 86, 0);
  const front = 235 + (r.cars.length - 1) * 34 - travel;
  r.cars.forEach((c, i) => car(g, c, front - 68 * i, 86, t, -travel, model));
  engineer(g, front - 85, 86 - deck(r.cars[1].type), t, 0, 1, '', 1, trade);
  if (win)
    for (let j = 0; j < 72; j++)
      gem(g, (j * 23 + 9 * Math.sin(t + j)) % 480, (j * 71 + t * 27) % 97, 1.5, [gold, mint, '#ff677d'][j % 3]);
}
export function paintStation(canvas, r, model, time, trade = 0) {
  const g = canvas.getContext('2d'),
    map = canvas.dataset.scene === 'map';
  g.setTransform(3, 0, 0, 3, 0, 0);
  horizon(g, 480, 96, district(r.wave), 0);
  if (map) {
    box(g, 0, 0, 480, 96, '#080e1d91');
    chart(g, r, time);
  } else platform(g, r, time, model, canvas.dataset.scene === 'win', trade);
}
export const banner = (mode) =>
  '<canvas aria-hidden="true" width="1440" height="288" class="panorama" data-scene="' + mode + '"></canvas>';

// Scenery tied to the signal window, painted behind the train and controls.
export function incident(g, f, w, rail, t, dist) {
  const id = f.branch;
  const cue = f.checkpoint;
  const end = cue ? 0 : f.t - f.signalEnded;
  if (end > 1.2) return;
  const remaining = cue ? cue.left / cue.duration : 0;
  const enter = Math.max(0, remaining * 3 - 2);
  const fade = cue ? 1 : Math.max(0, 1 - end / 1.2);
  g.save();
  g.globalAlpha = fade;
  if (id === 0 || id === 5) {
    box(g, 0, 0, w, rail, '#09092283');
    for (let x = -(dist % 98); x < w; x += 98) {
      box(g, x, 0, 8, rail, ink);
      g.beginPath();
      g.moveTo(x + 4, rail - 70);
      g.quadraticCurveTo(x + 4, rail - 120, x + 53, rail - 120);
      g.quadraticCurveTo(x + 102, rail - 120, x + 102, rail - 70);
      g.strokeStyle = ink;
      g.lineWidth = 7;
      g.stroke();
      lantern(g, x + 11, rail - 66, 1.7);
      part(g, 'apparatus', 3, x + 3, rail - 9, 39, 18);
      glow(g, x + 10, rail - 66, 18, gold + 'af');
      for (let j = 0; j < 5; j++) line(g, x + j * 8, rail, x + j * 8 + 2, rail - 9 - 12 * Math.sin(j), mint, 4);
    }
  } else if (id === 1 || id === 7) {
    for (let i = 0; i < 40; i++) {
      const k = (t * 1.6 + i * 0.31) % 1,
        x = (w - ((dist * 0.4 + i * 73) % w)) * 0.7;
      box(g, x, rail + 3 + k * 75, 5, 4, ink);
      flare(g, x, rail + 2 - 35 * k, (1 - k) * 6, i % 2 ? gold : '#ff6635');
    }
    box(g, 0, rail + 10, w * 0.42, 75, '#220b1955');
  } else if (id === 3 || id === 6) {
    const start = w - 140 + enter * 150 - Math.max(0, end) * w;
    box(g, start - 64, rail - 30, 214, 5, ink);
    part(g, 'wayside', 0, start + 36, rail - 65, 123, 71);
    part(g, 'wayside', 1, start - 31, rail - 46, 67, 33);
  } else {
    for (let i = 0; i < 80; i++) {
      const x = w - ((dist + i * 37) % w),
        y = (t * (id === 2 ? 49 : 98) + i * 33) % rail;
      if (id === 2) line(g, x, y, x + 4, y - 6, '#badcfb');
      else {
        dot(g, x, y, 4, ink);
        dot(g, x - 1, y - 1, 3, '#af6054');
      }
    }
  }
  const x = w - 20 - (1 - remaining) * w * 0.1;
  box(g, x, rail - 86, 3, 87, ink);
  box(g, x - 7, rail - 92, 17, 24, ink, 6);
  const color = Math.abs(f.velocity - routes[id][2]) < 0.2 ? mint : '#ff5d52';
  dot(g, x + 1, rail - 81, 6, color);
  glow(g, x + 1, rail - 81, 18, color + 'b0');
  g.restore();
}
