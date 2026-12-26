import { capacity, load, span, limits, rockCount } from './progress.js';

export const ores = [
  { name: 'Cryonite', color: '#56eaff', price: 36 },
  { name: 'Solite', color: '#ffb745', price: 62 },
  { name: 'Vesper', color: '#da8dff', price: 108 },
];
export const worlds = [
  {
    key: 'aurelia',
    name: 'Aurelia Belt',
    fee: 0,
    rate: 1,
    text: 'Ice rings rich in Cryonite. A quiet place to learn the laser.',
    relic: 'The glass choir',
    note: 'A lost observatory is playing the vibrations of the rings. Its tuning fork extends your laser range by 80 m.',
  },
  {
    key: 'pyre',
    name: 'Pyre Rift',
    fee: 2200,
    rate: 1.6,
    text: 'Volcanic debris. Solite is abundant. Vents erupt around active lasers.',
    relic: 'The cinder vault',
    note: 'A heat shield forged inside the dying moon gives you an extra second to escape every eruption.',
  },
  {
    key: 'eden',
    name: 'Eden Expanse',
    fee: 8500,
    rate: 2.6,
    text: 'A living ocean under green skies. Lighter ore yields twice the tonnage.',
    relic: 'The seed ark',
    note: 'These hollow seeds unfold into storage cells. Every ship gains 8 t of cargo space.',
  },
  {
    key: 'umbra',
    name: 'Umbra Reach',
    fee: 24000,
    rate: 4.5,
    text: 'Rare Vesper seams near a black hole. Unstable gravity shortens vent warnings.',
    relic: 'An echo of home',
    note: 'The signal is your own ship calling from the next galaxy. The gate is open once you have all four signals.',
  },
];
export const ships = [
  { name: 'Kestrel', cost: 0, text: 'Agile scout · 24 t hold · 20% longer scans' },
  { name: 'Mammoth', cost: 3600, text: 'Heavy hauler · 48 t hold · 20% slower flight' },
  { name: 'Valkyrie', cost: 14500, text: 'Interceptor · 36 t hold · 40% faster flight and cuts' },
];
export const parts = [
  { name: 'Mining laser', icon: 'laser', cost: 480, text: '+30% cutting power and +25 m range' },
  { name: 'Cargo hold', icon: 'box', cost: 600, text: '+8 t capacity on all three ships' },
  { name: 'Ion thrusters', icon: 'jet', cost: 350, text: '+20% cruise speed and acceleration' },
  { name: 'Ore refinery', icon: 'crystal', cost: 850, text: '+15% credits for all new ore' },
];
export const cost = (s, i) => Math.round(parts[i].cost * 2.15 ** s.parts[i]);
export const value = (s) => s.value.reduce((a, b) => a + b, 0);
export const station = { x: -1090, y: -560 };
export const docked = (s) => relative(s, station).d <= 225;
export const dockBonus = (s) => (s.front?.ratings[11] ? 35 : 25);
export const proceeds = (s) =>
  Math.min(limits.haul, Math.round(value(s) * (docked(s) ? 1 + dockBonus(s) / 100 : 1)));
export const price = (s, i) =>
  Math.round(
    ores[i].price *
      (s.front?.ratings[71] ? 1.5 : 1) *
      worlds[s.world].rate *
      (1 + s.parts[3] * 0.15) *
      (1 + Math.min(10, s.cycle) * 0.25),
  );
export const wrap = (n) => n - Math.floor((n + span / 2) / span) * span;
export const relative = (a, b) => {
  const x = wrap(b.x - a.x),
    y = wrap(b.y - a.y);
  return { x, y, d: Math.hypot(x, y) };
};
export const random = (seed) => () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
};
export function contract(s) {
  const n = s.contract,
    tier = Math.min(8, Math.floor(n / 5)),
    type = n % 5;
  const goal = [8 + tier * 4, 18 + tier * 6, 10 + tier * 3, 3 + tier, 6 + tier * 2][type];
  return {
    goal,
    type,
    label: [
      `Mine ${goal} t of Cryonite`,
      `Sell ${goal} t of ore`,
      `Mine ${goal} t of Solite`,
      `Break ${goal} asteroids`,
      `Mine ${goal} t of Vesper`,
    ][type],
    reward: [400, 500, 700, 850, 1200][type] * (tier + 1),
  };
}
export function credit(s, n) {
  s.credits = Math.min(limits.earned, s.credits + n);
  s.best.earned = Math.min(limits.earned, s.best.earned + n);
}
function advance(s, amounts) {
  const c = contract(s);
  s.progress += amounts[c.type];
  if (s.progress < c.goal) return null;
  credit(s, c.reward);
  s.progress = 0;
  s.contract = Math.min(999999, s.contract + 1);
  return c;
}
export function sell(s) {
  if (!load(s) || s.front.job) return null;
  const amount = proceeds(s),
    tons = load(s);
  credit(s, amount);
  s.best.haul = Math.max(s.best.haul, amount);
  s.cargo.fill(0);
  s.value.fill(0);
  s.active = false;
  return { amount, tons, completed: advance(s, [0, tons, 0, 0, 0]) };
}
export function upgrade(s, i) {
  if (!parts[i] || s.parts[i] >= 5 || s.credits < cost(s, i)) return false;
  s.credits -= cost(s, i);
  s.parts[i]++;
  return true;
}
export function changeShip(s, i) {
  if (!ships[i] || s.ship === i || load(s) > capacity({ ...s, ship: i })) return false;
  const fee = s.fleet & (1 << i) ? 0 : ships[i].cost;
  if (s.credits < fee) return false;
  s.credits -= fee;
  s.fleet |= 1 << i;
  s.ship = i;
  return true;
}
export function jump(s, i) {
  if (s.front.job) return false;
  if (i === 4) {
    if (s.signals !== 15 || s.cycle === 999 || load(s)) return false;
    s.cycle++;
    s.unlocked = 0;
    s.signals = 0;
    i = 0;
  } else {
    if (!worlds[i] || s.world === i || i > s.unlocked + 1) return false;
    if (i > s.unlocked) {
      if (s.credits < worlds[i].fee) return false;
      s.credits -= worlds[i].fee;
      s.unlocked = i;
    }
  }
  s.world = i;
  s.x = s.y = 0;
  s.replacements.fill(0);
  return true;
}
// Distinct starting silhouettes, then blue-noise spacing on a wrapping field.
const opening = [
  [319, -124, 98, 0],
  [-235, -198, 53, 1],
  [-328, 158, 77, 2],
  [218, 168, 45, 1],
  [620, 108, 68, 1],
  [33, -285, 37, 2],
  [-631, 54, 44, 0],
  [525, -277, 43, 2],
  [-100, 476, 63, 0],
  [-530, -466, 42, 0],
  [820, -161, 87, 0],
  [-796, 346, 75, 1],
  [391, 396, 65, 2],
  [26, -588, 45, 0],
];
function field(s, signal) {
  const rng = random(1745 + s.world * 883702 + s.cycle * 65537);
  const slots = [];
  for (let id = 0; id < rockCount; id++) {
    let [x, y, r, kind] = opening[id] || [];
    if (!r || s.world || s.cycle) {
      r = 36 + rng() * 48;
      for (let tries = 0; tries < 300; tries++) {
        x = (rng() - 0.5) * span;
        y = (rng() - 0.5) * span;
        if (
          Math.hypot(x, y) < (s.world || s.cycle ? 205 : 800) ||
          relative({ x, y }, signal).d < 220 ||
          relative({ x, y }, station).d < 315
        )
          continue;
        if (slots.every((o) => relative(o, { x, y }).d > o.r + r + 96)) break;
      }
    }
    slots.push({ x, y, r, kind, id });
  }
  return slots;
}
function rock(s, slot) {
  const { id, x, y, r } = slot,
    count = s.replacements[id];
  const rng = random((id + 1) * 239929 + count * 327431 + s.world * 40817 + s.cycle * 227);
  const odds = rng();
  const kind =
    !count && slot.kind != null
      ? slot.kind
      : odds < [0.55, 0.29, 0.38, 0.27][s.world]
        ? 0
        : odds < [0.86, 0.85, 0.73, 0.51][s.world]
          ? 1
          : 2;
  const radius = count ? Math.max(35, r * (0.65 + rng() * 0.35)) : r;
  const tons = Math.max(3, Math.round(radius / 12)) * (s.world === 2 && kind !== 2 ? 2 : 1);
  const drift = random(58183 * (id + 1) + 3643 * count + 80209 * s.world + 331 * s.cycle);
  const heading = drift() * Math.PI * 2;
  const speed = (39 + drift() * 47 + 12 * s.world) * Math.sqrt(72 / radius);
  return {
    id,
    vx: Math.cos(heading) * speed,
    vy: Math.sin(heading) * speed,
    spin: (drift() - 0.5) * 0.67,
    x,
    y,
    r: radius,
    kind,
    tons,
    angle: !id && !count ? 0 : rng() * 6,
    variant: rng() > 0.5 ? 3 : 0,
    rich: id % 4 === 2 || rng() < 0.25,
    clock: 0,
  };
}
export class Flight {
  constructor(s, emit = () => {}) {
    this.s = s;
    this.emit = emit;
    this.x = s.x;
    this.y = s.y;
    this.vx = this.vy = 0;
    this.signal = { x: [1230, -1480, 1300, -1380][s.world], y: [-660, 850, 1270, -1240][s.world] };
    this.slots = field(s, this.signal);
    this.rocks = this.slots.map((slot) => rock(s, slot));
    this.waypoint = null;
    this.target = null;
    this.working = false;
    this.work = 0;
    this.scanLeft = this.cooldown = this.chainTime = this.chain = this.time = 0;
    this.streak = this.rush = this.jam = 0;
    this.vent = null;
    this.nextVent = 7;
    this.preview = !s.active && !s.best.tons && !s.x && !s.y && !s.world && !s.cycle;
    this.target = this.preview ? this.rocks[0] : this.nearest();
    const aim = relative(this, this.target);
    this.angle = Math.atan2(aim.y, aim.x);
  }
  syncPosition() {
    this.s.x = Math.round(this.x);
    this.s.y = Math.round(this.y);
  }
  snapshot() {
    this.syncPosition();
    return structuredClone(this.s);
  }
  nearest() {
    let best,
      dist = Infinity;
    for (const r of this.rocks) {
      const d = relative(this, r).d;
      if (!r.clock && d < dist) {
        best = r;
        dist = d;
      }
    }
    return best;
  }
  get range() {
    return 345 + this.s.parts[0] * 25 + (this.s.signals & 1 ? 80 : 0);
  }
  get cruiseSpeed() {
    return 310 * (1 + this.s.parts[2] * 0.2) * [1, 0.8, 1.4][this.s.ship];
  }
  get full() {
    return load(this.s) >= capacity(this.s);
  }
  get discovered() {
    return !!(this.s.signals & (1 << this.s.world));
  }
  get windowSize() {
    return 0.21 - (this.target?.kind || 0) * 0.032;
  }
  get hot() {
    return (
      this.working &&
      this.work >= this.zone &&
      this.work <= this.zone + this.windowSize &&
      relative(this, this.target).d <= this.range
    );
  }
  get zone() {
    return 0.43 + (((this.target?.id || 0) * 7) % 23) / 100;
  }
  get yieldBonus() {
    return (
      (this.rush || (this.scanLeft > 0 && this.target?.rich) ? 2 : 1) * (1 + Math.min(5, this.chain) * 0.1)
    );
  }
  launch() {
    this.preview = false;
    if (!this.s.active) {
      this.s.active = true;
      this.emit('start');
    }
  }
  stop() {
    this.working = false;
    this.work = 0;
    this.waypoint = null;
  }
  steer(point) {
    this.launch();
    this.stop();
    this.waypoint = point;
  }
  mine(next = this.target || this.nearest()) {
    if (!next || next.clock || this.full) return false;
    this.launch();
    if (this.working && this.target === next) {
      if (this.jam) return false;
      if (this.hot) this.breakRock(true);
      else if (this.work > 0.08 && this.work < this.zone) {
        this.jam = 0.58;
        this.work *= 0.55;
        this.emit('jam');
      }
      return true;
    }
    this.stop();
    this.target = next;
    this.work = next.cut || 0;
    this.working = true;
    return true;
  }
  scan() {
    if (this.cooldown > 0) return false;
    this.launch();
    this.cooldown = 22;
    this.scanLeft = this.s.ship === 0 ? 14.4 : 12;
    this.emit('scan');
    return true;
  }
  replace(r) {
    const s = this.s;
    s.replacements[r.id] = (s.replacements[r.id] + 1) % 1000000;
    const next = rock(s, this.slots[r.id]);
    next.clock = 24;
    this.rocks[r.id] = next;
    if (this.target === r) {
      if (this.working) this.stop();
      this.target = this.nearest();
    }
  }
  breakRock(perfect, contested = false) {
    const s = this.s,
      r = this.target,
      k = r.kind;
    const tons = Math.min(capacity(s) - load(s), r.tons);
    const amount = Math.round(
      price(s, k) *
        tons *
        this.yieldBonus *
        (contested ? 1.25 : 1) *
        (perfect ? (s.front.ratings[53] ? 1.75 : 1.5) : 1),
    );
    s.cargo[k] += tons;
    s.value[k] = Math.min(limits.haul, s.value[k] + amount);
    s.best.tons = Math.min(limits.tons, s.best.tons + tons);
    const completed = advance(s, [k === 0 ? tons : 0, 0, k === 1 ? tons : 0, 1, k === 2 ? tons : 0]);
    this.chain = Math.min(5, this.chain + 1);
    this.chainTime = 8;
    this.streak = perfect ? this.streak + 1 : 0;
    if (this.streak === 3) {
      this.streak = 0;
      this.rush = 12;
      this.emit('rush');
    }
    this.stop();
    if (this.vent && relative(this, this.vent).d < 185) {
      this.vent = null;
      this.nextVent = 7;
    }
    this.replace(r);
    this.emit('break', { r, tons, amount, completed, perfect, contested });
  }
  moveRocks(dt) {
    for (let i = 0; i < this.rocks.length; i++) {
      const r = this.rocks[i];
      if (r.clock) {
        r.clock = Math.max(0, r.clock - dt);
        continue;
      }
      if (r.cut && !(this.working && r === this.target)) r.cut = Math.max(0, r.cut - dt * 0.095);
      r.angle += r.spin * dt;
      // Before takeoff keep the opening target under the demonstration beam.
      if (this.preview) {
        const home = this.slots[i],
          phase = this.time * 0.48;
        r.x = wrap(home.x + r.vx * 0.31 * Math.sin(phase));
        r.y = wrap(home.y + r.vy * 0.31 * Math.sin(phase));
        continue;
      }
      r.x = wrap(r.x + r.vx * dt);
      r.y = wrap(r.y + r.vy * dt);
      // Equal-mass impacts, including neighbours across the wrapping seam.
      for (let k = 0; k < i; k++) {
        const b = this.rocks[k],
          min = (r.r + b.r) * 0.91;
        if (b.clock || Math.abs(wrap(b.x - r.x)) > min || Math.abs(wrap(b.y - r.y)) > min) continue;
        const v = relative(r, b);
        if (v.d >= min || !v.d) continue;
        const x = v.x / v.d,
          y = v.y / v.d,
          push = (min - v.d) / 2;
        r.x = wrap(r.x - x * push);
        r.y = wrap(r.y - y * push);
        b.x = wrap(b.x + x * push);
        b.y = wrap(b.y + y * push);
        const impulse = Math.max(0, (r.vx - b.vx) * x + (r.vy - b.vy) * y);
        r.vx -= x * impulse;
        r.vy -= y * impulse;
        b.vx += x * impulse;
        b.vy += y * impulse;
      }
    }
  }
  step(dt, dx = 0, dy = 0) {
    const s = this.s;
    this.time += dt;
    this.moveRocks(dt);
    this.jam = Math.max(0, this.jam - dt);
    this.cooldown = Math.max(0, this.cooldown - dt);
    this.rush = Math.max(0, this.rush - dt);
    this.scanLeft = Math.max(0, this.scanLeft - dt);
    this.chainTime = Math.max(0, this.chainTime - dt);
    if (!this.chainTime) this.chain = 0;
    const manual = dx || dy;
    if (manual) {
      this.launch();
      this.waypoint = null;
    }
    let speed = this.cruiseSpeed;
    const dest = this.waypoint || (this.working && this.target);
    if (dest && !manual) {
      const aim = relative(this, dest);
      dx = aim.x;
      dy = aim.y;
      const gap = aim.d - (this.working ? this.range - 65 : 0);
      // Reverse away from a close vein to leave room for the cutter and its sight.
      const backOff = this.working ? Math.min(0, aim.d - this.target.r - 135) : 0;
      speed = Math.max(-speed, Math.min(speed, (Math.max(0, gap) + backOff) * 5));
      if (this.waypoint && aim.d < 7) this.waypoint = null;
    }
    if (this.working) {
      const d = relative(this, this.target).d;
      if (d > this.range) {
        this.work = Math.max(0, this.work - dt * 0.21);
        if (manual && d > this.range + 86) this.stop();
      } else if (!this.jam) {
        this.work +=
          (dt * (1 + s.parts[0] * 0.3) * (s.ship === 2 ? 1.4 : 1)) /
          ((1.6 + this.target.r * 0.016 + this.target.kind * 0.6) * (1 + s.world * 0.27));
        if (this.work >= 1) this.breakRock(false);
      }
    }
    if (dx || dy) {
      const turn = Math.atan2(dy, dx) - this.angle;
      this.angle += Math.atan2(Math.sin(turn), Math.cos(turn)) * Math.min(1, dt * 13);
    }
    const factor = speed / (Math.hypot(dx, dy) || 1),
      damp = 1 - Math.exp(-10 * dt);
    this.vx += (dx * factor - this.vx) * damp;
    this.vy += (dy * factor - this.vy) * damp;
    this.x = wrap(this.x + this.vx * dt);
    this.y = wrap(this.y + this.vy * dt);
    if (this.working) this.target.cut = this.work;
    if (this.waypoint === station && relative(this, station).d < 205) {
      this.vx = this.vy = 0;
      this.stop();
      this.emit('dock');
      return;
    }
    if (!this.working && !this.preview && (manual || dest || !this.target)) this.target = this.nearest();
    if (!this.discovered && this.scanLeft > 0 && relative(this, this.signal).d < 185) {
      s.signals |= 1 << s.world;
      s.best.surveys = Math.min(limits.surveys, s.best.surveys + 1);
      const bonus = [450, 1200, 2500, 5000][s.world];
      credit(s, bonus);
      this.stop();
      this.vx = this.vy = 0;
      this.emit('signal', { bonus });
    }
    // Volcanic vents telegraph their exact radius. Cut quickly or move out.
    if ((s.world === 1 || s.world === 3) && s.active) {
      this.nextVent -= dt;
      if (this.vent) {
        this.vent.left -= dt;
        if (this.vent.left <= 0) {
          const hit = relative(this, this.vent).d < 185;
          if (hit) {
            this.stop();
            this.chainTime = 0;
            this.scanLeft = 0;
            this.cooldown = 12;
          }
          this.emit('blast', { ...this.vent, hit });
          this.vent = null;
          this.nextVent = 7;
        }
      } else if (this.working && this.nextVent <= 0) {
        this.vent = { x: this.x, y: this.y, left: (s.world === 1 ? 3.3 : 2.35) + (s.signals & 2 ? 1 : 0) };
        this.emit('warning');
      }
    }
  }
}
