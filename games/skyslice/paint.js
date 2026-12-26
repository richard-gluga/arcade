import { powerInfo, styles, regions, portals, enemy, cycle } from './adventure.js';
import { width as W, height as H, radius, world, size, patterns } from './contract.js';
import { segment, clamp, aligned } from './engine.js';

const tau = 2 * Math.PI;
const colors = [
  ['#ff3a8c', '#ff1452', '#ad0758', '#ffb4ed'],
  ['#23ecff', '#009aff', '#103bab', '#acffff'],
  ['#ffb621', '#ff6e05', '#d33803', '#fffda2'],
  ['#61ffb2', '#00c774', '#007576', '#d4ffd6'],
  ['#cc73ff', '#9632ff', '#6920ce', '#ffd7ff'],
  ['#ff7750', '#ff3431', '#aa114c', '#ffdb9c'],
  ['#7794ff', '#4c63ff', '#142fac', '#dbecff'],
];
const layer = (w, h) => {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas.getContext('2d');
};
function dot(g, x, y, r, color) {
  g.beginPath();
  g.arc(x, y, r, 0, tau);
  g.fillStyle = color;
  g.fill();
}
function stops(gradient, list) {
  for (const [pos, color] of list) gradient.addColorStop(pos, color);
  return gradient;
}
function glow(g, x, y, r, color) {
  dot(
    g,
    x,
    y,
    r,
    stops(g.createRadialGradient(x, y, 0, x, y, r), [
      [0, color],
      [0.25, color + '88'],
      [0.55, color + '35'],
      [1, color + '00'],
    ]),
  );
}
function star(g, x, y, size, color) {
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(x, y - size);
  g.quadraticCurveTo(x + size * 0.07, y - size * 0.1, x + size * 0.8, y);
  g.quadraticCurveTo(x + size * 0.07, y + size * 0.1, x, y + size);
  g.quadraticCurveTo(x - size * 0.07, y + size * 0.1, x - size * 0.8, y);
  g.quadraticCurveTo(x - size * 0.07, y - size * 0.1, x, y - size);
  g.fill();
}
function line(g, x, y, u, v, color, width) {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(u, v);
  g.stroke();
}

function sky() {
  const g = layer(W * 2, H * 2);
  g.scale(2, 2);
  g.fillStyle = '#080f2c';
  g.fillRect(0, 0, W, H);
  let seed = 3762;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // Soft layers of dust, with small, sharp pinpricks of starlight above.
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 700; i++) {
    const x = rand() * W,
      y = H * 0.94 - 0.55 * x + 68 * Math.cos(x * 0.008) + (rand() + rand() - 1) * 200;
    g.globalAlpha = 0.025 * rand();
    glow(g, x, y, 14 + rand() * 140, x < 470 ? '#7132ce' : '#165dc5');
  }
  g.globalAlpha = 1;
  g.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 1500; i++) {
    const x = rand() * W,
      y = rand() * H;
    g.globalAlpha = rand() ** 2 * 0.68 + 0.08;
    dot(g, x, y, rand() ** 4 + 0.35, '#adcfff');
    if (i % 45 === 0) {
      glow(g, x, y, 11, '#548eff');
      star(g, x, y, rand() * 4 + 3, '#e1ffff');
    }
  }
  g.globalAlpha = 1;
  for (let x = 0; x < W; x += 40) line(g, x, 0, x, H, '#90bfff26', 0.9);
  for (let y = 0; y < H; y += 40) line(g, 0, y, W, y, '#90bfff26', 0.9);
  for (let x = 40; x < W; x += 80)
    for (let y = 60; y < H; y += 80) {
      line(g, x - 2.5, y - 20, x + 2.5, y - 20, '#b8ddff55', 1);
      line(g, x, y - 22.5, x, y - 17.5, '#b8ddff55', 1);
    }
  return g.canvas;
}

function marble([base, mid, dark, pale]) {
  const g = layer(512, 512);
  g.translate(256, 256);
  g.scale(3, 3);
  glow(g, 0, 0, 83, mid);
  glow(g, 0, 0, 44, base);
  dot(g, 0, 0, radius + 1, pale);
  dot(
    g,
    0,
    0,
    radius,
    stops(g.createRadialGradient(-6, -8, 0, 0, 0, 18), [
      [0, 'white'],
      [0.14, pale],
      [0.38, base],
      [0.65, mid],
      [0.83, dark],
      [0.95, base],
      [1, pale],
    ]),
  );
  const sheen = stops(g.createLinearGradient(0, -16, 0, 4), [
    [0, '#ffffffdb'],
    [0.6, '#ffffff32'],
    [1, '#ffffff00'],
  ]);
  g.fillStyle = sheen;
  g.beginPath();
  g.ellipse(-2, -7, 13, 9, -0.27, 0, tau);
  g.fill();
  g.globalCompositeOperation = 'lighter';
  g.globalAlpha = 0.72;
  glow(g, 5, 10, 10, base);
  g.strokeStyle = pale;
  g.lineWidth = 1.5;
  g.beginPath();
  g.arc(-0.5, -0.5, 16, 0.46, 1.52);
  g.stroke();
  g.globalAlpha = 1;
  g.fillStyle = 'white';
  g.beginPath();
  g.ellipse(-6, -9, 4.6, 2.9, -0.55, 0, tau);
  g.fill();
  dot(g, -10, -4, 1.2, 'white');
  star(g, 10, 11, 3, 'white');
  return g.canvas;
}

function tail([base, mid, , pale]) {
  const g = layer(372, 144);
  g.scale(2, 2);
  g.translate(178, 36);
  g.shadowBlur = 21;
  g.shadowColor = base;
  for (const [w, color, opacity, length] of [
    [17, mid, '7e', 176],
    [12, base, '99', 151],
    [5, pale, '9c', 115],
  ]) {
    g.fillStyle = stops(g.createLinearGradient(-length, 0, 0, 0), [
      [0, color + '00'],
      [1, color + opacity],
    ]);
    g.beginPath();
    g.moveTo(0, -w);
    g.quadraticCurveTo(-length * 0.5, -w * 0.28, -length, 0);
    g.quadraticCurveTo(-length * 0.5, w * 0.28, 0, w);
    g.fill();
  }
  g.shadowBlur = 0;
  for (let i = 0; i < 35; i++) {
    const u = ((i * 47) % 103) / 103,
      y = Math.sin(i * 13) * (12 + u * 11);
    const x = -12 - u * 145;
    g.globalAlpha = 1 - u * 0.84;
    if (i % 7 === 1) star(g, x, y, 4, pale);
    else dot(g, x, y, 1.6 - 0.9 * u, i % 2 ? pale : base);
  }
  return g.canvas;
}

export function painter(canvas) {
  const g = canvas.getContext('2d', { alpha: false });
  const stars = sky(),
    glass = colors.map(marble),
    tails = colors.map(tail);
  const base = layer(W * 2, H * 2);
  let portrait = false,
    scale = 1,
    lastRooms,
    skin = {},
    pixelWidth = 960,
    time = 0,
    particles = [],
    trail = [],
    reduced;
  const lastImpact = [];
  const landscape = new Image();
  landscape.onload = () => {
    lastRooms = null;
  };
  landscape.src = new URL('./assets/dusk.webp', import.meta.url).href;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function resize(vertical) {
    portrait = vertical;
    lastRooms = null;
    const box = canvas.getBoundingClientRect();
    pixelWidth = box.width;
    const ratio = Math.min(2.5, devicePixelRatio, 2060 / Math.max(box.width, box.height));
    canvas.width = Math.round(box.width * ratio);
    canvas.height = Math.round(box.height * ratio);
    scale = (portrait ? canvas.height : canvas.width) / W;
  }

  function terrain(r) {
    lastRooms = r.level + JSON.stringify(r.rooms);
    const b = base;
    b.setTransform(2, 0, 0, 2, 0, 0);
    b.drawImage(stars, 0, 0, W, H);
    if (
      r.rooms.length === 1 &&
      r.rooms[0].right - r.rooms[0].left === W &&
      r.rooms[0].bottom - r.rooms[0].top === H
    )
      return;
    b.save();
    b.beginPath();
    b.rect(0, 0, W, H);
    for (const a of r.rooms) b.rect(a.left, a.top, a.right - a.left, a.bottom - a.top);
    b.clip('evenodd');
    // Look through the cleared glass into the valley. Keep the horizon upright
    // in both orientations and use a different tint at each stage of the ascent.
    if (landscape.naturalWidth) {
      b.save();
      if (portrait) {
        b.translate(0, H);
        b.rotate(-Math.PI / 2);
      }
      const w = portrait ? H : W,
        h = portrait ? W : H;
      const rect = canvas.getBoundingClientRect();
      const imageWidth = (landscape.naturalWidth / landscape.naturalHeight) * innerHeight;
      const cover = getComputedStyle(document.body).backgroundSize === 'cover';
      const fullWidth = cover ? Math.max(imageWidth, innerWidth) : innerWidth;
      const fullHeight = cover ? (innerHeight * fullWidth) / imageWidth : innerHeight;
      const dx = (innerWidth - fullWidth) * 0.33,
        dy = (innerHeight - fullHeight) * 0.5;
      b.globalAlpha = 0.84;
      b.drawImage(
        landscape,
        ((dx - rect.left) * w) / rect.width,
        ((dy - rect.top) * h) / rect.height,
        (fullWidth * w) / rect.width,
        (fullHeight * h) / rect.height,
      );
      b.restore();
    }
    b.fillStyle = stops(b.createLinearGradient(0, 0, W * 0.8, H), [
      [0, ['#41efffc9', '#65ffdfc9', '#ffa56ec9', '#d495ffc9'][Math.floor((r.level - 1) / 3) % 4]],
      [0.4, '#367df17a'],
      [0.74, '#6754ed72'],
      [1, '#b261ff88'],
    ]);
    b.fillRect(0, 0, W, H);
    for (let x = -H; x < W; x += 110) {
      b.fillStyle = stops(b.createLinearGradient(x, 0, x + 50, -50), [
        [0, '#ffffff20'],
        [1, '#a7fbff00'],
      ]);
      b.beginPath();
      b.moveTo(x, 0);
      b.lineTo(x + H, H);
      b.lineTo(x + H + 100, H);
      b.lineTo(x + 100, 0);
      b.fill();
    }
    b.restore();
    for (const a of r.rooms) {
      const w = a.right - a.left,
        h = a.bottom - a.top;
      for (const [thickness, color] of [
        [14, '#2cfbff23'],
        [7, '#24dfff66'],
        [3, '#44ffff'],
        [1.4, '#ecffff'],
      ]) {
        b.lineWidth = thickness;
        b.strokeStyle = color;
        b.strokeRect(a.left, a.top, w, h);
      }
    }
  }

  // A gold halo previews the stars that a sealed beam would hit directly.
  function constellation(r, cut) {
    const path = patterns[r.level - 1],
      room = cut && r.rooms[cut.room];
    g.save();
    g.setLineDash([4, 9]);
    for (let i = 1; i < path.length; i++) {
      if (!(r.stars & (3 << (i - 1)))) line(g, ...path[i - 1], ...path[i], '#ffde8570', 1.8);
    }
    g.setLineDash([]);
    path.forEach(([x, y], i) => {
      if (r.stars & (1 << i)) return;
      const lit =
        room && x > room.left && x < room.right && y > room.top && y < room.bottom && aligned(cut, x, y);
      const pulse = reduced ? 0 : Math.sin(3 * time + i);
      g.save();
      g.translate(x, y);
      if (portrait) g.rotate(-Math.PI / 2);
      glow(g, 0, 0, (lit ? 66 : 46) + pulse * 3, '#ff9d1f');
      g.strokeStyle = lit ? '#fff3a3' : '#ffe18570';
      g.lineWidth = lit ? 2.5 : 1.3;
      g.beginPath();
      g.arc(0, 0, 27 + pulse * 2, 0, tau);
      g.stroke();
      g.beginPath();
      for (let j = 0; j < 10; j++) {
        const angle = (Math.PI * j) / 5,
          radius = j % 2 ? 9 : 21;
        g.lineTo(Math.sin(angle) * radius, -Math.cos(angle) * radius);
      }
      g.closePath();
      g.fillStyle = stops(g.createLinearGradient(-5, -16, 6, 16), [
        [0, '#fffde9'],
        [0.46, '#ffe56c'],
        [0.5, '#ffbe22'],
        [1, '#f4890b'],
      ]);
      g.fill();
      g.lineWidth = 2;
      g.strokeStyle = '#fff5bd';
      g.stroke();
      star(g, -5, -6, 6 + pulse * 2, 'white');
      g.restore();
    });
    g.restore();
  }

  function ring(x, y, r, color, width = 2, start = 0, end = tau) {
    g.strokeStyle = color;
    g.lineWidth = width;
    g.beginPath();
    g.arc(x, y, r, start, end);
    g.stroke();
  }
  function polygon(vertices, color) {
    g.fillStyle = color;
    g.beginPath();
    for (const [x, y] of vertices) g.lineTo(x, y);
    g.closePath();
    g.fill();
  }
  function atmosphere(r) {
    const zone = world(r),
      t = reduced ? 0 : time;
    const color = regions[zone]?.[2] || '#6ac0ff';
    const accent = skin.sky === 1 ? '#18ffc8' : skin.sky === 2 ? '#fd6848' : color;
    g.save();
    g.globalAlpha = 0.2;
    glow(g, zone === 2 ? W : 0, 0, 560, accent);
    glow(g, W * 0.82, H, 350, accent);
    if (skin.sky === 1) {
      for (let i = 0; i < 60; i++) {
        const x = i * 16,
          y = 100 + 55 * Math.cos(i * 0.16 + t * 0.7);
        line(g, x, 0, x + 90, y, i % 2 ? '#00ffba55' : '#1acfa95a', 16);
      }
    }
    if (skin.sky === 2) {
      glow(g, 780, 126, 165, '#ff8457');
      dot(g, 780, 126, 77, '#060715');
      ring(780, 126, 77, '#ffd58a', 4);
    }
    if (zone === 0 || zone === 3) {
      for (let i = 0; i < 55; i++) {
        const x = (i * 113 + 30 * Math.sin(t + i) + 40) % W,
          y = (i * 79 + t * (9 + (i % 12))) % H;
        if (zone === 0) dot(g, x, y, 1 + (i % 3), '#bdecff');
        else star(g, x, y, 2 + (i % 6), '#e8baff');
      }
    }
    if (zone === 1) {
      for (let i = 0; i < 25; i++) {
        const x = (i * 217) % W,
          y = i % 2 ? 0 : H,
          d = (i % 2 ? 1 : -1) * (25 + ((i * 33) % 58));
        polygon(
          [
            [x - 25, y],
            [x + 3, y + d],
            [x + 19, y],
          ],
          '#b86bff',
        );
        polygon(
          [
            [x + 3, y + d],
            [x + 9, y],
            [x + 19, y],
          ],
          '#e6d8ff',
        );
      }
    }
    if (zone === 2) {
      g.globalAlpha = cycle(r) >= 420 ? 0.6 : 0.2;
      for (let i = 0; i < 6; i++) ring(W + 220, 40, 320 + i * 24 + 15 * Math.sin(t * 3), color, 2);
      if (cycle(r) >= 420) {
        g.strokeStyle = cycle(r) >= 510 ? '#ff6835' : '#ffbd48';
        g.lineWidth = 14;
        g.strokeRect(0, 0, W, H);
      }
    }
    if (zone === 3) {
      g.globalAlpha = 0.34;
      const x = 735,
        y = 110;
      dot(
        g,
        x,
        y,
        78,
        stops(g.createRadialGradient(x - 60, y - 44, 0, x, y, 78), [
          [0, '#dfbeff'],
          [0.45, '#a85aad'],
          [0.85, '#3a1655'],
          [1, '#2d235d'],
        ]),
      );
      g.strokeStyle = '#ebb7ff';
      g.lineWidth = 4;
      g.beginPath();
      g.ellipse(x, y, 136, 19, -0.4, 0, Math.PI);
      g.stroke();
    }
    g.restore();
    if (zone === 3)
      for (const a of r.rooms) {
        const pair = portals(a);
        if (!pair) continue;
        for (const [x, y] of pair) {
          glow(g, x, y, 55, '#aa47ff');
          dot(g, x, y, 20, '#271044');
          ring(x, y, 22, '#f4bcff');
          for (let i = 0; i < 4; i++) ring(x, y, 6 + i * 7, '#eab1ff', 2, t * 3 + i, t * 3 + i + 3.8);
        }
      }
  }

  function crystal(gem) {
    const [glyph, , color] = powerInfo[gem.type],
      pulse = reduced ? 0 : Math.sin(time * 3);
    g.save();
    g.translate(gem.x, gem.y);
    if (portrait) g.rotate(-Math.PI / 2);
    glow(g, 0, 0, 47 + pulse * 5, color);
    g.rotate(Math.PI / 4);
    g.fillStyle = '#101d49';
    g.strokeStyle = color;
    g.lineWidth = 2;
    g.beginPath();
    g.roundRect(-18, -18, 36, 36, 6);
    g.fill();
    g.stroke();
    g.strokeStyle = color + '72';
    g.strokeRect(-22 - pulse, -22 - pulse, 44 + pulse * 2, 44 + pulse * 2);
    polygon(
      [
        [-17, -17],
        [17, -17],
        [-17, 17],
      ],
      color + '34',
    );
    g.rotate(-Math.PI / 4);
    g.fillStyle = color;
    g.font = 'bold ' + (glyph.length === 2 ? 18 : 25) + 'px sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(glyph, 0, 1);
    star(g, 14, -16, 6 + pulse * 2, '#fff');
    g.restore();
  }

  function specialOrb(r, b, i, kind, rad) {
    const t = reduced ? 0 : time,
      frame = cycle(r);
    if (skin.orb === 1) ring(0, 0, rad + 4, '#ffe6a6', 2);
    if (skin.orb === 2) {
      for (let n = 0; n < 6; n++) {
        g.rotate(tau / 6);
        polygon(
          [
            [0, 0],
            [-rad * 0.6, -rad * 0.6],
            [0, -rad],
          ],
          n % 2 ? '#ffffff73' : '#ab66ff72',
        );
      }
    }
    if (r.effect === 'Freeze') ring(0, 0, rad + 7, '#9cffff', 3);
    if (kind === 'Titan') {
      for (let n = 0; n < 6; n++) {
        const a = (n * tau) / 6 + t;
        ring(0, 0, rad + 4, '#ffdb8e', 4, a, a + 0.8);
      }
      polygon(
        [
          [-19, -8],
          [-9, -1],
          [0, -15],
          [9, -1],
          [19, -8],
          [14, 11],
          [-14, 11],
        ],
        '#ffdb76',
      );
      line(g, -14, 14, 14, 14, '#fff', 3);
    }
    if (kind === 'Splitter') {
      ring(0, 0, rad + 3, '#8affc2', 2);
      dot(g, -7, 0, 5, '#c1ffcc');
      dot(g, 7, 0, 5, '#c1ffcc');
    }
    if (kind === 'Charger') {
      g.rotate(Math.atan2(b.vy, b.vx) + (portrait ? Math.PI / 2 : 0));
      const warn = frame >= 220 && frame < 342;
      for (let j = 0; j < (warn ? 4 : 1); j++) {
        const x = j * 12 + 2;
        line(g, x - 5, -7, x + 4, 0, warn ? '#ffdb5c' : '#fff', 3);
        line(g, x - 5, 7, x + 4, 0, warn ? '#ffdb5c' : '#fff', 3);
      }
    }
    if (kind === 'Phantom') {
      const warn = frame >= 45 && frame < 132;
      g.setLineDash([5, 4]);
      ring(0, 0, warn ? 26 : 21, '#cf91ff', warn ? 4 : 2);
      g.setLineDash([]);
      dot(g, -6, 0, 3, '#fff');
      dot(g, 6, 0, 3, '#fff');
    }
  }

  function label(c, text, color) {
    const cx = portrait ? H - c.y : c.x,
      cy = portrait ? c.x : c.y;
    const w = portrait ? H : W;
    g.save();
    if (portrait) {
      g.translate(0, H);
      g.rotate(-Math.PI / 2);
    }
    const factor = clamp(500 / pixelWidth, 1, 1.75);
    g.font = '700 18px Space,sans-serif';
    const length = g.measureText(text).width + 24;
    g.translate(
      clamp(cx, 10 + (length * factor) / 2, w - 10 - (length * factor) / 2),
      cy > 90 * factor ? cy - 51 * factor : cy + 51 * factor,
    );
    g.scale(factor, factor);
    g.fillStyle = '#07112ded';
    g.strokeStyle = color;
    g.lineWidth = 1.5;
    g.beginPath();
    g.roundRect(-length / 2, -17, length, 34, 12);
    g.fill();
    g.stroke();
    g.textAlign = 'center';
    g.fillStyle = color;
    g.fillText(text, 0, 6);
    g.restore();
  }

  function aimInfo(c, info) {
    const danger = info.type === 'break' || info.type === 'shield';
    if (danger) {
      ring(info.x, info.y, 14, '#ff7887', 3);
      line(g, info.x - 6, info.y - 6, info.x + 6, info.y + 6, '#fff', 2);
      line(g, info.x + 6, info.y - 6, info.x - 6, info.y + 6, '#fff', 2);
    }
    const text = danger
      ? info.type === 'shield'
        ? 'Shield hit'
        : 'Collision'
      : info.type === 'timeout'
        ? 'Out of time'
        : info.type === 'split'
          ? 'Wall'
          : (info.stars.length ? info.stars.length + ' ★' : Math.floor(info.area * 100 + 1e-8) + '%') +
            ' · +' +
            info.points;
    label(c, text, danger ? '#ff95ad' : '#bcfbff');
  }

  function event(type, data) {
    if (type === 'warp') trail[data.i] = [];

    if (reduced && type !== 'capture') return;
    if (type === 'bounce') {
      if (time - lastImpact[data.i] < 0.09) return;
      lastImpact[data.i] = time;
    }
    const amount =
      {
        warp: 22,
        shield: 40,
        star: 19,
        bounce: 7,
        split: 24,
        capture: data.feat ? 72 : 34 + Math.round(data.multiplier || 1) * 4,
        break: 48,
        clear: 65,
      }[type] || 0;
    const color =
      type === 'star' || data.feat
        ? '#ffde65'
        : type === 'bounce'
          ? colors[data.i % colors.length][0]
          : type === 'break'
            ? '#ff477c'
            : '#69faff';
    for (let i = 0; !reduced && i < amount; i++) {
      const angle = Math.random() * tau,
        speed = Math.random() * 250 + 36;
      const span = (0.45 + Math.random() * 0.45) * (type === 'bounce' ? 0.48 : 1);
      const { x, y } = data;
      particles.push({
        x,
        y,
        color,
        life: span,
        span,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
      });
    }
    if (type === 'capture') {
      for (const star of data.stars) event('star', star);
      particles.push({ ...data, life: 0.88, span: 0.88 });
    }
    if (particles.length > 220) particles.splice(0, particles.length - 220);
  }

  function drawEffects(dt) {
    for (const p of particles) {
      p.life -= dt;
      if (p.life <= 0) continue;
      const progress = p.life / p.span;
      g.globalAlpha = progress;
      if (p.points !== undefined) {
        const a = p.empty;
        if (a) {
          g.fillStyle = '#91faff77';
          g.fillRect(a.left, a.top, a.right - a.left, a.bottom - a.top);
        }
        g.save();
        g.translate(
          clamp(a ? (a.left + a.right) / 2 : p.x, 60, W - 60),
          clamp(a ? (a.top + a.bottom) / 2 : p.y, 60, H - 60),
        );
        if (portrait) g.rotate(-Math.PI / 2);
        g.fillStyle = 'white';
        g.textAlign = 'center';
        g.font = '700 28px Space, sans-serif';
        g.shadowBlur = 6;
        g.shadowColor = '#081138';
        if (p.points) g.fillText('+' + p.points, 0, progress * 26 - 16);
        if (p.riskPoints) {
          g.font = '700 18px Space,sans-serif';
          g.fillStyle = '#ffe39b';
          g.fillText('Bonus +' + p.riskPoints, 0, progress * 26 - 44);
        }
        if (p.multiplier > 1) {
          g.font = '700 20px Space, sans-serif';
          g.fillStyle = '#a6ffff';
          g.fillText('×' + p.multiplier, 0, progress * 26 + 7);
        }
        g.restore();
      } else {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 190 * dt;
        line(g, p.x, p.y, p.x + p.vx * 0.035, p.y + p.vy * 0.035, p.color, 2 * progress);
        dot(g, p.x, p.y, 1.8 * progress, 'white');
      }
    }
    g.globalAlpha = 1;
    if (particles.length) particles = particles.filter((p) => p.life > 0);
  }

  function guide(r, c, firing, danger = false) {
    const beam = danger ? '#ff5478' : styles.beam[skin.beam][2];
    const ends = segment(r, c, firing ? c.extent : W);
    g.save();
    if (firing) {
      g.globalCompositeOperation = 'lighter';
      for (const [width, color] of [
        [27, beam + '38'],
        [13, beam + '61'],
        [6, beam + 'bd'],
        [3, 'white'],
      ])
        line(g, ...ends, color, width);
      for (const i of [0, 2]) {
        glow(g, ends[i], ends[i + 1], 32, '#4cdfff');
        star(g, ends[i], ends[i + 1], 22, '#fff');
      }
    } else {
      g.setLineDash([7, 8]);
      g.lineDashOffset = reduced ? 0 : -time * 19;
      line(g, ...ends, beam + 'ce', danger ? 3 : 2);
      g.setLineDash([]);
      g.translate(c.x, c.y);
      if (!c.vertical) g.rotate(Math.PI / 2);
      glow(g, 0, 0, 44, '#1eaad0');
      g.shadowBlur = 8;
      g.shadowColor = '#0dfaff';
      for (let i = 0; i < 2; i++) {
        g.rotate(Math.PI);
        g.beginPath();
        g.moveTo(-6, 16);
        g.lineTo(0, 25);
        g.lineTo(6, 16);
        g.strokeStyle = '#aaffff';
        g.lineWidth = 3;
        g.stroke();
      }
      g.rotate(Math.PI / 4);
      g.fillStyle = '#062e4a';
      g.fillRect(-7, -7, 14, 14);
      g.strokeStyle = '#edffff';
      g.lineWidth = 2;
      g.strokeRect(-7, -7, 14, 14);
      g.fillStyle = '#5ffaff';
      g.fillRect(-3, -3, 6, 6);
    }
    g.restore();
  }

  function orb(b, i, r, preview, dt) {
    const a = r.rooms[b.room];
    const palette = i % colors.length;
    // Keep individual trajectories legible as more orbs join the board.
    const duration = Math.max(0.1, Math.min(0.46, 5 / r.balls.length));
    g.save();
    g.beginPath();
    g.rect(a.left, a.top, a.right - a.left, a.bottom - a.top);
    g.clip();
    // Echo an approaching orb on the glass wall it is about to hit.
    const px = clamp(b.x, a.left, a.right),
      py = clamp(b.y, a.top, a.bottom);
    g.globalCompositeOperation = 'lighter';
    for (const x of [a.left, a.right])
      if (Math.abs(b.x - x) < 84) {
        g.globalAlpha = 0.7 * (1 - Math.abs(b.x - x) / 84);
        glow(g, x, py, 55, colors[palette][0]);
      }
    for (const y of [a.top, a.bottom])
      if (Math.abs(b.y - y) < 84) {
        g.globalAlpha = 0.7 * (1 - Math.abs(b.y - y) / 84);
        glow(g, px, y, 55, colors[palette][0]);
      }
    g.globalAlpha = 1;
    const points = (trail[i] ||= []);
    // Keep a fixed length in seconds across refresh rates and through bounces.
    if (dt && !preview && !reduced) {
      if (!points.length || points[0].time < time - 0.012) points.unshift({ x: b.x, y: b.y, time });
      while (points.length && points.at(-1).time < time - duration) points.pop();
    }
    if (preview || (!reduced && points.length < 3)) {
      g.save();
      g.translate(b.x, b.y);
      g.rotate(Math.atan2(b.vy, b.vx));
      g.scale(duration / 0.46, size(r, i) / radius);
      g.drawImage(tails[palette], -178, -36, 186, 72);
      g.restore();
    } else {
      for (let j = points.length - 1; j > 0; j--) {
        const p = points[j],
          q = points[j - 1],
          alpha = 1 - (time - p.time) / (duration + 0.01);
        g.globalAlpha = Math.max(0, alpha) * 0.18;
        dot(g, p.x, p.y, alpha * 15 + 2, colors[palette][0]);
        g.globalAlpha = Math.max(0, alpha) * 0.85;
        if (skin.trail === 0) line(g, p.x, p.y, q.x, q.y, colors[palette][0], alpha * 5);
        else if (skin.trail === 1) line(g, p.x - 4, p.y - 4, p.x + 5, p.y + 5, '#ffcc72', alpha * 3);
        else if (j % 3 === 0) star(g, p.x, p.y, 8 * alpha, '#f59bff');
        dot(g, p.x + Math.sin(p.time * 71) * 14, p.y + Math.cos(p.time * 52) * 14, alpha * 1.6, colors[palette][3]);
      }
    }
    g.globalAlpha = 1;
    g.globalCompositeOperation = 'source-over';
    g.translate(b.x, b.y);
    if (portrait) g.rotate(-Math.PI / 2);
    const kind = enemy(r, i),
      rad = size(r, i),
      extent = (85 * rad) / radius;
    if (kind === 'Phantom' && cycle(r) < 108 && cycle(r) >= 45) g.globalAlpha = 0.55;
    g.drawImage(glass[palette], -extent, -extent, extent * 2, extent * 2);
    g.globalAlpha = 1;
    specialOrb(r, b, i, kind, rad);
    g.restore();
  }

  function draw(r, cursor, dt, preview, look, info, queued) {
    skin = look;
    reduced = motion.matches;
    time += dt;
    if (portrait) g.setTransform(0, scale, -scale, 0, canvas.width, 0);
    else g.setTransform(scale, 0, 0, scale, 0, 0);
    if (lastRooms !== r.level + JSON.stringify(r.rooms)) terrain(r);
    g.drawImage(base.canvas, 0, 0, W, H);
    canvas.classList.toggle('aiming', !!cursor);
    atmosphere(r);
    if (r.effect === 'Magnet')
      for (const a of r.rooms) {
        const x = (a.left + a.right) / 2,
          y = (a.top + a.bottom) / 2;
        const reach = Math.min(56, (a.right - a.left) / 2, (a.bottom - a.top) / 2);
        for (let i = 0; i < 3; i++) {
          const t = (i / 3 + (reduced ? 0 : time)) % 1;
          ring(x, y, reach * (1 - t), 'rgba(246,153,255,' + (0.25 + t * 0.5) + ')', 2);
        }
      }
    if (r.gem) crystal(r.gem);
    if (cursor && !r.cut) guide(r, cursor, false, info?.type === 'break');
    if (r.mode === 'hunt') constellation(r, r.cut || cursor);
    r.balls.forEach((ball, i) => orb(ball, i, r, preview, dt));
    if (r.cut) guide(r, r.cut, true);
    drawEffects(dt);
    if (info && cursor) aimInfo(cursor, info);
    if (queued) {
      ring(queued.x, queued.y, 14, '#ffe087', 3);
      line(
        g,
        queued.x - (queued.vertical ? 0 : 24),
        queued.y - (queued.vertical ? 24 : 0),
        queued.x + (queued.vertical ? 0 : 24),
        queued.y + (queued.vertical ? 24 : 0),
        '#ffe087',
        3,
      );
    }
  }
  return {
    draw,
    resize,
    event,
    reset() {
      particles = [];
      trail = [];
    },
  };
}
