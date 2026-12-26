// Primordia — Stage 2: 3D Spherical Continent Creature Stage (Pole-Free Turning, Camera-Relative Controls, Social/Combat VFX)

import {
  BIO_PARTS,
  computeSpeciesStats,
  generateProceduralSpecies,
  speciesName,
} from './genetics.js';
import { evaluateCreatureTrait } from './consequences.js';
import {
  findLandSpots,
  moveOnSphere,
  greatCircleDistance,
  samplePlanetSurface,
  normalize3,
  dot3,
  tangentBasis,
  projectTangent,
  stepAlongTangent,
  rotateTangent,
  turnTangentToward,
} from './planet.js';

const SOCIAL_MOVES = ['sing', 'dance', 'charm', 'pose'];
const COMBAT_MOVES = ['bite', 'charge', 'strike', 'spit'];

export function createCreatureSimulation(lineage, unlockedParts = []) {
  const seed = lineage.seed || 104729;
  const stats = computeSpeciesStats(lineage.species);

  const spots = findLandSpots(seed, 24, 0.21, false, 202);
  const nestPos = spots[0];
  const initBasis = tangentBasis(nestPos);

  // Place 2 neighboring valley spots & 2 starter fossil sites on dry land within clear sightlines of Home Nest!
  const makeNearbyDrySpot = (eastOff, northOff, fallbackSpot) => {
    const cand = moveOnSphere(nestPos, eastOff, northOff);
    const surf = samplePlanetSurface(cand.x, cand.y, cand.z, { seed, tScore: 3, temp: 0, atmo: 50 });
    return !surf.isOcean ? cand : fallbackSpot;
  };
  const nearRivalSpot0 = makeNearbyDrySpot(0.11, 0.12, spots[1]);
  const nearRivalSpot1 = makeNearbyDrySpot(-0.13, 0.09, spots[2]);
  const nearBone0 = makeNearbyDrySpot(0.065, 0.085, spots[9]);
  const nearBone1 = makeNearbyDrySpot(-0.08, 0.06, spots[10]);

  // Extra dry-land foraging & scavenging spots across the continent
  const forageSpots = findLandSpots(seed + 71, 28, 0.13, false, 204);
  const fruits = [];
  for (let i = 0; i < 16; i++) {
    const fPos =
      i === 0
        ? makeNearbyDrySpot(0.048, -0.046, forageSpots[0])
        : i === 1
          ? makeNearbyDrySpot(-0.056, -0.036, forageSpots[1])
          : forageSpots[i % forageSpots.length];
    fruits.push({
      id: i + 1,
      pos: { ...fPos },
      available: true,
      respawnTimer: 0,
    });
  }

  const carcasses = [];
  for (let i = 0; i < 10; i++) {
    const cPos =
      i === 0
        ? makeNearbyDrySpot(0.076, -0.022, forageSpots[(16 + i) % forageSpots.length])
        : forageSpots[(16 + i) % forageSpots.length];
    carcasses.push({
      id: i + 1,
      pos: { ...cPos },
      available: true,
      respawnTimer: 0,
      temporary: false,
    });
  }

  // 8 Rival Species Nests + 2 Herd/Pack Companions each across the spherical continent
  const rivals = [];
  for (let i = 0; i < 8; i++) {
    const saved = lineage.rivals?.find(r => r.id === i);
    const role = i === 0 ? 'social' : i % 3 === 0 ? 'predator' : i % 3 === 1 ? 'social' : 'balanced';
    const sp = generateProceduralSpecies(seed + 400 + i * 37, 2, role);
    const spStats = computeSpeciesStats(sp);
    const spot = i === 0 ? nearRivalSpot0 : i === 1 ? nearRivalSpot1 : spots[i + 1];
    const rPos = saved ? normalize3({ x: saved.x / 1000, y: saved.y / 1000, z: saved.z / 1000 }) : spot;
    const herd = [0, 1].map(hIdx => {
      const ang = i * 1.1 + hIdx * Math.PI + 0.6;
      const hPos = moveOnSphere(spot, Math.cos(ang) * 0.028, Math.sin(ang) * 0.028);
      return {
        id: `${i}_${hIdx}`,
        pos: hPos,
        fwd: rotateTangent(tangentBasis(hPos).north, hPos, ang + 1.2),
        speedNorm: 0.25,
        phaseOffset: hIdx * 2.4 + i * 0.7,
      };
    });
    rivals.push({
      id: i,
      spec: i,
      name: speciesName(sp.prefix, sp.suffix),
      role,
      species: sp,
      stats: spStats,
      status: saved?.status || 'active',
      rel: saved?.rel ?? (role === 'predator' ? -35 : 10),
      hp: saved?.hp > 0 ? saved.hp : spStats.health,
      maxHp: spStats.health,
      nestPos: { ...spot },
      pos: { ...rPos },
      fwd: rotateTangent(tangentBasis(rPos).north, rPos, i * 0.9),
      heading: i * 0.9,
      speedNorm: 0,
      wanderPhase: i * 1.37,
      action: '',
      actionTimer: 0,
      stunTimer: 0,
      desiredMove: SOCIAL_MOVES[i % 4],
      promptTimer: 6.5,
      atkCooldown: 1.6,
      herd,
    });
  }

  // 12 Fossilized Bone Piles unlocking remaining 3D parts
  const bones = [];
  for (let i = 0; i < 12; i++) {
    const bPos = i === 0 ? nearBone0 : i === 1 ? nearBone1 : spots[9 + (i % (spots.length - 9))];
    bones.push({
      id: i + 1,
      pos: bPos,
      taken: false,
    });
  }

  // Giant 10x Roaming Epic Leviathan!
  const epicSp = generateProceduralSpecies(seed + 9999, 2, 'predator');
  epicSp.c0 = 0xdc2626;
  epicSp.c1 = 0x450a0a;
  epicSp.c2 = 0xfef08a;
  const epicPos = spots[spots.length - 1];

  const alliedList = rivals.filter(r => r.status === 'allied').slice(0, 3);
  const packmates = alliedList.map((r, idx) => {
    const pmPos = moveOnSphere(nestPos, 0.035 * (idx + 1), -0.03);
    return {
      spec: r.spec,
      species: r.species,
      pos: pmPos,
      fwd: projectTangent(initBasis.north, pmPos),
      speedNorm: 0,
    };
  });

  const matePos = moveOnSphere(nestPos, 0.022, 0.014);
  const nestMate = {
    pos: matePos,
    fwd: projectTangent(
      { x: nestPos.x - matePos.x, y: nestPos.y - matePos.y, z: nestPos.z - matePos.z },
      matePos
    ),
    speedNorm: 0.08,
  };

  return {
    stage: 2,
    seed,
    stats,
    stance: 'social', // 'social' | 'combat'
    selectedRivalId: 0,
    dna: lineage.dna || 60,
    brainTier: Math.max(1, lineage.brainTier || 1),
    generation: 1,
    mateCooldown: 0,
    duetStreak: 0,
    dietToastCooldown: 0,
    starveToastCooldown: 0,
    openStudioRequested: false,
    alliedCount: rivals.filter(r => r.status === 'allied').length,
    huntedCount: rivals.filter(r => r.status === 'extinct').length,
    unlockedSet: new Set(unlockedParts),
    readyToAdvance: false,
    nestPos,
    nestMate,
    player: {
      pos: { ...nestPos },
      fwd: { ...initBasis.north },
      heading: 0,
      turnLean: 0,
      headYaw: 0,
      speedNorm: 0,
      hp: stats.health,
      maxHp: stats.health,
      hunger: 85,
      maxHunger: 100,
      chargeTimer: 0,
      jumpY: 0,
      jumpVel: 0,
      action: '',
      actionTimer: 0,
      actionProg: 0,
      cooldowns: [0, 0, 0, 0],
      targetPos: null,
      facePos: null,
    },
    packmates,
    rivals,
    bones,
    fruits,
    carcasses,
    projectiles: [],
    epic: {
      name: 'Titan ' + speciesName(epicSp.prefix, epicSp.suffix),
      species: epicSp,
      pos: { ...epicPos },
      fwd: tangentBasis(epicPos).north,
      heading: 1.2,
      hp: 650,
      maxHp: 650,
      atkTimer: 2.0,
    },
    vfx: [],
    events: [],
  };
}

export function syncCreatureRivalsToLineage(sim, lineage) {
  lineage.rivals = sim.rivals.map(r => ({
    id: r.id,
    status: r.status,
    rel: Math.max(-100, Math.min(100, Math.round(r.rel))),
    hp: Math.max(0, Math.min(10_000, Math.round(r.hp))),
    x: Math.round(r.pos.x * 1000),
    y: Math.round(r.pos.y * 1000),
    z: Math.round(r.pos.z * 1000),
    spec: r.spec,
  }));
}

export function refreshCreaturePlayerStats(sim, species) {
  sim.stats = computeSpeciesStats(species);
  sim.player.maxHp = sim.stats.health;
  sim.player.hp = Math.min(sim.player.maxHp, sim.player.hp + 40);
}

export function triggerCreatureJump(sim) {
  const p = sim.player;
  if (p.jumpY > 0.12) return false;
  p.jumpVel = 3.8 + sim.stats.glide * 0.72;
  sim.vfx.push({ kind: 'dust_ring', pos: { ...p.pos }, color: 0xa7f3d0, age: 0, life: 0.55 });
  sim.events.push({ type: 'sfx', cue: 'boost' });
  return true;
}

export function triggerCreatureMatingCall(sim, lineage) {
  const p = sim.player;
  // Summon Nest Mate beside player if exploring far from home nest!
  if (sim.nestMate && greatCircleDistance(p.pos, sim.nestMate.pos) > 0.12) {
    const nearPos = moveOnSphere(p.pos, 0.034, 0.02);
    sim.nestMate.pos = nearPos;
    sim.nestMate.fwd = projectTangent(
      { x: p.pos.x - nearPos.x, y: p.pos.y - nearPos.y, z: p.pos.z - nearPos.z },
      nearPos
    );
  }
  p.hp = p.maxHp;
  p.action = 'charm';
  p.actionTimer = 0.75;
  if (sim.nestMate) p.facePos = { ...sim.nestMate.pos };

  let bonusDna = 0;
  if ((sim.mateCooldown || 0) <= 0) {
    bonusDna = 30;
    sim.dna += bonusDna;
    lineage.dna = sim.dna;
    lineage.runScore += 600;
    sim.mateCooldown = 14.0;
  }
  sim.generation = (sim.generation || 1) + 1;
  sim.vfx.push({ kind: 'ally_firework', pos: { ...p.pos }, color: 0xf472b6, age: 0, life: 1.0 });
  if (sim.nestMate) {
    sim.vfx.push({
      kind: 'duet_arc',
      from: { ...p.pos },
      to: { ...sim.nestMate.pos },
      color: 0xf472b6,
      age: 0,
      life: 0.7,
    });
  }
  sim.events.push({ type: 'sfx', cue: 'ally' });
  sim.events.push({
    type: 'toast',
    text:
      bonusDna > 0
        ? `💖 Nest Egg Laid (Gen ${sim.generation})! +${bonusDna} DNA — Sculpt your creature's next evolution!`
        : `💖 Nest Egg Laid (Gen ${sim.generation})! Sculpt your creature's next evolution!`,
  });
  sim.openStudioRequested = true;
  return true;
}

export function findNearestActiveRival(sim, maxAngle = 0.35) {
  let best = null;
  let bestDist = maxAngle;
  for (const r of sim.rivals) {
    if (r.status === 'extinct') continue;
    const d = greatCircleDistance(sim.player.pos, r.pos);
    if (d < bestDist) {
      bestDist = d;
      best = r;
    }
  }
  return best;
}

function _onRivalDefeated(sim, target, lineage, progress) {
  if (target.status === 'extinct') return;
  target.status = 'extinct';
  target.hp = 0;
  sim.huntedCount += 1;
  sim.dna += 48;
  sim.player.hp = Math.min(sim.player.maxHp, sim.player.hp + 30);
  lineage.runScore += 1_600;
  if (progress) progress.stats.speciesHunted += 1;
  sim.carcasses.push({
    id: 200 + target.id,
    pos: { ...target.pos },
    available: true,
    respawnTimer: 0,
    temporary: true,
  });
  sim.vfx.push({ kind: 'ally_firework', pos: { ...target.pos }, color: 0xf43f5e, age: 0, life: 1.0 });
  sim.events.push({ type: 'sfx', cue: 'hunt_win' });
  sim.events.push({ type: 'toast', text: `Dominated ${target.name} pack! Fresh meat dropped (+48 DNA)` });
  _checkBrainMilestones(sim, lineage);
}

function _handlePlayerKnockout(sim) {
  const p = sim.player;
  const lostDna = Math.min(sim.dna, 15);
  sim.dna = Math.max(0, sim.dna - lostDna);
  sim.duetStreak = 0;
  p.hp = p.maxHp;
  p.hunger = 75;
  p.chargeTimer = 0;
  p.targetPos = null;
  p.facePos = null;
  p.pos = { ...sim.nestPos };
  p.fwd = tangentBasis(sim.nestPos).north;
  sim.vfx.push({ kind: 'dust_ring', pos: { ...p.pos }, color: 0xf87171, age: 0, life: 0.7 });
  sim.events.push({
    type: 'toast',
    text:
      lostDna > 0
        ? `⚠️ Knocked out! Retreated safely to Home Nest (-${lostDna} DNA).`
        : '⚠️ Knocked out! Retreated safely to Home Nest.',
  });
}

export function triggerCreatureAbility(sim, slotIdx, lineage, progress) {
  const p = sim.player;
  if (p.cooldowns[slotIdx] > 0) return false;

  const isSocial = sim.stance === 'social';
  const moveName = isSocial ? SOCIAL_MOVES[slotIdx] : COMBAT_MOVES[slotIdx];
  p.cooldowns[slotIdx] = isSocial ? 1.25 : 0.92 + slotIdx * 0.28;
  p.action = moveName;
  p.actionTimer = 0.78;
  p.actionProg = 0;

  if (slotIdx === 1 && !isSocial) {
    // Charge dash + leap!
    p.jumpVel = 3.6 + sim.stats.glide * 0.65;
    p.chargeTimer = 0.52;
  }

  const socialColors = { sing: 0x38bdf8, dance: 0xf472b6, charm: 0xfacc15, pose: 0x34d399 };
  const combatColors = { bite: 0xf43f5e, charge: 0xf97316, strike: 0xfb7185, spit: 0xa855f7 };
  const vfxCol = isSocial ? (socialColors[moveName] || 0x38bdf8) : (combatColors[moveName] || 0xf43f5e);

  sim.vfx.push({
    kind: isSocial ? 'social_wave' : 'combat_burst',
    move: moveName,
    pos: { ...p.pos },
    fwd: { ...p.fwd },
    color: vfxCol,
    age: 0,
    life: 0.85,
  });

  let target = sim.rivals.find(r => r.id === sim.selectedRivalId && r.status !== 'extinct');
  if (!target || greatCircleDistance(p.pos, target.pos) > 0.3) {
    target = findNearestActiveRival(sim, 0.3);
    if (target) sim.selectedRivalId = target.id;
  }

  // Check Epic Boss proximity if in Combat!
  const epicDist = sim.epic.hp > 0 ? greatCircleDistance(p.pos, sim.epic.pos) : 99;
  const maxEpicRange = moveName === 'spit' ? 0.28 : moveName === 'charge' ? 0.18 : 0.14;
  if (!isSocial && epicDist < maxEpicRange) {
    p.facePos = { ...sim.epic.pos };
    const carnMult = lineage.cellTrait === 'carnivore' ? 1.25 : 1.0;
    const statVal = Math.max(2, sim.stats[moveName] || 2);
    const dmg = Math.round((16 + statVal * 7 + sim.packmates.length * 8) * carnMult);
    if (moveName === 'spit' && epicDist >= 0.04) {
      const dir = projectTangent(
        { x: sim.epic.pos.x - p.pos.x, y: sim.epic.pos.y - p.pos.y, z: sim.epic.pos.z - p.pos.z },
        p.pos
      );
      sim.projectiles.push({
        owner: 'player',
        targetEpic: true,
        targetId: -1,
        pos: { ...p.pos },
        fwd: dir,
        speed: 0.54,
        dmg,
        stun: 0.6,
        color: 0xa855f7,
        age: 0,
        life: 1.0,
      });
      sim.events.push({ type: 'sfx', cue: 'spit' });
      return true;
    }
    sim.epic.hp = Math.max(0, sim.epic.hp - dmg);
    sim.vfx.push({
      kind: 'arc_bolt',
      from: { ...p.pos },
      to: { ...sim.epic.pos },
      color: vfxCol,
      age: 0,
      life: 0.48,
    });
    sim.events.push({ type: 'sfx', cue: 'attack' });
    if (sim.epic.hp === 0) {
      sim.dna += 120;
      lineage.runScore += 8_000;
      sim.huntedCount += 1;
      sim.carcasses.push({
        id: 299,
        pos: { ...sim.epic.pos },
        available: true,
        respawnTimer: 0,
        temporary: true,
      });
      sim.events.push({ type: 'toast', text: `Slain ${sim.epic.name}! +120 DNA & +8,000 Mastery!` });
    }
    return true;
  }

  if (!target) {
    sim.events.push({
      type: 'sfx',
      cue: isSocial ? 'sing' : moveName === 'spit' ? 'spit' : 'attack',
      pitch: sim.stats.pitchHz,
      voice: sim.stats.voice,
    });
    return true;
  }

  p.facePos = { ...target.pos };
  const dist = greatCircleDistance(p.pos, target.pos);

  // Range differentiation:
  // - Social duet: 0.25 rad
  // - Ranged Spit (slot 3): 0.29 rad (travelling 3D projectile!)
  // - Charge slam (slot 1): 0.18 rad (dashes forward + stuns!)
  // - Melee Bite / Strike (slots 0, 2): 0.105 rad (sprints into melee if farther!)
  const maxReach = isSocial ? 0.25 : moveName === 'spit' ? 0.29 : moveName === 'charge' ? 0.18 : 0.105;

  if (dist > maxReach) {
    p.targetPos = { ...target.pos };
    sim.events.push({
      type: 'sfx',
      cue: isSocial ? 'sing' : 'boost',
      pitch: sim.stats.pitchHz,
      voice: sim.stats.voice,
    });
    if (!isSocial && dist <= 0.27 && (moveName === 'bite' || moveName === 'strike')) {
      sim.events.push({
        type: 'toast',
        text: `Closing into melee range with ${target.name} — or use [2] Charge / [4] Spit!`,
      });
    }
    return true;
  }

  // Rival turns toward player!
  target.fwd = projectTangent(
    { x: p.pos.x - target.pos.x, y: p.pos.y - target.pos.y, z: p.pos.z - target.pos.z },
    target.pos
  );

  if (isSocial) {
    if (target.status === 'allied') {
      sim.events.push({ type: 'toast', text: `${target.name} is already allied with your pack!` });
      return true;
    }
    target.action = moveName;
    target.actionTimer = 0.7;
    const isHarmonyMatch = target.desiredMove === moveName;
    if (isHarmonyMatch) {
      sim.duetStreak = Math.min(4, (sim.duetStreak || 0) + 1);
    } else {
      sim.duetStreak = 0;
    }
    const charmBonus = lineage.cellTrait === 'herbivore' ? 1.2 : 1.0;
    const matchMult = isHarmonyMatch ? 1.85 + sim.duetStreak * 0.22 : 0.55;
    const statVal = Math.max(1, sim.stats[moveName] || 2);
    const rawGain = Math.round((16 + statVal * 5 + sim.packmates.length * 5) * charmBonus * matchMult);
    const gain = !isHarmonyMatch && target.rel < -15 ? Math.max(5, Math.round(rawGain * 0.5)) : rawGain;
    target.rel = Math.min(100, target.rel + gain);

    sim.vfx.push({
      kind: 'duet_arc',
      from: { ...p.pos },
      to: { ...target.pos },
      color: isHarmonyMatch ? 0xfacc15 : vfxCol,
      age: 0,
      life: 0.62,
    });
    sim.events.push({
      type: 'sfx',
      cue: 'sing',
      pitch: sim.stats.pitchHz * (isHarmonyMatch ? 1 + sim.duetStreak * 0.08 : 0.92),
      voice: sim.stats.voice,
    });

    if (isHarmonyMatch) {
      sim.dna += 8;
      lineage.runScore += 220;
      sim.vfx.push({ kind: 'ally_firework', pos: { ...target.pos }, color: 0xfacc15, age: 0, life: 0.65 });
      if (target.rel < 100) {
        const nextCall = SOCIAL_MOVES[(SOCIAL_MOVES.indexOf(target.desiredMove) + 1) % 4];
        target.desiredMove = nextCall;
        target.promptTimer = 6.5;
        sim.events.push({
          type: 'toast',
          text: `🎵 Harmony x${sim.duetStreak}! +${gain} Rel & +8 DNA — Next call: ${nextCall.toUpperCase()}!`,
        });
      }
    } else {
      target.desiredMove = SOCIAL_MOVES[(SOCIAL_MOVES.indexOf(target.desiredMove) + 1) % 4];
      target.promptTimer = 6.5;
    }

    if (target.rel >= 100) {
      target.status = 'allied';
      sim.alliedCount += 1;
      sim.dna += 48;
      lineage.runScore += 1_600;
      if (progress) progress.stats.speciesAllied += 1;
      if (sim.packmates.length < 3) {
        const pmPos = moveOnSphere(p.pos, 0.035, -0.035);
        sim.packmates.push({
          spec: target.spec,
          species: target.species,
          pos: pmPos,
          fwd: projectTangent(p.fwd, pmPos),
          speedNorm: 0,
        });
      }
      sim.vfx.push({ kind: 'ally_firework', pos: { ...target.pos }, color: 0x34d399, age: 0, life: 1.1 });
      sim.events.push({ type: 'sfx', cue: 'ally' });
      sim.events.push({ type: 'toast', text: `Allied ${target.name}! Packmate joined (+48 DNA)!` });
    }
  } else {
    target.rel = Math.max(-100, target.rel - 35);
    const carnMult = lineage.cellTrait === 'carnivore' ? 1.25 : 1.0;
    const statVal = Math.max(1, sim.stats[moveName] || 2);
    const moveMult = moveName === 'bite' ? 1.18 : moveName === 'charge' ? 1.05 : moveName === 'spit' ? 0.92 : 1.08;
    const dmg = Math.round((15 + statVal * 6 + sim.packmates.length * 7) * carnMult * moveMult);

    // Ranged Spit launches a physical 3D bio-globule / volt projectile unless overlapping point-blank!
    if (moveName === 'spit' && dist >= 0.035) {
      const dir = projectTangent(
        { x: target.pos.x - p.pos.x, y: target.pos.y - p.pos.y, z: target.pos.z - p.pos.z },
        p.pos
      );
      const hasVolt = (lineage.species?.parts || []).some(pt => pt.id === 'w_spark');
      sim.projectiles.push({
        owner: 'player',
        targetEpic: false,
        targetId: target.id,
        pos: { ...p.pos },
        fwd: dir,
        speed: 0.56,
        dmg,
        stun: hasVolt ? 1.5 : 0.45,
        color: hasVolt ? 0x38bdf8 : 0xa855f7,
        age: 0,
        life: 1.05,
        progressRef: progress || null,
      });
      sim.events.push({ type: 'sfx', cue: 'spit' });
      return true;
    }

    if (moveName === 'charge' && dist > 0.045) {
      // Dash directly into impact range & stun the rival!
      const dir = projectTangent(
        { x: target.pos.x - p.pos.x, y: target.pos.y - p.pos.y, z: target.pos.z - p.pos.z },
        p.pos
      );
      const slamStep = stepAlongTangent(p.pos, dir, Math.max(0, dist - 0.038));
      const surf = samplePlanetSurface(slamStep.pos.x, slamStep.pos.y, slamStep.pos.z, {
        seed: sim.seed,
        tScore: 3,
        temp: 0,
        atmo: 50,
      });
      if (!surf.isOcean) {
        p.pos = slamStep.pos;
        p.fwd = slamStep.fwd;
      }
      target.stunTimer = Math.max(target.stunTimer || 0, 1.7);
      sim.vfx.push({ kind: 'dust_ring', pos: { ...target.pos }, color: 0xf97316, age: 0, life: 0.55 });
    }

    target.action = 'bite';
    target.actionTimer = 0.65;
    target.hp = Math.max(0, target.hp - dmg);
    sim.vfx.push({
      kind: 'arc_bolt',
      from: { ...p.pos },
      to: { ...target.pos },
      color: vfxCol,
      age: 0,
      life: 0.52,
    });
    sim.events.push({ type: 'sfx', cue: 'attack' });

    if (target.hp === 0) {
      _onRivalDefeated(sim, target, lineage, progress);
      return true;
    }
  }

  _checkBrainMilestones(sim, lineage);
  return true;
}

function _checkBrainMilestones(sim, lineage) {
  const resolved = sim.alliedCount + sim.huntedCount;
  const targetBrain =
    resolved >= 4 || sim.dna >= 240
      ? 4
      : resolved >= 3 || sim.dna >= 180
        ? 3
        : resolved >= 1 || sim.dna >= 120
          ? 2
          : 1;

  if (targetBrain > sim.brainTier) {
    sim.brainTier = targetBrain;
    lineage.brainTier = targetBrain;
    lineage.runScore += 1_200;
    const bonusPart = BIO_PARTS.find(id => !sim.unlockedSet.has(id));
    if (bonusPart) {
      sim.unlockedSet.add(bonusPart);
      sim.events.push({ type: 'part_unlock', partId: bonusPart });
    }
    sim.events.push({ type: 'brain_up', tier: targetBrain });
  }
  if (sim.brainTier >= 4 && !sim.readyToAdvance) {
    sim.readyToAdvance = true;
    lineage.creatureTrait = evaluateCreatureTrait(sim.alliedCount, sim.huntedCount);
    sim.events.push({ type: 'stage_ready', stage: 2, trait: lineage.creatureTrait });
  }
}

export function stepCreatureSimulation(sim, input, dt, lineage) {
  const p = sim.player;
  sim.mateCooldown = Math.max(0, (sim.mateCooldown || 0) - dt);
  sim.dietToastCooldown = Math.max(0, (sim.dietToastCooldown || 0) - dt);
  sim.starveToastCooldown = Math.max(0, (sim.starveToastCooldown || 0) - dt);
  p.chargeTimer = Math.max(0, (p.chargeTimer || 0) - dt);
  for (let i = 0; i < 4; i++) p.cooldowns[i] = Math.max(0, p.cooldowns[i] - dt);

  for (let i = sim.vfx.length - 1; i >= 0; i--) {
    sim.vfx[i].age += dt;
    if (sim.vfx[i].age >= sim.vfx[i].life) sim.vfx.splice(i, 1);
  }

  if (p.actionTimer > 0) {
    p.actionTimer = Math.max(0, p.actionTimer - dt);
    p.actionProg = 1 - p.actionTimer / 0.78;
    if (p.actionTimer === 0) {
      p.action = '';
      p.facePos = null;
    }
  }

  if (p.jumpY > 0 || p.jumpVel > 0) {
    p.jumpY += p.jumpVel * dt;
    p.jumpVel -= (9.2 - sim.stats.glide * 0.92) * dt;
    if (p.jumpY <= 0) {
      p.jumpY = 0;
      p.jumpVel = 0;
      sim.vfx.push({ kind: 'dust_ring', pos: { ...p.pos }, color: 0xd9f99d, age: 0, life: 0.35 });
    }
  }

  // Survival Hunger & Diet-Governed Metabolism
  const nearHomeNest = greatCircleDistance(p.pos, sim.nestPos) < 0.07;
  if (nearHomeNest) {
    p.hp = Math.min(p.maxHp, p.hp + dt * 10.0);
    if (p.hunger < 48) p.hunger = Math.min(48, p.hunger + dt * 7.5);
  } else {
    const hungerDrain = (0.42 + p.speedNorm * 0.88) * dt;
    p.hunger = Math.max(0, (p.hunger ?? 85) - hungerDrain);
    if (p.hunger >= 55) {
      const herbRegen = lineage.cellTrait === 'herbivore' ? 7.0 : 4.8;
      p.hp = Math.min(p.maxHp, p.hp + dt * herbRegen);
    } else if (p.hunger <= 0) {
      if (p.hp > 14) p.hp = Math.max(14, p.hp - dt * 3.2);
      if (sim.starveToastCooldown <= 0) {
        sim.starveToastCooldown = 14.0;
        const dietHint =
          sim.stats.diet === 'carnivore'
            ? 'hunt prey or scavenge meat carcasses!'
            : sim.stats.diet === 'herbivore'
              ? 'forage glowing fruit groves!'
              : 'forage fruit groves or scavenge meat!';
        sim.events.push({ type: 'toast', text: `🍖 Hungry! Your ${sim.stats.diet} creature needs to ${dietHint}` });
      }
    }
  }

  if (!p.fwd) p.fwd = tangentBasis(p.pos).north;
  p.fwd = projectTangent(p.fwd, p.pos);

  // Camera-Relative Spherical Movement (W = into screen, S = turn 180 toward camera, A = turn left, D = turn right!)
  const mx = input.moveX || 0;
  const mz = input.moveZ || 0;
  const keyLen = Math.hypot(mx, mz);

  let desiredDir = null;
  let moveMag = 0;

  if (keyLen > 0.04) {
    // Manual keyboard / thumbpad input cancels waypoint auto-walk immediately
    p.targetPos = null;
    p.facePos = null;
    const basis = tangentBasis(p.pos);
    const camFwd = input.camFwd ? projectTangent(input.camFwd, p.pos) : basis.north;
    const camRight = input.camRight ? projectTangent(input.camRight, p.pos) : basis.east;
    const rawDir = {
      x: camFwd.x * (-mz) + camRight.x * mx,
      y: camFwd.y * (-mz) + camRight.y * mx,
      z: camFwd.z * (-mz) + camRight.z * mx,
    };
    desiredDir = projectTangent(rawDir, p.pos);
    moveMag = Math.min(1, keyLen);
  } else if (p.targetPos) {
    const dist = greatCircleDistance(p.pos, p.targetPos);
    const stopDist = p.facePos ? 0.085 : 0.024;
    if (dist > stopDist) {
      desiredDir = projectTangent(
        {
          x: p.targetPos.x - p.pos.x,
          y: p.targetPos.y - p.pos.y,
          z: p.targetPos.z - p.pos.z,
        },
        p.pos
      );
      moveMag = Math.min(1, dist * 9.5);
    } else {
      p.targetPos = null;
    }
  } else if (p.facePos) {
    // Smoothly turn in place to face target during social duet or combat ability!
    desiredDir = projectTangent(
      {
        x: p.facePos.x - p.pos.x,
        y: p.facePos.y - p.pos.y,
        z: p.facePos.z - p.pos.z,
      },
      p.pos
    );
    moveMag = 0;
  }

  if (desiredDir) {
    const turned = turnTangentToward(p.fwd, desiredDir, p.pos, 18.0 * dt);
    p.fwd = turned.fwd;
    const targetLean = Math.max(-0.3, Math.min(0.3, -turned.deltaAngle * 0.24 * Math.max(0.3, moveMag)));
    const targetHeadYaw = Math.max(-0.52, Math.min(0.52, -turned.deltaAngle * 0.55));
    p.turnLean += (targetLean - p.turnLean) * Math.min(1, dt * 12);
    p.headYaw += (targetHeadYaw - p.headYaw) * Math.min(1, dt * 14);

    if (moveMag > 0.02) {
      const satietyMult = (p.hunger ?? 85) >= 60 ? 1.09 : (p.hunger ?? 85) <= 0 ? 0.84 : 1.0;
      const chargeBoost = (p.chargeTimer > 0 || p.action === 'charge') ? 1.65 : p.jumpY > 0.15 ? 1.22 : 1.0;
      const alignment = Math.max(0.32, (dot3(p.fwd, desiredDir) + 1) * 0.5);
      const angSpd = (0.092 + sim.stats.speed * 0.024) * moveMag * alignment * chargeBoost * satietyMult * dt;
      const stepped = stepAlongTangent(p.pos, p.fwd, angSpd);
      const surf = samplePlanetSurface(stepped.pos.x, stepped.pos.y, stepped.pos.z, {
        seed: sim.seed,
        tScore: 3,
        temp: 0,
        atmo: 50,
      });
      if (!surf.isOcean || surf.aboveSea > -0.18 || p.jumpY > 0.18) {
        p.pos = stepped.pos;
        p.fwd = stepped.fwd;
      } else {
        // Slide smoothly along shoreline tangent rather than getting stuck!
        const slideRight = rotateTangent(p.fwd, p.pos, Math.PI * 0.45);
        const slideStep = stepAlongTangent(p.pos, slideRight, angSpd * 0.65);
        const sSurf = samplePlanetSurface(slideStep.pos.x, slideStep.pos.y, slideStep.pos.z, {
          seed: sim.seed,
          tScore: 3,
          temp: 0,
          atmo: 50,
        });
        if (!sSurf.isOcean || sSurf.aboveSea > -0.18) {
          p.pos = slideStep.pos;
          p.fwd = projectTangent(p.fwd, p.pos);
        }
      }
      p.speedNorm = Math.min(1.3, moveMag * chargeBoost);
    } else {
      p.speedNorm *= Math.max(0, 1 - dt * 10);
    }
  } else {
    p.speedNorm *= Math.max(0, 1 - dt * 10);
    p.turnLean *= Math.max(0, 1 - dt * 10);
    p.headYaw *= Math.max(0, 1 - dt * 10);
  }

  // Keep scalar heading updated for any legacy readers
  const curBasis = tangentBasis(p.pos);
  p.heading = Math.atan2(dot3(p.fwd, curBasis.east), dot3(p.fwd, curBasis.north));

  // Diet-Specific Foraging: Fruit Groves (Herbivore / Omnivore) & Prey Carcasses (Carnivore / Omnivore)
  const diet = sim.stats.diet || 'omnivore';
  const canEatPlant = diet === 'herbivore' || diet === 'omnivore';
  const canEatMeat = diet === 'carnivore' || diet === 'omnivore';

  if (sim.fruits) {
    for (const f of sim.fruits) {
      if (!f.available) {
        f.respawnTimer -= dt;
        if (f.respawnTimer <= 0) f.available = true;
        continue;
      }
      if (greatCircleDistance(p.pos, f.pos) < 0.062) {
        if (canEatPlant) {
          if ((p.hunger ?? 85) < 95 || p.hp < p.maxHp) {
            f.available = false;
            f.respawnTimer = 20.0;
            p.hunger = Math.min(p.maxHunger || 100, (p.hunger ?? 85) + 38);
            p.hp = Math.min(p.maxHp, p.hp + 28);
            sim.dna += 12;
            lineage.runScore += 200;
            if (!p.action) {
              p.action = 'bite';
              p.actionTimer = 0.42;
            }
            sim.vfx.push({ kind: 'dust_ring', pos: { ...f.pos }, color: 0x4ade80, age: 0, life: 0.55 });
            sim.events.push({ type: 'sfx', cue: 'eat_plant' });
            _checkBrainMilestones(sim, lineage);
          }
        } else if ((p.hunger ?? 85) < 55 && sim.dietToastCooldown <= 0) {
          sim.dietToastCooldown = 10.0;
          sim.events.push({
            type: 'toast',
            text: '🥩 Carnivore jaws cannot digest fruit — hunt prey or scavenge meat carcasses!',
          });
        }
      }
    }
  }

  if (sim.carcasses) {
    for (let i = sim.carcasses.length - 1; i >= 0; i--) {
      const c = sim.carcasses[i];
      if (!c.available) {
        c.respawnTimer -= dt;
        if (c.respawnTimer <= 0) c.available = true;
        continue;
      }
      if (greatCircleDistance(p.pos, c.pos) < 0.064) {
        if (canEatMeat) {
          if ((p.hunger ?? 85) < 96 || p.hp < p.maxHp) {
            if (c.temporary) {
              sim.carcasses.splice(i, 1);
            } else {
              c.available = false;
              c.respawnTimer = 25.0;
            }
            p.hunger = Math.min(p.maxHunger || 100, (p.hunger ?? 85) + 45);
            p.hp = Math.min(p.maxHp, p.hp + 36);
            sim.dna += 16;
            lineage.runScore += 260;
            if (!p.action) {
              p.action = 'bite';
              p.actionTimer = 0.45;
            }
            sim.vfx.push({ kind: 'dust_ring', pos: { ...c.pos }, color: 0xf43f5e, age: 0, life: 0.55 });
            sim.events.push({ type: 'sfx', cue: 'eat_meat' });
            _checkBrainMilestones(sim, lineage);
          }
        } else if ((p.hunger ?? 85) < 55 && sim.dietToastCooldown <= 0) {
          sim.dietToastCooldown = 10.0;
          sim.events.push({
            type: 'toast',
            text: '🌿 Herbivore mouth cannot digest meat — forage glowing fruit groves!',
          });
        }
      }
    }
  }

  // Step 3D Spit / Bio-Volt Projectiles across the spherical terrain
  if (sim.projectiles) {
    for (let i = sim.projectiles.length - 1; i >= 0; i--) {
      const pr = sim.projectiles[i];
      pr.age += dt;
      if (pr.age >= pr.life) {
        sim.projectiles.splice(i, 1);
        continue;
      }
      if (pr.owner === 'player') {
        const tgt = pr.targetEpic
          ? sim.epic.hp > 0
            ? sim.epic
            : null
          : sim.rivals.find(rv => rv.id === pr.targetId && rv.status !== 'extinct');
        if (tgt) {
          const toT = projectTangent(
            { x: tgt.pos.x - pr.pos.x, y: tgt.pos.y - pr.pos.y, z: tgt.pos.z - pr.pos.z },
            pr.pos
          );
          pr.fwd = turnTangentToward(pr.fwd || toT, toT, pr.pos, 9.5 * dt).fwd;
        }
        const st = stepAlongTangent(pr.pos, pr.fwd, pr.speed * dt);
        pr.pos = st.pos;
        pr.fwd = st.fwd;
        if (tgt && greatCircleDistance(pr.pos, tgt.pos) < (pr.targetEpic ? 0.085 : 0.052)) {
          tgt.hp = Math.max(0, tgt.hp - pr.dmg);
          if (!pr.targetEpic) {
            tgt.stunTimer = Math.max(tgt.stunTimer || 0, pr.stun || 0);
            tgt.action = 'bite';
            tgt.actionTimer = 0.5;
          }
          sim.vfx.push({ kind: 'dust_ring', pos: { ...tgt.pos }, color: pr.color, age: 0, life: 0.45 });
          sim.events.push({ type: 'sfx', cue: 'attack' });
          if (pr.targetEpic && tgt.hp === 0) {
            sim.dna += 120;
            lineage.runScore += 8_000;
            sim.huntedCount += 1;
            sim.events.push({ type: 'toast', text: `Slain ${sim.epic.name}! +120 DNA & +8,000 Mastery!` });
          } else if (!pr.targetEpic && tgt.hp === 0) {
            _onRivalDefeated(sim, tgt, lineage, pr.progressRef);
          }
          sim.projectiles.splice(i, 1);
        }
      } else {
        // Hostile Rival Spit Projectile
        const toP = projectTangent(
          { x: p.pos.x - pr.pos.x, y: p.pos.y - pr.pos.y, z: p.pos.z - pr.pos.z },
          pr.pos
        );
        pr.fwd = turnTangentToward(pr.fwd || toP, toP, pr.pos, 4.5 * dt).fwd;
        const st = stepAlongTangent(pr.pos, pr.fwd, pr.speed * dt);
        pr.pos = st.pos;
        pr.fwd = st.fwd;
        if (greatCircleDistance(pr.pos, p.pos) < 0.048) {
          p.hp -= pr.dmg;
          sim.vfx.push({ kind: 'dust_ring', pos: { ...p.pos }, color: pr.color, age: 0, life: 0.4 });
          sim.events.push({ type: 'sfx', cue: 'hurt' });
          sim.projectiles.splice(i, 1);
          if (p.hp <= 0) {
            _handlePlayerKnockout(sim);
          }
        }
      }
    }
  }

  // Packmates follow player smoothly with true tangent turning
  sim.packmates.forEach((ally, idx) => {
    const d = greatCircleDistance(ally.pos, p.pos);
    if (d > 0.055 + idx * 0.026) {
      const toPlayer = projectTangent(
        { x: p.pos.x - ally.pos.x, y: p.pos.y - ally.pos.y, z: p.pos.z - ally.pos.z },
        ally.pos
      );
      ally.fwd = turnTangentToward(ally.fwd || toPlayer, toPlayer, ally.pos, 9.0 * dt).fwd;
      const step = stepAlongTangent(ally.pos, ally.fwd, Math.min(d - 0.05, (0.13 + sim.stats.speed * 0.028) * dt));
      ally.pos = step.pos;
      ally.fwd = step.fwd;
      ally.speedNorm = 0.9;
    } else {
      ally.speedNorm = 0;
    }
  });

  // Scavenge Fossilized Bone Piles -> Unlock 2 New 3D Biological Parts + Bonus DNA!
  for (const b of sim.bones) {
    if (b.taken) continue;
    if (greatCircleDistance(p.pos, b.pos) < 0.078) {
      b.taken = true;
      sim.dna += 30;
      lineage.runScore += 450;
      for (let u = 0; u < 2; u++) {
        const nextLocked = BIO_PARTS.find(id => !sim.unlockedSet.has(id));
        if (nextLocked) {
          sim.unlockedSet.add(nextLocked);
          sim.events.push({ type: 'part_unlock', partId: nextLocked });
        }
      }
      sim.vfx.push({ kind: 'ally_firework', pos: { ...b.pos }, color: 0xfacc15, age: 0, life: 0.75 });
      sim.events.push({ type: 'sfx', cue: 'crystal' });
      _checkBrainMilestones(sim, lineage);
    }
  }

  if (sim.nestMate && greatCircleDistance(p.pos, sim.nestMate.pos) < 0.25) {
    const toP = projectTangent(
      {
        x: p.pos.x - sim.nestMate.pos.x,
        y: p.pos.y - sim.nestMate.pos.y,
        z: p.pos.z - sim.nestMate.pos.z,
      },
      sim.nestMate.pos
    );
    sim.nestMate.fwd = turnTangentToward(sim.nestMate.fwd || toP, toP, sim.nestMate.pos, 6.0 * dt).fwd;
  }

  // Organic Rival Species Herds, Duet Prompts, Territory Stalking & Counter-Attacks
  for (const r of sim.rivals) {
    if (r.status === 'extinct') continue;
    r.stunTimer = Math.max(0, (r.stunTimer || 0) - dt);
    if (r.actionTimer > 0) {
      r.actionTimer = Math.max(0, r.actionTimer - dt);
      if (r.actionTimer === 0) r.action = '';
    }

    const dPlayer = greatCircleDistance(p.pos, r.pos);
    const dNestToPlayer = greatCircleDistance(p.pos, r.nestPos || r.pos);

    r.promptTimer -= dt;
    if (r.promptTimer <= 0) {
      r.promptTimer = 6.5;
      r.desiredMove = SOCIAL_MOVES[(SOCIAL_MOVES.indexOf(r.desiredMove) + 1) % 4];
      if (dPlayer < 0.24 && r.rel > -45 && r.stunTimer <= 0) {
        r.action = r.desiredMove;
        r.actionTimer = 0.65;
      }
    }

    // Animate Herd/Pack Companions around the rival's woven nest!
    if (r.herd) {
      for (const hm of r.herd) {
        hm.phaseOffset += dt * 0.62;
        const hGoal = moveOnSphere(
          r.nestPos || r.pos,
          Math.cos(hm.phaseOffset) * 0.034,
          Math.sin(hm.phaseOffset * 0.85) * 0.034
        );
        if (greatCircleDistance(hm.pos, hGoal) > 0.008) {
          const toH = projectTangent(
            { x: hGoal.x - hm.pos.x, y: hGoal.y - hm.pos.y, z: hGoal.z - hm.pos.z },
            hm.pos
          );
          hm.fwd = turnTangentToward(hm.fwd || toH, toH, hm.pos, 4.5 * dt).fwd;
          const hStep = stepAlongTangent(hm.pos, hm.fwd, 0.022 * dt);
          const hSurf = samplePlanetSurface(hStep.pos.x, hStep.pos.y, hStep.pos.z, {
            seed: sim.seed,
            tScore: 3,
            temp: 0,
            atmo: 50,
          });
          if (!hSurf.isOcean) {
            hm.pos = hStep.pos;
            hm.fwd = hStep.fwd;
          }
          hm.speedNorm = 0.36;
        } else {
          hm.speedNorm = 0.06;
        }
      }
    }

    if (r.stunTimer > 0) {
      r.speedNorm = 0;
      continue;
    }

    const isHostilePredator = (r.rel <= -40 || (r.role === 'predator' && r.rel < -20)) && r.status !== 'allied';

    if (isHostilePredator && dPlayer < 0.19 && dNestToPlayer < 0.21 && !nearHomeNest) {
      // Active predator territory defense: stalk toward player up to melee/spit range!
      const toP = projectTangent(
        { x: p.pos.x - r.pos.x, y: p.pos.y - r.pos.y, z: p.pos.z - r.pos.z },
        r.pos
      );
      r.fwd = turnTangentToward(r.fwd || toP, toP, r.pos, 7.5 * dt).fwd;
      if (dPlayer > 0.068) {
        const chaseSpd = (0.045 + r.stats.speed * 0.011) * dt;
        const st = stepAlongTangent(r.pos, r.fwd, chaseSpd);
        const rSurf = samplePlanetSurface(st.pos.x, st.pos.y, st.pos.z, {
          seed: sim.seed,
          tScore: 3,
          temp: 0,
          atmo: 50,
        });
        if (!rSurf.isOcean) {
          r.pos = st.pos;
          r.fwd = st.fwd;
        }
        r.speedNorm = 0.72;
      } else {
        r.speedNorm = 0.1;
      }
    } else if (dPlayer < 0.2) {
      // Face the approaching player curiously or cautiously!
      const toP = projectTangent(
        { x: p.pos.x - r.pos.x, y: p.pos.y - r.pos.y, z: p.pos.z - r.pos.z },
        r.pos
      );
      r.fwd = turnTangentToward(r.fwd || toP, toP, r.pos, 6.5 * dt).fwd;
      r.speedNorm = 0.08;
    } else {
      // Gentle territory patrol loop around rival's woven nest
      r.wanderPhase = (r.wanderPhase || 0) + dt * 0.55;
      const orbitGoal = moveOnSphere(
        r.nestPos || r.pos,
        Math.cos(r.wanderPhase) * 0.045,
        Math.sin(r.wanderPhase) * 0.045
      );
      if (greatCircleDistance(r.pos, orbitGoal) > 0.01) {
        const toGoal = projectTangent(
          { x: orbitGoal.x - r.pos.x, y: orbitGoal.y - r.pos.y, z: orbitGoal.z - r.pos.z },
          r.pos
        );
        r.fwd = turnTangentToward(r.fwd || toGoal, toGoal, r.pos, 4.2 * dt).fwd;
        const st = stepAlongTangent(r.pos, r.fwd, 0.028 * dt);
        const rSurf = samplePlanetSurface(st.pos.x, st.pos.y, st.pos.z, { seed: sim.seed, tScore: 3, temp: 0, atmo: 50 });
        if (!rSurf.isOcean) {
          r.pos = st.pos;
          r.fwd = st.fwd;
        }
        r.speedNorm = 0.42;
      } else {
        r.speedNorm = 0.05;
      }
    }

    if (isHostilePredator && !nearHomeNest && dPlayer < 0.17) {
      r.atkCooldown -= dt;
      if (r.atkCooldown <= 0) {
        if (dPlayer > 0.095 && (r.stats.spit || 0) >= 2) {
          // Hostile ranged venom spit!
          r.atkCooldown = 2.4;
          r.action = 'spit';
          r.actionTimer = 0.55;
          const dir = projectTangent(
            { x: p.pos.x - r.pos.x, y: p.pos.y - r.pos.y, z: p.pos.z - r.pos.z },
            r.pos
          );
          sim.projectiles.push({
            owner: 'rival',
            pos: { ...r.pos },
            fwd: dir,
            speed: 0.42,
            dmg: 11,
            color: 0xd946ef,
            age: 0,
            life: 1.0,
          });
          sim.events.push({ type: 'sfx', cue: 'spit' });
        } else if (dPlayer <= 0.1) {
          // Hostile close-range bite!
          r.atkCooldown = 2.0;
          r.action = 'bite';
          r.actionTimer = 0.55;
          p.hp -= 13;
          sim.vfx.push({ kind: 'arc_bolt', from: { ...r.pos }, to: { ...p.pos }, color: 0xef4444, age: 0, life: 0.4 });
          sim.events.push({ type: 'sfx', cue: 'hurt' });
          if (p.hp <= 0) {
            _handlePlayerKnockout(sim);
          }
        }
      }
    }
  }

  // Roaming Epic Patrol with true tangent orientation & Territorial Stomp
  if (sim.epic.hp > 0) {
    sim.epic.fwd = rotateTangent(sim.epic.fwd || tangentBasis(sim.epic.pos).north, sim.epic.pos, dt * 0.14);
    const epStep = stepAlongTangent(sim.epic.pos, sim.epic.fwd, 0.028 * dt);
    const epSurf = samplePlanetSurface(epStep.pos.x, epStep.pos.y, epStep.pos.z, {
      seed: sim.seed,
      tScore: 3,
      temp: 0,
      atmo: 50,
    });
    if (!epSurf.isOcean) {
      sim.epic.pos = epStep.pos;
      sim.epic.fwd = epStep.fwd;
    } else {
      sim.epic.fwd = rotateTangent(sim.epic.fwd, sim.epic.pos, 0.9);
    }
    if (!nearHomeNest && greatCircleDistance(p.pos, sim.epic.pos) < 0.095) {
      sim.epic.atkTimer -= dt;
      if (sim.epic.atkTimer <= 0) {
        sim.epic.atkTimer = 2.5;
        p.hp -= 28;
        sim.vfx.push({ kind: 'dust_ring', pos: { ...sim.epic.pos }, color: 0xdc2626, age: 0, life: 0.65 });
        sim.events.push({ type: 'sfx', cue: 'hurt' });
        if (p.hp <= 0) {
          _handlePlayerKnockout(sim);
        }
      }
    }
  }

  lineage.dna = sim.dna;
}

export function finalizeCreatureStage(sim, progress) {
  const lin = progress.lineage;
  lin.creatureTrait = evaluateCreatureTrait(sim.alliedCount, sim.huntedCount);
  lin.stage = 3;
  lin.totemCount = 0;
  lin.food = Math.max(60, lin.food || 60);
  lin.rivals = [];
  lin.runScore += 8_000;

  // Unlock all biological parts upon attaining sapience!
  progress.unlockedParts = [...BIO_PARTS];
  progress.unlockedStage = Math.max(progress.unlockedStage, 3);
  progress.stats.erasCleared = Math.max(progress.stats.erasCleared, 2);
  return lin.creatureTrait;
}
