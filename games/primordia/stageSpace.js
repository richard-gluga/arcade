// Primordia — Stage 5: 48-Star Galaxy, Spice Arbitrage, T0-T3 Terraforming, Food-Web Abduction & Galactic Core

import { MAX_CARGO, MAX_PLANET_DELTAS } from './progress.js';
import {
  computeBlockStats,
  generateProceduralBlockDesign,
  generateProceduralSpecies,
  speciesName,
} from './genetics.js';
import { ARCHETYPE_CATALOG, deriveSpaceArchetype } from './consequences.js';
import {
  generateStarCluster,
  effectivePlanetTScore,
  findLandSpots,
  moveOnSphere,
  greatCircleDistance,
  samplePlanetSurface,
  dot3,
  tangentBasis,
  projectTangent,
  stepAlongTangent,
  turnTangentToward,
  SPICE_TYPES,
  ALIEN_EMPIRES,
} from './planet.js';

export const DRIVE_RANGES = Object.freeze([0, 26, 38, 54, 76, 120]);
export const DRIVE_UPGRADE_COSTS = Object.freeze([0, 0, 2_500, 5_500, 9_500, 15_000]);

export function createSpaceSimulation(lineage) {
  const seed = lineage.seed || 104729;
  if (!lineage.archetype) lineage.archetype = deriveSpaceArchetype(lineage);

  const stars = generateStarCluster(seed);
  const ufoStats = computeBlockStats(lineage.species.ufoBlocks);

  // Initialize Empire Relations from saved state or defaults
  const empires = ALIEN_EMPIRES.map(emp => {
    const saved = lineage.empires?.find(e => e.id === emp.id);
    const cultBonus = lineage.civTrait === 'cultural' && !emp.isCoreGuard ? 25 : 0;
    const rel = saved ? saved.rel : Math.max(-100, Math.min(100, emp.baseRel + cultBonus));
    return {
      id: emp.id,
      name: emp.name,
      ethos: emp.ethos,
      color: emp.color,
      isCoreGuard: !!emp.isCoreGuard,
      rel,
      allied: saved ? saved.allied : rel >= 80,
      war: saved ? saved.war : rel <= -70,
      systems: stars.filter(s => s.baseOwner === emp.id).length,
    };
  });

  const initialCargo =
    (!lineage.cargo || lineage.cargo.length === 0) && (!lineage.planetDeltas || lineage.planetDeltas.length === 0)
      ? [
          { kind: 'flora', code: 0, qty: 2 },
          { kind: 'herbivore', code: 0, qty: 2 },
          { kind: 'carnivore', code: 0, qty: 1 },
        ]
      : structuredClone(lineage.cargo || []);

  const sim = {
    stage: 5,
    seed,
    stars,
    ufoStats,
    zoomMode: 'surface', // 'surface' | 'system' | 'galaxy'
    starIdx: lineage.starIdx || 0,
    planetIdx: lineage.planetIdx || 0,
    driveRank: lineage.driveRank || 1,
    jumpRadius: DRIVE_RANGES[lineage.driveRank || 1],
    money: lineage.money || 5_000,
    energy: lineage.energy || 1_000,
    maxEnergy: 1_000 + ufoStats.power * 5,
    hull: lineage.hull || 1_000,
    maxHull: 1_000 + ufoStats.hull * 4,
    staffCharges: lineage.staffCharges || 0,
    ascended: !!lineage.ascended,
    superCooldown: 0,
    truceTimer: 0,
    missionCooldown: 6.0,
    activeMission: null,
    planetDeltas: structuredClone(lineage.planetDeltas || []),
    empires,
    cargo: initialCargo,
    surfaceLife: [],
    planetDefense: null,
    ufo: {
      pos: { x: 0, y: 0.2, z: 0.98 },
      fwd: { x: 0, y: 1, z: 0 },
      heading: 0,
      bank: 0,
      pitchTilt: 0,
      targetPos: null,
      beamColor: 0,
      beamTimer: 0,
    },
    panX: 0,
    panZ: 0,
    activePlanetState: null,
    vfx: [],
    events: [],
  };

  sim.activePlanetState = getResolvedPlanet(sim, sim.starIdx, sim.planetIdx);
  const startCoast = findLandSpots(sim.activePlanetState.seed, 1, 0.3, true, 505)[0];
  if (startCoast) {
    sim.ufo.pos = { x: startCoast.x, y: startCoast.y, z: startCoast.z };
    sim.ufo.fwd = tangentBasis(sim.ufo.pos).north;
  }
  _refreshPlanetSurfaceActors(sim);
  return sim;
}

function _refreshPlanetSurfaceActors(sim) {
  const p = sim.activePlanetState;
  if (!p) return;

  // Populate roaming 3D wildlife on T1-T3 worlds!
  const count = p.tScore >= 3 ? 7 : p.tScore === 2 ? 5 : p.tScore === 1 ? 3 : 0;
  const spots = count > 0 ? findLandSpots(p.seed, count + 4, 0.22, p.tScore === 0, 610) : [];
  const life = [];
  for (let i = 0; i < count; i++) {
    const role = i % 3 === 0 ? 'predator' : i % 2 === 0 ? 'social' : 'balanced';
    const sp = generateProceduralSpecies(p.seed + 310 + i * 47, 2, role);
    const pos = spots[i % spots.length] || { x: 0, y: 1, z: 0 };
    life.push({
      id: `${p.star}_${p.planet}_${i}`,
      name: speciesName(sp.prefix, sp.suffix),
      role,
      species: sp,
      homePos: { ...pos },
      pos: { ...pos },
      fwd: tangentBasis(pos).north,
      phase: i * 1.7,
      speedNorm: 0.38,
    });
  }
  sim.surfaceLife = life;

  // Populate multi-pass Planetary Defenses (Colony Turrets + Empire Interceptor UFO) on alien-owned worlds!
  if (p.owner >= 2) {
    const emp = sim.empires.find(e => e.id === p.owner);
    const isCoreGuard = !!emp?.isCoreGuard;
    const maxHp = isCoreGuard ? 420 : 250 + Math.max(1, p.colonies) * 45;
    const keepKey = `${p.star}:${p.planet}:${p.owner}`;
    if (sim.planetDefense && sim.planetDefense.key === keepKey) {
      return;
    }
    const colSpots = findLandSpots(p.seed, Math.max(2, p.colonies || 1), 0.36, true, 505);
    const baseSpot = colSpots[0] || { x: 0, y: 0, z: 1 };
    const turrets = [0, 1, 2].map(tIdx => {
      const ang = tIdx * ((Math.PI * 2) / 3) + 0.4;
      return {
        id: tIdx,
        pos: moveOnSphere(baseSpot, Math.cos(ang) * 0.055, Math.sin(ang) * 0.055),
      };
    });
    const ethos = emp?.ethos === 'zealot' || emp?.ethos === 'warrior' ? 'military' : emp?.ethos === 'trader' ? 'economic' : 'cultural';
    const intPos = moveOnSphere(baseSpot, 0.07, 0.04);
    sim.planetDefense = {
      key: keepKey,
      owner: p.owner,
      hp: maxHp,
      maxHp,
      color: emp?.color || 0xf43f5e,
      cityBlocks: generateProceduralBlockDesign(p.seed + p.owner * 97, 'building', ethos),
      turrets,
      interceptor: {
        pos: intPos,
        fwd: tangentBasis(intPos).east,
        phase: 0,
        fireCooldown: 2.2,
        ufoBlocks: generateProceduralBlockDesign(p.seed + p.owner * 131, 'ufo', ethos),
      },
    };
  } else {
    sim.planetDefense = null;
  }
}

export function syncSpaceToLineage(sim, lineage) {
  lineage.starIdx = sim.starIdx | 0;
  lineage.planetIdx = sim.planetIdx | 0;
  lineage.driveRank = sim.driveRank | 0;
  lineage.money = Math.max(0, Math.round(sim.money));
  lineage.energy = Math.max(0, Math.min(10_000, Math.round(sim.energy)));
  lineage.hull = Math.max(0, Math.min(10_000, Math.round(sim.hull)));
  lineage.staffCharges = Math.max(0, Math.min(42, sim.staffCharges | 0));
  lineage.ascended = !!sim.ascended;
  lineage.planetDeltas = sim.planetDeltas.slice(0, MAX_PLANET_DELTAS).map(d => ({
    star: d.star | 0,
    planet: d.planet | 0,
    tScore: Math.max(0, Math.min(3, d.tScore | 0)),
    temp: Math.max(-100, Math.min(100, Math.round(d.temp))),
    atmo: Math.max(0, Math.min(100, Math.round(d.atmo))),
    flora: Math.max(0, Math.min(7, d.flora | 0)),
    fauna: Math.max(0, Math.min(63, d.fauna | 0)),
    colonies: Math.max(0, Math.min(5, d.colonies | 0)),
    spice: Math.max(0, Math.min(999, Math.floor(d.spice || 0))),
    owner: Math.max(0, Math.min(8, d.owner | 0)),
  }));
  lineage.empires = sim.empires.map(e => ({
    id: e.id | 0,
    rel: Math.max(-100, Math.min(100, Math.round(e.rel))),
    allied: !!e.allied,
    war: !!e.war,
    systems: Math.max(0, Math.min(64, e.systems | 0)),
  }));
  lineage.cargo = sim.cargo.slice(0, MAX_CARGO).map(c => ({
    kind: c.kind,
    code: c.code | 0,
    qty: Math.max(1, Math.min(999, Math.round(c.qty))),
  }));
}

export function getResolvedPlanet(sim, starIdx, planetIdx) {
  const star = sim.stars[starIdx] || sim.stars[0];
  const base = star.planets[planetIdx] || star.planets[0];
  const delta = sim.planetDeltas.find(d => d.star === star.index && d.planet === base.planet);
  if (!delta) {
    return {
      star: star.index,
      planet: base.planet,
      seed: base.seed,
      name: base.name,
      spiceCode: base.spiceCode,
      tScore: base.baseTScore,
      temp: base.baseTemp,
      atmo: base.baseAtmo,
      flora: base.baseFlora,
      fauna: base.baseFauna,
      colonies: base.baseColonies,
      spice: base.baseOwner === 1 ? 15 : 0,
      owner: base.baseOwner,
    };
  }
  return {
    star: star.index,
    planet: base.planet,
    seed: base.seed,
    name: base.name,
    spiceCode: base.spiceCode,
    ...delta,
  };
}

function _upsertPlanetDelta(sim, pState) {
  const idx = sim.planetDeltas.findIndex(d => d.star === pState.star && d.planet === pState.planet);
  const record = {
    star: pState.star,
    planet: pState.planet,
    tScore: Math.max(0, Math.min(3, pState.tScore | 0)),
    temp: Math.max(-100, Math.min(100, Math.round(pState.temp))),
    atmo: Math.max(0, Math.min(100, Math.round(pState.atmo))),
    flora: Math.max(0, Math.min(7, pState.flora | 0)),
    fauna: Math.max(0, Math.min(63, pState.fauna | 0)),
    colonies: Math.max(0, Math.min(5, pState.colonies | 0)),
    spice: Math.max(0, Math.min(999, Math.round(pState.spice))),
    owner: Math.max(0, Math.min(8, pState.owner | 0)),
  };
  if (idx >= 0) {
    sim.planetDeltas[idx] = record;
  } else {
    if (sim.planetDeltas.length >= MAX_PLANET_DELTAS) sim.planetDeltas.shift();
    sim.planetDeltas.push(record);
  }
  sim.activePlanetState = getResolvedPlanet(sim, sim.starIdx, sim.planetIdx);
}

function _addCargo(sim, kind, code, qty) {
  const existing = sim.cargo.find(c => c.kind === kind && c.code === code);
  if (existing) {
    existing.qty = Math.min(999, existing.qty + qty);
    return true;
  }
  if (sim.cargo.length >= MAX_CARGO) {
    sim.events.push({ type: 'toast', text: 'UFO Cargo Hold (12 slots) is full! Sell spice or seed life.' });
    return false;
  }
  sim.cargo.push({ kind, code, qty: Math.min(999, qty) });
  return true;
}

// =========================================================================
// INTERSTELLAR NAVIGATION & GALACTIC CORE ASCENSION
// =========================================================================

export function travelToStar(sim, targetStarIdx, lineage, progress) {
  const cur = sim.stars[sim.starIdx];
  const dest = sim.stars[targetStarIdx];
  if (!cur || !dest) return false;
  if (targetStarIdx === sim.starIdx) {
    sim.zoomMode = 'system';
    return true;
  }

  const dist = Math.hypot(dest.x - cur.x, dest.y - cur.y, dest.z - cur.z);
  if (dist > sim.jumpRadius + 0.5) {
    sim.events.push({
      type: 'toast',
      text: `Out of Drive Rank ${sim.driveRank} range (${Math.round(dist)} > ${sim.jumpRadius} pc)! Upgrade Interstellar Drive.`,
    });
    return false;
  }

  const energyCost = Math.min(250, Math.round(dist * 2.2));
  if (sim.energy < energyCost) {
    sim.events.push({ type: 'toast', text: `Need ${energyCost} Energy to jump! Recharge at a friendly colony.` });
    return false;
  }

  sim.energy -= energyCost;
  sim.starIdx = targetStarIdx;
  sim.planetIdx = 0;
  sim.panX = 0;
  sim.panZ = 0;
  sim.zoomMode = 'system';
  sim.activePlanetState = getResolvedPlanet(sim, sim.starIdx, 0);
  _refreshPlanetSurfaceActors(sim);
  _checkMissionCompletion(sim, 'travel', lineage);
  sim.events.push({ type: 'sfx', cue: 'warp' });

  // Vortex Hegemony Ambush near the Galactic Core unless pacified by Bard Truce!
  if (dest.baseOwner === 7 && sim.truceTimer <= 0) {
    const dmg = lineage.civTrait === 'military' ? 90 : 140;
    sim.hull = Math.max(0, sim.hull - dmg);
    sim.events.push({ type: 'sfx', cue: 'hurt' });
    if (sim.hull === 0) {
      // Emergency warp home!
      sim.starIdx = 0;
      sim.planetIdx = 0;
      sim.hull = sim.maxHull;
      sim.energy = sim.maxEnergy;
      sim.activePlanetState = getResolvedPlanet(sim, 0, 0);
      _refreshPlanetSurfaceActors(sim);
      sim.events.push({ type: 'toast', text: 'Vortex interceptors overwhelmed your hull! Emergency warped to Homeworld.' });
      return true;
    }
    sim.events.push({ type: 'toast', text: `Vortex Hegemony patrol fired on your UFO (-${dmg} Hull)!` });
  }

  // GALACTIC CORE ASCENSION!
  if (dest.isCore && !sim.ascended) {
    sim.ascended = true;
    sim.staffCharges = 42;
    lineage.ascended = true;
    lineage.staffCharges = 42;
    lineage.runScore += 42_000;
    if (progress) {
      progress.stats.ascensions += 1;
      progress.stats.erasCleared += 1;
    }
    sim.events.push({ type: 'ascend' });
    sim.events.push({
      type: 'toast',
      text: 'Reached the Galactic Core! Received the STAFF OF LIFE (42 Genesis Charges)!',
    });
  }

  syncSpaceToLineage(sim, lineage);
  return true;
}

export function enterPlanetSurface(sim, planetIdx) {
  const star = sim.stars[sim.starIdx];
  if (!star || !star.planets[planetIdx]) return false;
  sim.planetIdx = planetIdx;
  sim.panX = 0;
  sim.panZ = 0;
  sim.zoomMode = 'surface';
  sim.activePlanetState = getResolvedPlanet(sim, sim.starIdx, planetIdx);
  _refreshPlanetSurfaceActors(sim);
  const spot = findLandSpots(sim.activePlanetState.seed, 1, 0.3, true, 505)[0];
  if (spot) {
    sim.ufo.pos = { x: spot.x, y: spot.y, z: spot.z };
    sim.ufo.fwd = tangentBasis(sim.ufo.pos).north;
    sim.ufo.targetPos = null;
  }
  sim.events.push({ type: 'sfx', cue: 'boost' });
  return true;
}

export function upgradeInterstellarDrive(sim, lineage) {
  if (sim.driveRank >= 5) {
    sim.events.push({ type: 'toast', text: 'Interstellar Drive is already at maximum Rank 5!' });
    return false;
  }
  const nextRank = sim.driveRank + 1;
  const cost = DRIVE_UPGRADE_COSTS[nextRank];
  if (sim.money < cost) {
    sim.events.push({ type: 'toast', text: `Need §${cost.toLocaleString('en')} to upgrade to Drive Rank ${nextRank}!` });
    return false;
  }
  sim.money -= cost;
  sim.driveRank = nextRank;
  sim.jumpRadius = DRIVE_RANGES[nextRank];
  lineage.driveRank = nextRank;
  lineage.runScore += 2_500;
  sim.events.push({ type: 'sfx', cue: 'crystal' });
  sim.events.push({ type: 'toast', text: `Upgraded to Interstellar Drive Rank ${nextRank} (${sim.jumpRadius} pc range)!` });
  syncSpaceToLineage(sim, lineage);
  return true;
}

export function rechargeUfo(sim, lineage) {
  const p = sim.activePlanetState;
  const isFree = p.owner === 1 || sim.empires.find(e => e.id === p.owner)?.allied;
  const cost = isFree ? 0 : 250;
  if (!isFree && sim.money < cost) return false;
  sim.money -= cost;
  sim.energy = sim.maxEnergy;
  sim.hull = sim.maxHull;
  sim.events.push({ type: 'sfx', cue: 'build' });
  sim.events.push({ type: 'toast', text: isFree ? 'Hull & Energy recharged free at allied dock!' : 'Recharged UFO (§250)!' });
  syncSpaceToLineage(sim, lineage);
  return true;
}

// =========================================================================
// TERRAFORMING (T0 -> T3), FOOD-WEB SEEDING & STAFF OF LIFE
// =========================================================================

export function useTerraformingTool(sim, tool, lineage, progress) {
  const p = { ...sim.activePlanetState };
  const prevT = p.tScore;

  if (tool === 'staff_of_life') {
    if (sim.staffCharges <= 0) {
      sim.events.push({ type: 'toast', text: 'Reach the Galactic Core to earn Staff of Life charges!' });
      return false;
    }
    sim.staffCharges -= 1;
    p.temp = 0;
    p.atmo = 50;
    p.flora = 0b111;
    p.fauna = 0b111111;
    p.tScore = 3;
    sim.ufo.beamColor = 0xf5d0fe;
    sim.ufo.beamTimer = 1.1;
    _upsertPlanetDelta(sim, p);
    _refreshPlanetSurfaceActors(sim);
    _recordTerraformProgress(sim, prevT, p.tScore, lineage, progress);
    sim.events.push({ type: 'sfx', cue: 'ally' });
    sim.events.push({ type: 'toast', text: `Staff of Life transformed ${p.name} into a T3 Paradise!` });
    return true;
  }

  if (sim.energy < 45) {
    sim.events.push({ type: 'toast', text: 'Low UFO Energy! Recharge before firing planetary beams.' });
    return false;
  }
  sim.energy -= 45;

  if (tool === 'heat_ray') {
    p.temp = Math.min(100, p.temp + 18);
    sim.ufo.beamColor = 0xf97316;
  } else if (tool === 'cool_ray') {
    p.temp = Math.max(-100, p.temp - 18);
    sim.ufo.beamColor = 0x38bdf8;
  } else if (tool === 'atmo_gen') {
    p.atmo = p.atmo < 50 ? Math.min(100, p.atmo + 16) : Math.max(0, p.atmo - 16);
    sim.ufo.beamColor = 0x34d399;
  } else if (tool === 'abduct') {
    if (p.tScore < 1) {
      sim.energy = Math.min(sim.maxEnergy, sim.energy + 45);
      sim.events.push({ type: 'toast', text: 'No native biosphere on a barren T0 world to abduct!' });
      return false;
    }
    // Fly toward nearest roaming surface creature if present!
    let specimenName = 'Flora & Fauna';
    if (sim.surfaceLife && sim.surfaceLife.length > 0) {
      let nearest = sim.surfaceLife[0];
      let bestD = 99;
      for (const cr of sim.surfaceLife) {
        const d = greatCircleDistance(sim.ufo.pos, cr.pos);
        if (d < bestD) {
          bestD = d;
          nearest = cr;
        }
      }
      specimenName = `${nearest.name} & Flora`;
      sim.vfx.push({ kind: 'ally_firework', pos: { ...nearest.pos }, color: 0x22d3ee, age: 0, life: 0.7 });
    }
    _addCargo(sim, 'flora', p.star % 3, 2);
    _addCargo(sim, 'herbivore', (p.star + 1) % 3, 2);
    _addCargo(sim, 'carnivore', (p.star + 2) % 3, 1);
    sim.ufo.beamColor = 0x22d3ee;
    sim.ufo.beamTimer = 0.85;
    _checkMissionCompletion(sim, 'abduct', lineage);
    sim.events.push({ type: 'sfx', cue: 'boost' });
    sim.events.push({ type: 'toast', text: `🛸 Abducted ${specimenName} bio-pods from ${p.name} into Cargo!` });
    syncSpaceToLineage(sim, lineage);
    return true;
  } else if (tool === 'seed_life') {
    const fSlot = sim.cargo.find(c => c.kind === 'flora' && c.qty > 0);
    const hSlot = sim.cargo.find(c => c.kind === 'herbivore' && c.qty > 0);
    const cSlot = sim.cargo.find(c => c.kind === 'carnivore' && c.qty > 0);
    if (!fSlot && !hSlot && !cSlot) {
      sim.energy = Math.min(sim.maxEnergy, sim.energy + 45);
      sim.events.push({
        type: 'toast',
        text: '🧬 Cargo holds no Bio-Pods! Fly to a T1+ living world (or Homeworld) and use [4] 🛸 Abduct first!',
      });
      return false;
    }
    if (fSlot) {
      p.flora = Math.min(7, p.flora | (1 << (fSlot.code % 3)) | 0b011);
      fSlot.qty -= 1;
    }
    if (hSlot) {
      p.fauna = Math.min(63, p.fauna | (1 << (hSlot.code % 3)));
      hSlot.qty -= 1;
    }
    if (cSlot) {
      p.fauna = Math.min(63, p.fauna | (1 << (3 + (cSlot.code % 3))));
      cSlot.qty -= 1;
    }
    sim.cargo = sim.cargo.filter(c => c.qty > 0);
    sim.ufo.beamColor = 0x4ade80;
  }

  sim.ufo.beamTimer = 0.8;
  p.tScore = effectivePlanetTScore(p.temp, p.atmo, p.flora, p.fauna);
  _upsertPlanetDelta(sim, p);
  _refreshPlanetSurfaceActors(sim);
  _recordTerraformProgress(sim, prevT, p.tScore, lineage, progress);
  _checkMissionCompletion(sim, 'terraform', lineage);
  sim.events.push({ type: 'sfx', cue: 'crystal' });
  syncSpaceToLineage(sim, lineage);
  return true;
}

function _recordTerraformProgress(sim, prevT, nextT, lineage, progress) {
  if (nextT <= prevT) return;
  const deltaLevels = nextT - prevT;
  lineage.runScore += deltaLevels * 3_500;
  if (progress) progress.stats.worldsTerraformed += deltaLevels;
  sim.events.push({ type: 'terraform_up', tier: nextT, planetName: sim.activePlanetState.name });
}

// =========================================================================
// COLONIZATION, SPICE ARBITRAGE & EMPIRE DIPLOMACY
// =========================================================================

export function foundPlanetColony(sim, lineage) {
  const p = { ...sim.activePlanetState };
  if (p.owner >= 2) {
    sim.events.push({ type: 'toast', text: `${p.name} belongs to another empire! Conquer or buy it first.` });
    return false;
  }
  const maxCols = Math.max(1, p.tScore + 1);
  if (p.colonies >= maxCols) {
    sim.events.push({ type: 'toast', text: `Raise ${p.name}'s T-Score (currently T${p.tScore}) to support more colonies!` });
    return false;
  }
  const cost = 1_200;
  if (sim.money < cost) {
    sim.events.push({ type: 'toast', text: `Need §${cost.toLocaleString('en')} for a Colony Outpost Pack!` });
    return false;
  }
  sim.money -= cost;
  p.owner = 1;
  p.colonies += 1;
  p.spice = Math.min(999, (p.spice || 0) + 12);
  _upsertPlanetDelta(sim, p);
  lineage.runScore += 2_000;
  sim.events.push({ type: 'sfx', cue: 'build' });
  sim.events.push({
    type: 'toast',
    text: `Founded Colony #${p.colonies} on ${p.name}! Harvesting ${SPICE_TYPES[p.spiceCode].name}.`,
  });
  syncSpaceToLineage(sim, lineage);
  return true;
}

export function harvestAndTradeSpice(sim, action, lineage) {
  const p = { ...sim.activePlanetState };
  if (action === 'harvest') {
    if (p.owner !== 1 || p.spice <= 0) {
      sim.events.push({ type: 'toast', text: 'Visit one of your Spice Colonies with stored spice to collect!' });
      return false;
    }
    const amt = Math.min(30, p.spice);
    if (!_addCargo(sim, 'spice', p.spiceCode, amt)) return false;
    p.spice -= amt;
    _upsertPlanetDelta(sim, p);
    sim.events.push({ type: 'sfx', cue: 'trade' });
    sim.events.push({ type: 'toast', text: `Loaded ${amt}t of ${SPICE_TYPES[p.spiceCode].name} into Cargo Hold!` });
  } else if (action === 'sell_all') {
    const spiceItems = sim.cargo.filter(c => c.kind === 'spice');
    if (!spiceItems.length) {
      sim.events.push({ type: 'toast', text: 'No spice in Cargo Hold to sell!' });
      return false;
    }
    const econMult = lineage.civTrait === 'economic' ? 1.3 : 1.0;
    // Selling in a system that produces a DIFFERENT spice yields 1.8x Galactic Demand bonus!
    let revenue = 0;
    for (const item of spiceItems) {
      const meta = SPICE_TYPES[item.code] || SPICE_TYPES[0];
      const demandMult = item.code !== p.spiceCode ? 1.85 : 1.0;
      revenue += Math.round(item.qty * meta.basePrice * demandMult * econMult);
    }
    sim.cargo = sim.cargo.filter(c => c.kind !== 'spice');
    sim.money += revenue;
    lineage.runScore += Math.min(25_000, Math.round(revenue * 0.25));
    sim.events.push({ type: 'sfx', cue: 'trade' });
    sim.events.push({ type: 'toast', text: `Sold spice cargo for §${revenue.toLocaleString('en')}!` });
  }
  syncSpaceToLineage(sim, lineage);
  return true;
}

function _checkMissionCompletion(sim, triggerKind, lineage) {
  const m = sim.activeMission;
  if (!m) return false;
  if (m.starIdx !== sim.starIdx) return false;
  if (m.type === 'survey' && triggerKind === 'travel') {
    _rewardMission(sim, m, lineage);
    return true;
  }
  if (m.type === 'terraform' && triggerKind === 'terraform' && (sim.activePlanetState?.tScore || 0) >= m.targetT) {
    _rewardMission(sim, m, lineage);
    return true;
  }
  if (m.type === 'specimen' && triggerKind === 'abduct') {
    _rewardMission(sim, m, lineage);
    return true;
  }
  return false;
}

function _rewardMission(sim, m, lineage) {
  sim.money += m.rewardMoney;
  lineage.runScore += 2_400;
  const emp = sim.empires.find(e => e.id === m.empireId);
  if (emp) {
    emp.rel = Math.min(100, emp.rel + 25);
    if (emp.rel >= 75) {
      emp.allied = true;
      emp.war = false;
    }
  }
  sim.activeMission = null;
  sim.missionCooldown = 22.0;
  sim.events.push({ type: 'sfx', cue: 'ally' });
  sim.events.push({
    type: 'toast',
    text: `📡 Mission Complete (${m.title})! +§${m.rewardMoney.toLocaleString('en')} & +25 Empire Standing!`,
  });
}

export function interactWithEmpire(sim, method, lineage) {
  const p = { ...sim.activePlanetState };
  const emp = sim.empires.find(e => e.id === p.owner);
  if (!emp) {
    sim.events.push({ type: 'toast', text: 'Navigate to an alien empire system to conduct diplomacy or combat!' });
    return false;
  }

  if (method === 'gift') {
    if (sim.money < 800) {
      sim.events.push({ type: 'toast', text: 'Need §800 for an Imperial Tribute!' });
      return false;
    }
    sim.money -= 800;
    emp.rel = Math.min(100, emp.rel + (emp.isCoreGuard ? 15 : 35));
    if (emp.rel >= 75) {
      emp.allied = true;
      emp.war = false;
      lineage.runScore += 3_000;
    }
    sim.events.push({ type: 'sfx', cue: 'ally' });
    sim.events.push({ type: 'toast', text: `${emp.name} standing rose to ${emp.rel}!` });
  } else if (method === 'attack') {
    if (sim.energy < 60) {
      sim.events.push({ type: 'toast', text: 'Need 60 UFO Energy to fire Orbital Plasma Cannon!' });
      return false;
    }
    sim.energy -= 60;
    emp.rel = Math.max(-100, emp.rel - 40);
    emp.war = true;
    emp.allied = false;

    if (!sim.planetDefense || sim.planetDefense.owner !== p.owner) {
      _refreshPlanetSurfaceActors(sim);
    }
    const def = sim.planetDefense;
    const milMult = lineage.civTrait === 'military' ? 1.25 : 1.0;
    const dmg = Math.round((115 + sim.ufoStats.power * 0.9) * milMult);
    if (def) {
      def.hp = Math.max(0, def.hp - dmg);
      const hitTarget = def.interceptor?.pos || def.turrets?.[0]?.pos || sim.ufo.pos;
      sim.vfx.push({ kind: 'arc_bolt', from: { ...sim.ufo.pos }, to: { ...hitTarget }, color: 0xef4444, age: 0, life: 0.65 });
      sim.vfx.push({ kind: 'combat_burst', pos: { ...hitTarget }, color: 0xf97316, age: 0, life: 0.7 });
    }
    sim.ufo.beamColor = 0xef4444;
    sim.ufo.beamTimer = 0.75;
    sim.events.push({ type: 'sfx', cue: 'laser' });

    if (def && def.hp > 0) {
      // Colony Defense Turrets & Empire Interceptor return fire!
      if (sim.truceTimer <= 0) {
        const counterDmg = emp.isCoreGuard ? 58 : 34;
        sim.hull = Math.max(0, sim.hull - counterDmg);
        const fromTurret = def.turrets?.[0]?.pos || sim.ufo.pos;
        sim.vfx.push({ kind: 'arc_bolt', from: { ...fromTurret }, to: { ...sim.ufo.pos }, color: def.color || 0xd946ef, age: 0, life: 0.55 });
        if (sim.hull === 0) {
          sim.starIdx = 0;
          sim.planetIdx = 0;
          sim.hull = sim.maxHull;
          sim.energy = sim.maxEnergy;
          sim.activePlanetState = getResolvedPlanet(sim, 0, 0);
          _refreshPlanetSurfaceActors(sim);
          sim.events.push({ type: 'sfx', cue: 'hurt' });
          sim.events.push({
            type: 'toast',
            text: `⚠️ ${emp.name} defense grid crippled your hull! Emergency warped to Homeworld.`,
          });
          syncSpaceToLineage(sim, lineage);
          return true;
        }
        sim.events.push({
          type: 'toast',
          text: `⚔️ Struck ${p.name} Defense Grid (${def.hp}/${def.maxHp} Shield HP)! Turrets returned fire (-${counterDmg} Hull)!`,
        });
      } else {
        sim.events.push({
          type: 'toast',
          text: `⚔️ Struck ${p.name} Defense Grid (${def.hp}/${def.maxHp} Shield HP — turrets jammed by Harmony Truce)!`,
        });
      }
      syncSpaceToLineage(sim, lineage);
      return true;
    }

    // Planetary defenses shattered -> Capture planet!
    p.owner = 1;
    p.colonies = Math.max(1, p.colonies);
    _upsertPlanetDelta(sim, p);
    _refreshPlanetSurfaceActors(sim);
    lineage.runScore += 2_800;
    sim.events.push({ type: 'sfx', cue: 'hunt_win' });
    sim.events.push({ type: 'toast', text: `🏆 Shattered ${emp.name} defenses and captured ${p.name}!` });
  }
  syncSpaceToLineage(sim, lineage);
  return true;
}

export function triggerArchetypeSuperpower(sim, lineage, progress) {
  if (sim.superCooldown > 0) return false;
  const archId = lineage.archetype || 'wanderer';
  const arch = ARCHETYPE_CATALOG[archId] || ARCHETYPE_CATALOG.wanderer;
  sim.superCooldown = arch.cooldown;

  const p = { ...sim.activePlanetState };
  const prevT = p.tScore;

  if (archId === 'shaman') {
    sim.starIdx = 0;
    sim.planetIdx = 0;
    sim.energy = sim.maxEnergy;
    sim.hull = sim.maxHull;
    sim.activePlanetState = getResolvedPlanet(sim, 0, 0);
    _refreshPlanetSurfaceActors(sim);
  } else if (archId === 'ecologist' || archId === 'wanderer') {
    p.temp = Math.round(p.temp * 0.35);
    p.atmo = Math.round(50 + (p.atmo - 50) * 0.35);
    p.flora = 0b111;
    p.fauna = 0b111111;
    p.tScore = effectivePlanetTScore(p.temp, p.atmo, p.flora, p.fauna);
    _upsertPlanetDelta(sim, p);
    _refreshPlanetSurfaceActors(sim);
    _recordTerraformProgress(sim, prevT, p.tScore, lineage, progress);
  } else if (archId === 'bard' || archId === 'diplomat') {
    sim.truceTimer = 45;
    for (const e of sim.empires) {
      e.war = false;
      e.rel = Math.min(100, e.rel + 25);
    }
  } else if (archId === 'trader') {
    sim.money += 3_500;
    if (p.owner === 1) {
      p.spice = Math.min(999, (p.spice || 0) + 40);
      _upsertPlanetDelta(sim, p);
    }
  } else {
    // Knight / Zealot / Warrior
    if (p.owner >= 2) {
      p.owner = 1;
      p.colonies = Math.max(1, p.colonies);
      _upsertPlanetDelta(sim, p);
      _refreshPlanetSurfaceActors(sim);
      lineage.runScore += 3_500;
    } else {
      sim.energy = sim.maxEnergy;
      sim.hull = sim.maxHull;
    }
  }

  sim.events.push({ type: 'sfx', cue: 'ally' });
  sim.events.push({ type: 'toast', text: `Activated ${arch.name} Power: ${arch.powerName}!` });
  syncSpaceToLineage(sim, lineage);
  return true;
}

export function stepSpaceSimulation(sim, input, dt, lineage) {
  sim.superCooldown = Math.max(0, sim.superCooldown - dt);
  sim.truceTimer = Math.max(0, sim.truceTimer - dt);
  if (sim.ufo.beamTimer > 0) {
    sim.ufo.beamTimer = Math.max(0, sim.ufo.beamTimer - dt);
    if (sim.ufo.beamTimer === 0) sim.ufo.beamColor = 0;
  }

  for (let i = sim.vfx.length - 1; i >= 0; i--) {
    sim.vfx[i].age += dt;
    if (sim.vfx[i].age >= sim.vfx[i].life) sim.vfx.splice(i, 1);
  }

  // Generate periodic Empire Missions within player's Jump Drive range!
  if (!sim.activeMission) {
    sim.missionCooldown = (sim.missionCooldown ?? 6) - dt;
    if (sim.missionCooldown <= 0) {
      sim.missionCooldown = 25.0;
      const curStar = sim.stars[sim.starIdx] || sim.stars[0];
      const reachable = sim.stars.filter(
        s =>
          s.index !== sim.starIdx &&
          !s.isCore &&
          Math.hypot(s.x - curStar.x, s.y - curStar.y, s.z - curStar.z) <= sim.jumpRadius
      );
      if (reachable.length > 0) {
        const dest = reachable[(Math.round(sim.money) + sim.starIdx) % reachable.length];
        const empId = dest.baseOwner >= 2 ? dest.baseOwner : 2;
        const emp = sim.empires.find(e => e.id === empId) || sim.empires[0];
        const mKind = dest.planets[0]?.baseTScore >= 1 ? 'specimen' : 'survey';
        sim.activeMission = {
          type: mKind,
          starIdx: dest.index,
          starName: dest.name,
          empireId: emp.id,
          empireName: emp.name,
          targetT: 1,
          rewardMoney: 1_600,
          title:
            mKind === 'specimen'
              ? `Bio-Sample at ${dest.name}`
              : `Scout ${dest.name}`,
        };
      }
    }
  }

  // Passive solar energy recharge & colony spice production
  sim.energy = Math.min(sim.maxEnergy, sim.energy + dt * 12);
  for (const d of sim.planetDeltas) {
    if (d.owner === 1 && d.colonies > 0) {
      d.spice = Math.min(250, d.spice + dt * 0.45 * d.colonies * (1 + d.tScore * 0.5));
    }
  }
  if (sim.activePlanetState?.owner === 1) {
    const curD = sim.planetDeltas.find(d => d.star === sim.starIdx && d.planet === sim.planetIdx);
    if (curD) sim.activePlanetState.spice = Math.floor(curD.spice);
  }

  // Animate Roaming 3D Surface Wildlife & Defending Empire Interceptor UFO!
  if (sim.zoomMode === 'surface') {
    const pState = sim.activePlanetState;
    if (sim.surfaceLife && sim.surfaceLife.length > 0) {
      for (const cr of sim.surfaceLife) {
        cr.phase += dt * 0.52;
        const goal = moveOnSphere(cr.homePos, Math.cos(cr.phase) * 0.042, Math.sin(cr.phase * 0.85) * 0.042);
        if (greatCircleDistance(cr.pos, goal) > 0.008) {
          const toG = projectTangent(
            { x: goal.x - cr.pos.x, y: goal.y - cr.pos.y, z: goal.z - cr.pos.z },
            cr.pos
          );
          cr.fwd = turnTangentToward(cr.fwd || toG, toG, cr.pos, 4.5 * dt).fwd;
          const st = stepAlongTangent(cr.pos, cr.fwd, 0.026 * dt);
          const surf = samplePlanetSurface(st.pos.x, st.pos.y, st.pos.z, pState);
          if (!surf.isOcean) {
            cr.pos = st.pos;
            cr.fwd = st.fwd;
          }
          cr.speedNorm = 0.4;
        } else {
          cr.speedNorm = 0.06;
        }
      }
    }

    if (sim.planetDefense?.interceptor) {
      const intr = sim.planetDefense.interceptor;
      const emp = sim.empires.find(e => e.id === sim.planetDefense.owner);
      const basePos = sim.planetDefense.turrets?.[0]?.pos || intr.pos;
      intr.phase += dt * 0.85;
      const atWar = !!emp?.war && sim.truceTimer <= 0;
      const dUfo = greatCircleDistance(intr.pos, sim.ufo.pos);
      const goal =
        atWar && dUfo < 0.35
          ? moveOnSphere(sim.ufo.pos, Math.cos(intr.phase) * 0.055, Math.sin(intr.phase) * 0.055)
          : moveOnSphere(basePos, Math.cos(intr.phase) * 0.09, Math.sin(intr.phase) * 0.09);
      const toG = projectTangent(
        { x: goal.x - intr.pos.x, y: goal.y - intr.pos.y, z: goal.z - intr.pos.z },
        intr.pos
      );
      intr.fwd = turnTangentToward(intr.fwd || toG, toG, intr.pos, 6.5 * dt).fwd;
      const st = stepAlongTangent(intr.pos, intr.fwd, (atWar ? 0.24 : 0.14) * dt);
      intr.pos = st.pos;
      intr.fwd = st.fwd;

      if (atWar && dUfo < 0.2) {
        intr.fireCooldown -= dt;
        if (intr.fireCooldown <= 0) {
          intr.fireCooldown = 2.8;
          sim.hull = Math.max(0, sim.hull - 22);
          sim.vfx.push({
            kind: 'arc_bolt',
            from: { ...intr.pos },
            to: { ...sim.ufo.pos },
            color: sim.planetDefense.color || 0xf43f5e,
            age: 0,
            life: 0.45,
          });
          sim.events.push({ type: 'sfx', cue: 'hurt' });
          if (sim.hull === 0) {
            sim.starIdx = 0;
            sim.planetIdx = 0;
            sim.hull = sim.maxHull;
            sim.energy = sim.maxEnergy;
            sim.activePlanetState = getResolvedPlanet(sim, 0, 0);
            _refreshPlanetSurfaceActors(sim);
            sim.events.push({
              type: 'toast',
              text: '⚠️ Enemy interceptor forced an emergency warp back to Homeworld!',
            });
          }
        }
      }
    }
  }

  // Smooth Camera-Relative UFO Surface Flight & Galaxy/System Panning!
  const mx = input.moveX || 0;
  const mz = input.moveZ || 0;
  const len = Math.hypot(mx, mz);

  if (sim.zoomMode === 'surface') {
    const ufo = sim.ufo;
    if (!ufo.fwd) ufo.fwd = tangentBasis(ufo.pos).north;
    ufo.fwd = projectTangent(ufo.fwd, ufo.pos);

    let desiredDir = null;
    let flyMag = 0;

    if (len > 0.04) {
      ufo.targetPos = null;
      const basis = tangentBasis(ufo.pos);
      const camFwd = input.camFwd ? projectTangent(input.camFwd, ufo.pos) : basis.north;
      const camRight = input.camRight ? projectTangent(input.camRight, ufo.pos) : basis.east;
      desiredDir = projectTangent(
        {
          x: camFwd.x * (-mz) + camRight.x * mx,
          y: camFwd.y * (-mz) + camRight.y * mx,
          z: camFwd.z * (-mz) + camRight.z * mx,
        },
        ufo.pos
      );
      flyMag = Math.min(1, len);
    } else if (ufo.targetPos) {
      const d = greatCircleDistance(ufo.pos, ufo.targetPos);
      if (d > 0.025) {
        desiredDir = projectTangent(
          {
            x: ufo.targetPos.x - ufo.pos.x,
            y: ufo.targetPos.y - ufo.pos.y,
            z: ufo.targetPos.z - ufo.pos.z,
          },
          ufo.pos
        );
        flyMag = Math.min(1, d * 6.0);
      } else {
        ufo.targetPos = null;
      }
    }

    if (desiredDir && flyMag > 0.02) {
      const turned = turnTangentToward(ufo.fwd, desiredDir, ufo.pos, 8.8 * dt);
      ufo.fwd = turned.fwd;
      const targetBank = Math.max(-0.42, Math.min(0.42, -turned.deltaAngle * 0.35));
      ufo.bank += (targetBank - (ufo.bank || 0)) * Math.min(1, dt * 10);
      ufo.pitchTilt += (0.14 * flyMag - (ufo.pitchTilt || 0)) * Math.min(1, dt * 8);

      const align = Math.max(0.35, (dot3(ufo.fwd, desiredDir) + 1) * 0.5);
      const st = stepAlongTangent(ufo.pos, ufo.fwd, 0.42 * flyMag * align * dt);
      ufo.pos = st.pos;
      ufo.fwd = st.fwd;
    } else {
      ufo.bank = (ufo.bank || 0) * Math.max(0, 1 - dt * 8);
      ufo.pitchTilt = (ufo.pitchTilt || 0) * Math.max(0, 1 - dt * 8);
    }

    const curBasis = tangentBasis(ufo.pos);
    ufo.heading = Math.atan2(dot3(ufo.fwd, curBasis.east), dot3(ufo.fwd, curBasis.north));
  } else if (len > 0.04) {
    // Camera-yaw-relative WASD panning across Solar System & 48-Star Galaxy!
    const yaw = input.camYaw || 0;
    const sinY = Math.sin(yaw);
    const cosY = Math.cos(yaw);
    const panSpd = (sim.zoomMode === 'galaxy' ? 38 : 22) * dt;
    const rx = cosY * mx + sinY * mz;
    const rz = -sinY * mx + cosY * mz;
    sim.panX = Math.max(-65, Math.min(65, (sim.panX || 0) + rx * panSpd));
    sim.panZ = Math.max(-65, Math.min(65, (sim.panZ || 0) + rz * panSpd));
  }

  lineage.money = Math.round(sim.money);
  lineage.energy = Math.round(sim.energy);
}
