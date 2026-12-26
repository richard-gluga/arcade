import test from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../core.js';
import { modules, emptyState, emptyFit, validState, normalize, researchModule, buyModule, mergeRecords, waveReward } from '../progress.js';
import { threatFor } from '../equipment.js';
const fullHangar = () => ({ credits: 10000, data: 100, researched: Object.fromEntries(Object.keys(modules).map(id => [id, true])), levels: Object.fromEntries(Object.entries(modules).map(([id, m]) => [id, m.max])) });

test('research prerequisites, affordability and rank limits reject without spending; purchases are immutable', () => {
  let h = emptyState().hangar;
  const initial = structuredClone(h);
  for (const id of ['rate', 'signature', 'forged', '__proto__']) { assert.equal(researchModule(h, id), null); assert.equal(buyModule(h, id), null); }
  h = researchModule(h, 'damage'); assert.equal(h.data, 1); assert.deepEqual(initial, emptyState().hangar);
  assert.equal(researchModule(h, 'damage'), null); assert.equal(researchModule(h, 'rate'), null);
  h = buyModule(h, 'damage'); assert.equal(h.credits, 120); assert.equal(h.levels.damage, 1);
  assert.equal(buyModule(h, 'damage'), null);
  h.credits = 10000; h = buyModule(h, 'damage'); assert.equal(h.credits, 9760);
  h = buyModule(h, 'damage'); assert.equal(h.credits, 9400); assert.equal(buyModule(h, 'damage'), null);
  assert.equal(initial.levels.damage, 0);
});

test('v1/v2 migrations retain records and wave entries; coherent conflicts never combine spending', () => {
  const game = new Game(); game.start(); const r = game.snapshot(); delete r.fit; delete r.phase;
  for (const version of [1, 2]) {
    const old = { version, records: { campaign: 850, endless: 30, waves: 1 }, run: structuredClone(r) };
    if (version === 1) for (const key of ['ship', 'seed', 'source']) delete old.run[key];
    const migrated = normalize(old); assert(validState(migrated)); assert.deepEqual(migrated.records, old.records); assert.deepEqual(migrated.run.fit, emptyFit()); assert.equal(migrated.run.phase, 'flight');
  }
  const a = emptyState(), b = emptyState(); a.hangar = buyModule(researchModule(a.hangar, 'damage'), 'damage'); b.hangar = buyModule(researchModule(b.hangar, 'hull'), 'hull'); b.records.campaign = 1000;
  const merged = mergeRecords(a, b); assert.deepEqual(merged.hangar, a.hangar); assert.equal(merged.hangar.levels.hull, 0); assert.equal(merged.records.campaign, 1000);
});

test('server contract rejects malformed economies, missing prerequisites, unowned fits and invalid dock entries', () => {
  const s = emptyState(); s.hangar = fullHangar(); const g = new Game(); g.start('campaign', null, { ship: 'bulwark', fit: s.hangar.levels }); s.run = g.snapshot(); assert(validState(s)); assert.equal(s.run.hull, 8);
  const bad = change => { const copy = structuredClone(s); change(copy); assert(!validState(copy)); };
  bad(v => v.hangar.credits = -1); bad(v => v.hangar.data = Infinity); bad(v => v.hangar.levels.damage = 4);
  bad(v => v.hangar.researched.damage = false); bad(v => v.hangar.levels = {}); bad(v => v.run.fit.damage = 4);
  bad(v => v.hangar.levels.damage = 0); bad(v => v.run.phase = 'anything'); bad(v => { v.run.phase = 'dock'; v.run.wave = 12; });
  bad(v => v.run.hull = 13); bad(v => v.hangar.credits = .5); bad(v => v.hangar.extra = true);
});

test('dock restore does not repeat rewards, preserves choices, and equipment applies at departure', () => {
  let rewards = 0; const g = new Game(type => { if (type === 'checkpoint') rewards++; }, 293);
  g.start(); g.ship.hull = 2; g.completeWave(); g.completeWave(); assert.equal(rewards, 1);
  const dock = g.snapshot(), choices = g.choices.map(c => c.id); assert.equal(dock.phase, 'dock'); assert(validState({ ...emptyState(), run: dock }));
  g.start('campaign', dock); assert.equal(g.status, 'upgrade'); assert.equal(rewards, 1); assert.deepEqual(g.choices.map(c => c.id), choices); assert.equal(g.score, dock.score);
  const before = g.threat.rating; g.equip(fullHangar().levels); assert.equal(g.threat.rating, before); g.choose(choices[0]); assert(g.threat.rating > before); assert.equal(g.wave, 2);
  assert.equal(waveReward(1).credits, 105); assert.equal(waveReward(4).data, 3); assert(waveReward(4).credits > waveReward(3).credits);
});

test('three ships have distinct cannons, preferred capsules, abilities and upgrade interactions', () => {
  const games = Object.fromEntries(['wayfarer', 'wraith', 'bulwark'].map(ship => { const g = new Game(); g.start('campaign', null, { ship }); g.fire(); return [ship, g]; }));
  assert.deepEqual(Object.values(games).map(g => g.maxHull), [5, 4, 6]);
  assert.deepEqual(Object.values(games).map(g => g.bullets.length), [1, 1, 2]);
  assert.deepEqual(Object.values(games).map(g => g.pickups[0].type), ['prism', 'rapid', 'shield']);
  games.wayfarer.bullets = []; games.wayfarer.collect('prism'); games.wayfarer.fire(); assert.equal(games.wayfarer.bullets.length, 5);
  games.wraith.collect('rapid'); assert.equal(games.wraith.powers.rapid, 18); games.wraith.dash(); assert.equal(games.wraith.echoes.length, 1);
  games.bulwark.collect('shield'); assert.equal(games.bulwark.ship.shield, 5); assert.equal(games.bulwark.drones.length, 2);
  for (const [ship, g] of Object.entries(games)) { g.start('campaign', null, { ship, fit: fullHangar().levels }); assert(g.dashDelay >= 1.2); assert.equal(g.ship.shield, 3); g.collect('prism'); assert(g.powers.prism > 14); }
});

test('difficulty is monotonic and bounded; upgrades retain a cannon advantage and readable warning times', () => {
  const fit = emptyFit(), base = threatFor(fit); assert.deepEqual(base, { rating: 0, armor: 1, tempo: 1, speed: 1, extra: 0 });
  let previous = base;
  for (const [id, m] of Object.entries(modules)) for (let rank = 1; rank <= m.max; rank++) {
    fit[id] = rank; const next = threatFor(fit); assert(next.rating >= previous.rating); assert(next.armor >= previous.armor); assert(next.tempo <= 1.28); assert(next.speed <= 1.25); assert(next.extra <= 4); previous = next;
  }
  assert.equal(threatFor(fit, { repair: 90 }).rating, previous.rating);
  for (const ship of ['wayfarer', 'wraith', 'bulwark']) {
    const baseGame = new Game(), upgraded = new Game(); baseGame.start('campaign', null, { ship }); upgraded.start('campaign', null, { ship, fit });
    const originalRock = baseGame.spawnRock(100, 100), hardRock = upgraded.spawnRock(100, 100); assert(hardRock.hp > originalRock.hp);
    baseGame.fire(); upgraded.fire();
    assert(upgraded.bullets.reduce((sum, b) => sum + b.damage, 0) / upgraded.threat.armor > baseGame.bullets.reduce((sum, b) => sum + b.damage, 0));
    assert(upgraded.remaining > baseGame.remaining);
    upgraded.wave = 4; upgraded.beginWave(); baseGame.wave = 4; baseGame.beginWave(); assert(upgraded.boss.hp > baseGame.boss.hp);
    upgraded.boss.laser = 0; upgraded.update(.01, { auto: false }); assert(upgraded.boss.telegraph > 1.4);
    upgraded.ship.invincible = 0; upgraded.ship.shield = 0; const hull = upgraded.ship.hull; upgraded.damage(); assert.equal(upgraded.ship.hull, hull - 1);
    assert(upgraded.threat.armor <= 2.5);
  }
});
