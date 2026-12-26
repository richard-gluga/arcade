// Primordia — Stage 1: Deep Primordial Tidepool Odyssey
// 4 Biomes, 5 Growth Epochs (650 Biomass), Part-Driven Active Abilities, Kelp Stealth,
// Hydrothermal Vents, Whirlpools, Toxic Gardens, Breakable Meteor Geodes, Mating Rituals & 3 Apex Bosses

import { PART_CATALOG, computeSpeciesStats, generateProceduralSpecies, speciesName } from './genetics.js';
import { evaluateCellTrait } from './consequences.js';
import { mulberry32, smoothAngleLerp } from './planet.js';

export const CELL_ARENA = 88; // 176 x 176 multi-biome primordial ocean (7x larger area!)
export const CELL_DNA_GOAL = 650; // Evolutionary Biomass goal across 4 distinct macro-epochs
export const EPOCH_THRESHOLDS = Object.freeze([0, 130, 290, 470, 650]);
export const EPOCH_NAMES = Object.freeze([
  'Nano-Plankton',
  'Micro-Swimmer',
  'Reef Hunter',
  'Tidepool Apex',
]);

const CELL_GENE_DROPS = [
  's_stalk',
  'w_poison',
  'w_spark',
  'f_fin',
  'm_beak',
  'm_fang',
  'm_syrinx',
  'l_reptile',
  'g_claw',
];

function clampArena(v) {
  return Math.max(-CELL_ARENA, Math.min(CELL_ARENA, v));
}

function wrapCoord(v) {
  if (v > CELL_ARENA) return v - CELL_ARENA * 2;
  if (v < -CELL_ARENA) return v + CELL_ARENA * 2;
  return v;
}

export function getTidepoolBiomeAt(x, z) {
  if (Math.hypot(x, z) < 26) return 'Sunlit Shallows';
  if (x >= 0 && z < 0) return 'Thermal Vents';
  if (x >= 0 && z >= 0) return 'Crystal Trench';
  if (x < 0 && z >= 0) return 'Toxic Gardens';
  return 'Kelp Sanctuary';
}

function inspectEquippedCellOrganelles(species) {
  const parts = species?.parts || [];
  const ids = new Set(parts.map(p => p.id));
  return {
    hasSpark: ids.has('w_spark'),
    hasPoison: ids.has('w_poison'),
    hasQuill: ids.has('w_quill') || ids.has('w_horn') || ids.has('w_mace'),
    hasJet: ids.has('l_jet'),
    hasFin: ids.has('f_fin'),
    hasProboscis: ids.has('m_proboscis'),
    hasFilter: ids.has('m_filter') || ids.has('m_beak') || ids.has('m_molar'),
    hasJaw: ids.has('m_maw') || ids.has('m_fang') || ids.has('m_mandible'),
    hasStalk: ids.has('s_stalk') || ids.has('s_compound'),
  };
}

export function describeCellAbilities(species) {
  const org = inspectEquippedCellOrganelles(species);
  const pulseLabel = org.hasSpark
    ? '⚡ Bio-Volt EMP [1]'
    : org.hasPoison
      ? '🧪 Venom Volley [1]'
      : '🌊 Hydro-Pulse [1]';
  const feedLabel = org.hasProboscis
    ? '💉 Siphon Leech [2]'
    : org.hasJaw
      ? '🦷 Frenzy Crunch [2]'
      : '🌀 Filter Vortex [2]';
  const dashLabel = org.hasQuill ? '🦔 Spine Ram [Space]' : org.hasJet ? '🚀 Jet Surge [Space]' : '💨 Swim Dash [Space]';
  return { dashLabel, pulseLabel, feedLabel, mateLabel: '💖 Call Mate [3]', org };
}

const CELL_QUESTS = [
  {
    id: 'forage_intro',
    title: 'Graze 6 Nutrients or Morsels',
    goal: 6,
    rewardDna: 28,
    rewardBiomass: 35,
  },
  {
    id: 'crack_geode',
    title: 'Shatter 1 Purple Meteor Geode',
    goal: 1,
    rewardDna: 35,
    rewardBiomass: 45,
  },
  {
    id: 'mate_or_evolve',
    title: 'Complete a Mating Ritual [3] or Use Ability [1]/[2]',
    goal: 2,
    rewardDna: 40,
    rewardBiomass: 55,
  },
  {
    id: 'biome_explorer',
    title: 'Harvest Vent Enzymes or Defeat/Leech 3 Rivals',
    goal: 3,
    rewardDna: 50,
    rewardBiomass: 65,
  },
  {
    id: 'apex_showdown',
    title: 'Slay an Apex Leviathan Boss or Reach 650 Biomass',
    goal: 1,
    rewardDna: 90,
    rewardBiomass: 110,
  },
];

function createBossSpec(seed, bossTier) {
  if (bossTier === 1) {
    const sp = generateProceduralSpecies(seed + 811, 1, 'predator');
    sp.c0 = 0xf43f5e;
    sp.c1 = 0x881337;
    sp.c2 = 0xfef08a;
    sp.pattern = 'biolum';
    sp.parts.push({ id: 'w_poison', bone: 1, u: 600, v: 0, rx: 0, ry: 90, rz: 0, s: 120, m: true });
    return {
      bossTier: 1,
      title: 'Crimson Cnidarian',
      species: sp,
      radius: 1.55,
      hp: 165,
      maxHp: 165,
      rewardDna: 75,
      geneDrop: 'w_poison',
      x: 34,
      z: -30,
    };
  }
  if (bossTier === 2) {
    const sp = generateProceduralSpecies(seed + 1622, 1, 'predator');
    sp.c0 = 0x38bdf8;
    sp.c1 = 0x1e3a8a;
    sp.c2 = 0xfacc15;
    sp.pattern = 'carapace';
    sp.parts.push({ id: 'w_spark', bone: 1, u: 650, v: 100, rx: 0, ry: 90, rz: 0, s: 125, m: true });
    return {
      bossTier: 2,
      title: 'Voltaic Trilobite',
      species: sp,
      radius: 2.05,
      hp: 250,
      maxHp: 250,
      rewardDna: 110,
      geneDrop: 'w_spark',
      x: 42,
      z: 38,
    };
  }
  const sp = generateProceduralSpecies(seed + 2999, 1, 'predator');
  sp.c0 = 0xa855f7;
  sp.c1 = 0x3b0764;
  sp.c2 = 0x4ade80;
  sp.pattern = 'stripes';
  sp.parts.push(
    { id: 'm_fang', bone: 2, u: 0, v: 920, rx: 0, ry: 0, rz: 0, s: 130, m: false },
    { id: 'w_quill', bone: 1, u: 650, v: 0, rx: 0, ry: 90, rz: 0, s: 130, m: true }
  );
  return {
    bossTier: 3,
    title: 'Abyssal Megalodon Cell',
    species: sp,
    radius: 2.65,
    hp: 360,
    maxHp: 360,
    rewardDna: 160,
    geneDrop: 'm_fang',
    x: -44,
    z: 40,
  };
}

export function createCellSimulation(lineage, unlockedParts = []) {
  const seed = lineage.seed || 104729;
  const rng = mulberry32(seed ^ 0x11a2b3c4);
  const stats = computeSpeciesStats(lineage.species);
  const abilities = describeCellAbilities(lineage.species);

  const savedMolt = Math.max(0, Math.min(3, lineage.moltTier || 0));
  const initialDna = lineage.dna ?? 25;
  const initialGrowth = Math.max(initialDna, EPOCH_THRESHOLDS[savedMolt] || 25);

  // 1. Rich Multi-Biome Nutrient Ecosystem (185 drifting plankton, meat morsels, golden vent enzymes & mutagenic spores)
  const foods = [];
  for (let i = 0; i < 185; i++) {
    let x;
    let z;
    if (i < 45) {
      const a = rng() * Math.PI * 2;
      const r = 2.8 + rng() * 21.5;
      x = Math.cos(a) * r;
      z = Math.sin(a) * r;
    } else {
      x = (rng() * 2 - 1) * (CELL_ARENA - 4);
      z = (rng() * 2 - 1) * (CELL_ARENA - 4);
    }
    const biome = getTidepoolBiomeAt(x, z);
    const roll = rng();
    let kind = roll < 0.54 ? 'plant' : 'meat';
    if (biome === 'Thermal Vents' && roll > 0.72) kind = 'enzyme';
    else if (biome === 'Toxic Gardens' && roll > 0.74) kind = 'mutagen';
    foods.push({
      id: i + 1,
      kind, // 'plant' | 'meat' | 'enzyme' | 'mutagen'
      x,
      z,
      vx: (rng() - 0.5) * 0.75,
      vz: (rng() - 0.5) * 0.75,
    });
  }

  // 2. Breakable Crystalline Meteor Geodes (14 across the ocean, including 2 starter geodes right in the Shallows!)
  const geodes = [];
  for (let i = 0; i < 14; i++) {
    let gx;
    let gz;
    if (i === 0) {
      gx = 7.4;
      gz = -4.8;
    } else if (i === 1) {
      gx = -8.2;
      gz = 4.6;
    } else {
      const inTrench = i < 7;
      gx = inTrench ? 14 + rng() * (CELL_ARENA - 20) : (rng() * 2 - 1) * (CELL_ARENA - 8);
      gz = inTrench ? 14 + rng() * (CELL_ARENA - 20) : (rng() * 2 - 1) * (CELL_ARENA - 8);
      if (Math.hypot(gx, gz) < 9) {
        gx += 14;
        gz += 14;
      }
    }
    geodes.push({
      id: i + 1,
      x: gx,
      z: gz,
      hp: 3,
      maxHp: 3,
      hitFlash: 0,
      respawnTimer: 0,
    });
  }

  // 3. Hydrothermal Black-Smoker Vents (7 volcanic chimneys in North-East & deep fault line)
  const vents = [];
  for (let i = 0; i < 7; i++) {
    const vx = i < 5 ? 18 + rng() * 58 : -20 + rng() * 40;
    const vz = i < 5 ? -(16 + rng() * 58) : -(32 + rng() * 42);
    vents.push({
      id: i + 1,
      x: vx,
      z: vz,
      radius: 2.5,
      cycle: rng() * 7.0,
      erupting: false,
    });
  }

  // 4. Swirling Whirlpool Currents (6 ocean vortices that physically sweep & slingshot cells!)
  const whirlpools = [];
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.45;
    const dist = 28 + (i % 2) * 24;
    whirlpools.push({
      id: i + 1,
      x: Math.cos(ang) * dist,
      z: Math.sin(ang) * dist,
      radius: 6.5,
      spin: i % 2 === 0 ? 1 : -1,
    });
  }

  // 5. Protective Kelp Stealth Sanctuaries (9 lush kelp domes where smaller cells cloak from predators & heal!)
  const sanctuaries = [
    { id: 1, x: -8.5, z: -5.2, radius: 4.4 },
    { id: 2, x: 9.2, z: 5.4, radius: 4.3 },
  ];
  for (let i = 3; i <= 9; i++) {
    sanctuaries.push({
      id: i,
      x: i <= 6 ? -(16 + rng() * 56) : (rng() * 2 - 1) * 62,
      z: i <= 6 ? -(14 + rng() * 56) : (rng() * 2 - 1) * 62,
      radius: 4.6 + (i % 2) * 0.9,
    });
  }

  // 6. Corrosive Toxic Brine Clouds (7 drifting hazard zones in South-West; Venom Sac grants immunity!)
  const toxinClouds = [];
  for (let i = 0; i < 7; i++) {
    toxinClouds.push({
      id: i + 1,
      x: -(18 + rng() * 56),
      z: 16 + rng() * 56,
      radius: 5.4 + (i % 3) * 1.1,
      phase: rng() * Math.PI * 2,
    });
  }

  // 7. 24 Diverse Rival Cells Across 5 Ecosystem Size Tiers (Tier 0 micro-grazers up to Tier 4 Mega-Hunters!)
  const rivals = [];
  for (let i = 0; i < 24; i++) {
    const tier = i < 7 ? 0 : i < 14 ? 1 : i < 19 ? 2 : i < 22 ? 3 : 4;
    const role = tier >= 2 && i % 3 !== 0 ? 'predator' : i % 2 === 0 ? 'herbivore' : 'balanced';
    const sp = generateProceduralSpecies(seed + i * 71, 1, role);
    let rx;
    let rz;
    if (i < 5) {
      // Friendly/edible starter reef neighbors visible right in the Sunlit Shallows!
      const sa = (i / 5) * Math.PI * 2 + 0.4;
      const sr = 5.5 + (i % 3) * 3.2;
      rx = Math.cos(sa) * sr;
      rz = Math.sin(sa) * sr;
    } else {
      rx = (rng() * 2 - 1) * (CELL_ARENA - 8);
      rz = (rng() * 2 - 1) * (CELL_ARENA - 8);
      // Keep high-tier predators out of the immediate central starter cradle!
      if (Math.hypot(rx, rz) < (tier >= 2 ? 22 : 9)) {
        rx += rx >= 0 ? 24 : -24;
        rz += rz >= 0 ? 20 : -20;
      }
    }
    const maxHp = 28 + tier * 38;
    rivals.push({
      id: i + 1,
      name: speciesName(sp.prefix, sp.suffix),
      tier,
      role,
      species: sp,
      radius: 0.44 + tier * 0.28,
      hp: maxHp,
      maxHp,
      x: clampArena(rx),
      z: clampArena(rz),
      heading: rng() * Math.PI * 2,
      stunTimer: 0,
      poisonTimer: 0,
      aiTimer: rng() * 2,
    });
  }

  return {
    stage: 1,
    seed,
    rng,
    stats,
    abilities,
    moltTier: savedMolt,
    dna: initialDna,
    growthDna: initialGrowth,
    biome: 'Sunlit Shallows',
    plantsEaten: 0,
    meatEaten: 0,
    rivalsDefeated: 0,
    geodesCracked: 0,
    matesMet: 0,
    bossesSlain: 0,
    questIndex: 0,
    questProgress: 0,
    quests: CELL_QUESTS,
    unlockedSet: new Set(unlockedParts),
    readyToAdvance: initialGrowth >= CELL_DNA_GOAL,
    openStudioRequested: false,
    player: {
      x: 0,
      z: 0,
      vx: 0,
      vz: 0,
      heading: 0,
      turnLean: 0,
      speedNorm: 0,
      radius: 0.62 + savedMolt * 0.27,
      hp: stats.health,
      maxHp: stats.health,
      boostTimer: 0,
      boostCd: 0,
      pulseCd: 0,
      vortexCd: 0,
      vortexTimer: 0,
      mateCd: 0,
      frenzyTimer: 0,
      stealthed: false,
      invuln: 1.2,
      poisonTimer: 0,
      targetX: null,
      targetZ: null,
    },
    mate: null, // Active summoned mate cell { x, z, heading, species, life }
    boss: savedMolt >= 1 ? createBossSpec(seed, savedMolt) : null,
    spawnedBossMask: 0,
    projectiles: [],
    foods,
    geodes,
    vents,
    whirlpools,
    sanctuaries,
    toxinClouds,
    rivals,
    vfx: [],
    events: [],
  };
}

function _awardCellDna(sim, lineage, amount, biomassMult = 1.0) {
  sim.dna += amount;
  sim.growthDna += Math.round(amount * biomassMult);
  lineage.dna = Math.round(sim.dna);
}

function _advanceQuest(sim, lineage, questId, delta = 1) {
  const activeQ = sim.quests[sim.questIndex];
  if (!activeQ) return;
  if (activeQ.id !== questId) return;
  sim.questProgress += delta;
  if (sim.questProgress >= activeQ.goal) {
    sim.questProgress = 0;
    sim.questIndex = Math.min(sim.quests.length, sim.questIndex + 1);
    _awardCellDna(sim, lineage, activeQ.rewardDna, 0);
    sim.growthDna += activeQ.rewardBiomass;
    lineage.runScore += 950;
    sim.vfx.push({ kind: 'boost_ring', x: sim.player.x, z: sim.player.z, color: 0xfacc15, age: 0, life: 0.85 });
    sim.events.push({ type: 'sfx', cue: 'ally' });
    sim.events.push({
      type: 'toast',
      text: `Tidepool Quest Complete! +${activeQ.rewardDna} DNA & +${activeQ.rewardBiomass} Growth Biomass!`,
    });
  }
}

function _unlockNextGene(sim) {
  const locked = CELL_GENE_DROPS.find(id => !sim.unlockedSet.has(id));
  if (locked) {
    sim.unlockedSet.add(locked);
    sim.events.push({ type: 'part_unlock', partId: locked });
    return locked;
  }
  return null;
}

export function refreshCellPlayerStats(sim, species) {
  sim.stats = computeSpeciesStats(species);
  sim.abilities = describeCellAbilities(species);
  sim.player.maxHp = sim.stats.health;
  sim.player.hp = Math.min(sim.player.maxHp, sim.player.hp + 35);
  sim.player.radius = 0.62 + sim.moltTier * 0.27;
}

// [Space] Ability: Jet Surge / Spine Ram Dash
export function triggerCellJetBoost(sim) {
  const p = sim.player;
  if (p.boostCd > 0) return false;
  const { org } = sim.abilities;
  p.boostTimer = org.hasJet ? 1.05 : 0.85;
  p.boostCd = org.hasJet ? 1.6 : 2.1;
  const surgeSpd = 8.5 + sim.stats.speed * 1.4;
  p.vx = Math.sin(p.heading) * surgeSpd;
  p.vz = Math.cos(p.heading) * surgeSpd;
  sim.vfx.push({ kind: 'boost_ring', x: p.x, z: p.z, color: 0x38bdf8, age: 0, life: 0.65 });
  sim.events.push({ type: 'sfx', cue: 'boost' });
  return true;
}

// [1] Ability: Bio-Volt EMP / Venom Volley / Hydro-Pulse
export function triggerCellBioPulse(sim, lineage) {
  const p = sim.player;
  if (p.pulseCd > 0) return false;
  const { org } = sim.abilities;
  p.pulseCd = org.hasSpark ? 3.2 : org.hasPoison ? 2.0 : 2.6;
  _advanceQuest(sim, lineage, 'mate_or_evolve', 1);

  if (org.hasSpark) {
    // 360-degree crackling Electric EMP Shockwave that stuns & damages all nearby cells and cracks geodes!
    const empRadius = p.radius * 4.4 + 2.4;
    sim.vfx.push({ kind: 'emp_blast', x: p.x, z: p.z, radius: empRadius, color: 0xfef08a, age: 0, life: 0.7 });
    sim.events.push({ type: 'sfx', cue: 'attack' });

    for (const r of sim.rivals) {
      if (Math.hypot(r.x - p.x, r.z - p.z) <= empRadius) {
        r.stunTimer = 2.4;
        r.hp -= 28 + sim.stats.spit * 5;
        if (r.hp <= 0) _handleRivalDefeated(sim, r, lineage);
      }
    }
    if (sim.boss && Math.hypot(sim.boss.x - p.x, sim.boss.z - p.z) <= empRadius + sim.boss.radius) {
      sim.boss.stunTimer = 1.6;
      sim.boss.hp -= 34 + sim.stats.spit * 5;
      if (sim.boss.hp <= 0) _handleBossDefeated(sim, sim.boss, lineage);
    }
    for (const g of sim.geodes) {
      if (g.respawnTimer <= 0 && Math.hypot(g.x - p.x, g.z - p.z) <= empRadius) {
        _damageGeode(sim, g, 2, lineage);
      }
    }
    return true;
  }

  if (org.hasPoison) {
    // Twin aimed Corrosive Acid Globules + protective rear toxin puff!
    for (const spread of [-0.18, 0.18]) {
      const ang = p.heading + spread;
      sim.projectiles.push({
        owner: 'player',
        kind: 'venom',
        x: p.x + Math.sin(ang) * p.radius,
        z: p.z + Math.cos(ang) * p.radius,
        vx: Math.sin(ang) * 12.5,
        vz: Math.cos(ang) * 12.5,
        dmg: 22 + sim.stats.spit * 6,
        life: 1.5,
        color: 0x4ade80,
      });
    }
    sim.vfx.push({ kind: 'toxin_puff', x: p.x, z: p.z, color: 0x4ade80, age: 0, life: 0.9 });
    sim.events.push({ type: 'sfx', cue: 'attack' });
    return true;
  }

  // Starter Hydro-Pulse Knockback & Geode Cracker
  const pulseR = p.radius * 3.6 + 2.0;
  sim.vfx.push({ kind: 'boost_ring', x: p.x, z: p.z, color: 0x67e8f9, age: 0, life: 0.55 });
  sim.events.push({ type: 'sfx', cue: 'boost' });
  for (const r of sim.rivals) {
    const dx = r.x - p.x;
    const dz = r.z - p.z;
    const d = Math.hypot(dx, dz) || 1;
    if (d <= pulseR) {
      r.x = clampArena(r.x + (dx / d) * 3.2);
      r.z = clampArena(r.z + (dz / d) * 3.2);
      r.stunTimer = Math.max(r.stunTimer, 0.9);
      r.hp -= 14;
      if (r.hp <= 0) _handleRivalDefeated(sim, r, lineage);
    }
  }
  for (const g of sim.geodes) {
    if (g.respawnTimer <= 0 && Math.hypot(g.x - p.x, g.z - p.z) <= pulseR) {
      _damageGeode(sim, g, 1, lineage);
    }
  }
  return true;
}

// [2] Ability: Siphon Leech Harpoon / Frenzy Crunch / Filter Suction Vortex
export function triggerCellFeedingSkill(sim, lineage) {
  const p = sim.player;
  if (p.vortexCd > 0) return false;
  const { org } = sim.abilities;
  _advanceQuest(sim, lineage, 'mate_or_evolve', 1);

  if (org.hasProboscis) {
    p.vortexCd = 2.6;
    // Find nearest rival or boss within harpoon range (even huge predators!) and leech DNA + HP!
    let bestTarget = null;
    let bestDist = 8.5 + p.radius;
    for (const r of sim.rivals) {
      const d = Math.hypot(r.x - p.x, r.z - p.z);
      if (d < bestDist) {
        bestDist = d;
        bestTarget = r;
      }
    }
    if (sim.boss && Math.hypot(sim.boss.x - p.x, sim.boss.z - p.z) < bestDist + 2) {
      bestTarget = sim.boss;
    }

    if (bestTarget) {
      bestTarget.hp -= 24 + sim.stats.bite * 5;
      p.hp = Math.min(p.maxHp, p.hp + 18);
      _awardCellDna(sim, lineage, 14, 1.15);
      sim.meatEaten += 1;
      sim.plantsEaten += 1;
      _advanceQuest(sim, lineage, 'biome_explorer', 1);
      sim.vfx.push({
        kind: 'leech_beam',
        x: p.x,
        z: p.z,
        tx: bestTarget.x,
        tz: bestTarget.z,
        color: 0xf472b6,
        age: 0,
        life: 0.45,
      });
      sim.events.push({ type: 'sfx', cue: 'eat_meat' });
      if (bestTarget.hp <= 0) {
        if (bestTarget === sim.boss) _handleBossDefeated(sim, sim.boss, lineage);
        else _handleRivalDefeated(sim, bestTarget, lineage);
      }
    } else {
      // Pull nearby food morsels if no rival in range
      p.vortexTimer = 1.6;
      sim.events.push({ type: 'sfx', cue: 'boost' });
    }
    return true;
  }

  if (org.hasJaw) {
    // Carnivore Frenzy Crunch Lunge!
    p.vortexCd = 2.2;
    p.boostTimer = 0.45;
    const lungeSpd = 10.2 + sim.stats.speed * 1.2;
    p.vx = Math.sin(p.heading) * lungeSpd;
    p.vz = Math.cos(p.heading) * lungeSpd;
    const biteX = p.x + Math.sin(p.heading) * (p.radius + 1.2);
    const biteZ = p.z + Math.cos(p.heading) * (p.radius + 1.2);
    sim.vfx.push({ kind: 'crunch_bite', x: biteX, z: biteZ, color: 0xf43f5e, age: 0, life: 0.4 });
    sim.events.push({ type: 'sfx', cue: 'attack' });

    for (const r of sim.rivals) {
      if (Math.hypot(r.x - biteX, r.z - biteZ) <= p.radius + r.radius + 1.6) {
        r.hp -= 42 + sim.stats.bite * 8;
        p.hp = Math.min(p.maxHp, p.hp + 15);
        if (r.hp <= 0) _handleRivalDefeated(sim, r, lineage);
      }
    }
    if (sim.boss && Math.hypot(sim.boss.x - biteX, sim.boss.z - biteZ) <= p.radius + sim.boss.radius + 1.8) {
      sim.boss.hp -= 46 + sim.stats.bite * 8;
      if (sim.boss.hp <= 0) _handleBossDefeated(sim, sim.boss, lineage);
    }
    for (const g of sim.geodes) {
      if (g.respawnTimer <= 0 && Math.hypot(g.x - biteX, g.z - biteZ) <= p.radius + 2.2) {
        _damageGeode(sim, g, 2, lineage);
      }
    }
    return true;
  }

  // Filter Feeder Suction Vortex: vacuums all nutrients in a wide radius for 2.6 seconds!
  p.vortexCd = 3.6;
  p.vortexTimer = 2.6;
  sim.vfx.push({ kind: 'vortex_cone', x: p.x, z: p.z, color: 0x34d399, age: 0, life: 0.8 });
  sim.events.push({ type: 'sfx', cue: 'eat_plant' });
  return true;
}

// [3] Ability: Pheromone Mating Call -> Summons a Consort Cell of your species!
export function triggerCellMatingCall(sim, species) {
  const p = sim.player;
  if (p.mateCd > 0 || sim.mate) {
    if (sim.mate) {
      sim.events.push({ type: 'toast', text: 'Swim to your glowing Mate (💖) to divide & evolve!' });
    }
    return false;
  }
  p.mateCd = 7.0;
  const ang = p.heading + (sim.rng() > 0.5 ? 1.15 : -1.15);
  const dist = 6.2;
  sim.mate = {
    x: clampArena(p.x + Math.sin(ang) * dist),
    z: clampArena(p.z + Math.cos(ang) * dist),
    heading: ang + Math.PI,
    radius: p.radius * 0.96,
    species: structuredClone(species),
    life: 16.0,
  };
  sim.vfx.push({ kind: 'mate_call', x: p.x, z: p.z, color: 0xf472b6, age: 0, life: 0.95 });
  sim.events.push({ type: 'sfx', cue: 'sing', pitch: sim.stats.pitchHz || 340 });
  sim.events.push({ type: 'toast', text: '💖 A Mate heard your song! Swim together to perform Mitosis & Evolve!' });
  return true;
}

function _damageGeode(sim, geode, dmg, lineage) {
  if (geode.respawnTimer > 0) return;
  geode.hp -= dmg;
  geode.hitFlash = 0.3;
  sim.vfx.push({ kind: 'eat_pop', x: geode.x, z: geode.z, color: 0xc084fc, age: 0, life: 0.45 });
  if (geode.hp <= 0) {
    geode.respawnTimer = 18.0;
    sim.geodesCracked += 1;
    _awardCellDna(sim, lineage, 26, 1.2);
    lineage.runScore += 650;
    _unlockNextGene(sim);
    _advanceQuest(sim, lineage, 'crack_geode', 1);
    sim.vfx.push({ kind: 'emp_blast', x: geode.x, z: geode.z, radius: 3.4, color: 0xd8b4fe, age: 0, life: 0.65 });
    sim.events.push({ type: 'sfx', cue: 'crystal' });
  } else {
    sim.events.push({ type: 'sfx', cue: 'place_part' });
  }
}

function _handleRivalDefeated(sim, r, lineage) {
  const dnaDrop = 16 + r.tier * 11;
  _awardCellDna(sim, lineage, dnaDrop, 1.15);
  sim.meatEaten += 2;
  sim.rivalsDefeated += 1;
  lineage.runScore += 480 + r.tier * 180;
  sim.player.hp = Math.min(sim.player.maxHp, sim.player.hp + 18);
  _advanceQuest(sim, lineage, 'biome_explorer', 1);
  if (r.tier >= 2 && sim.rng() > 0.55) _unlockNextGene(sim);

  sim.vfx.push({ kind: 'emp_blast', x: r.x, z: r.z, radius: r.radius * 2.5, color: 0xfb7185, age: 0, life: 0.5 });
  sim.events.push({ type: 'sfx', cue: 'hunt_win' });

  // Respawn rival far away scaled to ecosystem
  r.hp = r.maxHp;
  r.stunTimer = 0;
  r.poisonTimer = 0;
  const ang = sim.rng() * Math.PI * 2;
  r.x = clampArena(sim.player.x + Math.cos(ang) * 32);
  r.z = clampArena(sim.player.z + Math.sin(ang) * 32);
}

function _handleBossDefeated(sim, boss, lineage) {
  sim.bossesSlain += 1;
  _awardCellDna(sim, lineage, boss.rewardDna, 1.25);
  lineage.runScore += 3_500 * boss.bossTier;
  sim.player.hp = sim.player.maxHp;
  if (boss.geneDrop && !sim.unlockedSet.has(boss.geneDrop)) {
    sim.unlockedSet.add(boss.geneDrop);
    sim.events.push({ type: 'part_unlock', partId: boss.geneDrop });
  } else {
    _unlockNextGene(sim);
  }
  _advanceQuest(sim, lineage, 'biome_explorer', 2);
  _advanceQuest(sim, lineage, 'apex_showdown', 1);
  sim.vfx.push({ kind: 'emp_blast', x: boss.x, z: boss.z, radius: 6.5, color: 0xfacc15, age: 0, life: 1.1 });
  sim.events.push({ type: 'sfx', cue: 'ally' });
  sim.events.push({
    type: 'toast',
    text: `👑 Defeated Apex ${boss.title}! +${boss.rewardDna} DNA & +${3500 * boss.bossTier} Mastery!`,
  });
  sim.boss = null;
}

export function stepCellSimulation(sim, input, dt, lineage) {
  const p = sim.player;
  const { org } = sim.abilities;

  p.invuln = Math.max(0, p.invuln - dt);
  p.boostTimer = Math.max(0, p.boostTimer - dt);
  p.boostCd = Math.max(0, p.boostCd - dt);
  p.pulseCd = Math.max(0, p.pulseCd - dt);
  p.vortexCd = Math.max(0, p.vortexCd - dt);
  p.vortexTimer = Math.max(0, p.vortexTimer - dt);
  p.mateCd = Math.max(0, p.mateCd - dt);
  p.frenzyTimer = Math.max(0, p.frenzyTimer - dt);

  if (p.poisonTimer > 0) {
    p.poisonTimer = Math.max(0, p.poisonTimer - dt);
    if (!org.hasPoison) p.hp = Math.max(1, p.hp - dt * 5.5);
  }

  for (let i = sim.vfx.length - 1; i >= 0; i--) {
    sim.vfx[i].age += dt;
    if (sim.vfx[i].age >= sim.vfx[i].life) sim.vfx.splice(i, 1);
  }

  sim.biome = getTidepoolBiomeAt(p.x, p.z);

  // 1. Kelp Sanctuary Stealth & Soothing Regeneration!
  p.stealthed = false;
  for (const s of sim.sanctuaries) {
    if (Math.hypot(p.x - s.x, p.z - s.z) < s.radius) {
      p.stealthed = true;
      p.hp = Math.min(p.maxHp, p.hp + dt * 7.5);
      break;
    }
  }

  // 2. Player Steering, Smooth Turning & Currents
  let moveX = input.moveX || 0;
  let moveZ = input.moveZ || 0;
  if (Math.hypot(moveX, moveZ) > 0.05) {
    p.targetX = null;
    p.targetZ = null;
  } else if (p.targetX !== null) {
    const dx = p.targetX - p.x;
    const dz = p.targetZ - p.z;
    const d = Math.hypot(dx, dz);
    if (d > 0.45) {
      moveX = dx / d;
      moveZ = dz / d;
    } else {
      p.targetX = null;
      p.targetZ = null;
    }
  }

  const boostMult = (p.boostTimer > 0 ? 1.85 : 1.0) * (p.frenzyTimer > 0 ? 1.3 : 1.0);
  const maxSpd = (3.8 + sim.stats.speed * 0.98 + (org.hasFin ? 0.8 : 0)) * boostMult;
  const len = Math.hypot(moveX, moveZ);
  if (len > 0.04) {
    const nx = moveX / len;
    const nz = moveZ / len;
    const targetHeading = Math.atan2(nx, nz);
    const turned = smoothAngleLerp(p.heading, targetHeading, (org.hasFin ? 15.5 : 12.5) * dt);
    p.heading = turned.angle;
    p.turnLean = Math.max(-0.42, Math.min(0.42, turned.diff * 0.5));
    const align = Math.max(0.35, Math.cos(Math.min(Math.PI, Math.abs(turned.diff))) * 0.5 + 0.5);
    const fwdX = Math.sin(p.heading);
    const fwdZ = Math.cos(p.heading);
    const mag = Math.min(1, len) * maxSpd * align;
    p.vx += (fwdX * mag - p.vx) * Math.min(1, dt * 8.0);
    p.vz += (fwdZ * mag - p.vz) * Math.min(1, dt * 8.0);
  } else {
    p.vx *= Math.max(0, 1 - dt * 4.2);
    p.vz *= Math.max(0, 1 - dt * 4.2);
    p.turnLean *= Math.max(0, 1 - dt * 8.0);
  }

  // 3. Whirlpool Tangential Slingshot Currents!
  for (const w of sim.whirlpools) {
    const dx = p.x - w.x;
    const dz = p.z - w.z;
    const d = Math.hypot(dx, dz);
    if (d < w.radius && d > 0.25) {
      const strength = (1 - d / w.radius) * 11.5;
      const tanX = (-dz / d) * w.spin;
      const tanZ = (dx / d) * w.spin;
      p.vx += (tanX * strength - (dx / d) * strength * 0.28) * dt;
      p.vz += (tanZ * strength - (dz / d) * strength * 0.28) * dt;
    }
  }

  p.x = wrapCoord(p.x + p.vx * dt);
  p.z = wrapCoord(p.z + p.vz * dt);
  p.speedNorm = Math.min(1.4, Math.hypot(p.vx, p.vz) / 5.5);

  // 4. Hydrothermal Black-Smoker Vents (Periodic Eruptions + Golden Enzyme Spawns!)
  for (const v of sim.vents) {
    v.cycle += dt;
    const wasErupting = v.erupting;
    v.erupting = (v.cycle % 7.5) > 5.4;
    if (v.erupting && !wasErupting) {
      // Spew high-value Golden Vent Enzymes!
      const ea = sim.rng() * Math.PI * 2;
      const targetSlot = sim.foods[Math.floor(sim.rng() * sim.foods.length)];
      if (targetSlot) {
        targetSlot.kind = 'enzyme';
        targetSlot.x = clampArena(v.x + Math.cos(ea) * 3.8);
        targetSlot.z = clampArena(v.z + Math.sin(ea) * 3.8);
        targetSlot.vx = Math.cos(ea) * 1.6;
        targetSlot.vz = Math.sin(ea) * 1.6;
      }
      if (Math.hypot(p.x - v.x, p.z - v.z) < 22) {
        sim.vfx.push({ kind: 'boost_ring', x: v.x, z: v.z, color: 0xf97316, age: 0, life: 0.75 });
      }
    }
    if (v.erupting) {
      const dv = Math.hypot(p.x - v.x, p.z - v.z);
      if (dv < v.radius + p.radius * 0.6) {
        const pushX = (p.x - v.x) / (dv || 1);
        const pushZ = (p.z - v.z) / (dv || 1);
        p.vx += pushX * 22 * dt;
        p.vz += pushZ * 22 * dt;
        if (p.invuln <= 0) {
          p.hp -= 14;
          p.invuln = 0.8;
          sim.events.push({ type: 'sfx', cue: 'hurt' });
        }
      }
    }
  }

  // 5. Corrosive Toxic Brine Gardens (Venom Sac grants Toxin Immunity & healing!)
  for (const tc of sim.toxinClouds) {
    tc.phase += dt * 0.4;
    tc.x = clampArena(tc.x + Math.cos(tc.phase) * 0.35 * dt);
    tc.z = clampArena(tc.z + Math.sin(tc.phase) * 0.35 * dt);
    if (Math.hypot(p.x - tc.x, p.z - tc.z) < tc.radius) {
      if (org.hasPoison) {
        p.hp = Math.min(p.maxHp, p.hp + dt * 6.0);
      } else {
        p.poisonTimer = 1.2;
      }
    }
  }

  // 6. Projectiles (Player & Boss Venom / Bio-Volt Shots)
  for (let i = sim.projectiles.length - 1; i >= 0; i--) {
    const pr = sim.projectiles[i];
    pr.life -= dt;
    pr.x = wrapCoord(pr.x + pr.vx * dt);
    pr.z = wrapCoord(pr.z + pr.vz * dt);
    if (pr.life <= 0) {
      sim.projectiles.splice(i, 1);
      continue;
    }

    if (pr.owner === 'player') {
      let hit = false;
      for (const r of sim.rivals) {
        if (Math.hypot(r.x - pr.x, r.z - pr.z) < r.radius + 0.45) {
          r.hp -= pr.dmg;
          r.poisonTimer = 3.0;
          hit = true;
          if (r.hp <= 0) _handleRivalDefeated(sim, r, lineage);
          break;
        }
      }
      if (!hit && sim.boss && Math.hypot(sim.boss.x - pr.x, sim.boss.z - pr.z) < sim.boss.radius + 0.5) {
        sim.boss.hp -= pr.dmg;
        hit = true;
        if (sim.boss.hp <= 0) _handleBossDefeated(sim, sim.boss, lineage);
      }
      if (!hit) {
        for (const g of sim.geodes) {
          if (g.respawnTimer <= 0 && Math.hypot(g.x - pr.x, g.z - pr.z) < 1.2) {
            _damageGeode(sim, g, 1, lineage);
            hit = true;
            break;
          }
        }
      }
      if (hit) {
        sim.vfx.push({ kind: 'eat_pop', x: pr.x, z: pr.z, color: pr.color, age: 0, life: 0.35 });
        sim.projectiles.splice(i, 1);
      }
    } else if (Math.hypot(p.x - pr.x, p.z - pr.z) < p.radius + 0.38 && p.invuln <= 0) {
      p.hp -= pr.dmg;
      p.invuln = 0.75;
      sim.events.push({ type: 'sfx', cue: 'hurt' });
      sim.projectiles.splice(i, 1);
    }
  }

  // 7. Nutrient Grazing, Filter Suction Vortex & Golden Vent Enzymes!
  const diet = sim.stats.diet;
  const pickupR = p.radius + 0.55;
  const suctionR = p.vortexTimer > 0 ? p.radius * 4.5 + 4.2 : 0;

  for (const f of sim.foods) {
    f.x = wrapCoord(f.x + f.vx * dt);
    f.z = wrapCoord(f.z + f.vz * dt);

    const dx = p.x - f.x;
    const dz = p.z - f.z;
    const d = Math.hypot(dx, dz);

    // Filter Vortex pulls edible nutrients right into your cell!
    if (suctionR > 0 && d < suctionR && d > 0.1) {
      const canEat =
        f.kind === 'enzyme' ||
        f.kind === 'mutagen' ||
        (f.kind === 'plant' && diet !== 'carnivore') ||
        (f.kind === 'meat' && diet !== 'herbivore');
      if (canEat) {
        f.x += (dx / d) * 11.5 * dt;
        f.z += (dz / d) * 11.5 * dt;
      }
    }

    if (d > pickupR) continue;

    if (f.kind === 'enzyme') {
      _awardCellDna(sim, lineage, 18, 1.2);
      p.frenzyTimer = 5.5;
      p.hp = Math.min(p.maxHp, p.hp + 20);
      lineage.runScore += 320;
      _advanceQuest(sim, lineage, 'forage_intro', 1);
      _advanceQuest(sim, lineage, 'biome_explorer', 1);
      sim.events.push({ type: 'sfx', cue: 'crystal' });
    } else if (f.kind === 'mutagen') {
      _awardCellDna(sim, lineage, 22, 1.25);
      p.hp = Math.min(p.maxHp, p.hp + 15);
      lineage.runScore += 380;
      if (sim.rng() > 0.65) _unlockNextGene(sim);
      _advanceQuest(sim, lineage, 'forage_intro', 1);
      _advanceQuest(sim, lineage, 'biome_explorer', 1);
      sim.events.push({ type: 'sfx', cue: 'crystal' });
    } else if (f.kind === 'plant') {
      if (diet === 'carnivore') continue;
      const gain = diet === 'herbivore' ? 9 : 7;
      _awardCellDna(sim, lineage, gain, 1.0);
      sim.plantsEaten += 1;
      p.hp = Math.min(p.maxHp, p.hp + 9);
      lineage.runScore += 120;
      _advanceQuest(sim, lineage, 'forage_intro', 1);
      sim.events.push({ type: 'sfx', cue: 'eat_plant' });
    } else {
      if (diet === 'herbivore') continue;
      const gain = diet === 'carnivore' ? 10 : 7;
      _awardCellDna(sim, lineage, gain, 1.0);
      sim.meatEaten += 1;
      p.hp = Math.min(p.maxHp, p.hp + 11);
      lineage.runScore += 140;
      _advanceQuest(sim, lineage, 'forage_intro', 1);
      sim.events.push({ type: 'sfx', cue: 'eat_meat' });
    }

    sim.vfx.push({
      kind: 'eat_pop',
      x: f.x,
      z: f.z,
      color:
        f.kind === 'enzyme'
          ? 0xfacc15
          : f.kind === 'mutagen'
            ? 0xe879f9
            : f.kind === 'plant'
              ? 0x4ade80
              : 0xfb7185,
      age: 0,
      life: 0.42,
    });

    f.x = (sim.rng() * 2 - 1) * (CELL_ARENA - 4);
    f.z = (sim.rng() * 2 - 1) * (CELL_ARENA - 4);
    const newBiome = getTidepoolBiomeAt(f.x, f.z);
    f.kind =
      newBiome === 'Thermal Vents' && sim.rng() > 0.72
        ? 'enzyme'
        : newBiome === 'Toxic Gardens' && sim.rng() > 0.75
          ? 'mutagen'
          : sim.rng() < 0.54
            ? 'plant'
            : 'meat';
  }

  // 8. Breakable Meteor Geodes (Dash-Ram or Bite on Contact!)
  for (const g of sim.geodes) {
    g.hitFlash = Math.max(0, g.hitFlash - dt);
    if (g.respawnTimer > 0) {
      g.respawnTimer -= dt;
      if (g.respawnTimer <= 0) {
        g.hp = g.maxHp;
        g.x = (sim.rng() * 2 - 1) * (CELL_ARENA - 10);
        g.z = (sim.rng() * 2 - 1) * (CELL_ARENA - 10);
      }
      continue;
    }
    const dg = Math.hypot(g.x - p.x, g.z - p.z);
    if (dg < p.radius + 0.95) {
      const pushX = (p.x - g.x) / (dg || 1);
      const pushZ = (p.z - g.z) / (dg || 1);
      p.x += pushX * 0.45;
      p.z += pushZ * 0.45;
      if (g.hitFlash <= 0) {
        const ramDmg = p.boostTimer > 0 || org.hasQuill || org.hasJaw ? 2 : 1;
        _damageGeode(sim, g, ramDmg, lineage);
      }
    }
  }

  // 9. Consort Mate Cell AI & Mitosis Mating Celebration!
  if (sim.mate) {
    sim.mate.life -= dt;
    const dx = p.x - sim.mate.x;
    const dz = p.z - sim.mate.z;
    const dm = Math.hypot(dx, dz);
    sim.mate.heading = Math.atan2(dx, dz);
    sim.mate.x += Math.sin(sim.mate.heading) * 3.4 * dt;
    sim.mate.z += Math.cos(sim.mate.heading) * 3.4 * dt;

    if (dm < p.radius + sim.mate.radius + 0.45) {
      sim.matesMet += 1;
      sim.mate = null;
      p.hp = p.maxHp;
      _awardCellDna(sim, lineage, 25, 0);
      sim.growthDna += 35;
      lineage.runScore += 850;
      _unlockNextGene(sim);
      _advanceQuest(sim, lineage, 'mate_or_evolve', 2);
      sim.vfx.push({ kind: 'mate_call', x: p.x, z: p.z, color: 0xf472b6, age: 0, life: 1.1 });
      sim.events.push({ type: 'sfx', cue: 'ally' });
      sim.events.push({
        type: 'mate_complete',
        text: '💖 Mitosis Complete! +25 DNA, +35 Growth Biomass & Gene Unlocked — Sculpt your next generation!',
      });
      sim.openStudioRequested = true;
    } else if (sim.mate.life <= 0) {
      sim.mate = null;
    }
  }

  // 10. Multi-Tier Rival Cell Ecosystem AI (Stealth-Aware!)
  for (const r of sim.rivals) {
    r.aiTimer -= dt;
    if (r.poisonTimer > 0) {
      r.poisonTimer -= dt;
      r.hp -= dt * 9.0;
      if (r.hp <= 0) {
        _handleRivalDefeated(sim, r, lineage);
        continue;
      }
    }
    if (r.stunTimer > 0) {
      r.stunTimer -= dt;
      continue;
    }

    const dx = p.x - r.x;
    const dz = p.z - r.z;
    const dist = Math.hypot(dx, dz);

    if (dist < 13.5 && !p.stealthed) {
      if (r.radius > p.radius * 1.12 && r.role === 'predator') {
        r.heading = smoothAngleLerp(r.heading, Math.atan2(dx, dz), 4.5 * dt).angle;
      } else if (p.radius > r.radius * 1.05 && diet !== 'herbivore') {
        r.heading = smoothAngleLerp(r.heading, Math.atan2(-dx, -dz), 5.5 * dt).angle;
      }
    } else if (r.aiTimer <= 0) {
      r.aiTimer = 1.6 + sim.rng() * 2.4;
      r.heading += (sim.rng() - 0.5) * 1.8;
    }

    const rSpd = 2.0 + r.tier * 0.42;
    r.x = wrapCoord(r.x + Math.sin(r.heading) * rSpd * dt);
    r.z = wrapCoord(r.z + Math.cos(r.heading) * rSpd * dt);

    if (dist < p.radius + r.radius * 0.85) {
      const rammingWithSpines = p.boostTimer > 0 && org.hasQuill;
      if ((p.radius >= r.radius * 0.94 && diet !== 'herbivore') || rammingWithSpines) {
        const biteDps = (22 + sim.stats.bite * 8 + (rammingWithSpines ? 28 : 0)) * dt * 3.8;
        r.hp -= biteDps;
        if (r.hp <= 0) _handleRivalDefeated(sim, r, lineage);
      } else if (r.role === 'predator' && p.invuln <= 0 && !p.stealthed) {
        p.hp -= 15 + r.tier * 5;
        p.invuln = 1.05;
        if (org.hasQuill || org.hasSpark) {
          r.hp -= 24;
          r.stunTimer = 0.8;
          if (r.hp <= 0) _handleRivalDefeated(sim, r, lineage);
        }
        sim.events.push({ type: 'sfx', cue: 'hurt' });
      }
    }
  }

  // 11. Apex Tidepool Boss AI (Tentacle Volleys, Telegraph Rings & Epic Drops!)
  if (sim.boss) {
    const b = sim.boss;
    b.atkTimer = (b.atkTimer || 2.2) - dt;
    if (b.stunTimer > 0) {
      b.stunTimer -= dt;
    } else {
      const dx = p.x - b.x;
      const dz = p.z - b.z;
      const db = Math.hypot(dx, dz);
      if (db < 22 && !p.stealthed) {
        b.heading = smoothAngleLerp(b.heading || 0, Math.atan2(dx, dz), 2.8 * dt).angle;
        b.x = clampArena(b.x + Math.sin(b.heading) * 2.45 * dt);
        b.z = clampArena(b.z + Math.cos(b.heading) * 2.45 * dt);

        if (b.atkTimer <= 0 && db < 15) {
          b.atkTimer = 2.6;
          // Boss fires 3 radial bio-projectiles!
          for (const spAng of [-0.32, 0, 0.32]) {
            const a = b.heading + spAng;
            sim.projectiles.push({
              owner: 'boss',
              kind: 'boss_orb',
              x: b.x + Math.sin(a) * b.radius,
              z: b.z + Math.cos(a) * b.radius,
              vx: Math.sin(a) * 7.8,
              vz: Math.cos(a) * 7.8,
              dmg: 14 + b.bossTier * 4,
              life: 2.2,
              color: b.bossTier === 2 ? 0xfacc15 : 0xf43f5e,
            });
          }
          sim.vfx.push({ kind: 'boost_ring', x: b.x, z: b.z, color: 0xf43f5e, age: 0, life: 0.55 });
        }
      } else {
        b.heading = (b.heading || 0) + dt * 0.45;
        b.x = clampArena(b.x + Math.sin(b.heading) * 1.4 * dt);
        b.z = clampArena(b.z + Math.cos(b.heading) * 1.4 * dt);
      }

      if (db < p.radius + b.radius * 0.85) {
        if (p.boostTimer > 0 || diet !== 'herbivore') {
          b.hp -= (20 + sim.stats.bite * 7 + (org.hasQuill ? 15 : 0)) * dt * 3.2;
        }
        if (b.hp <= 0) {
          _handleBossDefeated(sim, b, lineage);
        } else if (p.invuln <= 0) {
          p.hp -= 18 + b.bossTier * 5;
          p.invuln = 1.1;
          sim.events.push({ type: 'sfx', cue: 'hurt' });
        }
      }
    }
  }

  // Gentle Clutch Respawn inside nearest Kelp Sanctuary without losing DNA or Growth Biomass!
  if (p.hp <= 0) {
    p.hp = p.maxHp;
    p.invuln = 2.4;
    p.poisonTimer = 0;
    p.x = sim.sanctuaries[0].x;
    p.z = sim.sanctuaries[0].z;
    p.vx = 0;
    p.vz = 0;
    sim.vfx.push({ kind: 'boost_ring', x: p.x, z: p.z, color: 0x34d399, age: 0, life: 0.8 });
    sim.events.push({
      type: 'toast',
      text: 'Hatched safely inside a Kelp Sanctuary! All DNA & Growth Biomass preserved.',
    });
  }

  // 12. Multi-Scale Molt Epoch Progression (0 -> 1 -> 2 -> 3) + Apex Leviathan Spawns!
  // Also allow legacy direct `sim.dna = 650` test shortcuts to sync growthDna upward
  if (sim.dna > sim.growthDna) sim.growthDna = sim.dna;

  const targetMolt =
    sim.growthDna >= EPOCH_THRESHOLDS[3]
      ? 3
      : sim.growthDna >= EPOCH_THRESHOLDS[2]
        ? 2
        : sim.growthDna >= EPOCH_THRESHOLDS[1]
          ? 1
          : 0;

  if (targetMolt > sim.moltTier) {
    sim.moltTier = targetMolt;
    p.radius = 0.62 + sim.moltTier * 0.27;
    p.hp = p.maxHp;
    lineage.moltTier = sim.moltTier;
    lineage.runScore += 1_200;
    sim.vfx.push({ kind: 'emp_blast', x: p.x, z: p.z, radius: p.radius * 4.2, color: 0x38bdf8, age: 0, life: 0.9 });
    sim.events.push({ type: 'molt', tier: sim.moltTier, epochName: EPOCH_NAMES[sim.moltTier] });

    // Spawn the epoch's signature Apex Leviathan Boss if not yet spawned!
    const bit = 1 << sim.moltTier;
    if (!(sim.spawnedBossMask & bit)) {
      sim.spawnedBossMask |= bit;
      sim.boss = createBossSpec(sim.seed, sim.moltTier);
      sim.events.push({
        type: 'toast',
        text: `⚠ Epoch ${sim.moltTier + 1} (${EPOCH_NAMES[sim.moltTier]}): Apex "${sim.boss.title}" surfaced in the tidepool!`,
      });
    }
  }

  lineage.dna = Math.round(sim.dna);
  if (sim.growthDna >= CELL_DNA_GOAL && !sim.readyToAdvance) {
    sim.readyToAdvance = true;
    _advanceQuest(sim, lineage, 'apex_showdown', 1);
    lineage.cellTrait = evaluateCellTrait(sim.plantsEaten, sim.meatEaten);
    sim.events.push({ type: 'stage_ready', stage: 1, trait: lineage.cellTrait });
  }
}

export function finalizeCellStage(sim, progress) {
  const lin = progress.lineage;
  lin.cellTrait = evaluateCellTrait(sim.plantsEaten, sim.meatEaten);
  lin.stage = 2;
  lin.brainTier = 1;
  lin.runScore += 5_000;

  // Unlock all 4 terrestrial leg archetypes + a diverse starter creature toolkit so the player guides their own design!
  const beachUnlocks = [
    'l_reptile',
    'l_sprinter',
    'l_pillar',
    'l_insect',
    'g_claw',
    'g_suction',
    'g_hand',
    'm_beak',
    'm_molar',
    'm_fang',
    'w_horn',
    'w_shell',
    's_crest',
    's_vocal',
    'f_glide',
  ];
  const set = new Set([...progress.unlockedParts, ...sim.unlockedSet, ...beachUnlocks]);
  progress.unlockedParts = [...set];
  progress.unlockedStage = Math.max(progress.unlockedStage, 2);

  // Shed aquatic-only flagella/jets (refunding their DNA!) + grant +160 Landfall Evolution DNA for the Creature Creator!
  let aquaticRefund = 0;
  for (const p of lin.species.parts) {
    if (p.id === 'l_flagella' || p.id === 'l_jet') {
      aquaticRefund += PART_CATALOG[p.id]?.cost || 15;
    }
  }
  lin.dna = Math.max(210, Math.round(sim.dna) + aquaticRefund + 160);

  // Gently lift a flat cell spine into an amphibious starter body while preserving all player-sculpted bones, colors & parts!
  const ys = lin.species.spine.map(v => v.y);
  const isFlatAquatic = Math.max(...ys) - Math.min(...ys) < 180;
  const oldHeadIdx = Math.max(0, lin.species.spine.length - 1);
  if (lin.species.spine.length <= 3 && isFlatAquatic) {
    lin.species.spine = [
      { x: 0, y: 180, z: -420, r: 135 },
      { x: 0, y: 270, z: -120, r: 235 },
      { x: 0, y: 340, z: 160, r: 245 },
      { x: 0, y: 460, z: 420, r: 205 },
    ];
  } else if (isFlatAquatic) {
    lin.species.spine = lin.species.spine.map((v, idx, arr) => ({
      ...v,
      y: Math.round(170 + (idx / Math.max(1, arr.length - 1)) * 260),
    }));
  }

  const newHeadIdx = Math.max(0, lin.species.spine.length - 1);
  lin.species.parts = lin.species.parts
    .filter(p => p.id !== 'l_flagella' && p.id !== 'l_jet')
    .map(p => {
      const meta = PART_CATALOG[p.id];
      const wasHead = p.bone >= oldHeadIdx;
      const isCranial = meta?.category === 'mouth' || meta?.shape?.startsWith('eye_');
      return {
        ...p,
        bone: isCranial || wasHead ? newHeadIdx : Math.min(newHeadIdx, p.bone),
      };
    });

  progress.stats.erasCleared = Math.max(progress.stats.erasCleared, 1);
  return lin.cellTrait;
}
