import {
  MINERALS,
  WORMHOLES,
  WORLD_RADIUS,
  GRID_COLS,
  GRID_ROWS,
  cargoCapacity,
  packCapacity,
  fuelCapacity,
  hullCapacity,
  maxCharges,
  emptyMinerals,
  totalMinerals,
  emptyState,
  validState,
  migrateState,
  recordsFromState,
  LIMITS,
} from './contract.js';
import {
  MINERAL_DATA,
  STATION_DATA,
  BODY_DATA,
  ARTIFACT_DATA,
  SECRET_DATA,
  WORMHOLE_DATA,
  BLACK_BOX_LOGS,
  UPGRADE_DATA,
  ALL_BODIES,
  ALL_STATIONS,
  ALL_WORMHOLES,
  TUTORIAL_STEPS,
  QUEST_CHAIN,
  rankForEarnings,
  masteryBonuses,
  scoopRate,
  lampRadius,
  nextUpgradeCost,
  thrusterStats,
  drillStats,
  jetpackStats,
  stationPrices,
  nearestStation,
  generateContract,
} from './data.js';
import {
  ROCK,
  ROCK_META,
  SURFACE_ROW,
  PAD_CENTER_X,
  encodeBits,
  tileIndex,
  inBounds,
  generateAsteroidMap,
  revealAround,
} from './asteroid.js';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function cloneState(s) {
  return JSON.parse(JSON.stringify(s));
}

function deterministicSeed(bodyId, trips, extra = 0) {
  let h = 2166136261 ^ ((trips + 1) * 16777619) ^ (extra * 2654435761);
  for (let i = 0; i < bodyId.length; i++) {
    h ^= bodyId.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (Math.abs(h) % (LIMITS.seed - 1)) + 1;
}

export class StarboreEngine {
  constructor(hooks = {}) {
    this.hooks = {
      onSound: () => { },
      onSave: () => { },
      onCheckpoint: () => { },
      onTrack: () => { },
      onNotice: () => { },
      onEvent: () => { },
      ...hooks,
    };
    this.state = emptyState();
    this._lastRankLevel = rankForEarnings(0).current.level;
    this.mode = 'space'; // 'space' | 'dig'
    this.tutorialIntro = false;
    this.tutorialSonarUsed = false;
    this.time = 0;
    this.space = {
      vx: 0,
      vy: 0,
      angle: -Math.PI / 2,
      thrusting: false,
      boosting: false,
      autopilot: null, // { x, y, targetId, targetKind }
      nearbyBody: null,
      nearbyStation: STATION_DATA.solis,
      nearbyWormhole: null,
      comet: null, // { x, y, vx, vy, life, maxLife, ring, mineral, reward, trail: [] }
      cometTimer: 44,
      pods: [], // [{ id, x, y, ring, phase, respawn }]
      marketSurge: null, // { mineral, remaining }
      surgeTimer: 82,
      particles: [],
      pulses: [],
      popups: [],
      shake: 0,
      hazardTick: 0,
      scanCooldown: 0,
    };
    this.dig = {
      map: null,
      vx: 0,
      vy: 0,
      facing: 1,
      grounded: true,
      jetFuel: 100,
      jetting: false,
      drillTarget: null, // { c, r, progress, hp }
      pointerTarget: null, // { c, r }
      fever: 0,
      feverTimer: 0,
      overdriveTimer: 0,
      drops: [],
      orbs: [],
      charges: [],
      particles: [],
      pulses: [],
      popups: [],
      shake: 0,
      nearRocket: true,
      hazardExposure: null,
      hazardWarnCd: 0,
      clangCd: 0,
      scanCooldown: 0,
      packWarnCd: 0,
    };
    this._seedInitialPods();
    this.input = {
      left: false,
      right: false,
      up: false,
      down: false,
      boost: false,
      jet: false,
      stickX: 0,
      stickY: 0,
    };
    this.bodySeeds = {};
  }

  clearInput() {
    this.input.left = false;
    this.input.right = false;
    this.input.up = false;
    this.input.down = false;
    this.input.boost = false;
    this.input.jet = false;
    this.input.stickX = 0;
    this.input.stickY = 0;
    this.dig.pointerTarget = null;
  }

  loadState(raw) {
    const next = raw && validState(raw) ? migrateState(raw) : emptyState();
    this.state = next;
    this._lastRankLevel = rankForEarnings(this.state.lifetimeEarned).current.level;
    this.clearInput();
    this.space.vx = 0;
    this.space.vy = 0;
    this.space.angle = -Math.PI / 2;
    this.space.autopilot = null;
    this.space.particles = [];
    this.space.pulses = [];
    this.space.popups = [];
    this.space.shake = 0;
    this.space.comet = null;
    this.space.cometTimer = 44;
    this._seedInitialPods();

    if (this.state.landed) {
      this._hydrateLanded(this.state.landed);
      this.mode = 'dig';
    } else {
      this.dig.map = null;
      this.mode = 'space';
      this._updateProximity();
    }
    this.hooks.onEvent('loaded');
  }

  exportState() {
    this._syncLandedToState();
    const out = cloneState(this.state);
    out.ship.x = Math.round(clamp(out.ship.x, -WORLD_RADIUS, WORLD_RADIUS) * 10) / 10;
    out.ship.y = Math.round(clamp(out.ship.y, -WORLD_RADIUS, WORLD_RADIUS) * 10) / 10;
    out.fuel = Math.round(clamp(out.fuel, 0, fuelCapacity(out.upgrades.fuel)) * 10) / 10;
    out.hull = Math.round(clamp(out.hull, 1, hullCapacity(out.upgrades.shield)) * 10) / 10;
    out.best = recordsFromState(out);
    return out;
  }

  _syncLandedToState() {
    if (this.mode !== 'dig' || !this.dig.map || !this.state.landed) return;
    this.state.landed.dug = encodeBits(this.dig.map.dug);
    this.state.landed.scanned = encodeBits(this.dig.map.scanned);
    this.state.landed.px = Math.round(clamp(this.state.landed.px, 0.5, GRID_COLS - 0.5) * 100) / 100;
    this.state.landed.py = Math.round(clamp(this.state.landed.py, -2.5, GRID_ROWS - 0.5) * 100) / 100;
    this.state.landed.suitShield = Math.round(
      clamp(this.state.landed.suitShield, 1, hullCapacity(this.state.upgrades.shield)) * 10,
    ) / 10;
  }

  _hydrateLanded(landed) {
    this.dig.map = generateAsteroidMap(landed.bodyId, landed.seed, {
      dugHex: landed.dug,
      scannedHex: landed.scanned,
      claimedArtifacts: this.state.artifacts,
    });
    this.dig.vx = 0;
    this.dig.vy = 0;
    this.dig.facing = 1;
    this.dig.grounded = true;
    this.dig.jetFuel = jetpackStats(this.state.upgrades.jetpack).maxFuel;
    this.dig.jetting = false;
    this.dig.drillTarget = null;
    this.dig.pointerTarget = null;
    this.dig.fever = 0;
    this.dig.feverTimer = 0;
    this.dig.overdriveTimer = 0;
    this.dig.drops = [];
    this.dig.orbs = [];
    this.dig.charges = [];
    this.dig.particles = [];
    this.dig.pulses = [];
    this.dig.popups = [];
    this.dig.shake = 0;
    this.dig.hazardExposure = null;
    this.dig.nearRocket = Math.abs(landed.px - PAD_CENTER_X) < 3.1 && landed.py <= SURFACE_ROW + 0.55 && landed.py >= SURFACE_ROW - 3.0;
    revealAround(this.dig.map, landed.px, landed.py, lampRadius(this.state.upgrades.lamp) + 0.6);
  }

  // ---------- Mission Director: Tutorial, Quests, Secrets & Prospector Ranks ----------

  rankInfo() {
    return rankForEarnings(this.state.lifetimeEarned);
  }

  mastery() {
    return masteryBonuses(this.state);
  }

  _seedInitialPods() {
    this.space.pods = [
      { id: 'pod-r1', x: 640, y: 420, ring: 1, phase: 0.4, respawn: 0 },
      { id: 'pod-r2', x: -1350, y: -1120, ring: 2, phase: 1.7, respawn: 0 },
      { id: 'pod-r3', x: 2240, y: 1260, ring: 3, phase: 2.9, respawn: 0 },
      { id: 'pod-r4', x: -3480, y: 2420, ring: 4, phase: 4.1, respawn: 0 },
      { id: 'pod-r5', x: 5050, y: -3180, ring: 5, phase: 5.2, respawn: 0 },
      { id: 'pod-r6', x: -6200, y: -2950, ring: 6, phase: 0.9, respawn: 0 },
    ];
  }

  unlockSecret(secretId) {
    const def = SECRET_DATA[secretId];
    if (!def || this.state.secrets.includes(secretId)) return false;
    this.state.secrets.push(secretId);
    const crownMult = this.state.secrets.length >= LIMITS.secrets ? 1.25 : 1;
    const reward = Math.round(def.reward * crownMult);
    this._grantBonusCredits(reward);
    this.hooks.onSound('secret');
    this.hooks.onTrack('secret', Math.min(34, this.state.secrets.length));
    this.hooks.onNotice(`★ SECRET DISCOVERED: ${def.name} (+${reward.toLocaleString()} cr · Permanent Perk +5% Ore/Speed)!`);

    // Unmask Mythic Hidden Worlds on secret milestones!
    if (this.state.secrets.length >= 3 && !this.state.discovered.includes('phantom-geode')) {
      this.state.discovered.push('phantom-geode');
      this.hooks.onSound('artifact');
      this.hooks.onNotice('✨ MYTHIC SIGNAL UNMASKED: The Phantom Geode revealed in Ring 3 on your Star Map [M]!');
    }
    if (this.state.wormholes.length >= WORMHOLES.length && !this.state.discovered.includes('chrono-vault')) {
      this.state.discovered.push('chrono-vault');
      this.hooks.onSound('artifact');
      this.hooks.onNotice('🌀 ALL 3 SLIPSTREAM GATES LINKED! The Chrono Sanctuary unmasked in Ring 6!');
    }

    this._checkQuests();
    this.hooks.onCheckpoint();
    this.hooks.onSave(true);
    this.hooks.onEvent('secret', def);
    return true;
  }

  spawnGoldenComet() {
    if (this.mode !== 'space' || this.state.docked) return false;
    const sx = this.state.ship.x;
    const sy = this.state.ship.y;
    const r = Math.hypot(sx, sy);
    const ring = r > 6600 ? 6 : r > 4900 ? 5 : r > 3300 ? 4 : r > 2000 ? 3 : r > 900 ? 2 : 1;
    const angle = Math.atan2(sy, sx) + (Math.random() < 0.5 ? 1.35 : -1.35);
    const startX = sx + Math.cos(angle) * 560;
    const startY = sy + Math.sin(angle) * 560;
    // Aim past a point ~220m off the player so it streaks dramatically across the screen!
    const passAngle = angle + Math.PI + (Math.random() - 0.5) * 0.45;
    const spd = 152 + ring * 10;
    const poolByRing = [
      ['quartz', 'copper'],
      ['gold', 'cobalt'],
      ['opal', 'platinum'],
      ['aether', 'ruby'],
      ['solarite', 'neutronium'],
      ['diamond', 'voidium'],
    ];
    const pool = poolByRing[ring - 1] || poolByRing[0];
    const mineral = pool[Math.floor(Math.random() * pool.length)];
    this.space.comet = {
      x: startX,
      y: startY,
      vx: Math.cos(passAngle) * spd,
      vy: Math.sin(passAngle) * spd,
      life: 30,
      maxLife: 30,
      ring,
      mineral,
      reward: 190 + ring * 260,
      trail: [],
    };
    this.hooks.onSound('comet');
    this.hooks.onNotice(`☄ BLAZING GOLDEN COMET SPOTTED! Follow the gold beacon & intercept for ${MINERAL_DATA[mineral].name}!`);
    this.hooks.onEvent('comet', this.space.comet);
    return true;
  }

  triggerMarketSurge(forcedMineral = null) {
    const drillLv = this.state.upgrades.drill;
    const pool = MINERALS.filter((id) => MINERAL_DATA[id].minDrill <= Math.min(8, drillLv + 1));
    const mineral = forcedMineral && MINERAL_DATA[forcedMineral]
      ? forcedMineral
      : pool[Math.floor(Math.random() * pool.length)] || 'quartz';
    this.space.marketSurge = { mineral, remaining: 90 };
    this.hooks.onSound('discover');
    this.hooks.onNotice(`⚡ SOLAR MARKET SURGE: ${MINERAL_DATA[mineral].name} paying +80% across ALL bases for 90s!`);
    this.hooks.onEvent('guide');
    return this.space.marketSurge;
  }

  interactWormhole(gateId = null) {
    if (this.mode !== 'space' || this.state.docked) return { ok: false };
    const gate = gateId ? WORMHOLE_DATA[gateId] : this.space.nearbyWormhole;
    if (!gate) return { ok: false };
    const dist = Math.hypot(this.state.ship.x - gate.x, this.state.ship.y - gate.y);
    if (dist > gate.radius + 115) return { ok: false };

    const awakened = this.state.wormholes.includes(gate.id);
    if (!awakened) {
      this.state.wormholes.push(gate.id);
      this.space.pulses.push({ x: gate.x, y: gate.y, r: 24, maxR: 520, life: 1.0 });
      this.hooks.onSound('wormhole');
      this.hooks.onTrack('wormhole', gate.ring);
      this.unlockSecret(gate.id);
      this.hooks.onNotice(`🌀 ${gate.name} AWAKENED! Press [E] anytime to Slipstream Jump for ZERO fuel!`);
      this.hooks.onEvent('guide');
      return { ok: true, action: 'awaken', gate };
    }

    // Zero-fuel Slipstream Jump to next awakened gate (or Outpost Solis orbit if only 1 gate awake!)
    const activeGates = WORMHOLES.filter((id) => this.state.wormholes.includes(id));
    let destName = 'Outpost Solis Orbit';
    if (activeGates.length >= 2) {
      const idx = activeGates.indexOf(gate.id);
      const nextGate = WORMHOLE_DATA[activeGates[(idx + 1) % activeGates.length]];
      this.state.ship.x = nextGate.x;
      this.state.ship.y = nextGate.y + nextGate.radius + 46;
      destName = nextGate.name;
    } else {
      this.state.ship.x = 0;
      this.state.ship.y = 115;
    }
    this.space.vx = 0;
    this.space.vy = 0;
    this.space.autopilot = null;
    this.space.shake = 0.35;
    this.space.pulses.push({ x: this.state.ship.x, y: this.state.ship.y, r: 24, maxR: 480, life: 1.0 });
    this._updateProximity();
    this.hooks.onSound('wormhole');
    this.hooks.onTrack('wormhole', gate.ring);
    this.hooks.onNotice(`🌀 Slipstream Jump complete → ${destName} (0 fuel used)!`);
    this.hooks.onSave(true);
    this.hooks.onEvent('warp', { name: destName });
    return { ok: true, action: 'jump', destination: destName };
  }

  _claimGoldenComet() {
    const c = this.space.comet;
    if (!c) return;
    this.space.comet = null;
    const mastery = this.mastery();
    const mult = mastery.crownAura ? 1.25 : 1;
    const bonusCr = Math.round(c.reward * mult);
    const qty = 3;
    const freeSpace = Math.max(0, cargoCapacity(this.state.upgrades.cargo) - totalMinerals(this.state.cargo));
    const loaded = Math.min(qty, freeSpace);
    const overflow = qty - loaded;
    if (loaded > 0) this.state.cargo[c.mineral] = (this.state.cargo[c.mineral] || 0) + loaded;
    const overflowCr = overflow * MINERAL_DATA[c.mineral].price;
    this.state.cometsCaught = Math.min(LIMITS.comets, this.state.cometsCaught + 1);
    const fuelGain = Math.round(fuelCapacity(this.state.upgrades.fuel) * 0.4);
    this.state.fuel = Math.min(fuelCapacity(this.state.upgrades.fuel), this.state.fuel + fuelGain);
    this._grantBonusCredits(bonusCr + overflowCr);

    this.space.pulses.push({ x: c.x, y: c.y, r: 16, maxR: 380, life: 1.0 });
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const spd = 60 + Math.random() * 140;
      this.space.particles.push({
        x: c.x, y: c.y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
        life: 0.7, maxLife: 0.7, size: 5.5, color: i % 2 ? '#ffe975' : '#63ffea',
      });
    }
    this.hooks.onSound('artifact');
    this.hooks.onTrack('comet', Math.min(34, c.ring));
    const oreTxt = loaded > 0 ? `+${loaded} ${MINERAL_DATA[c.mineral].name}, ` : '';
    this.hooks.onNotice(`☄ GOLDEN COMET INTERCEPTED! ${oreTxt}+${(bonusCr + overflowCr).toLocaleString()} cr & +${fuelGain} fuel!`);
    this.unlockSecret('golden-comet');
    this.hooks.onSave(true);
  }

  _claimSalvagePod(pod) {
    pod.respawn = 65;
    const mastery = this.mastery();
    const mult = mastery.crownAura ? 1.25 : 1;
    const bonusCr = Math.round((115 + pod.ring * 185) * mult);
    const fuelGain = Math.round(fuelCapacity(this.state.upgrades.fuel) * 0.3);
    this.state.fuel = Math.min(fuelCapacity(this.state.upgrades.fuel), this.state.fuel + fuelGain);
    this.state.hull = Math.min(hullCapacity(this.state.upgrades.shield), this.state.hull + 30);
    this.state.podsOpened = Math.min(LIMITS.pods, this.state.podsOpened + 1);
    const oreByRing = ['quartz', 'gold', 'opal', 'ruby', 'solarite', 'voidium'];
    const oreId = oreByRing[Math.min(5, pod.ring - 1)];
    const freeSpace = Math.max(0, cargoCapacity(this.state.upgrades.cargo) - totalMinerals(this.state.cargo));
    const loaded = Math.min(2, freeSpace);
    if (loaded > 0) this.state.cargo[oreId] = (this.state.cargo[oreId] || 0) + loaded;
    this._grantBonusCredits(bonusCr);

    this.space.pulses.push({ x: pod.x, y: pod.y, r: 10, maxR: 220, life: 0.9 });
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const spd = 45 + Math.random() * 95;
      this.space.particles.push({
        x: pod.x, y: pod.y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
        life: 0.55, maxLife: 0.55, size: 4.5, color: i % 2 ? '#ffd26b' : '#6be5ff',
      });
    }
    this.hooks.onSound('deposit');
    this.hooks.onTrack('pod', Math.min(34, pod.ring));
    const oreNote = loaded > 0 ? ` +${loaded} ${MINERAL_DATA[oreId].name}` : '';
    this.hooks.onNotice(`📦 SALVAGE POD CRACKED! +${bonusCr.toLocaleString()} cr,${oreNote} & +${fuelGain} fuel!`);
    this.unlockSecret('solis-hidden-cache');
    this.hooks.onSave(true);
  }

  hasTrainingSonar() {
    return this.tutorialIntro && !this.state.tutorialDone && this.state.upgrades.scanner < 1;
  }

  startTutorialIntro({ resetState = true } = {}) {
    if (resetState) {
      this.bodySeeds = {};
      this.loadState(emptyState());
    }
    this.tutorialIntro = true;
    this.tutorialSonarUsed = false;
    this.state.tutorialDone = false;
    this.state.tutorialStep = 0;
    if (this.state.docked) {
      this.undock();
    }
    // Aim rocket toward Pebble Reach so the holographic target beacon is dead ahead!
    const target = BODY_DATA['pebble-reach'];
    if (target) {
      this.space.angle = Math.atan2(target.y - this.state.ship.y, target.x - this.state.ship.x);
    }
    this.hooks.onEvent('guide');
    return true;
  }

  stopTutorialIntro() {
    this.tutorialIntro = false;
    this.tutorialSonarUsed = false;
    this.hooks.onEvent('guide');
  }

  activeGuide() {
    if (!this.state.tutorialDone) {
      const idx = clamp(this.state.tutorialStep, 0, TUTORIAL_STEPS.length - 1);
      const step = TUTORIAL_STEPS[idx];
      return {
        kind: 'tutorial',
        index: idx,
        total: TUTORIAL_STEPS.length,
        title: step.title,
        mechanicTag: step.mechanicTag,
        detail: step.detail,
        tip: step.tip,
        goalNote: step.goalNote,
        targetKind: step.targetKind,
        targetId: step.targetId,
        reward: step.reward,
        tutorialIntro: this.tutorialIntro,
        trainingSonar: this.hasTrainingSonar(),
        tutorialSonarUsed: this.tutorialSonarUsed,
      };
    }
    if (this.state.questIndex < QUEST_CHAIN.length) {
      const q = QUEST_CHAIN[this.state.questIndex];
      return {
        kind: 'quest',
        index: this.state.questIndex,
        total: QUEST_CHAIN.length,
        id: q.id,
        title: q.title,
        detail: q.detail,
        tip: q.tip,
        targetKind: q.targetKind,
        targetId: q.targetId,
        reward: q.reward,
      };
    }
    return {
      kind: 'mastery',
      index: QUEST_CHAIN.length,
      total: QUEST_CHAIN.length,
      title: 'Starbore Sovereign',
      detail: `Chart all ${ALL_BODIES.length} worlds, recover all 12 Precursor Relics, and max out all 14 ship & gear systems!`,
      tip: 'Use Subspace Warp Drive [M] and Deep Sonar [Q] to hunt the rarest Ring 6 relics.',
      targetKind: null,
      targetId: null,
      reward: 0,
    };
  }

  skipTutorial() {
    if (this.state.tutorialDone) return false;
    this.state.tutorialDone = true;
    this.state.tutorialStep = LIMITS.tutorialStep;
    this.tutorialIntro = false;
    this._checkQuests();
    this.hooks.onNotice('Tutorial skipped — Frontier Campaign Quests unlocked!');
    this.hooks.onSave(false);
    this.hooks.onEvent('guide');
    return true;
  }

  restartTutorial() {
    this.state.tutorialDone = false;
    this.state.tutorialStep = 0;
    this.hooks.onNotice('Getting Started Tutorial reactivated!');
    this.hooks.onSave(false);
    this.hooks.onEvent('guide');
    return true;
  }

  _grantBonusCredits(amount) {
    if (!amount || amount <= 0) return;
    this.state.credits = Math.min(LIMITS.credits, this.state.credits + amount);
    this.state.lifetimeEarned = Math.min(LIMITS.earned, this.state.lifetimeEarned + amount);
    this.state.best = recordsFromState(this.state);
    this._checkRankUp();
  }

  _checkRankUp() {
    const info = rankForEarnings(this.state.lifetimeEarned);
    if (info.current.level > this._lastRankLevel) {
      this._lastRankLevel = info.current.level;
      this.hooks.onSound('artifact');
      this.hooks.onNotice(`RANK UP! Promoted to Rank ${info.current.level}: ${info.current.title}!`);
      this.hooks.onEvent('rankUp', info.current);
    }
  }

  _advanceTutorialTo(completedStep) {
    if (this.state.tutorialDone) return false;
    if (completedStep < this.state.tutorialStep) return false;
    let advanced = false;
    while (!this.state.tutorialDone && this.state.tutorialStep <= completedStep && this.state.tutorialStep < TUTORIAL_STEPS.length) {
      const idx = this.state.tutorialStep;
      const step = TUTORIAL_STEPS[idx];
      this.state.tutorialStep = idx + 1;
      advanced = true;
      if (step.reward > 0) {
        this._grantBonusCredits(step.reward);
      }
      if (this.state.tutorialStep >= TUTORIAL_STEPS.length) {
        const wasIntroMode = this.tutorialIntro;
        this.state.tutorialDone = true;
        this.tutorialIntro = false;
        this.hooks.onSound('contract');
        this.hooks.onTrack('quest', 0);
        this.hooks.onNotice(`Getting Started Complete (+${step.reward} cr)! 14 Frontier Quests unlocked!`);
        this.hooks.onCheckpoint();
        this._checkQuests();
        if (wasIntroMode) {
          this.hooks.onEvent('tutorialGraduated');
        }
      } else {
        this.hooks.onSound('discover');
        const nextStep = TUTORIAL_STEPS[this.state.tutorialStep];
        this.hooks.onNotice(`Guide ${idx + 1}/${TUTORIAL_STEPS.length} complete (+${step.reward} cr)! Next: ${nextStep.title}`);
      }
    }
    if (advanced) {
      this.hooks.onSave(true);
      this.hooks.onEvent('guide');
    }
    return advanced;
  }

  _checkQuests() {
    if (!this.state.tutorialDone) return false;
    let completedAny = false;
    while (this.state.questIndex < QUEST_CHAIN.length) {
      const q = QUEST_CHAIN[this.state.questIndex];
      if (!q.check(this.state)) break;
      this.state.questIndex++;
      completedAny = true;
      this._grantBonusCredits(q.reward);
      this.hooks.onSound('contract');
      this.hooks.onTrack('quest', Math.min(32, this.state.questIndex));
      this.hooks.onNotice(`Quest ${this.state.questIndex}/${QUEST_CHAIN.length} Complete: ${q.title} (+${q.reward.toLocaleString()} cr)!`);
      this.hooks.onEvent('quest', q);
    }
    if (completedAny) {
      this.hooks.onCheckpoint();
      this.hooks.onSave(true);
      this.hooks.onEvent('guide');
    }
    return completedAny;
  }

  // ---------- Space, Warp & Station Actions ----------

  undock() {
    if (!this.state.docked) return false;
    const station = STATION_DATA[this.state.station] || STATION_DATA.solis;
    this.state.docked = false;
    this.state.ship.x = station.x;
    this.state.ship.y = station.y + station.radius + 42;
    this.space.vx = 0;
    this.space.vy = 36;
    this.space.angle = Math.PI / 2;
    this.space.autopilot = null;
    this._updateProximity();
    this.hooks.onSound('launch');
    this.hooks.onSave(false);
    this.hooks.onEvent('undock', station);
    return true;
  }

  dockAt(stationId = null) {
    if (this.mode !== 'space') return false;
    const target = stationId ? STATION_DATA[stationId] : this.space.nearbyStation;
    if (!target) return false;
    const dist = Math.hypot(this.state.ship.x - target.x, this.state.ship.y - target.y);
    if (dist > target.dockRadius + 40) return false;
    this.state.docked = true;
    this.state.station = target.id;
    const newStation = !this.state.discoveredStations.includes(target.id);
    if (newStation) {
      this.state.discoveredStations.push(target.id);
      this.hooks.onNotice(`Discovered orbital market: ${target.name} (${target.tag})!`);
    }
    this.state.ship.x = target.x;
    this.state.ship.y = target.y;
    this.space.vx = 0;
    this.space.vy = 0;
    this.space.autopilot = null;
    if (!this.state.tutorialDone && this.state.tutorialStep === 4) {
      this._advanceTutorialTo(4);
    }
    this._checkQuests();
    this.hooks.onSound('dock');
    this.hooks.onCheckpoint();
    this.hooks.onSave(true);
    this.hooks.onEvent('dock', target);
    return true;
  }

  canWarpTo(targetKind, targetId) {
    if (this.mode !== 'space' || this.state.landed) {
      return { ok: false, cost: 0, reason: 'Launch into space before warping.' };
    }
    const warpLv = this.state.upgrades.warp || 0;
    if (warpLv < 1) {
      return { ok: false, cost: 0, reason: 'Install Subspace Warp Drive in Shipyard.' };
    }
    if (targetKind === 'station') {
      const station = STATION_DATA[targetId];
      if (!station) return { ok: false, cost: 0, reason: 'Unknown station.' };
      if (this.state.docked && this.state.station === targetId) {
        return { ok: false, cost: 0, reason: 'Already docked at this station.' };
      }
      if (!this.state.discoveredStations.includes(targetId)) {
        return { ok: false, cost: 0, reason: 'Fly to & dock at this base once to lock its warp beacon.' };
      }
      const req = station.warpReq || 1;
      if (warpLv < req) {
        return { ok: false, cost: 0, reason: `Requires Warp Drive Lv ${req}.` };
      }
      const dist = Math.hypot(station.x - this.state.ship.x, station.y - this.state.ship.y);
      const eff = 1 - (warpLv - 1) * 0.14;
      const cost = Math.max(8, Math.round((dist / 130) * eff));
      if (this.state.fuel < cost) {
        return { ok: false, cost, reason: `Requires ${cost} fuel (have ${Math.floor(this.state.fuel)}).` };
      }
      return { ok: true, cost };
    }
    if (targetKind === 'body') {
      const body = BODY_DATA[targetId];
      if (!body) return { ok: false, cost: 0, reason: 'Unknown world.' };
      if (warpLv < 4) {
        return { ok: false, cost: 0, reason: 'Requires Warp Drive Lv 4 (Star Hopper) to warp directly to asteroids.' };
      }
      if (!this.state.discovered.includes(targetId)) {
        return { ok: false, cost: 0, reason: 'Chart this world first before locking warp coordinates.' };
      }
      const dist = Math.hypot(body.x - this.state.ship.x, body.y - this.state.ship.y);
      const cost = Math.max(12, Math.round((dist / 145) * 0.58));
      if (this.state.fuel < cost) {
        return { ok: false, cost, reason: `Requires ${cost} fuel (have ${Math.floor(this.state.fuel)}).` };
      }
      return { ok: true, cost };
    }
    return { ok: false, cost: 0, reason: 'Invalid warp target.' };
  }

  warpTo(targetKind, targetId) {
    const check = this.canWarpTo(targetKind, targetId);
    if (!check.ok) {
      this.hooks.onSound('clang');
      if (check.reason) this.hooks.onNotice(check.reason);
      return false;
    }
    this.state.fuel = Math.max(0, this.state.fuel - check.cost);
    this.space.vx = 0;
    this.space.vy = 0;
    this.space.autopilot = null;

    if (targetKind === 'station') {
      const st = STATION_DATA[targetId];
      this.state.docked = true;
      this.state.station = st.id;
      this.state.ship.x = st.x;
      this.state.ship.y = st.y;
      this.space.pulses.push({ x: st.x, y: st.y, r: 20, maxR: 420, life: 1.0 });
      this.hooks.onSound('teleport');
      this.hooks.onTrack('warp', Math.min(32, st.ring));
      this.hooks.onNotice(`Subspace Warp complete — docked at ${st.name}! (-${check.cost} fuel)`);
      if (!this.state.tutorialDone && this.state.tutorialStep === 4) {
        this._advanceTutorialTo(4);
      }
      this._checkQuests();
      this.hooks.onCheckpoint();
      this.hooks.onSave(true);
      this.hooks.onEvent('dock', st);
      return true;
    }

    const body = BODY_DATA[targetId];
    this.state.docked = false;
    this.state.ship.x = body.x;
    this.state.ship.y = body.y - body.radius - 42;
    this.space.angle = Math.PI / 2;
    this._updateProximity();
    this.space.pulses.push({ x: this.state.ship.x, y: this.state.ship.y, r: 20, maxR: 380, life: 1.0 });
    this.hooks.onSound('teleport');
    this.hooks.onTrack('warp', Math.min(32, body.zone));
    this.hooks.onNotice(`Subspace Warp complete — arrived above ${body.name}! (-${check.cost} fuel)`);
    this.hooks.onSave(true);
    this.hooks.onEvent('warp', body);
    return true;
  }

  setAutopilot(x, y, targetId = null, targetKind = null) {
    if (this.mode !== 'space' || this.state.docked) return;
    this.space.autopilot = { x, y, targetId, targetKind };
  }

  emergencyTow() {
    if (this.mode !== 'space' || this.state.docked) return false;
    const { station } = nearestStation(this.state.ship.x, this.state.ship.y);
    const fee = this.state.credits < 20 ? 0 : Math.min(120, Math.floor(this.state.credits * 0.15));
    this.state.credits = Math.max(0, this.state.credits - fee);
    this.state.station = station.id;
    if (!this.state.discoveredStations.includes(station.id)) {
      this.state.discoveredStations.push(station.id);
    }
    this.state.docked = true;
    this.state.ship.x = station.x;
    this.state.ship.y = station.y;
    this.state.fuel = Math.max(this.state.fuel, Math.round(fuelCapacity(this.state.upgrades.fuel) * 0.45));
    this.state.hull = Math.max(this.state.hull, Math.round(hullCapacity(this.state.upgrades.shield) * 0.6));
    this.space.vx = 0;
    this.space.vy = 0;
    this.space.autopilot = null;
    this.hooks.onSound('tow');
    this.hooks.onTrack('tow', 0);
    this.hooks.onNotice(
      fee > 0
        ? `Towed safely to ${station.name} (-${fee} cr). Emergency fuel loaded.`
        : `Emergency tow to ${station.name} (waived). Reserve fuel loaded.`,
    );
    this._checkQuests();
    this.hooks.onSave(true);
    this.hooks.onEvent('dock', station);
    return true;
  }

  landOnBody(bodyId = null, { freshSite = false } = {}) {
    if (this.mode !== 'space' || this.state.docked) return false;
    const body = bodyId ? BODY_DATA[bodyId] : this.space.nearbyBody;
    if (!body) return false;
    const dist = Math.hypot(this.state.ship.x - body.x, this.state.ship.y - body.y);
    if (dist > body.radius + 135) return false;

    if (!this.state.discovered.includes(body.id)) {
      this.state.discovered.push(body.id);
    }
    const prevSeed = this.bodySeeds[body.id];
    const seed = freshSite || !prevSeed
      ? deterministicSeed(body.id, this.state.tripsCompleted, (prevSeed || 0) + 1)
      : prevSeed;
    this.bodySeeds[body.id] = seed;

    const map = generateAsteroidMap(body.id, seed, { claimedArtifacts: this.state.artifacts });
    const startPx = PAD_CENTER_X + 1.15;
    const startPy = SURFACE_ROW - 0.5;
    revealAround(map, startPx, startPy, lampRadius(this.state.upgrades.lamp) + 0.8);

    this.state.ship.x = body.x;
    this.state.ship.y = body.y - body.radius - 26;
    this.state.landed = {
      bodyId: body.id,
      seed,
      dug: encodeBits(map.dug),
      scanned: encodeBits(map.scanned),
      pack: emptyMinerals(),
      px: startPx,
      py: startPy,
      charges: maxCharges(this.state.upgrades.breacher),
      suitShield: hullCapacity(this.state.upgrades.shield),
    };
    this._hydrateLanded(this.state.landed);
    // In Tutorial Introduction Mode on Pebble Reach, guarantee a rich shallow training vein & scannable secret cache!
    if (this.tutorialIntro && !this.state.tutorialDone && body.id === 'pebble-reach' && this.dig.map) {
      const m = this.dig.map;
      const col = Math.floor(startPx);
      const trainingOres = ['quartz', 'copper', 'quartz', 'iron'];
      for (let i = 0; i < trainingOres.length; i++) {
        const r = SURFACE_ROW + i;
        if (!inBounds(col, r)) continue;
        const idx = tileIndex(col, r);
        if (m.rock[idx] === ROCK.EMPTY) m.rock[idx] = ROCK.REGOLITH;
        else if (m.rock[idx] !== ROCK.REGOLITH) m.rock[idx] = ROCK.REGOLITH;
        if (!m.mineral[idx]) m.totalOre++;
        m.mineral[idx] = trainingOres[i];
      }
      // Guarantee a scannable buried motherlode pocket 6 rows below for the Training Sonar [Q] demo!
      for (const dc of [-1, 0, 1]) {
        const sc = clamp(col + dc, 2, GRID_COLS - 3);
        const sr = SURFACE_ROW + 6;
        if (inBounds(sc, sr)) {
          const sIdx = tileIndex(sc, sr);
          if (m.rock[sIdx] === ROCK.EMPTY) m.rock[sIdx] = ROCK.REGOLITH;
          if (!m.mineral[sIdx]) m.totalOre++;
          m.mineral[sIdx] = 'quartz';
          m.secret[sIdx] = 1;
        }
      }
    }
    this.mode = 'dig';
    this.space.vx = 0;
    this.space.vy = 0;
    this.space.autopilot = null;
    this.clearInput();

    this.hooks.onSound('land');
    this.hooks.onTrack('land', Math.min(32, body.zone));
    this.hooks.onNotice(`Landed on ${body.name}. Dig for minerals and bring them back to the rocket!`);
    if (!this.state.tutorialDone && this.state.tutorialStep <= 1) {
      this._advanceTutorialTo(1);
    }
    this._checkQuests();
    this.hooks.onSave(true);
    this.hooks.onEvent('land', body);
    return true;
  }

  launchFromAsteroid() {
    if (this.mode !== 'dig' || !this.state.landed) return false;
    const body = BODY_DATA[this.state.landed.bodyId] || BODY_DATA['pebble-reach'];
    // Transfer any remaining pack items that fit into rocket cargo before liftoff
    const transferred = this._depositPackToRocket(false);
    const remainingPack = totalMinerals(this.state.landed.pack);

    this.state.landed = null;
    this.dig.map = null;
    this.mode = 'space';
    this.state.ship.x = body.x;
    this.state.ship.y = body.y - body.radius - 58;
    this.space.vx = 0;
    this.space.vy = -78;
    this.space.angle = -Math.PI / 2;
    this.space.autopilot = null;
    this.space.shake = 0.25;
    this.clearInput();
    this._updateProximity();

    for (let i = 0; i < 18; i++) {
      const a = Math.PI / 2 + (Math.random() - 0.5) * 1.1;
      const spd = 40 + Math.random() * 110;
      this.space.particles.push({
        x: this.state.ship.x,
        y: this.state.ship.y + 16,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        life: 0.45 + Math.random() * 0.4,
        maxLife: 0.85,
        size: 3 + Math.random() * 4,
        color: i % 2 ? '#ffae42' : '#7ae7ff',
      });
    }

    this.hooks.onSound('launch');
    this.hooks.onTrack('launch', Math.min(32, body.zone));
    if (transferred > 0) {
      this.hooks.onNotice(`Liftoff! Loaded ${transferred} ore into rocket hold. Fly to a market to sell.`);
    } else if (remainingPack > 0) {
      this.hooks.onNotice(`Liftoff! Rocket hold full — fly to the nearest market to sell.`);
    } else {
      this.hooks.onNotice(`Launched from ${body.name}.`);
    }
    this.hooks.onCheckpoint();
    this.hooks.onSave(true);
    this.hooks.onEvent('launch', body);
    return true;
  }

  recallToRocket() {
    if (this.mode !== 'dig' || !this.state.landed) return false;
    this.state.landed.px = PAD_CENTER_X + 0.5;
    this.state.landed.py = SURFACE_ROW - 0.5;
    this.state.landed.suitShield = hullCapacity(this.state.upgrades.shield);
    if (this.state.upgrades.breacher >= 4) {
      this.state.landed.charges = maxCharges(this.state.upgrades.breacher);
    }
    this.dig.vx = 0;
    this.dig.vy = 0;
    this.dig.jetFuel = jetpackStats(this.state.upgrades.jetpack).maxFuel;
    this.dig.drillTarget = null;
    this.dig.nearRocket = true;
    this._depositPackToRocket(true);
    this.hooks.onSound('teleport');
    this.hooks.onNotice('Emergency tether hoisted you back to the Rocket Pad.');
    this.hooks.onSave(false);
    return true;
  }

  // ---------- Market & Shipyard Transactions ----------

  sellCargo(mineralId = 'all') {
    if (!this.state.docked) return { sold: 0, payout: 0, contractBonus: 0, totalGain: 0 };
    const mastery = this.mastery();
    const surgeId = this.space.marketSurge?.mineral || null;
    const { prices } = stationPrices(this.state.station, this.state.marketSeed, this.state.upgrades.refinery, mastery.relicSalePct, surgeId);
    const list = mineralId === 'all' ? MINERALS : MINERALS.includes(mineralId) ? [mineralId] : [];
    let sold = 0;
    let payout = 0;
    let contractBonus = 0;

    for (const id of list) {
      const qty = this.state.cargo[id] || 0;
      if (qty <= 0) continue;
      sold += qty;
      payout += qty * prices[id].unit;
      this.state.cargo[id] = 0;

      // Advance delivery contract if matching mineral at listed station
      if (this.state.contract && this.state.contract.mineral === id) {
        if (this.state.contract.station === this.state.station) {
          this.state.contract.progress = Math.min(this.state.contract.target, this.state.contract.progress + qty);
        }
      }
    }

    if (sold <= 0) return { sold: 0, payout: 0, contractBonus: 0, totalGain: 0 };

    if (this.state.contract && this.state.contract.progress >= this.state.contract.target) {
      contractBonus = this.state.contract.reward;
      this.state.contractsDone = Math.min(LIMITS.contracts, this.state.contractsDone + 1);
      this.hooks.onTrack('contract', Math.min(32, this.state.contractsDone));
      this.state.contract = generateContract(this.state);
    }

    const totalGain = payout + contractBonus;
    this.state.credits = Math.min(LIMITS.credits, this.state.credits + totalGain);
    this.state.lifetimeEarned = Math.min(LIMITS.earned, this.state.lifetimeEarned + totalGain);
    this.state.bestHaul = Math.max(this.state.bestHaul, Math.min(LIMITS.haul, totalGain));
    this.state.tripsCompleted = Math.min(LIMITS.trips, this.state.tripsCompleted + 1);
    this.state.marketSeed = (this.state.marketSeed % LIMITS.marketSeed) + 1;
    this.state.best = recordsFromState(this.state);

    this.hooks.onSound(contractBonus > 0 ? 'contract' : 'sell');
    this.hooks.onTrack('sell', Math.min(32, sold));
    this._checkRankUp();
    if (!this.state.tutorialDone && this.state.tutorialStep === 5) {
      this._advanceTutorialTo(5);
    }
    this._checkQuests();
    this.hooks.onCheckpoint();
    this.hooks.onSave(true);
    this.hooks.onEvent('sell', { sold, payout, contractBonus, totalGain });
    return { sold, payout, contractBonus, totalGain };
  }

  refuelAndRepair() {
    if (!this.state.docked) return { cost: 0, fueled: 0, repaired: 0 };
    const station = STATION_DATA[this.state.station] || STATION_DATA.solis;
    const maxF = fuelCapacity(this.state.upgrades.fuel);
    const maxH = hullCapacity(this.state.upgrades.shield);
    const missFuel = Math.max(0, maxF - this.state.fuel);
    const missHull = Math.max(0, maxH - this.state.hull);

    // Free emergency safety fuel if completely broke so you can never soft-lock
    if (this.state.credits < 10 && this.state.fuel < 45) {
      const freeFuel = Math.min(maxF, 55) - this.state.fuel;
      this.state.fuel += Math.max(0, freeFuel);
      this.state.hull = Math.max(this.state.hull, Math.round(maxH * 0.5));
      this.hooks.onSound('refuel');
      this.hooks.onSave(false);
      return { cost: 0, fueled: Math.round(freeFuel), repaired: 0 };
    }

    const fullCost = Math.ceil(missFuel * station.fuelPrice + missHull * station.repairPrice);
    if (fullCost <= 0) return { cost: 0, fueled: 0, repaired: 0 };

    const spend = Math.min(this.state.credits, fullCost);
    const ratio = spend / fullCost;
    const fueled = missFuel * ratio;
    const repaired = missHull * ratio;
    this.state.credits -= spend;
    this.state.fuel = Math.min(maxF, this.state.fuel + fueled);
    this.state.hull = Math.min(maxH, this.state.hull + repaired);
    if (ratio >= 0.999) {
      this.state.fuel = maxF;
      this.state.hull = maxH;
    }
    this.hooks.onSound('refuel');
    this.hooks.onSave(false);
    this.hooks.onEvent('refuel', { cost: spend, fueled, repaired });
    return { cost: spend, fueled: Math.round(fueled), repaired: Math.round(repaired) };
  }

  buyUpgrade(upgradeId) {
    if (!this.state.docked) return { ok: false, reason: 'Dock at a station to upgrade.' };
    const def = UPGRADE_DATA[upgradeId];
    if (!def) return { ok: false, reason: 'Unknown upgrade.' };
    const current = this.state.upgrades[upgradeId];
    const cost = nextUpgradeCost(upgradeId, current);
    if (cost === null) return { ok: false, reason: 'Already at maximum tier.' };
    if (this.state.credits < cost) return { ok: false, reason: 'Not enough credits.' };

    this.state.credits -= cost;
    this.state.upgrades[upgradeId] = current + 1;

    // Immediately top off expanded tanks/shield on purchase as a gratifying bonus
    if (upgradeId === 'fuel') this.state.fuel = fuelCapacity(this.state.upgrades.fuel);
    if (upgradeId === 'shield') this.state.hull = hullCapacity(this.state.upgrades.shield);

    const tier = this.state.upgrades[upgradeId];
    this.hooks.onSound('upgrade');
    this.hooks.onTrack('upgrade', Math.min(32, tier));
    if (!this.state.tutorialDone && this.state.tutorialStep === 6) {
      this._advanceTutorialTo(6);
    }
    this._checkQuests();
    this.hooks.onCheckpoint();
    this.hooks.onSave(true);
    this.hooks.onEvent('upgrade', { id: upgradeId, level: tier, cost });
    return { ok: true, id: upgradeId, level: tier, cost };
  }

  // ---------- Special Equipment Abilities ----------

  triggerScan() {
    const loaned = this.hasTrainingSonar();
    const lv = Math.max(this.state.upgrades.scanner, loaned ? 1 : 0);
    if (lv < 1) {
      this.hooks.onSound('clang');
      this.hooks.onNotice('Buy the Deep Sonar Scanner at a Station Workshop to scan! [Q]');
      return false;
    }
    if (this.mode === 'dig' && this.dig.map && this.state.landed) {
      if (this.dig.scanCooldown > 0) return false;
      this.dig.scanCooldown = 3.0;
      const radius = 7 + lv * 3.8;
      const foundSecrets = revealAround(this.dig.map, this.state.landed.px, this.state.landed.py, radius, { sonar: true });
      this.dig.pulses.push({
        x: this.state.landed.px,
        y: this.state.landed.py,
        r: 0.4,
        maxR: radius,
        life: 1.0,
      });
      this.hooks.onSound('scan');
      this.hooks.onTrack('scan', Math.min(32, lv));
      if (loaned && !this.tutorialSonarUsed) {
        this.tutorialSonarUsed = true;
        this.hooks.onNotice(
          `Training Sonar [Q] illuminated ${Math.max(1, foundSecrets)} buried treasure signature(s) through solid rock! Buy Deep Sonar at any Shipyard!`,
        );
        this.hooks.onEvent('guide');
      } else {
        this.hooks.onNotice(
          foundSecrets > 0
            ? `Sonar ping detected ${foundSecrets} hidden mineral/vault signature${foundSecrets === 1 ? '' : 's'}!`
            : 'Sonar sweep complete — nearby strata mapped.',
        );
      }
      this.hooks.onSave(false);
      return true;
    }
    if (this.mode === 'space' && !this.state.docked) {
      if (this.space.scanCooldown > 0) return false;
      this.space.scanCooldown = 3.2;
      const range = 2000 + lv * 1750;
      let discoveredCount = 0;
      for (const body of ALL_BODIES) {
        if (body.hiddenScanner > lv) continue;
        const d = Math.hypot(body.x - this.state.ship.x, body.y - this.state.ship.y);
        if (d <= range && !this.state.discovered.includes(body.id)) {
          this.state.discovered.push(body.id);
          discoveredCount++;
        }
      }
      // Sonar also detects nearby Dormant Wormhole Gates!
      let gateHint = '';
      for (const gate of ALL_WORMHOLES) {
        const gd = Math.hypot(gate.x - this.state.ship.x, gate.y - this.state.ship.y);
        if (gd <= range && !this.state.wormholes.includes(gate.id)) {
          gateHint = ` Anomaly ring detected: ${gate.name} (${Math.round(gd)}m)!`;
          break;
        }
      }
      this.space.pulses.push({
        x: this.state.ship.x,
        y: this.state.ship.y,
        r: 20,
        maxR: Math.min(2200, range * 0.42),
        life: 1.0,
      });
      this.hooks.onSound('scan');
      this.hooks.onTrack('scan', Math.min(34, lv));
      this.hooks.onNotice(
        discoveredCount > 0
          ? `Deep-Space Sonar locked onto ${discoveredCount} uncharted signal${discoveredCount === 1 ? '' : 's'}!${gateHint}`
          : gateHint
            ? `Deep-Space Sonar ping:${gateHint}`
            : 'Deep-Space Sonar sweep clear — check Star Map [M] for distant rings.',
      );
      if (discoveredCount > 0) {
        this._checkQuests();
        this.hooks.onSave(false);
      }
      return true;
    }
    return false;
  }

  deployBreacher() {
    if (this.mode !== 'dig' || !this.state.landed || !this.dig.map) return false;
    const lv = this.state.upgrades.breacher;
    if (lv < 1) {
      this.hooks.onSound('clang');
      this.hooks.onNotice('Buy the Seismic Breacher at a Station Workshop to shatter Sealed Vaults! [F]');
      return false;
    }
    if (this.state.landed.charges <= 0) {
      this.hooks.onSound('clang');
      this.hooks.onNotice(
        lv >= 4
          ? 'Out of Seismic Charges — step back to your parked Rocket Hatch to reload!'
          : 'Out of Seismic Charges — relaunch or upgrade Breacher to Lv 4 for hatch reloads.',
      );
      return false;
    }
    this.state.landed.charges--;
    this.dig.charges.push({
      x: this.state.landed.px,
      y: this.state.landed.py,
      fuse: 1.15,
      maxFuse: 1.15,
      radius: lv >= 5 ? 3.25 : lv >= 3 ? 2.65 : lv >= 2 ? 2.15 : 1.75,
    });
    this.hooks.onSound('chargePlace');
    this.hooks.onTrack('breach', Math.min(32, lv));
    this.hooks.onNotice(`Seismic Charge armed! Step back (${this.state.landed.charges} left).`);
    return true;
  }

  // ---------- Frame Step ----------

  step(rawDt) {
    const dt = Math.min(0.05, Math.max(0, rawDt));
    this.time += dt;
    if (this.mode === 'space') {
      this._stepSpace(dt);
    } else {
      this._stepDig(dt);
    }
  }

  _stepSpace(dt) {
    const sp = this.space;
    sp.shake = Math.max(0, sp.shake - dt * 1.8);
    sp.scanCooldown = Math.max(0, sp.scanCooldown - dt);

    // Update pulses, particles & popups even while docked
    for (let i = sp.pulses.length - 1; i >= 0; i--) {
      const p = sp.pulses[i];
      p.life -= dt * 0.72;
      p.r = p.maxR * (1 - p.life);
      if (p.life <= 0) sp.pulses.splice(i, 1);
    }
    for (let i = sp.particles.length - 1; i >= 0; i--) {
      const p = sp.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) sp.particles.splice(i, 1);
    }
    for (let i = sp.popups.length - 1; i >= 0; i--) {
      const p = sp.popups[i];
      p.y -= 26 * dt;
      p.life -= dt;
      if (p.life <= 0) sp.popups.splice(i, 1);
    }

    if (this.state.docked) {
      sp.thrusting = false;
      sp.boosting = false;
      if (sp.marketSurge) {
        sp.marketSurge.remaining -= dt;
        if (sp.marketSurge.remaining <= 0) sp.marketSurge = null;
      }
      return;
    }

    // Tick Solar Market Surge timer
    if (sp.marketSurge) {
      sp.marketSurge.remaining -= dt;
      if (sp.marketSurge.remaining <= 0) sp.marketSurge = null;
    } else {
      sp.surgeTimer -= dt;
      if (sp.surgeTimer <= 0 && this.state.tripsCompleted >= 1) {
        this.triggerMarketSurge();
        sp.surgeTimer = 115 + Math.random() * 45;
      }
    }

    // Tick Blazing Golden Comet spawning & flight!
    if (sp.comet) {
      const c = sp.comet;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.life -= dt;
      if (Math.random() < 0.85) {
        sp.particles.push({
          x: c.x + (Math.random() - 0.5) * 14,
          y: c.y + (Math.random() - 0.5) * 14,
          vx: -c.vx * 0.18 + (Math.random() - 0.5) * 30,
          vy: -c.vy * 0.18 + (Math.random() - 0.5) * 30,
          life: 0.55,
          maxLife: 0.55,
          size: 4.8,
          color: Math.random() < 0.5 ? '#ffe878' : '#78ffec',
        });
      }
      if (Math.hypot(this.state.ship.x - c.x, this.state.ship.y - c.y) <= 84) {
        this._claimGoldenComet();
      } else if (c.life <= 0) {
        sp.comet = null;
        this.hooks.onNotice('The Golden Comet faded into deep space — keep your eyes peeled for the next one!');
      }
    } else {
      sp.cometTimer -= dt;
      if (sp.cometTimer <= 0 && (this.state.tutorialDone || this.state.tripsCompleted >= 1)) {
        this.spawnGoldenComet();
        sp.cometTimer = 68 + Math.random() * 34;
      }
    }

    // Tick Drifting Salvage Pods!
    for (const pod of sp.pods) {
      if (pod.respawn > 0) {
        pod.respawn = Math.max(0, pod.respawn - dt);
        continue;
      }
      if (Math.hypot(this.state.ship.x - pod.x, this.state.ship.y - pod.y) <= 70) {
        this._claimSalvagePod(pod);
      }
    }

    const mastery = this.mastery();
    const rawStats = thrusterStats(this.state.upgrades.thrusters);
    const stats = {
      ...rawStats,
      maxSpeed: rawStats.maxSpeed * mastery.thrustSpeedMult,
      accel: rawStats.accel * mastery.thrustSpeedMult,
    };
    let ix = (this.input.right ? 1 : 0) - (this.input.left ? 1 : 0) + this.input.stickX;
    let iy = (this.input.down ? 1 : 0) - (this.input.up ? 1 : 0) + this.input.stickY;
    const manualMag = Math.hypot(ix, iy);

    if (manualMag > 0.08) {
      sp.autopilot = null;
      if (manualMag > 1) {
        ix /= manualMag;
        iy /= manualMag;
      }
    } else if (sp.autopilot) {
      const dx = sp.autopilot.x - this.state.ship.x;
      const dy = sp.autopilot.y - this.state.ship.y;
      const dist = Math.hypot(dx, dy);
      const arrivalDist =
        sp.autopilot.targetKind === 'body' && BODY_DATA[sp.autopilot.targetId]
          ? BODY_DATA[sp.autopilot.targetId].radius + 62
          : sp.autopilot.targetKind === 'station' && STATION_DATA[sp.autopilot.targetId]
            ? STATION_DATA[sp.autopilot.targetId].dockRadius * 0.72
            : 38;
      if (dist <= arrivalDist) {
        const { targetId, targetKind } = sp.autopilot;
        sp.autopilot = null;
        if (targetKind === 'station' && targetId) this.dockAt(targetId);
        else if (targetKind === 'body' && targetId) this.landOnBody(targetId);
        return;
      }
      const scale = clamp(dist / 130, 0.35, 1);
      ix = (dx / dist) * scale;
      iy = (dy / dist) * scale;
    }

    const thrustMag = Math.min(1, Math.hypot(ix, iy));
    const hasFuel = this.state.fuel > 0.01;
    const boosting = !!(this.input.boost && hasFuel && thrustMag > 0.1);
    sp.thrusting = hasFuel && thrustMag > 0.08;
    sp.boosting = boosting;

    if (sp.thrusting) {
      const mult = boosting ? stats.boostMult : 1;
      this.space.vx += ix * stats.accel * mult * dt;
      this.space.vy += iy * stats.accel * mult * dt;

      const targetAngle = Math.atan2(iy, ix);
      let diff = targetAngle - sp.angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      sp.angle += diff * Math.min(1, dt * 11);

      const burn = stats.burnRate * thrustMag * (boosting ? 1.55 : 1) * dt;
      this.state.fuel = Math.max(0, this.state.fuel - burn);

      // Exhaust particles
      if (Math.random() < (boosting ? 0.95 : 0.7)) {
        const backX = this.state.ship.x - Math.cos(sp.angle) * 20;
        const backY = this.state.ship.y - Math.sin(sp.angle) * 20;
        const spread = (Math.random() - 0.5) * 0.45;
        const pSpd = (boosting ? 190 : 120) + Math.random() * 60;
        sp.particles.push({
          x: backX,
          y: backY,
          vx: this.space.vx * 0.25 - Math.cos(sp.angle + spread) * pSpd,
          vy: this.space.vy * 0.25 - Math.sin(sp.angle + spread) * pSpd,
          life: boosting ? 0.38 : 0.28,
          maxLife: boosting ? 0.38 : 0.28,
          size: boosting ? 5.2 : 3.6,
          color: boosting ? '#66f3ff' : (Math.random() < 0.5 ? '#ffaa44' : '#ffe27a'),
        });
      }
    }

    // Solar Fuel Scoop passive regeneration (full rate when coasting, 25% trickle under thrust)
    const scoopLv = this.state.upgrades.scoop || 0;
    if (scoopLv > 0) {
      const maxF = fuelCapacity(this.state.upgrades.fuel);
      if (this.state.fuel < maxF) {
        const rate = scoopRate(scoopLv) * (sp.thrusting ? 0.25 : 1.0);
        this.state.fuel = Math.min(maxF, this.state.fuel + rate * dt);
      }
    }

    // Gentle inertial stabilization
    const damp = Math.exp(-stats.drag * dt);
    sp.vx *= damp;
    sp.vy *= damp;

    const maxSpd = stats.maxSpeed * (boosting ? stats.boostMult : 1);
    const spd = Math.hypot(sp.vx, sp.vy);
    if (spd > maxSpd) {
      sp.vx = (sp.vx / spd) * maxSpd;
      sp.vy = (sp.vy / spd) * maxSpd;
    }

    this.state.ship.x += sp.vx * dt;
    this.state.ship.y += sp.vy * dt;

    // Soft world boundary cushion
    const r = Math.hypot(this.state.ship.x, this.state.ship.y);
    if (r > WORLD_RADIUS - 200) {
      const pull = (r - (WORLD_RADIUS - 200)) / 200;
      const nx = this.state.ship.x / r;
      const ny = this.state.ship.y / r;
      sp.vx -= nx * 420 * pull * dt;
      sp.vy -= ny * 420 * pull * dt;
      if (r > WORLD_RADIUS - 20) {
        this.state.ship.x = nx * (WORLD_RADIUS - 20);
        this.state.ship.y = ny * (WORLD_RADIUS - 20);
      }
    }

    // Soft elastic bounce off asteroid rock cores so you never clip through them
    for (const body of ALL_BODIES) {
      const dx = this.state.ship.x - body.x;
      const dy = this.state.ship.y - body.y;
      const d = Math.hypot(dx, dy);
      const minD = body.radius + 22;
      if (d > 0.01 && d < minD) {
        const nx = dx / d;
        const ny = dy / d;
        this.state.ship.x = body.x + nx * minD;
        this.state.ship.y = body.y + ny * minD;
        const vn = sp.vx * nx + sp.vy * ny;
        if (vn < 0) {
          sp.vx -= nx * vn * 1.45;
          sp.vy -= ny * vn * 1.45;
        }
      }
    }

    this._updateProximity();
  }

  _updateProximity() {
    const sx = this.state.ship.x;
    const sy = this.state.ship.y;
    let nearStation = null;
    let nearStationD = Infinity;
    for (const st of ALL_STATIONS) {
      const d = Math.hypot(sx - st.x, sy - st.y);
      if (d <= st.dockRadius && d < nearStationD) {
        nearStation = st;
        nearStationD = d;
      }
    }
    this.space.nearbyStation = nearStation;

    let nearBody = null;
    let nearBodyD = Infinity;
    let chartedNew = false;
    for (const body of ALL_BODIES) {
      const d = Math.hypot(sx - body.x, sy - body.y);
      if (d <= body.radius + 260 && !this.state.discovered.includes(body.id)) {
        this.state.discovered.push(body.id);
        chartedNew = true;
        this.hooks.onSound('discover');
        this.hooks.onNotice(`Charted ${body.name} (${body.kind})!`);
      }
      if (d <= body.radius + 115 && d < nearBodyD) {
        nearBody = body;
        nearBodyD = d;
      }
    }
    this.space.nearbyBody = nearBody;

    let nearWormhole = null;
    let nearWhD = Infinity;
    for (const gate of ALL_WORMHOLES) {
      const d = Math.hypot(sx - gate.x, sy - gate.y);
      if (d <= gate.radius + 100 && d < nearWhD) {
        nearWormhole = gate;
        nearWhD = d;
      }
    }
    this.space.nearbyWormhole = nearWormhole;

    // Tutorial Step 0 completes once player flies within approach range of any asteroid!
    if (!this.state.tutorialDone && this.state.tutorialStep === 0 && nearBody) {
      this._advanceTutorialTo(0);
    }
    if (chartedNew) {
      this._checkQuests();
    }
  }

  // ---------- Asteroid Subterranean Digging Simulation ----------

  _stepDig(dt) {
    const dg = this.dig;
    const landed = this.state.landed;
    const map = dg.map;
    if (!landed || !map) return;

    dg.shake = Math.max(0, dg.shake - dt * 2.2);
    dg.scanCooldown = Math.max(0, dg.scanCooldown - dt);
    dg.hazardWarnCd = Math.max(0, dg.hazardWarnCd - dt);
    dg.clangCd = Math.max(0, dg.clangCd - dt);
    dg.packWarnCd = Math.max(0, dg.packWarnCd - dt);

    // Tick Vein Fever streak & Overdrive Shrine buff!
    if (dg.feverTimer > 0) {
      dg.feverTimer = Math.max(0, dg.feverTimer - dt);
      if (dg.feverTimer <= 0) dg.fever = 0;
    }
    if (dg.overdriveTimer > 0) {
      dg.overdriveTimer = Math.max(0, dg.overdriveTimer - dt);
    }
    if (this.space.marketSurge) {
      this.space.marketSurge.remaining -= dt;
      if (this.space.marketSurge.remaining <= 0) this.space.marketSurge = null;
    }

    // Solar Fuel Scoop gently tops off parked rocket fuel while prospecting
    const scoopLv = this.state.upgrades.scoop || 0;
    if (scoopLv > 0) {
      const maxF = fuelCapacity(this.state.upgrades.fuel);
      if (this.state.fuel < maxF) {
        this.state.fuel = Math.min(maxF, this.state.fuel + scoopRate(scoopLv) * 0.65 * dt);
      }
    }

    const mastery = this.mastery();
    const jp = jetpackStats(this.state.upgrades.jetpack);
    const baseDrill = drillStats(this.state.upgrades.drill, this.state.upgrades.reach);
    const drill = {
      ...baseDrill,
      power:
        baseDrill.power *
        mastery.drillSpeedMult *
        (dg.overdriveTimer > 0 ? 2.0 : 1.0) *
        (!this.state.tutorialDone ? 1.35 : 1.0),
      bonusChance:
        baseDrill.bonusChance +
        mastery.secretOreChance +
        (dg.overdriveTimer > 0 ? 0.5 : 0) +
        (dg.fever >= 2 ? (dg.fever - 1) * (mastery.hyperFever ? 0.2 : 0.15) : 0),
    };
    const maxShield = hullCapacity(this.state.upgrades.shield);

    let mx = (this.input.right ? 1 : 0) - (this.input.left ? 1 : 0) + this.input.stickX;
    let my = (this.input.down ? 1 : 0) - (this.input.up ? 1 : 0) + this.input.stickY;
    mx = clamp(mx, -1, 1);
    my = clamp(my, -1, 1);

    if (Math.abs(mx) > 0.12) dg.facing = mx > 0 ? 1 : -1;

    // Horizontal movement
    const targetVx = mx * jp.walkSpeed;
    dg.vx += (targetVx - dg.vx) * Math.min(1, dt * (dg.grounded ? 18 : 9));

    // Low-gravity vertical physics & Jetpack
    const wantJet = this.input.jet || this.input.up || this.input.stickY < -0.35;
    if (wantJet && dg.jetFuel > 1) {
      dg.jetting = true;
      dg.vy -= jp.thrust * dt;
      dg.vy = Math.max(-9.2 - (this.state.upgrades.jetpack - 1) * 1.1, dg.vy);
      dg.jetFuel = Math.max(0, dg.jetFuel - jp.burn * dt);
      if (Math.random() < 0.7) {
        dg.particles.push({
          x: landed.px - dg.facing * 0.2,
          y: landed.py + 0.3,
          vx: (Math.random() - 0.5) * 1.5,
          vy: 3.5 + Math.random() * 2.5,
          life: 0.24,
          maxLife: 0.24,
          size: 0.14,
          color: Math.random() < 0.5 ? '#66f3ff' : '#ffba52',
        });
      }
    } else {
      dg.jetting = false;
      dg.vy += 14.5 * dt; // Pleasant low-G asteroid gravity
      dg.vy = Math.min(13.5, dg.vy);
    }

    // Move & resolve collisions on X then Y
    const halfW = 0.31;
    const halfH = 0.38;
    const isSolid = (c, r) => {
      if (c < 0 || c >= GRID_COLS || r >= GRID_ROWS) return true;
      if (r < 0) return false;
      return map.rock[tileIndex(c, r)] !== ROCK.EMPTY;
    };

    // X move (refresh-rate-independent wall probe for 120Hz/240Hz smoothness)
    let nextX = clamp(landed.px + dg.vx * dt, halfW, GRID_COLS - halfW);
    const minRowX = Math.floor(landed.py - halfH + 0.06);
    const maxRowX = Math.floor(landed.py + halfH - 0.06);
    let hitSideTile = null;
    if (dg.vx > 0 || mx > 0.35) {
      const probeX = mx > 0.35 ? Math.max(nextX + halfW, landed.px + halfW + 0.015) : nextX + halfW;
      const col = Math.floor(probeX);
      for (let r = minRowX; r <= maxRowX; r++) {
        if (isSolid(col, r)) {
          if (nextX + halfW > col - 0.0002) nextX = col - halfW - 0.0002;
          if (dg.vx > 0) dg.vx = 0;
          hitSideTile = { c: col, r: Math.floor(landed.py) };
          break;
        }
      }
    } else if (dg.vx < 0 || mx < -0.35) {
      const probeX = mx < -0.35 ? Math.min(nextX - halfW, landed.px - halfW - 0.015) : nextX - halfW;
      const col = Math.floor(probeX);
      for (let r = minRowX; r <= maxRowX; r++) {
        if (isSolid(col, r)) {
          if (nextX - halfW < col + 1 + 0.0002) nextX = col + 1 + halfW + 0.0002;
          if (dg.vx < 0) dg.vx = 0;
          hitSideTile = { c: col, r: Math.floor(landed.py) };
          break;
        }
      }
    }
    landed.px = nextX;

    // Y move (refresh-rate-independent floor probe so grounded/drilling never flickers at 120Hz/240Hz)
    const wasGrounded = dg.grounded;
    let nextY = clamp(landed.py + dg.vy * dt, -2.2, GRID_ROWS - halfH);
    const minColY = Math.floor(landed.px - halfW + 0.06);
    const maxColY = Math.floor(landed.px + halfW - 0.06);
    dg.grounded = false;
    let hitFloorTile = null;
    let hitCeilTile = null;
    if (dg.vy >= 0) {
      const probeY = wasGrounded ? Math.max(nextY + halfH, landed.py + halfH + 0.015) : nextY + halfH;
      const row = Math.floor(probeY);
      for (let c = minColY; c <= maxColY; c++) {
        if (isSolid(c, row)) {
          nextY = row - halfH - 0.0002;
          dg.vy = 0;
          dg.grounded = true;
          hitFloorTile = { c: Math.floor(landed.px), r: row };
          break;
        }
      }
    } else {
      const row = Math.floor(nextY - halfH);
      for (let c = minColY; c <= maxColY; c++) {
        if (isSolid(c, row)) {
          nextY = row + 1 + halfH + 0.0002;
          dg.vy = 0;
          hitCeilTile = { c: Math.floor(landed.px), r: row };
          break;
        }
      }
    }
    landed.py = nextY;

    // Recharge jetpack when grounded or near rocket
    if (dg.grounded || dg.nearRocket) {
      dg.jetFuel = Math.min(jp.maxFuel, dg.jetFuel + jp.regen * (dg.nearRocket ? 1.8 : 1) * dt);
    } else if (!dg.jetting) {
      dg.jetFuel = Math.min(jp.maxFuel, dg.jetFuel + jp.regen * 0.25 * dt);
    }

    // Smooth shaft-centering assist when digging straight down so feet never snag on adjacent tile lips!
    if (my > 0.35 && Math.abs(mx) < 0.15) {
      const centerCol = Math.floor(landed.px) + 0.5;
      const diff = centerCol - landed.px;
      if (Math.abs(diff) > 0.01 && Math.abs(diff) < 0.45) {
        const belowEmpty = !isSolid(Math.floor(landed.px), Math.floor(landed.py + halfH + 0.08));
        if (belowEmpty || dg.drillTarget) {
          landed.px += Math.sign(diff) * Math.min(Math.abs(diff), 4.5 * dt);
        }
      }
    }

    // Exo-Lamp reveals surrounding tiles dynamically according to upgrade level!
    revealAround(map, landed.px, landed.py, lampRadius(this.state.upgrades.lamp));

    // Determine active drill target: explicit pointer target OR directional pushing!
    let wantTile = null;
    if (dg.pointerTarget) {
      const { c, r } = dg.pointerTarget;
      const dist = Math.hypot(c + 0.5 - landed.px, r + 0.5 - landed.py);
      if (inBounds(c, r) && dist <= drill.reach + 0.65 && map.rock[tileIndex(c, r)] !== ROCK.EMPTY) {
        wantTile = { c, r };
      }
    }
    if (!wantTile) {
      if (my > 0.35 && hitFloorTile && inBounds(hitFloorTile.c, hitFloorTile.r) && map.rock[tileIndex(hitFloorTile.c, hitFloorTile.r)] !== ROCK.EMPTY) {
        wantTile = hitFloorTile;
      } else if (Math.abs(mx) > 0.35 && hitSideTile && inBounds(hitSideTile.c, hitSideTile.r) && map.rock[tileIndex(hitSideTile.c, hitSideTile.r)] !== ROCK.EMPTY) {
        wantTile = hitSideTile;
      } else if (my < -0.55 && hitCeilTile && !dg.nearRocket && inBounds(hitCeilTile.c, hitCeilTile.r) && map.rock[tileIndex(hitCeilTile.c, hitCeilTile.r)] !== ROCK.EMPTY) {
        wantTile = hitCeilTile;
      }
    }

    if (wantTile) {
      this._stepDrilling(wantTile.c, wantTile.r, drill, dt);
    } else {
      dg.drillTarget = null;
    }

    // Check rocket proximity (surface pad only!) -> Auto-deposit suit pack, recharge suit, & reload Lv 4+ Breacher charges!
    dg.nearRocket = Math.abs(landed.px - PAD_CENTER_X) < 3.1 && landed.py <= SURFACE_ROW + 0.55 && landed.py >= SURFACE_ROW - 3.0;
    if (dg.nearRocket) {
      landed.suitShield = Math.min(maxShield, landed.suitShield + 45 * dt);
      if (this.state.upgrades.breacher >= 4) {
        const capCh = maxCharges(this.state.upgrades.breacher);
        if (landed.charges < capCh) {
          landed.charges = capCh;
          this.hooks.onNotice(`Rocket Hatch reloaded ${capCh} Seismic Breacher charges!`);
        }
      }
      if (totalMinerals(landed.pack) > 0) {
        this._depositPackToRocket(true);
      } else if (!this.state.tutorialDone && this.state.tutorialStep === 3 && this.cargoUsed() >= 1) {
        this._advanceTutorialTo(3);
      }
    }

    // Check environmental hazard exposure (Heat / Cryo / Radiation)
    const curC = clamp(Math.floor(landed.px), 0, GRID_COLS - 1);
    const curR = clamp(Math.floor(landed.py), 0, GRID_ROWS - 1);
    const haz = map.hazard[tileIndex(curC, curR)];
    if (haz && this.state.upgrades.shield < map.body.hazardShield) {
      dg.hazardExposure = haz;
      const dps = 18 * (map.body.hazardShield - this.state.upgrades.shield);
      landed.suitShield = Math.max(1, landed.suitShield - dps * dt);
      if (dg.hazardWarnCd <= 0) {
        dg.hazardWarnCd = 2.6;
        this.hooks.onSound('hazard');
        const label = haz === 'heat' ? 'Magma Heat' : haz === 'cryo' ? 'Cryo Freeze' : 'Radiation';
        this.hooks.onNotice(`${label} pocket! Upgrade Hazard Shielding to Lv ${map.body.hazardShield}.`);
      }
      if (landed.suitShield <= 1.2) {
        this.recallToRocket();
        this.hooks.onNotice('Suit shield overloaded — emergency tether returned you to the Rocket!');
        return;
      }
    } else {
      dg.hazardExposure = null;
    }

    // Check Legendary Artifact collection!
    if (map.artifactPos) {
      const ad = Math.hypot(landed.px - (map.artifactPos.c + 0.5), landed.py - (map.artifactPos.r + 0.5));
      if (ad < 1.15) {
        this._collectArtifact(map.artifactPos.id);
      }
    }

    // Check Living Crystal Geode Cavern discovery!
    if (map.geodes) {
      for (const g of map.geodes) {
        if (g.triggered) continue;
        const gd = Math.hypot(landed.px - (g.c + 0.5), landed.py - (g.r + 0.5));
        if (gd < 2.35) {
          g.triggered = true;
          map.dug[tileIndex(g.c, g.r)] = 1;
          const burst = 5 + (map.body.zone >= 4 ? 2 : 0);
          for (let k = 0; k < burst; k++) {
            dg.drops.push({
              x: g.c + 0.5 + (Math.random() - 0.5) * 1.4,
              y: g.r + 0.35 + (Math.random() - 0.5) * 0.4,
              vx: (Math.random() - 0.5) * 4.5,
              vy: -3.2 - Math.random() * 2.2,
              mineral: g.ore,
              age: 0,
            });
          }
          dg.pulses.push({ x: g.c + 0.5, y: g.r + 0.5, r: 0.3, maxR: 5.5, life: 1.0 });
          dg.popups.push({ x: g.c + 0.5, y: g.r - 0.6, text: `✨ LIVING GEODE (+${burst} ${MINERAL_DATA[g.ore].short})!`, color: '#f598ff', life: 2.2 });
          this.hooks.onSound('secret');
          this.hooks.onNotice(`✨ Broke into a Living Crystal Geode! ${burst} pure ${MINERAL_DATA[g.ore].name} shards burst free!`);
          this.unlockSecret('first-geode');
          this.hooks.onSave(true);
        }
      }
    }

    // Check Lost Prospector Black-Box Cache!
    if (map.cachePos) {
      const cd = Math.hypot(landed.px - (map.cachePos.c + 0.5), landed.py - (map.cachePos.r + 0.5));
      if (cd < 1.25) {
        const cache = map.cachePos;
        map.dug[tileIndex(cache.c, cache.r)] = 1;
        map.cachePos = null;
        const cr = Math.round((160 + map.body.zone * 240) * (mastery.crownAura ? 1.25 : 1));
        this._grantBonusCredits(cr);
        landed.suitShield = maxShield;
        dg.jetFuel = jp.maxFuel;
        dg.pulses.push({ x: cache.c + 0.5, y: cache.r + 0.5, r: 0.2, maxR: 4.0, life: 0.85 });
        dg.popups.push({ x: cache.c + 0.5, y: cache.r - 0.5, text: `BLACK-BOX +${cr.toLocaleString()} cr!`, color: '#ffd26b', life: 2.2 });
        this.hooks.onSound('discover');
        const logMsg = BLACK_BOX_LOGS[cache.logIndex % BLACK_BOX_LOGS.length];
        this.hooks.onNotice(`📦 Black-Box Recovered (+${cr.toLocaleString()} cr)! ${logMsg}`);
        this.unlockSecret('black-box');
        this.hooks.onSave(true);
      }
    }

    // Check Ancient Overdrive Shrine!
    if (map.shrinePos) {
      const sd = Math.hypot(landed.px - (map.shrinePos.c + 0.5), landed.py - (map.shrinePos.r + 0.5));
      if (sd < 1.3) {
        const sh = map.shrinePos;
        map.dug[tileIndex(sh.c, sh.r)] = 1;
        map.shrinePos = null;
        dg.overdriveTimer = 35;
        landed.suitShield = maxShield;
        dg.jetFuel = jp.maxFuel;
        dg.pulses.push({ x: sh.c + 0.5, y: sh.r + 0.5, r: 0.3, maxR: 6.5, life: 1.0 });
        dg.popups.push({ x: sh.c + 0.5, y: sh.r - 0.7, text: '⚡ OVERDRIVE SURGE · 2× DRILL (35s)!', color: '#6effea', life: 2.4 });
        this.hooks.onSound('overdrive');
        this.hooks.onTrack('overdrive', Math.min(34, map.body.zone));
        this.hooks.onNotice('⚡ PRECURSOR OVERDRIVE SHRINE ACTIVATED! 2× Drill Speed & +50% Ore Drops for 35s!');
        this.unlockSecret('ancient-shrine');
        this.hooks.onSave(true);
      }
    }

    // Step loose gem pickups
    const magnetRange = 1.45 + this.state.upgrades.magnet * 1.15 + (mastery.resonanceMagnet ? 1.2 : 0);
    const packCap = packCapacity(this.state.upgrades.cargo);
    for (let i = dg.drops.length - 1; i >= 0; i--) {
      const drop = dg.drops[i];
      drop.age += dt;
      drop.vy += 11 * dt;
      const nx = clamp(drop.x + drop.vx * dt, 0.3, GRID_COLS - 0.3);
      const ny = clamp(drop.y + drop.vy * dt, 0.3, GRID_ROWS - 0.3);
      if (!isSolid(Math.floor(nx), Math.floor(drop.y))) drop.x = nx;
      else drop.vx *= -0.35;
      if (!isSolid(Math.floor(drop.x), Math.floor(ny + 0.16))) drop.y = ny;
      else {
        drop.vy = 0;
        drop.vx *= 0.72;
      }

      const dx = landed.px - drop.x;
      const dy = landed.py - drop.y;
      const d = Math.hypot(dx, dy);
      const packFull = totalMinerals(landed.pack) >= packCap;
      if (d < magnetRange && !packFull && drop.age > 0.12) {
        const pull = 10 + this.state.upgrades.magnet * 4;
        drop.x += (dx / Math.max(0.05, d)) * pull * dt;
        drop.y += (dy / Math.max(0.05, d)) * pull * dt;
        if (d < 0.65) {
          landed.pack[drop.mineral] = (landed.pack[drop.mineral] || 0) + 1;
          this.state.mineralsMined = Math.min(LIMITS.mined, this.state.mineralsMined + 1);
          this.state.best = recordsFromState(this.state);
          const m = MINERAL_DATA[drop.mineral];
          dg.popups.push({ x: drop.x, y: drop.y - 0.3, text: `+1 ${m.name}`, color: m.glow, life: 1.1 });
          this.hooks.onSound('pickup', m.zone);
          dg.drops.splice(i, 1);
          if (!this.state.tutorialDone && this.state.tutorialStep === 2 && this.state.mineralsMined >= 3) {
            this._advanceTutorialTo(2);
          }
          this._checkQuests();
          if (totalMinerals(landed.pack) >= packCap) {
            this.hooks.onNotice('Suit pack full! Boost back up to the Rocket to unload.');
          }
          continue;
        }
      } else if (d < 1.1 && packFull && dg.packWarnCd <= 0) {
        dg.packWarnCd = 3.0;
        this.hooks.onNotice('Suit pack full — return to the Rocket hatch to deposit!');
      }
    }

    // Step flying cargo deposit orbs
    for (let i = dg.orbs.length - 1; i >= 0; i--) {
      const orb = dg.orbs[i];
      orb.t += dt * 2.4;
      if (orb.t >= 1) dg.orbs.splice(i, 1);
    }

    // Step Seismic Breacher charges
    for (let i = dg.charges.length - 1; i >= 0; i--) {
      const ch = dg.charges[i];
      ch.fuse -= dt;
      if (ch.fuse <= 0) {
        this._detonateCharge(ch);
        dg.charges.splice(i, 1);
      }
    }

    // Step pulses, particles & popups
    for (let i = dg.pulses.length - 1; i >= 0; i--) {
      const p = dg.pulses[i];
      p.life -= dt * 0.85;
      p.r = p.maxR * (1 - p.life);
      if (p.life <= 0) dg.pulses.splice(i, 1);
    }
    for (let i = dg.particles.length - 1; i >= 0; i--) {
      const p = dg.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 8 * dt;
      p.life -= dt;
      if (p.life <= 0) dg.particles.splice(i, 1);
    }
    for (let i = dg.popups.length - 1; i >= 0; i--) {
      const p = dg.popups[i];
      p.y -= 1.1 * dt;
      p.life -= dt;
      if (p.life <= 0) dg.popups.splice(i, 1);
    }
  }

  _stepDrilling(c, r, drill, dt) {
    const dg = this.dig;
    const map = dg.map;
    const idx = tileIndex(c, r);
    const rockType = map.rock[idx];
    if (rockType === ROCK.EMPTY) {
      dg.drillTarget = null;
      return;
    }
    const meta = ROCK_META[rockType];

    // Cannot drill harder rock, Vault Seals, or Bedrock
    if (rockType === ROCK.VAULT_SEAL || rockType === ROCK.BEDROCK || meta.hardness > drill.maxHardness) {
      dg.drillTarget = null;
      if (dg.clangCd <= 0) {
        dg.clangCd = 0.75;
        this.hooks.onSound('clang');
        for (let i = 0; i < 6; i++) {
          dg.particles.push({
            x: c + 0.5,
            y: r + 0.5,
            vx: (Math.random() - 0.5) * 5,
            vy: -1 - Math.random() * 3,
            life: 0.25,
            maxLife: 0.25,
            size: 0.1,
            color: '#fff2a8',
          });
        }
        if (rockType === ROCK.VAULT_SEAL) {
          this.hooks.onNotice(
            this.state.upgrades.breacher > 0
              ? 'Precursor Vault Seal! Press [F] to deploy a Seismic Charge.'
              : 'Sealed Precursor Vault! Buy the Seismic Breacher at a Base to blast it open.',
          );
        } else if (rockType === ROCK.BEDROCK) {
          this.hooks.onNotice('Solid Asteroid Core Bedrock — impassable.');
        } else {
          const drillName = UPGRADE_DATA.drill.tierNames[meta.hardness] || `Drill Lv ${meta.hardness}`;
          this.hooks.onNotice(`${meta.name} is too hard — upgrade to ${drillName} (Lv ${meta.hardness}).`);
        }
      }
      return;
    }

    if (!dg.drillTarget || dg.drillTarget.c !== c || dg.drillTarget.r !== r) {
      dg.drillTarget = { c, r, progress: 0, hp: meta.hp };
    }
    dg.drillTarget.progress += drill.power * dt;

    // Continuous spark particles & crunch sound
    if (Math.random() < 0.55) {
      const mId = map.mineral[idx];
      dg.particles.push({
        x: c + 0.5 + (Math.random() - 0.5) * 0.4,
        y: r + 0.5 + (Math.random() - 0.5) * 0.4,
        vx: (Math.random() - 0.5) * 4.5,
        vy: -1.5 - Math.random() * 2.5,
        life: 0.28,
        maxLife: 0.28,
        size: 0.11,
        color: mId ? MINERAL_DATA[mId].glow : meta.color,
      });
    }
    if (Math.random() < dt * 8.5) {
      this.hooks.onSound('drill', meta.hardness);
    }

    if (dg.drillTarget.progress >= dg.drillTarget.hp) {
      this._breakTile(c, r, drill);
      dg.drillTarget = null;
    }
  }

  _breakTile(c, r, drill, { fromBlast = false, fromCleave = false } = {}) {
    const dg = this.dig;
    const map = dg.map;
    const idx = tileIndex(c, r);
    const rockType = map.rock[idx];
    if (rockType === ROCK.EMPTY || rockType === ROCK.BEDROCK) return false;
    if (!fromBlast && rockType === ROCK.VAULT_SEAL) return false;

    const mId = map.mineral[idx];
    const meta = ROCK_META[rockType];
    map.rock[idx] = ROCK.EMPTY;
    map.dug[idx] = 1;
    map.mineral[idx] = null;
    if (mId) map.totalOre = Math.max(0, map.totalOre - 1);

    const depth = Math.max(0, r - SURFACE_ROW);
    if (depth > this.state.deepestDepth) {
      this.state.deepestDepth = Math.min(LIMITS.depth, depth);
      this._checkQuests();
    }

    revealAround(map, c + 0.5, r + 0.5, Math.max(3.3, lampRadius(this.state.upgrades.lamp) * 0.85));
    dg.shake = Math.max(dg.shake, fromBlast ? 0.45 : 0.12);

    for (let i = 0; i < 8; i++) {
      dg.particles.push({
        x: c + 0.5,
        y: r + 0.5,
        vx: (Math.random() - 0.5) * 6.5,
        vy: -2 - Math.random() * 3.5,
        life: 0.35 + Math.random() * 0.25,
        maxLife: 0.6,
        size: 0.13 + Math.random() * 0.08,
        color: mId ? MINERAL_DATA[mId].color : meta.color,
      });
    }

    if (rockType === ROCK.PLASMA_CORE) {
      // Arm a volatile chain-reaction plasma explosion!
      const fuse = fromBlast ? 0.28 : 0.85;
      dg.charges.push({
        x: c + 0.5,
        y: r + 0.5,
        fuse,
        maxFuse: fuse,
        radius: 2.85,
        isPlasma: true,
      });
      this.hooks.onSound('plasma');
      dg.popups.push({ x: c + 0.5, y: r - 0.4, text: '⚠ PLASMA CORE ARMED!', color: '#ff5268', life: 1.2 });
      if (!fromBlast) {
        this.hooks.onNotice('⚠ Volatile Plasma Core cracked — STEP BACK before chain detonation!');
      }
      return false;
    }

    if (mId) {
      // Ignite or build VEIN FEVER combo streak!
      if (!fromBlast) {
        const mastery = this.mastery();
        dg.fever = Math.min(5, dg.fever + 1);
        dg.feverTimer = mastery.hyperFever ? 5.5 : 3.5;
        if (dg.fever > this.state.bestFever) {
          this.state.bestFever = Math.min(LIMITS.fever, dg.fever);
        }
        if (dg.fever >= 2) {
          this.hooks.onSound('fever', dg.fever);
          dg.popups.push({ x: c + 0.5, y: r - 0.4, text: `🔥 FEVER ×${dg.fever}!`, color: '#ffae42', life: 1.1 });
        }
        if (dg.fever >= 5) {
          this.unlockSecret('fever-master');
        }
      }
      const bonusChance = (drill?.bonusChance || 0) + this.state.upgrades.magnet * 0.1;
      const count = 1 + (Math.random() < bonusChance ? 1 : 0) + (bonusChance > 1.0 && Math.random() < bonusChance - 1.0 ? 1 : 0);
      for (let k = 0; k < count; k++) {
        dg.drops.push({
          x: c + 0.5 + (Math.random() - 0.5) * 0.3,
          y: r + 0.5,
          vx: (Math.random() - 0.5) * 3.2,
          vy: -2.8 - Math.random() * 1.8,
          mineral: mId,
          age: 0,
        });
      }
      this.hooks.onSound('breakOre', MINERAL_DATA[mId].zone);

      // Bore-Beam Extender Lv 3+: chain-cleave adjacent soft ore veins automatically!
      if (!fromBlast && !fromCleave && drill?.cleaveOre && drill.cleaveCount > 0) {
        let cleaved = 0;
        for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          if (cleaved >= drill.cleaveCount) break;
          const nc = c + dc;
          const nr = r + dr;
          if (!inBounds(nc, nr) || nr < SURFACE_ROW) continue;
          const nIdx = tileIndex(nc, nr);
          const nRock = map.rock[nIdx];
          if (nRock === ROCK.EMPTY || nRock === ROCK.VAULT_SEAL || nRock === ROCK.BEDROCK) continue;
          if (!map.mineral[nIdx]) continue;
          if ((ROCK_META[nRock]?.hardness || 99) > drill.maxHardness) continue;
          this._breakTile(nc, nr, drill, { fromCleave: true });
          cleaved++;
        }
      }
    } else if (!fromBlast) {
      this.hooks.onSound('breakRock', meta.hardness);
    }
    return rockType === ROCK.VAULT_SEAL;
  }

  _detonateCharge(charge) {
    const dg = this.dig;
    const map = dg.map;
    const drill = drillStats(this.state.upgrades.drill, this.state.upgrades.reach);
    let shatteredVault = false;

    const minR = Math.max(SURFACE_ROW, Math.floor(charge.y - charge.radius));
    const maxR = Math.min(GRID_ROWS - 2, Math.ceil(charge.y + charge.radius));
    const minC = Math.max(1, Math.floor(charge.x - charge.radius));
    const maxC = Math.min(GRID_COLS - 2, Math.ceil(charge.x + charge.radius));

    for (let r = minR; r <= maxR; r++) {
      for (let c = minC; c <= maxC; c++) {
        const d = Math.hypot(c + 0.5 - charge.x, r + 0.5 - charge.y);
        if (d <= charge.radius) {
          // Preserve landing pad center right under rocket
          if (r === SURFACE_ROW && Math.abs(c - PAD_CENTER_X) <= 2) continue;
          const rk = map.rock[tileIndex(c, r)];
          // Plasma Core blasts shatter rock up to +1 hardness tier above your drill, but do NOT breach Precursor Vault Seals (needs Breacher!)
          if (charge.isPlasma && rk === ROCK.VAULT_SEAL) continue;
          if (charge.isPlasma && rk !== ROCK.PLASMA_CORE && (ROCK_META[rk]?.hardness || 99) > drill.maxHardness + 1) continue;
          if (this._breakTile(c, r, drill, { fromBlast: true })) {
            shatteredVault = true;
          }
        }
      }
    }

    if (charge.isPlasma) {
      const playerD = Math.hypot(this.state.landed.px - charge.x, this.state.landed.py - charge.y);
      if (playerD < 1.85) {
        this.state.landed.suitShield = Math.max(5, this.state.landed.suitShield - 14);
        dg.vy = -5.5;
      }
      dg.popups.push({ x: charge.x, y: charge.y - 0.7, text: '💥 PLASMA BLAST!', color: '#ff6e54', life: 1.6 });
      this.unlockSecret('plasma-chain');
    }

    dg.pulses.push({ x: charge.x, y: charge.y, r: 0.3, maxR: charge.radius + 1.5, life: 0.75, blast: true });
    dg.shake = 0.55;
    this.hooks.onSound('blast');

    if (shatteredVault) {
      const bodyId = this.state.landed.bodyId;
      if (!this.state.openedVaults.includes(bodyId)) {
        this.state.openedVaults.push(bodyId);
        this.state.vaultsOpened = Math.min(LIMITS.vaults, this.state.vaultsOpened + 1);
        this.hooks.onTrack('vault', Math.min(32, map.body.zone));
      }
      this.hooks.onSound('vault');
      dg.popups.push({ x: charge.x, y: charge.y - 0.8, text: 'SECRET VAULT BREACHED!', color: '#ffe57a', life: 2.0 });
      this.hooks.onNotice('Secret Precursor Vault breached! Collect the rare treasures inside!');
      this._checkQuests();
      this.hooks.onSave(true);
    } else {
      this.hooks.onSave(false);
    }
  }

  _collectArtifact(artifactId) {
    const def = ARTIFACT_DATA[artifactId];
    if (!def || this.state.artifacts.includes(artifactId)) return;
    this.state.artifacts.push(artifactId);
    const bounty = def.value;
    this.state.credits = Math.min(LIMITS.credits, this.state.credits + bounty);
    this.state.lifetimeEarned = Math.min(LIMITS.earned, this.state.lifetimeEarned + bounty);
    this.state.best = recordsFromState(this.state);
    if (this.dig.map) this.dig.map.artifactPos = null;

    this.dig.popups.push({
      x: this.state.landed.px,
      y: this.state.landed.py - 1.0,
      text: `RELIC: ${def.name} (+${bounty.toLocaleString()} cr)`,
      color: def.color,
      life: 2.5,
    });
    this.hooks.onSound('artifact');
    this.hooks.onTrack('artifact', Math.min(32, this.state.artifacts.length));
    this.hooks.onNotice(`Discovered legendary relic: ${def.name}! (+${bounty.toLocaleString()} cr research grant)`);
    this._checkRankUp();
    this._checkQuests();
    this.hooks.onCheckpoint();
    this.hooks.onSave(true);
    this.hooks.onEvent('artifact', def);
  }

  _depositPackToRocket(visual = true) {
    const landed = this.state.landed;
    if (!landed) return 0;
    const cap = cargoCapacity(this.state.upgrades.cargo);
    let spaceLeft = Math.max(0, cap - totalMinerals(this.state.cargo));
    if (spaceLeft <= 0) return 0;

    let moved = 0;
    for (const id of MINERALS) {
      const qty = landed.pack[id] || 0;
      if (qty <= 0 || spaceLeft <= 0) continue;
      const take = Math.min(qty, spaceLeft);
      landed.pack[id] -= take;
      this.state.cargo[id] = (this.state.cargo[id] || 0) + take;
      spaceLeft -= take;
      moved += take;
      if (visual) {
        for (let k = 0; k < Math.min(4, take); k++) {
          this.dig.orbs.push({
            sx: landed.px,
            sy: landed.py - 0.2,
            tx: PAD_CENTER_X,
            ty: SURFACE_ROW - 1.15,
            t: -k * 0.14,
            color: MINERAL_DATA[id].glow,
          });
        }
      }
    }

    if (moved > 0) {
      if (visual) {
        this.dig.popups.push({
          x: PAD_CENTER_X,
          y: SURFACE_ROW - 3.6,
          text: `+${moved} Loaded to Rocket`,
          color: '#ffd97a',
          life: 1.5,
        });
        this.hooks.onSound('deposit');
        if (totalMinerals(this.state.cargo) >= cap) {
          this.hooks.onNotice('Rocket Cargo Hold full! Press [E] to Board & Launch to Market.');
        }
      }
      if (!this.state.tutorialDone && this.state.tutorialStep === 3) {
        this._advanceTutorialTo(3);
      }
      this.hooks.onCheckpoint();
      this.hooks.onSave(true);
    }
    return moved;
  }

  // Helpers for UI / HUD
  cargoUsed() {
    return totalMinerals(this.state.cargo);
  }

  cargoMax() {
    return cargoCapacity(this.state.upgrades.cargo);
  }

  packUsed() {
    return this.state.landed ? totalMinerals(this.state.landed.pack) : 0;
  }

  packMax() {
    return packCapacity(this.state.upgrades.cargo);
  }

  cargoEstimatedValue(stationId = this.state.station) {
    const mastery = this.mastery();
    const surgeId = this.space.marketSurge?.mineral || null;
    const { prices } = stationPrices(stationId, this.state.marketSeed, this.state.upgrades.refinery, mastery.relicSalePct, surgeId);
    return MINERALS.reduce((sum, id) => sum + (this.state.cargo[id] || 0) * prices[id].unit, 0);
  }
}
