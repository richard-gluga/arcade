export const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
export const rides = [
  {
    name: 'Canyon Express',
    color: '#ea7731',
    sign: [329, 313],
    gate: [468, 346],
    area: [60, 75, 532, 302],
    cost: 28,
    spin: 24,
    nerve: 55,
    kind: 'Mine train',
    how: 'Lean into the turns. Hold the matching arrow until the circle fills. Duck under beams. Use the brake for seven seconds of slow motion.',
  },
  {
    name: 'Star Voyage',
    color: '#3974df',
    sign: [1295, 309],
    gate: [1126, 353],
    area: [1100, 48, 1508, 309],
    cost: 32,
    spin: 33,
    nerve: 65,
    kind: 'Space flight',
    how: 'Steer through the rings. Match the star with your rocket’s nose and watch for drifting rings.',
  },
  {
    name: 'Pirate Cove',
    color: '#009eae',
    sign: [236, 518],
    gate: [496, 498],
    area: [35, 311, 420, 505],
    cost: 18,
    spin: 12,
    nerve: 35,
    kind: 'River boats',
    how: 'Fire the deck cannon as the moving sight crosses the chest. You get one shot per chest.',
  },
  {
    name: 'Tea Twirl',
    color: '#ec659f',
    sign: [1340, 521],
    gate: [1096, 498],
    area: [1160, 328, 1550, 530],
    cost: 16,
    spin: 37,
    nerve: 20,
    kind: 'Spinning cups',
    how: 'Hold to spin faster, release to slow down. Fill the meter in green. Spin past the gold mark for bonus tickets and extra dizziness.',
  },
  {
    name: 'Moonlit Manor',
    color: '#9255c6',
    sign: [360, 775],
    gate: [455, 828],
    area: [160, 535, 486, 785],
    cost: 22,
    spin: 8,
    nerve: 50,
    kind: 'Ghost train',
    how: 'Snap ghosts in the green frame. Skip bats. Catch a key ghost to open the hidden gallery.',
  },
  {
    name: 'Carousel',
    color: '#e94757',
    sign: [1260, 778],
    gate: [1035, 752],
    area: [1115, 533, 1480, 780],
    cost: 10,
    spin: 6,
    nerve: 10,
    kind: 'Flying horses',
    how: 'Jump when the cue turns green. Tap for low stars and hold for high ones.',
  },
];
export const count = (s) => s.best.filter(Boolean).length;
export const icon = (i) => '<i aria-hidden="true" class="art a' + i + '"></i>';
export const symbol = (name) => '<svg aria-hidden="true"><use href="#' + name + '"/></svg>';
export const medal = (i) =>
  '<span class="medal" style="--accent:' + rides[i].color + '">' + icon(i) + '</span>';

export const plaza = [795, 605];

export function visitor(c, x, y, t, moving, face, guest = -1, gold = false, joy = false) {
  const stride = moving ? Math.sin(t * 22) : 0;
  const bob = moving ? Math.abs(stride) * 5 : Math.sin(t * 3) * 1.3;
  c.save();
  c.translate(x, y);
  c.scale(face, 1);
  function oval(x, y, rx, ry, col, edge = '') {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (edge) {
      c.lineWidth = 2.8;
      c.strokeStyle = edge;
      c.stroke();
    }
    c.fillStyle = col;
    c.fill();
  }
  function stroke(ax, ay, bx, by, color, weight) {
    c.beginPath();
    c.moveTo(ax, ay);
    c.lineTo(bx, by);
    c.strokeStyle = color;
    c.lineWidth = weight;
    c.lineCap = 'round';
    c.stroke();
  }
  const dark = gold ? '#742d10' : '#512039';
  oval(5, 0, 30, 9, '#5c2b3866');
  if (!moving) {
    c.strokeStyle = '#fffecc';
    c.lineWidth = 3;
    c.beginPath();
    c.ellipse(0, 0, 33 + Math.sin(t * 4) * 2, 11, 0, 0, Math.PI * 2);
    c.stroke();
  }
  c.translate(0, -bob);
  if (guest < 0) {
    const bx = -34 - 9 * Math.sin(t * 2) - (moving ? 13 : 0),
      by = -94 + Math.sin(t * 3) * 4;
    stroke(-17, -26, bx, by, '#68284b', 1.6);
    const g = c.createRadialGradient(bx - 7, by - 7, 1, bx, by, 21);
    g.addColorStop(0, '#ff9296');
    g.addColorStop(0.47, '#fc2545');
    g.addColorStop(1, '#b30b39');
    oval(bx, by + 21, 3, 2, '#f00935');
    oval(bx, by, 16, 20, g, '#fff3d7');
    oval(bx - 7, by - 8, 3, 5, '#fff8df');
  }
  const shirt =
    guest < 0 ? (gold ? '#f2951a' : '#ffb929') : ['#3da2cb', '#cd538c', '#8cbc49', '#785ba7'][guest % 4];
  for (let side of [-1, 1]) {
    const dx = (7 + stride * 7) * side,
      dy = -6 - Math.max(0, side * stride * 9);
    stroke(6 * side, -16, dx, dy, '#254387', 10);
    oval(dx, dy, 6.3, 4.6, '#773e39', '#331d3d');
    oval(dx, dy - 1, 4.6, 2.9, '#fff6da');
    stroke(11 * side, -32, 18 * side, (joy ? -51 : -25) + stride * side * 5, '#bb5117', 8);
    oval(18 * side, (joy ? -51 : -25) + stride * side * 5, 4, 4.6, '#ffc190', dark);
  }
  oval(0, -26, 14, 15, shirt, dark);
  oval(1, -23, 9, 10, '#ffda43');
  oval(-1, -37, 15, 4, '#d5333e');
  oval(0, -51, 21, 18, '#542637', dark);
  oval(2, -49, 17, 14, '#ffbd87');
  oval(2, -53, 17, 15, '#ffdaa3');
  for (let i of [-1, 1]) {
    oval(i * 8 + 3, -49, 2.4, 3.7, '#30263c');
    oval(i * 8 + 2.5, -51, 1, 1.2, 'white');
    oval(i * 11 + 2, -44, 3.2, 1.7, '#f29772');
  }
  c.beginPath();
  c.arc(3, -45, 3, 0.15, Math.PI - 0.15);
  c.lineWidth = 1.45;
  c.strokeStyle = '#5b2435';
  c.stroke();
  if (guest >= 0) {
    oval(-1, -64, 21, 12, guest % 3 ? '#7e4333' : '#ebb25a', dark);
    c.restore();
    return;
  }
  if (gold) {
    oval(1, -64, 24, 10, '#ff9f17', dark);
    oval(1, -69, 21, 10, '#ffe15a');
    oval(1, -69, 9, 7, '#fff7b0');
    return c.restore();
  }
  oval(-1, -65, 22, 13, '#c80939', dark);
  oval(-3, -68, 20, 10, '#fa2443');
  oval(-7, -72, 11, 4, '#ff634e');
  oval(8, -60, 18, 4, '#fe3636', '#921237');
  oval(1, -67, 4.5, 4.5, '#ffffdb');
  c.restore();
}

export function sparkle(c, x, y, size, color) {
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(x, y - size);
  for (const [a, b] of [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
  ])
    c.quadraticCurveTo(x, y, x + a * size, y + b * size);
  c.fill();
}

export function animatePark(c, time) {
  for (let j = 0; j < 48; j++) {
    const f = (time * 1.5 + j * 0.27) % 1;
    const side = j % 2 ? 1 : -1;
    c.fillStyle = 'rgba(250,255,255,' + 0.56 * Math.sin(f * Math.PI) + ')';
    c.fillRect(799 + side * (131 + ((j * 7) % 32) + f * 8), (side > 0 ? 331 : 358) + f * 70, 2, 9);
  }
  for (const [x, y, w, h] of [
    [350, 482, 65, 55],
    [660, 452, 86, 32],
    [975, 422, 114, 35],
    [804, 243, 180, 175],
    [1300, 650, 174, 67],
    [1370, 436, 134, 51],
  ]) {
    for (let j = 0; j < 14; j++) {
      const phase = Math.sin(time * 3.8 + 2.7 * j + x);
      if (phase > 0.55)
        sparkle(c, x + w * Math.sin(j * 77), y + h * Math.cos(j * 9.3), (phase - 0.55) * 17, '#ffffd6');
    }
  }
  for (let j = 0; j < 8; j++) {
    const f = (time * 0.41 + j / 8) % 1;
    c.fillStyle = 'rgba(255,249,227,' + 0.65 * (1 - f) + ')';
    c.beginPath();
    c.arc(396 - 81 * f, 212 - 39 * f + Math.sin(j * 3) * 3, 6 + 10 * f, 0, Math.PI * 2);
    c.fill();
  }
  for (let i = 0; i < 6; i++) {
    const x = ((time * 39 + 68 * i + Math.cos(i * 12) * 40) % 2100) - 400,
      y = 66 + 21 * Math.sin(i * 1.7 + time * 0.6);
    const flap = 6 * Math.sin(time * 7 + i);
    c.strokeStyle = '#20396e99';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x - 8, y - flap);
    c.quadraticCurveTo(x - 3, y - 3, x, y + 2);
    c.quadraticCurveTo(x + 3, y - 3, x + 8, y - flap);
    c.stroke();
  }
}
