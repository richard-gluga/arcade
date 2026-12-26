import { racks } from './raid.js';
import { incident } from './stations.js';
import { progress } from './crew.js';
import { bridge, panorama } from './valley.js';
import { line, glow, flare, box, gem, fade, plume, vapor, meter, part } from './art.js';
import { headlamp, cinders, condition, effects, eventsAt, warning, sight } from './effects.js';
import { car, engineer, enemy, foeWidth, mount, deck, freight, rackTargets } from './sprites.js';
import { carX, targetsFor, strikeSafe, region, width, speed, spacing, cap } from './train.js';

const display = {
  x: 0,
  person: 1,
  facing: 1,
  r: { wave: 1, cars: [0, 1, 4].map((type) => ({ type, rank: 1, hp: 100 })) },
};
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Keep input and drawing on the same camera, even during a guardian impact.
function camera(canvas, f, title, cover, zoom, dx, dy) {
  const cw = canvas.clientWidth || canvas.width,
    ch = canvas.clientHeight || canvas.height;
  const a = cw / ch;
  const w = title ? Math.max(a < 0.84 ? 233 : 262, a * (cover ? 128 : 147)) : Math.max(width(f) - 44, a * 203);
  const h = w / a;
  // A single row of practice actions leaves more sky for touch targets on short phones.
  const dock = ch < 471 ? 87 : a < 0.83 || cw <= 740 ? (f.practice ? Math.min(232, ch * 0.33) : 232) : 148;
  const rail = title
    ? h * (cover ? 0.844 : a < 0.83 ? Math.min(0.64, 1 - 205 / ch) : 0.704)
    : Math.min(h * 0.79, h * (1 - dock / ch));
  const roof = rail - 42;
  const sky = Math.max(38, roof - (h * (ch < 471 ? 56 : a < 0.83 || cw <= 740 ? 144 : 114)) / ch - 5);
  const pan = title ? 4 : f.x * 0.37;
  const pos = (i) => w * 0.5 + carX(f, i) - pan;
  const fy = (y) => roof - y * sky;
  const magnify = cap((w / cw) * 1.72, 1, 2.18);
  // Modules stay fixed to the moving boss in both axes, including portrait.
  const ex = (e) =>
    e.part
      ? ex(e.parent) + [27, 0, 0, -21][e.zone] * magnify
      : w / 2 +
        (e.type !== undefined ? cap(e.x - pan, -w * 0.5 + 11 * magnify, w * 0.5 - 11 * magnify) : e.x - pan);
  const ey = (e) =>
    e.part
      ? fy(e.parent.y) + [-0.05, -0.58, 0.24, -0.04][e.zone] * [78, 62, 80, 85][e.zone] * magnify
      : fy(e.y);
  const scale = cap((w / cw) * 1.47, 1, 1.62);
  const i = Math.floor(f.person),
    fraction = f.person - i;
  const height = (n) => deck(f.r.cars[n]?.type || 0);
  const px = pos(f.person) - 17,
    py = rail - height(i) * (1 - fraction) - height(i + 1) * fraction;
  return { w, h, roof, rail, sky, pos, fy, ex, ey, scale, px, py, magnify, zoom, dx, dy };
}
export function scene(canvas) {
  const g = canvas.getContext('2d', { alpha: false }),
    landscape = panorama();
  let t = 0,
    dist = 0,
    fx = [],
    layout,
    lastFight,
    shake = 0,
    zoom = 0,
    angles = [];
  function draw(fight, model, dt, events = [], cover = false, trade = 0) {
    const f = fight || display,
      title = !fight;
    const zone = region(f.r.wave),
      cars = f.r.cars;
    const quiet = reduced();
    if (lastFight !== fight) {
      fx = [];
      angles = [];
      lastFight = fight;
      shake = zoom = 0;
    }
    if (title || quiet) shake = zoom = 0;
    else if (dt) {
      shake = Math.max(0, shake - dt * 8);
      zoom = Math.max(0, zoom - dt * 0.074);
      if (
        events.some((e) => e.type === 'lockshot' || e.type === 'blast' || (e.type === 'shot' && e.kind === 8))
      ) {
        shake = Math.max(shake, 0.89);
        zoom = Math.max(zoom, 0.011);
      }
      if (events.some((e) => ['boss', 'phase', 'defeat', 'burst', 'rupture', 'break'].includes(e.type))) {
        shake = 1.35;
        zoom = 0.035;
      }
    }
    if (!quiet || !title) t += dt;
    if (!quiet) dist += dt * 93 * speed(f);
    const cw = canvas.clientWidth || canvas.width,
      ch = canvas.clientHeight || canvas.height;
    const ratio = cover ? 1 : Math.min(devicePixelRatio, 2.5, Math.sqrt(3900000 / (cw * ch)));
    const tw = Math.round(cw * ratio),
      th = Math.round(ch * ratio);
    if (canvas.width !== tw || canvas.height !== th) {
      canvas.width = tw;
      canvas.height = th;
    }
    layout = camera(canvas, f, title, cover, zoom, Math.cos(t * 60) * shake, Math.sin(t * 42) * shake);
    const { w, h, rail, roof, sky, pos, fy, ex, ey, px, py, scale, magnify, dx, dy } = layout;
    g.setTransform(tw / w, 0, 0, th / h, 0, 0);
    g.imageSmoothingEnabled = true;
    // Bilinear interpolation on prefiltered textures keeps moving metal edges crisp.
    g.imageSmoothingQuality = 'low';
    box(g, 0, 0, w, h, '#080e1d');
    landscape(g, w, h, rail, zone, dist, t, title);
    g.save();
    g.translate(w / 2 + dx, rail * 0.6 + dy);
    g.scale(1 + zoom, 1 + zoom);
    g.translate(-w / 2, -rail * 0.6);
    if (fight) incident(g, f, w, rail, t, dist);
    if (f.raid) freight(g, f.raid, t, dist, layout);
    if (f.frost) {
      for (let j = 0; j < 72; j++) {
        const x = w - ((dist + j * 37) % w),
          y = (j * 17 + t * 75) % rail;
        line(g, x, y, x + 3, y - 4, '#cbfcffa1', 0.55);
      }
    }
    if (f.boss?.zone === 3) {
      const deck = ey(f.boss) + 27.1 * magnify;
      g.save();
      g.translate(0, deck);
      g.scale(0.68, 0.68);
      const distance = dist * 0.7;
      for (let x = -(distance % 64); x < w / 0.68 + 4; x += 64)
        box(g, x - 4, 50, 8, Math.max(0, (rail - deck) / 0.68 - 50), '#101322');
      bridge(g, w / 0.68, 0, distance);
      g.restore();
      box(g, 0, deck - 3.4, w, 4, fade(g, deck - 4, deck, '#a96b43', '#231420', '#0a1221'));
      plume(g, ex(f.boss) - 8 * magnify, deck - 59 * magnify, t, 96, 0.83);
    }
    const front = pos(0);
    if (events.length) fx.push(...eventsAt(events, t));
    fx = fx.filter((e) => t - e.born < e.ttl);
    // Follow live targets between shots. Keep the barrel on a destroyed target
    // through the muzzle flash, then let the servo return to rest.
    layout.motion = cars.map((c, i) => {
      const shot = fx.findLast((e) => e.i === i && !e.drone && (e.type === 'shot' || e.type === 'launch'));
      const age = shot ? t - shot.born : Infinity;
      const kick = quiet ? 0 : Math.max(0, 1 - age / (c.type === 8 ? 0.38 : 0.18)) ** 2;
      if (![1, 8].includes(c.type)) return { kick };
      const pivot = mount(c.type, c.rank, 0);
      const lock = age < 0.16 ? shot.hits[0] : f.foes?.length ? targetsFor(f, i)[0] : null;
      const goal = lock
        ? Math.atan2(Math.min(-2, ey(lock) - rail - pivot.y), ex(lock) - pos(i) - pivot.x)
        : c.type === 8
          ? -0.4
          : -0.56;
      const prev = angles[i] ?? goal;
      const angle = age < 0.16 || quiet ? goal : prev + (goal - prev) * Math.min(1, dt * 10);
      angles[i] = angle;
      const charge = c.type === 8 && lock ? cap(1 - (f.systems[i].clock || 0) / 0.55, 0, 1) : 0;
      return { kick, gun: mount(c.type, c.rank, angle, kick), charge };
    });
    if (f.bolt || f.boss?.aim) {
      const aim = f.boss?.aim || f.bolt;
      warning(g, f, ex, fy, roof, rail, strikeSafe(f, aim));
    }
    bridge(g, w, rail, dist);
    for (let i = cars.length - 1; i >= 0; i--) {
      const x = pos(i),
        c = cars[i],
        sys = f.systems?.[i];
      car(g, c, x, rail, t, dist, model, layout.motion[i]);
      if (!sys) continue;
      condition(g, f, i, x, rail, t);
      if (i && f.links[i - 1] >= 0 && c.hp && cars[i - 1].hp) flare(g, x + 34, rail - 9, 4);
      if (f.walk && Math.round(f.dest) === i) gem(g, x, rail - 65, 2.7, '#6cffdc');
      const life = c.hp / sys.max;
      if (life < 0.999 || sys.heat || sys.ice) {
        meter(g, x, rail + 5, 43, 2.1, life, sys.heat ? '#ff8b28' : life < 0.34 ? '#ff5541' : '#64eab2');
      }
    }
    // Passing signal lights sweep the rail and lower skirts.
    g.save();
    g.globalCompositeOperation = 'lighter';
    for (let x = ((-dist * 0.94) % 260) + 24; x < w + 30; x += 260) {
      glow(g, x, rail - 15, 26, '#51d5ff24');
      glow(g, x, rail, 43, '#49caff37', 3);
    }
    g.restore();
    for (let j = 0; j < 9; j++) {
      const k = (dist / 44 + j * 0.026) % 1;
      vapor(
        g,
        front + 20 - k * 63,
        rail - 3 - k * 6 + Math.sin(j) * k * 4,
        2 + k * 9,
        (1 - k) * 0.29,
        t + j,
        true,
      );
    }
    headlamp(g, front + (model === 1 ? 38 : 36), rail - (model === 1 ? 10 : 14), model);
    if (!quiet) cinders(g, front - 25, rail, t, dist, w);
    engineer(g, px, py, t, f.walk, f.facing, f.work, scale, fight ? f.trade : trade);
    if (fight) {
      const amount = progress(f);
      const y = py - 30.2 * scale + Math.sin(t * 5) * 0.6;
      if (amount !== null) meter(g, px, y - 11 * scale, 24, 2.6, amount, '#50fad1');
      if (f.practice)
        for (const col of ['#1a1214', '#ffe386']) {
          const sw = col === '#ffe386' ? 1.14 : 2.5;
          for (const d of [-1, 1]) line(g, px + d * 3, y - 2, px, y, col, sw);
        }
      if (f.drone) {
        const u = px + 15,
          v = py - 37 * scale + Math.sin(t * 9) * 1.6;
        g.save();
        g.translate(u, v);
        for (const d of [-1, 1]) {
          line(g, 0, 0, d * 6, -2, '#292435', 1.3);
          line(g, d * 6, -2, d * 6, -4, '#d29c53', 0.72);
          line(g, d * 6 - Math.sin(t * 43) * 5, -4, d * 6 + Math.sin(t * 43) * 5, -4, '#2f2333', 0.9);
        }
        part(g, 'skyborne', 0, 0, 0, 10, 7);
        flare(g, 0, 1, 4, '#55fdf0');
        g.restore();
      }
      if (f.aim) box(g, 0, 0, w, h, '#010b1847');
      for (const e of f.foes) {
        g.save();
        g.translate(ex(e), ey(e));
        g.scale(magnify, magnify);
        enemy(g, e, 0, 0, t, zone, e === f.mark && !f.aim);
        g.restore();
      }
    }
    if (f.raid) rackTargets(g, f.raid, layout);
    if (fight) sight(g, f, t, layout);
    if (fx.length) {
      effects(g, fx, t, layout, Math.max(4.6, (13 * w) / cw));
    }
    g.restore();
    box(
      g,
      0,
      rail + 3,
      w,
      h - rail,
      fade(g, rail, Math.max(h * 0.97, rail + 8), '#070b1400', '#07101a65', '#030912e0'),
    );
  }
  function pick(f, cx, cy) {
    if (!layout || lastFight !== f) return;
    const { w, h, roof, rail, pos, ex, ey, dx, dy, zoom, magnify } = layout;
    const x = ((cx * w) / canvas.clientWidth - w / 2 - dx) / (1 + zoom) + w / 2;
    const y = ((cy * h) / canvas.clientHeight - rail * 0.6 - dy) / (1 + zoom) + rail * 0.6;
    const distance = (e) => Math.hypot(ex(e) - x, ey(e) - y);
    const rack = racks(f)
      .filter((e) => distance(e) < Math.max(16 * magnify, (21 * w) / canvas.clientWidth))
      .sort((a, b) => distance(a) - distance(b))[0];
    if (rack) return rack;
    const target = f.foes
      .filter((e) => e.hp > 0 && !e.gone)
      .filter(
        (e) =>
          distance(e) <
          Math.max(
            ((e.part ? 11 : 18) * w) / canvas.clientWidth,
            Math.max(e.part ? 12 : 17, foeWidth(e, e.zone) * 0.49) * magnify,
          ),
      )
      .sort((a, b) => distance(a) - distance(b))[0];
    if (target && y < roof + 4) return target;
    if (y < roof - 32 || y > rail + 22) return;
    return cap(Math.round((pos(0) - x) / spacing), 0, f.r.cars.length - 1);
  }
  function select(f, cx, cy) {
    const target = pick(f, cx, cy);
    if (typeof target === 'object') f.mark = target;
    else return target;
  }
  // Test the whole swipe segment, including targets crossed between input samples.
  function sweep(f, from, to) {
    if (!layout || lastFight !== f) return [];
    const { w, h, rail, ex, ey, dx, dy, zoom, magnify } = layout;
    const px = canvas.clientWidth / w;
    const vx = to.x - from.x,
      vy = to.y - from.y;
    const contacts = [];
    for (const e of f.aim?.locks[0]?.rack ? racks(f) : f.foes) {
      const x = ((ex(e) - w / 2) * (1 + zoom) + w / 2 + dx) * px - from.x;
      const y = (((ey(e) - rail * 0.6) * (1 + zoom) + rail * 0.6 + dy) * canvas.clientHeight) / h - from.y;
      const t = cap((x * vx + y * vy) / (vx * vx + vy * vy || 1), 0, 1);
      if (Math.hypot(x - t * vx, y - t * vy) < Math.max(19, Math.min(42, 16 * magnify * px)))
        contacts.push({ t, e });
    }
    return contacts.sort((a, b) => a.t - b.t).map((c) => c.e);
  }
  // Practice targets appear while the camera is steady, between actions.
  function marker(foe, i) {
    const { w, h, pos, rail, ex, ey, magnify } = layout;
    return {
      left: ((foe ? ex(foe) : pos(i)) / w) * 100 + '%',
      top: ((foe ? ey(foe) : rail - 21) / h) * 100 + '%',
      width: ((foe ? 42 * magnify : 72) / w) * 100 + '%',
    };
  }
  return { draw, pick, sweep, select, marker };
}
