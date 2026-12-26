import { discoveries } from './districts.js';
import { fieldRequirement, production, deliver, observe, surveyed } from './development.js';
import {
  frontier,
  obstacles,
  add,
  addCrew,
  service,
  creative,
  canPay,
  pay,
  engCost,
  mood,
  workforce,
  manufacture,
  frontierTick,
  clue,
  maxBattery,
  hold,
  embark,
  note,
} from './frontier.js';
import { expansions, extraCosts, vehicles, goodsNames } from './catalogue.js';
import { terrain, rough, random, radius, reveal } from './terrain.js';
export { random } from './terrain.js';
import { limits, siteLimit, workGroups } from './contract.js';
export const blueprints = {
  hub: [
    'Command hub',
    0,
    0,
    0,
    'Coordinates construction. Recovers 1 alloy every 10 seconds, even without power.',
  ],
  solar: [
    'Solar array',
    24,
    0,
    -14,
    'Produces 14 power by day and 10 at night. Photovoltaics raises this to 21 and 15.',
  ],
  lab: [
    'Science lab',
    36,
    0,
    4,
    'Produces science and unlocks research. Train scientists to improve lab output.',
  ],
  works: [
    'Engineering bay',
    42,
    0,
    4,
    'Fabricates 4 alloy every 10 seconds. Enables underground construction.',
  ],
  hab: ['Habitat', 32, 0, 2, 'Adds 6 beds. Bring new settlers on the next Earth flight.'],
  dome: ['Biodome', 38, 0, 3, 'Recycles 1 ice every 20 seconds and feeds 8 more people.'],
  tank: ['Gas depot', 26, 0, 1, 'Condenses 1 gas every 20 seconds.'],
  mine: [
    'Extractor',
    30,
    0,
    3,
    'Build on a surveyed vein to gather 4 of its resource every 10 seconds.',
    'drilling',
  ],
  arms: [
    'Weapons plant',
    40,
    4,
    4,
    'Makes one interceptor from 2 alloy every 20 seconds. Stores up to 12.',
    'ballistics',
  ],
  turret: [
    'Meteor defence',
    32,
    2,
    3,
    'Stops two meteors per shower anywhere on the Moon. Each shot needs one interceptor and grid power.',
    'ballistics',
  ],
  tunnel: [
    'Tunnel shaft',
    28,
    3,
    1,
    'Links to the hub underground. Shelters buildings within 6 m and extends build range to 14 m.',
    'burrowing',
  ],
  rocket: [
    'Launch pad',
    84,
    16,
    6,
    'Launch your buggy to three nearby asteroids. Each flight costs 8 gas.',
    'flight',
  ],
  ...expansions,
};
export const upgrades = {
  optics: ['Long-range radar', 12, 'Double the scan radius and increase automatic detection range.'],
  cells: ['Photovoltaics', 18, 'Solar output rises to 21 by day and 15 at night.'],
  drilling: ['Deep drilling', 24, 'Place extractors on surveyed ice, alloy and gas deposits.'],
  ballistics: ['Ballistics', 36, 'Unlock the weapons plant and meteor defence battery.'],
  burrowing: [
    'Subsurface routes',
    50,
    'Extend your reach, shelter buildings and fast-travel between shafts.',
    'drilling',
  ],
  flight: [
    'Orbital flight',
    96,
    'Build a launch pad and retrieve samples from near-Earth asteroids.',
    'burrowing',
  ],
  ...discoveries,
  fusion: ['Fusion power', 160, 'Convert 1 gas every 20 seconds into 50 extra grid power.', 'flight'],
};
export const resources = {
  alloy: 'Alloy',
  ice: 'Ice',
  gas: 'Gas',
  power: 'Power',
  science: 'Science',
  crew: 'Crew',
  ammo: 'Interceptors',
};
export const crates = { alloy: 28, ice: 24, gas: 14, crew: 2, ammo: 3, science: 12 };
export const destinations = [
  'Mare Serenitatis',
  'Vesta Ridge',
  'Ceres Shelf',
  'Eros Hollow',
  'Mars',
  'Lunar orbit',
  'Lava tube',
];
export const DROP = 120,
  STORM = 180,
  DAY = 240;
export const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const clamp = (n, max, min = 0) => Math.max(min, Math.min(max, n));
const building = (kind, x, y, vein = '', rotation = 0) => ({ kind, x, y, vein, broken: false, rotation });
export function initial(mode = 'survival', seed = Math.floor(Math.random() * 4294967296)) {
  const s = {
    version: 5,
    work: [],
    x: frontier(seed, mode),
    time: 0,
    started: false,
    chapter: 0,
    site: 0,
    stock: { alloy: 100, ice: 48, gas: 16, science: 0, ammo: 1, crew: 4 },
    best: { settlers: 0, relics: 0, expeditions: 0 },
    buildings: [
      building('hub', 0, 0),
      building('solar', -6.55, 0.35),
      building('tank', -3.65, -5.45),
      building('dome', 4.2, -4.1),
      building('hab', 4.9, 3.55),
    ],
    tech: [],
    cargo: ['alloy', 'ice', 'crew'],
    rover: { x: -3.75, y: 4.95, heading: 2, driving: false },
    seen: [],
    taken: [],
    finds: [],
  };
  reveal(s, s.buildings[0], 36);
  // Each landing gets a small regional material cache, while the tutorial sites stay fixed.
  if (mode !== 'creative') add(s, ['regolith', 'silicon', 'helium', 'rare'][seed % 4], 3);

  if (creative(s)) {
    s.tech = Object.keys(upgrades);
    Object.assign(s.stock, { alloy: 99999, ice: 99999, gas: 99999, science: 99999 });
  }
  if (mode === 'hardcore') {
    s.stock.alloy = 80;
    s.stock.ice = 28;
  }
  return s;
}
function deposits(site) {
  const rng = random(456 + site),
    r = site ? 16 : 38;
  const out = site
    ? []
    : [
        { x: -10, y: 6, kind: 'ice' },
        { x: 1, y: 10, kind: 'gas' },
        { x: 10, y: -2, kind: 'ore' },
        { x: 9, y: 9, kind: 'relic' },
        { x: -9, y: -8, kind: 'relic' },
      ];
  const pool = site
    ? ['relic', 'ore', 'gas', 'ice', ['', 'ore', 'ice', 'gas', 'rare', 'silicon', 'rare'][site]]
    : ['ore', 'ice', 'gas', 'ore', 'relic'];
  while (out.length < (site ? 18 : 120)) {
    const p = { x: (rng() * 2 - 1) * r, y: (rng() * 2 - 1) * r, kind: pool[out.length % pool.length] };
    if (Math.hypot(p.x, p.y) > (site ? 4 : 11) && out.every((q) => dist(p, q) > 3.5)) out.push(p);
  }
  return out.map((p, i) => ({ ...p, id: i + (site ? 120 : 0) }));
}
export const fields = destinations.map((_, i) => deposits(i));
export function field(s, site = s.site) {
  if (site === 6) return terrain(s.x.seed).caves;
  if (site) return fields[site];
  const t = terrain(s.x.seed);
  if (!t.all) {
    t.all = [...fields[0], ...t.deposits];
    const rng = random(s.x.seed);
    for (let i = 0; i < 10; i++) {
      const angle = rng() * Math.PI * 2,
        d = 23 + rng() * 14;
      const v = {
        x: Math.cos(angle) * d,
        y: Math.sin(angle) * d,
        id: 680 + i,
        kind: ['silicon', 'regolith', 'ore', 'gas', 'ice'][i % 5],
      };
      if (!t.all.some((p) => dist(p, v) < 3.5)) t.all.push(v);
    }
  }
  return t.all;
}
export const has = (s, k) => s.tech.includes(k);
export const count = (s, k) => s.buildings.filter((b) => b.kind === k && !b.broken).length;
export function grid(s) {
  const n = Object.fromEntries(Object.keys(blueprints).map((k) => [k, 0]));
  for (const b of s.buildings) if (!b.broken) n[b.kind]++;
  const x = s.x,
    t = x.ranks,
    staff = workforce(s);
  const perks = archive(s);
  const bonus = production(s, n, perks.length);
  const dark = !creative(s) && s.time % DAY >= DAY / 2;
  const dayOutput = (has(s, 'cells') ? 21 : 14) + (perks.includes(0) ? 2 : 0) + 2 * t[1];
  const nightOutput = Math.floor((dayOutput * 5) / 7);
  const solar = x.hazard === 'night' ? 0 : dark ? nightOutput : dayOutput;
  const ice =
    bonus.ice +
    n.dome * (perks.includes(3) ? 2 : 1) +
    n.forest * 8 +
    n.lake * 5 +
    n.arcology * 34 -
    Math.ceil(s.stock.crew / 6);
  const supply =
    6 +
    bonus.power +
    n.solar * solar +
    ((s.stock.gas || x.goods.fuel) && has(s, 'fusion') ? 50 : 0) +
    n.arcology * 160 +
    (x.alien.includes(2) ? 15 : 0);
  const load = Object.entries(n).reduce((v, [k, q]) => v + q * Math.max(0, blueprints[k][3]), 0);
  const beds =
    4 + bonus.beds + n.hab * 6 + n.apartment * 32 + n.villa * 12 + n.arcology * 200 + n.outpost * 8;
  const food =
    4 + bonus.food + n.dome * (8 + 6 * t[4]) + n.cafe * 24 + n.forest * 48 + n.arcology * 200 + n.outpost * 8;
  const capacity = Math.min(beds, food, 604);
  const power = creative(s)
    ? Math.max(0, supply - load)
    : supply - load + Math.min(x.power, bonus.storage, Math.max(0, load - supply));
  const online =
    creative(s) ||
    !!(
      power >= 0 &&
      s.stock.ice &&
      s.stock.crew <= capacity &&
      (x.hazard !== 'radiation' || n.hospital || n.shelter)
    );
  const morale = Math.min(100, bonus.morale + mood(s, n, beds, food, online, staff));
  const lab =
    2 +
    Math.min(4, Math.ceil(staff[0] / (2 * Math.max(1, n.lab)))) +
    (perks.includes(2) ? 1 : 0) +
    t[6] * (n.university ? 2 : 1) +
    (morale >= 80 ? 2 : 0);
  const sheltered = (b) =>
    (['arms', 'turret', 'shelter', 'lance'].includes(b.kind) && b.fit < 0) ||
    b.kind === 'tunnel' ||
    s.buildings.some(
      (t) =>
        !t.broken &&
        ((t.kind === 'tunnel' && dist(t, b) <= 6) ||
          (t.kind === 'shelter' && dist(t, b) <= 10) ||
          (['arms', 'turret', 'shelter', 'lance'].includes(t.kind) && t.fit === -2 && dist(t, b) <= 6)),
    );
  return {
    n,
    morale,
    staff,
    power,
    lab,
    ice,
    supply,
    load,
    solar,
    nightBalance: supply - load + (nightOutput - solar) * n.solar,
    beds,
    food,
    capacity,
    online,
    sheltered,
    bonus,
    storage: bonus.storage,
    lasers: power >= 0 ? n.lance : 0,
    shots: power >= 0 ? Math.min(n.turret * 2, s.stock.ammo) : 0,
    protected: power >= 0 && n.turret > 0 && s.stock.ammo > 0,
  };
}
export function reason(s, kind) {
  const [, alloy, gas, , , need] = blueprints[kind];
  if (need && !has(s, need)) return 'Research ' + upgrades[need][0];
  if (extraCosts[kind] && !canPay(s, extraCosts[kind]))
    return (
      'Need ' +
      Object.entries(extraCosts[kind])
        .map(([k, v]) => v + ' ' + k)
        .join(' ')
    );
  const sites = s.work.filter((j) => j.op === 'build').length;
  if (sites >= siteLimit) return 'All construction crews busy';
  if (s.buildings.length + sites >= 512) return 'Structure limit reached';
  if (creative(s) || (kind === 'solar' && s.x.recruits)) return '';
  if (alloy > s.stock.alloy) return 'Need ' + (alloy - s.stock.alloy) + ' more alloy';
  if (gas > s.stock.gas) return 'Need ' + (gas - s.stock.gas) + ' more gas';
  return '';
}
export const moduleSpacing = 6;
export const reach = (b) => (b.kind === 'tunnel' ? 14 : 8);
const utilities = new Set([
  'solar',
  'heliostat',
  'flywheel',
  'geothermal',
  'stellarator',
  'condenser',
  'battery',
  'tank',
  'mine',
  'satellite',
  'belt',
  'crawler',
  'drone',
]);
const underground = (k) => k === 'tunnel' || k === 'rail';

// A preview and the finished structure use the same route. Earlier buildings are
// the only possible anchors, so adding a neighbour never reroutes the whole town.
export function connection(base, point, kind, end = base.length) {
  let parent = null,
    distance = Infinity,
    aligned = false;
  for (let i = 0; i < end; i++) {
    const b = base[i];
    if (b.broken || Math.abs(b.x - point.x) > reach(b)) continue;
    const d = dist(b, point);
    if (d > reach(b)) continue;
    // Prefer a matching snap socket, even when a module off to the side is a bit closer.
    const dx = Math.abs(b.x - point.x),
      dy = Math.abs(b.y - point.y);
    const socket =
      (Math.abs(d - moduleSpacing) < 1e-6 || Math.abs(d - moduleSpacing * 2) < 1e-6) &&
      (Math.min(dx, dy) < 1e-6 || Math.abs(dx - dy) < 1e-6);
    if ((socket && !aligned) || (socket === aligned && d < distance)) {
      parent = b;
      distance = d;
      aligned = socket;
    }
  }
  if (!parent) return null;
  const type =
    underground(parent.kind) || underground(kind)
      ? 'tunnel'
      : utilities.has(parent.kind) || utilities.has(kind)
        ? 'power'
        : 'corridor';
  return { parent, distance, type };
}
export function placement(s, k, p) {
  if (!p || s.site || s.rover.driving || Math.max(Math.abs(p.x), Math.abs(p.y)) > radius(0))
    return 'Choose a site within the sector';
  if (
    s.work.some((j) => j.op === 'build' && dist(p, j.key) < 4.15) ||
    s.buildings.some((b) => dist(p, b) < (b.kind === 'hub' ? 4.85 : 4.15)) ||
    dist(p, s.rover) < 3
  )
    return 'Site occupied';
  if (!connection(s.buildings, p, k)) return 'Beyond reach · 8 m from a module or 14 m from a shaft';
  if (k === 'mine' && !vein(s, p)) return 'Select a surveyed vein';
  if (k !== 'mine' && field(s, 0).some((v) => dist(p, v) < 2.2)) return 'Mineral seam · keep clear';
  return reason(s, k);
}
export const vein = (s, p) =>
  field(s, 0).find(
    (v) =>
      dist(p, v) < 1.7 &&
      s.seen.includes(v.id) &&
      ['ice', 'ore', 'gas', 'rare', 'silicon', 'helium', 'regolith'].includes(v.kind),
  );
export const materialCost = (k) => ({ alloy: blueprints[k][1], gas: blueprints[k][2], ...extraCosts[k] });
export function build(s, k, p, rotation = 0, reserve) {
  if (!Number.isInteger(rotation) || rotation < 0 || rotation > 3) return false;
  if (k === 'hub' || k === 'outpost' || placement(s, k, p)) return false;
  const kit = k === 'solar' && !!s.x.recruits;
  if (kit) s.x.recruits--;
  else if (!pay(s, materialCost(k))) return false;
  const site = { kind: k, x: p.x, y: p.y, vein: k === 'mine' ? vein(s, p).kind : '', rotation, kit };
  if (reserve) reserve(site);
  else commission(s, site);
  return true;
}
export function commission(s, site) {
  reveal({ ...s, site: 0 }, site, 15);
  s.buildings.push(building(site.kind, site.x, site.y, site.vein, site.rotation));
  if (site.kind === 'outpost') s.x.colonies = clamp(s.x.colonies + 1, 99999);
}
export function requirement(s, k) {
  const [, cost, , need] = upgrades[k];
  if (has(s, k)) return 'Researched';
  const busy = s.work.find((j) => workGroups[j.op] === 'lab');
  if (busy)
    return (
      (busy.key === k ? 'Research in progress' : 'Research team busy') + ' · ' + Math.ceil(busy.left) + 's'
    );
  if (!count(s, 'lab')) return 'Build a science lab';
  if (!grid(s).online) return 'Restore life support and power';
  if (need && !has(s, need)) return 'Needs ' + upgrades[need][0];
  const fieldGate = fieldRequirement(s, k);
  if (fieldGate) return fieldGate;
  if (k === 'burrowing' && !count(s, 'works')) return 'Build an engineering bay';
  if (k === 'flight' && !creative(s) && !s.x.path && !s.finds.includes('sample'))
    return 'Recover lunar artefacts · ' + lunarCount(s, 'relic') + ' / 3';
  if (k === 'fusion' && !s.best.expeditions) return 'Return an asteroid sample';
  if (s.stock.science < cost) return 'Need ' + (cost - s.stock.science) + ' more science';
  return '';
}
export function research(s, k, reserve) {
  if (requirement(s, k)) return false;
  s.stock.science -= upgrades[k][1];
  if (reserve) reserve(k);
  else s.tech.push(k);
  return true;
}
export function manage(s, b, repair) {
  if (!s.buildings.includes(b) || b.kind === 'hub') return false;
  if (repair) {
    if (!b.broken || s.stock.alloy < engCost(s)) return false;
    s.stock.alloy -= engCost(s);
    b.broken = false;
  } else {
    s.buildings.splice(s.buildings.indexOf(b), 1);
    add(s, 'alloy', Math.floor(blueprints[b.kind][1] * 0.6));
  }
  return true;
}
export function scanRange(s, manual = true) {
  return (
    (manual ? 6 * Math.min(4, count(s, 'uplink')) : 0) +
    (manual ? (has(s, 'optics') ? 22 : 11) : has(s, 'optics') ? 6 : 3) +
    (s.x.rig[4] * 6 + s.x.ranks[0] * 2 + (s.x.vehicle === 4 ? 22 : 0)) * (manual ? 1 : 0.5)
  );
}
export function scan(s, manual) {
  const r = scanRange(s, manual);
  reveal(s, s.rover, Math.max(12, r));
  const newSites = field(s).filter(
    (v) => Math.abs(v.x - s.rover.x) <= r && dist(v, s.rover) <= r && !s.seen.includes(v.id),
  );
  s.seen.push(...newSites.map((v) => v.id));
  return newSites.length;
}
// The catalogue is derived from excavated lunar sites. A save merge never grants a perk.
export const relics = [
  ['Sun prism', 'The crystal bends light around a shadow. Solar arrays gain 2 power.'],
  ['Star loom', 'The filament weaves regolith into metal. Engineering bays produce 2 extra alloy.'],
  ['Memory core', 'A fragment of an alien atlas. Each lab produces 1 additional science.'],
  ['Cold seed', 'A dormant spore grows in the ice. Biodomes recover 1 more ice.'],
];
export const artefact = (v) => v.id % relics.length;
export function archive(s) {
  return [
    ...new Set(
      field(s, 0)
        .filter((v) => v.kind === 'relic' && s.taken.includes(v.id))
        .map(artefact),
    ),
  ];
}
// Survey and recovery goals use this colony's field log, never account bests.
export function lunarCount(s, kind) {
  const taken = new Set(s.taken);
  return field(s, 0).filter((v) => v.kind === kind && taken.has(v.id)).length;
}
export const mappedCore = (s) => surveyed(s) > 0;
export const reward = {
  ore: ['alloy', 32],
  ice: ['ice', 24],
  gas: ['gas', 14],
  relic: ['science', 24],
  helium: ['helium', 8],
  rare: ['rare', 8],
  silicon: ['silicon', 12],
  regolith: ['regolith', 28],
  wreck: ['parts', 4],
  station: ['chips', 6],
  vault: ['science', 45],
  gate: ['science', 60],
  lake: ['ice', 60],
  tube: ['science', 10],
};
export function collectible(s, requested = null) {
  const x = s.x;
  if (x.vehicle === 4 && !x.walking) return null;
  const v = field(s).find(
    (v) =>
      (!requested || v === requested) &&
      Math.abs(v.x - s.rover.x) < 1.65 &&
      dist(v, s.rover) < 1.65 &&
      s.seen.includes(v.id) &&
      !s.taken.includes(v.id),
  );
  if (!v || (v.kind === 'vault' && x.path < 2) || (v.kind === 'gate' && x.path < 3)) return null;
  const special = ['wreck', 'station', 'gate', 'vault', 'tube'].includes(v.kind);
  if (!special && x.haul >= hold(s) && !creative(s)) return null;
  return v;
}
export function collect(s, requested = null) {
  const v = collectible(s, requested);
  if (!v) return null;
  const x = s.x;
  const special = ['wreck', 'station', 'gate', 'vault', 'tube'].includes(v.kind);
  if (!special) x.haul = clamp(x.haul + 1, 99999);
  s.taken.push(v.id);
  if (['ice', 'gas', 'ore', 'relic'].includes(v.kind)) note(s.finds, v.kind);
  const [k, base] = reward[v.kind];
  const bonus = s.site ? 2 + Math.min(0.5, workforce(s)[2] * 0.05) : 1;
  const yieldFactor =
    v.kind === 'relic'
      ? x.alien.includes(0)
        ? 2
        : 1
      : special || x.walking
        ? 1
        : (1 + x.rig[5] * 0.25) *
          (x.vehicle === 1 ? 3 : x.vehicle === 3 && ['ore', 'ice', 'gas'].includes(v.kind) ? 2 : 1);
  const qty = Math.floor(base * bonus * yieldFactor);
  add(s, k, qty);
  const analysis = x.walking && !special && v.kind !== 'relic' ? 3 : 0;
  if (analysis) add(s, 'science', analysis);
  if (x.vehicle === 2 && !x.walking) add(s, 'science', 10);
  if (v.kind === 'relic' && !creative(s)) s.best.relics = clamp(s.best.relics + 1, limits.relics);
  clue(s, v);
  return { v, k, qty, analysis };
}
export function launch(s, site, reserve) {
  if (![1, 2, 3].includes(site) || s.site || !count(s, 'rocket') || !grid(s).online || s.stock.gas < 8)
    return false;
  s.stock.gas -= 8;
  if (reserve) reserve(site);
  else embark(s, site);
  return true;
}
export function home(s) {
  if (s.site && s.site <= 3 && s.taken.some((i) => i >= 120 && i < 138)) {
    if (!creative(s)) s.best.expeditions = clamp(s.best.expeditions + 1, limits.expeditions);
    if (!s.finds.includes('sample')) s.finds.push('sample');
  }
  s.taken = s.taken.filter((i) => i < 120 || i >= 138);
  s.seen = s.seen.filter((i) => i < 120 || i >= 138);
  s.site = 0;
  service(s);
  const base = obstacles(s);
  // Find a clear parking spot even if the original garage area has been developed.
  for (let r = 5; r <= 155; r += 2)
    for (let a = 0; a < 32; a++) {
      const p = { x: Math.cos(a * pi16 + 2.22) * r, y: Math.sin(a * pi16 + 2.22) * r };
      if (base.every((b) => dist(p, b) > 3)) {
        s.rover = { ...p, driving: false, heading: 2 };
        return;
      }
    }
}
const pi16 = Math.PI / 16;
export function move(s, dx, dy, dt, destination = '') {
  const returning = destination === 'home';
  const r = s.rover,
    angle = Math.atan2(dy, dx);
  const data = s.x;
  const speed = Math.min(
      destination ? Math.hypot(dx, dy) : Infinity,
      dt *
        (data.walking
          ? 2.7
          : returning && !data.battery
            ? 2.5
            : (vehicles[data.vehicle][3] + (has(s, 'optics') ? 1 : 0)) *
              (1 + 0.2 * data.rig[0]) *
              (rough(r) && data.vehicle !== 4 ? 0.55 + data.rig[1] * 0.14 : 1)),
    ),
    bound = radius(s.site);
  if (!data.walking && !creative(s)) {
    if (!data.battery && !returning) return;
    data.battery = Math.max(
      0,
      data.battery - (Math.floor(data.distance + speed) - Math.floor(data.distance)),
    );
    if (
      !s.site &&
      s.buildings.some((b) => ['hub', 'outpost', 'rail'].includes(b.kind) && !b.broken && dist(r, b) < 4)
    )
      data.battery = maxBattery(s);
  }
  data.distance += speed;
  r.heading = (Math.round(angle / pi16 / 2) + 16) % 16;
  const x = clamp(r.x + Math.cos(angle) * speed, bound, -bound),
    y = clamp(r.y + Math.sin(angle) * speed, bound, -bound);
  if (!s.site && (data.vehicle !== 4 || data.walking)) {
    // Slide around the outside of structures instead of crossing straight through.
    for (const b of obstacles(s)) {
      const d = dist({ x, y }, b),
        radius = (b.kind === 'hub' ? 2.8 : 2.2) - (data.walking ? 0.6 : 0);
      if (d < radius && d < dist(r, b)) {
        const side = (x - b.x) * Math.sin(angle) - (y - b.y) * Math.cos(angle) > 0 ? 1 : -1;
        const t = Math.atan2(y - b.y, x - b.x) + (side * speed) / radius;
        r.x = clamp(b.x + Math.cos(t) * radius, bound, -bound);
        r.y = clamp(b.y + Math.sin(t) * radius, bound, -bound);
        return;
      }
    }
  }
  r.x = x;
  r.y = y;
}
// The briefing, the countdown and the actual strike use the same forecast.
export function meteorCount(s, at = s.time + STORM - (s.time % STORM)) {
  if (creative(s) || s.x.alien.includes(4)) return 0;
  const wave = at / STORM;
  const extra = wave > 1 ? (s.x.seed + wave) % 3 : 0;
  return 1 + extra + (s.x.mode === 'hardcore' ? 1 : 0);
}
export function tick(s, emit) {
  s.time++;
  const g = grid(s);
  frontierTick(s, g, emit);
  observe(s, g, emit);
  if (!creative(s) && s.time % DAY === DAY / 2 - 20 && g.nightBalance < 0 && !s.x.hazard)
    emit('warning', 'Night in 20s · grid ' + g.nightBalance + ' · add solar or storage');
  if (s.time % STORM === STORM - 20 && meteorCount(s)) {
    const count = meteorCount(s);
    emit(
      'warning',
      count + (count === 1 ? ' meteor' : ' meteors') + ' in 20s · ' + (g.lasers + g.shots) + ' shots ready',
    );
  }
  if (s.time % 10 && s.time < s.x.arrival) return;
  const current = grid(s);
  const { n, lab, ice, online, power, sheltered, capacity } = current,
    a = s.stock;
  if (s.time % 10 === 0) {
    if (online) deliver(s, current.bonus);
    manufacture(s, current, field(s, 0));
    add(s, 'alloy', 1);
    if (power >= 0) {
      if (online) {
        add(s, 'science', n.lab * lab);
        add(s, 'alloy', n.works * ((archive(s).includes(1) ? 6 : 4) + s.x.ranks[3]));
        for (const b of s.buildings)
          if (b.vein && !b.broken)
            add(
              s,
              b.vein === 'ore' ? 'alloy' : b.vein,
              4 + s.x.ranks[2] + Math.min(3, Math.floor(current.staff[3] / (3 * Math.max(1, n.mine)))),
            );
        if (s.time % 20 === 0)
          for (let i = 0; i < n.arms && a.ammo < 12 && a.alloy >= 2; i++) {
            a.alloy -= 2;
            a.ammo++;
          }
      }
      if (s.time % 20 === 0) {
        add(s, 'gas', n.tank - (has(s, 'fusion') && a.gas ? 1 : 0));
        add(s, 'ice', ice);
      }
    }
  }
  if (s.time >= s.x.arrival) {
    s.x.arrival = s.time + DROP;
    if (!s.x.independent) {
      const landed = [];
      for (const k of s.cargo.slice(0, s.cargo.length - (s.x.disabled ? 1 : 0))) {
        if (k === 'crew') {
          const places = Math.max(0, Math.min(2, capacity - a.crew));
          addCrew(s, places);
          landed.push(places ? '+' + places + ' crew' : 'crew deferred');
        } else {
          add(s, k, crates[k]);
          landed.push('+' + crates[k] + ' ' + resources[k].toLowerCase());
        }
      }
      if (s.x.disabled) {
        landed.push('lost bay');
        s.x.disabled = false;
      }
      emit('supply', 'Earth delivery · ' + landed.join(', '), s.buildings[0]);
    }
  }
  if (!creative(s) && s.time % STORM === 0) {
    if (s.x.alien.includes(4)) {
      emit('intercept', 'Void lattice deflected the shower');
      return;
    }
    const impacts = meteorCount(s, s.time);
    const defence = grid(s);
    for (let i = 0; i < impacts; i++) {
      const targets = s.buildings.filter((b) => b.kind !== 'hub' && !b.broken && !sheltered(b));
      if (!targets.length) {
        emit('safe', 'Meteor passed · all modules sheltered');
        return;
      }
      const b = targets[((s.time / STORM) * 7) % targets.length];
      if (i < defence.lasers) {
        emit('intercept', 'Laser diverted a meteor', b);
      } else if (i < defence.lasers + defence.shots) {
        a.ammo--;
        emit('intercept', 'Meteor intercepted', b);
      } else {
        b.broken = true;
        emit('hit', blueprints[b.kind][0] + ' damaged · tap to repair', b);
      }
    }
  }
}
export const townSize = 12;
export const chapters = [
  ['First foothold', 'Build a science lab', 'Collect frozen water'],
  ['Volatiles', 'Collect gas', 'Recover an artefact'],
  ['Industrial age', 'Build an engineering bay', 'Start a resource extractor', 'Mine 2 lunar ore deposits'],
  ['Sky shield', 'Build a weapons plant', 'Power a defence battery', 'Stock 3 interceptors'],
  [
    'Below the surface',
    'Dig a tunnel shaft',
    'Welcome ' + townSize + ' settlers in total',
    'Survey a crater on foot',
  ],
  ['Beyond the Moon', 'Build a launch pad', 'Return with an asteroid sample'],
];
// Early grants fund the next trip. Later rewards help equip the first ship.
const rewards = [
  { alloy: 30, science: 12 },
  { science: 12, credits: 20 },
  { alloy: 18, science: 18 },
  { alloy: 25, credits: 40 },
  { science: 30, gas: 10 },
  { parts: 4, robots: 1, credits: 80 },
];
export function amounts(bundle, prefix = '') {
  return Object.entries(bundle)
    .map(([k, v]) => {
      const name =
        v === 1 && k === 'robots'
          ? 'robot'
          : v === 1 && k === 'parts'
            ? 'ship part'
            : (resources[k] || goodsNames[k]).toLowerCase();
      return prefix + v + ' ' + name;
    })
    .join(' · ');
}
export const rewardText = (i) => amounts(rewards[i], '+');
export function objectiveText(s, chapter, i) {
  if (s.chapter !== chapter) return chapters[chapter][i + 1];
  if (chapter === 2 && i === 2) return 'Lunar ore · ' + Math.min(2, lunarCount(s, 'ore')) + ' / 2';
  if (chapter === 3 && i === 2) return 'Interceptors · ' + Math.min(3, s.stock.ammo) + ' / 3';
  if (chapter === 4 && i === 1) return 'Settlers · ' + Math.min(townSize, s.stock.crew) + ' / ' + townSize;
  return chapters[chapter][i + 1];
}
export function tasks(s, g = grid(s)) {
  const n = g.n,
    find = (k) => s.finds.includes(k);
  switch (s.chapter) {
    case 0:
      return [n.lab, find('ice')];
    case 1:
      return [find('gas'), find('relic')];
    case 2:
      return [n.works, n.mine, lunarCount(s, 'ore') >= 2];
    case 3:
      return [n.arms, g.protected, s.stock.ammo >= 3];
    case 4:
      return [n.tunnel, s.stock.crew >= townSize, mappedCore(s)];
    case 5:
      return [n.rocket, find('sample')];
    default:
      return [];
  }
}
export function advance(s) {
  if (s.chapter >= chapters.length || !tasks(s).every(Boolean)) return false;
  for (const [k, v] of Object.entries(rewards[s.chapter])) add(s, k, v);
  s.chapter++;
  return true;
}
