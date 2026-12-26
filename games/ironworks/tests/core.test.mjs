import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, validState, recordsFromState, mergeRecords, mergeAllTime } from '../progress.js';
import { TECHS, ITEMS, ENTITIES, RECIPES } from '../catalog.js';
import {
  BIOME, ORE_IRON, ORE_COPPER, ORE_COAL, ORE_STONE, ORE_OIL,
  DEATHWORLD_SEED_MIN, RIBBON_SEED_MIN, isDeathworldSeed, isRibbonSeed,
  tileIdx, stepPollution, addPollution, pollutionAt,
} from '../world.js';
import {
  FIXED_DT, ROCKET_PARTS_REQUIRED,
  createSession, exportState, stepSession,
  placeItem, placeGhost, slotModuleInEntity, unslotModuleFromEntity, toggleBoardVehicle,
  rotateEntityAt, deconstructEntity, undoLastBuild,
  queueHandCraft, cancelCraftAt, startResearch, triggerRocketLaunch, firePlayerWeapon,
  addInv, countInv, entityAt,
} from '../sim.js';
import { renderOfflineMix, TRACKS } from '../audio.js';

const NO_INPUT = { up: false, down: false, left: false, right: false, mine: false, pickup: false, fire: false, joyX: 0, joyY: 0, cursorTx: 80, cursorTy: 80, cursorWx: 80, cursorWy: 80 };

function stepSeconds(session, sec, input = NO_INPUT) {
  const ticks = Math.round(sec * 60);
  for (let i = 0; i < ticks; i++) stepSession(session, input, FIXED_DT);
}

test('procedural world guarantees starter ores, water, oil, and hives deterministically', () => {
  const s1 = createSession(emptyState('standard', 77712));
  const s2 = createSession(emptyState('standard', 77712));
  assert.deepEqual(Array.from(s1.world.biome.slice(0, 200)), Array.from(s2.world.biome.slice(0, 200)));

  let iron = 0, copper = 0, coal = 0, stone = 0, oil = 0, water = 0;
  for (let i = 0; i < s1.world.biome.length; i++) {
    if (s1.world.biome[i] === BIOME.WATER) water++;
    if (s1.world.oreType[i] === ORE_IRON) iron++;
    if (s1.world.oreType[i] === ORE_COPPER) copper++;
    if (s1.world.oreType[i] === ORE_COAL) coal++;
    if (s1.world.oreType[i] === ORE_STONE) stone++;
    if (s1.world.oreType[i] === ORE_OIL) oil++;
  }
  assert(iron >= 120, 'Plenty of Ferrite ore');
  assert(copper >= 120, 'Plenty of Cuprite ore');
  assert(coal >= 100, 'Plenty of Anthracite coal');
  assert(stone >= 80, 'Plenty of Limestone');
  assert(oil >= 6, 'Multiple Crude Oil seeps');
  assert(water >= 100, 'Lakes for Offshore Pumps');
  assert(s1.world.hives.length >= 6, 'Alien Spore Hives spawned outside safe zone');
  for (const h of s1.world.hives) {
    assert(Math.hypot(h.x - 80, h.y - 80) >= 30, 'Hives stay safely outside starter zone');
  }
});

test('dual-lane conveyor belts, underground tunnels, splitters, and inserters move items accurately', () => {
  const s = createSession(emptyState('peaceful', 42017));
  // Clear a clean flat building strip at (70..84, 74..78)
  for (let y = 73; y <= 79; y++) {
    for (let x = 68; x <= 86; x++) {
      s.world.biome[tileIdx(x, y)] = BIOME.STEPPE;
      const ex = entityAt(s, x, y);
      if (ex) deconstructEntity(s, ex);
    }
  }

  // Chest (70,75) -> Fast Inserter (71,75 dir E) -> Belt (72,75) -> UG In (73,75) -> UG Out (76,75) -> Splitter (77,75 dir E, 1x2 at 77,75..76) -> Belts (78,75) & (78,76) -> Inserters -> Output Chests
  const pole = placeItem(s, 'pole_steel', 74, 73, 0, true).entity;
  const solar = placeItem(s, 'solar_panel', 72, 70, 0, true).entity;
  assert(pole && solar);

  const srcChest = placeItem(s, 'chest_iron', 70, 75, 0, true).entity;
  addInv(srcChest.inv, 'iron_plate', 20);
  placeItem(s, 'ins_fast', 71, 75, 1, true);
  placeItem(s, 'belt_2', 72, 75, 1, true);
  const ugIn = placeItem(s, 'ug_belt_2', 73, 75, 1, true).entity;
  const ugOut = placeItem(s, 'ug_belt_2', 76, 75, 1, true).entity;
  assert.equal(ugIn.r, 'in');
  assert.equal(ugOut.r, 'out', 'Second underground belt automatically pairs as exit hood');

  placeItem(s, 'splitter_2', 77, 75, 1, true);
  placeItem(s, 'belt_2', 78, 75, 1, true);
  placeItem(s, 'belt_2', 78, 76, 1, true);
  placeItem(s, 'ins_fast', 79, 75, 1, true);
  placeItem(s, 'ins_fast', 79, 76, 1, true);
  const dstTop = placeItem(s, 'chest_iron', 80, 75, 0, true).entity;
  const dstBot = placeItem(s, 'chest_iron', 80, 76, 0, true).entity;

  // Ensure daytime for solar array
  s.dayTime = 0.3;
  stepSeconds(s, 8);

  const topGot = countInv(dstTop.inv, 'iron_plate');
  const botGot = countInv(dstBot.inv, 'iron_plate');
  assert(topGot >= 4 && botGot >= 4, `Splitter balanced plates across both outputs (top=${topGot}, bot=${botGot})`);
  assert(Math.abs(topGot - botGot) <= 2, 'Splitter maintains near-50/50 split');
});

test('steam power grid, smelting, fabrication, research labs, petrochem & rocket launch loop', () => {
  const s = createSession(emptyState('peaceful', 42017));
  // Clear an industrial test pad
  for (let y = 60; y <= 95; y++) {
    for (let x = 60; x <= 95; x++) {
      s.world.biome[tileIdx(x, y)] = BIOME.STEPPE;
      const ex = entityAt(s, x, y);
      if (ex) deconstructEntity(s, ex);
    }
  }
  // Place a small water edge at x=61, y=70
  s.world.biome[tileIdx(61, 70)] = BIOME.WATER;

  // 1. Offshore Pump -> Pipe -> Coal Boiler -> Steam Turbine + Steel Pylon
  const pump = placeItem(s, 'offshore_pump', 62, 70, 1, true).entity;
  placeItem(s, 'pipe_ent', 63, 70, 0, true);
  const boiler = placeItem(s, 'boiler', 64, 70, 1, true).entity;
  addInv(boiler.inv, 'coal', 80);
  const turbine = placeItem(s, 'steam_engine', 66, 70, 0, true).entity;
  placeItem(s, 'substation', 69, 70, 0, true);
  assert(pump && boiler && turbine);

  // 2. Electric Furnace smelting Iron Ore -> Iron Plates
  const furnace = placeItem(s, 'furnace_elec', 72, 69, 0, true).entity;
  addInv(furnace.inv, 'iron_ore', 10);

  // 3. Research Lab researching Automation I with Red Vials
  const lab = placeItem(s, 'lab', 72, 73, 0, true).entity;
  addInv(lab.inv, 'sci_red', 12);
  assert.equal(startResearch(s, 'automation_1'), true);

  // 4. Oil Derrick -> Pipe -> Refinery + Water -> Petro-Gas -> Chemical Plant -> Polymer Bar
  s.world.oreType[tileIdx(65, 80)] = ORE_OIL;
  s.world.oreAmount[tileIdx(65, 80)] = 200000;
  placeItem(s, 'substation', 68, 79, 0, true);
  const jack = placeItem(s, 'pumpjack', 64, 79, 1, true).entity;
  placeItem(s, 'pipe_ent', 67, 81, 0, true);
  const ref = placeItem(s, 'refinery', 68, 81, 1, true).entity;
  // Pipe water into refinery too
  s.world.biome[tileIdx(68, 86)] = BIOME.WATER;
  placeItem(s, 'offshore_pump', 68, 85, 0, true);
  placeItem(s, 'pipe_ent', 72, 82, 0, true);
  const chem = placeItem(s, 'chem_plant', 73, 81, 0, true).entity;
  chem.r = 'plastic_bar';
  addInv(chem.inv, 'coal', 20);
  assert(jack && ref && chem);

  // Run factory for 55 simulated seconds
  stepSeconds(s, 55);

  assert(s.powerSummary.capKw >= 800, `Steam turbine online (${s.powerSummary.capKw} kW)`);
  assert(countInv(furnace.outInv, 'iron_plate') >= 5, 'Electric furnace smelted iron plates');
  assert(s.unlocked.has('automation_1'), 'Research Lab completed Automation I');
  assert(countInv(chem.outInv, 'plastic_bar') >= 2, 'Petrochem chain synthesized Polymer Bars');

  // 5. Orbital Launch Silo full assembly & liftoff
  const silo = placeItem(s, 'silo', 78, 70, 0, true).entity;
  placeItem(s, 'substation', 76, 71, 0, true);
  addInv(silo.inv, 'low_density', ROCKET_PARTS_REQUIRED);
  addInv(silo.inv, 'rocket_fuel', ROCKET_PARTS_REQUIRED);
  addInv(silo.inv, 'rocket_control', ROCKET_PARTS_REQUIRED);
  addInv(silo.inv, 'satellite', 1);
  // Add extra steam turbine for silo's 1.2 MW load
  const b2 = placeItem(s, 'boiler', 64, 73, 1, true).entity;
  addInv(b2.inv, 'coal', 30);
  placeItem(s, 'pipe_ent', 63, 73, 0, true);
  placeItem(s, 'pipe_ent', 63, 71, 0, true);
  placeItem(s, 'pipe_ent', 63, 72, 0, true);
  placeItem(s, 'steam_engine', 66, 73, 0, true);

  stepSeconds(s, 75);
  assert.equal(s.stats.rockets, 1, 'Orbital Launch Silo assembled rocket, loaded beacon, and launched!');
});

test('recursive hand-crafting queue conserves raw ingredients and refunds cleanly on cancel', () => {
  const s = createSession(emptyState('standard', 42017));
  s.inv = { iron_plate: 10, copper_plate: 6 };
  // Crafting 1 Electric Inserter needs 1 Logic Circuit (1 iron + 3 cable [2 copper -> 4 cable, 1 leftover]), 1 Gear (2 iron), 1 Iron Plate = 4 Iron + 2 Copper
  assert.equal(queueHandCraft(s, 'ins_basic', 1), true);
  assert(s.craftQueue.length >= 3, 'Queued recursive intermediate sub-steps');
  stepSeconds(s, 8);
  assert.equal(s.craftQueue.length, 0);
  assert.equal(countInv(s.inv, 'ins_basic'), 1);
  assert.equal(countInv(s.inv, 'copper_cable'), 1, 'Leftover intermediate copper wire preserved cleanly');
  assert.equal(countInv(s.inv, 'iron_plate'), 6);
  assert.equal(countInv(s.inv, 'copper_plate'), 4);

  // Cancel refund check
  const beforeIron = countInv(s.inv, 'iron_plate');
  assert.equal(queueHandCraft(s, 'iron_gear', 1), true);
  assert.equal(countInv(s.inv, 'iron_plate'), beforeIron - 2);
  assert.equal(cancelCraftAt(s, 0), true);
  assert.equal(countInv(s.inv, 'iron_plate'), beforeIron);
});

test('save export round-trips through strict validator and preserves all-time bests monotonically', () => {
  const s = createSession(emptyState('railworld', 91823));
  placeItem(s, 'belt_1', 79, 80, 1, true);
  placeItem(s, 'furnace_stone', 76, 79, 0, true);
  s.stats.produced = 320;
  s.unlocked.add('automation_1');
  const snap = exportState(s);
  assert.equal(validState(snap), true, 'Exported factory state passes strict server contract');
  assert.equal(snap.mode, 'railworld');
  assert.equal(snap.entities.length >= 2, true);

  const restored = createSession(snap);
  assert.equal(restored.seed, 91823);
  assert.equal(restored.unlocked.has('automation_1'), true);
  assert.equal(restored.entities.length, snap.entities.length);

  // Monotonic mergeAllTime & mergeRecords
  const a = emptyState('standard', 1);
  a.records = { score: 9000, items: 1200, techs: 8, rockets: 0 };
  const b = emptyState('standard', 2);
  b.tick = 5000;
  b.records = { score: 4000, items: 3000, techs: 4, rockets: 1 };
  const merged = mergeRecords(a, b);
  assert.deepEqual(merged.records, { score: 9000, items: 3000, techs: 8, rockets: 1 });
  assert.deepEqual(mergeAllTime({ score: 500, rockets: 2 }, { score: 200, techs: 5 }), { score: 500, items: 0, techs: 5, rockets: 2 });
});

test('pollution diffuses across chunks and offline audio tracks synthesize cleanly without clipping', () => {
  const s = createSession(emptyState('standard', 42017));
  addPollution(s.world, 80, 80, 120);
  const pBefore = pollutionAt(s.world, 88, 80);
  stepPollution(s.world, 1);
  assert(pollutionAt(s.world, 88, 80) > pBefore, 'Pollution spreads into neighboring chunks');

  for (const track of TRACKS) {
    const mix = renderOfflineMix(track, 1.5, 8000);
    assert(mix.rms > 0.04, `${track} track is audible (rms=${mix.rms})`);
    assert(mix.peak > 0.1 && mix.peak < 0.99, `${track} track stays cleanly below clipping (peak=${mix.peak})`);
    assert(mix.samples.every(v => Number.isFinite(v)), `${track} track has zero NaNs`);
  }
});

test('camera-relative movement, independent 360° shooting aim vs leg stride, and furnace/fabricator rotation', () => {
  const s = createSession(emptyState('standard', 42017));
  // Clear immediate tiles around (80,80) so movement is unobstructed
  for (let y = 76; y <= 84; y++) {
    for (let x = 76; x <= 84; x++) {
      const idx = tileIdx(x, y);
      s.world.biome[idx] = BIOME.STEPPE;
      s.world.propType[idx] = 0;
      const ex = entityAt(s, x, y);
      if (ex && ex.t !== 'wreck_pod') deconstructEntity(s, ex);
    }
  }
  const startX = s.player.x;
  // When camera is orbited +90° (camYaw = PI/2, looking West), pressing W (up=true) moves Engineer West (-X)!
  stepSeconds(s, 0.25, { ...NO_INPUT, up: true, camYaw: Math.PI / 2 });
  assert(s.player.x < startX - 0.5, 'Pressing W at 90° camera orbit moves West (screen-up)');
  assert(s.player.moveBlend > 0.8, 'moveBlend ramps up smoothly during stride');

  // Stride West (camYaw = 0, left = true) while firing South-East at (88, 86)!
  addInv(s.inv, 'ammo_std', 10);
  stepSeconds(s, 0.15, { ...NO_INPUT, left: true, fire: true, cursorWx: 88, cursorWy: 86 });
  const wantMoveYaw = -Math.PI / 2;
  const wantAimYaw = Math.atan2(88 - s.player.x, 86 - s.player.y);
  assert(Math.abs(s.player.moveYaw - wantMoveYaw) < 0.05, 'Lower-body moveYaw stays aligned to West travel vector');
  assert(Math.abs(s.player.aimYaw - wantAimYaw) < 0.08, 'Upper-body aimYaw locks onto exact South-East shot target');
  assert(s.projectiles.length >= 1, 'Weapon spawned tracer projectile from 3D barrel tip');

  // Stop walking -> moveBlend decays cleanly to 0
  stepSeconds(s, 0.2, NO_INPUT);
  assert.equal(s.player.moveBlend, 0, 'moveBlend decays cleanly to 0 when stopping');

  // Furnaces and Fabricators are rotatable in all 4 directions
  const fur = placeItem(s, 'furnace_stone', 76, 76, 0, true).entity;
  assert.equal(rotateEntityAt(s, 76, 76, false), true);
  assert.equal(fur.d, 1);
  const asm = placeItem(s, 'asm_1', 76, 79, 0, true).entity;
  assert.equal(rotateEntityAt(s, 76, 79, true), true);
  assert.equal(asm.d, 3);
});

test('autonomous quad-drones build blueprint ghosts, auto-repair walls, ferry logistics, and conserve cargo on export', () => {
  const s = createSession(emptyState('peaceful', 42017));
  s.dayTime = 0.32;
  s.player.x = 73.5;
  s.player.y = 85.5;
  for (let y = 72; y <= 88; y++) {
    for (let x = 72; x <= 88; x++) {
      const idx = tileIdx(x, y);
      s.world.biome[idx] = BIOME.STEPPE;
      s.world.propType[idx] = 0;
      const ex = entityAt(s, x, y);
      if (ex && ex.t !== 'wreck_pod') deconstructEntity(s, ex);
    }
  }

  // Solar + Substation + Roboport + Provider Chest + Requester Chest + Damaged Wall + Blueprint Ghost
  placeItem(s, 'solar_panel', 72, 72, 0, true);
  placeItem(s, 'solar_panel', 75, 72, 0, true);
  placeItem(s, 'substation', 78, 72, 0, true);
  const rp = placeItem(s, 'roboport', 78, 75, 0, true).entity;
  addInv(rp.inv, 'drone_bot', 4);
  addInv(s.inv, 'drone_bot', 2);
  addInv(s.inv, 'belt_2', 2);

  const prov = placeItem(s, 'chest_provider', 75, 77, 0, true).entity;
  addInv(prov.inv, 'green_circuit', 20);
  const req = placeItem(s, 'chest_requester', 83, 77, 0, true).entity;
  req.r = 'green_circuit';

  const wall = placeItem(s, 'wall', 76, 82, 0, true).entity;
  wall.hp = 60;

  assert.equal(placeGhost(s, 'belt_2', 82, 82, 1).ok, true);
  assert.equal(s.ghosts.length, 1);

  // Step briefly so a drone launches and carries belt_2 in-flight, verify exportState conserves it
  stepSeconds(s, 0.35);
  assert(s.drones.length >= 1, 'Quad-drones dispatched from Roboport / Exo-Hangar');
  const midSnap = exportState(s);
  assert.equal(validState(midSnap), true, 'Mid-flight drone state exports cleanly');
  const midSession = createSession(midSnap);
  assert.equal(countInv(midSession.inv, 'belt_2'), 2, 'In-flight drone cargo conserved in exported player inventory');

  // Complete ghost construction, wall repair, and provider->requester delivery
  stepSeconds(s, 8.0);
  assert.equal(s.ghosts.length, 0, 'Blueprint ghost finished by quad-drone');
  assert.equal(entityAt(s, 82, 82)?.t, 'belt_2', 'Real Express Belt placed at ghost coordinates');
  assert.equal(wall.hp, wall.maxHp, 'Damaged wall auto-repaired to 100% HP');
  assert(countInv(req.inv, 'green_circuit') >= 8, 'Provider -> Requester chest logistics delivered circuits');
});

test('overclock modules, transmission beacons, and smart in-place upgrades accelerate factory output', () => {
  const s = createSession(emptyState('peaceful', 42017));
  s.dayTime = 0.32;
  s.player.x = 73.5;
  s.player.y = 86.5;
  for (let y = 72; y <= 88; y++) {
    for (let x = 72; x <= 88; x++) {
      const idx = tileIdx(x, y);
      s.world.biome[idx] = BIOME.STEPPE;
      s.world.propType[idx] = 0;
      const ex = entityAt(s, x, y);
      if (ex) deconstructEntity(s, ex);
    }
  }

  for (let x = 72; x <= 84; x += 3) {
    placeItem(s, 'solar_panel', x, 69, 0, true);
    placeItem(s, 'solar_panel', x, 72, 0, true);
  }
  placeItem(s, 'substation', 78, 75, 0, true);

  // Baseline unboosted Fabricator II vs Module+Beacon boosted Fabricator II
  const asmBase = placeItem(s, 'asm_2', 72, 78, 0, true).entity;
  asmBase.r = 'iron_gear';
  addInv(asmBase.inv, 'iron_plate', 80);

  const asmBoost = placeItem(s, 'asm_2', 82, 77, 0, true).entity;
  asmBoost.r = 'iron_gear';
  addInv(asmBoost.inv, 'iron_plate', 80);
  addInv(s.inv, 'mod_prod', 2);
  addInv(s.inv, 'mod_speed', 2);
  assert.equal(slotModuleInEntity(s, asmBoost, 'mod_prod').ok, true);
  assert.equal(slotModuleInEntity(s, asmBoost, 'mod_prod').ok, true);

  const beacon = placeItem(s, 'beacon', 82, 81, 0, true).entity;
  assert.equal(slotModuleInEntity(s, beacon, 'mod_speed').ok, true);
  assert.equal(slotModuleInEntity(s, beacon, 'mod_speed').ok, true);

  stepSeconds(s, 2.8);
  const baseOut = countInv(asmBase.outInv, 'iron_gear');
  const boostOut = countInv(asmBoost.outInv, 'iron_gear');
  assert(beacon.active, 'Transmission Beacon powered and active');
  assert.equal(asmBoost.modBonuses?.beaconed, true, 'Fabricator receives Beacon transmission aura');
  assert((asmBoost.modBonuses?.speed || 0) > 0.08, 'Beacon broadcast speed aura overrode prod speed penalty');
  assert(boostOut > baseOut, `Beacon + Prod boosted output (${boostOut}) exceeded baseline (${baseOut})`);
  assert((asmBoost.prodBonusProg || 0) > 0 || boostOut * 2 > 80 - countInv(asmBoost.inv, 'iron_plate'), 'Productivity modules accumulated or minted free bonus output');
  assert.equal(unslotModuleFromEntity(s, asmBoost, 'mod_prod'), true);

  // Smart in-place upgrade: belt_1 carrying iron_plate upgraded directly to belt_3
  const b1 = placeItem(s, 'belt_1', 76, 84, 1, true).entity;
  b1.lanes[0].push({ item: 'iron_plate', pos: 0.4 });
  addInv(s.inv, 'belt_3', 1);
  const upRes = placeItem(s, 'belt_3', 76, 84, 1, false);
  assert.equal(upRes.ok, true);
  assert.equal(entityAt(s, 76, 84)?.t, 'belt_3', 'Lower-tier belt upgraded in place to Turbo Belt');
  assert.equal(entityAt(s, 76, 84).lanes[0][0]?.item, 'iron_plate', 'In-place belt upgrade preserved lane item');
  assert.equal(countInv(s.inv, 'belt_1') >= 1, true, 'Old belt refunded into inventory');
});

test('flamethrower turret fire pools and long-range siege artillery destroy swarm enemies and distant spore hives', () => {
  const s = createSession(emptyState('standard', 42017));
  s.player.x = 73.5;
  s.player.y = 86.5;
  for (let y = 72; y <= 88; y++) {
    for (let x = 72; x <= 88; x++) {
      const idx = tileIdx(x, y);
      s.world.biome[idx] = BIOME.STEPPE;
      s.world.propType[idx] = 0;
      const ex = entityAt(s, x, y);
      if (ex && ex.t !== 'wreck_pod') deconstructEntity(s, ex);
    }
  }

  // Flamethrower Turret fed with Crude Oil
  const ft = placeItem(s, 'turret_flame', 75, 76, 1, true).entity;
  ft.fluid = 'crude_oil';
  ft.fluidAmt = 150;
  s.enemies.push({
    id: s.nextEntId++, kind: 'skitterer', tier: 2,
    x: 81.0, y: 77.0, hp: 90, maxHp: 90, speed: 0.2, dmg: 8, atkCd: 1, phase: 0, targetX: 75.5, targetY: 76.5,
  });

  // Siege Artillery targeting a Spore Hive 34 tiles away (beyond laser/gun turret range)
  s.world.hives = [{ x: 117, y: 79, hp: 220, maxHp: 450, spawnTimer: 99 }];
  const art = placeItem(s, 'turret_artillery', 83, 76, 1, true).entity;
  addInv(art.inv, 'artillery_shell', 6);

  stepSeconds(s, 6.5);
  assert(s.firePools.length >= 1 || s.stats.killed >= 1, 'Flamethrower ignited ground fire pools and burned skitterer');
  assert.equal(s.world.hives.length, 0, 'Siege Artillery bombarded and destroyed distant Spore Hive at 34-tile range');
});

test('drivable frontier vehicles, spider-mech terrain striding, and Ribbon/Deathworld scenario seeds validate cleanly', () => {
  // Verify Ribbon World & Deathworld deterministic seeds
  const sRibbon = createSession(emptyState('standard', RIBBON_SEED_MIN + 1234));
  assert.equal(isRibbonSeed(sRibbon.seed), true);
  assert.equal(sRibbon.world.biome[tileIdx(80, 40)], BIOME.WATER, 'Ribbon World carves ocean outside y=65..95');
  assert.notEqual(sRibbon.world.biome[tileIdx(80, 80)], BIOME.WATER, 'Ribbon World preserves playable central land strip');

  const sDeath = createSession(emptyState('standard', DEATHWORLD_SEED_MIN + 5678));
  assert.equal(isDeathworldSeed(sDeath.seed), true);
  assert(sDeath.world.hives.length >= 20, `Deathworld spawns dense Spore Hives (${sDeath.world.hives.length})`);

  // Deploy Spider-Walker Mech, board it, stride directly over stone walls, fire plasma, dismount, and validate save contract
  const s = createSession(emptyState('standard', 42017));
  for (let y = 74; y <= 86; y++) {
    for (let x = 74; x <= 90; x++) {
      const idx = tileIdx(x, y);
      s.world.biome[idx] = BIOME.STEPPE;
      s.world.propType[idx] = 0;
      const ex = entityAt(s, x, y);
      if (ex && ex.t !== 'wreck_pod') deconstructEntity(s, ex);
    }
  }
  for (let y = 76; y <= 84; y++) placeItem(s, 'wall', 83, y, 0, true);
  placeItem(s, 'spider_mech', 80, 80, 1, true);
  s.player.x = 80.5;
  s.player.y = 80.5;

  const boardRes = toggleBoardVehicle(s);
  assert.equal(boardRes.ok, true);
  assert.equal(s.player.vehicle, 'spider_mech', 'Engineer boarded Spider-Walker Mech');

  // Stride East straight across the wall barrier at x=83!
  stepSeconds(s, 0.75, { ...NO_INPUT, right: true, fire: true, camYaw: 0, cursorWx: 89, cursorWy: 80.5 });
  assert(s.player.x > 84.2, `Spider-Walker strode cleanly over wall line (x=${s.player.x.toFixed(2)})`);
  assert(s.projectiles.some(p => p.kind === 'plasma'), 'Spider-Walker fired shoulder plasma bolts');

  const exitRes = toggleBoardVehicle(s);
  assert.equal(exitRes.ok, true);
  assert.equal(s.player.vehicle, '', 'Engineer dismounted Spider-Walker Mech');
  assert(s.entities.some(e => e.t === 'spider_mech'), 'Parked Spider-Walker entity restored on dismount');

  // Place one of every new entity & item to confirm strict progress.js / Cloud Functions schema parity
  placeItem(s, 'rover', 76, 76, 0, true);
  placeItem(s, 'roboport', 76, 82, 0, true);
  placeItem(s, 'beacon', 85, 82, 0, true);
  placeItem(s, 'chest_provider', 85, 76, 0, true);
  placeItem(s, 'chest_requester', 86, 76, 0, true);
  placeItem(s, 'turret_flame', 85, 78, 1, true);
  placeItem(s, 'turret_artillery', 88, 82, 1, true);
  addInv(s.inv, 'drone_bot', 4);
  addInv(s.inv, 'mod_speed', 2);
  addInv(s.inv, 'mod_prod', 2);
  addInv(s.inv, 'mod_eff', 2);
  addInv(s.inv, 'artillery_shell', 5);

  const snap = exportState(s);
  assert.equal(validState(snap), true, 'Save snapshot with all 8 new entities and 13 new items passes strict schema validator');
});
