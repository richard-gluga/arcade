import { emptyFit } from './progress.js';
import { threatFor } from './equipment.js';
import { SECTORS, POWERS, UPGRADES, SHIPS } from './content.js';
import { setupEncounter, updateMechanics, sling, crystalBurst, rewardEncounter } from './mechanics.js';
export const TAU = Math.PI * 2;
export const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
export const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const angleTo = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
export const turn = (a, b, speed) => a + clamp(Math.atan2(Math.sin(b - a), Math.cos(b - a)), -speed, speed);
export function randomGenerator(seed) { return () => { seed |= 0; seed = seed + 0x6d2b79f5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export class Game {
  constructor(emit = () => {}, seed = Date.now()) {
    this.seed = seed >>> 0 || 1; this.shipId = 'wayfarer'; this.source = 'free'; this.emit = emit; this.random = randomGenerator(seed); this.width = 1200; this.height = 720; this.status = 'idle'; this.mode = 'campaign'; this.wave = 1; this.score = 0; this.time = 0;
    this.fit = emptyFit(); this.threat = threatFor(); this.upgrades = Object.fromEntries(UPGRADES.map(u => [u.id, 0])); this.enemies = []; this.bullets = []; this.pickups = []; this.hazards = []; this.boss = null;
    this.ship = { x: 600, y: 360, vx: 0, vy: 0, angle: -Math.PI / 2, hull: 5, invincible: 0, dash: 0, shield: 0 }; this.powers = {}; this.combo = 1; this.novaCharge = 100; this.dashCooldown = 0;
  }
  get sectorIndex() { return Math.floor((this.wave - 1) / 4) % 3; }
  get sector() { return SECTORS[this.sectorIndex]; }
  get maxHull() { return SHIPS[this.shipId].hull + this.upgrades.hull + this.fit.hull; }
  get dashDelay() { return Math.max(1.2, (this.shipId === 'wraith' ? 4 : 5) - this.upgrades.thrusters - this.fit.thrusters * .3 - (this.shipId === 'wraith' ? this.fit.signature * .2 : 0)); }
  get cannonDamage() { return (1 + this.upgrades.damage * .3) * (1 + this.fit.damage * .2); }
  get playing() { return this.status === 'playing'; }
  resize(width, height) {
    if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return;
    const sx = width / this.width, sy = height / this.height;
    // Keep each object's relative location, including encounter references that also
    // occur in the enemy list. Velocities, hitboxes and run state stay in world units.
    const points = new Set([this.ship, this.boss, this.held, this.encounter?.hunter,
      ...this.enemies, ...this.bullets, ...this.pickups, ...this.hazards,
      ...(this.throws || []), ...(this.echoes || []), ...(this.drones || []), ...(this.encounter?.nodes || [])]);
    for (const point of points) if (point) { point.x *= sx; point.y *= sy; }
    this.width = width; this.height = height;
  }
  start(mode = 'campaign', checkpoint = null, options = {}) {
    this.shipId = checkpoint?.ship ?? options.ship ?? 'wayfarer'; this.source = checkpoint?.source ?? options.source ?? 'free'; this.seed = (checkpoint?.seed ?? options.seed ?? this.seed) >>> 0 || 1;
    this.mode = checkpoint?.mode ?? mode; this.wave = checkpoint?.wave ?? 1; this.score = checkpoint?.score ?? 0;
    this.fit = { ...(checkpoint?.fit ?? options.fit ?? emptyFit()) };
    this.upgrades = checkpoint ? { ...checkpoint.upgrades } : Object.fromEntries(UPGRADES.map(u => [u.id, 0]));
    this.ship = { x: this.width / 2, y: this.height / 2, vx: 0, vy: 0, angle: -Math.PI / 2, hull: checkpoint?.hull ?? this.maxHull, invincible: 2.5, dash: 0, shield: 0 };
    this.time = 0; this.kills = 0; this.combo = 1; this.chain = 0; this.comboTime = 0; this.novaCharge = 100; this.dashCooldown = 0; this.powers = {}; this.collected = []; this.shots = 0; this.beginWave(checkpoint?.phase === 'dock');
  }
  snapshot() { return { phase: this.status === 'upgrade' ? 'dock' : 'flight', fit: { ...this.fit }, ship: this.shipId, seed: this.seed, source: this.source, mode: this.mode, wave: this.wave, score: this.score, hull: this.ship.hull, upgrades: { ...this.upgrades } }; }
  beginWave(docked = false) {
    this.random = randomGenerator(this.seed ^ Math.imul(this.wave, 2654435761));
    this.status = 'playing'; this.enemies = []; this.bullets = []; this.pickups = []; this.hazards = []; this.boss = null; this.waveTime = 0; this.spawnClock = .6; this.hazardClock = 4; this.fireClock = 0; this.missileClock = 0; this.clearClock = 0; this.comboTime = 0; this.combo = 1; this.chain = 0;
    this.ship.x = this.width / 2; this.ship.y = this.height * .67; this.ship.vx = this.ship.vy = 0; this.ship.invincible = 2.5;
    this.threat = threatFor(this.fit, this.upgrades);
    this.ship.shield = Math.max(this.ship.shield, this.fit.shield);
    const cycle = (this.wave - 1) % 4;
    this.remaining = cycle === 3 ? 0 : 5 + cycle * 2 + this.sectorIndex * 2 + Math.floor((this.wave - 1) / 12) * 3 + this.threat.extra;
    this.initialThreats = this.remaining; setupEncounter(this);
    if (cycle === 3) this.spawnBoss();
    if (docked) { this.status = 'upgrade'; this.prepareChoices(); this.emit('upgrade', { restored: true }); return; }
    this.emit('wave', { wave: this.wave, sector: this.sectorIndex });
    // A guaranteed first capsule teaches collection before random drops begin.
    if (this.wave === 1) this.pickups.push({ x: this.width / 2, y: this.height * .50, type: SHIPS[this.shipId].capsule, life: 24, angle: 0 });
  }
  spawnRock(x, y, size = 3, vx, vy) {
    const angle = this.random() * TAU, speed = 27 + this.random() * 26 + this.sectorIndex * 9;
    const rock = { type: 'rock', x, y, vx: vx ?? Math.cos(angle) * speed, vy: vy ?? Math.sin(angle) * speed, size, r: size * 12 + 8, hp: [0, 1, 2, 4][size] * this.threat.armor, angle, spin: (this.random() - .5) * .6, seed: this.random() * 10000, age: 0, dead: false };
    rock.crystal = this.encounter?.type === 'crystal' && size > 1; this.enemies.push(rock); return rock;
  }
  spawnEnemy() {
    if (this.wave === 1 && this.remaining === this.initialThreats) { this.spawnRock(this.ship.x + 130, this.ship.y - 80, 3, -10, 5); return; }
    const side = Math.floor(this.random() * 4), x = side < 2 ? (side === 0 ? -30 : this.width + 30) : this.random() * this.width, y = side >= 2 ? (side === 2 ? -30 : this.height + 30) : this.random() * this.height;
    const cycle = (this.wave - 1) % 4;
    if (cycle === 0 || this.random() < .55) {
      const target = { x: this.width / 2 + (this.random() - .5) * 300, y: this.height / 2 + (this.random() - .5) * 250 }, a = angleTo({ x, y }, target), speed = 35 + this.random() * 30 + this.wave * 2;
      this.spawnRock(x, y, 3, Math.cos(a) * speed, Math.sin(a) * speed);
    } else {
      const type = cycle === 2 && this.random() < .45 ? 'mine' : 'raider';
      this.enemies.push({ type, x, y, vx: 0, vy: 0, r: type === 'mine' ? 19 : 24, hp: (type === 'mine' ? 3 : 5 + Math.floor(this.wave / 5)) * this.threat.armor, angle: 0, spin: 1, seed: this.random() * 10000, age: 0, fire: 2.2, dead: false });
    }
  }
  spawnBoss() {
    const hp = (150 + this.sectorIndex * 70 + Math.floor(this.wave / 13) * 100) * this.threat.armor;
    this.boss = { type: 'boss', x: this.width / 2, y: this.height * .25, r: 65 + this.sectorIndex * 10, hp, maxHp: hp, phase: 0, angle: 0, age: 0, fire: 2.8, laser: 5, telegraph: 0, targetAngle: 0, dead: false };
    this.emit('boss', { ...this.boss });
  }
  award(points) { this.score = Math.min(10000000, this.score + Math.round(points * this.combo * (1 + this.upgrades.magnet * .1))); }
  hit(enemy, damage) {
    if (enemy.dead || !this.playing) return;
    enemy.hp -= damage; enemy.flash = .09;
    if (enemy.hp > 0) return;
    enemy.dead = true; this.kills++; this.chain++; this.combo = Math.min(8, 1 + Math.floor(this.chain / 5)); this.comboTime = 4.5;
    this.award(enemy.type === 'boss' ? 3000 + this.sectorIndex * 1000 : enemy.type === 'rock' ? (4 - enemy.size) * 35 : 180);
    this.novaCharge = Math.min(100, this.novaCharge + (enemy.type === 'boss' ? 100 : 3.5 * (1 + this.upgrades.reactor * .35 + this.fit.reactor * .2)));
    this.emit('explosion', { x: enemy.x, y: enemy.y, r: enemy.r, color: enemy.type === 'rock' ? this.sector.color : '#ffac7c', boss: enemy.type === 'boss' });
    if (enemy.type === 'hunter') rewardEncounter(this);
    if (enemy.crystal) crystalBurst(this, enemy);
    if (enemy.type === 'rock' && enemy.size > 1 && !enemy.crystal) {
      for (let i = 0; i < 2; i++) { const a = this.random() * TAU; this.spawnRock(enemy.x + Math.cos(a) * 12, enemy.y + Math.sin(a) * 12, enemy.size - 1, enemy.vx + Math.cos(a) * 40, enemy.vy + Math.sin(a) * 40); }
    }
    if (enemy.type === 'boss') { this.bullets = this.bullets.filter(b => !b.hostile); this.hazards = []; this.enemies.forEach(e => e.dead = true); this.emit('bossDefeated', { sector: this.sectorIndex }); }
    else if ((enemy.type !== 'rock' || enemy.size === 1) && this.random() < .22) {
      const types = Object.keys(POWERS), type = this.ship.hull < 3 && this.random() < .45 ? 'repair' : types[Math.floor(this.random() * types.length)];
      this.pickups.push({ x: enemy.x, y: enemy.y, type, life: 18, angle: 0 });
    }
  }
  damage(amount = 1) {
    if (!this.playing || this.ship.invincible > 0 || this.ship.dash > 0) return false;
    if (this.ship.shield > 0) { this.ship.shield--; this.ship.invincible = .8; this.emit('shield', { ...this.ship }); return true; }
    this.ship.hull = Math.max(0, this.ship.hull - amount); this.ship.invincible = 1.7; this.combo = 1; this.chain = 0; this.emit('damage', { ...this.ship });
    if (this.ship.hull <= 0) this.finish(false);
    return true;
  }
  collect(type) {
    if (!POWERS[type] || !this.playing) return false;
    if (type === 'repair') this.ship.hull = Math.min(this.maxHull, this.ship.hull + 2);
    else if (type === 'shield') this.ship.shield = this.shipId === 'bulwark' ? 5 : 3;
    else if (type === 'nova') this.novaCharge = 100;
    else this.powers[type] = POWERS[type].duration * (1 + this.fit.magnet * .15) * (this.shipId === 'wraith' && type === 'rapid' ? 1.5 : 1);
    this.collected.push(type); if (this.collected.length > 100) this.collected.shift(); this.award(50); this.emit('power', { type }); return true;
  }
  dash() {
    if (!this.playing || this.dashCooldown > 0) return false;
    const a = this.ship.angle;
    if (this.shipId === 'wraith') this.echoes.push({ ...this.ship, life: 3 + this.fit.signature });
    this.ship.vx += Math.cos(a) * 520; this.ship.vy += Math.sin(a) * 520; this.ship.dash = .23; this.dashCooldown = this.dashDelay; this.emit('dash', { ...this.ship }); return true;
  }
  sling() { return sling(this); }
  nova() {
    if (!this.playing || this.novaCharge < 100) return false;
    this.novaCharge = 0; this.ship.invincible = Math.max(this.ship.invincible, 1.2); this.bullets = this.bullets.filter(b => !b.hostile); this.hazards = [];
    for (const e of [...this.enemies]) this.hit(e, 9 * (1 + this.fit.reactor * .2));
    if (this.boss && !this.boss.dead) this.hit(this.boss, 28 * (1 + this.fit.reactor * .2));
    this.emit('nova', { ...this.ship }); return true;
  }
  target() { return [...this.enemies, ...(this.boss && !this.boss.dead ? [this.boss] : [])].filter(e => !e.dead && e.x > -20 && e.x < this.width + 20 && e.y > -20 && e.y < this.height + 20).sort((a, b) => distance(a, this.ship) - distance(b, this.ship))[0]; }
  fire() {
    const spread = this.upgrades.wing + this.fit.wing + (this.powers.prism > 0 ? (this.shipId === 'wayfarer' ? 2 : 1) : 0), damage = this.cannonDamage * SHIPS[this.shipId].damage;
    for (let i = -spread; i <= spread; i++) for (const offset of this.shipId === 'bulwark' ? [-7, 7] : [0]) {
      const a = this.ship.angle + i * .15;
      this.bullets.push({ x: this.ship.x + Math.cos(a) * 22 - Math.sin(a) * offset, y: this.ship.y + Math.sin(a) * 22 + Math.cos(a) * offset, vx: Math.cos(a) * 720 + this.ship.vx, vy: Math.sin(a) * 720 + this.ship.vy, r: 4, life: .95, damage, hostile: false, angle: a });
    }
    this.shots++; this.emit('shot', {});
  }
  hostile(x, y, a, speed = 150, r = 6) { speed *= this.threat.speed; if (this.bullets.length < 450) this.bullets.push({ x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, r, life: 7, hostile: true, angle: a }); }
  updateBoss(dt) {
    const b = this.boss; if (!b || b.dead) return;
    b.age += dt; b.flash = Math.max(0, (b.flash || 0) - dt); b.angle += dt * (.22 + this.sectorIndex * .15);
    b.x = this.width / 2 + Math.sin(b.age * .38) * this.width * .23; b.y = this.height * .27 + Math.cos(b.age * .53) * this.height * .09;
    const phase = b.hp < b.maxHp * .33 ? 2 : b.hp < b.maxHp * .66 ? 1 : 0;
    if (phase > b.phase) { b.phase = phase; this.emit('bossPhase', { phase }); this.pickups.push({ x: this.width / 2, y: this.height * .7, type: 'repair', life: 24, angle: 0 }); }
    b.fire -= dt;
    if (b.fire <= 0) {
      const aim = angleTo(b, this.ship), count = this.sectorIndex === 0 ? 5 + phase * 2 : 10 + phase * 4;
      for (let i = 0; i < count; i++) { const a = this.sectorIndex === 0 ? aim + (i - (count - 1) / 2) * .18 : i / count * TAU + b.age * .25; this.hostile(b.x, b.y, a, 125 + phase * 25 + this.sectorIndex * 10); }
      b.fire = (1.9 - phase * .25) / this.threat.tempo;
    }
    b.laser -= dt;
    if (b.laser <= 0 && b.telegraph <= 0) { b.targetAngle = angleTo(b, this.ship); b.telegraph = 1.5; b.laser = 7 - b.phase; this.emit('warning', {}); }
    if (b.telegraph > 0) {
      b.telegraph -= dt;
      if (b.telegraph <= 0) { this.hazards.push({ type: 'laser', x: b.x, y: b.y, angle: b.targetAngle, life: .65, warmup: 0, age: 0 }); this.emit('laser', {}); }
    }
    if (this.sectorIndex === 2 && this.enemies.filter(e => !e.dead).length < 3 && Math.floor(b.age / 8) !== b.lastSummon) { b.lastSummon = Math.floor(b.age / 8); this.spawnEnemy(); }
  }
  update(dt, input = {}) {
    if (!this.playing) return;
    dt = clamp(dt, 0, .05); this.time += dt; this.waveTime += dt;
    const p = this.ship; p.invincible = Math.max(0, p.invincible - dt); p.dash = Math.max(0, p.dash - dt); this.dashCooldown = Math.max(0, this.dashCooldown - dt);
    this.comboTime = Math.max(0, this.comboTime - dt); if (!this.comboTime) { this.combo = 1; this.chain = 0; }
    for (const k of Object.keys(this.powers)) this.powers[k] = Math.max(0, this.powers[k] - dt);
    // Rotation changes heading only. Thrust adds a signed acceleration vector;
    // space has no passive drag, velocity alignment, or speed clamp.
    p.angle += clamp(input.rotate || 0, -1, 1) * dt * 3.7;
    p.thrust = clamp(input.thrust || 0, -1, 1);
    const accel = p.thrust * 300 * SHIPS[this.shipId].speed * (1 + .15 * this.upgrades.thrusters + this.fit.thrusters * .1);
    p.vx += Math.cos(p.angle) * accel * dt; p.vy += Math.sin(p.angle) * accel * dt;
    const target = this.target();
    // The void's central well bends movement without inflicting invisible damage.
    if (this.sectorIndex === 2) { const dx = this.width / 2 - p.x, dy = this.height / 2 - p.y, d = Math.hypot(dx, dy); if (d > 35 && d < 240) { p.vx += dx / d * 125 * dt; p.vy += dy / d * 125 * dt; } }
    p.x += p.vx * dt; p.y += p.vy * dt;
    p.x = ((p.x % this.width) + this.width) % this.width; p.y = ((p.y % this.height) + this.height) % this.height;
    this.fireClock -= dt; this.missileClock -= dt;
    if ((input.fire || input.auto !== false) && this.fireClock <= 0 && (target || input.fire)) { this.fire(); this.fireClock = SHIPS[this.shipId].interval * Math.pow(.82, this.upgrades.rate) * Math.pow(.9, this.fit.rate) / (this.powers.rapid > 0 ? 2 : 1); }
    if (target && this.powers.seekers > 0 && this.missileClock <= 0) { this.bullets.push({ x: p.x, y: p.y, vx: Math.cos(p.angle) * 270, vy: Math.sin(p.angle) * 270, r: 6, life: 3.5, damage: 4 * (1 + this.fit.damage * .2), angle: p.angle, seeker: true, hostile: false }); this.missileClock = .65; }
    if (this.remaining > 0) { this.spawnClock -= dt; if (this.spawnClock <= 0) { this.spawnEnemy(); this.remaining--; this.spawnClock = Math.max(.5, (1.6 - this.wave * .035) / this.threat.tempo); } }
    updateMechanics(this, dt);
    this.updateBoss(dt);
    if (this.sectorIndex === 1 && this.waveTime > 3 && !(this.boss?.dead)) {
      this.hazardClock -= dt;
      if (this.hazardClock <= 0) { this.hazards.push({ type: 'flare', x: p.x + (this.random() - .5) * 180, y: p.y + (this.random() - .5) * 180, r: 78, life: 3, warmup: 2, age: 0 }); this.hazardClock = 4.5; }
    }
    for (const h of this.hazards) {
      h.age += dt; h.life -= dt;
      if (h.age < h.warmup) continue;
      if (h.type === 'flare' && distance(h, p) < h.r + 10) this.damage();
      if (h.type === 'laser') { const dx = p.x - h.x, dy = p.y - h.y, along = dx * Math.cos(h.angle) + dy * Math.sin(h.angle), across = Math.abs(dx * Math.sin(h.angle) - dy * Math.cos(h.angle)); if (along > 0 && across < 23) this.damage(); }
    }
    for (const e of [...this.enemies]) {
      if (e.dead) continue;
      e.age += dt; e.flash = Math.max(0, (e.flash || 0) - dt); e.angle += e.spin * dt;
      if (e.type !== 'rock') {
        const lure = this.echoes.filter(v => distance(e, v) < distance(e, p) * 1.3).sort((a, b) => distance(e, a) - distance(e, b))[0] || p;
        const a = angleTo(e, lure), speed = (e.type === 'mine' ? 62 : 85) * this.threat.speed, d = distance(e, p);
        const orbit = ['raider', 'hunter'].includes(e.type) && d < 240 ? 1.2 : 0;
        e.vx += (Math.cos(a + orbit) * speed - e.vx) * dt; e.vy += (Math.sin(a + orbit) * speed - e.vy) * dt;
        if (e.type === 'raider' || e.type === 'hunter') { e.angle = a; e.fire -= dt; if (e.fire < 0) { this.hostile(e.x, e.y, a, 160); if (e.type === 'hunter') { this.hostile(e.x, e.y, a - .22, 190); this.hostile(e.x, e.y, a + .22, 190); } e.fire = (e.type === 'hunter' ? 1.4 : 2.6) / this.threat.tempo; } }
      }
      e.x += e.vx * dt; e.y += e.vy * dt;
      if (e.age > 2) { if (e.x < -60) e.x += this.width + 120; if (e.x > this.width + 60) e.x -= this.width + 120; if (e.y < -60) e.y += this.height + 120; if (e.y > this.height + 60) e.y -= this.height + 120; }
      if (distance(e, p) < e.r + 11) { this.damage(); if (e.type === 'mine') { this.hit(e, 10); for (let i = 0; i < 8; i++) this.hostile(e.x, e.y, i / 8 * TAU, 130); } }
    }
    if (this.boss && !this.boss.dead && distance(p, this.boss) < this.boss.r + 12) this.damage();
    for (const b of this.bullets) {
      if (b.life <= 0) continue;
      if (b.seeker) { const target = this.target(); if (target) { b.angle = turn(b.angle, angleTo(b, target), dt * 5); b.vx = Math.cos(b.angle) * 400; b.vy = Math.sin(b.angle) * 400; } }
      b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
      if (b.hostile) { if (distance(b, p) < b.r + 10) { this.damage(); b.life = 0; } }
      else {
        for (const e of [...this.enemies, ...(this.boss ? [this.boss] : [])]) { if (!e.dead && distance(b, e) < e.r + b.r) { this.hit(e, b.damage); b.life = 0; break; } }
      }
    }
    for (const c of this.pickups) {
      c.life -= dt; c.angle += dt; const d = distance(c, p), range = 90 + this.upgrades.magnet * 70 + this.fit.magnet * 35;
      if (d < range && d > 1) { c.x += (p.x - c.x) / d * 200 * dt; c.y += (p.y - c.y) / d * 200 * dt; }
      if (d < 26 && c.life > 0) { this.collect(c.type); c.life = 0; }
    }
    this.enemies = this.enemies.filter(e => !e.dead); this.bullets = this.bullets.filter(b => b.life > 0 && b.x > -80 && b.x < this.width + 80 && b.y > -80 && b.y < this.height + 80); this.pickups = this.pickups.filter(c => c.life > 0); this.hazards = this.hazards.filter(h => h.life > 0);
    if (this.playing && this.remaining === 0 && this.enemies.length === 0 && (!this.boss || this.boss.dead)) { this.clearClock += dt; if (this.clearClock > 1.1) this.completeWave(); }
  }
  completeWave() {
    if (!this.playing) return;
    this.award(250 + this.wave * 50);
    const final = (this.mode === 'campaign' && this.wave === 12) || this.wave === 99;
    this.status = final ? 'won' : 'upgrade';
    if (!final) this.prepareChoices();
    // The reward and its dock checkpoint settle together; reload cannot re-clear it.
    this.emit('checkpoint', { wave: this.wave, final });
    this.emit(final ? 'win' : 'upgrade', final ? { score: this.score } : { choices: this.choices });
  }
  prepareChoices() {
    const random = randomGenerator(this.seed ^ Math.imul(this.wave, 19349663));
    this.choices = UPGRADES.filter(u => this.upgrades[u.id] < u.max).map(u => ({ u, r: random() })).sort((a, b) => a.r - b.r).slice(0, 3).map(v => v.u);
    if (this.ship.hull <= 2 && !this.choices.some(u => u.id === 'repair')) this.choices[Math.min(2, this.choices.length - 1)] = UPGRADES.find(u => u.id === 'repair');
  }
  equip(fit) {
    if (this.status !== 'upgrade') return false;
    const oldHull = this.maxHull; this.fit = { ...fit };
    this.ship.hull += this.maxHull - oldHull; return true;
  }
  choose(id) {
    if (this.status !== 'upgrade' || !this.choices.some(u => u.id === id)) return false;
    this.upgrades[id]++;
    if (id === 'hull') this.ship.hull = Math.min(this.maxHull, this.ship.hull + 2);
    if (id === 'repair') { this.ship.hull = this.maxHull; this.ship.shield = Math.max(1, this.ship.shield); }
    if (id === 'reactor') this.novaCharge = 100;
    this.ship.hull = Math.min(this.maxHull, this.ship.hull + 1); this.wave++; this.emit('choice', { id }); this.beginWave(); return true;
  }
  finish(won) { if (!this.playing) return; this.status = won ? 'won' : 'dead'; this.emit(won ? 'win' : 'death', { score: this.score }); }
}
