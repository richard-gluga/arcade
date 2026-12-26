import test from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../core.js';
import { validState, emptyState, mergeRecords } from '../progress.js';
const make = () => { const events = [], g = new Game((type, data) => events.push({ type, data }), 1234); g.start(); return { g, events }; };
test('viewport rotation preserves a paused run and relocates shared encounter objects exactly once', () => {
  const { g, events } = make();
  g.score = 1234; g.time = 42; g.ship.vx = 180; g.status = 'paused';
  const hunter = { x: 300, y: 180, r: 30, hp: 22 };
  g.enemies = [hunter]; g.encounter = { type: 'hunter', hunter, time: 17, nodes: [{ x: 120, y: 360 }] };
  g.held = { x: 400, y: 500, r: 44, life: 7 };
  g.boss = { x: 600, y: 100, hp: 150 };
  g.throws = [{ x: 200, y: 300, vx: 760, life: 2, struck: new Set([hunter]) }];
  g.bullets = [{ x: 100, y: 200, vx: 720, r: 4, life: 1 }];
  g.hazards = [{ x: 400, y: 300, r: 80, warmup: 1 }];
  g.echoes = [{ x: 200, y: 200, life: 3 }]; g.drones = [{ x: 100, y: 100 }];
  const points = [g.ship, hunter, g.held, g.boss, ...g.throws, ...g.bullets, ...g.hazards, ...g.echoes, ...g.drones, ...g.pickups, ...g.encounter.nodes];
  const positions = points.map(p => [p.x, p.y]), snapshot = g.snapshot(), eventCount = events.length;
  g.resize(600, 1440);
  points.forEach((p, i) => assert.deepEqual([p.x, p.y], [positions[i][0] / 2, positions[i][1] * 2]));
  assert.deepEqual(g.snapshot(), snapshot); assert.equal(g.time, 42); assert.equal(g.status, 'paused');
  assert.equal(g.ship.vx, 180); assert.equal(g.bullets[0].vx, 720); assert.equal(g.bullets[0].r, 4);
  assert.equal(g.encounter.time, 17); assert.equal(g.held.life, 7); assert(g.throws[0].struck.has(hunter)); assert.equal(events.length, eventCount);
  g.resize(0, 0); g.resize(Infinity, 400); assert.equal(g.width, 600); assert.equal(g.height, 1440);
  g.resize(1200, 720); points.forEach((p, i) => assert.deepEqual([p.x, p.y], positions[i]));
});
test('asteroids fracture into seven scored targets and spawn no children after death', () => {
  const { g } = make(); const rock = g.spawnRock(100, 100); g.hit(rock, 50); g.hit(rock, 50);
  assert.equal(g.enemies.filter(e => !e.dead).length, 2);
  for (const e of [...g.enemies]) if (!e.dead) g.hit(e, 50);
  assert.equal(g.enemies.filter(e => !e.dead).length, 4);
  for (const e of g.enemies) if (!e.dead) g.hit(e, 50);
  assert.equal(g.kills, 7); assert(g.score > 500);
});
test('hull damage, shields, dash immunity, cooldown and death settle exactly once', () => {
  const { g, events } = make(); g.ship.invincible = 0; g.damage(); assert.equal(g.ship.hull, 4); g.damage(); assert.equal(g.ship.hull, 4);
  g.collect('shield'); g.ship.invincible = 0; g.damage(); assert.equal(g.ship.shield, 2); assert.equal(g.ship.hull, 4);
  assert(g.dash()); assert(!g.dash()); g.ship.invincible = 0; assert(!g.damage()); assert.equal(g.ship.hull, 4);
  g.ship.dash = 0; g.ship.shield = 0; g.damage(10); g.damage(); assert.equal(g.status, 'dead'); assert.equal(events.filter(e => e.type === 'death').length, 1);
});
test('all six capsules work, timed powers expire in active play, and pause freezes the simulation', () => {
  const { g } = make(); g.ship.hull = 1; g.novaCharge = 0;
  for (const id of ['prism', 'rapid', 'seekers', 'shield', 'repair', 'nova']) assert(g.collect(id));
  assert.equal(g.ship.hull, 3); assert.equal(g.ship.shield, 3); assert.equal(g.novaCharge, 100); assert(g.powers.prism > 0);
  g.status = 'paused'; const snapshot = JSON.stringify(g); g.update(.05); assert.equal(JSON.stringify(g), snapshot);
  g.status = 'playing'; g.ship.invincible = 99; g.enemies = []; g.pickups = []; g.remaining = 100; g.spawnClock = 99; for (let i = 0; i < 2000; i++) g.update(.01, { auto: false });
  assert.equal(g.powers.prism, 0); assert.equal(g.powers.rapid, 0); assert.equal(g.powers.seekers, 0);
});
test('dash and nova reject inactive actions; nova clears enemy bullets and charges from kills', () => {
  const { g } = make(); g.hostile(30, 40, 0); g.spawnRock(100, 100, 1); assert(g.nova()); assert.equal(g.bullets.filter(b => b.hostile).length, 0); assert(g.novaCharge > 0 && g.novaCharge < 100); assert(!g.nova());
  g.status = 'upgrade'; g.novaCharge = 100; assert(!g.nova()); assert(!g.dash());
});
test('twelve wave expedition visits all regions, settles boss phases and saves only coherent entries', () => {
  const { g, events } = make(); const sectors = new Set();
  for (let wave = 1; wave <= 12; wave++) {
    assert.equal(g.wave, wave); sectors.add(g.sectorIndex); assert(validState({ ...emptyState(), run: g.snapshot() }));
    if (wave % 4 === 0) { assert(g.boss); g.boss.hp = g.boss.maxHp * .6; g.update(.01); assert.equal(g.boss.phase, 1); g.boss.hp = g.boss.maxHp * .3; g.update(.01); assert.equal(g.boss.phase, 2); g.hit(g.boss, 10000); }
    g.remaining = 0; g.enemies = []; for (let i = 0; i < 120 && g.playing; i++) g.update(.01);
    if (wave < 12) { assert.equal(g.status, 'upgrade'); assert.equal(g.choices.length, 3); assert(!g.choose('forged')); assert(g.choose(g.choices[0].id)); assert(!g.choose(g.choices[0].id)); }
  }
  assert.equal(g.status, 'won'); assert.equal(sectors.size, 3); assert.equal(events.filter(e => e.type === 'checkpoint').length, 12); assert.equal(events.filter(e => e.type === 'bossDefeated').length, 3); assert.equal(events.filter(e => e.type === 'win').length, 1);
});
test('bosses telegraph before their lance and solar eruptions allow time to escape', () => {
  const { g } = make(); g.wave = 8; g.beginWave(); g.boss.laser = 0; g.update(.01); assert(g.boss.telegraph > 1); assert.equal(g.hazards.filter(h => h.type === 'laser').length, 0);
  for (let i = 0; i < 151; i++) g.update(.01, { auto: false }); assert(g.hazards.some(h => h.type === 'laser'));
  g.boss = null; g.ship.invincible = 0; const hp = g.ship.hull; g.hazards = [{ type: 'flare', x: g.ship.x, y: g.ship.y, r: 80, warmup: 1, age: 0, life: 2 }]; g.update(.05, { auto: false }); assert.equal(g.ship.hull, hp);
  for (let i = 0; i < 20; i++) g.update(.05, { auto: false }); assert(g.ship.hull < hp);
});
test('wave resume preserves entry upgrades and score; conflicts retain one run while merging records', () => {
  const { g } = make(); g.completeWave(); g.choose(g.choices[0].id); const entry = g.snapshot(); g.score += 1000; g.ship.hull = 1;
  g.start('campaign', entry); assert.equal(g.score, entry.score); assert.equal(g.ship.hull, entry.hull); assert.deepEqual(g.upgrades, entry.upgrades);
  const a = { ...emptyState(), run: entry }, b = emptyState(); a.records.campaign = 100; b.records.endless = 500; const merged = mergeRecords(a, b); assert.equal(merged.records.endless, 500); assert.deepEqual(merged.run, entry);
});
test('movement wraps and forward bullets damage actual targets', () => {
  const { g } = make(); g.ship.x = g.width - 1; g.ship.vx = 600; g.update(.01); assert(g.ship.x < 10);
  g.enemies = []; g.remaining = 0; const rock = g.spawnRock(g.ship.x + 60, g.ship.y, 1, 0, 0); g.ship.angle = 0; g.fireClock = 0;
  for (let i = 0; i < 15; i++) g.update(.01); assert(rock.dead);
});
test('automatic forward fire never steers the ship toward a target', () => {
  const { g } = make(); g.ship.angle = 0; g.enemies = []; g.spawnRock(g.ship.x, g.ship.y - 150, 1, 0, 0);
  g.update(.05, { auto: false }); assert.equal(g.ship.angle, 0); assert.equal(g.shots, 0);
  g.update(.05, { auto: true }); assert.equal(g.ship.angle, 0); assert(g.shots > 0);
  g.update(.05, { auto: true, rotate: -1 }); assert(g.ship.angle < 0);
});
test('seeded wave entries reproduce encounters and spawn layouts, including resume', () => {
  const a = make().g, b = make().g;
  a.start('endless', null, { seed: 4791, ship: 'wraith', source: 'daily' });
  b.start('endless', null, { seed: 4791, ship: 'wraith', source: 'daily' });
  for (let wave = 1; wave <= 15; wave++) {
    a.wave = b.wave = wave; a.beginWave(); b.beginWave(); a.spawnEnemy(); b.spawnEnemy();
    assert.deepEqual(a.enemies, b.enemies); assert.equal(a.encounter?.type, b.encounter?.type);
  }
  const checkpoint = a.snapshot(); b.start('campaign', checkpoint); a.beginWave();
  assert.equal(b.shipId, 'wraith'); assert.equal(b.source, 'daily'); assert.deepEqual(a.encounter, b.encounter);
});
test('sling catches only in range, blocks bullets, launches once and damages each target once', () => {
  const { g } = make(); g.enemies = []; g.spawnRock(g.ship.x + 400, g.ship.y, 1, 0, 0); assert(!g.sling());
  const rock = g.spawnRock(g.ship.x + 100, g.ship.y, 2, 0, 0); assert(g.sling()); assert(!g.enemies.includes(rock)); assert.equal(g.score, 0);
  g.update(.01, { auto: false }); const held = g.held; g.hostile(held.x, held.y, 0, 0); g.update(.001, { auto: false }); assert.equal(g.bullets.filter(b => b.hostile).length, 0);
  g.ship.angle = 0; const target = g.spawnRock(g.ship.x + 90, g.ship.y, 3, 0, 0); assert(g.sling()); assert(!g.held); assert(!g.sling());
  g.update(.01, { auto: false }); assert(target.dead); const kills = g.kills; g.update(.001, { auto: false }); assert(g.kills >= kills);
  g.status = 'paused'; assert(!g.sling());
});
test('ship identities alter hull and create bounded active-time support abilities', () => {
  const { g } = make(); g.start('campaign', null, { ship: 'wraith' }); assert.equal(g.maxHull, 4); g.dash(); assert.equal(g.echoes.length, 1);
  g.start('campaign', null, { ship: 'bulwark' }); assert.equal(g.maxHull, 6); assert.equal(g.drones.length, 2); assert.equal(g.echoes.length, 0);
  g.spawnRock(g.ship.x + 150, g.ship.y, 3, 0, 0); g.update(.01, { auto: false }); assert.equal(g.bullets.filter(b => b.support).length, 2);
});
test('salvage reward settles once, crystal reactions chain, hunters expire, gates stay usable', async () => {
  const { setupEncounter } = await import('../mechanics.js'); const { g, events } = make();
  for (const n of g.encounter.nodes) { g.ship.x = n.x; g.ship.y = n.y; g.update(.01, { auto: false }); }
  assert(g.encounter.done); assert.equal(events.filter(e => e.type === 'encounter').length, 1); const points = g.score; g.update(.01, { auto: false }); assert.equal(g.score, points);
  const find = type => { for (let seed = 1; seed < 100; seed++) { g.seed = seed; g.wave = 2; g.enemies = []; setupEncounter(g); if (g.encounter.type === type) return; } throw Error(type); };
  find('crystal'); const a = g.spawnRock(100,100), b = g.spawnRock(150,100), c = g.spawnRock(200,100); g.hit(a,99); assert(a.dead && b.dead && c.dead); assert(g.encounter.done);
  find('hunter'); g.encounter.time = .001; g.update(.01, { auto:false }); assert(g.encounter.failed); assert(g.encounter.hunter.dead);
  find('gates'); for (let i=0;i<4;i++) { g.gateCooldown=0; g.ship.x=g.encounter.nodes[0].x;g.ship.y=g.encounter.nodes[0].y;g.update(.01,{auto:false});assert.equal(g.ship.x,g.encounter.nodes[1].x); } assert.equal(g.encounter.collected,4); assert(g.powers.rapid > 0);
});
