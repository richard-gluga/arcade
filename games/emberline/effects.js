import { box, dot, glow, line, flare, TAU, fade, vapor, gradient, gem, part } from './art.js';
import { aimWindow, reload, payload } from './lockshot.js';
import { trades, tools } from './railway.js';
import { catalog } from './train.js';

export function headlamp(g, x, y, model) {
  const tint = model === 2 ? '#ffb650' : '#83d9ff';
  g.save();
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 6; i++) {
    const aperture = 8 + 3 * i;
    g.beginPath();
    g.moveTo(x, y - 1);
    g.lineTo(x + 100, y - aperture);
    g.lineTo(x + 100, y + aperture);
    g.lineTo(x, y + 1);
    g.fillStyle = gradient(g, x, y, x + 96, y, tint + '27', tint + '0b', tint + '00');
    g.fill();
  }
  flare(g, x, y, 14, tint);
  g.restore();
}
export function cinders(g, x, y, t, dist, w) {
  g.save();
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 14; i++) {
    const a = (t * 2.8 + i * 0.39) % 1;
    const p = x - a * 44,
      q = y - 2 - Math.sin(a * Math.PI) * (1 + (i % 6));
    g.globalAlpha = (1 - a) * 0.75;
    line(g, p, q, p + 3, q + 0.6, '#ff9055', 0.44);
  }
  for (let i = 0; i < 24; i++) {
    const u = w - ((dist * 1.1 + i * 113.69) % w);
    const v = y + 0.6 + Math.sin(t * 3 + i * 6.13) * Math.sin(i * 1.5) * 3.5;
    g.globalAlpha = 0.58 + 0.34 * Math.sin(i + t * 5);
    line(g, u, v, u - 1 - (i % 4), v + 0.25, '#ff8d38', 0.34);
    glow(g, u, v, 2.5, '#ff621e65', 1);
  }
  g.restore();
}
function burning(g, x, y, t, power) {
  glow(g, x, y, 42, '#ff4f2696');
  for (let j = 0; j < 5; j++) {
    const a = (t * 0.67 + 0.413 * j) % 1;
    vapor(g, x + Math.sin(j) * 10 - a * 18, y - a * 48, a * 15, 0.75 * (1 - a), j + t);
  }
  g.save();
  g.globalCompositeOperation = 'lighter';
  for (let j = 0; j < 26; j++) {
    const a = (t * (1.1 + (j % 3) * 0.33) + 0.199 * j) % 1;
    const u = x + Math.cos(61 * j) * 18 - a * 7 + Math.sin(a * 5 + j) * 2;
    const v = y - a * (19 + power * 17 + Math.sin(j) * 6);
    g.globalAlpha = 1 - a;
    glow(g, u, v, 6 * (1 - a), '#ff6619f9', 13 * (1 - a));
    glow(g, u, v, 2.7 * (1 - a), '#ffcd5f', 7 * (1 - a));
    line(g, u, v, u - 1, v - a * 4, '#ffb431', 0.5);
  }
  g.restore();
}
// Edge-bright energy field, swept with an animated specular highlight.
function shield(g, x, y, t, charged) {
  const color = charged ? '#bdeaff' : '#52e8ff';
  g.save();
  g.translate(x, y);
  g.beginPath();
  g.ellipse(0, 0, 34, 27, 0, Math.PI * 1.04, Math.PI * 1.96);
  g.strokeStyle = fade(g, -27, -2, color + 'ac', color + '4e', color + '00');
  g.lineWidth = charged ? 1.15 : 0.56;
  g.stroke();
  g.fillStyle = fade(g, -27, -4, color + '46', color + '13', color + '00');
  g.fill();
  const a = Math.PI * (1.03 + ((t * 0.47 + x * 0.002 + 5) % 1) * 0.94);
  flare(g, Math.cos(a) * 34, Math.sin(a) * 27, 3.5, color);
  g.restore();
}
export function condition(g, f, i, x, y, t) {
  const sys = f.systems[i];
  if (sys.flash > 0) glow(g, x, y - 20, 42, '#ff4e39b0');
  if (sys.heat > 0) burning(g, x, y - 17, t + i, sys.heat);
  if (sys.ice > 0) {
    g.save();
    g.globalAlpha = 0.8;
    for (let j = 0; j < 13; j++) {
      const dx = x - 27 + j * 4.5,
        dy = y - 7;
      const h = 16 + 11 * Math.sin(j * 54) ** 2;
      g.fillStyle = fade(g, dy - h, dy, '#e6ffff', '#55d2f0aa', '#5972ce50');
      g.beginPath();
      g.moveTo(dx - 6, dy);
      g.lineTo(dx - 3, dy - h);
      g.lineTo(dx + 6, dy);
      g.fill();
    }
    glow(g, x, y - 20, 35, '#7df7ff88');
    g.restore();
  }
  if (f.leak?.i === i) {
    for (let j = 0; j < 9; j++) {
      const a = (j * 0.193 + t * 1.6) % 1;
      vapor(g, x - 15 - a * 15 + Math.sin(j) * a * 6, y - 23 - a * 49, 4 + a * 10, 1 - a, j + t, true);
    }
    caution(g, x - 24, y - 53, '#ff9d38');
  }
  if (f.shield > 0 || f.guard > 0) shield(g, x, y - 34, t, f.guard > 0);
  if (sys.repair || sys.armour || f.turbo) glow(g, x, y - 17, 33, f.turbo ? '#ffa0318a' : '#9effb058');
}
function caution(g, x, y, c) {
  gem(g, x, y, 8, '#260f22');
  gem(g, x, y, 7.1, c);
  box(g, x - 1, y - 3.7, 2, 5, '#fff', 1);
  dot(g, x, y + 3, 1, '#fff');
}
export function warning(g, f, ex, fy, roof, rail, good) {
  const aim = f.boss?.aim || f.bolt;
  if (!aim) return;
  const x = ex(aim),
    color = good ? '#53ffd4' : '#ff4a2a';
  if (f.bolt) {
    box(g, x - 15, 0, 30, rail, gradient(g, x - 15, 0, x + 15, 0, color + '29', color + '80', color + '29'));
    for (const j of [-1, 1]) line(g, x + 15 * j, 0, x + 15 * j, rail, color + 'ab', 0.5);
  } else {
    g.save();
    g.setLineDash([3, 2]);
    line(g, ex(f.boss), fy(f.boss.y), x, roof - 2, color, 1);
    g.restore();
  }
  const k = 10 + aim.left * 5;
  for (const sign of [-1, 1]) {
    const u = x + sign * k;
    line(g, u, roof - 15, u, roof + 7, color, 1.5);
    line(g, u, roof - 15, u - sign * 7, roof - 15, color, 1.5);
  }
  if (!good) caution(g, x, roof - 32, color);
}
// A small reticle follows the engineer across cars. Its arc fills in game
// time, so it also works in landscape where there is no text above the roster.
export function sight(g, f, t, layout) {
  const { px, py, scale, ex, ey, magnify, rail, w } = layout;
  const kind = payload(f);
  const col = f.charged ? '#70edff' : catalog[kind][5];
  const X = px,
    Y = py - 31 * scale;
  const ready = !f.reload;
  g.save();
  if (f.supply === 'escort') {
    const x = layout.pos(0) - 14,
      y = rail - 52 + Math.sin(t * 4) * 1.5;
    glow(g, x, y, 19, '#3cfff368');
    part(g, 'skyborne', 1, x, y, 22, 13);
    flare(g, x, y, 6, '#73fff1');
    line(g, x - 9, y + 3, x - 19, y + 3, '#67fff7bc', 0.64);
    line(g, x - 5, y + 4, x - 11, y + 4, '#defeff', 0.42);
  }
  if (!f.practice) {
    const radius = 6.5 * scale;
    dot(g, X, Y, radius, '#05101ed6');
    g.beginPath();
    g.arc(
      X,
      Y,
      radius,
      -TAU / 4,
      -TAU / 4 + TAU * (1 - f.reload / (f.supply === 'rapid' ? reload / 2 : reload)),
    );
    g.strokeStyle = ready ? col : '#829fbd';
    g.lineWidth = 1.25 * scale;
    g.stroke();
    if (f.charged) {
      glow(g, X, Y, 16 * scale, '#69faff88');
      line(g, X - 2 * scale, Y + 0.4, X + 1 * scale, Y - 4 * scale, col, 1.5 * scale);
      line(g, X - 2 * scale, Y, X + 2 * scale, Y, col, 1.5 * scale);
      line(g, X + 2 * scale, Y, X - 1 * scale, Y + 4 * scale, col, 1.5 * scale);
    } else {
      for (const d of [-1, 1]) {
        line(g, X + d * radius, Y, X + d * radius * 0.53, Y, col, scale);
        line(g, X, Y + d * radius, X, Y + d * radius * 0.53, col, scale);
      }
      if (ready) dot(g, X, Y, 1.5 * scale, col);
    }
  }
  if (f.aim) {
    const a = f.aim;
    const r = 18 * magnify;
    let x = X,
      y = Y;
    g.lineJoin = 'round';
    for (const [j, e] of a.locks.entries()) {
      const u = ex(e),
        v = ey(e);
      g.setLineDash([3, 2]);
      line(g, x, y, u, v, '#c8f6ffb3', 0.8 * scale);
      g.setLineDash([]);
      x = u;
      y = v;
      glow(g, u, v, r * 1.3, col + '41');
      g.beginPath();
      g.arc(u, v, r, -TAU / 4, -TAU / 4 + TAU * (1 - a.elapsed / aimWindow));
      g.strokeStyle = col;
      g.lineWidth = 1.2 * scale;
      g.stroke();
      for (const d of [-1, 1]) {
        line(g, u + d * r * 0.76, v, u + d * r * 1.14, v, '#eaffff', 1.5 * scale);
        line(g, u, v + d * r * 0.76, u, v + d * r * 1.14, '#eaffff', 1.5 * scale);
      }
      const bx = Math.max(9 * scale, Math.min(w - 9 * scale, u + r * 0.8));
      dot(g, bx, v - r * 0.75, 6.4 * scale, '#061221');
      g.fillStyle = '#f2feff';
      g.font = '900 ' + 10 * scale + 'px Barlow, sans-serif';
      g.textAlign = 'center';
      g.fillText(String(j + 1), bx, v - r * 0.75 + 3.5 * scale);
    }
  }
  g.restore();
}
const lifetime = {
  lockshot: 0.45,
  breach: 0.5,
  barrage: 0.38,
  escort: 0.28,
  patch: 0.5,
  supply: 0.6,
  stasis: 0.55,
  skill: 0.7,
  break: 0.7,
  defeat: 1.1,
  burst: 0.72,
  bolt: 0.41,
  shot: 0.29,
  blast: 0.55,
  launch: 0.45,
  forge: 0.63,
  charge: 0.48,
  hurt: 0.25,
  pop: 0.75,
  poof: 0.49,
  sting: 0.22,
  seal: 0.4,
  fixed: 0.4,
  doused: 0.45,
  mend: 0.4,
};
function beam(g, x, y, X, Y, c, n) {
  line(g, x, y, X, Y, c + '33', n * 5);
  line(g, x, y, X, Y, c + '80', n * 2);
  line(g, x, y, X, Y, '#fffcea', n * 0.65);
}
function arc(g, x, y, X, Y, tint, width, seed) {
  const n = Math.max(4, Math.round(Math.hypot(X - x, Y - y) / 5));
  g.save();
  g.lineJoin = 'round';
  g.beginPath();
  g.moveTo(x, y);
  for (let j = 1; j <= n; j++) {
    const k = Math.sin((j * Math.PI) / n);
    const u = x + ((X - x) * j) / n + Math.sin(seed + 3.86 * j) * k * 3;
    const v = y + ((Y - y) * j) / n + k * (Math.cos(seed + 6.6 * j) * 5 + Math.sin(seed + j * 2.6) * 2);
    g.lineTo(u, v);
  }
  // Stroke a continuous corona so the elbows don't stack additive highlights.
  for (const [factor, color] of [
    [6, tint + '1d'],
    [2.3, tint + '79'],
    [0.67, '#f5f3ff'],
  ]) {
    g.strokeStyle = color;
    g.lineWidth = Math.max(0.12, width * factor);
    g.stroke();
  }
  g.restore();
}
function frost(g, x, y, u, tint) {
  const r = 1 + 31 * (1 - (1 - u) ** 3);
  glow(g, x, y, r, tint + '62');
  for (let j = 0; j < 14; j++) {
    const angle = j * 2.4 + u * 0.2;
    const d = r * (0.7 + 0.28 * Math.cos(j * 9));
    const dx = x + d * Math.sin(angle),
      dy = y + d * Math.cos(angle) + u * u * 12;
    if (j % 3 === 0) vapor(g, dx, dy, 10 + 8 * u, (1 - u) * 0.34, angle, true);
    g.save();
    g.translate(dx, dy);
    g.rotate(-angle + j * u * 0.28);
    g.scale(1 - u, 1 - u);
    g.fillStyle = tint + 'a1';
    g.beginPath();
    g.moveTo(-1.4, -4);
    g.lineTo(0, 6);
    g.lineTo(2, -2);
    g.fill();
    line(g, -1.4, -4, 0, 6, ice, 0.75);
    g.restore();
  }
}
function sparks(g, x, y, u, spread, tint) {
  const r = (1 - (1 - u) ** 3) * spread;
  const k = spread > 40 ? 44 : 17;
  for (let j = 0; j < k; j++) {
    const a = j * 2.4,
      s = r * (0.35 + 0.65 * Math.sin(j * 9) ** 2);
    const X = x + Math.cos(a) * s,
      Y = y + Math.sin(a) * s * 0.74 + u * u * spread * 0.48;
    glow(g, X, Y, spread * 0.16 * (1 - u), tint + 'bb');
    line(
      g,
      X,
      Y,
      X - Math.cos(a) * 3 * (1 - u),
      Y - Math.sin(a) * 3 * (1 - u),
      j % 3 ? '#ffebb4' : tint,
      0.44 + 1.05 * (1 - u),
    );
  }
  flare(g, x, y, (1 - u) ** 3 * spread, tint);
}
// Rocket curvature uses screen-space endpoints so portrait play, camera
// motion and mid-flight retargets agree with the selected drone.
function missile(g, ev, u, { pos, rail, ex, ey }) {
  const x = pos(ev.i) + 18,
    y = rail - 29;
  const X = ex(ev.rocket.target),
    Y = ey(ev.rocket.target);
  const cx = x + 35,
    cy = Math.min(y - 43, Y - 19);
  function sample(a) {
    const b = 1 - a;
    return [x * b * b + 2 * cx * b * a + X * a * a, y * b * b + 2 * cy * b * a + Y * a * a];
  }
  g.save();
  g.globalCompositeOperation = 'source-over';
  g.globalAlpha = 1;
  for (let j = 1; j < 12 && u > j * 0.024; j++) {
    const [p, q] = sample(u - j * 0.024);
    vapor(g, p, q, 2 + j * 0.62, (12 - j) * 0.052, j + u, true);
  }
  const [p, q] = sample(u);
  const [r, s] = sample(u + 0.01);
  g.translate(p, q);
  g.rotate(Math.atan2(s - q, r - p));
  box(g, -5, -1.4, 9, 2.8, fade(g, -1.6, 1.5, ice, '#878e9a', '#191b22'), 0.7);
  box(g, 2, -1.3, 3, 2.6, '#ff4422', 1);
  line(g, -4, 0, -12, 0, '#ff8527', 2);
  flare(g, -6, 0, 10, '#ff7326');
  g.restore();
}
const ice = '#e3fcff';
function discharge(g, ev, u, { pos, rail, ex, ey, motion, px, py, scale }) {
  const tint = catalog[ev.kind][5];
  const gun = motion[ev.i]?.gun;
  let x = ev.drone ? px + 15 : pos(ev.i) + (gun?.tipX || 0);
  let y = ev.drone ? py - 37 * scale : rail + (gun?.tipY || -32);
  const railgun = ev.kind === 8;
  flare(g, x, y, (railgun ? 28 : 13) * (1 - u) ** 2, tint);
  if (gun && !ev.drone) {
    const a = gun.angle;
    const n = railgun ? 15 : 8;
    // Hot propellant vents sideways through the muzzle brake.
    for (const sign of [-1, 1]) {
      const d = a + sign * 1.25;
      const length = n * (1 - u) ** 2;
      g.save();
      g.translate(x, y);
      g.rotate(d);
      g.fillStyle = gradient(g, 0, 0, length, 0, '#fffcdf', tint + 'ad', tint + '00');
      g.beginPath();
      g.moveTo(0, -2.2);
      g.lineTo(length, -0.24);
      g.lineTo(length, 0.24);
      g.lineTo(0, 2.2);
      g.fill();
      g.restore();
    }
    if (!railgun) {
      const bx = pos(ev.i) - 14 * u,
        by = rail - 26 - 40 * u + 65 * u * u;
      line(g, bx, by, bx + 3 * Math.sin(u * 15), by + 3 * Math.cos(u * 15), '#ffc467', 1.2);
    }
  }
  for (const [i, e] of ev.hits.entries()) {
    const X = ex(e),
      Y = ey(e);
    if (ev.kind === 3) {
      arc(g, x, y, X, Y, tint, 1.55 * (1 - u) + 0.35, u * 33 + i);
      if (i < 3) arc(g, x, y, X, Y, tint, 0.42, u * 31 + 8);
      x = X;
      y = Y;
    } else if (ev.kind === 2 && !ev.drone) {
      if (i === 0 || ev.special) {
        beam(g, x, y, X, Y, tint, 1.8 * (1 - u) ** 4);
        frost(g, X, Y, u, tint);
      }
    } else if (railgun) {
      // The hot central bolt cools into a thin plasma wake.
      const k = (1 - u) ** 3;
      beam(g, x, y, X, Y, tint, k * (ev.special ? 6 : 3.6) + 0.13);
      if (i === 0) {
        glow(g, X, Y, k * 29, tint + 'ad');
        sparks(g, X, Y, u, 26, tint);
        const dx = X - x,
          dy = Y - y;

        for (let j = 1; j <= 7; j++) {
          const a = j / 8;
          g.beginPath();
          g.ellipse(x + dx * a, y + dy * a, 1 + u * 1.5, 3 + u * 7, Math.atan2(dy, dx), 0, TAU);
          g.lineWidth = 0.44;
          g.strokeStyle = tint + 'ae';
          g.stroke();
        }
      }
    } else if (ev.kind === 6) {
      sparks(g, X, Y, u, 19, tint);
    } else {
      // A pair of short, fast tracers. Keep the impact at the head of the volley.
      const a = Math.min(1, u * 2.4);
      if (a < 1) beam(g, x + (X - x) * a, y + (Y - y) * a, X, Y, tint, (1 - a) * (ev.special ? 2.9 : 1.35));
      if (i < 2) sparks(g, X, Y, u, 11, tint);
    }
    flare(g, X, Y, 9 * (1 - u), tint);
  }
  for (const { from, to } of ev.pierced || [])
    beam(g, ex(from), ey(from), ex(to), ey(to), tint, 2.4 * (1 - u) ** 2);
}
function pulse(g, x, y, r, c, width) {
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.lineWidth = width;
  g.strokeStyle = c;
  g.stroke();
}

export function eventsAt(events, t) {
  return events.filter((e) => lifetime[e.type]).map((e) => ({ ...e, born: t, ttl: lifetime[e.type] }));
}
export function effects(g, fx, t, layout, text) {
  const { ex, ey, pos, roof, rail, w, sky, motion } = layout;
  g.save();
  g.globalCompositeOperation = 'lighter';
  g.lineCap = 'round';
  for (const ev of fx) {
    const u = (t - ev.born) / ev.ttl;
    g.globalAlpha = 1 - u * u;
    if (['break', 'defeat', 'poof'].includes(ev.type)) {
      sparks(
        g,
        ex(ev.e),
        ey(ev.e),
        u,
        ev.type === 'poof' ? 24 : 78,
        ev.type === 'break' ? '#87edff' : '#ff682c',
      );
    } else if (ev.type === 'breach') {
      sparks(g, ex(ev.e), ey(ev.e), u, 38, '#ff582c');
    } else if (ev.type === 'barrage') {
      beam(g, ex(ev.e), ey(ev.e), pos(ev.i), rail - 18, '#ff6237', 2 * (1 - u) ** 2);
      sparks(g, pos(ev.i), rail - 18, u, 22, '#ff5b37');
    } else if (ev.type === 'lockshot') {
      const tint = ev.charged ? '#6affff' : catalog[ev.kind][5];
      const originX = layout.px + 4 * layout.scale,
        originY = layout.py - 15 * layout.scale;
      flare(g, originX, originY, 17 * (1 - u) ** 2, tint);
      let x = originX,
        y = originY;
      for (const [i, e] of [...ev.hits, ...ev.extra].entries()) {
        const X = ex(e),
          Y = ey(e);
        const q = Math.max(0, u - 0.07 * i);
        if (q === 0 && i > 0) break;
        if (ev.charged || ev.kind === 3 || i >= ev.hits.length)
          arc(g, x, y, X, Y, tint, 2 * (1 - q) ** 3 + 0.2, q * 22);
        else {
          beam(g, x, y, X, Y, tint, 3 * (1 - q) ** 5 + 0.08);
          if (ev.kind === 2) frost(g, X, Y, q, tint);
        }
        pulse(g, X, Y, 3 + 22 * Math.sqrt(q), tint, 1.5 * (1 - q));
        sparks(g, X, Y, q, ev.hits.length === 3 ? 27 : 17, tint);
        x = X;
        y = Y;
      }
    } else if (ev.type === 'escort') {
      beam(g, pos(0) - 14, rail - 52, ex(ev.e), ey(ev.e), '#48ffda', 1.45 * (1 - u) ** 3);
      sparks(g, ex(ev.e), ey(ev.e), u, 12, '#5cffee');
    } else if (ev.type === 'supply' || ev.type === 'patch') {
      const columns = ev.type === 'supply' ? motion.map((_, i) => i) : [ev.i];
      for (const j of columns) {
        const x = pos(j),
          y = rail - 35 * u;
        glow(g, x, y, 33, '#58fbd16a');
        line(g, x - 27, y, x + 27, y, '#78fff6', 0.7);
        for (let d = -2; d <= 2; d++)
          line(g, x + d * 11, y, x + d * 11, y + 9 + 5 * Math.sin(d * 4), '#7ceaff88', 0.75);
      }
    } else if (ev.type === 'stasis') {
      for (const e of ev.hits) frost(g, ex(e), ey(e), u, '#7eeaff');
    } else if (ev.type === 'shot') {
      discharge(g, ev, u, layout);
    } else if (ev.type === 'launch') {
      missile(g, ev, u, layout);
    } else if (ev.type === 'blast') {
      const X = ex(ev.e),
        Y = ey(ev.e);
      sparks(g, X, Y, u, ev.radius * 0.43, '#ff5826');
      pulse(g, X, Y, ev.radius * 0.42 * (1 - (1 - u) ** 3), '#ffa96586', 1.8 * (1 - u));
      g.save();
      g.globalCompositeOperation = 'source-over';
      for (let j = 0; j < 4; j++)
        vapor(
          g,
          X + Math.cos(j * 4) * u * 24,
          Y + Math.sin(j * 4) * u * 24 - u * 22,
          22 * u,
          Math.sin(Math.PI * u) * 0.55,
          j + u,
        );
      g.restore();
    } else if (ev.type === 'charge') {
      const x = pos(ev.i) + 3;
      pulse(g, x, rail - 20, 6 + u * 15, '#69edffb0', 1.4 * (1 - u));
      glow(g, x, rail - 20, 14 * (1 - u), '#6afffd94');
    } else if (ev.type === 'hurt') {
      if (ev.blocked) pulse(g, pos(ev.i), rail - 32, 25 + u * 8, '#85faff', 1.5 * (1 - u));
      else sparks(g, pos(ev.i), rail - 22, u, 21, '#ff7031');
    } else if (ev.type === 'forge') {
      sparks(g, pos(ev.i), rail - 30, u, 30, '#ff9622');
    } else if (ev.type === 'mend') {
      for (let j = 0; j < motion.length; j++)
        if (j === ev.i || ev.all) {
          const x = pos(j),
            y = rail - 28;
          if (ev.source !== j) beam(g, pos(ev.source), rail - 30, x, y, '#4dfcaa', 0.65);
          glow(g, x, y, 20, '#44ff9990');
          box(g, x - 5, y - 17 * u - 1, 10, 2, '#77ffbe');
          box(g, x - 1, y - 17 * u - 5, 2, 10, '#77ffbe');
        }
    } else if (ev.type === 'skill') {
      const trade = trades.findIndex((k) => k[1] === ev.label);
      const tint =
        trade < 0
          ? catalog[tools.findIndex((k) => k[0] === ev.label)][5]
          : ['#ffd765', '#61dcff', '#b7a1ff', '#ffac4c'][trade];
      const x = pos(ev.i);
      sparks(g, x, roof, u, 50, tint);
      if (trade === 1 || trade === 3) {
        for (let i = 0; i < 34; i++) {
          const dx = (w * i) / 33;
          const dy = trade === 1 ? rail - 68 * (1 - u) + 12 * Math.cos(i * 3.37) : rail - 14;
          line(g, dx, dy, dx + (trade === 1 ? 2 : -43 * u), dy - (trade === 1 ? 9 : 0), tint + 'b5', 0.72);
        }
      }
      g.beginPath();
      g.ellipse(x, rail - 6 - 44 * u, 32 * Math.sin(Math.PI * u), 4, 0, 0, TAU);
      g.lineWidth = 0.93;
      g.strokeStyle = tint;
      g.stroke();
    } else if (ev.type === 'bolt') {
      arc(g, ex(ev), 0, ex(ev), rail, '#7dcbff', 3.7 * (1 - u), u * 22);
      glow(g, ex(ev), roof, 80 * (1 - u), '#c1dbff');
    } else if (ev.type === 'burst') {
      for (let i = 0; i < 3; i++) {
        const r = Math.max(0.01, (u - i * 0.08) * Math.max(w * 0.69, sky));
        g.beginPath();
        g.ellipse(w / 2, roof, r, r * 0.96, 0, 0, TAU);
        g.strokeStyle = ['#dafbffbf', '#00bbff63', '#a5ffeb9e'][i];
        g.lineWidth = (1 - u) * (i === 1 ? 12 : 1.6);
        g.stroke();
      }
      sparks(g, w * 0.5, roof, u, w * 0.37, '#4cdfff');
    } else if (ev.type === 'sting') beam(g, ex(ev.e), ey(ev.e), pos(ev.i), rail - 19, '#ff4622', 1.5);
    else if (ev.type !== 'pop') glow(g, pos(ev.i), rail - 24, 24 + 22 * u, '#72f9b686');
  }
  g.restore();
  g.save();
  g.textAlign = 'center';
  g.font = '700 ' + text + 'px DM, sans-serif';
  g.lineJoin = 'round';
  for (const e of fx)
    if (e.type === 'pop') {
      const x = ex(e.e),
        a = (t - e.born) / e.ttl,
        y = Math.max(text * 1.35, ey(e.e) - a * 29);
      g.globalAlpha = Math.min(1, (1 - a) * 3);
      g.lineWidth = text * 0.26;
      g.strokeStyle = '#281320';
      g.strokeText('+' + e.points, x, y);
      g.fillStyle = '#ffe49a';
      g.fillText('+' + e.points, x, y);
    }
  g.restore();
}
