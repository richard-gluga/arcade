import { sparkle, clamp } from './park.js';
import { aim, drift, schedule, turns, when, ghost, framed, teaZone, balanced } from './visit.js';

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
  if (!img.naturalWidth) return;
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
  if (!img.naturalWidth) return;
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
    power = clamp(0.6 + t * 0.22) * clamp((27 - t) * 0.65);
  const lean = aim(a),
    d = t * 17 - 3 * sin(t * 1.62);
  const trackX = (z) => 9 * sin(z * 0.066) + 3 * cos(z * 0.12);
  const trackY = (z) => 6 * sin(z * 0.093 + 1) + 2 * cos(z * 0.16);
  const dx = 0.594 * cos(d * 0.066) - 0.36 * sin(d * 0.12),
    dy = 0.558 * cos(d * 0.093 + 1) - 0.32 * sin(d * 0.16);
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
      y: 403 + (4.15 + y0 - trackY(z) + (0.24 * dy + 0.76 * look) * dz) * p,
      p,
    };
  };
  view(backs[0], -dx * 94, pitch * 0.7, bank);
  c.save();
  c.translate(0, 450);
  c.rotate(bank);
  c.translate(0, -450);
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
    if (n % 23 === 0) {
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
    if (n % 17 === 0) {
      const s = n % 2 ? 1 : -1;
      const x = p.x + s * 4.35 * k,
        base = p.y + 0.9 * k;
      line('#59222a', 0.38 * k, x, base, x, base + 28 * k);
      line('#8e4630', 0.24 * k, x, base, p.x + s * 2.5 * k, p.y);
      line('#9b5731', 0.33 * k, x - 1.4 * k, base, x + 1.4 * k, base);
      line('#ffc16e', 0.1 * k, x - 1.4 * k, base - 0.1 * k, x + 1.4 * k, base - 0.1 * k);
      sprite(16, x, p.y - 1.22 * k, 3.8 * k, 4.75 * k);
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
  const diff = when(a.step) - t;
  if (a.step < turns && diff < 2.13) {
    const side = schedule[a.step],
      r = (46 + clamp(1 - diff) * 19) * Math.min(1, W / 390);
    const x = side * Math.min(W * 0.51, 266),
      y = 350;
    c.save();
    c.globalAlpha = clamp((2.13 - diff) * 4);
    oval('#152747a0', x, y, r * 1.26);
    c.beginPath();
    c.arc(x, y, r * 1.14, -Math.PI / 2, tau * clamp(1 - diff / 2.13) - Math.PI / 2);
    c.lineWidth = 8;
    c.strokeStyle = dirCorrect(a) ? '#58ffad' : '#fff09a';
    c.stroke();
    arrow(x, y, r, side);
    label(side === 1 ? 'Lean right' : 'Lean left', x, y + r + 42, 29);
    c.restore();
  }
  const bump = power * (2 * sin(t * 50) + 4 * sin(t * 7));
  c.save();
  c.translate(-lean * 45, 745 + bump);
  c.rotate(0.035 * lean);
  const width = Math.min(540, W * 0.96);
  box('#4a1e28', -width, -12, 2 * width, 240, 42);
  box(gradient(0, 0, 0, 138, ['#ff9852', '#d53222', '#72152d']), -width, 0, 2 * width, 200, 35);
  for (const x of [-0.87, -0.6, 0.6, 0.87]) {
    box(gold(x * width - 20, 0, 40), x * width - 20, 0, 40, 210, 12);
    oval('#572632', x * width, 30, 10);
    oval('#ffcf60', x * width, 27, 7);
  }
  oval('#942127', 0, 70, 70);
  oval('#ffc150', 0, 64, 62);
  oval('#7e2432', 0, 64, 54);
  sprite(11, 0, 60, 90);
  c.restore();
}
function dirCorrect(a) {
  return schedule[a.step] * aim(a) > 0.45;
}

function sailing(a) {
  const space = a.id === 1,
    t = a.t,
    x = aim(a) * D;
  view(backs[a.id], -x * 0.12, space ? 0 : 8 * sin(t * 2), -0.032 * a.v + 0.009 * sin(t * 3));
  // The flow field converges on the moving vanishing point.
  const horizon = space ? 381 : 449;
  const cx = -x * 0.12;
  for (let i = 0; i < 154; i++) {
    const u = 1 - ((i * 0.389 + t * (space ? 0.59 : 0.4)) % 1);
    const rad = 1 / (u + 0.027),
      side = sin(i * 472);
    const X = cx + side * W * 0.18 * rad;
    const Y = horizon + (space ? cos(i * 472) * 67 : 22) * rad;
    if (Math.abs(X) > W || Y > 920) continue;
    if (space)
      line(
        i % 4 ? '#dbedffbd' : '#a6e5ff73',
        Math.min(3, rad * 0.25),
        X,
        Y,
        X + (X - cx) * 0.05,
        Y + (Y - horizon) * 0.05,
      );
    else oval('#fcffffa0', X, Y, rad * 1.9, rad * 0.15);
  }
  if (space) {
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
    const d = when(j) - t;
    if (d > 3.4) continue;
    const k = 1 / (1 + 1.08 * d),
      X = schedule[j] * 0.7 * D * (0.54 + 0.46 * k),
      Y = horizon + (657 - horizon) * k;
    const r = (0.44 * D + 12) * k;
    c.save();
    c.globalAlpha = clamp((3.4 - d) * 1.7);
    if (space) {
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
    } else {
      const y = Y + 3 * sin(4 * t);
      oval('#00468175', X, y + 0.36 * r, 0.7 * r, 0.14 * r);
      line('#fff6cd', 2, X - r * 0.55, y + 0.43 * r, X + r * 0.55, y + 0.43 * r);
      orb(X, y, r * 1.4, '#fff894ee');
      sprite(14, X, y, r * 1.47);
      sparkle(c, X + r * 0.22, y - 0.31 * r, r * 0.28, 'white');
    }
    c.restore();
  }
  const width = Math.min(W * 0.55, 251);
  c.save();
  c.translate(x, 706 + sin(t * 4) * 6);
  c.rotate(a.v * 0.14);
  if (space) {
    for (let i of [-1, 1]) {
      const q = width * (i * 0.216),
        len = width * (0.64 + 0.12 * sin(t * 28 + i));
      orb(q, width * 0.28, width * 0.3, '#49dcff');
      path('#84ecff9e', q - 0.067 * width, width * 0.13, q + 0.072 * width, width * 0.13, q, len);
      path('#ffffffcb', q - 0.04 * width, width * 0.16, q + 0.041 * width, width * 0.16, q, len * 0.83);
    }
  } else {
    for (let i = 0; i < 82; i++) {
      const p = (i / 82 + t * 1.33) % 1;
      const s = width * (0.23 + p * 0.32 + 0.06 * sin(23 * i));
      oval('#d0ffffbf', s * (i % 2 ? 1 : -1), width * (p * 0.91 - 0.24) + 11 * cos(i), width * 0.07 * p, 4);
    }
  }
  sprite(space ? 12 : 13, 0, 0, width);
  if (!space) {
    c.save();
    c.translate(0, width * 0.09);
    c.scale(width * 0.004, -width * 0.004);
    oval('#7e352f', 0, 4, 47, 28);
    oval('#8c3629', 0, 13, 43, 35);
    oval('#fc2546', 0, 19, 46, 36);
    oval('#d41c30', 0, 48, 29, 10);
    oval('#ff6670', 0, 27, 36, 24);
    oval('#be2336', 0, 28, 7, 6);
    c.restore();
  }
  c.restore();
}

function manor(a) {
  const t = a.t;
  view(backs[4], 10 * sin(t), 0, 0.012 * sin(t * 1.1), 1 + (0.24 * t) / 26);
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
    c.restore();
  }
  const match = framed(a);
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
    label(match ? 'Snap!' : a.flash ? 'Recharging' : 'Frame a ghost', 0, 635, 34, col);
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
    sprite(cups ? 3 : 5, 0, 0, size);
    c.restore();
  }
  if (cups) {
    const width = Math.min(W - 28, 281);
    const zone = teaZone(t),
      band = 0.16 * a.tolerance;
    box('#132752', -width - 9, 258, 2 * width + 18, 62, 28);
    box('#f7995f', -width, 269, 2 * width, 39, 18);
    box('#32df99', width * (2 * (zone - band) - 1), 269, 4 * band * width, 39, 10);
    const X = (2 * a.rpm - 1) * width;
    box('#142850', X - 10, 251, 20, 75, 10);
    box('#fffce3', X - 6, 254, 12, 69, 6);
    label(balanced(a) ? 'Perfect spin' : a.rpm < zone ? 'Hold to spin' : 'Let go', 0, 233, 34);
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
      const dt = when(a.step) - t;
      const x = px + (dt * (W + D * 0.58)) / 1.65 + drift(a) * 56;
      const y = 393 + 17 * sin(t * 3);
      orb(x, y, 95, '#fff7a2');
      sprite(11, x, y, 95);
      sparkle(c, x + 20, y - 22, 14 + 7 * sin(t * 6), 'white');
      if (dt < 0.64 && dt > 0.18 && !a.y) label('Jump!', px, 297, 36);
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
  else if (a.id === 1 || a.id === 2) sailing(a);
  else if (a.id === 4) manor(a);
  else roundabout(a);
  if (a.feedback) {
    const k = 1 - a.feedback / 0.6;
    c.globalAlpha = clamp(2 - 2 * k);
    const y = a.id === 3 ? 435 : 260;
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
    label(a.good ? '+1' : 'Miss', 0, y - k * 43, 45, a.good ? '#ffe55a' : '#ffeae6');
  }
  c.restore();
}

export function fireworks(ctx, t, w, h) {
  c = ctx;
  c.save();
  c.fillStyle = 'rgba(10,13,81,' + clamp(t * 0.65, 0, 0.68) + ')';
  c.fillRect(0, 0, w, h);
  c.globalCompositeOperation = 'lighter';
  for (let j = 0; j < 31; j++) {
    const age = t - j * 0.305;
    if (age < 0 || age > 2.55) continue;
    const x = w * (0.5 + 0.34 * sin(j * 7.3)),
      y = h * (0.28 + 0.14 * cos(j * 13.3));
    if (age < 0.5) {
      line('#ffe59bae', 3, x, y + (1 - age * 2) * 0.53 * h, x, y + (1 - age * 2) * 0.53 * h + 33);
      continue;
    }
    const p = (age - 0.5) / 2;
    const r = (1 - (1 - p) ** 3) * Math.min(w * 0.37, h * (0.21 + 0.058 * cos(j * 18)));
    const color = ['#ffb829', '#fa5080', '#25b5ff', '#82ff99'][j % 4];
    c.globalAlpha = 1 - p;
    orb(x, y, h * 0.16, color + '70');
    for (let i = 0; i < 74; i++) {
      const k = r * (0.7 + 0.28 * cos(i * 337)),
        a = (tau * i) / 74;
      const X = x + k * cos(a),
        Y = y + k * sin(a) + 120 * p * p;
      const len = (1 - p) * k * 0.4;
      line(color, 2.2, X, Y, X - len * cos(a), Y - len * sin(a));
      oval(color, X - 0.66 * len * cos(a), Y - 0.66 * len * sin(a) + 13 * p, 1.8);
      sparkle(c, X, Y, 6 + 4 * sin(i + 33 * t), '#fff4a7');
    }
  }
  c.restore();
}
