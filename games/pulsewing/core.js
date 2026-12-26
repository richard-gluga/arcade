import { getLevel } from './levels.js';
export const DURATION = 90, BOSS_START = 64, HEIGHT = 620;
export const FOCUS = Object.freeze({ duration: 3, worldRate: .32, playerRate: .65, rechargeSeconds: 18, gateBonus: 10, pickupBonus: 15 });
export const BOOST = Object.freeze({ duration: 1.1, distance: 140, thrustSeconds: .28, returnSpeed: 100, rechargeSeconds: 10, gateBonus: 12, pickupBonus: 20 });
export const ENEMY_WAVES = Object.freeze({ counts: Object.freeze([3, 4, 5]), intervals: Object.freeze([2.85, 2.55, 2.25]), warning: .7 });
export const ENEMY_ATTACKS = Object.freeze([
  Object.freeze({ label: 'PULSE LOCK', warning: .85, cooldown: 3 }),
  Object.freeze({ label: 'MINE DROP', warning: .8, cooldown: Infinity }),
  Object.freeze({ label: 'AIM LOCK', warning: .7, cooldown: 2.2 }),
  Object.freeze({ label: 'DIVE LOCK', warning: .9, cooldown: Infinity }),
  Object.freeze({ label: '3-SHOT LOCK', warning: .7, cooldown: 2.6 }),
]);
export const phases = ['FIRST CONTACT', 'THE UNDERTOW', 'CRITICAL MASS', 'WARDEN / FINAL CONTACT'];
export const POWERUPS = Object.freeze({
  prism: { name: 'PRISM', symbol: 'P', color: '#cf9dff', duration: 9, detail: 'Three-way spread fire' },
  seeker: { name: 'SEEKER', symbol: 'S', color: '#ffb46f', duration: 10, detail: 'Homing micro-missiles' },
  aegis: { name: 'AEGIS', symbol: 'A', color: '#70ffed', duration: 14, detail: 'Absorbs two hits' },
  chrono: { name: 'CHRONO', symbol: 'T', color: '#79beff', duration: 8, detail: 'Slows enemies and their shots' },
  arc: { name: 'ARC LANCE', symbol: 'L', color: '#e7ff89', duration: 8, detail: 'Piercing, double-damage bolts' },
  nova: { name: 'NOVA', symbol: 'N', color: '#ff8dbc', duration: 0, detail: 'Clears mines and enemy fire' },
});
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
export function openings(g) {
  return g.kind === 'fork' ? [{ y: 192, gap: 194, route: 'arsenal' }, { y: 435, gap: 162, route: 'salvage' }] : [{ y: g.y, gap: g.gap }];
}
export class Flight {
  constructor(emit = () => {}) { this.emit = emit; this.status = 'idle'; this.width = 1000; this.level = getLevel(); this.focusTime = 0; this.focusCharge = 100; this.focusUses = 0; this.boostTime = 0; this.boostCharge = 100; this.boostUses = 0; this.boostOffset = 0; }
  start(width = 1000, levelId = 'reactor') {
    const level = getLevel(levelId);
    Object.assign(this, { width, level, status: 'playing', time: 0, score: 0, hull: 3, y: 310, vy: 0, held: false, invincible: 1.5, combo: 0, multiplier: 1, charge: 0, overdrive: 0, focusTime: 0, focusCharge: 100, focusUses: 0, gates: [], enemies: [], bullets: [], sparks: [], pickups: [], mines: [], currents: [], lasers: [], hazards: [], panels: [], warps: 0, powers: {}, aegis: 0, collected: [], routes: [], gateClock: 2, enemyClock: 3, fireClock: 0, missileClock: 0, gateIndex: 0, laserIndex: 0, serial: 0, phase: 0, kills: 0, passed: 0, perfect: 0, grazes: 0, maxCombo: 0, boss: null, reason: '', rng: level.seed });
    this.x = width * .23; this.scale = Math.max(.5, Math.min(1, width / 1000));
    this.boostTime = 0; this.boostCharge = 100; this.boostUses = 0; this.boostOffset = 0;
    this.waveIndex = 0; this.enemiesSpawned = 0; this.enemyClock = 2.4;
  }
  random() { this.rng = (Math.imul(this.rng, 1664525) + 1013904223) >>> 0; return this.rng / 4294967296; }
  flap() { if (this.status === 'playing') { this.vy = this.focusTime > 0 ? -140 : -235; this.emit('flap', { x: this.x, y: this.y }); } }
  activateFocus() {
    if (this.status !== 'playing' || this.focusTime > 0 || this.focusCharge < 100 || this.boss?.defeatedAt != null) return false;
    this.focusCharge = 0; this.focusTime = FOCUS.duration; this.focusUses++; this.vy = clamp(this.vy * .5, -140, 180);
    this.emit('focus', { x: this.x, y: this.y }); return true;
  }
  rechargeFocus(amount) {
    if (this.status !== 'playing' || this.focusTime > 0 || this.focusCharge >= 100) return;
    this.focusCharge = Math.min(100, this.focusCharge + amount);
    if (this.focusCharge >= 100 - 1e-8) { this.focusCharge = 100; this.emit('focusReady'); }
  }
  activateBoost() {
    if (this.status !== 'playing' || this.boostTime > 0 || this.boostCharge < 100 || this.boss?.defeatedAt != null) return false;
    this.boostCharge = 0; this.boostTime = BOOST.duration; this.boostUses++;
    this.emit('boost', { x: this.x, y: this.y }); return true;
  }
  rechargeBoost(amount) {
    if (this.status !== 'playing' || this.boostTime > 0 || this.boostCharge >= 100) return;
    this.boostCharge = Math.min(100, this.boostCharge + amount);
    if (this.boostCharge >= 100 - 1e-8) { this.boostCharge = 100; this.emit('boostReady'); }
  }
  award(points) { this.score = Math.min(10_000_000, this.score + Math.round(points * this.multiplier)); }
  energy(n) {
    if (this.overdrive > 0) return;
    this.charge = Math.min(100, this.charge + n);
    if (this.charge >= 100) { this.charge = 0; this.overdrive = 6; this.emit('overdrive', { x: this.x, y: this.y }); }
  }
  hit(reason) {
    if (this.invincible > 0 || this.overdrive > 0 || this.boss?.defeatedAt != null || this.status !== 'playing') return;
    if (this.aegis > 0 && this.powers.aegis > 0) {
      this.aegis--; this.invincible = .7; if (!this.aegis) this.powers.aegis = 0;
      this.emit('shield', { x: this.x, y: this.y }); return;
    }
    this.hull--; this.combo = 0; this.multiplier = 1; this.invincible = 1.6; this.charge = Math.max(0, this.charge - 12);
    this.emit('hit', { x: this.x, y: this.y });
    if (this.hull <= 0) this.finish(false, reason);
  }
  collect(p) {
    if (p.taken || !POWERUPS[p.type] || this.status !== 'playing') return;
    p.taken = true; this.rechargeFocus(FOCUS.pickupBonus); this.rechargeBoost(BOOST.pickupBonus); const type = p.type; this.collected.push(type); this.award(80);
    if (type === 'nova') {
      for (const e of this.enemies) if (e.hp > 0) this.destroy(e);
      for (const m of this.mines) if (m.hp > 0) { m.hp = 0; this.award(45); }
      this.sparks = []; this.lasers = []; this.hazards = this.hazards.filter(h => ['well', 'rift'].includes(h.kind)); for (const pane of this.panels) pane.hp = 0; this.energy(24);
      if (this.boss && this.boss.defeatedAt == null) {
        if (this.boss.phase === 0) for (const node of this.boss.nodes) this.damageBoss(4, node);
        else this.damageBoss(8);
      }
    } else { this.powers[type] = POWERUPS[type].duration; if (type === 'aegis') this.aegis = 2; }
    this.emit('powerup', { type, x: this.x, y: this.y });
  }
  finish(won, reason = '') {
    if (this.status !== 'playing') return;
    this.status = won ? 'won' : 'dead'; this.focusTime = 0; this.boostTime = 0; this.held = false; this.reason = reason;
    if (won) this.award(1000 + this.hull * 400);
    this.emit(won ? 'win' : 'death', { x: this.x, y: this.y });
  }
  spawnGate() {
    const n = this.gateIndex++; let kind = n > 1 && n % 6 === 3 ? 'fork' : n > 1 && n % 6 === 1 ? 'drift' : n > 3 && n % 6 === 5 ? 'iris' : 'gate';
    if (this.level.id === 'foundry' && ['drift', 'iris'].includes(kind)) kind = 'piston';
    if (this.level.id === 'void' && kind === 'drift') kind = 'phase';
    const base = 310 + Math.sin(n * 1.21) * (this.phase === 0 ? 90 : 118);
    const g = { id: ++this.serial, index: n, kind, x: this.width + 40, y: base, base, gap: this.phase === 0 ? 230 : 202, baseGap: this.phase === 0 ? 230 : 202, span: kind === 'fork' ? 128 * this.scale : 0, age: 0, counted: false, entered: false };
    this.gates.push(g);
    if (this.level.id === 'glacier') {
      if (n > 2 && n % 4 === 0 && kind !== 'fork') this.panels.push({ id: ++this.serial, kind: 'pane', x: g.x - 50 * this.scale, y: g.y, gate: g, hp: 3, max: 3, radius: 65 });
      if (n > 3 && n % 4 === 2) this.hazards.push({ kind: 'shard', x: g.x + 120 * this.scale, y: n % 8 === 2 ? 35 : 585, direction: n % 8 === 2 ? 1 : -1, age: -1, warning: 1.05, width: 16 });
    }
    if (this.level.id === 'foundry' && n > 2 && n % 4 === 0) this.hazards.push({ kind: 'vent', x: g.x + 145 * this.scale, y: g.y < 310 ? 405 : 215, direction: g.y < 310 ? -1 : 1, age: -1, warning: 1.1, duration: 1.05, width: 70 * this.scale });
    if (this.level.id === 'void') {
      if (n > 2 && n % 4 === 0) this.hazards.push({ kind: 'well', x: g.x + 125 * this.scale, y: n % 8 === 0 ? 180 : 440, radius: 125, age: 0 });
      if ([6, 12, 18].includes(n)) this.hazards.push({ kind: 'rift', x: g.x + 140 * this.scale, y: g.y < 310 ? 440 : 180, targetY: g.y, age: 0 });
    }
    const pickup = (type, y, lane) => this.pickups.push({ type, x: g.x + (kind === 'fork' ? 34 : -8) * this.scale, y, gate: g, lane, age: 0 });
    if (kind === 'fork') {
      const fork = Math.floor(n / 6);
      pickup(['prism', 'seeker', 'arc', 'prism'][fork], 192, 0);
      pickup(['aegis', 'chrono', 'nova', 'aegis'][fork], 435, 1);
    } else if (n % 3 === 0) pickup(['prism', 'aegis', 'seeker', 'chrono', 'arc', 'nova', 'prism', 'aegis', 'seeker'][Math.floor(n / 3)], g.y, 0);
    if (n > 3 && n % 3 === 1) this.mines.push({ id: ++this.serial, x: g.x + 150 * this.scale, base: base < 310 ? 465 : 150, y: base < 310 ? 465 : 150, age: n, hp: 2 });
    if ([5, 11, 17, 23].includes(n)) this.currents.push({ x: g.x + 100 * this.scale, width: 160 * this.scale, direction: n % 12 === 5 ? -1 : 1 });
  }
  spawnEnemyWave() {
    const tier = Math.min(this.phase, 2), wave = this.waveIndex++, count = ENEMY_WAVES.counts[tier], center = 170 + this.random() * 280;
    for (let i = 0; i < count; i++) {
      const offset = (i === 0 ? 0 : Math.ceil(i / 2) * (i % 2 ? -58 : 58)) * (wave % 2 ? -1 : 1);
      const base = clamp(center + offset, 100, 520);
      const kind = tier > 0 && i === count - 1 ? (wave % 2 ? 4 : 2) : tier > 1 && i === count - 2 && wave % 3 === 0 ? 2 : this.time > 12 && i === 1 ? 3 : i % 2;
      this.enemies.push({ id: ++this.serial, x: this.width + 50 + i * 48 * this.scale, base, y: base, age: i * .5, hp: tier > 1 && [2, 4].includes(kind) ? 2 : 1, kind, fire: .25 + i * .08, warning: 0, aimX: 0, aimY: 0 });
    }
    this.enemiesSpawned += count; this.enemyClock = ENEMY_WAVES.intervals[tier];
  }
  updateEnemies(dt, speed, slow) {
    const viewportRate = Math.min(1, this.width / 500);
    for (const e of this.enemies) {
      if (e.hp <= 0) continue;
      const attack = ENEMY_ATTACKS[e.kind], elapsed = dt * slow;
      e.age += elapsed;
      if (e.diveTime > 0) {
        e.x += e.diveVX * elapsed; e.y = clamp(e.y + e.diveVY * elapsed, 55, 565);
        e.diveTime = Math.max(0, e.diveTime - elapsed);
        if (!e.diveTime) { e.base = clamp(e.y, 100, 520); e.age = 0; }
      } else {
        // Charging interceptors hold their line, making their committed dive readable.
        e.x -= speed * (e.kind === 3 ? e.warning > 0 ? .5 : 1.15 : .85) * elapsed * viewportRate;
        if (!(e.kind === 3 && e.warning > 0)) e.y = e.base + Math.sin(e.age * (e.kind === 3 ? 3.4 : 2.7)) * (e.kind === 3 ? 68 : 42);
      }
      if (attack && !e.diveTime && e.x < this.width - 25 && e.x > this.x + 100) {
        if (e.warning > 0) {
          e.warning = Math.max(0, e.warning - elapsed);
          if (!e.warning) {
            const aim = Math.atan2(e.aimY - e.y, e.aimX - e.x);
            if (e.kind === 1) {
              this.mines.push({ id: ++this.serial, x: e.x + 22, base: e.y, y: e.y, age: 0, hp: 1, arming: .8 });
              this.emit('enemyMine', { x: e.x + 22, y: e.y });
            } else if (e.aimX < e.x) {
              // Attacks commit to the marked position; none track the ship afterward.
              if (e.kind === 3) {
                const diveSpeed = 440 * this.scale * viewportRate;
                e.diveTime = .65; e.diveVX = Math.cos(aim) * diveSpeed; e.diveVY = Math.sin(aim) * diveSpeed;
                this.emit('enemyDive', { x: e.x, y: e.y });
              } else {
                for (const angle of e.kind === 4 ? [-.22, 0, .22] : [0]) this.sparks.push({ x: e.x - 18, y: e.y, vx: Math.cos(aim + angle) * 150 * this.scale * viewportRate, vy: Math.sin(aim + angle) * 150 * this.scale * viewportRate, kind: 'spark' });
                this.emit('enemyVolley');
              }
            }
            e.fire = attack.cooldown;
          }
        } else {
          e.fire -= elapsed;
          if (e.fire <= 0) { e.warning = attack.warning; e.aimX = this.x; e.aimY = this.y; this.emit(e.kind === 3 ? 'enemyDiveLock' : 'enemyLock', { x: e.x, y: e.y }); }
        }
      } else if (e.warning > 0) { e.warning = 0; e.fire = .5; }
      if (Math.hypot(e.x - this.x, e.y - this.y) < 26) { if (this.overdrive) this.destroy(e); else { e.hp = 0; this.hit('Drone collision. Shoot the formation or dodge with Focus and Boost.'); } }
      if (this.status !== 'playing') return;
    }
  }
  spawnBoss() {
    this.gates = []; this.enemies = []; this.mines = []; this.currents = []; this.lasers = []; this.sparks = []; this.hazards = []; this.panels = [];
    this.boss = { x: this.width * .82, y: 310, hp: this.level.boss.hp, max: this.level.boss.hp, nodes: [-82, 82].map(offset => ({ offset, hp: this.level.boss.nodes, max: this.level.boss.nodes })), phase: 0, age: 0, shotClock: 2, beamClock: 3, beam: null, zone: null, zoneClock: 3, zoneCount: 0, shift: null, shiftClock: 3, targetY: 310, vy: 0, defeatedAt: null };
    this.invincible = Math.max(this.invincible, 1.2);
    this.emit('boss', { x: this.boss.x, y: 310 });
  }
  damageBoss(damage, node = null) {
    const b = this.boss; if (!b || b.defeatedAt != null) return;
    if (node) {
      if (node.hp <= 0) return; node.hp = Math.max(0, node.hp - damage); this.award(25);
      this.emit('bossHit', { x: b.x - 24, y: b.y + node.offset });
      if (!node.hp) { this.award(120); this.emit('node', { x: b.x - 24, y: b.y + node.offset }); }
      if (b.nodes.every(n => n.hp === 0)) this.bossPhase(1);
    } else if (b.phase > 0) {
      b.hp = Math.max(0, b.hp - damage); this.award(25); this.emit('bossHit', { x: b.x, y: b.y });
      if (b.hp === 0) { this.focusTime = 0; this.boostTime = 0; b.defeatedAt = this.time; b.beam = null; b.zone = null; b.shift = null; this.hazards = []; this.sparks = []; this.award(1800); this.emit('core', { x: b.x, y: b.y }); }
      else if (b.hp <= 28 && b.phase === 1) this.bossPhase(2);
    }
  }
  bossPhase(phase) {
    const b = this.boss; if (!b || b.phase === phase) return;
    b.phase = phase; b.shotClock = 1.1; b.beamClock = 2; b.beam = null; b.zone = null; b.zoneClock = 1.8; this.sparks = []; this.invincible = Math.max(this.invincible, .8);
    this.emit('bossPhase', { phase, x: b.x, y: b.y });
  }
  updateBoss(dt, slow) {
    const b = this.boss; if (!b || b.defeatedAt != null) return;
    b.age += dt * slow; const previousY = b.y;
    if (this.level.id === 'void') {
      b.shiftClock -= dt * slow;
      if (b.shiftClock <= 0 && !b.shift) { b.shift = { y: b.targetY < 310 ? 420 : 200, age: 0, warning: 1.1 }; this.emit('riftWarning'); }
      if (b.shift) { b.shift.age += dt; if (b.shift.age >= b.shift.warning) { b.targetY = b.shift.y; b.shift = null; b.shiftClock = b.phase === 2 ? 2.5 : 3.3; this.emit('rift', { x: b.x, y: b.y }); } }
      b.y += clamp(b.targetY - b.y, -150 * dt * slow, 150 * dt * slow);
    } else b.y = 310 + Math.sin(b.age * this.level.boss.frequency) * this.level.boss.sway[b.phase];
    b.vy = (b.y - previousY) / dt;
    b.shotClock -= dt * slow;
    if (b.shotClock <= 0) {
      const aim = Math.atan2(this.y - b.y, this.x - b.x), spread = b.phase === 0 ? [-.32, .32] : b.phase === 1 ? [-.4, -.2, 0, .2, .4] : [-.48, -.24, 0, .24, .48];
      for (const a of this.level.id === 'glacier' && b.phase > 0 ? [-.48, -.16, .16, .48] : spread) this.sparks.push({ x: b.x - 40, y: b.y, vx: Math.cos(aim + a) * (150 + b.phase * 20) * this.scale, vy: Math.sin(aim + a) * (150 + b.phase * 20) * this.scale, kind: this.level.id === 'glacier' ? 'ice' : this.level.id === 'foundry' ? 'ember' : this.level.id === 'void' ? 'orb' : b.phase === 2 ? 'hot' : 'spark', age: 0, bounces: 0 });
      b.shotClock = [2.5, 1.9, 1.4][b.phase]; this.emit('volley');
    }
    if (this.level.id === 'reactor' && b.phase > 0 && !b.beam) {
      b.beamClock -= dt * slow;
      if (b.beamClock <= 0) { b.beam = { y: clamp(this.y, 100, 520), age: 0, warning: b.phase === 2 ? 1.05 : 1.4, duration: .42 }; this.emit('warning'); }
    }
    if (this.level.id !== 'reactor' && b.phase > 0) {
      b.zoneClock -= dt * slow;
      if (b.zoneClock <= 0 && !b.zone) {
        b.zoneCount++;
        b.zone = this.level.id === 'glacier' ? { kind: 'frost', y: clamp(this.y, 120, 500), radius: 42, age: 0, warning: 1.6, duration: .7 }
          : this.level.id === 'foundry' ? { kind: 'eruption', y: b.zoneCount % 2 ? 410 : 210, direction: b.zoneCount % 2 ? -1 : 1, age: 0, warning: 1.6, duration: 1.1 }
          : { kind: 'gravity', y: b.zoneCount % 2 ? 160 : 460, age: 0, warning: 1.3, duration: 2 };
        this.emit('warning');
      }
      if (b.zone) {
        const z = b.zone; z.age += dt;
        if (z.age >= z.warning && z.age - dt < z.warning) this.emit(z.kind === 'eruption' ? 'vent' : z.kind === 'frost' ? 'shatter' : 'rift', { x: b.x, y: z.y });
        if (z.age >= z.warning && z.age <= z.warning + z.duration) {
          if (z.kind === 'frost' && Math.abs(this.y - z.y) < z.radius) this.hit('The Archon froze that band. Leave the marked frost zone before its countdown ends.');
          if (z.kind === 'eruption' && (z.direction < 0 ? this.y > z.y : this.y < z.y)) this.hit('Furnace eruption. Fly away from the warning-marked edge before ignition.');
        }
        if (z.age > z.warning + z.duration) { b.zone = null; b.zoneClock = b.phase === 2 ? 1.5 : 2.2; }
      }
    }
    if (b.beam) {
      const beam = b.beam; beam.age += dt;
      if (beam.age >= beam.warning && beam.age - dt < beam.warning) this.emit('laser');
      if (beam.age >= beam.warning && beam.age <= beam.warning + beam.duration && Math.abs(this.y - beam.y) < 24) this.hit('The Warden locked a beam onto your last position. Leave its dashed warning line.');
      if (beam.age > beam.warning + beam.duration) { b.beam = null; b.beamClock = b.phase === 2 ? 1.55 : 2.25; }
    }
  }
  update(dt) {
    if (this.status !== 'playing') return;
    // Keep forward motion and collision checks at 120 Hz even for larger callers' steps.
    if ((this.boostTime > 0 || this.boostOffset > 0) && dt > 1 / 120) {
      const step = Math.min(dt, 1 / 30), count = Math.ceil(step * 120);
      for (let i = 0; i < count; i++) this.update(step / count);
      return;
    }
    // Focus spends real foreground time; the encounter clock, weapons and warnings share slowed world time.
    const elapsed = clamp(dt, 0, 1 / 30), focused = this.focusTime > 0, focusSlice = Math.min(this.focusTime, elapsed);
    this.focusTime = Math.max(0, this.focusTime - elapsed); if (this.focusTime < 1e-8) this.focusTime = 0;
    if (focused && !this.focusTime) this.emit('focusEnd');
    if (!focused) this.rechargeFocus(elapsed * 100 / FOCUS.rechargeSeconds);
    const playerDt = elapsed - focusSlice * (1 - FOCUS.playerRate);
    dt = elapsed - focusSlice * (1 - FOCUS.worldRate); this.time += dt;
    // Dash and recovery follow world time, so Focus also gives precise forward control.
    // Recovery is slower than scrolling: a passed gate can never sweep back onto the ship.
    const boosting = this.boostTime > 0, boostSlice = Math.min(this.boostTime, dt);
    this.boostTime = Math.max(0, this.boostTime - dt); if (this.boostTime < 1e-8) this.boostTime = 0;
    this.boostOffset = Math.max(0, Math.min(BOOST.distance * this.scale, this.boostOffset + BOOST.distance / BOOST.thrustSeconds * this.scale * boostSlice) - BOOST.returnSpeed * this.scale * (dt - boostSlice));
    this.x = this.width * .23 + this.boostOffset;
    if (boosting && !this.boostTime) this.emit('boostEnd');
    if (!boosting) this.rechargeBoost(elapsed * 100 / BOOST.rechargeSeconds);
    const phase = this.time < 22 ? 0 : this.time < 44 ? 1 : this.time < BOSS_START ? 2 : 3;
    if (phase !== this.phase) { const restored = this.hull < 3; this.phase = phase; if (restored) this.hull++; this.emit('phase', { phase, restored }); }
    this.invincible = Math.max(0, this.invincible - dt); this.overdrive = Math.max(0, this.overdrive - dt);
    for (const type of Object.keys(this.powers)) this.powers[type] = Math.max(0, this.powers[type] - dt);
    const slow = this.powers.chrono > 0 ? .52 : 1;
    let gravity = focused ? 420 : 720;
    for (const c of this.currents) if (this.x > c.x && this.x < c.x + c.width) gravity += c.direction * 280;
    for (const h of this.hazards) if (h.kind === 'well' && Math.abs(h.x - this.x) < h.radius) gravity += clamp((h.y - this.y) * 2.2, -320, 320);
    if (this.boss?.zone?.kind === 'gravity') gravity += clamp((this.boss.zone.y - this.y) * 1.8, -300, 300);
    this.vy = this.held ? Math.max(focused ? -130 : -210, this.vy - (focused ? 650 : 1350) * playerDt) : Math.min(focused ? 200 : 350, this.vy + gravity * playerDt); this.y += this.vy * playerDt;
    if (this.y < 26 || this.y > 594) { this.y = clamp(this.y, 26, 594); this.vy = this.y < 100 ? 80 : -180; this.hit('You clipped the energy field. Short taps keep your flight level.'); }
    if (this.status !== 'playing') return;
    const speed = (200 + Math.min(this.phase, 2) * 19) * this.scale;
    this.gateClock -= dt;
    if (this.gateClock <= 0 && this.time < 58) { this.spawnGate(); this.gateClock = this.phase === 0 ? 2.35 : 2.25; }
    for (const g of this.gates) {
      g.x -= speed * dt; g.age += dt;
      if (g.kind === 'drift') g.y = g.base + Math.sin(g.age * 1.25) * 40;
      if (g.kind === 'iris') g.gap = g.baseGap + Math.sin(g.age * 2) * 22;
      if (g.kind === 'piston') { g.gap = g.baseGap + 18 - Math.max(0, Math.sin(g.age * 1.8)) * 34; g.y = g.base + Math.sin(g.age * .8) * 22; }
      if (g.kind === 'phase') { g.y = g.base + Math.sin(g.age * .95) * 52; g.gap = g.baseGap + 14; }
      const lanes = openings(g), lane = lanes.reduce((a, b) => Math.abs(this.y - a.y) < Math.abs(this.y - b.y) ? a : b), dy = Math.abs(this.y - lane.y), safe = dy < lane.gap / 2 - 10;
      if (g.x - 29 < this.x && g.x + g.span + 29 > this.x && !safe) this.hit(g.kind === 'fork' ? 'The fork has two passages. Commit above or below its solid divider.' : 'A moving gate caught your wing. Watch the glowing edges.');
      if (this.status !== 'playing') return;
      if (!g.entered && g.x < this.x) {
        g.entered = true;
        if (g.kind === 'fork' && safe) { g.route = lane.route; this.routes.push(lane.route); this.emit('route', { route: lane.route }); }
      }
      if (!g.counted && g.x + g.span < this.x) {
        g.counted = true; this.passed++;
        if (safe) {
          this.rechargeFocus(FOCUS.gateBonus); this.rechargeBoost(BOOST.gateBonus); this.combo++; this.maxCombo = Math.max(this.maxCombo, this.combo); this.multiplier = Math.min(8, 1 + Math.floor(this.combo / 3));
          const perfect = dy < 36, graze = !perfect && dy > lane.gap / 2 - 33;
          if (perfect) this.perfect++; if (graze) this.grazes++;
          this.award(perfect ? 180 : graze ? 240 : 100); if (g.route === 'salvage') this.award(150);
          this.energy(perfect ? 20 : graze ? 25 : 12); this.emit('gate', { x: this.x, y: this.y, perfect, graze, multiplier: this.multiplier });
        }
      }
    }
    this.gates = this.gates.filter(g => g.x + g.span > -60);
    for (const p of this.pickups) {
      p.x -= speed * dt; p.age += dt;
      if (p.gate) p.y = openings(p.gate)[p.lane].y;
      if (Math.hypot(p.x - this.x, p.y - this.y) < 38) this.collect(p);
    }
    this.pickups = this.pickups.filter(p => !p.taken && p.x > -40);
    for (const c of this.currents) c.x -= speed * dt;
    this.currents = this.currents.filter(c => c.x + c.width > -20);
    for (const m of this.mines) {
      m.x -= speed * dt; m.age += dt * slow; m.y = m.base + Math.sin(m.age * 2) * 34;
      m.arming = Math.max(0, (m.arming || 0) - dt * slow);
      if (!m.arming && m.hp > 0 && Math.hypot(m.x - this.x, m.y - this.y) < 32) { m.hp = 0; this.hit('A spinning mine caught you. Shoot it or take the open lane.'); this.emit('mine', { x: m.x, y: m.y }); }
    }
    this.updateHazards(dt, speed, slow);
    const laserTimes = this.level.id === 'reactor' ? [27, 40, 54] : this.level.id === 'glacier' ? [34, 51] : this.level.id === 'foundry' ? [36] : [30, 50];
    if (this.laserIndex < laserTimes.length && this.time >= laserTimes[this.laserIndex]) {
      this.laserIndex++; this.lasers.push({ y: clamp(this.y, 130, 490), age: 0, warning: 1.5, duration: .5 }); this.emit('warning');
    }
    for (const l of this.lasers) {
      l.age += dt;
      if (l.age >= l.warning && l.age - dt < l.warning) this.emit('laser');
      if (l.age >= l.warning && l.age <= l.warning + l.duration && Math.abs(this.y - l.y) < 22) this.hit('A security laser fired. Move away from the dashed warning line.');
    }
    this.lasers = this.lasers.filter(l => l.age < l.warning + l.duration);
    if (this.status !== 'playing') return;
    this.enemyClock -= dt;
    if (this.enemyClock <= 0 && this.time < 60) this.spawnEnemyWave();
    this.updateEnemies(dt, speed, slow);
    if (this.status !== 'playing') return;
    if (phase === 3 && !this.boss) this.spawnBoss();
    this.updateBoss(dt, slow);
    if (this.status !== 'playing') return;
    this.fireClock -= dt; this.missileClock -= dt;
    if (this.fireClock <= 0 && this.boss?.defeatedAt == null) {
      this.fireClock = this.overdrive > 0 ? .1 : .19;
      const arc = this.powers.arc > 0, velocity = (arc ? 850 : 650) * this.scale;
      for (const angle of this.overdrive > 0 || this.powers.prism > 0 ? [-.16, 0, .16] : [0]) this.bullets.push({ x: this.x + 20, y: this.y, vx: Math.cos(angle) * velocity, vy: Math.sin(angle) * velocity, kind: arc ? 'arc' : this.powers.prism > 0 ? 'prism' : 'shot', damage: arc ? 2 : 1, hits: [], life: 4 });
      this.emit('shot');
    }
    if (this.powers.seeker > 0 && this.missileClock <= 0 && this.boss?.defeatedAt == null) {
      this.missileClock = .65; this.bullets.push({ x: this.x + 20, y: this.y, vx: 420 * this.scale, vy: 0, kind: 'seeker', damage: 3, hits: [], life: 4 }); this.emit('missile');
    }
    for (const b of this.bullets) {
      if (b.kind === 'seeker') {
        const targets = this.enemies.filter(e => e.hp > 0 && e.x > b.x);
        if (this.boss && this.boss.defeatedAt == null) {
          if (this.boss.phase === 0) targets.push(...this.boss.nodes.filter(n => n.hp > 0).map(n => ({ x: this.boss.x - 24, y: this.boss.y + n.offset })));
          else targets.push(this.boss);
        }
        const target = targets.sort((a, c) => Math.hypot(a.x - b.x, a.y - b.y) - Math.hypot(c.x - b.x, c.y - b.y))[0];
        if (target && target.x > b.x) { const a = Math.atan2(target.y - b.y, target.x - b.x); b.vx = Math.cos(a) * 420 * this.scale; b.vy = Math.sin(a) * 420 * this.scale; }
      }
      const oldX = b.x; b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
      for (const e of [...this.enemies, ...this.mines, ...this.panels]) if (e.hp > 0 && !b.hits.includes(e.id) && oldX <= e.x + 20 && b.x >= e.x - 20 && Math.abs(b.y - e.y) < (e.radius || 25)) {
        e.hp -= b.damage; b.hits.push(e.id); if (b.kind !== 'arc') b.done = true;
        if (e.hp <= 0) { if (e.kind === 'pane') { this.award(90); this.energy(8); this.emit('shatter', { x: e.x, y: e.y }); } else if (this.mines.includes(e)) { this.award(45); this.energy(5); this.emit('mine', { x: e.x, y: e.y }); } else this.destroy(e); }
        if (b.done) break;
      }
      const boss = this.boss;
      if (!b.done && boss && boss.defeatedAt == null) {
        const node = boss.nodes.find(n => n.hp > 0 && oldX <= boss.x && b.x >= boss.x - 48 && Math.abs(b.y - (boss.y + n.offset)) < 30);
        if (node) { this.damageBoss(b.damage, node); b.done = true; }
        else if (oldX <= boss.x + 35 && b.x >= boss.x - 40 && Math.abs(b.y - boss.y) < 58) { if (boss.phase > 0) this.damageBoss(b.damage); b.done = true; }
      }
    }
    for (const s of this.sparks) {
      s.age = (s.age || 0) + dt * slow;
      if (s.kind === 'ice') s.vy += 10 * dt * slow;
      if (s.kind === 'orb') s.vy += Math.sin(s.age * 3) * 28 * dt * slow;
      s.x += s.vx * dt * slow; s.y += s.vy * dt * slow;
      if (s.kind === 'ember' && !s.bounces && (s.y < 32 || s.y > 588)) { s.vy *= -1; s.y = clamp(s.y, 32, 588); s.bounces = 1; }
      if (Math.hypot(s.x - this.x, s.y - this.y) < 20) { s.x = -100; this.hit('Enemy fire hit. Keep moving between volleys and leave the marked danger zones.'); }
    }
    if (this.status !== 'playing') return;
    this.sparks = this.sparks.filter(s => s.x > -30 && s.y > -30 && s.y < HEIGHT + 30);
    this.bullets = this.bullets.filter(b => !b.done && b.x < this.width + 50 && b.y > -30 && b.y < HEIGHT + 30 && b.life > 0);
    this.enemies = this.enemies.filter(e => e.x > -40 && e.hp > 0); this.mines = this.mines.filter(e => e.x > -40 && e.hp > 0);
    if (this.boss?.defeatedAt != null && (this.time - this.boss.defeatedAt >= 1.6 || this.time >= DURATION)) this.finish(true);
    else if (this.time >= DURATION) this.finish(false, this.boss?.phase === 0 ? 'Break BOTH glowing shield satellites first, then match the core’s height.' : `${this.level.boss.name} sealed the sector. Take an arsenal route and bring powered weapons to the finale.`);
  }
  updateHazards(dt, speed, slow) {
    for (const pane of this.panels) {
      pane.x -= speed * dt; pane.y = pane.gate.y;
      if (pane.hp > 0 && Math.abs(pane.x - this.x) < 24 && Math.abs(pane.y - this.y) < pane.radius + 9) {
        if (this.overdrive) { pane.hp = 0; this.award(90); this.emit('shatter', { x: pane.x, y: pane.y }); }
        else this.hit('Crystal barricade. Line up your cannons to shatter it, or skim through the space above or below.');
      }
    }
    this.panels = this.panels.filter(p => p.hp > 0 && p.x > -30);
    for (const h of this.hazards) {
      h.x -= speed * dt;
      if (h.kind === 'shard' || h.kind === 'vent') {
        if (h.age < 0 && h.x < this.x + speed * (h.kind === 'shard' ? 2 : 1.5)) { h.age = 0; this.emit('hazardWarning'); }
        if (h.age >= 0) h.age += dt;
        if (h.age >= h.warning) {
          if (h.age - dt < h.warning) this.emit(h.kind === 'vent' ? 'vent' : 'shatter', { x: h.x, y: h.y });
          if (h.kind === 'shard') { h.y += h.direction * 350 * dt * slow; if (Math.hypot(h.x - this.x, h.y - this.y) < 29) { h.done = true; this.hit('A falling shard clipped you. Watch its dotted drop line.'); } }
          else if (h.age > h.warning + h.duration) h.done = true;
          else if (Math.abs(h.x - this.x) < h.width / 2 + 12 && (h.direction < 0 ? this.y > h.y : this.y < h.y)) this.hit('A furnace vent erupted. Its marked column warns before ignition.');
        }
      } else {
        h.age += dt;
        if (h.kind === 'rift' && !h.done && Math.hypot(h.x - this.x, h.y - this.y) < 29) {
          const safe = this.gates.every(g => g.x - 29 > this.x || g.x + g.span + 29 < this.x || openings(g).some(lane => Math.abs(h.targetY - lane.y) < lane.gap / 2 - 14));
          if (safe) { h.done = true; this.y = h.targetY; this.vy *= .3; this.invincible = Math.max(this.invincible, .7); this.warps++; this.award(150); this.energy(10); this.emit('rift', { x: this.x, y: this.y }); }
        }
      }
    }
    this.hazards = this.hazards.filter(h => !h.done && h.x > -150 && h.y > -80 && h.y < 700);
  }
  destroy(e) { e.hp = 0; this.kills++; this.award(65); this.energy(4); this.emit('kill', { x: e.x, y: e.y }); }
}
