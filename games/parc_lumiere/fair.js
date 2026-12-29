import { clamp, sparkle } from './park.js';
import {
  current,
  roundProgress,
  hats,
  lane,
  playingPattern,
  litNote,
  revealAt,
  stormLane,
  cloudY,
  duckReady,
  stage,
} from './festival.js';
const atlas = new Image(),
  rooms = new Image(),
  dreams = new Image();
export const [mirror, aurora, towerRoom] = Array.from({ length: 3 }, () =>
  document.createElement('canvas'),
);
dreams.onload = () => {
  for (const [i, canvas] of [mirror, aurora, towerRoom].entries()) {
    const w = dreams.naturalWidth / 2,
      h = dreams.naturalHeight / 2;
    canvas.width = w - 6;
    canvas.height = h - 6;
    canvas.getContext('2d').drawImage(dreams, -w * (i % 2) - 3, -h * Math.floor(i / 2) - 3);
  }
};
dreams.src = 'art/dreams.webp';
export const sky = new Image();
atlas.src = 'art/fete.webp';
rooms.src = 'art/venues.webp';
sky.src = 'art/sky.webp';
const { sin, cos, PI } = Math;
export const token = (i) =>
  '<i class="fete" aria-hidden="true" style="background-position:' +
  ((i % 4) * 100) / 3 +
  '% ' +
  (Math.floor(i / 4) * 100) / 3 +
  '%"></i>';
export function art(c, i, x, y, size, angle = 0) {
  if (!atlas.naturalWidth) return;
  const w = atlas.naturalWidth / 4,
    h = atlas.naturalHeight / 4;
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.drawImage(
    atlas,
    (i % 4) * w + 3,
    Math.floor(i / 4) * h + 3,
    w - 6,
    h - 6,
    -size / 2,
    -size / 2,
    size,
    size,
  );
  c.restore();
}
function panel(c, img, W, index = -1, pan = 0) {
  if (!img.width) return;
  const cw = img.width / (index === -1 ? 1 : 2),
    ch = img.height / (index === -1 ? 1 : 2);
  const k = Math.max((2.02 * W) / cw, 905 / ch);
  const w = cw * k,
    h = ch * k;
  const n = Math.max(0, index);
  c.drawImage(
    img,
    (n % 2) * cw + 3,
    Math.floor(n / 2) * ch + 3,
    cw - 6,
    ch - 6,
    -w / 2 + (w / 2 - W) * pan,
    450 - h / 2,
    w,
    h,
  );
}
function oval(c, x, y, r, h, fill) {
  c.beginPath();
  c.ellipse(x, y, r, h, 0, 0, PI * 2);
  c.fillStyle = fill;
  c.fill();
}
function rect(c, x, y, w, h, fill, r = 6) {
  c.fillStyle = fill;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}
function words(c, text, x, y, size, color = '#fff7ce') {
  c.font = '600 ' + size + 'px Fredoka, sans-serif';
  c.textAlign = 'center';
  c.lineWidth = 8;
  c.lineJoin = 'round';
  c.strokeStyle = '#231f49';
  c.strokeText(text, x, y);
  c.fillStyle = color;
  c.fillText(text, x, y);
}
function aim(c, x, y, r, lit = false) {
  c.save();
  c.translate(x, y);
  c.strokeStyle = '#142343';
  c.lineWidth = 13;
  c.beginPath();
  c.arc(0, 0, r, 0, 2 * PI);
  for (let i = 0; i < 4; i++) {
    c.rotate(PI / 2);
    c.moveTo(0, 0.82 * r);
    c.lineTo(0, r * 1.16);
  }
  c.stroke();
  c.strokeStyle = lit ? '#65ffc7' : '#fff9cd';
  c.lineWidth = 6;
  c.stroke();
  c.restore();
}
function gallery(c, g, W, R) {
  const t = g.elapsed,
    s = current(g),
    size = Math.min(198, R * 0.51);
  panel(c, rooms, W, 0);
  for (let j = 0; j < 3; j++) {
    const x = lane(j) * R,
      y = 472 + 12 * sin(t * 3 + j);
    const hit = g.flash && g.cursor === j;
    const lift = hit ? 1 - g.flash / 0.72 : 0;
    oval(c, x, 586, size * 0.49, 13, '#29235880');
    art(
      c,
      s.slot === j ? 4 : 5,
      x,
      y + lift * 135 + clamp(1 - g.t / 0.23) * 185,
      size,
      hit ? lift * 2 : sin(t * 4 + j) * 0.055,
    );
  }
  for (let j = 0; j < 3; j++) {
    c.beginPath();
    c.moveTo(-W, 670);
    for (let x = -W; x <= W + 4; x += 4)
      c.lineTo(x, 550 + j * 35 + 11 * sin(x * 0.035 + sin(t) * (j + 1) * 2));
    c.lineTo(W + 4, 670);
    c.closePath();
    c.fillStyle = ['#1a7fbc', '#2accc8', '#0d69a4'][j];
    c.fill();
    c.lineWidth = 6;
    c.strokeStyle = '#f1fcff';
    c.stroke();
  }
  for (let j = 0; j < 40; j++) {
    const f = (j * 0.227 + t * 0.6) % 1;
    oval(c, W * sin(j * 13) + 32 * f, 585 + ((j * 7) % 74), 11 * sin(f * PI), 1.8, '#fff9d3ba');
  }
  if (g.flash) {
    const f = 1 - g.flash / 0.72;
    for (let j = 0; j < 19; j++)
      oval(
        c,
        lane(g.cursor) * R + 133 * f * sin(7 * j),
        552 - 134 * f * (1 + sin(20 * j)) + 238 * f * f,
        6 * (1 - f),
        12 * (1 - f),
        '#c9fffe',
      );
  }
  if (!g.flash) aim(c, lane(g.cursor) * R, 471, size * 0.62, duckReady(g) && s.slot === g.cursor);
  rect(c, -R * 0.8, 682, 1.6 * R, 29, '#592948', 14);
  rect(c, -R * 0.8 + 4, 686, Math.max(0, (R * 1.6 - 8) * (1 - roundProgress(g))), 21, '#ffce57', 10);
}
export const field = (w) => Math.min(545, w * 0.86);
export function renderGame(c, g, w, h) {
  const W = (w * 450) / h,
    R = field(W);
  c.save();
  c.translate(w * 0.5, 0);
  c.scale(h / 900, h / 900);
  c.fillStyle = '#152751';
  c.fillRect(-W, 0, W * 2, 900);
  [gallery, toss, theatre, parade, flight, tower][g.id](c, g, W, R);
  if (g.hazard && g.flash) {
    const x = g.id === 3 ? g.x * R : -W * 0.49,
      y = g.id === 3 ? 689 : g.y * 900;
    c.globalAlpha = clamp(g.flash * 2.2);
    for (let i = 0; i < 30; i++) {
      const dy = (g.flash * 500 + i * 23) % 130;
      rect(c, x + sin(i * 52) * Math.min(108, R * 0.31), y - dy, 4, 16, '#aff1ff');
    }
    art(c, 10, x, y - 104, Math.min(144, R * 0.52));
    c.globalAlpha = 1;
  }
  const m = stage(g);
  words(
    c,
    m,
    0,
    228,
    Math.min(42, (W * 3) / (m.length + 1)),
    g.flash && g.correct ? '#83ffbe' : '#fff6cc',
  );
  if (g.flash && g.correct) {
    const f = 1 - g.flash / 0.72;
    for (let i = 0; i < 25; i++)
      sparkle(
        c,
        cos(i * 7) * R * f,
        455 + sin(i * 7) * f * 240 + f * f * 90,
        22 * (1 - f),
        i % 2 ? '#ffdf69' : 'white',
      );
  }
  c.restore();
}
function toss(c, g, W, R) {
  panel(c, rooms, W, 0);
  const t = g.elapsed,
    s = current(g),
    x = R * (s.peg * 1.6 - 0.8);
  const r = Math.min(76, R * 0.185),
    y = 516;
  rect(c, -R, 559, 2 * R, 73, '#81403a', 13);
  rect(c, -R - 6, 553, 2 * R + 12, 16, '#ffa134', 7);
  for (let i = 0; i < 14; i++)
    oval(c, (i / 7 - 13 / 14) * R, 597, 8, 8, sin(t * 4 + i) > 0.1 ? '#ffed9c' : '#e18735');
  for (let j = 0; j < 5; j++) {
    const p = (j - 2) * R * 0.44;
    c.globalAlpha = 0.45;
    if (Math.abs(x - p) > r * 2.3) art(c, 11, p, 502, 98);
    c.globalAlpha = 1;
  }
  oval(c, x, 539, r * 1.07, 19, '#472139');
  rect(c, x - 15, 375, 30, 154, '#92363b', 8);
  rect(c, x - 9, 377, 9, 145, '#ffe084');
  art(c, 15, x, 356, 1.67 * r, sin(t * 3) * 0.05);
  const target = R * (g.power * 1.6 - 0.8),
    p = clamp(g.flight / 0.72);
  const inZone = Math.abs(g.power - s.peg) < 0.105;
  const loop = (cx, cy, rad, col, width) => {
    c.strokeStyle = col;
    c.lineWidth = width;
    c.beginPath();
    c.ellipse(cx, cy, rad, rad * 0.29, 0, 0, PI * 2);
    c.stroke();
  };
  loop(target, y, r, '#232449a6', 16);
  loop(target, y, r, inZone ? '#62ffc7' : '#fff9d1', 8);
  if (!g.flight) {
    for (let i = 1; i < 15; i++) {
      const u = i / 15;
      oval(c, target * u, 714 - 198 * u - 295 * sin(PI * u), 3, 3, '#ffe65d');
    }
  }
  const ringX = target * p,
    ringY = 714 - 198 * p - 295 * sin(PI * p);
  loop(ringX, ringY, r * 1.22, '#693032', 21);
  loop(ringX, ringY, r * 1.22, '#ffb831', 15);
  loop(ringX, ringY - 4, r * 1.22, '#fffa95', 5);
}
function theatre(c, g, W, R) {
  panel(c, rooms, W, 1);
  const t = g.t,
    step = current(g),
    ready = t >= revealAt(g);
  const size = Math.min(244, R * 0.56);
  for (let i = 0; i < 25; i++) {
    const u = (g.elapsed * 0.32 + i * 0.123) % 1;
    sparkle(c, W * 0.8 * sin(i * 25.6), 625 - u * 370, 7 * sin(u * PI), '#ffe393');
  }
  for (const { x, n, lift } of hats(g).sort((a, b) => b.lift - a.lift)) {
    const X = x * R,
      y = 581 - lift * 135;
    const active = n === step.slot;
    const bunny = active && (t < 1.52 || g.flash);
    oval(c, X, 683, size * 0.47, 23, '#18082391');
    if (bunny) {
      const u = g.flash ? clamp((0.72 - g.flash) * 5) : clamp((1.52 - t) * 3);
      c.save();
      c.beginPath();
      c.rect(-W, 0, 2 * W, 540);
      c.clip();
      art(c, 6, X, y - u * size * 0.76, size * 0.93, sin(t * 4) * 0.1);
      c.restore();
    }
    art(c, 7, X, y, size, lift * 0.22);
  }
  if (ready && !g.flash) aim(c, lane(g.cursor) * R, 574, size * 0.6);
  if (!ready && t < 1.55) art(c, 0, R * 0.44, 326, Math.min(190, R * 0.4), -0.14);
}
function parade(c, g, W, R) {
  const t = g.elapsed,
    f = roundProgress(g),
    step = current(g);
  panel(c, sky, W, -1, sin(t * 0.12));
  c.fillStyle = '#50185440';
  c.fillRect(-W, 0, 2 * W, 900);
  const bg = c.createLinearGradient(0, 526, 0, 900);
  bg.addColorStop(0, '#e07854');
  bg.addColorStop(1, '#ffc593');
  rect(c, -W, 533, W * 2, 380, bg, 0);
  for (let i = 0; i < 8; i++) rect(c, -W, 554 + i * i * 5, W * 2, 4, '#5e243057');
  rect(c, -W, 626, W * 2, 72, '#902342');
  rect(c, -W, 628, W * 2, 9, '#ffce67');
  for (let i = 0; i < 6; i++) {
    const u = (i / 6 + t * 0.058) % 1,
      x = (u * 2 - 1) * (W + 145),
      sz = i % 3 === 0 ? 262 : 185;
    oval(c, x, 583, sz * 0.41, 17, '#3d1c3977');
    art(c, [2, 1, 3, 2, 0, 1][i], x, 583 - sz * 0.45 + 5 * sin(i + t * 9), sz, 0.046 * sin(i + t * 7));
  }
  for (let i = 0; i < 72; i++) {
    const y = 130 + ((t * 123 + i * 53) % 515),
      x = W * sin(i * 12.32) + 17 * cos(t * 5 + i);
    rect(c, x, y, 4 + 3 * sin(t * 6 + i), 10, ['#fff9ac', '#ff66b0', '#77fff5'][i % 3], 2);
  }
  const size = Math.min(R * 0.32, 130);
  if (!g.flash) {
    for (const [x, id] of [
      [stormLane(g), 10],
      [step.x, 14],
    ]) {
      const u = clamp(f);
      const X = R * x * (0.5 + 0.5 * u),
        Y = 410 + 310 * u - 211 * sin(PI * u);
      oval(c, R * x, 739, size * 0.35, 9, '#4a23489c');
      art(c, id, X, Y, size, sin(4 * f + id) * 0.32);
    }
  }
  const bx = g.x * R,
    bw = 0.25 * R;
  oval(c, bx, 779, bw, 12, '#33144466');
  rect(c, bx - bw, 713, bw * 2, 62, '#993c2c', 17);
  rect(c, bx - bw + 6, 724, bw * 2 - 12, 38, '#e89a4c', 12);
  for (let j = 0; j < 8; j++) rect(c, bx - bw + (bw * (j + 0.5)) / 4, 724, 6, 38, '#bd6334');
  rect(c, bx - bw - 5, 703, bw * 2 + 10, 17, '#fff0a3', 8);
  if (g.correct && g.flash) art(c, 14, bx, 684, size);
}
function flight(c, g, W, R) {
  const f = clamp(roundProgress(g)),
    x = -W * 0.49,
    t = g.elapsed;
  panel(c, sky, W, -1, cos(t * 0.075));
  for (let i = 0; i < 32; i++) {
    const z = (i * 0.171 + t * 0.062) % 1;
    const y = 255 + 110 * sin(i * 41);
    sparkle(c, (1 - z * 2) * W, y, 3 + 2 * sin(t * 3 + i), '#fffabb');
  }
  for (let j = 0; j < 4; j++) {
    const u = (j * 0.25 + t * 0.025) % 1;
    art(c, 8, W * 1.24 * (1 - 2 * u), 480 + cos(t * 0.5 + 3 * j) * 85, 54 + 17 * sin(j), 0.1);
  }
  const y = g.y * 900,
    sz = Math.min(W * 0.4, 182);
  if (!g.flash) {
    const X = x + (W * 1.16 - x) * (1 - f);
    const ly = current(g).y * 900;
    for (let i = 0; i < 15; i++) oval(c, x + ((X - x) * i) / 15, ly, 2.7, 2.7, '#ffefa2');
    art(c, 10, X, cloudY(g) * 900, sz * 0.8);
    art(c, 9, X, ly, sz * 0.74, sin(t * 4) * 0.1);
    sparkle(c, X + 18, ly - 19, 10 + 6 * sin(12 * t), '#ffffb5');
  }
  if (g.held) {
    for (let i = 0; i < 10; i++) {
      const z = (i * 0.13 + t * 2) % 1;
      sparkle(c, x - sz * 0.45 * z, y + sz * (0.27 + z * 0.66), 9 * (1 - z), '#ffe37b');
    }
  }
  art(c, 8, x, y, sz, -0.21 * g.v + 0.04 * sin(t * 2));
  for (let j = 0; j < 12; j++) {
    const u = (t * 0.095 + j * 0.083) % 1;
    oval(c, W * 1.45 * (1 - 2 * u), 887 + 82 * sin(j), 156, 48, '#ffcdbd66');
  }
}
function tower(c, g, W, R) {
  const t = g.elapsed,
    level = current(g),
    lit = litNote(g);
  panel(c, towerRoom, W, -1, 0.42);
  c.fillStyle = '#0e104889';
  c.fillRect(-W, 0, W * 2, 900);
  for (let j = 0; j < 68; j++)
    sparkle(c, sin(73 * j) * W, 340 + sin(671 * j) * 330, 4 + 3 * sin(t * 3 + j), '#fff7c7');
  const r = Math.min(R * 0.23, 106);
  oval(c, 0, 360, r + 17, r + 17, '#431d49');
  oval(c, 0, 360, r + 9, r + 9, '#fcbb47');
  art(c, 13, 0, 354, r * 2.8, 0.048 * sin(t * 2));
  for (let i = 0; i < 3; i++) {
    const x = lane(i) * R,
      y = 602 + 5 * sin(t * 2 + i),
      sz = Math.min(176, R * 0.44),
      color = ['#344aaa', '#913c81', '#186871'][i];
    oval(c, x, y, sz * 0.57, sz * 0.57, '#fbb758');
    oval(c, x, y, sz * 0.52, sz * 0.52, lit === i ? '#fffc9f' : color);
    art(c, [12, 9, 11][i], x, y, sz * (lit === i ? 1.24 : 0.76), lit === i ? 0.18 * sin(28 * t) : 0);
    if (lit === i)
      for (let k = 0; k < 10; k++)
        sparkle(c, x + cos(k * 2.51) * sz * 0.7, y + sin(k * 2.51) * sz * 0.7, 12, '#fff492');
    if (!playingPattern(g) && g.cursor === i && !g.flash) aim(c, x, y, sz * 0.68);
  }
  for (let j = 0; j < level.pattern.length; j++)
    oval(c, (j - (level.pattern.length - 1) / 2) * 31, 762, 10, 10, j < g.notes ? '#71ff94' : '#fff0cf');
}
