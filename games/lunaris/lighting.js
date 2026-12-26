// Surface relief and the blue skylight are baked into the orthographic models.
// Reuse small additive light textures and shade the visible scene once per frame.
import { clamp, DAY } from './simulation.js';

const tau = Math.PI * 2;
export function nightLevel(s, sol = Math.sin(((s.time % DAY) * tau) / DAY)) {
  return s.site === 6
    ? 0.91
    : s.site === 5
      ? 0.38
      : s.x.hazard === 'night'
        ? 1
        : clamp((-sol - 0.04) * 1.65, 1);
}
const tint = {
  ice: '#73efff',
  sun: '#ff9845',
  white: '#fff6d6',
  red: '#ff3528',
  green: '#55ffb5',
  plasma: '#849cff',
};
function tile(w, h = w) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas.getContext('2d');
}
const lights = new Map();
function lampTexture(color) {
  if (!lights.has(color)) {
    const d = tile(96);
    const grad = d.createRadialGradient(48, 48, 0, 48, 48, 48);
    for (const [offset, a] of [
      [0, 'ff'],
      [0.07, 'cd'],
      [0.24, '60'],
      [0.55, '19'],
      [1, '00'],
    ])
      grad.addColorStop(offset, color + a);
    d.fillStyle = grad;
    d.fillRect(0, 0, 96, 96);
    lights.set(color, d.canvas);
  }
  return lights.get(color);
}
function pad() {
  const g = tile(512),
    n = 16;
  g.translate(256, 256);
  function polygon(r, color, y = 0) {
    g.beginPath();
    for (let i = 0; i < n; i++) g.lineTo(r * Math.cos((i * tau) / n), y + r * Math.sin((i * tau) / n));
    g.closePath();
    g.fillStyle = color;
    g.fill();
  }
  const shade = g.createRadialGradient(0, 4, 158, 0, 4, 251);
  shade.addColorStop(0, '#0e1528ba');
  shade.addColorStop(0.67, '#131e367c');
  shade.addColorStop(1, '#15223600');
  g.fillStyle = shade;
  g.fillRect(-256, -256, 512, 512);
  polygon(212, '#080e1bb8', 9);
  polygon(210, '#283344', 5);
  polygon(211, '#8897ac');
  polygon(207, '#242c3a');
  for (let i = 0; i < n; i++) {
    g.rotate(tau / n);
    const l = (Math.cos((i * tau) / n) + 1) * 15;
    g.fillStyle = 'rgb(' + (62 + l) + ',' + (75 + l) + ',' + (94 + l) + ')';
    g.beginPath();
    g.moveTo(2, 205);
    g.lineTo(77, 190);
    g.lineTo(56, 136);
    g.lineTo(2, 149);
    g.fill();
    g.save();
    g.rotate(-tau / n / 2);
    g.fillStyle = '#202836';
    g.fillRect(-30, 189, 60, 10);
    g.fillStyle = i % 4 === 0 ? '#dce9fb' : '#8693a3';
    g.fillRect(-32, 182, 64, 3);
    for (const x of [-33, 29]) {
      g.fillStyle = '#161e2b';
      g.fillRect(x, 169, 4, 14);
    }
    if (i % 4 === 0) {
      g.fillStyle = '#ff9327';
      for (let x = -24; x < 30; x += 11) g.fillRect(x, 190, 6, 7);
    } else {
      g.fillStyle = i % 4 === 2 ? '#ffb762' : '#8ae6ff';
      g.fillRect(-13, 192, 26, 4);
    }
    g.restore();
  }
  return g.canvas;
}
const platform = pad();
const pads = {
  hub: 2.476,
  tank: 1.876,
  dome: 2.022,
  lab: 2.075,
  mine: 2.071,
  works: 2.081,
  arms: 2.04,
  turret: 1.64,
  rocket: 2.433,
  solar: 0,
  hab: 0,
  observatory: 2.8,
  arcology: 2.8,
  elevator: 2.8,
  tunnel: 2.073,
};
const heads = { hub: [0.92, -3.18], mast: [0.34, -2.83], lab: [1.257, -2.344], rocket: [-0.898, -4.845] };
export function createLighting(c, project) {
  let night = 0,
    twilight = 0,
    now,
    u,
    w,
    h,
    operating,
    dpr;
  const visible = (p, r) => p.x > -r && p.x < w + r && p.y > -r && p.y < h + r;
  function begin(s, t, scale, width, height, pixelRatio) {
    // A wheel gesture can change the zoom on every frame. Scale existing
    // models during the gesture, then sharpen just a few per frame.
    resizes = u === scale ? 2 : 0;
    dpr = pixelRatio;
    now = t;
    u = scale;
    w = width;
    h = height;
    const site = s.site;
    const sol = Math.sin(((s.time % DAY) * tau) / DAY);
    night = nightLevel(s, sol);
    twilight = site ? 0 : (1 - night) * Math.exp(-Math.abs(sol) * 4);
    operating = s.stock.ice > 0;
    return night;
  }
  function spot(x, y, r, key, a = 1, aspect = 1) {
    if (a <= 0.01 || !visible({ x, y }, r)) return;
    c.globalAlpha = Math.min(1, a);
    c.drawImage(lampTexture(tint[key] || key), x - r, y - r * aspect, r * 2, r * 2 * aspect);
  }
  // Store a single zoom level per view, bounded to 48 MiB of RGBA pixels.
  // A pre-scaled canvas also lets the browser blit each occupied tile in one operation.
  const models = new Map();
  const budget = 12 * 1024 * 1024;
  let pixels = 0,
    limit = 768,
    resizes = 0;
  // Leave room for both day and night sprites while they crossfade. Otherwise
  // a dense view can evict every texture just before its next draw.
  function reserve(views) {
    const layers = night > 0.01 && night < 1 ? 2 : 1;
    const side = Math.sqrt(budget / Math.max(1, views * layers));
    limit = Math.min(768, Math.floor(side / 64) * 64);
  }
  function structure(b, p, span, z, image, afterDark) {
    const diameter = (b.size || 1) * u * span;
    const width = Math.max(1, Math.min(limit, Math.round(diameter * dpr)));
    const id = image.src;
    let model = models.get(id);
    if (model && model.width !== width && (model.width > limit || resizes > 0)) {
      resizes--;
      pixels -= model.width * model.height;
      models.delete(id);
      model = null;
    }
    if (model) {
      // Evict views left behind by the camera first.
      models.delete(id);
      models.set(id, model);
    } else {
      while (pixels + width * width > budget) {
        const first = models.keys().next().value;
        const old = models.get(first);
        pixels -= old.width * old.height;
        models.delete(first);
      }
      const g = tile(width),
        unit = width / span;
      const r = (pads[b.kind] ?? 2.167) * unit;
      g.save();
      g.translate(width / 2, width / 2 + z * 0.815 * unit);
      g.scale(1, 0.579);
      const d = r ? r * 1.225 : unit * 2.96;
      g.globalAlpha = r ? 1 : 0.71;
      g.drawImage(r ? platform : lampTexture('#101525'), -d, -d, d * 2, d * 2);
      g.restore();
      if (afterDark) {
        g.globalCompositeOperation = 'source-atop';
        g.fillStyle = '#030d2a95';
        g.fillRect(0, 0, width, width);
        g.globalCompositeOperation = 'source-over';
      }
      g.drawImage(image, 0, 0, width, width);
      // Feather the far end of long shadows where they meet the edge of the frame.
      const falloff = g.createLinearGradient(width * 0.8, 0, width, 0);
      falloff.addColorStop(0, '#000');
      falloff.addColorStop(1, '#0000');
      g.globalCompositeOperation = 'destination-in';
      g.fillStyle = falloff;
      g.fillRect(0, 0, width, width);
      model = g.canvas;
      pixels += width * width;
      models.set(id, model);
    }
    const d = Math.round(diameter * dpr);
    c.save();
    c.resetTransform();
    c.drawImage(
      model,
      Math.round(p.x * dpr - d / 2),
      Math.round(p.y * dpr - d / 2 - (z * 0.815 * d) / span),
      d,
      d,
    );
    c.restore();
  }
  function cable(a, b) {
    const from = project(a),
      to = project(b);
    const dx = to.x - from.x,
      dy = to.y - from.y,
      d = Math.hypot(dx, dy);
    c.save();
    c.translate(from.x, from.y);
    c.rotate(Math.atan2(dy, dx));
    c.lineCap = 'round';
    const r = Math.max(1.25, u * 0.055);
    for (const side of [-1, 1]) {
      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(d * 0.24, r * (side * 3 + 1), d * 0.72, r * (side * 2 + 2), d, 0);
      c.lineWidth = r * 2.4;
      c.strokeStyle = '#101728';
      c.stroke();
      c.lineWidth = r * 1.05;
      c.strokeStyle = side === 1 ? '#ff9730' : '#9aaabd';
      c.stroke();
      c.lineWidth = r * 0.58;
      c.strokeStyle = '#ffe4a0';
      c.setLineDash([r * 1.5, r * 8]);
      c.lineDashOffset = -now * 8;
      c.stroke();
      c.setLineDash([]);
    }
    c.restore();
  }
  function corridor(a, b) {
    const start = project(a),
      end = project(b);
    const dx = end.x - start.x,
      dy = end.y - start.y,
      span = Math.hypot(dx, dy);
    if (!span) return;
    c.save();
    c.translate(start.x, start.y);
    c.rotate(Math.atan2(dy, dx));
    const r = u * 0.32;
    c.scale(1, r);
    c.fillStyle = '#080d1b91';
    c.fillRect(0, -0.66, span, 2.23);
    c.fillStyle = '#141d2d';
    c.fillRect(0, -1, span, 2);
    const grad = c.createLinearGradient(0, -0.87, 0, 0.87);
    for (const [s, col] of [
      [0, '#313d51'],
      [0.18, '#99a6bb'],
      [0.33, '#e7edf7'],
      [0.63, '#69798d'],
      [0.72, '#303b54'],
      [1, '#161f31'],
    ])
      grad.addColorStop(s, col);
    c.fillStyle = grad;
    c.fillRect(0, -0.87, span, 1.74);
    const step = r * 1.05;
    for (let x = 0, j = 0; x < span; x += step, j++) {
      c.fillStyle = '#243246';
      c.fillRect(x, -0.94, r * 0.128, 1.86);
      c.fillStyle = '#c5dde9';
      c.fillRect(x + r * 0.116, -0.67, r * 0.055, 1.08);
      if (j % 4 === 0) {
        c.fillStyle = '#141825';
        c.fillRect(x - r * 0.09, -1, r * 0.33, 2);
        c.fillStyle = '#ff952a';
        c.fillRect(x - r * 0.042, -0.92, r * 0.22, 1.54);
      }
    }
    c.fillStyle = '#111d31';
    c.fillRect(0, -0.21, span, 0.43);
    c.fillStyle = '#ffb255';
    c.fillRect(0, -0.094, span, 0.094);
    c.fillStyle = '#9bf2ff';
    for (let x = (now * 15) % (step * 4); x < span; x += step * 4) c.fillRect(x, -0.15, step * 0.54, 0.246);
    c.restore();
  }
  function reflect(b) {
    const p = project(b),
      sz = (b.size || 1) * u;
    if (!visible(p, sz * 6)) return;
    const d = (pads[b.kind] ?? 2.17) * sz;
    if (b.kind === 'lamps') {
      spot(p.x - 0.63 * sz, p.y + 0.83 * sz, sz * 2.7, 'white', 0.37 + 0.6 * night, 0.61);
      spot(p.x, p.y, sz * 0.51, 'ice', 0.5 + 0.5 * night, 0.5);
    } else if (b.kind === 'mast') {
      spot(p.x, p.y, 0.66 * sz, 'ice', 0.18 + 0.28 * night, 0.53);
    } else if (d) {
      for (let j = 0; j < 5; j++) {
        const a = ((j + 0.45) * tau) / 5;
        const x = p.x + Math.cos(a) * d,
          y = p.y + Math.sin(a) * d * 0.579;
        spot(x, y, sz * (0.45 + 0.92 * night), j % 2 ? 'ice' : 'sun', 0.19 + 0.63 * night, 0.55);
      }
    }
  }
  function shadeTerrain(base, props, car, driving) {
    c.save();
    c.globalCompositeOperation = 'lighter';
    for (const b of base) if (!b.broken && operating) reflect(b);
    for (const p of props) if (p.kind === 'lamps' || p.kind === 'mast') reflect(p);
    if (driving && !car.kind.startsWith('rig4')) {
      const p = project(car),
        angle = (car.heading * tau) / 16;
      c.translate(p.x, p.y);
      c.scale(u, 0.579 * u);
      c.rotate(angle);
      for (const side of [-1, 1]) {
        const grad = c.createLinearGradient(1, 0, 5.6, 0);
        grad.addColorStop(0, '#ffefb8b5');
        grad.addColorStop(0.35, '#ffe5af52');
        grad.addColorStop(1, '#ffe3b300');
        c.fillStyle = grad;
        c.globalAlpha = 0.28 + 0.7 * night;
        c.beginPath();
        c.moveTo(0.96, side * 0.42);
        c.lineTo(5.7, side * 0.65 - 1.26);
        c.lineTo(5.7, side * 0.65 + 1.26);
        c.closePath();
        c.fill();
      }
    }
    c.restore();
  }
  function shade(s) {
    c.save();
    if (twilight > 0.01 || s.x.hazard === 'radiation') {
      const glow = c.createLinearGradient(0, 0, w, h);
      glow.addColorStop(0, '#ff994049');
      glow.addColorStop(0.63, '#fd72150b');
      glow.addColorStop(1, '#af4f2400');
      c.globalAlpha = s.x.hazard === 'radiation' ? 1 : twilight * 0.6;
      c.fillStyle = glow;
      c.fillRect(0, 0, w, h);
    }
    if (night > 0) {
      c.globalAlpha = 0.584 * night;
      c.fillStyle = '#030d2a';
      c.fillRect(0, 0, w, h);
    }
    c.restore();
  }
  function illuminate(b, span, z, nightPass) {
    const p = project(b),
      size = (b.size || 1) * u;
    const lit = !b.broken;
    const { x, y } = p;
    const light = (dx, dy, r, col, power) => spot(x + dx * size, y + dy * size, r * size, col, power);
    c.save();
    if (night > 0.01 && lit && nightPass?.naturalWidth) {
      c.globalAlpha = night;
      structure(b, p, span, z, nightPass, true);
    }
    c.globalCompositeOperation = 'lighter';
    if (lit) {
      const peak = !b.rotation && heads[b.kind];
      if (peak) light(...peak, 0.307, 'red', Math.max(0.13, 1.4 * Math.sin(4.8 * now + b.x)));
      if (b.kind === 'lamps') {
        if (night > 0.05) {
          spot(x - 0.67 * size, y + 0.79 * size, 3.1 * size, 'white', night * 0.44, 0.57);
          const cone = c.createLinearGradient(x, y - size * 1.81, x - size * 0.67, y + size * 0.79);
          cone.addColorStop(0, '#ffffeab5');
          cone.addColorStop(0.3, '#ffe6c94a');
          cone.addColorStop(1, '#ffddae00');
          c.fillStyle = cone;
          c.globalAlpha = night * 0.4;
          c.beginPath();
          c.moveTo(x - 0.306 * size, y - 1.82 * size);
          c.lineTo(x - 2.33 * size, y + size * 1.3);
          c.lineTo(x + 0.88 * size, y + size * 1.3);
          c.lineTo(x + 0.27 * size, y - size * 1.82);
          c.fill();
        }
        for (const delta of [-0.27, 0.22]) light(delta, -1.82, 0.5, 'white', 0.58 + 0.4 * night);
        light(0.02, -2.22, 0.18, 'red', Math.sin(now * 5));
      }
      if (b.kind === 'dome' || b.kind === 'forest') light(0.05, -1, 1.58, 'green', 0.18 + night * 0.32);
      if (b.kind === 'hub') {
        light(-1.264, -0.01, 0.37, 'ice', 0.39 + night * 0.58);
        light(0.99, -0.534, 0.38, 'ice', 0.38 + night * 0.42);
        light(0.172, -0.331, 0.39, 'sun', 0.29 + night * 0.52);
      }
      if (b.kind === 'hab') light(-0.243, -0.582, 0.684, 'ice', 0.23 + night * 0.36);
      if (b.kind === 'rocket') light(-0.67, -0.06, 0.64, 'sun', 0.36 + night * 0.59);
      if (b.kind === 'solar' && !b.rotation && night < 0.85) {
        const q = Math.sin(now * 0.28);
        light(q * 1.78, -0.99 + q * 0.536, 0.7, 'ice', 0.17 * (1 - night));
      }
      if (b.kind === 'gate' || b.kind === 'vault') {
        light(0, -1.57, 2.64, 'plasma', 0.52 + 0.19 * Math.sin(2.28 * now));
        for (let j = 0; j < 12; j++) {
          const a = now * 0.63 + (j * tau) / 12;
          light(Math.cos(a) * 1.13, Math.sin(a) - 1.57, 0.13, 'ice', 0.94);
        }
      }
      if (b.kind === 'smelter' || b.kind === 'works')
        light(0.26, -1.87, 0.755, 'sun', 0.41 + 0.17 * Math.sin(now * 12));
    }
    if (b.broken) {
      light(0.26, -1.19, 0.78, 'red', 0.58 + 0.23 * Math.sin(now * 20));
      for (let j = 0; j < 6; j++) {
        const f = (j * 0.34 + now * 1.1) % 1;
        light(0.25 + Math.sin(j * 13) * f, -1 - f * 1.36, 0.071 + f * 0.082, 'sun', 1 - f);
      }
    }
    c.restore();
  }
  function vehicle(car, driving) {
    if (car.kind.startsWith('rig4')) return;
    const p = project(car),
      sz = u * car.size,
      a = (car.heading * tau) / 16;
    c.save();
    c.globalCompositeOperation = 'lighter';
    for (const side of [-1, 1]) {
      const x = p.x + (1.15 * Math.cos(a) - side * 0.4 * Math.sin(a)) * sz;
      const y = p.y + ((1.15 * Math.sin(a) + side * 0.4 * Math.cos(a)) * 0.579 - 0.66) * sz;
      if (Math.sin(a) > -0.15) spot(x, y, 0.34 * sz, 'white', driving ? 0.96 : 0.59);
    }
    c.restore();
  }
  return { begin, reserve, structure, corridor, cable, shadeTerrain, shade, illuminate, vehicle, spot };
}
