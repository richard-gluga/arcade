import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, key } from '../core.js';
import { dailySignal, parseSignal, signalHash, mixName, runPersona } from '../signals.js';
const grown = () => { const g = new Game(); g.start({ seed: 42 }); g.player = Array.from({ length: 24 }, (_, i) => ({ x: 30 - i, y: 15 })); g.capacity = 24; return g; };
test('Shedskin costs earned tail and cannot duplicate an active hunter', () => {
  const g = grown(); g.player.length = 19; assert.equal(g.shed(), false); assert.equal(g.stats.echoes, 0);
  g.player = Array.from({ length: 24 }, (_, i) => ({ x: 30 - i, y: 15 })); const tail = g.player.slice(10).reverse();
  assert(g.shed()); assert.equal(g.player.length, 10); assert.equal(g.capacity, 10); assert.deepEqual(g.echo.body, tail); assert.equal(g.echo.direction, 2); assert.equal(g.stats.echoes, 1);
  g.player = Array.from({ length: 24 }, (_, i) => ({ x: 30 - i, y: 15 })); assert.equal(g.shed(), false);
  g.updateEcho(9); assert.equal(g.echo, null); assert(g.canShed);
});
test('spectral hunter crosses trails safely and only walls constrain its route', () => {
  const g = grown(); g.bots = [{ ...g.bots[0], body: [{ x: 10, y: 15 }, { x: 8, y: 14 }], armor: 0 }];
  g.walls = [{ x: 8, y: 15 }]; g.shed(); const removed = { x: 7, y: 15 };
  assert(!g.occupied().has(key(removed)), 'the ghost is not a solid trail');
  const path = [];
  for (let i = 0; i < 15; i++) { g.updateEcho(.1); path.push({ ...g.echo.body[0] }); }
  assert(path.every(p => p.x !== 8 || p.y !== 15)); assert.equal(g.bots[0].alive, false); assert.equal(g.stats.echoKills, 1); assert.equal(g.score, 600);
  g.updateEcho(.1); assert.equal(g.score, 600, 'no duplicate kill reward');
  g.bots = []; g.player = [{ x: 25, y: 15 }]; g.capacity = 4; g.echo.body = [{ x: 26, y: 15 }]; g.step(); assert.equal(g.status, 'playing');
});
test('one ghost breaks one Warden plate and cannot re-hit a respawned rider', () => {
  const g = grown(); const bot = { ...g.bots[0], warden: true, armor: 2, body: [{ x: 7, y: 15 }] }; g.bots = [bot]; g.shed();
  g.updateEcho(.01); assert.equal(bot.armor, 1); assert.equal(g.stats.echoKills, 0); assert.equal(g.score, 0);
  for (let i = 0; i < 50; i++) { bot.body = [{ ...g.echo.body[0] }]; g.updateEcho(.05); }
  assert.equal(bot.armor, 1); assert(bot.alive);
  g.echo = null; g.player = Array.from({ length: 24 }, (_, i) => ({ x: 30 - i, y: 15 })); g.capacity = 24; bot.body = [{ x: 7, y: 15 }]; bot.armor = 0; g.shed(); g.updateEcho(.01); assert.equal(g.stats.echoKills, 1);
  bot.alive = true; bot.body = [{ ...g.echo.body[0] }]; g.updateEcho(.01); assert(bot.alive); assert.equal(g.stats.echoKills, 1);
});
test('ghosts freeze during pauses and disappear at sector/checkpoint boundaries', () => {
  const g = grown(); g.shed(); g.status = 'paused'; const before = structuredClone(g.echo); g.update(.05); assert.deepEqual(g.echo, before); assert.equal(g.shed(), false);
  assert.deepEqual(Object.keys(g.checkpoint()).sort(), ['mode', 'score', 'secondLifeUsed', 'sector', 'upgrades']);
  g.startSector(); assert.equal(g.echo, null); assert.equal(g.stats.echoes, 1); g.start(); assert.equal(g.stats.echoes, 0);
});
test('daily signals use UTC days and fresh shared challenges reproduce their opening', () => {
  const a = dailySignal(new Date('2026-10-19T00:00:00Z')), b = dailySignal(new Date('2026-10-19T23:59:59Z'));
  assert.deepEqual(a, b); assert.notEqual(a.seed, dailySignal(new Date('2026-10-20T00:00:00Z')).seed);
  for (const mode of ['circuit', 'endless']) for (const seed of [0, 1, 0xffffffff]) {
    const signal = parseSignal(signalHash({ mode, seed, target: 10_000_000 })); assert.deepEqual(signal, { mode, seed, target: 10_000_000, source: 'shared' });
    const one = new Game(), two = new Game(); one.start({ mode, seed }); two.start(signal);
    assert.deepEqual(two.items, one.items); assert.deepEqual(two.bots, one.bots); assert.equal(two.score, 0); assert.equal(two.sector, 1); assert.deepEqual(two.upgrades, []);
    assert.equal(mixName(seed), mixName(seed));
  }
});
test('links strictly reject excess data, unknown versions, modes and out of bounds values', () => {
  for (const hash of ['', null, '#signal=v2.c.1.0', '#signal=v1.x.1.0', '#signal=v1.c.zzzzzzz.0', '#signal=v1.c.1.zzzzz', '#signal=v1.c.-1.0', '#signal=v1.c.1.0&uid=abc', '#signal=v1.c.1.0\n', '#signal=v1.c.1.0<script>', 'a'.repeat(1000)]) assert.equal(parseSignal(hash), null, String(hash));
  assert.throws(() => signalHash({ mode: 'circuit', seed: Infinity, target: 0 }));
  assert.throws(() => signalHash({ mode: 'circuit', seed: 42, target: -1 }));
});
test('run personas are earned from actual play statistics', () => {
  const g = grown(); assert.equal(runPersona(g.stats, 0).name, 'FRESH FREQUENCY'); g.shed(); assert.equal(runPersona(g.stats, 0).name, 'AFTERLIFE OF THE PARTY'); g.stats.echoKills = 2; assert.equal(runPersona(g.stats, 0).name, 'GHOST WRANGLER');
});
