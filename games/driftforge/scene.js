import { battleArt, raider } from './battle-art.js';
import { random, relative, ores, worlds, wrap, station, dockBonus } from './flight.js?belt=1';
const tau = 2 * Math.PI;
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
const assets = {};
const fleetFrames = [
  [28, 6, 583, 574],
  [683, 4, 510, 575],
  [22, 583, 585, 626],
  [594, 583, 655, 660],
];
export async function loadArt() {
  await Promise.all(
    ['ores', 'fleet', 'relics', 'raiders', ...worlds.map((w) => w.key)].map(async (key) => {
      const img = new Image();
      img.src = './assets/' + key + '.webp';
      await img.decode();
      assets[key] = img;
    }),
  );
  // Alpha testing keeps the atlas' translucent matte out of the starfield.
  const atlas = document.createElement('canvas');
  atlas.width = atlas.height = assets.ores.width;
  const c = atlas.getContext('2d');
  c.drawImage(assets.ores, 0, 0);
  const p = c.getImageData(0, 0, atlas.width, atlas.height);
  for (let i = 3; i < p.data.length; i += 4) p.data[i] = clamp((p.data[i] - 202) * 6, 0, 255);
  c.putImageData(p, 0, 0);
  assets.ores = atlas;
}
function sprite(c, id, x, y, size, angle = 0, ship = false) {
  const [a, b, w, h] = ship ? fleetFrames[id] : [(id % 3) * 418, Math.floor(id / 3) * 418, 418, 418];
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  // The Valkyrie wingtip extends below the station's left antenna in the atlas.
  if (ship && id >= 2) {
    const scale = size / h;
    const edge = (594 - a - w / 2) * scale;
    const split = (968 - b - h / 2) * scale;
    c.beginPath();
    if (id === 2) {
      c.rect(-size, -size, size + edge, size * 2);
      c.rect(edge, split, size, size);
    } else {
      c.rect(edge, -size, size * 2, size + split);
      c.rect(edge + 16 * scale, split, size * 2, size);
    }
    c.clip();
  }
  c.drawImage(
    ship ? assets.fleet : assets.ores,
    a,
    b,
    w,
    h,
    (-size * w) / h / 2,
    -size / 2,
    (size * w) / h,
    size,
  );
  c.restore();
}
function relic(c, id, x, y, size) {
  const [a, b, w, h] = [
    [30, 0, 574, 592],
    [617, 0, 627, 592],
    [24, 592, 568, 662],
    [600, 592, 654, 662],
  ][id];
  c.drawImage(assets.relics, a, b, w, h, x - (size * w) / h / 2, y - size / 2, (size * w) / h, size);
}
export function thumbnail(canvas, id, ship) {
  const c = canvas.getContext('2d');
  c.clearRect(0, 0, canvas.width, canvas.height);
  if (canvas.hasAttribute('data-raider'))
    return raider(
      c,
      assets.raiders,
      id,
      canvas.width / 2,
      canvas.height / 2,
      canvas.height * 0.95,
      -Math.PI / 2,
    );
  if (canvas.hasAttribute('data-relic'))
    return relic(c, id, canvas.width / 2, canvas.height / 2, canvas.height * 0.94);
  sprite(c, id, canvas.width / 2, canvas.height / 2, canvas.height * 0.8, ship ? 0.66 : 0, ship);
}
function circle(c, x, y, r, color, width = 1, start = 0, end = tau) {
  c.beginPath();
  c.arc(x, y, r, start, end);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}
function glow(c, x, y, r, rgb, alpha = 1) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, rgb);
  g.addColorStop(1, rgb + '00');
  c.save();
  c.globalAlpha *= alpha;
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
  c.restore();
}
function line(c, x, y, u, v, color, width = 1) {
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(u, v);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}
function corners(c, x, y, r, color, l = 14) {
  c.strokeStyle = color;
  c.lineWidth = 2;
  for (const i of [-1, 1])
    for (const j of [-1, 1]) {
      c.beginPath();
      c.moveTo(x + i * (r - l), y + j * r);
      c.lineTo(x + i * r, y + j * r);
      c.lineTo(x + i * r, y + j * (r - l));
      c.stroke();
    }
}
function label(c, text, x, y, size, color, weight = 700) {
  c.font = weight + ' ' + size + 'px Space, sans-serif';
  c.textAlign = 'center';
  c.fillStyle = color;
  c.shadowColor = '#010916';
  c.shadowBlur = 6;
  c.fillText(text, x, y);
  c.shadowBlur = 0;
}
function diamond(c, x, y, r, color) {
  c.save();
  c.translate(x, y);
  c.rotate(0.7854);
  c.fillStyle = color;
  c.fillRect(-r, -r, r * 2, r * 2);
  c.restore();
}
export class Scene {
  constructor(canvas, radar) {
    this.canvas = canvas;
    this.c = canvas.getContext('2d', { alpha: false });
    this.radar = radar.getContext('2d');
    this.resize();
    this.t = 0;
    this.clear();
    const rng = random(3500);
    this.stars = Array.from({ length: 980 }, () => ({ x: rng(), y: rng(), size: rng(), a: rng() * tau }));
    this.dust = Array.from({ length: 125 }, (_, i) => ({
      x: rng(),
      y: rng(),
      a: tau * rng(),
      size: 3 + Math.pow(rng(), 4) * 27,
      id: 6 + (i % 3),
    }));
  }
  clear() {
    this.flakes = [];
    this.texts = [];
    this.wave = null;
    this.pulse = 0;
    this.warp = 0;
    this.hover = null;
  }
  resize() {
    const { width: w, height: h } = this.canvas.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.w = w;
    this.h = h;
    this.dpr = dpr;
    this.canvas.width = w * dpr;
    this.canvas.height = h * dpr;
    this.portrait = w / h < 0.95;
    this.zoom = this.portrait ? Math.min(w / 805, h / 1080) : Math.min(w / 1380, h / 823);
    this.cx = w * (this.portrait ? 0.375 : 0.455);
    this.cy = h * (this.portrait ? 0.54 : 0.535);
  }
  follow(f, dt) {
    const { w, h, zoom: z, portrait } = this;
    let x = w * (portrait ? 0.375 : 0.455),
      y = h * (portrait ? 0.54 : 0.535);
    // Shift toward the midpoint during an approach to keep the ship and seam in view.
    if (f.raid) {
      x = w * 0.5;
      y = h * (portrait ? 0.53 : 0.51);
    }
    if (f.working) {
      const v = relative(f, f.target),
        scale = (f.raid ? 0.42 : 1) * z * Math.min(1, (f.range + 50) / (v.d || 1));
      x = clamp(w * 0.5 - v.x * scale * 0.47, w * 0.22, w * 0.78);
      y = clamp(h * (portrait ? 0.55 : 0.5) - v.y * scale * 0.49, h * (portrait ? 0.42 : 0.325), h * 0.68);
    }
    const blend = 1 - Math.exp(-dt * 6);
    this.cx += (x - this.cx) * blend;
    this.cy += (y - this.cy) * blend;
  }
  point(f, x, y) {
    return { x: wrap(f.x + (x - this.cx) / this.zoom), y: wrap(f.y + (y - this.cy) / this.zoom) };
  }
  project(f, r) {
    const v = relative(f, r);
    return { x: this.cx + v.x * this.zoom, y: this.cy + v.y * this.zoom, d: v.d };
  }
  pick(f, x, y) {
    let best = null,
      delta = Infinity;
    for (const r of f.rocks) {
      if (r.clock) continue;
      const p = this.project(f, r),
        dist = Math.hypot(x - p.x, y - p.y);
      if (dist < Math.max(24, r.r * this.zoom + 9) && dist < delta) {
        best = r;
        delta = dist;
      }
    }
    return best;
  }
  spark(r) {
    for (let i = 0; i < 8; i++) {
      const angle = (i * tau) / 8;
      this.flakes.push({
        x: r.x,
        y: r.y,
        vx: Math.cos(angle) * 210,
        vy: Math.sin(angle) * 210,
        age: 0,
        life: 0.24,
        color: '#ffad58',
        size: 3,
      });
    }
  }
  burst(f, r, color, txt) {
    for (let i = 0; i < 62; i++) {
      const a = Math.random() * tau,
        v = 80 + Math.random() * 260;
      this.flakes.push({
        x: r.x,
        y: r.y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        age: 0,
        life: 0.65 + Math.random() * 0.65,
        color,
        size: Math.random() * 6 + 2,
        id: i % 4 ? null : 6 + (i % 3),
      });
    }
    this.pulse = 0.32;
    this.wave = { x: r.x, y: r.y, color };
    if (txt) this.texts.push({ x: r.x, y: r.y, text: txt, color, age: 0 });
  }
  backdrop(f) {
    const { c, w, h, t, zoom: z } = this;
    const img = assets[worlds[f.s.world].key];
    const bw = Math.max(w * 1.05, h * 1.78),
      bh = Math.max(h * 1.06, bw * 0.52);
    const offset = w / h < 1.55 ? [0.205, 0.82, 0.24, 0.8][f.s.world] : 0.5;
    c.drawImage(
      img,
      (w - bw) * offset - Math.sin((f.x * Math.PI) / 1800) * w * 0.02,
      (h - bh) * 0.5 - Math.sin((f.y * Math.PI) / 1800) * h * 0.018,
      bw,
      bh,
    );
    const px = (q, n) => q - Math.floor(q / n) * n;
    for (const s of this.stars) {
      const x = px(s.x * w - f.x * z * 0.08, w),
        y = px(s.y * h - f.y * z * 0.08, h);
      const a = (0.72 + 0.28 * Math.sin(s.a + t * 1.4)) * s.size;
      const size = s.size ** 3 * 1.8 + 0.5;
      c.globalAlpha = a;
      c.fillStyle = '#c4e7ff';
      c.fillRect(x, y, size, size);
      if (s.a > 5.9 && s.size > 0.82) {
        glow(c, x, y, 7, '#8ecaff', 0.6);
        line(c, x - 4, y + 1, x + 6, y + 1, '#c3eeff', 0.6);
        line(c, x + 1, y - 5, x + 1, y + 7, '#c3eeff', 0.7);
      }
    }
    c.globalAlpha = 1;
    // Three depth planes of inert stone fragments.
    for (const r of this.dust) {
      const size = r.size * z;
      const x = px(r.x * (w + 90) - f.x * z * 0.34 + t * 1.6, w + 90) - 45;
      const y = px(r.y * (h + 90) - f.y * z * 0.34 + t * 0.45, h + 90) - 45;
      c.globalAlpha = 0.25 + (0.26 * r.size) / 35;
      sprite(c, r.id, x, y, size, r.a + t * 0.018);
    }
    c.globalAlpha = 1;
    if (f.scanLeft > 0 || f.rush > 0) {
      const elapsed = f.rush ? 12 - f.rush : 22 - f.cooldown;
      const r = elapsed * 810 * z;
      if (r < w + h) {
        circle(c, this.cx, this.cy, r, '#49faff1e', 28 * z);
        circle(c, this.cx, this.cy, r, '#76ffff91', 1.6);
      }
    }
  }
  pilot(f) {
    const { c, t, zoom: z, cx, cy } = this;
    const id = f.s.ship;
    c.save();
    c.translate(cx, cy);
    c.scale(z, z);
    c.rotate(f.angle + Math.PI * 0.5);
    const size = [125, 143, 137][id] * (this.portrait ? 1.18 : 1);
    const power = Math.min(1, Math.hypot(f.vx, f.vy) / 300);
    for (const side of [-1, 1]) {
      const x = side * [0.187, 0.17, 0.126][id] * size,
        y = size * 0.415;
      const len = size * (0.65 + power * 0.85 + Math.sin(21 * t) * 0.045);
      const flame = c.createLinearGradient(x, y, x, y + len);
      flame.addColorStop(0, '#f4ffff');
      flame.addColorStop(0.18, '#5afaff');
      flame.addColorStop(0.47, '#008dffaf');
      flame.addColorStop(1, '#145dff00');
      c.globalCompositeOperation = 'lighter';
      glow(c, x, y + len * 0.16, 44, '#008cff', 0.6);
      c.fillStyle = flame;
      c.beginPath();
      c.moveTo(x - 6, y);
      c.lineTo(x + 6, y);
      c.lineTo(x, y + len);
      c.closePath();
      c.fill();
      for (let i = 0; i < 8; i++) {
        const p = (t * 1.4 + i * 0.127) % 1,
          dx = 9 * Math.sin(i * 8) * p;
        line(c, x + dx, y + len * p, x + dx, y + len * (p + 0.05), '#90eeff77', 1);
      }
    }
    c.globalCompositeOperation = 'source-over';
    sprite(c, id, 0, 0, size, 0, true);
    c.globalCompositeOperation = 'lighter';
    for (const side of [-1, 1])
      glow(c, side * [0.187, 0.17, 0.126][id] * size, size * 0.45, 19, '#14efff', 0.7);
    c.restore();
  }
  laser(f, p, r) {
    const { c, cx, cy, t, zoom: z } = this;
    const dx = p.x - cx,
      dy = p.y - cy,
      d = Math.hypot(dx, dy);
    if (d < r + 40 * z) return;
    const len = d - r * 0.56,
      start = 47 * z;
    c.save();
    c.translate(cx, cy);
    c.rotate(Math.atan2(dy, dx));
    c.globalCompositeOperation = 'lighter';
    const power = f.preview ? 0.76 : 1;
    for (const [width, color] of [
      [19, '#ff660017'],
      [10, '#ff740044'],
      [5, '#ff8b11bb'],
      [2.1, '#fffbdc'],
    ]) {
      line(c, start, 0, len, 0, color, (width + Math.sin(t * 36) * 0.6) * z * power);
    }
    glow(c, start, 0, z * 25, '#ffa52f');
    glow(c, len, 0, 48 * z, '#ff8210');
    glow(c, len, 0, 19 * z, '#fffaab');
    line(c, len, -28 * z, len, 28 * z, '#fffba8aa', 1.2);
    for (let j = 0; j < 28; j++) {
      const n = (t * 2 + j * 0.37) % 1,
        a = j * 24.248;
      const x = Math.cos(a) * n * (28 + 17 * Math.sin(j)) * z,
        y = Math.sin(a) * n * 37 * z;
      line(c, len + x * 0.78, y * 0.78, len + x, y, j % 2 ? '#ffdc52' : '#ff922b', 1.35 * z);
    }
    c.restore();
  }
  belt(f) {
    const { w, h, c, t, zoom: z } = this;
    const port = this.project(f, station);
    if (port.x > -155 && port.x < w + 155 && port.y > -155 && port.y < h + 155) {
      glow(c, port.x, port.y, 168 * z, '#38cfff', 0.28);
      sprite(c, 3, port.x, port.y, 212 * z, Math.sin(t * 0.2) * 0.1, true);
      label(c, 'Trade station · +' + dockBonus(f.s) + '%', port.x, port.y + 125 * z, 14, '#abf6ff');
    }
    if (f.scanLeft || f.discovered) {
      const p = this.project(f, f.signal),
        size = 175 * z;
      const color = ['#47bfff', '#ff8938', '#43ff9e', '#c658ff'][f.s.world];
      glow(c, p.x, p.y, size, color, 0.34);
      circle(c, p.x, p.y, size * (0.72 + 0.12 * Math.sin(t * 2)), color + '66');
      relic(c, f.s.world, p.x, p.y + Math.sin(2 * t) * 3, size);
    }
    for (const r of f.rocks) {
      if (r.clock) continue;
      const p = this.project(f, r),
        radius = r.r * z;
      if (p.x < -radius || p.x > w + radius || p.y < -radius || p.y > h + radius) continue;
      const color = ores[r.kind].color;
      const rich = f.rush > 0 || (r.rich && f.scanLeft > 0);
      glow(c, p.x, p.y, radius * 1.5, color, rich ? 0.62 : 0.25);
      sprite(c, r.kind + r.variant, p.x, p.y, 2 * radius, r.angle + 0.09 * Math.sin(t * 0.35 + r.id));
      if (f.scanLeft && !f.preview) {
        const tailX = p.x - r.vx * z * 0.6,
          tailY = p.y - r.vy * z * 0.6;
        line(c, tailX, tailY, p.x, p.y, color + '60', 1.5);
        diamond(c, tailX, tailY, 2.5, color);
      }
      if (r.cut && !(r === f.target && f.working))
        circle(c, p.x, p.y, radius + 6, '#ffc75e', 3, -Math.PI / 2, tau * r.cut - Math.PI / 2);
      if (r === this.hover && r !== f.target) corners(c, p.x, p.y, radius + 6, '#ffffffba', 10);
      if (rich) {
        circle(c, p.x, p.y, radius * 1.08, '#ffdd6f99', 1.5, t, t + tau * 0.8);
        label(c, '×2', p.x, p.y - radius - 6, 15, '#ffdd6f');
      }
    }
    if (f.vent) {
      const p = this.project(f, f.vent),
        r = 185 * z;
      glow(c, p.x, p.y, r, '#ff5344', 0.45);
      circle(c, p.x, p.y, r, '#ff6959', 2);
      circle(c, p.x, p.y, r * Math.min(1, f.vent.left / 4), '#ff6959');
      label(c, 'VENT  ' + f.vent.left.toFixed(1) + 's', p.x, p.y - r - 8, 14, '#ff9988');
    }
    if (f.waypoint) {
      const p = this.project(f, f.waypoint);
      c.setLineDash([3, 6]);
      line(c, this.cx, this.cy, p.x, p.y, '#75efffa1', 1.5);
      c.setLineDash([]);
      circle(c, p.x, p.y, 10, '#73e8ff', 1.6);
    }
    const r = f.target;
    if (!r || f.full || f.waypoint || f.firing || f.boost) return;
    const p = this.project(f, r),
      radius = r.r * z;
    if (f.preview || (f.working && !f.jam && p.d <= f.range)) this.laser(f, p, radius);
    const edge = radius + 5 + Math.sin(t * 2) * 2;
    corners(c, p.x, p.y, edge, '#ffcb60', Math.min(18, edge * 0.4));
    const size = clamp(15 * z, 12, 17);
    const below = p.y + edge + size * 1.6;
    const clearance = h < 500 ? 72 : 135;
    const y = below + 30 > h - clearance ? p.y - edge - size * (f.working ? 2.2 : 1) : below;
    const x = clamp(p.x, 62, w - 62);
    const ore = ores[r.kind];
    c.font = 'bold ' + size + 'px Space';
    const name = ore.name + '  ·  ' + r.tons + ' t',
      width = c.measureText(name).width + 35;
    c.fillStyle = '#020c1bdd';
    c.beginPath();
    c.roundRect(x - width / 2, y - size * 1.3, width, size * 1.9, 5);
    c.fill();
    diamond(c, x - width / 2 + 13, y - size * 0.35, 4, ore.color);
    label(c, name, x + 7, y, size, ore.color);
    if (f.working) {
      const g = clamp(152 * z, 104, 186);
      c.fillStyle = '#0b182d';
      c.fillRect(x - g / 2, y + 13, g, 8);
      c.fillStyle = f.jam ? '#fa5369' : '#ffb038';
      c.fillRect(x - g / 2 + f.zone * g, y + 13, g * f.windowSize, 8);
      c.fillStyle = '#8cdaff';
      c.fillRect(x - g / 2, y + 13, g * f.work, 8);
      c.fillStyle = 'white';
      c.fillRect(x - g / 2 + f.work * g - 1, y + 10, 3, 14);
    }
  }
  effects(f, dt) {
    const { c, zoom: z } = this;
    for (const a of this.flakes) {
      a.age += dt;
      const p = this.project(f, a);
      const n = a.age / a.life;
      let x = p.x + (z * a.vx * a.age) / (1 + a.age * 3),
        y = p.y + (z * a.vy * a.age) / (1 + a.age * 3);
      c.globalAlpha = Math.max(0, 1 - n * n);
      if (a.id) sprite(c, a.id, x, y, z * a.size * 3, n * 4);
      else {
        const pull = n ** 3;
        x += (this.cx - x) * pull;
        y += (this.cy - y) * pull;
        glow(c, x, y, 12 * z, a.color, 0.68);
        diamond(c, x, y, a.size * z * 0.58, a.color);
      }
    }
    this.flakes = this.flakes.filter((a) => a.age < a.life);
    c.globalAlpha = 1;
    if (this.pulse > 0) {
      const p = this.project(f, this.wave);
      c.globalAlpha = this.pulse * 2.9;
      circle(c, p.x, p.y, z * (175 - this.pulse * 500), this.wave.color, 2);
      glow(c, p.x, p.y, z * 145, this.wave.color, 0.65);
      c.globalAlpha = 1;
      this.pulse -= dt;
    }
    for (const a of this.texts) {
      a.age += dt;
      const p = this.project(f, a);
      c.globalAlpha = clamp((1.75 - a.age) * 2, 0, 1);
      label(
        c,
        a.text,
        clamp(p.x, 95, this.w - 95),
        clamp(p.y - a.age * 50, this.portrait ? 230 : 95, this.h - 104),
        clamp(z * 21, 15, 22),
        a.color,
      );
    }
    this.texts = this.texts.filter((a) => a.age < 1.75);
    c.globalAlpha = 1;
    if (this.warp > 0) {
      this.warp -= dt;
      const n = Math.max(0, this.warp);
      c.globalAlpha = n;
      glow(c, this.cx, this.cy, this.w, '#cdfcff');
      for (let i = 0; i < 100; i++) {
        const a = i * 2.4,
          r = (1 - n) * this.w * ((i % 17) / 18 + 0.2),
          x = Math.cos(a) * r,
          y = Math.sin(a) * r;
        line(c, this.cx + x, this.cy + y, this.cx + x * 1.7, this.cy + y * 1.7, '#8feeff');
      }
      c.globalAlpha = 1;
    }
  }
  map(f) {
    const c = this.radar;
    c.clearRect(0, 0, 256, 256);
    c.save();
    c.translate(128, 128);
    glow(c, 0, 0, 128, '#146696', 0.23);
    for (let i = 1; i <= 3; i++) circle(c, 0, 0, i * 38, '#6adfff40', 1.6);
    for (let i = 0; i < 60; i++) {
      c.rotate(tau / 60);
      line(c, 0, 118, 0, i % 5 ? 122 : 126, i % 5 ? '#74b8d455' : '#a0e6ffbc', 2);
    }
    for (const a of [0, Math.PI / 2]) {
      c.rotate(a);
      line(c, -114, 0, 114, 0, '#62c6df38', 1.4);
    }
    c.rotate(-Math.PI / 2);
    for (let i = 0; i < 36; i++) {
      const a = this.t * 1.16 - i * 0.025;
      line(c, 0, 0, 114 * Math.cos(a), 114 * Math.sin(a), i ? '#45dfff07' : '#53ebff99', i ? 3 : 2);
    }
    const blip = (r, signal) => {
      const p = relative(f, r);
      if (p.d > 1500 && !signal) return;
      const scale = Math.min(0.074, 107 / (p.d || 1));
      const x = p.x * scale,
        y = p.y * scale;
      if (r === f.target || signal) circle(c, x, y, 10, '#ffcf6f', 2);
      diamond(
        c,
        x,
        y,
        signal ? 6 : 3.8,
        signal ? (r === f.cache ? '#ef85ff' : 'white') : f.foes ? '#ff5447' : ores[r.kind].color,
      );
    };
    if (f.foes) {
      for (const r of f.foes) blip(r, false);
      if (f.target) blip(f.target, true);
      if (f.cache) blip(f.cache, true);
      c.restore();
      return;
    }
    for (const r of f.rocks) if (!r.clock) blip(r, false);
    for (const r of [...f.rivals, ...f.raiders]) {
      const p = relative(f, r),
        k = Math.min(0.074, 108 / (p.d || 1));
      const x = p.x * k,
        y = p.y * k;
      if (r.name) circle(c, x, y, 6, '#57ffbf', 3);
      else {
        circle(c, x, y, 9, '#ff5b6a', 2);
        diamond(c, x, y, 5, '#ff524e');
      }
    }
    if (!f.discovered && f.scanLeft > 0) blip(f.signal, true);
    const port = relative(f, station),
      k = Math.min(0.074, 104 / (port.d || 1));
    circle(c, port.x * k, port.y * k, 7, '#fff', 3);
    c.rotate(f.angle);
    c.fillStyle = 'white';
    c.beginPath();
    c.moveTo(14, 0);
    c.lineTo(-9, 9);
    c.lineTo(-4, 0);
    c.lineTo(-9, -9);
    c.fill();
    c.restore();
  }
  battle(b, dt) {
    const { c, dpr, w, h } = this;
    this.cx = w * 0.5;
    this.cy = h * (this.portrait ? 0.555 : 0.51);
    this.zoom = this.portrait ? Math.min(w / 1070, h / 1470) : Math.min(w / 1610, h / 1050);
    this.t += dt;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.backdrop(b);
    c.fillStyle = '#00071d52';
    c.fillRect(0, 0, w, h);
    battleArt(this, b, { assets, glow, line, circle, label, corners, sprite });
    this.effects(b, dt);
    this.map(b);
  }
  traffic(f) {
    const { c, t, w, h, cx, cy, zoom: z } = this;
    const project = (o) => this.project(f, o);
    const beam = (a, b, tint, size) => {
      line(c, a.x, a.y, b.x, b.y, tint + '27', size * 5);
      line(c, a.x, a.y, b.x, b.y, tint, size * 1.8);
      line(c, a.x, a.y, b.x, b.y, '#f3ffff', size * 0.55);
    };
    for (const m of f.rivals) {
      const p = project(m),
        r = m.target;
      if (p.x < -220 || p.x > w + 220 || p.y < -220 || p.y > h + 220) continue;
      if (m.cutting && r) {
        const q = project(r),
          edge = r.r * z;
        if (Math.hypot(p.x - q.x, p.y - q.y) < 360 * z) {
          const a = Math.atan2(p.y - q.y, p.x - q.x);
          const end = { x: q.x + Math.cos(a) * edge * 0.68, y: q.y + Math.sin(a) * edge * 0.68 };
          beam(p, end, '#12f2b0', 1.5 + Math.sin(t * 42) * 0.25);
          glow(c, end.x, end.y, 22 * z, '#35ffae');
          circle(c, q.x, q.y, edge + 10, '#48ffbd4a', 1);
          circle(c, q.x, q.y, edge + 10, '#49ffc0', 3, -Math.PI / 2, tau * m.cut - Math.PI / 2);
        }
      }
      const size = Math.max(32, 86 * z),
        mx = Math.cos(m.angle),
        my = Math.sin(m.angle);
      glow(c, p.x - mx * size * 0.46, p.y - my * size * 0.46, size * 0.53, '#29ffa8', 0.84);
      line(c, p.x, p.y, p.x - mx * size * 0.95, p.y - my * size * 0.95, '#51ffd8bc', 3);
      sprite(c, 1 + (m.index % 2), p.x, p.y, size, m.angle + Math.PI / 2, true);
      if (p.x > 39 && p.x < w - 39 && Math.hypot(p.x - cx, p.y - cy) > size * 1.05) {
        const tag =
          m.target === f.target && f.working
            ? 'RACE · ' + Math.floor(m.cut * 100) + '%'
            : 'RIVAL · ' + m.name;
        const y = p.y - size * 0.6 - 9;
        c.fillStyle = '#04191ce6';
        c.beginPath();
        c.roundRect(p.x - 38, y - 12, 76, 18, 4);
        c.fill();
        label(c, tag, p.x, y + 1, 10, '#7fffc8');
      }
    }
    for (const o of f.raiders) {
      const p = project(o),
        size = Math.max(38, (o.kind === 2 ? 124 : 98) * z);
      const dx = p.x - cx,
        dy = p.y - cy;
      const edge = Math.max(Math.abs(dx) / (w * 0.45), Math.abs(dy) / (h * 0.29));
      if (edge > 1) {
        c.save();
        c.translate(cx + dx / edge, cy + dy / edge);
        c.rotate(Math.atan2(dy, dx));
        c.fillStyle = '#ff585d';
        c.beginPath();
        c.moveTo(10, 0);
        c.lineTo(-6, 7);
        c.lineTo(-2, 0);
        c.lineTo(-6, -7);
        c.fill();
        c.restore();
      }
      if (o.aim) {
        const a = o.aim.angle,
          l = 560 * z;
        c.setLineDash([7, 5]);
        line(
          c,
          p.x,
          p.y,
          p.x + Math.cos(a) * l,
          p.y + Math.sin(a) * l,
          o.shot > 0.36 ? '#ff776b96' : '#ff554f',
          2,
        );
        c.setLineDash([]);
        circle(c, p.x, p.y, size * 0.62, '#ff8c72', 2, -Math.PI / 2, tau * (1 - o.shot / 0.85) - Math.PI / 2);
      }
      glow(c, p.x, p.y, size * 0.87, o.hit ? '#ffe79d' : '#fe2e49', o.hit ? 0.85 : 0.51);
      raider(c, assets.raiders, o.kind, p.x, p.y, size, o.angle);
      if (f.firing && (f.lock || f.closest()) === o) corners(c, p.x, p.y, size * 0.54, '#ff887d', 9);
      const width = Math.max(38, size * 0.7),
        y = p.y - size * 0.59 - 9;
      c.fillStyle = '#170912ef';
      c.fillRect(p.x - width / 2 - 2, y - 2, width + 4, 9);
      c.fillStyle = '#ff4952';
      c.fillRect(p.x - width / 2, y, (width * o.hp) / o.max, 5);
    }
    for (const tr of f.traces) {
      const a = project(tr.from),
        b = project(tr.to);
      c.save();
      c.globalAlpha = tr.life / 0.115;
      beam(a, b, ['#5ddfff', '#ffc058', '#d696ff'][tr.gun], 2.3);
      if (tr.gun === 1)
        for (const k of [-1, 1]) beam(a, { x: b.x + 14 * k, y: b.y - 17 * k }, '#ffac44', 1.45);
      c.restore();
    }
    for (const shot of f.shots) {
      const p = project(shot);
      glow(c, p.x, p.y, 21, '#ff4333');
      beam(p, { x: p.x - shot.vx * z * 0.09, y: p.y - shot.vy * z * 0.09 }, '#ff5132', 3.7);
    }
    if (f.raid) {
      circle(c, cx, cy, 83 * z, '#142139b3', 4);
      circle(
        c,
        cx,
        cy,
        83 * z,
        f.flash ? '#ff4534' : f.boost ? '#8dfff9' : '#9bffdb',
        3,
        -Math.PI / 2,
        (tau * f.integrity) / f.maxHp - Math.PI / 2,
      );
    }
    if (f.flash) glow(c, cx, cy, 150 * z, '#ff4d24', Math.min(1, f.flash * 3));
  }
  draw(f, dt) {
    const { c, dpr } = this;
    this.follow(f, dt);
    this.t += dt;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.backdrop(f);
    this.belt(f);
    this.traffic(f);
    this.pilot(f);
    this.effects(f, dt);
    this.map(f);
  }
}
