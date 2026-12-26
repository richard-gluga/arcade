import { missions, maxHull } from './progress.js';
import { mission, objectives } from './campaign.js';
import { random, relative, wrap } from './flight.js';

const tau = 2 * Math.PI;
const bearing = (a, b) => {
  const d = relative(a, b);
  return Math.atan2(d.y, d.x);
};
const near = (a, b, r) => relative(a, b).d < r;
const offset = (a, r, angle) => ({ x: wrap(a.x + r * Math.cos(angle)), y: wrap(a.y + r * Math.sin(angle)) });
const move = (p, angle, dist) => Object.assign(p, offset(p, dist, angle));
function nearest(p, items, range = Infinity) {
  let best;
  for (const item of items) {
    const d = relative(p, item).d;
    if (item.hp <= 0 || d >= range) continue;
    best = item;
    range = d;
  }
  return best;
}
export const enemies = [
  'Corsair',
  'Gunner',
  'Lancer',
  'Mine',
  'Mender',
  'Dreadnought',
  'Solar crown',
  'Manta',
  'Wraith',
];
// A fixed-step encounter is reconstructed from its saved launch point on reload.
// Only completed stages bank their mined ore and bounties.
export class Battle {
  constructor(s, emit = () => {}) {
    const j = s.front.job;
    this.job = j;
    this.leg = j.leg;
    this.raid = j.id === missions;
    this.info = this.raid
      ? { name: 'Pirate ambush', chapter: s.world, world: s.world, route: 'H' }
      : mission(j.id);
    this.s = { ...s, world: this.info.world };
    this.trophy = (n) => s.front.ratings[n * 6 - 1] > 0;
    this.type = this.info.route[j.leg];
    this.emit = emit;
    this.rank = this.info.chapter;
    this.seed = random(17 + 12241 * j.id + 517 * j.leg + 301 * s.cycle + (this.raid ? s.best.tons : 0));
    this.x = this.y = this.vx = this.vy = this.angle = this.time = this.accum = 0;
    this.hull = j.hp;
    this.maxHull = maxHull(s);
    this.maxShield = 58 + 6 * s.front.gear[2] + (s.ship === 0 ? 12 : 0);
    this.shield = this.maxShield;
    this.shieldDelay =
      this.invincible =
      this.dashTime =
      this.boost =
      this.charge =
      this.shot =
      this.pulse =
      this.dash =
        0;
    this.kills = this.tons = this.progress = this.loot = 0;
    this.foes = [];
    this.shots = [];
    this.effects = [];
    this.nodes = [];
    this.hazards = [];
    this.drops = [];
    this.spawnClock = 2.8;
    this.nextStorm = 6;
    this.over = '';
    this.wave = 0;
    const type = this.type,
      rank = this.rank;
    this.goal = {
      H: this.raid ? 3 + rank : j.id === 0 ? 4 : 9 + Math.floor(rank / 2),
      R: 6 + Math.floor(rank / 4),
      M: j.id === 0 ? 2 : 4 + Number(rank >= 6),
      G: 10 + Math.floor(rank / 3),
      T: 3 + Number(rank >= 6),
      D: 31 + rank,
      E: 30 + rank,
      S: 4 + Math.floor(rank / 5),
      B: 1,
    }[type];
    this.duration = { R: this.goal * 6.5, G: this.goal * 4.7 }[type] || 0;
    this.required = { M: 3.8 - s.parts[0] * 0.22, T: 5.4, R: 0, G: 0 }[type] || 0;
    this.radius = { M: 155, T: 195, R: 100, G: 123 }[type] || 0;
    if (this.radius || type === 'S') {
      let pos = { x: 0, y: 0 };
      for (let i = 0; i < this.goal; i++) {
        const a = i ? this.seed() * tau : -0.32;
        pos = offset(pos, i ? 1100 + this.seed() * 470 : 395, a);
        this.nodes.push({ ...pos, index: i });
      }
      if (type === 'S') {
        // Place batteries around a perimeter, away from one another.
        this.nodes.forEach((o, i) => {
          Object.assign(o, offset({ x: 0, y: 0 }, 1020, (tau * i) / this.goal - 0.32));
          this.spawn(1, o, true);
        });
      }
    }
    if ('DE'.includes(type)) {
      this.ally = { x: -165, y: 0, hp: 245 + rank * 11, max: 245 + rank * 11, angle: 0 };
      this.course = this.seed() * tau;
    }
    if (type === 'B') this.boss = this.spawn(this.info.sprite, offset(this, 465, -0.38));
    else this.spawn(0, offset(this, 385, -0.26));
    if (j.risk || rank >= 2 || type === 'H') this.spawn(1, offset(this, 446, 2.8));
    if (type === 'B' && rank >= 8) this.armour();
    if (j.risk) this.spawn(0, offset(this, 470, 1.3));
    if (j.id === 0 && type === 'H') this.foes[0].wait = 0.37;
    if (type === 'H' && !this.raid && j.id > 0) this.spawn(0, offset(this, 475, 1.14));
    this.cache = offset(this, 520, 2.47);
  }
  armour() {
    const boss = this.boss;
    boss.aim = null;
    for (const side of [-1, 1]) {
      const guard = this.spawn(4, offset(boss, 176, side * 1.57 + boss.angle));
      guard.guard = side;
      guard.hp = guard.max = 88 + this.rank * 9;
    }
    this.focus = null;
  }
  get guards() {
    return this.boss && this.foes.some((e) => e.guard && e.hp > 0);
  }
  get precise() {
    return this.charge > 0 && this.charge / this.required >= 0.45 && this.charge / this.required <= 0.78;
  }
  get name() {
    if (this.guards) return 'Break shield drones';
    return this.type === 'B' ? this.info.boss : objectives[this.type][1];
  }
  get remaining() {
    return Math.max(0, this.duration - this.time);
  }
  get target() {
    if (this.ally) return this.ally;
    if (this.guards)
      return nearest(
        this,
        this.foes.filter((o) => o.guard),
      );
    if (this.type === 'B') return this.boss;
    if (this.type === 'S')
      return nearest(
        this,
        this.foes.filter((o) => o.tower),
      );
    if (this.type === 'H') return nearest(this, this.foes);
    return this.nodes[this.progress];
  }
  get ratio() {
    return this.boss ? 1 - Math.max(0, this.boss.hp) / this.boss.max : this.progress / this.goal;
  }
  get hint() {
    if (this.hull < this.maxHull * 0.3 && this.drops.some((d) => d.repair))
      return 'Critical hull · collect green repairs';
    if (this.ally)
      return near(this, this.ally, 430)
        ? 'Protect your ally · pulse clears shots'
        : 'Fly back to your ally · use Guide';
    if (this.duration)
      return (
        (this.type === 'G' ? 'Race through gates' : 'Collect green pods') +
        ' · ' +
        Math.ceil(this.remaining) +
        's'
      );
    if (this.precise && !this.pulse) return 'Pulse now · instant link + 100 cr';
    if (this.guards) return 'Destroy both green drones to drop the shield';
    if (this.radius)
      return this.charge
        ? 'Hold position · ' + Math.floor((this.charge / this.required) * 100) + '%'
        : 'Use Guide to reach the marked zone';
    if (this.boss)
      return this.boss.enraged ? 'Enraged · dodge the crossfire' : 'Break the flagship · evade red sights';
    if (this.type === 'S') return 'Follow Guide · focus fire on the towers';
    return this.time < 7
      ? 'Auto-fire · steer to evade · pulse to repel'
      : 'Tap a foe to focus fire · dodge red shots';
  }
  spawn(kind, pos, tower = false) {
    const boss = kind >= 5;
    const scale = (1 + this.rank * 0.105) * (this.job.risk ? 1.12 : 1);
    const hp = (boss ? 1050 + this.rank * 48 : tower ? 235 : [74, 136, 74, 30, 75][kind]) * scale;
    const enemy = {
      ...pos,
      hp,
      max: hp,
      kind,
      tower,
      boss,
      angle: bearing(pos, this),
      radius: boss ? 86 : tower ? 48 : kind === 3 ? 24 : 33,
      side: this.seed() < 0.5 ? -1 : 1,
      wait: 1.1 + this.seed() * 1.2,
      stun: 0,
      flash: 0,
      turn: 0,
      aim: null,
    };
    this.foes.push(enemy);
    return enemy;
  }
  reinforcements() {
    const count = this.foes.filter((o) => !o.boss && !o.tower && o.hp > 0).length;
    if (count >= 3 + Number(this.rank > 3) + Number(this.job.risk)) return;
    const t = this.type;
    if (t === 'H' && count + this.progress >= this.goal) return;
    const pool = this.rank === 0 ? [0, 1, 0, 3] : this.rank < 3 ? [1, 0, 3, 2] : [0, 1, 2, 3, 4, 0];
    let kind = pool[(this.wave + this.job.id + this.leg) % pool.length];
    if (kind === 4 && (!count || this.foes.some((o) => o.kind === 4))) kind = 0;
    this.wave++;
    this.spawn(kind, offset(this.ally || this, 550 + this.seed() * 100, this.seed() * tau));
  }
  steer(point) {
    this.destination = point;
    this.guiding = false;
  }
  select(enemy) {
    if (enemy?.hp > 0) this.focus = enemy;
  }
  guide() {
    this.guiding = true;
    this.destination = null;
    if ('SHB'.includes(this.type)) this.select(this.target);
  }
  evade(dx = 0, dy = 0) {
    if (this.dash > 0 || this.over) return false;
    this.dashAngle =
      dx || dy
        ? Math.atan2(dy, dx)
        : this.destination
          ? bearing(this, this.destination)
          : this.guiding && this.target
            ? bearing(this, this.target)
            : this.angle;
    this.dash = 3.1 - this.s.parts[2] * 0.12;
    this.dashTime = 0.19;
    this.invincible = 0.48;
    if (this.trophy(10)) this.shield = Math.min(this.maxShield, this.shield + 12);
    this.emit('dash');
    return true;
  }
  repel() {
    if (this.pulse > 0 || this.over) return false;
    this.pulse = 8 - this.s.front.gear[3] * 0.28;
    this.invincible = 0.65;
    if (this.ally && this.trophy(6) && near(this, this.ally, 570))
      this.ally.hp = Math.min(this.ally.max, this.ally.hp + 24);
    if (this.precise && near(this, this.target, this.radius)) {
      this.loot += 100;
      this.charge = this.required;
      this.emit('bonus');
    }
    this.effects.push({ type: 'pulse', x: this.x, y: this.y, ttl: 0.5 });
    for (const shot of this.shots) if (!shot.ours && near(this, shot, 570)) shot.ttl = 0;
    for (const e of this.foes)
      if (near(this, e, 570)) {
        this.hit(e, (34 + this.s.front.gear[3] * 6) * (e.boss ? 1.5 : 1));
        e.stun = e.boss ? 0.55 : 1.5;
        e.aim = null;
        e.wait = Math.max(e.wait, 1);
        if (!e.tower && !e.boss) move(e, bearing(this, e), 88);
      }
    this.emit('pulse');
    return true;
  }
  hit(e, amount) {
    if (e.hp <= 0 || (e.boss && this.guards)) return;
    e.hp -= amount;
    e.flash = 0.095;
    if (e.hp > 0) return;
    this.emit('explode', e);
    this.kills++;
    if (this.trophy(8)) this.pulse = Math.max(0, this.pulse - 0.5);
    this.loot += 30 + this.rank * 7;
    if (this.type === 'H' || e.tower || e.boss) this.progress++;
    if (this.kills % 3 === 0 || e.tower)
      this.drops.push({ x: e.x, y: e.y, repair: this.kills % 2 === 0 || e.tower, ttl: 12 });
    if (this.focus === e) this.focus = null;
  }
  harm(amount) {
    if (this.invincible > 0 || this.hull <= 0) return;
    this.shieldDelay = 3.7 - this.s.front.gear[2] * 0.12;
    this.invincible = 0.34;
    this.hull = Math.max(0, this.hull - Math.max(0, amount - this.shield));
    this.shield = Math.max(0, this.shield - amount);
    this.emit('hurt');
  }
  fire(p, a, speed, damage, ours = false) {
    this.shots.push({
      ...offset(p, ours ? 45 : p.radius * 0.65, a),
      a,
      speed,
      damage,
      ours,
      ttl: ours ? 0.78 : 3.2,
    });
  }
  beam(p, q, color) {
    this.effects.push({ type: 'beam', x: p.x, y: p.y, end: { x: q.x, y: q.y }, color, ttl: 0.14 });
  }
  gun() {
    const gun = this.s.front.weapon;
    const range = [641, 485, 532][gun];
    const priority =
      !(this.focus?.boss && this.guards) && this.focus?.hp > 0 && near(this, this.focus, range)
        ? this.focus
        : null;
    const target =
      priority || nearest(this, this.guards ? this.foes.filter((e) => !e.boss) : this.foes, range);
    this.aim = target;
    if (!target || this.shot > 0) return;
    const damage = (1 + this.s.front.gear[0] * 0.11) * (this.boost ? 1.6 : 1);
    const angle = bearing(this, target);
    if (gun === 0) {
      const lead = bearing(
        this,
        offset(target, (relative(this, target).d / 1020) * (target.speed || 0), target.course || 0),
      );
      this.fire(this, lead, 1050, 10.6 * damage, true);
      this.shot = 0.225;
    } else if (gun === 1) {
      for (let i = -2; i <= 2; i++) this.fire(this, angle + i * 0.092, 920, 9 * damage, true);
      this.shot = 0.46;
    } else {
      const chain = [target];
      for (let i = 0; i < 3; i++) {
        const q = chain[i];
        if (!q) break;
        this.beam(chain[i - 1] || this, q, '#62f6ff');
        this.hit(q, 18 * damage * 0.73 ** i);
        chain.push(
          nearest(
            q,
            this.foes.filter((e) => !chain.includes(e)),
            335,
          ),
        );
      }
      this.shot = 0.49;
    }
    this.emit('gun');
  }
  ai(e, dt) {
    if (e.hp <= 0) return;
    e.flash = Math.max(0, e.flash - dt);
    if (this.dashTime && this.trophy(1) && near(this, e, 88)) {
      if (!e.wake || this.time - e.wake > 1) {
        e.wake = this.time;
        this.hit(e, 40);
      }
    }
    if (e.guard) {
      const a = this.time * 0.9 + (e.guard === 1 ? 0 : Math.PI);
      Object.assign(e, offset(this.boss, 175, a));
      e.angle = a;
      return;
    }
    if (e.stun > 0) {
      e.stun -= dt;
      return;
    }
    const ally = this.ally;
    const prey = ally && e.side === 1 && e.kind !== 3 ? ally : this;
    const d = relative(e, prey).d,
      a = bearing(e, prey);
    e.angle = a;
    if (e.boss && e.hp < e.max * 0.52 && !e.enraged) {
      e.enraged = true;
      this.armour();
      this.emit('rage');
      this.reinforcements();
    }
    const kind = e.kind;
    if (!e.tower && !e.aim) {
      const desired =
        kind === 3 ? 0 : kind === 2 ? 458 : kind === 4 ? 415 : e.boss ? 350 : kind === 1 ? 320 : 235;
      const radial = Math.max(-1, Math.min(1, (d - desired) / 105));
      const speed = kind === 3 ? 219 : kind === 0 ? 225 : e.boss ? 155 : 148;
      e.course = a + (kind === 3 ? 0 : Math.acos(radial) * e.side);
      e.speed = speed * (d > 630 ? 2.45 : Math.abs(radial) * 0.6 + 0.45);
      move(e, e.course, e.speed * dt);
    } else e.speed = 0;
    if (kind === 3) {
      if (d < 75) {
        this.harm(25 + this.rank);
        this.hit(e, e.hp);
      }
      return;
    }
    e.wait -= dt;
    if (e.wait > 0 || d > 760) return;
    if (kind === 4) {
      const patient = nearest(
        e,
        this.foes.filter((o) => o !== e && !o.boss && o.hp < o.max),
        490,
      );
      if (patient) {
        this.beam(e, patient, '#50ffba');
        patient.hp = Math.min(patient.max, patient.hp + 23 + this.rank);
        e.wait = 1.65;
        return;
      }
    }
    if (!e.aim) {
      e.aim = { angle: a, delay: kind === 2 ? 1.18 : e.boss ? 0.92 : 0.58 };
      return;
    }
    e.aim.delay -= dt;
    if (e.aim.delay > 0) return;
    const lock = e.aim.angle;
    e.aim = null;
    const power = (14 + this.rank * 1.65) * (this.job.risk ? 1.28 : 1);
    if (kind === 2) {
      const end = offset(e, 970, lock);
      this.beam(e, end, '#ff4857');
      const diff = bearing(e, this) - lock;
      if (Math.abs(Math.sin(diff)) * relative(this, e).d < 39 && Math.cos(diff) > 0 && near(e, this, 970))
        this.harm(power * 1.7);
    } else if (e.boss) {
      const n = e.enraged ? 2 : 1;
      switch (kind) {
        case 5:
          for (let i = -2 * n; i <= 2 * n; i++) this.fire(e, lock + i * 0.15, 350, power);
          break;
        case 6:
          for (let i = 0; i < 12 + 4 * n; i++)
            this.fire(e, e.turn * 0.32 + (i * tau) / (12 + 4 * n), 242, power);
          break;
        case 7:
          for (const side of [-1, 1])
            for (let i = 0; i < 3 * n; i++)
              this.fire(e, lock + side * (0.04 + i * 0.08), 270 + i * 40, power);
          break;
        case 8:
          for (let i = 0; i < 9 * n; i++) this.fire(e, lock + (i * tau) / (9 * n), 205 + 60 * (i % 3), power);
          this.hazards.push({ x: this.x, y: this.y, left: 1.85, size: 172 });
          break;
      }
      if (this.rank >= 4 && e.turn % 3 === 0) this.spawn(3, offset(e, 128, lock));
      if (this.rank >= 8 && e.turn % 2 === 0) this.hazards.push(offsetHazard(this, lock));
      e.turn++;
    } else {
      const spread = kind === 1 ? 1 : 0;
      for (let i = -spread; i <= spread; i++) this.fire(e, lock + 0.23 * i, kind === 1 ? 275 : 345, power);
    }
    e.wait = e.boss ? (e.enraged ? 0.57 : 1.17) : kind === 2 ? 2.8 : 1.78;
  }
  objective(dt) {
    const target = this.target;
    if (this.type === 'E') {
      if (near(this, this.ally, 430)) {
        this.progress += dt;
        this.ally.angle = this.course + Math.sin(this.time * 0.27) * 1.5;
        move(this.ally, this.ally.angle, 122 * dt);
      }
    } else if (this.type === 'D') this.progress += dt;
    else if (this.radius && target) {
      if (near(this, target, this.radius)) {
        this.charge += dt;
        if (this.charge >= this.required) {
          this.progress++;
          this.charge = 0;
          this.emit('pickup', target);
          if (this.type === 'M') {
            this.tons += 8;
            this.pulse = 0;
            this.loot += 80 + this.s.parts[3] * 16;
          }
          if (this.type === 'R' && this.trophy(7)) this.hull = Math.min(this.maxHull, this.hull + 8);
          if (this.trophy(11) && 'GT'.includes(this.type)) this.boost = 4;
          if (this.type === 'R') this.shield = Math.min(this.maxShield, this.shield + 12);
          if (this.type === 'G') this.dash = 0;
          this.guiding = false;
          this.destination = null;
        }
      } else this.charge = Math.max(0, this.charge - dt * 0.33);
    }
    if (this.cache && near(this, this.cache, this.trophy(4) ? 170 : 84)) {
      this.loot += 300 + 50 * this.rank;
      this.boost = 7;
      this.emit('cache', this.cache);
      this.cache = null;
    }
    for (const d of this.drops) {
      d.ttl -= dt;
      if (near(this, d, this.trophy(4) ? 170 : 96)) {
        if (d.repair) this.hull = Math.min(this.maxHull, this.hull + (this.trophy(3) ? 44 : 28));
        else this.boost = 6;
        this.emit('pickup', d);
        d.ttl = 0;
      }
    }
    this.drops = this.drops.filter((d) => d.ttl > 0);
  }
  update(dt, dx, dy) {
    this.time += dt;
    for (const key of ['boost', 'dash', 'pulse', 'invincible', 'dashTime', 'shieldDelay', 'shot'])
      this[key] = Math.max(0, this[key] - dt);
    if (!this.shieldDelay)
      this.shield = Math.min(this.maxShield, this.shield + dt * (8 + this.s.front.gear[2]));
    if (dx || dy) {
      this.destination = null;
      this.guiding = false;
    }
    const dest = this.guiding ? this.target : this.destination;
    let speed = (335 + this.s.parts[2] * 18) * [1, 0.91, 1.18][this.s.ship],
      angle = Math.atan2(dy, dx);
    if (dest) {
      const gap = relative(this, dest).d - (this.guiding && 'HSB'.includes(this.type) ? 192 : 0);
      angle = bearing(this, dest);
      speed = Math.max(0, Math.min(speed, gap * 6));
      if (gap < 10 && !this.guiding) this.destination = null;
    } else if (!dx && !dy) speed = 0;
    if (this.dashTime) {
      angle = this.dashAngle;
      speed = 1340;
    }
    const damp = 1 - Math.exp(-dt * 19);
    this.vx += (speed * Math.cos(angle) - this.vx) * damp;
    this.vy += (speed * Math.sin(angle) - this.vy) * damp;
    this.x = wrap(this.x + this.vx * dt);
    this.y = wrap(this.y + this.vy * dt);
    if (this.time >= this.spawnClock) {
      this.reinforcements();
      this.spawnClock =
        this.time + (this.type === 'H' ? 2.75 : this.ally ? 4.25 : 5.35) - (this.job.risk ? 0.8 : 0);
    }
    if (this.rank > 0 && this.time >= this.nextStorm) {
      if (this.info.world === 1 || this.info.world === 3)
        this.hazards.push({ x: this.x, y: this.y, left: 2.35, size: 172 });
      if (this.info.world === 2)
        this.drops.push({ ...offset(this, 315, this.seed() * tau), repair: true, ttl: 9 });
      if (this.info.world === 0 && this.type !== 'H') this.spawn(3, offset(this, 470, this.seed() * tau));
      this.nextStorm += 9;
    }
    for (const h of this.hazards) {
      h.left -= dt;
      if (h.left <= 0) {
        if (near(h, this, h.size)) this.harm(32);
        for (const e of this.foes) if (near(h, e, h.size)) this.hit(e, 65);
        this.emit('blast', h);
      }
    }
    this.hazards = this.hazards.filter((h) => h.left > 0);
    for (const e of this.foes) this.ai(e, dt);
    this.gun();
    const heading = this.aim ? bearing(this, this.aim) : speed ? angle : this.angle;
    this.angle += Math.atan2(Math.sin(heading - this.angle), Math.cos(heading - this.angle)) * dt * 13;
    for (const b of this.shots) {
      if ((b.ttl -= dt) <= 0) continue;
      move(b, b.a, b.speed * dt);
      if (b.ours) {
        const e = this.foes.find((e) => e.hp > 0 && !(e.boss && this.guards) && near(e, b, e.radius + 8));
        if (e) {
          this.hit(e, b.damage);
          b.ttl = 0;
        }
      } else if (near(this, b, 33)) {
        this.harm(b.damage);
        b.ttl = 0;
      } else if (this.ally && near(this.ally, b, 46)) {
        this.ally.hp = Math.max(0, this.ally.hp - b.damage);
        b.ttl = 0;
      }
    }
    this.shots = this.shots.filter((b) => b.ttl > 0);
    this.foes = this.foes.filter((e) => e.hp > 0);
    this.effects = this.effects.filter((e) => (e.ttl -= dt) > 0);
    this.objective(dt);
    if (this.hull <= 0 || this.ally?.hp === 0 || (this.duration && this.time >= this.duration))
      this.over = 'lost';
    else if (this.progress >= this.goal) this.over = 'won';
  }
  step(dt, dx = 0, dy = 0) {
    this.accum += dt;
    while (this.accum >= 1 / 60 && !this.over) {
      this.update(1 / 60, dx, dy);
      this.accum -= 1 / 60;
    }
  }
}
function offsetHazard(b, a) {
  return { ...offset(b, 140, a), size: 210, left: 2.2 };
}
