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
  const coat = warden ? '#582840' : nell ? '#23938e' : guard ? '#31668a' : fox ? '#26314a' : '#edb053';
  const shade = warden ? '#28192a' : nell ? '#154158' : guard ? '#183047' : fox ? '#141d33' : '#994d27';
  const scarf = warden ? '#f7ddd0' : nell ? '#ffdc80' : guard ? '#fff4ae' : fox ? '#ff3444' : '#34e8e1';
  const step = Math.sin(phase) * run,
    lift = Math.abs(step);
  g.save();
  g.translate(x, y);
  g.scale(dir * size, size);
  const hip = -60 - 3 * lift + 30 * duck + 8 * stumble;
  const leg = (side) => {
    const swing = side * step;
    const knee = [
      side * 6 + 23 * swing + leap * (side > 0 ? 30 : -10) + duck * 18,
      hip + 26 - 15 * Math.max(0, swing) - 18 * leap - 13 * duck,
    ];
    const foot = [
      side * 11 + 36 * swing - 12 * run + leap * (side > 0 ? 4 : -30) - 21 * duck,
      -5 - 24 * Math.max(0, -swing) - 19 * leap,
    ];
    stroke(g, ink, 15, 0, hip, ...knee, ...foot);
    stroke(g, side > 0 ? '#32415a' : '#202b3d', 9, 0, hip, ...knee, ...foot);
    stroke(g, '#10131f', 9, ...foot, foot[0] + 10, foot[1] + 1);
    stroke(g, '#9e7144', 2, foot[0] - 3, foot[1] + 4, foot[0] + 13, foot[1] + 4);
  };
  leg(-1);
  leg(1);
  g.translate(0, hip);
  g.rotate(0.16 * run + 0.14 * leap + 0.68 * duck + 0.52 * stumble - 0.19 * hang);
  function arm(side) {
    const swing = -step * side,
      extend = side > 0 ? reach : 0;
    const elbow = [
      side * 8 + swing * 17 + leap * side * 14 + extend * 14,
      -16 - 6 * lift - extend * 15 - hang * 40,
    ];
    const hand = [
      elbow[0] + (swing < -0.1 ? -12 : 15) + extend * 12,
      elbow[1] + 12 - 22 * Math.max(0, swing) - 20 * extend - hang * 32 - 23 * stumble,
    ];
    stroke(g, ink, 15, 0, -37, ...elbow, ...hand);
    stroke(g, side > 0 ? coat : shade, 11, 0, -37, ...elbow, ...hand);
    const cuff = [mix(elbow[0], hand[0], 0.7), mix(elbow[1], hand[1], 0.7)];
    stroke(g, shade, 9, ...cuff, ...hand);
    oval(g, '#38282c', ...hand, 6);
    oval(g, '#91604d', hand[0] + 2, hand[1] - 2, 2.3);
    if (side > 0) oval(g, gold, cuff[0], cuff[1] - 2, 1.5);
  }
  arm(-1);
  path(g, ink, -16, -46, 13, -48, 20, 12, -4, 15, -24 - 13 * run, 19, -15, -8);
  path(g, coat, -14, -44, 11, -45, 17, 10, -5, 13, -21 - 12 * run, 15, -12, -8);
  path(g, shade, -14, -44, 0, -40, -5, 10, -21 - 12 * run, 15, -12, -8);
  path(g, '#ffedbd', 6, -44, 14, -40, 8, -23, 1, -38);
  path(g, '#05172a55', -9, -39, 7, -23, 3, -14, -15, -37);
  path(g, shade, 12, -38, 15, -30, 9, -23);
  stroke(g, '#fff0bfaa', 1.1, 11, -37, 14, -28, 9, -22);
  for (const y of [-20, -13, 2]) oval(g, gold, 9, y, 1.5);
  stroke(g, '#321829aa', 1.3, -10, 7, 10, 6);
  stroke(g, '#412637', 5, -15, -4, 14, -5);
  box(g, gold, 5, -8, 6, 6, 1);
  g.save();
  g.translate(0, -61);
  if (look) g.scale(-1, 1);
  oval(g, '#2b1b23', 0, -1, 15, 19);
  path(g, '#b86c47', 2, -9, 13, -7, 18, 4, 14, 6, 12, 14, 1, 14, -6, 2);
  path(g, '#edab69', 10, -7, 13, -5, 18, 4, 12, 5);
  oval(g, '#ea9556', -4, 3, 3, 4);
  path(g, '#86412e', 1, 9, 9, 14, 1, 14, -3, 8);
  stroke(g, '#65322c', 1.3, 9, 9, 13, 9);
  oval(g, ink, 10, -1, 2, 2.7);
  stroke(g, '#352335', 2, 6, -5, 13, -4);
  if (look) stroke(g, '#fff6d6', 1.7, 6, 7, 10, 9, 13, 8);
  g.rotate(-0.075);
  if (nell) {
    oval(g, '#532a24', -12, 2, 12, 18);
    oval(g, '#532a24', -21, 12, 9, 11);
    oval(g, ink, -2, -15, 24, 11);
    oval(g, '#30baaa', -2, -16, 22, 9);
    oval(g, gold, 11, -15, 4);
  } else if (warden) {
    path(g, ink, -29, -9, -16, -14, -19, -44, 15, -44, 14, -14, 25, -9);
    box(g, '#86304d', -16, -23, 30, 8);
    stroke(g, gold, 2, -15, -16, 14, -16);
    stroke(g, '#d8bc92', 1.5, -16, -42, 12, -42, 12, -26);
    stroke(g, '#cc9758', 1.3, 11, 3, 7, 18, -3, 23);
    oval(g, gold, 9, -2, 7);
    oval(g, ink, 9, -2, 5);
    oval(g, '#fff4cd', 11, -4, 1.6);
    stroke(g, '#d2bcb5', 4, 6, 7, 16, 8, 21, 6);
  } else {
    path(g, ink, -26, -8, -15, -13, -12, -28, 11, -26, 16, -13, 26, -11, 28, -7, -25, -5);
    path(g, coat, -23, -9, -13, -12, -10, -26, 10, -24, 15, -12, 24, -9);
    path(g, shade, -23, -9, -13, -12, -10, -26, -3, -26, -4, -13, 9, -9);
    stroke(g, ink, 4, -13, -14, 13, -15);
    stroke(g, gold, 1.5, -10, -26, 9, -24, 13, -17);
  }
  g.restore();
  const wind = Math.sin(phase * 1.6) * 5;
  path(
    g,
    scarf,
    10,
    -51,
    12,
    -44,
    0,
    -41,
    -16,
    -47,
    -34,
    -45 + wind,
    -53 - 17 * run,
    -34 + wind,
    -48,
    -45 + wind,
    -60,
    -50 + wind,
    -32,
    -53 + wind,
    -12,
    -51,
  );
  path(
    g,
    '#121d3744',
    -49,
    -44 + wind,
    -29,
    -52 + wind,
    -8,
    -49,
    -17,
    -46,
    -36,
    -44 + wind,
    -53 - 17 * run,
    -34 + wind,
  );
  stroke(g, '#ffefd6aa', 1, -14, -51, 9, -50);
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
