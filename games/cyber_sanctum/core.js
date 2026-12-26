import {
  CLASSES, SLOTS, ATTR_KEYS,
  MAX_RENOWN, MAX_DEPTH, MAX_SLAIN, MAX_CREDS, MAX_XP, MAX_LEVEL, MAX_BAG, MAX_SHOP, MAX_SEED, MAX_ITEM_UID,
} from './progress.js';
import {
  RARITIES, BLESSINGS, CLASS_DEFS, xpForNextLevel,
  itemName, itemPower, itemSellValue, itemBuyPrice, reforgeCost, rollItem, computeHeroStats,
} from './catalog.js';
import {
  ensureHeroSkillTree, allocateSkillNode, respecSkillTree,
  effectiveSkillSpec, effectiveUltimateSpec,
} from './skills.js';
import {
  mulberry32, generateTown, generateDungeon, isWalkable, revealAround,
  findTilePath, moveWithCornerSlide,
} from './world.js';

function nextItemUid(hero) {
  const id = hero.nextUid;
  hero.nextUid = id >= MAX_ITEM_UID ? 100 : id + 1;
  return id;
}

export function refreshArmoryStock(state, classId = state.activeClass, paid = false) {
  const hero = state.heroes[classId];
  const refreshFee = Math.max(15, hero.level * 12);
  if (paid) {
    if (hero.creds < refreshFee) return false;
    hero.creds -= refreshFee;
  }
  const ilvl = Math.max(1, hero.level, hero.deepest);
  const rng = mulberry32(((hero.seed + hero.nextUid * 2654435761 + hero.level * 97) >>> 0) || 7);
  const stock = [];
  for (let i = 0; i < 6 && stock.length < MAX_SHOP; i++) {
    const forceRarity = i === 0 ? Math.min(4, 2 + Math.floor(ilvl / 8)) : i === 1 ? 1 : null;
    const item = rollItem(rng, ilvl + (i === 0 ? 1 : 0), {
      magicFind: 25 + ilvl * 2,
      sourceRank: i === 0 ? 2 : 1,
      classId,
      uid: nextItemUid(hero),
      forceRarity,
    });
    if (i === 0) item.slot = 'weapon';
    stock.push(item);
  }
  hero.shop = stock;
  return true;
}

export function syncHeroVitalsToSave(session) {
  const hero = session.state.heroes[session.classId];
  hero.hpPermille = Math.max(1, Math.min(1000, Math.round((session.player.hp / Math.max(1, session.stats.maxHp)) * 1000)));
  hero.fluxPermille = Math.max(0, Math.min(1000, Math.round((session.player.flux / Math.max(1, session.stats.maxFlux)) * 1000)));
}

export function recomputeSessionStats(session, preserveRatio = true) {
  const hero = session.state.heroes[session.classId];
  const prevMaxHp = session.stats?.maxHp || 1;
  const prevMaxFlux = session.stats?.maxFlux || 1;
  const hpRatio = preserveRatio && session.player ? session.player.hp / prevMaxHp : hero.hpPermille / 1000;
  const fluxRatio = preserveRatio && session.player ? session.player.flux / prevMaxFlux : hero.fluxPermille / 1000;
  session.stats = computeHeroStats(hero, session.classId);
  if (session.player) {
    session.player.hp = Math.max(1, Math.min(session.stats.maxHp, Math.round(session.stats.maxHp * hpRatio)));
    session.player.flux = Math.max(0, Math.min(session.stats.maxFlux, Math.round(session.stats.maxFlux * fluxRatio)));
    const nextMaxEvade = 2 + (session.stats.bonusEvade || 0);
    if (nextMaxEvade > (session.player.evadeMaxCharges || 2)) {
      session.player.evadeCharges = Math.min(nextMaxEvade, (session.player.evadeCharges || 0) + (nextMaxEvade - (session.player.evadeMaxCharges || 2)));
    } else {
      session.player.evadeCharges = Math.min(nextMaxEvade, session.player.evadeCharges || 0);
    }
    session.player.evadeMaxCharges = nextMaxEvade;
    ensurePassiveMinions(session);
  }
}

function ensurePassiveMinions(session) {
  const hero = session.state.heroes[session.classId];
  const st = ensureHeroSkillTree(hero);
  const want = (session.classId === 'necrorigger' ? 1 : 0) + (session.stats.legendaries.has(11) ? 1 : 0);
  while (session.drones.length < want) {
    session.drones.push({
      id: ++session.entitySeq,
      angle: session.drones.length * 2.1,
      x: session.player.x,
      y: session.player.y,
      fireCd: 0.25,
      sawCd: 0.2,
      morph: session.classId === 'necrorigger' ? (st.s0Branch || 0) : 0,
      powerMult: 1 + (session.classId === 'necrorigger' ? (st.s0Core || 0) * 0.16 : 0),
      wisp: session.drones.length >= (session.classId === 'necrorigger' ? 1 : 0) && session.classId !== 'necrorigger',
    });
  }
  if (session.classId === 'necrorigger') {
    for (const d of session.drones) {
      if (!d.wisp) {
        d.morph = st.s0Branch || 0;
        d.powerMult = 1 + (st.s0Core || 0) * 0.16;
      }
    }
  }
}

export function allocateHeroSkill(session, nodeId) {
  const hero = session.state.heroes[session.classId];
  const res = allocateSkillNode(hero, session.classId, nodeId);
  if (!res) return false;
  recomputeSessionStats(session, true);
  syncHeroVitalsToSave(session);
  return res;
}

export function respecHeroSkills(session) {
  const hero = session.state.heroes[session.classId];
  const refunded = respecSkillTree(hero);
  if (refunded <= 0) return 0;
  if (session.orbitals) session.orbitals.length = 0;
  if (session.allies) session.allies.length = 0;
  if (session.player) {
    session.player.ultActiveUntil = 0;
    session.player.oniFuryUntil = 0;
    session.player.soulTetherUntil = 0;
  }
  recomputeSessionStats(session, true);
  syncHeroVitalsToSave(session);
  return refunded;
}

export function createSession(state, spawnHint = null) {
  const classId = state.activeClass;
  const hero = state.heroes[classId];
  if (!hero.shop.length) refreshArmoryStock(state, classId, false);
  const stats = computeHeroStats(hero, classId);
  const world = hero.zone === 'dungeon' && hero.floor >= 1
    ? generateDungeon(hero.floor, hero.seed)
    : generateTown(hero, spawnHint || 'plaza');

  const rng = mulberry32(((hero.seed ^ 0x5bd1e995) >>> 0) || 13);
  const session = {
    state,
    classId,
    world,
    stats,
    rng,
    time: 0,
    entitySeq: 1000,
    defeated: false,
    lastDefeatFloor: 0,
    runSlain: 0,
    runRenown: 0,
    nearbyStation: null,
    nearbyLoot: null,
    focusTargetId: null,
    hoveredMonsterId: null,
    walkPath: [],
    walkGoalKey: '',
    player: {
      x: world.spawn.x,
      y: world.spawn.y,
      facingX: 1,
      facingY: 0,
      aimX: world.spawn.x + 3,
      aimY: world.spawn.y,
      moving: false,
      hp: Math.max(1, Math.min(stats.maxHp, Math.round((stats.maxHp * hero.hpPermille) / 1000))),
      flux: Math.max(0, Math.min(stats.maxFlux, Math.round((stats.maxFlux * hero.fluxPermille) / 1000))),
      ward: classId === 'paladin' ? Math.round(stats.maxHp * 0.12) : 0,
      primaryCd: 0,
      cooldowns: [0, 0, 0],
      ultCd: 0,
      ultActiveUntil: 0,
      ultKind: '',
      ultMorph: 0,
      ultPower: 1,
      ultTick: 0,
      potCd: 0,
      castCount: 0,
      comboStep: 0,
      comboWindow: 0,
      killStreak: 0,
      streakUntil: 0,
      evadeCharges: 2 + (stats.bonusEvade || 0),
      evadeMaxCharges: 2 + (stats.bonusEvade || 0),
      evadeRecharge: 0,
      evadeCdDuration: 3.2,
      evadeLock: 0,
      evadeWindowUntil: 0,
      perfectEvadeCooldown: 0,
      guaranteedCritUntil: 0,
      whirlwindUntil: 0,
      whirlwindTick: 0,
      whirlwindVacuum: false,
      overdriveUntil: 0,
      oniFuryUntil: 0,
      chronoHasteUntil: 0,
      chronoHasteBonus: 0,
      chronoCritUntil: 0,
      hyperTriggerUntil: 0,
      consecratedHaste: 0,
      soulTetherUntil: 0,
      soulTetherTick: 0,
      radiantUntil: 0,
      radiantTick: 0,
      droneFrenzyUntil: 0,
      speedSurgeUntil: 0,
      shrineHasteUntil: 0,
      shrineConduitUntil: 0,
      conduitTick: 0,
      chillUntil: 0,
      aegisPulseTimer: 4.0,
      transitionLock: 0.75,
      invulnUntil: 0,
      attackAnim: 0,
      attackMaxAnim: 0.24,
      attackFinisher: false,
      skillAnim: 0,
      skillMaxAnim: 0.36,
      skillPose: 'cast',
      walkDist: 0,
    },
    drones: [],
    orbitals: [],
    allies: [],
    delayedStrikes: [],
    projectiles: [],
    enemyProjectiles: [],
    zones: [],
    mines: [],
    slashes: [],
    fx: [],
    decals: [],
    particles: [],
    texts: [],
    shake: 0,
    hitStop: 0,
    footstepTimer: 0,
    lastDropHerald: null,
  };
  if (world.zone === 'town') {
    session.player.hp = stats.maxHp;
    session.player.flux = stats.maxFlux;
    hero.hpPermille = 1000;
    hero.fluxPermille = 1000;
  }
  ensurePassiveMinions(session);
  return session;
}

export function enterDungeonFloor(session, targetFloor, { viaPortal = false } = {}) {
  const clamped = Math.max(1, Math.min(MAX_DEPTH, Math.floor(targetFloor)));
  const hero = session.state.heroes[session.classId];
  hero.zone = 'dungeon';
  hero.floor = clamped;
  hero.seed = ((hero.seed * 1664525 + 1013904223) >>> 0) % MAX_SEED || 777;
  if (viaPortal) hero.portalFloor = 0;

  const isNewFloor = clamped > hero.deepest;
  if (clamped > hero.deepest) hero.deepest = clamped;
  if (clamped > session.state.records.depth) session.state.records.depth = clamped;

  // Unlock Astral Waypoints at Floor 1, 4, 7, 10...
  const waypointTier = clamped >= 4 ? 1 + Math.floor((clamped - 1) / 3) * 3 : 1;
  if (waypointTier > hero.maxWaypoint) hero.maxWaypoint = Math.min(hero.deepest, waypointTier);

  if (hero.blessing > 0 && hero.blessingFloors > 0 && !viaPortal) {
    hero.blessingFloors = Math.max(0, hero.blessingFloors - 1);
    if (hero.blessingFloors === 0) hero.blessing = 0;
  }

  if (isNewFloor) {
    const bonus = Math.min(25000, clamped * 45);
    session.state.records.renown = Math.min(MAX_RENOWN, session.state.records.renown + bonus);
    session.runRenown += bonus;
    if (clamped % 5 === 0) {
      const st = ensureHeroSkillTree(hero);
      st.points = Math.min(5000, st.points + 1);
    }
  }

  session.world = generateDungeon(clamped, hero.seed);
  recomputeSessionStats(session, true);
  session.player.x = session.world.spawn.x;
  session.player.y = session.world.spawn.y;
  session.player.transitionLock = 0.85;
  session.projectiles.length = 0;
  session.enemyProjectiles.length = 0;
  session.zones.length = 0;
  session.mines.length = 0;
  session.slashes.length = 0;
  if (session.orbitals) session.orbitals.length = 0;
  if (session.allies) session.allies.length = 0;
  if (session.delayedStrikes) session.delayedStrikes.length = 0;
  if (session.fx) session.fx.length = 0;
  session.decals.length = 0;
  session.walkPath = [];
  session.walkGoalKey = '';
  session.focusTargetId = null;
  for (const d of session.drones) {
    d.x = session.player.x;
    d.y = session.player.y;
  }
  addFloatingText(session, session.player.x, session.player.y - 0.8, `FLOOR ${clamped} · ${session.world.theme.name.toUpperCase()}`, '#3bf0ff', true);
  if (isNewFloor && clamped % 5 === 0) {
    addFloatingText(session, session.player.x, session.player.y - 1.25, 'BOSS VAULT · +1 SKILL MASTERY!', '#ffd147', true);
  }
  syncHeroVitalsToSave(session);
  return clamped;
}

export function returnToTown(session, { createPortal = false, spawnAt = 'plaza' } = {}) {
  const hero = session.state.heroes[session.classId];
  if (createPortal && session.world.zone === 'dungeon') {
    hero.portalFloor = session.world.floor;
  }
  hero.zone = 'town';
  hero.floor = 0;
  refreshArmoryStock(session.state, session.classId, false);
  session.world = generateTown(hero, createPortal ? 'portal' : spawnAt);
  recomputeSessionStats(session, false);
  session.player.hp = session.stats.maxHp;
  session.player.flux = session.stats.maxFlux;
  session.player.ward = session.classId === 'paladin' ? Math.round(session.stats.maxHp * 0.15) : 0;
  session.player.ultActiveUntil = 0;
  hero.hpPermille = 1000;
  hero.fluxPermille = 1000;
  session.defeated = false;
  session.player.x = session.world.spawn.x;
  session.player.y = session.world.spawn.y;
  session.player.transitionLock = 0.85;
  session.projectiles.length = 0;
  session.enemyProjectiles.length = 0;
  session.zones.length = 0;
  session.mines.length = 0;
  session.slashes.length = 0;
  if (session.orbitals) session.orbitals.length = 0;
  if (session.allies) session.allies.length = 0;
  if (session.delayedStrikes) session.delayedStrikes.length = 0;
  if (session.fx) session.fx.length = 0;
  session.decals.length = 0;
  session.walkPath = [];
  session.walkGoalKey = '';
  session.focusTargetId = null;
  for (const d of session.drones) {
    d.x = session.player.x;
    d.y = session.player.y;
  }
}

export function restAtSanctum(session) {
  const hero = session.state.heroes[session.classId];
  recomputeSessionStats(session, false);
  session.player.hp = session.stats.maxHp;
  session.player.flux = session.stats.maxFlux;
  session.player.ward = Math.round(session.stats.maxHp * 0.2);
  hero.hpPermille = 1000;
  hero.fluxPermille = 1000;
  if (hero.hpPots < 3) hero.hpPots = 3;
  if (hero.fluxPots < 2) hero.fluxPots = 2;
  addFloatingText(session, session.player.x, session.player.y - 0.7, 'SANCTUM RESTORED · 100% VITALS', '#3dff9e', true);
  spawnBurst(session, session.player.x, session.player.y, '#3dff9e', 16);
  addFx(session, { kind: 'shockwave', x: session.player.x, y: session.player.y, radius: 2.6, color: '#3dff9e', life: 0.72, pillar: true, followPlayer: true });
  return true;
}

export function buyPotion(session, kind) {
  const hero = session.state.heroes[session.classId];
  const price = kind === 'hp' ? 25 : 22;
  const field = kind === 'hp' ? 'hpPots' : 'fluxPots';
  if (hero[field] >= 20 || hero.creds < price) return false;
  hero.creds -= price;
  hero[field] += 1;
  return true;
}

export function buyBlessing(session, blessingId) {
  const hero = session.state.heroes[session.classId];
  const blessing = BLESSINGS[blessingId];
  if (!blessing || blessingId < 1 || hero.creds < blessing.cost) return false;
  hero.creds -= blessing.cost;
  hero.blessing = blessingId;
  hero.blessingFloors = 3;
  recomputeSessionStats(session, true);
  session.player.hp = session.stats.maxHp;
  session.player.flux = session.stats.maxFlux;
  syncHeroVitalsToSave(session);
  return true;
}

export function buyShopItem(session, index) {
  const hero = session.state.heroes[session.classId];
  const item = hero.shop[index];
  if (!item || hero.bag.length >= MAX_BAG) return false;
  const price = itemBuyPrice(item);
  if (hero.creds < price) return false;
  hero.creds -= price;
  hero.shop.splice(index, 1);
  hero.bag.push(item);
  return true;
}

export function buyAndEquipShopItem(session, index) {
  const hero = session.state.heroes[session.classId];
  const item = hero.shop[index];
  if (!item) return false;
  const current = hero.equipped[item.slot];
  if (current && hero.bag.length >= MAX_BAG) return false;
  const price = itemBuyPrice(item);
  if (hero.creds < price) return false;
  hero.creds -= price;
  hero.shop.splice(index, 1);
  hero.equipped[item.slot] = item;
  if (current) hero.bag.push(current);
  recomputeSessionStats(session, true);
  syncHeroVitalsToSave(session);
  return true;
}

export function equipBagItem(session, bagIndex) {
  const hero = session.state.heroes[session.classId];
  const item = hero.bag[bagIndex];
  if (!item) return false;
  const current = hero.equipped[item.slot];
  hero.equipped[item.slot] = item;
  if (current) hero.bag[bagIndex] = current;
  else hero.bag.splice(bagIndex, 1);
  recomputeSessionStats(session, true);
  syncHeroVitalsToSave(session);
  return true;
}

export function equipAllUpgrades(session) {
  const hero = session.state.heroes[session.classId];
  let count = 0;
  for (const slot of SLOTS) {
    let bestIdx = -1;
    let bestPwr = hero.equipped[slot] ? itemPower(hero.equipped[slot], session.classId) : 0;
    for (let i = 0; i < hero.bag.length; i++) {
      if (hero.bag[i].slot !== slot) continue;
      const pwr = itemPower(hero.bag[i], session.classId);
      if (pwr > bestPwr) {
        bestPwr = pwr;
        bestIdx = i;
      }
    }
    if (bestIdx >= 0 && equipBagItem(session, bestIdx)) {
      count++;
    }
  }
  return count;
}

export function unequipSlot(session, slot) {
  const hero = session.state.heroes[session.classId];
  const item = hero.equipped[slot];
  if (!item || hero.bag.length >= MAX_BAG) return false;
  hero.equipped[slot] = null;
  hero.bag.push(item);
  recomputeSessionStats(session, true);
  syncHeroVitalsToSave(session);
  return true;
}

export function sellBagItem(session, bagIndex) {
  const hero = session.state.heroes[session.classId];
  const item = hero.bag[bagIndex];
  if (!item) return 0;
  const value = itemSellValue(item);
  hero.bag.splice(bagIndex, 1);
  hero.creds = Math.min(MAX_CREDS, hero.creds + value);
  return value;
}

export function sellAllLowRarity(session, maxRarity = 1) {
  const hero = session.state.heroes[session.classId];
  let earned = 0;
  let count = 0;
  hero.bag = hero.bag.filter(item => {
    if (item.rarity <= maxRarity) {
      earned += itemSellValue(item);
      count++;
      return false;
    }
    return true;
  });
  hero.creds = Math.min(MAX_CREDS, hero.creds + earned);
  return { count, earned };
}

export function reforgeEquipped(session, slot) {
  const hero = session.state.heroes[session.classId];
  const item = hero.equipped[slot];
  const cost = reforgeCost(item);
  if (!item || cost === null || hero.creds < cost) return false;
  hero.creds -= cost;
  item.upgrade += 1;
  recomputeSessionStats(session, true);
  syncHeroVitalsToSave(session);
  return true;
}

export function allocateAttribute(session, attrKey, count = 1) {
  const hero = session.state.heroes[session.classId];
  if (!ATTR_KEYS.includes(attrKey) || hero.points < 1 || hero.attrs[attrKey] >= 5000) return false;
  const spend = Math.max(1, Math.min(Math.floor(count), hero.points, 5000 - hero.attrs[attrKey]));
  hero.points -= spend;
  hero.attrs[attrKey] += spend;
  recomputeSessionStats(session, true);
  session.player.hp = Math.min(session.stats.maxHp, session.player.hp + (attrKey === 'vit' ? 24 * spend : 0));
  syncHeroVitalsToSave(session);
  return true;
}

export function usePotion(session, kind) {
  const hero = session.state.heroes[session.classId];
  const p = session.player;
  if (p.potCd > 0 || session.defeated) return false;
  if (kind === 'hp') {
    if (hero.hpPots < 1 || p.hp >= session.stats.maxHp) return false;
    hero.hpPots -= 1;
    const heal = Math.round(session.stats.maxHp * 0.52);
    p.hp = Math.min(session.stats.maxHp, p.hp + heal);
    p.potCd = 0.75;
    addFloatingText(session, p.x, p.y - 0.6, `+${heal} HP`, '#3dff9e');
    spawnBurst(session, p.x, p.y, '#3dff9e', 10);
    addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 1.5, color: '#3dff9e', life: 0.36, followPlayer: true });
    syncHeroVitalsToSave(session);
    return true;
  }
  if (kind === 'flux') {
    if (hero.fluxPots < 1 || p.flux >= session.stats.maxFlux) return false;
    hero.fluxPots -= 1;
    const restore = Math.round(session.stats.maxFlux * 0.6);
    p.flux = Math.min(session.stats.maxFlux, p.flux + restore);
    p.potCd = 0.75;
    addFloatingText(session, p.x, p.y - 0.6, `+${restore} FLUX`, '#3bf0ff');
    spawnBurst(session, p.x, p.y, '#3bf0ff', 10);
    addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 1.5, color: '#3bf0ff', life: 0.36, followPlayer: true });
    syncHeroVitalsToSave(session);
    return true;
  }
  return false;
}

function addFloatingText(session, x, y, text, color = '#ffffff', big = false) {
  if (session.texts.length > 36) session.texts.shift();
  session.texts.push({ x, y, text, color, big, life: big ? 1.5 : 0.9, maxLife: big ? 1.5 : 0.9 });
}

function spawnBurst(session, x, y, color, count = 8, speed = 3.2) {
  for (let i = 0; i < count; i++) {
    if (session.particles.length > 140) session.particles.shift();
    const ang = (Math.PI * 2 * i) / count + session.rng() * 0.5;
    const spd = (0.4 + session.rng() * 0.8) * speed;
    const size = 2 + session.rng() * 2.5;
    const life = 0.3 + session.rng() * 0.35;
    session.particles.push({
      x,
      y,
      z: 0.72,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      vz: 2.35 + (i % 4) * 0.78,
      color,
      size,
      life,
      maxLife: life,
    });
  }
}

function addFx(session, fxObj) {
  if (!session.fx) return;
  if (session.fx.length > 64) session.fx.shift();
  session.fx.push({ ...fxObj, maxLife: fxObj.maxLife ?? fxObj.life });
}

function addDecal(session, x, y, kind, color, radius = 0.78) {
  if (!session.decals) return;
  if (session.decals.length > 56) session.decals.shift();
  const seed = Math.sin(x * 12.9898 + y * 78.233 + session.time * 3.1) * 43758.5453;
  session.decals.push({
    x,
    y,
    kind,
    color,
    radius,
    angle: (seed - Math.floor(seed)) * Math.PI * 2,
    born: session.time,
  });
}

function addSlash(session, x, y, dx, dy, kind, color, radius = 2.2, life = 0.24, x2 = null, y2 = null, extra = null) {
  if (!session.slashes) return;
  if (session.slashes.length > 32) session.slashes.shift();
  session.slashes.push({ x, y, dx, dy, kind, color, radius, life, maxLife: life, x2, y2, ...(extra || {}) });
}

export function applyKnockback(monster, dx, dy, force) {
  if (!monster || monster.hp <= 0) return;
  const len = Math.hypot(dx, dy) || 1;
  const resist = monster.rank >= 3 ? 0.18 : monster.rank === 2 ? 0.55 : 1.0;
  const impulse = force * resist;
  monster.kbVx = (monster.kbVx || 0) + (dx / len) * impulse;
  monster.kbVy = (monster.kbVy || 0) + (dy / len) * impulse;
}

function recordLootDropEvents(session, item, dropX, dropY, events) {
  if (item.rarity >= 4) {
    const rDef = RARITIES[item.rarity] || RARITIES[4];
    events.push('mythic-drop');
    session.lastDropHerald = {
      name: itemName(item),
      rarity: item.rarity,
      tier: rDef.name,
      color: rDef.color,
    };
    addFx(session, { kind: 'shockwave', x: dropX, y: dropY, radius: 2.15, color: rDef.color, life: 0.68, pillar: true });
  } else if (item.rarity >= 3) {
    events.push('rare-drop');
  } else {
    events.push('loot-drop');
  }
}

function findAimDirection(session, maxRange = 9.0) {
  const p = session.player;
  const fLen = Math.hypot(p.facingX, p.facingY) || 1;
  const fx = p.facingX / fLen;
  const fy = p.facingY / fLen;

  if (session.aimExplicit && Number.isFinite(p.aimX) && Number.isFinite(p.aimY)) {
    let cursorTarget = null;
    let bestCursorD = 2.6;
    let nearestD = maxRange;
    let nearest = null;
    for (const m of session.world.monsters) {
      if (m.hp <= 0) continue;
      const dc = Math.hypot(m.x - p.aimX, m.y - p.aimY);
      if (dc < bestCursorD) {
        bestCursorD = dc;
        cursorTarget = m;
      }
      const dp = Math.hypot(m.x - p.x, m.y - p.y);
      if (dp < nearestD) {
        nearestD = dp;
        nearest = m;
      }
    }
    const dx = p.aimX - p.x;
    const dy = p.aimY - p.y;
    const len = Math.hypot(dx, dy);
    if (len > 0.05) {
      return { dx: dx / len, dy: dy / len, tx: p.aimX, ty: p.aimY, target: cursorTarget || nearest };
    }
  }

  // Honour manual target lock (`[` / `]` / `` ` ``) while target lives & stays in tactical range
  if (session.lockedTargetId) {
    const locked = session.world.monsters.find(m => m.id === session.lockedTargetId && m.hp > 0);
    if (locked && Math.hypot(locked.x - p.x, locked.y - p.y) <= maxRange + 2.5) {
      session.focusTargetId = locked.id;
      const dx = locked.x - p.x;
      const dy = locked.y - p.y;
      const len = Math.hypot(dx, dy) || 1;
      return { dx: dx / len, dy: dy / len, tx: locked.x, ty: locked.y, target: locked };
    }
    if (!locked || Math.hypot(locked.x - p.x, locked.y - p.y) > 14.0) {
      session.lockedTargetId = null;
    }
  }

  // Smart directional cone + threat-rank scoring for effortless keyboard/gamepad auto-aim
  let best = null;
  let bestScore = Infinity;
  for (const m of session.world.monsters) {
    if (m.hp <= 0) continue;
    const dx = m.x - p.x;
    const dy = m.y - p.y;
    const d = Math.hypot(dx, dy);
    if (d >= maxRange) continue;
    const dot = d > 0.05 ? (dx * fx + dy * fy) / d : 1;
    const rankBonus = m.rank >= 3 ? 0.85 : m.rank === 2 ? 0.55 : 0;
    const stickyBonus = m.id === session.focusTargetId ? 0.35 : 0;
    const score = d - dot * 1.35 - rankBonus - stickyBonus;
    if (score < bestScore) {
      bestScore = score;
      best = m;
    }
  }
  if (best) {
    session.focusTargetId = best.id;
    const dx = best.x - p.x;
    const dy = best.y - p.y;
    const len = Math.hypot(dx, dy) || 1;
    return { dx: dx / len, dy: dy / len, tx: best.x, ty: best.y, target: best };
  }
  return {
    dx: fx,
    dy: fy,
    tx: p.x + fx * 4,
    ty: p.y + fy * 4,
    target: null,
  };
}

export function cycleFocusTarget(session, dir = 1) {
  if (!session || session.world.zone !== 'dungeon') return null;
  const p = session.player;
  const candidates = session.world.monsters
    .filter(m => m.hp > 0 && Math.hypot(m.x - p.x, m.y - p.y) <= 12.5)
    .sort((a, b) => {
      const tierA = a.rank >= 2 ? 0 : 1;
      const tierB = b.rank >= 2 ? 0 : 1;
      if (tierA !== tierB) return tierA - tierB;
      const angA = Math.atan2(a.y - p.y, a.x - p.x);
      const angB = Math.atan2(b.y - p.y, b.x - p.x);
      return angA - angB || a.id - b.id;
    });

  if (!candidates.length) {
    session.lockedTargetId = null;
    session.focusTargetId = null;
    return null;
  }

  const curId = session.lockedTargetId || session.focusTargetId;
  const curIdx = candidates.findIndex(m => m.id === curId);
  let chosen;
  if (curIdx < 0) {
    // Pick highest-priority closest foe first when initiating target lock
    chosen = [...candidates].sort((a, b) => {
      if (b.rank !== a.rank) return b.rank - a.rank;
      return Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y);
    })[0];
  } else {
    const step = dir >= 0 ? 1 : -1;
    chosen = candidates[(curIdx + step + candidates.length) % candidates.length];
  }
  session.lockedTargetId = chosen.id;
  session.focusTargetId = chosen.id;
  const dx = chosen.x - p.x;
  const dy = chosen.y - p.y;
  const len = Math.hypot(dx, dy) || 1;
  p.facingX = dx / len;
  p.facingY = dy / len;
  return chosen;
}

function rollDamage(session, atkScale, magScale, { guaranteedCrit = false, executeBonus = false, target = null } = {}) {
  const s = session.stats;
  const p = session.player;
  const hero = session.state.heroes[session.classId];
  const st = ensureHeroSkillTree(hero);
  let raw = s.atk * atkScale + s.mag * magScale;
  if (s.legendaries.has(9) && p.hp >= s.maxHp * 0.5) raw *= 1.15;
  if (s.legendaries.has(12) && target && target.rank >= 2) raw *= 1.25;
  if (target && target.hexStacks > 0) {
    const hexPerStack = 0.08 + (session.classId === 'hexslinger' ? (st.s2Key || 0) * 0.04 : 0);
    raw *= 1 + target.hexStacks * hexPerStack;
  }
  if (target && session.time < target.slowUntil && s.legendaries.has(7)) raw *= 1.2;
  if (session.classId === 'necrorigger' && st.s1Key > 0 && target && (session.time < target.slowUntil || session.time < (target.plaguedUntil || 0))) {
    raw *= 1 + st.s1Key * 0.16;
  }
  if (executeBonus && target && (target.hp < target.maxHp * 0.5 || target.rank >= 3)) raw *= 1.5;

  const wardCrit = session.classId === 'paladin' && p.ward > 0 ? (st.s1Key || 0) * 10 : 0;
  const chronoCrit = session.time < (p.chronoCritUntil || 0) ? 35 : 0;
  const critChance = guaranteedCrit ? 1.0 : Math.min(0.92, (s.crit + (session.time < p.overdriveUntil ? 20 : 0) + wardCrit + chronoCrit) / 100);
  const isCrit = guaranteedCrit || session.rng() < critChance;
  if (isCrit) raw *= s.critMult || 1.68;
  raw *= 0.92 + session.rng() * 0.16;
  return { amount: Math.max(2, Math.round(raw)), isCrit };
}

function damageMonster(session, monster, amount, { isCrit = false, color = '#ffffff', events = [], canProc = true } = {}) {
  if (monster.hp <= 0) return;
  monster.aggro = true;
  monster.hitUntil = session.time + 0.13;
  let remaining = amount;
  if (monster.shield > 0) {
    const absorbed = Math.min(monster.shield, remaining);
    monster.shield -= absorbed;
    remaining -= absorbed;
    if (monster.shield === 0) {
      events.push('shield-break');
      session.hitStop = Math.max(session.hitStop || 0, 0.034);
      addFx(session, { kind: 'shockwave', x: monster.x, y: monster.y, radius: 1.55, color: '#3bf0ff', life: 0.34 });
    }
  }
  monster.hp = Math.max(0, monster.hp - remaining);
  addFloatingText(session, monster.x + (session.rng() - 0.5) * 0.35, monster.y - 0.5, isCrit ? `${amount}!` : `${amount}`, isCrit ? '#ffd147' : color, isCrit);
  spawnBurst(session, monster.x, monster.y, isCrit ? '#ffd147' : color, isCrit ? 7 : 4, 2.6);
  if (canProc || isCrit) {
    const pRef = session.player;
    const hdx = pRef ? monster.x - pRef.x : (monster.facingX || 0);
    const hdy = pRef ? monster.y - pRef.y : (monster.facingY || 1);
    const hl = Math.hypot(hdx, hdy) || 1;
    addFx(session, {
      kind: 'impact',
      x: monster.x,
      y: monster.y,
      dx: hdx / hl,
      dy: hdy / hl,
      radius: isCrit ? 1.38 : 0.86,
      color: isCrit ? '#ffd86b' : color,
      crit: Boolean(isCrit),
      life: isCrit ? 0.24 : 0.16,
    });
  }

  const p = session.player;
  const s = session.stats;
  const leechPct = s.leech + (session.time < p.overdriveUntil ? 12 : 0) + (session.time < (p.oniFuryUntil || 0) ? 25 : 0);
  if (leechPct > 0 && amount > 0) {
    const heal = Math.max(1, Math.round((amount * leechPct) / 100));
    p.hp = Math.min(s.maxHp, p.hp + heal);
  }
  if (s.legendaries.has(4) && monster.rank >= 2 && canProc) {
    p.hp = Math.min(s.maxHp, p.hp + Math.max(2, Math.round(s.maxHp * 0.04)));
  }

  if (isCrit) {
    if (session.classId === 'ronin') {
      p.speedSurgeUntil = Math.max(p.speedSurgeUntil, session.time + 1.6);
      for (let i = 0; i < 3; i++) p.cooldowns[i] = Math.max(0, p.cooldowns[i] - 0.35);
      monster.burnUntil = Math.max(monster.burnUntil, session.time + 2.5);
      monster.burnDps = Math.max(monster.burnDps, Math.round(s.atk * 0.35));
    }
    if (s.legendaries.has(3)) {
      for (let i = 0; i < 3; i++) p.cooldowns[i] = Math.max(0, p.cooldowns[i] - 0.45);
    }
  }

  // Legendary #1: Arc Discharge
  if (canProc && s.legendaries.has(1) && session.rng() < 0.32) {
    for (const other of session.world.monsters) {
      if (other !== monster && other.hp > 0 && Math.hypot(other.x - monster.x, other.y - monster.y) < 3.6) {
        const arcDmg = Math.max(2, Math.round((s.atk + s.mag) * 0.55));
        addFx(session, { kind: 'lightning', x1: monster.x, y1: monster.y, x2: other.x, y2: other.y, color: '#3bf0ff', life: 0.24 });
        damageMonster(session, other, arcDmg, { color: '#3bf0ff', events, canProc: false });
        break;
      }
    }
  }

  if (monster.hp <= 0) {
    handleMonsterDeath(session, monster, events);
  }
}

function handleMonsterDeath(session, monster, events) {
  const hero = session.state.heroes[session.classId];
  const s = session.stats;
  const fortuneMult = hero.blessing === 3 && hero.blessingFloors > 0 ? 1.25 : 1.0;

  const ichorColor = monster.kind === 'acolyte' || monster.kind === 'stalker'
    ? '#174866'
    : monster.kind === 'weaver'
      ? '#174f38'
      : '#5e1422';
  addDecal(
    session,
    monster.x,
    monster.y,
    monster.rank >= 2 ? 'scorch' : 'ichor',
    ichorColor,
    monster.rank >= 3 ? 1.48 : monster.rank >= 2 ? 1.04 : 0.78
  );

  // Molten elite death explosion visual/hazard pulse (clear 1.1s priming telegraph before erupting!)
  if (monster.affixes.includes('Molten')) {
    session.zones.push({
      kind: 'enemy-molten',
      x: monster.x,
      y: monster.y,
      radius: 2.1,
      born: session.time,
      until: session.time + 1.15,
      tick: 2.0,
      nextTick: session.time + 1.05,
      dmg: Math.round(monster.dmg * 1.15),
      color: '#ff5529',
      telegraph: true,
    });
  }

  // Kill-Streak Momentum (chaining kills within 5.5s scales XP, Creds & Move Speed!)
  const p = session.player;
  p.killStreak = (session.time < p.streakUntil ? p.killStreak : 0) + 1;
  p.streakUntil = session.time + 5.5;
  const streakBonus = 1 + Math.min(0.25, Math.max(0, p.killStreak - 1) * 0.02);
  if (p.killStreak >= 5 && p.killStreak % 5 === 0) {
    addFloatingText(session, p.x, p.y - 0.9, `KILL STREAK ×${p.killStreak}!`, '#ffd147', true);
  }

  // Legendary #2: Supernova Echo on kill
  if (s.legendaries.has(2)) {
    spawnBurst(session, monster.x, monster.y, '#ff7b29', 12, 4.0);
    addFx(session, { kind: 'shockwave', x: monster.x, y: monster.y, radius: 2.6, color: '#ff7b29', life: 0.42 });
    for (const other of session.world.monsters) {
      if (other !== monster && other.hp > 0 && Math.hypot(other.x - monster.x, other.y - monster.y) < 2.6) {
        damageMonster(session, other, Math.round((s.atk + s.mag) * 0.7), { color: '#ff7b29', events, canProc: false });
      }
    }
  }

  if (s.legendaries.has(4) || session.classId === 'necrorigger') {
    session.player.hp = Math.min(s.maxHp, session.player.hp + Math.max(3, Math.round(s.maxHp * 0.035)));
    session.player.flux = Math.min(s.maxFlux, session.player.flux + 5);
  }

  // Class Keystone & Branching Death Triggers
  const st = ensureHeroSkillTree(hero);
  if (session.classId === 'ronin' && st.s0Key > 0 && session.time < (monster.burnUntil || 0)) {
    spawnBurst(session, monster.x, monster.y, '#ff2e7e', 14, 4.2);
    addFx(session, { kind: 'shockwave', x: monster.x, y: monster.y, radius: 2.5, color: '#ff2e7e', life: 0.4 });
    for (const other of session.world.monsters) {
      if (other !== monster && other.hp > 0 && Math.hypot(other.x - monster.x, other.y - monster.y) < 2.5) {
        damageMonster(session, other, Math.max(3, Math.round(s.atk * (0.65 + st.s0Key * 0.25))), { color: '#ff2e7e', events, canProc: false });
      }
    }
  }
  if (session.classId === 'hexslinger' && st.s2Key > 0 && monster.hexStacks > 0) {
    p.cooldowns[2] = Math.max(0, p.cooldowns[2] - st.s2Key * 1.0);
  }
  if (monster.coinMarkedUntil && session.time < monster.coinMarkedUntil) {
    session.world.groundLoot.push({
      id: ++session.entitySeq,
      kind: 'creds',
      amount: Math.max(8, Math.round(monster.creds * 0.9)),
      x: monster.x + (session.rng() - 0.5) * 0.55,
      y: monster.y + (session.rng() - 0.5) * 0.55,
      born: session.time,
    });
  }
  if (session.classId === 'necrorigger') {
    if (st.s1Branch === 1 && monster.plaguedUntil && session.time < monster.plaguedUntil) {
      spawnBurst(session, monster.x, monster.y, '#9bff3b', 14, 4.0);
      addFx(session, { kind: 'shockwave', x: monster.x, y: monster.y, radius: 2.8, color: '#9bff3b', life: 0.42 });
      for (const other of session.world.monsters) {
        if (other !== monster && other.hp > 0 && Math.hypot(other.x - monster.x, other.y - monster.y) < 2.8) {
          other.plaguedUntil = session.time + 3.2;
          damageMonster(session, other, Math.max(3, Math.round(s.mag * 0.85)), { color: '#9bff3b', events, canProc: false });
        }
      }
      const activePlagues = session.zones.filter(z => z.kind === 'plague').length;
      if (activePlagues < 5) {
        session.zones.push({
          kind: 'plague',
          x: monster.x,
          y: monster.y,
          radius: 2.5,
          born: session.time,
          until: session.time + 2.8,
          tick: 0.5,
          nextTick: session.time + 0.25,
          atkScale: 0.2,
          magScale: 0.65,
          healPct: 0.02,
          contagion: true,
          color: '#9bff3b',
        });
      }
    }
    if (st.s2Key > 0) {
      p.flux = Math.min(s.maxFlux, p.flux + st.s2Key * 6);
      p.cooldowns[2] = Math.max(0, p.cooldowns[2] - st.s2Key * 0.45);
      p.ultCd = Math.max(0, (p.ultCd || 0) - st.s2Key * 0.45);
    }
  }

  // Award XP, Renown & Slain records
  const xpGain = Math.round(monster.xp * fortuneMult * streakBonus);
  const renownGain = monster.renown;
  hero.xp = Math.min(MAX_XP, hero.xp + xpGain);
  session.state.records.slain = Math.min(MAX_SLAIN, session.state.records.slain + 1);
  session.state.records.renown = Math.min(MAX_RENOWN, session.state.records.renown + renownGain);
  session.runSlain += 1;
  session.runRenown += renownGain;

  while (hero.level < MAX_LEVEL && hero.xp >= xpForNextLevel(hero.level)) {
    hero.xp -= xpForNextLevel(hero.level);
    hero.level += 1;
    hero.points = Math.min(5000, hero.points + 2);
    st.points = Math.min(5000, st.points + 1);
    recomputeSessionStats(session, false);
    session.player.hp = session.stats.maxHp;
    session.player.flux = session.stats.maxFlux;
    addFloatingText(session, session.player.x, session.player.y - 1.0, `LEVEL UP! LV.${hero.level} (+2 ATTR · +1 SKILL)`, '#ffd147', true);
    spawnBurst(session, session.player.x, session.player.y, '#ffd147', 22, 4.5);
    addFx(session, { kind: 'shockwave', x: session.player.x, y: session.player.y, radius: 3.3, color: '#ffd147', life: 0.92, pillar: true, followPlayer: true });
    events.push('level-up');
  }

  // Drop Creds, Potions & Procedural Gear!
  const credMult = (hero.blessing === 3 && hero.blessingFloors > 0 ? 1.35 : 1.0) * (s.legendaries.has(10) ? 1.5 : 1.0) * streakBonus;
  const creds = Math.max(2, Math.round(monster.creds * credMult * (0.85 + session.rng() * 0.4)));
  session.world.groundLoot.push({
    id: ++session.entitySeq,
    kind: 'creds',
    amount: creds,
    x: monster.x + (session.rng() - 0.5) * 0.5,
    y: monster.y + (session.rng() - 0.5) * 0.5,
    born: session.time,
  });

  if (session.rng() < (monster.rank >= 2 ? 0.55 : 0.18)) {
    session.world.groundLoot.push({
      id: ++session.entitySeq,
      kind: session.rng() < 0.65 ? 'hp-pot' : 'flux-pot',
      x: monster.x + (session.rng() - 0.5) * 0.6,
      y: monster.y + (session.rng() - 0.5) * 0.6,
      born: session.time,
    });
  }

  const dropCount = monster.rank >= 3 ? 3 : monster.rank >= 2 ? 1 + (session.rng() < 0.45 ? 1 : 0) : session.rng() < 0.26 + s.find * 0.002 ? 1 : 0;
  for (let d = 0; d < dropCount; d++) {
    const ilvl = session.world.floor + (monster.rank >= 3 ? 2 : monster.rank >= 2 ? 1 : 0);
    const forceRarity = monster.rank >= 3 && d === 0 ? Math.max(2, Math.min(4, 2 + Math.floor(session.world.floor / 5))) : null;
    const item = rollItem(session.rng, ilvl, {
      magicFind: s.find,
      sourceRank: monster.rank,
      classId: session.classId,
      uid: nextItemUid(hero),
      forceRarity,
    });
    const dropX = monster.x + (session.rng() - 0.5) * 0.9;
    const dropY = monster.y + (session.rng() - 0.5) * 0.9;
    session.world.groundLoot.push({
      id: ++session.entitySeq,
      kind: 'item',
      item,
      x: dropX,
      y: dropY,
      born: session.time,
    });
    recordLootDropEvents(session, item, dropX, dropY, events);
  }

  if (monster.rank >= 3) {
    events.push('boss-defeated');
    session.hitStop = Math.max(session.hitStop || 0, 0.055);
    addFloatingText(session, monster.x, monster.y - 1.1, 'ABYSSAL BOSS VANQUISHED!', '#ff7b29', true);
    addFx(session, { kind: 'shockwave', x: monster.x, y: monster.y, radius: 4.6, color: '#ff7b29', life: 0.82, pillar: true });
    session.shake = Math.max(session.shake, 0.45);
  } else {
    events.push('enemy-down');
  }
}

export function performPrimaryAttack(session, events = []) {
  const p = session.player;
  if (p.primaryCd > 0 || session.defeated || session.world.zone === 'town') return false;
  const def = CLASS_DEFS[session.classId];
  const hero = session.state.heroes[session.classId];
  const st = ensureHeroSkillTree(hero);
  const extraHaste =
    (session.time < p.overdriveUntil ? 35 + (session.classId === 'ronin' ? (st.s2Core || 0) * 8 : 0) : 0) +
    (session.time < p.shrineHasteUntil ? 25 : 0) +
    (session.time < (p.chronoHasteUntil || 0) ? (p.chronoHasteBonus || 20) : 0) +
    (session.time < (p.hyperTriggerUntil || 0) ? 85 : 0) +
    (p.consecratedHaste || 0);
  const hasteFactor = 1 + (session.stats.haste + extraHaste) / 100;
  p.primaryCd = Math.max(0.11, def.primaryCooldown / hasteFactor);
  p.castCount += 1;
  p.comboStep = p.comboWindow > 0 ? (p.comboStep + 1) % 3 : 0;
  p.comboWindow = 1.65;
  const isFinisher = p.comboStep === 2;
  p.attackFinisher = isFinisher;
  p.attackMaxAnim = isFinisher ? 0.32 : 0.24;
  p.attackAnim = p.attackMaxAnim;
  const counterCrit = session.time < (p.guaranteedCritUntil || 0);
  if (counterCrit) p.guaranteedCritUntil = 0;

  const aim = findAimDirection(session, def.range + 1.5);
  p.facingX = aim.dx;
  p.facingY = aim.dy;
  if (aim.target) session.focusTargetId = aim.target.id;

  // Break nearby barrels in swing/shot cone
  for (const prop of session.world.props) {
    if (prop.opened || prop.kind !== 'barrel') continue;
    const dist = Math.hypot(prop.x - p.x, prop.y - p.y);
    if (dist <= Math.max(2.3, def.range * 0.5)) {
      openProp(session, prop, events);
    }
  }

  const twin = session.stats.legendaries.has(6);
  const finMult = isFinisher ? 1.28 : 1.0;
  if (isFinisher) {
    events.push('combo-finisher');
    session.hitStop = Math.max(session.hitStop || 0, 0.032);
  }

  if (def.primaryStyle === 'cleave' || def.primaryStyle === 'hammer') {
    const isHammer = def.primaryStyle === 'hammer';
    const arcRadius = def.range * (isFinisher ? 1.18 : 1.0);
    events.push(isHammer ? 'attack-hammer' : 'attack-blade');
    addSlash(
      session,
      p.x,
      p.y,
      aim.dx,
      aim.dy,
      isHammer ? 'hammer' : 'cleave',
      isFinisher ? def.secondary : def.color,
      arcRadius * (isFinisher ? 1.06 : 0.92),
      isFinisher ? 0.28 : 0.22,
      null,
      null,
      { finisher: isFinisher, swingDir: p.comboStep === 1 ? -1 : 1 }
    );
    spawnBurst(session, p.x + aim.dx * 1.1, p.y + aim.dy * 1.1, def.color, 7, 3.0);
    if (isFinisher) {
      addFx(session, { kind: 'shockwave', x: p.x + aim.dx * (isHammer ? 0.8 : 0.2), y: p.y + aim.dy * (isHammer ? 0.8 : 0.2), radius: arcRadius * 0.95, color: def.secondary, life: 0.32 });
      if (isHammer) {
        addDecal(session, p.x + aim.dx * 0.85, p.y + aim.dy * 0.85, 'cracks', def.secondary, 1.42);
      }
    }

    for (const m of session.world.monsters) {
      if (m.hp <= 0) continue;
      const dx = m.x - p.x;
      const dy = m.y - p.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= arcRadius + m.radius) {
        const dot = (dx / (dist || 1)) * aim.dx + (dy / (dist || 1)) * aim.dy;
        const minDot = isFinisher && !isHammer ? -1.0 : -0.15;
        if (dot >= minDot || dist < 1.2) {
          const hit = rollDamage(session, (isHammer ? 1.28 : 1.32) * finMult, (isHammer ? 0.55 : 0.32) * finMult, { guaranteedCrit: counterCrit, target: m });
          damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: def.color, events });
          if (m.hp > 0) {
            applyKnockback(m, dx || aim.dx, dy || aim.dy, isHammer ? (isFinisher ? 7.8 : 4.8) : (isFinisher ? 5.4 : 2.5));
          }
          if (isFinisher && !isHammer && m.hp > 0) {
            m.burnUntil = Math.max(m.burnUntil, session.time + 2.0);
            m.burnDps = Math.max(m.burnDps, Math.round(session.stats.atk * 0.35));
          }
          if (isHammer && m.hp > 0 && isFinisher && m.rank < 3) {
            m.stunUntil = Math.max(m.stunUntil, session.time + 0.45);
          }
        }
      }
    }
    if (isHammer) {
      const momentumWard = isFinisher && st.s0Key > 0 ? Math.round(session.stats.maxHp * 0.08) : 0;
      const wardGain = (6 + Math.round(session.stats.def * 0.15)) * (isFinisher ? 2 : 1) + momentumWard;
      p.ward = Math.min(Math.round(session.stats.maxHp * 0.65), p.ward + wardGain);
    }
    const oniActive = session.classId === 'ronin' && session.time < (p.oniFuryUntil || 0);
    const relentlessWave = isFinisher && session.classId === 'ronin' && st.s2Key > 0;
    if (relentlessWave) {
      p.flux = Math.min(session.stats.maxFlux, p.flux + st.s2Key * 6);
    }
    if (oniActive) {
      const baseA = Math.atan2(aim.dy, aim.dx);
      for (const sOff of [-0.22, 0, 0.22]) {
        const ang = baseA + sOff;
        session.projectiles.push({
          x: p.x + Math.cos(ang) * 0.6,
          y: p.y + Math.sin(ang) * 0.6,
          vx: Math.cos(ang) * 12.2,
          vy: Math.sin(ang) * 12.2,
          radius: 0.48,
          life: 0.54,
          pierce: 4,
          hitIds: new Set(),
          atkScale: 0.85 * finMult,
          magScale: 0.4 * finMult,
          guaranteedCrit: counterCrit,
          color: '#ff4733',
          kind: 'wave',
        });
      }
    } else if (session.time < p.overdriveUntil || twin || relentlessWave) {
      session.projectiles.push({
        x: p.x + aim.dx * 0.6,
        y: p.y + aim.dy * 0.6,
        vx: aim.dx * 11.5,
        vy: aim.dy * 11.5,
        radius: 0.45,
        life: 0.5,
        pierce: 3,
        hitIds: new Set(),
        atkScale: 0.78 * finMult,
        magScale: 0.35 * finMult,
        guaranteedCrit: counterCrit,
        color: relentlessWave ? '#ff7b29' : def.secondary,
        kind: 'wave',
      });
    }
  } else {
    const style = def.primaryStyle;
    events.push(style === 'revolver' ? 'attack-gun' : 'attack-bolt');
    addSlash(
      session,
      p.x + aim.dx * 0.45,
      p.y + aim.dy * 0.45,
      aim.dx,
      aim.dy,
      'muzzle',
      isFinisher ? def.secondary : def.color,
      isFinisher ? 1.28 : 0.96,
      isFinisher ? 0.17 : 0.14,
      null,
      null,
      { finisher: isFinisher, handSide: isFinisher ? 0 : (p.castCount % 2 === 0 ? 1 : -1) }
    );
    const hyperActive = style === 'revolver' && session.time < (p.hyperTriggerUntil || 0);
    const extraRevolver = (isFinisher && style === 'revolver' ? 1 : 0) + (hyperActive ? 1 : 0);
    const count = (twin ? 2 : 1) + extraRevolver;
    for (let i = 0; i < count; i++) {
      const spread = count === 1 ? 0 : (i - (count - 1) / 2) * 0.11;
      const ca = Math.cos(spread);
      const sa = Math.sin(spread);
      const spd = isFinisher || hyperActive ? 14.2 : 12.8;
      const vx = (aim.dx * ca - aim.dy * sa) * spd;
      const vy = (aim.dx * sa + aim.dy * ca) * spd;
      session.projectiles.push({
        x: p.x + aim.dx * 0.45,
        y: p.y + aim.dy * 0.45,
        vx,
        vy,
        radius: isFinisher && style !== 'revolver' ? 0.36 : 0.28,
        life: 0.74,
        pierce: (style === 'bolt' ? 2 : 1) + (isFinisher && style !== 'revolver' ? 1 : 0) + (hyperActive ? 1 : 0),
        finisher: isFinisher,
        guaranteedCrit: counterCrit,
        hitIds: new Set(),
        atkScale: (style === 'revolver' ? 1.22 : 0.4) * (style === 'revolver' && isFinisher ? 0.85 : finMult),
        magScale: (style === 'revolver' ? 0.35 : 1.18) * (style === 'revolver' && isFinisher ? 0.85 : finMult),
        color: hyperActive ? '#2dffb5' : isFinisher ? def.secondary : def.color,
        kind: style,
      });
    }
    // Necro-Rigger 3rd-hit finisher orders all Wraith-Drones to unleash an immediate synchronized volley!
    if (isFinisher && session.classId === 'necrorigger') {
      for (const d of session.drones) {
        d.fireCd = Math.min(d.fireCd, 0.03);
      }
    }
    const chainInterval = session.classId === 'technomancer' && st.s2Key > 0 ? 4 : 5;
    if (session.classId === 'technomancer' && p.castCount % chainInterval === 0) {
      let chains = 0;
      const maxChains = 2 + (st.s2Key || 0);
      let prevX = p.x;
      let prevY = p.y;
      for (const m of session.world.monsters) {
        if (m.hp > 0 && Math.hypot(m.x - p.x, m.y - p.y) < 7.2 && chains < maxChains) {
          addFx(session, { kind: 'lightning', x1: prevX, y1: prevY, x2: m.x, y2: m.y, color: '#22e6ff', life: 0.24 });
          prevX = m.x;
          prevY = m.y;
          const hit = rollDamage(session, 0.2, 0.85, { target: m });
          damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: '#22e6ff', events });
          chains++;
        }
      }
    }
  }
  return true;
}

export function performEvade(session, dirX = null, dirY = null, events = []) {
  const p = session.player;
  if (session.defeated || p.evadeCharges < 1 || p.evadeLock > 0) return false;

  let dx = 0;
  let dy = 0;
  if (Number.isFinite(dirX) && Number.isFinite(dirY) && Math.hypot(dirX, dirY) > 0.05) {
    const l = Math.hypot(dirX, dirY);
    dx = dirX / l;
    dy = dirY / l;
  } else if (session.aimExplicit && Number.isFinite(p.aimX) && Number.isFinite(p.aimY) && Math.hypot(p.aimX - p.x, p.aimY - p.y) > 0.15) {
    const rx = p.aimX - p.x;
    const ry = p.aimY - p.y;
    const l = Math.hypot(rx, ry);
    dx = rx / l;
    dy = ry / l;
  } else {
    const l = Math.hypot(p.facingX, p.facingY) || 1;
    dx = p.facingX / l;
    dy = p.facingY / l;
  }

  p.evadeCharges -= 1;
  p.evadeLock = 0.28;
  session.hitStop = 0;
  const hero = session.state.heroes[session.classId];
  const st = ensureHeroSkillTree(hero);
  if (p.evadeRecharge <= 0) {
    const cdrFactor = (1 - Math.min(0.45, session.stats.cdr / 100)) * (1 - (session.stats.evadeCdr || 0));
    p.evadeRecharge = Math.max(1.35, p.evadeCdDuration * cdrFactor);
  }
  p.chillUntil = 0;
  p.invulnUntil = Math.max(p.invulnUntil, session.time + 0.30);
  p.evadeWindowUntil = session.time + 0.32;
  p.speedSurgeUntil = Math.max(p.speedSurgeUntil, session.time + 1.15);
  p.skillAnim = 0.26;
  p.skillMaxAnim = 0.26;
  p.skillPose = 'dash';
  p.facingX = dx;
  p.facingY = dy;
  session.walkPath = [];
  session.walkGoalKey = '';

  const startX = p.x;
  const startY = p.y;
  dashPlayer(session, dx, dy, 3.25, true);
  const def = CLASS_DEFS[session.classId];
  addFx(session, { kind: 'shockwave', x: startX, y: startY, radius: 1.45, color: def.color, life: 0.28 });
  addSlash(session, startX, startY, dx, dy, 'blink', def.color, 1.35, 0.28, p.x, p.y);

  // Keystone Evade Triggers
  if (session.classId === 'technomancer' && st.s1Key > 0) {
    p.flux = Math.min(session.stats.maxFlux, p.flux + st.s1Key * 12);
    p.chronoHasteUntil = Math.max(p.chronoHasteUntil || 0, session.time + 3.0);
    p.chronoHasteBonus = st.s1Key >= 2 ? 38 : 20;
  } else if (session.classId === 'ronin' && st.s1Key >= 2 && session.world.zone === 'dungeon') {
    const aim = findAimDirection(session, 8.0);
    const baseA = Math.atan2(aim.dy, aim.dx);
    for (const sOff of [-0.12, 0.12]) {
      const a = baseA + sOff;
      session.projectiles.push({
        x: p.x,
        y: p.y,
        vx: Math.cos(a) * 15.0,
        vy: Math.sin(a) * 15.0,
        radius: 0.24,
        life: 0.55,
        pierce: 3,
        hitIds: new Set(),
        atkScale: 0.85,
        magScale: 0.25,
        guaranteedCrit: true,
        color: '#00f5d4',
        kind: 'fan',
      });
    }
  } else if (session.classId === 'hexslinger' && st.s1Key > 0) {
    p.guaranteedCritUntil = Math.max(p.guaranteedCritUntil || 0, session.time + (st.s1Key >= 2 ? 2.6 : 1.5));
  }

  events.push('evade');
  return true;
}

function setOrbitals(session, kind, count, { orbitR = 2.0, spin = 5.4, duration = 6.0, atkScale = 0.65, magScale = 0.65, color = '#3bf0ff', zapChain = false } = {}) {
  session.orbitals = (session.orbitals || []).filter(o => o.kind !== kind);
  for (let i = 0; i < count; i++) {
    session.orbitals.push({
      id: ++session.entitySeq,
      kind,
      angle: (Math.PI * 2 * i) / count,
      orbitR,
      spin,
      x: session.player.x,
      y: session.player.y,
      until: session.time + duration,
      tick: session.time + (i * 0.06),
      atkScale,
      magScale,
      zapChain,
      color,
    });
  }
}

function triggerSunSmiteAt(session, tx, ty, { radius = 3.0, atkScale = 1.5, magScale = 2.8, zoneDur = 5.0, trackEnemies = 0, color = '#ffd166', events = [] } = {}) {
  const cx = Math.max(2, Math.min(session.world.width - 2, tx));
  const cy = Math.max(2, Math.min(session.world.height - 2, ty));
  addSlash(session, cx, cy, 0, 1, 'smite', color, radius, 0.55);
  addFx(session, { kind: 'shockwave', x: cx, y: cy, radius: radius + 0.2, color, life: 0.56, pillar: true });
  addDecal(session, cx, cy, 'cracks', color, radius * 0.62);
  spawnBurst(session, cx, cy, '#ffbe3b', 18, 4.8);
  for (const m of session.world.monsters) {
    if (m.hp <= 0) continue;
    if (Math.hypot(m.x - cx, m.y - cy) <= radius + m.radius) {
      const hit = rollDamage(session, atkScale, magScale, { target: m });
      damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: '#ffbe3b', events });
      if (m.hp > 0) applyKnockback(m, m.x - cx, m.y - cy, 5.5);
    }
  }
  if (zoneDur > 0) {
    session.zones.push({
      kind: 'consecrate',
      x: cx,
      y: cy,
      radius: radius * 0.96,
      born: session.time,
      until: session.time + zoneDur,
      tick: 0.45,
      nextTick: session.time + 0.35,
      atkScale: 0.35 * (atkScale / 1.5),
      magScale: 0.68 * (magScale / 2.8),
      healPct: 0.045,
      trackEnemies,
      color: trackEnemies > 0 ? '#ffe885' : '#ffbe3b',
    });
  }
}

export function castClassSkill(session, slotIndex, events = []) {
  const p = session.player;
  if (session.defeated || slotIndex < 0 || slotIndex > 2) return false;
  if (p.cooldowns[slotIndex] > 0) return false;
  const hero = session.state.heroes[session.classId];
  const st = ensureHeroSkillTree(hero);
  const spec = effectiveSkillSpec(hero, session.classId, slotIndex);
  if (p.flux < spec.cost) {
    addFloatingText(session, p.x, p.y - 0.6, 'NEED FLUX', '#3bf0ff');
    return false;
  }
  if (session.world.zone === 'town' && !(session.classId === 'necrorigger' && slotIndex === 0)) {
    addFloatingText(session, p.x, p.y - 0.6, 'SAFE ZONE · ENTER BREACH', '#ffd147');
    return false;
  }

  p.flux = Math.max(0, p.flux - spec.cost);
  const cdrFactor = 1 - Math.min(0.55, session.stats.cdr / 100);
  p.cooldowns[slotIndex] = Math.max(0.75, spec.cd * cdrFactor);
  p.skillAnim = 0.38;
  p.skillMaxAnim = 0.38;
  p.skillPose = 'cast';
  const aim = findAimDirection(session, 9.5);
  p.facingX = aim.dx;
  p.facingY = aim.dy;
  const pm = spec.powerMult;
  const morph = spec.morph;

  // Legendary #8: Starfall Conduit on skill cast
  if (session.stats.legendaries.has(8) && aim.target) {
    const meteor = rollDamage(session, 0.8, 0.9, { target: aim.target });
    addFx(session, { kind: 'shockwave', x: aim.target.x, y: aim.target.y, radius: 1.9, color: '#ffd147', life: 0.44, pillar: true });
    damageMonster(session, aim.target, meteor.amount, { isCrit: meteor.isCrit, color: '#ffd147', events });
  }

  // Technomancer Keystone s0Key: Astral Twincast (3 homing star-shards)
  if (session.classId === 'technomancer' && st.s0Key > 0 && session.world.zone === 'dungeon' && session.rng() < st.s0Key * 0.3) {
    const baseA = Math.atan2(aim.dy, aim.dx);
    for (let k = -1; k <= 1; k++) {
      const a = baseA + k * 0.35;
      session.projectiles.push({
        x: p.x + Math.cos(a) * 0.4,
        y: p.y + Math.sin(a) * 0.4,
        vx: Math.cos(a) * 11.2,
        vy: Math.sin(a) * 11.2,
        radius: 0.26,
        life: 0.95,
        pierce: 1,
        homing: 8.2,
        hitIds: new Set(),
        atkScale: 0.25,
        magScale: 0.92,
        color: '#ff7be5',
        kind: 'bolt',
      });
    }
  }

  if (session.classId === 'technomancer') {
    if (slotIndex === 0) {
      p.skillPose = 'nova-hurl';
      addSlash(session, p.x + aim.dx * 0.5, p.y + aim.dy * 0.5, aim.dx, aim.dy, 'muzzle', morph === 2 ? '#5ceeff' : morph === 1 ? '#ff8533' : '#ff3ec9', 1.45, 0.2, null, null, { finisher: true });
      if (morph === 2) {
        // Cryo-Comet Lance: hyper-velocity piercing glacial spear that freezes foes solid
        session.projectiles.push({
          x: p.x + aim.dx * 0.55,
          y: p.y + aim.dy * 0.55,
          vx: aim.dx * 14.2,
          vy: aim.dy * 14.2,
          radius: 0.52,
          life: 0.65,
          pierce: 6,
          explodeRadius: 2.7,
          freezeDur: 1.5,
          hitIds: new Set(),
          atkScale: 0.85 * pm,
          magScale: 2.65 * pm,
          color: '#5ceeff',
          kind: 'cryocomet',
        });
        events.push('skill-cryo');
      } else {
        // Plasma Supernova OR Morph A: Cluster Star-Burst (5 radial solar bomblets)
        session.projectiles.push({
          x: p.x + aim.dx * 0.5,
          y: p.y + aim.dy * 0.5,
          vx: aim.dx * 8.8,
          vy: aim.dy * 8.8,
          radius: 0.48,
          life: 0.68,
          pierce: 1,
          explodeRadius: morph === 1 ? 2.6 : 2.8 + spec.coreRank * 0.18,
          clusterSplit: morph === 1 ? 5 : 0,
          burnDps: Math.round(session.stats.mag * 0.55 * pm),
          hitIds: new Set(),
          atkScale: 0.9 * pm,
          magScale: 2.55 * pm,
          color: morph === 1 ? '#ff8533' : '#ff3ec9',
          kind: 'supernova',
        });
        events.push('skill-nova');
      }
    } else if (slotIndex === 1) {
      p.skillPose = 'blink';
      const startX = p.x;
      const startY = p.y;
      stunAround(session, p.x, p.y, 2.2, 1.2, events, pm);
      addFx(session, { kind: 'shockwave', x: startX, y: startY, radius: 2.1, color: spec.color, life: 0.34 });
      if (morph === 1) {
        // Mirror Decoy Singularity: 3D Animated Hologram Clone at origin
        session.allies.push({
          id: ++session.entitySeq,
          kind: 'decoy',
          classId: session.classId,
          x: startX,
          y: startY,
          facingX: aim.dx,
          facingY: aim.dy,
          born: session.time,
          until: session.time + 3.2,
          pulseCd: 0.55,
          powerMult: pm,
          color: '#ff3ec9',
        });
      }
      dashPlayer(session, aim.dx, aim.dy, 4.6 + spec.coreRank * 0.4, true);
      addSlash(session, startX, startY, aim.dx, aim.dy, 'blink', spec.color, 2.2, 0.34, p.x, p.y);
      addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 2.1, color: spec.color, life: 0.34 });
      stunAround(session, p.x, p.y, 2.2, 1.2, events, pm);
      if (morph === 2) {
        // Volt-Storm Surge: 3 orbiting 3D Tesla Storm Spheres
        setOrbitals(session, 'volt', 3, {
          orbitR: 1.85,
          spin: 4.8,
          duration: 5.5,
          atkScale: 0.25 * pm,
          magScale: 0.95 * pm,
          zapChain: true,
          color: '#38f8ff',
        });
      }
      if (st.s1Key > 0) {
        p.flux = Math.min(session.stats.maxFlux, p.flux + st.s1Key * 12);
        p.chronoHasteUntil = Math.max(p.chronoHasteUntil || 0, session.time + 3.0);
        p.chronoHasteBonus = st.s1Key >= 2 ? 38 : 20;
      }
      p.invulnUntil = Math.max(p.invulnUntil, session.time + 0.35);
      events.push('skill-blink');
    } else {
      p.skillPose = 'summon-rite';
      // Singularity Rift / Quasar Collapse / Binary Pulsar Orbit
      const dist = Math.min(4.8, Math.hypot(aim.tx - p.x, aim.ty - p.y) || 4.0);
      const tx = p.x + aim.dx * dist;
      const ty = p.y + aim.dy * dist;
      const baseR = 3.3 * (1 + spec.coreRank * 0.1);
      if (morph === 2) {
        // Binary Pulsar Orbit: TWO linked twin singularities side-by-side
        const px = -aim.dy * 1.65;
        const py = aim.dx * 1.65;
        const c1x = Math.max(2, Math.min(session.world.width - 2, tx + px));
        const c1y = Math.max(2, Math.min(session.world.height - 2, ty + py));
        const c2x = Math.max(2, Math.min(session.world.width - 2, tx - px));
        const c2y = Math.max(2, Math.min(session.world.height - 2, ty - py));
        const pairId = ++session.entitySeq;
        for (const [cx, cy, col] of [[c1x, c1y, '#38f8ff'], [c2x, c2y, '#ff3ec9']]) {
          session.zones.push({
            kind: 'singularity',
            x: cx,
            y: cy,
            radius: baseR * 0.78,
            born: session.time,
            until: session.time + 4.4,
            tick: 0.35,
            nextTick: session.time + 0.1,
            atkScale: 0.22 * pm,
            magScale: 0.78 * pm,
            pull: 3.8,
            pairId,
            color: col,
          });
          addFx(session, { kind: 'shockwave', x: cx, y: cy, radius: baseR * 0.8, color: col, life: 0.38 });
        }
        addFx(session, { kind: 'lightning', x1: c1x, y1: c1y, x2: c2x, y2: c2y, color: '#ffffff', life: 0.42 });
      } else {
        const zx = Math.max(2, Math.min(session.world.width - 2, tx));
        const zy = Math.max(2, Math.min(session.world.height - 2, ty));
        session.zones.push({
          kind: 'singularity',
          x: zx,
          y: zy,
          radius: baseR,
          born: session.time,
          until: session.time + 4.2,
          tick: 0.35,
          nextTick: session.time + 0.1,
          atkScale: 0.25 * pm,
          magScale: 0.85 * pm,
          pull: morph === 1 ? 5.0 : 3.4,
          implodeOnEnd: morph === 1,
          implodeMult: pm,
          color: morph === 1 ? '#e07bff' : '#9b5cff',
        });
        addFx(session, { kind: 'shockwave', x: zx, y: zy, radius: baseR, color: morph === 1 ? '#e07bff' : '#9b5cff', life: 0.38 });
      }
      events.push('skill-rift');
    }
  } else if (session.classId === 'ronin') {
    if (slotIndex === 0) {
      p.skillPose = 'iaido';
      const startX = p.x;
      const startY = p.y;
      dashPlayer(session, aim.dx, aim.dy, 4.9, true);
      addSlash(session, startX, startY, aim.dx, aim.dy, 'dash', spec.color, 1.45, 0.34, p.x, p.y);
      p.invulnUntil = Math.max(p.invulnUntil, session.time + 0.32);
      let refundTrigger = false;
      for (const m of session.world.monsters) {
        if (m.hp <= 0) continue;
        if (distToSegment(m.x, m.y, startX, startY, p.x, p.y) <= 1.38 + m.radius) {
          const hit = rollDamage(session, 2.35 * pm, 0.6 * pm, { guaranteedCrit: true, target: m });
          damageMonster(session, m, hit.amount, { isCrit: true, color: spec.color, events });
          if (m.hp <= 0 || m.rank >= 3) refundTrigger = true;
        }
      }
      if (morph === 1) {
        // Cross-Cut Blood Lotus: 3D Twin X-Slash at destination + 65% cooldown refund on kill/boss
        addSlash(session, p.x, p.y, aim.dx, aim.dy, 'xslash', '#ff3864', 2.55, 0.42);
        addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 2.45, color: '#ff3864', life: 0.38 });
        for (const m of session.world.monsters) {
          if (m.hp <= 0) continue;
          if (Math.hypot(m.x - p.x, m.y - p.y) <= 2.4 + m.radius) {
            const xHit = rollDamage(session, 1.45 * pm, 0.45 * pm, { guaranteedCrit: true, target: m });
            damageMonster(session, m, xHit.amount, { isCrit: true, color: '#ff3864', events });
            if (m.hp <= 0 || m.rank >= 3) refundTrigger = true;
          }
        }
        if (refundTrigger) {
          p.cooldowns[0] *= 0.35;
          addFloatingText(session, p.x, p.y - 0.85, 'BLOOD LOTUS RESET!', '#ff3864');
        }
      } else if (morph === 2) {
        // Thunder-Step Severance: 3 chained delayed 3D Lightning Shock-Pillars along dash wake
        for (let step = 1; step <= 3; step++) {
          const frac = step / 3;
          session.delayedStrikes.push({
            born: session.time,
            at: session.time + step * 0.14,
            x: startX + (p.x - startX) * frac,
            y: startY + (p.y - startY) * frac,
            radius: 1.95,
            atkScale: 1.15 * pm,
            magScale: 0.75 * pm,
            stun: 1.25,
            pillar: true,
            color: '#3bf0ff',
          });
        }
      }
      events.push('skill-dash');
    } else if (slotIndex === 1) {
      p.skillPose = morph === 2 ? 'pirouette' : 'iaido';
      if (morph === 2) {
        // Shuriken Saw-Ring: 4 orbiting 3D Neon Chakram Saw-Blades
        setOrbitals(session, 'chakram', 4, {
          orbitR: 2.2,
          spin: 6.4,
          duration: 6.0 + spec.coreRank * 0.4,
          atkScale: 0.82 * pm,
          magScale: 0.28 * pm,
          color: '#00f5d4',
        });
        p.speedSurgeUntil = Math.max(p.speedSurgeUntil, session.time + 3.0);
        addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 2.5, color: '#00f5d4', life: 0.38, followPlayer: true });
      } else {
        // Blade Tempest OR Morph A: Vacuum Razor Cyclone
        p.whirlwindUntil = session.time + 2.2 + spec.coreRank * 0.3;
        p.whirlwindTick = session.time;
        p.whirlwindVacuum = morph === 1;
        p.whirlwindMult = pm;
        if (morph === 1) {
          p.ward = Math.max(p.ward, Math.round(session.stats.maxHp * 0.3));
        }
        addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: morph === 1 ? 3.2 : 2.5, color: morph === 1 ? '#c95bff' : '#3bf0ff', life: 0.4, followPlayer: true });
      }
      events.push('skill-whirlwind');
    } else {
      p.skillPose = 'smite-call';
      p.skillAnim = 0.42;
      p.skillMaxAnim = 0.42;
      const dur = 6.0 + spec.coreRank * 1.0;
      p.overdriveUntil = session.time + dur;
      if (morph === 1) {
        // Crimson Oni Avatar: Triple-fan fiery slash waves + 25% Life-Leech
        p.oniFuryUntil = session.time + dur;
        spawnBurst(session, p.x, p.y, '#ff4733', 24, 4.6);
        addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 3.4, color: '#ff4733', life: 0.65, pillar: true, followPlayer: true });
        addFloatingText(session, p.x, p.y - 0.85, 'CRIMSON ONI AVATAR!', '#ff4733', true);
      } else if (morph === 2) {
        // Mirage Clone Protocol: Summon 2 flanking 3D Holo-Ronin Clones
        session.allies = session.allies.filter(a => a.kind !== 'mirage');
        for (let c = 0; c < 2; c++) {
          const ang = c * Math.PI;
          session.allies.push({
            id: ++session.entitySeq,
            kind: 'mirage',
            classId: 'ronin',
            slot: c,
            x: p.x + Math.cos(ang) * 1.4,
            y: p.y + Math.sin(ang) * 1.4,
            facingX: aim.dx,
            facingY: aim.dy,
            born: session.time,
            until: session.time + 7.0,
            fireCd: 0.25 + c * 0.22,
            powerMult: pm,
            color: '#3bf0ff',
          });
        }
        addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 3.1, color: '#3bf0ff', life: 0.55, pillar: true, followPlayer: true });
        addFloatingText(session, p.x, p.y - 0.85, 'MIRAGE CLONES DEPLOYED!', '#3bf0ff', true);
      } else {
        spawnBurst(session, p.x, p.y, '#ff2e7e', 18, 4.0);
        addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 3.0, color: '#ff2e7e', life: 0.58, pillar: true, followPlayer: true });
        addFloatingText(session, p.x, p.y - 0.8, 'DRAGON OVERDRIVE!', '#ff2e7e', true);
      }
      events.push('skill-overdrive');
    }
  } else if (session.classId === 'paladin') {
    if (slotIndex === 0) {
      p.skillPose = 'leap-slam';
      p.skillAnim = 0.42;
      p.skillMaxAnim = 0.42;
      dashPlayer(session, aim.dx, aim.dy, 2.2, false);
      if (morph === 2) {
        // Graviton Anchor Pull: Yank nearby foes inward with magnetic tethers + Ward per hit
        let pulled = 0;
        for (const m of session.world.monsters) {
          if (m.hp <= 0) continue;
          const d = Math.hypot(m.x - p.x, m.y - p.y);
          if (d <= 4.8 + m.radius && d > 0.7) {
            addFx(session, { kind: 'lightning', x1: p.x, y1: p.y, x2: m.x, y2: m.y, color: '#4ef2ff', life: 0.28 });
            const nx = p.x + ((m.x - p.x) / d) * 1.25;
            const ny = p.y + ((m.y - p.y) / d) * 1.25;
            if (isWalkable(session.world, nx, ny, m.radius)) {
              m.x = nx;
              m.y = ny;
            }
            pulled++;
          }
        }
        if (pulled > 0) {
          p.ward = Math.min(session.stats.maxHp, p.ward + Math.round(session.stats.maxHp * 0.08 * pulled));
        }
      }
      session.shake = Math.max(session.shake, 0.32);
      session.hitStop = Math.max(session.hitStop || 0, 0.038);
      addSlash(session, p.x, p.y, aim.dx, aim.dy, 'slam', spec.color, 3.25, 0.38);
      addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 3.3, color: spec.color, life: 0.46 });
      addDecal(session, p.x, p.y, 'cracks', spec.color, 1.85);
      spawnBurst(session, p.x, p.y, spec.color, 20, 4.2);
      const stunDur = 1.6 + spec.coreRank * 0.25;
      for (const m of session.world.monsters) {
        if (m.hp <= 0) continue;
        if (Math.hypot(m.x - p.x, m.y - p.y) <= 3.15 + m.radius) {
          const hit = rollDamage(session, 2.2 * pm, 1.2 * pm, { target: m });
          m.stunUntil = Math.max(m.stunUntil, session.time + stunDur);
          damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: spec.color, events });
          if (m.hp > 0 && morph !== 2) applyKnockback(m, m.x - p.x, m.y - p.y, 7.2);
        }
      }
      if (morph === 1) {
        // Tectonic Magma Fissure: 3 cascading 3D Solar Eruption Pillars forward
        for (let step = 1; step <= 3; step++) {
          const fx = p.x + aim.dx * (1.8 + step * 1.55);
          const fy = p.y + aim.dy * (1.8 + step * 1.55);
          if (isWalkable(session.world, fx, fy, 0.25)) {
            session.delayedStrikes.push({
              born: session.time,
              at: session.time + step * 0.12,
              x: fx,
              y: fy,
              radius: 1.9,
              atkScale: 1.35 * pm,
              magScale: 0.95 * pm,
              burnDps: Math.round((session.stats.atk + session.stats.mag) * 0.32),
              pillar: true,
              color: '#ff7b29',
            });
          }
        }
      }
      events.push('skill-slam');
    } else if (slotIndex === 1) {
      p.skillPose = 'smite-call';
      const wardCap = 0.45 + spec.coreRank * 0.1;
      p.ward = Math.max(p.ward, Math.round(session.stats.maxHp * wardCap));
      p.radiantUntil = session.time + 6.0;
      p.radiantTick = session.time;
      p.radiantMult = pm;
      if (morph === 1) {
        // Supernova Retribution: Golden 4.4m Ward-Shatter Pillar
        addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 4.4, color: '#ffd166', life: 0.62, pillar: true, followPlayer: true });
        spawnBurst(session, p.x, p.y, '#ffd166', 24, 5.0);
        session.shake = Math.max(session.shake, 0.34);
        const defBonus = Math.round(session.stats.def * 1.25 + session.stats.maxHp * 0.08);
        for (const m of session.world.monsters) {
          if (m.hp > 0 && Math.hypot(m.x - p.x, m.y - p.y) <= 4.3 + m.radius) {
            const hit = rollDamage(session, 1.35 * pm, 1.75 * pm, { target: m });
            damageMonster(session, m, hit.amount + defBonus, { isCrit: hit.isCrit, color: '#ffd166', events });
            if (m.hp > 0) applyKnockback(m, m.x - p.x, m.y - p.y, 6.8);
          }
        }
        addFloatingText(session, p.x, p.y - 0.8, 'SUPERNOVA RETRIBUTION!', '#ffd166', true);
      } else if (morph === 2) {
        // Blessed Reactor Hammers: 3 orbiting 3D Golden Warhammers
        setOrbitals(session, 'hammer', 3, {
          orbitR: 2.15,
          spin: 4.5,
          duration: 6.5,
          atkScale: 0.95 * pm,
          magScale: 0.65 * pm,
          color: '#ffd166',
        });
        addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 2.8, color: '#66f7ff', life: 0.5, followPlayer: true });
        addFloatingText(session, p.x, p.y - 0.75, 'BLESSED HAMMERS!', '#ffd166', true);
      } else {
        addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 2.8, color: '#4ef2ff', life: 0.5, followPlayer: true });
        addFloatingText(session, p.x, p.y - 0.7, 'AEGIS BARRIER', '#4ef2ff', true);
      }
      events.push('skill-barrier');
    } else {
      p.skillPose = 'smite-call';
      p.skillAnim = 0.42;
      p.skillMaxAnim = 0.42;
      const tx = aim.target ? aim.target.x : p.x + aim.dx * 3.8;
      const ty = aim.target ? aim.target.y : p.y + aim.dy * 3.8;
      const zoneDur = 5.0 + spec.coreRank * 1.0;
      session.shake = Math.max(session.shake, 0.38);
      session.hitStop = Math.max(session.hitStop || 0, 0.04);
      if (morph === 2) {
        // Trinity Cathedral Array: 3 linked Orbital Pillars in a sacred triangle
        const pts = [];
        for (let k = 0; k < 3; k++) {
          const a = (Math.PI * 2 * k) / 3 - Math.PI / 2;
          const sx = tx + Math.cos(a) * 1.85;
          const sy = ty + Math.sin(a) * 1.85;
          pts.push({ x: sx, y: sy });
          triggerSunSmiteAt(session, sx, sy, {
            radius: 2.25,
            atkScale: 1.15 * pm,
            magScale: 2.05 * pm,
            zoneDur: k === 0 ? zoneDur : 0,
            color: '#ff9e3b',
            events,
          });
        }
        for (let k = 0; k < 3; k++) {
          const n = pts[(k + 1) % 3];
          addFx(session, { kind: 'lightning', x1: pts[k].x, y1: pts[k].y, x2: n.x, y2: n.y, color: '#ffd166', life: 0.55 });
        }
      } else {
        // Base OR Morph A: Walking Heaven-Beam (glides across floor chasing threats!)
        triggerSunSmiteAt(session, tx, ty, {
          radius: 3.0,
          atkScale: 1.5 * pm,
          magScale: 2.8 * pm,
          zoneDur: morph === 1 ? zoneDur + 1.0 : zoneDur,
          trackEnemies: morph === 1 ? 3.1 : 0,
          color: morph === 1 ? '#ffe885' : '#ffd166',
          events,
        });
      }
      events.push('skill-smite');
    }
  } else if (session.classId === 'hexslinger') {
    if (slotIndex === 0) {
      p.skillPose = morph === 1 ? 'pirouette' : 'fan-fire';
      const baseAngle = Math.atan2(aim.dy, aim.dx);
      if (morph === 1) {
        // Bullet-Time Pirouette: 12-round 360° spiral blossom + untargetable spin
        p.invulnUntil = Math.max(p.invulnUntil, session.time + 0.36);
        p.speedSurgeUntil = Math.max(p.speedSurgeUntil, session.time + 2.2);
        addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 2.4, color: '#ff5cd6', life: 0.36, followPlayer: true });
        for (let i = 0; i < 12; i++) {
          const ang = baseAngle + (Math.PI * 2 * i) / 12;
          session.projectiles.push({
            x: p.x + Math.cos(ang) * 0.42,
            y: p.y + Math.sin(ang) * 0.42,
            vx: Math.cos(ang) * 13.8,
            vy: Math.sin(ang) * 13.8,
            radius: 0.27,
            life: 0.62,
            pierce: 4,
            detonateHex: true,
            hitIds: new Set(),
            atkScale: 0.92 * pm,
            magScale: 0.48 * pm,
            color: i % 2 === 0 ? '#ff5cd6' : '#2dffb5',
            kind: 'fan',
          });
        }
      } else if (morph === 2) {
        // Eldritch Seeker Volley: 6 curved 3D Homing Occult Bolts
        addSlash(session, p.x + aim.dx * 0.45, p.y + aim.dy * 0.45, aim.dx, aim.dy, 'muzzle', '#2dffb5', 1.35, 0.18);
        for (let i = 0; i < 6; i++) {
          const ang = baseAngle + (i - 2.5) * 0.28;
          session.projectiles.push({
            x: p.x + Math.cos(ang) * 0.42,
            y: p.y + Math.sin(ang) * 0.42,
            vx: Math.cos(ang) * 11.4,
            vy: Math.sin(ang) * 11.4,
            radius: 0.28,
            life: 1.05,
            pierce: 1,
            homing: 8.8,
            hexAdd: 2,
            detonateHex: true,
            hitIds: new Set(),
            atkScale: 1.05 * pm,
            magScale: 0.58 * pm,
            color: '#2dffb5',
            kind: 'seeker',
          });
        }
      } else {
        addSlash(session, p.x + aim.dx * 0.45, p.y + aim.dy * 0.45, aim.dx, aim.dy, 'muzzle', '#b86bff', 1.35, 0.18);
        for (let i = -3; i <= 3; i++) {
          const ang = baseAngle + i * 0.13;
          session.projectiles.push({
            x: p.x + Math.cos(ang) * 0.4,
            y: p.y + Math.sin(ang) * 0.4,
            vx: Math.cos(ang) * 13.5,
            vy: Math.sin(ang) * 13.5,
            radius: 0.25,
            life: 0.58,
            pierce: 3,
            detonateHex: true,
            hitIds: new Set(),
            atkScale: 0.95 * pm,
            magScale: 0.48 * pm,
            color: '#b86bff',
            kind: 'fan',
          });
        }
      }
      events.push('skill-fan');
    } else if (slotIndex === 1) {
      p.skillPose = 'blink';
      const startX = p.x;
      const startY = p.y;
      if (morph === 1) {
        // Clockwork Hex-Turret: Autonomous 3D Twin-Barrel Turret Rig
        const activeTurrets = session.allies.filter(a => a.kind === 'turret');
        if (activeTurrets.length >= 2) {
          const idx = session.allies.indexOf(activeTurrets[0]);
          if (idx >= 0) session.allies.splice(idx, 1);
        }
        session.allies.push({
          id: ++session.entitySeq,
          kind: 'turret',
          x: startX,
          y: startY,
          facingX: aim.dx,
          facingY: aim.dy,
          born: session.time,
          until: session.time + 10.0,
          fireCd: 0.15,
          powerMult: pm,
          color: '#3bf0ff',
        });
        addFx(session, { kind: 'shockwave', x: startX, y: startY, radius: 1.8, color: '#3bf0ff', life: 0.35 });
        events.push('skill-turret');
      } else if (morph === 2) {
        // Vortex Cluster Satchel: Magnetic pull bomb -> 4 chained plasma explosions
        const bx = Math.max(2, Math.min(session.world.width - 2, startX + aim.dx * 1.4));
        const by = Math.max(2, Math.min(session.world.height - 2, startY + aim.dy * 1.4));
        session.zones.push({
          kind: 'singularity',
          x: bx,
          y: by,
          radius: 3.0,
          born: session.time,
          until: session.time + 0.85,
          tick: 0.35,
          nextTick: session.time + 0.2,
          atkScale: 0.3 * pm,
          magScale: 0.3 * pm,
          pull: 6.0,
          color: '#ff8833',
        });
        for (let k = 0; k < 4; k++) {
          const ang = (Math.PI * 2 * k) / 4 + 0.4;
          session.delayedStrikes.push({
            born: session.time,
            at: session.time + 0.82 + k * 0.06,
            x: bx + Math.cos(ang) * 0.85,
            y: by + Math.sin(ang) * 0.85,
            radius: 2.15,
            atkScale: 1.1 * pm,
            magScale: 0.8 * pm,
            color: '#ff8833',
          });
        }
      } else {
        const mineCount = spec.coreRank >= 2 ? 4 : 3;
        for (let i = 0; i < mineCount; i++) {
          const off = (i - (mineCount - 1) / 2) * 0.65;
          session.mines.push({
            x: p.x + off,
            y: p.y + (i % 2 === 0 ? 0.45 : -0.35),
            radius: 1.85,
            powerMult: pm,
            life: 8.0,
          });
        }
      }
      dashPlayer(session, aim.dx, aim.dy, 4.0, true);
      addSlash(session, startX, startY, aim.dx, aim.dy, 'blink', spec.color, 1.4, 0.30, p.x, p.y);
      p.invulnUntil = Math.max(p.invulnUntil, session.time + 0.35);
      if (st.s1Key > 0) {
        p.guaranteedCritUntil = Math.max(p.guaranteedCritUntil || 0, session.time + (st.s1Key >= 2 ? 2.6 : 1.5));
      }
      events.push('skill-blink');
    } else {
      // Ghost-Rail Execution / Prism Trident Rail / Void-Fault Piercer
      p.skillPose = 'rail-snipe';
      p.skillAnim = 0.42;
      p.skillMaxAnim = 0.42;
      const baseA = Math.atan2(aim.dy, aim.dx);
      const angles = morph === 1 ? [baseA - 0.24, baseA, baseA + 0.24] : [baseA];
      const beamColor = morph === 1 ? '#c875ff' : morph === 2 ? '#00ffaa' : '#2dffb5';
      addSlash(session, p.x + aim.dx * 0.55, p.y + aim.dy * 0.55, aim.dx, aim.dy, 'muzzle', beamColor, 1.78, 0.24, null, null, { finisher: true });
      const hitSet = new Set();
      for (const ang of angles) {
        const rdx = Math.cos(ang);
        const rdy = Math.sin(ang);
        const endX = p.x + rdx * 11.5;
        const endY = p.y + rdy * 11.5;
        session.zones.push({
          kind: 'railbeam',
          x: p.x,
          y: p.y,
          x2: endX,
          y2: endY,
          radius: 0.52,
          born: session.time,
          until: session.time + 0.36,
          tick: 99,
          nextTick: session.time + 99,
          color: beamColor,
        });
        addFx(session, { kind: 'lightning', x1: p.x, y1: p.y, x2: endX, y2: endY, color: beamColor, life: 0.3 });
        for (const m of session.world.monsters) {
          if (m.hp <= 0) continue;
          if (distToSegment(m.x, m.y, p.x, p.y, endX, endY) <= 1.08 + m.radius) {
            const mult = hitSet.has(m.id) ? 0.45 : 1.0;
            hitSet.add(m.id);
            const hit = rollDamage(session, 3.1 * pm * mult, 1.3 * pm * mult, { executeBonus: true, target: m });
            damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: beamColor, events });
            if (m.hp > 0) applyKnockback(m, rdx, rdy, 6.2);
          }
        }
        if (morph === 2) {
          // Void-Fault Piercer: 3 lingering electrified rift zones along beam
          for (const dStep of [3.0, 6.0, 9.0]) {
            const fx = p.x + rdx * dStep;
            const fy = p.y + rdy * dStep;
            if (isWalkable(session.world, fx, fy, 0.25)) {
              session.zones.push({
                kind: 'plague',
                x: fx,
                y: fy,
                radius: 1.8,
                born: session.time,
                until: session.time + 4.0,
                tick: 0.45,
                nextTick: session.time + 0.2,
                atkScale: 0.45 * pm,
                magScale: 0.55 * pm,
                color: '#00ffaa',
              });
            }
          }
        }
      }
      addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 1.85, color: beamColor, life: 0.32 });
      session.shake = Math.max(session.shake, 0.32);
      session.hitStop = Math.max(session.hitStop || 0, 0.036);
      events.push('skill-rail');
    }
  } else if (session.classId === 'necrorigger') {
    if (slotIndex === 0) {
      p.skillPose = 'summon-rite';
      const maxDrones = (hero.level >= 8 ? 4 : 3) + (spec.coreRank >= 2 ? 1 : 0) + (session.stats.legendaries.has(11) ? 1 : 0);
      while (session.drones.length < maxDrones) {
        session.drones.push({
          id: ++session.entitySeq,
          angle: (session.drones.length * Math.PI * 2) / maxDrones,
          x: p.x,
          y: p.y,
          fireCd: 0.12,
          sawCd: 0.15,
          morph,
          powerMult: pm,
          wisp: false,
        });
      }
      for (const d of session.drones) {
        if (!d.wisp) {
          d.morph = morph;
          d.powerMult = pm;
          d.fireCd = Math.min(d.fireCd, 0.08);
        }
      }
      spawnBurst(session, p.x, p.y, spec.color, 18, 3.8);
      addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 2.5, color: spec.color, life: 0.48, followPlayer: true });
      const label = morph === 1 ? 'REAPER SCYTHE-DRONES' : morph === 2 ? 'ARC-PRISM CONDUITS' : 'WRAITH-DRONES';
      addFloatingText(session, p.x, p.y - 0.7, `${session.drones.length} ${label} ONLINE`, spec.color, true);
      events.push('skill-summon');
    } else if (slotIndex === 1) {
      p.skillPose = 'nova-hurl';
      const tx = aim.target ? aim.target.x : p.x + aim.dx * 3.5;
      const ty = aim.target ? aim.target.y : p.y + aim.dy * 3.5;
      const cx = Math.max(2, Math.min(session.world.width - 2, tx));
      const cy = Math.max(2, Math.min(session.world.height - 2, ty));
      const dur = 4.8 + spec.coreRank * 0.8;
      session.zones.push({
        kind: morph === 2 ? 'singularity' : 'plague',
        x: cx,
        y: cy,
        radius: 3.4,
        born: session.time,
        until: session.time + dur,
        tick: 0.42,
        nextTick: session.time + 0.12,
        atkScale: 0.25 * pm,
        magScale: 0.78 * pm,
        pull: morph === 2 ? 3.9 : 0,
        healPct: morph === 2 ? 0.052 : 0.028,
        wardPct: morph === 2 ? 0.035 : 0,
        contagion: morph === 1,
        color: morph === 2 ? '#ff3864' : morph === 1 ? '#9bff3b' : '#3dff9e',
      });
      addFx(session, { kind: 'shockwave', x: cx, y: cy, radius: 3.3, color: spec.color, life: 0.42 });
      events.push('skill-plague');
    } else {
      p.skillPose = 'smite-call';
      p.skillAnim = 0.42;
      p.skillMaxAnim = 0.42;
      // Protocol: Overload / Supercritical Nova / Soul-Tether Matrix
      p.droneFrenzyUntil = session.time + 5.0 + spec.coreRank * 1.0;
      if (morph === 1 && session.drones.length < 6) {
        session.drones.push({
          id: ++session.entitySeq,
          angle: session.rng() * Math.PI * 2,
          x: p.x,
          y: p.y,
          fireCd: 0.05,
          sawCd: 0.1,
          morph: st.s0Branch || 0,
          powerMult: 1 + (st.s0Core || 0) * 0.16,
          wisp: false,
        });
      }
      if (morph === 2) {
        p.soulTetherUntil = session.time + 6.0;
        p.soulTetherTick = session.time + 0.08;
        p.soulTetherMult = pm;
      }
      const blastR = morph === 1 ? 3.35 : 2.6;
      const blastMult = morph === 1 ? 1.55 : 1.0;
      const col = morph === 1 ? '#ff9b38' : morph === 2 ? '#c475ff' : '#a86bff';
      const centers = [{ x: aim.tx, y: aim.ty }, ...session.drones.map(d => ({ x: d.x, y: d.y }))];
      for (const c of centers) {
        addFx(session, { kind: 'lightning', x1: p.x, y1: p.y, x2: c.x, y2: c.y, color: col, life: 0.3 });
        addFx(session, { kind: 'shockwave', x: c.x, y: c.y, radius: blastR, color: col, life: 0.5, pillar: morph === 1 });
        spawnBurst(session, c.x, c.y, col, 12, 4.0);
      }
      for (const m of session.world.monsters) {
        if (m.hp <= 0) continue;
        if (centers.some(c => Math.hypot(m.x - c.x, m.y - c.y) <= blastR + m.radius)) {
          const hit = rollDamage(session, 0.75 * pm * blastMult, 2.45 * pm * blastMult, { target: m });
          damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: col, events });
        }
      }
      session.shake = Math.max(session.shake, morph === 1 ? 0.38 : 0.28);
      events.push('skill-overload');
    }
  }

  syncHeroVitalsToSave(session);
  return true;
}

export function castUltimateSkill(session, events = []) {
  const p = session.player;
  if (session.defeated) return false;
  const hero = session.state.heroes[session.classId];
  const ult = effectiveUltimateSpec(hero, session.classId);
  if (!ult.unlocked) {
    addFloatingText(session, p.x, p.y - 0.65, 'UNLOCK AWAKENING IN SKILLS [K]', '#ffd147');
    return false;
  }
  if ((p.ultCd || 0) > 0) return false;
  if (p.flux < ult.cost) {
    addFloatingText(session, p.x, p.y - 0.6, 'NEED FLUX', '#3bf0ff');
    return false;
  }
  if (session.world.zone === 'town') {
    addFloatingText(session, p.x, p.y - 0.6, 'SAFE ZONE · ENTER BREACH', '#ffd147');
    return false;
  }

  p.flux = Math.max(0, p.flux - ult.cost);
  const cdrFactor = 1 - Math.min(0.55, session.stats.cdr / 100);
  p.ultCd = Math.max(4.5, ult.cd * cdrFactor);
  p.skillAnim = 0.58;
  p.skillMaxAnim = 0.58;
  p.ultKind = session.classId;
  p.ultMorph = ult.morph;
  p.ultPower = ult.powerMult;
  const pm = ult.powerMult;
  const aim = findAimDirection(session, 11.0);
  p.facingX = aim.dx;
  p.facingY = aim.dy;
  session.shake = Math.max(session.shake, 0.44);
  session.hitStop = Math.max(session.hitStop || 0, 0.048);
  events.push('skill-ultimate');

  if (session.classId === 'technomancer') {
    p.skillPose = ult.morph === 1 ? 'nova-hurl' : 'smite-call';
    p.ultActiveUntil = session.time + 6.0;
    p.ultTick = session.time + 0.85;
    addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 3.8, color: ult.color, life: 0.72, pillar: true, followPlayer: true });
    addFloatingText(session, p.x, p.y - 0.95, `${ult.name.toUpperCase()}!`, ult.color, true);
    if (ult.morph === 1) {
      // Prism Omega Beam: 13m Twin-Helix 3D Orbital Laser
      const endX = p.x + aim.dx * 13.0;
      const endY = p.y + aim.dy * 13.0;
      session.zones.push({
        kind: 'prismbeam',
        x: p.x,
        y: p.y,
        x2: endX,
        y2: endY,
        radius: 1.35,
        born: session.time,
        until: session.time + 1.05,
        tick: 99,
        nextTick: session.time + 99,
        color: '#ff3ec9',
      });
      for (const m of session.world.monsters) {
        if (m.hp <= 0) continue;
        if (distToSegment(m.x, m.y, p.x, p.y, endX, endY) <= 1.45 + m.radius) {
          const hit = rollDamage(session, 1.4 * pm, 4.4 * pm, { guaranteedCrit: true, target: m });
          damageMonster(session, m, hit.amount, { isCrit: true, color: '#ff3ec9', events });
        }
      }
      for (let k = 1; k <= 3; k++) {
        session.delayedStrikes.push({
          born: session.time,
          at: session.time + k * 0.16,
          x: p.x + aim.dx * (k * 3.4),
          y: p.y + aim.dy * (k * 3.4),
          radius: 2.2,
          atkScale: 0.6 * pm,
          magScale: 1.9 * pm,
          pillar: true,
          color: '#22e6ff',
        });
      }
    } else if (ult.morph === 2) {
      // Chronosphere Sanctuary: 5.4m 3D Geodesic Time-Stop Dome
      p.flux = Math.min(session.stats.maxFlux, p.flux + Math.round(session.stats.maxFlux * 0.5));
      p.chronoCritUntil = session.time + 6.0;
      session.zones.push({
        kind: 'chronosphere',
        x: p.x,
        y: p.y,
        radius: 5.2,
        born: session.time,
        until: session.time + 4.5,
        tick: 0.55,
        nextTick: session.time + 0.25,
        atkScale: 0.3 * pm,
        magScale: 1.05 * pm,
        color: '#5ceeff',
      });
      for (const m of session.world.monsters) {
        if (m.hp > 0 && Math.hypot(m.x - p.x, m.y - p.y) <= 5.4 + m.radius) {
          m.stunUntil = Math.max(m.stunUntil, session.time + 3.0);
          m.slowUntil = Math.max(m.slowUntil, session.time + 5.0);
        }
      }
    } else {
      const tx = aim.target ? aim.target.x : p.x + aim.dx * 3.4;
      const ty = aim.target ? aim.target.y : p.y + aim.dy * 3.4;
      session.delayedStrikes.push({
        born: session.time,
        at: session.time + 0.05,
        x: tx,
        y: ty,
        radius: 2.8,
        atkScale: 0.8 * pm,
        magScale: 2.8 * pm,
        pillar: true,
        color: '#22e6ff',
      });
    }
  } else if (session.classId === 'ronin') {
    p.skillPose = 'iaido';
    p.ultActiveUntil = session.time + 5.5;
    p.invulnUntil = Math.max(p.invulnUntil, session.time + 1.45);
    addFloatingText(session, p.x, p.y - 0.95, `${ult.name.toUpperCase()}!`, ult.color, true);
    const living = session.world.monsters
      .filter(m => m.hp > 0 && Math.hypot(m.x - p.x, m.y - p.y) <= 8.5)
      .sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y));
    let curX = p.x;
    let curY = p.y;
    for (let s = 0; s < 7; s++) {
      let nx;
      let ny;
      if (living.length > 0) {
        const tgt = living[s % living.length];
        const ang = (s * 2.25);
        nx = tgt.x + Math.cos(ang) * 0.55;
        ny = tgt.y + Math.sin(ang) * 0.55;
        const hit = rollDamage(session, 1.45 * pm, 0.45 * pm, { guaranteedCrit: true, target: tgt });
        damageMonster(session, tgt, hit.amount, { isCrit: true, color: ult.color, events });
      } else {
        const ang = (Math.PI * 2 * s) / 7;
        nx = p.x + aim.dx * 2.2 + Math.cos(ang) * 2.1;
        ny = p.y + aim.dy * 2.2 + Math.sin(ang) * 2.1;
      }
      if (isWalkable(session.world, nx, ny, 0.32)) {
        addSlash(session, curX, curY, nx - curX, ny - curY, 'dash', s % 2 === 0 ? '#ff2e7e' : '#00f5d4', 1.35, 0.48, nx, ny);
        curX = nx;
        curY = ny;
      }
    }
    p.x = curX;
    p.y = curY;
    revealAround(session.world.explored, session.world.tiles, p.x, p.y, 8.5);
    addSlash(session, p.x, p.y, aim.dx, aim.dy, ult.morph === 1 ? 'judgementcut' : 'xslash', ult.color, ult.morph === 1 ? 4.4 : 2.9, 0.62);
    if (ult.morph === 1) {
      // Judgement Cut: Severed Space — 3D spatial cage of razor crescents
      addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 4.5, color: '#c95bff', life: 0.65, pillar: true });
      for (const m of session.world.monsters) {
        if (m.hp > 0 && Math.hypot(m.x - p.x, m.y - p.y) <= 4.5 + m.radius) {
          m.stunUntil = Math.max(m.stunUntil, session.time + 2.0);
          const hit = rollDamage(session, 2.2 * pm, 0.9 * pm, { guaranteedCrit: true, target: m });
          damageMonster(session, m, hit.amount, { isCrit: true, color: '#c95bff', events });
        }
      }
    } else if (ult.morph === 2) {
      // Twin Cyber-Dragon Surge: 2 colossal piercing dragon blade-waves + Overdrive
      p.overdriveUntil = Math.max(p.overdriveUntil, session.time + 6.0);
      const baseA = Math.atan2(aim.dy, aim.dx);
      for (const [sOff, col] of [[-0.14, '#00f5d4'], [0.14, '#ff2e7e']]) {
        const a = baseA + sOff;
        session.projectiles.push({
          x: p.x + Math.cos(a) * 0.6,
          y: p.y + Math.sin(a) * 0.6,
          vx: Math.cos(a) * 12.6,
          vy: Math.sin(a) * 12.6,
          radius: 1.15,
          life: 0.85,
          pierce: 14,
          hitIds: new Set(),
          atkScale: 2.35 * pm,
          magScale: 0.95 * pm,
          guaranteedCrit: true,
          color: col,
          kind: 'dragonwave',
        });
      }
    }
  } else if (session.classId === 'paladin') {
    p.skillPose = ult.morph === 1 ? 'leap-slam' : 'smite-call';
    p.ultActiveUntil = session.time + 8.0;
    p.ultTick = session.time + 1.0;
    p.ward = Math.max(p.ward, Math.round(session.stats.maxHp * (ult.morph === 2 ? 1.0 : 0.65)));
    p.radiantUntil = Math.max(p.radiantUntil, session.time + 8.0);
    p.radiantTick = session.time;
    p.radiantMult = pm;
    addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 4.0, color: ult.color, life: 0.78, pillar: true, followPlayer: true });
    addFloatingText(session, p.x, p.y - 0.95, `${ult.name.toUpperCase()}!`, ult.color, true);
    if (ult.morph === 1) {
      // Hammer of Dawn Cataclysm: Colossal 5m Sovereign Solar Impact
      const tx = aim.target ? aim.target.x : p.x + aim.dx * 2.8;
      const ty = aim.target ? aim.target.y : p.y + aim.dy * 2.8;
      triggerSunSmiteAt(session, tx, ty, {
        radius: 4.8,
        atkScale: 2.6 * pm,
        magScale: 3.8 * pm,
        zoneDur: 6.5,
        color: '#ff8533',
        events,
      });
      for (const m of session.world.monsters) {
        if (m.hp > 0 && Math.hypot(m.x - tx, m.y - ty) <= 4.8 + m.radius) {
          m.stunUntil = Math.max(m.stunUntil, session.time + 2.5);
        }
      }
    } else if (ult.morph === 2) {
      // Immortal Aegis Sanctuary: 2.6s Invulnerability + 40% Heal + 100% Ward
      p.invulnUntil = Math.max(p.invulnUntil, session.time + 2.6);
      p.hp = Math.min(session.stats.maxHp, p.hp + Math.round(session.stats.maxHp * 0.4));
      spawnBurst(session, p.x, p.y, '#66f7ff', 26, 4.8);
    }
  } else if (session.classId === 'hexslinger') {
    p.skillPose = ult.morph === 1 ? 'pirouette' : 'rail-snipe';
    p.ultActiveUntil = session.time + 5.5;
    addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 3.6, color: ult.color, life: 0.65, pillar: true, followPlayer: true });
    addFloatingText(session, p.x, p.y - 0.95, `${ult.name.toUpperCase()}!`, ult.color, true);
    const targets = session.world.monsters
      .filter(m => m.hp > 0 && Math.hypot(m.x - p.x, m.y - p.y) <= 11.5)
      .sort((a, b) => b.rank - a.rank || Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))
      .slice(0, 6);
    if (targets.length > 0) {
      for (let i = 0; i < targets.length; i++) {
        const tgt = targets[i];
        tgt.hexStacks = 3;
        if (ult.morph === 2) tgt.coinMarkedUntil = session.time + 8.0;
        session.zones.push({
          kind: 'railbeam',
          x: p.x,
          y: p.y,
          x2: tgt.x,
          y2: tgt.y,
          radius: 0.55,
          born: session.time,
          until: session.time + 0.46,
          tick: 99,
          nextTick: session.time + 99,
          color: ult.color,
        });
        addFx(session, { kind: 'lightning', x1: p.x, y1: p.y, x2: tgt.x, y2: tgt.y, color: ult.color, life: 0.36 });
        const hit = rollDamage(session, 3.25 * pm, 1.55 * pm, { guaranteedCrit: true, executeBonus: true, target: tgt });
        damageMonster(session, tgt, hit.amount, { isCrit: true, color: ult.color, events });
        if (ult.morph === 2 && i > 0) {
          // Astral Coin-Shot Ricochet: Golden rail-lightning web between every locked target
          const prev = targets[i - 1];
          addFx(session, { kind: 'lightning', x1: prev.x, y1: prev.y, x2: tgt.x, y2: tgt.y, color: '#ffd147', life: 0.48 });
          if (tgt.hp > 0) {
            const cHit = rollDamage(session, 1.35 * pm, 0.75 * pm, { guaranteedCrit: true, target: tgt });
            damageMonster(session, tgt, cHit.amount, { isCrit: true, color: '#ffd147', events });
          }
        }
      }
    } else {
      const baseA = Math.atan2(aim.dy, aim.dx);
      for (let k = -2; k <= 2; k++) {
        const a = baseA + k * 0.22;
        session.zones.push({
          kind: 'railbeam',
          x: p.x,
          y: p.y,
          x2: p.x + Math.cos(a) * 10.5,
          y2: p.y + Math.sin(a) * 10.5,
          radius: 0.5,
          born: session.time,
          until: session.time + 0.42,
          tick: 99,
          nextTick: session.time + 99,
          color: ult.color,
        });
      }
    }
    if (ult.morph === 1) {
      // Gatling Hex-Overclock: 5s Dual-Barrel Hyper-Trigger Barrage
      p.hyperTriggerUntil = session.time + 5.0;
    }
  } else if (session.classId === 'necrorigger') {
    p.skillPose = 'summon-rite';
    p.ultActiveUntil = session.time + 11.0;
    p.ultTick = session.time + 0.85;
    p.droneFrenzyUntil = Math.max(p.droneFrenzyUntil, session.time + 8.5);
    if (ult.morph === 2) {
      p.ward = Math.max(p.ward, Math.round(session.stats.maxHp * 0.6));
    }
    const sx = Math.max(2.2, Math.min(session.world.width - 2.2, p.x + aim.dx * 1.9));
    const sy = Math.max(2.2, Math.min(session.world.height - 2.2, p.y + aim.dy * 1.9));
    session.allies = session.allies.filter(a => a.kind !== 'colossus');
    session.allies.push({
      id: ++session.entitySeq,
      kind: 'colossus',
      x: isWalkable(session.world, sx, sy, 0.55) ? sx : p.x,
      y: isWalkable(session.world, sx, sy, 0.55) ? sy : p.y,
      facingX: aim.dx,
      facingY: aim.dy,
      born: session.time,
      until: session.time + 11.0,
      fireCd: 0.35,
      pulseCd: 0.6,
      walkDist: 0,
      morph: ult.morph,
      powerMult: pm,
      color: ult.color,
    });
    addFx(session, { kind: 'shockwave', x: sx, y: sy, radius: 3.8, color: ult.color, life: 0.75, pillar: true });
    addDecal(session, sx, sy, 'cracks', ult.color, 1.95);
    spawnBurst(session, sx, sy, ult.color, 26, 4.8);
    addFloatingText(session, sx, sy - 1.1, `${ult.name.toUpperCase()}!`, ult.color, true);
  }

  syncHeroVitalsToSave(session);
  return true;
}

function stunAround(session, cx, cy, radius, duration, events, powerMult = 1.0) {
  spawnBurst(session, cx, cy, '#22e6ff', 10, 3.2);
  for (const m of session.world.monsters) {
    if (m.hp > 0 && Math.hypot(m.x - cx, m.y - cy) <= radius + m.radius) {
      m.stunUntil = Math.max(m.stunUntil, session.time + duration);
      const hit = rollDamage(session, 0.3 * powerMult, 0.75 * powerMult, { target: m });
      damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: '#22e6ff', events });
    }
  }
}

function dashPlayer(session, dx, dy, distance, allowPhase) {
  const p = session.player;
  const steps = 14;
  let lastValidX = p.x;
  let lastValidY = p.y;
  for (let i = 1; i <= steps; i++) {
    const nx = p.x + dx * ((distance * i) / steps);
    const ny = p.y + dy * ((distance * i) / steps);
    if (isWalkable(session.world, nx, ny, 0.32)) {
      lastValidX = nx;
      lastValidY = ny;
    } else if (!allowPhase) {
      break;
    }
  }
  p.x = lastValidX;
  p.y = lastValidY;
  revealAround(session.world.explored, session.world.tiles, p.x, p.y, 8.5);
}

function distToSegment(px, py, ax, ay, bx, by) {
  const vx = bx - ax;
  const vy = by - ay;
  const wx = px - ax;
  const wy = py - ay;
  const c1 = vx * wx + vy * wy;
  if (c1 <= 0) return Math.hypot(px - ax, py - ay);
  const c2 = vx * vx + vy * vy;
  if (c2 <= c1) return Math.hypot(px - bx, py - by);
  const b = c1 / c2;
  return Math.hypot(px - (ax + b * vx), py - (ay + b * vy));
}

function openProp(session, prop, events) {
  if (prop.opened) return false;
  prop.opened = true;
  const hero = session.state.heroes[session.classId];
  const floor = session.world.floor;

  if (prop.kind === 'chest') {
    const gilded = prop.rarity === 'gilded';
    spawnBurst(session, prop.x, prop.y, '#ffd147', 16, 3.8);
    addFx(session, { kind: 'shockwave', x: prop.x, y: prop.y, radius: gilded ? 2.2 : 1.6, color: '#ffd147', life: 0.42 });
    const creds = Math.round((15 + floor * 9) * (gilded ? 2.2 : 1.0));
    session.world.groundLoot.push({ id: ++session.entitySeq, kind: 'creds', amount: creds, x: prop.x - 0.3, y: prop.y, born: session.time });
    const itemCount = gilded ? 2 : 1;
    for (let i = 0; i < itemCount; i++) {
      const item = rollItem(session.rng, floor + (gilded ? 1 : 0), {
        magicFind: session.stats.find + (gilded ? 45 : 15),
        sourceRank: gilded ? 2 : 1,
        classId: session.classId,
        uid: nextItemUid(hero),
        forceRarity: gilded && i === 0 ? Math.max(2, Math.min(4, 1 + Math.floor(floor / 4))) : null,
      });
      const dropX = prop.x + (i - 0.5) * 0.55;
      const dropY = prop.y + 0.25;
      session.world.groundLoot.push({
        id: ++session.entitySeq,
        kind: 'item',
        item,
        x: dropX,
        y: dropY,
        born: session.time,
      });
      recordLootDropEvents(session, item, dropX, dropY, events);
    }
    events.push('chest-open');
    return true;
  }

  if (prop.kind === 'shrine') {
    const shColor = prop.shrineKind === 'heal'
      ? '#3dff9e'
      : prop.shrineKind === 'haste'
        ? '#3bf0ff'
        : prop.shrineKind === 'conduit'
          ? '#c266ff'
          : '#ffd147';
    spawnBurst(session, prop.x, prop.y, shColor, 18, 4.0);
    addFx(session, { kind: 'shockwave', x: prop.x, y: prop.y, radius: 2.8, color: shColor, life: 0.72, pillar: true });
    if (prop.shrineKind === 'haste') {
      session.player.shrineHasteUntil = session.time + 18.0;
      addFloatingText(session, prop.x, prop.y - 0.7, 'OVERCLOCK SHRINE · +25% HASTE & SPEED!', '#3bf0ff', true);
    } else if (prop.shrineKind === 'heal') {
      session.player.hp = session.stats.maxHp;
      session.player.flux = session.stats.maxFlux;
      session.player.ward = Math.round(session.stats.maxHp * 0.3);
      addFloatingText(session, prop.x, prop.y - 0.7, 'SANCTUARY WELL · FULL RESTORE + WARD!', '#3dff9e', true);
    } else if (prop.shrineKind === 'conduit') {
      session.player.shrineConduitUntil = session.time + 14.0;
      session.player.conduitTick = session.time + 0.15;
      addFloatingText(session, prop.x, prop.y - 0.7, 'ARC-CONDUIT SHRINE · ORBITAL LIGHTNING!', '#c266ff', true);
    } else {
      const item = rollItem(session.rng, floor + 1, {
        magicFind: session.stats.find + 60,
        sourceRank: 2,
        classId: session.classId,
        uid: nextItemUid(hero),
      });
      session.world.groundLoot.push({ id: ++session.entitySeq, kind: 'item', item, x: prop.x, y: prop.y + 0.4, born: session.time });
      recordLootDropEvents(session, item, prop.x, prop.y + 0.4, events);
      addFloatingText(session, prop.x, prop.y - 0.7, 'ASTRAL OBELISK · RELIC MANIFESTED!', '#ffd147', true);
    }
    events.push('shrine');
    return true;
  }

  if (prop.kind === 'barrel') {
    addDecal(session, prop.x, prop.y, 'debris', '#4a2b1d', 0.72);
    spawnBurst(session, prop.x, prop.y, '#ff8a3d', 8, 2.8);
    if (session.rng() < 0.55) {
      session.world.groundLoot.push({
        id: ++session.entitySeq,
        kind: 'creds',
        amount: 5 + floor * 3,
        x: prop.x,
        y: prop.y,
        born: session.time,
      });
    } else if (session.rng() < 0.3) {
      session.world.groundLoot.push({
        id: ++session.entitySeq,
        kind: session.rng() < 0.6 ? 'hp-pot' : 'flux-pot',
        x: prop.x,
        y: prop.y,
        born: session.time,
      });
    }
    return true;
  }
  return false;
}

export function pickupGroundItem(session, lootId, events = []) {
  const hero = session.state.heroes[session.classId];
  const idx = session.world.groundLoot.findIndex(l => l.id === lootId);
  if (idx < 0) return false;
  const entry = session.world.groundLoot[idx];
  if (entry.kind === 'item') {
    if (hero.bag.length >= MAX_BAG) {
      addFloatingText(session, session.player.x, session.player.y - 0.65, 'BACKPACK FULL · SELL OR EQUIP (I)', '#ff5577', true);
      return false;
    }
    hero.bag.push(entry.item);
    session.world.groundLoot.splice(idx, 1);
    addFloatingText(session, session.player.x, session.player.y - 0.65, `+ ${itemName(entry.item)}`, RARITIES[entry.item.rarity].color);
    events.push('item-pickup');
    return true;
  }
  return false;
}

function damagePlayer(session, rawAmount, events, { chillDuration = 0 } = {}) {
  const p = session.player;
  if (session.defeated) return;
  if (session.time < p.invulnUntil) {
    if (session.time < (p.evadeWindowUntil || 0) && session.time >= (p.perfectEvadeCooldown || 0)) {
      p.perfectEvadeCooldown = session.time + 1.1;
      p.evadeWindowUntil = 0;
      p.flux = Math.min(session.stats.maxFlux, p.flux + 16);
      for (let i = 0; i < 3; i++) p.cooldowns[i] = Math.max(0, p.cooldowns[i] - 1.0);
      p.guaranteedCritUntil = Math.max(p.guaranteedCritUntil || 0, session.time + 3.5);
      session.hitStop = Math.max(session.hitStop || 0, 0.042);
      addFloatingText(session, p.x, p.y - 0.85, 'PERFECT EVADE! +16 FLUX · CRIT READY', '#ffd147', true);
      addFx(session, { kind: 'shockwave', x: p.x, y: p.y, radius: 2.35, color: '#ffd147', life: 0.44, followPlayer: true });
      events.push('perfect-evade');
      syncHeroVitalsToSave(session);
    }
    return;
  }
  if (chillDuration > 0) {
    p.chillUntil = Math.max(p.chillUntil || 0, session.time + chillDuration);
  }
  const mitigation = session.stats.def / (session.stats.def + 65 + session.world.floor * 8);
  let dmg = Math.max(1, Math.round(rawAmount * (1 - Math.min(0.72, mitigation))));
  if (p.ward > 0) {
    const absorbed = Math.min(p.ward, dmg);
    p.ward -= absorbed;
    dmg -= absorbed;
  }
  if (dmg > 0) {
    p.hp = Math.max(0, p.hp - dmg);
    addFloatingText(session, p.x, p.y - 0.55, `-${dmg}`, '#ff4d6d');
    session.shake = Math.max(session.shake, 0.16);
    events.push('player-hit');
  }
  // Paladin passive solar spark retaliation
  if (session.classId === 'paladin') {
    for (const m of session.world.monsters) {
      if (m.hp > 0 && Math.hypot(m.x - p.x, m.y - p.y) <= 2.3) {
        addFx(session, { kind: 'lightning', x1: p.x, y1: p.y, x2: m.x, y2: m.y, color: '#ffbe3b', life: 0.2 });
        damageMonster(session, m, Math.max(2, Math.round(session.stats.def * 0.45 + session.stats.mag * 0.4)), { color: '#ffbe3b', events, canProc: false });
      }
    }
  }
  if (p.hp <= 0) {
    session.defeated = true;
    session.lastDefeatFloor = session.world.floor;
    const hero = session.state.heroes[session.classId];
    hero.creds = Math.max(0, Math.floor(hero.creds * 0.9));
    events.push('player-defeated');
  }
  syncHeroVitalsToSave(session);
}

export function bossAliveOnFloor(session) {
  return session.world.zone === 'dungeon' && session.world.monsters.some(m => m.rank >= 3 && m.hp > 0);
}

function followSmartPath(session, tx, ty) {
  const p = session.player;
  const key = `${Math.floor(tx * 2)},${Math.floor(ty * 2)}`;
  if (!session.walkPath || !session.walkPath.length || session.walkGoalKey !== key) {
    session.walkPath = findTilePath(session.world, p.x, p.y, tx, ty);
    session.walkGoalKey = key;
  }
  while (session.walkPath.length > 1) {
    const wp = session.walkPath[0];
    if (Math.hypot(wp.x - p.x, wp.y - p.y) < 0.36) session.walkPath.shift();
    else break;
  }
  const next = session.walkPath[0] || { x: tx, y: ty };
  const dx = next.x - p.x;
  const dy = next.y - p.y;
  const d = Math.hypot(dx, dy);
  if (d <= 0.18) {
    session.walkPath = [];
    return { dx: 0, dy: 0, arrived: true };
  }
  return { dx: dx / d, dy: dy / d, arrived: false };
}

export function findNearestInteractable(session, maxDist = 4.2) {
  if (!session) return null;
  const p = session.player;
  const bossLocked = bossAliveOnFloor(session);
  let best = null;
  let bestScore = Infinity;

  for (const l of session.world.groundLoot) {
    if (l.kind !== 'item') continue;
    const dist = Math.hypot(l.x - p.x, l.y - p.y);
    if (dist <= maxDist && dist - 0.45 < bestScore) {
      bestScore = dist - 0.45;
      best = { type: 'loot', id: l.id, x: l.x, y: l.y, dist };
    }
  }
  for (const st of session.world.stations) {
    if (st.kind === 'stairs-down' && bossLocked) continue;
    const dist = Math.hypot(st.x - p.x, st.y - p.y);
    if (st.kind === 'stairs-up' && dist > 2.1) continue;
    const stationScore = st.kind === 'stairs-up' ? dist + 1.5 : dist;
    if (dist <= maxDist && stationScore < bestScore) {
      bestScore = stationScore;
      best = { type: 'station', id: st.id, x: st.x, y: st.y, dist };
    }
  }
  for (const pr of session.world.props) {
    if (pr.opened || pr.kind === 'barrel') continue;
    const dist = Math.hypot(pr.x - p.x, pr.y - p.y);
    if (dist <= maxDist && dist - 0.35 < bestScore) {
      bestScore = dist - 0.35;
      best = { type: 'prop', id: pr.id, x: pr.x, y: pr.y, dist };
    }
  }
  return best;
}

function checkPendingInteract(session, pending) {
  if (!pending) return false;
  const p = session.player;
  if (pending.type === 'loot') {
    const l = session.world.groundLoot.find(it => it.id === pending.id);
    if (!l) return 'gone';
    if (Math.hypot(l.x - p.x, l.y - p.y) < 1.55) {
      session.nearbyLoot = l;
      return true;
    }
  } else if (pending.type === 'station') {
    const st = session.world.stations.find(s => s.id === pending.id);
    if (!st) return 'gone';
    if (Math.hypot(st.x - p.x, st.y - p.y) < 1.95) {
      session.nearbyStation = st;
      return true;
    }
  } else if (pending.type === 'prop') {
    const pr = session.world.props.find(o => o.id === pending.id && !o.opened);
    if (!pr) return 'gone';
    if (Math.hypot(pr.x - p.x, pr.y - p.y) < 1.72) {
      session.nearbyStation = { id: `prop-${pr.id}`, kind: pr.kind, prop: pr, x: pr.x, y: pr.y };
      return true;
    }
  }
  return false;
}

export function stepWorld(session, input, dt) {
  const events = [];
  if (session.defeated) return events;
  session.shake = Math.max(0, session.shake - dt * 1.4);
  if ((session.hitStop || 0) > 0) {
    session.hitStop = Math.max(0, session.hitStop - dt);
    if (!input.reducedMotion && session.hitStop > 0) {
      return events;
    }
    session.hitStop = 0;
  }
  session.time += dt;

  const p = session.player;
  const hero = session.state.heroes[session.classId];
  const st = ensureHeroSkillTree(hero);
  p.primaryCd = Math.max(0, p.primaryCd - dt);
  p.potCd = Math.max(0, p.potCd - dt);
  p.ultCd = Math.max(0, (p.ultCd || 0) - dt);
  p.transitionLock = Math.max(0, p.transitionLock - dt);
  p.attackAnim = Math.max(0, p.attackAnim - dt);
  p.skillAnim = Math.max(0, (p.skillAnim || 0) - dt);
  p.comboWindow = Math.max(0, (p.comboWindow || 0) - dt);
  p.evadeLock = Math.max(0, (p.evadeLock || 0) - dt);
  if ((p.evadeCharges ?? 2) < (p.evadeMaxCharges || 2)) {
    p.evadeRecharge = Math.max(0, (p.evadeRecharge || 0) - dt);
    if (p.evadeRecharge <= 0) {
      p.evadeCharges = Math.min(p.evadeMaxCharges || 2, (p.evadeCharges || 0) + 1);
      if (p.evadeCharges < (p.evadeMaxCharges || 2)) {
        const cdrFactor = (1 - Math.min(0.45, session.stats.cdr / 100)) * (1 - (session.stats.evadeCdr || 0));
        p.evadeRecharge = Math.max(1.35, (p.evadeCdDuration || 3.2) * cdrFactor);
      }
    }
  }
  if (session.time >= (p.streakUntil || 0)) p.killStreak = 0;
  for (let i = 0; i < 3; i++) p.cooldowns[i] = Math.max(0, p.cooldowns[i] - dt);

  // Paladin Keystone s2Key: Solar Zealot inside Consecrated ground
  p.consecratedHaste = 0;
  if (session.classId === 'paladin' && st.s2Key > 0) {
    const inConsecrate = session.zones.some(z => z.kind === 'consecrate' && Math.hypot(p.x - z.x, p.y - z.y) <= z.radius + 0.45);
    if (inConsecrate) {
      p.consecratedHaste = st.s2Key * 24;
      p.flux = Math.min(session.stats.maxFlux, p.flux + st.s2Key * 8 * dt);
    }
  }

  // Passive regeneration
  p.flux = Math.min(session.stats.maxFlux, p.flux + (5.5 + session.stats.maxFlux * 0.035) * dt);
  if (session.world.zone === 'town' || (hero.blessing === 2 && hero.blessingFloors > 0)) {
    p.hp = Math.min(session.stats.maxHp, p.hp + session.stats.maxHp * (session.world.zone === 'town' ? 0.25 : 0.018) * dt);
  }
  if (session.classId === 'paladin' || session.stats.legendaries.has(5)) {
    p.aegisPulseTimer -= dt;
    if (p.aegisPulseTimer <= 0) {
      p.aegisPulseTimer = 6.0;
      p.ward = Math.min(Math.round(session.stats.maxHp * 0.45), Math.max(p.ward, Math.round(session.stats.maxHp * 0.15)));
    }
  }

  // Aim & Tactical Evade
  session.aimExplicit = !!input.aimExplicit;
  if (Number.isFinite(input.aimWorldX) && Number.isFinite(input.aimWorldY)) {
    p.aimX = input.aimWorldX;
    p.aimY = input.aimWorldY;
  }
  if (input.evade) {
    performEvade(session, input.moveX || null, input.moveY || null, events);
  }

  let mx = input.moveX || 0;
  let my = input.moveY || 0;
  let wantChaseAttack = false;
  let autoInteractPending = null;
  if (mx !== 0 || my !== 0) {
    session.walkPath = [];
    session.walkGoalKey = '';
  } else if (input.chaseTargetId && session.world.zone === 'dungeon') {
    const chaseTarget = session.world.monsters.find(m => m.id === input.chaseTargetId && m.hp > 0);
    if (chaseTarget) {
      session.focusTargetId = chaseTarget.id;
      session.aimExplicit = true;
      p.aimX = chaseTarget.x;
      p.aimY = chaseTarget.y;
      const defRange = CLASS_DEFS[session.classId].range;
      const distToTarget = Math.hypot(chaseTarget.x - p.x, chaseTarget.y - p.y);
      if (!input.standGround && distToTarget > defRange * 0.88 + chaseTarget.radius * 0.5) {
        const nav = followSmartPath(session, chaseTarget.x, chaseTarget.y);
        mx = nav.dx;
        my = nav.dy;
      } else {
        session.walkPath = [];
        wantChaseAttack = true;
      }
    } else {
      input.chaseTargetId = null;
    }
  } else if (input.chasePropId && session.world.zone === 'dungeon') {
    const chaseProp = session.world.props.find(pr => pr.id === input.chasePropId && !pr.opened && pr.kind === 'barrel');
    if (chaseProp) {
      session.aimExplicit = true;
      p.aimX = chaseProp.x;
      p.aimY = chaseProp.y;
      const defRange = CLASS_DEFS[session.classId].range;
      const smashRange = Math.min(Math.max(1.95, defRange * 0.8), 6.2);
      const distToProp = Math.hypot(chaseProp.x - p.x, chaseProp.y - p.y);
      if (!input.standGround && distToProp > smashRange) {
        const nav = followSmartPath(session, chaseProp.x, chaseProp.y);
        mx = nav.dx;
        my = nav.dy;
      } else {
        session.walkPath = [];
        wantChaseAttack = true;
      }
    } else {
      input.chasePropId = null;
    }
  } else if (input.kbMeleeChase && input.attack && !input.standGround && !input.aimExplicit && session.world.zone === 'dungeon') {
    const defRange = CLASS_DEFS[session.classId].range;
    if (defRange <= 3.6) {
      const aim = findAimDirection(session, 5.8);
      if (aim.target) {
        const distToTarget = Math.hypot(aim.target.x - p.x, aim.target.y - p.y);
        if (distToTarget > defRange * 0.86 + (aim.target.radius || 0.4) * 0.45) {
          const nav = followSmartPath(session, aim.target.x, aim.target.y);
          mx = nav.dx;
          my = nav.dy;
        }
      }
    }
  } else if (input.walkTo) {
    const readyInteract = checkPendingInteract(session, input.pendingInteract);
    if (readyInteract === true) {
      autoInteractPending = input.pendingInteract;
      input.walkTo = null;
      input.pendingInteract = null;
      session.walkPath = [];
      events.push('auto-interact');
    } else if (readyInteract === 'gone') {
      input.walkTo = null;
      input.pendingInteract = null;
      session.walkPath = [];
    } else {
      const nav = followSmartPath(session, input.walkTo.x, input.walkTo.y);
      if (nav.arrived) {
        input.walkTo = null;
        if (input.pendingInteract) {
          if (checkPendingInteract(session, input.pendingInteract) === true) {
            autoInteractPending = input.pendingInteract;
            events.push('auto-interact');
          }
          input.pendingInteract = null;
        }
      } else {
        mx = nav.dx;
        my = nav.dy;
      }
    }
  }

  const mLen = Math.hypot(mx, my);
  if (mLen > 0.01 && !input.standGround) {
    mx /= mLen;
    my /= mLen;
    p.facingX = mx;
    p.facingY = my;
    p.moving = true;
    const streakSpeed = session.time < (p.streakUntil || 0) ? Math.min(18, Math.max(0, (p.killStreak || 0) - 1) * 1.5) : 0;
    const overdriveCoreSpeed = session.stats.legendaries.has(9) && p.hp >= session.stats.maxHp * 0.5 ? 12 : 0;
    const speedBonus =
      (session.time < p.whirlwindUntil ? 25 : 0) +
      (session.time < p.speedSurgeUntil ? 22 : 0) +
      (session.time < p.shrineHasteUntil ? 25 : 0) +
      streakSpeed +
      overdriveCoreSpeed;
    const chillMult = session.time < (p.chillUntil || 0) ? 0.72 : 1.0;
    const tileSpeed = 4.6 * ((session.stats.speed + speedBonus) / 100) * chillMult;
    p.walkDist = (p.walkDist || 0) + tileSpeed * dt;
    const moved = moveWithCornerSlide(session.world, p.x, p.y, mx * tileSpeed * dt, my * tileSpeed * dt, 0.34);
    p.x = moved.x;
    p.y = moved.y;
    session.footstepTimer = (session.footstepTimer || 0) - dt * (session.time < p.speedSurgeUntil ? 1.45 : 1.0);
    if (session.footstepTimer <= 0 && !input.reducedMotion) {
      session.footstepTimer = 0.22;
      if (session.particles.length < 135) {
        const footTint = session.time < p.speedSurgeUntil
          ? CLASS_DEFS[session.classId].color
          : session.world.zone === 'town'
            ? '#d6b27c'
            : (session.world.theme?.accent || '#7f8da8');
        session.particles.push({
          x: p.x - mx * 0.22 + (session.rng() - 0.5) * 0.22,
          y: p.y - my * 0.22 + (session.rng() - 0.5) * 0.22,
          z: 0.12,
          vx: -mx * 0.8 + (session.rng() - 0.5) * 0.5,
          vy: -my * 0.8 + (session.rng() - 0.5) * 0.5,
          vz: 0.75 + session.rng() * 0.45,
          color: footTint,
          size: 1.55,
          life: 0.26,
          maxLife: 0.26,
        });
      }
    }
    if (session.world.zone === 'dungeon') {
      revealAround(session.world.explored, session.world.tiles, p.x, p.y, 8.5);
    }
    if (input.pendingInteract && checkPendingInteract(session, input.pendingInteract) === true) {
      autoInteractPending = input.pendingInteract;
      input.walkTo = null;
      input.pendingInteract = null;
      session.walkPath = [];
      events.push('auto-interact');
    }
  } else {
    p.moving = false;
  }

  // Arc-Conduit Shrine orbital chain-lightning zaps
  if (session.time < (p.shrineConduitUntil || 0) && session.time >= (p.conduitTick || 0)) {
    p.conduitTick = session.time + 0.85;
    let zaps = 0;
    for (const m of session.world.monsters) {
      if (m.hp > 0 && Math.hypot(m.x - p.x, m.y - p.y) <= 6.2 && zaps < 2) {
        addFx(session, { kind: 'lightning', x1: p.x, y1: p.y, x2: m.x, y2: m.y, color: '#c266ff', life: 0.24 });
        const hit = rollDamage(session, 0.55, 0.65, { target: m });
        damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: '#c266ff', events, canProc: false });
        zaps++;
      }
    }
  }

  // Ronin Blade Tempest / Vacuum Razor Cyclone spin ticks
  if (session.time < p.whirlwindUntil && session.time >= p.whirlwindTick) {
    p.whirlwindTick = session.time + 0.24;
    const spinR = p.whirlwindVacuum ? 3.35 : 2.75;
    const pm = p.whirlwindMult || 1.0;
    const spinCol = p.whirlwindVacuum ? '#c95bff' : '#3bf0ff';
    if (p.whirlwindVacuum) {
      addSlash(session, p.x, p.y, 1, 0, 'cleave', '#c95bff', 2.8, 0.2);
    }
    for (const m of session.world.monsters) {
      if (m.hp <= 0) continue;
      const dx = p.x - m.x;
      const dy = p.y - m.y;
      const dist = Math.hypot(dx, dy);
      if (p.whirlwindVacuum && dist > 0.65 && dist <= 4.3 + m.radius) {
        const nx = m.x + (dx / dist) * 1.05;
        const ny = m.y + (dy / dist) * 1.05;
        if (isWalkable(session.world, nx, ny, m.radius)) {
          m.x = nx;
          m.y = ny;
        }
      }
      if (dist <= spinR + m.radius) {
        const hit = rollDamage(session, 0.92 * pm, 0.3 * pm, { target: m });
        damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: spinCol, events });
      }
    }
  }

  // Paladin Sanctum Barrier radiant burn ticks
  if (session.time < p.radiantUntil && session.time >= p.radiantTick) {
    p.radiantTick = session.time + 0.5;
    const pm = p.radiantMult || 1.0;
    for (const m of session.world.monsters) {
      if (m.hp > 0 && Math.hypot(m.x - p.x, m.y - p.y) <= 2.85 + m.radius) {
        const hit = rollDamage(session, 0.35 * pm, 0.7 * pm, { target: m });
        damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: '#4ef2ff', events });
      }
    }
  }

  // Awakening Ultimate Ongoing Channeled / Ascension Ticks
  if (session.world.zone === 'dungeon' && session.time < (p.ultActiveUntil || 0) && session.time >= (p.ultTick || 0)) {
    const pm = p.ultPower || 1.0;
    if (p.ultKind === 'technomancer') {
      p.ultTick = session.time + 1.05;
      const tgt = session.world.monsters.find(m => m.hp > 0 && Math.hypot(m.x - p.x, m.y - p.y) <= 8.5);
      const sx = tgt ? tgt.x : p.x + (session.rng() - 0.5) * 5.0;
      const sy = tgt ? tgt.y : p.y + (session.rng() - 0.5) * 5.0;
      if (isWalkable(session.world, sx, sy, 0.25)) {
        session.delayedStrikes.push({
          at: session.time + 0.02,
          x: sx,
          y: sy,
          radius: 2.35,
          atkScale: 0.55 * pm,
          magScale: 1.95 * pm,
          pillar: true,
          color: '#22e6ff',
        });
      }
    } else if (p.ultKind === 'paladin') {
      p.ultTick = session.time + 1.25;
      const tgt = session.world.monsters.find(m => m.hp > 0 && Math.hypot(m.x - p.x, m.y - p.y) <= 7.8);
      if (tgt) {
        triggerSunSmiteAt(session, tgt.x, tgt.y, {
          radius: 2.25,
          atkScale: 1.05 * pm,
          magScale: 1.85 * pm,
          zoneDur: 2.2,
          color: '#ffd166',
          events,
        });
      }
    } else if (p.ultKind === 'necrorigger' && p.ultMorph === 2) {
      // Immortal Lich Apotheosis: Multi-target 3D soul-drain lightning
      p.ultTick = session.time + 0.85;
      let drains = 0;
      for (const m of session.world.monsters) {
        if (m.hp > 0 && Math.hypot(m.x - p.x, m.y - p.y) <= 6.8 && drains < 3) {
          addFx(session, { kind: 'lightning', x1: m.x, y1: m.y, x2: p.x, y2: p.y, color: '#c475ff', life: 0.34 });
          const hit = rollDamage(session, 0.35 * pm, 1.15 * pm, { target: m });
          damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: '#c475ff', events, canProc: false });
          p.hp = Math.min(session.stats.maxHp, p.hp + Math.max(3, Math.round(session.stats.maxHp * 0.04)));
          drains++;
        }
      }
    } else {
      p.ultTick = session.time + 1.0;
    }
  }

  // Delayed Cascading Skill Strikes (Thunder-Step Wakes, Magma Fissures, Starfall Pillars, Cluster Satchels)
  if (session.delayedStrikes?.length) {
    for (let i = session.delayedStrikes.length - 1; i >= 0; i--) {
      const ds = session.delayedStrikes[i];
      if (session.time < ds.at) continue;
      session.delayedStrikes.splice(i, 1);
      addFx(session, { kind: 'shockwave', x: ds.x, y: ds.y, radius: ds.radius, color: ds.color, life: 0.48, pillar: !!ds.pillar });
      addFx(session, { kind: 'impact', x: ds.x, y: ds.y, dx: 0, dy: 1, radius: ds.radius * 0.68, color: ds.color, crit: true, life: 0.24 });
      spawnBurst(session, ds.x, ds.y, ds.color, 12, 3.8);
      addDecal(session, ds.x, ds.y, 'cracks', ds.color, ds.radius * 0.56);
      for (const m of session.world.monsters) {
        if (m.hp <= 0) continue;
        if (Math.hypot(m.x - ds.x, m.y - ds.y) <= ds.radius + m.radius) {
          if (ds.stun) m.stunUntil = Math.max(m.stunUntil, session.time + ds.stun);
          if (ds.burnDps) {
            m.burnUntil = Math.max(m.burnUntil, session.time + 3.5);
            m.burnDps = Math.max(m.burnDps, ds.burnDps);
          }
          const hit = rollDamage(session, ds.atkScale, ds.magScale, { target: m });
          damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: ds.color, events });
        }
      }
    }
  }

  // Legendary #7: Cryo-Hex Aura chill around player
  if (session.stats.legendaries.has(7)) {
    for (const m of session.world.monsters) {
      if (m.hp > 0 && Math.hypot(m.x - p.x, m.y - p.y) <= 3.2) {
        m.slowUntil = Math.max(m.slowUntil, session.time + 0.5);
      }
    }
  }

  // Primary Attack, Active Skills & Awakening Ultimate from input
  if (input.attack || wantChaseAttack) performPrimaryAttack(session, events);
  for (let s = 0; s < 3; s++) {
    if (input.skills?.[s]) castClassSkill(session, s, events);
  }
  if (input.ultimate) castUltimateSkill(session, events);

  // Update 3D Orbiting Blades, Blessed Warhammers & Volt-Storm Tesla Spheres
  if (session.orbitals?.length) {
    for (let i = session.orbitals.length - 1; i >= 0; i--) {
      const orb = session.orbitals[i];
      if (session.time >= orb.until) {
        session.orbitals.splice(i, 1);
        continue;
      }
      orb.angle += orb.spin * dt;
      orb.x = p.x + Math.cos(orb.angle) * orb.orbitR;
      orb.y = p.y + Math.sin(orb.angle) * orb.orbitR;
      if (session.world.zone === 'dungeon' && session.time >= orb.tick) {
        if (orb.zapChain) {
          const tgt = session.world.monsters.find(m => m.hp > 0 && Math.hypot(m.x - orb.x, m.y - orb.y) <= 3.4);
          if (tgt) {
            orb.tick = session.time + 0.42;
            addFx(session, { kind: 'lightning', x1: orb.x, y1: orb.y, x2: tgt.x, y2: tgt.y, color: orb.color, life: 0.22 });
            const hit = rollDamage(session, orb.atkScale, orb.magScale, { target: tgt });
            damageMonster(session, tgt, hit.amount, { isCrit: hit.isCrit, color: orb.color, events });
          } else {
            orb.tick = session.time + 0.14;
          }
        } else {
          let hitAny = false;
          for (const m of session.world.monsters) {
            if (m.hp > 0 && Math.hypot(m.x - orb.x, m.y - orb.y) <= 0.78 + m.radius) {
              const hit = rollDamage(session, orb.atkScale, orb.magScale, { target: m });
              damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: orb.color, events });
              hitAny = true;
            }
          }
          orb.tick = session.time + (hitAny ? 0.28 : 0.08);
        }
      }
    }
  }

  // Update 3D Summoned Allies (Hologram Decoys, Ronin Mirage Clones, Clockwork Turrets, Dread-Colossus!)
  if (session.allies?.length) {
    for (let i = session.allies.length - 1; i >= 0; i--) {
      const a = session.allies[i];
      if (session.time >= a.until) {
        if (a.kind === 'decoy') {
          addFx(session, { kind: 'shockwave', x: a.x, y: a.y, radius: 3.1, color: a.color, life: 0.55, pillar: true });
          spawnBurst(session, a.x, a.y, a.color, 18, 4.2);
          for (const m of session.world.monsters) {
            if (m.hp > 0 && Math.hypot(m.x - a.x, m.y - a.y) <= 3.1 + m.radius) {
              const hit = rollDamage(session, 0.5 * a.powerMult, 1.95 * a.powerMult, { target: m });
              damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: a.color, events });
            }
          }
        } else {
          spawnBurst(session, a.x, a.y, a.color, 10, 3.0);
        }
        session.allies.splice(i, 1);
        continue;
      }

      let nearest = null;
      let bestDist = a.kind === 'colossus' ? 9.5 : 8.2;
      for (const m of session.world.monsters) {
        if (m.hp <= 0) continue;
        const dist = Math.hypot(m.x - a.x, m.y - a.y);
        if (dist < bestDist) {
          bestDist = dist;
          nearest = m;
        }
      }

      if (a.kind === 'decoy') {
        a.pulseCd -= dt;
        if (a.pulseCd <= 0) {
          a.pulseCd = 0.8;
          addFx(session, { kind: 'shockwave', x: a.x, y: a.y, radius: 2.3, color: a.color, life: 0.34 });
          for (const m of session.world.monsters) {
            if (m.hp > 0 && Math.hypot(m.x - a.x, m.y - a.y) <= 2.35 + m.radius) {
              const hit = rollDamage(session, 0.2 * a.powerMult, 0.72 * a.powerMult, { target: m });
              damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: a.color, events });
            }
          }
        }
      } else if (a.kind === 'mirage') {
        const orbitA = session.time * 2.2 + (a.slot || 0) * Math.PI;
        const goalX = nearest ? nearest.x + Math.cos(orbitA) * 1.8 : p.x + Math.cos(orbitA) * 1.5;
        const goalY = nearest ? nearest.y + Math.sin(orbitA) * 1.8 : p.y + Math.sin(orbitA) * 1.5;
        const dx = goalX - a.x;
        const dy = goalY - a.y;
        const dl = Math.hypot(dx, dy) || 1;
        const step = Math.min(dl, 6.8 * dt);
        const mv = moveWithCornerSlide(session.world, a.x, a.y, (dx / dl) * step, (dy / dl) * step, 0.3);
        a.x = mv.x;
        a.y = mv.y;
        a.walkDist = (a.walkDist || 0) + step;
        if (nearest) {
          a.facingX = (nearest.x - a.x) / (bestDist || 1);
          a.facingY = (nearest.y - a.y) / (bestDist || 1);
        }
        a.fireCd -= dt;
        if (nearest && a.fireCd <= 0) {
          a.fireCd = 0.68;
          a.attackAnim = 0.24;
          addSlash(session, a.x, a.y, a.facingX, a.facingY, 'cleave', '#3bf0ff', 1.8, 0.22);
          session.projectiles.push({
            x: a.x + a.facingX * 0.45,
            y: a.y + a.facingY * 0.45,
            vx: a.facingX * 11.8,
            vy: a.facingY * 11.8,
            radius: 0.42,
            life: 0.48,
            pierce: 3,
            hitIds: new Set(),
            atkScale: 0.72 * a.powerMult,
            magScale: 0.28 * a.powerMult,
            color: '#3bf0ff',
            kind: 'wave',
          });
        }
        a.attackAnim = Math.max(0, (a.attackAnim || 0) - dt);
      } else if (a.kind === 'turret') {
        if (nearest) {
          a.facingX = (nearest.x - a.x) / (bestDist || 1);
          a.facingY = (nearest.y - a.y) / (bestDist || 1);
        } else {
          const rot = session.time * 1.6;
          a.facingX = Math.cos(rot);
          a.facingY = Math.sin(rot);
        }
        a.fireCd -= dt;
        if (nearest && a.fireCd <= 0) {
          a.fireCd = 0.34;
          a.recoil = 0.16;
          a.barrelSide = ((a.barrelSide || 0) + 1) % 2;
          addSlash(session, a.x + a.facingX * 0.54, a.y + a.facingY * 0.54, a.facingX, a.facingY, 'muzzle', a.color || '#3bf0ff', 0.72, 0.11);
          session.projectiles.push({
            x: a.x + a.facingX * 0.45,
            y: a.y + a.facingY * 0.45,
            vx: a.facingX * 13.8,
            vy: a.facingY * 13.8,
            radius: 0.24,
            life: 0.65,
            pierce: 2,
            hexAdd: 1,
            hitIds: new Set(),
            atkScale: 0.62 * a.powerMult,
            magScale: 0.38 * a.powerMult,
            color: '#3bf0ff',
            kind: 'revolver',
          });
        }
        a.recoil = Math.max(0, (a.recoil || 0) - dt);
      } else if (a.kind === 'colossus') {
        const goalX = nearest ? nearest.x : p.x + p.facingX * 1.8;
        const goalY = nearest ? nearest.y : p.y + p.facingY * 1.8;
        const dx = goalX - a.x;
        const dy = goalY - a.y;
        const dl = Math.hypot(dx, dy) || 1;
        if (dl > (nearest ? 2.1 : 1.1)) {
          const step = Math.min(dl, 4.4 * dt);
          const mv = moveWithCornerSlide(session.world, a.x, a.y, (dx / dl) * step, (dy / dl) * step, 0.48);
          a.x = mv.x;
          a.y = mv.y;
          a.walkDist = (a.walkDist || 0) + step;
          a.facingX = dx / dl;
          a.facingY = dy / dl;
        } else if (nearest) {
          a.facingX = dx / dl;
          a.facingY = dy / dl;
        }
        a.fireCd -= dt;
        if (nearest && a.fireCd <= 0) {
          a.fireCd = 0.68;
          a.attackAnim = 0.28;
          if (bestDist <= 2.9) {
            addSlash(session, a.x, a.y, a.facingX, a.facingY, 'slam', a.color, 2.8, 0.34);
            addFx(session, { kind: 'shockwave', x: a.x, y: a.y, radius: 2.9, color: a.color, life: 0.4 });
            addDecal(session, a.x, a.y, 'cracks', a.color, 1.55);
            for (const m of session.world.monsters) {
              if (m.hp > 0 && Math.hypot(m.x - a.x, m.y - a.y) <= 2.9 + m.radius) {
                const hit = rollDamage(session, 0.75 * a.powerMult, 1.65 * a.powerMult, { target: m });
                damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: a.color, events });
              }
            }
          } else {
            const isPlagueTitan = a.morph === 1;
            session.projectiles.push({
              x: a.x + a.facingX * 0.65,
              y: a.y + a.facingY * 0.65,
              vx: a.facingX * 10.6,
              vy: a.facingY * 10.6,
              radius: isPlagueTitan ? 0.46 : 0.34,
              life: 0.78,
              pierce: 1,
              explodeRadius: isPlagueTitan ? 2.4 : 1.7,
              hitIds: new Set(),
              atkScale: 0.55 * a.powerMult,
              magScale: 1.45 * a.powerMult,
              color: isPlagueTitan ? '#9bff3b' : '#3dff9e',
              kind: 'supernova',
            });
          }
        }
        if (a.morph === 1) {
          // Apocalypse Plague Titan: 4.2m corrosive Plague Aura
          a.pulseCd -= dt;
          if (a.pulseCd <= 0) {
            a.pulseCd = 0.55;
            for (const m of session.world.monsters) {
              if (m.hp > 0 && Math.hypot(m.x - a.x, m.y - a.y) <= 4.2 + m.radius) {
                m.slowUntil = Math.max(m.slowUntil, session.time + 1.2);
                m.plaguedUntil = session.time + 2.5;
                const hit = rollDamage(session, 0.22 * a.powerMult, 0.75 * a.powerMult, { target: m });
                damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: '#9bff3b', events });
              }
            }
          }
        }
        a.attackAnim = Math.max(0, (a.attackAnim || 0) - dt);
      }
    }
  }

  // Necro-Rigger Morph B: Soul-Tether Matrix live 3D necrotic laser-web between Player & Drones
  if (session.world.zone === 'dungeon' && session.time < (p.soulTetherUntil || 0) && session.time >= (p.soulTetherTick || 0)) {
    p.soulTetherTick = session.time + 0.34;
    const pm = p.soulTetherMult || 1.0;
    const nodes = [{ x: p.x, y: p.y }, ...session.drones.map(d => ({ x: d.x, y: d.y }))];
    const hitSet = new Set();
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      const b = nodes[(i + 1) % nodes.length];
      if (a === b) continue;
      addFx(session, { kind: 'lightning', x1: a.x, y1: a.y, x2: b.x, y2: b.y, color: '#c475ff', life: 0.34 });
      for (const m of session.world.monsters) {
        if (m.hp <= 0 || hitSet.has(m.id)) continue;
        if (distToSegment(m.x, m.y, a.x, a.y, b.x, b.y) <= 0.75 + m.radius) {
          hitSet.add(m.id);
          const hit = rollDamage(session, 0.25 * pm, 0.92 * pm, { target: m });
          damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: '#c475ff', events });
        }
      }
    }
  }

  // Update Autonomous Wraith-Drones & Sentinel Wisps
  for (let i = 0; i < session.drones.length; i++) {
    const d = session.drones[i];
    const isReaper = !d.wisp && d.morph === 1;
    const isPrism = !d.wisp && d.morph === 2;
    const dMult = d.powerMult || 1.0;
    d.angle += dt * (session.time < p.droneFrenzyUntil ? 3.5 : isReaper ? 2.8 : 2.1);
    const orbitR = (isReaper ? 1.85 : 1.25) + (i % 2) * 0.35;
    const tx = p.x + Math.cos(d.angle) * orbitR;
    const ty = p.y + Math.sin(d.angle) * orbitR;
    d.x += (tx - d.x) * Math.min(1, dt * 8);
    d.y += (ty - d.y) * Math.min(1, dt * 8);
    d.recoil = Math.max(0, (d.recoil || 0) - dt);
    if (isReaper && session.world.zone === 'dungeon') {
      d.sawCd = (d.sawCd || 0) - dt;
      if (d.sawCd <= 0) {
        let shredded = false;
        for (const m of session.world.monsters) {
          if (m.hp > 0 && Math.hypot(m.x - d.x, m.y - d.y) <= 0.95 + m.radius) {
            const hit = rollDamage(session, 0.25 * dMult, 0.62 * dMult, { target: m });
            damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: '#ff4d8d', events });
            shredded = true;
          }
        }
        d.sawCd = shredded ? 0.32 : 0.1;
      }
    }
    d.fireCd -= dt * (session.time < p.droneFrenzyUntil ? 1.65 : 1.0);
    if (session.world.zone === 'dungeon' && d.fireCd <= 0) {
      let target = session.world.monsters.find(m => m.id === session.focusTargetId && m.hp > 0 && Math.hypot(m.x - d.x, m.y - d.y) < 7.5);
      if (!target) {
        let best = 7.5;
        for (const m of session.world.monsters) {
          if (m.hp <= 0) continue;
          const dist = Math.hypot(m.x - d.x, m.y - d.y);
          if (dist < best) {
            best = dist;
            target = m;
          }
        }
      }
      if (target) {
        d.fireCd = isPrism ? 0.72 : 0.62;
        d.recoil = 0.16;
        d.targetX = target.x;
        d.targetY = target.y;
        if (isPrism) {
          // Arc-Prism Conduit Drones: Instant 3D chain-lightning beam + secondary jump
          addFx(session, { kind: 'lightning', x1: d.x, y1: d.y, x2: target.x, y2: target.y, color: '#3bf0ff', life: 0.24 });
          const hit = rollDamage(session, 0.25 * dMult, 0.75 * dMult, { target });
          damageMonster(session, target, hit.amount, { isCrit: hit.isCrit, color: '#3bf0ff', events });
          for (const other of session.world.monsters) {
            if (other !== target && other.hp > 0 && Math.hypot(other.x - target.x, other.y - target.y) <= 3.6) {
              addFx(session, { kind: 'lightning', x1: target.x, y1: target.y, x2: other.x, y2: other.y, color: '#3bf0ff', life: 0.22 });
              const cHit = rollDamage(session, 0.16 * dMult, 0.48 * dMult, { target: other });
              damageMonster(session, other, cHit.amount, { isCrit: cHit.isCrit, color: '#3bf0ff', events, canProc: false });
              break;
            }
          }
        } else {
          const dx = target.x - d.x;
          const dy = target.y - d.y;
          const len = Math.hypot(dx, dy) || 1;
          session.projectiles.push({
            x: d.x,
            y: d.y,
            vx: (dx / len) * 11.5,
            vy: (dy / len) * 11.5,
            radius: 0.22,
            life: 0.68,
            pierce: 1,
            hitIds: new Set(),
            atkScale: 0.28 * dMult,
            magScale: 0.68 * dMult,
            color: d.wisp ? '#29f2ff' : isReaper ? '#ff4d8d' : '#3dff9e',
            kind: 'drone',
          });
        }
      } else {
        d.fireCd = 0.25;
      }
    }
  }

  // Update Player Projectiles
  for (let i = session.projectiles.length - 1; i >= 0; i--) {
    const pr = session.projectiles[i];
    pr.maxLife = pr.maxLife || pr.life;
    pr.life -= dt;
    if (pr.homing) {
      let bestM = null;
      let bestD = 7.8;
      for (const m of session.world.monsters) {
        if (m.hp <= 0 || pr.hitIds.has(m.id)) continue;
        const d = Math.hypot(m.x - pr.x, m.y - pr.y);
        if (d < bestD) {
          bestD = d;
          bestM = m;
        }
      }
      if (bestM) {
        const spd = Math.hypot(pr.vx, pr.vy) || 11.5;
        const curA = Math.atan2(pr.vy, pr.vx);
        const wantA = Math.atan2(bestM.y - pr.y, bestM.x - pr.x);
        let diff = wantA - curA;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        const nextA = curA + Math.max(-pr.homing * dt, Math.min(pr.homing * dt, diff));
        pr.vx = Math.cos(nextA) * spd;
        pr.vy = Math.sin(nextA) * spd;
      }
    }
    pr.x += pr.vx * dt;
    pr.y += pr.vy * dt;

    // Lightweight deterministic wake embers for signature spells & finishers
    if (!input.reducedMotion && session.particles.length < 220) {
      const heavyWake = pr.kind === 'supernova' || pr.kind === 'cryocomet' || pr.kind === 'dragonwave' || pr.kind === 'seeker' || pr.kind === 'lance' || pr.kind === 'wave' || pr.finisher;
      if (heavyWake) {
        pr.trailAcc = (pr.trailAcc || 0) + dt;
        const interval = pr.kind === 'dragonwave' || pr.kind === 'supernova' || pr.kind === 'cryocomet' ? 0.026 : 0.042;
        if (pr.trailAcc >= interval) {
          pr.trailAcc = 0;
          const jx = Math.sin(session.time * 53.7 + i * 3.1) * 0.14;
          const jy = Math.cos(session.time * 47.3 + i * 2.7) * 0.14;
          session.particles.push({
            x: pr.x - pr.vx * 0.018 + jx,
            y: pr.y - pr.vy * 0.018 + jy,
            z: 0.72,
            vx: -pr.vx * 0.08 + jx * 2.2,
            vy: -pr.vy * 0.08 + jy * 2.2,
            vz: 0.55 + Math.abs(jx) * 2.5,
            color: pr.color || '#3bf0ff',
            size: pr.kind === 'dragonwave' ? 3.2 : pr.kind === 'supernova' || pr.kind === 'cryocomet' ? 2.6 : 1.9,
            life: 0.24,
            maxLife: 0.24,
          });
        }
      }
    }

    let remove = pr.life <= 0 || !isWalkable(session.world, pr.x, pr.y, 0.08);
    if (!remove) {
      for (const prop of session.world.props) {
        if (prop.opened || prop.kind !== 'barrel') continue;
        if (Math.hypot(prop.x - pr.x, prop.y - pr.y) <= pr.radius + 0.42) {
          openProp(session, prop, events);
          events.push('chest-open');
          break;
        }
      }
      for (const m of session.world.monsters) {
        if (m.hp <= 0 || pr.hitIds.has(m.id)) continue;
        if (Math.hypot(m.x - pr.x, m.y - pr.y) <= pr.radius + m.radius) {
          pr.hitIds.add(m.id);
          if (pr.kind === 'bolt') {
            p.flux = Math.min(session.stats.maxFlux, p.flux + (pr.finisher ? 6 : 3));
          }
          if (pr.kind === 'lance') {
            p.hp = Math.min(session.stats.maxHp, p.hp + Math.max(2, Math.round(session.stats.maxHp * 0.04)));
            session.focusTargetId = m.id;
          }
          if (pr.kind === 'revolver' || pr.hexAdd) {
            m.hexStacks = Math.min(3, m.hexStacks + (pr.hexAdd || (pr.finisher ? 2 : 1)));
          }
          if (pr.freezeDur) {
            m.stunUntil = Math.max(m.stunUntil, session.time + pr.freezeDur);
            m.slowUntil = Math.max(m.slowUntil, session.time + pr.freezeDur + 2.0);
          }

          const bonusMult = pr.detonateHex && m.hexStacks > 0 ? 1 + m.hexStacks * 0.22 : 1;
          const hit = rollDamage(session, pr.atkScale * bonusMult, pr.magScale * bonusMult, {
            guaranteedCrit: Boolean(pr.guaranteedCrit),
            target: m,
          });
          damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: pr.color, events });

          // Technomancer 3rd-hit finisher bonus arc
          if (pr.kind === 'bolt' && pr.finisher) {
            for (const other of session.world.monsters) {
              if (other !== m && other.hp > 0 && Math.hypot(other.x - m.x, other.y - m.y) < 4.2) {
                addFx(session, { kind: 'lightning', x1: m.x, y1: m.y, x2: other.x, y2: other.y, color: '#ff3ec9', life: 0.22 });
                const aHit = rollDamage(session, 0.2, 0.65, { target: other });
                damageMonster(session, other, aHit.amount, { isCrit: aHit.isCrit, color: '#ff3ec9', events, canProc: false });
                break;
              }
            }
          }

          // Revolver ricochet + Keystone s0Key: Cursed Ricochet
          const ricochetKey = session.classId === 'hexslinger' ? (st.s0Key || 0) : 0;
          if (pr.kind === 'revolver' && (hit.isCrit || session.rng() < 0.35 + ricochetKey * 0.25)) {
            let bounces = 0;
            const maxBounces = 1 + ricochetKey;
            let prevX = m.x;
            let prevY = m.y;
            for (const other of session.world.monsters) {
              if (other !== m && other.hp > 0 && Math.hypot(other.x - prevX, other.y - prevY) < 4.8 && bounces < maxBounces) {
                addFx(session, { kind: 'lightning', x1: prevX, y1: prevY, x2: other.x, y2: other.y, color: '#2dffb5', life: 0.22 });
                prevX = other.x;
                prevY = other.y;
                const rHit = rollDamage(session, 0.75 * (1 + ricochetKey * 0.15), 0.3, { target: other });
                damageMonster(session, other, rHit.amount, { isCrit: rHit.isCrit, color: '#2dffb5', events, canProc: false });
                bounces++;
              }
            }
          }

          pr.pierce -= 1;
          if (pr.pierce <= 0) {
            remove = true;
            break;
          }
        }
      }
    }

    if (remove) {
      if (pr.explodeRadius) {
        spawnBurst(session, pr.x, pr.y, pr.color, 18, 4.4);
        addFx(session, { kind: 'shockwave', x: pr.x, y: pr.y, radius: pr.explodeRadius, color: pr.color, life: 0.48, pillar: pr.explodeRadius >= 2.5 });
        addFx(session, { kind: 'impact', x: pr.x, y: pr.y, dx: 0, dy: 1, radius: pr.explodeRadius * 0.72, color: pr.color, crit: true, life: 0.26 });
        addDecal(session, pr.x, pr.y, 'cracks', pr.color, pr.explodeRadius * 0.52);
        session.shake = Math.max(session.shake, 0.22);
        for (const m of session.world.monsters) {
          if (m.hp <= 0) continue;
          if (Math.hypot(m.x - pr.x, m.y - pr.y) <= pr.explodeRadius + m.radius) {
            if (!pr.hitIds.has(m.id)) {
              const hit = rollDamage(session, pr.atkScale, pr.magScale, { target: m });
              damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: pr.color, events });
            }
            if (pr.freezeDur && m.hp > 0) {
              m.stunUntil = Math.max(m.stunUntil, session.time + pr.freezeDur);
            }
            if (m.hp > 0) {
              applyKnockback(m, m.x - pr.x, m.y - pr.y, 6.4);
            }
            if (pr.burnDps) {
              m.burnUntil = Math.max(m.burnUntil, session.time + 4.0);
              m.burnDps = Math.max(m.burnDps, pr.burnDps);
            }
          }
        }
      }
      if (pr.clusterSplit > 0) {
        // Cluster Star-Burst: 5 radial bouncing solar bomblets
        for (let k = 0; k < pr.clusterSplit; k++) {
          const ang = (Math.PI * 2 * k) / pr.clusterSplit + session.time;
          session.projectiles.push({
            x: pr.x,
            y: pr.y,
            vx: Math.cos(ang) * 6.4,
            vy: Math.sin(ang) * 6.4,
            radius: 0.32,
            life: 0.36,
            pierce: 1,
            explodeRadius: 1.85,
            burnDps: pr.burnDps,
            hitIds: new Set(),
            atkScale: pr.atkScale * 0.46,
            magScale: pr.magScale * 0.46,
            color: '#ffd147',
            kind: 'supernova',
          });
        }
      }
      session.projectiles.splice(i, 1);
    }
  }

  // Update Cryo-Hex Mines
  for (let i = session.mines.length - 1; i >= 0; i--) {
    const mine = session.mines[i];
    mine.life -= dt;
    const triggered = session.world.monsters.some(m => m.hp > 0 && Math.hypot(m.x - mine.x, m.y - mine.y) <= 1.25 + m.radius);
    if (triggered || mine.life <= 0) {
      if (triggered) {
        const pm = mine.powerMult || 1.0;
        spawnBurst(session, mine.x, mine.y, '#2dffb5', 12, 3.4);
        addFx(session, { kind: 'shockwave', x: mine.x, y: mine.y, radius: mine.radius, color: '#2dffb5', life: 0.4 });
        for (const m of session.world.monsters) {
          if (m.hp > 0 && Math.hypot(m.x - mine.x, m.y - mine.y) <= mine.radius + m.radius) {
            m.slowUntil = Math.max(m.slowUntil, session.time + 3.5);
            const hit = rollDamage(session, 0.95 * pm, 0.85 * pm, { target: m });
            damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: '#2dffb5', events });
          }
        }
      }
      session.mines.splice(i, 1);
    }
  }

  // Update AoE Zones
  for (let i = session.zones.length - 1; i >= 0; i--) {
    const z = session.zones[i];
    if (session.time >= z.until) {
      if (z.implodeOnEnd) {
        // Quasar Collapse: Sky-piercing Quasar Implosion Pillar
        const im = z.implodeMult || 1.0;
        addFx(session, { kind: 'shockwave', x: z.x, y: z.y, radius: z.radius * 1.15, color: '#e07bff', life: 0.68, pillar: true });
        spawnBurst(session, z.x, z.y, '#ffffff', 24, 5.2);
        session.shake = Math.max(session.shake, 0.36);
        for (const m of session.world.monsters) {
          if (m.hp > 0 && Math.hypot(m.x - z.x, m.y - z.y) <= z.radius * 1.12 + m.radius) {
            const hit = rollDamage(session, 0.8 * im, 3.2 * im, { guaranteedCrit: true, target: m });
            damageMonster(session, m, hit.amount, { isCrit: true, color: '#e07bff', events });
          }
        }
      }
      session.zones.splice(i, 1);
      continue;
    }
    if (z.trackEnemies > 0) {
      // Walking Heaven-Beam: Autonomous boss-tracking solar pillar!
      let tgt = null;
      let best = 9.0;
      for (const m of session.world.monsters) {
        if (m.hp <= 0) continue;
        const d = Math.hypot(m.x - z.x, m.y - z.y);
        if (d < best) {
          best = d;
          tgt = m;
        }
      }
      if (tgt && best > 0.25) {
        const nx = z.x + ((tgt.x - z.x) / best) * z.trackEnemies * dt;
        const ny = z.y + ((tgt.y - z.y) / best) * z.trackEnemies * dt;
        if (isWalkable(session.world, nx, ny, 0.25)) {
          z.x = nx;
          z.y = ny;
        }
      }
    }
    if (z.pull) {
      for (const m of session.world.monsters) {
        if (m.hp <= 0) continue;
        const dx = z.x - m.x;
        const dy = z.y - m.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.35 && dist <= z.radius + 0.8) {
          const nx = m.x + (dx / dist) * z.pull * dt;
          const ny = m.y + (dy / dist) * z.pull * dt;
          if (isWalkable(session.world, nx, ny, m.radius)) {
            m.x = nx;
            m.y = ny;
          }
        }
      }
    }
    if (session.time >= z.nextTick) {
      z.nextTick = session.time + z.tick;
      if (z.pairId) {
        const partner = session.zones.find(o => o !== z && o.pairId === z.pairId);
        if (partner && z.x < partner.x) {
          addFx(session, { kind: 'lightning', x1: z.x, y1: z.y, x2: partner.x, y2: partner.y, color: '#38f8ff', life: 0.28 });
        }
      }
      if (z.kind === 'enemy-molten' || z.kind === 'enemy-cryo' || z.kind === 'enemy-meteor') {
        if (Math.hypot(p.x - z.x, p.y - z.y) <= z.radius) {
          damagePlayer(session, z.dmg, events, { chillDuration: z.kind === 'enemy-cryo' ? 1.8 : 0 });
        }
        spawnBurst(session, z.x, z.y, z.color, 12, 3.8);
        addFx(session, { kind: 'shockwave', x: z.x, y: z.y, radius: z.radius, color: z.color, life: 0.44, pillar: z.kind === 'enemy-meteor' });
        if (z.kind === 'enemy-meteor') {
          addDecal(session, z.x, z.y, 'cracks', z.color || '#ff4733', z.radius * 0.68);
        }
      } else {
        if (z.healPct && Math.hypot(p.x - z.x, p.y - z.y) <= z.radius + 0.5) {
          p.hp = Math.min(session.stats.maxHp, p.hp + Math.max(2, Math.round(session.stats.maxHp * z.healPct)));
        }
        if (z.wardPct) {
          p.ward = Math.min(Math.round(session.stats.maxHp * 0.65), p.ward + Math.max(2, Math.round(session.stats.maxHp * z.wardPct)));
        }
        for (const m of session.world.monsters) {
          if (m.hp <= 0) continue;
          if (Math.hypot(m.x - z.x, m.y - z.y) <= z.radius + m.radius) {
            if (z.kind === 'plague' || z.kind === 'chronosphere') m.slowUntil = Math.max(m.slowUntil, session.time + 1.2);
            if (z.contagion) m.plaguedUntil = session.time + 2.5;
            const hit = rollDamage(session, z.atkScale, z.magScale, { target: m });
            damageMonster(session, m, hit.amount, { isCrit: hit.isCrit, color: z.color, events });
          }
        }
      }
    }
  }

  // Update Monsters & Boss AI
  for (const m of session.world.monsters) {
    if (m.hp <= 0) continue;
    if (Math.hypot(m.kbVx || 0, m.kbVy || 0) > 0.05) {
      const movedKb = moveWithCornerSlide(session.world, m.x, m.y, (m.kbVx || 0) * dt, (m.kbVy || 0) * dt, m.radius);
      m.x = movedKb.x;
      m.y = movedKb.y;
      const decay = Math.exp(-11 * dt);
      m.kbVx *= decay;
      m.kbVy *= decay;
    } else {
      m.kbVx = 0;
      m.kbVy = 0;
    }
    if (session.time < m.burnUntil && Math.floor((session.time - dt) * 2) !== Math.floor(session.time * 2)) {
      damageMonster(session, m, Math.max(1, Math.round(m.burnDps * 0.5)), { color: '#ff8a3d', events, canProc: false });
      if (m.hp <= 0) continue;
    }
    if (session.time < m.stunUntil) continue;

    const dx = p.x - m.x;
    const dy = p.y - m.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 10.5) m.aggro = true;
    if (!m.aggro) continue;

    if (m.affixes.includes('Blink-Wired') && dist > 3.5 && dist < 8.5) {
      m.novaTimer -= dt;
      if (m.novaTimer <= 0) {
        m.novaTimer = 4.5;
        const bx = p.x - (dx / dist) * 1.4;
        const by = p.y - (dy / dist) * 1.4;
        if (isWalkable(session.world, bx, by, m.radius)) {
          addFx(session, { kind: 'lightning', x1: m.x, y1: m.y, x2: bx, y2: by, color: '#c76bff', life: 0.28 });
          spawnBurst(session, m.x, m.y, '#c76bff', 8, 2.5);
          m.x = bx;
          m.y = by;
          m.attackTimer = Math.max(m.attackTimer, 0.42);
        }
      }
    }

    if (m.affixes.includes('Cryo-Hexed') && dist < 4.6) {
      m.cryoTimer = (m.cryoTimer ?? 3.0) - dt;
      if (m.cryoTimer <= 0) {
        m.cryoTimer = 5.0;
        session.zones.push({
          kind: 'enemy-cryo',
          x: m.x,
          y: m.y,
          radius: 2.25,
          born: session.time,
          until: session.time + 1.05,
          tick: 2.0,
          nextTick: session.time + 0.96,
          dmg: Math.round(m.dmg * 0.9),
          color: '#38e8ff',
          telegraph: true,
        });
        events.push('telegraph');
      }
    }

    // Boss 3-pattern telegraphed signature mechanics
    if (m.rank >= 3) {
      m.novaTimer -= dt;
      if (m.novaTimer <= 0) {
        m.novaTimer = 4.0;
        m.bossPattern = ((m.bossPattern || 0) + 1) % 3;
        if (m.bossPattern === 1) {
          addFx(session, { kind: 'shockwave', x: m.x, y: m.y, radius: 3.6, color: '#ff7b29', life: 0.48 });
          for (let k = 0; k < 8; k++) {
            const ang = (Math.PI * 2 * k) / 8 + session.time * 0.3;
            session.enemyProjectiles.push({
              x: m.x,
              y: m.y,
              vx: Math.cos(ang) * 5.8,
              vy: Math.sin(ang) * 5.8,
              radius: 0.28,
              dmg: Math.round(m.dmg * 0.85),
              life: 2.2,
              color: '#ff7b29',
            });
          }
        } else if (m.bossPattern === 2) {
          // Abyssal Meteor Cataclysm: 3 telegraphed ground rune zones around the player!
          const baseAng = Math.atan2(dy, dx);
          const spots = [
            { x: p.x, y: p.y },
            { x: p.x + Math.cos(baseAng + 1.35) * 2.5, y: p.y + Math.sin(baseAng + 1.35) * 2.5 },
            { x: p.x + Math.cos(baseAng - 1.35) * 2.5, y: p.y + Math.sin(baseAng - 1.35) * 2.5 },
          ];
          for (const sp of spots) {
            const sx = Math.max(2, Math.min(session.world.width - 2, sp.x));
            const sy = Math.max(2, Math.min(session.world.height - 2, sp.y));
            if (isWalkable(session.world, sx, sy, 0.32)) {
              session.zones.push({
                kind: 'enemy-meteor',
                x: sx,
                y: sy,
                radius: 1.95,
                born: session.time,
                until: session.time + 1.18,
                tick: 2.0,
                nextTick: session.time + 1.08,
                dmg: Math.round(m.dmg * 1.15),
                color: '#ff3864',
                telegraph: true,
              });
            }
          }
          events.push('telegraph');
        } else {
          // Overlord Phase-Lunge + Slam Telegraph
          if (dist > 2.2 && dist < 8.5) {
            const lx = m.x + (dx / dist) * Math.min(2.6, dist - 1.5);
            const ly = m.y + (dy / dist) * Math.min(2.6, dist - 1.5);
            if (isWalkable(session.world, lx, ly, m.radius)) {
              addFx(session, { kind: 'lightning', x1: m.x, y1: m.y, x2: lx, y2: ly, color: '#ff7b29', life: 0.28 });
              m.x = lx;
              m.y = ly;
            }
          }
          session.zones.push({
            kind: 'enemy-meteor',
            x: m.x,
            y: m.y,
            radius: 2.45,
            born: session.time,
            until: session.time + 1.05,
            tick: 2.0,
            nextTick: session.time + 0.95,
            dmg: Math.round(m.dmg * 1.1),
            color: '#ff7b29',
            telegraph: true,
          });
          events.push('telegraph');
        }
      }
    }

    const slowFactor = session.time < m.slowUntil ? 0.55 : 1.0;
    m.attackAnim = Math.max(0, (m.attackAnim || 0) - dt);
    let chaseX = p.x;
    let chaseY = p.y;
    if (m.rank < 3 && session.allies?.length) {
      const decoy = session.allies.find(a => a.kind === 'decoy' && Math.hypot(a.x - m.x, a.y - m.y) <= 4.2);
      if (decoy) {
        chaseX = decoy.x;
        chaseY = decoy.y;
      }
    }
    const cdx = chaseX - m.x;
    const cdy = chaseY - m.y;
    const cdist = Math.hypot(cdx, cdy);

    m.facingX = cdx / (cdist || 1);
    m.facingY = cdy / (cdist || 1);
    const desiredStop = m.ranged ? m.range * 0.75 : m.range;
    let sepX = 0;
    let sepY = 0;
    for (const other of session.world.monsters) {
      if (other === m || other.hp <= 0) continue;
      const odx = m.x - other.x;
      const ody = m.y - other.y;
      const od = Math.hypot(odx, ody);
      const minSep = m.radius + other.radius + 0.16;
      if (od > 0.01 && od < minSep) {
        const push = (minSep - od) / minSep;
        sepX += (odx / od) * push * 0.65;
        sepY += (ody / od) * push * 0.65;
      }
    }
    if (cdist > desiredStop || Math.hypot(sepX, sepY) > 0.05) {
      const chaseW = cdist > desiredStop ? 1 : 0;
      const vx = (cdx / (cdist || 1)) * chaseW + sepX;
      const vy = (cdy / (cdist || 1)) * chaseW + sepY;
      const vLen = Math.hypot(vx, vy) || 1;
      const stepSpd = m.speed * slowFactor * dt * (chaseW ? 1 : 0.45);
      m.walkDist = (m.walkDist || 0) + stepSpd;
      const movedM = moveWithCornerSlide(session.world, m.x, m.y, (vx / vLen) * stepSpd, (vy / vLen) * stepSpd, m.radius);
      m.x = movedM.x;
      m.y = movedM.y;
    }

    m.attackTimer -= dt * slowFactor;
    if (m.attackTimer <= 0 && dist <= m.range + 0.35) {
      m.attackTimer = m.cd;
      m.attackAnim = 0.28;
      if (m.ranged) {
        const shots = m.kind === 'weaver' ? [-0.18, 0, 0.18] : [0];
        const baseA = Math.atan2(dy, dx);
        for (const sOff of shots) {
          const a = baseA + sOff;
          session.enemyProjectiles.push({
            x: m.x,
            y: m.y,
            vx: Math.cos(a) * 6.8,
            vy: Math.sin(a) * 6.8,
            radius: 0.24,
            dmg: m.dmg,
            life: 1.8,
            color: m.color,
          });
        }
      } else {
        damagePlayer(session, m.dmg, events);
        if (m.affixes.includes('Vampiric')) {
          m.hp = Math.min(m.maxHp, m.hp + Math.round(m.dmg * 1.4));
        }
      }
    }
  }

  // Update Enemy Projectiles
  for (let i = session.enemyProjectiles.length - 1; i >= 0; i--) {
    const ep = session.enemyProjectiles[i];
    ep.life -= dt;
    ep.x += ep.vx * dt;
    ep.y += ep.vy * dt;
    if (ep.life <= 0 || !isWalkable(session.world, ep.x, ep.y, 0.08)) {
      session.enemyProjectiles.splice(i, 1);
      continue;
    }
    if (Math.hypot(ep.x - p.x, ep.y - p.y) <= ep.radius + 0.36) {
      damagePlayer(session, ep.dmg, events);
      session.enemyProjectiles.splice(i, 1);
    }
  }

  // Ground Loot Magnet (Creds & Potions auto-collect smoothly; Items show pickup prompt or auto-collect on walk-over if bag has room!)
  session.nearbyLoot = null;
  let nearestLootDist = 1.65;
  for (let i = session.world.groundLoot.length - 1; i >= 0; i--) {
    const l = session.world.groundLoot[i];
    const dist = Math.hypot(l.x - p.x, l.y - p.y);
    if (l.kind === 'creds' && dist < 2.6) {
      l.x += ((p.x - l.x) / (dist || 1)) * 9.0 * dt;
      l.y += ((p.y - l.y) / (dist || 1)) * 9.0 * dt;
      if (dist < 0.65) {
        hero.creds = Math.min(MAX_CREDS, hero.creds + l.amount);
        if (session.stats.legendaries.has(10)) p.shrineHasteUntil = Math.max(p.shrineHasteUntil, session.time + 2.5);
        addFloatingText(session, p.x, p.y - 0.45, `+${l.amount} ¤`, '#ffd147');
        session.world.groundLoot.splice(i, 1);
        events.push('coin');
        continue;
      }
    } else if ((l.kind === 'hp-pot' || l.kind === 'flux-pot') && dist < 1.8) {
      const field = l.kind === 'hp-pot' ? 'hpPots' : 'fluxPots';
      if (hero[field] < 20) {
        hero[field] += 1;
        addFloatingText(session, p.x, p.y - 0.5, l.kind === 'hp-pot' ? '+1 NANO-STIM' : '+1 AETHER CELL', l.kind === 'hp-pot' ? '#3dff9e' : '#3bf0ff');
        session.world.groundLoot.splice(i, 1);
        events.push('coin');
        continue;
      }
    } else if (l.kind === 'item') {
      if (dist < 0.72 && hero.bag.length < MAX_BAG) {
        pickupGroundItem(session, l.id, events);
        continue;
      }
      if (dist < nearestLootDist) {
        nearestLootDist = dist;
        session.nearbyLoot = l;
      }
    }
  }

  // Check Nearby Stations / Props & Walk-In Portals
  session.nearbyStation = null;
  let bestStationDist = 2.1;
  for (const st of session.world.stations) {
    const d = Math.hypot(st.x - p.x, st.y - p.y);
    if (d < bestStationDist) {
      bestStationDist = d;
      session.nearbyStation = st;
    }
    // Seamless Diablo walk-into-dungeon-entrance & walk-into-portal feel!
    if (p.transitionLock <= 0 && d < (st.kind === 'dungeon-gate' ? 1.28 : 0.96)) {
      if (st.kind === 'dungeon-gate') {
        enterDungeonFloor(session, 1);
        events.push('enter-dungeon');
        return events;
      }
      if (st.kind === 'town-portal' && hero.portalFloor > 0) {
        enterDungeonFloor(session, hero.portalFloor, { viaPortal: true });
        events.push('enter-dungeon');
        return events;
      }
    }
  }
  for (const prop of session.world.props) {
    if (prop.opened || prop.kind === 'barrel') continue;
    const d = Math.hypot(prop.x - p.x, prop.y - p.y);
    if (d < 1.75 && d < bestStationDist) {
      bestStationDist = d;
      session.nearbyStation = {
        id: `prop-${prop.id}`,
        kind: prop.kind,
        prop,
        x: prop.x,
        y: prop.y,
        label: prop.kind === 'chest' ? (prop.rarity === 'gilded' ? 'OPEN GILDED CYBER-CACHE' : 'OPEN SUPPLY CACHE') : 'ACTIVATE ARCANE SHRINE',
        color: '#ffd147',
      };
    }
  }
  if (autoInteractPending) {
    checkPendingInteract(session, autoInteractPending);
  }

  // Update Slashes, Volumetric FX, 3D Ballistic Sparks & Floating Combat Texts
  if (session.slashes) {
    for (let i = session.slashes.length - 1; i >= 0; i--) {
      session.slashes[i].life -= dt;
      if (session.slashes[i].life <= 0) session.slashes.splice(i, 1);
    }
  }
  if (session.fx) {
    for (let i = session.fx.length - 1; i >= 0; i--) {
      const fx = session.fx[i];
      fx.life -= dt;
      if (fx.followPlayer) {
        fx.x = p.x;
        fx.y = p.y;
      }
      if (fx.life <= 0) session.fx.splice(i, 1);
    }
  }
  for (let i = session.particles.length - 1; i >= 0; i--) {
    const pt = session.particles[i];
    pt.life -= dt;
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    if (pt.z !== undefined) {
      pt.vz -= 12.8 * dt;
      pt.z += pt.vz * dt;
      if (pt.z < 0.06) {
        pt.z = 0.06;
        pt.vz = Math.abs(pt.vz) * 0.42;
        pt.vx *= 0.78;
        pt.vy *= 0.78;
      }
    }
    if (pt.life <= 0) session.particles.splice(i, 1);
  }
  for (let i = session.texts.length - 1; i >= 0; i--) {
    const t = session.texts[i];
    t.life -= dt;
    t.y -= 0.7 * dt;
    if (t.life <= 0) session.texts.splice(i, 1);
  }

  syncHeroVitalsToSave(session);
  return events;
}

export function triggerContextAction(session, events = []) {
  if (session.defeated) return null;
  if (session.nearbyLoot) {
    if (pickupGroundItem(session, session.nearbyLoot.id, events)) return 'loot';
  }
  const st = session.nearbyStation;
  if (!st) return null;
  if (st.prop) {
    openProp(session, st.prop, events);
    return st.kind;
  }
  if (st.kind === 'dungeon-gate') {
    enterDungeonFloor(session, 1);
    events.push('enter-dungeon');
    return 'dungeon-gate';
  }
  if (st.kind === 'town-portal') {
    const hero = session.state.heroes[session.classId];
    if (hero.portalFloor > 0) {
      enterDungeonFloor(session, hero.portalFloor, { viaPortal: true });
      events.push('enter-dungeon');
      return 'town-portal';
    }
  }
  if (st.kind === 'stairs-down') {
    if (bossAliveOnFloor(session)) {
      addFloatingText(session, session.player.x, session.player.y - 0.75, 'DEFEAT THE FLOOR BOSS FIRST!', '#ff5577', true);
      return 'locked';
    }
    enterDungeonFloor(session, session.world.floor + 1);
    events.push('descend');
    return 'stairs-down';
  }
  if (st.kind === 'stairs-up') {
    if (session.world.floor <= 1) {
      returnToTown(session, { spawnAt: 'gate' });
      events.push('portal');
      return 'town';
    }
    enterDungeonFloor(session, session.world.floor - 1);
    events.push('ascend');
    return 'stairs-up';
  }
  // Town NPCs ('healer', 'armory', 'stash', 'waypoint') handled by UI modal opener
  return st.kind;
}
