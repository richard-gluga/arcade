import { SHIPS, ENCOUNTERS } from './content.js';
import { TAU, distance, angleTo, randomGenerator } from './core.js';
export function setupEncounter(g) {
  g.held = null; g.throws = []; g.echoes = []; g.drones = []; g.slingCooldown = 0; g.gateCooldown = 0; g.supportClock = 0;
  if (g.shipId === 'bulwark') g.drones = [0, 1].map(i => ({ x: g.ship.x, y: g.ship.y, phase: i * Math.PI }));
  g.encounter = null;
  if (g.wave % 4 === 0) return;
  const random = randomGenerator(g.seed ^ Math.imul(g.wave, 71933));
  const type = g.wave === 1 ? 'salvage' : Object.keys(ENCOUNTERS)[Math.floor(random() * 4)];
  g.encounter = { type, time: type === 'hunter' ? 32 : 28, collected: 0, done: false, failed: false, nodes: [] };
  if (type === 'salvage') g.encounter.nodes = Array.from({ length: 3 }, (_, i) => ({ x: g.width * (.22 + i * .28), y: g.height * (.32 + random() * .2), taken: false }));
  if (type === 'gates') g.encounter.nodes = [{ x: g.width * .22, y: g.height * .4 }, { x: g.width * .78, y: g.height * .65 }];
  if (type === 'hunter') {
    const e = { type: 'hunter', x: g.width * .5, y: g.height * .18, vx: 0, vy: 0, r: 30, hp: (22 + g.wave * 2) * g.threat.armor, angle: 0, spin: 0, age: 0, fire: 2, dead: false };
    g.enemies.push(e); g.encounter.hunter = e;
  }
}
export function rewardEncounter(g) {
  const e = g.encounter; if (!e || e.done || e.failed) return;
  e.done = true; g.award(1000 + g.wave * 80); g.ship.hull = Math.min(g.maxHull, g.ship.hull + 1); g.ship.shield = Math.max(1, g.ship.shield); g.novaCharge = Math.min(100, g.novaCharge + 35);
  g.emit('encounter', { type: e.type, result: 'completed', x: g.ship.x, y: g.ship.y });
}
export function sling(g) {
  if (!g.playing) return false;
  if (g.held) {
    const rock = g.held; g.held = null;
    const a = g.ship.angle;
    g.throws.push({ ...rock, x: g.ship.x + Math.cos(a) * 50, y: g.ship.y + Math.sin(a) * 50, vx: Math.cos(a) * 760, vy: Math.sin(a) * 760, life: 2, struck: new Set(), damage: g.shipId === 'wayfarer' ? 24 * (1 + g.fit.signature * .25) : 16 });
    g.slingCooldown = 3; g.emit('sling', { action: 'launch', x: g.ship.x, y: g.ship.y }); return true;
  }
  if (g.slingCooldown > 0) return false;
  const rock = g.enemies.filter(e => !e.dead && e.type === 'rock' && distance(e, g.ship) < SHIPS[g.shipId].range + (g.shipId === 'wayfarer' ? g.fit.signature * 30 : 0)).sort((a, b) => distance(a, g.ship) - distance(b, g.ship))[0];
  if (!rock) return false;
  g.enemies = g.enemies.filter(e => e !== rock); g.held = { ...rock, life: 8, orbit: angleTo(g.ship, rock) };
  g.emit('sling', { action: 'catch', x: rock.x, y: rock.y }); return true;
}
function supportFire(g, source) {
  const target = g.target(); if (!target) return;
  const a = angleTo(source, target);
  g.bullets.push({ x: source.x, y: source.y, vx: Math.cos(a) * 620, vy: Math.sin(a) * 620, r: 4, life: 1.4, damage: (.65 + g.upgrades.damage * .15) * (1 + g.fit.damage * .2), hostile: false, angle: a, support: true });
}
export function updateMechanics(g, dt) {
  g.slingCooldown = Math.max(0, g.slingCooldown - dt); g.gateCooldown = Math.max(0, g.gateCooldown - dt); g.supportClock -= dt;
  for (const drone of g.drones) { drone.x = g.ship.x + Math.cos(g.time * 1.8 + drone.phase) * 46; drone.y = g.ship.y + Math.sin(g.time * 1.8 + drone.phase) * 46; if (g.supportClock <= 0) supportFire(g, drone); }
  for (const echo of g.echoes) { echo.life -= dt; if (g.supportClock <= 0) supportFire(g, echo); }
  g.echoes = g.echoes.filter(e => e.life > 0);
  if (g.supportClock <= 0) g.supportClock = .55 / (g.shipId === 'bulwark' ? 1 + g.fit.signature * .2 : 1);
  if (g.held) {
    const r = g.held; r.life -= dt; r.orbit += dt * 3.4; r.angle += dt; r.x = g.ship.x + Math.cos(r.orbit) * 63; r.y = g.ship.y + Math.sin(r.orbit) * 63;
    for (const b of g.bullets) if (b.hostile && distance(b, r) < r.r + b.r) b.life = 0;
    if (r.life <= 0) sling(g);
  }
  for (const r of g.throws) {
    r.life -= dt; r.x += r.vx * dt; r.y += r.vy * dt; r.angle += dt * 7;
    for (const e of [...g.enemies, ...(g.boss ? [g.boss] : [])]) {
      if (!e.dead && !r.struck.has(e) && distance(e, r) < e.r + r.r) { r.struck.add(e); g.hit(e, r.damage); g.emit('explosion', { x: e.x, y: e.y, r: 22, color: '#b7faff' }); }
    }
    for (const b of g.bullets) if (b.hostile && distance(b, r) < r.r + b.r) b.life = 0;
  }
  g.throws = g.throws.filter(r => r.life > 0);
  const e = g.encounter;
  if (!e || e.failed || e.done && e.type !== 'gates') return;
  if (e.type === 'salvage' || e.type === 'hunter') {
    e.time -= dt;
    if (e.time <= 0) { e.failed = true; if (e.hunter) e.hunter.dead = true; g.emit('encounter', { type: e.type, result: 'expired' }); return; }
  }
  if (e.type === 'salvage') for (const n of e.nodes) if (!n.taken && distance(n, g.ship) < 36) { n.taken = true; e.collected++; g.emit('beacon', { x: n.x, y: n.y }); if (e.collected === 3) rewardEncounter(g); }
  if (e.type === 'gates' && g.gateCooldown <= 0) {
    const index = e.nodes.findIndex(n => distance(n, g.ship) < 34);
    if (index !== -1) { const exit = e.nodes[1 - index]; g.ship.x = exit.x; g.ship.y = exit.y; g.ship.invincible = Math.max(g.ship.invincible, 1); g.powers.rapid = Math.max(g.powers.rapid || 0, 5); g.gateCooldown = 3; e.collected++; g.emit('gate', { x: exit.x, y: exit.y }); if (e.collected === 3) rewardEncounter(g); }
  }
}
export function crystalBurst(g, rock) {
  g.emit('explosion', { x: rock.x, y: rock.y, r: 95, color: '#d8a6ff' });
  for (const b of g.bullets) if (b.hostile && distance(b, rock) < 140) b.life = 0;
  for (const other of [...g.enemies]) if (!other.dead && other !== rock && distance(other, rock) < 140) g.hit(other, 6);
  if (g.encounter?.type === 'crystal' && !g.encounter.done) { g.encounter.collected++; if (g.encounter.collected >= 3) rewardEncounter(g); }
}
