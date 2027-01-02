import { box, oval, cut, stroke, path, glow, gold, ink, enamel } from './actors.js';
import { birds, star } from './spectacle.js';

const sky = new Set([
  'eiffel',
  'arc',
  'seine',
  'montmartre',
  'versailles',
  'tower',
  'westminster',
  'city',
  'mayfair',
  'hampton-court',
  'christ-church',
]);
function daylight(g, loc, w, h, t) {
  g.save();
  if (sky.has(loc)) {
    g.translate(((t * 34) % (w + 450)) - 130, h * 0.17);
    g.scale(h / 900, h / 900);
    birds(g, 0, Math.cos(t) * 8, t, 6);
  } else if (['cite', 'legal', 'opera', 'british-museum', 'oxford-science', 'orsay'].includes(loc)) {
    const glass = ['cite', 'opera', 'legal'].includes(loc);
    g.globalAlpha = 0.58;
    for (let i = 0; i < 5; i++) {
      const x = w * (0.46 + i * 0.12 + Math.cos(t * 0.4) * 0.06);
      const y = h * (0.75 + 0.08 * Math.sin(i * 2.4));
      const colour = glass ? ['#ff73ad', '#6ac6ff', '#ffe078', '#5cffc6', '#c5acff'][i] : '#ffdf96';
      const ray = enamel(g, 0, y, [colour + '0a', colour + '39', colour + '0a']);
      path(g, ray, x, 0, x + w * 0.05, 0, x - w * 0.34, y, x - w * 0.52, y);
      oval(g, colour + '2a', x - w * 0.43, y, w * 0.114, h * 0.018);
    }
  }
  g.restore();
}

// A wind gust rolls fallen leaves through the foreground. Each leaf rotates
// around its stem and casts a shadow as it settles on the paving.
function leaves(g, w, h, t) {
  for (let i = 0; i < 13; i++) {
    const u = (t * (0.084 + (i % 3) * 0.022) + i * 0.618) % 1;
    const x = w * (u * 1.28 - 0.13);
    const floor = h * (0.825 + (0.154 * (i % 4)) / 4);
    const elevation = h * 0.16 * Math.abs(Math.sin(u * 9 + i)) * (1 - u);
    oval(g, '#12092455', x, floor, 5 + u * 4, 1.7);
    g.save();
    g.translate(x, floor - elevation);
    g.rotate(4 * i + u * 15);
    const r = (h / 990) * (0.7 + 0.18 * (i % 4));
    g.scale(r, r * Math.sin(u * 28 + i));
    cut(g, i % 2 ? '#c75c28' : '#ffbd53', 'M-11 0Q-3 -10 10 -2Q4 7 -11 0');
    stroke(g, '#632a31', 0.8, -11, 0, 5, -1);
    g.restore();
  }
}

// Keep street traffic in the foreground walkable strip of each panorama.
const streets = new Set([
  'eiffel',
  'arc',
  'opera',
  'passages',
  'montmartre',
  'cite',
  'louvre',
  'westminster',
  'west-end',
  'borough',
  'city',
  'tower',
  'mayfair',
  'bodleian',
  'christ-church',
]);
export function traffic(ctx, s, w, h, t) {
  if (!s) return;
  ctx.save();
  daylight(ctx, s.loc, w, h, t);
  if (['versailles', 'hampton-court', 'christ-church', 'mayfair', 'montmartre'].includes(s.loc))
    leaves(ctx, w, h, t);
  if (s.loc === 'eurostar') {
    const x = (((t * 0.42) % 2.6) - 1.4) * w;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0.24 * w, 0.28 * h, 0.62 * w, 0.19 * h);
    ctx.clip();
    ctx.fillStyle = '#b4c4d6';
    ctx.fillRect(x, 0.32 * h, w, 0.12 * h);
    for (let i = 0; i < 16; i++) {
      const u = x + (i * w) / 16;
      box(
        ctx,
        enamel(ctx, h * 0.34, h * 0.048, ['#14233a', '#945652', '#fdac54']),
        u,
        h * 0.34,
        w / 21,
        h * 0.048,
        5,
      );
      if (i % 3 !== 0) {
        oval(ctx, ink, u + w * 0.024, h * 0.366, h * 0.01);
        box(ctx, ink, u + w * 0.014, h * 0.375, w * 0.02, h * 0.013, 2);
      }
      if (i % 4 === 0) stroke(ctx, gold, 2, u, h * 0.4, u + w * 0.04, h * 0.4);
    }
    ctx.fillStyle = '#dca536';
    ctx.fillRect(x, 0.41 * h, w, h * 0.012);
    ctx.restore();
  }
  if (streets.has(s.loc)) {
    const weather = Math.max(0, Math.sin(t * 0.087 + s.trips));
    ctx.fillStyle = 'rgba(12,32,67,' + (0.07 + weather * 0.19) + ')';
    ctx.fillRect(0, 0, w, h);
    if (weather > 0.45) {
      ctx.strokeStyle = 'rgba(210,237,255,' + (weather - 0.45) * 0.47 + ')';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 170; i++) {
        const x = w * ((i * 0.613 + ((t * 0.05) % 1)) % 1),
          y = h * ((i * 0.207 + t * (0.75 + (i % 4) * 0.07)) % 1);
        ctx.moveTo(x, y);
        ctx.lineTo(x + 3, y + 14);
      }
      ctx.stroke();
      for (let j = 0; j < 24; j++) {
        const p = (t * 1.7 + j * 0.351) % 1;
        ctx.save();
        ctx.translate(w * ((j * 0.317) % 1), h * (0.86 + ((j * 0.463) % 0.14)));
        ctx.scale(1, 0.27);
        ctx.beginPath();
        ctx.arc(0, 0, 18 * p, 0, Math.PI * 2);
        ctx.globalAlpha = 1 - p;
        ctx.stroke();
        ctx.restore();
      }
    }
    const hat = ['#5f434e', '#886447', '#194960', '#293043', '#1c2033'];
    for (let j = 0; j < 5; j++) {
      const patrol = j === 4,
        dir = j % 2 ? 1 : -1;
      const x = ((j * 0.263 + t * (0.032 + j * 0.004)) % 1) * 1.16 - 0.08;
      const scale = h * (patrol ? 0.00146 : 0.00108 + j * 0.00007),
        step = Math.sin(9 * t + 4 * j);
      ctx.save();
      ctx.translate((dir === 1 ? x : 1 - x) * w, h * (0.903 + 0.014 * j));
      ctx.scale(scale * dir, scale);
      ctx.fillStyle = '#03132455';
      ctx.beginPath();
      ctx.ellipse(-6, 0, 23, 4, 0, 0, 7);
      ctx.fill();
      ctx.strokeStyle = '#1f202d';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(side * 3, -25);
        ctx.lineTo(4 + side * 6 * step, -13);
        ctx.lineTo(10 * step * side, -3);
        ctx.stroke();
      }
      ctx.translate(0, Math.abs(step) * 1.8);
      ctx.fillStyle = hat[j];
      ctx.beginPath();
      ctx.moveTo(-14, -21);
      ctx.lineTo(-8, -52);
      ctx.lineTo(8, -51);
      ctx.lineTo(13, -19);
      ctx.fill();
      ctx.fillStyle = '#ac7854';
      ctx.beginPath();
      ctx.arc(2, -57, 7.8, 0, 7);
      ctx.fill();
      ctx.fillStyle = hat[j];
      ctx.fillRect(-9, -68, 16, 10);
      ctx.fillRect(-12, -61, 25, 3);
      ctx.fillStyle = patrol ? '#f4c86b' : '#e1b182';
      ctx.fillRect(-8, -50, 15, 2);
      ctx.strokeStyle = patrol ? '#303650' : '#453338';
      ctx.beginPath();
      ctx.moveTo(-3, -46);
      ctx.lineTo(-5 - 8 * step, -29);
      ctx.stroke();
      if (patrol) {
        ctx.fillStyle = '#ffe09a26';
        ctx.beginPath();
        ctx.moveTo(9, -35);
        ctx.lineTo(104, -24);
        ctx.lineTo(92, 2);
        ctx.fill();
        ctx.fillStyle = '#ffdb93';
        ctx.fillRect(6, -37, 5, 6);
        glow(ctx, 10, -33, 24);
        star(ctx, 12, -33, 6);
      } else if (weather > 0.45) {
        stroke(ctx, ink, 2, 7, -40, 7, -91);
        cut(
          ctx,
          hat[j],
          'M-29 -68Q-12 -98 28 -82L42 -68Q30 -73 22 -67Q3 -73 -7 -67Q-16 -73 -29 -68',
          ink,
          1.5,
        );
        cut(ctx, '#ffffff48', 'M-25 -70Q-15 -84 4 -85L-8 -70Q-17 -74 -25 -70');
        stroke(ctx, gold, 1, -29, -68, -16, -70, -8, -67, 2, -70, 22, -67, 32, -70, 42, -68);
      } else if (j % 2) {
        box(ctx, '#512335', -11, -33, 16, 13, 3);
        box(ctx, gold, -7, -29, 5, 3);
      }
      ctx.restore();
    }
  }
  ctx.restore();
}
