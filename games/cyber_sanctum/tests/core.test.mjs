import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLASSES, SLOTS,
  emptyState, emptyHero, validState, normalizeState, validItem, canReplace,
  mergeAllTime, mergeRecords,
} from '../progress.js';
import {
  SKILL_TREES, allNodesForClass, effectiveSkillSpec, effectiveUltimateSpec,
} from '../skills.js';
import {
  CLASS_DEFS, RARITIES, rollItem, itemPower, itemName,
  computeHeroStats, xpForNextLevel, reforgeCost,
} from '../catalog.js';
import {
  mulberry32, generateDungeon, monsterScaleForFloor, isWalkable,
  findTilePath, moveWithCornerSlide,
} from '../world.js';
import {
  createSession, enterDungeonFloor, returnToTown, restAtSanctum,
  buyPotion, buyBlessing, buyShopItem, buyAndEquipShopItem, equipBagItem, equipAllUpgrades, unequipSlot,
  sellBagItem, sellAllLowRarity, reforgeEquipped, allocateAttribute,
  allocateHeroSkill, respecHeroSkills, castUltimateSkill,
  usePotion, performPrimaryAttack, performEvade, castClassSkill, triggerContextAction, bossAliveOnFloor,
  cycleFocusTarget, findNearestInteractable,
  refreshArmoryStock, stepWorld, applyKnockback,
} from '../core.js';
import { renderOfflineMixSample, TRACKS } from '../audio.js';
import {
  ALL_ABILITIES, DEFAULT_BAR_LOADOUT, BINDABLE_ACTIONS, DEFAULT_KEYBINDS, CONTROL_PRESETS,
  formatActionCombo, formatPromptGlyph, matchesAction, assignKeybind, applyControlPreset,
  getClassBarLoadout, assignBarSlot, swapBarSlots, getClassRmbAbility, setClassRmbAbility,
  resetClassBarLoadout, normalizeControlPrefs,
} from '../controls.js';

test('save validator enforces exact keys, bounds, invariants, and 5-hero max payload size', () => {
  const state = emptyState();
  assert.equal(validState(state), true);
  assert.equal(canReplace(null, state), true);

  // Reject extra keys, wrong version, invalid class, invalid legendary on non-legendary rarity
  const extra = structuredClone(state);
  extra.secret = 1;
  assert.equal(validState(extra), false);

  const badVer = structuredClone(state);
  badVer.version = 99;
  assert.equal(validState(badVer), false);

  // Backward-compatible v1 -> v2 migration & canReplace monotonic version guard
  const v1State = structuredClone(state);
  v1State.version = 1;
  for (const c of CLASSES) delete v1State.heroes[c].skillTree;
  v1State.heroes.ronin.level = 5;
  v1State.heroes.ronin.deepest = 10;
  assert.equal(validState(v1State), true, 'Legacy v1 save validates');
  assert.equal(canReplace(v1State, state), true, 'v2 save can replace v1 save');
  assert.equal(canReplace(state, v1State), false, 'v1 save cannot overwrite v2 save');
  const upgraded = normalizeState(v1State);
  assert.equal(upgraded.version, 2);
  assert.equal(validState(upgraded), true);
  assert.equal(upgraded.heroes.ronin.skillTree.points, 2 + 4 + 2, 'Migrated hero receives level + milestone Mastery Points');

  // Prerequisite invariants enforced by validState
  const badMorph = structuredClone(state);
  badMorph.heroes.technomancer.skillTree.s0Branch = 1; // Morph without Core rank
  assert.equal(validState(badMorph), false);

  const badClass = structuredClone(state);
  badClass.activeClass = 'wizard';
  assert.equal(validState(badClass), false);

  const badLeg = structuredClone(state);
  badLeg.heroes.technomancer.equipped.weapon.legendary = 3; // rarity 0 cannot have legendary
  assert.equal(validState(badLeg), false);

  const badZone = structuredClone(state);
  badZone.heroes.ronin.zone = 'town';
  badZone.heroes.ronin.floor = 3;
  assert.equal(validState(badZone), false);

  // Populate all 5 heroes with 6 equipped Mythic items, 16 bag items, and 8 shop items
  const rng = mulberry32(777);
  const full = emptyState();
  let uid = 10;
  for (const c of CLASSES) {
    const h = full.heroes[c];
    h.level = 250;
    h.creds = 9_999_999;
    h.deepest = 500;
    h.maxWaypoint = 499;
    for (const slot of SLOTS) {
      const item = rollItem(rng, 500, { magicFind: 200, sourceRank: 3, classId: c, uid: uid++, forceRarity: 5 });
      item.slot = slot;
      h.equipped[slot] = item;
    }
    for (let i = 0; i < 16; i++) {
      h.bag.push(rollItem(rng, 500, { magicFind: 200, sourceRank: 3, classId: c, uid: uid++, forceRarity: 5 }));
    }
    for (let i = 0; i < 8; i++) {
      h.shop.push(rollItem(rng, 500, { magicFind: 100, sourceRank: 2, classId: c, uid: uid++, forceRarity: 4 }));
    }
    h.nextUid = uid;
  }
  full.records = { renown: 12_345_678, depth: 500, slain: 42_000 };
  assert.equal(validState(full), true);
  const bytes = Buffer.byteLength(JSON.stringify(full));
  assert(bytes < 65536, `Full 150-item save (${bytes} B) fits comfortably inside registered 128 KiB limit`);

  // Monotonic mergeAllTime associativity, commutativity, idempotency
  const rA = { renown: 500, depth: 4, slain: 80 };
  const rB = { renown: 1200, depth: 2, slain: 150 };
  const rC = { renown: 900, depth: 9, slain: 40 };
  assert.deepEqual(mergeAllTime(rA, rA), rA);
  assert.deepEqual(mergeAllTime(rA, rB), mergeAllTime(rB, rA));
  assert.deepEqual(mergeAllTime(mergeAllTime(rA, rB), rC), mergeAllTime(rA, mergeAllTime(rB, mergeAllTime(rC, rC))));

  const s1 = emptyState();
  s1.records = rB;
  s1.heroes.technomancer.creds = 500;
  const s2 = emptyState();
  s2.records = rC;
  s2.heroes.technomancer.creds = 120;
  const merged = mergeRecords(s2, s1);
  assert.equal(merged.heroes.technomancer.creds, 120, 'chosen hero wallet is not max-merged across conflicts');
  assert.deepEqual(merged.records, { renown: 1200, depth: 9, slain: 150 });
});

test('Sanctum Town hub connects healer, armory, stash, waypoint and East causeway dungeon entrance', () => {
  const state = emptyState();
  const session = createSession(state);
  assert.equal(session.world.zone, 'town');
  assert.equal(session.world.floor, 0);

  const kinds = new Set(session.world.stations.map(s => s.kind));
  for (const required of ['healer', 'armory', 'stash', 'waypoint', 'dungeon-gate']) {
    assert(kinds.has(required), `Town has ${required} station`);
  }
  assert(isWalkable(session.world, session.player.x, session.player.y));

  // Walk straight East from Sanctum Plaza down the causeway directly into the Abyssal Breach
  const gate = session.world.stations.find(s => s.kind === 'dungeon-gate');
  assert(gate.x > session.player.x, 'Abyssal Breach lies East down the Sanctum Causeway');

  let entered = false;
  for (let tick = 0; tick < 120 && !entered; tick++) {
    const events = stepWorld(session, { walkTo: { x: gate.x, y: gate.y }, attack: false }, 0.05);
    if (events.includes('enter-dungeon')) entered = true;
  }
  assert(entered, 'Walking East from Plaza onto the Abyssal Breach seamlessly enters Floor 1');
  assert.equal(session.world.zone, 'dungeon');
  assert.equal(session.world.floor, 1);
  assert.equal(state.heroes.technomancer.deepest, 1);
});

test('infinite procedural dungeons scale difficulty, bosses, XP rewards, and loot quality deeper down', () => {
  const floors = [1, 5, 15, 45, 150];
  const scales = floors.map(monsterScaleForFloor);
  for (let i = 1; i < scales.length; i++) {
    assert(scales[i].hp > scales[i - 1].hp, `Floor ${floors[i]} monster HP > Floor ${floors[i - 1]}`);
    assert(scales[i].dmg > scales[i - 1].dmg, `Floor ${floors[i]} monster damage > Floor ${floors[i - 1]}`);
    assert(scales[i].xp > scales[i - 1].xp, `Floor ${floors[i]} XP reward > Floor ${floors[i - 1]}`);
    assert(scales[i].creds > scales[i - 1].creds, `Floor ${floors[i]} credit drop > Floor ${floors[i - 1]}`);
  }

  for (const floor of [1, 5, 10, 22, 75]) {
    const d = generateDungeon(floor, 4242 + floor * 131);
    assert.equal(d.zone, 'dungeon');
    assert.equal(d.floor, floor);
    assert(d.rooms.length >= 4, `Floor ${floor} generated multiple rooms`);
    assert(d.monsters.length >= 5, `Floor ${floor} spawned monster packs`);
    assert(d.stations.some(s => s.kind === 'stairs-up'));
    assert(d.stations.some(s => s.kind === 'stairs-down'));
    assert(isWalkable(d, d.spawn.x, d.spawn.y));
    if (floor % 5 === 0) {
      assert(d.monsters.some(m => m.rank === 3), `Floor ${floor} spawns an Abyssal Floor Boss`);
    }
  }

  // Verify loot item power & rarity distribution scale strongly with floor depth
  const avgPowerAt = floor => {
    const rng = mulberry32(9001);
    let totalPower = 0;
    let highTier = 0;
    for (let i = 0; i < 80; i++) {
      const it = rollItem(rng, floor, { magicFind: floor * 2, sourceRank: 1, classId: 'ronin', uid: i + 1 });
      assert(validItem(it), `Rolled item on floor ${floor} validates`);
      assert(itemName(it).length > 3);
      totalPower += itemPower(it, 'ronin');
      if (it.rarity >= 2) highTier++;
    }
    return { avgPower: totalPower / 80, highTier };
  };
  const f1 = avgPowerAt(1);
  const f20 = avgPowerAt(20);
  const f80 = avgPowerAt(80);
  assert(f20.avgPower > f1.avgPower * 2.2, 'Floor 20 loot is substantially stronger than Floor 1 loot');
  assert(f80.avgPower > f20.avgPower * 2.5, 'Floor 80 loot is substantially stronger than Floor 20 loot');
  assert(f80.highTier > f1.highTier, 'Deeper floors roll Rare/Epic/Legendary/Mythic gear more frequently');
  assert.equal(RARITIES.length, 6);
});

test('all five cyberpunk-arcane classes have distinct stats, primary attacks, passives, and 3 active skills', () => {
  assert.equal(CLASSES.length, 5);
  const baseHero = emptyHero('technomancer');
  const techStats = computeHeroStats(baseHero, 'technomancer');
  const roninStats = computeHeroStats(emptyHero('ronin'), 'ronin');
  const paladinStats = computeHeroStats(emptyHero('paladin'), 'paladin');
  const hexStats = computeHeroStats(emptyHero('hexslinger'), 'hexslinger');

  assert(techStats.cdr > roninStats.cdr, 'Technomancer starter relic/kit grants cooldown haste');
  assert(roninStats.crit > paladinStats.crit && roninStats.speed > paladinStats.speed, 'Chrome Ronin passive grants crit & speed');
  assert(paladinStats.maxHp > techStats.maxHp && paladinStats.def > techStats.def, 'Aegis Paladin has heavier armor & HP');
  assert(hexStats.find > techStats.find, 'Hex-Slinger passive grants extra loot rarity find');

  for (const classId of CLASSES) {
    const def = CLASS_DEFS[classId];
    assert.equal(def.skills.length, 3, `${classId} defines 3 active skills`);

    const state = emptyState();
    state.activeClass = classId;
    state.heroes[classId].creds = 1000;
    const session = createSession(state);
    enterDungeonFloor(session, 1);

    // Place a durable test monster directly ahead of the operative
    const target = session.world.monsters[0];
    target.x = session.player.x + 1.8;
    target.y = session.player.y;
    target.hp = 500;
    target.maxHp = 500;
    target.shield = 0;
    session.player.aimX = target.x;
    session.player.aimY = target.y;

    // Necro-Rigger automatically maintains an autonomous Wraith-Drone
    stepWorld(session, { moveX: 0, moveY: 0, attack: false }, 0.1);
    if (classId === 'necrorigger') {
      assert(session.drones.length >= 1, 'Necro-Rigger passive summons autonomous Wraith-Drone');
    }

    const evs = [];
    assert.equal(performPrimaryAttack(session, evs), true, `${classId} primary attack fires`);

    for (let s = 0; s < 3; s++) {
      session.player.flux = session.stats.maxFlux;
      session.player.cooldowns[s] = 0;
      const cast = castClassSkill(session, s, evs);
      assert.equal(cast, true, `${classId} skill ${s} (${def.skills[s].name}) activates`);
      assert(session.player.cooldowns[s] > 0, `${classId} skill ${s} enters cooldown`);
    }

    // Advance combat simulation and confirm damage lands cleanly
    for (let i = 0; i < 15; i++) {
      stepWorld(session, { moveX: 0, moveY: 0, attack: false }, 0.05);
    }
    assert(target.hp < 500 || session.player.ward > 0 || session.drones.length > 1, `${classId} combat kit affects battlefield`);
    assert.equal(validState(state), true, `${classId} state remains valid after dungeon combat`);
  }
});

test('town rest, armory buy/equip/reforge/salvage, potions, blessings, attributes, and boss unsealing work end-to-end', () => {
  const state = emptyState();
  const hero = state.heroes.technomancer;
  hero.creds = 2500;
  hero.points = 3;
  const session = createSession(state);

  // Attribute allocation
  assert.equal(allocateAttribute(session, 'syn'), true);
  assert.equal(hero.attrs.syn, 1);
  assert.equal(hero.points, 2);

  // Armory stock, purchase, equip, reforge, salvage
  refreshArmoryStock(state, 'technomancer', false);
  assert.equal(hero.shop.length, 6);
  const boughtSlot = hero.shop[0].slot;
  assert.equal(buyShopItem(session, 0), true);
  assert.equal(hero.bag.length, 1);
  assert.equal(equipBagItem(session, 0), true);
  assert(hero.equipped[boughtSlot] !== null);

  const beforeUpgrade = hero.equipped.weapon.upgrade;
  assert(reforgeCost(hero.equipped.weapon) > 0);
  assert.equal(reforgeEquipped(session, 'weapon'), true);
  assert.equal(hero.equipped.weapon.upgrade, beforeUpgrade + 1);

  // Unequip & sell
  if (hero.bag.length === 0) {
    assert.equal(unequipSlot(session, boughtSlot), true);
    const earned = sellBagItem(session, 0);
    assert(earned > 0);
  } else {
    const res = sellAllLowRarity(session, 5);
    assert(res.count >= 1 && res.earned > 0);
  }

  // Potions, blessings & rest at Bio-Sanctum
  session.player.hp = 20;
  session.player.flux = 5;
  assert.equal(usePotion(session, 'hp'), true);
  assert(session.player.hp > 20);
  assert.equal(buyPotion(session, 'hp'), true);
  assert.equal(buyBlessing(session, 1), true);
  assert.equal(hero.blessing, 1);

  session.player.hp = 10;
  restAtSanctum(session);
  assert.equal(session.player.hp, session.stats.maxHp);
  assert(session.player.ward > 0, 'Resting at Sanctum grants protective Sanctum Ward');

  // Boss floor unsealing & Town Portal round-trip
  enterDungeonFloor(session, 5);
  assert.equal(bossAliveOnFloor(session), true);
  returnToTown(session, { createPortal: true });
  assert.equal(session.world.zone, 'town');
  assert.equal(hero.portalFloor, 5);
  assert(session.world.stations.some(s => s.kind === 'town-portal'), 'Active Rift Portal appears in Sanctum Plaza');

  enterDungeonFloor(session, 5, { viaPortal: true });
  assert.equal(session.world.floor, 5);
  const boss = session.world.monsters.find(m => m.rank === 3);
  assert(boss, 'Boss entity exists on Floor 5');
  boss.shield = 0;
  boss.hp = 1;
  boss.x = session.player.x + 1.2;
  boss.y = session.player.y;
  const evs = [];
  performPrimaryAttack(session, evs);
  for (let i = 0; i < 20; i++) {
    stepWorld(session, { aimExplicit: true, aimWorldX: boss.x, aimWorldY: boss.y, attack: true }, 0.05);
  }
  assert.equal(bossAliveOnFloor(session), false, 'Abyssal Boss defeated');
  assert(state.records.renown > 0 && state.records.slain >= 1);
  assert(xpForNextLevel(2) > xpForNextLevel(1));
  assert.equal(validState(state), true);
});

test('procedural Web Audio compositions synthesize finite, audible, unclipped waveforms', () => {
  for (const trackId of Object.keys(TRACKS)) {
    const stats = renderOfflineMixSample(trackId, 1.4, 22050);
    assert(stats.samples > 30000);
    assert(Number.isFinite(stats.rms) && stats.rms > 0.01, `${trackId} mix is audible (rms=${stats.rms})`);
    assert(Number.isFinite(stats.peak) && stats.peak <= 1.0, `${trackId} mix does not clip (peak=${stats.peak})`);
  }
});

test('smart A* pathfinding, doorway corner slide, tactical evade, perfect evade counter, 3-hit finishers, conduit shrine, and gear QoL work', () => {
  // 1. A* pathfinding around a solid wall barrier & doorway corner chamfer slide
  const mockWorld = {
    width: 12,
    height: 10,
    tiles: Array.from({ length: 10 }, (_, y) =>
      Array.from({ length: 12 }, (_, x) => (x === 0 || y === 0 || x === 11 || y === 9 ? 0 : 1))
    ),
  };
  // Build a vertical wall at x=6 with a doorway only at y=7
  for (let y = 1; y <= 6; y++) mockWorld.tiles[y][6] = 0;

  const path = findTilePath(mockWorld, 2.5, 2.5, 9.5, 2.5);
  assert(path.length >= 2, 'A* produces multi-waypoint detour around solid wall');
  for (const wp of path) {
    assert(isWalkable(mockWorld, wp.x, wp.y, 0.25), `Waypoint (${wp.x}, ${wp.y}) is walkable`);
  }

  // Hero slightly misaligned vertically at doorway (x=5.66, y=6.82) pushing +X slides toward y=7.5 opening
  assert(isWalkable(mockWorld, 5.66, 6.82, 0.32));
  const slid = moveWithCornerSlide(mockWorld, 5.66, 6.82, 0.35, 0, 0.32);
  assert(slid.y > 6.82, 'Doorway corner slide nudges operative smoothly around doorframe');

  // 2. Tactical Evade, Perfect Evade Counter-Crit, 3-Hit Combo Finishers & Kill-Streak across classes
  for (const classId of CLASSES) {
    const state = emptyState();
    state.activeClass = classId;
    const session = createSession(state);
    enterDungeonFloor(session, 2);

    const foe = session.world.monsters[0];
    foe.x = session.player.x + 1.5;
    foe.y = session.player.y;
    foe.hp = 5000;
    foe.maxHp = 5000;
    foe.shield = 0;
    session.aimExplicit = true;
    session.player.aimX = foe.x;
    session.player.aimY = foe.y;

    // 3 chained primary attacks trigger Combo Finisher on the 3rd hit
    const comboEvents = [];
    for (let hit = 1; hit <= 3; hit++) {
      session.player.primaryCd = 0;
      assert.equal(performPrimaryAttack(session, comboEvents), true);
    }
    assert(comboEvents.includes('combo-finisher'), `${classId} 3rd primary swing triggers combo-finisher`);

    // Tactical Evade cleanses Cryo-Chill, consumes charge, and Perfect Evade triggers on incoming projectile
    session.player.chillUntil = session.time + 3.0;
    session.player.flux = 10;
    session.player.cooldowns = [4.0, 4.0, 4.0];
    const evadeEvents = [];
    assert.equal(performEvade(session, 1, 0, evadeEvents), true, `${classId} performs tactical evade`);
    assert(evadeEvents.includes('evade'));
    assert.equal(session.player.chillUntil, 0, 'Evade cleanses cryo-chill');
    assert.equal(session.player.evadeCharges, 1);

    // Enemy projectile striking during evade i-frame window triggers Perfect Evade
    session.enemyProjectiles.push({
      x: session.player.x,
      y: session.player.y,
      vx: 0,
      vy: 0,
      radius: 0.5,
      dmg: 25,
      life: 0.5,
      color: '#ff4d6d',
    });
    const stepEvs = stepWorld(session, { moveX: 0, moveY: 0, attack: false }, 0.02);
    assert(stepEvs.includes('perfect-evade'), `${classId} dodging projectile in i-frames triggers perfect-evade`);
    assert(session.player.flux >= 25, 'Perfect Evade restores Flux');
    assert(session.player.cooldowns[0] <= 3.05, 'Perfect Evade shaves 1.0s off skill cooldowns');
    assert(session.player.guaranteedCritUntil > session.time, 'Perfect Evade arms guaranteed Counter-Crit');
  }

  // 3. Arc-Conduit Shrine orbital zaps, Bulk Attributes, Buy & Equip, and Equip All Upgrades
  const state = emptyState();
  const hero = state.heroes.ronin;
  state.activeClass = 'ronin';
  hero.creds = 5000;
  hero.points = 7;
  const session = createSession(state);

  assert.equal(allocateAttribute(session, 'ref', 5), true, 'Bulk +5 attribute spend allocates 5 points');
  assert.equal(hero.attrs.ref, 5);
  assert.equal(hero.points, 2);

  hero.creds = 25000;
  refreshArmoryStock(state, 'ronin', false);
  const shopRng = mulberry32(99);
  const shopRelic = rollItem(shopRng, 18, { magicFind: 120, sourceRank: 3, classId: 'ronin', uid: hero.nextUid++, forceRarity: 4 });
  hero.shop[0] = shopRelic;
  assert.equal(buyAndEquipShopItem(session, 0), true, 'Buy & Equip directly equips higher-tier Armory item');
  assert.equal(hero.equipped[shopRelic.slot].uid, shopRelic.uid);

  const otherSlot = shopRelic.slot === 'helm' ? 'boots' : 'helm';
  let upgItem = null;
  for (let tries = 0; tries < 40 && !upgItem; tries++) {
    const cand = rollItem(shopRng, 24, { magicFind: 150, sourceRank: 3, classId: 'ronin', uid: hero.nextUid, forceRarity: 5 });
    if (cand.slot === otherSlot) {
      hero.nextUid++;
      upgItem = cand;
    }
  }
  assert(upgItem && validItem(upgItem));
  hero.bag.push(upgItem);
  const equippedCount = equipAllUpgrades(session);
  assert(equippedCount >= 1, 'Equip All Upgrades swaps in stronger backpack relics');
  assert.equal(hero.equipped[otherSlot].uid, upgItem.uid);

  enterDungeonFloor(session, 3);
  const target = session.world.monsters[0];
  target.x = session.player.x + 2.2;
  target.y = session.player.y;
  target.shield = 0;
  const beforeHp = target.hp;
  const conduitProp = { id: 999, kind: 'shrine', shrineKind: 'conduit', x: session.player.x, y: session.player.y, opened: false };
  session.nearbyStation = { id: 'prop-999', kind: 'shrine', prop: conduitProp, x: conduitProp.x, y: conduitProp.y };
  const shEvents = [];
  assert.equal(triggerContextAction(session, shEvents), 'shrine');
  assert(session.player.shrineConduitUntil > session.time, 'Arc-Conduit Shrine buff active');
  for (let i = 0; i < 10; i++) stepWorld(session, { moveX: 0, moveY: 0, attack: false }, 0.05);
  assert(target.hp < beforeHp, 'Arc-Conduit Shrine zaps nearby dungeon foes');
  assert.equal(validState(state), true);
});

test('console tactile combat physics: micro hit-stop, reducedMotion bypass, wall-safe knockback, and mythic relic drop herald', () => {
  assert(TRACKS.boss && TRACKS.boss.bpm === 136, 'Boss encounter soundtrack Sovereign Protocol is registered');

  const state = emptyState();
  state.activeClass = 'paladin';
  const session = createSession(state);
  enterDungeonFloor(session, 15);
  assert.equal(bossAliveOnFloor(session), true, 'Floor 15 spawns an Abyssal Sovereign boss');

  // 1. Micro hit-stop freezes simulation briefly unless reducedMotion is enabled
  const t0 = session.time;
  session.hitStop = 0.04;
  stepWorld(session, { moveX: 1, moveY: 0, attack: false, reducedMotion: false }, 0.016);
  assert.equal(session.time, t0, 'Active hitStop holds simulation frame when reducedMotion is false');
  assert(session.hitStop > 0 && session.hitStop < 0.04);

  session.hitStop = 0.04;
  stepWorld(session, { moveX: 0, moveY: 0, attack: false, reducedMotion: true }, 0.016);
  assert(session.time > t0, 'reducedMotion bypasses hitStop freeze-frame immediately');
  assert.equal(session.hitStop, 0);

  // 2. Wall-safe directional knockback slides monsters smoothly without clipping into solid tiles, and bosses resist 82%
  const grunt = session.world.monsters.find(m => m.rank === 1) || session.world.monsters[0];
  const boss = session.world.monsters.find(m => m.rank >= 3);
  assert(grunt && boss);
  grunt.kbVx = 0;
  grunt.kbVy = 0;
  boss.kbVx = 0;
  boss.kbVy = 0;
  applyKnockback(grunt, 1, 0, 8.0);
  applyKnockback(boss, 1, 0, 8.0);
  assert(grunt.kbVx > boss.kbVx * 3, 'Abyssal Bosses strongly resist knockback compared to standard foes');

  for (let i = 0; i < 8; i++) {
    stepWorld(session, { moveX: 0, moveY: 0, attack: false, reducedMotion: true }, 0.025);
    assert(isWalkable(session.world, grunt.x, grunt.y, grunt.radius), 'Knockback never pushes monster inside walls');
  }

  // 3. Defeating a deep-floor Boss guarantees a Legendary/Mythic drop and emits mythic-drop herald
  boss.shield = 0;
  boss.hp = 1;
  boss.x = session.player.x + 1.1;
  boss.y = session.player.y;
  const killEvs = [];
  session.player.primaryCd = 0;
  performPrimaryAttack(session, killEvs);
  assert(killEvs.includes('boss-defeated'), 'Boss vanquished');
  assert(killEvs.includes('mythic-drop'), 'Legendary/Mythic drop triggers mythic-drop event');
  assert(session.lastDropHerald && session.lastDropHerald.rarity >= 4, 'lastDropHerald records relic name and tier');
});

test('branching 75-node skill constellations, free morph swaps, orbitals, summons, and Awakening Ultimates work across all 5 classes', () => {
  let totalNodes = 0;
  for (const classId of CLASSES) {
    const nodes = allNodesForClass(classId);
    assert.equal(nodes.length, 15, `${classId} defines 15 constellation nodes (3 doctrines × 4 + 3 awakening)`);
    totalNodes += nodes.length;
    assert(SKILL_TREES[classId].ultimate.core.name.length > 3);
  }
  assert.equal(totalNodes, 75);

  for (const classId of CLASSES) {
    const state = emptyState();
    state.activeClass = classId;
    const hero = state.heroes[classId];
    hero.skillTree.points = 12;
    const session = createSession(state);

    // Reject morph before core
    assert.equal(allocateHeroSkill(session, 's0_a'), false, `${classId} blocks Morph before Core Rank 1`);
    assert.equal(allocateHeroSkill(session, 'ult_core'), false, `${classId} blocks Ultimate before spending 1 Doctrine point`);

    // Unlock Core -> Morph A -> Free 0-pt Swap to Morph B -> Keystone -> Skill 1 & 2 Morphs -> Ultimate + Ascension
    assert.equal(allocateHeroSkill(session, 's0_core'), 'upgraded');
    assert.equal(allocateHeroSkill(session, 's0_a'), 'upgraded');
    const ptsAfterMorphA = hero.skillTree.points;
    assert.equal(allocateHeroSkill(session, 's0_b'), 'switched', `${classId} switches Morph A -> Morph B for free`);
    assert.equal(hero.skillTree.points, ptsAfterMorphA, 'Switching sibling Morph consumes 0 Mastery Points');
    assert.equal(effectiveSkillSpec(hero, classId, 0).morph, 2);

    assert.equal(allocateHeroSkill(session, 's0_key'), 'upgraded');
    assert.equal(allocateHeroSkill(session, 's1_core'), 'upgraded');
    assert.equal(allocateHeroSkill(session, 's1_b'), 'upgraded');
    assert.equal(allocateHeroSkill(session, 's2_core'), 'upgraded');
    assert.equal(allocateHeroSkill(session, 's2_b'), 'upgraded');
    assert.equal(allocateHeroSkill(session, 'ult_core'), 'upgraded');
    assert.equal(allocateHeroSkill(session, 'ult_a'), 'upgraded');
    assert.equal(effectiveUltimateSpec(hero, classId).unlocked, true);
    assert.equal(validState(state), true, `${classId} specialized save validates`);

    // Enter Dungeon & execute specialized Morph skills + Awakening Ultimate
    enterDungeonFloor(session, 4);
    const foe = session.world.monsters[0];
    foe.x = session.player.x + 2.0;
    foe.y = session.player.y;
    foe.hp = 6000;
    foe.maxHp = 6000;
    foe.shield = 0;
    session.aimExplicit = true;
    session.player.aimX = foe.x;
    session.player.aimY = foe.y;

    const evs = [];
    for (let slot = 0; slot < 3; slot++) {
      session.player.flux = session.stats.maxFlux;
      session.player.cooldowns[slot] = 0;
      assert.equal(castClassSkill(session, slot, evs), true, `${classId} casts Morphed Skill ${slot}`);
    }
    session.player.flux = session.stats.maxFlux;
    session.player.ultCd = 0;
    assert.equal(castUltimateSkill(session, evs), true, `${classId} casts Awakening Ultimate`);
    assert(evs.includes('skill-ultimate'));

    // Also test Morph A variants (Holo-Decoy, Clockwork Hex-Turret, Chakram Orbitals, Cluster MIRV, Plague Titan)
    allocateHeroSkill(session, 's1_a');
    session.player.flux = session.stats.maxFlux;
    session.player.cooldowns[1] = 0;
    assert.equal(castClassSkill(session, 1, evs), true, `${classId} casts Morph A Skill 1`);

    if (classId === 'ronin' || classId === 'paladin') {
      assert(session.orbitals.length >= 3, `${classId} spawns persistent 3D orbital weapons`);
    }
    if (classId === 'hexslinger') {
      assert(session.allies.some(a => a.kind === 'turret'), 'Hex-Slinger deploys autonomous 3D Clockwork Hex-Turret');
    }
    if (classId === 'necrorigger') {
      assert(session.allies.some(a => a.kind === 'colossus'), 'Necro-Rigger summons towering 3D Cyber-Bone Dread-Colossus');
    }
    if (classId === 'technomancer') {
      assert(session.allies.some(a => a.kind === 'decoy'), 'Technomancer spawns taunting 3D Hologram Decoy');
    }

    for (let t = 0; t < 20; t++) {
      stepWorld(session, { moveX: 0, moveY: 0, attack: false, reducedMotion: true }, 0.05);
    }
    assert(foe.hp < 6000, `${classId} morphed abilities & ultimate damage monsters`);

    // Full respec refunds all spent points cleanly
    const ptsBeforeRespec = hero.skillTree.points;
    const refunded = respecHeroSkills(session);
    assert.equal(refunded, 9);
    assert.equal(hero.skillTree.points, ptsBeforeRespec + 9);
    assert(hero.skillTree.points >= 12);
    assert.equal(validState(state), true);
  }
});

test('tri-modal controls: facing-cone auto-aim, target lock cycling, melee gap-closing, barrel chase, and smart interact search', () => {
  const state = emptyState();
  state.activeClass = 'technomancer';
  const session = createSession(state);
  enterDungeonFloor(session, 1);

  const px = session.player.x;
  const py = session.player.y;
  session.aimExplicit = false;
  session.player.facingX = 1;
  session.player.facingY = 0;

  // Place one foe slightly closer BEHIND (-x) and one foe in FRONT (+x)
  session.world.monsters = [
    {
      id: 901, kind: 'drone', name: 'Rear Drone', rank: 1, affixes: [],
      x: px - 2.4, y: py, hp: 500, maxHp: 500, shield: 0, dmg: 8, speed: 0,
      radius: 0.4, attackRange: 1.5, attackCd: 99, aggro: true, slowUntil: 0, stunUntil: 0, burnUntil: 0, burnDps: 0, hexStacks: 0,
      xp: 10, creds: 5, renown: 5,
    },
    {
      id: 902, kind: 'stalker', name: 'Front Elite', rank: 2, affixes: ['Arc-Shielded'],
      x: px + 3.1, y: py, hp: 900, maxHp: 900, shield: 80, dmg: 12, speed: 0,
      radius: 0.48, attackRange: 1.5, attackCd: 99, aggro: true, slowUntil: 0, stunUntil: 0, burnUntil: 0, burnDps: 0, hexStacks: 0,
      xp: 25, creds: 12, renown: 12,
    },
  ];

  // 1. Directional cone + rank scoring aims forward at Front Elite (902) rather than Rear Drone (901)
  session.projectiles = [];
  session.player.primaryCd = 0;
  assert.equal(performPrimaryAttack(session, []), true);
  assert(session.projectiles[0].vx > 0, 'Auto-aim fires forward into hero facing cone');
  assert.equal(session.focusTargetId, 902);

  // 2. Manual target cycle locks Rear Drone (901) and overrides facing cone
  const firstLock = cycleFocusTarget(session, 1);
  assert.equal(firstLock.id, 901, 'Cycling from 902 wraps to 901');
  assert.equal(session.lockedTargetId, 901);
  session.projectiles = [];
  session.player.primaryCd = 0;
  assert.equal(performPrimaryAttack(session, []), true);
  assert(session.projectiles[0].vx < 0, 'Locked target overrides cone direction');

  const secondLock = cycleFocusTarget(session, -1);
  assert.equal(secondLock.id, 902, 'Reverse target cycle returns to 902');

  // 3. Breakable barrel chase (`chasePropId`) walks into smash range and shatters barrel
  session.world.props = [
    { id: 777, kind: 'barrel', x: px + 1.2, y: py, opened: false },
    { id: 778, kind: 'chest', rarity: 'gilded', x: px + 2.6, y: py, opened: false },
  ];
  session.player.primaryCd = 0;
  for (let i = 0; i < 12; i++) {
    stepWorld(session, { moveX: 0, moveY: 0, chasePropId: 777, attack: false, reducedMotion: true }, 0.05);
  }
  assert.equal(session.world.props[0].opened, true, 'Clicking breakable barrel approaches and smashes it');

  // 4. Smart nearby interactable finder prioritizes nearby chest/loot over distant stairs-up
  session.player.x = px + 1.2;
  const near = findNearestInteractable(session, 4.2);
  assert(near && (near.type === 'prop' || near.type === 'loot'), 'findNearestInteractable locates nearby chest/loot');

  // 5. Keyboard melee gap-closing (`kbMeleeChase`) moves Chrome Ronin into katana range automatically
  const meleeState = emptyState();
  meleeState.activeClass = 'ronin';
  const meleeSess = createSession(meleeState);
  enterDungeonFloor(meleeSess, 1);
  // Find an adjacent walkable offset ~3.6m away so Ronin (range 2.45) must step closer to slash
  const rx = meleeSess.player.x;
  const ry = meleeSess.player.y;
  let targetPos = null;
  for (const [ox, oy] of [[3.5, 0], [-3.5, 0], [0, 3.5], [0, -3.5], [2.6, 2.4], [-2.6, -2.4]]) {
    if (isWalkable(meleeSess.world, rx + ox, ry + oy, 0.4)) {
      targetPos = { x: rx + ox, y: ry + oy };
      break;
    }
  }
  assert(targetPos, 'Found walkable test offset for melee gap-close');
  meleeSess.world.monsters = [{
    id: 950, kind: 'thrall', name: 'Gap Target', rank: 1, affixes: [],
    x: targetPos.x, y: targetPos.y, hp: 800, maxHp: 800, shield: 0, dmg: 5, speed: 0,
    radius: 0.4, attackRange: 1.2, attackCd: 99, aggro: true, slowUntil: 0, stunUntil: 0, burnUntil: 0, burnDps: 0, hexStacks: 0,
    xp: 10, creds: 5, renown: 5,
  }];
  const startDist = Math.hypot(targetPos.x - meleeSess.player.x, targetPos.y - meleeSess.player.y);
  for (let i = 0; i < 24; i++) {
    stepWorld(meleeSess, {
      moveX: 0, moveY: 0, attack: true, kbMeleeChase: true, standGround: false, aimExplicit: false, reducedMotion: true,
    }, 0.05);
  }
  const endDist = Math.hypot(targetPos.x - meleeSess.player.x, targetPos.y - meleeSess.player.y);
  assert(endDist < startDist - 0.5, 'Holding keyboard melee attack closes short distance automatically');
  assert(meleeSess.world.monsters[0].hp < 800, 'Ronin slashes foe once gap is closed');
});

test('customizable keyboard controls, conflict-free presets, key swap rebinding, and per-class ability slot substitution work cleanly', () => {
  // 1. Verify all 4 built-in presets have zero duplicate explicit key codes across all 20 bindable actions
  for (const preset of Object.values(CONTROL_PRESETS)) {
    const seen = new Map();
    for (const act of BINDABLE_ACTIONS) {
      const pair = preset.keybinds[act.id];
      assert(Array.isArray(pair) && pair.length === 2, `${preset.id}:${act.id} defines primary & alt slots`);
      for (const code of pair) {
        if (!code) continue;
        assert(!seen.has(code), `Preset ${preset.id} has duplicate key ${code} on ${act.id} and ${seen.get(code)}`);
        seen.set(code, act.id);
      }
    }
  }

  // 2. Verify optimized Modern ARPG defaults (1-4 skills/ult, Space evade, 5-7 belt, Enter interact)
  assert.equal(formatActionCombo(DEFAULT_KEYBINDS, 'slot1'), '1·Q');
  assert.equal(formatActionCombo(DEFAULT_KEYBINDS, 'slot2'), '2·E');
  assert.equal(formatActionCombo(DEFAULT_KEYBINDS, 'slot3'), '3·R');
  assert.equal(formatActionCombo(DEFAULT_KEYBINDS, 'slot4'), '4·X');
  assert.equal(formatActionCombo(DEFAULT_KEYBINDS, 'slot5'), 'SPC·SHF');
  assert.equal(formatActionCombo(DEFAULT_KEYBINDS, 'slot6'), '5·F');
  assert.equal(formatActionCombo(DEFAULT_KEYBINDS, 'slot7'), '6·G');
  assert.equal(formatActionCombo(DEFAULT_KEYBINDS, 'slot8'), '7·T');
  assert.equal(formatPromptGlyph(DEFAULT_KEYBINDS, 'interact'), 'ENTER');
  assert.equal(matchesAction(DEFAULT_KEYBINDS, 'interact', 'Enter'), true);
  assert.equal(matchesAction(DEFAULT_KEYBINDS, 'interact', 'NumpadEnter'), true);

  // 3. Rebinding swaps conflicting keys cleanly and rejects reserved system keys
  const prefs = normalizeControlPrefs(null, {});
  assert.equal(assignKeybind(prefs, 'slot1', 0, 'Escape').ok, false, 'Escape stays reserved for menu/cancel');
  const swapRes = assignKeybind(prefs, 'slot1', 0, 'Space'); // Space was on slot5[0]
  assert.equal(swapRes.ok, true);
  assert.equal(swapRes.swappedWith, 'slot5');
  assert.equal(prefs.keybinds.slot1[0], 'Space');
  assert.equal(prefs.keybinds.slot5[0], 'Digit1', 'Previous key swaps onto prior owner without orphaning');
  assert.equal(prefs.preset, 'custom');

  applyControlPreset(prefs, 'moba');
  assert.equal(prefs.preset, 'moba');
  assert.equal(prefs.keybinds.slot1[0], 'KeyQ');
  assert.equal(prefs.keybinds.slot4[0], 'KeyR');

  // 4. Per-class Action Bar slot substitution & RMB substitution preserve all 9 abilities
  const techBar = getClassBarLoadout(prefs, 'technomancer');
  assert.deepEqual(techBar, [...DEFAULT_BAR_LOADOUT]);
  assert.equal(assignBarSlot(prefs, 'technomancer', 5, 'skill-1'), true, 'Substitute Phase Blink onto Spacebar slot (slot 5)');
  assert.equal(techBar[5], 'skill-1');
  assert.equal(techBar[2], 'evade', 'Evade swaps cleanly into Phase Blink’s old slot');
  assert.equal(new Set(techBar).size, ALL_ABILITIES.length, 'All 9 unique abilities remain represented on bar');
  assert.deepEqual(getClassBarLoadout(prefs, 'ronin'), [...DEFAULT_BAR_LOADOUT], 'Other classes keep independent bar loadouts');

  assert.equal(swapBarSlots(prefs, 'technomancer', 1, 3), true);
  assert.equal(techBar[1], 'skill-2');
  assert.equal(techBar[3], 'skill-0');

  assert.equal(setClassRmbAbility(prefs, 'technomancer', 'evade'), true);
  assert.equal(getClassRmbAbility(prefs, 'technomancer'), 'evade');

  resetClassBarLoadout(prefs, 'technomancer');
  assert.deepEqual(getClassBarLoadout(prefs, 'technomancer'), [...DEFAULT_BAR_LOADOUT]);
  assert.equal(getClassRmbAbility(prefs, 'technomancer'), 'skill-0');
});
