export const MODES = Object.freeze(['standard', 'peaceful', 'railworld']);
export const WORLD_SIZE = 160;
export const TILE_COUNT = WORLD_SIZE * WORLD_SIZE;
export const RECORD_KEYS = Object.freeze(['score', 'items', 'techs', 'rockets']);
export const STAT_KEYS = Object.freeze(['produced', 'science', 'rockets', 'killed', 'built', 'peakPowerKw', 'peakSpm']);
export const PLAYER_KEYS = Object.freeze(['x', 'y', 'hp', 'maxHp', 'dir', 'gunTier']);
export const RESEARCH_KEYS = Object.freeze(['tech', 'progress']);
export const STACK_KEYS = Object.freeze(['id', 'c']);
export const BELT_ITEM_KEYS = Object.freeze(['l', 'p', 'id']);
export const ORE_DELTA_KEYS = Object.freeze(['k', 'a']);
export const ENTITY_KEYS = Object.freeze(['t', 'x', 'y', 'd', 'h', 'r', 'f', 'p', 'i', 'b', 'fl', 'fa']);
export const STATE_KEYS = Object.freeze([
  'version', 'mode', 'seed', 'tick', 'dayTime', 'player', 'inv', 'quickbar',
  'unlocked', 'research', 'stats', 'entities', 'oreDeltas', 'cleared', 'paved', 'records',
]);

export const MAX_SCORE = 1_000_000_000;
export const MAX_ITEMS = 1_000_000_000;
export const MAX_TECHS = 24;
export const MAX_ROCKETS = 9_999;
export const MAX_SEED = 2_147_483_646;
export const MAX_TICK = 999_999_999;
export const MAX_ENTITIES = 3_500;
export const MAX_DELTAS = 2_500;

export const VALID_FLUIDS = Object.freeze(['', 'water', 'steam', 'crude_oil', 'petrol_gas', 'sulfuric_acid']);

export const VALID_ENTITIES = Object.freeze([
  'belt_1', 'belt_2', 'belt_3',
  'ug_belt_1', 'ug_belt_2',
  'splitter_1', 'splitter_2',
  'ins_burner', 'ins_basic', 'ins_long', 'ins_fast', 'ins_filter',
  'chest_wood', 'chest_iron', 'chest_steel', 'chest_provider', 'chest_requester',
  'roboport', 'beacon',
  'drill_burner', 'drill_elec',
  'furnace_stone', 'furnace_steel', 'furnace_elec',
  'asm_1', 'asm_2', 'asm_3',
  'offshore_pump', 'pipe_ent', 'ug_pipe', 'storage_tank',
  'boiler', 'steam_engine',
  'pole_wood', 'pole_steel', 'substation',
  'solar_panel', 'accumulator', 'lamp',
  'pumpjack', 'refinery', 'chem_plant',
  'lab', 'radar', 'wall', 'gate',
  'turret_gun', 'turret_laser', 'turret_flame', 'turret_artillery',
  'rover', 'spider_mech',
  'silo',
  'wreck_pod',
]);

export const VALID_ITEMS = Object.freeze([
  'timber', 'coal', 'stone', 'iron_ore', 'copper_ore',
  'iron_plate', 'copper_plate', 'stone_brick', 'steel_plate',
  'iron_gear', 'copper_cable', 'iron_stick', 'pipe',
  'green_circuit', 'red_circuit', 'blue_circuit',
  'plastic_bar', 'sulfur', 'battery', 'solid_fuel',
  'engine_unit', 'electric_engine',
  'drone_bot', 'mod_speed', 'mod_prod', 'mod_eff',
  'low_density', 'rocket_fuel', 'rocket_control', 'satellite',
  'sci_red', 'sci_green', 'sci_gray', 'sci_blue', 'sci_gold',
  'ammo_std', 'ammo_ap', 'artillery_shell', 'repair_pack', 'med_ration', 'grenade',
  'belt_1', 'belt_2', 'belt_3',
  'ug_belt_1', 'ug_belt_2',
  'splitter_1', 'splitter_2',
  'ins_burner', 'ins_basic', 'ins_long', 'ins_fast', 'ins_filter',
  'chest_wood', 'chest_iron', 'chest_steel', 'chest_provider', 'chest_requester',
  'roboport', 'beacon',
  'drill_burner', 'drill_elec',
  'furnace_stone', 'furnace_steel', 'furnace_elec',
  'asm_1', 'asm_2', 'asm_3',
  'offshore_pump', 'pipe_ent', 'ug_pipe', 'storage_tank',
  'boiler', 'steam_engine',
  'pole_wood', 'pole_steel', 'substation',
  'solar_panel', 'accumulator', 'lamp',
  'pumpjack', 'refinery', 'chem_plant',
  'lab', 'radar', 'wall', 'gate',
  'turret_gun', 'turret_laser', 'turret_flame', 'turret_artillery',
  'rover', 'spider_mech',
  'silo',
]);

export const VALID_TECHS = Object.freeze([
  'automation_1', 'logistics_1', 'optics', 'fortification', 'turrets', 'steel_smelting',
  'electronics', 'logistics_2', 'automation_2', 'adv_smelting', 'fluid_handling', 'military_2',
  'solar_energy', 'accumulators', 'combustion', 'oil_processing', 'polymers', 'microelectronics',
  'electrochemistry', 'electric_smelting', 'logistics_3', 'quantum_logic', 'aerospace', 'orbital_silo',
]);

export const VALID_RECIPES = Object.freeze([
  '',
  'iron_plate', 'copper_plate', 'stone_brick', 'steel_plate',
  'iron_gear', 'copper_cable', 'iron_stick', 'pipe',
  'green_circuit', 'red_circuit', 'blue_circuit',
  'plastic_bar', 'sulfur', 'sulfuric_acid', 'battery', 'solid_fuel', 'oil_refining',
  'engine_unit', 'electric_engine',
  'low_density', 'rocket_fuel', 'rocket_control', 'satellite', 'rocket_part',
  'sci_red', 'sci_green', 'sci_gray', 'sci_blue', 'sci_gold',
  'ammo_std', 'ammo_ap', 'repair_pack', 'med_ration', 'grenade',
  'belt_1', 'belt_2', 'belt_3', 'ug_belt_1', 'ug_belt_2', 'splitter_1', 'splitter_2',
  'ins_burner', 'ins_basic', 'ins_long', 'ins_fast', 'ins_filter',
  'chest_wood', 'chest_iron', 'chest_steel',
  'drill_burner', 'drill_elec', 'furnace_stone', 'furnace_steel', 'furnace_elec',
  'asm_1', 'asm_2', 'asm_3',
  'offshore_pump', 'pipe_ent', 'ug_pipe', 'storage_tank', 'boiler', 'steam_engine',
  'pole_wood', 'pole_steel', 'substation', 'solar_panel', 'accumulator', 'lamp',
  'pumpjack', 'refinery', 'chem_plant',
  'lab', 'radar', 'wall', 'gate', 'turret_gun', 'turret_laser', 'silo',
  'in', 'out',
  ...VALID_ITEMS,
]);

const ITEM_SET = new Set(VALID_ITEMS);
const ENTITY_SET = new Set(VALID_ENTITIES);
const TECH_SET = new Set(VALID_TECHS);
const FLUID_SET = new Set(VALID_FLUIDS);
const RECIPE_SET = new Set(VALID_RECIPES);

const exact = (value, keys) =>
  value !== null &&
  typeof value === 'object' &&
  !Array.isArray(value) &&
  Object.keys(value).length === keys.length &&
  keys.every(key => Object.hasOwn(value, key));

const int = (value, min, max) => Number.isSafeInteger(value) && value >= min && value <= max;

export function starterInventory() {
  return [
    { id: 'iron_plate', c: 16 },
    { id: 'copper_plate', c: 6 },
    { id: 'coal', c: 8 },
    { id: 'drill_burner', c: 2 },
    { id: 'furnace_stone', c: 2 },
    { id: 'chest_wood', c: 2 },
    { id: 'belt_1', c: 20 },
    { id: 'ins_burner', c: 2 },
    { id: 'ammo_std', c: 15 },
  ];
}

export function defaultQuickbar() {
  return [
    'belt_1', 'ins_basic', 'drill_burner', 'furnace_stone', 'chest_wood',
    'pole_wood', 'asm_1', 'pipe_ent', 'turret_gun', 'wall',
  ];
}

export function emptyState(mode = 'standard', seed = 42017) {
  const m = MODES.includes(mode) ? mode : 'standard';
  const s = int(seed, 1, MAX_SEED) ? seed : 42017;
  return {
    version: 1,
    mode: m,
    seed: s,
    tick: 0,
    dayTime: 2200,
    player: { x: 800, y: 800, hp: 250, maxHp: 250, dir: 2, gunTier: 1 },
    inv: starterInventory(),
    quickbar: defaultQuickbar(),
    unlocked: [],
    research: { tech: '', progress: 0 },
    stats: { produced: 0, science: 0, rockets: 0, killed: 0, built: 0, peakPowerKw: 0, peakSpm: 0 },
    entities: [],
    oreDeltas: [],
    cleared: [],
    paved: [],
    records: { score: 0, items: 0, techs: 0, rockets: 0 },
  };
}

function validInvStacks(arr, maxLen) {
  if (!Array.isArray(arr) || arr.length > maxLen) return false;
  const seen = new Set();
  for (const s of arr) {
    if (!exact(s, STACK_KEYS)) return false;
    if (typeof s.id !== 'string' || !ITEM_SET.has(s.id) || seen.has(s.id)) return false;
    if (!int(s.c, 1, 9_999_999)) return false;
    seen.add(s.id);
  }
  return true;
}

function validBeltItems(arr) {
  if (!Array.isArray(arr) || arr.length > 8) return false;
  for (const entry of arr) {
    if (!exact(entry, BELT_ITEM_KEYS)) return false;
    if (!int(entry.l, 0, 1) || !int(entry.p, 0, 100)) return false;
    if (typeof entry.id !== 'string' || !ITEM_SET.has(entry.id)) return false;
  }
  return true;
}

function validEntity(e) {
  if (!exact(e, ENTITY_KEYS)) return false;
  if (typeof e.t !== 'string' || !ENTITY_SET.has(e.t)) return false;
  if (!int(e.x, 0, WORLD_SIZE - 1) || !int(e.y, 0, WORLD_SIZE - 1)) return false;
  if (!int(e.d, 0, 3)) return false;
  if (!int(e.h, 1, 50_000)) return false;
  if (typeof e.r !== 'string' || !RECIPE_SET.has(e.r)) return false;
  if (!int(e.f, 0, 1_000_000)) return false;
  if (!int(e.p, 0, 10_000)) return false;
  if (!validInvStacks(e.i, 16)) return false;
  if (!validBeltItems(e.b)) return false;
  if (typeof e.fl !== 'string' || !FLUID_SET.has(e.fl)) return false;
  if (!int(e.fa, 0, 500_000)) return false;
  return true;
}

export function validState(state) {
  if (!exact(state, STATE_KEYS)) return false;
  if (state.version !== 1) return false;
  if (typeof state.mode !== 'string' || !MODES.includes(state.mode)) return false;
  if (!int(state.seed, 1, MAX_SEED)) return false;
  if (!int(state.tick, 0, MAX_TICK)) return false;
  if (!int(state.dayTime, 0, 10_000)) return false;

  if (!exact(state.player, PLAYER_KEYS)) return false;
  if (!int(state.player.x, 0, WORLD_SIZE * 10) || !int(state.player.y, 0, WORLD_SIZE * 10)) return false;
  if (!int(state.player.maxHp, 100, 2_000) || !int(state.player.hp, 0, state.player.maxHp)) return false;
  if (!int(state.player.dir, 0, 7) || !int(state.player.gunTier, 1, 3)) return false;

  if (!validInvStacks(state.inv, 90)) return false;
  if (!Array.isArray(state.quickbar) || state.quickbar.length !== 10) return false;
  for (const q of state.quickbar) {
    if (typeof q !== 'string' || (q !== '' && !ITEM_SET.has(q))) return false;
  }

  if (!Array.isArray(state.unlocked) || state.unlocked.length > MAX_TECHS) return false;
  const seenTech = new Set();
  for (const tid of state.unlocked) {
    if (typeof tid !== 'string' || !TECH_SET.has(tid) || seenTech.has(tid)) return false;
    seenTech.add(tid);
  }

  if (!exact(state.research, RESEARCH_KEYS)) return false;
  if (typeof state.research.tech !== 'string' || (state.research.tech !== '' && !TECH_SET.has(state.research.tech))) return false;
  if (!int(state.research.progress, 0, 100_000)) return false;

  if (!exact(state.stats, STAT_KEYS)) return false;
  if (!int(state.stats.produced, 0, MAX_ITEMS)) return false;
  if (!int(state.stats.science, 0, MAX_ITEMS)) return false;
  if (!int(state.stats.rockets, 0, MAX_ROCKETS)) return false;
  if (!int(state.stats.killed, 0, 10_000_000)) return false;
  if (!int(state.stats.built, 0, 10_000_000)) return false;
  if (!int(state.stats.peakPowerKw, 0, 100_000_000)) return false;
  if (!int(state.stats.peakSpm, 0, 1_000_000)) return false;

  if (!Array.isArray(state.entities) || state.entities.length > MAX_ENTITIES) return false;
  for (const e of state.entities) {
    if (!validEntity(e)) return false;
  }

  if (!Array.isArray(state.oreDeltas) || state.oreDeltas.length > MAX_DELTAS) return false;
  for (const d of state.oreDeltas) {
    if (!exact(d, ORE_DELTA_KEYS)) return false;
    if (!int(d.k, 0, TILE_COUNT - 1) || !int(d.a, 0, 5_000_000)) return false;
  }

  if (!Array.isArray(state.cleared) || state.cleared.length > MAX_DELTAS) return false;
  for (const c of state.cleared) {
    if (!int(c, 0, TILE_COUNT - 1)) return false;
  }

  if (!Array.isArray(state.paved) || state.paved.length > MAX_DELTAS) return false;
  for (const p of state.paved) {
    if (!int(p, 0, TILE_COUNT - 1)) return false;
  }

  if (!exact(state.records, RECORD_KEYS)) return false;
  if (!int(state.records.score, 0, MAX_SCORE)) return false;
  if (!int(state.records.items, 0, MAX_ITEMS)) return false;
  if (!int(state.records.techs, 0, MAX_TECHS)) return false;
  if (!int(state.records.rockets, 0, MAX_ROCKETS)) return false;

  return true;
}

export function canReplace(previous, next) {
  if (!validState(next)) return false;
  if (!previous) return true;
  return (previous.version || 1) <= next.version;
}

export function computeMasteryScore(state) {
  const st = state?.stats || {};
  const techs = Array.isArray(state?.unlocked) ? state.unlocked.length : 0;
  const raw =
    (st.produced || 0) * 2 +
    (st.science || 0) * 35 +
    techs * 600 +
    (st.rockets || 0) * 30_000 +
    Math.floor((st.peakPowerKw || 0) / 2) +
    (st.killed || 0) * 40 +
    (st.built || 0) * 8;
  return Math.max(0, Math.min(MAX_SCORE, Math.floor(raw)));
}

export function recordsFromState(state) {
  if (!state || typeof state !== 'object') return { score: 0, items: 0, techs: 0, rockets: 0 };
  const rec = state.records || {};
  const st = state.stats || {};
  const techsNow = Array.isArray(state.unlocked) ? state.unlocked.length : 0;
  const scoreNow = computeMasteryScore(state);
  return {
    score: Math.min(MAX_SCORE, Math.max(int(rec.score, 0, MAX_SCORE) ? rec.score : 0, scoreNow)),
    items: Math.min(MAX_ITEMS, Math.max(int(rec.items, 0, MAX_ITEMS) ? rec.items : 0, int(st.produced, 0, MAX_ITEMS) ? st.produced : 0)),
    techs: Math.min(MAX_TECHS, Math.max(int(rec.techs, 0, MAX_TECHS) ? rec.techs : 0, techsNow)),
    rockets: Math.min(MAX_ROCKETS, Math.max(int(rec.rockets, 0, MAX_ROCKETS) ? rec.rockets : 0, int(st.rockets, 0, MAX_ROCKETS) ? st.rockets : 0)),
  };
}

export function mergeAllTime(existing = {}, incoming = {}) {
  const num = (v, max) => (int(v, 0, max) ? v : 0);
  return {
    score: Math.max(num(existing.score, MAX_SCORE), num(incoming.score, MAX_SCORE)),
    items: Math.max(num(existing.items, MAX_ITEMS), num(incoming.items, MAX_ITEMS)),
    techs: Math.max(num(existing.techs, MAX_TECHS), num(incoming.techs, MAX_TECHS)),
    rockets: Math.max(num(existing.rockets, MAX_ROCKETS), num(incoming.rockets, MAX_ROCKETS)),
  };
}

export function normalizeState(state) {
  if (!validState(state)) return emptyState();
  const rec = recordsFromState(state);
  return { ...state, records: rec };
}

export function mergeRecords(localState, cloudState) {
  const localOk = validState(localState);
  const cloudOk = validState(cloudState);
  if (!localOk && !cloudOk) return emptyState();
  if (!localOk) return normalizeState(cloudState);
  if (!cloudOk) return normalizeState(localState);
  const combined = mergeAllTime(recordsFromState(localState), recordsFromState(cloudState));
  const localWeight = localState.tick + localState.entities.length * 120 + localState.unlocked.length * 2000;
  const cloudWeight = cloudState.tick + cloudState.entities.length * 120 + cloudState.unlocked.length * 2000;
  const winner = cloudWeight >= localWeight ? cloudState : localState;
  return { ...winner, records: combined };
}
