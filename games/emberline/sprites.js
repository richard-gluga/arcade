import { sheet, box, dot, fade, line, glow, flare, gem, part, meter, TAU, vapor } from './art.js';
import { catalog } from './train.js';

const steel = '#7c99a8',
  black = '#060b11',
  ice = '#e2f6ff';
const hulls = [
  ['stock', 0, 79, 36],
  ['stock', 3, 66, 21],
  ['coaches', 0, 66, 30],
  ['coaches', 1, 66, 32],
  ['apparatus', 0, 66, 33],
  ['apparatus', 1, 66, 32],
  ['coaches', 2, 66, 30],
  ['apparatus', 2, 66, 32],
  ['coaches', 3, 66, 24],
];
export const deck = (kind) => [29, 20.8, 27, 27, 27, 24, 24, 27, 23][kind];
// World-space pivots are shared with the muzzle flashes, even as the camera pans.
export function mount(kind, rank, angle, kick = 0) {
  const slug = kind === 8;
  const length = (slug ? 49 : 39) + (rank - 1) * 1.7;
  const reach = length * 0.74 - kick * (slug ? 6 : 2.4);
  const x = slug ? -2 : 2,
    y = slug ? -33 : -27;
  return { x, y, angle, reach, length, tipX: x + Math.cos(angle) * reach, tipY: y + Math.sin(angle) * reach };
}
function cannon(g, c, m, charge) {
  const rail = c.type === 8;
  const { x, y, angle, reach, length } = m;
  g.save();
  g.translate(x, y);
  dot(g, 0, 0, 6.1, black);
  dot(g, 0, 0, 5.35, fade(g, -6, 4, '#e2f7ff', steel, '#131b22', '#50616d'));
  g.rotate(angle);
  if (angle < -Math.PI / 2) g.scale(1, -1);
  part(g, 'turrets', Number(rail), reach - length / 2, 0, length, rail ? 10.8 : 9.8);
  if (rail) {
    line(g, reach - length * 0.53, 0.53, reach - 0.8, 0.53, '#ff413e', 0.36);
    glow(g, reach - 12, 0, 17, '#ff282c70', 2.5);
    if (charge > 0) flare(g, reach, 0, 2 + charge * 8, '#ff3344');
  } else {
    line(g, reach - 7, -2.35, reach - 2, -2.35, '#eee3c3a1', 0.35);
  }
  dot(g, 0, 0, 3.65, black);
  dot(g, 0, 0, 3.15, fade(g, -3, 3, '#91a5ad', '#38454e', '#16242d'));
  dot(g, 0, 0, 1.82, black);
  dot(g, 0, 0, 1.05, catalog[c.type][5]);
  g.restore();
}
// Exposed wheel rims spin under each armoured skirt. The bogies stay level
// while the hull compresses on its suspension after a heavy discharge.
const axle = sheet(56, 56);
dot(axle, 28, 28, 28, black);
dot(axle, 28, 28, 24, fade(axle, 5, 50, '#597485', '#172731', '#8996a2'));
dot(axle, 28, 28, 20, '#050b11');
dot(axle, 28, 28, 12, '#3b4852');
dot(axle, 28, 28, 7, '#0b1119');
export function car(g, c, x, y, t, dist, model = 0, motion = {}) {
  const kind = c.type,
    rank = c.rank || 1,
    tint = catalog[kind][5];
  const [tex, slot, w, h] = hulls[kind],
    kick = motion.kick || 0;
  g.save();
  g.translate(x, y);
  if (c.hp === 0) g.globalAlpha *= 0.45;
  if (kind) {
    box(g, 29, -8, 10, 4, fade(g, -8, -4, '#c4d4da', '#324751', black));
    box(g, 33, -8.55, 2, 4.8, fade(g, -8.55, -3.75, '#efd19f', '#68483a', black), 0.6);
    line(g, 31, -6.7, 36.5, -6.7, '#d6effc80', 0.47);
  }
  for (const side of [-1, 1]) {
    for (const offset of [16, 24]) {
      const wx = side * offset,
        a = dist / 3.7;
      g.drawImage(axle.canvas, wx - 3.8, -7.6, 7.6, 7.6);
      dot(g, wx + 1.2 * Math.cos(a), -3.7 + 1.2 * Math.sin(a), 0.45, steel);
    }
    box(g, side * 20 - 8, -7, 16, 3.7, fade(g, -7, -3, black, '#3d4d58', black), 0.9);
  }
  const dx = kind ? 0 : 6;
  g.translate(0, 0.12 * Math.sin(dist * 0.33 + x * 0.03) + (kind === 8 ? 1.5 : 0.6) * kick);
  part(g, tex, kind ? slot : model, dx, -3.1 - h / 2, w, h);
  if (kind === 1 || kind === 8) {
    cannon(g, c, motion.gun || mount(kind, rank, kind === 1 ? -0.56 : -0.39), motion.charge || 0);
  }
  if (c.hp !== 0) {
    const pulse = 0.5 + Math.sin(t * 3 + x) * 0.5;
    if (!kind) {
      const lamp = ['#ff3425', '#24deff', '#ff992b'][model];
      glow(g, 22, -25, 12, lamp + '61', 6);
      glow(g, -27, -17, 10, lamp + '6f', 5);
      flare(g, model === 1 ? 38 : 36, model === 1 ? -10 : -14, 6, '#9cecff');
    } else if (kind === 4 || kind === 3) {
      const cx = kind === 4 ? 3 : 0,
        cy = kind === 4 ? -20 : -21;
      glow(g, cx, cy, 14 + pulse * 3, tint + '75');
      for (let j = 0; j < 3; j++) {
        const a = t * (kind === 3 ? 3 : 1.3) + (j * TAU) / 3;
        flare(g, cx + Math.cos(a) * 6.5, cy + Math.sin(a) * 6.5, 2.7, tint);
      }
    } else if (kind === 5) {
      glow(g, 4, -13, 13, '#65ffb85a', 6);
      const u = (t * 0.44) % 1;
      line(g, -7 + u * 20, -17, -7 + u * 20, -10, '#85ffb8bf', 0.55);
    } else if (kind === 7) {
      glow(g, -1, -25, 10 + pulse * 5, '#ff682c93', 6);
      for (let j = 0; j < 5; j++) {
        const u = (j * 0.2 + t * 0.42) % 1;
        vapor(g, -24 - u * 14, -34 - u * 13, 2 + u * 5, (1 - u) * 0.53, t + j);
      }
    } else if (kind === 2) {
      glow(g, 0, -16, 26, '#52f8ff4d', 7);
      for (const side of [-1, 1]) vapor(g, side * 18 - 4 * pulse, -28, 6, pulse * 0.26, t, true);
    } else if (kind === 6) {
      for (let j = 0; j < 4; j++) glow(g, -9 + 10.6 * j, -29, 2.4, '#ff391979');
    }
    if (kick) glow(g, 0, -22, 32, tint + '50');
    for (const k of [-1, 1]) {
      box(g, 25 * k - 1.5, -5, 3, 0.47, '#ff4536');
      glow(g, 25 * k, -4.8, 4, '#ff302c8a', 1.45);
    }
    glow(g, 0, -1.3, 28, '#66deff38', 1.45);
  }
  if (rank > 1) {
    box(g, -10, -8, 20, 3.8, black, 0.6);
    for (let j = 0; j < rank; j++) {
      const u = (j - (rank - 1) / 2) * 3.4;
      line(g, u - 0.6, -5, u + 0.6, -7.4, c.path === 1 ? ice : c.path === 2 ? '#ff7040' : tint, 2.1);
    }
  }
  g.restore();
}
export function preview(c, model) {
  const g = sheet(86, 65, 3);
  car(g, c, 39, 64, 0.05, 4.5, model);
  return g.canvas.toDataURL('image/webp', 0.94);
}
function leg(g, hip, angle, bend) {
  g.save();
  g.translate(hip * 1.3, -10);
  g.rotate(angle);
  g.lineCap = 'round';
  line(g, 0, 0, 0, 4.2, '#192433', 4.2);
  line(g, 1.45, 0, 1.45, 4.2, '#455663', 0.7);
  g.translate(0, 4.3);
  dot(g, 0, 0, 2.25, '#111920');
  line(g, -1.7, 0, 1.6, 0, '#758896', 0.75);
  g.rotate(bend);
  line(g, 0, 0, 0, 4.2, '#1b242c', 3.6);
  line(g, 1, 0.9, 1, 3.9, '#627584', 0.9);
  g.translate(0, 4.2);
  g.rotate(-angle - bend);
  g.translate(0, -4.2);
  box(g, -1.55, 3, 4.2, 2.6, fade(g, 3, 6, '#4a6270', '#1f2934', '#16121b'), 1.1);
  line(g, -1.25, 5.5, 2.6, 5.5, '#131f25', 0.6);
  g.restore();
}
export function engineer(g, x, y, t, walk, facing, task, scale = 1, trade = 0) {
  g.save();
  g.translate(x, y);
  g.scale(scale * facing, scale);
  const step = walk ? Math.sin(walk * 19) : 0.12;
  const active = task && task !== 'Boosting';
  const lift = walk ? 1.65 * step * step : 0;
  glow(g, 0, -16, 17, '#47d6ff38');
  glow(g, 0, 0.36, 8, '#060919eb', 1.3);
  g.translate(0, lift);
  leg(g, 1.3, -step * 0.84 - 0.05, walk ? 0.23 + 0.38 * Math.cos(walk * 19) : 0);
  leg(g, -1.3, step * 0.82 + 0.05, walk ? 0.24 - 0.38 * Math.cos(walk * 19) : 0);
  g.translate(0, -9 + (walk ? 0 : 0.16 * Math.sin(t * 4)));
  g.rotate(active ? 0.15 + 0.13 * Math.sin(t * 11) : walk ? 0.08 : 0);
  box(g, -3.2, -1.6, 7, 3.4, '#3f2a27', 1);
  part(g, 'engineers', trade, 0, -8, 13.8, 18);
  flare(g, 4.1, -14.6, 2.8, ['#66dfff', '#ff5030', '#b699ff', '#ffba37'][trade]);
  for (const d of [-1, 1]) {
    box(g, d * 4.1 - 1.1, -1.5, 2.3, 3.2, fade(g, -1.5, 1.7, '#987452', '#382924', '#0a0f18'), 0.45);
    line(g, d * 4.1 - 1, -0.35, d * 4.1 + 1, -0.35, '#aa9179', 0.46);
  }
  if (active) {
    const a = t * 13;
    line(g, -4, -4, 3, Math.cos(a) * 2, '#162835', 2.65);
    line(g, 2, -2, 6, 3 + Math.cos(a) * 2, '#d8dec3', 1.34);
    dot(g, 3, Math.cos(a) * 2, 1.6, '#995325');
    flare(g, 6, 4 + Math.cos(a) * 2, 5, task === 'Dousing' ? '#81efff' : '#ffad31');
  }
  g.restore();
}
export const foeWidth = (e, z) =>
  e.part ? 17 : e.type === 5 ? [84, 63, 82, 100][z] : [25, 23, 21, 34, 31][e.type];
const auras = [
  '#ff8c26',
  '#e64c2f',
  '#ff6219',
  '#e73a19',
  '#a469ff',
  '#ff2f24',
  '#69dfff',
  '#c47bff',
  '#ff5621',
];
export function enemy(g, e, x, y, t, z, marked = false) {
  const boss = e.type === 5,
    index = boss ? 5 + z : e.type;
  const tint = e.slow > 0 ? '#64eaff' : e.burn > 0 ? '#ff9432' : auras[index];
  const w = foeWidth(e, z),
    h = e.part ? w : w * [0.7, 0.6, 1.25, 0.66, 0.89, 0.75, 1.18, 0.9, 0.58][index];
  g.save();
  g.translate(x, y);
  if (e.part) {
    glow(g, 0, 0, 15, '#fff383bf');
    dot(g, 0, 0, 8, black);
    dot(g, 0, 0, 7.4, fade(g, -8, 8, ice, steel, ice));
    dot(g, 0, 0, 6.4, black);
    for (let j = 0; j < 3; j++) {
      box(g, -4.5, -3.5 + j * 3.2, 9, 1.6, tint);
    }
    flare(g, 0, -2, 5, tint);
  } else {
    glow(g, 0, 0, w * 0.8, '#0a0e1c90');
    if (e.phase === 2 || e.slow > 0 || e.burn > 0) glow(g, 0, 0, w * 0.86, tint + 'ac');
    g.save();
    if (index !== 8) {
      g.rotate(Math.sin(t * 2.4 + e.age * 1.65) * (boss ? 0.035 : 0.078));
      for (const d of [-1, 1]) {
        const u = w * 0.31 * d;
        glow(g, u, h * 0.28, w * 0.1, tint + '82', h * (0.31 + 0.06 * Math.sin(t * 29)));
      }
    }
    if (index === 7 || index === 4 || e.phase === 2) {
      for (let j = 0; j < 15; j++) {
        const a = t * 1.9 + j * 0.86;
        glow(
          g,
          Math.cos(a) * w * 0.48,
          Math.sin(a) * h * 0.41,
          w * (0.07 + 0.06 * Math.sin(a * 4)),
          tint + '95',
        );
      }
    }
    part(g, 'skyborne', index, 0, 0, w, h);
    if (index !== 6 && index !== 4)
      flare(
        g,
        index === 8 ? -w * 0.19 : 0,
        h * [0.015, 0.12, 0, 0.05, -0.1, -0.02, 0.13, 0.09, -0.01][index],
        w * (0.14 + 0.04 * Math.sin(t * 11)),
        tint,
      );
    if (e.flash > 0) glow(g, 0, 0, w * 0.72, '#ffe9bd99');
    g.restore();
  }
  // Amber and violet rings count down the last 1.5 seconds of a ranged attack.
  if (e.ranged && e.attack < 1.5 && e.hp > 0) {
    const arc = (color, thickness, amount) => {
      g.beginPath();
      g.arc(0, 0, w * 0.66, -Math.PI / 2, TAU * amount - Math.PI / 2);
      g.strokeStyle = color;
      g.lineWidth = thickness;
      g.stroke();
    };
    arc('#10152ac9', 2.1, 1);
    arc(e.type === 2 ? '#ffb142' : '#df9fff', 1.35, 1 - e.attack / 1.5);
  }
  if (marked || e.part) {
    g.save();
    g.rotate(t * (e.part ? 0.89 : -1.9));
    for (let i = 0; i < 4; i++) {
      g.rotate(Math.PI / 2);
      g.beginPath();
      g.arc(0, 0, w * 0.575, -0.42, 0.42);
      g.lineWidth = 1.85;
      g.strokeStyle = black;
      g.stroke();
      g.lineWidth = 1;
      g.strokeStyle = marked ? '#fffbd2' : '#ffd459';
      g.stroke();
    }
    g.restore();
  }
  if (e.hp < e.max || (boss && !e.part))
    meter(
      g,
      0,
      -h * 0.53 - 3 - (boss && !e.part && z === 1 && e.armoured ? 22 : 0),
      boss && !e.part ? w * 0.84 : w * 0.77,
      boss && !e.part ? 2 : 1.3,
      e.hp / e.max,
      e.part ? '#ffcf4b' : '#ff634e',
    );
  g.restore();
}

// The opposing train rides a slim cable bridge on the upper line.
export function freight(g, raid, t, dist, { ex, ey, w, magnify }) {
  const first = raid.racks[0];
  const rail = ey(first) + 16;
  g.save();
  box(g, 0, rail, w, 5, fade(g, rail, rail + 5, '#88b5c3', '#06121e', '#1e3442'));
  for (let x = -(dist % 42); x < w; x += 42) {
    line(g, x, rail + 4, x + 11, rail + 9, '#162634', 2);
    line(g, x + 11, rail + 9, x + 22, rail + 4, '#162634', 2);
    box(g, x + 4, rail + 1, 11, 1.2, '#fa4b23');
    line(g, x + 10, rail + 9, x + 52, rail + 9, '#071420', 1.1);
  }
  g.save();
  g.globalAlpha = 0.92;
  g.translate(ex(first) - 66, rail);
  g.scale(-0.9, 0.9);
  car(g, { type: 0, rank: 1, hp: 80 }, 0, 0, t, dist, 2);
  flare(g, 34, -11, 8, '#ff5237');
  g.restore();
  for (const e of raid.racks) {
    const x = ex(e);
    g.save();
    g.translate(x, rail);
    g.scale(-0.96, 0.96);
    if (e.hp) car(g, { type: 6, rank: 1, hp: 100 }, 0, 0, t, dist, 0);
    else part(g, 'stock', 3, 0, -11, 66, 21);
    if (!e.hp) {
      box(g, -30, -19, 60, 13, '#09141a84', 4);
      for (let i = 0; i < 4; i++) vapor(g, -11 + i * 4, -25 - ((t * 28 + i * 7) % 26), 14, 0.46, i + t);
    }
    g.restore();
  }
  g.restore();
}

export function rackTargets(g, raid, layout) {
  if (!raid.open) return;
  g.save();
  for (const e of raid.racks) {
    if (!e.hp) continue;
    const x = layout.ex(e),
      y = layout.ey(e),
      r = Math.min(24, 13 * layout.magnify);
    const tint = raid.left < 2 ? '#ff4c43' : '#ffad4a';
    dot(g, x, y, r, '#07101fbe');
    glow(g, x, y, r * 1.6, tint + '52');
    g.beginPath();
    g.arc(x, y, r - 1, -TAU / 4, -TAU / 4 + (TAU * raid.left) / raid.duration);
    g.lineWidth = r * 0.14;
    g.strokeStyle = tint;
    g.stroke();
    gem(g, x, y, r * 0.56, tint);
    gem(g, x, y, r * 0.36, '#331300');
    dot(g, x, y, r * 0.15, '#fff4c7');
  }
  g.restore();
}
