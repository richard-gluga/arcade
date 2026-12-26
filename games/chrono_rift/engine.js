// Chrono Rift — Pure 60fps combat simulation: deformable spacetime grid, Chrono-Dilation, Perfect Timing,
// hitstop & slow-motion, overclock tiers, elites, anomalies, Rift Heat, build synergies, evolutions,
// branching routes and signature boss mechanics.

import { EXO_FRAMES, FRAME_BY_ID, SECTORS, AUGMENTS, HEAT_MODS, ANOMALIES, OVERCLOCK_TIERS, frameColors, overclockTier, dailyConfig } from './data.js';
import { tuneStats, missionLength, setupFrontier, clearFrontier, frontierKill, fireVessel, enhancedSkill,
  stepFrontier, chooseGhost, updatePowers, VESSELS } from './frontier.js';
import { stepOrigin, watchAngle } from './horrors.js';
import { stepWar, chooseWar } from './fleet.js';
import { emptyHistory, MAX_SCORE, MAX_WAVE, MAX_COMBO, MAX_KILLS, MAX_BOSSES } from './progress.js';
import {
  NODE,
  countAugment,
  hasAugment,
  activeSets,
  rollDraft,
  generateRoutes,
  decodeRoute,
  generateShop,
  isBossWave,
} from './draft.js';
import { initBossMechanics, stepBossMechanics, bossDamageMultiplier, reflectsPlayerShots, onBossPhaseChange, clearBossParts } from './bosses.js';

import { setupCosmos, stepCosmos, stepColossus } from './cosmos.js';

export { countAugment };

export const ARENA_RADIUS = 880;
export const GRID_COLS = 25;
export const GRID_ROWS = 25;
export const GRID_SPAN = 1920;

const TAU = Math.PI * 2;
const RAINBOW_BEAMS = ['#ff4d8d', '#ffb838', '#5eff9c', '#38f8ff', '#c86bff', '#ffe67a', '#6bb5ff'];

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function makeRng(seed = 1337) {
  let s = (Number(seed) >>> 0) || 0x6d2b79f5;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class WarpGrid {
  constructor(cols = GRID_COLS, rows = GRID_ROWS, span = GRID_SPAN) {
    this.cols = cols;
    this.rows = rows;
    this.span = span;
    const count = cols * rows;
    this.baseX = new Float32Array(count);
    this.baseY = new Float32Array(count);
    this.offX = new Float32Array(count);
    this.offY = new Float32Array(count);
    this.velX = new Float32Array(count);
    this.velY = new Float32Array(count);
    this.energy = new Float32Array(count);
    const half = span * 0.5;
    for (let r = 0; r < rows; r++) {
      const y = -half + (r / (rows - 1)) * span;
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        this.baseX[idx] = -half + (c / (cols - 1)) * span;
        this.baseY[idx] = y;
      }
    }
  }

  applyImpulse(wx, wy, radius, strength) {
    if (!radius || !strength) return;
    const r2 = radius * radius;
    const n = this.cols * this.rows;
    for (let i = 0; i < n; i++) {
      const row = Math.floor(i / this.cols);
      const col = i % this.cols;
      if (row === 0 || row === this.rows - 1 || col === 0 || col === this.cols - 1) continue;
      const dx = this.baseX[i] + this.offX[i] - wx;
      const dy = this.baseY[i] + this.offY[i] - wy;
      const d2 = dx * dx + dy * dy;
      if (d2 >= r2 || d2 < 0.001) continue;
      const dist = Math.sqrt(d2);
      const falloff = 1 - dist / radius;
      const push = strength * falloff * falloff;
      this.velX[i] += (dx / dist) * push;
      this.velY[i] += (dy / dist) * push;
      this.energy[i] = Math.min(1.5, this.energy[i] + Math.abs(falloff) * 0.85);
    }
  }

  step(dt) {
    const k = 34;
    const damp = Math.exp(-5.4 * dt);
    const fade = Math.exp(-3.2 * dt);
    const n = this.cols * this.rows;
    for (let i = 0; i < n; i++) {
      const vx = (this.velX[i] - this.offX[i] * k * dt) * damp;
      const vy = (this.velY[i] - this.offY[i] * k * dt) * damp;
      let ox = this.offX[i] + vx * dt;
      let oy = this.offY[i] + vy * dt;
      const mag = Math.hypot(ox, oy);
      if (mag > 68) {
        const s = 68 / mag;
        ox *= s;
        oy *= s;
      }
      this.velX[i] = vx;
      this.velY[i] = vy;
      this.offX[i] = ox;
      this.offY[i] = oy;
      this.energy[i] *= fade;
    }
  }
}

export function modsFor(heat = 0, daily = null) {
  const ids = daily ? daily.mods : HEAT_MODS.filter(m => m.id <= heat).map(m => m.id);
  const flags = {};
  for (const id of ids) {
    const m = HEAT_MODS[id - 1];
    if (m) flags[m.key] = true;
  }
  return { ids, flags, count: ids.length };
}

export function computeDerivedStats(frameId, foundry, augments, mods = { flags: {}, count: 0 }) {
  const f = FRAME_BY_ID[frameId] || EXO_FRAMES[0];
  const aug = id => countAugment(augments, id);
  const sets = activeSets(augments);
  const has = tag => sets.includes(tag);
  const omega = aug(23);
  const flags = mods.flags || {};
  const modCount = mods.count || 0;

  return {
    sets,
    maxHull: Math.round((f.baseHull + (foundry.hull || 0) * 20 + aug(13) * 35 + omega * 15) * (flags.glass ? 0.7 : 1)),
    maxShield: Math.round(f.baseShield + (foundry.shield || 0) * 16 + aug(17) * 30 + omega * 15),
    maxFlux: Math.round(f.baseFlux * (1 + (foundry.chrono || 0) * 0.15) + aug(14) * 30),
    dmgMult: (1 + (foundry.reactor || 0) * 0.1) * (1 + aug(11) * 0.22 + omega * 0.15),
    fireRateMult: (1 + aug(9) * 0.18) * (has('WEAPON') ? 1.1 : 1),
    speed: f.speed * (1 + (foundry.thrusters || 0) * 0.07 + aug(8) * 0.14 + omega * 0.1),
    skillCooldown: Math.max(
      1.2,
      f.skillCooldown * Math.pow(0.94, foundry.thrusters || 0) * Math.pow(0.76, aug(20)) * (has('SKILL') ? 0.8 : 1)
    ),
    skillPower: (1 + (foundry.prism || 0) * 0.14) * (1 + aug(20) * 0.15),
    critChance: Math.min(0.75, 0.08 + aug(12) * 0.18 + (has('OFFENSE') ? 0.1 : 0)),
    critMult: has('OFFENSE') ? 2.5 : 2,
    magnetRadius: 155 * (1 + (foundry.salvage || 0) * 0.15 + aug(15) * 0.65),
    shardMult: (1 + (foundry.salvage || 0) * 0.15 + aug(15) * 0.2) * (flags.salvage ? 0.75 : 1) * (1 + 0.08 * modCount),
    comboGrace: 3.8 * (1 + (foundry.overclock || 0) * 0.12),
    scoreMult: (1 + (foundry.overclock || 0) * 0.12) * (1 + 0.15 * modCount),
    shieldRegen: 8 * (has('DEFENSE') ? 1.6 : 1) * (flags.fractured ? 0.6 : 1),
    fluxRegenMult: (1 + (foundry.chrono || 0) * 0.15 + aug(14) * 0.25) * (flags.drag ? 0.7 : 1),
    chronoDrain: 27 * (has('CHRONO') ? 0.65 : 1),
    chronoSlow: has('CHRONO') ? 0.8 : 0.7,
  };
}

export function sectorForWave(wave, mode, day = 0) {
  if (mode === 'campaign') return clamp(Math.ceil(wave / 4), 1, 5);
  const offset = mode === 'daily' ? Math.max(0, day) % 5 : 0;
  return ((Math.max(1, Math.ceil(wave / 4)) - 1 + offset) % 5) + 1;
}

const STAGE_OF_PHASE = { combat: 0, augment: 1, route: 2, shop: 3 };

export function createWorld({
  mode = 'campaign',
  frame = 'valkyrie',
  foundry = {},
  checkpoint = null,
  seed = Date.now(),
  heat = 0,
  paint = 0,
  day = 0,
  history = emptyHistory(),
} = {}) {
  const chosenMode = ['campaign', 'endless', 'blitz', 'daily'].includes(checkpoint?.mode || mode) ? checkpoint?.mode || mode : 'campaign';
  const runDay = checkpoint ? checkpoint.day || 0 : chosenMode === 'daily' ? day : 0;
  const daily = chosenMode === 'daily' ? dailyConfig(runDay) : null;
  const runHeat = chosenMode === 'campaign' || chosenMode === 'endless' ? clamp(checkpoint ? checkpoint.heat || 0 : heat, 0, 10) : 0;
  const mods = modsFor(runHeat, daily);
  const weekly = history.mission === 1;
  if (weekly) {
    seed = (history.week * 2654435761) >>> 0;
    foundry = {};
    mods.flags[['wind','glassStars','hardened','velocity'][history.week%4]] = true;
  }
  const rng = makeRng(daily ? daily.seed : seed);
  const chosenFrame = daily ? daily.frame : FRAME_BY_ID[checkpoint?.frame || frame] ? checkpoint?.frame || frame : 'valkyrie';
  const augments = checkpoint ? [...checkpoint.augments] : daily ? [daily.startAugment] : [];
  if (weekly && !checkpoint) augments.push([8, 11, 14, 9][history.week%4]);
  const stats = tuneStats(computeDerivedStats(chosenFrame, foundry, augments, mods), history, chosenMode);
  const stage = checkpoint ? checkpoint.stage || 0 : 0;
  const colors = frameColors(chosenFrame, paint);

  const vessel = VESSELS[history.activeVessel];
  if (vessel) colors.color = colors.trail = vessel[2];
  const world = {
    history, rng,
    seed: Number(seed) >>> 0,
    mode: chosenMode,
    frame: chosenFrame,
    paint,
    colors,
    heat: runHeat,
    day: runDay,
    daily,
    mods,
    foundry: { ...foundry },
    augments,
    stats,
    sector: 1,
    wave: 1,
    phase: 'combat',
    time: 0,
    waveTime: 0,
    timeLeftMs: checkpoint ? checkpoint.timeLeftMs : chosenMode === 'blitz' ? 180_000 : 0,
    score: checkpoint ? checkpoint.score : 0,
    shardsEarned: 0,
    kills: checkpoint ? checkpoint.kills : 0,
    killsFolded: checkpoint ? checkpoint.kills : 0,
    bossesDefeated: checkpoint ? checkpoint.bosses : 0,
    elitesSlain: 0,
    parries: 0,
    prismSplits: 0,
    chronoGrazes: 0,
    perfects: 0,
    evolutionsFormed: 0,
    combo: 1,
    comboTimer: 0,
    comboBest: checkpoint ? checkpoint.comboBest : 1,
    tier: 0,
    xp: checkpoint ? checkpoint.xp : 0,
    level: checkpoint ? checkpoint.level : 1,
    nextXp: 120 + ((checkpoint ? checkpoint.level : 1) - 1) * 60,
    dilation: 0,
    chronoActive: false,
    hitstop: 0,
    slowmo: 0,
    slowFx: 0,
    lastKillStop: -1,
    shake: 0,
    flash: 0,
    announce: null,
    dmgNumbers: [],
    telegraphs: [],
    wells: [],
    node: checkpoint ? checkpoint.node || 0 : 0,
    nodeMod: checkpoint ? checkpoint.nodeMod || 0 : 0,
    lastRouteNode: checkpoint ? checkpoint.node || 0 : 0,
    anomaly: -1,
    anomalyT: 0,
    draftTier: checkpoint ? checkpoint.draftTier || 0 : 0,
    choices: [],
    routes: [],
    shop: [],
    rerolls: checkpoint ? checkpoint.rerolls ?? 1 : 1,
    banishes: checkpoint ? checkpoint.banishes ?? 2 : 2,
    banished: checkpoint ? [...(checkpoint.banished || [])] : [],
    barrier: false,
    phoenixReady: false,
    pendingEcho: 0,
    primaryBursts: 0,
    target: null,
    pendingEvents: [],
    codexUnlockedMask: 0,

    player: {
      x: 0,
      y: 220,
      vx: 0,
      vy: 0,
      aimAngle: -Math.PI * 0.5,
      moveAngle: null,
      hull: checkpoint ? Math.min(stats.maxHull, checkpoint.hull) : stats.maxHull,
      maxHull: stats.maxHull,
      shield: checkpoint ? Math.min(stats.maxShield, checkpoint.shield) : stats.maxShield,
      maxShield: stats.maxShield,
      flux: checkpoint ? Math.min(stats.maxFlux, checkpoint.flux) : stats.maxFlux,
      maxFlux: stats.maxFlux,
      fireCd: 0,
      shotCounter: 0,
      skillCd: 0,
      skillMaxCd: stats.skillCooldown,
      invuln: 1.0,
      shieldDelay: 0,
      warpBuff: 0,
      warpGateCd: 0,
      autoParryCd: 5.0,
      frost: 0,
      afterimages: [],
      tetherTarget: null,
    },

    grid: new WarpGrid(),
    prisms: [],
    gates: [
      { id: 0, x: -775, y: 0, r: 44, pair: 1, color: '#38f8ff' },
      { id: 1, x: 775, y: 0, r: 44, pair: 0, color: '#ff3d9a' },
    ],
    enemies: [],
    boss: null,
    playerBullets: [],
    enemyBullets: [],
    singularities: [],
    decoys: [],
    orbitalBeams: [],
    shockwaves: [],
    lightnings: [],
    shards: [],
    cores: [],
    particles: [],
    callouts: [],
    spawnQueue: [],
    spawnTimer: 0,
  };

  updatePowers(world);
  resetPrisms(world, false);

  if (!checkpoint || stage === 0) {
    setupWave(world, checkpoint ? checkpoint.wave : 1, checkpoint ? checkpoint.node || 0 : NODE.STANDARD, checkpoint ? checkpoint.nodeMod || 0 : 0);
  } else {
    // Resume between waves: world.wave tracks the cleared wave until the next wave starts.
    world.wave = Math.max(1, checkpoint.wave - 1);
    world.sector = sectorForWave(world.wave, world.mode, world.day);
    if (stage === 1) {
      world.phase = 'augment';
      world.choices = checkpoint.choices?.length ? [...checkpoint.choices] : rollDraft(world, world.draftTier);
      if (!world.choices.length) proceedToRoute(world);
    } else if (stage === 2) {
      world.phase = 'route';
      world.routes = checkpoint.routes?.length ? [...checkpoint.routes] : generateRoutes(world);
    } else {
      world.phase = 'shop';
      world.shop = generateShop(world);
    }
  }
  return world;
}

export function serializeRunCheckpoint(world) {
  if (!world || world.phase === 'victory' || world.phase === 'defeat') return null;
  const stage = STAGE_OF_PHASE[world.phase] ?? 0;
  const p = world.player;
  const wave = clamp(Math.round(stage === 0 ? world.wave : world.wave + 1), 1, MAX_WAVE);
  return {
    mode: world.mode,
    frame: world.frame,
    sector: clamp(sectorForWave(wave, world.mode, world.day), 1, 5),
    wave,
    score: clamp(Math.floor(world.score), 0, MAX_SCORE),
    comboBest: clamp(Math.floor(world.comboBest), 0, MAX_COMBO),
    kills: clamp(Math.floor(world.kills), 0, MAX_KILLS),
    bosses: clamp(Math.floor(world.bossesDefeated), 0, MAX_BOSSES),
    hull: clamp(Math.ceil(p.hull), 1, Math.round(p.maxHull)),
    maxHull: clamp(Math.round(p.maxHull), 50, 5_000),
    shield: clamp(Math.floor(p.shield), 0, Math.round(p.maxShield)),
    maxShield: clamp(Math.round(p.maxShield), 20, 5_000),
    flux: clamp(Math.floor(p.flux), 0, Math.round(p.maxFlux)),
    maxFlux: clamp(Math.round(p.maxFlux), 50, 1_000),
    xp: clamp(Math.floor(world.xp), 0, 10_000_000),
    level: clamp(Math.round(world.level), 1, 999),
    timeLeftMs: clamp(Math.floor(world.timeLeftMs), 0, 360_000),
    augments: world.augments.slice(0, 48),
    heat: world.heat,
    day: world.mode === 'daily' ? world.day : 0,
    stage,
    node: stage === 0 ? world.node : stage === 3 ? NODE.BAZAAR : 0,
    nodeMod: stage === 0 && world.node === NODE.ANOMALY ? world.nodeMod : 0,
    draftTier: stage === 1 ? world.draftTier : 0,
    choices: stage === 1 ? world.choices.slice(0, 4) : [],
    routes: stage === 2 ? world.routes.slice(0, 3) : [],
    rerolls: clamp(world.rerolls, 0, 9),
    banishes: clamp(world.banishes, 0, 9),
    banished: world.banished.slice(0, 24),
  };
}

function emitEvent(world, type, payload = {}) {
  world.pendingEvents.push({ type, ...payload });
}

function addCallout(world, x, y, text, color = '#38f8ff', scale = 1) {
  if (world.callouts.length > 28) world.callouts.shift();
  world.callouts.push({ x, y, vy: -52, text, color, life: 0.95, maxLife: 0.95, scale });
}

function announce(world, text, sub = '', color = '#38f8ff', dur = 1.8) {
  world.announce = { text, sub, color, life: dur, maxLife: dur };
}

function addDamageNumber(world, enemy, amount, crit, x, y) {
  if (amount <= 0) return;
  if (enemy && enemy.dmgNum && enemy.dmgNum.life > 0 && world.time - enemy.dmgNumT < 0.18) {
    enemy.dmgNum.value += amount;
    enemy.dmgNum.crit = enemy.dmgNum.crit || crit;
    enemy.dmgNum.life = enemy.dmgNum.maxLife;
    enemy.dmgNum.x = x;
    enemy.dmgNum.y = y;
    enemy.dmgNumT = world.time;
    return;
  }
  if (world.dmgNumbers.length >= 40) world.dmgNumbers.shift();
  const num = {
    x: x + (world.rng() - 0.5) * 14,
    y,
    value: amount,
    crit,
    life: 0.75,
    maxLife: 0.75,
    drift: (world.rng() - 0.5) * 30,
  };
  world.dmgNumbers.push(num);
  if (enemy) {
    enemy.dmgNum = num;
    enemy.dmgNumT = world.time;
  }
}

function spawnParticles(world, x, y, count, color, speedMin = 70, speedMax = 280, life = 0.55, size = 3.2) {
  const cap = 340;
  for (let i = 0; i < count; i++) {
    if (world.particles.length >= cap) world.particles.shift();
    const ang = world.rng() * TAU;
    const spd = speedMin + world.rng() * (speedMax - speedMin);
    world.particles.push({
      x,
      y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      color: i % 5 === 0 ? '#ffffff' : color,
      life: life * (0.7 + world.rng() * 0.5),
      maxLife: life,
      size: size * (0.8 + world.rng() * 0.7),
      shard: i % 2 === 0,
      rot: world.rng() * TAU,
      vrot: (world.rng() - 0.5) * 13,
    });
  }
}

function addShockwave(world, x, y, maxR, color, dur = 0.42, width = 3.5) {
  if (world.shockwaves.length > 26) world.shockwaves.shift();
  world.shockwaves.push({ x, y, r: 10, maxR, color, t: 0, dur, width });
}

function addTelegraph(world, x, y, r, dur, color, kind, resolve, follow = null) {
  world.telegraphs.push({ x, y, r, t: 0, dur, color, kind, resolve, follow });
}

function resetPrisms(world, surge) {
  const base = [0, 1, 2].map(i => ({ angle: (i / 3) * TAU, orbitR: 355, x: 0, y: 0, r: 28, charge: 0, spin: i * 2.1 }));
  if (surge) {
    for (let i = 0; i < 3; i++) base.push({ angle: (i / 3) * TAU + Math.PI / 3, orbitR: 590, x: 0, y: 0, r: 28, charge: 0, spin: i * 1.3, dir: -1 });
  }
  for (const pr of base) {
    pr.x = Math.cos(pr.angle) * pr.orbitR;
    pr.y = Math.sin(pr.angle) * pr.orbitR;
  }
  world.prisms = base;
}

function spawnCore(world) {
  world.cores.push({
    x: (world.rng() - 0.5) * 680,
    y: -160 + (world.rng() - 0.5) * 320,
    vx: (world.rng() - 0.5) * 40,
    vy: (world.rng() - 0.5) * 40,
    r: 22,
    hp: 28,
    pulse: world.rng() * 6,
  });
}

function fxHelpers(world) {
  return {
    rng: world.rng,
    shot: (...args) => spawnPlayerBullet(world, ...args),
    upgrade: id => applyAugmentToWorld(world,id),
    emit: (type, payload) => emitEvent(world, type, payload),
    addCallout: (x, y, text, color, scale) => addCallout(world, x, y, text, color, scale),
    addShockwave: (x, y, r, color, dur, width) => addShockwave(world, x, y, r, color, dur, width),
    addTelegraph: (x, y, r, dur, color, kind, resolve, follow) => addTelegraph(world, x, y, r, dur, color, kind, resolve, follow),
    impulse: (x, y, r, s) => world.grid.applyImpulse(x, y, r, s),
    hurtPlayer: (amount, x, y) => hurtPlayer(world, amount, x, y),
    damageEnemy: (e, dmg, color) => damageEnemy(world, e, dmg, e.x, e.y, color, false),
    echoShot: ghost => spawnPlayerBullet(world, ghost.x, ghost.y, ghost.angle, {
      speed: 800, color: '#62ffda', dmg: Math.round(26 * world.stats.dmgMult), pierce: 1, r: 5,
    }),
    reverse: b => spawnPlayerBullet(world, b.x, b.y, Math.atan2(-b.vy, -b.vx), {
      speed: 610, color: '#62ffda', dmg: Math.round(b.dmg * 3 * world.stats.dmgMult), homing: true, r: 6,
    }),
    spawnEnemyBullet: (x, y, a, speed, color, r, dmg, extra) => spawnEnemyBullet(world, x, y, a, speed, color, r, dmg, extra),
    spawnPart: (boss, type, partKind, opts) => {
      const part = {
        id: Math.floor(world.rng() * 1e9),
        type,
        isPart: true,
        partKind,
        owner: boss,
        x: boss.x,
        y: boss.y,
        vx: 0,
        vy: 0,
        r: opts.r,
        hp: opts.hp,
        maxHp: opts.hp,
        speed: 0,
        color: opts.color,
        score: 400,
        shards: 4,
        facing: 0,
        fireCd: opts.fireCd || 2,
        orbitIndex: opts.orbitIndex || 0,
        stateTimer: 0,
        telegraph: 0,
        stun: 0,
      };
      world.enemies.push(part);
      return part;
    },
  };
}

export function chooseEncounter(w, choice) {
  if (!w || w.phase !== 'combat' || !Number.isInteger(choice) || choice < 1) return false;
  if (w.war) return chooseWar(w,choice,fxHelpers(w));
  return choice <= 2 && chooseGhost(w,choice,fxHelpers(w));
}

export function setupWave(world, waveNumber, node = NODE.STANDARD, nodeMod = 0) {
  world.wave = waveNumber;
  // A fresh Daily wave and its checkpoint must share the same enemies, even
  // when a previous fight consumed different amounts of randomness.
  if (world.history.mission === 1) world.rng = makeRng(world.seed ^ (waveNumber * 7919));
  if (world.daily) world.rng = makeRng(world.daily.seed ^ (waveNumber * 7919));
  if (world.mode === 'endless' && waveNumber >= 12) world.codexUnlockedMask |= 1 << 10;
  world.sector = sectorForWave(waveNumber, world.mode, world.day);
  setupFrontier(world);
  world.phase = 'combat';
  world.waveTime = 0;
  world.spawnQueue = [];
  world.spawnTimer = 0.35;
  world.target = null;
  world.player.moveAngle = null;
  world.enemyBullets.length = 0;
  world.telegraphs.length = 0;
  world.wells.length = 0;
  world.choices = [];
  world.routes = [];
  world.shop = [];
  world.node = node;
  world.nodeMod = node === NODE.ANOMALY ? nodeMod : 0;
  world.anomaly = node === NODE.ANOMALY ? nodeMod : -1;
  world.anomalyT = 2.5;
  world.barrier = world.stats.sets.includes('DEFENSE');
  world.phoenixReady = hasAugment(world.augments, 30);

  const flags = world.mods.flags;
  const bossWave = isBossWave(world, waveNumber);
  // Threat escalates super-linearly so late waves stay dangerous even for strong builds.
  const late = Math.max(0, waveNumber - 6);
  const scale = (1 + (waveNumber - 1) * 0.3 + late * late * 0.048) * (flags.hardened ? 1.25 : 1);
  world.threat = {
    dmg: 1 + (waveNumber - 1) * 0.075,
    fire: Math.max(0.48, 1 - (waveNumber - 1) * 0.028),
  };

  resetPrisms(world, world.anomaly === 1);
  world.cores = [];
  const coreCount = world.anomaly === 5 ? 4 : 1;
  for (let i = 0; i < coreCount; i++) spawnCore(world);

  if (bossWave) {
    setupCosmos(world, true, scale);
    spawnSectorBoss(world, world.sector, scale);
    // Queue delays are intervals, not timestamps. Give the Titan a solo opening.
    world.spawnTimer = 3.2;
    const escortCount = world.boss.origin ? 0 : 4 + Math.min(8, Math.floor(waveNumber * 0.5));
    for (let i = 0; i < escortCount; i++) {
      world.spawnQueue.push({ type: i % 2 === 0 ? 'vector' : 'splitter', delay: 3.8, scale, elite: false });
    }
    const sec = SECTORS[world.sector - 1] || SECTORS[0];
    world.announce = null; // The boss HUD carries its name and tactical hint.
    emitEvent(world, 'boss_spawn', { sector: world.sector, wave: waveNumber, name: sec.bossName });
    return;
  }

  let budget = world.mode === 'blitz' ? 14 + waveNumber * 5 : 10 + Math.floor(waveNumber * 3);
  if (flags.swarm) budget = Math.round(budget * 1.3);
  let eliteChance = (node === NODE.ELITE ? 0.45 : 0) + (flags.elites ? 0.2 : 0) + (waveNumber >= 6 ? 0.04 : 0);

  const pool = ['vector', 'turret'];
  if (waveNumber >= 2 || world.mode === 'blitz') pool.push('lancer', 'splitter');
  if (waveNumber >= 3) pool.push('sentinel');
  if (waveNumber >= 5) pool.push('weaver', 'stalker');

  if (world.anomaly === 3) {
    // Golden Swarm: dense fragile drones worth triple shards plus a few anchors.
    for (let i = 0; i < budget * 2; i++) world.spawnQueue.push({ type: 'mini_shard', golden: true, delay: 0.16, scale, elite: false });
    for (let i = 0; i < Math.ceil(budget / 3); i++) world.spawnQueue.push({ type: pool[Math.floor(world.rng() * pool.length)], delay: 0.6, scale, elite: false });
  } else {
    for (let i = 0; i < budget; i++) {
      const type = pool[Math.floor(world.rng() * pool.length)];
      // Enemies arrive in squads so several are alive (and shooting) at once.
      const squadBreak = i % 4 === 3;
      world.spawnQueue.push({
        type,
        delay: squadBreak ? 2.4 + world.rng() * 0.8 : 0.12,
        scale,
        elite: world.rng() < eliteChance,
      });
    }
  }

  setupCosmos(world, false, scale);
  if (node === NODE.ELITE) announce(world, '☠ ELITE INCURSION', 'Armored elites inbound — rare augments await.', '#ff4d6d', 2.2);
  else if (world.anomaly >= 0) {
    const an = ANOMALIES[world.anomaly];
    announce(world, `◈ ${an.name.toUpperCase()}`, an.desc, an.color, 2.6);
  }
  emitEvent(world, 'wave_start', { sector: world.sector, wave: waveNumber });
}

const ENEMY_TEMPLATES = {
  vector: { hp: 58, r: 16, speed: 240, color: '#ff4d6d', score: 120, shards: 3 },
  turret: { hp: 115, r: 22, speed: 85, color: '#ffb838', score: 210, shards: 5 },
  lancer: { hp: 95, r: 19, speed: 175, color: '#ff3d9a', score: 240, shards: 5 },
  sentinel: { hp: 195, r: 26, speed: 115, color: '#6bb5ff', score: 320, shards: 7, shielded: true },
  splitter: { hp: 88, r: 21, speed: 155, color: '#4df2d0', score: 200, shards: 4 },
  mini_shard: { hp: 30, r: 11, speed: 295, color: '#4df2d0', score: 65, shards: 1 },
  weaver: { hp: 132, r: 22, speed: 135, color: '#c86bff', score: 280, shards: 6 },
  stalker: { hp: 108, r: 18, speed: 225, color: '#ffe67a', score: 290, shards: 6, chronoResist: 0.7 },
};
const ELITE_AFFIXES = ['volatile', 'swift', 'armored', 'barrage'];

function spawnEnemy(world, spec) {
  const { type, scale = 1, elite = false, golden = false } = spec;
  const ang = world.rng() * TAU;
  const dist = 540 + world.rng() * 240;
  let x = Math.cos(ang) * dist;
  let y = Math.sin(ang) * dist;
  if (Math.hypot(x - world.player.x, y - world.player.y) < 260) {
    x = -x;
    y = -y;
  }
  const tpl = ENEMY_TEMPLATES[type] || ENEMY_TEMPLATES.vector;
  const affix = elite ? ELITE_AFFIXES[Math.floor(world.rng() * ELITE_AFFIXES.length)] : null;
  const hpMult = (elite ? 2.2 : 1) * (affix === 'armored' ? 1.25 : 1);
  const maxHp = Math.round(tpl.hp * scale * hpMult);
  const anomalySpeed = world.anomaly === 4 ? 1.25 : 1;

  world.enemies.push({
    id: Math.floor(world.rng() * 1e9),
    type,
    x,
    y,
    vx: 0,
    vy: 0,
    r: tpl.r * (elite ? 1.3 : 1),
    hp: maxHp,
    maxHp,
    speed: tpl.speed * (elite ? 1.15 : 1) * (affix === 'swift' ? 1.45 : 1) * anomalySpeed,
    color: golden ? '#ffc845' : tpl.color,
    score: tpl.score * (elite ? 3 : 1) * (golden ? 2 : 1),
    shards: tpl.shards * (elite ? 1.8 : 1) * (golden ? 3 : 1),
    facing: Math.atan2(world.player.y - y, world.player.x - x),
    fireCd: 0.45 + world.rng() * 0.8,
    stateTimer: 0,
    charging: false,
    telegraph: 0,
    shielded: Boolean(tpl.shielded),
    chronoResist: tpl.chronoResist || 0,
    stun: 0,
    elite,
    affix,
    golden,
  });
  addShockwave(world, x, y, tpl.r * (elite ? 3.6 : 2.4), elite ? '#ffc845' : tpl.color, 0.25, elite ? 3 : 2);
  if (elite) emitEvent(world, 'sfx', { kind: 'elite' });
}

function spawnSectorBoss(world, sectorId, scale = 1) {
  const sec = SECTORS[sectorId - 1] || SECTORS[0];
  const maxHp = Math.round((1300 + sectorId * 480) * scale * (world.mods.flags.overdrive ? 1.4 : 1));
  const boss = {
    isBoss: true,
    id: `boss-${sectorId}-${world.wave}`,
    sectorId,
    scale,
    name: sec.bossName,
    title: sec.bossTitle,
    color: sec.bossColor,
    x: 0,
    y: -360,
    vx: 0,
    vy: 0,
    r: 58,
    hp: maxHp,
    maxHp,
    phase: 1,
    maxPhase: sectorId === 5 ? 3 : 2,
    angle: 0,
    patternTimer: 1.6,
    patternIndex: 0,
    stun: 0,
    segments: [],
  };
  world.boss = boss;
  world.enemies.push(boss);
  if (world.history.mission === 3) {
    Object.assign(boss, { origin:true, name:'THE ORIGIN', title:'First Light', color:'#ff90f7',
      hp:5400, maxHp:5400, maxPhase:3, mech:{timer:0,mark:null} });
  } else initBossMechanics(world, boss, fxHelpers(world));
  world.grid.applyImpulse(boss.x, boss.y, 420, 950);
  addShockwave(world, boss.x, boss.y, 320, sec.bossColor, 0.65, 5);
}

function detectPerfectTiming(world) {
  const p = world.player;
  for (const b of world.enemyBullets) {
    if (Math.hypot(b.x - p.x, b.y - p.y) <= 54 + b.r) return true;
  }
  for (const e of world.enemies) {
    if (Math.hypot(e.x - p.x, e.y - p.y) <= e.r + 42) return true;
  }
  for (const t of world.telegraphs) {
    if (t.t / t.dur > 0.7 && Math.hypot(t.x - p.x, t.y - p.y) <= t.r) return true;
  }
  return false;
}

function performSkill(world, isEcho = false) {
  const p = world.player;
  const pwr = world.stats.skillPower;

  if (world.frame === 'valkyrie') {
    const oldX = p.x;
    const oldY = p.y;
    // Blink is a dodge. Steering takes priority over the weapon lock.
    const direction = p.moveAngle ?? p.aimAngle;
    let nx = p.x + Math.cos(direction) * 265;
    let ny = p.y + Math.sin(direction) * 265;
    const r = Math.hypot(nx, ny);
    if (r > ARENA_RADIUS - 32) {
      nx = (nx / r) * (ARENA_RADIUS - 32);
      ny = (ny / r) * (ARENA_RADIUS - 32);
    }
    world.decoys.push({ x: oldX, y: oldY, life: 1.5, maxLife: 1.5, dmg: Math.round(42 * pwr * world.stats.dmgMult) });
    for (let s = 1; s <= 5; s++) {
      const f = s / 6;
      p.afterimages.push({ x: oldX + (nx - oldX) * f, y: oldY + (ny - oldY) * f, angle: p.aimAngle, life: 0.35, maxLife: 0.35, color: world.colors.color });
    }
    p.x = nx;
    p.y = ny;
    p.invuln = Math.max(p.invuln, 0.55);
    world.grid.applyImpulse(nx, ny, 260, 680);
    addShockwave(world, nx, ny, 165, world.colors.color, 0.35, 3.5);
    emitEvent(world, 'sfx', { kind: 'blink' });
    if (!isEcho) addCallout(world, nx, ny - 34, 'PHASE BLINK!', world.colors.color);
  } else if (world.frame === 'aegis') {
    const pulseR = 250 * (1 + (pwr - 1) * 0.35);
    const converted = performReflectorParry(world, p.x, p.y, pulseR, pwr);
    p.invuln = Math.max(p.invuln, 0.65);
    world.grid.applyImpulse(p.x, p.y, pulseR * 1.2, 820);
    addShockwave(world, p.x, p.y, pulseR, '#ffc845', 0.42, 5);
    emitEvent(world, 'sfx', { kind: 'parry' });
    if (!isEcho) addCallout(world, p.x, p.y - 38, converted > 0 ? `AEGIS PARRY ×${converted}!` : 'REFLECTOR PULSE!', '#ffc845', 1.15);
  } else if (world.frame === 'spectre') {
    const reach = world.target ? Math.min(420, Math.hypot(world.target.x - p.x, world.target.y - p.y)) : 270;
    let tx = p.x + Math.cos(p.aimAngle) * reach;
    let ty = p.y + Math.sin(p.aimAngle) * reach;
    const tr = Math.hypot(tx, ty);
    if (tr > ARENA_RADIUS - 80) {
      tx = (tx / tr) * (ARENA_RADIUS - 80);
      ty = (ty / tr) * (ARENA_RADIUS - 80);
    }
    if (world.singularities.length < 4) {
      world.singularities.push({ x: tx, y: ty, r: 185 * (1 + (pwr - 1) * 0.25), life: 3.6, maxLife: 3.6, dps: 62 * pwr * world.stats.dmgMult, tickTimer: 0 });
    }
    world.grid.applyImpulse(tx, ty, 340, -860);
    emitEvent(world, 'sfx', { kind: 'singularity' });
    if (!isEcho) addCallout(world, tx, ty - 42, 'SINGULARITY RIFT!', '#c86bff', 1.15);
  } else {
    const target = world.target || findNearestEnemy(world, p.x + Math.cos(p.aimAngle) * 240, p.y + Math.sin(p.aimAngle) * 240);
    const sx = target ? target.x : p.x + Math.cos(p.aimAngle) * 160;
    const sy = target ? target.y : p.y + Math.sin(p.aimAngle) * 160;
    if (world.orbitalBeams.length < 3) {
      world.orbitalBeams.push({
        x: sx,
        y: sy,
        vx: Math.cos(p.aimAngle) * 210,
        vy: Math.sin(p.aimAngle) * 210,
        r: 72 * (1 + (pwr - 1) * 0.2),
        life: 2.3,
        maxLife: 2.3,
        dps: 190 * pwr * world.stats.dmgMult,
        tickTimer: 0,
      });
    }
    world.grid.applyImpulse(sx, sy, 320, 880);
    addShockwave(world, sx, sy, 210, '#ff4d8d', 0.48, 5);
    emitEvent(world, 'sfx', { kind: 'orbital' });
    if (!isEcho) addCallout(world, sx, sy - 50, 'ORBITAL LANCE!', '#ff4d8d', 1.2);
  }

  // Give the two offensive signatures a defensive use in dense crossfire.
  if (world.frame === 'spectre' || world.frame === 'helios') {
    const radius = 125;
    world.enemyBullets = world.enemyBullets.filter(b => Math.hypot(p.x - b.x, p.y - b.y) > radius);
    addShockwave(world, p.x, p.y, radius, world.colors.color, 0.26, 2);
  }

  if (countAugment(world.augments, 16) > 0) {
    for (let i = 0; i < 8; i++) {
      spawnPlayerBullet(world, p.x, p.y, p.aimAngle + (i / 8) * TAU, {
        speed: 740,
        dmg: Math.round(22 * world.stats.dmgMult * pwr),
        color: '#9cfbff',
        homing: true,
        bounces: 1,
      });
    }
  }
}

export function triggerSignatureSkill(world) {
  const p = world.player;
  if (world.phase !== 'combat' || p.skillCd > 0) return false;
  const perfect = detectPerfectTiming(world);
  p.skillCd = p.skillMaxCd;
  // Every frame can use its signature as an emergency dodge.
  p.invuln = Math.max(p.invuln, 0.5);
  const a = world.cosmos;
  if (a?.kind === 'planet' && !a.burst && !a.saved && Math.hypot(a.x-p.x,a.y-p.y)<175) {
    a.saved = true;
    a.hint = 'Planet saved · orbital guard online';
    world.history.legends |= 8;
    if (!world.daily && world.history.mission !== 1) {
      world.history.systems[world.sector-1] = 3;
      world.turret = {x:a.x,y:a.y,cooldown:0.5};
    }
    addShockwave(world,a.x,a.y,255,'#7affea',0.7,6);
    emitEvent(world,'discovery',{text:a.hint});
  }
  if (!enhancedSkill(world, fxHelpers(world))) performSkill(world, false);
  if (hasAugment(world.augments, 31)) world.pendingEcho = 0.4;

  if (perfect) {
    world.perfects++;
    world.slowmo = Math.max(world.slowmo, 0.75);
    world.hitstop = Math.max(world.hitstop, 0.08);
    p.flux = Math.min(p.maxFlux, p.flux + 35);
    p.skillCd *= 0.5;
    p.invuln = Math.max(p.invuln, 0.8);
    bumpCombo(world, 2);
    addScore(world, 600);
    addCallout(world, p.x, p.y - 64, 'PERFECT TIMING!', '#ffffff', 1.35);
    emitEvent(world, 'perfect', {});
    emitEvent(world, 'sfx', { kind: 'perfect' });
    if (world.perfects >= 10) world.codexUnlockedMask |= 1 << 17;
  }
  return true;
}

function performReflectorParry(world, cx, cy, radius, pwr = 1, homingGold = true, isAuto = false) {
  let parried = 0;
  for (let i = world.enemyBullets.length - 1; i >= 0; i--) {
    const b = world.enemyBullets[i];
    if (Math.hypot(b.x - cx, b.y - cy) <= radius) {
      world.enemyBullets.splice(i, 1);
      parried++;
      const target = findNearestEnemy(world, b.x, b.y);
      const ang = target ? Math.atan2(target.y - b.y, target.x - b.x) : Math.atan2(b.y - cy, b.x - cx);
      spawnPlayerBullet(world, b.x, b.y, ang, { speed: 940, dmg: Math.round(36 * world.stats.dmgMult * pwr), color: '#ffe67a', r: 7, pierce: 1, homing: homingGold });
      spawnParticles(world, b.x, b.y, 5, '#ffe67a', 60, 190, 0.35, 2.8);
    }
  }
  for (const e of [...world.enemies]) {
    if (Math.hypot(e.x - cx, e.y - cy) <= radius + e.r) {
      damageEnemy(world, e, Math.round(38 * world.stats.dmgMult * pwr), cx, cy, '#ffc845', false, false);
      if (!e.isBoss) e.stun = Math.max(e.stun || 0, isAuto ? 0.35 : 0.65);
    }
  }
  if (parried > 0) {
    world.parries += parried;
    if (world.parries >= 5) world.codexUnlockedMask |= 1 << 6;
    bumpCombo(world, parried);
    addScore(world, parried * 250);
    world.player.flux = Math.min(world.player.maxFlux, world.player.flux + parried * 7);
  }
  return parried;
}

// A reflecting core is unsafe from the warning until the shell expires.
// Mirrors remain valid targets because breaking them exposes SOL-ARCHON.
function shellActive(world, enemy) {
  return enemy.isBoss && enemy.sectorId === 5 &&
    (enemy.mech.reflectT > 0 || world.telegraphs.some(t => t.kind === 'shell'));
}

function selectTarget(world) {
  const p = world.player;
  let target = null;
  let best = Infinity;
  const protectedCore = world.boss && world.enemies.some(e => e.isPart && e.hp > 0);
  for (const e of world.enemies) {
    if (e.hp <= 0 || shellActive(world, e) || (e.isBoss && protectedCore)) continue;
    const distance = Math.hypot(e.x - p.x, e.y - p.y);
    if (distance > 1150) continue;
    // Finish the current target when distances are close. Nearby attackers
    // can still pull the lock off a shield segment or a healing echo.
    const priority = distance * (e === world.target ? 0.88 : 1) * (e.isPart ? 0.82 : 1);
    if (priority < best) {
      best = priority;
      target = e;
    }
  }
  return target;
}

function aimAtTarget(world, target, timeRatio) {
  const dx = target.x - world.player.x;
  const dy = target.y - world.player.y;
  // Lead strafing enemies briefly, accounting for Chrono slowing the target
  // much more than the player's shots. Don't predict a full orbit or charge.
  const speed = FRAME_BY_ID[world.frame].shotSpeed * (1 + countAugment(world.augments, 9) * 0.15);
  const lead = target.stun > 0 ? 0 : Math.min(0.38, Math.hypot(dx, dy) / speed * timeRatio);
  return Math.atan2(dy + (target.vy || 0) * lead, dx + (target.vx || 0) * lead);
}

function findNearestEnemy(world, x, y, maxDist = 2000, exclude = null, hitIds = null) {
  let best = null;
  let bestD = maxDist;
  for (const e of world.enemies) {
    if (e === exclude || e.hp <= 0 || hitIds?.has(e.id) || shellActive(world, e)) continue;
    const d = Math.hypot(e.x - x, e.y - y);
    if (d < bestD) {
      bestD = d;
      best = e;
    }
  }
  return best;
}

function spawnPlayerBullet(world, x, y, angle, opts = {}) {
  if (world.playerBullets.length > 340) return;
  const speed = (opts.speed || 840) * (1 + countAugment(world.augments, 9) * 0.15);
  const extraBounces = countAugment(world.augments, 4);
  const extraPierce = countAugment(world.augments, 11) + (world.stats.sets.includes('WEAPON') ? 1 : 0);
  const isCrit = !opts.noCrit && world.rng() < world.stats.critChance;
  const baseDmg = opts.dmg || 20;
  world.playerBullets.push({
    x,
    y,
    prevX: x,
    prevY: y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    r: opts.r || (isCrit ? 6.5 : 5),
    dmg: isCrit ? Math.round(baseDmg * world.stats.critMult) : baseDmg,
    crit: isCrit,
    color: isCrit ? '#ffe67a' : opts.color || world.colors.color,
    life: opts.life || 1.75,
    bounces: (opts.bounces || 0) + extraBounces,
    pierce: (opts.pierce || 0) + extraPierce,
    gravity: !!opts.gravity,
    homing: Boolean(opts.homing),
    refracted: Boolean(opts.refracted),
    hitIds: new Set(),
  });
}

function firePrimaryWeapon(world) {
  const p = world.player;
  const f = FRAME_BY_ID[world.frame] || EXO_FRAMES[0];
  const buffMult = p.warpBuff > 0 || world.history.tech ? 1.25 : 1.0;
  const chronoMult = world.dilation > 0.3 ? 1.12 : 1.0;
  p.fireCd = f.fireInterval / (world.stats.fireRateMult * buffMult * chronoMult);
  p.shotCounter++;
  world.primaryBursts++;

  const splitCount = countAugment(world.augments, 1);
  const dmg = Math.round(20 * world.stats.dmgMult);
  const perpX = -Math.sin(p.aimAngle);
  const perpY = Math.cos(p.aimAngle);
  const muzzleX = p.x + Math.cos(p.aimAngle) * 20;
  const muzzleY = p.y + Math.sin(p.aimAngle) * 20;
  const col = world.colors.color;

  spawnParticles(world, muzzleX, muzzleY, 2, col, 50, 170, 0.18, 2.2);
  world.grid.applyImpulse(muzzleX, muzzleY, 95, 85);

  if (fireVessel(world, fxHelpers(world), dmg)) {
    // Vessel batteries replace the chassis weapon, keeping all augment volleys below.
  } else if (world.frame === 'valkyrie') {
    const overdrive = p.shotCounter % 4 === 0;
    for (const side of [-8, 8]) {
      spawnPlayerBullet(world, muzzleX + perpX * side, muzzleY + perpY * side, p.aimAngle, {
        speed: f.shotSpeed,
        dmg: overdrive ? Math.round(dmg * 1.45) : dmg,
        color: overdrive ? '#ffffff' : col,
        pierce: overdrive ? 2 : 1,
        r: overdrive ? 6.5 : 4.8,
      });
    }
    emitEvent(world, 'sfx', { kind: 'rail', pitch: overdrive ? 1.18 : 1.0 });
  } else if (world.frame === 'aegis') {
    spawnPlayerBullet(world, muzzleX, muzzleY, p.aimAngle, { speed: f.shotSpeed, dmg: Math.round(dmg * 1.85), color: col, bounces: 3, r: 8 });
    emitEvent(world, 'sfx', { kind: 'chakram' });
  } else if (world.frame === 'spectre') {
    for (const spread of [-0.07, 0.07]) {
      spawnPlayerBullet(world, muzzleX, muzzleY, p.aimAngle + spread, { speed: f.shotSpeed, dmg: Math.round(dmg * 1.05), color: col, homing: true });
    }
    emitEvent(world, 'sfx', { kind: 'beam' });
  } else {
    spawnPlayerBullet(world, muzzleX, muzzleY, p.aimAngle, { speed: f.shotSpeed, dmg: Math.round(dmg * 1.8), color: col, r: 7, pierce: 1 });
    emitEvent(world, 'sfx', { kind: 'solar' });
  }

  if (splitCount > 0) {
    const fan = Math.min(3, splitCount);
    for (let i = 1; i <= fan; i++) {
      const off = 0.14 * i;
      spawnPlayerBullet(world, muzzleX, muzzleY, p.aimAngle - off, { speed: 840, dmg: Math.round(dmg * 0.72), color: '#ff6beb' });
      spawnPlayerBullet(world, muzzleX, muzzleY, p.aimAngle + off, { speed: 840, dmg: Math.round(dmg * 0.72), color: '#ff6beb' });
    }
  }

  const seekers = countAugment(world.augments, 7);
  if (seekers > 0 && p.shotCounter % 3 === 0) {
    for (const side of [-0.38, 0.38]) {
      spawnPlayerBullet(world, p.x, p.y, p.aimAngle + side, { speed: 680, dmg: Math.round(dmg * (0.85 + seekers * 0.25)), color: '#ffb838', homing: true, r: 5.5 });
    }
  }

  // Evolution: Prism Storm — every 5th burst refracts a 7-beam rainbow fan from the frame.
  if (hasAugment(world.augments, 25) && world.primaryBursts % 5 === 0) {
    for (let k = 0; k < 7; k++) {
      spawnPlayerBullet(world, muzzleX, muzzleY, p.aimAngle + (k - 3) * 0.13, {
        speed: 980,
        dmg: Math.round(dmg * 0.95),
        color: RAINBOW_BEAMS[k],
        pierce: 1,
        refracted: true,
        r: 5.5,
      });
    }
    emitEvent(world, 'sfx', { kind: 'prism' });
  }
}

function addScore(world, basePoints) {
  const mult = Math.min(32, world.combo) * world.stats.scoreMult;
  world.score = Math.min(MAX_SCORE, world.score + Math.round(basePoints * mult));
  if (world.mode === 'blitz' && world.score >= 50_000) world.codexUnlockedMask |= 1 << 11;
}

function updateTier(world) {
  const next = overclockTier(world.combo);
  if (next > world.tier) {
    world.tier = next;
    if (next >= 1) {
      const t = OVERCLOCK_TIERS[next];
      if (!world.cosmos) announce(world, `×${world.combo} ${t.name}`, next >= 3 ? 'Spacetime is bending to your will' : 'Keep the streak alive', t.color, 1.5);
      world.hitstop = Math.max(world.hitstop, next >= 3 ? 0.08 : 0.04);
      world.grid.applyImpulse(world.player.x, world.player.y, 320, 520);
      addShockwave(world, world.player.x, world.player.y, 240, t.color, 0.45, 4);
      emitEvent(world, 'tier_up', { tier: next });
      emitEvent(world, 'sfx', { kind: 'tier_up', pitch: 1 + next * 0.08 });
    }
  } else if (next < world.tier) {
    if (world.tier >= 2) {
      addCallout(world, world.player.x, world.player.y - 52, 'STREAK LOST', '#ff4d6d', 1.15);
      emitEvent(world, 'sfx', { kind: 'streak_lost' });
    }
    world.tier = next;
  }
}

function bumpCombo(world, amount = 1) {
  world.combo = Math.min(MAX_COMBO, world.combo + amount);
  world.comboTimer = world.stats.comboGrace;
  if (world.combo > world.comboBest) world.comboBest = world.combo;
  if (world.combo >= 25) world.codexUnlockedMask |= 1 << 9;
  updateTier(world);
}

function chainLightning(world, origin, rawDmg) {
  const storm = hasAugment(world.augments, 24);
  const chainLv = countAugment(world.augments, 0);
  if (!storm && chainLv <= 0) return;
  let jumps = storm ? 3 : Math.min(3, 1 + chainLv);
  const ratio = storm ? 0.8 : 0.55;
  let prev = origin;
  const visited = new Set([origin]);
  while (jumps-- > 0) {
    let next = null;
    let bestD = storm ? 300 : 240;
    for (const cand of world.enemies) {
      if (cand.hp <= 0 || visited.has(cand)) continue;
      const d = Math.hypot(cand.x - prev.x, cand.y - prev.y);
      if (d < bestD) {
        bestD = d;
        next = cand;
      }
    }
    if (!next) break;
    visited.add(next);
    world.lightnings.push({ x1: prev.x, y1: prev.y, x2: next.x, y2: next.y, color: storm ? '#ffffff' : '#38f8ff', life: 0.16, maxLife: 0.16 });
    damageEnemy(world, next, Math.max(4, Math.round(rawDmg * ratio)), next.x, next.y, '#7cfbff', false, false);
    prev = next;
  }
}

function damageEnemy(world, enemy, rawDmg, hitX, hitY, color = '#38f8ff', allowChain = true, crit = false) {
  if (!enemy || enemy.hp <= 0) return;
  let dmg = rawDmg;

  if (enemy.shielded && !enemy.isBoss) {
    const incomingAngle = Math.atan2(hitY - enemy.y, hitX - enemy.x);
    const diff = Math.abs(Math.atan2(Math.sin(incomingAngle - enemy.facing), Math.cos(incomingAngle - enemy.facing)));
    if (diff < 1.05) {
      dmg = Math.max(2, Math.round(dmg * 0.38));
      spawnParticles(world, hitX, hitY, 3, '#6bb5ff', 40, 140, 0.25, 2.2);
    }
  }
  // The first lance burns out the Colossus's outer plating.
  if (enemy.type === 'colossus' && enemy.armored) dmg = Math.max(1, Math.round(dmg * 0.24));
  if (enemy.affix === 'armored' && !crit) dmg = Math.max(1, Math.round(dmg * 0.6));

  const execCount = countAugment(world.augments, 18);
  if (execCount > 0 && (enemy.isBoss || enemy.hp / enemy.maxHp < 0.4)) dmg = Math.round(dmg * (1 + 0.35 * execCount));

  if (enemy.isBoss) {
    const mult = bossDamageMultiplier(world, enemy);
    dmg = Math.round(dmg * mult);
    if (mult < 0.5 && world.rng() < 0.12) spawnParticles(world, hitX, hitY, 3, '#9cfbff', 30, 120, 0.25, 2);
  }
  if (dmg <= 0) return;

  enemy.hp -= dmg;
  addDamageNumber(world, enemy, dmg, crit, enemy.x, enemy.y);
  spawnParticles(world, hitX, hitY, 3, color, 50, 190, 0.28, 2.6);

  if (allowChain) chainLightning(world, enemy, rawDmg);

  if (enemy.isBoss && enemy.hp > 0) {
    const ratio = enemy.hp / enemy.maxHp;
    const targetPhase = enemy.maxPhase === 3 ? (ratio < 0.34 ? 3 : ratio < 0.67 ? 2 : 1) : ratio < 0.5 ? 2 : 1;
    if (targetPhase > enemy.phase) {
      enemy.phase = targetPhase;
      addShockwave(world, enemy.x, enemy.y, 340, enemy.color, 0.55, 6);
      world.grid.applyImpulse(enemy.x, enemy.y, 380, 920);
      world.shake = Math.max(world.shake, 11);
      world.hitstop = Math.max(world.hitstop, 0.16);
      announce(world, `PHASE ${enemy.phase} OVERDRIVE`, enemy.name, enemy.color, 1.6);
      if (!enemy.origin) onBossPhaseChange(world, enemy, fxHelpers(world));
      emitEvent(world, 'sfx', { kind: 'orbital' });
    }
  }

  if (enemy.hp <= 0) onEnemyDestroyed(world, enemy);
}

function onEnemyDestroyed(world, enemy) {
  frontierKill(world, enemy);
  world.kills++;
  bumpCombo(world, enemy.isBoss ? 5 : enemy.elite ? 2 : 1);
  addScore(world, enemy.isBoss ? 4500 * enemy.sectorId : enemy.score);

  if (world.stats.sets.includes('SKILL')) world.player.skillCd = Math.max(0, world.player.skillCd - 0.25);

  const vamp = countAugment(world.augments, 6);
  if (vamp > 0) {
    world.player.shield = Math.min(world.player.maxShield, world.player.shield + 3 * vamp);
    if (enemy.isBoss) world.player.hull = Math.min(world.player.maxHull, world.player.hull + 35 * vamp);
  }

  if (enemy.type === 'splitter') {
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * TAU + world.rng();
      world.enemies.push({
        id: Math.floor(world.rng() * 1e9),
        type: 'mini_shard',
        x: enemy.x + Math.cos(a) * 18,
        y: enemy.y + Math.sin(a) * 18,
        vx: Math.cos(a) * 180,
        vy: Math.sin(a) * 180,
        r: 11,
        hp: 20,
        maxHp: 20,
        speed: 285,
        color: '#4df2d0',
        score: 70,
        shards: 1,
        facing: a,
        fireCd: 1.4,
        stateTimer: 0,
        charging: false,
        telegraph: 0,
        shielded: false,
        chronoResist: 0,
        stun: 0,
      });
    }
  }

  if (enemy.affix === 'volatile') {
    for (let k = 0; k < 10; k++) spawnEnemyBullet(world, enemy.x, enemy.y, (k / 10) * TAU, 250, '#ffc845', 6, 14);
    addShockwave(world, enemy.x, enemy.y, 140, '#ffc845', 0.35, 4);
  }

  const anomalyShard = world.anomaly === 2 ? 2 : 1;
  const rawDrop = enemy.isBoss
    ? 14 + enemy.sectorId * 4
    : enemy.type === 'mini_shard' && !enemy.golden
      ? 0
      : (enemy.shards || 3) * 0.12;
  const expected = rawDrop * anomalyShard * routeShardBonus(world) * world.stats.shardMult;
  const totalShards = Math.floor(expected) + (world.rng() < expected - Math.floor(expected) ? 1 : 0);
  if (totalShards > 0) {
    const dropOrbs = enemy.isBoss ? 10 : Math.min(3, totalShards);
    const baseOrb = Math.floor(totalShards / dropOrbs);
    const remOrbs = totalShards % dropOrbs;
    for (let i = 0; i < dropOrbs; i++) {
      const val = baseOrb + (i < remOrbs ? 1 : 0);
      if (val <= 0) continue;
      const ang = world.rng() * TAU;
      const spd = 60 + world.rng() * 150;
      world.shards.push({ x: enemy.x, y: enemy.y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, val, life: 16 });
    }
  }

  world.xp += enemy.isBoss ? 180 : enemy.elite ? 45 : 18;
  while (world.xp >= world.nextXp) {
    world.xp -= world.nextXp;
    world.level++;
    world.nextXp = 120 + (world.level - 1) * 60;
    world.player.shield = Math.min(world.player.maxShield, world.player.shield + 15);
    addCallout(world, world.player.x, world.player.y - 44, `LEVEL ${world.level}!`, '#5eff9c', 1.15);
    if (world.mode === 'blitz' && world.augments.length < 48) {
      const choices = rollDraft(world, 0);
      if (choices.length > 0) {
        applyAugmentToWorld(world, choices[0]);
        addCallout(world, world.player.x, world.player.y - 68, `+ ${AUGMENTS[choices[0]].name}`, AUGMENTS[choices[0]].color, 1.1);
      }
    }
  }

  if (enemy.isBoss) {
    world.bossesDefeated++;
    world.boss = null;
    world.spawnQueue.length = 0;
    world.telegraphs.length = 0;
    clearBossParts(world, enemy);
    if (enemy.sectorId >= 1 && enemy.sectorId <= 4) world.codexUnlockedMask |= 1 << enemy.sectorId;
    world.grid.applyImpulse(enemy.x, enemy.y, 520, 1450);
    addShockwave(world, enemy.x, enemy.y, 440, enemy.color, 0.78, 7);
    spawnParticles(world, enemy.x, enemy.y, 56, enemy.color, 90, 420, 0.9, 4.6);
    world.shake = Math.max(world.shake, 18);
    world.flash = 0.55;
    world.hitstop = Math.max(world.hitstop, 0.32);
    world.slowmo = Math.max(world.slowmo, 1.1);
    announce(world, `${enemy.name} DESTROYED`, `+${(4500 * enemy.sectorId).toLocaleString('en')} base points`, enemy.color, 2.4);
    emitEvent(world, 'boss_defeat', { sector: enemy.sectorId, wave: world.wave });
    emitEvent(world, 'sfx', { kind: 'boss_explode' });
  } else if (enemy.elite) {
    world.elitesSlain++;
    world.hitstop = Math.max(world.hitstop, 0.07);
    world.grid.applyImpulse(enemy.x, enemy.y, 240, 620);
    addShockwave(world, enemy.x, enemy.y, enemy.r * 5, '#ffc845', 0.42, 4);
    spawnParticles(world, enemy.x, enemy.y, 26, '#ffc845', 80, 330, 0.62, 3.8);
    addCallout(world, enemy.x, enemy.y - 30, 'ELITE DOWN', '#ffc845', 1.1);
    world.shake = Math.max(world.shake, 6);
    emitEvent(world, 'sfx', { kind: 'explode', pitch: 0.7 });
  } else {
    world.grid.applyImpulse(enemy.x, enemy.y, 175, 360);
    addShockwave(world, enemy.x, enemy.y, enemy.r * 3.4, enemy.color, 0.3, 2.5);
    spawnParticles(world, enemy.x, enemy.y, 14, enemy.color, 70, 290, 0.52, 3.3);
    world.shake = Math.max(world.shake, 3.5);
    if (world.time - world.lastKillStop > 0.25) {
      world.hitstop = Math.max(world.hitstop, 0.025);
      world.lastKillStop = world.time;
    }
    emitEvent(world, 'sfx', { kind: 'explode', pitch: 0.9 + world.rng() * 0.25 });
  }
}

function hurtPlayer(world, amount, srcX, srcY, { frost = false } = {}) {
  const p = world.player;
  if (p.invuln > 0 || world.phase !== 'combat') return;

  if (world.barrier) {
    world.barrier = false;
    p.invuln = 0.6;
    addShockwave(world, p.x, p.y, 120, '#5eff9c', 0.35, 4);
    addCallout(world, p.x, p.y - 40, 'BULWARK!', '#5eff9c', 1.1);
    emitEvent(world, 'sfx', { kind: 'shield_hit' });
    return;
  }

  p.invuln = 0.62;
  p.shieldDelay = countAugment(world.augments, 17) > 0 ? 3.0 : 4.5;
  if (frost) p.frost = 1.6;
  world.combo = Math.max(1, Math.floor(world.combo * 0.5));
  updateTier(world);
  world.shake = Math.max(world.shake, 10);

  let rem = amount;
  if (p.shield > 0) {
    const absorbed = Math.min(p.shield, rem);
    p.shield -= absorbed;
    rem -= absorbed;
    addShockwave(world, p.x, p.y, 68, world.colors.color, 0.28, 3.5);
    emitEvent(world, 'sfx', { kind: 'shield_hit' });
    if (p.shield <= 0 && countAugment(world.augments, 19) > 0) {
      performReflectorParry(world, p.x, p.y, 190, 0.7);
      addCallout(world, p.x, p.y - 38, 'EMP AEGIS!', '#ffe67a');
    }
  }

  if (rem > 0) {
    p.hull = Math.max(0, p.hull - rem);
    spawnParticles(world, p.x, p.y, 18, '#ff4d6d', 80, 260, 0.45, 3.2);
    world.grid.applyImpulse(p.x, p.y, 220, 560);
    world.flash = Math.max(world.flash, 0.18);
    emitEvent(world, 'sfx', { kind: 'hit' });
    if (srcX !== undefined && srcY !== undefined) {
      const ang = Math.atan2(p.y - srcY, p.x - srcX);
      p.vx += Math.cos(ang) * 180;
      p.vy += Math.sin(ang) * 180;
    }
  }

  if (p.hull <= 0 && world.phoenixReady) {
    world.phoenixReady = false;
    p.hull = Math.round(p.maxHull * 0.5);
    p.invuln = 1.5;
    performReflectorParry(world, p.x, p.y, 260, 1);
    addShockwave(world, p.x, p.y, 300, '#5eff9c', 0.6, 6);
    announce(world, 'NANITE PHOENIX', 'Hull reconstituted — once per wave', '#5eff9c', 1.8);
    world.slowmo = Math.max(world.slowmo, 0.8);
    emitEvent(world, 'sfx', { kind: 'evolve' });
    return;
  }

  if (p.hull <= 0) {
    world.phase = 'defeat';
    world.chronoActive = false;
    world.dilation = 0;
    spawnParticles(world, p.x, p.y, 48, world.colors.color, 90, 380, 0.85, 4.2);
    addShockwave(world, p.x, p.y, 340, '#ff4d6d', 0.7, 6);
    emitEvent(world, 'run_defeat', { wave: world.wave, score: world.score });
    emitEvent(world, 'sfx', { kind: 'boss_explode' });
  }
}

export function applyAugmentToWorld(world, augmentId) {
  if (!Number.isInteger(augmentId) || augmentId < 0 || augmentId >= AUGMENTS.length) return false;
  const setsBefore = world.stats.sets.length;
  if (world.augments.length >= 48) return false;
  world.augments.push(augmentId);
  updatePowers(world);
  if (world.augments.length >= 6) world.codexUnlockedMask |= 1 << 14;
  if (augmentId >= 24) {
    world.evolutionsFormed++;
    world.codexUnlockedMask |= 1 << 15;
  }
  refreshPlayerStats(world);
  if (augmentId === 13) world.player.hull = Math.min(world.player.maxHull, world.player.hull + 40);

  if (world.stats.sets.length > setsBefore) {
    const newest = world.stats.sets[world.stats.sets.length - 1];
    emitEvent(world, 'set_bonus', { tag: newest });
  }
  if (world.stats.sets.length >= 3) world.codexUnlockedMask |= 1 << 19;
  return true;
}

export function refreshPlayerStats(world) {
  const prevMaxHull = world.player.maxHull;
  const prevMaxShield = world.player.maxShield;
  const prevMaxFlux = world.player.maxFlux;

  world.stats = tuneStats(computeDerivedStats(world.frame, world.foundry, world.augments, world.mods), world.history, world.mode);
  world.player.maxHull = world.stats.maxHull;
  world.player.maxShield = world.stats.maxShield;
  world.player.maxFlux = world.stats.maxFlux;
  world.player.skillMaxCd = world.stats.skillCooldown;
  world.player.skillCd = Math.min(world.player.skillCd, world.player.skillMaxCd);
  world.player.hull = Math.min(world.player.maxHull, world.player.hull + Math.max(0, world.player.maxHull - prevMaxHull));
  world.player.shield = Math.min(world.player.maxShield, world.player.shield + Math.max(0, world.player.maxShield - prevMaxShield));
  world.player.flux = Math.min(world.player.maxFlux, world.player.flux + Math.max(0, world.player.maxFlux - prevMaxFlux));
}

function startNextWave(world, node = NODE.STANDARD, mod = 0) {
  world.draftTier = 0;
  setupWave(world, world.wave + 1, node, mod);
}

function proceedToRoute(world) {
  const next = world.wave + 1;
  if (isBossWave(world, next)) {
    world.routes = [];
    world.lastRouteNode = NODE.STANDARD;
    startNextWave(world, NODE.STANDARD, 0);
    return;
  }
  world.phase = 'route';
  world.routes = generateRoutes(world);
  emitEvent(world, 'route_ready', { wave: next });
}

export function chooseAugmentAndAdvance(world, augmentId) {
  if (world.phase !== 'augment' || !world.choices.includes(augmentId)) return false;
  applyAugmentToWorld(world, augmentId);
  world.choices = [];
  if (augmentId >= 24) {
    announce(world, `EVOLUTION · ${AUGMENTS[augmentId].name.toUpperCase()}`, AUGMENTS[augmentId].desc, AUGMENTS[augmentId].color, 2.4);
    emitEvent(world, 'evolution', { choice: augmentId });
    emitEvent(world, 'sfx', { kind: 'evolve' });
  } else {
    emitEvent(world, 'augment_picked', { choice: augmentId });
    emitEvent(world, 'sfx', { kind: 'augment' });
  }
  proceedToRoute(world);
  return true;
}

export function chooseRoute(world, index) {
  if (world.phase !== 'route') return false;
  const code = world.routes[index];
  if (code === undefined) return false;
  const { node, mod } = decodeRoute(code);
  world.routes = [];
  world.lastRouteNode = node;
  emitEvent(world, 'route_picked', { node, wave: world.wave + 1 });
  emitEvent(world, 'sfx', { kind: 'route' });
  if (node === NODE.BAZAAR) {
    world.phase = 'shop';
    world.shop = generateShop(world);
    emitEvent(world, 'shop_ready', {});
    return true;
  }
  if (node === NODE.REPAIR) {
    world.player.hull = Math.min(world.player.maxHull, world.player.hull + Math.round(world.player.maxHull * 0.6));
    world.player.shield = world.player.maxShield;
    world.rerolls = Math.min(9, world.rerolls + 1);
  }
  startNextWave(world, node, mod);
  return true;
}

export function canUseShopOffer(world, offer) {
  if (world.phase !== 'shop' || !offer || offer.sold) return false;
  switch (offer.kind) {
    case 'repair': return world.player.hull < world.player.maxHull;
    case 'augment': return world.augments.length < 48;
    case 'reroll': return world.rerolls < 9;
    case 'banish': return world.banishes < 9;
    default: return false;
  }
}

// Applies a Bazaar purchase. Currency is handled by the caller (shards span the run and the bank).
export function applyShopPurchase(world, index) {
  const offer = world.shop[index];
  if (!canUseShopOffer(world, offer)) return false;
  offer.sold = true;
  if (offer.kind === 'augment') applyAugmentToWorld(world, offer.id);
  else if (offer.kind === 'repair') world.player.hull = Math.min(world.player.maxHull, world.player.hull + Math.round(world.player.maxHull * 0.5));
  else if (offer.kind === 'reroll') world.rerolls = Math.min(9, world.rerolls + 1);
  else if (offer.kind === 'banish') world.banishes = Math.min(9, world.banishes + 1);
  emitEvent(world, 'sfx', { kind: 'buy' });
  return true;
}

export function leaveShop(world) {
  if (world.phase !== 'shop') return false;
  world.shop = [];
  startNextWave(world, NODE.STANDARD, 0);
  return true;
}

export function stepWorld(world, dt, input = {}) {
  if (!world) return;
  if (world.phase !== 'combat') {
    world.grid.step(dt);
    decayVisuals(world, dt);
    return;
  }

  // Hitstop (near-freeze) and Perfect-Timing slow-motion both run on real time.
  let scale = 1;
  if (world.hitstop > 0) {
    world.hitstop = Math.max(0, world.hitstop - dt);
    scale = 0.06;
  }
  if (world.slowmo > 0) world.slowmo = Math.max(0, world.slowmo - dt);
  world.slowFx += ((world.slowmo > 0 ? 1 : 0) - world.slowFx) * Math.min(1, dt * 9);
  const simDt = dt * scale;

  world.time += simDt;
  world.waveTime += simDt;
  if (world.shake > 0) world.shake = Math.max(0, world.shake - dt * 28);
  if (world.flash > 0) world.flash = Math.max(0, world.flash - dt * 1.8);

  if (world.mode === 'blitz') {
    world.timeLeftMs = Math.max(0, world.timeLeftMs - dt * 1000);
    if (world.timeLeftMs <= 0) {
      world.phase = 'victory';
      world.chronoActive = false;
      world.dilation = 0;
      emitEvent(world, 'run_victory', { wave: world.wave, score: world.score });
      return;
    }
  }

  const p = world.player;
  const temporal = world.anomaly === 4;

  const wantChrono = Boolean(input.chrono) && p.flux > (world.chronoActive ? 1.5 : 16);
  if (wantChrono && !world.chronoActive) {
    world.chronoActive = true;
    addShockwave(world, p.x, p.y, 260, '#38f8ff', 0.35, 3);
    emitEvent(world, 'sfx', { kind: 'chrono_on' });
  } else if (!wantChrono && world.chronoActive) {
    world.chronoActive = false;
    emitEvent(world, 'sfx', { kind: 'chrono_off' });
    const novaLv = countAugment(world.augments, 5);
    if (novaLv > 0) {
      performReflectorParry(world, p.x, p.y, 210, 0.85 * novaLv);
      addShockwave(world, p.x, p.y, 220, '#9cfbff', 0.4, 4.5);
      addCallout(world, p.x, p.y - 38, 'CHRONO SUPERNOVA!', '#9cfbff');
    }
    if (hasAugment(world.augments, 28)) {
      for (const e of world.enemies) {
        if (Math.hypot(e.x - p.x, e.y - p.y) <= 280 + e.r) e.stun = Math.max(e.stun || 0, e.isBoss ? 0.5 : 1.5);
      }
      addShockwave(world, p.x, p.y, 280, '#ffffff', 0.5, 5);
      addCallout(world, p.x, p.y - 58, 'CHRONOSHIFT FREEZE!', '#ffffff', 1.1);
    }
  }

  if (world.chronoActive) {
    p.flux = Math.max(0, p.flux - simDt * world.stats.chronoDrain * (temporal ? 0.5 : 1));
    if (p.flux <= 0.5) world.chronoActive = false;
  } else {
    p.flux = Math.min(p.maxFlux, p.flux + simDt * 13.5 * world.stats.fluxRegenMult * (temporal ? 3 : 1));
  }

  world.dilation += ((world.chronoActive ? 1 : 0) - world.dilation) * Math.min(1, dt * 12);
  const playerDt = simDt * (1 - world.dilation * 0.06) * (1 - world.slowFx * 0.25);
  const worldDt = simDt * (1 - world.dilation * world.stats.chronoSlow) * (1 - world.slowFx * 0.62);

  if (world.combo > 1) {
    world.comboTimer -= worldDt;
    if (world.comboTimer <= 0) {
      world.combo = Math.max(1, world.combo - 1);
      world.comboTimer = 1.4;
      updateTier(world);
    }
  }

  // Movement, aim and status effects
  let mx = Number(input.moveX) || 0;
  let my = Number(input.moveY) || 0;
  const mLen = Math.hypot(mx, my);
  if (mLen > 1) {
    mx /= mLen;
    my /= mLen;
  }
  if (p.frost > 0) p.frost = Math.max(0, p.frost - playerDt);
  const maxSpd = world.stats.speed * (p.warpBuff > 0 ? 1.32 : 1.0) * (p.frost > 0 ? 0.6 : 1);
  const response = Math.min(1, 16 * playerDt);
  p.vx += (mx * maxSpd - p.vx) * response;
  p.vy += (my * maxSpd - p.vy) * response;
  p.x += p.vx * playerDt;
  p.y += p.vy * playerDt;

  const pDist = Math.hypot(p.x, p.y);
  if (pDist > ARENA_RADIUS - 22) {
    const nx = p.x / pDist;
    const ny = p.y / pDist;
    p.x = nx * (ARENA_RADIUS - 22);
    p.y = ny * (ARENA_RADIUS - 22);
    const dot = p.vx * nx + p.vy * ny;
    if (dot > 0) {
      p.vx -= dot * nx * 1.2;
      p.vy -= dot * ny * 1.2;
    }
  }

  p.moveAngle = mLen > 0.2 ? Math.atan2(my, mx) : null;
  const gaze = input.look || input.chrono ? watchAngle(world) : undefined;
  const manualAim = Number.isFinite(input.aimAngle) || gaze !== undefined;
  world.target = manualAim ? null : selectTarget(world);
  if (manualAim) p.aimAngle = gaze ?? input.aimAngle;
  else if (world.target) p.aimAngle = aimAtTarget(world, world.target, worldDt / (playerDt || 1));
  else if (p.moveAngle !== null) p.aimAngle = p.moveAngle;

  if (p.invuln > 0) p.invuln = Math.max(0, p.invuln - playerDt);
  if (p.warpBuff > 0) p.warpBuff = Math.max(0, p.warpBuff - playerDt);
  if (p.warpGateCd > 0) p.warpGateCd = Math.max(0, p.warpGateCd - playerDt);
  if (p.skillCd > 0) p.skillCd = Math.max(0, p.skillCd - playerDt);
  if (p.fireCd > 0) p.fireCd = Math.max(0, p.fireCd - playerDt);

  if (Math.hypot(p.vx, p.vy) > 95 && world.rng() < 0.6 && world.particles.length < 340) {
    world.particles.push({
      x: p.x - Math.cos(p.aimAngle) * 18 + (world.rng() - 0.5) * 8,
      y: p.y - Math.sin(p.aimAngle) * 18 + (world.rng() - 0.5) * 8,
      vx: -Math.cos(p.aimAngle) * 90 + (world.rng() - 0.5) * 40,
      vy: -Math.sin(p.aimAngle) * 90 + (world.rng() - 0.5) * 40,
      color: world.colors.trail,
      life: 0.26,
      maxLife: 0.26,
      size: 2.3,
      shard: false,
      rot: 0,
      vrot: 4,
    });
  }

  if (p.shieldDelay > 0) p.shieldDelay = Math.max(0, p.shieldDelay - playerDt);
  else if (p.shield < p.maxShield) p.shield = Math.min(p.maxShield, p.shield + playerDt * world.stats.shieldRegen);

  if ((world.dilation > 0.35 || world.slowFx > 0.4) && Math.hypot(p.vx, p.vy) > 60) {
    if (world.rng() < 0.45) {
      p.afterimages.push({ x: p.x, y: p.y, angle: p.aimAngle, life: 0.28, maxLife: 0.28, color: world.colors.color });
    }
    const wakeLv = countAugment(world.augments, 8);
    if (wakeLv > 0 && world.rng() < 0.35) {
      spawnPlayerBullet(world, p.x, p.y, p.aimAngle + Math.PI, { speed: 40, dmg: Math.round(14 * world.stats.dmgMult * wakeLv), color: '#4df2d0', life: 0.75, r: 9, noCrit: true });
    }
  }
  for (let i = p.afterimages.length - 1; i >= 0; i--) {
    p.afterimages[i].life -= dt;
    if (p.afterimages[i].life <= 0) p.afterimages.splice(i, 1);
  }

  const eternal = hasAugment(world.augments, 29);
  if (eternal || countAugment(world.augments, 10) > 0) {
    p.autoParryCd -= playerDt;
    if (p.autoParryCd <= 0) {
      p.autoParryCd = eternal ? 2.5 : 5.4;
      const r = eternal ? 280 : 140;
      performReflectorParry(world, p.x, p.y, r, eternal ? 0.9 : 0.65, eternal, true);
      addShockwave(world, p.x, p.y, r, '#ffc845', 0.3, eternal ? 3.5 : 2.5);
    }
  }

  if (input.skill) triggerSignatureSkill(world);
  if (world.pendingEcho > 0) {
    world.pendingEcho -= simDt;
    if (world.pendingEcho <= 0) {
      performSkill(world, true);
      addCallout(world, p.x, p.y - 46, 'TWIN PARADOX!', '#ffe67a', 1.05);
    }
  }
  if ((input.fire || (input.autoFire && (world.target || manualAim))) && p.fireCd <= 0) firePrimaryWeapon(world);

  stepFramePassives(world, playerDt);

  // Warp gates & prisms
  if (p.warpGateCd <= 0) {
    for (const g of world.gates) {
      if (Math.hypot(p.x - g.x, p.y - g.y) <= g.r + 14) {
        const dest = world.gates[g.pair];
        p.x = dest.x + (dest.x < 0 ? 54 : -54);
        p.y = dest.y;
        p.warpGateCd = 2.4;
        p.warpBuff = 2.0;
        p.invuln = Math.max(p.invuln, 0.45);
        addShockwave(world, g.x, g.y, 120, g.color, 0.3, 3);
        addShockwave(world, dest.x, dest.y, 150, dest.color, 0.35, 4);
        world.grid.applyImpulse(dest.x, dest.y, 240, 620);
        addCallout(world, p.x, p.y - 36, 'WARP OVERDRIVE!', '#38f8ff');
        emitEvent(world, 'sfx', { kind: 'blink' });
        break;
      }
    }
  }
  for (const pr of world.prisms) {
    pr.angle += worldDt * 0.24 * (pr.dir || 1);
    pr.spin += worldDt * 1.6;
    pr.x = Math.cos(pr.angle) * pr.orbitR;
    pr.y = Math.sin(pr.angle) * pr.orbitR;
    if (pr.charge > 0) pr.charge = Math.max(0, pr.charge - dt * 1.8);
  }

  for (const c of world.cores) {
    c.pulse += dt * 4.5;
    c.x += c.vx * worldDt;
    c.y += c.vy * worldDt;
    if (Math.hypot(c.x, c.y) > ARENA_RADIUS - 120) {
      c.vx *= -1;
      c.vy *= -1;
    }
  }

  const fx = fxHelpers(world);
  if (world.sky) stepCosmos(world, simDt, worldDt, fx);
  if (world.war) stepWar(world,worldDt,fx);
  stepFrontier(world,playerDt,fx);
  if (world.phase === 'defeat') return;
  stepAnomaly(world, worldDt);
  stepTelegraphsAndWells(world, worldDt, playerDt);
  stepAbilities(world, playerDt, worldDt);
  stepPlayerBullets(world, playerDt);

  if (world.spawnQueue.length > 0) {
    world.spawnTimer -= worldDt;
    while (world.spawnQueue.length > 0 && world.spawnTimer <= 0) {
      const next = world.spawnQueue.shift();
      spawnEnemy(world, next);
      world.spawnTimer += next.delay || 0.5;
    }
  }

  // Bosses and parts follow scripted paths. Measure their velocity for the
  // next burst, ignoring spawn/teleport discontinuities.
  if (world.boss) {
    for (const e of world.enemies) {
      if (!e.isBoss && !e.isPart) continue;
      e.prevX = e.x;
      e.prevY = e.y;
    }
    if (world.boss.origin) stepOrigin(world,world.boss,worldDt,fx);
    else stepBossMechanics(world, world.boss, worldDt, fx);
  }
  stepEnemies(world, worldDt);
  if (world.boss && worldDt > 0) {
    for (const e of world.enemies) {
      if ((!e.isBoss && !e.isPart) || e.prevX === undefined) continue;
      const vx = (e.x - e.prevX) / worldDt;
      const vy = (e.y - e.prevY) / worldDt;
      const jump = Math.hypot(vx, vy) > 500;
      e.vx = jump ? 0 : vx;
      e.vy = jump ? 0 : vy;
    }
  }
  stepEnemyBullets(world, worldDt);

  for (let i = world.shards.length - 1; i >= 0; i--) {
    const s = world.shards[i];
    s.life -= dt;
    if (s.life <= 0) {
      world.shards.splice(i, 1);
      continue;
    }
    s.vx *= Math.exp(-3.5 * dt);
    s.vy *= Math.exp(-3.5 * dt);
    const dx = p.x - s.x;
    const dy = p.y - s.y;
    const d = Math.hypot(dx, dy);
    if (d < world.stats.magnetRadius && d > 0.1) {
      const pull = 680 * (1 - d / world.stats.magnetRadius) + 220;
      s.vx += (dx / d) * pull * dt * 6;
      s.vy += (dy / d) * pull * dt * 6;
    }
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    if (d < 28) {
      world.shardsEarned += s.val;
      addScore(world, s.val * 15);
      emitEvent(world, 'sfx', { kind: 'shard', pitch: 0.92 + Math.min(0.65, world.combo * 0.03) });
      world.shards.splice(i, 1);
    }
  }

  decayVisuals(world, dt);
  world.grid.step(dt);

  if (world.phase === 'combat' && world.spawnQueue.length === 0 && world.enemies.length === 0) onWaveCleared(world);
}

function decayVisuals(world, dt) {
  for (let i = world.particles.length - 1; i >= 0; i--) {
    const pt = world.particles[i];
    pt.life -= dt;
    if (pt.life <= 0) {
      world.particles.splice(i, 1);
      continue;
    }
    pt.vx *= Math.exp(-2.8 * dt);
    pt.vy *= Math.exp(-2.8 * dt);
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.rot += pt.vrot * dt;
  }
  for (let i = world.shockwaves.length - 1; i >= 0; i--) {
    const sw = world.shockwaves[i];
    sw.t += dt;
    if (sw.t >= sw.dur) {
      world.shockwaves.splice(i, 1);
      continue;
    }
    sw.r = 10 + (sw.maxR - 10) * (1 - Math.pow(1 - sw.t / sw.dur, 2.4));
  }
  for (let i = world.lightnings.length - 1; i >= 0; i--) {
    world.lightnings[i].life -= dt;
    if (world.lightnings[i].life <= 0) world.lightnings.splice(i, 1);
  }
  for (let i = world.callouts.length - 1; i >= 0; i--) {
    const c = world.callouts[i];
    c.life -= dt;
    c.y += c.vy * dt;
    if (c.life <= 0) world.callouts.splice(i, 1);
  }
  for (let i = world.dmgNumbers.length - 1; i >= 0; i--) {
    const n = world.dmgNumbers[i];
    n.life -= dt;
    if (n.life <= 0) world.dmgNumbers.splice(i, 1);
  }
  if (world.announce) {
    world.announce.life -= dt;
    if (world.announce.life <= 0) world.announce = null;
  }
}

function stepAnomaly(world, dt) {
  if (world.anomaly === 0) {
    world.anomalyT -= dt;
    if (world.anomalyT <= 0 && world.wells.length < 3) {
      world.anomalyT = 4.2;
      const a = world.rng() * TAU;
      const r = 150 + world.rng() * 420;
      const wx = Math.cos(a) * r;
      const wy = Math.sin(a) * r;
      addTelegraph(world, wx, wy, 120, 0.9, '#9b59ff', 'well', () => {
        world.wells.push({ x: wx, y: wy, r: 260, life: 3.4, maxLife: 3.4, strength: 150, hostile: true, affectsAll: true });
      });
    }
  } else if (world.anomaly === 5) {
    world.anomalyT -= dt;
    if (world.anomalyT <= 0 && world.cores.length < 4) {
      world.anomalyT = 6;
      spawnCore(world);
    }
  }
}

function stepTelegraphsAndWells(world, worldDt, playerDt) {
  for (let i = world.telegraphs.length - 1; i >= 0; i--) {
    const t = world.telegraphs[i];
    if (t.follow) {
      t.x = t.follow.x;
      t.y = t.follow.y;
    }
    t.t += worldDt;
    if (t.t >= t.dur) {
      world.telegraphs.splice(i, 1);
      if (world.phase === 'combat' && typeof t.resolve === 'function') t.resolve();
    }
  }
  const p = world.player;
  for (let i = world.wells.length - 1; i >= 0; i--) {
    const w = world.wells[i];
    w.life -= worldDt;
    if (w.life <= 0) {
      world.wells.splice(i, 1);
      continue;
    }
    world.grid.applyImpulse(w.x, w.y, w.r, -140 * worldDt * 6);
    const dx = w.x - p.x;
    const dy = w.y - p.y;
    const d = Math.hypot(dx, dy);
    if (w.hostile && d < w.r && d > 6) {
      const pull = w.strength * (1 - d / w.r + 0.3) * (world.chronoActive ? 0.55 : 1);
      p.x += (dx / d) * pull * playerDt;
      p.y += (dy / d) * pull * playerDt;
    }
    if (w.affectsAll) {
      for (const e of world.enemies) {
        if (e.isBoss || e.isPart) continue;
        const ex = w.x - e.x;
        const ey = w.y - e.y;
        const ed = Math.hypot(ex, ey);
        if (ed < w.r && ed > 6) {
          e.x += (ex / ed) * w.strength * 0.8 * worldDt;
          e.y += (ey / ed) * w.strength * 0.8 * worldDt;
        }
      }
      for (const b of world.enemyBullets) {
        const bx = w.x - b.x;
        const by = w.y - b.y;
        const bd = Math.hypot(bx, by);
        if (bd < w.r && bd > 6) {
          b.vx += (bx / bd) * 380 * worldDt;
          b.vy += (by / bd) * 380 * worldDt;
        }
      }
    }
  }
}

function stepFramePassives(world, dt) {
  const p = world.player;
  if (world.frame === 'spectre') {
    const target = findNearestEnemy(world, p.x, p.y, 480);
    p.tetherTarget = target ? { x: target.x, y: target.y } : null;
    if (target) {
      p.tetherAcc = (p.tetherAcc || 0) + dt;
      if (p.tetherAcc >= 0.14) {
        p.tetherAcc = 0;
        damageEnemy(world, target, Math.round(14 * world.stats.dmgMult), target.x, target.y, '#c86bff', false, false);
      }
    }
  } else {
    p.tetherTarget = null;
  }

  if (world.frame === 'helios') {
    p.droneFireCd = (p.droneFireCd || 0) - dt;
    if (p.droneFireCd <= 0) {
      const target = findNearestEnemy(world, p.x, p.y, 560);
      if (target) {
        p.droneFireCd = 0.30;
        for (const side of [-1, 1]) {
          const da = world.time * 2.4 + (side > 0 ? 0 : Math.PI);
          const dx = p.x + Math.cos(da) * 44;
          const dy = p.y + Math.sin(da) * 44;
          spawnPlayerBullet(world, dx, dy, Math.atan2(target.y - dy, target.x - dx), { speed: 820, dmg: Math.round(14 * world.stats.dmgMult), color: '#ffb5cf', r: 3.8, noCrit: true });
        }
      } else {
        p.droneFireCd = 0.15;
      }
    }
  }

  const orbLv = countAugment(world.augments, 2);
  if (orbLv > 0) {
    const bladeCount = Math.min(4, 1 + orbLv);
    p.orbitalHitCd = Math.max(0, (p.orbitalHitCd || 0) - dt);
    p.orbitalBulletCd = Math.max(0, (p.orbitalBulletCd || 0) - dt);
    for (let b = 0; b < bladeCount; b++) {
      const ang = world.time * 4.2 + (b / bladeCount) * TAU;
      const bx = p.x + Math.cos(ang) * 66;
      const by = p.y + Math.sin(ang) * 66;
      if (p.orbitalBulletCd <= 0) {
        for (let i = world.enemyBullets.length - 1; i >= 0; i--) {
          const eb = world.enemyBullets[i];
          if (Math.hypot(eb.x - bx, eb.y - by) < 15) {
            world.enemyBullets.splice(i, 1);
            p.orbitalBulletCd = 0.22;
            spawnParticles(world, bx, by, 3, '#ffc845', 40, 120, 0.2, 2);
            break;
          }
        }
      }
      if (p.orbitalHitCd <= 0) {
        for (const e of world.enemies) {
          if (Math.hypot(e.x - bx, e.y - by) < e.r + 16) {
            damageEnemy(world, e, Math.round(18 * world.stats.dmgMult), bx, by, '#ffc845', false, false);
            p.orbitalHitCd = 0.14;
            break;
          }
        }
      }
    }
  }
}

function stepAbilities(world, playerDt, worldDt) {
  for (let i = world.decoys.length - 1; i >= 0; i--) {
    const d = world.decoys[i];
    d.life -= worldDt;
    if (d.life <= 0) {
      world.decoys.splice(i, 1);
      addShockwave(world, d.x, d.y, 175, '#38f8ff', 0.35, 3.5);
      world.grid.applyImpulse(d.x, d.y, 220, 520);
      for (let k = 0; k < 8; k++) spawnPlayerBullet(world, d.x, d.y, (k / 8) * TAU, { speed: 720, dmg: d.dmg, color: '#38f8ff', homing: true });
      emitEvent(world, 'sfx', { kind: 'explode', pitch: 1.25 });
    }
  }

  for (let i = world.singularities.length - 1; i >= 0; i--) {
    const s = world.singularities[i];
    s.life -= playerDt;
    s.tickTimer -= playerDt;
    world.grid.applyImpulse(s.x, s.y, s.r * 1.35, -360 * playerDt * 8);
    for (const e of world.enemies) {
      if (e.isPart) continue;
      const dx = s.x - e.x;
      const dy = s.y - e.y;
      const dist = Math.hypot(dx, dy);
      if (dist < s.r && dist > 4) {
        const pull = (e.isBoss ? 85 : 260) * (1 - dist / s.r + 0.25);
        e.x += (dx / dist) * pull * worldDt;
        e.y += (dy / dist) * pull * worldDt;
      }
    }
    for (const eb of world.enemyBullets) {
      const dx = s.x - eb.x;
      const dy = s.y - eb.y;
      const dist = Math.hypot(dx, dy);
      if (dist < s.r && dist > 4) {
        eb.vx += (dx / dist) * 520 * worldDt;
        eb.vy += (dy / dist) * 520 * worldDt;
      }
    }
    if (s.tickTimer <= 0) {
      s.tickTimer = 0.22;
      for (const e of [...world.enemies]) {
        if (Math.hypot(e.x - s.x, e.y - s.y) < s.r * 0.85 + e.r) damageEnemy(world, e, Math.round(s.dps * 0.22), e.x, e.y, '#c86bff', false, false);
      }
    }
    if (s.life <= 0) {
      world.singularities.splice(i, 1);
      addShockwave(world, s.x, s.y, s.r * 1.2, '#c86bff', 0.45, 5);
      world.grid.applyImpulse(s.x, s.y, s.r * 1.6, 900);
      for (const e of [...world.enemies]) {
        if (Math.hypot(e.x - s.x, e.y - s.y) < s.r * 1.15 + e.r) damageEnemy(world, e, Math.round(s.dps * 0.8), s.x, s.y, '#f2c4ff', true, false);
      }
      emitEvent(world, 'sfx', { kind: 'explode', pitch: 0.75 });
    }
  }

  for (let i = world.orbitalBeams.length - 1; i >= 0; i--) {
    const b = world.orbitalBeams[i];
    b.life -= playerDt;
    b.tickTimer -= playerDt;
    const near = findNearestEnemy(world, b.x, b.y, 900);
    if (near) {
      const dx = near.x - b.x;
      const dy = near.y - b.y;
      const d = Math.hypot(dx, dy) || 1;
      b.vx += ((dx / d) * 280 - b.vx) * Math.min(1, playerDt * 5);
      b.vy += ((dy / d) * 280 - b.vy) * Math.min(1, playerDt * 5);
    }
    b.x += b.vx * playerDt;
    b.y += b.vy * playerDt;
    world.grid.applyImpulse(b.x, b.y, b.r * 2.1, 340 * playerDt * 8);
    if (b.tickTimer <= 0) {
      b.tickTimer = 0.14;
      spawnParticles(world, b.x, b.y, 4, '#ffe67a', 60, 210, 0.3, 3.2);
      for (const e of [...world.enemies]) {
        if (Math.hypot(e.x - b.x, e.y - b.y) < b.r + e.r) damageEnemy(world, e, Math.round(b.dps * 0.14), b.x, b.y, '#ffe67a', true, false);
      }
    }
    if (b.life <= 0) world.orbitalBeams.splice(i, 1);
  }
}

function reflectShot(world, b, target) {
  const p = world.player;
  const ang = Math.atan2(p.y - b.y, p.x - b.x) + (world.rng() - 0.5) * 0.3;
  // Count a twin burst as one return, so a faster gun isn't a death sentence.
  if (!target.isPart || world.time >= (target.nextReflect || 0)) {
    spawnEnemyBullet(world, b.x, b.y, ang, 360, '#ffe67a', 6, Math.min(18, Math.round(8 + b.dmg * 0.15)));
    target.nextReflect = world.time + 0.24;
  }
  spawnParticles(world, b.x, b.y, 4, '#ffe67a', 60, 180, 0.25, 2.4);
  if (target.isPart) damageEnemy(world, target, Math.round(b.dmg * 0.65), b.x, b.y, '#ffe67a', false, b.crit);
  if (world.rng() < 0.2) emitEvent(world, 'sfx', { kind: 'reflect' });
}

function stepPlayerBullets(world, dt) {
  const infinite = hasAugment(world.augments, 27);
  const horizon = hasAugment(world.augments, 26);
  for (let i = world.playerBullets.length - 1; i >= 0; i--) {
    const b = world.playerBullets[i];
    if (!b) continue;
    b.life -= dt;
    if (b.life <= 0) {
      world.playerBullets.splice(i, 1);
      continue;
    }

    if (b.homing) {
      const target = findNearestEnemy(world, b.x, b.y, 520, null, b.hitIds);
      if (target) {
        const spd = Math.hypot(b.vx, b.vy) || 740;
        const desired = Math.atan2(target.y - b.y, target.x - b.x);
        const cur = Math.atan2(b.vy, b.vx);
        const turn = Math.atan2(Math.sin(desired - cur), Math.cos(desired - cur));
        const nextA = cur + clamp(turn, -8.5 * dt, 8.5 * dt);
        b.vx = Math.cos(nextA) * spd;
        b.vy = Math.sin(nextA) * spd;
      }
    }

    b.prevX = b.x;
    b.prevY = b.y;
    b.x += b.vx * dt;
    b.y += b.vy * dt;

    const dist = Math.hypot(b.x, b.y);
    if (dist >= ARENA_RADIUS - 8) {
      if (b.bounces > 0) {
        b.bounces--;
        const nx = b.x / dist;
        const ny = b.y / dist;
        const dot = b.vx * nx + b.vy * ny;
        b.vx -= 2 * dot * nx;
        b.vy -= 2 * dot * ny;
        b.x = nx * (ARENA_RADIUS - 10);
        b.y = ny * (ARENA_RADIUS - 10);
        if (infinite) {
          b.homing = true;
          b.dmg = Math.round(b.dmg * 1.25);
        }
        spawnParticles(world, b.x, b.y, 2, b.color, 40, 130, 0.22, 2.2);
      } else {
        world.playerBullets.splice(i, 1);
        continue;
      }
    }

    if (!b.refracted) {
      let split = false;
      for (const pr of world.prisms) {
        if (Math.hypot(b.x - pr.x, b.y - pr.y) <= pr.r + b.r) {
          split = true;
          pr.charge = 1.0;
          world.prismSplits++;
          if (world.prismSplits >= 15) world.codexUnlockedMask |= 1 << 7;
          const prismRes = countAugment(world.augments, 22) > 0 || world.anomaly === 1;
          const count = prismRes ? 7 : 5;
          const baseA = Math.atan2(b.vy, b.vx);
          const dmgBoost = countAugment(world.augments, 22) > 0 ? 1.15 : 0.88;
          for (let k = 0; k < count; k++) {
            spawnPlayerBullet(world, pr.x, pr.y, baseA + (k - (count - 1) * 0.5) * 0.19, {
              speed: 980,
              dmg: Math.max(8, Math.round(b.dmg * dmgBoost)),
              color: RAINBOW_BEAMS[k % RAINBOW_BEAMS.length],
              pierce: 1,
              refracted: true,
              r: 5.5,
            });
          }
          addShockwave(world, pr.x, pr.y, 95, '#ffffff', 0.25, 3);
          world.grid.applyImpulse(pr.x, pr.y, 160, 320);
          emitEvent(world, 'sfx', { kind: 'prism' });
          if (world.prismSplits % 4 === 1) addCallout(world, pr.x, pr.y - 34, `PRISM ×${count}!`, '#ff94ff');
          break;
        }
      }
      if (split) {
        world.playerBullets.splice(i, 1);
        continue;
      }
    }

    let hitCore = false;
    for (let ci = world.cores.length - 1; ci >= 0; ci--) {
      const c = world.cores[ci];
      if (Math.hypot(b.x - c.x, b.y - c.y) <= c.r + b.r) {
        c.hp -= b.dmg;
        hitCore = true;
        if (c.hp <= 0) {
          world.cores.splice(ci, 1);
          const blastR = 270;
          addShockwave(world, c.x, c.y, blastR, '#38f8ff', 0.5, 5.5);
          world.grid.applyImpulse(c.x, c.y, 360, 1050);
          spawnParticles(world, c.x, c.y, 30, '#38f8ff', 90, 340, 0.65, 3.8);
          addCallout(world, c.x, c.y - 36, 'TACHYON EMP!', '#38f8ff', 1.2);
          world.hitstop = Math.max(world.hitstop, 0.06);
          emitEvent(world, 'sfx', { kind: 'orbital' });
          for (const e of [...world.enemies]) {
            if (Math.hypot(e.x - c.x, e.y - c.y) <= blastR + e.r) {
              damageEnemy(world, e, Math.round(85 * world.stats.dmgMult), c.x, c.y, '#38f8ff', true, false);
              e.stun = Math.max(e.stun || 0, 1.1);
            }
          }
        }
        break;
      }
    }
    if (hitCore) {
      world.playerBullets.splice(i, 1);
      continue;
    }

    let consumed = false;
    for (let ei = world.enemies.length - 1; ei >= 0; ei--) {
      const e = world.enemies[ei];
      if (!e || e.hp <= 0 || b.hitIds.has(e.id)) continue;
      const hitR = e.isBoss && e.mech?.reflectT > 0 ? e.r + 26 : e.r;
      if (Math.hypot(b.x - e.x, b.y - e.y) <= hitR + b.r + 3) {
        b.hitIds.add(e.id);
        if (reflectsPlayerShots(world, e)) {
          reflectShot(world, b, e);
          consumed = true;
          break;
        }
        damageEnemy(world, e, b.dmg, b.x, b.y, b.color, true, b.crit);

        const singLv = countAugment(world.augments, 3);
        if (b.gravity && world.singularities.length < 7) {
          world.singularities.push({ x:b.x, y:b.y, r:182, life:1.25, maxLife:1.25, dps:75*world.stats.dmgMult, tickTimer:0 });
          b.gravity=false;
        }
        if (b.crit && (singLv > 0 || horizon) && world.singularities.length < (horizon ? 6 : 4)) {
          world.singularities.push({
            x: b.x,
            y: b.y,
            r: horizon ? 210 : 115,
            life: horizon ? 1.5 : 1.1,
            maxLife: horizon ? 1.5 : 1.1,
            dps: (horizon ? 64 : 32) * Math.max(1, singLv) * world.stats.dmgMult,
            tickTimer: 0,
          });
        }

        if (b.pierce > 0) {
          b.pierce--;
        } else if (b.bounces > 0) {
          b.bounces--;
          const next = findNearestEnemy(world, b.x, b.y, 440, e, b.hitIds);
          const spd = Math.hypot(b.vx, b.vy) || 740;
          const ang = next ? Math.atan2(next.y - b.y, next.x - b.x) : Math.atan2(-b.vy, -b.vx) + (world.rng() - 0.5) * 0.7;
          b.vx = Math.cos(ang) * spd;
          b.vy = Math.sin(ang) * spd;
          if (infinite) {
            b.homing = true;
            b.dmg = Math.round(b.dmg * 1.25);
          }
        } else {
          consumed = true;
        }
        break;
      }
    }
    if (consumed) world.playerBullets.splice(i, 1);
  }
}

function spawnEnemyBullet(world, x, y, angle, speed = 340, color = '#ff4d6d', r = 6, dmg = 16, extra = {}) {
  if (world.enemyBullets.length > 260) return;
  const spd = speed * (world.mods.flags.velocity ? 1.2 : 1);
  const scaledDmg = Math.round(dmg * (world.threat?.dmg || 1));
  world.enemyBullets.push({ x, y, prevX: x, prevY: y, vx: Math.cos(angle) * spd, vy: Math.sin(angle) * spd, r, color, dmg: scaledDmg, life: 5.2, grazed: false, frost: Boolean(extra.frost) });
}

function enemyFireScale(world, e) {
  let s = world.threat?.fire || 1;
  if (world.mods.flags.omega) s *= 0.75;
  if (world.anomaly === 2) s *= 0.5;
  if (e.affix === 'barrage') s *= 0.55;
  return s;
}

function stepEnemies(world, worldDt) {
  const decoy = world.decoys[0];
  const targetX = decoy ? decoy.x : world.player.x;
  const targetY = decoy ? decoy.y : world.player.y;

  for (let i = world.enemies.length - 1; i >= 0; i--) {
    const e = world.enemies[i];
    if (!e || e.hp <= 0) {
      world.enemies.splice(i, 1);
      continue;
    }
    const dt = world.mods.flags.wind ? worldDt * 1.18 : e.chronoResist ? worldDt + (worldDt / Math.max(0.2, 1 - world.dilation * 0.7) - worldDt) * e.chronoResist : worldDt;
    if (e.stun > 0) {
      e.stun = Math.max(0, e.stun - dt);
      continue;
    }
    if (e.type === 'colossus') {
      stepColossus(world, e, dt, fxHelpers(world));
      continue;
    }
    if (e.isBoss) {
      stepBoss(world, e, dt, targetX, targetY);
      continue;
    }
    if (e.isPart) {
      if (Math.hypot(e.x - world.player.x, e.y - world.player.y) < e.r + 17) hurtPlayer(world, 16, e.x, e.y);
      continue;
    }

    const dx = targetX - e.x;
    const dy = targetY - e.y;
    const dist = Math.hypot(dx, dy) || 1;
    const toTarget = Math.atan2(dy, dx);
    e.facing = toTarget;
    e.fireCd -= dt;
    const fs = enemyFireScale(world, e);

    if (e.type === 'vector' || e.type === 'mini_shard') {
      const weave = Math.sin(world.time * 4.2 + (e.id % 17)) * 0.45;
      e.vx = Math.cos(toTarget + weave) * e.speed;
      e.vy = Math.sin(toTarget + weave) * e.speed;
      if (e.type === 'vector' && e.fireCd <= 0 && dist < 560) {
        e.fireCd = 1.7 * fs;
        spawnEnemyBullet(world, e.x, e.y, toTarget, 360, '#ff4d6d', 5.5, 18);
      }
    } else if (e.type === 'turret') {
      const moveFactor = dist > 360 ? 1 : -0.4;
      e.vx = Math.cos(toTarget) * e.speed * moveFactor;
      e.vy = Math.sin(toTarget) * e.speed * moveFactor;
      if (e.fireCd <= 0) {
        e.fireCd = 2.2 * fs;
        const base = world.time * 1.4;
        for (let k = 0; k < 7; k++) spawnEnemyBullet(world, e.x, e.y, base + (k / 7) * TAU, 280, '#ffb838', 6, 18);
      }
    } else if (e.type === 'lancer') {
      if (e.charging) {
        e.stateTimer -= dt;
        if (e.stateTimer <= 0) e.charging = false;
      } else if (e.telegraph > 0) {
        e.vx *= 0.85;
        e.vy *= 0.85;
        e.telegraph -= dt;
        if (e.telegraph <= 0) {
          e.charging = true;
          e.stateTimer = 0.55;
          e.vx = Math.cos(e.chargeAngle) * 690;
          e.vy = Math.sin(e.chargeAngle) * 690;
        }
      } else {
        e.vx = Math.cos(toTarget) * e.speed;
        e.vy = Math.sin(toTarget) * e.speed;
        if (e.fireCd <= 0 && dist < 560) {
          e.fireCd = 3.1 * fs;
          e.telegraph = 0.72;
          e.chargeAngle = toTarget;
        }
      }
    } else if (e.type === 'sentinel') {
      e.vx = Math.cos(toTarget) * e.speed;
      e.vy = Math.sin(toTarget) * e.speed;
      if (e.fireCd <= 0) {
        e.fireCd = 2.3 * fs;
        for (const s of [-0.22, 0, 0.22]) spawnEnemyBullet(world, e.x, e.y, toTarget + s, 340, '#6bb5ff', 6.5, 22);
      }
    } else {
      const strafe = toTarget + 0.55;
      e.vx = Math.cos(strafe) * e.speed;
      e.vy = Math.sin(strafe) * e.speed;
      if (e.type === 'stalker' && e.stateTimer <= 0 && dist > 250) {
        e.stateTimer = 3.6;
        e.x += Math.cos(toTarget + 0.4) * 120;
        e.y += Math.sin(toTarget + 0.4) * 120;
        addShockwave(world, e.x, e.y, 48, '#ffe67a', 0.2, 2);
      }
      e.stateTimer = Math.max(0, e.stateTimer - dt);
      if (e.fireCd <= 0) {
        e.fireCd = 2.0 * fs;
        spawnEnemyBullet(world, e.x, e.y, toTarget - 0.1, 370, e.color, 6, 20);
        spawnEnemyBullet(world, e.x, e.y, toTarget + 0.1, 370, e.color, 6, 20);
      }
    }

    e.x += e.vx * dt;
    e.y += e.vy * dt;
    const r = Math.hypot(e.x, e.y);
    if (r > ARENA_RADIUS - e.r) {
      e.x = (e.x / r) * (ARENA_RADIUS - e.r);
      e.y = (e.y / r) * (ARENA_RADIUS - e.r);
    }
    if (Math.hypot(e.x - world.player.x, e.y - world.player.y) < e.r + 17) hurtPlayer(world, e.elite ? 24 : 18, e.x, e.y);
  }
}

function stepBoss(world, b, dt, targetX, targetY) {
  b.angle += dt * (0.9 + b.phase * 0.45);
  const m = b.mech || {};
  if (m.holdT > 0) {
    b.x += (m.anchorX - b.x) * Math.min(1, dt * 6);
    b.y += (m.anchorY - b.y) * Math.min(1, dt * 6);
  } else {
    const orbitA = world.time * (0.42 + b.phase * 0.14);
    const desiredX = Math.cos(orbitA) * 290;
    const desiredY = Math.sin(orbitA * 1.5) * 210 - 80;
    b.x += (desiredX - b.x) * Math.min(1, dt * 1.8);
    b.y += (desiredY - b.y) * Math.min(1, dt * 1.8);
  }

  b.patternTimer -= dt;
  if (b.patternTimer <= 0 && !(m.reflectT > 0)) {
    b.patternIndex = (b.patternIndex + 1) % 3;
    b.patternTimer = Math.max(0.75, 1.6 - b.phase * 0.25) * (world.mods.flags.overdrive ? 0.8 : 1);
    const aim = Math.atan2(targetY - b.y, targetX - b.x);
    if (b.patternIndex === 0) {
      const spokes = 8 + b.sectorId * 2 + b.phase * 2;
      for (let k = 0; k < spokes; k++) spawnEnemyBullet(world, b.x, b.y, b.angle + (k / spokes) * TAU, 280 + b.phase * 30, b.color, 7, 26);
    } else if (b.patternIndex === 1) {
      const count = 5 + b.phase * 2;
      for (let k = 0; k < count; k++) spawnEnemyBullet(world, b.x, b.y, aim + (k - (count - 1) * 0.5) * 0.14, 380 + b.phase * 25, '#ff4d8d', 6.5, 26);
    } else {
      for (let k = 0; k < 10; k++) spawnEnemyBullet(world, b.x, b.y, -b.angle * 1.5 + (k / 10) * TAU, 250, '#9cfbff', 6, 22);
    }
  }

  if (Math.hypot(b.x - world.player.x, b.y - world.player.y) < b.r + 18) hurtPlayer(world, 24, b.x, b.y);
}

function stepEnemyBullets(world, worldDt) {
  const p = world.player;
  const grazeR = world.dilation > 0.3 ? 56 : 42;
  const hitR = 13.5;
  for (let i = world.enemyBullets.length - 1; i >= 0; i--) {
    const b = world.enemyBullets[i];
    // Parries/EMPs triggered by a hit can remove bullets mid-iteration.
    if (!b) continue;
    b.life -= worldDt;
    if (b.life <= 0) {
      world.enemyBullets.splice(i, 1);
      continue;
    }
    b.prevX = b.x;
    b.prevY = b.y;
    b.x += b.vx * worldDt;
    b.y += b.vy * worldDt;
    if (Math.hypot(b.x, b.y) > ARENA_RADIUS + 20) {
      world.enemyBullets.splice(i, 1);
      continue;
    }
    const d = Math.hypot(b.x - p.x, b.y - p.y);
    if (d <= hitR + b.r * 0.65) {
      world.enemyBullets.splice(i, 1);
      hurtPlayer(world, b.dmg, b.x, b.y, { frost: b.frost });
      continue;
    }
    if (!b.grazed && d <= grazeR + b.r) {
      b.grazed = true;
      const dynamo = countAugment(world.augments, 21) > 0 ? 2 : 1;
      p.flux = Math.min(p.maxFlux, p.flux + 6 * dynamo);
      bumpCombo(world, 1);
      addScore(world, 45 * dynamo);
      if (world.dilation > 0.3) {
        world.chronoGrazes++;
        if (world.chronoGrazes >= 10) world.codexUnlockedMask |= 1 << 8;
      }
      world.lightnings.push({ x1: p.x, y1: p.y, x2: b.x, y2: b.y, color: '#38f8ff', life: 0.11, maxLife: 0.11 });
      emitEvent(world, 'sfx', { kind: 'graze', pitch: 1 + Math.min(0.5, world.combo * 0.02) });
    }
  }
}

function routeShardBonus(world) {
  return world.node === NODE.ELITE ? 1.4 : world.node === NODE.ANOMALY ? 1.6 : 1;
}

function onWaveCleared(world) {
  clearFrontier(world);
  world.sky = null;
  world.cosmos = null;
  world.codexUnlockedMask |= 1 << 0;

  for (const s of world.shards) world.shardsEarned += s.val;
  world.shards.length = 0;
  world.telegraphs.length = 0;
  world.wells.length = 0;

  world.shardsEarned += Math.round((4 + world.wave * 0.7) * world.stats.shardMult * routeShardBonus(world));
  addScore(world, 500 + world.wave * 150);

  world.player.shield = world.player.maxShield;
  world.player.hull = Math.min(world.player.maxHull, world.player.hull + Math.round(world.player.maxHull * 0.1));
  world.player.frost = 0;
  // Re-enter each wave ready to dodge, as on checkpoint restore.
  world.player.skillCd = 0;
  world.player.invuln = 1;
  world.pendingEcho = 0;
  world.playerBullets.length = 0;
  world.enemyBullets.length = 0;
  world.decoys.length = 0;
  world.orbitalBeams.length = 0;
  world.singularities.length = 0;
  world.target = null;

  emitEvent(world, 'wave_clear', { wave: world.wave, sector: world.sector });
  if (world.mode === 'campaign' && world.wave % 4 === 0) emitEvent(world, 'sector_clear', { sector: world.sector, wave: world.wave });

  if ((world.mode === 'campaign' && world.wave >= missionLength(world.history)) || (world.mode === 'daily' && world.wave >= 12)) {
    world.phase = 'victory';
    world.chronoActive = false;
    world.dilation = 0;
    if (world.mode === 'campaign' && !world.history.mission) {
      world.codexUnlockedMask |= 1 << 5;
      if (world.heat >= 5) world.codexUnlockedMask |= 1 << 16;
    }
    emitEvent(world, 'run_victory', { wave: world.wave, score: world.score, heat: world.heat });
    return;
  }

  if (world.mode === 'blitz') {
    addCallout(world, world.player.x, world.player.y - 54, `WAVE ${world.wave + 1} SURGE!`, '#38f8ff', 1.25);
    setupWave(world, world.wave + 1, NODE.STANDARD, 0);
    return;
  }

  world.chronoActive = false;
  world.dilation = 0;
  if (world.node === NODE.REPAIR || world.augments.length >= 48) {
    proceedToRoute(world);
    return;
  }
  world.phase = 'augment';
  world.draftTier = world.node === NODE.ELITE ? 1 : world.node === NODE.ANOMALY ? 2 : 0;
  world.choices = rollDraft(world, world.draftTier);
  if (!world.choices.length) {
    // Endless pilots may have exhausted every remaining pick in this tier.
    proceedToRoute(world);
    return;
  }
  emitEvent(world, 'augment_ready', { wave: world.wave, choices: world.choices });
}
