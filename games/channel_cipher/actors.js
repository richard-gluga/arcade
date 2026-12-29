// Articulated side-view figures. Coordinates are in scene units, anchored at the feet.
export const ink = '#111b2a',
  mint = '#72f8e3',
  gold = '#ffd784';
export const clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n));
export const smooth = (n) => clamp(n) ** 2 * (3 - 2 * clamp(n));
export const mix = (a, b, f) => a + (b - a) * f;
export function painter(field) {
  const canvas = document.createElement('canvas');
  field.append(canvas);
  const g = canvas.getContext('2d');
  let scale = 1,
    left = 0,
    top = 0;
  function frame(w, h, zoom = 1) {
    const width = field.clientWidth,
      height = field.clientHeight;
    const px = Math.min(devicePixelRatio, 2, 1920 / Math.max(1, width));
    if (canvas.width !== Math.round(width * px) || canvas.height !== Math.round(height * px)) {
      canvas.width = Math.round(width * px);
      canvas.height = Math.round(height * px);
    }
    g.resetTransform();
    g.clearRect(0, 0, canvas.width, canvas.height);
    scale = zoom * Math.min(width / w, height / h);
    left = width / 2 - (scale * w) / 2;
    top = height / 2 - (scale * h) / 2;
    g.setTransform(px * scale, 0, 0, px * scale, px * left, px * top);
    g.lineJoin = g.lineCap = 'round';
  }
  function point(e) {
    const r = canvas.getBoundingClientRect();
    // A camera punch can scale the entire stage while a pointer is down.
    const x = (e.clientX - r.left) * (canvas.clientWidth / r.width);
    const y = (e.clientY - r.top) * (canvas.clientHeight / r.height);
    return [(x - left) / scale, (y - top) / scale];
  }
  return { canvas, g, frame, point };
}
export function box(g, c, x, y, w, h, r = 0) {
  g.fillStyle = c;
  if (!r) return g.fillRect(x, y, w, h);
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
}
export function oval(g, c, x, y, rx, ry = rx) {
  g.fillStyle = c;
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  g.fill();
}
export function path(g, c, ...p) {
  g.fillStyle = c;
  g.beginPath();
  for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]);
  g.closePath();
  g.fill();
}
export function stroke(g, c, width, ...p) {
  g.strokeStyle = c;
  g.lineWidth = width;
  g.beginPath();
  for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]);
  g.stroke();
}
export function text(g, str, x, y, sz = 20, c = gold) {
  g.font = 'bold ' + sz + 'px Georgia,serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = c;
  g.fillText(str, x, y);
}
// Paint the same bevel on brasswork, theatre rails and coach trim.
export function enamel(g, y, h, colors) {
  const gradient = g.createLinearGradient(0, y, 0, y + h);
  colors.forEach((color, i) => gradient.addColorStop(i / (colors.length - 1), color));
  return gradient;
}
export function bolt(g, x, y, r = 4) {
  oval(g, '#120f1b', x, y + 1, r + 1);
  oval(g, '#c48848', x, y, r);
  oval(g, '#ffe1a0', x - 0.2 * r, y - 0.25 * r, 0.66 * r);
  stroke(g, '#643b33', Math.max(1, r * 0.34), x - 0.54 * r, y + 0.54 * r, x + 0.54 * r, y - 0.54 * r);
}
export function glow(g, x, y, r) {
  const grad = g.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, '#fff2ae9e');
  grad.addColorStop(0.36, '#ffbf5050');
  grad.addColorStop(1, '#ffac2b00');
  oval(g, grad, x, y, r);
}

// Fixed ink contours are shared by the live cast, portraits and photographic plates.
const plates = new Map();
export function cut(g, color, d, edge, width = 1.5) {
  if (!plates.has(d)) plates.set(d, new Path2D(d));
  const plate = plates.get(d);
  if (color) {
    g.fillStyle = color;
    g.fill(plate);
  }
  if (edge) {
    g.strokeStyle = edge;
    g.lineWidth = width;
    g.stroke(plate);
  }
}

const black = '#190f24',
  rim = '#fff0ab',
  auburn = '#702d36';
function profile(g, { warden, nell, fox, guard, phase, look, stumble, coat, shade, light }) {
  const hair = warden ? '#c5acaa' : nell ? '#8e3835' : fox ? '#241e3e' : '#452136';
  const skin = nell ? '#cb7045' : guard ? '#ab5a42' : '#fcac62';
  const shine = nell || guard ? '#ffb96c' : '#ffe4a0';
  const wink = phase > 0 && phase % 18.4 > 17.85;
  const arch = stumble ? -2 : 1;
  if (look) g.scale(-1, 1);
  if (nell) {
    g.save();
    g.translate(-12, 1);
    g.rotate(0.22 * Math.sin(phase * 0.8));
    cut(
      g,
      auburn,
      'M3 -7Q-15 -11 -16 2Q-18 8 -25 7Q-21 15 -14 12Q-18 26 -27 20C-22 37 -8 28 -5 21Q-7 28 -3 30Q4 17 3 -7',
      black,
      2,
    );
    cut(g, '#db6443', 'M-10 -5Q-12 10 -21 8Q-11 16 -10 -5M-12 18Q-16 27 -22 24Q-16 30 -12 18');
    g.restore();
  }
  cut(g, hair, 'M-10 12Q-21 8 -18 -8C-18 -26 10 -27 14 -11L10 4L0 16L-1 11L-10 16Z', black, 2);
  cut(
    g,
    skin,
    'M-6 -7L14 -10L15 -1L20 4L15 6Q16 14 10 15L0 14L-1 19L-10 15L-8 8Q-16 7 -13 1Q-11 -2 -6 1Z',
    black,
    1.8,
  );
  cut(g, '#87313a', 'M-8 7L0 6L11 14L1 14L0 18L-9 15M-11 5Q-13 0 -8 3L-8 6L-9 4');
  cut(g, shine, 'M3 1L14 -3L19 4L14 3L14 7L11 8L5 6L3 3 M10 13L14 11L13 13');
  cut(g, '#9c323968', 'M-6 -8L14 -9L15 -2L-1 2L-6 5');
  cut(g, hair, 'M-13 -8L6 -12Q4 -4 -3 -3L-4 5L-7 3L-7 0L-11 -2Z');
  if (fox) cut(g, '#0a142b', 'M-9 -7L18 -6L15 1L8 5L3 2Z', black, 1);
  if (!wink) {
    cut(g, '#fffcea', 'M5 0Q9 -5 14 -2Q14 3 9 2Z');
    oval(g, black, 11, -0.5, 2.45, 3.1);
    oval(g, '#fff', 11.7, -1.3, 0.85);
  } else stroke(g, black, 1.8, 6, 0, 10, 1, 14, 0);
  stroke(g, fox ? '#9492ae' : black, 2, 5, -5 - arch, 9, -5, 14, -4);
  if (stumble) oval(g, black, 12, 9, 2.2, 2.6);
  else if (look || fox || nell) cut(g, '#fff6c9', 'M6 7Q10 10 15 8Q13 14 6 7', auburn, 1);
  else stroke(g, '#762635', 1.35, 9, 10, 12, 9, 14, 9.6);
  if (nell) {
    oval(g, gold, -10, 7, 2);
    for (let i = 0; i < 3; i++) oval(g, auburn, 4 + i * 2, 4 + (i % 2), 0.67);
  }
  if (warden) {
    cut(g, null, 'M15 2Q16 21 -5 30', gold, 1);
    oval(g, black, 9, -1, 8);
    oval(g, gold, 9, -1, 7);
    oval(g, '#235c75', 9, -1, 5.6);
    cut(g, '#d9ffff', 'M5 0Q6 -6 12 -5L6 1M7 3L13 -4L14 -2L10 3');
    cut(g, '#fcedda', 'M12 5Q16 6 19 8Q24 9 25 5Q24 14 13 11Q6 15 0 9Q4 11 12 5Z', shade, 1);
  }
  g.rotate(-0.08 - 0.035 * Math.cos(phase));
  if (nell) {
    cut(g, shade, 'M-18 -6Q-31 -8 -25 -19C-21 -27 12 -32 19 -17Q24 -6 15 -7Z', black, 2);
    cut(g, light, 'M-23 -12Q-30 -24 3 -26Q18 -27 19 -15Q8 -21 -10 -12L-19 -9L-13 -16Z');
    cut(g, coat, 'M-7 -13Q11 -22 18 -15L13 -10Z');
    stroke(g, black, 3, -4, -26, -6, -30);
    bolt(g, 12, -14, 4);
  } else if (warden) {
    cut(g, '#22233c', 'M-21 -48Q-3 -52 19 -48L15 -10L-17 -10Z', black, 2.5);
    cut(g, '#59627f', 'M4 -48L13 -48L11 -23L6 -23 M-17 -46L-11 -47L-10 -32');
    cut(g, '#9a3553', 'M-17 -24Q-1 -21 16 -25L15 -13L-16 -13Z');
    stroke(g, rim, 1.7, -18, -47, 3, -49, 17, -47, 15, -25);
    stroke(g, gold, 2, -16, -16, 8, -16, 15, -18);
    cut(g, black, 'M-29 -15Q-16 -10 24 -15Q31 -8 14 -8L-14 -7Q-29 -7 -29 -15');
  } else if (guard) {
    cut(g, coat, 'M-17 -10L-20 -21L3 -29L21 -20L16 -12L28 -9L-2 -6Z', black, 2);
    stroke(g, black, 5, -15, -12, 15, -14, 25, -10);
    bolt(g, 9, -18, 4);
  } else {
    cut(g, coat, 'M-20 -10L-14 -28Q-10 -33 0 -29Q10 -31 13 -26L18 -9Z', black, 2.3);
    cut(g, shade, 'M-19 -12L-13 -28Q-12 -29 -3 -28L-7 -24L4 -21L-2 -11');
    cut(g, light, 'M0 -28Q11 -31 13 -24L15 -17L11 -19Q12 -23 5 -22L10 -26Z');
    cut(g, black, 'M-17 -19Q1 -15 15 -20L17 -12L-18 -10Z');
    cut(g, fox ? '#e52846' : '#9b3e2a', 'M-15 -16L-9 -17L-6 -13L-15 -13');
    cut(g, shade, 'M-31 -14Q-20 -10 0 -12Q25 -16 31 -9Q24 -5 2 -7C-11 -7 -30 1 -31 -14Z', black, 2);
    cut(g, light, 'M-29 -13Q-15 -9 9 -13Q23 -14 29 -10L12 -10Q-28 -5 -29 -13');
    stroke(g, fox ? '#f99b61' : rim, 1.35, -12, -28, -5, -29, 0, -28, 9, -29, 13, -25, 15, -20);
    if (!fox) bolt(g, -8, -16, 2.6);
  }
}
function segment(g, x, y, u, v, r, base, lit) {
  const angle = Math.atan2(v - y, u - x);
  const d = Math.hypot(v - y, u - x);
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  path(g, black, -2, -r, d + 3, -r * 0.8, d + 2, r, -1, r);
  path(g, base, -1, 2 - r, d, -r * 0.6, d, r - 2, 0, r - 1);
  path(g, lit, 0, -r + 1, d, -r * 0.6, d * 0.62, -r * 0.18, d * 0.7, -r * 0.36, d * 0.1, 0);
  oval(g, base, 0, 0, r - 1);
  g.restore();
}

export function actor(
  g,
  x,
  y,
  {
    size = 1,
    fox = false,
    look = false,
    dir = 1,
    phase = 0,
    run = 0,
    leap = 0,
    reach = 0,
    duck = 0,
    stumble = 0,
    hang = 0,
    guard = false,
    nell = false,
    warden = false,
  } = {},
) {
  const [coat, shade, light, scarf, fold] = warden
    ? ['#702441', '#331931', '#c75852', '#fff3d4', '#bf837d']
    : nell
      ? ['#23938e', '#154158', '#73f3c3', '#ffda52', '#ce5e29']
      : guard
        ? ['#31668a', '#183047', '#78b3da', '#fff4ae', '#ba664a']
        : fox
          ? ['#36405e', '#16182f', '#7b86a6', '#ff3342', '#970f36']
          : ['#ec8c32', '#863337', '#ffdb75', '#38f7ed', '#02669c'];
  const step = Math.sin(phase) * run * (1 - leap),
    lift = Math.abs(step),
    breath = Math.sin(phase * 0.21);
  g.save();
  g.translate(x, y);
  g.scale(dir * size, size);
  const hip = -59 - 4 * lift + 30 * duck + 8 * stumble + breath;
  for (const side of [-1, 1]) {
    const swing = side * step;
    const knee = [
      side * 6 + 22 * swing + leap * (side > 0 ? 30 : -10) + duck * 18,
      hip + 26 - 14 * Math.max(0, swing) - 18 * leap - 13 * duck,
    ];
    const foot = [
      side * 11 + 35 * swing - 12 * run + leap * (side > 0 ? 4 : -30) - 20 * duck,
      -6 - 24 * Math.max(0, -swing) - 19 * leap,
    ];
    const pant = side > 0 ? '#334460' : '#1b2542';
    segment(g, 0, hip, ...knee, 10, pant, '#596381');
    segment(g, ...knee, ...foot, 8, pant, '#424866');
    g.save();
    g.translate(...foot);
    g.rotate(0.81 * Math.max(0, -swing));
    cut(g, '#2b1a2a', 'M-6 -14H6L7 -5Q20 -3 17 4L6 5L1 3L-6 4Z', black, 2);
    cut(g, '#9a4a36', 'M-5 -12L5 -13L6 -6L3 -10L-5 -9 M6 -4L15 0L7 -1');
    stroke(g, '#ed994e', 1.4, -5, 4, 0, 4, 2, 2, 9, 4, 17, 3);
    g.restore();
  }
  g.translate(0, hip);
  g.rotate(0.23 * run + 0.14 * leap + 0.68 * duck + 0.52 * stumble - 0.19 * hang + 0.018 * breath);
  function arm(side) {
    const swing = -step * side,
      extend = side > 0 ? reach : 0;
    const elbow = [
      side * 8 + swing * 19 + leap * side * 14 + extend * 14,
      -16 - 6 * lift - extend * 15 - hang * 40,
    ];
    const hand = [
      elbow[0] + 14 + Math.min(0, swing) * 30 + extend * 13,
      elbow[1] + 10 - 22 * Math.max(0, swing) - 20 * extend - hang * 32 - 23 * stumble,
    ];
    const fabric = side > 0 ? coat : shade,
      trim = side > 0 ? light : coat;
    segment(g, -7, -36, ...elbow, 9, fabric, trim);
    segment(g, ...elbow, ...hand, 8, fabric, trim);
    const cuff = elbow.map((p, i) => mix(p, hand[i], 0.67));
    stroke(g, shade, 12, ...cuff, ...hand);
    stroke(g, black, 2, ...cuff, ...hand);
    oval(g, '#301a2b', ...hand, 7);
    stroke(g, '#a95a42', 3, hand[0] - 3, hand[1] - 3, hand[0] + 2, hand[1] - 5, hand[0] + 5, hand[1] - 2);
    if (side > 0) bolt(g, ...cuff, 2);
  }
  arm(-1);
  g.save();
  g.translate(-11, -6);
  g.rotate(run * 0.8 + leap * 0.29 + Math.cos(phase) * 0.07);
  cut(g, shade, 'M-3 -19L11 7L9 18L-19 29L-14 18L-23 20Z', black, 2);
  cut(g, coat, 'M-4 -10L-3 17L-14 24L-8 14L-19 18Z');
  stroke(g, light, 1, -16, 24, -5, 19);
  g.restore();
  cut(g, coat, 'M-16 -45Q-6 -54 13 -46L15 -28L13 -9L23 12Q0 20 -16 11L-12 -7L-20 -34Z', black, 2);
  cut(g, shade, 'M-19 -37L9 -14L-4 -8L6 -3L-4 2L-12 11L-11 -8');
  cut(g, light, 'M10 -44L15 -32L10 -25L8 -34L-3 -40L5 -26L1 -27L9 -19L-12 -33L-8 -43 M11 -9L21 11L13 12L8 1');
  cut(g, '#ffeed4', 'M0 -47L14 -44L8 -28Z');
  stroke(g, shade, 1.3, 8, -26, 8, 10, -6, 10);
  for (const h of [-22, -15, 3]) bolt(g, 11, h, 1.7);
  stroke(g, black, 6, -14, -5, 15, -6);
  box(g, gold, 6, -9, 7, 7, 1);
  box(g, shade, 8, -7, 4, 3);
  g.save();
  g.translate(0, -63 + breath);
  g.rotate(stumble * 0.21 - reach * 0.12 - 0.09 * leap);
  profile(g, { warden, nell, fox, guard, phase, look, stumble, coat, shade, light });
  g.restore();
  // Two silk tails bend behind the knot with a travelling wave along the hem.
  for (let layer = 0; layer < 2; layer++) {
    const wind = phase * 0.64 + layer * 2;
    g.save();
    g.translate(-10, -48);
    g.rotate((layer ? -0.36 : 0.13) + 0.1 * Math.sin(wind));
    g.scale(0.83 + run * 0.42 + layer * 0.16, 1);
    g.beginPath();
    g.moveTo(0, -4);
    const a = Math.cos(wind) * 12,
      b = Math.sin(wind) * 11;
    g.bezierCurveTo(-23, a, -29, b - 14, -58, b - 6);
    g.lineTo(-49, b);
    g.lineTo(-59, b + 6);
    g.bezierCurveTo(-31, b - 6, -21, a + 12, 0, 4);
    g.fillStyle = layer ? scarf : fold;
    g.strokeStyle = black;
    g.lineWidth = 2;
    g.stroke();
    g.fill();
    g.beginPath();
    g.moveTo(-4, -3);
    g.bezierCurveTo(-23, a, -29, b - 13, -55, b - 6);
    g.strokeStyle = layer ? '#fff7c9' : '#ffffff6b';
    g.lineWidth = 1;
    g.stroke();
    g.restore();
  }
  cut(g, fold, 'M-15 -55Q0 -49 14 -53L13 -43L4 -40L-15 -46Z', black, 1.5);
  cut(g, scarf, 'M-14 -54Q0 -49 14 -52L12 -48L4 -45L-14 -50');
  arm(1);
  g.restore();
}

// Launched fragments use gravity, restitution and angular momentum.
export function burst(list, x, y, colors, count = 15, power = 1) {
  for (let i = 0; i < count; i++)
    list.push({
      x,
      y,
      vx: (Math.random() - 0.42) * 360 * power,
      vy: -(90 + Math.random() * 255) * power,
      color: colors[i % colors.length],
      angle: i,
      turn: 12 * Math.random() - 6,
      life: 0.7 + Math.random() * 0.65,
      r: 3 + Math.random() * 5,
    });
}
export function fragments(g, list, dt, floor) {
  for (let i = list.length - 1; i >= 0; i--) {
    const p = list[i];
    p.life -= dt;
    if (p.life <= 0) {
      list.splice(i, 1);
      continue;
    }
    p.vy += 700 * dt;
    p.x += dt * p.vx;
    p.y += dt * p.vy;
    p.angle += p.turn * dt;
    if (p.y > floor) {
      p.y = floor;
      p.vy = -p.vy * 0.36;
      p.vx *= 0.67;
      p.turn *= 0.6;
    }
    g.save();
    g.translate(p.x, p.y);
    g.rotate(p.angle);
    g.globalAlpha *= clamp(p.life * 3);
    box(g, p.color, -p.r, -p.r / 2, p.r * 2, p.r, 1);
    g.restore();
  }
}
