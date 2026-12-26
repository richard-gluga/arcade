import { Flight, relative, wrap, docked } from './flight.js?belt=1';
import { intercept, settleRaid, patrolDue } from './campaign.js?belt=1';
import { load, missions, maxHull } from './progress.js';

const pilots = ['Kite', 'Nova', 'Flint', 'Sol'];
const turn = (o, a, dt) => {
  const d = a - o.angle;
  o.angle += Math.atan2(Math.sin(d), Math.cos(d)) * Math.min(1, dt * 8);
};
function fly(o, vx, vy, dt) {
  const k = 1 - Math.exp(-5 * dt);
  o.vx += (vx - o.vx) * k;
  o.vy += (vy - o.vy) * k;
  o.x = wrap(o.x + o.vx * dt);
  o.y = wrap(o.y + o.vy * dt);
}
function contact(f, x, y) {
  return { x: wrap(f.x + x), y: wrap(f.y + y), angle: 0, vx: 0, vy: 0 };
}

// All ships and shots share the same wrapping coordinates as the ore field.
// Only durable stakes go in the save. A resumed patrol approaches at full strength.
export class Belt extends Flight {
  constructor(s, emit) {
    super(s, emit);
    this.rivals = pilots.slice(0, 2 + Math.ceil(s.world / 2)).map((name, i) => ({
      ...contact(this, [-225, 458, -640, 220][i], [24, 215, -300, 650][i]),
      name,
      index: i,
      cut: 0,
      target: null,
      delay: 0,
      angle: i ? 1.96 : 2.05,
    }));
    this.raiders = [];
    this.shots = [];
    this.traces = [];
    this.lock = null;
    this.firing = false;
    this.gun = this.flash = this.drive = this.boost = this.grace = this.escape = this.exposure = 0;
    this.boostAngle = 0;
    this.raidKills = 0;
    if (this.raid) this.deploy(true);
  }
  get raid() {
    return this.s.front.job?.id === missions ? this.s.front.job : null;
  }
  get cruiseSpeed() {
    return this.boost ? 1060 : super.cruiseSpeed;
  }
  get maxHp() {
    return maxHull(this.s);
  }
  get integrity() {
    return this.raid?.hp || maxHull(this.s);
  }
  get contested() {
    return this.rivals.some((o) => o.target === this.target && o.cut > 0);
  }
  get distance() {
    return this.raiders.reduce((d, r) => Math.min(d, relative(this, r).d), Infinity);
  }
  get threat() {
    return !this.grace && patrolDue(this.s, true);
  }
  // Ore belongs to the first ship through the seam, including a perfectly timed cut.
  breakRock(perfect) {
    const contested = this.contested;
    super.breakRock(perfect, contested);
    if (!this.raid && !this.grace && intercept(this.s)) this.deploy();
    this.emit('secured');
  }
  replace(r) {
    for (const o of this.rivals)
      if (o.target === r) {
        o.target = null;
        o.cut = 0;
        o.delay = 1.6;
      }
    super.replace(r);
  }
  prospect(o, dt) {
    if (o.delay > 0) {
      o.delay -= dt;
      fly(o, 0, 0, dt);
      return;
    }
    if (!o.target) {
      let best = -Infinity;
      for (const r of this.rocks) {
        if (r.clock || this.rivals.some((m) => m.target === r)) continue;
        if (this.preview && r === this.target) continue;
        // Local miners favour rare, rich rocks. One prospector follows your claim.
        const race = o.index === 1 && this.working && this.target === r && this.s.best.tons > 0;
        const score = (race ? 460 : 0) + r.kind * 92 + (r.rich ? 95 : 0) + r.tons * 10 - relative(o, r).d;
        if (score > best) {
          o.target = r;
          best = score;
        }
      }
      if (!o.target) return;
    }
    const r = o.target,
      v = relative(o, r),
      a = Math.atan2(v.y, v.x);
    const speed = Math.max(-180, Math.min(245, (v.d - r.r - 103) * 3.4));
    turn(o, a, dt);
    fly(o, Math.cos(a) * speed + r.vx * 0.74, Math.sin(a) * speed + r.vy * 0.74, dt);
    o.cutting = v.d < r.r + 159;
    if (!o.cutting || !this.s.active) return;
    o.cut += (dt * (1 + this.s.world * 0.14)) / (4.6 + 0.017 * r.r + o.index * 0.23);
    if (o.cut < 1) return;
    const stolen = this.working && this.target === r;
    this.replace(r);
    this.emit('claimed', { r, name: o.name, stolen });
  }
  deploy(resume = false) {
    this.raid.phase = 'flight';
    const count =
      1 +
      Number(this.s.world > 0 || this.s.best.tons >= 30) +
      Number(this.s.world >= 2) +
      Number(this.s.world === 3);
    this.raidKills = this.escape = this.exposure = 0;
    this.firing = false;
    this.raiders = Array.from({ length: count }, (_, i) => {
      const a =
        (this.working
          ? Math.atan2(relative(this, this.target).y, relative(this, this.target).x)
          : this.angle) +
        1.15 +
        i * 0.94;
      const heavy = i === 2;
      const max = (heavy ? 145 : 102) + this.s.world * 15 + Math.min(50, this.s.cycle * 6);
      return {
        ...contact(this, Math.cos(a) * (420 + 65 * i), Math.sin(a) * (420 + 65 * i)),
        kind: i % 3,
        angle: a + Math.PI,
        hp: max,
        max,
        shot: 1.05 + i * 0.66,
        aim: null,
        side: i % 2 ? -1 : 1,
        hit: 0,
      };
    });
    if (!resume) this.emit('attack');
  }
  finish(result) {
    const receipt = settleRaid(this.s, result, this.raidKills);
    if (!receipt) return;
    this.raiders = [];
    this.shots = [];
    this.lock = null;
    this.firing = false;
    this.grace = result === 'lost' ? 12 : 7;
    this.escape = this.exposure = 0;
    if (result === 'lost') {
      this.stop();
      this.chain = this.chainTime = this.streak = 0;
    }
    this.emit('settled', receipt);
  }
  mine(r) {
    if (this.boost > 0 || this.full) return false;
    this.firing = false;
    return super.mine(r);
  }
  fight(enemy) {
    if (!this.raid || this.boost) return;
    if (!enemy && this.firing) {
      this.firing = false;
      this.lock = null;
      return;
    }
    this.stop();
    this.lock = enemy || null;
    this.firing = true;
    this.emit('armed');
  }
  run(dx, dy) {
    if (!this.raid || this.drive > 0) return;
    const v = relative(this, this.closest());
    this.boostAngle = dx || dy ? Math.atan2(dy, dx) : Math.atan2(-v.y, -v.x);
    this.stop();
    this.firing = false;
    this.lock = null;
    this.drive = 5.5;
    this.boost = 0.82;
    this.emit('boost');
  }
  closest() {
    return this.raiders.reduce(
      (best, o) => (!best || relative(this, o).d < relative(this, best).d ? o : best),
      null,
    );
  }
  volley(dt) {
    this.gun = Math.max(0, this.gun - dt);
    if (!this.firing || !this.raid) return;
    const focus = this.lock || this.closest();
    const v = relative(this, focus);
    turn(this, Math.atan2(v.y, v.x), dt);
    if (this.gun > 0 || v.d > 600) return;
    const gun = this.s.front.weapon;
    this.gun = [0.23, 0.48, 0.42][gun];
    const damage = [10, Math.max(9, 45 - v.d * 0.072), 15][gun] * (1 + this.s.front.gear[0] * 0.11);
    const targets = [focus];
    if (gun === 2)
      for (const r of this.raiders)
        if (r !== focus && relative(r, focus).d < 440 && targets.length < 3) targets.push(r);
    let from = this;
    this.emit('gun');
    for (const r of targets) {
      this.traces.push({ from, to: r, gun, life: 0.115 });
      r.hp -= damage;
      r.hit = 0.13;
      from = r;
      if (r.hp > 0) continue;
      if (r === this.lock) this.lock = null;
      this.raiders.splice(this.raiders.indexOf(r), 1);
      this.raidKills++;
      this.emit('kill', r);
    }
    if (!this.raiders.length) this.finish('won');
  }
  pursue(o, dt) {
    const v = relative(o, this),
      a = Math.atan2(v.y, v.x);
    const speed = Math.min(220 + 10 * this.s.world, Math.max(-138, (v.d - [207, 258, 320][o.kind]) * 1.8));
    const orbit = o.side * (o.aim ? 14 : 85) * Math.max(0, Math.min(1, (450 - v.d) / 150));
    turn(o, o.aim?.angle ?? a, dt);
    fly(o, Math.cos(a) * speed - Math.sin(a) * orbit, Math.sin(a) * speed + Math.cos(a) * orbit, dt);
    o.hit = Math.max(0, o.hit - dt);
    o.shot -= dt;
    if (!o.aim && o.shot < 0.85 && v.d <= 480) o.aim = { angle: a };
    if (!o.aim) return;
    // Tracking stops before the shot. A late strafe can dodge the volley.
    if (o.shot > 0.36) o.aim.angle = a;
    if (o.shot > 0) return;
    const speedOfShot = o.kind === 2 ? 335 : 458;
    for (const offset of o.kind === 1 ? [-0.14, 0, 0.14] : [0]) {
      const d = o.aim.angle + offset;
      this.shots.push({
        x: o.x,
        y: o.y,
        vx: Math.cos(d) * speedOfShot,
        vy: Math.sin(d) * speedOfShot,
        life: 1.55,
        damage: o.kind === 2 ? 38 : o.kind === 1 ? 14 : 25,
      });
    }
    o.aim = null;
    o.shot = 2.14 - this.s.world * 0.12 + o.kind * 0.16;
    this.emit('shot');
  }
  combat(dt) {
    for (const o of this.raiders) this.pursue(o, dt);
    this.volley(dt);
    if (!this.raid) return;
    for (const p of this.shots) {
      p.x = wrap(p.x + p.vx * dt);
      p.y = wrap(p.y + p.vy * dt);
      p.life -= dt;
      if (relative(this, p).d < 46 && !this.boost && this.flash <= 0) {
        p.life = 0;
        const damage = Math.max(6, p.damage - this.s.front.gear[2]);
        this.flash = 0.31;
        if (this.raid.hp <= damage) {
          this.finish('lost');
          return;
        }
        this.raid.hp -= damage;
        this.emit('hurt');
      } else if (
        this.rocks.some((r) => !r.clock && Math.abs(wrap(r.x - p.x)) < r.r && relative(p, r).d < r.r * 0.79)
      ) {
        p.life = 0;
        this.emit('blocked', p);
      }
    }
    this.shots = this.shots.filter((p) => p.life > 0);
    this.escape = this.distance > 620 ? this.escape + dt : 0;
    if (this.escape >= 1.2 || docked(this)) this.finish('escaped');
  }
  step(dt, dx = 0, dy = 0) {
    for (const k of ['flash', 'drive', 'grace']) this[k] = Math.max(0, this[k] - dt);
    this.traces = this.traces.filter((t) => (t.life -= dt) > 0);
    if (this.boost > 0) {
      this.boost = Math.max(0, this.boost - dt);
      dx = Math.cos(this.boostAngle);
      dy = Math.sin(this.boostAngle);
      this.vx = dx * 1060;
      this.vy = dy * 1060;
      this.waypoint = null;
    }
    super.step(dt, dx, dy);
    for (const o of this.rivals) this.prospect(o, dt);
    if (this.raid) {
      this.combat(dt);
      return;
    }
    if (!this.s.active || !load(this.s) || docked(this) || this.grace) return;
    this.exposure += dt;
    if ((this.working && this.work > 0.08 && this.threat) || this.exposure > 19 - this.s.world * 3) {
      if (intercept(this.s, true)) this.deploy();
    }
  }
}
