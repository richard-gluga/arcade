import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, EVOLUTIONS, key } from '../core.js';
import { Synth } from '../audio.js';
const fixture = (upgrades = [], sector = 2) => {
  const events = [], g = new Game((type, detail) => events.push({ type, detail }));
  g.start({ upgrades, sector, seed: 42 }); g.player = Array.from({ length: 28 }, (_, i) => ({ x: 32 - i, y: 15 })); g.capacity = 28;
  return { g, events };
};
test('playable opening earns a real ghost kill within 30 seconds without granting score or tail', () => {
  const events = [], g = new Game(type => events.push(type)); g.start({ seed: 42 });
  assert.equal(g.score, 0); assert.equal(g.player.length, 12);
  for (let i = 0; i < 400 && !g.guideHold; i++) g.update(.05);
  assert(g.guideHold); assert.equal(g.flux, 4); assert.equal(g.player.length, 20); const clock = g.time;
  g.update(.05); assert.equal(g.time, clock); assert.equal(g.phase(), false); assert(g.shed());
  for (let i = 0; i < 40 && !g.stats.echoKills; i++) g.update(.05);
  assert.equal(g.stats.echoKills, 1); assert.equal(g.guide, 'done'); assert(g.time < 30); assert.equal(g.status, 'playing');
  assert.equal(events.filter(e => e === 'first_hunt').length, 1); assert(g.score >= 1600);
});
test('Hydra splits exactly the earned tail into three independent non-solid hunters', () => {
  const { g } = fixture(['hydra']); const before = g.player.slice(10).map(key).sort(); g.shed();
  assert.equal(g.echoes.length, 3); assert.deepEqual(g.echoes.flatMap(e => e.body).map(key).sort(), before); assert.equal(g.capacity, 10);
  const bot = g.bots[0]; bot.body = [{ ...g.echoes[0].body[0] }]; bot.armor = 2;
  for (const echo of g.echoes) echo.body[0] = { ...bot.body[0] };
  g.updateEcho(.001); assert.equal(bot.alive, false); assert.equal(g.stats.echoKills, 1); assert.equal(g.score, 600);
  g.updateEcho(.001); assert.equal(g.score, 600); assert(!g.canShed);
});
test('Ouroboros earns regrowth only when a surviving ghost reaches the player', () => {
  const { g, events } = fixture(['ouroboros']); g.shed(); g.bots = [];
  const echo = g.echo; echo.left = 2.8; echo.body[0] = { x: 31, y: 15 }; g.updateEcho(.01);
  assert.equal(g.echo, null); assert.equal(g.capacity, 28); assert.equal(g.player.length, 10); assert.equal(g.stats.returns, 1);
  assert.equal(events.filter(e => e.type === 'return').length, 1);
  g.player = Array.from({ length: 20 }, (_, i) => ({ x: 30 - i, y: 15 })); g.shed(); g.echo.left = .01; g.updateEcho(.02); assert.equal(g.capacity, 10);
});
test('Conductor makes only nearby living rival trails safe, then restores collision danger', () => {
  const { g, events } = fixture(['conductor']); g.shed();
  const origin = g.echo.body[0]; g.bots[0].body = [{ ...origin }]; g.bots[1].body = [{ x: origin.x + 4, y: origin.y }];
  g.updateEcho(.001); assert.equal(g.bots[1].electricUntil, 3); assert.equal(g.bots[1].stun, 1.5);
  assert.equal(events.filter(e => e.type === 'conduct').length, 1);
  g.player = [{ x: origin.x + 3, y: origin.y }]; g.capacity = 1; g.direction = 0; g.step(); assert.equal(g.status, 'playing');
  g.player = [{ x: origin.x + 3, y: origin.y }]; g.time = 3.1; g.shield = false; g.step(); assert.equal(g.status, 'dead');
});
test('Second Life consumes its run token before waiting, freezes on pause, revives only from a ghost kill', () => {
  const { g, events } = fixture(['second-life']); g.shed(); g.die('wall');
  assert(g.lastChance); assert(g.checkpoint().secondLifeUsed); assert.equal(g.phase(), false); assert.equal(g.queue(1), false);
  g.status = 'paused'; g.update(.05); assert.equal(g.lastChance.left, 2); g.status = 'playing';
  const at = { ...g.echo.body[0] }; g.bots[0].body = [at]; g.update(.05);
  assert.equal(g.lastChance, null); assert.equal(g.status, 'playing'); assert.deepEqual(g.player[0], at); assert(g.phaseLeft > 0);
  assert.equal(events.filter(e => e.type === 'revive').length, 1); assert.equal(events.filter(e => e.type === 'death').length, 0);
  g.die('wall'); assert.equal(g.status, 'dead'); assert.equal(g.stats.revivals, 1);
  const restored = new Game(); restored.start(g.checkpoint()); restored.player = Array.from({ length: 24 }, (_, i) => ({ x: 30 - i, y: 15 })); restored.shed(); restored.die('wall'); assert.equal(restored.status, 'dead');
});
test('an armor hit cannot resurrect; the two second window ends once and sectors clear transient state', () => {
  const { g, events } = fixture(['second-life']); g.shed(); g.die('trail'); g.bots[0].armor = 2; g.bots[0].body = [{ ...g.echo.body[0] }]; g.update(.05); assert(g.lastChance);
  g.bots = []; for (let i = 0; i < 45; i++) g.update(.05);
  assert.equal(g.status, 'dead'); assert.equal(events.filter(e => e.type === 'death').length, 1); assert.equal(g.stats.revivals, 0);
  g.startSector(); assert.equal(g.lastChance, null); assert.equal(g.echoes.length, 0); assert(g.secondLifeUsed); g.start(); assert.equal(g.secondLifeUsed, false);
});
test('Mirror Cathedral reflects heading and extends lifetime once per surface without creating ghosts', () => {
  const { g } = fixture(); g.shed(); const e = g.echo;
  e.body = Array.from({ length: e.length }, (_, i) => ({ x: 13 - i, y: 9 })); e.direction = 0;
  g.bots = [{ ...g.bots[0], body: [{ x: 18, y: 9 }] }]; g.updateEcho(.1);
  assert.deepEqual(e.body[0], { x: 14, y: 9 }); assert.equal(e.direction, 3); assert.equal(e.forced, 3); assert(e.left > 9); assert.equal(g.stats.reflections, 1);
  g.updateEcho(.1); assert.equal(e.body[0].y, 8); assert.equal(g.echoes.length, 1);
});
test('Remixer records actual turns, warns for two seconds and phases can cross the replay', () => {
  const { g } = fixture([], 4); g.player = [{ x: 15, y: 15 }]; g.capacity = 1; g.bots[0].stun = 100;
  for (const d of [0, 0, 1, 1, 0, 0, 3, 3]) { if (d !== g.direction) g.queue(d); g.step(); }
  g.time = 7; g.updateEncounter(); const r = g.remix; assert(r); assert.equal(r.fires, 9); assert.equal(r.cells.length, 8);
  for (let i = 1; i < r.cells.length; i++) assert.deepEqual({ x: r.cells[i].x - r.cells[i - 1].x, y: r.cells[i].y - r.cells[i - 1].y }, { x: g.history[i].x - g.history[i - 1].x, y: g.history[i].y - g.history[i - 1].y });
  g.player = [{ ...r.cells[2] }]; g.time = 8.9; g.updateEncounter(); assert.equal(g.status, 'playing');
  g.time = 9; g.phaseLeft = .2; g.updateEncounter(); assert.equal(g.status, 'playing'); g.phaseLeft = 0; g.shield = true; g.updateEncounter(); assert.equal(g.status, 'playing'); assert.equal(g.shield, false); assert(g.phaseLeft > 0); g.phaseLeft = 0; g.updateEncounter(); assert.equal(g.reason, 'remix');
});
test('Blackout changes presentation state without removing walls, riders or trails', () => {
  const { g } = fixture([], 3), walls = structuredClone(g.walls), bots = structuredClone(g.bots);
  g.time = 5; g.updateEncounter(); assert(g.blackoutWarning); assert(!g.blackout);
  g.time = 6; g.updateEncounter(); assert(g.blackout); assert.deepEqual(g.walls, walls); assert.deepEqual(g.bots, bots);
  g.time = 12; g.updateEncounter(); assert(!g.blackout);
});
test('upgrade drafts always offer an unowned evolution and evolutions do not duplicate', () => {
  for (let seed = 1; seed < 40; seed++) { const g = new Game(); g.start({ seed }); g.completeSector(); assert(g.choices.some(u => EVOLUTIONS.includes(u.id))); }
  const { g } = fixture(EVOLUTIONS); g.completeSector(); assert(!g.choices.some(u => EVOLUTIONS.includes(u.id)));
});
test('soundtrack phrases are bounded, reactive, quantized independently and pause with play', () => {
  const s = new Synth(), notes = [], noises = []; s.tone = (...args) => notes.push(args); s.noise = (...args) => noises.push(args);
  s.context = { currentTime: 1, state: 'running' }; s.next = 1.01; s.active = true; s.step = 3;
  for (let i = 0; i < 20; i++) s.play('pickup', { combo: 8 }); assert.equal(s.notes.length, 8);
  s.play('graze'); s.play('graze'); assert(s.heat > .65); s.play('overdrive'); assert(s.drop);
  s.ghosts = 3; notes.length = 0; s.schedule(); assert.equal(s.notes.length, 7); assert(s.drop, 'drop waits for the downbeat, never blocks activation'); assert(noises.length);
  s.context.currentTime += .12; s.schedule(); assert(!s.drop); assert(notes.some(n => n[0] === 95 && n[2] === .8));
  const before = s.notes.length; s.active = false; s.schedule(); assert.equal(s.notes.length, before); s.music = false; s.active = true; s.schedule(); assert.equal(s.notes.length, before);
  s.play('sector'); assert.equal(s.notes.length, 0); assert.equal(s.heat, 0); assert.equal(s.drop, false);
});
