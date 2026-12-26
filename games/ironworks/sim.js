// Ironworks — Deterministic 60 TPS Factorio-Grade Factory Simulation Engine
// Dual-lane belts, undergrounds, splitters, articulated inserters, mining drills,
// smelting, fabricators, fluid/steam power, electrical grid networks, solar/accumulators,
// petrochem, research labs, recursive hand-crafting, pollution, alien combat & orbital silo.

import {
  WORLD_SIZE, MODES, MAX_ENTITIES, MAX_DELTAS,
  emptyState, validState, recordsFromState, normalizeState,
} from './progress.js';
import {
  DIR_DX, DIR_DY, ITEMS, ENTITIES, FLUIDS, RECIPES, TECHS, TECH_MAP,
  entitySize, isRecipeUnlocked, canTechResearch, fuelValueKj, smeltOutputFor,
} from './catalog.js';
import {
  BIOME, ORE_NONE, ORE_IRON, ORE_COPPER, ORE_COAL, ORE_STONE, ORE_OIL, ORE_TO_ITEM,
  PROP_NONE, PROP_TREE, PROP_ROCK,
  generateWorld, tileIdx, inBounds, revealRadius, addPollution, stepPollution, pollutionAt,
  isDeathworldSeed,
} from './world.js';

export const FIXED_DT = 1 / 60;
export const ROCKET_PARTS_REQUIRED = 20;
const DAY_CYCLE_SEC = 260; // ~4.3 min full Day/Dusk/Night/Dawn cycle

export function countInv(inv, id) {
  return inv[id] || 0;
}

export function addInv(inv, id, qty = 1) {
  if (!id || qty <= 0) return;
  inv[id] = (inv[id] || 0) + qty;
}

export function takeInv(inv, id, qty = 1) {
  const cur = inv[id] || 0;
  if (cur < qty) return false;
  if (cur === qty) delete inv[id];
  else inv[id] = cur - qty;
  return true;
}

export function invTotalCount(inv) {
  let n = 0;
  for (const k in inv) n += inv[k];
  return n;
}

function makeRuntimeEntity(typeId, x, y, dir = 0, id = 1) {
  const def = ENTITIES[typeId];
  return {
    id,
    t: typeId,
    x,
    y,
    d: dir & 3,
    hp: def ? def.hp : 150,
    maxHp: def ? def.hp : 150,
    r: typeId.startsWith('ug_belt_') ? 'in' : '',
    fuelKj: 0,
    fuelMaxKj: 4000,
    progress: 0,
    inv: {},      // general / input / ammo / fuel store
    outInv: {},   // finished products for furnaces / assemblers / chem / refinery / silo
    // Belts
    lanes: [[], []], // 0: left lane, 1: right lane; items: { item, pos }
    splitterToggle: [0, 0],
    // Inserter runtime
    held: '',
    armT: 0,      // 0 = at pickup, 1 = at drop
    armState: 'idle', // idle | swinging | returning
    // Fluid runtime
    fluid: '',
    fluidAmt: 0,
    fluid2: '',   // secondary fluid buffer (boiler steam out, refinery/chem secondary)
    fluidAmt2: 0,
    fluid3: '',   // tertiary fluid buffer (refinery petrol_gas out)
    fluidAmt3: 0,
    // Power runtime
    netId: -1,
    powerSat: 1,
    active: false,
    status: 'idle', // working | idle | no_power | no_fuel | full | no_recipe | no_fluid
    // Combat / visual runtime
    angle: dir * (Math.PI / 2),
    fireCd: 0,
    animPhase: 0,
    rocketParts: 0,
    rocketLaunching: 0, // >0 during liftoff animation
    gateOpen: 0,
    chestLimit: 0, // 0 = unlimited
    prodBonusProg: 0,
    modBonuses: { speed: 0, power: 0, prod: 0, poll: 0, beaconed: false },
  };
}

export function createSession(savedState = null) {
  const base = savedState && validState(savedState) ? normalizeState(savedState) : emptyState();
  const world = generateWorld(base.seed, base.mode);

  const session = {
    version: 1,
    mode: base.mode,
    seed: base.seed,
    tick: base.tick,
    dayTime: base.dayTime / 10000, // 0..1 (0.0=dawn, 0.25=noon, 0.65=dusk, 0.82=midnight)
    world,
    grid: new Array(WORLD_SIZE * WORLD_SIZE).fill(null),
    entities: [],
    nextEntId: 1,
    player: {
      x: base.player.x / 10,
      y: base.player.y / 10,
      vx: 0,
      vy: 0,
      hp: base.player.hp,
      maxHp: base.player.maxHp,
      dir: base.player.dir,
      gunTier: base.player.gunTier,
      fireCd: 0,
      walkPhase: 0,
      moveBlend: 0,
      moveYaw: 0, // Continuous 3D world yaw Math.atan2(dx, dz) for lower body
      aimYaw: 0,  // Continuous 3D world yaw Math.atan2(dx, dz) for upper torso & weapon/cutter
      aimHold: 0, // Seconds remaining in active combat/mining aim lock
      muzzleTimer: 0,
      mining: null, // { tx, ty, progress, duration, kind, targetId }
      hurtFlash: 0,
      vehicle: '', // '' | 'rover' | 'spider_mech'
    },
    inv: {},
    quickbar: [...base.quickbar],
    unlocked: new Set(base.unlocked),
    research: { tech: base.research.tech, progress: base.research.progress },
    researchQueue: [],
    craftQueue: [], // [{ recipeId, timeLeft, totalTime, refund: {item:qty} }]
    stats: { ...base.stats },
    records: { ...base.records },
    // Power networks
    netsDirty: true,
    powerNets: [],
    wires: [],
    powerSummary: { genKw: 0, capKw: 0, demandKw: 0, sat: 1, solarKw: 0, steamKw: 0, accChargePct: 0, accCapMj: 0 },
    // Fluid adjacency cache
    fluidDirty: true,
    // Combat, Drones, Blueprints & Dynamic World VFX
    enemies: [],
    projectiles: [],
    particles: [],
    firePools: [], // [{ x, y, life, maxLife, dps }]
    ghosts: [],    // [{ id, itemId, t, x, y, d, r }]
    drones: [],    // [{ id, x, y, z, vx, vy, yaw, homeType, homeId, state, ... }]
    weather: { kind: 'clear', intensity: 0, timer: 85 },
    floatingTexts: [],
    clearedSet: new Set(),
    pavedSet: new Set(),
    // Rolling 60-sec production & power stats
    prodWindow: new Map(), // itemId -> ring[60]
    consWindow: new Map(),
    powerHistory: { gen: new Array(60).fill(0), demand: new Array(60).fill(0), idx: 0 },
    secAccum: 0,
    pollAccum: 0,
    raidAccum: 0,
    // Transient events emitted to UI/Audio
    events: [],
    copiedSettings: null, // { kind, recipe }
    undoStack: [],
    alerts: [],
    victoryShown: base.stats.rockets > 0,
  };

  for (const s of base.inv) session.inv[s.id] = s.c;

  // Apply saved ore deltas, cleared props/hives, and paved tiles
  for (const d of base.oreDeltas) {
    if (d.k >= 0 && d.k < world.oreAmount.length) world.oreAmount[d.k] = d.a;
  }
  for (const idx of base.cleared) {
    if (idx >= 0 && idx < world.propType.length) {
      world.propType[idx] = PROP_NONE;
      session.clearedSet.add(idx);
      const cx = idx % WORLD_SIZE;
      const cy = Math.floor(idx / WORLD_SIZE);
      const hi = world.hives.findIndex(h => h.x === cx && h.y === cy);
      if (hi >= 0) world.hives.splice(hi, 1);
    }
  }
  for (const idx of base.paved) {
    if (idx >= 0 && idx < world.biome.length && world.biome[idx] !== BIOME.WATER) {
      world.biome[idx] = BIOME.PAVED;
      session.pavedSet.add(idx);
    }
  }

  // Restore saved entities OR spawn starter Crashed Drop Pod on fresh world
  if (base.entities.length > 0) {
    for (const se of base.entities) {
      const ent = makeRuntimeEntity(se.t, se.x, se.y, se.d, session.nextEntId++);
      ent.hp = Math.min(ent.maxHp, se.h);
      ent.r = se.r;
      ent.fuelKj = se.f;
      ent.progress = se.p / 1000;
      if (se.t === 'silo') ent.rocketParts = Math.min(ROCKET_PARTS_REQUIRED, Math.floor(se.p / 500));
      for (const st of se.i) {
        const def = ENTITIES[se.t];
        if ((def.kind === 'furnace' || def.kind === 'assembler' || def.kind === 'chem' || def.kind === 'refinery') && isRecipeOutputItem(se.t, se.r, st.id)) {
          ent.outInv[st.id] = st.c;
        } else {
          ent.inv[st.id] = st.c;
        }
      }
      for (const bi of se.b) {
        ent.lanes[bi.l].push({ item: bi.id, pos: bi.p / 100 });
      }
      ent.lanes[0].sort((a, b) => b.pos - a.pos);
      ent.lanes[1].sort((a, b) => b.pos - a.pos);
      ent.fluid = se.fl;
      ent.fluidAmt = se.fa / 10;
      insertEntityIntoGrid(session, ent);
    }
  } else if (base.tick === 0) {
    // Fresh crash site: place smoking Crashed Drop Pod near (82, 79) with bonus starter salvage
    const pod = makeRuntimeEntity('wreck_pod', 82, 79, 0, session.nextEntId++);
    pod.inv = { iron_plate: 24, copper_plate: 12, iron_gear: 8, coal: 16, stone: 10, timber: 12, repair_pack: 2 };
    insertEntityIntoGrid(session, pod);
  }

  rebuildPowerNetworks(session);
  revealRadius(world, session.player.x, session.player.y, 18);
  return session;
}

function isRecipeOutputItem(entType, recipeId, itemId) {
  if (entType === 'furnace_stone' || entType === 'furnace_steel' || entType === 'furnace_elec') {
    return itemId === 'iron_plate' || itemId === 'copper_plate' || itemId === 'stone_brick' || itemId === 'steel_plate';
  }
  const r = RECIPES[recipeId];
  return !!(r && r.out && Object.hasOwn(r.out, itemId));
}

function insertEntityIntoGrid(session, ent) {
  const { w, h } = entitySize(ent.t, ent.d);
  session.entities.push(ent);
  for (let dy = 0; dy < h; dy++) {
    for (let dx = 0; dx < w; dx++) {
      if (inBounds(ent.x + dx, ent.y + dy)) {
        session.grid[tileIdx(ent.x + dx, ent.y + dy)] = ent;
      }
    }
  }
  session.netsDirty = true;
  session.fluidDirty = true;
}

function removeEntityFromGrid(session, ent) {
  const { w, h } = entitySize(ent.t, ent.d);
  for (let dy = 0; dy < h; dy++) {
    for (let dx = 0; dx < w; dx++) {
      if (inBounds(ent.x + dx, ent.y + dy)) {
        const idx = tileIdx(ent.x + dx, ent.y + dy);
        if (session.grid[idx] === ent) session.grid[idx] = null;
      }
    }
  }
  const i = session.entities.indexOf(ent);
  if (i >= 0) session.entities.splice(i, 1);
  session.netsDirty = true;
  session.fluidDirty = true;
}

export function entityAt(session, tx, ty) {
  if (!inBounds(tx, ty)) return null;
  return session.grid[tileIdx(tx, ty)];
}

export function exportState(session) {
  const world = session.world;
  const mergedPlayerInv = { ...session.inv };
  if (session.drones) {
    for (const d of session.drones) {
      if (d.carryItem && d.carryQty > 0) {
        mergedPlayerInv[d.carryItem] = (mergedPlayerInv[d.carryItem] || 0) + d.carryQty;
      }
    }
  }
  const invStacks = Object.entries(mergedPlayerInv)
    .filter(([, c]) => c > 0)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(0, 90)
    .map(([id, c]) => ({ id, c: Math.min(9_999_999, Math.floor(c)) }));

  const entities = session.entities.slice(0, MAX_ENTITIES).map(e => {
    const mergedInv = {};
    for (const k in e.inv) if (e.inv[k] > 0) mergedInv[k] = (mergedInv[k] || 0) + e.inv[k];
    for (const k in e.outInv) if (e.outInv[k] > 0) mergedInv[k] = (mergedInv[k] || 0) + e.outInv[k];
    const invArr = Object.entries(mergedInv)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(0, 16)
      .map(([id, c]) => ({ id, c: Math.min(9_999_999, Math.floor(c)) }));

    const beltArr = [];
    if (e.lanes) {
      for (let lane = 0; lane < 2; lane++) {
        for (const bi of e.lanes[lane]) {
          if (beltArr.length < 8) {
            beltArr.push({ l: lane, p: Math.max(0, Math.min(100, Math.round(bi.pos * 100))), id: bi.item });
          }
        }
      }
    }

    const progInt = e.t === 'silo'
      ? Math.min(10_000, Math.round(e.rocketParts * 500 + e.progress * 500))
      : Math.max(0, Math.min(10_000, Math.round(e.progress * 1000)));

    return {
      t: e.t,
      x: e.x,
      y: e.y,
      d: e.d & 3,
      h: Math.max(1, Math.min(50_000, Math.round(e.hp))),
      r: e.r || '',
      f: Math.max(0, Math.min(1_000_000, Math.round(e.fuelKj))),
      p: progInt,
      i: invArr,
      b: beltArr,
      fl: e.fluid || '',
      fa: Math.max(0, Math.min(500_000, Math.round(e.fluidAmt * 10))),
    };
  });

  const oreDeltas = [];
  for (let i = 0; i < world.oreAmount.length && oreDeltas.length < MAX_DELTAS; i++) {
    if (world.oreBaseAmount[i] > 0 && world.oreAmount[i] !== world.oreBaseAmount[i]) {
      oreDeltas.push({ k: i, a: Math.max(0, world.oreAmount[i]) });
    }
  }

  const cleared = Array.from(session.clearedSet).slice(0, MAX_DELTAS);
  const paved = Array.from(session.pavedSet).slice(0, MAX_DELTAS);

  const rawState = {
    version: 1,
    mode: session.mode,
    seed: session.seed,
    tick: Math.min(999_999_999, Math.floor(session.tick)),
    dayTime: Math.max(0, Math.min(10_000, Math.round(session.dayTime * 10000))),
    player: {
      x: Math.max(0, Math.min(WORLD_SIZE * 10, Math.round(session.player.x * 10))),
      y: Math.max(0, Math.min(WORLD_SIZE * 10, Math.round(session.player.y * 10))),
      hp: Math.max(0, Math.min(session.player.maxHp, Math.round(session.player.hp))),
      maxHp: Math.round(session.player.maxHp),
      dir: session.player.dir & 7,
      gunTier: session.player.gunTier,
    },
    inv: invStacks,
    quickbar: session.quickbar.slice(0, 10).map(q => (ITEMS[q] ? q : '')),
    unlocked: Array.from(session.unlocked),
    research: { tech: session.research.tech || '', progress: Math.max(0, Math.floor(session.research.progress)) },
    stats: {
      produced: Math.floor(session.stats.produced),
      science: Math.floor(session.stats.science),
      rockets: Math.floor(session.stats.rockets),
      killed: Math.floor(session.stats.killed),
      built: Math.floor(session.stats.built),
      peakPowerKw: Math.floor(session.stats.peakPowerKw),
      peakSpm: Math.floor(session.stats.peakSpm),
    },
    entities,
    oreDeltas,
    cleared,
    paved,
    records: { ...session.records },
  };
  rawState.records = recordsFromState(rawState);
  return rawState;
}

// ============================================================
// PLACEMENT, FAST-REPLACE, ROTATION, DECONSTRUCTION & PAVING
// ============================================================

export function canPlace(session, itemId, tx, ty, dir = 0) {
  const item = ITEMS[itemId];
  if (!item) return { ok: false, reason: 'Invalid item' };

  if (item.placeTile === 'paved') {
    if (!inBounds(tx, ty)) return { ok: false, reason: 'Out of bounds' };
    const idx = tileIdx(tx, ty);
    if (session.world.biome[idx] === BIOME.WATER) return { ok: false, reason: 'Cannot pave water' };
    if (session.world.biome[idx] === BIOME.PAVED) return { ok: false, reason: 'Already paved' };
    return { ok: true, mode: 'pave' };
  }

  const typeId = item.placeEntity;
  if (!typeId || !ENTITIES[typeId]) return { ok: false, reason: 'Not placeable' };
  const def = ENTITIES[typeId];
  const { w, h } = entitySize(typeId, dir);

  if (tx < 1 || ty < 1 || tx + w >= WORLD_SIZE - 1 || ty + h >= WORLD_SIZE - 1) {
    return { ok: false, reason: 'Too close to map edge' };
  }
  if (session.entities.length >= MAX_ENTITIES) {
    return { ok: false, reason: 'Factory entity cap reached' };
  }

  // Check fast-replace upgrade on identical footprint or upgradeGroup
  const existing = entityAt(session, tx, ty);
  if (existing && existing.x === tx && existing.y === ty && existing.t !== typeId) {
    const exDef = ENTITIES[existing.t];
    const exSize = entitySize(existing.t, existing.d);
    const sameGroup = (exDef?.upgradeGroup && exDef.upgradeGroup === def.upgradeGroup) ||
      (exDef && exDef.kind === def.kind && ['belt', 'ug_belt', 'splitter', 'inserter', 'chest', 'furnace', 'assembler', 'pole'].includes(def.kind));
    if (sameGroup && ((exSize.w === w && exSize.h === h) || (def.kind === 'splitter' && exDef.kind === 'splitter'))) {
      return { ok: true, mode: 'upgrade', target: existing };
    }
  }

  let hasWaterAdj = false;
  let hasOre = false;
  let hasOil = false;

  for (let dy = 0; dy < h; dy++) {
    for (let dx = 0; dx < w; dx++) {
      const gx = tx + dx;
      const gy = ty + dy;
      const idx = tileIdx(gx, gy);
      if (session.world.biome[idx] === BIOME.WATER) return { ok: false, reason: 'Cannot build on water' };
      if (session.grid[idx]) return { ok: false, reason: 'Tile occupied' };
      const ot = session.world.oreType[idx];
      if (ot >= ORE_IRON && ot <= ORE_STONE && session.world.oreAmount[idx] > 0) hasOre = true;
      if (ot === ORE_OIL && session.world.oreAmount[idx] > 0) hasOil = true;
    }
  }

  // Check hive overlap
  for (const hive of session.world.hives) {
    if (hive.x >= tx - 1 && hive.x <= tx + w && hive.y >= ty - 1 && hive.y <= ty + h) {
      return { ok: false, reason: 'Blocked by Alien Hive' };
    }
  }

  if (def.kind === 'offshore') {
    for (let nd = 0; nd < 4; nd++) {
      const nx = tx + DIR_DX[nd];
      const ny = ty + DIR_DY[nd];
      if (inBounds(nx, ny) && session.world.biome[tileIdx(nx, ny)] === BIOME.WATER) {
        hasWaterAdj = true;
      }
    }
    if (!hasWaterAdj) return { ok: false, reason: 'Must sit next to Water shoreline' };
  }

  if (def.kind === 'drill') {
    const rad = def.mineRadius || 0;
    for (let dy = -rad; dy < h + rad && !hasOre; dy++) {
      for (let dx = -rad; dx < w + rad && !hasOre; dx++) {
        const gx = tx + dx;
        const gy = ty + dy;
        if (!inBounds(gx, gy)) continue;
        const idx = tileIdx(gx, gy);
        const ot = session.world.oreType[idx];
        if (ot >= ORE_IRON && ot <= ORE_STONE && session.world.oreAmount[idx] > 0) hasOre = true;
      }
    }
    if (!hasOre) return { ok: false, reason: 'Must cover Ferrite, Cuprite, Coal or Limestone' };
  }

  if (def.kind === 'pumpjack' && !hasOil) {
    return { ok: false, reason: 'Must be placed over a Crude Oil Seep' };
  }

  return { ok: true, mode: 'place' };
}

export function placeItem(session, itemId, tx, ty, dir = 0, free = false) {
  if (!free && countInv(session.inv, itemId) < 1) return { ok: false, reason: 'None in inventory' };
  const check = canPlace(session, itemId, tx, ty, dir);
  if (!check.ok) return check;

  if (check.mode === 'pave') {
    if (!free) takeInv(session.inv, itemId, 1);
    const idx = tileIdx(tx, ty);
    session.world.biome[idx] = BIOME.PAVED;
    session.pavedSet.add(idx);
    session.events.push({ kind: 'place', x: tx + 0.5, y: ty + 0.5, type: 'paved' });
    return { ok: true, paved: true };
  }

  const typeId = ITEMS[itemId].placeEntity;
  const def = ENTITIES[typeId];

  if (check.mode === 'upgrade') {
    const target = check.target;
    const oldType = target.t;
    if (!free) takeInv(session.inv, itemId, 1);
    addInv(session.inv, oldType === 'pipe_ent' ? 'pipe' : oldType, 1);
    target.t = typeId;
    target.maxHp = def.hp;
    target.hp = def.hp;
    if (def.rotatable && def.kind !== 'splitter') target.d = dir & 3;
    session.netsDirty = true;
    session.fluidDirty = true;
    session.events.push({ kind: 'place', x: tx + 0.5, y: ty + 0.5, type: typeId });
    return { ok: true, entity: target, upgraded: true };
  }

  if (!free) takeInv(session.inv, itemId, 1);

  // Auto-clear trees & rocks under footprint
  const { w, h } = entitySize(typeId, dir);
  for (let dy = 0; dy < h; dy++) {
    for (let dx = 0; dx < w; dx++) {
      const idx = tileIdx(tx + dx, ty + dy);
      if (session.world.propType[idx] === PROP_TREE) {
        session.world.propType[idx] = PROP_NONE;
        session.clearedSet.add(idx);
        addInv(session.inv, 'timber', 4);
      } else if (session.world.propType[idx] === PROP_ROCK) {
        session.world.propType[idx] = PROP_NONE;
        session.clearedSet.add(idx);
        addInv(session.inv, 'stone', 12);
        addInv(session.inv, 'coal', 4);
      }
    }
  }

  let useDir = dir & 3;
  // Auto-orient offshore pump facing AWAY from adjacent water so output pipe connects cleanly to land
  if (def.kind === 'offshore') {
    for (let nd = 0; nd < 4; nd++) {
      const nx = tx + DIR_DX[nd];
      const ny = ty + DIR_DY[nd];
      if (inBounds(nx, ny) && session.world.biome[tileIdx(nx, ny)] === BIOME.WATER) {
        useDir = (nd + 2) & 3;
        break;
      }
    }
  }

  const ent = makeRuntimeEntity(typeId, tx, ty, useDir, session.nextEntId++);

  // Auto-detect underground belt exit pairing!
  if (def.kind === 'ug_belt') {
    ent.r = 'in';
    const bdx = -DIR_DX[useDir];
    const bdy = -DIR_DY[useDir];
    for (let dist = 1; dist <= def.maxSpan; dist++) {
      const partner = entityAt(session, tx + bdx * dist, ty + bdy * dist);
      if (partner && partner.t === typeId && partner.d === useDir) {
        if (partner.r === 'in') ent.r = 'out';
        break;
      }
    }
  }

  // Default refinery recipe automatically set!
  if (def.kind === 'refinery') ent.r = 'oil_refining';
  if (def.kind === 'silo') ent.r = 'rocket_part';

  insertEntityIntoGrid(session, ent);
  // Clear any blueprint construction ghosts covered by this newly placed structure
  if (session.ghosts?.length) {
    session.ghosts = session.ghosts.filter(g => {
      const gs = entitySize(g.t, g.d);
      return g.x + gs.w <= tx || g.x >= tx + w || g.y + gs.h <= ty || g.y >= ty + h;
    });
  }
  session.stats.built++;
  session.undoStack.push({ kind: 'place', entId: ent.id, itemId, tx, ty });
  if (session.undoStack.length > 40) session.undoStack.shift();
  session.events.push({ kind: 'place', x: tx + w / 2, y: ty + h / 2, type: typeId });

  return { ok: true, entity: ent };
}

export function placeGhost(session, itemId, tx, ty, dir = 0, recipe = '') {
  const item = ITEMS[itemId];
  const typeId = item?.placeEntity;
  if (!typeId || !ENTITIES[typeId]) return { ok: false, reason: 'Not placeable as ghost' };
  const { w, h } = entitySize(typeId, dir);
  if (tx < 1 || ty < 1 || tx + w >= WORLD_SIZE - 1 || ty + h >= WORLD_SIZE - 1) {
    return { ok: false, reason: 'Out of bounds' };
  }
  for (let dy = 0; dy < h; dy++) {
    for (let dx = 0; dx < w; dx++) {
      const idx = tileIdx(tx + dx, ty + dy);
      if (session.world.biome[idx] === BIOME.WATER) return { ok: false, reason: 'Cannot build on water' };
      const occ = session.grid[idx];
      if (occ && occ.t === typeId && occ.x === tx && occ.y === ty) return { ok: false, reason: 'Already built' };
    }
  }
  session.ghosts ||= [];
  // Replace overlapping ghost at same anchor if present
  session.ghosts = session.ghosts.filter(g => {
    const gs = entitySize(g.t, g.d);
    return g.x + gs.w <= tx || g.x >= tx + w || g.y + gs.h <= ty || g.y >= ty + h;
  });
  if (session.ghosts.length >= 400) session.ghosts.shift();
  const ghost = { id: session.nextEntId++, itemId, t: typeId, x: tx, y: ty, d: dir & 3, r: recipe || '' };
  session.ghosts.push(ghost);
  return { ok: true, ghost };
}

export function removeGhostAt(session, tx, ty) {
  if (!session.ghosts?.length) return false;
  const before = session.ghosts.length;
  session.ghosts = session.ghosts.filter(g => {
    const gs = entitySize(g.t, g.d);
    return !(tx >= g.x && tx < g.x + gs.w && ty >= g.y && ty < g.y + gs.h);
  });
  return session.ghosts.length < before;
}

const MODULE_IDS = ['mod_speed', 'mod_prod', 'mod_eff'];

export function slottedModulesOf(ent) {
  const def = ENTITIES[ent?.t];
  const maxSlots = def?.moduleSlots || 0;
  if (maxSlots <= 0) return [];
  const out = [];
  for (const mid of MODULE_IDS) {
    const cnt = ent.inv[mid] || 0;
    for (let i = 0; i < cnt && out.length < maxSlots; i++) out.push(mid);
  }
  return out;
}

export function slotModuleInEntity(session, ent, modItemId) {
  if (!ent || !ITEMS[modItemId]?.module) return { ok: false, reason: 'Invalid module' };
  const def = ENTITIES[ent.t];
  const maxSlots = def?.moduleSlots || 0;
  if (maxSlots <= 0) return { ok: false, reason: 'Machine has no module slots' };
  if (def.kind === 'beacon' && modItemId === 'mod_prod') {
    return { ok: false, reason: 'Beacons only broadcast Speed & Eco modules' };
  }
  const cur = slottedModulesOf(ent);
  if (cur.length >= maxSlots) return { ok: false, reason: 'All module slots full' };
  if (!takeInv(session.inv, modItemId, 1)) return { ok: false, reason: 'None in inventory' };
  addInv(ent.inv, modItemId, 1);
  session.events.push({ kind: 'ui_click' });
  return { ok: true };
}

export function unslotModuleFromEntity(session, ent, modItemId) {
  if (!ent || !ITEMS[modItemId]?.module) return false;
  if (!takeInv(ent.inv, modItemId, 1)) return false;
  addInv(session.inv, modItemId, 1);
  session.events.push({ kind: 'ui_click' });
  return true;
}

function stepBeaconsAndModules(session, dt) {
  const activeBeacons = [];
  for (const e of session.entities) {
    const def = ENTITIES[e.t];
    if (!def) continue;
    if (def.kind === 'beacon') {
      const sat = e.netId >= 0 ? e.powerSat : 0;
      const mods = slottedModulesOf(e);
      if (sat <= 0.05) {
        e.active = false;
        e.status = 'no_power';
      } else if (mods.length === 0) {
        e.active = false;
        e.status = 'idle';
      } else {
        e.active = true;
        e.status = 'working';
        e.animPhase += dt * (3.2 * sat);
        let bSpeed = 0, bPower = 0, bPoll = 0;
        for (const mid of mods) {
          const m = ITEMS[mid].module;
          bSpeed += m.speed * 0.5 * sat;
          bPower += m.power * 0.5 * sat;
          bPoll += m.poll * 0.5 * sat;
        }
        activeBeacons.push({ e, cx: e.x + 1.5, cy: e.y + 1.5, auraR: def.auraR || 5.5, speed: bSpeed, power: bPower, poll: bPoll });
      }
      continue;
    }
    if (!def.moduleSlots) continue;
    let speed = 0, power = 0, prod = 0, poll = 0;
    const mods = slottedModulesOf(e);
    for (const mid of mods) {
      const m = ITEMS[mid].module;
      speed += m.speed;
      power += m.power;
      prod += m.prod;
      poll += m.poll;
    }
    e.modBonuses = { speed, power, prod, poll, beaconed: false };
  }

  if (activeBeacons.length > 0) {
    for (const e of session.entities) {
      const def = ENTITIES[e.t];
      if (!def || !def.moduleSlots || def.kind === 'beacon') continue;
      const { w, h } = entitySize(e.t, e.d);
      const ex = e.x + w / 2;
      const ey = e.y + h / 2;
      for (const b of activeBeacons) {
        if (Math.abs(ex - b.cx) <= b.auraR + w / 2 && Math.abs(ey - b.cy) <= b.auraR + h / 2) {
          e.modBonuses.speed += b.speed;
          e.modBonuses.power += b.power;
          e.modBonuses.poll += b.poll;
          e.modBonuses.beaconed = true;
        }
      }
    }
  }
}

export function rotateEntityAt(session, tx, ty, reverse = false) {
  const ent = entityAt(session, tx, ty);
  if (!ent) return false;
  const def = ENTITIES[ent.t];
  if (!def) return false;
  if (def.kind === 'ug_belt') {
    ent.r = ent.r === 'in' ? 'out' : 'in';
    session.events.push({ kind: 'rotate', x: ent.x + 0.5, y: ent.y + 0.5 });
    return true;
  }
  if (!def.rotatable) return false;
  const newDir = (ent.d + (reverse ? 3 : 1)) & 3;
  // Rectangular entities only rotate if new footprint fits
  if (def.w !== def.h) {
    const oldSize = entitySize(ent.t, ent.d);
    const newSize = entitySize(ent.t, newDir);
    for (let dy = 0; dy < newSize.h; dy++) {
      for (let dx = 0; dx < newSize.w; dx++) {
        const gx = ent.x + dx;
        const gy = ent.y + dy;
        if (!inBounds(gx, gy) || session.world.biome[tileIdx(gx, gy)] === BIOME.WATER) return false;
        const occ = session.grid[tileIdx(gx, gy)];
        if (occ && occ !== ent) return false;
      }
    }
    // Re-stamp grid
    for (let dy = 0; dy < oldSize.h; dy++) {
      for (let dx = 0; dx < oldSize.w; dx++) {
        session.grid[tileIdx(ent.x + dx, ent.y + dy)] = null;
      }
    }
    ent.d = newDir;
    for (let dy = 0; dy < newSize.h; dy++) {
      for (let dx = 0; dx < newSize.w; dx++) {
        session.grid[tileIdx(ent.x + dx, ent.y + dy)] = ent;
      }
    }
  } else {
    ent.d = newDir;
  }
  session.fluidDirty = true;
  session.events.push({ kind: 'rotate', x: ent.x + 0.5, y: ent.y + 0.5 });
  return true;
}

export function deconstructEntity(session, ent) {
  if (!ent) return false;
  removeEntityFromGrid(session, ent);
  // Refund machine itself (unless wreck_pod)
  if (ent.t !== 'wreck_pod') {
    const itemKey = ent.t === 'pipe_ent' ? 'pipe' : ent.t;
    addInv(session.inv, itemKey, 1);
  }
  // Return all stored contents & belt items
  for (const k in ent.inv) addInv(session.inv, k, ent.inv[k]);
  for (const k in ent.outInv) addInv(session.inv, k, ent.outInv[k]);
  if (ent.held) addInv(session.inv, ent.held, 1);
  if (ent.lanes) {
    for (let l = 0; l < 2; l++) {
      for (const bi of ent.lanes[l]) addInv(session.inv, bi.item, 1);
    }
  }
  session.events.push({ kind: 'mine', x: ent.x + 0.5, y: ent.y + 0.5 });
  return true;
}

export function undoLastBuild(session) {
  while (session.undoStack.length > 0) {
    const op = session.undoStack.pop();
    if (op.kind === 'place') {
      const ent = session.entities.find(e => e.id === op.entId);
      if (ent) {
        deconstructEntity(session, ent);
        return true;
      }
    }
  }
  return false;
}

// ============================================================
// RECURSIVE HAND-CRAFTING QUEUE (EXACT FACTORIO STYLE)
// ============================================================

export function canCraftRecipe(session, recipeId, qty = 1) {
  const r = RECIPES[recipeId];
  if (!r || r.station !== 'craft') return false;
  if (!isRecipeUnlocked(recipeId, session.unlocked)) return false;
  const plan = computeCraftPlan(session.inv, session.unlocked, recipeId, qty);
  return plan !== null;
}

export function maxCraftable(session, recipeId) {
  const r = RECIPES[recipeId];
  if (!r || r.station !== 'craft' || !isRecipeUnlocked(recipeId, session.unlocked)) return 0;
  let lo = 0;
  let hi = 50;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (computeCraftPlan(session.inv, session.unlocked, recipeId, mid)) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

function computeCraftPlan(inv, unlockedSet, recipeId, qty) {
  const simInv = { ...inv };
  const steps = []; // ordered list of { recipeId, count }

  function resolve(rid, neededCount, depth = 0) {
    if (depth > 8) return false;
    const rec = RECIPES[rid];
    if (!rec || rec.station !== 'craft' || !isRecipeUnlocked(rid, unlockedSet)) return false;
    const outQty = Object.values(rec.out)[0] || 1;
    const crafts = Math.ceil(neededCount / outQty);

    for (const [ingId, perCraft] of Object.entries(rec.in)) {
      const need = perCraft * crafts;
      const have = simInv[ingId] || 0;
      if (have >= need) {
        simInv[ingId] = have - need;
      } else {
        const deficit = need - have;
        simInv[ingId] = 0;
        // Can we auto-craft this missing ingredient?
        const subRec = RECIPES[ingId];
        if (!subRec || subRec.station !== 'craft' || !isRecipeUnlocked(ingId, unlockedSet)) {
          return false;
        }
        if (!resolve(ingId, deficit, depth + 1)) return false;
        // Take the newly crafted deficit
        if ((simInv[ingId] || 0) < deficit) return false;
        simInv[ingId] -= deficit;
      }
    }

    // Add output to simInv
    for (const [oid, oq] of Object.entries(rec.out)) {
      simInv[oid] = (simInv[oid] || 0) + oq * crafts;
    }
    for (let c = 0; c < crafts; c++) steps.push(rid);
    return true;
  }

  const targetOut = Object.values(RECIPES[recipeId]?.out || {})[0] || 1;
  if (!resolve(recipeId, qty * targetOut)) return null;

  // Compute net consumed base items from player inventory
  const consumed = {};
  for (const k in inv) {
    const diff = inv[k] - (simInv[k] || 0);
    if (diff > 0) consumed[k] = diff;
  }
  return { steps, consumed };
}

export function cancelCraftAt(session, index) {
  if (index < 0 || index >= session.craftQueue.length) return false;
  const item = session.craftQueue.splice(index, 1)[0];
  if (item.refund) {
    for (const [k, v] of Object.entries(item.refund)) addInv(session.inv, k, v);
  }
  return true;
}

export function queueHandCraft(session, recipeId, qty = 1) {
  const r = RECIPES[recipeId];
  if (!r || r.station !== 'craft' || !isRecipeUnlocked(recipeId, session.unlocked)) return false;
  const simInv = { ...session.inv };
  const builtSteps = [];

  function resolve(rid, neededCount, depth = 0) {
    if (depth > 8) return false;
    const rec = RECIPES[rid];
    if (!rec || rec.station !== 'craft' || !isRecipeUnlocked(rid, unlockedSetFrom(session))) return false;
    const outQty = Object.values(rec.out)[0] || 1;
    const crafts = Math.ceil(neededCount / outQty);

    for (let c = 0; c < crafts; c++) {
      for (const [ingId, perCraft] of Object.entries(rec.in)) {
        const have = simInv[ingId] || 0;
        if (have < perCraft) {
          const deficit = perCraft - have;
          const subRec = RECIPES[ingId];
          if (!subRec || subRec.station !== 'craft' || !isRecipeUnlocked(ingId, session.unlocked)) return false;
          if (!resolve(ingId, deficit, depth + 1)) return false;
        }
        if ((simInv[ingId] || 0) < perCraft) return false;
        simInv[ingId] -= perCraft;
      }
      for (const [oid, oq] of Object.entries(rec.out)) {
        simInv[oid] = (simInv[oid] || 0) + oq;
      }
      builtSteps.push(rid);
    }
    return true;
  }

  const unlockedSetFrom = s => s.unlocked;
  const targetOut = Object.values(r.out)[0] || 1;
  if (!resolve(recipeId, qty * targetOut)) return false;

  const carry = {};
  const entries = [];
  for (let i = 0; i < builtSteps.length; i++) {
    const rid = builtSteps[i];
    const rec = RECIPES[rid];
    const tookDirect = {};
    for (const [ingId, need] of Object.entries(rec.in)) {
      const fromCarry = Math.min(carry[ingId] || 0, need);
      if (fromCarry > 0) carry[ingId] -= fromCarry;
      const fromPlayer = need - fromCarry;
      if (fromPlayer > 0) {
        takeInv(session.inv, ingId, fromPlayer);
        tookDirect[ingId] = fromPlayer;
      }
    }
    const grant = {};
    for (const [oid, oq] of Object.entries(rec.out)) {
      carry[oid] = (carry[oid] || 0) + oq;
    }
    entries.push({ recipeId: rid, timeLeft: rec.time, totalTime: rec.time, grant, refund: tookDirect });
  }
  const last = entries[entries.length - 1];
  for (const [k, v] of Object.entries(carry)) {
    if (v > 0) last.grant[k] = (last.grant[k] || 0) + v;
  }
  for (const e of entries) session.craftQueue.push(e);
  session.events.push({ kind: 'ui_click' });
  return true;
}

// ============================================================
// POWER NETWORKS (POLES, STEAM, SOLAR, ACCUMULATORS, BROWNOUTS)
// ============================================================

export function rebuildPowerNetworks(session) {
  session.netsDirty = false;
  const poles = session.entities.filter(e => ENTITIES[e.t]?.kind === 'pole');
  const wires = [];
  const adj = new Map();
  for (const p of poles) {
    adj.set(p.id, []);
    p.netId = -1;
  }

  // Connect poles within min(wireR_a, wireR_b)
  for (let i = 0; i < poles.length; i++) {
    const a = poles[i];
    const defA = ENTITIES[a.t];
    const ax = a.x + defA.w / 2;
    const ay = a.y + defA.h / 2;
    for (let j = i + 1; j < poles.length; j++) {
      const b = poles[j];
      const defB = ENTITIES[b.t];
      const bx = b.x + defB.w / 2;
      const by = b.y + defB.h / 2;
      const maxR = Math.min(defA.wireR, defB.wireR);
      if (Math.hypot(ax - bx, ay - by) <= maxR) {
        adj.get(a.id).push(b);
        adj.get(b.id).push(a);
        wires.push([a, b]);
      }
    }
  }

  // BFS components
  const nets = [];
  for (const p of poles) {
    if (p.netId !== -1) continue;
    const netId = nets.length;
    const net = { id: netId, poles: [], entities: [], genKw: 0, capKw: 0, demandKw: 0, sat: 1, solarKw: 0, steamKw: 0 };
    const q = [p];
    p.netId = netId;
    while (q.length) {
      const cur = q.shift();
      net.poles.push(cur);
      for (const nb of adj.get(cur.id)) {
        if (nb.netId === -1) {
          nb.netId = netId;
          q.push(nb);
        }
      }
    }
    nets.push(net);
  }

  // Attach electric entities to nearest covering pole's network
  for (const e of session.entities) {
    const def = ENTITIES[e.t];
    if (!def || def.kind === 'pole') continue;
    const isElectric = def.powerKw > 0 || def.kind === 'generator' || def.kind === 'solar' || def.kind === 'accumulator';
    if (!isElectric) {
      e.netId = -1;
      e.powerSat = 1;
      continue;
    }
    const { w, h } = entitySize(e.t, e.d);
    const ex = e.x + w / 2;
    const ey = e.y + h / 2;
    let foundNet = -1;
    for (const p of poles) {
      const pd = ENTITIES[p.t];
      const px = p.x + pd.w / 2;
      const py = p.y + pd.h / 2;
      if (Math.abs(ex - px) <= pd.supplyR + w / 2 && Math.abs(ey - py) <= pd.supplyR + h / 2) {
        foundNet = p.netId;
        break;
      }
    }
    e.netId = foundNet;
    if (foundNet >= 0) {
      nets[foundNet].entities.push(e);
    } else {
      e.powerSat = 0;
    }
  }

  session.powerNets = nets;
  session.wires = wires;
}

export function daylightFactor(dayTime) {
  // 0.0=dawn(0.3), 0.25=noon(1.0), 0.55=late afternoon(1.0), 0.72=dusk(0.25), 0.85=midnight(0.08)
  if (dayTime < 0.15) return 0.15 + (dayTime / 0.15) * 0.85;
  if (dayTime < 0.58) return 1.0;
  if (dayTime < 0.74) return 1.0 - ((dayTime - 0.58) / 0.16) * 0.92;
  if (dayTime < 0.90) return 0.08;
  return 0.08 + ((dayTime - 0.90) / 0.10) * 0.07;
}

function stepPowerNetworks(session, dt) {
  if (session.netsDirty) rebuildPowerNetworks(session);

  const sun = daylightFactor(session.dayTime);
  const dustDim = 1 - (session.weather?.intensity || 0) * 0.30;
  const solarRatio = Math.max(0, ((sun - 0.12) / 0.88) * dustDim);
  let totalGen = 0;
  let totalCap = 0;
  let totalDemand = 0;
  let totalSolar = 0;
  let totalSteam = 0;
  let accEnergy = 0;
  let accMax = 0;

  for (const net of session.powerNets) {
    let solarCap = 0;
    let steamCap = 0;
    let demand = 0;
    const turbines = [];
    const accs = [];

    for (const e of net.entities) {
      const def = ENTITIES[e.t];
      if (def.kind === 'solar') {
        const kw = def.maxPowerKw * solarRatio;
        solarCap += kw;
        e.active = kw > 1;
        e.status = kw > 1 ? 'working' : 'idle';
      } else if (def.kind === 'generator') {
        if (e.fluid === 'steam' && e.fluidAmt > 0.2) {
          const avail = Math.min(1, e.fluidAmt / 10);
          steamCap += def.maxPowerKw * avail;
          turbines.push({ e, def, avail });
        } else {
          e.active = false;
          e.status = 'no_fluid';
        }
      } else if (def.kind === 'accumulator') {
        accs.push({ e, def });
        accEnergy += e.fuelKj;
        accMax += def.capKj;
      } else if (def.powerKw > 0) {
        if (def.kind === 'lamp') {
          const needLight = sun < 0.55;
          if (needLight) demand += def.powerKw;
          e.active = needLight;
        } else if (def.kind === 'turret_laser') {
          demand += def.powerKw; // standby drain
        } else if (def.kind === 'radar' || def.kind === 'roboport') {
          demand += def.powerKw;
        } else if (def.kind === 'beacon') {
          demand += slottedModulesOf(e).length > 0 ? def.powerKw : def.powerKw * 0.1;
        } else {
          const pMul = Math.max(0.2, 1 + (e.modBonuses?.power || 0));
          // Idle drain = 12% of peak, active drain = 100% * module power multiplier
          demand += e.active ? def.powerKw * pMul : def.powerKw * 0.12;
        }
      }
    }

    // Priority: 1. Solar, 2. Steam Turbines (proportional steam consumption!), 3. Accumulators
    let supplied = Math.min(demand, solarCap);
    let surplus = Math.max(0, solarCap - demand);
    let remaining = Math.max(0, demand - supplied);

    let steamUsedKw = 0;
    if (remaining > 0 && steamCap > 0) {
      const loadRatio = Math.min(1, remaining / steamCap);
      for (const t of turbines) {
        const outKw = t.def.maxPowerKw * t.avail * loadRatio;
        const steamBurn = t.def.steamUse * loadRatio * dt;
        t.e.fluidAmt = Math.max(0, t.e.fluidAmt - steamBurn);
        if (t.e.fluidAmt < 0.05) { t.e.fluidAmt = 0; t.e.fluid = ''; }
        t.e.active = loadRatio > 0.02;
        t.e.status = 'working';
        t.e.animPhase += dt * (2 + loadRatio * 8);
        steamUsedKw += outKw;
      }
      supplied += steamUsedKw;
      remaining = Math.max(0, demand - supplied);
    } else {
      for (const t of turbines) {
        t.e.active = false;
        t.e.status = 'idle';
      }
    }

    // Accumulator discharge or recharge
    let accOutKw = 0;
    if (remaining > 0 && accs.length > 0) {
      for (const a of accs) {
        if (remaining <= 0) break;
        const maxDraw = Math.min(a.def.ioKw, a.e.fuelKj / dt);
        const take = Math.min(remaining, maxDraw);
        a.e.fuelKj = Math.max(0, a.e.fuelKj - take * dt);
        remaining -= take;
        supplied += take;
        accOutKw += take;
        a.e.active = take > 1;
      }
    } else if ((surplus > 0 || steamCap > steamUsedKw) && accs.length > 0) {
      let availCharge = surplus + (steamCap - steamUsedKw) * 0.6;
      for (const a of accs) {
        const roomKj = a.def.capKj - a.e.fuelKj;
        if (roomKj <= 0.1 || availCharge <= 0) continue;
        const pushKw = Math.min(availCharge, a.def.ioKw, roomKj / dt);
        a.e.fuelKj += pushKw * dt;
        availCharge -= pushKw;
        a.e.active = pushKw > 1;
      }
    }

    const sat = demand <= 0.01 ? 1 : Math.max(0, Math.min(1, supplied / demand));
    net.genKw = supplied;
    net.capKw = solarCap + steamCap + accs.reduce((s, a) => s + (a.e.fuelKj > 5 ? a.def.ioKw : 0), 0);
    net.demandKw = demand;
    net.sat = sat;
    net.solarKw = Math.min(demand, solarCap);
    net.steamKw = steamUsedKw;

    for (const e of net.entities) {
      e.powerSat = sat;
    }

    totalGen += net.genKw;
    totalCap += net.capKw;
    totalDemand += net.demandKw;
    totalSolar += solarCap;
    totalSteam += steamCap;
  }

  session.powerSummary = {
    genKw: Math.round(totalGen),
    capKw: Math.round(totalCap),
    demandKw: Math.round(totalDemand),
    sat: totalDemand <= 0.01 ? (totalCap > 0 ? 1 : 0) : Math.min(1, totalGen / totalDemand),
    solarKw: Math.round(totalSolar),
    steamKw: Math.round(totalSteam),
    accChargePct: accMax > 0 ? Math.round((accEnergy / accMax) * 100) : 0,
    accCapMj: Math.round((accMax / 1000) * 10) / 10,
  };

  if (totalCap > session.stats.peakPowerKw) {
    session.stats.peakPowerKw = Math.round(totalCap);
  }
}

// ============================================================
// FLUID NETWORK SIMULATION (WATER, STEAM, OIL, PETRO, ACID)
// ============================================================

function fluidNeighbors(session, e) {
  const res = [];
  const { w, h } = entitySize(e.t, e.d);
  const seen = new Set([e.id]);

  // Perimeter orthogonal neighbors
  const check = (tx, ty) => {
    const nb = entityAt(session, tx, ty);
    if (!nb || seen.has(nb.id)) return;
    const nd = ENTITIES[nb.t];
    if (nd && (nd.fluidCap > 0)) {
      seen.add(nb.id);
      res.push(nb);
    }
  };
  for (let dx = 0; dx < w; dx++) {
    check(e.x + dx, e.y - 1);
    check(e.x + dx, e.y + h);
  }
  for (let dy = 0; dy < h; dy++) {
    check(e.x - 1, e.y + dy);
    check(e.x + w, e.y + dy);
  }

  // Underground pipe tunnel link
  if (e.t === 'ug_pipe') {
    const def = ENTITIES.ug_pipe;
    const dx = DIR_DX[e.d];
    const dy = DIR_DY[e.d];
    for (let dist = 1; dist <= def.maxSpan; dist++) {
      const nb = entityAt(session, e.x + dx * dist, e.y + dy * dist);
      if (nb && nb.t === 'ug_pipe' && nb.d === ((e.d + 2) & 3)) {
        if (!seen.has(nb.id)) {
          seen.add(nb.id);
          res.push(nb);
        }
        break;
      }
    }
  }
  return res;
}

function pushFluidToTarget(target, fluidType, maxTransfer, cap) {
  if (!fluidType || maxTransfer <= 0.001) return 0;
  const def = ENTITIES[target.t];
  if (!def) return 0;
  // Boilers accept ONLY water into primary buffer
  if (def.kind === 'boiler') {
    if (fluidType !== 'water') return 0;
    const room = def.fluidCap - target.fluidAmt;
    const amt = Math.min(maxTransfer, room);
    if (amt > 0) { target.fluid = 'water'; target.fluidAmt += amt; }
    return amt;
  }
  // Steam turbines accept ONLY steam
  if (def.kind === 'generator') {
    if (fluidType !== 'steam') return 0;
    const room = def.fluidCap - target.fluidAmt;
    const amt = Math.min(maxTransfer, room);
    if (amt > 0) { target.fluid = 'steam'; target.fluidAmt += amt; }
    return amt;
  }
  // Refinery accepts water into fluid2 and crude_oil into fluid
  if (def.kind === 'refinery') {
    if (fluidType === 'crude_oil') {
      const room = def.fluidCap - target.fluidAmt;
      const amt = Math.min(maxTransfer, room);
      if (amt > 0) { target.fluid = 'crude_oil'; target.fluidAmt += amt; }
      return amt;
    }
    if (fluidType === 'water') {
      const room = def.fluidCap - target.fluidAmt2;
      const amt = Math.min(maxTransfer, room);
      if (amt > 0) { target.fluid2 = 'water'; target.fluidAmt2 += amt; }
      return amt;
    }
    return 0;
  }
  // Chemical plants & Fluid Fabricators accept their recipe's required fluid(s)
  if (def.kind === 'chem' || def.kind === 'assembler') {
    const rec = RECIPES[target.r];
    if (!rec?.fluidIn || !Object.hasOwn(rec.fluidIn, fluidType)) return 0;
    const keys = Object.keys(rec.fluidIn);
    if (keys[0] === fluidType) {
      const room = def.fluidCap - target.fluidAmt;
      const amt = Math.min(maxTransfer, room);
      if (amt > 0) { target.fluid = fluidType; target.fluidAmt += amt; }
      return amt;
    }
    if (keys[1] === fluidType) {
      const room = def.fluidCap - target.fluidAmt2;
      const amt = Math.min(maxTransfer, room);
      if (amt > 0) { target.fluid2 = fluidType; target.fluidAmt2 += amt; }
      return amt;
    }
    return 0;
  }
  // Flamethrower Turret accepts crude_oil or petrol_gas
  if (def.kind === 'turret_flame') {
    if (fluidType !== 'crude_oil' && fluidType !== 'petrol_gas') return 0;
    if (target.fluid && target.fluid !== fluidType && target.fluidAmt > 0.2) return 0;
    const room = def.fluidCap - target.fluidAmt;
    const amt = Math.min(maxTransfer, room);
    if (amt > 0) { target.fluid = fluidType; target.fluidAmt += amt; }
    return amt;
  }
  // Pipes, underground pipes, storage tanks accept any matching (or empty) fluid
  if (def.kind === 'pipe' || def.kind === 'ug_pipe' || def.kind === 'tank') {
    if (target.fluid && target.fluid !== fluidType && target.fluidAmt > 0.2) return 0;
    const room = (cap || def.fluidCap) - target.fluidAmt;
    const amt = Math.min(maxTransfer, room);
    if (amt > 0) {
      target.fluid = fluidType;
      target.fluidAmt += amt;
    }
    return amt;
  }
  return 0;
}

function stepFluids(session, dt) {
  for (const e of session.entities) {
    const def = ENTITIES[e.t];
    if (!def || !def.fluidCap) continue;

    // 1. Offshore Pump generates Water
    if (def.kind === 'offshore') {
      e.fluid = 'water';
      e.fluidAmt = Math.min(def.fluidCap, e.fluidAmt + def.pumpRate * dt);
      e.active = true;
      e.status = 'working';
      e.animPhase += dt * 5;
      const nbs = fluidNeighbors(session, e);
      for (const nb of nbs) {
        if (e.fluidAmt <= 0.1) break;
        const sent = pushFluidToTarget(nb, 'water', e.fluidAmt * 0.55);
        e.fluidAmt -= sent;
      }
      continue;
    }

    // 2. Pumpjack extracts Crude Oil from seep
    if (def.kind === 'pumpjack') {
      const sat = e.netId >= 0 ? e.powerSat : 0;
      if (sat > 0.05) {
        e.fluid = 'crude_oil';
        const modSpd = Math.max(0.25, 1 + (e.modBonuses?.speed || 0));
        const pollMul = Math.max(0.2, 1 + (e.modBonuses?.poll || 0));
        const rate = def.pumpRate * sat * modSpd;
        if (e.fluidAmt < def.fluidCap - 1) {
          e.fluidAmt = Math.min(def.fluidCap, e.fluidAmt + rate * dt);
          e.active = true;
          e.status = 'working';
          e.animPhase += dt * 3.5 * sat * modSpd;
          addPollution(session.world, e.x + 1, e.y + 1, def.pollution * pollMul * dt / 60);
        } else {
          e.active = false;
          e.status = 'full';
        }
      } else {
        e.active = false;
        e.status = 'no_power';
      }
      const nbs = fluidNeighbors(session, e);
      for (const nb of nbs) {
        if (e.fluidAmt <= 0.1) break;
        const sent = pushFluidToTarget(nb, 'crude_oil', e.fluidAmt * 0.5);
        e.fluidAmt -= sent;
      }
      continue;
    }

    // 3. Boiler converts Water + Coal -> Steam (in fluid2) and pushes Steam out
    if (def.kind === 'boiler') {
      const canMakeSteam = e.fluid === 'water' && e.fluidAmt >= 1 && e.fluidAmt2 < def.fluidCap - 2;
      if (canMakeSteam) {
        if (e.fuelKj <= 0) consumeFuelFromEntity(e);
        if (e.fuelKj > 0) {
          const steamMade = Math.min(def.steamRate * dt, e.fluidAmt, def.fluidCap - e.fluidAmt2);
          e.fluidAmt -= steamMade;
          e.fluid2 = 'steam';
          e.fluidAmt2 += steamMade;
          e.fuelKj = Math.max(0, e.fuelKj - def.fuelBurnKw * dt * (steamMade / (def.steamRate * dt + 1e-6)));
          e.active = true;
          e.status = 'working';
          e.animPhase += dt * 6;
          addPollution(session.world, e.x + 1, e.y + 1, def.pollution * dt / 60);
        } else {
          e.active = false;
          e.status = 'no_fuel';
        }
      } else {
        e.active = false;
        e.status = e.fluidAmt < 1 ? 'no_fluid' : 'idle';
      }
      // Push Steam out to turbines or empty/steam pipes; also pass excess water to adjacent boilers
      const nbs = fluidNeighbors(session, e);
      for (const nb of nbs) {
        const nd = ENTITIES[nb.t];
        if (e.fluidAmt2 > 0.2 && (nd.kind === 'generator' || nd.kind === 'pipe' || nd.kind === 'ug_pipe' || nd.kind === 'tank')) {
          if (nd.kind === 'generator' || nb.fluid === 'steam' || nb.fluid === '' || nb.fluidAmt < 0.2) {
            // Avoid pushing steam back into the pipe feeding water if another side has a turbine!
            if (nd.kind === 'generator' || nb.fluid !== 'water') {
              const sent = pushFluidToTarget(nb, 'steam', e.fluidAmt2 * 0.55);
              e.fluidAmt2 -= sent;
            }
          }
        }
        if (nd.kind === 'boiler' && e.fluid === 'water' && e.fluidAmt > nb.fluidAmt + 2) {
          const diff = (e.fluidAmt - nb.fluidAmt) * 0.35;
          const sent = pushFluidToTarget(nb, 'water', diff);
          e.fluidAmt -= sent;
        }
      }
      continue;
    }

    // 4. Pipe / Underground Pipe / Storage Tank equalization & delivery
    if (def.kind === 'pipe' || def.kind === 'ug_pipe' || def.kind === 'tank') {
      if (e.fluidAmt < 0.05) { e.fluidAmt = 0; e.fluid = ''; continue; }
      const nbs = fluidNeighbors(session, e);
      const myRatio = e.fluidAmt / def.fluidCap;
      for (const nb of nbs) {
        if (e.fluidAmt < 0.05) break;
        const nd = ENTITIES[nb.t];
        if (nd.kind === 'pipe' || nd.kind === 'ug_pipe' || nd.kind === 'tank') {
          if (nb.fluid && nb.fluid !== e.fluid && nb.fluidAmt > 0.2) continue;
          const nbRatio = nb.fluidAmt / nd.fluidCap;
          if (myRatio > nbRatio + 0.004) {
            const flow = Math.min(e.fluidAmt * 0.45, (myRatio - nbRatio) * Math.min(def.fluidCap, nd.fluidCap) * 0.45);
            const sent = pushFluidToTarget(nb, e.fluid, flow);
            e.fluidAmt -= sent;
          }
        } else {
          // Deliver into consuming machine (boiler, generator, refinery, chem, assembler)
          const sent = pushFluidToTarget(nb, e.fluid, Math.min(e.fluidAmt, 80 * dt + e.fluidAmt * 0.25));
          e.fluidAmt -= sent;
        }
      }
      continue;
    }

    // 5. Steam turbine pass-through (chains two turbines end-to-end just like Factorio!)
    if (def.kind === 'generator' && e.fluid === 'steam' && e.fluidAmt > 2) {
      const nbs = fluidNeighbors(session, e);
      for (const nb of nbs) {
        if (ENTITIES[nb.t].kind === 'generator' && e.fluidAmt > nb.fluidAmt + 1) {
          const sent = pushFluidToTarget(nb, 'steam', (e.fluidAmt - nb.fluidAmt) * 0.4);
          e.fluidAmt -= sent;
        }
      }
    }

    // 6. Push output fluids from Refinery & Chemical Plants into connected pipes/tanks/flamethrowers
    if ((def.kind === 'refinery' || def.kind === 'chem') && e.fluid3 && e.fluidAmt3 > 0.2) {
      const nbs = fluidNeighbors(session, e);
      for (const nb of nbs) {
        if (e.fluidAmt3 <= 0.1) break;
        const nd = ENTITIES[nb.t];
        if (nd.kind === 'pipe' || nd.kind === 'ug_pipe' || nd.kind === 'tank' || nd.kind === 'chem' || nd.kind === 'assembler' || nd.kind === 'turret_flame') {
          if (nb.fluid === '' || nb.fluid === e.fluid3 || nb.fluidAmt < 0.2 || nd.kind === 'chem' || nd.kind === 'assembler') {
            const sent = pushFluidToTarget(nb, e.fluid3, e.fluidAmt3 * 0.55);
            e.fluidAmt3 -= sent;
          }
        }
      }
    }

    // 7. Flamethrower turret pass-through along defense lines
    if (def.kind === 'turret_flame' && e.fluid && e.fluidAmt > 2) {
      const nbs = fluidNeighbors(session, e);
      for (const nb of nbs) {
        if (ENTITIES[nb.t].kind === 'turret_flame' && e.fluidAmt > nb.fluidAmt + 1) {
          const sent = pushFluidToTarget(nb, e.fluid, (e.fluidAmt - nb.fluidAmt) * 0.4);
          e.fluidAmt -= sent;
        }
      }
    }
  }
}

// ============================================================
// CONVEYOR BELTS, UNDERGROUNDS & SPLITTERS (TRUE DUAL-LANE!)
// ============================================================

const BELT_SPACING = 0.25;

function canAcceptOnBeltLane(belt, lane, insertPos) {
  const arr = belt.lanes[lane];
  if (arr.length >= 4) return false;
  for (const it of arr) {
    if (Math.abs(it.pos - insertPos) < BELT_SPACING - 0.01) return false;
  }
  return true;
}

function insertOnBeltLane(belt, lane, insertPos, itemId) {
  if (!canAcceptOnBeltLane(belt, lane, insertPos)) return false;
  const arr = belt.lanes[lane];
  arr.push({ item: itemId, pos: insertPos });
  arr.sort((a, b) => b.pos - a.pos);
  return true;
}

function findUndergroundExit(session, ent) {
  const def = ENTITIES[ent.t];
  const dx = DIR_DX[ent.d];
  const dy = DIR_DY[ent.d];
  for (let dist = 1; dist <= def.maxSpan; dist++) {
    const nb = entityAt(session, ent.x + dx * dist, ent.y + dy * dist);
    if (nb && nb.t === ent.t && nb.d === ent.d && nb.r === 'out') {
      return nb;
    }
  }
  return null;
}

function transferToBeltTarget(session, src, target, srcLane, itemId, targetTileX, targetTileY) {
  if (!target) return false;
  const tDef = ENTITIES[target.t];
  if (!tDef) return false;

  if (tDef.kind === 'belt' || (tDef.kind === 'ug_belt' && target.r === 'in')) {
    if (target.d === src.d) {
      // Straight continuation: keep lane
      return insertOnBeltLane(target, srcLane, 0.04, itemId);
    }
    if (((target.d + 2) & 3) === src.d) {
      // Head-on opposing belt: blocked
      return false;
    }
    // Side-loading! Determine whether src enters target's left or right side
    const leftDir = (target.d + 3) & 3;
    // src is approaching along src.d; if src.d === rightDir (entering from target's left), drop into lane 0 (left)
    const targetLane = src.d === ((target.d + 1) & 3) ? 0 : 1;
    return insertOnBeltLane(target, targetLane, 0.50, itemId);
  }

  if (tDef.kind === 'splitter' && target.d === src.d) {
    // Splitter balances across BOTH output tiles ahead of the splitter, preserving lane!
    const { w, h } = entitySize(target.t, target.d);
    const outTiles = [];
    if (target.d === 0 || target.d === 2) {
      const oy = target.y + DIR_DY[target.d];
      outTiles.push([target.x, oy], [target.x + 1, oy]);
    } else {
      const ox = target.x + DIR_DX[target.d];
      outTiles.push([ox, target.y], [ox, target.y + 1]);
    }
    const first = target.splitterToggle[srcLane] & 1;
    for (let attempt = 0; attempt < 2; attempt++) {
      const pick = (first + attempt) & 1;
      const [ox, oy] = outTiles[pick];
      const outBelt = entityAt(session, ox, oy);
      if (outBelt && outBelt !== target) {
        const od = ENTITIES[outBelt.t];
        if (od && (od.kind === 'belt' || (od.kind === 'ug_belt' && outBelt.r === 'in')) && outBelt.d === target.d) {
          if (insertOnBeltLane(outBelt, srcLane, 0.05, itemId)) {
            target.splitterToggle[srcLane] = (pick + 1) & 1;
            return true;
          }
        }
      }
    }
    return false;
  }

  return false;
}

function stepBelts(session, dt) {
  for (const e of session.entities) {
    const def = ENTITIES[e.t];
    if (!def || (def.kind !== 'belt' && def.kind !== 'ug_belt')) continue;
    e.animPhase += def.speed * dt;
    const move = def.speed * dt;

    for (let lane = 0; lane < 2; lane++) {
      const arr = e.lanes[lane];
      for (let i = 0; i < arr.length; i++) {
        const it = arr[i];
        const maxPos = i === 0 ? 1.0 : Math.max(0, arr[i - 1].pos - BELT_SPACING);
        it.pos = Math.min(maxPos, it.pos + move);

        // Attempt hand-off at end of belt segment
        if (i === 0 && it.pos >= 0.96) {
          let moved = false;
          if (def.kind === 'ug_belt' && e.r === 'in') {
            const exit = findUndergroundExit(session, e);
            if (exit && insertOnBeltLane(exit, lane, 0.08, it.item)) {
              moved = true;
            }
          } else {
            const nx = e.x + DIR_DX[e.d];
            const ny = e.y + DIR_DY[e.d];
            const next = entityAt(session, nx, ny);
            if (next && transferToBeltTarget(session, e, next, lane, it.item, nx, ny)) {
              moved = true;
            }
          }
          if (moved) {
            arr.shift();
            i--;
          } else {
            it.pos = Math.min(it.pos, 0.96);
          }
        }
      }
    }
  }
}

// ============================================================
// INSERTERS (BURNER, ELECTRIC, LONG-HANDED, FAST, FILTER)
// ============================================================

function consumeFuelFromEntity(ent) {
  const candidates = ['rocket_fuel', 'solid_fuel', 'coal', 'timber'];
  for (const c of candidates) {
    if ((ent.inv[c] || 0) > 0) {
      takeInv(ent.inv, c, 1);
      const kj = fuelValueKj(c);
      ent.fuelKj += kj;
      ent.fuelMaxKj = kj;
      return true;
    }
  }
  return false;
}

function machineWantsItem(session, target, itemId) {
  const def = ENTITIES[target.t];
  if (!def) return false;
  if (def.kind === 'chest') {
    const cap = target.chestLimit > 0 ? target.chestLimit * 100 : def.cap;
    return invTotalCount(target.inv) < cap;
  }
  if (def.kind === 'furnace') {
    if (def.burner && fuelValueKj(itemId) > 0) return (target.inv[itemId] || 0) < 10;
    const smeltRec = smeltOutputFor(itemId, session.unlocked);
    if (!smeltRec) return false;
    // Don't mix incompatible ores in input (ignore slotted modules)
    for (const k in target.inv) {
      if (fuelValueKj(k) === 0 && !ITEMS[k]?.module && k !== itemId && target.inv[k] > 0) return false;
    }
    return (target.inv[itemId] || 0) < 10;
  }
  if (def.kind === 'boiler' || (def.kind === 'drill' && def.burner)) {
    return fuelValueKj(itemId) > 0 && (target.inv[itemId] || 0) < 10;
  }
  if (def.kind === 'assembler' || def.kind === 'chem' || def.kind === 'silo') {
    const rec = RECIPES[target.r];
    if (!rec) return false;
    if (def.kind === 'silo' && itemId === 'satellite') {
      return (target.inv.satellite || 0) < 1;
    }
    if (!Object.hasOwn(rec.in, itemId)) return false;
    const cap = Math.max(4, rec.in[itemId] * 3);
    return (target.inv[itemId] || 0) < cap;
  }
  if (def.kind === 'lab') {
    if (!itemId.startsWith('sci_')) return false;
    return (target.inv[itemId] || 0) < 6;
  }
  if (def.kind === 'turret_gun') {
    if (itemId !== 'ammo_std' && itemId !== 'ammo_ap') return false;
    return ((target.inv.ammo_std || 0) + (target.inv.ammo_ap || 0)) < 16;
  }
  if (def.kind === 'turret_artillery') {
    return itemId === 'artillery_shell' && (target.inv.artillery_shell || 0) < 10;
  }
  if (def.kind === 'roboport') {
    return itemId === 'drone_bot' && (target.inv.drone_bot || 0) < 6;
  }
  return false;
}

function tryPickFromTile(session, ins, tx, ty, filterItem, wantDropTarget) {
  const src = entityAt(session, tx, ty);
  if (!src) return '';
  const sd = ENTITIES[src.t];
  if (!sd) return '';

  const accepts = itemId => {
    if (filterItem && itemId !== filterItem) return false;
    // Burner inserter self-fueling priority
    if (ENTITIES[ins.t].burner && ins.fuelKj < 1200 && fuelValueKj(itemId) > 0) return true;
    if (!wantDropTarget) return true;
    const td = ENTITIES[wantDropTarget.t];
    if (td.kind === 'belt' || td.kind === 'ug_belt' || td.kind === 'splitter') return true;
    return machineWantsItem(session, wantDropTarget, itemId);
  };

  if (sd.kind === 'belt' || sd.kind === 'ug_belt') {
    // Check both lanes for an item closest to center (pos 0.15..0.95)
    for (let l = 0; l < 2; l++) {
      const arr = src.lanes[l];
      for (let i = 0; i < arr.length; i++) {
        if (accepts(arr[i].item)) {
          return arr.splice(i, 1)[0].item;
        }
      }
    }
    return '';
  }

  if (sd.kind === 'chest') {
    for (const k in src.inv) {
      if (src.inv[k] > 0 && accepts(k)) {
        takeInv(src.inv, k, 1);
        return k;
      }
    }
    return '';
  }

  if (sd.kind === 'furnace' || sd.kind === 'assembler' || sd.kind === 'chem' || sd.kind === 'refinery' || sd.kind === 'drill') {
    for (const k in src.outInv) {
      if (src.outInv[k] > 0 && accepts(k)) {
        takeInv(src.outInv, k, 1);
        return k;
      }
    }
    return '';
  }

  return '';
}

function tryDropAtTile(session, ins, tx, ty, itemId) {
  const dst = entityAt(session, tx, ty);
  if (!dst) return false;
  const dd = ENTITIES[dst.t];
  if (!dd) return false;

  if (dd.kind === 'belt' || (dd.kind === 'ug_belt' && dst.r === 'in')) {
    // Factorio rule: inserters drop onto the FAR lane of a perpendicular belt, or right lane when parallel
    let lane = 1;
    if (ins.d === ((dst.d + 1) & 3)) lane = 1; // dropping from left -> far lane is right (1)
    else if (ins.d === ((dst.d + 3) & 3)) lane = 0; // dropping from right -> far lane is left (0)
    else lane = 1;
    return insertOnBeltLane(dst, lane, 0.55, itemId) || insertOnBeltLane(dst, lane, 0.35, itemId);
  }

  if (machineWantsItem(session, dst, itemId)) {
    addInv(dst.inv, itemId, 1);
    return true;
  }
  return false;
}

function stepInserters(session, dt) {
  for (const e of session.entities) {
    const def = ENTITIES[e.t];
    if (!def || def.kind !== 'inserter') continue;

    let speedMul = 1;
    if (def.burner) {
      if (e.fuelKj <= 0) consumeFuelFromEntity(e);
      if (e.fuelKj <= 0 && !e.held) {
        // Still allow grabbing fuel right behind it to self-ignite!
        const px = e.x - DIR_DX[e.d] * def.reach;
        const py = e.y - DIR_DY[e.d] * def.reach;
        const fuel = tryPickFromTile(session, e, px, py, '', null);
        if (fuel && fuelValueKj(fuel) > 0) {
          e.fuelKj += fuelValueKj(fuel);
          e.fuelMaxKj = fuelValueKj(fuel);
        } else {
          e.active = false;
          e.status = 'no_fuel';
          continue;
        }
      }
    } else {
      const sat = e.netId >= 0 ? e.powerSat : 0;
      if (sat <= 0.02) {
        e.active = false;
        e.status = 'no_power';
        continue;
      }
      speedMul = sat;
    }

    const px = e.x - DIR_DX[e.d] * def.reach;
    const py = e.y - DIR_DY[e.d] * def.reach;
    const dx = e.x + DIR_DX[e.d] * def.reach;
    const dy = e.y + DIR_DY[e.d] * def.reach;
    const dropTarget = entityAt(session, dx, dy);

    if (e.armState === 'idle') {
      e.armT = Math.max(0, e.armT - def.speed * 2 * speedMul * dt);
      if (e.armT <= 0.01) {
        const filter = def.filter ? e.r : '';
        const picked = tryPickFromTile(session, e, px, py, filter, dropTarget);
        if (picked) {
          // Burner inserter self-refuel check
          if (def.burner && e.fuelKj < 1200 && fuelValueKj(picked) > 0) {
            e.fuelKj += fuelValueKj(picked);
            e.fuelMaxKj = fuelValueKj(picked);
            e.active = true;
            e.status = 'working';
          } else {
            e.held = picked;
            e.armState = 'swinging';
            e.active = true;
            e.status = 'working';
          }
        } else {
          e.active = false;
          e.status = 'idle';
        }
      }
    } else if (e.armState === 'swinging') {
      e.active = true;
      e.status = 'working';
      e.armT = Math.min(1, e.armT + def.speed * 1.9 * speedMul * dt);
      if (def.burner) e.fuelKj = Math.max(0, e.fuelKj - def.fuelBurnKw * dt);
      if (e.armT >= 1) {
        if (tryDropAtTile(session, e, dx, dy, e.held)) {
          e.held = '';
          e.armState = 'returning';
          session.events.push({ kind: 'inserter', x: e.x + 0.5, y: e.y + 0.5 });
        } else {
          e.status = 'full';
        }
      }
    } else if (e.armState === 'returning') {
      e.active = true;
      e.status = 'working';
      e.armT = Math.max(0, e.armT - def.speed * 2.1 * speedMul * dt);
      if (def.burner) e.fuelKj = Math.max(0, e.fuelKj - def.fuelBurnKw * 0.5 * dt);
      if (e.armT <= 0) {
        e.armState = 'idle';
      }
    }
  }
}

// ============================================================
// DRILLS, FURNACES, FABRICATORS, REFINERIES, CHEM, LABS & SILO
// ============================================================

function recordProduced(session, itemId, qty) {
  session.stats.produced += qty;
  let ring = session.prodWindow.get(itemId);
  if (!ring) { ring = new Int32Array(60); session.prodWindow.set(itemId, ring); }
  ring[session.powerHistory.idx] += qty;
}

function recordConsumed(session, itemId, qty) {
  let ring = session.consWindow.get(itemId);
  if (!ring) { ring = new Int32Array(60); session.consWindow.set(itemId, ring); }
  ring[session.powerHistory.idx] += qty;
}

function drillOutputPos(e) {
  const { w, h } = entitySize(e.t, e.d);
  if (e.d === 0) return [e.x + Math.floor(w / 2), e.y - 1];
  if (e.d === 1) return [e.x + w, e.y + Math.floor(h / 2)];
  if (e.d === 2) return [e.x + Math.floor(w / 2), e.y + h];
  return [e.x - 1, e.y + Math.floor(h / 2)];
}

function stepDrills(session, dt) {
  const world = session.world;
  for (const e of session.entities) {
    const def = ENTITIES[e.t];
    if (!def || def.kind !== 'drill') continue;

    // Locate a non-empty ore tile under mining footprint
    const { w, h } = entitySize(e.t, e.d);
    const rad = def.mineRadius || 0;
    let oreIdx = -1;
    let oreItem = '';
    for (let dy = -rad; dy < h + rad && oreIdx < 0; dy++) {
      for (let dx = -rad; dx < w + rad && oreIdx < 0; dx++) {
        const gx = e.x + dx;
        const gy = e.y + dy;
        if (!inBounds(gx, gy)) continue;
        const idx = tileIdx(gx, gy);
        const ot = world.oreType[idx];
        if (ot >= ORE_IRON && ot <= ORE_STONE && world.oreAmount[idx] > 0) {
          oreIdx = idx;
          oreItem = ORE_TO_ITEM[ot];
        }
      }
    }

    if (oreIdx < 0) {
      e.active = false;
      e.status = 'idle';
      continue;
    }

    // Attempt to flush buffered ore onto chute output tile first
    const [ox, oy] = drillOutputPos(e);
    for (const k in e.outInv) {
      if (e.outInv[k] > 0) {
        const dst = entityAt(session, ox, oy);
        let dropped = false;
        if (dst) {
          const dd = ENTITIES[dst.t];
          if (dd.kind === 'belt' || (dd.kind === 'ug_belt' && dst.r === 'in')) {
            dropped = insertOnBeltLane(dst, 1, 0.45, k) || insertOnBeltLane(dst, 0, 0.45, k);
          } else if (machineWantsItem(session, dst, k)) {
            addInv(dst.inv, k, 1);
            dropped = true;
          }
        }
        if (dropped) takeInv(e.outInv, k, 1);
      }
    }

    if (invTotalCount(e.outInv) >= 5) {
      e.active = false;
      e.status = 'full';
      continue;
    }

    let rateMul = 1;
    if (def.burner) {
      if (e.fuelKj <= 0) consumeFuelFromEntity(e);
      if (e.fuelKj <= 0) {
        e.active = false;
        e.status = 'no_fuel';
        continue;
      }
      e.fuelKj = Math.max(0, e.fuelKj - def.fuelBurnKw * dt);
    } else {
      const sat = e.netId >= 0 ? e.powerSat : 0;
      if (sat <= 0.02) {
        e.active = false;
        e.status = 'no_power';
        continue;
      }
      rateMul = sat;
    }

    const modSpd = Math.max(0.25, 1 + (e.modBonuses?.speed || 0));
    const pollMul = Math.max(0.2, 1 + (e.modBonuses?.poll || 0));
    rateMul *= modSpd;
    e.active = true;
    e.status = 'working';
    e.animPhase += dt * (4 * rateMul);
    e.progress += def.rate * rateMul * dt;
    addPollution(world, e.x + w / 2, e.y + h / 2, def.pollution * pollMul * dt / 60);

    if (e.progress >= 1) {
      e.progress -= 1;
      world.oreAmount[oreIdx] = Math.max(0, world.oreAmount[oreIdx] - 1);
      let outQty = 1;
      if ((e.modBonuses?.prod || 0) > 0) {
        e.prodBonusProg = (e.prodBonusProg || 0) + e.modBonuses.prod;
        if (e.prodBonusProg >= 1 - 1e-6) { e.prodBonusProg = Math.max(0, e.prodBonusProg - 1); outQty++; }
      }
      addInv(e.outInv, oreItem, outQty);
      recordProduced(session, oreItem, outQty);
      if (world.oreAmount[oreIdx] === 0) world.oreType[oreIdx] = ORE_NONE;
    }
  }
}

function stepFurnaces(session, dt) {
  for (const e of session.entities) {
    const def = ENTITIES[e.t];
    if (!def || def.kind !== 'furnace') continue;

    // Auto-select smelt recipe from input
    let activeRec = null;
    let inItem = '';
    for (const k in e.inv) {
      if (e.inv[k] > 0 && !(def.burner && fuelValueKj(k) > 0)) {
        const rec = smeltOutputFor(k, session.unlocked);
        if (rec && e.inv[k] >= rec.in[k]) {
          activeRec = rec;
          inItem = k;
          break;
        }
      }
    }

    if (!activeRec) {
      e.active = false;
      e.status = 'idle';
      e.progress = Math.max(0, e.progress - dt * 0.2);
      continue;
    }

    const outItem = Object.keys(activeRec.out)[0];
    if ((e.outInv[outItem] || 0) >= 100) {
      e.active = false;
      e.status = 'full';
      continue;
    }

    let speedMul = def.speed;
    if (def.burner) {
      if (e.fuelKj <= 0) consumeFuelFromEntity(e);
      if (e.fuelKj <= 0) {
        e.active = false;
        e.status = 'no_fuel';
        continue;
      }
      e.fuelKj = Math.max(0, e.fuelKj - def.fuelBurnKw * dt);
    } else {
      const sat = e.netId >= 0 ? e.powerSat : 0;
      if (sat <= 0.02) {
        e.active = false;
        e.status = 'no_power';
        continue;
      }
      speedMul *= sat;
    }

    const modSpd = Math.max(0.25, 1 + (e.modBonuses?.speed || 0));
    const pollMul = Math.max(0.2, 1 + (e.modBonuses?.poll || 0));
    speedMul *= modSpd;
    e.r = activeRec.id;
    e.active = true;
    e.status = 'working';
    e.animPhase += dt * 5 * modSpd;
    e.progress += (speedMul / activeRec.time) * dt;
    addPollution(session.world, e.x + 1, e.y + 1, def.pollution * pollMul * dt / 60);

    if (e.progress >= 1) {
      e.progress -= 1;
      const inQty = activeRec.in[inItem];
      let outQty = activeRec.out[outItem];
      if (takeInv(e.inv, inItem, inQty)) {
        if ((e.modBonuses?.prod || 0) > 0) {
          e.prodBonusProg = (e.prodBonusProg || 0) + e.modBonuses.prod;
          if (e.prodBonusProg >= 1 - 1e-6) { e.prodBonusProg = Math.max(0, e.prodBonusProg - 1); outQty += activeRec.out[outItem]; }
        }
        recordConsumed(session, inItem, inQty);
        addInv(e.outInv, outItem, outQty);
        recordProduced(session, outItem, outQty);
      }
    }
  }
}

function stepAssemblersAndChem(session, dt) {
  for (const e of session.entities) {
    const def = ENTITIES[e.t];
    if (!def || (def.kind !== 'assembler' && def.kind !== 'chem' && def.kind !== 'refinery' && def.kind !== 'silo')) continue;

    // Handle Rocket Silo animated multi-stage launch sequence (clamp retract -> ignition -> liftoff)
    if (def.kind === 'silo' && e.rocketLaunching > 0) {
      e.rocketLaunching += dt;
      e.active = true;
      e.status = 'working';
      if (e.rocketLaunching >= 6.4) {
        e.rocketLaunching = 0;
        e.rocketParts = 0;
        e.progress = 0;
        session.stats.rockets++;
        session.events.push({ kind: 'rocket_launched', rockets: session.stats.rockets });
      }
      continue;
    }

    const rec = RECIPES[e.r];
    if (!rec) {
      e.active = false;
      e.status = 'no_recipe';
      continue;
    }

    // Silo ready for launch check
    if (def.kind === 'silo' && e.rocketParts >= ROCKET_PARTS_REQUIRED) {
      e.active = false;
      e.status = 'full';
      // Auto-launch if Orbital Beacon (satellite) was inserted!
      if ((e.inv.satellite || 0) >= 1) {
        takeInv(e.inv, 'satellite', 1);
        triggerRocketLaunch(session, e);
      }
      continue;
    }

    // Check output cap
    let outputFull = false;
    for (const [oid, oq] of Object.entries(rec.out || {})) {
      if ((e.outInv[oid] || 0) >= Math.max(12, oq * 8)) outputFull = true;
    }
    if (rec.fluidOut) {
      if (e.fluidAmt3 >= def.fluidCap - 20) outputFull = true;
    }
    if (outputFull) {
      e.active = false;
      e.status = 'full';
      continue;
    }

    // Check solid & fluid inputs
    let hasAll = true;
    for (const [ik, iv] of Object.entries(rec.in || {})) {
      if ((e.inv[ik] || 0) < iv) { hasAll = false; break; }
    }
    if (hasAll && rec.fluidIn) {
      const fKeys = Object.keys(rec.fluidIn);
      if (fKeys[0] && (e.fluid !== fKeys[0] || e.fluidAmt < rec.fluidIn[fKeys[0]])) hasAll = false;
      if (fKeys[1] && (e.fluid2 !== fKeys[1] || e.fluidAmt2 < rec.fluidIn[fKeys[1]])) hasAll = false;
    }
    if (!hasAll) {
      e.active = false;
      e.status = 'idle';
      continue;
    }

    const sat = e.netId >= 0 ? e.powerSat : 0;
    if (sat <= 0.02) {
      e.active = false;
      e.status = 'no_power';
      continue;
    }

    e.active = true;
    e.status = 'working';
    const modSpd = Math.max(0.25, 1 + (e.modBonuses?.speed || 0));
    const pollMul = Math.max(0.2, 1 + (e.modBonuses?.poll || 0));
    const speed = (def.speed || 1) * sat * modSpd;
    e.animPhase += dt * (3.5 * speed);
    e.progress += (speed / rec.time) * dt;
    if (def.pollution) addPollution(session.world, e.x + 1, e.y + 1, def.pollution * pollMul * dt / 60);

    if (e.progress >= 1) {
      e.progress -= 1;
      let bonusMult = 1;
      if ((e.modBonuses?.prod || 0) > 0) {
        e.prodBonusProg = (e.prodBonusProg || 0) + e.modBonuses.prod;
        if (e.prodBonusProg >= 1 - 1e-6) { e.prodBonusProg = Math.max(0, e.prodBonusProg - 1); bonusMult = 2; }
      }
      for (const [ik, iv] of Object.entries(rec.in || {})) {
        takeInv(e.inv, ik, iv);
        recordConsumed(session, ik, iv);
      }
      if (rec.fluidIn) {
        const fKeys = Object.keys(rec.fluidIn);
        if (fKeys[0]) e.fluidAmt = Math.max(0, e.fluidAmt - rec.fluidIn[fKeys[0]]);
        if (fKeys[1]) e.fluidAmt2 = Math.max(0, e.fluidAmt2 - rec.fluidIn[fKeys[1]]);
      }
      for (const [ok, ov] of Object.entries(rec.out || {})) {
        addInv(e.outInv, ok, ov * bonusMult);
        recordProduced(session, ok, ov * bonusMult);
      }
      if (rec.fluidOut) {
        const [fOut, fAmt] = Object.entries(rec.fluidOut)[0];
        e.fluid3 = fOut;
        e.fluidAmt3 = Math.min(def.fluidCap, e.fluidAmt3 + fAmt * bonusMult);
      }
      if (def.kind === 'silo') {
        e.rocketParts = Math.min(ROCKET_PARTS_REQUIRED, e.rocketParts + bonusMult);
        recordProduced(session, 'rocket_control', bonusMult);
      }
    }
  }
}

export function triggerRocketLaunch(session, silo) {
  if (!silo || silo.t !== 'silo' || silo.rocketParts < ROCKET_PARTS_REQUIRED || silo.rocketLaunching > 0) return false;
  silo.rocketLaunching = 0.01;
  session.events.push({ kind: 'rocket_liftoff', x: silo.x + 2.5, y: silo.y + 2.5 });
  return true;
}

function stepLabsAndRadars(session, dt) {
  const tech = session.research.tech ? TECH_MAP[session.research.tech] : null;
  for (const e of session.entities) {
    const def = ENTITIES[e.t];
    if (!def) continue;

    if (def.kind === 'radar') {
      const sat = e.netId >= 0 ? e.powerSat : 0;
      if (sat > 0.05) {
        e.active = true;
        e.status = 'working';
        e.animPhase += dt * 1.4 * sat;
        if (session.tick % 90 === 0) revealRadius(session.world, e.x + 1.5, e.y + 1.5, def.scanR);
      } else {
        e.active = false;
        e.status = 'no_power';
      }
      continue;
    }

    if (def.kind === 'lab') {
      if (!tech) {
        e.active = false;
        e.status = 'no_recipe';
        continue;
      }
      const sat = e.netId >= 0 ? e.powerSat : 0;
      if (sat <= 0.02) {
        e.active = false;
        e.status = 'no_power';
        continue;
      }
      const hasPacks = tech.vials.every(v => (e.inv[v] || 0) >= 1);
      if (!hasPacks) {
        e.active = false;
        e.status = 'idle';
        continue;
      }
      const modSpd = Math.max(0.25, 1 + (e.modBonuses?.speed || 0));
      e.active = true;
      e.status = 'working';
      e.animPhase += dt * 5 * sat * modSpd;
      e.progress += ((sat * modSpd) / 4.2) * dt; // 4.2s base per science cycle per lab
      if (e.progress >= 1) {
        e.progress -= 1;
        for (const v of tech.vials) {
          takeInv(e.inv, v, 1);
          recordConsumed(session, v, 1);
        }
        session.stats.science++;
        session.research.progress++;
        if (session.research.progress >= tech.cost) {
          completeResearch(session, tech);
        }
      }
    }
  }
}

export function startResearch(session, techId) {
  if (!canTechResearch(techId, session.unlocked)) return false;
  if (session.research.tech === techId) return true;
  session.research.tech = techId;
  session.research.progress = 0;
  if (session.researchQueue) {
    const qi = session.researchQueue.indexOf(techId);
    if (qi >= 0) session.researchQueue.splice(qi, 1);
  }
  session.events.push({ kind: 'research_start', techId });
  return true;
}

export function queueResearch(session, techId) {
  const t = TECH_MAP[techId];
  if (!t || session.unlocked.has(techId)) return { ok: false };
  session.researchQueue ||= [];
  if (!session.research.tech && canTechResearch(techId, session.unlocked)) {
    startResearch(session, techId);
    return { ok: true, mode: 'started' };
  }
  if (session.research.tech === techId) return { ok: true, mode: 'active' };
  const existingIdx = session.researchQueue.indexOf(techId);
  if (existingIdx >= 0) {
    session.researchQueue.splice(existingIdx, 1);
    return { ok: true, mode: 'removed' };
  }
  const planned = new Set(session.unlocked);
  if (session.research.tech) planned.add(session.research.tech);
  for (const qid of session.researchQueue) planned.add(qid);
  if (!t.req.every(r => planned.has(r))) {
    // If immediate researchable tech clicked while another is running, switch or queue
    return { ok: false, reason: 'Research prerequisite technologies first' };
  }
  if (session.researchQueue.length >= 5) return { ok: false, reason: 'Research queue full (max 5)' };
  session.researchQueue.push(techId);
  session.events.push({ kind: 'ui_click' });
  return { ok: true, mode: 'queued', pos: session.researchQueue.length };
}

function completeResearch(session, tech) {
  session.unlocked.add(tech.id);
  session.research.tech = '';
  session.research.progress = 0;
  if (tech.id === 'military_2') session.player.gunTier = Math.max(session.player.gunTier, 2);
  if (tech.id === 'quantum_logic') session.player.gunTier = Math.max(session.player.gunTier, 3);
  session.events.push({ kind: 'research_done', techId: tech.id, name: tech.name, count: session.unlocked.size });
  if (session.researchQueue?.length) {
    while (session.researchQueue.length > 0) {
      const nextId = session.researchQueue.shift();
      if (canTechResearch(nextId, session.unlocked)) {
        session.research.tech = nextId;
        session.research.progress = 0;
        session.events.push({ kind: 'research_start', techId: nextId });
        break;
      }
    }
  }
}

export function batchDeconstructArea(session, x0, y0, x1, y1) {
  const minX = Math.max(1, Math.min(x0, x1));
  const maxX = Math.min(WORLD_SIZE - 2, Math.max(x0, x1));
  const minY = Math.max(1, Math.min(y0, y1));
  const maxY = Math.min(WORLD_SIZE - 2, Math.max(y0, y1));
  let count = 0;
  const seenEnts = new Set();

  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      if (Math.hypot(x + 0.5 - session.player.x, y + 0.5 - session.player.y) > 26) continue;
      const idx = tileIdx(x, y);
      const ent = session.grid[idx];
      if (ent && ent.t !== 'wreck_pod' && !seenEnts.has(ent.id)) {
        seenEnts.add(ent.id);
        deconstructEntity(session, ent);
        count++;
        continue;
      }
      const prop = session.world.propType[idx];
      if (prop === PROP_TREE) {
        session.world.propType[idx] = PROP_NONE;
        session.clearedSet.add(idx);
        addInv(session.inv, 'timber', 5);
        recordProduced(session, 'timber', 5);
        count++;
      } else if (prop === PROP_ROCK) {
        session.world.propType[idx] = PROP_NONE;
        session.clearedSet.add(idx);
        addInv(session.inv, 'stone', 16);
        addInv(session.inv, 'coal', 5);
        recordProduced(session, 'stone', 16);
        count++;
      }
    }
  }
  if (session.ghosts?.length) {
    const before = session.ghosts.length;
    session.ghosts = session.ghosts.filter(g => !(g.x >= minX && g.x <= maxX && g.y >= minY && g.y <= maxY));
    count += before - session.ghosts.length;
  }
  if (count > 0) {
    session.floatingTexts.push({
      x: (minX + maxX) / 2 + 0.5,
      y: minY,
      text: `Cleared ${count} objects`,
      color: '#ffcf5c',
      life: 1.0,
    });
    session.events.push({ kind: 'deconstruct', x: session.player.x, y: session.player.y });
  }
  return count;
}

// ============================================================
// AUTONOMOUS FLYING 3D QUAD-DRONES (BUILD, REPAIR, LOGISTICS)
// ============================================================

function stepDrones(session, dt) {
  session.drones ||= [];
  session.ghosts ||= [];

  // Update Roboport Tower animation & grid status
  const activePorts = [];
  for (const e of session.entities) {
    if (e.t !== 'roboport') continue;
    const sat = e.netId >= 0 ? e.powerSat : 0;
    if (sat > 0.15) {
      e.active = true;
      e.status = 'working';
      e.animPhase += dt * (1.8 * sat);
      const maxBots = Math.min(8, 2 + countInv(e.inv, 'drone_bot'));
      activePorts.push({ homeType: 'roboport', homeId: e.id, x: e.x + 1.5, y: e.y + 1.5, range: 26, maxBots });
    } else {
      e.active = false;
      e.status = 'no_power';
    }
  }

  // Personal Exo-Hangar (active whenever Engineer holds Quad-Drones in inventory)
  const playerBotCap = Math.min(6, countInv(session.inv, 'drone_bot'));
  const hangars = [];
  if (playerBotCap > 0) {
    hangars.push({ homeType: 'player', homeId: 0, x: session.player.x, y: session.player.y, range: 18, maxBots: playerBotCap });
  }
  for (const ap of activePorts) hangars.push(ap);

  // Dispatch new drone tasks every 10 ticks
  if (session.tick % 10 === 0 && hangars.length > 0 && session.drones.length < 32) {
    const claimedGhosts = new Set();
    const claimedRepairs = new Set();
    const inFlightReq = new Map();
    const hangarActive = new Map();

    for (const d of session.drones) {
      const hKey = `${d.homeType}:${d.homeId}`;
      hangarActive.set(hKey, (hangarActive.get(hKey) || 0) + 1);
      if (d.ghostId) claimedGhosts.add(d.ghostId);
      if (d.entId) claimedRepairs.add(d.entId);
      if (d.dstId && d.wantItem) {
        inFlightReq.set(d.dstId, (inFlightReq.get(d.dstId) || 0) + (d.carryQty || 4));
      }
    }

    const providers = session.entities.filter(e => e.t === 'chest_provider');
    const requesters = session.entities.filter(e => e.t === 'chest_requester' && e.r && ITEMS[e.r]);

    for (const h of hangars) {
      const hKey = `${h.homeType}:${h.homeId}`;
      let curBots = hangarActive.get(hKey) || 0;
      if (curBots >= h.maxBots) continue;

      // Priority 1: Build Blueprint Ghosts within hangar range
      for (const g of session.ghosts) {
        if (curBots >= h.maxBots) break;
        if (claimedGhosts.has(g.id)) continue;
        const gs = entitySize(g.t, g.d);
        const gx = g.x + gs.w / 2;
        const gy = g.y + gs.h / 2;
        if (Math.hypot(gx - h.x, gy - h.y) > h.range) continue;
        if (!canPlace(session, g.itemId, g.x, g.y, g.d).ok) continue;

        // Pull building item from player inventory or a Provider Chest in range
        let paid = false;
        if (countInv(session.inv, g.itemId) >= 1 && (h.homeType === 'player' || Math.hypot(session.player.x - h.x, session.player.y - h.y) <= h.range)) {
          takeInv(session.inv, g.itemId, 1);
          paid = true;
        } else {
          for (const prov of providers) {
            if (Math.hypot(prov.x + 0.5 - h.x, prov.y + 0.5 - h.y) <= h.range && countInv(prov.inv, g.itemId) >= 1) {
              takeInv(prov.inv, g.itemId, 1);
              paid = true;
              break;
            }
          }
        }
        if (!paid) continue;

        claimedGhosts.add(g.id);
        curBots++;
        hangarActive.set(hKey, curBots);
        session.drones.push({
          id: session.nextEntId++,
          homeType: h.homeType, homeId: h.homeId,
          x: h.x, y: h.y, z: 1.5, vx: 0, vy: 0, yaw: 0, rotorPhase: 0,
          taskKind: 'build', state: 'to_target',
          ghostId: g.id, targetX: gx, targetY: gy,
          carryItem: g.itemId, carryQty: 1, timer: 0,
        });
      }

      // Priority 2: Auto-Repair Damaged Walls, Turrets & Machines
      for (const e of session.entities) {
        if (curBots >= h.maxBots) break;
        if (e.hp >= e.maxHp || e.t === 'wreck_pod' || claimedRepairs.has(e.id)) continue;
        const es = entitySize(e.t, e.d);
        const ex = e.x + es.w / 2;
        const ey = e.y + es.h / 2;
        if (Math.hypot(ex - h.x, ey - h.y) > h.range) continue;

        claimedRepairs.add(e.id);
        curBots++;
        hangarActive.set(hKey, curBots);
        session.drones.push({
          id: session.nextEntId++,
          homeType: h.homeType, homeId: h.homeId,
          x: h.x, y: h.y, z: 1.5, vx: 0, vy: 0, yaw: 0, rotorPhase: 0,
          taskKind: 'repair', state: 'to_target',
          entId: e.id, targetX: ex, targetY: ey,
          carryItem: '', carryQty: 0, timer: 0,
        });
      }

      // Priority 3: Logistics Delivery (Provider Chest -> Requester Chest)
      if (h.homeType === 'roboport' || providers.length > 0) {
        for (const req of requesters) {
          if (curBots >= h.maxBots) break;
          if (Math.hypot(req.x + 0.5 - h.x, req.y + 0.5 - h.y) > h.range) continue;
          const want = req.r;
          const pending = inFlightReq.get(req.id) || 0;
          if ((req.inv[want] || 0) + pending >= 32) continue;

          let bestProv = null;
          for (const prov of providers) {
            if ((prov.inv[want] || 0) > 0 && Math.hypot(prov.x + 0.5 - h.x, prov.y + 0.5 - h.y) <= h.range) {
              bestProv = prov;
              break;
            }
          }
          if (!bestProv) continue;

          inFlightReq.set(req.id, pending + 4);
          curBots++;
          hangarActive.set(hKey, curBots);
          session.drones.push({
            id: session.nextEntId++,
            homeType: h.homeType, homeId: h.homeId,
            x: h.x, y: h.y, z: 1.5, vx: 0, vy: 0, yaw: 0, rotorPhase: 0,
            taskKind: 'deliver', state: 'to_pickup',
            srcId: bestProv.id, dstId: req.id, wantItem: want,
            targetX: bestProv.x + 0.5, targetY: bestProv.y + 0.5,
            carryItem: '', carryQty: 0, timer: 0,
          });
        }
      }
    }
  }

  // Step active 3D Quad-Drones
  for (let i = session.drones.length - 1; i >= 0; i--) {
    const d = session.drones[i];
    d.rotorPhase = (d.rotorPhase || 0) + dt * 42;

    let hx = session.player.x;
    let hy = session.player.y;
    if (d.homeType === 'roboport') {
      const port = session.entities.find(e => e.id === d.homeId);
      if (port) { hx = port.x + 1.5; hy = port.y + 1.5; }
    }

    const flyTo = (tx, ty, wantZ, spd) => {
      const dx = tx - d.x;
      const dy = ty - d.y;
      const dist = Math.hypot(dx, dy);
      d.z += (wantZ - d.z) * Math.min(1, dt * 6);
      if (dist < 0.34) {
        d.vx *= 0.6;
        d.vy *= 0.6;
        return true;
      }
      const step = Math.min(dist, spd * dt);
      d.vx = (dx / dist) * spd;
      d.vy = (dy / dist) * spd;
      d.x += (dx / dist) * step;
      d.y += (dy / dist) * step;
      d.yaw = Math.atan2(dx, dy);
      return dist <= step + 0.08;
    };

    if (d.state === 'to_target') {
      if (flyTo(d.targetX, d.targetY, 2.15, 10.5)) {
        d.state = 'working';
        d.timer = d.taskKind === 'build' ? 0.32 : 0.42;
      }
    } else if (d.state === 'working') {
      d.vx *= 0.7;
      d.vy *= 0.7;
      d.z += (1.42 - d.z) * Math.min(1, dt * 8);
      d.timer -= dt;
      if (d.timer <= 0) {
        if (d.taskKind === 'build') {
          const gi = session.ghosts.findIndex(g => g.id === d.ghostId);
          if (gi >= 0) {
            const g = session.ghosts.splice(gi, 1)[0];
            const res = placeItem(session, d.carryItem, g.x, g.y, g.d, true);
            if (res.ok && res.entity) {
              if (g.r) res.entity.r = g.r;
              d.carryItem = '';
              d.carryQty = 0;
              session.events.push({ kind: 'drone_weld', x: d.x, y: d.y });
            } else if (d.carryItem && d.carryQty > 0) {
              addInv(session.inv, d.carryItem, d.carryQty);
              d.carryItem = '';
              d.carryQty = 0;
            }
          } else if (d.carryItem && d.carryQty > 0) {
            addInv(session.inv, d.carryItem, d.carryQty);
            d.carryItem = '';
            d.carryQty = 0;
          }
        } else if (d.taskKind === 'repair') {
          const ent = session.entities.find(e => e.id === d.entId);
          if (ent && ent.hp < ent.maxHp) {
            ent.hp = Math.min(ent.maxHp, ent.hp + 180);
            session.events.push({ kind: 'drone_weld', x: d.x, y: d.y });
          }
        }
        d.state = 'returning';
      }
    } else if (d.state === 'to_pickup') {
      if (flyTo(d.targetX, d.targetY, 2.15, 10.5)) {
        const src = session.entities.find(e => e.id === d.srcId);
        const dst = session.entities.find(e => e.id === d.dstId);
        if (src && dst && (src.inv[d.wantItem] || 0) > 0) {
          const qty = Math.min(4, src.inv[d.wantItem]);
          takeInv(src.inv, d.wantItem, qty);
          d.carryItem = d.wantItem;
          d.carryQty = qty;
          d.targetX = dst.x + 0.5;
          d.targetY = dst.y + 0.5;
          d.state = 'to_drop';
        } else {
          d.state = 'returning';
        }
      }
    } else if (d.state === 'to_drop') {
      if (flyTo(d.targetX, d.targetY, 2.05, 10.0)) {
        const dst = session.entities.find(e => e.id === d.dstId);
        if (dst && invTotalCount(dst.inv) + d.carryQty <= (ENTITIES[dst.t]?.cap || 4800)) {
          addInv(dst.inv, d.carryItem, d.carryQty);
        } else if (d.carryItem && d.carryQty > 0) {
          addInv(session.inv, d.carryItem, d.carryQty);
        }
        d.carryItem = '';
        d.carryQty = 0;
        d.state = 'returning';
      }
    } else {
      if (flyTo(hx, hy, 1.85, 11.5)) {
        if (d.carryItem && d.carryQty > 0) addInv(session.inv, d.carryItem, d.carryQty);
        session.drones.splice(i, 1);
      }
    }
  }
}

// ============================================================
// COMBAT, TURRETS, ALIEN RAIDS & ENGINEER / VEHICLE MOVEMENT
// ============================================================

function stepGates(session, dt) {
  const px = session.player.x;
  const py = session.player.y;
  for (const e of session.entities) {
    if (e.t !== 'gate') continue;
    const near = Math.hypot(px - (e.x + 0.5), py - (e.y + 0.5)) < 2.6;
    e.gateOpen = Math.max(0, Math.min(1, e.gateOpen + (near ? 4.5 : -3.5) * dt));
  }
}

function stepTurrets(session, dt) {
  for (const e of session.entities) {
    const def = ENTITIES[e.t];
    if (!def || !def.kind.startsWith('turret_')) continue;
    e.fireCd = Math.max(0, e.fireCd - dt);
    if (def.kind === 'turret_artillery' && e.animPhase > 0) {
      e.animPhase = Math.max(0, e.animPhase - dt * 1.8);
    }

    const { w, h } = entitySize(e.t, e.d);
    const cx = e.x + w / 2;
    const cy = e.y + h / 2;

    // Siege Artillery prioritizes distant Spore Hives first, then raid swarms (min range 5.5, max 46)
    let best = null;
    let bestD = def.range;
    if (def.kind === 'turret_artillery') {
      for (const hive of session.world.hives) {
        const d = Math.hypot(hive.x + 0.5 - cx, hive.y + 0.5 - cy);
        if (d >= 5.5 && d < bestD) {
          bestD = d;
          best = { x: hive.x + 0.5, y: hive.y + 0.5, isHive: true };
        }
      }
      if (!best) {
        for (const foe of session.enemies) {
          if (foe.hp <= 0) continue;
          const d = Math.hypot(foe.x - cx, foe.y - cy);
          if (d >= 5.5 && d < bestD) { bestD = d; best = foe; }
        }
      }
    } else {
      for (const foe of session.enemies) {
        if (foe.hp <= 0) continue;
        const d = Math.hypot(foe.x - cx, foe.y - cy);
        if (d < bestD) { bestD = d; best = foe; }
      }
    }

    if (!best) {
      e.active = false;
      if (def.kind === 'turret_flame' && (!e.fluid || e.fluidAmt < 0.6)) e.status = 'no_fluid';
      else if (def.kind === 'turret_artillery' && (e.inv.artillery_shell || 0) < 1) e.status = 'no_fuel';
      else e.status = 'idle';
      // Subtle slow sentry scan sweep when powered/loaded and idle
      const idleTarget = ((e.id * 1.7) % (Math.PI * 2)) + Math.sin(session.tick * 0.012 + e.id) * 0.45;
      let idiff = idleTarget - e.angle;
      while (idiff > Math.PI) idiff -= Math.PI * 2;
      while (idiff < -Math.PI) idiff += Math.PI * 2;
      const idleTurn = def.kind === 'turret_artillery' ? 0.55 : 1.2;
      e.angle += Math.max(-idleTurn * dt, Math.min(idleTurn * dt, idiff));
      continue;
    }

    // Rotate smoothly toward target
    const targetA = Math.atan2(best.y - cy, best.x - cx);
    let diff = targetA - e.angle;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    const turnSpd = def.kind === 'turret_artillery' ? 3.2 : 7.0;
    e.angle += Math.max(-turnSpd * dt, Math.min(turnSpd * dt, diff));

    if (def.kind === 'turret_gun') {
      const hasAp = (e.inv.ammo_ap || 0) > 0;
      const hasStd = (e.inv.ammo_std || 0) > 0;
      if (!hasAp && !hasStd) {
        e.active = false;
        e.status = 'no_fuel';
        continue;
      }
      e.active = true;
      e.status = 'working';
      if (e.fireCd <= 0 && Math.abs(diff) < 0.35) {
        e.fireCd = 1 / def.fireRate;
        const ammoKey = hasAp ? 'ammo_ap' : 'ammo_std';
        e.progress += 0.125;
        if (e.progress >= 1) { e.progress -= 1; takeInv(e.inv, ammoKey, 1); }
        const dmg = ITEMS[ammoKey].damage;
        session.projectiles.push({
          kind: 'bullet', fromPlayer: true,
          x: cx + Math.cos(e.angle) * 0.75, y: cy + Math.sin(e.angle) * 0.75,
          vx: Math.cos(e.angle) * 26, vy: Math.sin(e.angle) * 26,
          dmg, life: 0.65,
        });
        session.events.push({ kind: 'turret_fire', x: cx, y: cy });
      }
    } else if (def.kind === 'turret_laser') {
      const sat = e.netId >= 0 ? e.powerSat : 0;
      if (sat < 0.2) {
        e.active = false;
        e.status = 'no_power';
        continue;
      }
      e.active = true;
      e.status = 'working';
      if (e.fireCd <= 0 && Math.abs(diff) < 0.3) {
        e.fireCd = 1 / (def.fireRate * sat);
        best.hp -= def.damage;
        if (best.hp <= 0) onEnemyKilled(session, best);
        session.projectiles.push({
          kind: 'laser', x: cx + Math.cos(e.angle) * 0.7, y: cy + Math.sin(e.angle) * 0.7,
          tx: best.x, ty: best.y, life: 0.14,
        });
        session.events.push({ kind: 'laser_fire', x: cx, y: cy });
      }
    } else if (def.kind === 'turret_flame') {
      if ((e.fluid !== 'crude_oil' && e.fluid !== 'petrol_gas') || e.fluidAmt < 0.65) {
        e.active = false;
        e.status = 'no_fluid';
        continue;
      }
      e.active = true;
      e.status = 'working';
      if (e.fireCd <= 0 && Math.abs(diff) < 0.42) {
        e.fireCd = 1 / def.fireRate;
        const fuelBonus = e.fluid === 'petrol_gas' ? 1.25 : 1.0;
        e.fluidAmt = Math.max(0, e.fluidAmt - 0.65);
        if (e.fluidAmt < 0.05) { e.fluidAmt = 0; e.fluid = ''; }
        const mx = cx + Math.cos(e.angle) * 0.88;
        const my = cy + Math.sin(e.angle) * 0.88;
        const tx = best.x + (Math.random() - 0.5) * 0.65;
        const ty = best.y + (Math.random() - 0.5) * 0.65;
        const dur = Math.max(0.18, bestD / 18);
        session.projectiles.push({
          kind: 'flame', fromPlayer: true,
          x0: mx, y0: my, x: mx, y: my, tx, ty,
          t: 0, dur, dmg: def.damage * fuelBonus, life: dur + 0.05,
        });
        session.events.push({ kind: 'flame_fire', x: cx, y: cy });
      }
    } else if (def.kind === 'turret_artillery') {
      if ((e.inv.artillery_shell || 0) < 1) {
        e.active = false;
        e.status = 'no_fuel';
        continue;
      }
      e.active = true;
      e.status = 'working';
      if (e.fireCd <= 0 && Math.abs(diff) < 0.20) {
        takeInv(e.inv, 'artillery_shell', 1);
        e.fireCd = 1 / def.fireRate;
        e.animPhase = 1.0; // Heavy barrel recoil
        const mx = cx + Math.cos(e.angle) * 1.35;
        const my = cy + Math.sin(e.angle) * 1.35;
        const dur = Math.max(0.55, bestD / 17);
        session.projectiles.push({
          kind: 'shell', fromPlayer: true,
          x0: mx, y0: my, x: mx, y: my, tx: best.x, ty: best.y,
          t: 0, dur, dmg: def.damage, life: dur + 0.06,
        });
        session.events.push({ kind: 'artillery_fire', x: cx, y: cy });
      }
    }
  }
}

function onEnemyKilled(session, foe) {
  session.stats.killed++;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.random() * 0.4;
    session.particles.push({
      kind: 'splat', x: foe.x, y: foe.y,
      vx: Math.cos(a) * (1.2 + Math.random() * 1.5),
      vy: Math.sin(a) * (1.2 + Math.random() * 1.5),
      life: 0.55, maxLife: 0.55, color: foe.kind === 'spitter' ? '#9de03b' : '#b84b39',
    });
  }
}

function stepAliens(session, dt) {
  const world = session.world;

  // Periodic hive raid check when polluted (disabled in peaceful mode unless provoked)
  session.raidAccum += dt;
  const deathworld = isDeathworldSeed(session.seed);
  if (session.raidAccum >= (deathworld ? 4.5 : 6)) {
    session.raidAccum = 0;
    const maxFoes = deathworld ? 64 : 48;
    if (session.mode !== 'peaceful' && session.enemies.length < maxFoes) {
      const baseEvo = session.stats.produced / 12000 + session.unlocked.size / 30 + (deathworld ? 0.28 : 0);
      const evo = Math.min(1, baseEvo);
      const triggerPol = deathworld ? 24 : 36;
      for (const hive of world.hives) {
        const pol = pollutionAt(world, hive.x, hive.y);
        if (pol > (deathworld ? 5 : 8)) {
          hive.absorbed += Math.min(pol, 24);
          if (hive.absorbed >= triggerPol) {
            hive.absorbed -= triggerPol;
            const packSize = (deathworld ? 3 : 2) + Math.floor(evo * 4);
            for (let k = 0; k < packSize && session.enemies.length < maxFoes; k++) {
              const ang = Math.random() * Math.PI * 2;
              const isSpitter = k > 0 && Math.random() < 0.25 + evo * 0.2;
              const tier = evo > 0.80 ? 3 : evo > 0.48 ? 2 : 1;
              const hpScale = tier === 3 ? 3.2 : tier;
              session.enemies.push({
                id: session.nextEntId++,
                kind: isSpitter ? 'spitter' : 'skitterer',
                tier,
                x: hive.x + 0.5 + Math.cos(ang) * 1.5,
                y: hive.y + 0.5 + Math.sin(ang) * 1.5,
                hp: Math.round((isSpitter ? 35 : 55) * hpScale),
                maxHp: Math.round((isSpitter ? 35 : 55) * hpScale),
                speed: isSpitter ? (2.4 + tier * 0.15) : (3.1 + tier * 0.35),
                dmg: (isSpitter ? 10 : 12) * tier,
                atkCd: 0,
                phase: Math.random() * 6,
                targetX: 80,
                targetY: 80,
              });
            }
            session.events.push({ kind: 'raid_alert', x: hive.x, y: hive.y });
          }
        }
      }
    }
  }

  // Update each alien crawler
  for (let i = session.enemies.length - 1; i >= 0; i--) {
    const foe = session.enemies[i];
    if (foe.hp <= 0) {
      session.enemies.splice(i, 1);
      continue;
    }
    foe.atkCd = Math.max(0, foe.atkCd - dt);

    // Pick closest priority target: turrets, polluters, player, or walls
    let bestTarget = null;
    let bestDist = 28;
    const pDist = Math.hypot(session.player.x - foe.x, session.player.y - foe.y);
    if (pDist < 12) {
      bestTarget = { kind: 'player', x: session.player.x, y: session.player.y };
      bestDist = pDist;
    }
    for (const e of session.entities) {
      if (e.t === 'wreck_pod' || e.t.startsWith('belt_') || e.t === 'pipe_ent') continue;
      const { w, h } = entitySize(e.t, e.d);
      const d = Math.hypot(e.x + w / 2 - foe.x, e.y + h / 2 - foe.y);
      const priority = ENTITIES[e.t].kind.startsWith('turret') ? d * 0.65 : d;
      if (priority < bestDist) {
        bestDist = priority;
        bestTarget = { kind: 'entity', ent: e, x: e.x + w / 2, y: e.y + h / 2 };
      }
    }

    const tx = bestTarget ? bestTarget.x : foe.targetX;
    const ty = bestTarget ? bestTarget.y : foe.targetY;
    const dx = tx - foe.x;
    const dy = ty - foe.y;
    const dist = Math.hypot(dx, dy) || 0.001;
    foe.faceYaw = Math.atan2(dx, dy);
    const atkRange = foe.kind === 'spitter' ? 6.2 : 1.35;

    if (bestTarget && dist <= atkRange) {
      foe.attacking = true;
      foe.phase += dt * 4.2;
      if (foe.atkCd <= 0) {
        foe.atkCd = foe.kind === 'spitter' ? 1.45 : 0.85;
        foe.lungeTimer = 0.24;
        if (foe.kind === 'spitter') {
          session.projectiles.push({
            kind: 'acid', fromPlayer: false,
            x: foe.x + (dx / dist) * 0.35, y: foe.y + (dy / dist) * 0.35,
            vx: (dx / dist) * 11, vy: (dy / dist) * 11,
            dmg: foe.dmg, life: 0.75,
          });
        } else if (bestTarget.kind === 'player') {
          damagePlayer(session, foe.dmg);
        } else if (bestTarget.kind === 'entity') {
          damageEntity(session, bestTarget.ent, foe.dmg);
        }
      }
    } else {
      foe.attacking = false;
      const nx = foe.x + (dx / dist) * foe.speed * dt;
      const ny = foe.y + (dy / dist) * foe.speed * dt;
      const tile = entityAt(session, Math.floor(nx), Math.floor(ny));
      if (tile && (tile.t === 'wall' || tile.t === 'gate')) {
        foe.attacking = true;
        if (foe.atkCd <= 0) {
          foe.atkCd = 0.85;
          foe.lungeTimer = 0.24;
          damageEntity(session, tile, foe.dmg);
        }
      } else if (inBounds(Math.floor(nx), Math.floor(ny)) && world.biome[tileIdx(Math.floor(nx), Math.floor(ny))] !== BIOME.WATER) {
        foe.x = nx;
        foe.y = ny;
        foe.phase += dt * 11;
      }
    }
    foe.lungeTimer = Math.max(0, (foe.lungeTimer || 0) - dt);
  }
}

function damageEntity(session, ent, dmg) {
  ent.hp -= dmg;
  session.events.push({ kind: 'entity_hit', x: ent.x + 0.5, y: ent.y + 0.5 });
  if (ent.hp <= 0) {
    removeEntityFromGrid(session, ent);
    session.events.push({ kind: 'entity_destroyed', x: ent.x + 0.5, y: ent.y + 0.5, type: ent.t });
  }
}

function damagePlayer(session, dmg) {
  const armorMul = session.player.vehicle === 'spider_mech' ? 0.35 : session.player.vehicle === 'rover' ? 0.5 : 1.0;
  session.player.hp = Math.max(0, session.player.hp - dmg * armorMul);
  session.player.hurtFlash = 0.35;
  session.events.push({ kind: 'player_hit' });
  if (session.player.hp <= 0) {
    // Respawn engineer at drop pod with full health (no permanent loss of factory!)
    session.player.hp = session.player.maxHp;
    session.player.x = 80;
    session.player.y = 80;
    session.events.push({ kind: 'player_respawn' });
  }
}

export function toggleBoardVehicle(session) {
  const p = session.player;
  if (!p.vehicle) {
    // 1. Check closest parked Rover or Spider-Walker within 4.5 tiles
    let best = null;
    let bestD = 4.5;
    for (const e of session.entities) {
      if (ENTITIES[e.t]?.kind !== 'vehicle') continue;
      const d = Math.hypot((e.x + 1) - p.x, (e.y + 1) - p.y);
      if (d < bestD) { bestD = d; best = e; }
    }
    if (best) {
      const vType = best.t;
      const vx = best.x + 1;
      const vy = best.y + 1;
      removeEntityFromGrid(session, best);
      addInv(session.inv, vType, 1);
      p.vehicle = vType;
      p.x = vx;
      p.y = vy;
      session.floatingTexts.push({ x: p.x, y: p.y - 0.5, text: vType === 'spider_mech' ? 'Piloting Spider-Walker!' : 'Driving Frontier Rover!', color: '#45d4ff', life: 1.2 });
      session.events.push({ kind: 'place', x: p.x, y: p.y, type: vType });
      return { ok: true, mode: 'boarded', vehicle: vType };
    }
    // 2. Or deploy & mount directly from Engineer inventory if carrying one!
    for (const vType of ['spider_mech', 'rover']) {
      if (countInv(session.inv, vType) >= 1) {
        p.vehicle = vType;
        session.floatingTexts.push({ x: p.x, y: p.y - 0.5, text: vType === 'spider_mech' ? 'Deployed Spider-Walker!' : 'Deployed Frontier Rover!', color: '#45d4ff', life: 1.2 });
        session.events.push({ kind: 'place', x: p.x, y: p.y, type: vType });
        return { ok: true, mode: 'boarded', vehicle: vType };
      }
    }
    return { ok: false, reason: 'No Rover or Spider-Walker nearby' };
  }

  // Disembark: try to park onto a nearby clear 2x2 tile, or stow cleanly in pack
  const oldV = p.vehicle;
  p.vehicle = '';
  const baseX = Math.round(p.x - 1);
  const baseY = Math.round(p.y - 1);
  const vDir = Math.round((p.moveYaw || 0) / (Math.PI / 2)) & 3;
  let parked = null;
  for (let rad = 0; rad <= 3 && !parked; rad++) {
    for (let dy = -rad; dy <= rad && !parked; dy++) {
      for (let dx = -rad; dx <= rad && !parked; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== rad) continue;
        if (countInv(session.inv, oldV) >= 1 && canPlace(session, oldV, baseX + dx, baseY + dy, vDir).mode === 'place') {
          const res = placeItem(session, oldV, baseX + dx, baseY + dy, vDir, false);
          if (res.ok) parked = res.entity;
        }
      }
    }
  }
  if (parked) {
    // Step Engineer cleanly beside parked vehicle
    for (const [ox, oy] of [[-0.6, 1], [2.6, 1], [1, 2.6], [1, -0.6]]) {
      const tx = parked.x + ox;
      const ty = parked.y + oy;
      if (inBounds(Math.floor(tx), Math.floor(ty)) && session.world.biome[tileIdx(Math.floor(tx), Math.floor(ty))] !== BIOME.WATER && !entityAt(session, Math.floor(tx), Math.floor(ty))) {
        p.x = tx;
        p.y = ty;
        break;
      }
    }
    session.floatingTexts.push({ x: p.x, y: p.y - 0.4, text: 'Disembarked', color: '#e6d5b8', life: 0.9 });
  } else {
    // Ensure Engineer isn't stranded on water when stowing Spider-Walker
    if (session.world.biome[tileIdx(Math.floor(p.x), Math.floor(p.y))] === BIOME.WATER) {
      for (let r = 1; r <= 6; r++) {
        let moved = false;
        for (let dy = -r; dy <= r && !moved; dy++) {
          for (let dx = -r; dx <= r && !moved; dx++) {
            const gx = Math.floor(p.x) + dx, gy = Math.floor(p.y) + dy;
            if (inBounds(gx, gy) && session.world.biome[tileIdx(gx, gy)] !== BIOME.WATER) {
              p.x = gx + 0.5; p.y = gy + 0.5; moved = true;
            }
          }
        }
        if (moved) break;
      }
    }
    session.floatingTexts.push({ x: p.x, y: p.y - 0.4, text: `Stowed ${ITEMS[oldV].name}`, color: '#e6d5b8', life: 0.9 });
  }
  session.events.push({ kind: 'ui_click' });
  return { ok: true, mode: 'exited', parked: !!parked };
}

export function firePlayerWeapon(session, aimWorldX, aimWorldY) {
  const p = session.player;
  if (p.fireCd > 0) return false;
  const hasAp = countInv(session.inv, 'ammo_ap') > 0;
  const hasStd = countInv(session.inv, 'ammo_std') > 0;
  const inSpider = p.vehicle === 'spider_mech';
  const inRover = p.vehicle === 'rover';
  if (!hasAp && !hasStd && !inSpider) return false;

  // Smart target assist near cursor or closest enemy within 15..19 tiles
  const maxSeek = inSpider || inRover ? 19 : 15;
  let targetX = aimWorldX;
  let targetY = aimWorldY;
  let bestD = 7;
  for (const foe of session.enemies) {
    const d = Math.hypot(foe.x - aimWorldX, foe.y - aimWorldY);
    if (d < bestD && Math.hypot(foe.x - p.x, foe.y - p.y) < maxSeek) {
      bestD = d; targetX = foe.x; targetY = foe.y;
    }
  }
  for (const hive of session.world.hives) {
    const d = Math.hypot(hive.x + 0.5 - aimWorldX, hive.y + 0.5 - aimWorldY);
    if (d < bestD && Math.hypot(hive.x + 0.5 - p.x, hive.y + 0.5 - p.y) < maxSeek) {
      bestD = d; targetX = hive.x + 0.5; targetY = hive.y + 0.5;
    }
  }

  const dx = targetX - p.x;
  const dy = targetY - p.y;
  const ang = Math.atan2(dy, dx);
  const aimYaw = Math.atan2(dx, dy);
  p.aimYaw = aimYaw;
  p.aimHold = 0.65;
  p.muzzleTimer = 0.065;
  p.dir = Math.round((ang + Math.PI) / (Math.PI / 4)) & 7;

  const ammoKey = hasAp ? 'ammo_ap' : hasStd ? 'ammo_std' : '';
  const baseRate = p.gunTier >= 3 ? 11 : p.gunTier === 2 ? 8.5 : 6.2;
  const rate = baseRate * (inSpider ? 1.65 : inRover ? 1.45 : 1.0);
  p.fireCd = 1 / rate;
  if (ammoKey) {
    p._shotFrac = (p._shotFrac || 0) + 0.1;
    if (p._shotFrac >= 1) { p._shotFrac -= 1; takeInv(session.inv, ammoKey, 1); }
  }

  // Spawn projectile at exact 3D weapon tip
  const muzX = p.x + Math.sin(aimYaw) * (p.vehicle ? 0.85 : 0.66) - Math.cos(aimYaw) * 0.15;
  const muzY = p.y + Math.cos(aimYaw) * (p.vehicle ? 0.85 : 0.66) + Math.sin(aimYaw) * 0.15;
  const baseDmg = ammoKey ? ITEMS[ammoKey].damage : 16;
  const dmg = baseDmg + (p.gunTier - 1) * 4 + (inSpider ? 8 : inRover ? 4 : 0);
  session.projectiles.push({
    kind: inSpider ? 'plasma' : 'bullet', fromPlayer: true,
    x: muzX, y: muzY,
    vx: Math.cos(ang) * (inSpider ? 32 : 28), vy: Math.sin(ang) * (inSpider ? 32 : 28),
    dmg, life: p.vehicle ? 0.72 : 0.62,
  });
  session.events.push({ kind: inSpider ? 'laser_fire' : 'gun_fire', x: muzX, y: muzY, yaw: aimYaw });
  return true;
}

export function throwGrenade(session, tx, ty) {
  if (!takeInv(session.inv, 'grenade', 1)) return false;
  const r = 4.2;
  for (const foe of session.enemies) {
    if (Math.hypot(foe.x - tx, foe.y - ty) <= r) {
      foe.hp -= 65;
      if (foe.hp <= 0) onEnemyKilled(session, foe);
    }
  }
  for (let i = session.world.hives.length - 1; i >= 0; i--) {
    const h = session.world.hives[i];
    if (Math.hypot(h.x + 0.5 - tx, h.y + 0.5 - ty) <= r) {
      h.hp -= 90;
      if (h.hp <= 0) {
        session.clearedSet.add(tileIdx(h.x, h.y));
        session.world.hives.splice(i, 1);
        session.stats.killed += 5;
      }
    }
  }
  // Clear trees in blast radius
  for (let dy = -3; dy <= 3; dy++) {
    for (let dx = -3; dx <= 3; dx++) {
      const gx = Math.floor(tx) + dx;
      const gy = Math.floor(ty) + dy;
      if (inBounds(gx, gy) && dx * dx + dy * dy <= 10) {
        const idx = tileIdx(gx, gy);
        if (session.world.propType[idx] === PROP_TREE) {
          session.world.propType[idx] = PROP_NONE;
          session.clearedSet.add(idx);
        }
      }
    }
  }
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    session.particles.push({
      kind: 'fire', x: tx, y: ty,
      vx: Math.cos(a) * (2 + Math.random() * 4),
      vy: Math.sin(a) * (2 + Math.random() * 4),
      life: 0.45, maxLife: 0.45, color: '#ff9636',
    });
  }
  session.events.push({ kind: 'explosion', x: tx, y: ty });
  return true;
}

export function repairAt(session, tx, ty) {
  const ent = entityAt(session, tx, ty);
  if (!ent || ent.hp >= ent.maxHp) return false;
  if (countInv(session.inv, 'repair_pack') < 1) return false;
  ent.hp = Math.min(ent.maxHp, ent.hp + 150);
  if (ent.hp >= ent.maxHp) takeInv(session.inv, 'repair_pack', 1);
  session.events.push({ kind: 'place', x: tx + 0.5, y: ty + 0.5, type: 'repair' });
  return true;
}

export function useFieldRation(session) {
  if (session.player.hp >= session.player.maxHp) return false;
  if (!takeInv(session.inv, 'med_ration', 1)) return false;
  session.player.hp = Math.min(session.player.maxHp, session.player.hp + 80);
  session.events.push({ kind: 'heal' });
  return true;
}

function stepProjectilesAndParticles(session, dt) {
  session.firePools ||= [];

  for (let i = session.projectiles.length - 1; i >= 0; i--) {
    const pr = session.projectiles[i];
    pr.life -= dt;
    if (pr.life <= 0) { session.projectiles.splice(i, 1); continue; }
    if (pr.kind === 'laser') continue;

    // Parabolic Flamethrower Stream
    if (pr.kind === 'flame') {
      pr.t = Math.min(1, pr.t + dt / Math.max(0.05, pr.dur));
      pr.x = pr.x0 + (pr.tx - pr.x0) * pr.t;
      pr.y = pr.y0 + (pr.ty - pr.y0) * pr.t;
      if (Math.random() < 0.65) {
        session.particles.push({
          kind: 'fire', x: pr.x, y: pr.y,
          vx: (Math.random() - 0.5) * 0.9, vy: (Math.random() - 0.5) * 0.9,
          life: 0.24, maxLife: 0.24, color: '#ff8a24',
        });
      }
      if (pr.t >= 1) {
        for (const foe of session.enemies) {
          if (foe.hp > 0 && Math.hypot(foe.x - pr.tx, foe.y - pr.ty) <= 1.75) {
            foe.hp -= pr.dmg;
            if (foe.hp <= 0) onEnemyKilled(session, foe);
          }
        }
        // Ignite or refresh lingering AoE ground fire pool
        let merged = false;
        for (const fp of session.firePools) {
          if (Math.hypot(fp.x - pr.tx, fp.y - pr.ty) < 1.15) {
            fp.life = Math.max(fp.life, 3.4);
            merged = true;
            break;
          }
        }
        if (!merged && session.firePools.length < 48) {
          session.firePools.push({ x: pr.tx, y: pr.ty, life: 3.4, maxLife: 3.4, dps: 36 });
        }
        session.projectiles.splice(i, 1);
      }
      continue;
    }

    // High-Arcing Siege Artillery Shell
    if (pr.kind === 'shell') {
      pr.t = Math.min(1, pr.t + dt / Math.max(0.1, pr.dur));
      pr.x = pr.x0 + (pr.tx - pr.x0) * pr.t;
      pr.y = pr.y0 + (pr.ty - pr.y0) * pr.t;
      if (pr.t >= 1) {
        const blastR = 3.8;
        for (const foe of session.enemies) {
          if (foe.hp > 0 && Math.hypot(foe.x - pr.tx, foe.y - pr.ty) <= blastR) {
            foe.hp -= pr.dmg;
            if (foe.hp <= 0) onEnemyKilled(session, foe);
          }
        }
        for (let hi = session.world.hives.length - 1; hi >= 0; hi--) {
          const h = session.world.hives[hi];
          if (Math.hypot(h.x + 0.5 - pr.tx, h.y + 0.5 - pr.ty) <= blastR) {
            h.hp -= pr.dmg;
            if (h.hp <= 0) {
              session.clearedSet.add(tileIdx(h.x, h.y));
              session.world.hives.splice(hi, 1);
              session.stats.killed += 5;
            }
          }
        }
        revealRadius(session.world, pr.tx, pr.ty, 8);
        for (let k = 0; k < 20; k++) {
          const a = (k / 20) * Math.PI * 2;
          session.particles.push({
            kind: 'fire', x: pr.tx, y: pr.ty,
            vx: Math.cos(a) * (2.5 + Math.random() * 5.5),
            vy: Math.sin(a) * (2.5 + Math.random() * 5.5),
            life: 0.55, maxLife: 0.55, color: k % 2 === 0 ? '#ff9636' : '#ffe066',
          });
        }
        session.events.push({ kind: 'explosion', x: pr.tx, y: pr.ty });
        session.projectiles.splice(i, 1);
      }
      continue;
    }

    pr.x += pr.vx * dt;
    pr.y += pr.vy * dt;

    if (pr.fromPlayer) {
      let hit = false;
      for (const foe of session.enemies) {
        if (foe.hp > 0 && Math.hypot(foe.x - pr.x, foe.y - pr.y) < 0.72) {
          foe.hp -= pr.dmg;
          if (foe.hp <= 0) onEnemyKilled(session, foe);
          hit = true;
          break;
        }
      }
      if (!hit) {
        for (let hi = session.world.hives.length - 1; hi >= 0; hi--) {
          const h = session.world.hives[hi];
          if (Math.hypot(h.x + 0.5 - pr.x, h.y + 0.5 - pr.y) < 1.35) {
            h.hp -= pr.dmg;
            hit = true;
            if (h.hp <= 0) {
              session.clearedSet.add(tileIdx(h.x, h.y));
              session.world.hives.splice(hi, 1);
              session.stats.killed += 5;
              session.events.push({ kind: 'explosion', x: h.x + 0.5, y: h.y + 0.5 });
            }
            break;
          }
        }
      }
      if (hit) session.projectiles.splice(i, 1);
    } else {
      if (Math.hypot(session.player.x - pr.x, session.player.y - pr.y) < 0.7) {
        damagePlayer(session, pr.dmg);
        session.projectiles.splice(i, 1);
      } else {
        const ent = entityAt(session, Math.floor(pr.x), Math.floor(pr.y));
        if (ent && ent.t !== 'wreck_pod' && !ent.t.startsWith('belt_') && ent.t !== 'pipe_ent') {
          damageEntity(session, ent, pr.dmg);
          session.projectiles.splice(i, 1);
        }
      }
    }
  }

  // Lingering ground fire pools burn alien crawlers continuously
  for (let i = session.firePools.length - 1; i >= 0; i--) {
    const fp = session.firePools[i];
    fp.life -= dt;
    if (fp.life <= 0) { session.firePools.splice(i, 1); continue; }
    for (const foe of session.enemies) {
      if (foe.hp > 0 && Math.hypot(foe.x - fp.x, foe.y - fp.y) <= 1.45) {
        foe.hp -= fp.dps * dt;
        if (foe.hp <= 0) onEnemyKilled(session, foe);
      }
    }
  }

  for (let i = session.particles.length - 1; i >= 0; i--) {
    const pt = session.particles[i];
    pt.life -= dt;
    if (pt.life <= 0) { session.particles.splice(i, 1); continue; }
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.vx *= 0.94;
    pt.vy *= 0.94;
  }

  for (let i = session.floatingTexts.length - 1; i >= 0; i--) {
    const ft = session.floatingTexts[i];
    ft.life -= dt;
    ft.y -= dt * 0.9;
    if (ft.life <= 0) session.floatingTexts.splice(i, 1);
  }
}

// ============================================================
// MANUAL MINING, PICKUP & QUICK-TRANSFER
// ============================================================

export function stepManualMining(session, targetTx, targetTy, holdingMine, dt) {
  const p = session.player;
  if (!holdingMine || !inBounds(targetTx, targetTy) || Math.hypot(targetTx + 0.5 - p.x, targetTy + 0.5 - p.y) > 9.5) {
    p.mining = null;
    return;
  }

  const idx = tileIdx(targetTx, targetTy);
  const ent = session.grid[idx];
  const prop = session.world.propType[idx];
  const ore = session.world.oreType[idx];

  let kind = '';
  let duration = 0.5;
  let targetId = 0;

  if (ent) {
    kind = 'entity';
    duration = ent.t === 'silo' ? 1.2 : 0.32;
    targetId = ent.id;
  } else if (prop === PROP_TREE) {
    kind = 'tree';
    duration = 0.45;
  } else if (prop === PROP_ROCK) {
    kind = 'rock';
    duration = 0.75;
  } else if (ore >= ORE_IRON && ore <= ORE_STONE && session.world.oreAmount[idx] > 0) {
    kind = 'ore';
    duration = 0.42;
  } else if (session.world.biome[idx] === BIOME.PAVED) {
    kind = 'paved';
    duration = 0.25;
  } else {
    p.mining = null;
    return;
  }

  // Face exact mined target smoothly!
  const mdx = (targetTx + 0.5) - p.x;
  const mdy = (targetTy + 0.5) - p.y;
  p.aimYaw = Math.atan2(mdx, mdy);
  p.aimHold = 0.25;
  p.dir = Math.round((Math.atan2(mdy, mdx) + Math.PI) / (Math.PI / 4)) & 7;

  if (!p.mining || p.mining.tx !== targetTx || p.mining.ty !== targetTy || p.mining.kind !== kind) {
    p.mining = { tx: targetTx, ty: targetTy, progress: 0, duration, kind, targetId };
  }

  p.mining.progress += dt / p.mining.duration;
  if (p.mining.progress >= 1) {
    p.mining.progress = 0;
    if (kind === 'entity' && ent) {
      deconstructEntity(session, ent);
      p.mining = null;
    } else if (kind === 'tree') {
      session.world.propType[idx] = PROP_NONE;
      session.clearedSet.add(idx);
      addInv(session.inv, 'timber', 5);
      recordProduced(session, 'timber', 5);
      session.floatingTexts.push({ x: targetTx + 0.5, y: targetTy + 0.2, text: '+5 Timber', color: '#e3b25a', life: 0.9 });
      session.events.push({ kind: 'mine', x: targetTx + 0.5, y: targetTy + 0.5 });
      p.mining = null;
    } else if (kind === 'rock') {
      session.world.propType[idx] = PROP_NONE;
      session.clearedSet.add(idx);
      addInv(session.inv, 'stone', 18);
      addInv(session.inv, 'coal', 6);
      recordProduced(session, 'stone', 18);
      session.floatingTexts.push({ x: targetTx + 0.5, y: targetTy + 0.2, text: '+18 Stone +6 Coal', color: '#d4c9ad', life: 0.9 });
      session.events.push({ kind: 'mine', x: targetTx + 0.5, y: targetTy + 0.5 });
      p.mining = null;
    } else if (kind === 'ore' && session.world.oreAmount[idx] > 0) {
      const itemKey = ORE_TO_ITEM[ore];
      const qty = Math.min(2, session.world.oreAmount[idx]);
      session.world.oreAmount[idx] -= qty;
      if (session.world.oreAmount[idx] <= 0) session.world.oreType[idx] = ORE_NONE;
      addInv(session.inv, itemKey, qty);
      recordProduced(session, itemKey, qty);
      session.floatingTexts.push({ x: targetTx + 0.5, y: targetTy + 0.2, text: `+${qty} ${ITEMS[itemKey].name}`, color: '#f0c674', life: 0.8 });
      session.events.push({ kind: 'mine', x: targetTx + 0.5, y: targetTy + 0.5 });
    } else if (kind === 'paved') {
      session.world.biome[idx] = BIOME.STEPPE;
      session.pavedSet.delete(idx);
      addInv(session.inv, 'stone_brick', 1);
      p.mining = null;
    }
  }
}

export function vacuumBeltItemsNearPlayer(session) {
  const px = Math.floor(session.player.x);
  const py = Math.floor(session.player.y);
  let picked = 0;
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      const ent = entityAt(session, px + dx, py + dy);
      if (!ent || !ent.lanes) continue;
      for (let l = 0; l < 2; l++) {
        if (ent.lanes[l].length > 0) {
          const item = ent.lanes[l].shift().item;
          addInv(session.inv, item, 1);
          picked++;
          if (picked >= 4) return picked;
        }
      }
    }
  }
  return picked;
}

export function quickTransfer(session, ent, heldItem = '') {
  if (!ent) return null;
  const def = ENTITIES[ent.t];
  if (!def) return null;

  // If holding a valid input/fuel item -> insert half stack (or up to 25)
  if (heldItem && countInv(session.inv, heldItem) > 0 && machineWantsItem(session, ent, heldItem)) {
    const qty = Math.min(25, Math.ceil(countInv(session.inv, heldItem) / 2));
    takeInv(session.inv, heldItem, qty);
    addInv(ent.inv, heldItem, qty);
    session.floatingTexts.push({ x: ent.x + 0.5, y: ent.y, text: `+${qty} ${ITEMS[heldItem].name}`, color: '#6fd97c', life: 0.9 });
    return { action: 'insert', item: heldItem, qty };
  }

  // Otherwise grab all finished output items (or chest contents)!
  let grabbed = 0;
  let lastName = '';
  const source = def.kind === 'chest' ? ent.inv : ent.outInv;
  for (const k of Object.keys(source)) {
    const qty = source[k];
    if (qty > 0) {
      addInv(session.inv, k, qty);
      delete source[k];
      grabbed += qty;
      lastName = ITEMS[k]?.name || k;
    }
  }
  if (grabbed > 0) {
    session.floatingTexts.push({ x: ent.x + 0.5, y: ent.y, text: `+${grabbed} ${lastName}`, color: '#f0c44c', life: 0.9 });
    return { action: 'take', qty: grabbed };
  }

  // If nothing to take and it's a burner/turret, auto-feed coal/ammo from player inv!
  if (def.burner) {
    for (const fuel of ['solid_fuel', 'coal', 'timber']) {
      if (countInv(session.inv, fuel) > 0) {
        const qty = Math.min(10, countInv(session.inv, fuel));
        takeInv(session.inv, fuel, qty);
        addInv(ent.inv, fuel, qty);
        session.floatingTexts.push({ x: ent.x + 0.5, y: ent.y, text: `Fueled +${qty} ${ITEMS[fuel].name}`, color: '#f0a24c', life: 0.9 });
        return { action: 'fuel', item: fuel, qty };
      }
    }
  }
  if (def.kind === 'turret_gun') {
    for (const ammo of ['ammo_ap', 'ammo_std']) {
      if (countInv(session.inv, ammo) > 0) {
        const qty = Math.min(10, countInv(session.inv, ammo));
        takeInv(session.inv, ammo, qty);
        addInv(ent.inv, ammo, qty);
        session.floatingTexts.push({ x: ent.x + 0.5, y: ent.y, text: `Loaded +${qty} ${ITEMS[ammo].name}`, color: '#f0c44c', life: 0.9 });
        return { action: 'ammo', item: ammo, qty };
      }
    }
  }
  if (def.kind === 'turret_artillery' && countInv(session.inv, 'artillery_shell') > 0) {
    const qty = Math.min(6, countInv(session.inv, 'artillery_shell'));
    takeInv(session.inv, 'artillery_shell', qty);
    addInv(ent.inv, 'artillery_shell', qty);
    session.floatingTexts.push({ x: ent.x + 1.5, y: ent.y, text: `Loaded +${qty} Artillery Shells`, color: '#f0a24c', life: 0.9 });
    return { action: 'ammo', item: 'artillery_shell', qty };
  }
  if (def.kind === 'roboport' && countInv(session.inv, 'drone_bot') > 0) {
    const room = Math.max(0, 6 - countInv(ent.inv, 'drone_bot'));
    const qty = Math.min(room, countInv(session.inv, 'drone_bot'));
    if (qty > 0) {
      takeInv(session.inv, 'drone_bot', qty);
      addInv(ent.inv, 'drone_bot', qty);
      session.floatingTexts.push({ x: ent.x + 1.5, y: ent.y, text: `Docked +${qty} Quad-Drones`, color: '#45d4ff', life: 0.9 });
      return { action: 'insert', item: 'drone_bot', qty };
    }
  }
  return null;
}

// ============================================================
// MAIN FIXED-TIMESTEP SIMULATION TICK
// ============================================================

export function stepSession(session, input, dt = FIXED_DT) {
  session.tick++;
  session.dayTime = (session.dayTime + dt / DAY_CYCLE_SEC) % 1;

  // Dynamic Frontier Weather cycle (passing ochre dust squalls!)
  if (session.weather) {
    session.weather.timer -= dt;
    if (session.weather.timer <= 0) {
      if (session.weather.kind === 'clear') {
        session.weather.kind = 'dust';
        session.weather.timer = 22;
      } else {
        session.weather.kind = 'clear';
        session.weather.timer = 85 + (session.tick % 35);
      }
    }
    const wantInt = session.weather.kind === 'dust' ? 1 : 0;
    session.weather.intensity += (wantInt - session.weather.intensity) * Math.min(1, dt * 0.35);
  }

  // 1. Player & Vehicle movement + collision (+35% speed on Stone Brick paved tiles; Spider-Walker strides over all buildings!)
  const p = session.player;
  p.fireCd = Math.max(0, p.fireCd - dt);
  p.hurtFlash = Math.max(0, p.hurtFlash - dt);
  p.aimHold = Math.max(0, (p.aimHold || 0) - dt);
  p.muzzleTimer = Math.max(0, (p.muzzleTimer || 0) - dt);
  // Slow passive health regen
  if (p.hp < p.maxHp && p.hp > 0) p.hp = Math.min(p.maxHp, p.hp + 1.8 * dt);

  let rawMx = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  let rawMy = (input.down ? 1 : 0) - (input.up ? 1 : 0);
  if (input.joyX || input.joyY) { rawMx += input.joyX; rawMy += input.joyY; }

  // Transform WASD / Joystick movement by camera orbit yaw so W is ALWAYS "up on screen"!
  const camYaw = input.camYaw || 0;
  const cosC = Math.cos(camYaw), sinC = Math.sin(camYaw);
  let mx = rawMx * cosC + rawMy * sinC;
  let my = -rawMx * sinC + rawMy * cosC;

  const mag = Math.hypot(mx, my);
  if (mag > 0.05) {
    mx /= Math.max(1, mag);
    my /= Math.max(1, mag);
    const curBiome = session.world.biome[tileIdx(Math.floor(p.x), Math.floor(p.y))];
    let speed = curBiome === BIOME.PAVED ? 8.6 : 6.4;
    if (p.vehicle === 'rover') speed = curBiome === BIOME.PAVED ? 16.2 : 14.4;
    else if (p.vehicle === 'spider_mech') speed = 13.2;
    const nx = Math.max(2, Math.min(WORLD_SIZE - 2, p.x + mx * speed * dt));
    const ny = Math.max(2, Math.min(WORLD_SIZE - 2, p.y + my * speed * dt));

    const walkable = (wx, wy) => {
      const gx = Math.floor(wx);
      const gy = Math.floor(wy);
      if (!inBounds(gx, gy)) return false;
      // Spider-Walker Mech's 6 long articulated legs stride directly over all belts, walls, machines & shallow water!
      if (p.vehicle === 'spider_mech') return true;
      const idx = tileIdx(gx, gy);
      if (session.world.biome[idx] === BIOME.WATER) return false;
      const e = session.grid[idx];
      if (!e) return true;
      const kd = ENTITIES[e.t]?.kind;
      return kd === 'belt' || kd === 'ug_belt' || kd === 'pipe' || kd === 'ug_pipe' || kd === 'gate';
    };

    if (walkable(nx, p.y)) p.x = nx;
    if (walkable(p.x, ny)) p.y = ny;
    p.walkPhase += dt * (p.vehicle ? 14.0 : 10.5);
    p.moveBlend = Math.min(1, (p.moveBlend || 0) + dt * 12);
    p.moveYaw = Math.atan2(mx, my);
    if ((p.aimHold || 0) <= 0 && !input.fire && !input.mine) {
      p.aimYaw = p.moveYaw;
      p.dir = Math.round((Math.atan2(my, mx) + Math.PI) / (Math.PI / 4)) & 7;
    }
    if (p.vehicle === 'rover' && session.tick % 4 === 0) {
      session.particles.push({
        kind: 'smoke', x: p.x - mx * 0.7, y: p.y - my * 0.7,
        vx: -mx * 1.4 + (Math.random() - 0.5) * 0.6,
        vy: -my * 1.4 + (Math.random() - 0.5) * 0.6,
        life: 0.35, maxLife: 0.35, color: '#c4a678',
      });
    }
    if (p.vehicle === 'rover') {
      for (const foe of session.enemies) {
        if (foe.hp > 0 && Math.hypot(foe.x - p.x, foe.y - p.y) < 1.15) {
          foe.hp -= 55 * dt * 8;
          if (foe.hp <= 0) onEnemyKilled(session, foe);
        }
      }
    }
    if (session.tick % 12 === 0) revealRadius(session.world, p.x, p.y, p.vehicle ? 21 : 17);
  } else {
    p.moveBlend = Math.max(0, (p.moveBlend || 0) - dt * 10);
  }

  // Hand crafting step
  if (session.craftQueue.length > 0) {
    const head = session.craftQueue[0];
    head.timeLeft -= dt;
    if (head.timeLeft <= 0) {
      session.craftQueue.shift();
      if (head.grant) {
        for (const [k, v] of Object.entries(head.grant)) {
          addInv(session.inv, k, v);
          recordProduced(session, k, v);
        }
      }
      session.events.push({ kind: 'craft_done', item: head.recipeId });
    }
  }

  // Manual mining
  if (input.mine) {
    stepManualMining(session, input.cursorTx, input.cursorTy, true, dt);
  } else {
    p.mining = null;
  }

  // Vacuum pickup [F]
  if (input.pickup && session.tick % 6 === 0) {
    vacuumBeltItemsNearPlayer(session);
  }

  // Combat fire [Space]
  if (input.fire) {
    firePlayerWeapon(session, input.cursorWx, input.cursorWy);
  }

  // Core factory tick pipeline
  stepFluids(session, dt);
  stepPowerNetworks(session, dt);
  stepBeaconsAndModules(session, dt);
  stepBelts(session, dt);
  stepInserters(session, dt);
  stepDrills(session, dt);
  stepFurnaces(session, dt);
  stepAssemblersAndChem(session, dt);
  stepLabsAndRadars(session, dt);
  stepDrones(session, dt);
  stepGates(session, dt);
  stepTurrets(session, dt);
  stepAliens(session, dt);
  stepProjectilesAndParticles(session, dt);

  // 1-second rolling telemetry & pollution diffusion
  session.secAccum += dt;
  if (session.secAccum >= 1) {
    session.secAccum -= 1;
    stepPollution(session.world, 1);

    const nextIdx = (session.powerHistory.idx + 1) % 60;
    session.powerHistory.idx = nextIdx;
    session.powerHistory.gen[nextIdx] = session.powerSummary.genKw;
    session.powerHistory.demand[nextIdx] = session.powerSummary.demandKw;
    for (const ring of session.prodWindow.values()) ring[nextIdx] = 0;
    for (const ring of session.consWindow.values()) ring[nextIdx] = 0;

    // Update peak Science Per Minute (SPM)
    let spm = 0;
    for (const sv of ['sci_red', 'sci_green', 'sci_gray', 'sci_blue', 'sci_gold']) {
      const r = session.consWindow.get(sv);
      if (r) for (let i = 0; i < 60; i++) spm += r[i];
    }
    if (spm > session.stats.peakSpm) session.stats.peakSpm = spm;
  }

  // Keep records updated monotonically
  session.records = recordsFromState({
    stats: session.stats,
    unlocked: Array.from(session.unlocked),
    records: session.records,
  });
}

// Helper for production stats modal
export function getProductionRates(session) {
  const rows = [];
  const keys = new Set([...session.prodWindow.keys(), ...session.consWindow.keys()]);
  for (const id of keys) {
    const pr = session.prodWindow.get(id);
    const cr = session.consWindow.get(id);
    let prod = 0;
    let cons = 0;
    if (pr) for (let i = 0; i < 60; i++) prod += pr[i];
    if (cr) for (let i = 0; i < 60; i++) cons += cr[i];
    if (prod > 0 || cons > 0) {
      rows.push({ id, name: ITEMS[id]?.name || id, prodPerMin: prod, consPerMin: cons });
    }
  }
  rows.sort((a, b) => (b.prodPerMin + b.consPerMin) - (a.prodPerMin + a.consPerMin));
  return rows;
}
