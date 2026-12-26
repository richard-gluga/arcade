import { construction, workOverlay } from './work-view.js';
import { districts } from './districts.js';
import { modelName } from './construction.js';
import { siteOverlay } from './site-overlay.js';
import { bootprints, markers, suit, drawRoom } from './astronaut.js';
import { craters } from './surface.js';
import { createEffects } from './effects.js';
import { createLighting } from './lighting.js';
import { terrain, marks, cellCenter, radius } from './terrain.js';
import { colonySites } from './frontier.js';
import { blueprints, field, random, dist, clamp, connection, reach, scanRange } from './simulation.js';
const sprites = {},
  elevation = 0.579,
  vertical = 0.815;
const extents = {
  elevator: [13, 3],
  arcology: [13, 3],
  observatory: [13, 3],
  rocket: [10, 2],
  crate: [2, 0.22],
  flag: [3.4, 0.8],
  crew: [1.6, 0.36],
  mast: [7, 1.67],
  lamps: [8.5, 1.32],
};
const named = [
  ...Object.keys(blueprints).filter((k) => !districts[k]),
  'wreck',
  'station',
  'tube',
  'vault',
  'gate',
  'earth',
  'shuttle',
  'capsule',
  'rock',
  'rock1',
  'rock2',
  'rock3',
  'rock4',
  'rock5',
  'silicon',
  'regolith',
  'helium',
  'rare',
  'floe',
  'basin',
  'ares',
  'lamps',
  'mast',
  'ice',
  'gas',
  'ore',
  'relic',
  'mare',
  'crew',
  'suit',
  'flag',
  'crate',
  ...Array.from({ length: 16 }, (_, i) => 'rover' + i),
];
function getSprite(key, onLoad) {
  if (!sprites[key]) {
    const image = (sprites[key] = new Image());
    if (onLoad) image.addEventListener('load', onLoad, { once: true });
    image.src = './art/' + key + '.webp';
  }
  return sprites[key];
}
// An offline guest can place a module before a requested angle has downloaded.
window.addEventListener('online', () => {
  for (const image of Object.values(sprites))
    if (image.complete && !image.naturalWidth) image.src = image.src;
});
export const ready = Promise.all(named.map((key) => getSprite(key).decode()));
const rng = random(1986);
const rocks = [];
for (let i = 0; i < 660; i++) {
  const x = rng() * 100 - 50,
    y = rng() * 100 - 50,
    size = 0.16 + rng() ** 4 * 1.09;
  if (Math.hypot(x, y) < 8) continue;
  for (let j = 0; j < 4; j++)
    rocks.push({
      kind: ['rock', 'rock1', 'rock2', 'rock3', 'rock4', 'rock5'][(i + j) % 6],
      x: x + (rng() - 0.5) * 2,
      y: y + (rng() - 0.5) * 2,
      size: size * (j ? rng() * 0.45 : 1),
    });
}
const starfield = Array.from({ length: 600 }, () => [rng(), rng(), rng() * 1.9]);
const props = [
  ['flag', 2.67, 0.74, 1.22],
  ['lamps', -2.33, 3.35, 0.75],
  ['lamps', 6.62, 1.68, 0.86],
  ['lamps', 0.71, -5.86, 0.79],
  ['mast', -5.94, -3.51, 1.02],
  ['crate', -3, 1.84, 0.88],
  ['crate', -3.56, 1.29, 0.75],
  ['crate', -3.5, 1.96, 0.75],
  ['crate', 6.65, 0.28, 0.79],
  ['crate', 7.23, 0.7, 0.75],
  ['crate', -5.23, -2.89, 0.87],
].map(([kind, x, y, size]) => ({ kind, x, y, size }));
const tiles = { lake: 'ice' };
const rgb = {
  wreck: '#ff8667',
  station: '#81ffc9',
  tube: '#e6a2ff',
  vault: '#79d9ff',
  gate: '#86ffc4',
  lake: '#85edff',
  helium: '#ff98a7',
  silicon: '#a2edff',
  regolith: '#d9ced1',
  rare: '#6af7a3',
  ore: '#ffad56',
  ice: '#6ce7ff',
  gas: '#e393ff',
  relic: '#ffe673',
};
export function createMap(canvas, radar, refresh) {
  const c = canvas.getContext('2d', { alpha: false }),
    m = radar.getContext('2d');
  const light = createLighting(c, project);
  const particles = createEffects(c, sprites, light, project);
  const cam = { x: 0, y: 0, zoom: 1 };
  let w,
    h,
    ox,
    oy,
    u,
    dpr,
    nextRadar = 0,
    time = 0,
    fx = [],
    trail = [],
    prints = [],
    pattern,
    martian;
  // Prefer full detail. A single slow frame (loading a sprite, saving, etc.)
  // shouldn't trigger a resize, and recovery needs sustained spare time.
  const detail = [1, 0.84, 0.7];
  let level = 0,
    elapsed = 0,
    samples = 0,
    smooth = 0;
  function adapt(dt) {
    if (!dt) return;
    elapsed += Math.min(dt, 0.05);
    samples++;
    if (elapsed < 0.75) return;
    const fps = samples / elapsed;
    smooth = fps > 58 ? smooth + elapsed : 0;
    if (fps < 48 && level < detail.length - 1) level++;
    else if (smooth >= 12 && level > 0) {
      level--;
      smooth = 0;
    }
    elapsed = samples = 0;
  }
  function resize() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    // The HUD stays at native resolution. Bound the terrain buffer even on
    // large Retina screens where DPR 2 otherwise quadruples the fill cost.
    const pixels = Math.max(1, w * h);
    const full = Math.min(2, devicePixelRatio, Math.sqrt((1920 * 1080) / pixels));
    // Small phone viewports can already be under the lowest pixel budget.
    dpr = Math.min(full, Math.max(full * detail[level], Math.sqrt((960 * 540) / pixels)));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ox = w / 2;
    oy = h * (w < 670 && h > w ? 0.54 : 0.551);
    u = Math.min(Math.max(w / 25.5, Math.min(w / 18.6, 43)), h / 14.8) * cam.zoom;
  }
  function project(p) {
    return { x: ox + (p.x - cam.x) * u, y: oy + (p.y - cam.y) * u * elevation };
  }
  function world(x, y) {
    return { x: (x - ox) / u + cam.x, y: (y - oy) / (u * elevation) + cam.y };
  }
  function pan(x, y, site) {
    const edge = radius(site);
    cam.x = clamp(x, edge, -edge);
    cam.y = clamp(y, edge, -edge);
  }
  function zoom(delta) {
    cam.zoom = clamp(cam.zoom * delta, 2.4, 0.48);
    resize();
  }
  function center() {
    pan(0, 0, 0);
    cam.zoom = 1;
    resize();
  }
  function effect(key, p) {
    fx.push({ key, x: p.x, y: p.y, age: 0 });
  }
  function ring(p, r, stroke, width = 2, stretch = elevation, fill = '') {
    c.beginPath();
    c.ellipse(p.x, p.y, r, r * stretch, 0, 0, Math.PI * 2);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    c.strokeStyle = stroke;
    c.lineWidth = width;
    c.stroke();
  }
  function line(points, color, width, dash = [], ctx = c) {
    ctx.beginPath();
    for (const p of points) ctx.lineTo(p.x, p.y);
    ctx.setLineDash(dash);
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
    ctx.setLineDash([]);
  }
  function glow(x, y, r, color) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'transparent');
    c.fillStyle = g;
    c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  function sprite(b, illuminate = false, ctx = c) {
    const p = project(b),
      key = b.id != null ? tiles[b.kind] || b.kind : b.kind,
      view = b.rotation ? modelName(b) : key,
      size = (b.size || 1) * u;
    const [span, z] =
      extents[key] ||
      (key.startsWith('rig') ? [7, 0.85] : null) ||
      (key.startsWith('rover')
        ? [6, 0.72]
        : blueprints[key] || ['wreck', 'station', 'tube', 'vault', 'gate'].includes(key)
          ? [9.6, 1]
          : [4.6, 0.52]);
    const d = size * span;
    if (p.x < -d / 2 || p.x > w + d / 2 || p.y < -d / 2 || p.y > h + d) return;
    if (illuminate) {
      // Prefetch only the night views of structures that actually enter the viewport.
      const nightView = blueprints[key] ? getSprite('night-' + view, refresh) : null;
      light.illuminate(b, span, z, nightView);
      return;
    }
    const variant = getSprite(view, refresh);
    const image = variant.naturalWidth ? variant : getSprite(key, refresh);
    if (!image.naturalWidth) return;
    if (blueprints[key]) light.structure(b, p, span, z, image, false);
    else if (image.naturalWidth) ctx.drawImage(image, p.x - d / 2, p.y - d / 2 - z * vertical * size, d, d);
  }
  function deck() {
    const center = project({ x: 0, y: 0 });
    const d = u * 2.5;
    c.save();
    c.translate(center.x, center.y);
    c.scale(1, elevation);
    c.fillStyle = '#111d2c';
    c.fillRect(-u * 20, -u * 20, u * 40, u * 40);
    for (let i = -8; i < 8; i++)
      for (let j = -8; j < 8; j++) {
        const x = i * d,
          y = j * d;
        c.fillStyle = (i + j) % 2 ? '#304155' : '#35485e';
        c.fillRect(x + 1, y + 1, d - 2, d - 2);
        c.fillStyle = '#536479';
        c.fillRect(x + 2, y + 1, d - 4, 2);
        if (i % 3 === 0) {
          c.fillStyle = '#0e2032';
          c.fillRect(x + 5, y + 6, 9, d - 12);
          c.fillStyle = '#79e5ff';
          c.fillRect(x + 8, y + 10, 3, d - 20);
        }
      }
    for (let i = 1; i < 4; i++) {
      ring({ x: 0, y: 0 }, u * 5 * i, '#93c6df77', 2, 1);
    }
    c.restore();
  }
  function ground(site, c) {
    const p = project({ x: 0, y: 0 }),
      d = 40 * u;
    c.save();
    c.translate(p.x, p.y);
    c.scale(d / 2048, (d * elevation) / 2048);
    c.translate(-1024, -1024);
    if (site) {
      c.translate(1024, 1024);
      c.rotate(site * 1.56);
      c.translate(-1024, -1024);
    }
    if (site === 4) {
      c.scale(2, 2);
      martian ??= c.createPattern(sprites.ares, 'repeat');
      c.fillStyle = martian;
    } else {
      pattern ??= c.createPattern(sprites.mare, 'repeat');
      c.fillStyle = pattern;
    }
    if (site) c.fillRect(-4096, -4096, 10240, 10240);
    else
      c.fillRect(
        1024 - (p.x / d) * 2048,
        1024 - (p.y / (d * elevation)) * 2048,
        (w / d) * 2048 + 1,
        (h / (d * elevation)) * 2048 + 1,
      );
    c.restore();
    if (site) {
      c.fillStyle = ['', '#a044184a', '#007aaa4d', '#8a345747', '#5523000d', '#334960a8', '#12082abe'][site];
      c.fillRect(0, 0, w, h);
    }
    if (site === 5) deck();
    const e = radius(site);
    c.setLineDash([8, 10]);
    c.strokeStyle = '#ffa666bd';
    c.lineWidth = 2;
    c.strokeRect(p.x - u * e, p.y - u * e * elevation, u * e * 2, u * e * 2 * elevation);
    c.setLineDash([]);
  }
  function environment(s, objects, c) {
    if (s.site) return;
    const polar = project({ x: 0, y: -88 }).y;
    if (polar > 0) {
      const grad = c.createLinearGradient(0, polar - 10 * u, 0, polar + 3 * u);
      grad.addColorStop(0, '#091433b8');
      grad.addColorStop(1, '#10244300');
      c.fillStyle = grad;
      c.fillRect(0, 0, w, h);
    }
    for (const b of terrain(s.x.seed).features) {
      const p = project(b),
        d = b.r * u;
      if (p.x < -d || p.x > w + d || p.y < -d || p.y > h + d) continue;
      if (b.kind === 'crater') {
        const size = d / 0.305;
        if (d > 0)
          c.drawImage(sprites.basin, p.x - size / 2, p.y - (size * elevation) / 2, size, size * elevation);
      } else objects.push({ ...b, kind: 'rock' + (1 + (Math.floor(b.r * 2) % 5)), size: b.r });
    }
    for (const v of terrain(s.x.seed).deposits)
      if (v.kind === 'lake' && dist(v, cam) < 36) {
        const p = project(v),
          d = 9 * u;
        c.drawImage(sprites.floe, p.x - d / 2, p.y - (d * elevation) / 2, d, d * elevation);
      }
  }
  let fog, charted;
  function drawFog(s) {
    if (s.x.hazard === 'radiation') {
      c.fillStyle = '#ce570034';
      c.fillRect(0, 0, w, h);
    }
    if (charted !== s.x.fog) {
      charted = s.x.fog;
      fog = new Set(charted);
    }
    const first = world(0, 0),
      last = world(w, h);
    const low = (n) => Math.max(0, Math.floor((n + 160) / 8));
    const high = (n) => Math.min(39, Math.floor((n + 160) / 8));
    c.fillStyle = '#0b172bba';
    for (let y = low(first.y); y <= high(last.y); y++)
      for (let x = low(first.x); x <= high(last.x); x++) {
        const j = y * 40 + x;
        if (fog.has(j)) continue;
        const q = project(cellCenter(j));
        c.fillRect(q.x - 4 * u, q.y - 4 * u * elevation, 8 * u + 1, 8 * u * elevation + 1);
      }
  }
  // Routes change on construction, damage, repair or a new survey, never
  // just because a vehicle moved or the camera zoomed.
  let layout;
  function layoutFor(s, base, points) {
    if (
      layout &&
      layout.base === base &&
      layout.entries.length === base.length &&
      layout.seen === s.seen.length &&
      layout.entries.every((entry, i) => entry.b === base[i] && entry.broken === entry.b.broken)
    )
      return layout;
    const seen = new Set(s.seen);
    const resources = points.filter(
      (t) =>
        seen.has(t.id) && ['ore', 'ice', 'silicon', 'rare', 'gas', 'regolith', 'helium'].includes(t.kind),
    );
    const plants = base.filter((t) =>
      ['splitter', 'smelter', 'foundry', 'refinery', 'robotics'].includes(t.kind),
    );
    const rail = base.some((t) => !t.broken && ['rail', 'drone'].includes(t.kind));
    const transport = [];
    const entries = base.map((b, i) => {
      if (!b.broken && !s.site) {
        if (b.kind === 'rail' || (b.kind === 'outpost' && rail)) transport.push({ b });
        if (['belt', 'drone', 'crawler'].includes(b.kind)) {
          let closest,
            limit = b.kind === 'belt' ? 10 : Infinity;
          for (const t of b.kind === 'belt' ? plants : resources) {
            const d = dist(t, b);
            if (d < limit) {
              limit = d;
              closest = t;
            }
          }
          if (closest) transport.push({ b, closest });
        }
      }
      return { b, broken: b.broken, link: connection(base, b, b.kind, i) };
    });
    const fittings = s.site ? [] : props.filter((v) => !base.some((b, i) => i >= 5 && dist(b, v) < 2.3));
    layout = { base, entries, seen: s.seen.length, transport, fittings };
    return layout;
  }
  function transport(base, objects, routes) {
    const hub = base[0];
    for (const { b, closest } of routes) {
      if (!closest) {
        const path = [project(hub), project(b)];
        line(path, '#0a293b9e', 4);
        line(path, '#83fcf3b0', 1.6, [8, 6]);
        const f = (time * 0.095) % 1;
        objects.push({ x: b.x * f, y: b.y * f, kind: 'crate', size: 0.72 });
        continue;
      }
      const f = 0.5 + 0.5 * Math.sin(time * 0.87);
      const kind = b.kind === 'drone' ? 'rig4_2' : b.kind === 'crawler' ? 'rig1_10' : 'crate';
      if (kind === 'crate') line([project(b), project(closest)], '#ffb36caa', u * 0.17, [5, 3]);
      objects.push({ kind, size: 0.66, x: b.x + (closest.x - b.x) * f, y: b.y + (closest.y - b.y) * f });
    }
  }
  function rim(site) {
    // The rover's survey boundary sits just inside the ragged edge of each asteroid.
    const origin = project({ x: 0, y: 0 });
    c.save();
    c.beginPath();
    c.rect(0, 0, w, h);
    for (let i = 0; i <= 96; i++) {
      const a = (i * Math.PI) / 48;
      const rad =
        (site === 5 ? 19.25 : 19.55 + 0.54 * Math.sin(13 * a + site) + 0.39 * Math.cos(21 * a - site)) /
        Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)));
      const x = origin.x + u * rad * Math.cos(a),
        y = origin.y + elevation * u * rad * Math.sin(a);
      if (i) c.lineTo(x, y);
      else c.moveTo(x, y);
    }
    c.closePath();
    c.clip('evenodd');
    c.fillStyle = '#070c1a';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#bacfea';
    for (const [x, y, r] of starfield) c.fillRect(x * w, y * h, r, r);
    c.restore();
  }
  function shaft(a, b, visible) {
    const path = [project(a), project(b)];
    if (visible) line(path, '#151338cc', Math.max(6, u * 0.34));
    line(path, visible ? '#c4adff' : '#c0a0ff9c', visible ? 3 : 1.7, [8, 6]);
  }
  function treads(points, ctx = c) {
    for (const offset of [-0.65, 0.65]) {
      const path = points.map((v, i) => {
        const next = points[Math.min(i + 1, points.length - 1)],
          prev = points[Math.max(i - 1, 0)];
        const a = Math.atan2(next.y - prev.y, next.x - prev.x);
        return project({ x: v.x - Math.sin(a) * offset, y: v.y + Math.cos(a) * offset });
      });
      line(path, '#ccc3b552', u * 0.297, [], ctx);
      line(path, '#171d3188', u * 0.244, [], ctx);
      line(path, '#b3b2b778', u * 0.204, [u * 0.062, u * 0.07], ctx);
      line(path, '#161d3130', u * 0.073, [], ctx);
    }
  }
  const route = Array.from({ length: 60 }, (_, j) => ({
    x: -4.3 - j * 0.21,
    y: 5.15 + Math.sin(j * 0.075) * 2.48 + j * 0.109,
  }));
  function marker(p, color, letter, rad = 13) {
    const q = { x: p.x, y: p.y - 5 * Math.sin(time * 2) - 1.43 * u };
    line(
      [
        { x: q.x, y: q.y + rad },
        { x: p.x, y: p.y - u * 0.43 },
      ],
      color,
      1,
    );
    ring(q, rad, color, 1.5, 1, '#11202df2');
    c.textAlign = 'center';
    c.fillStyle = color;
    c.font = 'bold 15px Space, sans-serif';
    c.fillText(letter, q.x, q.y + 5);
  }
  // Blit the lunar surface at native canvas scale. Draw an extra border
  // so panning and driving normally just change the source rectangle.
  const land = document.createElement('canvas');
  const groundContext = land.getContext('2d', { alpha: false });
  let patch;
  function drawGround(s, base) {
    const border = Math.ceil(120 * dpr);
    const cx = project({ x: 0, y: 0 });
    const dx = patch ? Math.round((patch.x - cx.x) * dpr) : 0;
    const dy = patch ? Math.round((patch.y - cx.y) * dpr) : 0;
    if (
      !patch ||
      patch.base !== base ||
      patch.scale !== u ||
      patch.ratio !== dpr ||
      patch.width !== w ||
      patch.height !== h ||
      patch.count !== base.length ||
      patch.last !== base.at(-1) ||
      Math.abs(dx) > border ||
      Math.abs(dy) > border
    ) {
      const width = canvas.width + 2 * border,
        height = canvas.height + 2 * border;
      if (land.width !== width || land.height !== height) {
        land.width = width;
        land.height = height;
      }
      const drawn = {
        base,
        scale: u,
        ratio: dpr,
        x: cx.x,
        y: cx.y,
        width: w,
        height: h,
        count: base.length,
        last: base.at(-1),
      };
      const offset = border / dpr;
      // Use the same projection as the moving objects, including the guide offset.
      const oldX = ox,
        oldY = oy;
      w = width / dpr;
      h = height / dpr;
      ox += offset;
      oy += offset;
      try {
        groundContext.setTransform(dpr, 0, 0, dpr, 0, 0);
        ground(0, groundContext);
        treads(route, groundContext);
        const objects = [];
        environment(s, objects, groundContext);
        scenery(s, base, objects);
        objects.sort((a, b) => a.y - b.y);
        for (const b of objects) sprite(b, false, groundContext);
        patch = drawn;
      } finally {
        w = drawn.width;
        h = drawn.height;
        ox = oldX;
        oy = oldY;
      }
    }
    c.save();
    c.resetTransform();
    c.drawImage(
      land,
      Math.round((cx.x - patch.x) * dpr) - border,
      Math.round((cx.y - patch.y) * dpr) - border,
    );
    c.restore();
    drawFog(s);
  }
  function scenery(s, base, objects) {
    if (s.site !== 5)
      for (const v of rocks) {
        const x = v.x + 100 * Math.round((cam.x - v.x) / 100);
        if (Math.abs(x - cam.x) > w / u / 2 + 3) continue;
        const y = v.y + 100 * Math.round((cam.y - v.y) / 100);
        if (Math.abs(y - cam.y) > h / u + 3) continue;
        if (!base.some((b) => Math.abs(b.x - x) < 2.76 && Math.hypot(b.x - x, b.y - y) < 2.76))
          objects.push({ ...v, x, y });
      }
  }
  function draw(
    s,
    dt,
    { tool, plan, rotation, pinned, hover, target, moving, underground, room, route: walkPath, sidebar = 0 },
  ) {
    adapt(dt);
    resize();
    // Keep the rover and its nearby deposits in the playable area beside the guide.
    ox += sidebar / 2;
    time += dt;
    if (room) {
      const top = document.querySelector('header').getBoundingClientRect().bottom,
        bottom = document.querySelector('#dock').getBoundingClientRect().top;
      u = Math.min(w / 10.72, (bottom - top) / 7.5);
      cam.x = cam.y = 0;
      oy = (top + bottom) / 2 + 0.815 * u;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawRoom(
        c,
        getSprite('room-' + room.art, refresh),
        sprites.suit,
        room,
        project,
        u,
        w,
        h,
        time,
        moving,
        target,
      );
      return;
    }
    const r = s.rover;
    if (r.driving) {
      const a = 1 - Math.exp(-dt * 7);
      pan(cam.x + (r.x - cam.x) * a, cam.y + (r.y - cam.y) * a, s.site);
      if (!s.x.walking && s.x.vehicle !== 4 && moving && (!trail.length || dist(r, trail.at(-1)) > 0.17)) {
        trail.push({ ...r });
        if (trail.length > 180) trail.shift();
      }
    }
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const night = light.begin(s, time, u, w, h, dpr);
    const objects = [],
      points = field(s);
    const base = s.site ? colonySites(s, points) : s.buildings;
    const { entries, transport: routes, fittings } = layoutFor(s, base, points);
    if (!s.site) drawGround(s, base);
    else {
      ground(s.site, c);
      scenery(s, base, objects);
    }
    if (trail.length > 1) treads(trail);
    if (!s.site) transport(base, objects, routes);
    const inView = (b, margin) =>
      Math.abs(b.x - cam.x) < Math.max(ox, w - ox) / u + margin &&
      Math.abs(b.y - cam.y) < Math.max(oy, h - oy) / (u * elevation) + margin;
    const local = base.filter((b) => inView(b, 10));
    const views = new Set(local.map((b) => (night === 1 && b.broken ? 'broken-' : '') + modelName(b)));
    light.reserve(views.size + (tool ? 1 : 0));
    objects.push(...local);
    if (!s.site)
      for (const j of s.work) {
        if (j.op === 'build' && inView(j.key, 10)) objects.push({ ...j.key, siteJob: j });
      }
    const visible = points.filter((v) => inView(v, 5));

    // Cables and a stamped apron tie the starter equipment into the base.
    for (const prop of fittings) {
      if (!['lamps', 'mast'].includes(prop.kind)) continue;
      const p = project(prop),
        q = project(base[0]);
      if (Math.abs(q.x) > w + u * 10 || Math.abs(q.y) > h + u * 10) continue;
      for (let i = 0; i < 2; i++) {
        c.beginPath();
        c.moveTo(p.x, p.y);
        c.bezierCurveTo(p.x - u, p.y + u * 0.13 + i * 4, q.x - u * 0.7, q.y + u * (1 + i * 0.08), q.x, q.y);
        c.lineWidth = u * 0.047;
        c.strokeStyle = i ? '#151d28' : '#7a4026';
        c.stroke();
      }
    }
    for (let i = 1; i < base.length; i++) {
      const b = base[i];
      if (!inView(b, 14)) continue;
      const route = entries[i].link;
      if (route) {
        if (route.type === 'power') light.cable(route.parent, b);
        else if (route.type === 'corridor') light.corridor(route.parent, b);
        else shaft(route.parent, b, underground || !!tool);
      }
      if (underground && ['rail', 'tunnel', 'outpost'].includes(b.kind) && route?.parent !== base[0])
        shaft(base[0], b, true);
    }
    if (underground) {
      c.fillStyle = '#00192985';
      c.fillRect(0, 0, w, h);
      for (const b of base)
        if (b.kind === 'tunnel') ring(project(b), u * 6, '#6dfef199', 2, elevation, '#0cffee18');
    }
    if (!s.site) {
      objects.push(...fittings);
      for (let i = 0; i < Math.min(6, s.stock.crew - 1); i++) {
        const a = time * (0.08 + 0.015 * i) + i * 2.4;
        const p = {
          kind: 'crew',
          x: Math.cos(a) * (3.25 + i * 0.25),
          y: Math.sin(a) * 3.35 + 0.025 * Math.sin(time * 8 + i),
          size: 0.8,
        };
        if (!local.some((b) => b !== base[0] && dist(b, p) < 1.85) && dist(r, p) > 1) objects.push(p);
      }
    }
    if (tool) {
      c.fillStyle = '#0a172c46';
      c.fillRect(0, 0, w, h);
      for (const b of base)
        if (!b.broken && inView(b, reach(b))) {
          c.setLineDash([5, 7]);
          ring(
            project(b),
            u * reach(b),
            b.kind === 'tunnel' ? '#c0a0ffaa' : '#ade8ff75',
            1,
            elevation,
            '#83d3ff08',
          );
          c.setLineDash([]);
        }
      for (let x = Math.floor(cam.x - w / u / 2); x < cam.x + w / u / 2; x++)
        for (let y = Math.floor(cam.y - h / u); y < cam.y + h / u; y++) {
          const p = project({ x, y });
          c.fillStyle = '#edf7ff88';
          c.fillRect(p.x - 1, p.y - 1, 2, 2);
        }
    }
    for (const v of visible) {
      const p = project(v);
      if (!s.seen.includes(v.id)) {
        if (r.driving || (!s.site && v.id < 3)) {
          const radius = 10 + Math.sin(time * 2.5 + v.id) * 4;
          ring(p, radius, '#ffc178b8', 1.5);
          ring(p, 3, '#ffce82', 1, elevation, '#ffbd5a');
        }
      } else if (!s.taken.includes(v.id) || ['station', 'tube', 'vault', 'gate', 'wreck'].includes(v.kind)) {
        glow(p.x, p.y, u, rgb[v.kind]);
        objects.push(s.site === 5 ? { ...v, kind: 'crate', size: 1.75 } : v);
        ring(p, u * (0.99 + 0.09 * Math.sin(time * 3)), rgb[v.kind], 1.6);
      } else if (tool === 'mine' && !s.site && v.kind !== 'relic')
        ring(p, u * 0.98, rgb[v.kind], 3, elevation, rgb[v.kind] + '66');
    }
    const pos = s.x.walking ? s.x.parked : r;
    const car = {
      ...pos,
      kind: (s.x.vehicle ? 'rig' + s.x.vehicle + '_' : 'rover') + pos.heading,
      size: r.driving ? 0.96 : 0.82,
    };
    if (s.x.walking) bootprints(c, project, prints, r, u);

    light.shadeTerrain(local, fittings, car, r.driving && !s.x.walking);
    objects.push(car);
    if (!r.driving && !tool) {
      c.setLineDash([6, 5]);
      ring(project(r), u * 1.53, '#ffb36ca5', 1.5);
      c.setLineDash([]);
    }
    if (hover && !tool && !r.driving)
      ring(project(hover), u * (hover.kind === 'hub' ? 2.5 : 2.1), '#ffe1b8', 2);
    if (target) ring(project(target), 0.4 * u, '#77f5fc');
    objects.sort((a, b) => a.y - b.y);
    for (const b of objects) {
      if (b.siteJob) construction(c, project(b), u, b.siteJob, () => sprite(b));
      else if (b.broken) {
        c.globalAlpha = 0.72;
        sprite(b);
        c.globalAlpha = 1;
      } else if (night < 1 || !sprites['night-' + modelName(b)]?.naturalWidth) sprite(b);
    }
    light.shade(s);
    for (const b of objects) {
      if (b.siteJob) continue;
      if (blueprints[b.kind] || ['gate', 'vault', 'mast', 'lamps'].includes(b.kind)) sprite(b, true);
      else if (night > 0.01 && (b === car || ['crew', 'crate', 'flag'].includes(b.kind))) {
        // Keep vehicles, settlers and equipment in front of the lit facades.
        c.globalAlpha = night * 0.86;
        sprite(b);
        c.globalAlpha = 1;
      }
      if (b === car) light.vehicle(car, r.driving && !s.x.walking);
    }
    particles.tracks(r, s, moving, dt, u);
    if (s.site && s.site !== 4 && s.site !== 6) rim(s.site);
    if (s.site === 6) {
      const p = project(r);
      const light = c.createRadialGradient(p.x, p.y, 2 * u, p.x, p.y, 11 * u);
      light.addColorStop(0, '#10061700');
      light.addColorStop(1, '#0506178c');
      c.fillStyle = light;
      c.fillRect(0, 0, w, h);
      for (const v of points.slice(0, 2)) {
        const q = project(v);
        glow(q.x, q.y - u, u * 2.4, '#8036ed66');
      }
    }
    if (r.driving) markers(c, s, project, u, w, h, time, walkPath, sprites);

    if (r.driving || tool === 'mine') {
      c.font = '700 12px Space,sans-serif';
      c.textAlign = 'center';
      for (const v of visible) {
        if (!s.seen.includes(v.id) || (tool === 'mine' ? v.kind === 'relic' : s.taken.includes(v.id)))
          continue;
        const p = project(v);
        const label = { ore: 'Alloy', ice: 'Ice', gas: 'Gas', relic: 'Artefact' }[v.kind] || marks[v.kind];
        const width = c.measureText(label).width + 15;
        const y = p.y - u * (['vault', 'station', 'gate'].includes(v.kind) ? 3.15 : 1.38) - 10;
        c.fillStyle = '#101728e6';
        c.beginPath();
        c.roundRect(p.x - width / 2, y - 11, width, 21, 5);
        c.fill();
        c.fillStyle = rgb[v.kind];
        c.fillText(label, p.x, y + 4);
      }
    }
    for (const b of local) {
      if (b.broken) marker(project(b), '#ff8256', '!');
      else if (b.fit && (!r.driving || hover === b)) {
        const p = project(b);
        c.fillStyle = b.fit > 0 ? '#85fff2' : '#ffc269';
        for (let j = 0; j < Math.abs(b.fit); j++) {
          const x = p.x + 0.82 * u + j * 8,
            y = p.y + 1.1 * u;
          c.fillRect(x - 1, y - 1, 7, 5);
          c.strokeStyle = '#0b2135';
          c.lineWidth = 1.5;
          c.strokeRect(x - 1, y - 1, 7, 5);
        }
      }
    }
    if (s.x.walking) suit(c, sprites.suit, project(r), r, Math.max(26, u * 1.12), moving, time, night);
    if (s.work.length) workOverlay(c, s, project, u, inView);
    if (tool && plan) {
      const ghost = { ...plan.point, kind: tool, rotation };
      siteOverlay(c, project, u, elevation, plan, tool, rotation, pinned, time, () => sprite(ghost));
    }
    for (const f of fx) {
      f.age += dt;
      if (f.age >= 1.5) continue;
      const p = project(f),
        t = f.age;
      c.save();
      if (f.key === 'arrival') particles.launch(t, w, h, starfield);
      else if (f.key === 'supply') particles.landing(p, t, u, h);
      else if (f.key === 'scan') {
        const range = scanRange(s);
        c.globalAlpha = Math.max(0, 1 - t * 0.7);
        const d = u * range * Math.min(1, t * 0.96);
        ring(p, d, '#75f4ff', 2.3, elevation, '#41ddff12');
        c.setLineDash([2, 8]);
        ring(p, d * 0.91, '#d2fffd', 2.7);
        c.setLineDash([]);
        c.lineWidth = 2;
        c.strokeStyle = '#ffdd9f';
        c.beginPath();
        c.ellipse(p.x, p.y, d, d * elevation, 0, t * 9, t * 9 + 0.96);
        c.stroke();
      } else if (f.key === 'hit' || f.key === 'intercept') particles.impact(p, t, u, f.key === 'intercept');
      else particles.pulse(p, t, u, f.key === 'build');
      c.restore();
    }
    fx = fx.filter((f) => f.age < 1.5);
    if (time >= nextRadar || !dt) {
      minimap(s);
      nextRadar = time + 1 / 12;
    }
  }
  function minimap(s) {
    const range = s.site ? 21 : 44,
      k = 116 / range;
    m.setTransform(1, 0, 0, 1, 128, 128);
    m.clearRect(-128, -128, 256, 256);
    m.globalAlpha = 0.31;
    m.drawImage(sprites.mare, -126, -126, 252, 252);
    m.globalAlpha = 1;
    m.lineWidth = 1;
    m.strokeStyle = '#9ab6cd61';
    for (let i = -3; i <= 3; i++) {
      m.beginPath();
      m.moveTo(i * 32, -128);
      m.lineTo(i * 32, 128);
      m.moveTo(-128, i * 32);
      m.lineTo(128, i * 32);
      m.stroke();
    }
    for (let i = 1; i < 4; i++) {
      m.beginPath();
      m.arc(0, 0, i * 32, 0, Math.PI * 2);
      m.stroke();
    }
    m.save();
    m.rotate(time * 0.47);
    const grad = m.createConicGradient(0, 0, 0);
    grad.addColorStop(0, '#8bfff200');
    grad.addColorStop(0.87, '#8bfff200');
    grad.addColorStop(1, '#8bfff24a');
    m.fillStyle = grad;
    m.fillRect(-128, -128, 256, 256);
    m.restore();
    const dx = s.site ? 0 : cam.x,
      dy = s.site ? 0 : cam.y;
    m.translate(-dx * k, -dy * k);
    for (const v of field(s)) {
      if (Math.abs(v.x - dx) > 50 || Math.abs(v.y - dy) > 50) continue;
      if (s.taken.includes(v.id)) continue;
      const found = s.seen.includes(v.id);
      m.fillStyle = found ? rgb[v.kind] : '#d6e1f39c';
      const d = found ? 7 : 2.6;
      m.fillRect(v.x * k - d / 2, v.y * k - d / 2, d, d);
    }
    if (!s.site)
      for (const b of s.buildings) {
        m.fillStyle = b.broken ? '#ff7859' : '#b4e8ff';
        m.fillRect(b.x * k - 3, b.y * k - 3, 6, 6);
      }
    m.strokeStyle = '#f3f7ffcc';
    m.lineWidth = 1.6;
    m.strokeRect(
      (cam.x - w / u / 2) * k,
      (cam.y - h / u / elevation / 2) * k,
      (w / u) * k,
      (h / u / elevation) * k,
    );
    for (const v of craters(s)) {
      if (s.taken.includes(v.id)) continue;
      m.strokeStyle = '#ffd377';
      m.lineWidth = 2;
      m.beginPath();
      m.arc(v.x * k, v.y * k, 6, 0, Math.PI * 2);
      m.stroke();
    }
    if (s.x.walking) {
      m.fillStyle = '#73ffdc';
      m.fillRect(s.x.parked.x * k - 5, s.x.parked.y * k - 5, 10, 10);
    }
    m.translate(s.rover.x * k, s.rover.y * k);
    m.rotate((s.rover.heading * Math.PI) / 8);
    m.fillStyle = '#ff993d';
    m.beginPath();
    m.moveTo(10, 0);
    m.lineTo(-7, -7);
    m.lineTo(-7, 7);
    m.fill();
  }
  resize();
  return {
    cam,
    project,
    world,
    pan,
    zoom,
    center,
    effect,
    draw,
    clear() {
      nextRadar = 0;
      layout = patch = null;
      trail = [];
      prints = [];
      particles.clear();
      fx = [];
    },
    get scale() {
      return u;
    },
  };
}
