import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WarpGrid,
  createWorld,
  setupWave,
  refreshPlayerStats,
  stepWorld,
  triggerSignatureSkill,
  applyAugmentToWorld,
  chooseAugmentAndAdvance,
  chooseRoute,
  chooseEncounter,
  applyShopPurchase,
  leaveShop,
  serializeRunCheckpoint,
} from '../engine.js';
import { NODE, rollDraft, rerollDraft, banishChoice, encodeRoute } from '../draft.js';
import { bossDamageMultiplier, reflectsPlayerShots } from '../bosses.js';
import { EXO_FRAMES, AUGMENTS, RARITIES, EVOLUTIONS, SECTORS, dailyConfig } from '../data.js';
import {
  emptyState,
  validState,
  normalizeState,
  foundryUpgradeCost,
} from '../progress.js';

test('deformable WarpGrid displaces on radial impulse and relaxes smoothly via Hooke spring damping', () => {
  const grid = new WarpGrid(15, 15, 1200);
  grid.applyImpulse(0, 0, 320, 800);
  grid.step(0.016);
  let maxDisp = 0;
  for (let i = 0; i < grid.offX.length; i++) {
    maxDisp = Math.max(maxDisp, Math.hypot(grid.offX[i], grid.offY[i]));
  }
  assert(maxDisp > 1.5, 'impulse must deform interior grid vertices');

  for (let s = 0; s < 120; s++) grid.step(0.03);
  let settledDisp = 0;
  for (let i = 0; i < grid.offX.length; i++) {
    settledDisp = Math.max(settledDisp, Math.hypot(grid.offX[i], grid.offY[i]));
  }
  assert(settledDisp < maxDisp * 0.15, 'spring damping must relax warp grid back toward rest');
});

test('all 4 Exo-Frames fire primary weapons, activate Signature Skills, and reward Perfect Timing dodges', () => {
  assert.equal(EXO_FRAMES.length, 4);
  assert.equal(SECTORS.length, 5);
  assert.equal(AUGMENTS.length, 32);
  assert.equal(EVOLUTIONS.length, 8);

  for (const f of EXO_FRAMES) {
    const w = createWorld({ mode: 'campaign', frame: f.id, seed: 4242, paint: 2 });
    // Place a close threat within the Perfect Timing window (<= 54 + r)
    w.enemyBullets.push({
      x: w.player.x + 36,
      y: w.player.y,
      prevX: w.player.x + 36,
      prevY: w.player.y,
      vx: -200,
      vy: 0,
      r: 6,
      color: '#ff4d6d',
      dmg: 15,
      life: 3,
      grazed: false,
    });

    stepWorld(w, 0.02, { fire: true, aimAngle: -Math.PI * 0.5 });
    assert(w.playerBullets.length > 0, `${f.id} primary weapon must spawn plasma projectiles`);

    w.player.flux = 40;
    const ok = triggerSignatureSkill(w);
    assert.equal(ok, true, `${f.id} signature skill must trigger when ready`);
    assert.equal(w.perfects, 1, `${f.id} close threat must trigger Perfect Timing`);
    assert(w.slowmo > 0.5, 'Perfect Timing must engage brief tactical slow-motion');
    assert(w.player.skillCd <= w.player.skillMaxCd * 0.51, 'Perfect Timing must refund 50% skill cooldown');
    assert(w.player.flux >= 75, 'Perfect Timing must grant +35 Chrono Flux');

    if (f.id === 'valkyrie') {
      assert.equal(w.decoys.length, 1, 'Valkyrie Phase Blink must leave a Hard-Light Echo Decoy');
    } else if (f.id === 'aegis') {
      assert.equal(w.enemyBullets.length, 0, 'Aegis Reflector Pulse must parry nearby enemy bullets');
      assert.equal(w.parries, 1, 'Aegis parry counter must increment');
    } else if (f.id === 'spectre') {
      assert.equal(w.singularities.length, 1, 'Spectre must deploy a Singularity Rift black hole');
    } else if (f.id === 'helios') {
      assert.equal(w.orbitalBeams.length, 1, 'Helios must call down a Dyson Orbital Lance');
    }
  }
});

test('Chrono-Dilation slows spacetime, drains Chrono Flux, and Prismatic Pylons refract shots into rainbow fans', () => {
  const w = createWorld({ mode: 'campaign', frame: 'valkyrie', seed: 9001 });
  const startFlux = w.player.flux;
  for (let i = 0; i < 15; i++) {
    stepWorld(w, 0.03, { chrono: true });
  }
  assert(w.chronoActive, 'Chrono-Dilation must engage when requested with sufficient Flux');
  assert(w.dilation > 0.5, 'dilation factor must ramp upward');
  assert(w.player.flux < startFlux, 'Chrono-Dilation must consume Flux');

  w.playerBullets.length = 0;
  const prism = w.prisms[0];
  w.playerBullets.push({
    x: prism.x - 10,
    y: prism.y,
    prevX: prism.x - 14,
    prevY: prism.y,
    vx: 600,
    vy: 0,
    r: 5,
    dmg: 24,
    crit: false,
    color: '#38f8ff',
    life: 1.5,
    bounces: 0,
    pierce: 0,
    homing: false,
    refracted: false,
    hitIds: new Set(),
  });
  stepWorld(w, 0.02, {});
  assert.equal(w.prismSplits, 1, 'hitting a Prism Pylon must trigger refraction');
  assert.equal(w.playerBullets.length, 5, 'standard Prism Pylon refraction must emit 5 rainbow beams');
});

test('Tag Set Bonuses, Augment Evolutions, Reroll/Banish, Branching Routes, and Quantum Bazaar flow cleanly', () => {
  const w = createWorld({ mode: 'campaign', frame: 'spectre', seed: 777 });
  // Equip 0 (Arc-Chain, WEAPON), 9 (Tachyon Overclock, WEAPON), and 1 (Prismatic Split-Lens, WEAPON)
  applyAugmentToWorld(w, 0);
  applyAugmentToWorld(w, 9);
  applyAugmentToWorld(w, 1);
  assert(w.stats.sets.includes('WEAPON'), '3 WEAPON augments must activate Armory Protocol set bonus');

  // Clear Wave 1 -> enters Augment Draft, and recipe [0, 9] guarantees Evolution 24 (Storm Lattice) in slot 0!
  w.spawnQueue.length = 0;
  w.enemies.length = 0;
  stepWorld(w, 0.016, {});
  assert.equal(w.phase, 'augment');
  assert.equal(w.choices.length, 3);
  assert.equal(w.choices[0], 24, 'owning both ingredients [0, 9] must offer Evolution 24 (Storm Lattice)');

  // Test Banish on a base augment (slot 1) and Reroll
  const banishedId = w.choices[1];
  assert(banishedId < 24);
  assert.equal(banishChoice(w, banishedId), true);
  assert(w.banished.includes(banishedId));
  assert(!w.choices.includes(banishedId));

  assert.equal(rerollDraft(w), true);
  assert.equal(w.rerolls, 0);
  assert.equal(w.choices[0], 24, 'unclaimed available evolution stays offered after reroll');

  // Pick Evolution 24 -> non-boss next wave transitions to Branching Route selection!
  assert.equal(chooseAugmentAndAdvance(w, 24), true);
  assert.equal(w.evolutionsFormed, 1);
  assert.equal(w.phase, 'route');
  assert.equal(w.routes.length, 3);

  // Force slot 1 to Quantum Bazaar to verify Bazaar purchase & launch into Wave 2
  w.routes[1] = encodeRoute(NODE.BAZAAR, 0);
  assert.equal(chooseRoute(w, 1), true);
  assert.equal(w.phase, 'shop');
  assert.equal(w.shop.length, 5);
  const rerollsBefore = w.rerolls;
  const rerollOfferIdx = w.shop.findIndex(o => o.kind === 'reroll');
  assert.equal(applyShopPurchase(w, rerollOfferIdx), true);
  assert.equal(w.rerolls, rerollsBefore + 1);
  assert.equal(leaveShop(w), true);
  assert.equal(w.phase, 'combat');
  assert.equal(w.wave, 2);

  // Verify between-wave & combat checkpoints validate under the v2 progress contract
  const state = emptyState('campaign');
  state.unlocks = 0b1111;
  state.frame = 'spectre';
  state.shards = 250;
  state.foundry.reactor = 2;
  state.run = serializeRunCheckpoint(w);
  const norm = normalizeState(state);
  assert.equal(validState(norm), true);
  assert.equal(foundryUpgradeCost('reactor', 2) > foundryUpgradeCost('reactor', 0), true);
});

test('all 5 Megastructure Titans initialize distinct signature mechanics, and Rift Heat / Daily Rift are deterministic', () => {
  const baseRun = serializeRunCheckpoint(createWorld({ mode: 'campaign', frame: 'valkyrie', seed: 101 }));

  // Sector 1: SOL-ARCHON orbiting reflective Solar Mirrors
  const w1 = createWorld({ mode: 'campaign', frame: 'valkyrie', checkpoint: { ...baseRun, wave: 4, sector: 1 }, seed: 801 });
  assert.equal(w1.boss?.name, 'SOL-ARCHON');
  const mirrors = w1.enemies.filter(e => e.partKind === 'mirror');
  assert.equal(mirrors.length, 3, 'SOL-ARCHON must spawn 3 orbiting Solar Mirror plates');
  assert.equal(reflectsPlayerShots(w1, mirrors[0]), true, 'Solar Mirrors must reflect player shots');
  assert(bossDamageMultiplier(w1, w1.boss) <= 0.35, 'living Solar Mirrors must shield SOL-ARCHON core');

  // Sector 2: CRYO-HYDRA articulated tail segments
  const w2 = createWorld({ mode: 'campaign', frame: 'valkyrie', checkpoint: { ...baseRun, wave: 8, sector: 2 }, seed: 802 });
  assert.equal(w2.boss?.name, 'CRYO-HYDRA');
  const segs = w2.enemies.filter(e => e.partKind === 'segment');
  assert.equal(segs.length, 6, 'CRYO-HYDRA must spawn 6 destroyable tail segments');
  assert.equal(bossDamageMultiplier(w2, w2.boss), 0.12, 'living tail segments shield CRYO-HYDRA core');

  // Sector 3: PARADOX ENGINE temporal Echo Clones at <= 75% HP
  const w3 = createWorld({ mode: 'campaign', frame: 'valkyrie', checkpoint: { ...baseRun, wave: 12, sector: 3 }, seed: 803 });
  assert.equal(w3.boss?.name, 'PARADOX ENGINE');
  w3.boss.hp = Math.floor(w3.boss.maxHp * 0.7);
  stepWorld(w3, 0.05, {});
  assert.equal(w3.enemies.filter(e => e.partKind === 'echo').length, 2, 'PARADOX ENGINE must manifest 2 Echo Clones at 75% HP');

  // Sector 4: EVENTIDE LEVIATHAN Exposed 2x core window
  const w4 = createWorld({ mode: 'campaign', frame: 'valkyrie', checkpoint: { ...baseRun, wave: 16, sector: 4 }, seed: 804 });
  assert.equal(w4.boss?.name, 'EVENTIDE LEVIATHAN');
  w4.boss.mech.collapseT = 1.4;
  assert.equal(bossDamageMultiplier(w4, w4.boss), 2, 'EVENTIDE LEVIATHAN takes 2x damage while core is EXPOSED');

  // Sector 5: ARCHITECT PRIME golden Reflector Shell
  const w5 = createWorld({ mode: 'campaign', frame: 'valkyrie', checkpoint: { ...baseRun, wave: 20, sector: 5 }, seed: 805 });
  assert.equal(w5.boss?.name, 'ARCHITECT PRIME');
  w5.boss.mech.reflectT = 1.5;
  assert.equal(reflectsPlayerShots(w5, w5.boss), true, 'ARCHITECT PRIME Reflector Shell reflects shots while active');

  // Rift Heat & Daily Rift determinism
  const heatWorld = createWorld({ mode: 'campaign', frame: 'valkyrie', heat: 5, seed: 909 });
  assert(heatWorld.stats.scoreMult > 1.7, 'Rift Heat 5 must grant +75% score multiplier');
  const d1 = dailyConfig(20_801);
  const d2 = dailyConfig(20_801);
  assert.deepEqual(d1, d2, 'dailyConfig must be deterministic for a given calendar day');
  const dailyWorld = createWorld({ mode: 'daily', day: 20_801 });
  assert.equal(dailyWorld.frame, d1.frame);
  assert(dailyWorld.augments.includes(d1.startAugment), 'Daily Rift must start with its seeded starting augment');
});

test('automatic fire waits for a target and Valkyrie dodges independently of aim', () => {
  const w = createWorld({ seed: 18 });
  stepWorld(w, 1 / 60, { autoFire: true });
  assert.equal(w.primaryBursts, 0);
  w.spawnTimer = 0;
  stepWorld(w, 1 / 60);
  const target = w.enemies[0];
  target.x = w.player.x - 200;
  target.y = w.player.y;
  const start = w.player.x;
  stepWorld(w, 1 / 60, { moveX: 1, skill: true, autoFire: true });
  assert.equal(w.target, target);
  assert(w.playerBullets[0].vx < 0);
  assert(w.player.x > start + 260);
  assert.equal(w.decoys.length, 1);
  assert.equal(w.primaryBursts, 1);
});

test('auto-aim seeks shield parts and healing echoes, and waits out the Architect shell', () => {
  for (const [wave, kind] of [[4, 'mirror'], [8, 'segment'], [12, 'echo']]) {
    const w = createWorld({ seed: 32 });
    setupWave(w, wave);
    if (kind === 'echo') w.boss.hp = w.boss.maxHp * 0.7;
    stepWorld(w, 1 / 60);
    stepWorld(w, 1 / 60, { autoFire: true });
    assert.equal(w.target?.partKind, kind);
    assert.equal(w.primaryBursts, 1);
  }
  const w = createWorld({ frame: 'helios', seed: 44 });
  setupWave(w, 20);
  w.player.y = 0;
  w.boss.mech.cycle = 0;
  w.boss.mech.mimic = 1;
  w.player.droneFireCd = 0.2;
  stepWorld(w, 1 / 60);
  assert(w.telegraphs.some(t => t.kind === 'shell'));
  for (let i = 0; i < 165; i++) stepWorld(w, 1 / 60, { autoFire: true });
  assert(w.boss.mech.reflectT > 0);
  assert.equal(w.primaryBursts, 0);
  assert.equal(w.playerBullets.length, 0);
  for (let i = 0; i < 24; i++) stepWorld(w, 1 / 60, { autoFire: true });
  assert(w.primaryBursts > 0);
});

test('boss defeat cancels pending escorts and clears the wave without a wait', () => {
  const w = createWorld({ seed: 21 });
  setupWave(w, 16);
  assert(w.spawnQueue.length > 0);
  w.boss.hp = 1;
  w.player.x = w.boss.x;
  w.player.y = w.boss.y + 80;
  stepWorld(w, 1 / 60, { autoFire: true });
  assert.equal(w.bossesDefeated, 1);
  assert.equal(w.spawnQueue.length, 0);
  assert.equal(w.phase, 'augment');
  assert.deepEqual(w.pendingEvents.filter(e => ['boss_defeat', 'wave_clear', 'sector_clear'].includes(e.type)).map(e => e.type),
    ['boss_defeat', 'wave_clear', 'sector_clear']);
  assert.equal(serializeRunCheckpoint(w).wave, 17);
});

test('route rewards respect rarity floors, including rerolls and banishes, and avoid spent upgrades', () => {
  for (const [node, rank, shards] of [[NODE.ELITE, 1, 15], [NODE.ANOMALY, 2, 18]]) {
    for (let seed = 1; seed <= 20; seed++) {
      const w = createWorld({ seed });
      for (const id of [10, 16, 19, 21, 22]) applyAugmentToWorld(w, id);
      setupWave(w, 10, node);
      w.enemies.length = 0; // Exclude Colossus drops to isolate the route reward.
      w.spawnQueue = [];
      stepWorld(w, 1 / 60);
      assert.equal(w.shardsEarned, shards);
      function checkDraft() {
        assert.equal(new Set(w.choices).size, 3);
        for (const id of w.choices) {
          assert(RARITIES[AUGMENTS[id].rarity].rank >= rank);
          assert(!w.augments.includes(id));
        }
      }
      checkDraft();
      assert(rerollDraft(w));
      checkDraft();
      assert(banishChoice(w, w.choices.at(-1)));
      checkDraft();
    }
  }
});

test('Foundry upgrades apply in the current wave, and full repairs and tokens cannot be bought', () => {
  const w = createWorld({ seed: 28 });
  w.player.hull -= 40;
  w.foundry = { reactor: 1, hull: 1, shield: 1 };
  refreshPlayerStats(w);
  assert.equal(w.stats.dmgMult, 1.1);
  assert.equal(w.player.maxHull, 120);
  assert.equal(w.player.hull, 80);
  assert.equal(w.player.shield, 71);
  w.phase = 'shop';
  w.shop = [{ kind: 'repair' }, { kind: 'repair' }, { kind: 'reroll' }, { kind: 'banish' }];
  w.rerolls = w.banishes = 9;
  assert.equal(applyShopPurchase(w, 0), true);
  for (const idx of [0, 1, 2, 3]) assert.equal(applyShopPurchase(w, idx), false);
  assert(!w.shop[1].sold);
});

test('Blitz uses active seconds through hitstop, and restored Daily waves keep their spawn plan', () => {
  const blitz = createWorld({ mode: 'blitz' });
  blitz.timeLeftMs = 50;
  blitz.hitstop = 0.5;
  stepWorld(blitz, 0.05);
  assert.equal(blitz.phase, 'victory');
  assert.equal(blitz.pendingEvents.filter(e => e.type === 'wave_clear').length, 0);
  const daily = createWorld({ mode: 'daily', day: 20666 });
  for (let i = 0; i < 70; i++) stepWorld(daily, 1 / 60, { autoFire: true });
  setupWave(daily, 5, NODE.ELITE);
  const restored = createWorld({ checkpoint: serializeRunCheckpoint(daily) });
  assert.deepEqual(restored.spawnQueue, daily.spawnQueue);
  assert.deepEqual(restored.cores, daily.cores);
});

// Isolate the encounter from the regular squads. Leave a delayed spawn in
// place so the normal end-of-wave condition remains meaningful.
function encounter(wave) {
  const w = createWorld({ seed: 911 });
  setupWave(w, wave);
  w.spawnTimer = 100;
  advance(w, wave === 1 ? 1 : 0.65);
  return w;
}

function advance(w, seconds, input = {}) {
  for (let i = 0; i < Math.round(seconds * 60); i++) stepWorld(w, 1 / 60, input);
}

test('wormholes preserve movement, protect the exit and do not loop at rest', () => {
  const w = encounter(1);
  const [src, dest] = w.cosmos.ports;
  Object.assign(w.player, src, { vx: 160, invuln: 0 });
  stepWorld(w, 1/60, { moveX: 1 });
  assert(w.player.warpBuff > 2 && w.player.invuln > 0 && w.player.vx > 0);
  assert(Math.hypot(w.player.x-dest.x, w.player.y-dest.y) < 80);
  const end = w.player.warpGateCd;
  advance(w, 0.3);
  assert(w.player.warpGateCd < end);
  advance(w, 8);
  assert.equal(w.cosmos.kind, 'planet');
  assert(w.cosmos.burst);
  assert.equal(w.shards.length + w.shardsEarned, 7, 'one planet creates one set of fragments');
});

test('hunters cannot be locked or killed, can be escaped, and never hold a wave open', () => {
  for (const wave of [2, 7]) {
    const w = encounter(wave);
    const hunter = w.cosmos;
    assert(hunter.hunter);
    assert(!w.enemies.includes(hunter));
    advance(w, 2.2, { autoFire: true });
    assert(hunter.attack?.left > 0);
    assert.equal(w.target, null);
    assert.equal(w.primaryBursts, 0);
    assert.equal(w.bossesDefeated, 0);
    advance(w, 3.6);
    assert(w.player.shield < w.player.maxShield, 'a stationary ship is in danger');
    assert.equal(hunter.ports.length, 1);
    Object.assign(w.player, hunter.ports[0], { skillCd: 3, vx: 0, vy: 0 });
    stepWorld(w, 1/60);
    assert.equal(w.cosmos, null);
    assert.equal(w.player.skillCd, 0);
    assert.equal(w.bossesDefeated, 0);
    const cleared = encounter(wave);
    cleared.spawnQueue.length = 0;
    stepWorld(cleared, 1/60);
    assert.equal(cleared.phase, 'augment');
    assert.equal(cleared.cosmos, null);
  }
  const timed = encounter(2);
  advance(timed, 12.2, { chrono: true });
  assert.equal(timed.cosmos, null);
  assert.equal(timed.phase, 'combat');
});

test('Colossi telegraph lethal lanes, hit one another and retarget the pilot', () => {
  const w = encounter(3);
  const [gold, violet] = w.enemies;
  assert.equal(gold.type, 'colossus');
  assert.equal(violet.type, 'colossus');
  advance(w, 1);
  assert(gold.lance.left > 0 && !gold.lance.fired);
  assert.equal(violet.hp, violet.maxHp);
  advance(w, 1);
  assert(gold.lance.fired);
  assert(violet.hp < violet.maxHp);
  violet.hp = 0;
  advance(w, 3);
  assert.equal(gold.lance.x, w.player.x);
  assert.equal(gold.lance.y, w.player.y);
});

test('black holes capture hostile shots, pulsars sweep and supernova damage is avoidable', () => {
  const hole = encounter(6);
  const a = hole.cosmos;
  Object.assign(hole.player, { x: a.x+125, y: a.y });
  hole.enemyBullets.push({ x: a.x, y: a.y, vx:0, vy:0, r:4, life:5 });
  advance(hole, 1.2);
  assert.equal(hole.enemyBullets.length, 0);
  assert(hole.player.x < a.x + 125);

  const pulse = encounter(5);
  const angle = pulse.cosmos.angle;
  advance(pulse, 1.8);
  assert(pulse.cosmos.angle > angle);
  Object.assign(pulse.player, { x: pulse.cosmos.x, y: pulse.cosmos.y });
  advance(pulse, 0.3);
  assert(pulse.player.shield < pulse.player.maxShield);

  const nova = encounter(9);
  advance(nova, 3.1);
  assert.equal(nova.player.shield, nova.player.maxShield);
  advance(nova, 1.7);
  assert(nova.cosmos.burst && nova.cosmos.frontPassed);
  assert.equal(nova.player.shield, nova.player.maxShield - 18);
  const blink = encounter(9);
  advance(blink, 3.75);
  stepWorld(blink, 1/60, { moveX: 1, skill: true });
  advance(blink, 0.4);
  assert.equal(blink.player.shield, blink.player.maxShield);
});

test('time reversal converts enemy fire once, and restored waves keep their encounter order', () => {
  const w = encounter(5);
  advance(w, 9.85);
  assert.equal(w.cosmos.kind, 'rewind');
  w.enemyBullets.push({ x: 150, y: 160, vx: 50, vy: 0, r: 4, life: 3, dmg: 20 });
  advance(w, 1.1);
  assert.equal(w.enemyBullets.length, 0);
  assert.equal(w.playerBullets.length, 1);
  assert(w.playerBullets[0].vx < 0);
  assert(w.player.afterimages.some(g => g.color === '#48ffe3'));
  for (const mode of ['campaign','daily','endless','blitz']) {
    const original = createWorld({ mode, day: 23780, heat: 4 });
    setupWave(original, 7, NODE.ANOMALY, 3);
    const checkpoint = serializeRunCheckpoint(original);
    const restored = createWorld({ checkpoint });
    assert.deepEqual(restored.sky, original.sky);
    const state = emptyState(mode);
    state.run = checkpoint;
    const saved = normalizeState(state);
    assert(validState(saved));
    assert.equal(saved.run.wave, checkpoint.wave);
  }
});

import { configureFlight, finishFlight, chooseEnding, POWERS, VESSELS, clearFrontier } from '../frontier.js';

test('lost timelines carry real builds and allow one rescue or recovery per sortie', () => {
  const h=emptyState().history;
  for (const id of [1,7,12,16]) {
    const old=createWorld({history:h});
    applyAugmentToWorld(old,id);
    finishFlight(old,false);
  }
  assert.deepEqual([h.last,h.older,h.oldest].map(e=>e.augments),[[16],[12],[7]]);
  for (const choice of [1,2]) {
    const w=createWorld({history:structuredClone(h)});
    advance(w,1.4);
    assert(w.ghosts.some(g=>g.hp<133));
    assert(chooseEncounter(w,choice));
    assert(!chooseEncounter(w,3-choice));
    advance(w,1);
    if (choice===1) assert.equal(w.wing.length,1);
    else assert.deepEqual(w.augments,[16]);
    assert.equal(createWorld({checkpoint:serializeRunCheckpoint(w),history:w.history}).ghosts.length,0);
  }
});

test('planet rescue, rubble, consumption and wrecks persist between campaigns', () => {
  for (const rescue of [false,true]) {
    const w=encounter(1);
    advance(w,5);
    const a=w.cosmos;
    assert.equal(a.kind,'planet');
    if (rescue) {
      Object.assign(w.player,{x:a.x,y:a.y});
      triggerSignatureSkill(w);
    }
    advance(w,3.4);
    const next=createWorld({history:w.history});
    if (rescue) assert(next.turret && next.system===3);
    else assert(next.rocks.length && next.system===1);
  }
  const w=encounter(6);
  advance(w,4);
  assert.equal(w.history.systems[2],2);
  setupWave(w,9);
  assert(w.cache);
  Object.assign(w.player,w.cache);
  stepWorld(w,1/60);
  assert.equal(w.shardsEarned,22);
  assert.equal(w.cache,null);
});

test('horrors change movement, facing, sound and collision without becoming targets', () => {
  const wall=encounter(10),eye=encounter(11),quiet=encounter(13),snake=encounter(14),sun=encounter(17);
  const x=wall.cosmos.horrors[0].x;
  advance(wall,1);
  assert(wall.cosmos.horrors[0].x>x);
  const watcher=eye.cosmos.horrors[0];
  const y=watcher.y;
  advance(eye,1,{look:true});
  assert(watcher.frozen && watcher.y===y);
  advance(eye,0.2,{aimAngle:Math.PI/2});
  assert(!watcher.frozen && watcher.y>y);
  Object.assign(quiet.player,{x:quiet.cosmos.x,y:quiet.cosmos.y});
  advance(quiet,0.1);
  assert(quiet.silence);
  Object.assign(quiet.player,{x:425,y:425});
  advance(quiet,0.1);
  assert(!quiet.silence);
  assert.equal(snake.cosmos.horrors[0].body.length,52);
  assert(!sun.cosmos.horrors[0].open);
  advance(sun,4);
  assert(sun.cosmos.horrors[0].open);
  const trio=encounter(19);
  advance(trio,5.7);
  assert.equal(trio.cosmos.horrors.length,3);
  Object.assign(trio.player,trio.cosmos.ports[0]);
  advance(trio,0.1);
  assert(trio.history.legends&1);
  assert(!trio.cosmos && !trio.bossesDefeated);
});

test('five weapon combinations activate, survive checkpoint restore and add attacks', () => {
  const w=createWorld({seed:171});
  for (const [,pair] of POWERS) for (const id of pair) applyAugmentToWorld(w,id);
  assert.equal(w.powers,31);
  assert.equal(w.history.artifacts,31);
  const next=createWorld({checkpoint:serializeRunCheckpoint(w)});
  assert.equal(next.powers,31);
  advance(next,1.6,{fire:true});
  assert(next.cutter);
  triggerSignatureSkill(next);
  stepWorld(next,1/60);
  assert.equal(next.wing.length,5);
  assert.equal(next.enemyBullets.length,0);
});

test('fleet alliances remove friendly hulls from combat and escaping ends the siege', () => {
  for (const choice of [1,2,3,4]) {
    const w=encounter(3);
    assert.equal(w.war.fighters.length,224);
    assert(chooseEncounter(w,choice));
    assert(!chooseEncounter(w,choice));
    assert.equal(w.enemies.length,choice<3?1:2);
    assert.equal(w.history.tech,choice===4?1:0);
    w.player.invuln=100;
    advance(w,choice===4?3:9);
    if (choice!==4) assert(w.war.strength.some(n=>n<112));
    assert(w.war.meltdown && !w.war.departed);
    Object.assign(w.player,w.war.exit);
    advance(w,0.1);
    assert.equal(w.phase,'augment');
  }
});

test('vessels, fixed weekly kits, prestige skills, coordinates and endings are independent', () => {
  const state=emptyState(), h=state.history;
  for (let id=1;id<VESSELS.length;id++) {
    h.vessel=id;
    h.fleet|=1<<(id-1);
    configureFlight(h,0,'campaign',20000,id);
    const w=createWorld({history:h,frame:EXO_FRAMES[VESSELS[id][1]].id});
    advance(w,0.35,{fire:true});
    assert(w.primaryBursts>0 && w.playerBullets.length);
    assert(w.playerBullets.every(b=>Number.isFinite(b.dmg)));
    w.wave=4;
    clearFrontier(w);clearFrontier(w);
    assert.equal(h.signals,Math.min(3,id));
  }
  configureFlight(h,1,'campaign',20000,10);
  const w=createWorld({history:h,foundry:{reactor:5}});
  assert.equal(h.activeVessel,0);
  assert.deepEqual(w.foundry,{});
  const restored=createWorld({history:structuredClone(h),checkpoint:serializeRunCheckpoint(w)});
  assert.deepEqual(restored.spawnQueue,w.spawnQueue);
  finishFlight(w,true);
  assert.equal(h.weeklyWins,1);
  configureFlight(h,2,'campaign',20001,11);
  const trial=createWorld({history:h,frame:'helios'});
  assert.equal(trial.player.maxShield,20);
  finishFlight(trial,true);
  assert.equal(h.alternate,8);
  configureFlight(h,3,'campaign',20001,12);
  const origin=createWorld({history:h});
  setupWave(origin,4);
  advance(origin,1.7);
  assert(origin.boss.origin && origin.boss.mech.mark);
  for (let i=0;i<4;i++) chooseEnding(state,i);
  assert.equal(h.endings,15);
  assert(validState(state));
});
