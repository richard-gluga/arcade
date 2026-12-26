// Primordia — Stage 3: 3D Tribal Village RTS (Camera Panning, True Tangent Villagers, Wild Beasts & Concert/Raid VFX)

import { computeSpeciesStats, generateProceduralSpecies, speciesName } from './genetics.js';
import { evaluateTribalTrait } from './consequences.js';
import {
  findLandSpots,
  moveOnSphere,
  greatCircleDistance,
  tangentBasis,
  projectTangent,
  stepAlongTangent,
  turnTangentToward,
} from './planet.js';

export function createTribalSimulation(lineage) {
  const seed = lineage.seed || 104729;
  const stats = computeSpeciesStats(lineage.species);
  const spots = findLandSpots(seed, 14, 0.32, false, 303);

  const homePos = spots[0];
  const totemPos = moveOnSphere(homePos, -0.048, 0.022);

  // 5 Neighboring Rival Tribes (each with 3 visible 3D Rival Tribespeople!)
  const tribes = [];
  for (let i = 0; i < 5; i++) {
    const saved = lineage.rivals?.find(r => r.id === i);
    const role = i % 2 === 0 ? 'social' : 'predator';
    const sp = generateProceduralSpecies(seed + 700 + i * 53, 3, role);
    const status = saved?.status === 'allied' || saved?.status === 'conquered' ? saved.status : 'active';
    const tPos = spots[i + 1];
    const members = [0, 1, 2].map(mIdx => {
      const ang = i * 0.9 + mIdx * ((Math.PI * 2) / 3);
      const mPos = moveOnSphere(tPos, Math.cos(ang) * 0.032, Math.sin(ang) * 0.032);
      return {
        id: `${i}_${mIdx}`,
        pos: mPos,
        fwd: tangentBasis(mPos).north,
        phase: mIdx * 2.1 + i,
      };
    });
    tribes.push({
      id: i,
      spec: i,
      name: `${speciesName(sp.prefix, sp.suffix)} Tribe`,
      species: sp,
      status,
      rel: saved?.rel ?? (i === 0 ? 20 : i % 2 === 0 ? 0 : -35),
      hp: saved?.hp > 0 ? saved.hp : 240 + i * 35,
      maxHp: 240 + i * 35,
      pos: tPos,
      raidTimer: 16 + i * 7,
      members,
    });
  }

  // 6 Lush Fruit Groves & Fishing Spots
  const foodNodes = [];
  for (let i = 0; i < 6; i++) {
    foodNodes.push({
      id: i + 1,
      pos: spots[6 + i],
      amount: 120,
      maxAmount: 120,
    });
  }

  // 4 Wild Grazing Beasts around village outskirts (move closer to village corral when tamed!)
  const beasts = [];
  for (let i = 0; i < 4; i++) {
    const bSp = generateProceduralSpecies(seed + 1300 + i * 41, 2, 'balanced');
    const bPos = moveOnSphere(homePos, Math.cos(i * 1.6) * 0.085, Math.sin(i * 1.6) * 0.085);
    beasts.push({
      id: i + 1,
      species: bSp,
      tamed: i === 0,
      pos: bPos,
      fwd: tangentBasis(bPos).north,
      phase: i * 1.5,
    });
  }

  // Player Tribespeople (start with 6; up to 12)
  const roles = ['forager', 'forager', 'hunter', 'hunter', 'musician', 'musician'];
  const villagers = roles.map((role, idx) => {
    const vPos = moveOnSphere(homePos, Math.cos(idx) * 0.038, Math.sin(idx) * 0.038);
    return {
      id: idx + 1,
      role,
      pos: vPos,
      fwd: tangentBasis(vPos).north,
      dest: null,
      returningHome: false,
      heading: idx,
      moving: false,
      fighting: false,
    };
  });

  const allied = tribes.filter(t => t.status === 'allied').length;
  const conquered = tribes.filter(t => t.status === 'conquered').length;
  const totemCount = Math.min(5, allied + conquered);

  return {
    stage: 3,
    seed,
    stats,
    food: lineage.food || 60,
    livestock: 1,
    totemCount,
    alliedCount: allied,
    raidedCount: conquered,
    selectedTribeId: 0,
    superCooldown: 0,
    actionCooldown: 0,
    readyToAdvance: totemCount >= 5,
    villageHp: 300,
    maxVillageHp: 300,
    homePos,
    totemPos,
    cameraFocus: { ...homePos },
    villagers,
    beasts,
    tribes,
    foodNodes,
    raiders: [],
    vfx: [],
    events: [],
  };
}

export function refreshTribalStats(sim, species) {
  sim.stats = computeSpeciesStats(species);
}

export function syncTribalRivalsToLineage(sim, lineage) {
  lineage.totemCount = sim.totemCount;
  lineage.food = Math.round(sim.food);
  lineage.rivals = sim.tribes.map(t => ({
    id: t.id,
    status: t.status,
    rel: Math.max(-100, Math.min(100, Math.round(t.rel))),
    hp: Math.max(0, Math.min(10_000, Math.round(t.hp))),
    x: Math.round(t.pos.x * 1000),
    y: Math.round(t.pos.y * 1000),
    z: Math.round(t.pos.z * 1000),
    spec: t.spec,
  }));
}

export function recruitTribalVillager(sim, role = 'forager', lineage) {
  if (sim.villagers.length >= 12) {
    sim.events.push({ type: 'toast', text: 'Village hut capacity (12 tribespeople) is full!' });
    return false;
  }
  if (sim.food < 20) {
    sim.events.push({ type: 'toast', text: 'Need 20 Food to hatch a new tribesperson!' });
    return false;
  }
  sim.food -= 20;
  lineage.food = Math.round(sim.food);
  const idx = sim.villagers.length;
  const vPos = moveOnSphere(sim.homePos, Math.cos(idx) * 0.04, Math.sin(idx) * 0.04);
  sim.villagers.push({
    id: idx + 1,
    role,
    pos: vPos,
    fwd: tangentBasis(vPos).north,
    dest: null,
    returningHome: false,
    heading: idx,
    moving: false,
    fighting: false,
  });
  sim.vfx.push({ kind: 'social_wave', pos: { ...vPos }, color: 0x38bdf8, age: 0, life: 0.7 });
  sim.events.push({ type: 'sfx', cue: 'recruit' });
  return true;
}

export function tameWildBeast(sim, lineage) {
  if (sim.livestock >= 4) {
    sim.events.push({ type: 'toast', text: 'Village corral already holds 4 domesticated beasts!' });
    return false;
  }
  if (sim.food < 15) return false;
  sim.food -= 15;
  if (sim.beasts?.[sim.livestock]) {
    sim.beasts[sim.livestock].tamed = true;
    sim.vfx.push({ kind: 'ally_firework', pos: { ...sim.beasts[sim.livestock].pos }, color: 0x34d399, age: 0, life: 0.85 });
  }
  sim.livestock += 1;
  lineage.runScore += 600;
  sim.events.push({ type: 'sfx', cue: 'ally' });
  sim.events.push({ type: 'toast', text: `Domesticated wild beast (${sim.livestock}/4)! Passive food flow increased.` });
  return true;
}

export function commandTribalSquadTo(sim, targetPos) {
  if (!targetPos) return false;
  sim.cameraFocus = { ...targetPos };

  // Check if target is near an incoming Raider -> rally Hunters to intercept!
  const nearRaider = (sim.raiders || []).find(rd => greatCircleDistance(rd.pos, targetPos) < 0.09);
  if (nearRaider) {
    let hCount = 0;
    for (const v of sim.villagers) {
      if (v.role === 'hunter') {
        v.dest = { ...nearRaider.pos };
        v.fighting = true;
        hCount++;
      }
    }
    sim.vfx.push({ kind: 'dust_ring', pos: { ...nearRaider.pos }, color: 0xf43f5e, age: 0, life: 0.6 });
    if (hCount > 0) {
      sim.events.push({ type: 'toast', text: `⚔️ Dispatched ${hCount} Hunters to intercept raiding warband!` });
    }
    return true;
  }

  // Check if target is near a Fruit Grove -> route Foragers to harvest there!
  const nearGrove = (sim.foodNodes || []).find(fn => greatCircleDistance(fn.pos, targetPos) < 0.085);
  if (nearGrove) {
    let fCount = 0;
    for (const v of sim.villagers) {
      if (v.role === 'forager') {
        v.dest = { ...nearGrove.pos };
        v.returningHome = false;
        fCount++;
      }
    }
    sim.vfx.push({ kind: 'dust_ring', pos: { ...nearGrove.pos }, color: 0x4ade80, age: 0, life: 0.6 });
    if (fCount > 0) {
      sim.events.push({ type: 'toast', text: `🍎 Directed ${fCount} Foragers to harvest fruit grove!` });
    }
    return true;
  }

  // Otherwise rally Hunters & Musicians to guard the clicked position!
  let idx = 0;
  for (const v of sim.villagers) {
    if (v.role !== 'forager') {
      v.dest = moveOnSphere(targetPos, Math.cos(idx * 1.4) * 0.025, Math.sin(idx * 1.4) * 0.025);
      v.fighting = false;
      idx++;
    }
  }
  sim.vfx.push({ kind: 'dust_ring', pos: { ...targetPos }, color: 0x38bdf8, age: 0, life: 0.55 });
  return true;
}

export function executeTribalOrder(sim, order, lineage, progress) {
  if (sim.actionCooldown > 0) return false;
  let target = sim.tribes.find(t => t.id === sim.selectedTribeId && t.status === 'active');
  if (!target) target = sim.tribes.find(t => t.status === 'active');
  if (!target) return false;
  sim.selectedTribeId = target.id;
  sim.cameraFocus = { ...target.pos };

  if (order === 'gift') {
    if (sim.food < 25) {
      sim.events.push({ type: 'toast', text: 'Need 25 Food to send a diplomatic gift basket!' });
      return false;
    }
    sim.food -= 25;
    target.rel = Math.min(100, target.rel + 40);
    sim.actionCooldown = 2.0;
    sim.vfx.push({ kind: 'duet_arc', from: { ...sim.homePos }, to: { ...target.pos }, color: 0xfacc15, age: 0, life: 0.75 });
    sim.events.push({ type: 'sfx', cue: 'eat_plant' });
    if (target.rel >= 100) {
      _settleTribe(sim, target, 'allied', lineage, progress);
    } else {
      sim.events.push({ type: 'toast', text: `Gift basket delighted ${target.name} (+40 Standing)!` });
    }
  } else if (order === 'concert') {
    if (sim.food < 15) {
      sim.events.push({ type: 'toast', text: 'Need 15 Food feast rations to stage a Harmony Concert!' });
      return false;
    }
    sim.food -= 15;
    const musicians = sim.villagers.filter(v => v.role === 'musician').length;
    const socialPerk = lineage.creatureTrait === 'social' ? 1.25 : 1.0;
    const gain = Math.round((28 + musicians * 10 + sim.stats.socialRating * 2.5) * socialPerk);
    target.rel = Math.min(100, target.rel + gain);
    sim.actionCooldown = 3.2;
    let mIdx = 0;
    for (const v of sim.villagers) {
      if (v.role === 'musician') {
        v.dest = moveOnSphere(target.pos, Math.cos(mIdx * 1.4) * 0.036, Math.sin(mIdx * 1.4) * 0.036);
        v.fighting = false;
        mIdx++;
      }
    }
    sim.vfx.push({ kind: 'duet_arc', from: { ...sim.homePos }, to: { ...target.pos }, color: 0x38bdf8, age: 0, life: 0.75 });
    sim.vfx.push({ kind: 'social_wave', pos: { ...target.pos }, color: 0x38bdf8, age: 0, life: 0.95 });
    sim.events.push({ type: 'sfx', cue: 'concert' });
    if (target.rel >= 100) {
      _settleTribe(sim, target, 'allied', lineage, progress);
    } else {
      sim.events.push({ type: 'toast', text: `Harmony concert moved ${target.name} (${target.rel}/100, -15 Food)!` });
    }
  } else if (order === 'raid') {
    if (sim.food < 10) {
      sim.events.push({ type: 'toast', text: 'Need 10 Food war rations to launch a Hunting Raid!' });
      return false;
    }
    sim.food -= 10;
    const hunters = sim.villagers.filter(v => v.role === 'hunter').length;
    const predPerk = lineage.creatureTrait === 'predator' ? 1.25 : 1.0;
    const dmg = Math.round((55 + hunters * 22 + sim.stats.combatRating * 4) * predPerk);
    target.rel = Math.max(-100, target.rel - 45);
    target.hp = Math.max(0, target.hp - dmg);
    sim.actionCooldown = 2.8;
    let hIdx = 0;
    for (const v of sim.villagers) {
      if (v.role === 'hunter') {
        v.dest = moveOnSphere(target.pos, Math.cos(hIdx * 1.5) * 0.035, Math.sin(hIdx * 1.5) * 0.035);
        v.fighting = true;
        hIdx++;
      }
    }
    sim.vfx.push({ kind: 'arc_bolt', from: { ...sim.homePos }, to: { ...target.pos }, color: 0xf43f5e, age: 0, life: 0.65 });
    sim.vfx.push({ kind: 'combat_burst', pos: { ...target.pos }, color: 0xf97316, age: 0, life: 0.75 });
    sim.events.push({ type: 'sfx', cue: 'attack' });
    if (target.hp === 0) {
      sim.food += 40;
      _settleTribe(sim, target, 'conquered', lineage, progress);
    }
  } else if (order === 'super' && sim.superCooldown <= 0) {
    sim.superCooldown = 18;
    if (lineage.creatureTrait === 'social') {
      for (const t of sim.tribes) {
        if (t.status === 'active') {
          t.rel = Math.min(100, t.rel + 45);
          sim.vfx.push({ kind: 'ally_firework', pos: { ...t.pos }, color: 0xfacc15, age: 0, life: 1.1 });
        }
        if (t.status === 'active' && t.rel >= 100) _settleTribe(sim, t, 'allied', lineage, progress);
      }
      sim.events.push({ type: 'toast', text: 'Starburst Fireworks dazzled every rival tribe!' });
    } else if (lineage.creatureTrait === 'predator') {
      target.hp = Math.max(0, target.hp - 140);
      sim.vfx.push({ kind: 'arc_bolt', from: { ...sim.homePos }, to: { ...target.pos }, color: 0xef4444, age: 0, life: 0.7 });
      if (target.hp === 0) _settleTribe(sim, target, 'conquered', lineage, progress);
      sim.events.push({ type: 'toast', text: `Feral Ambush struck ${target.name} (-140 HP)!` });
    } else {
      sim.food += 75;
      sim.vfx.push({ kind: 'ally_firework', pos: { ...sim.homePos }, color: 0x34d399, age: 0, life: 1.0 });
      sim.events.push({ type: 'toast', text: 'Pack Ingenuity harvested +75 Food!' });
    }
    sim.events.push({ type: 'sfx', cue: 'crystal' });
  }

  lineage.food = Math.round(sim.food);
  return true;
}

function _settleTribe(sim, tribe, outcome, lineage, progress) {
  tribe.status = outcome;
  if (outcome === 'allied') sim.alliedCount += 1;
  else sim.raidedCount += 1;
  sim.totemCount = Math.min(5, sim.alliedCount + sim.raidedCount);
  lineage.totemCount = sim.totemCount;
  lineage.runScore += 2_200;
  if (progress) progress.stats.tribesUnited += 1;

  sim.vfx.push({
    kind: 'ally_firework',
    pos: { ...tribe.pos },
    color: outcome === 'allied' ? 0x34d399 : 0x38bdf8,
    age: 0,
    life: 1.1,
  });
  sim.events.push({ type: 'sfx', cue: outcome === 'allied' ? 'ally' : 'hunt_win' });
  sim.events.push({
    type: 'toast',
    text: `${outcome === 'allied' ? 'Allied' : 'Conquered'} ${tribe.name}! Totem Pole (${sim.totemCount}/5)!`,
  });

  // Reset dispatched hunters/musicians back home after victory
  for (const v of sim.villagers) {
    if (v.role !== 'forager') v.dest = null;
  }

  const nextActive = sim.tribes.find(t => t.status === 'active');
  if (nextActive) {
    sim.selectedTribeId = nextActive.id;
  } else if (!sim.readyToAdvance) {
    sim.readyToAdvance = true;
    lineage.tribalTrait = evaluateTribalTrait(sim.alliedCount, sim.raidedCount);
    sim.cameraFocus = { ...sim.homePos };
    sim.events.push({ type: 'stage_ready', stage: 3, trait: lineage.tribalTrait });
  }
}

export function stepTribalSimulation(sim, inputOrDt, dtOrLineage, maybeLineage) {
  // Backward-compatible signature: supports both (sim, input, dt, lineage) and legacy (sim, dt, lineage)
  const hasInput = typeof inputOrDt === 'object' && inputOrDt !== null;
  const input = hasInput ? inputOrDt : {};
  const dt = hasInput ? dtOrLineage : inputOrDt;
  const lineage = hasInput ? maybeLineage : dtOrLineage;

  sim.actionCooldown = Math.max(0, sim.actionCooldown - dt);
  sim.superCooldown = Math.max(0, sim.superCooldown - dt);

  for (let i = sim.vfx.length - 1; i >= 0; i--) {
    sim.vfx[i].age += dt;
    if (sim.vfx[i].age >= sim.vfx[i].life) sim.vfx.splice(i, 1);
  }

  // Smooth Camera-Relative WASD / Thumbpad Globe Panning!
  const mx = input.moveX || 0;
  const mz = input.moveZ || 0;
  const panLen = Math.hypot(mx, mz);
  if (panLen > 0.04) {
    const focus = sim.cameraFocus || sim.homePos;
    const basis = tangentBasis(focus);
    const camFwd = input.camFwd ? projectTangent(input.camFwd, focus) : basis.north;
    const camRight = input.camRight ? projectTangent(input.camRight, focus) : basis.east;
    const dir = projectTangent(
      {
        x: camFwd.x * (-mz) + camRight.x * mx,
        y: camFwd.y * (-mz) + camRight.y * mx,
        z: camFwd.z * (-mz) + camRight.z * mx,
      },
      focus
    );
    sim.cameraFocus = stepAlongTangent(focus, dir, 0.48 * Math.min(1, panLen) * dt).pos;
  }

  // Automatic Forager & Livestock Food Economy
  const foragers = sim.villagers.filter(v => v.role === 'forager').length;
  const adaptMult = lineage.creatureTrait === 'adaptable' ? 1.25 : 1.0;
  const gatherRate = (1.6 + foragers * 1.45 + sim.livestock * 1.2 + sim.stats.tribalGather * 0.4) * adaptMult;
  sim.food = Math.min(9999, sim.food + gatherRate * dt);
  lineage.food = Math.round(sim.food);

  // Animate villagers commuting round-trip with true spherical tangent orientation & Raider Interception!
  sim.villagers.forEach((v, idx) => {
    let dest = v.dest;
    if (v.role === 'hunter' && sim.raiders && sim.raiders.length > 0) {
      // Hunters near home or idle automatically rush to intercept incoming raiding parties!
      let nearestRaider = null;
      let bestRd = 0.25;
      for (const rd of sim.raiders) {
        const dr = greatCircleDistance(v.pos, rd.pos);
        if (dr < bestRd) {
          bestRd = dr;
          nearestRaider = rd;
        }
      }
      if (nearestRaider) {
        dest = nearestRaider.pos;
        v.fighting = true;
      }
    }
    if (!dest) {
      if (v.role === 'forager') {
        const grove = sim.foodNodes[idx % sim.foodNodes.length].pos;
        dest = v.returningHome ? moveOnSphere(sim.homePos, 0.025, 0.02) : grove;
      } else {
        dest = moveOnSphere(sim.homePos, Math.cos(idx * 1.1) * 0.042, Math.sin(idx * 1.1) * 0.042);
      }
    }
    const d = greatCircleDistance(v.pos, dest);
    if (d > 0.022) {
      const toDest = projectTangent(
        { x: dest.x - v.pos.x, y: dest.y - v.pos.y, z: dest.z - v.pos.z },
        v.pos
      );
      v.fwd = turnTangentToward(v.fwd || toDest, toDest, v.pos, 9.5 * dt).fwd;
      const st = stepAlongTangent(v.pos, v.fwd, Math.min(d, 0.145 * dt));
      v.pos = st.pos;
      v.fwd = st.fwd;
      v.moving = true;
    } else {
      v.moving = false;
      if (v.role === 'forager') {
        if (v.dest) v.dest = null;
        v.returningHome = !v.returningHome;
      }
    }
  });

  // Animate Rival Tribe Villagers & Dispatch Hostile Raiding Parties!
  for (const t of sim.tribes) {
    if (t.members) {
      for (const m of t.members) {
        m.phase += dt * (t.status === 'allied' ? 0.85 : 0.48);
        const rad = t.status === 'conquered' ? 0.018 : 0.033;
        const mGoal = moveOnSphere(t.pos, Math.cos(m.phase) * rad, Math.sin(m.phase) * rad);
        if (greatCircleDistance(m.pos, mGoal) > 0.006) {
          const toM = projectTangent(
            { x: mGoal.x - m.pos.x, y: mGoal.y - m.pos.y, z: mGoal.z - m.pos.z },
            m.pos
          );
          m.fwd = turnTangentToward(m.fwd || toM, toM, m.pos, 5.5 * dt).fwd;
          const st = stepAlongTangent(m.pos, m.fwd, 0.035 * dt);
          m.pos = st.pos;
          m.fwd = st.fwd;
        }
      }
    }
    if (t.status === 'active' && t.rel <= -20 && !sim.readyToAdvance) {
      t.raidTimer -= dt;
      if (t.raidTimer <= 0) {
        t.raidTimer = 26 + t.id * 5;
        if ((sim.raiders || []).length < 3) {
          for (let rIdx = 0; rIdx < 2; rIdx++) {
            const rPos = moveOnSphere(t.pos, (rIdx - 0.5) * 0.024, 0.018);
            sim.raiders.push({
              id: `${t.id}_${Date.now()}_${rIdx}`,
              tribeId: t.id,
              tribeName: t.name,
              species: t.species,
              pos: rPos,
              fwd: tangentBasis(rPos).north,
              hp: 75,
              maxHp: 75,
              sparkTimer: 0,
            });
          }
          sim.events.push({ type: 'sfx', cue: 'attack' });
          sim.events.push({
            type: 'toast',
            text: `⚔️ ${t.name} launched a raiding warband toward your village! Rally Hunters!`,
          });
        }
      }
    }
  }

  // Step Incoming Raiders, Hunter Interception Skirmishes & Village Hearth Defense!
  let hutUnderAttack = false;
  if (sim.raiders && sim.raiders.length > 0) {
    const hunterDps = 26 + sim.stats.combatRating * 2.6;
    for (let i = sim.raiders.length - 1; i >= 0; i--) {
      const rd = sim.raiders[i];
      rd.sparkTimer = Math.max(0, (rd.sparkTimer || 0) - dt);
      const dHome = greatCircleDistance(rd.pos, sim.homePos);
      if (dHome > 0.044) {
        const toHome = projectTangent(
          { x: sim.homePos.x - rd.pos.x, y: sim.homePos.y - rd.pos.y, z: sim.homePos.z - rd.pos.z },
          rd.pos
        );
        rd.fwd = turnTangentToward(rd.fwd || toHome, toHome, rd.pos, 7.0 * dt).fwd;
        const st = stepAlongTangent(rd.pos, rd.fwd, 0.095 * dt);
        rd.pos = st.pos;
        rd.fwd = st.fwd;
      } else {
        hutUnderAttack = true;
        sim.villageHp = Math.max(0, (sim.villageHp ?? 300) - 18 * dt);
        sim.food = Math.max(0, sim.food - 1.8 * dt);
        rd.hp -= 14 * dt; // Totem & hearth defenders fight back!
        if (rd.sparkTimer <= 0) {
          rd.sparkTimer = 0.7;
          sim.vfx.push({ kind: 'combat_burst', pos: { ...sim.homePos }, color: 0xef4444, age: 0, life: 0.45 });
        }
      }

      // Check engaging player Hunters within melee reach
      for (const v of sim.villagers) {
        if (v.role === 'hunter' && greatCircleDistance(v.pos, rd.pos) < 0.068) {
          rd.hp -= hunterDps * dt;
          if (rd.sparkTimer <= 0) {
            rd.sparkTimer = 0.55;
            sim.vfx.push({ kind: 'arc_bolt', from: { ...v.pos }, to: { ...rd.pos }, color: 0xf97316, age: 0, life: 0.35 });
          }
        }
      }

      if (rd.hp <= 0) {
        sim.food = Math.min(9999, sim.food + 12);
        lineage.runScore += 350;
        sim.vfx.push({ kind: 'ally_firework', pos: { ...rd.pos }, color: 0xf97316, age: 0, life: 0.65 });
        sim.events.push({ type: 'sfx', cue: 'hunt_win' });
        sim.raiders.splice(i, 1);
      }
    }

    if ((sim.villageHp ?? 300) <= 0) {
      const stolen = Math.min(Math.round(sim.food), 35);
      sim.food = Math.max(0, sim.food - stolen);
      sim.villageHp = 220;
      sim.raiders.length = 0;
      sim.events.push({ type: 'sfx', cue: 'hurt' });
      sim.events.push({
        type: 'toast',
        text: `🔥 Raiders plundered ${stolen} Food before your tribe drove them back!`,
      });
    }
  }
  if (!hutUnderAttack && (sim.villageHp ?? 300) < (sim.maxVillageHp || 300)) {
    sim.villageHp = Math.min(sim.maxVillageHp || 300, (sim.villageHp ?? 300) + 7 * dt);
  }

  // Animate Wild & Domesticated Beasts grazing naturally
  if (sim.beasts) {
    sim.beasts.forEach((b, idx) => {
      b.phase += dt * 0.45;
      const anchor = b.tamed
        ? moveOnSphere(sim.homePos, 0.052, -0.042)
        : moveOnSphere(sim.homePos, Math.cos(idx * 1.6) * 0.14, Math.sin(idx * 1.6) * 0.14);
      const goal = moveOnSphere(anchor, Math.cos(b.phase) * 0.022, Math.sin(b.phase) * 0.022);
      if (greatCircleDistance(b.pos, goal) > 0.008) {
        const toG = projectTangent({ x: goal.x - b.pos.x, y: goal.y - b.pos.y, z: goal.z - b.pos.z }, b.pos);
        b.fwd = turnTangentToward(b.fwd || toG, toG, b.pos, 5.0 * dt).fwd;
        const st = stepAlongTangent(b.pos, b.fwd, 0.04 * dt);
        b.pos = st.pos;
        b.fwd = st.fwd;
      }
    });
  }
}

export function finalizeTribalStage(sim, progress) {
  const lin = progress.lineage;
  lin.tribalTrait = evaluateTribalTrait(sim.alliedCount, sim.raidedCount);
  lin.stage = 4;
  lin.citiesOwned = 1;
  lin.money = Math.max(2_000, lin.money || 2_000);
  lin.rivals = [];
  lin.runScore += 10_000;
  progress.unlockedStage = Math.max(progress.unlockedStage, 4);
  progress.stats.erasCleared = Math.max(progress.stats.erasCleared, 3);
  return lin.tribalTrait;
}
