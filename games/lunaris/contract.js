// One settlement per slot. Coordinates are world units, time is whole simulation seconds.
const legacyKinds = [
  'hub',
  'hab',
  'solar',
  'dome',
  'tank',
  'lab',
  'works',
  'mine',
  'arms',
  'turret',
  'tunnel',
  'rocket',
];
export const technologies = ['optics', 'drilling', 'cells', 'ballistics', 'burrowing', 'flight', 'fusion'];
export const cargo = ['alloy', 'ice', 'gas', 'crew', 'ammo', 'science'];
export const limits = { settlers: 600, relics: 99999, expeditions: 9999 };
const uint = (v, max = 99999) => Number.isSafeInteger(v) && v >= 0 && v <= max;
const coord = (v) => Number.isFinite(v) && Math.abs(v) <= 40;
const exact = (v, keys) =>
  !!v &&
  typeof v === 'object' &&
  !Array.isArray(v) &&
  Object.keys(v).length === keys.length &&
  keys.every((k) => Object.hasOwn(v, k));
const unique = (a, n, ok) => Array.isArray(a) && a.length <= n && new Set(a).size === a.length && a.every(ok);
const building = (b) =>
  exact(b, ['kind', 'x', 'y', 'broken', 'vein']) &&
  legacyKinds.includes(b.kind) &&
  coord(b.x) &&
  coord(b.y) &&
  typeof b.broken === 'boolean' &&
  (b.kind === 'mine' ? ['ore', 'ice', 'gas'].includes(b.vein) : b.vein === '');
function legacy(s) {
  return (
    exact(s, [
      'version',
      'time',
      'stock',
      'best',
      'buildings',
      'tech',
      'cargo',
      'rover',
      'seen',
      'taken',
      'site',
      'chapter',
      'finds',
      'started',
    ]) &&
    s.version === 1 &&
    typeof s.started === 'boolean' &&
    uint(s.time, 1e9) &&
    uint(s.chapter, 6) &&
    uint(s.site, 3) &&
    exact(s.stock, cargo) &&
    cargo.every((k) => uint(s.stock[k], k === 'crew' ? 604 : 99999)) &&
    s.stock.crew >= 4 &&
    exact(s.best, Object.keys(limits)) &&
    Object.entries(limits).every(([k, max]) => uint(s.best[k], max)) &&
    s.best.settlers >= s.stock.crew - 4 &&
    Array.isArray(s.buildings) &&
    s.buildings.length > 0 &&
    s.buildings.length <= 96 &&
    s.buildings.every(building) &&
    s.buildings.every((b, i) =>
      i ? b.kind !== 'hub' : b.kind === 'hub' && !b.broken && b.x === 0 && b.y === 0,
    ) &&
    new Set(s.buildings.map((b) => b.x + ',' + b.y)).size === s.buildings.length &&
    unique(s.tech, technologies.length, (k) => technologies.includes(k)) &&
    Array.isArray(s.cargo) &&
    s.cargo.length === 3 &&
    s.cargo.every((k) => cargo.includes(k)) &&
    exact(s.rover, ['x', 'y', 'heading', 'driving']) &&
    coord(s.rover.x) &&
    coord(s.rover.y) &&
    uint(s.rover.heading, 15) &&
    typeof s.rover.driving === 'boolean' &&
    (!s.site || s.rover.driving) &&
    unique(s.seen, 138, (i) => uint(i, s.site ? 137 : 119)) &&
    unique(s.taken, 138, (i) => s.seen.includes(i)) &&
    unique(s.finds, 5, (k) => ['ice', 'gas', 'ore', 'relic', 'sample'].includes(k))
  );
}
// Frontier data is deterministic from a seed. Persist choices and discoveries, never generated terrain.
const frontierSectors = {
  city: 'apartment villa hospital school university cafe mall theatre park forest lake rail',
  industry: 'splitter smelter foundry refinery robotics belt crawler drone',
  safety: 'battery shelter repair satellite',
  space: 'yard elevator observatory arcology',
};
const frontierKinds = [
  ...legacyKinds,
  'outpost',
  ...Object.values(frontierSectors).flatMap((v) => v.split(' ')),
];
export const sectors = {
  ...frontierSectors,
  energy: 'condenser heliostat flywheel geothermal stellarator',
  culture: 'terrace lodge reef stadium gallery',
  fabrication: 'recycler silica cryo printer crucible',
  astronomy: 'seismic uplink lance collider beacon',
};
export const kinds = [...legacyKinds, 'outpost', ...Object.values(sectors).flatMap((v) => v.split(' '))];
export const districtTech = [
  'mirrors',
  'kinetics',
  'thermal',
  'confinement',
  'prefab',
  'aquatics',
  'sport',
  'curation',
  'crystals',
  'cooling',
  'additive',
  'plasma',
  'radio',
  'tracking',
  'particles',
  'transmission',
];
export const signalDurations = [20, 30, 40, 50, 65, 90];
const allTech = [...technologies, ...districtTech];
export const commodities = [
  'credits',
  'oxygen',
  'hydrogen',
  'regolith',
  'silicon',
  'chips',
  'helium',
  'fuel',
  'rare',
  'robots',
  'parts',
];
export const specialties = ['Scientist', 'Engineer', 'Pilot', 'Geologist', 'Medic'];
export const rigParts = ['Engine', 'Suspension', 'Battery', 'Cargo', 'Radar', 'Drill'];
export const programs = [
  'Survey',
  'Energy',
  'Extraction',
  'Metallurgy',
  'Agriculture',
  'Medicine',
  'Education',
  'Industry',
  'Transport',
  'Astronautics',
];
export const badlands = ['radiation', 'quake', 'leak', 'fire', 'night', 'delay', 'damage'];
export const worldLimit = 160;
const list = (v, len, check) => Array.isArray(v) && v.length === len && v.every(check);
const pos = (v) => Number.isFinite(v) && Math.abs(v) <= worldLimit;
function frontier(x, crew, current) {
  const allowed = current ? kinds : frontierKinds;
  return (
    exact(x, [
      'seed',
      'mode',
      'goods',
      'ranks',
      'rig',
      'vehicle',
      'vehicles',
      'battery',
      'haul',
      'walking',
      'parked',
      'fog',
      'training',
      'jobs',
      'power',
      'hazard',
      'until',
      'arrival',
      'policy',
      'path',
      'alien',
      'contract',
      'target',
      'done',
      'slots',
      'recruits',
      'ship',
      'worlds',
      'rivals',
      'badges',
      'visits',
      'rescue',
      'disabled',
      'tour',
      'races',
      'colonies',
      'trades',
      'incidents',
      'pauseLines',
      'independent',
      'distance',
      'charge',
      'museums',
      ...(current ? ['sky'] : []),
    ]) &&
    (!current ||
      (exact(x.sky, ['completed', 'remaining']) &&
        uint(x.sky.completed) &&
        uint(x.sky.remaining, signalDurations[x.sky.completed] ?? 60) &&
        (!x.sky.remaining || x.sky.completed < 99999))) &&
    uint(x.seed, 4294967295) &&
    ['survival', 'hardcore', 'creative'].includes(x.mode) &&
    exact(x.goods, commodities) &&
    commodities.every((k) => uint(x.goods[k])) &&
    list(x.ranks, programs.length, (v) => uint(v, 10)) &&
    list(x.rig, rigParts.length, (v) => uint(v, 4)) &&
    unique(x.vehicles, 5, (i) => uint(i, 4)) &&
    x.vehicles.includes(0) &&
    x.vehicles.includes(x.vehicle) &&
    uint(x.battery) &&
    uint(x.haul) &&
    typeof x.walking === 'boolean' &&
    exact(x.parked, ['x', 'y', 'heading']) &&
    pos(x.parked.x) &&
    pos(x.parked.y) &&
    uint(x.parked.heading, 15) &&
    unique(x.fog, 1600, (i) => uint(i, 1599)) &&
    ['jobs', 'training'].every(
      (k) => Array.isArray(x[k]) && x[k].length <= crew && x[k].every((v) => uint(v, 4)),
    ) &&
    uint(x.power) &&
    ['', ...badlands].includes(x.hazard) &&
    uint(x.until, 1e9 + 500) &&
    uint(x.arrival, 1e9 + 500) &&
    uint(x.policy, 3) &&
    uint(x.path, 4) &&
    unique(x.alien, 6, (i) => uint(i, 5)) &&
    uint(x.contract, 6) &&
    uint(x.target) &&
    uint(x.done) &&
    uint(x.slots, 3) &&
    uint(x.recruits, 5) &&
    exact(x.ship, ['hull', 'drive', 'module', 'captain', 'built', 'propellant']) &&
    ['hull', 'drive', 'module'].every((k) => uint(x.ship[k], 2)) &&
    uint(x.ship.captain, crew - 1) &&
    typeof x.ship.built === 'boolean' &&
    uint(x.ship.propellant, 100) &&
    list(
      x.worlds,
      5,
      (w) =>
        exact(w, ['pop', 'industry', 'homes', 'fleet', 'lab']) &&
        uint(w.pop, 100) &&
        ['industry', 'homes', 'fleet', 'lab'].every((k) => uint(w[k], 10)),
    ) &&
    list(x.rivals, 2, (v) => uint(v)) &&
    unique(x.badges, 32, (v) => uint(v, 31)) &&
    unique(x.visits, allowed.length, (v) => allowed.includes(v)) &&
    ['rescue', 'tour', 'races', 'colonies', 'trades', 'incidents', 'charge'].every((k) => uint(x[k])) &&
    ['disabled', 'independent'].every((k) => typeof x[k] === 'boolean') &&
    unique(x.pauseLines, 5, (i) => uint(i, 4)) &&
    Number.isFinite(x.distance) &&
    x.distance >= 0 &&
    x.distance <= 1e9 &&
    unique(x.museums, 12, (i) => uint(i, 11))
  );
}
// Only the reservation and remaining simulation time persist. Routes, text,
// prices, rewards and generated objects are reconstructed from the colony.
export const workGroups = {
  build: 'site',
  repair: 'module',
  scrap: 'module',
  refit: 'module',
  learn: 'lab',
  rank: 'lab',
  decode: 'lab',
  survey: 'lab',
  extract: 'field',
  core: 'field',
  home: 'field',
  flight: 'field',
  fly: 'field',
  travel: 'field',
  cave: 'field',
  rig: 'garage',
  rigSelect: 'garage',
  train: 'crew',
  hire: 'crew',
  assemble: 'yard',
  refuel: 'yard',
  project: 'yard',
  solar: 'factory',
  order: 'cargo',
  slots: 'cargo',
  fulfil: 'cargo',
  scan: 'sensor',
  respond: 'safety',
};
export const siteLimit = 3;
function validWork(s) {
  if (!Array.isArray(s.work) || s.work.length > 15) return false;
  const single = new Set(),
    modules = new Set(),
    sites = [];
  for (const j of s.work) {
    if (
      !exact(j, ['op', 'key', 'total', 'left']) ||
      typeof j.op !== 'string' ||
      !Object.hasOwn(workGroups, j.op) ||
      !uint(j.total, 120) ||
      !Number.isFinite(j.left) ||
      j.left <= 0 ||
      j.left > j.total
    )
      return false;
    const k = j.key,
      group = workGroups[j.op];
    if (group === 'site') {
      if (
        !exact(k, ['kind', 'x', 'y', 'vein', 'rotation', 'kit']) ||
        !kinds.includes(k.kind) ||
        k.kind === 'hub' ||
        !pos(k.x) ||
        !pos(k.y) ||
        !uint(k.rotation, k.kind === 'outpost' ? 0 : 3) ||
        typeof k.kit !== 'boolean' ||
        (k.kit && k.kind !== 'solar') ||
        (k.kind === 'mine'
          ? !['ore', 'ice', 'gas', 'silicon', 'rare', 'helium', 'regolith'].includes(k.vein)
          : k.vein !== '') ||
        [...s.buildings, ...sites].some((b) => Math.hypot(k.x - b.x, k.y - b.y) < 4.15)
      )
        return false;
      sites.push(k);
      if (sites.length > siteLimit || sites.length + s.buildings.length > 512) return false;
      continue;
    }
    if (group === 'module') {
      const i = j.op === 'refit' ? k?.index : k;
      if (
        !uint(i, s.buildings.length - 1) ||
        modules.has(i) ||
        modules.size >= 3 ||
        (j.op === 'refit' ? !exact(k, ['index', 'fit']) || ![-2, -1, 1, 2].includes(k.fit) : i === 0)
      )
        return false;
      modules.add(i);
      continue;
    }
    if (single.has(group)) return false;
    single.add(group);
    switch (j.op) {
      case 'fulfil':
        if (!uint(k, 5) || s.x.contract !== k + 1) return false;
        break;
      case 'respond':
        if (!badlands.includes(k)) return false;
        break;
      case 'scan':
        if (!exact(k, ['x', 'y', 'site']) || !pos(k.x) || !pos(k.y) || k.site !== s.site || !s.rover.driving)
          return false;
        break;
      case 'learn':
        if (!allTech.includes(k) || s.tech.includes(k)) return false;
        break;
      case 'rank':
        if (!uint(k, 9) || s.x.ranks[k] >= 10) return false;
        break;
      case 'decode':
        if (!uint(k, 5) || s.x.alien.includes(k)) return false;
        break;
      case 'extract':
        if (!s.rover.driving || !uint(k, 1023) || !s.seen.includes(k) || s.taken.includes(k)) return false;
        break;
      case 'core':
        if (!s.x.walking || !uint(k, 730) || k < 704 || s.site || s.taken.includes(k)) return false;
        break;
      case 'home':
        if (!s.rover.driving || k !== 0) return false;
        break;
      case 'flight':
      case 'fly':
        if (s.site || !k || !uint(k, j.op === 'flight' ? 3 : 5)) return false;
        break;
      case 'travel':
        if (
          s.site ||
          !uint(k, s.buildings.length - 1) ||
          !['hub', 'rail', 'tunnel', 'outpost'].includes(s.buildings[k].kind)
        )
          return false;
        break;
      case 'cave':
        if (s.site || k !== 0) return false;
        break;
      case 'rig':
        if (!uint(k, 5) || s.x.rig[k] >= 4) return false;
        break;
      case 'rigSelect':
        if (!uint(k, 4)) return false;
        break;
      case 'train':
        if (!uint(k, s.stock.crew - 1) || s.x.training[k] >= 4) return false;
        break;
      case 'hire':
        if (!uint(k, 4)) return false;
        break;
      case 'order':
        if (!uint(k, 7)) return false;
        break;
      case 'slots':
        if (k !== 0 || s.x.slots >= 3) return false;
        break;
      case 'project':
        if (!['settle', 'industry', 'lab', 'homes', 'fleet'].includes(k) || !s.site || s.site > 5)
          return false;
        break;
      case 'refuel':
      case 'assemble':
      case 'solar':
      case 'survey':
        if (k !== 0) return false;
        break;
      default:
        return false;
    }
  }
  return (
    (!single.has('garage') || (!s.rover.driving && !single.has('field'))) &&
    !s.work.some(
      (j) =>
        (j.op === 'travel' && modules.has(j.key)) ||
        (j.op === 'project' && s.work.some((other) => other.op === 'home')) ||
        (j.op === 'scan' && s.work.some((other) => ['fly', 'cave', 'flight', 'travel'].includes(other.op))),
    )
  );
}
export function validState(s) {
  if (s?.version === 1) return legacy(s);
  const current = s?.version === 4 || s?.version === 5;
  const tech = current ? allTech : technologies;
  const allowed = current ? kinds : frontierKinds;
  return (
    (s?.version === 2 || s?.version === 3 || current) &&
    exact(s, [
      'version',
      'time',
      'stock',
      'best',
      'buildings',
      'tech',
      'cargo',
      'rover',
      'seen',
      'taken',
      'site',
      'chapter',
      'finds',
      'started',
      'x',
      ...(s.version === 5 ? ['work'] : []),
    ]) &&
    typeof s.started === 'boolean' &&
    uint(s.time, 1e9) &&
    uint(s.chapter, 6) &&
    uint(s.site, 6) &&
    exact(s.stock, cargo) &&
    cargo.every((k) => uint(s.stock[k], k === 'crew' ? 604 : 99999)) &&
    s.stock.crew >= 4 &&
    exact(s.best, Object.keys(limits)) &&
    Object.entries(limits).every(([k, max]) => uint(s.best[k], max)) &&
    frontier(s.x, s.stock.crew, current) &&
    (s.x.mode === 'creative' || s.best.settlers >= s.stock.crew - 4) &&
    Array.isArray(s.buildings) &&
    s.buildings.length > 0 &&
    s.buildings.length <= 512 &&
    s.buildings.every(
      (b, i) =>
        (s.version >= 3
          ? (exact(b, ['kind', 'x', 'y', 'broken', 'vein', 'rotation']) ||
              (current &&
                exact(b, ['kind', 'x', 'y', 'broken', 'vein', 'rotation', 'fit']) &&
                [-2, -1, 1, 2].includes(b.fit))) &&
            uint(b.rotation, b.kind === 'hub' || b.kind === 'outpost' ? 0 : 3)
          : exact(b, ['kind', 'x', 'y', 'broken', 'vein'])) &&
        allowed.includes(b.kind) &&
        pos(b.x) &&
        pos(b.y) &&
        typeof b.broken === 'boolean' &&
        (b.kind === 'mine'
          ? ['ore', 'ice', 'gas', 'silicon', 'rare', 'helium', 'regolith'].includes(b.vein)
          : b.vein === '') &&
        (i ? b.kind !== 'hub' : b.kind === 'hub' && !b.broken && b.x === 0 && b.y === 0),
    ) &&
    new Set(s.buildings.map((b) => b.x + ',' + b.y)).size === s.buildings.length &&
    unique(s.tech, tech.length, (k) => tech.includes(k)) &&
    list(s.cargo, 3 + s.x.slots, (k) => cargo.includes(k)) &&
    exact(s.rover, ['x', 'y', 'heading', 'driving']) &&
    pos(s.rover.x) &&
    pos(s.rover.y) &&
    uint(s.rover.heading, 15) &&
    typeof s.rover.driving === 'boolean' &&
    (!(s.site || s.x.walking) || s.rover.driving) &&
    unique(s.seen, 1024, (i) => uint(i, 1023) && (s.site || i < 120 || i >= 138)) &&
    unique(s.taken, 1024, (i) => s.seen.includes(i)) &&
    unique(s.finds, 5, (k) => ['ice', 'gas', 'ore', 'relic', 'sample'].includes(k)) &&
    (s.version !== 5 || validWork(s))
  );
}
export const canReplace = (previous, next) => !previous || next.version >= previous.version;

export const recordsFromState = (s) => ({ ...s.best });
export function mergeAllTime(a = {}, b = {}) {
  return Object.fromEntries(
    Object.entries(limits).map(([k, max]) => [
      k,
      Math.max(...[a, b].map((v) => (uint(v?.[k], max) ? v[k] : 0))),
    ]),
  );
}
export const mergeRecords = (chosen, other) => ({ ...chosen, best: mergeAllTime(chosen.best, other?.best) });
