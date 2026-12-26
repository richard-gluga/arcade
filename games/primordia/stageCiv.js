// Primordia — Stage 4: Planetary Civilization RTS (Globe Camera Panning, True Tangent Fleet Vehicles & Siege/Festival VFX)

import { computeBlockStats, generateProceduralBlockDesign, speciesName } from './genetics.js';
import { evaluateCivTrait, deriveSpaceArchetype } from './consequences.js';
import {
  findLandSpots,
  greatCircleDistance,
  samplePlanetSurface,
  tangentBasis,
  projectTangent,
  stepAlongTangent,
  turnTangentToward,
} from './planet.js';

const NATION_COLORS = [0x22d3ee, 0xf97316, 0xa855f7, 0xfacc15, 0xf43f5e, 0x34d399, 0x38bdf8, 0xfb7185];

export function createCivSimulation(lineage) {
  const seed = lineage.seed || 104729;
  const spots = findLandSpots(seed, 18, 0.34, false, 404);
  const vehStats = computeBlockStats(lineage.species.vehicleBlocks);
  const cityStats = computeBlockStats(lineage.species.cityBlocks);

  const cities = [];
  for (let i = 0; i < 8; i++) {
    const saved = lineage.rivals?.find(r => r.id === i);
    const ownedByPlayer = i === 0 || saved?.status === 'conquered' || saved?.status === 'allied';
    const ethos = i % 3 === 0 ? 'military' : i % 3 === 1 ? 'economic' : 'cultural';
    cities.push({
      id: i,
      name:
        i === 0
          ? `${speciesName(lineage.species.prefix, lineage.species.suffix)} Prime`
          : `Citadel ${['Aurea', 'Vesper', 'Kora', 'Zephyr', 'Solis', 'Thala', 'Nyx'][i - 1]}`,
      owner: ownedByPlayer ? 1 : i + 1,
      ethos,
      color: NATION_COLORS[i % NATION_COLORS.length],
      pos: spots[i],
      houses: i === 0 ? 2 : 1,
      factories: i === 0 ? 2 : 1,
      entertainment: i === 0 ? 2 : 1,
      hp: 400,
      maxHp: 400,
      tradeProgress: 0,
      cultureProgress: 0,
      underSiegeTimer: 0,
      cityBlocks:
        i === 0 ? null : generateProceduralBlockDesign(seed + 900 + i * 73, 'building', ethos),
      vehicleBlocks:
        i === 0 ? null : generateProceduralBlockDesign(seed + 1400 + i * 89, 'vehicle', ethos),
    });
  }

  const geysers = [];
  for (let i = 0; i < 10; i++) {
    geysers.push({
      id: i,
      pos: spots[8 + i],
      owner: i < 2 ? 1 : (i % 7) + 2,
    });
  }

  const vehicles = [
    {
      id: 1,
      owner: 1,
      domain: 'land',
      onWater: false,
      pos: { ...spots[0] },
      fwd: tangentBasis(spots[0]).north,
      dest: { ...spots[8] },
      patrolA: { ...spots[0] },
      patrolB: { ...spots[8] },
      heading: 0,
      color: 0x22d3ee,
      blocks: null,
    },
    {
      id: 2,
      owner: 1,
      domain: 'air',
      onWater: false,
      pos: { ...spots[0] },
      fwd: tangentBasis(spots[0]).east,
      dest: { ...spots[9] },
      patrolA: { ...spots[0] },
      patrolB: { ...spots[9] },
      heading: 1.2,
      color: 0x22d3ee,
      blocks: null,
    },
  ];

  // Spawn 4 Rival Nation AI Fleet Vehicles patrolling their Spice Geysers & trade lanes!
  for (let r = 1; r <= 4; r++) {
    const rCity = cities[r];
    if (!rCity || rCity.owner === 1) continue;
    const rGeyser = geysers.find(g => g.owner === rCity.owner) || geysers[(r + 2) % geysers.length];
    vehicles.push({
      id: 100 + r,
      owner: rCity.owner,
      domain: r % 2 === 0 ? 'air' : 'land',
      onWater: false,
      pos: { ...rCity.pos },
      fwd: tangentBasis(rCity.pos).north,
      dest: { ...rGeyser.pos },
      patrolA: { ...rCity.pos },
      patrolB: { ...rGeyser.pos },
      heading: r * 0.8,
      color: rCity.color,
      blocks: rCity.vehicleBlocks,
    });
  }

  const ownedCount = cities.filter(c => c.owner === 1).length;

  return {
    stage: 4,
    seed,
    vehStats,
    cityStats,
    money: lineage.money || 2_000,
    citiesOwned: ownedCount,
    selectedCityId: cities.find(c => c.owner !== 1)?.id ?? 0,
    culturalCaptures: 0,
    economicCaptures: 0,
    militaryCaptures: 0,
    actionCooldown: 0,
    superCooldown: 0,
    rivalAiTimer: 15.0,
    readyToAdvance: ownedCount >= 8,
    cameraFocus: { ...spots[0] },
    cities,
    geysers,
    vehicles,
    vfx: [],
    events: [],
  };
}

export function refreshCivStats(sim, species) {
  sim.vehStats = computeBlockStats(species.vehicleBlocks);
  sim.cityStats = computeBlockStats(species.cityBlocks);
}

export function syncCivToLineage(sim, lineage) {
  lineage.citiesOwned = sim.citiesOwned;
  lineage.money = Math.round(sim.money);
  lineage.rivals = sim.cities.map(c => ({
    id: c.id,
    status: c.owner === 1 ? 'allied' : 'active',
    rel: c.owner === 1 ? 100 : 0,
    hp: Math.round(c.hp),
    x: Math.round(c.pos.x * 1000),
    y: Math.round(c.pos.y * 1000),
    z: Math.round(c.pos.z * 1000),
    spec: c.id,
  }));
}

export function buildCityStructure(sim, structureKind, lineage) {
  const playerCities = sim.cities.filter(c => c.owner === 1);
  if (!playerCities.length) return false;
  const cost = 450;
  if (sim.money < cost) {
    sim.events.push({ type: 'toast', text: `Need §${cost} Sporebucks to construct ${structureKind}!` });
    return false;
  }
  const target = sim.cities.find(c => c.id === sim.selectedCityId && c.owner === 1) || playerCities[0];
  sim.money -= cost;
  if (structureKind === 'factory') target.factories += 1;
  else if (structureKind === 'entertainment') target.entertainment += 1;
  else target.houses += 1;

  // Spawn an extra player fleet vehicle up to 10!
  const playerVehicles = sim.vehicles.filter(v => v.owner === 1);
  if (playerVehicles.length < 10) {
    const destGeyser = sim.geysers[playerVehicles.length % sim.geysers.length]?.pos || target.pos;
    sim.vehicles.push({
      id: sim.vehicles.length + 1,
      owner: 1,
      domain: playerVehicles.length % 2 === 0 ? 'air' : 'land',
      onWater: false,
      pos: { ...target.pos },
      fwd: tangentBasis(target.pos).north,
      dest: { ...destGeyser },
      patrolA: { ...target.pos },
      patrolB: { ...destGeyser },
      heading: 0,
      color: lineage.species.c0,
      blocks: null,
    });
  }
  sim.cameraFocus = { ...target.pos };
  sim.vfx.push({ kind: 'social_wave', pos: { ...target.pos }, color: 0x38bdf8, age: 0, life: 0.8 });
  lineage.money = Math.round(sim.money);
  lineage.runScore += 450;
  sim.events.push({ type: 'sfx', cue: 'build' });
  return true;
}

export function claimSpiceGeyser(sim, lineage) {
  const unclaimed = sim.geysers.find(g => g.owner !== 1);
  if (!unclaimed) {
    sim.events.push({ type: 'toast', text: 'Your derricks already control every Spice Geyser!' });
    return false;
  }
  if (sim.money < 300) {
    sim.events.push({ type: 'toast', text: 'Need §300 to dispatch a Spice Derrick convoy!' });
    return false;
  }
  sim.money -= 300;
  unclaimed.owner = 1;
  if (sim.vehicles[0]) {
    sim.vehicles[0].dest = { ...unclaimed.pos };
    sim.vehicles[0].patrolB = { ...unclaimed.pos };
  }
  sim.cameraFocus = { ...unclaimed.pos };
  sim.vfx.push({ kind: 'duet_arc', from: { ...sim.cities[0].pos }, to: { ...unclaimed.pos }, color: 0x22d3ee, age: 0, life: 0.8 });
  sim.vfx.push({ kind: 'ally_firework', pos: { ...unclaimed.pos }, color: 0x22d3ee, age: 0, life: 0.9 });
  lineage.runScore += 600;
  sim.events.push({ type: 'sfx', cue: 'crystal' });
  sim.events.push({ type: 'toast', text: 'Claimed Spice Geyser! §/sec refinery flow increased.' });
  return true;
}

export function commandCivFleetTo(sim, targetPos) {
  if (!targetPos) return false;
  sim.cameraFocus = { ...targetPos };
  const originCity = sim.cities.find(c => c.owner === 1) || sim.cities[0];
  let count = 0;
  for (const v of sim.vehicles) {
    if (v.owner === 1) {
      v.dest = { ...targetPos };
      v.patrolA = { ...originCity.pos };
      v.patrolB = { ...targetPos };
      count++;
    }
  }
  sim.vfx.push({ kind: 'dust_ring', pos: { ...targetPos }, color: 0x22d3ee, age: 0, life: 0.65 });
  if (count > 0) {
    sim.events.push({ type: 'toast', text: `🚀 Rallied ${count} Fleet Vehicles to target coordinates!` });
  }
  return true;
}

export function executeCivAction(sim, method, lineage, progress) {
  if (sim.actionCooldown > 0) return false;
  let target = sim.cities.find(c => c.id === sim.selectedCityId && c.owner !== 1);
  if (!target) target = sim.cities.find(t => t.owner !== 1);
  if (!target) return false;
  sim.selectedCityId = target.id;
  sim.cameraFocus = { ...target.pos };
  const originCity = sim.cities.find(c => c.owner === 1) || sim.cities[0];
  const playerVehCount = sim.vehicles.filter(v => v.owner === 1).length;

  // Route player vehicles visually toward target city
  for (const v of sim.vehicles) {
    if (v.owner === 1) {
      v.dest = { ...target.pos };
      v.patrolB = { ...target.pos };
    }
  }

  if (method === 'economic') {
    const cost = 650;
    if (sim.money < cost) {
      sim.events.push({ type: 'toast', text: `Need §${cost} to fund a Trade Merger caravan!` });
      return false;
    }
    sim.money -= cost;
    const indBonus = lineage.tribalTrait === 'industrious' ? 1.25 : 1.0;
    target.tradeProgress = Math.min(100, target.tradeProgress + Math.round((45 + playerVehCount * 6) * indBonus));
    sim.actionCooldown = 2.2;
    sim.vfx.push({ kind: 'duet_arc', from: { ...originCity.pos }, to: { ...target.pos }, color: 0xfacc15, age: 0, life: 0.85 });
    sim.vfx.push({ kind: 'social_wave', pos: { ...target.pos }, color: 0xfacc15, age: 0, life: 0.85 });
    sim.events.push({ type: 'sfx', cue: 'trade' });
    if (target.tradeProgress >= 100) {
      sim.economicCaptures += 1;
      _unifyCity(sim, target, 'Economic Merger', lineage, progress);
    } else {
      sim.events.push({ type: 'toast', text: `Trade caravan merged ${target.tradeProgress}% of ${target.name}!` });
    }
  } else if (method === 'cultural') {
    const cost = 500;
    if (sim.money < cost) {
      sim.events.push({ type: 'toast', text: `Need §${cost} to broadcast a Grand Festival!` });
      return false;
    }
    sim.money -= cost;
    const totalEnt = sim.cities.filter(c => c.owner === 1).reduce((s, c) => s + c.entertainment, 0);
    const friendBonus = lineage.tribalTrait === 'friendly' ? 1.25 : 1.0;
    const gain = Math.round((38 + totalEnt * 8 + sim.cityStats.charm * 0.25) * friendBonus);
    target.cultureProgress = Math.min(100, target.cultureProgress + gain);
    sim.actionCooldown = 2.2;
    sim.vfx.push({ kind: 'duet_arc', from: { ...originCity.pos }, to: { ...target.pos }, color: 0xf472b6, age: 0, life: 0.85 });
    sim.vfx.push({ kind: 'ally_firework', pos: { ...target.pos }, color: 0xf472b6, age: 0, life: 0.95 });
    sim.events.push({ type: 'sfx', cue: 'concert' });
    if (target.cultureProgress >= 100) {
      sim.culturalCaptures += 1;
      _unifyCity(sim, target, 'Cultural Awe', lineage, progress);
    } else {
      sim.events.push({ type: 'toast', text: `Festival broadcast inspired ${target.cultureProgress}% of ${target.name}!` });
    }
  } else if (method === 'military') {
    const cost = 400;
    if (sim.money < cost) {
      sim.events.push({ type: 'toast', text: `Need §${cost} to launch a Fleet Strike!` });
      return false;
    }
    sim.money -= cost;
    const aggBonus = lineage.tribalTrait === 'aggressive' ? 1.25 : 1.0;
    const dmg = Math.round((125 + playerVehCount * 22 + sim.vehStats.power * 1.4) * aggBonus);
    target.hp = Math.max(0, target.hp - dmg);
    sim.actionCooldown = 2.2;
    sim.vfx.push({ kind: 'arc_bolt', from: { ...originCity.pos }, to: { ...target.pos }, color: 0xf43f5e, age: 0, life: 0.7 });
    sim.vfx.push({ kind: 'combat_burst', pos: { ...target.pos }, color: 0xf97316, age: 0, life: 0.8 });
    sim.events.push({ type: 'sfx', cue: 'attack' });
    if (target.hp === 0) {
      sim.militaryCaptures += 1;
      _unifyCity(sim, target, 'Military Siege', lineage, progress);
    }
  } else if (method === 'super' && sim.superCooldown <= 0) {
    sim.superCooldown = 20;
    sim.money += 1_800;
    target.cultureProgress = Math.min(100, target.cultureProgress + 55);
    sim.vfx.push({ kind: 'ally_firework', pos: { ...target.pos }, color: 0xfacc15, age: 0, life: 1.2 });
    if (target.cultureProgress >= 100) {
      sim.culturalCaptures += 1;
      _unifyCity(sim, target, 'Planetary Wonder', lineage, progress);
    } else {
      sim.events.push({ type: 'toast', text: 'Global Spice Boom! +§1,800 & +55% Cultural Influence!' });
    }
    sim.events.push({ type: 'sfx', cue: 'crystal' });
  }

  lineage.money = Math.round(sim.money);
  return true;
}

function _unifyCity(sim, city, label, lineage, progress) {
  city.owner = 1;
  city.hp = city.maxHp;
  sim.citiesOwned = sim.cities.filter(c => c.owner === 1).length;
  lineage.citiesOwned = sim.citiesOwned;
  lineage.runScore += 3_000;
  if (progress) progress.stats.citiesUnified += 1;

  sim.vfx.push({ kind: 'ally_firework', pos: { ...city.pos }, color: 0x34d399, age: 0, life: 1.2 });
  sim.events.push({ type: 'sfx', cue: 'ally' });
  sim.events.push({
    type: 'toast',
    text: `${city.name} joined via ${label}! (${sim.citiesOwned}/8 Planetary Cities)`,
  });

  const nextRival = sim.cities.find(c => c.owner !== 1);
  if (nextRival) {
    sim.selectedCityId = nextRival.id;
  } else if (!sim.readyToAdvance) {
    sim.readyToAdvance = true;
    lineage.civTrait = evaluateCivTrait(sim.culturalCaptures, sim.economicCaptures, sim.militaryCaptures);
    lineage.archetype = deriveSpaceArchetype(lineage);
    sim.events.push({ type: 'stage_ready', stage: 4, trait: lineage.civTrait, archetype: lineage.archetype });
  }
}

export function stepCivSimulation(sim, inputOrDt, dtOrLineage, maybeLineage) {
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
    const focus = sim.cameraFocus || sim.cities[0].pos;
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
    sim.cameraFocus = stepAlongTangent(focus, dir, 0.56 * Math.min(1, panLen) * dt).pos;
  }

  // Spice Geyser + City Factory Economy
  const ownedGeysers = sim.geysers.filter(g => g.owner === 1).length;
  let factoryIncome = 0;
  for (const c of sim.cities) {
    if (c.owner !== 1) continue;
    const happyMult = c.entertainment >= c.factories ? 1.25 : 0.9;
    factoryIncome += (45 + c.factories * 32) * happyMult;
  }
  const indBonus = lineage.tribalTrait === 'industrious' ? 1.25 : 1.0;
  const incomePerSec = (ownedGeysers * 48 + factoryIncome) * indBonus;
  sim.money = Math.min(999_999_999, sim.money + incomePerSec * dt);
  lineage.money = Math.round(sim.money);

  // City Repair & Active Rival Nation Strategic AI (Spice Contests & Sieges)
  for (const c of sim.cities) {
    c.underSiegeTimer = Math.max(0, (c.underSiegeTimer || 0) - dt);
    if (c.underSiegeTimer <= 0 && c.hp < c.maxHp) {
      c.hp = Math.min(c.maxHp, c.hp + (8 + c.houses * 3) * dt);
    }
  }

  const rivalCities = sim.cities.filter(c => c.owner !== 1);
  if (rivalCities.length > 0 && !sim.readyToAdvance) {
    sim.rivalAiTimer = (sim.rivalAiTimer ?? 15) - dt;
    if (sim.rivalAiTimer <= 0) {
      sim.rivalAiTimer = 16.0;
      const actor = rivalCities[Math.floor((sim.money + rivalCities.length * 7) % rivalCities.length)];
      const playerGeysers = sim.geysers.filter(g => g.owner === 1);
      // 40% chance to contest a distant player Spice Geyser if player holds >= 4; otherwise siege/pressure nearest player city!
      if (playerGeysers.length >= 4 && ((Math.round(sim.money) & 1) === 0)) {
        const gTarget = playerGeysers[playerGeysers.length - 1];
        gTarget.owner = actor.owner;
        const rVeh = sim.vehicles.find(v => v.owner === actor.owner);
        if (rVeh) {
          rVeh.dest = { ...gTarget.pos };
          rVeh.patrolB = { ...gTarget.pos };
        }
        sim.vfx.push({ kind: 'duet_arc', from: { ...actor.pos }, to: { ...gTarget.pos }, color: actor.color, age: 0, life: 0.9 });
        sim.events.push({ type: 'toast', text: `⚠️ ${actor.name} seized one of your Spice Geysers!` });
      } else {
        const playerCities = sim.cities.filter(c => c.owner === 1);
        if (playerCities.length > 0) {
          let targetCity = playerCities[0];
          let bestD = 99;
          for (const pc of playerCities) {
            const d = greatCircleDistance(actor.pos, pc.pos);
            if (d < bestD) {
              bestD = d;
              targetCity = pc;
            }
          }
          const guardCount = sim.vehicles.filter(
            v => v.owner === 1 && greatCircleDistance(v.pos, targetCity.pos) < 0.16
          ).length;
          const siegeDmg = Math.max(30, 105 - guardCount * 22);
          targetCity.underSiegeTimer = 5.0;
          targetCity.hp = Math.max(0, targetCity.hp - siegeDmg);
          const rVeh = sim.vehicles.find(v => v.owner === actor.owner);
          if (rVeh) {
            rVeh.dest = { ...targetCity.pos };
            rVeh.patrolB = { ...targetCity.pos };
          }
          sim.vfx.push({ kind: 'arc_bolt', from: { ...actor.pos }, to: { ...targetCity.pos }, color: actor.color, age: 0, life: 0.8 });
          sim.vfx.push({ kind: 'combat_burst', pos: { ...targetCity.pos }, color: 0xef4444, age: 0, life: 0.75 });
          sim.events.push({ type: 'sfx', cue: 'hurt' });

          if (targetCity.hp <= 0) {
            if (targetCity.id !== 0 && playerCities.length > 1) {
              targetCity.owner = actor.owner;
              targetCity.hp = 260;
              targetCity.tradeProgress = 0;
              targetCity.cultureProgress = 0;
              sim.citiesOwned = sim.cities.filter(c => c.owner === 1).length;
              lineage.citiesOwned = sim.citiesOwned;
              sim.events.push({
                type: 'toast',
                text: `🔥 ${actor.name} recaptured ${targetCity.name}! (${sim.citiesOwned}/8 Cities)`,
              });
            } else {
              const tribute = Math.min(Math.round(sim.money), 350);
              sim.money = Math.max(0, sim.money - tribute);
              targetCity.hp = 280;
              sim.events.push({
                type: 'toast',
                text: `🛡️ Capital repelled ${actor.name} siege (-§${tribute} emergency defense)!`,
              });
            }
          } else {
            sim.events.push({
              type: 'toast',
              text: `⚔️ ${actor.name} bombarded ${targetCity.name} (${Math.round(targetCity.hp)}/${targetCity.maxHp} HP)!`,
            });
          }
        }
      }
    }
  }

  // Move Fleet Vehicles smoothly along great-circle patrol routes with Amphibious Hydrofoil Water Mode!
  for (const v of sim.vehicles) {
    if (!v.dest) continue;
    const d = greatCircleDistance(v.pos, v.dest);
    if (d > 0.028) {
      const toDest = projectTangent(
        { x: v.dest.x - v.pos.x, y: v.dest.y - v.pos.y, z: v.dest.z - v.pos.z },
        v.pos
      );
      v.fwd = turnTangentToward(v.fwd || toDest, toDest, v.pos, 7.5 * dt).fwd;
      const spd = (v.domain === 'air' ? 0.24 : 0.165) * dt;
      const st = stepAlongTangent(v.pos, v.fwd, Math.min(d, spd));
      v.pos = st.pos;
      v.fwd = st.fwd;
    } else if (v.patrolA && v.patrolB) {
      // Bounce back and forth along active trade/patrol corridor!
      const atB = greatCircleDistance(v.pos, v.patrolB) < 0.04;
      v.dest = atB ? { ...v.patrolA } : { ...v.patrolB };
    }
    if (v.domain !== 'air') {
      const surf = samplePlanetSurface(v.pos.x, v.pos.y, v.pos.z, {
        seed: sim.seed,
        tScore: 3,
        temp: 0,
        atmo: 50,
      });
      v.onWater = !!surf.isOcean;
    } else {
      v.onWater = false;
    }
  }
}

export function finalizeCivStage(sim, progress) {
  const lin = progress.lineage;
  lin.civTrait = evaluateCivTrait(sim.culturalCaptures, sim.economicCaptures, sim.militaryCaptures);
  lin.archetype = deriveSpaceArchetype(lin);
  lin.stage = 5;
  lin.driveRank = Math.max(1, lin.driveRank || 1);
  lin.money = Math.max(5_000, Math.round(sim.money));
  lin.energy = 1_000;
  lin.hull = 1_000;
  lin.starIdx = 0;
  lin.planetIdx = 0;
  lin.runScore += 15_000;

  progress.unlockedStage = 5;
  progress.stats.erasCleared = Math.max(progress.stats.erasCleared, 4);
  return lin.archetype;
}
