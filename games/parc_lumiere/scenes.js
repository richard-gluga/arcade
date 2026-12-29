import { aurora, mirror, art } from './fair.js';
import { finales } from './campaign.js';
import { sparkle, clamp } from './park.js';
import {
  aim,
  drift,
  turns,
  next,
  until,
  ring,
  ghost,
  framed,
  teaZone,
  balanced,
  teaGoal,
  sight,
  aligned,
  chest,
  lined,
  acts,
  beats,
} from './visit.js';
import { drawPin } from './daylight.js';

const tau = Math.PI * 2,
  { sin, cos } = Math;
const load = (name) => {
  const img = new Image();
  img.src = 'art/' + name + '.webp';
  return img;
};
const backs = ['canyon', 'cosmos', 'lagoon', 'garden', 'manor', 'garden'].map(load);
const icons = load('figures'),
  props = load('rides');
let c, W, D;
function sprite(id, x, y, w, h = w) {
  const img = id < 12 ? icons : props,
    cols = id < 12 ? 4 : 3,
    n = id % 12;
  if (!img.width) return;
  const u = img.naturalWidth / cols,
    v = img.naturalHeight / (cols === 4 ? 3 : 2);
  c.drawImage(
    img,
    (n % cols) * u + 2,
    Math.floor(n / cols) * v + 2,
    u - 4,
    v - 4,
    x - w / 2,
    y - h / 2,
    w,
    h,
  );
}
function gradient(x, y, bx, by, colors) {
  const g = c.createLinearGradient(x, y, bx, by);
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
  return g;
}
function path(color, ...pts) {
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
  c.closePath();
  c.fill();
}
function line(color, lw, x, y, X, Y) {
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(X, Y);
  c.strokeStyle = color;
  c.lineWidth = lw;
  c.stroke();
}
function oval(color, x, y, w, h = w) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, w, h, 0, 0, tau);
  c.fill();
}
function box(color, x, y, w, h, r) {
  c.fillStyle = color;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}
function orb(x, y, r, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, color.slice(0, 7) + '00');
  oval(g, x, y, r);
}
function label(msg, x, y, size, color = '#fffbeb') {
  c.font = '600 ' + size + 'px Fredoka,sans-serif';
  c.textAlign = 'center';
  c.lineWidth = 8;
  c.strokeStyle = '#15274c';
  c.lineJoin = 'round';
  c.strokeText(msg, x, y);
  c.fillStyle = color;
  c.fillText(msg, x, y);
}
function view(img, x = 0, y = 0, bank = 0, zoom = 1) {
  c.fillStyle = '#16264b';
  c.fillRect(-W, 0, 2 * W, 900);
  if (!img.width) return;
  const rot = Math.abs(bank);
  const h =
    Math.max(
      900 + 2 * Math.abs(y) + 2 * W * rot,
      ((W * 2 + 900 * rot + 2 * Math.abs(x)) * img.height) / img.width,
    ) * zoom;
  const w = (h * img.width) / img.height;
  c.save();
  c.translate(x, 450 + y);
  c.rotate(bank);
  c.drawImage(img, -w / 2, -h / 2, w, h);
  c.restore();
}
function gold(x, y, w) {
  return gradient(x, y, x + w, y, ['#843938', '#ffd653', '#fffad7', '#e59829', '#803231']);
}
function arrow(x, y, r, dir) {
  c.save();
  c.translate(x, y);
  c.scale(r * dir, r);
  oval('#482040', 0, 0.08, 1.1);
  oval('#fff1ac', 0, 0, 1.05);
  oval('#cb352b', 0, 0, 0.93);
  path('#fff8dc', -0.63, -0.18, 0, -0.18, 0, -0.56, 0.68, 0, 0, 0.56, 0, 0.18, -0.63, 0.18);
  c.restore();
}
function canyon(a) {
  const t = a.t,
    power = clamp(0.6 + t * 0.22) * clamp((a.duration + 0.4 - t) * 0.65);
  const lean = aim(a),
    d = t * 11 + t * t * 0.21 - 2.7 * sin(t * 1.62);
  const bend = a.path === 1 ? -1 : a.path === 2 ? 1.17 : 1;
  const drop = a.path === 2 ? 1.22 : a.path === 1 ? 1.12 : 1;
  const trackX = (z) => bend * 9 * sin(z * 0.066) + 3 * cos(z * 0.12);
  const trackY = (z) => drop * 6 * sin(z * 0.093 + 1) + 2 * cos(z * 0.16);
  const dx = bend * 0.594 * cos(d * 0.066) - 0.36 * sin(d * 0.12),
    dy = drop * 0.558 * cos(d * 0.093 + 1) - 0.32 * sin(d * 0.16);
  // Look towards the track ahead so it stays in view over a sharp crest.
  const look = (trackY(d + 14) - trackY(d)) / 14;
  const pitch = look * 142;
  const bank = 0.105 * sin(d * 0.066) + 0.042 * cos(d * 0.12) - lean * 0.086;
  const x0 = trackX(d),
    y0 = trackY(d);
  const foreshorten = Math.min(1, W / 480);
  const project = (z) => {
    const dz = z - d,
      p = 610 / dz;
    return {
      x: (trackX(z) - x0 - dx * dz - 0.57 * lean) * p * foreshorten,
      y: 403 + (4.15 - a.duck * 1.57 + y0 - trackY(z) + (0.24 * dy + 0.76 * look) * dz) * p,
      p,
    };
  };
  view(a.path === 2 && aurora.width > 300 ? aurora : backs[0], -dx * 94, pitch * 0.7 - a.duck * 35, bank);
  c.save();
  c.translate(0, 450);
  c.rotate(bank);
  c.translate(0, -450);
  if (a.act === 2) {
    c.fillStyle = '#de4a302b';
    c.fillRect(-W * 2, -200, W * 4, 1400);
  }
  function plank(p, q, l, r, color, up = 0) {
    path(
      color,
      p.x + l * p.p,
      p.y + up * p.p,
      p.x + r * p.p,
      p.y + up * p.p,
      q.x + r * q.p,
      q.y + up * q.p,
      q.x + l * q.p,
      q.y + up * q.p,
    );
  }
  // Ties, pillars and both rail faces share the same world-space samples.
  // Draw from far to near so the crest of a hill occludes its descent.
  const end = Math.floor(d + 96);
  for (let n = end; n > d + 1; n--) {
    const f = project(n + 1),
      p = project(n),
      k = p.p;
    if (a.path === 2 && n % 19 === 0) {
      const x = p.x + (n % 2 ? 1 : -1) * 9 * k;
      if (Math.abs(x) < W + 4 * k) art(c, 8, x, p.y - 9 * k, k * 8);
    }
    if (a.path !== 2 && n % 23 === 0) {
      const side = n % 2 ? 1 : -1,
        s = side * (17 + (n % 7));
      const x = p.x + s * k,
        base = p.y + 15 * k;
      if (Math.abs(x) < W + 13 * k) sprite(15, x, base - k * 12, k * 25, k * 34);
    }
    if ((p.y > 1050 && f.y > 1050) || Math.abs(p.x) > W + 7 * k + 150) continue;
    if (n % 5 === 0) {
      for (const s of [-1, 1]) {
        const x = p.x + s * 2 * k;
        line('#46223b', 0.4 * k, x, p.y, x, p.y + 31 * k);
        line('#a46037', 0.13 * k, x - 0.1 * k, p.y, x - 0.1 * k, p.y + 31 * k);
        line('#6d3940', 0.22 * k, x, p.y, p.x - s * 2 * k, p.y + 6.5 * k);
      }
    }
    plank(p, f, -2.42, 2.42, '#5d2d2a');
    if (k < 13) {
      plank(p, f, -2.41, 2.41, '#b56738');
      for (const s of [-1, 1]) plank(p, f, s * 1.86, s * 1.55, '#ffce6e');
      continue;
    }
    const q = project(n + 0.79);
    plank(p, q, -2.63, 2.63, n % 2 ? '#b8663a' : '#d18c46');
    plank(p, project(n + 0.13), -2.63, 2.63, '#774338');
    line('#ffcc75', 0.048 * k, p.x - k * 2.56, p.y, p.x + k * 2.56, p.y);
    for (const s of [-1, 1]) {
      plank(p, f, s * 1.88, s * 1.53, '#412d37');
      plank(p, f, s * 1.86, s * 1.55, '#912f27', -0.07);
      plank(p, f, s * 1.87, s * 1.55, '#fcb74d', -0.21);
      plank(p, f, s * 1.7, s * 1.55, '#fff9cb', -0.235);
      if (n % 3 === 0 && n < d + 38) {
        oval('#593433', p.x + s * 2.18 * k, p.y - 0.04 * k, 0.105 * k, 0.06 * k);
        oval('#ffdc98', p.x + s * 2.18 * k, p.y - 0.07 * k, 0.065 * k, 0.035 * k);
      }
    }
    if (a.path !== 2 && n % 17 === 0) {
      const s = n % 2 ? 1 : -1;
      const x = p.x + s * 4.35 * k,
        base = p.y + 0.9 * k;
      line('#59222a', 0.38 * k, x, base, x, base + 28 * k);
      line('#8e4630', 0.24 * k, x, base, p.x + s * 2.5 * k, p.y);
      line('#9b5731', 0.33 * k, x - 1.4 * k, base, x + 1.4 * k, base);
      line('#ffc16e', 0.1 * k, x - 1.4 * k, base - 0.1 * k, x + 1.4 * k, base - 0.1 * k);
      sprite(16, x, p.y - 1.22 * k, 3.8 * k, 4.75 * k);
    }
    if (a.act === 1 && n % 8 === 0) {
      for (const s of [-1, 1]) {
        const x = p.x + s * 4 * k;
        line('#452233', 0.71 * k, x, p.y + 3 * k, x, p.y - 8 * k);
        line('#b56941', 0.34 * k, x, p.y + 3 * k, x, p.y - 8 * k);
        line('#81412f', 0.44 * k, x, p.y - 5 * k, p.x + s * k, p.y - 8 * k);
      }
      line('#582432', 0.94 * k, p.x - 4.65 * k, p.y - 8 * k, p.x + 4.65 * k, p.y - 8 * k);
      line('#ce7845', 0.43 * k, p.x - 4.65 * k, p.y - 8.17 * k, p.x + 4.65 * k, p.y - 8.17 * k);
    }
    if (n % 14 === 0 && k > 6) {
      for (let s of [-1, 1]) {
        const x = p.x + 3 * s * k;
        line('#4f2531', k * 0.3, x, p.y + 2 * k, x, p.y - 5 * k);
        line('#ca7339', k * 0.1, x - 0.04 * k, p.y, x - 0.04 * k, p.y - 5 * k);
        oval('#ff9220', x, p.y - 5 * k, 0.32 * k);
        oval('#ffef99', x, p.y - 5 * k, 0.22 * k);
      }
    }
  }
  c.restore();
  const diff = until(a);
  if (next(a)?.side === 0 && diff < 1.5) {
    const z = clamp(1 - diff / 1.5),
      k = 1 / (1.17 - z),
      y = 395 - (80 + 135 * a.duck) * k;
    for (const side of [-1, 1]) line('#512237', 19 * k, side * k * 160, y, side * k * 160, y + 330 * k);
    box('#6c3033', -187 * k, y - 43 * k, 374 * k, 57 * k, 7 * k);
    for (let i = -3; i <= 3; i++)
      path(
        '#ffc747',
        (i * 48 - 25) * k,
        y - 38 * k,
        i * 48 * k,
        y - 38 * k,
        (i * 48 + 21) * k,
        y + 8 * k,
        (i * 48 - 4) * k,
        y + 8 * k,
      );
  }
  if (a.step < turns && diff < 2.13) {
    const side = next(a).side,
      r = (46 + clamp(1 - diff) * 19) * Math.min(1, W / 390);
    const x = side * Math.min(W * 0.51, 266),
      y = 350;
    c.save();
    c.globalAlpha = clamp((2.13 - diff) * 4);
    oval('#152747a0', x, y, r * 1.26);
    c.beginPath();
    c.arc(x, y, r * 1.14, -Math.PI / 2, tau * clamp(1 - diff / 2.13) - Math.PI / 2);
    c.lineWidth = 8;
    c.strokeStyle = lined(a) ? '#58ffad' : '#fff09a';
    c.stroke();
    if (!side) {
      c.save();
      c.translate(x, y);
      c.rotate(Math.PI / 2);
      arrow(0, 0, r, 1);
      c.restore();
    } else arrow(x, y, r, side);
    label(!side ? 'Duck!' : side === 1 ? 'Lean right' : 'Lean left', x, y + r + 42, 29);
    c.restore();
  }
  const bump = power * (2 * sin(t * 50) + 4 * sin(t * 7));
  c.save();
  c.translate(-lean * 45, 745 + bump - a.duck * 96);
  c.rotate(0.035 * lean);
  const width = Math.min(540, W * 0.96);
  box('#4a1e28', -width, -12, 2 * width, 320, 42);
  box(gradient(0, 0, 0, 138, ['#ff9852', '#d53222', '#72152d']), -width, 0, 2 * width, 300, 35);
  for (const x of [-0.87, -0.6, 0.6, 0.87]) {
    box(gold(x * width - 20, 0, 40), x * width - 20, 0, 40, 310, 12);
    oval('#572632', x * width, 30, 10);
    oval('#ffcf60', x * width, 27, 7);
  }
  oval('#942127', 0, 70, 70);
  oval('#ffc150', 0, 64, 62);
  oval('#7e2432', 0, 64, 54);
  sprite(11, 0, 60, 90);
  c.restore();
}
function broadside(a) {
  const t = a.t,
    left = until(a),
    sway = 29 * sin(t * 0.55);
  const spread = Math.min(464, W * 0.74);
  view(backs[2], sway, 12 * sin(t * 1.64), 0.018 * sin(t * 1.43), 1 + clamp(t / a.duration) * 0.18);
  if (a.act === 2) {
    c.fillStyle = '#74274c40';
    c.fillRect(-W, 0, 2 * W, 900);
  }
  for (let i = 0; i < 100; i++) {
    const p = (i * 0.171 + t * 0.25) % 1;
    const x = W * sin(17 * i) * (1 + p * 0.68) - sway;
    const y = 462 + p * p * 380;
    if (Math.abs(x) < W) oval('#cffefa95', x, y, 4 + 21 * p, 1 + 2 * p);
  }
  for (let i = 0; i < 3; i++) {
    const p = (t * 0.065 + i * 0.33) % 1;
    const x = (p * 2.8 - 1.4) * W;
    const k = 80 + 86 * i;
    const y = 470 + 12 * i + sin(2 * t + i) * 6;
    oval('#003c6155', x, y, k * 0.48, 10);
    sprite(2, x, y - k * 0.35, k);
  }
  const deck = 767 + sin(t * 1.61) * 9;
  const shot = a.shot;
  const f = shot ? clamp((t - shot.at) / 0.36) : 0;
  const aimX = next(a) ? (shot ? shot.x : sight(a)) * spread : 0;
  const targetY = 499 + sin(t * 2.9) * 14;
  const targetX = next(a) ? (shot ? shot.target : chest(a)) * spread : 0;
  const active = next(a) && left < 2.32;
  const hit = active && aligned(a);
  if (next(a)) {
    c.save();
    c.globalAlpha = clamp((2.66 - left) * 3);
    const radius = clamp(1.2 - left * 0.14, 0.66, 1) * Math.min(W * 0.35, 135);
    oval('#00406b75', targetX, targetY + radius * 0.32, radius * 0.64, 13);
    orb(targetX, targetY, radius, '#fff094cc');
    sprite(14, targetX, targetY, radius * 1.1);
    sparkle(c, targetX + radius * 0.25, targetY - radius * 0.22, 19 + sin(t * 9) * 6, 'white');
    c.restore();
  }
  c.save();
  c.translate(0, deck);
  c.rotate(0.025 * sin(t * 1.95));
  box('#532537', -W, -6, 2 * W, 250, 7);
  for (let i = 0; i < 4; i++) {
    const y = 6 + i * 52;
    box(gradient(0, y, 0, y + 46, ['#ffce78', '#b96231', '#874035']), -W, y, 2 * W, 46, 3);
    for (let j = -3; j <= 3; j++) {
      const x = j * 260 + (i % 2) * 125;
      line('#702937', 5, x, y, x, y + 45);
      oval('#562536', x + 15, y + 21, 5);
    }
  }
  const size = Math.min(296, W * 0.84);
  c.save();
  c.translate(0, -55 + sin(f * Math.PI) * 31);
  if (aimX > 0) c.scale(-1, 1);
  c.rotate(-0.48 + Math.abs(aimX / spread) * 0.39);
  drawPin(c, 15, 0, 0, size);
  c.restore();
  c.restore();
  if (shot) {
    const x = shot.x * spread * f,
      y = deck - 124 + (targetY - deck + 124) * f - 510 * f * (1 - f);
    for (let i = 1; i <= 5; i++) oval('#fff8c3a9', x - aimX * i * 0.018, y + i * 6, 13 - i * 1.5);
    orb(x, y, 46, '#ffd84bee');
    oval('#322337', x, y, 18);
    oval('#92869b', x - 4, y - 6, 6);
  } else if (active) {
    const col = hit ? '#58ffab' : '#fff6c8',
      r = spread * 0.28 * a.tolerance;
    for (let i = 0; i < 11; i++)
      oval(
        '#fffae8',
        (aimX * i) / 11,
        deck - 117 + ((targetY - deck + 117) * i) / 11 - 100 * sin((Math.PI * i) / 11),
        4,
      );
    for (const [color, width] of [
      ['#102747', 11],
      [col, 6],
    ]) {
      c.beginPath();
      c.arc(aimX, targetY, r, 0, tau);
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke();
      for (const q of [-1, 1]) {
        line(color, width, aimX + r * q * 0.7, targetY, aimX + r * q * 1.22, targetY);
        line(color, width, aimX, targetY + r * q * 0.7, aimX, targetY + r * q * 1.22);
      }
    }
    label(hit ? 'Fire!' : 'Line up the chest', 0, 327, 36, col);
  }
}

function flight(a) {
  const t = a.t,
    x = aim(a) * D;
  view(backs[a.id], -x * 0.12, 8 * sin(t * 1.5), -0.032 * a.v + 0.009 * sin(t * 3));
  // The flow field converges on the moving vanishing point.
  const horizon = 381;
  const cx = -x * 0.12;
  for (let i = 0; i < 154; i++) {
    const u = 1 - ((i * 0.389 + t * (0.43 + t * 0.011)) % 1);
    const rad = 1 / (u + 0.027),
      side = sin(i * 472);
    const X = cx + side * W * 0.18 * rad;
    const Y = horizon + cos(i * 472) * 67 * rad;
    if (Math.abs(X) > W || Y > 920) continue;
    line(
      i % 4 ? '#dbedffbd' : '#a6e5ff73',
      Math.min(3, rad * 0.25),
      X,
      Y,
      X + (X - cx) * (0.04 + 0.06 * a.act),
      Y + (Y - horizon) * (0.04 + 0.06 * a.act),
    );
  }
  if (a.act > 0) {
    for (let i = 0; i < 17; i++) {
      const z = (i * 0.259 + t * 0.31) % 1;
      const sign = i % 2 ? 1 : -1;
      const r = 1 / (1.11 - z),
        s = 54 * r;
      c.save();
      c.translate(sign * (W * 0.2 + W * 0.4 * r), horizon + r * sin(i * 17) * 290);
      c.rotate(i * 2 + t * 0.32);
      sprite(17, 0, 0, s);
      c.restore();
    }
  }
  for (let j = Math.min(turns - 1, a.step + 1); j >= a.step; j--) {
    const d = a.events[j].at - t;
    if (d > 3.4) continue;
    const k = 1 / (1 + 1.08 * d),
      X = ring(a, j) * D * (0.54 + 0.46 * k),
      Y = horizon + (657 - horizon) * k;
    const r = (0.355 * D * a.tolerance + 10) * k;
    c.save();
    c.globalAlpha = clamp((3.4 - d) * 1.7);
    {
      c.lineWidth = r * 0.17;
      c.strokeStyle = '#ec6e1c';
      c.beginPath();
      c.arc(X, Y, r, 0, tau);
      c.stroke();
      c.lineWidth = r * 0.1;
      c.strokeStyle = '#ffe86f';
      c.stroke();
      c.lineWidth = r * 0.04;
      c.strokeStyle = '#fffdd1';
      c.stroke();
      for (let i = 0; i < 8; i++)
        sparkle(c, X + cos((i * tau) / 8 + t) * r, Y + sin((i * tau) / 8 + t) * r, r * 0.18, '#fff');
      sprite(11, X, Y, 0.73 * r);
    }
    c.restore();
  }
  const width = Math.min(W * 0.55, 251);
  c.save();
  c.translate(x, 706 + sin(t * 4) * 6);
  c.rotate(a.v * 0.14);
  {
    for (let i of [-1, 1]) {
      const q = width * (i * 0.216),
        len = width * (0.64 + 0.12 * sin(t * 28 + i));
      orb(q, width * 0.28, width * 0.3, '#49dcff');
      path('#84ecff9e', q - 0.067 * width, width * 0.13, q + 0.072 * width, width * 0.13, q, len);
      path('#ffffffcb', q - 0.04 * width, width * 0.16, q + 0.041 * width, width * 0.16, q, len * 0.83);
    }
  }
  sprite(12, 0, 0, width);
  c.restore();
}

function manor(a) {
  const t = a.t;
  view(
    a.secret && mirror.width > 300 ? mirror : backs[4],
    10 * sin(t),
    0,
    0.012 * sin(t * 1.1),
    1 + (0.55 * t) / a.duration,
  );
  for (let i = 0; i < 5; i++) {
    const p = (i / 5 + t * 0.13) % 1,
      k = 0.65 / (1.09 - p);
    for (const side of [-1, 1]) {
      const x = side * k * 248,
        y = 540 + 133 * k;
      box('#1b1330', x - 10 * k, y, 20 * k, k * 155, 4);
      oval('#553563', x, y, 27 * k, 9 * k);
      box('#ffc366', x - k * 5, y - k * 58, k * 10, 54 * k, 2);
      const cy = y - 64 * k;
      orb(x, cy, k * 90, '#ff863bbf');
      oval('#fffdda', x, cy, k * 4, (8 + sin(7 * t)) * k);
      line('#ffac4a40', 9 * k, x, y + k * 160, x, y + k * 232);
    }
  }
  for (let i = 0; i < 44; i++) {
    const x = sin(i * 332.4 + t * 0.05) * W,
      y = 900 - ((i * 162.1 + 19 * t) % 900);
    sparkle(c, x, y, 4 + 3 * sin(i + t * 3), '#ffeba5c4');
  }
  const rad = Math.min(W * 0.72, 310);
  if (a.act > 0 && next(a)) {
    const x = (until(a) - 0.8) * rad * 1.89 * next(a).side;
    c.save();
    c.translate(x, 405 + 42 * sin(t * 8));
    c.scale(1, 0.82 + 0.18 * cos(t * 16));
    drawPin(c, 14, 0, 0, Math.min(W * 0.61, 196));
    c.restore();
  }
  if (a.step < turns) {
    const obj = ghost(a),
      x = obj.x * rad,
      y = 421 + rad * obj.y;
    const size = clamp(1.45 - Math.abs(obj.dt), 0.12, 1) * Math.min(242, W * 0.65);
    c.save();
    c.translate(x, y);
    c.rotate(sin(3 * t) * 0.21);
    c.globalAlpha = clamp(1.55 - Math.abs(obj.dt));
    orb(0, 0, size, '#29ffffcc');
    sprite(4, 0, 0, size);
    if (!a.secret && [3, 7].includes(a.step)) drawPin(c, 4, size * 0.13, size * 0.22, size * 0.45);
    if (a.secret) art(c, 15, 0, -size * 0.4, size * 0.36);
    c.restore();
  }
  const match = !a.locked && framed(a);
  const width = rad * 0.45 * a.tolerance;
  const col = match ? '#76ffbe' : '#fff9df';
  for (const side of [-1, 1]) {
    for (const end of [-1, 1]) {
      const x = side * width,
        y = 421 + end * 135;
      line(col, 7, x, y, x - side * 36, y);
      line(col, 7, x, y, x, y - end * 36);
    }
  }
  if (a.flash > 0.46) {
    c.fillStyle = 'rgba(255,249,221,' + (a.flash - 0.46) * 4 + ')';
    c.fillRect(-W, 0, 2 * W, 900);
  }
  if (!a.feedback && a.step < turns)
    label(
      match
        ? 'Snap!'
        : a.locked
          ? 'Film used'
          : a.act && Math.abs(until(a) - 0.8) < 0.3
            ? 'Skip the bat'
            : 'Frame a ghost',
      0,
      635,
      34,
      col,
    );
  // Polished brass front rail on the dark-ride carriage.
  for (let s of [-1, 1]) {
    const x = s * W * 0.72;
    box(gold(x - 17, 0, 34), x - 17, 775, 34, 170, 8);
    oval('#ffc745', x, 767, 27);
  }
  box(
    gradient(0, 770, 0, 817, ['#82382e', '#ffd368', '#fffadb', '#ee963f', '#622632']),
    -W,
    770,
    W * 2,
    47,
    15,
  );
}
function roundabout(a) {
  const cups = a.id === 3,
    t = a.t,
    phase = a.angle;
  const shift = sin(phase * 0.6);
  view(backs[a.id], shift * 93, 4 * cos(phase), 0.022 * shift);
  const radius = Math.max(388, W * 0.94);
  // Each mount has its own phase, height and depth around the turntable.
  const mounts = [];
  // A raised turntable keeps even the rear cups grounded.
  if (cups) {
    oval('#8a4758', 0, 695, radius * 1.28, 203);
    oval('#f6b65b', 0, 675, radius * 1.28, 203);
    oval('#ffecd2', 0, 675, radius * 1.25, 196);
    for (let j = 0; j < 18; j++) {
      const f = phase + (j * tau) / 18;
      path(
        j % 2 ? '#f3cad1' : '#f8dfd5',
        0,
        675,
        radius * 1.21 * sin(f),
        675 + 184 * cos(f),
        radius * 1.21 * sin(f + tau / 18),
        675 + 184 * cos(f + tau / 18),
      );
    }
  }
  for (let j = 0; j < 8; j++) {
    const phi = phase + (j * tau) / 8;
    const z = cos(phi);
    mounts.push({ j, x: radius * sin(phi), z, k: 0.66 + 0.22 * z });
  }
  if (!cups) {
    let offset = (t * 200) % 160;
    box('#a22740', -W, 0, 2 * W, 155, 0);
    for (let i = -W - 320; i < W + 160; i += 160) {
      const x = i + offset;
      oval('#edac3e', x, 131, 82, 56);
      oval('#fff2bb', x, 123, 82, 56);
      oval('#c92c3d', x, 112, 82, 51);
      for (let j = 0; j < 6; j++) oval('#fffcd5', x - 60 + 24 * j, 143 + 14 * sin(j * 0.6), 5);
    }
  }
  for (const m of mounts.sort((a, b) => a.z - b.z)) {
    const size = (cups ? 256 : 230) * m.k;
    const y = (cups ? 592 : 594) + 75 * m.z;
    if (!cups && m.z > 0.28 && Math.abs(m.x) < radius * 0.56) continue;
    oval('#63333954', m.x, y + size * 0.44, size * 0.42, size * 0.089);
    if (!cups) box(gold(m.x - 7, 160, 14), m.x - 7, 145, 14, y + size * 0.45 - 145, 6);
    c.save();
    c.translate(m.x, y + (cups ? 2 : 16) * sin(phase * 3 + m.j));
    if (m.j % 2) c.scale(-1, 1);
    if (m.j % 3 === 1) drawPin(c, cups ? 12 : 13, 0, 0, size);
    else sprite(cups ? 3 : 5, 0, 0, size);
    c.restore();
  }
  if (cups) {
    const width = Math.min(W - 28, 281);
    const zone = teaZone(a),
      band = 0.167 * a.tolerance;
    box('#132752', -width - 9, 258, 2 * width + 18, 62, 28);
    box('#f7995f', -width, 269, 2 * width, 39, 18);
    box('#32df99', width * (2 * (zone - band) - 1), 269, 4 * band * width, 39, 10);
    line('#ffc31c', 9, width * 0.68, 264, width * 0.68, 311);
    sparkle(c, width * 0.68, 256, 14, '#ffdf54');
    const X = (2 * a.rpm - 1) * width;
    box('#142850', X - 10, 251, 20, 75, 10);
    box('#fffce3', X - 6, 254, 12, 69, 6);
    label(balanced(a) ? 'Perfect spin' : a.rpm < zone ? 'Hold to spin' : 'Let go', 0, 233, 34);
    if (next(a)) {
      const ratio = clamp(a.inside / teaGoal(a));
      box('#192c56', -width * 0.75, 336, width * 1.5, 21, 10);
      if (ratio)
        box(ratio >= 1 ? '#52ff9b' : '#ffd64d', -width * 0.75 + 3, 339, (width * 1.5 - 6) * ratio, 15, 7);
      label(ratio >= 1 ? 'Ready!' : 'Fill the meter', 0, 392, 25);
    }
    // Cup interior, rim and hand wheel rotate independently.
    oval('#c45467', 0, 1030, W * 1.32, 370);
    oval('#ffcb51', 0, 1038, W * 1.32, 370);
    oval('#fffce2', 0, 1051, W * 1.32, 370);
    oval('#dc7792', 0, 1067, W * 1.32, 370);
    c.save();
    c.translate(0, 864);
    c.scale(1, 0.6);
    c.rotate(phase * 2);
    for (let i = 0; i < 6; i++) {
      c.rotate(tau / 6);
      box(gold(-14, 0, 28), -14, 0, 28, 193, 10);
    }
    c.beginPath();
    c.arc(0, 0, 181, 0, tau);
    c.lineWidth = 31;
    c.strokeStyle = '#a53e32';
    c.stroke();
    c.lineWidth = 13;
    c.strokeStyle = '#ffd96c';
    c.stroke();
    sprite(11, 0, 0, 106);
    c.restore();
  } else {
    const px = -D * 0.42,
      py = 616 - 201 * a.y + 12 * sin(t * 5);
    const horse = Math.min(W * 0.815, 300);
    box(gold(px - 11, 0, 22), px - 11, 143, 22, 656, 7);
    oval('#57283866', px, 780, horse * 0.45, 24);
    c.save();
    c.translate(px, py);
    c.rotate(-0.04 * a.v);
    c.scale(-1, 1);
    sprite(5, 0, 0, horse);
    c.restore();
    if (a.step < turns) {
      const dt = until(a);
      const x = px + (dt * (W + D * 0.58)) / 1.65 + drift(a) * 56;
      const y = (next(a).high ? 393 : 527) + 11 * sin(t * 3);
      orb(x, y, 95, '#fff7a2');
      sprite(11, x, y, 95);
      sparkle(c, x + 20, y - 22, 14 + 7 * sin(t * 6), 'white');
      if (dt < 1.6 && !a.y) {
        const ready = dt < (next(a).high ? 0.69 : 0.53) && dt > 0.11;
        label(next(a).high ? 'Hold jump' : 'Tap jump', px, 298, 34, ready ? '#64ffa0' : '#fffde9');
        line('#172751', 12, px - 64, 319, px + 64, 319);
        line(ready ? '#64ffa0' : '#fffadd', 8, px - 64, 319, px - 64 + 128 * clamp(1 - dt / 1.6), 319);
      }
    }
  }
}
export function render(ctx, a, w, h) {
  c = ctx;
  W = (w * 450) / h;
  D = Math.min(383, W * 0.72);
  c.save();
  c.translate(w / 2, 0);
  c.scale(h / 900, h / 900);
  if (a.id === 0) canyon(a);
  else if (a.id === 1) flight(a);
  else if (a.id === 2) broadside(a);
  else if (a.id === 4) manor(a);
  else roundabout(a);
  if (a.id === 3) {
    label(
      'Bonus +' + Math.min(4, Math.floor(a.overdrive / 2)),
      0,
      686,
      30,
      a.rpm > 0.84 ? '#ffc420' : '#fff6d4',
    );
  }
  if (a.night && a.id !== 1 && a.id !== 4) {
    c.fillStyle = '#33146b2b';
    c.fillRect(-W, 0, 2 * W, 900);
  }
  if (a.act === 2) {
    for (let i = 0; i < 41; i++) {
      const u = (i * 0.631 + a.t * (0.32 + 0.017 * (i % 8))) % 1;
      const side = i % 2 ? 1 : -1;
      if (a.id < 2) {
        const x = (0.53 + 0.45 * u) * W * side,
          y = 450 + sin(34 * i) * 380 * u;
        line(i % 3 ? '#fffcca70' : '#b1feff9e', 3, x, y, x * 1.08, 450 + (y - 450) * 1.08);
      } else {
        sparkle(
          c,
          side * (0.35 + 0.65 * Math.abs(sin(i * 1.2 + a.t * 0.5))) * W,
          u * 900,
          4 + 6 * Math.abs(sin(i + a.t * 2)),
          i % 2 ? '#fffacc' : '#ffd071',
        );
      }
    }
  }
  const since = a.t - a.stageTime;
  if (since < 1.75 && since > 0.27 && !a.feedback && until(a) > 1.55) {
    c.save();
    c.globalAlpha = clamp((1.75 - since) * 3) * clamp((since - 0.27) * 5);
    label(
      a.secret ? 'Hidden gallery' : a.id === 0 && a.path === 2 ? 'Aurora Run' : acts[a.id][a.act],
      0,
      a.id === 3 ? 514 : 411,
      Math.min(54, W * 0.19),
      '#ffec96',
    );
    c.restore();
  }
  if (a.feedback) {
    const k = 1 - a.feedback / 0.63;
    c.globalAlpha = clamp(2 - 2 * k);
    const y = a.id === 3 ? 492 : 266;
    if (a.good) {
      for (let i = 0; i < 15; i++) {
        const phi = (tau * i) / 15,
          r = 56 + 103 * k;
        sparkle(
          c,
          cos(phi) * r,
          y + sin(phi) * r + k * k * 35,
          (1 - k) * 20,
          i % 2 ? '#ffcf49' : '#fffce2',
        );
      }
    }
    label(
      a.good ? (a.combo > 1 ? a.combo + ' streak!' : '+1') : 'Miss',
      0,
      y - k * 43,
      45,
      a.good ? '#ffe55a' : '#ffeae6',
    );
  }
  c.restore();
}

export function fireworks(ctx, show, w, h) {
  c = ctx;
  const t = show.t;
  c.save();
  c.fillStyle = 'rgba(10,13,81,' + clamp(t * 0.78, 0, 0.66) + ')';
  c.fillRect(0, 0, w, h);
  if (show.ending === 1) {
    for (let i = 0; i < 6; i++)
      art(
        c,
        i % 2 ? 1 : 2,
        w * (((i / 6 + t * 0.076) % 1.25) - 0.12),
        h * 0.74 + sin(t * 4 + i) * 5,
        Math.min(w * 0.18, h * 0.16),
      );
  }
  if (show.ending === 2) {
    for (let i = 0; i < 58; i++) {
      const x = (w * i) / 57,
        y = h * (0.18 + 0.07 * sin(i * 0.16 + t));
      const g = c.createLinearGradient(0, y, 0, y + h * 0.5);
      g.addColorStop(0, '#6cffe74a');
      g.addColorStop(1, '#3773f700');
      c.fillStyle = g;
      c.fillRect(x, y, w / 55, h * 0.5);
    }
  }
  if (show.ending === 3) {
    for (let i = 0; i < 12; i++)
      art(
        c,
        9,
        w * (0.5 + 0.42 * cos(t * 0.2 + (tau * i) / 12)),
        h * (0.45 + 0.29 * sin(t * 0.2 + (tau * i) / 12)),
        h * 0.064,
      );
    if (t > 17) art(c, 15, w / 2, h * 0.4, Math.min(w * 0.6, h * 0.3) * clamp(t - 17));
  }
  c.globalCompositeOperation = 'lighter';
  const target = (i) => [w * (0.5 + 0.245 * sin(i * 7.3)), h * (0.39 + 0.108 * cos(i * 13.3))];
  const radius = Math.min(w * 0.098, h * 0.087);
  // Each well-timed launch scatters a second trail. End with a fan
  // whose size is set by the player's performance.
  const finale =
    t > 17.55
      ? Array.from({ length: show.hits }, (_, i) => ({ at: 17.65 + i * 0.13, index: i + 10 }))
      : [];
  for (const { at, index } of [...show.bursts, ...finale]) {
    const age = t - at;
    if (age < 0 || age > 2.88) continue;
    const [x, y] = target(index);
    const p = age / 2.88;
    const r = (1 - (1 - p) ** 4) * Math.min(w * 0.39, h * (0.255 + 0.08 * cos(index * 18)));
    const color = finales[show.ending || 0].colors[index % 4];
    c.globalAlpha = 1 - p;
    orb(x, y, h * 0.16, color + '70');
    for (let j = 0; j < 24; j++) {
      const a = (tau * j) / 24 + 0.43;
      const k = r * (0.5 + 0.06 * sin(12.1 * j));
      const u = x + k * cos(a),
        v = y + k * sin(a) + 65 * p * p;
      line('#ffd87cb3', 1.8, u, v, u - k * cos(a) * 0.45, v - k * sin(a) * 0.45);
      sparkle(c, u, v, 5, '#fff3bf');
    }
    for (let i = 0; i < 86; i++) {
      const a = (tau * i) / 86;
      const k = r * (0.73 + 0.24 * cos(a * (index % 2 ? 5 : 8)));
      const X = x + k * cos(a),
        Y = y + k * sin(a) + 116 * p * p;
      line(color, 2.7, X, Y, X - k * cos(a) * 0.32, Y - k * sin(a) * 0.32);
      sparkle(c, X, Y, 5 + 4 * sin(i + 33 * t), '#fff5c6');
    }
  }
  c.globalAlpha = 1;
  c.globalCompositeOperation = 'source-over';
  const left = beats[show.step] - t;
  if (!show.locked && left < 1.2) {
    const [x, y] = target(show.step);
    const hit = Math.abs(left) < 0.29;
    for (const size of [1, 1 + left * 1.35]) {
      c.beginPath();
      c.arc(x, y, radius * size, 0, tau);
      c.strokeStyle = '#192543';
      c.lineWidth = 9;
      c.stroke();
      c.strokeStyle = size === 1 ? '#ffdc65' : hit ? '#6affad' : '#faf8ff';
      c.lineWidth = 5;
      c.stroke();
    }
    sprite(11, x, y, radius * 1.25);
  }
  label(show.hits + ' / 10', w / 2, h * 0.69, Math.max(23, h * 0.048), '#ffec91');
  if (t < 1.8) label('Match the rings', w / 2, h * 0.56, Math.min(w * 0.08, h * 0.06));
  else if (show.locked && left < 0.76 && show.bursts.at(-1)?.index !== show.step)
    label('Too soon!', w / 2, h * 0.58, h * 0.042);
  c.restore();
}
