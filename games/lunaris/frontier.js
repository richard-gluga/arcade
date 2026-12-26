import { commodities, specialties, districtTech, siteLimit } from './contract.js';
import { vehicles, prizes, hazards } from './catalogue.js';
import { distance, signal, reveal, terrain, radius } from './terrain.js';
export const cap = (v, n = 99999) => Math.max(0, Math.min(n, Math.floor(v)));
export const creative = (s) => s.x.mode === 'creative';
export function frontier(seed, mode, time = 0) {
  return {
    seed,
    mode,
    goods: Object.fromEntries(
      commodities.map((k) => [k, mode === 'creative' ? 99999 : k === 'credits' ? 80 : 0]),
    ),
    ranks: Array(10).fill(0),
    rig: Array(6).fill(0),
    vehicle: 0,
    vehicles: [0],
    battery: 140,
    haul: 0,
    walking: false,
    parked: { x: 0, y: 0, heading: 0 },
    fog: [],
    jobs: [],
    training: [],
    power: 0,
    hazard: '',
    until: 0,
    arrival: time + 120 - (time % 120),
    policy: 0,
    path: 0,
    alien: [],
    contract: 0,
    target: 0,
    done: 0,
    slots: 0,
    recruits: 0,
    ship: { hull: 0, drive: 0, module: 0, captain: 0, built: false, propellant: 0 },
    worlds: Array.from({ length: 5 }, () => ({ homes: 0, pop: 0, industry: 0, lab: 0, fleet: 0 })),
    rivals: [0, 0],
    badges: [],
    visits: [],
    rescue: 0,
    disabled: false,
    tour: 0,
    races: 0,
    colonies: 0,
    trades: 0,
    incidents: 0,
    pauseLines: [],
    independent: false,
    distance: 0,
    charge: 0,
    museums: [],
    sky: { completed: 0, remaining: 0 },
  };
}
export function migrate(v) {
  if (v.version === 5) return v;
  if (v.version === 4) return { ...v, version: 5, work: [] };
  if (v.version === 3 || v.version === 2) {
    return {
      ...v,
      version: 5,
      work: [],
      x: { ...v.x, sky: { completed: 0, remaining: 0 } },
      tech: creative(v) ? [...v.tech, ...districtTech] : v.tech,
      buildings: v.version === 3 ? v.buildings : v.buildings.map((b) => ({ ...b, rotation: 0 })),
    };
  }
  const buildings = v.buildings.map((b) => ({ ...b, rotation: 0 }));
  const s = { ...v, version: 5, work: [], buildings, x: frontier(456, 'survival', v.time) };
  for (const b of s.buildings) reveal({ ...s, site: 0 }, b, 22);
  for (const id of s.taken.filter((id) => id < 120 && isLegacyRelic(id)))
    clue({ ...s, site: 0 }, { kind: 'relic', id });
  return s;
}
export const active = (s, k) => s.buildings.filter((b) => b.kind === k && !b.broken);
export const owns = (s, k) => s.buildings.some((b) => b.kind === k && !b.broken);
export const add = (s, k, v) => {
  const bag = Object.hasOwn(s.stock, k) ? s.stock : s.x.goods;
  bag[k] = cap(bag[k] + v, k === 'crew' ? 604 : 99999);
};
export const canPay = (s, cost) =>
  creative(s) || Object.entries(cost).every(([k, v]) => (s.stock[k] ?? s.x.goods[k]) >= v);
export function pay(s, cost) {
  if (!canPay(s, cost)) return false;
  if (!creative(s)) for (const [k, v] of Object.entries(cost)) add(s, k, -v);
  return true;
}
export const note = (list, v) => {
  if (!list.includes(v)) list.push(v);
};
export const engCost = (s) => Math.max(2, 8 - Math.floor(workforce(s)[1] / 2));
export const maxBattery = (s) =>
  vehicles[s.x.vehicle][4] + 100 * s.x.rig[2] + (s.x.alien.includes(3) ? 40 : 0);
export const hold = (s) => vehicles[s.x.vehicle][5] + 5 * s.x.rig[3];
export function service(s) {
  const x = s.x;
  x.walking = false;
  x.haul = 0;
  x.battery = maxBattery(s);
}
// Foundations obstruct travel from the moment the crew stakes out the site.
// They do not join the power grid, extend build range or provide services yet.
export function obstacles(s) {
  if (!s.work.some((j) => j.op === 'build')) return s.buildings;
  return s.buildings.concat(s.work.filter((j) => j.op === 'build').map((j) => j.key));
}
// The rover position follows the controlled character. Keep the parked vehicle
// in its own slot and step out on the first clear side of the chassis.
export function dismount(s) {
  const r = s.rover,
    edge = radius(s.site);
  const { x, y, heading } = r;
  for (const d of [2.15, 2.85, 1.35]) {
    for (let j = 0; j < 16; j++) {
      const angle = ((j + 2) * Math.PI) / 8;
      const p = { x: x + d * Math.cos(angle), y: y + d * Math.sin(angle) };
      if (Math.max(Math.abs(p.x), Math.abs(p.y)) > edge) continue;
      if (!s.site && obstacles(s).some((b) => distance(b, p) < (b.kind === 'hub' ? 2.3 : 1.7))) continue;
      s.x.parked = { x, y, heading };
      Object.assign(r, p, { heading: 4, driving: true });
      s.x.walking = true;
      return '';
    }
  }
  return 'Move to open ground before getting out';
}
export function embark(s, site) {
  s.site = site;
  s.rover = { driving: true, x: 0, y: 0, heading: 2 };
  service(s);
}
export const assigned = (s, i) => s.x.jobs[i] ?? i % 5;
export const skill = (s, i) => 1 + (s.x.training[i] || 0);
export function workforce(s) {
  const sum = [0, 0, 0, 0, 0];
  for (let i = 0; i < s.stock.crew; i++) sum[assigned(s, i)] += skill(s, i);
  return sum;
}
const names =
  'Mira Kai Leila Noor Tali Oscar Ines Kofi Tomo Sam Priya Yuri Luca Nova Zuri Alex Min Isaac Nadia Flora Pax Leo Amara Yara Chen'.split(
    ' ',
  );
const surnames =
  'Vale Ito Park Yang Singh Lee Dubois Mensah Kaur Cruz Olsen Costa Reyes Ali Bell Dunn Vega Fox Diallo Iqbal West Kato Silva Hill Novak'.split(
    ' ',
  );
export const crewName = (s, i) =>
  names[(s.x.seed + i * 7) % 25] +
  ' ' +
  surnames[(Math.floor(s.x.seed / 31) + Math.floor(i / 25) + i * 3) % 25];
export const wish = (i) => ['university', 'works', 'rocket', 'mine', 'hospital'][i % 5];
export const friendOf = (s, i) => ((i ^ 1) < s.stock.crew ? i ^ 1 : 0);
export const rivalOf = (s, i) => (i + 2) % s.stock.crew;
export function mood(s, n, beds, food, online, staff) {
  let bonuses = 0;
  for (let i = 0; i < s.stock.crew; i++) {
    if (n[wish(i)]) bonuses += 7;
    if (assigned(s, i) === assigned(s, friendOf(s, i))) bonuses += 5;
    if (assigned(s, i) === assigned(s, rivalOf(s, i))) bonuses -= 8;
  }
  const amenities =
    Math.min(10, staff[4]) +
    n.villa * 6 +
    n.hospital * 6 +
    n.school * 3 +
    n.cafe * 4 +
    n.mall * 3 +
    n.theatre * 8 +
    n.park * 4 +
    n.lake * 6;
  return cap(
    40 +
      (online ? 12 : -15) +
      (beds > s.stock.crew ? 6 : -10) +
      (food > s.stock.crew ? 6 : -8) +
      amenities +
      s.x.ranks[5] * 2 +
      bonuses / s.stock.crew -
      (s.x.hazard ? 8 : 0),
    100,
  );
}
export function addCrew(s, n, job) {
  const old = s.stock.crew;
  add(s, 'crew', n);
  if (job !== undefined) for (let i = old; i < s.stock.crew; i++) setJob(s, i, job);
  if (!creative(s)) s.best.settlers = Math.max(s.best.settlers, s.stock.crew - 4);
}
function setJob(s, i, j) {
  while (s.x.jobs.length <= i) s.x.jobs.push(s.x.jobs.length % 5);
  s.x.jobs[i] = j;
}
export const trainCost = (s, i) => ({ science: skill(s, i) * (owns(s, 'school') ? 3 : 6) });
// Basic ranks are inexpensive. Applied and advanced research use a working
// facility from that discipline. Installed ranks survive damage and salvage.
export const facilities = [
  ['seismic', 'uplink'],
  ['solar', 'heliostat'],
  ['mine', 'crawler'],
  ['works', 'smelter'],
  ['dome', 'terrace'],
  ['shelter', 'hospital'],
  ['school', 'university'],
  ['foundry', 'robotics'],
  ['tunnel', 'rail'],
  ['rocket', 'yard'],
];
export function requiredFacility(s, i) {
  const rank = s.x.ranks[i];
  if (creative(s) || rank < 3 || rank >= 10) return '';
  const kind = facilities[i][rank >= 7 ? 1 : 0];
  return owns(s, kind) ? '' : kind;
}
export const techCost = (s, i) => {
  const rank = s.x.ranks[i];
  return { science: 10 + 4 * rank + 2 * rank * rank };
};
export const alienCost = (i) => ({ science: 24 + 12 * i });
export const rigCost = (s, i) => ({ alloy: (s.x.rig[i] + 1) * 12, chips: s.x.rig[i] * 2 });
export const lines = [
  ['splitter', { ice: 2 }, { oxygen: 2, hydrogen: 4 }],
  ['smelter', { regolith: 4 }, { alloy: 7 }],
  ['foundry', { silicon: 2 }, { chips: 3 }],
  ['refinery', { helium: 2 }, { fuel: 4 }],
  ['robotics', { rare: 1, chips: 2 }, { robots: 1, parts: 2 }],
];
export const contracts = [{ helium: 5 }, { parts: 5 }, { science: 35 }, {}, { gas: 12, chips: 2 }, {}];
// Emergency imports can bridge a shortfall. Even at maximum freight rank,
// buying an entire helium or parts contract from Earth costs more than it pays.
export const offers = [
  { goods: { chips: 2 }, credits: 70 },
  { goods: { rare: 2 }, credits: 65 },
  { goods: { helium: 2 }, credits: 98 },
  { goods: { parts: 1 }, credits: 70 },
  { goods: { fuel: 4 }, credits: 80 },
  { goods: { hydrogen: 12 }, credits: 50 },
  { goods: { robots: 1 }, credits: 100 },
  { goods: { alloy: 30 }, credits: 45 },
];
export const rescued = (s) => !s.x.rescue && s.taken.includes(signal(s, 'wreck').id);
export const prize = (s, i) =>
  Math.round(prizes[i] * (1 + s.x.ranks[8] * 0.1)) +
  (s.x.contract === i + 1 && s.time - s.x.target <= 90 ? 15 : 0);
export const stages = [
  'Locate three Moon artefacts',
  'Trace the abandoned station',
  'Enter the lava tube and scan the vault',
  'Recover the star gate key',
  'Choose the gate’s fate',
];
// The first five fixed lunar signals predate the repeating five-resource sequence.
const isLegacyRelic = (id) => id === 3 || id % 5 === 4;
export function clue(s, v) {
  const x = s.x;
  if (v.kind === 'relic' && !s.site) {
    note(x.museums, v.id % 4);
    const count = s.taken.filter(
      (id) =>
        (id < 120 && isLegacyRelic(id)) ||
        terrain(x.seed).deposits.some((p) => p.id === id && p.kind === 'relic'),
    ).length;
    if (count >= 3 && x.path === 0) x.path = 1;
  }
  if (v.kind === 'station') {
    note(x.museums, 4);
    if (x.path === 1) x.path = 2;
  }
  if (v.kind === 'wreck') {
    note(x.museums, 5);
    x.rescue = 1;
  }
  if (v.kind === 'vault' && x.path === 2) {
    x.path = 3;
    note(x.museums, 10);
  }
  if (v.kind === 'gate' && x.path === 3) {
    x.path = 4;
    note(x.museums, 11);
  }
  if (v.kind === 'lake') note(x.museums, 8);
  if (v.kind === 'rare') note(x.museums, 6);
  if (v.kind === 'silicon') note(x.museums, 7);
  if (v.kind === 'helium') note(x.museums, 9);
  if (x.path === 1 && x.museums.includes(4)) x.path = 2;
}
// Plan the full grid before the first build to keep modules fixed as a settlement expands.
const plans = new Map();
export function colonySites(s, points = []) {
  const w = s.x.worlds[s.site - 1];
  if (!w?.pop) return [];
  const sites = [{ kind: 'outpost', x: 0, y: -2.7, size: 0.85 }];
  if (!plans.has(points)) {
    const cells = [];
    for (let i = -4; i <= 4; i++)
      for (let j = -4; j <= 4; j++) {
        const p = { x: i * 4, y: j * 4 };
        if (
          Math.hypot(p.x, p.y) >= 4 &&
          distance(p, sites[0]) >= 4 &&
          points.every((v) => distance(p, v) > 2.45)
        )
          cells.push(p);
      }
    const layout = [[], [], [], []];
    for (let j = 0; j < 10; j++)
      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2 + 0.47;
        const target = { x: 7 * Math.cos(angle), y: 7 * Math.sin(angle) };
        cells.sort((a, b) => distance(a, target) - distance(b, target));
        if (cells.length) layout[i].push(cells.shift());
      }
    plans.set(points, layout);
  }
  for (const [i, k] of ['homes', 'industry', 'lab', 'fleet'].entries()) {
    for (const p of plans.get(points)[i].slice(0, w[k]))
      sites.push({ kind: ['hab', 'mine', 'lab', 'rocket'][i], ...p, size: 0.72 });
  }
  return sites;
}
export const shipCost = (s) => ({ parts: 4 + 3 * s.x.ship.hull, robots: 1 + s.x.ship.drive, alloy: 40 });
export const fuelCost = (s, site) => {
  const h = s.x.ship;
  return owns(s, 'elevator')
    ? 0
    : Math.max(
        2,
        [0, 12, 14, 16, 38, 10][site] +
          4 * h.hull -
          4 * h.drive -
          s.x.ranks[9] -
          (assigned(s, h.captain) === 2 ? skill(s, h.captain) * 2 : 0),
      );
};
export const capacity = (s) => 40 + 20 * s.x.ship.hull;
export function flightReason(s, site, g) {
  const x = s.x;
  if (s.site || !g.online || !g.n.rocket) return 'Launch from a powered lunar pad';
  if (!x.ship.built) return 'Assemble a ship first';
  if (site !== 5 && !x.worlds[4].pop) return 'Establish the orbital station';
  if (site === 4 && !x.worlds.slice(0, 3).some((w) => w.pop)) return 'Settle an asteroid';
  if (x.ship.propellant < fuelCost(s, site)) return 'Load propellant';
  return '';
}
export const projectCosts = {
  settle: { alloy: 60, oxygen: 5, parts: 3 },
  homes: { alloy: 32, oxygen: 3 },
  lab: { alloy: 32, chips: 4 },
  industry: { robots: 1, alloy: 36 },
  fleet: { parts: 4, fuel: 3 },
};
export const actions = {
  job: 'crew',
  train: 'crew',
  hire: 'crew',
  rig: 'garage',
  rigSelect: 'garage',
  park: 'walk',
  visit: 'walk',
  outpost: 'settle',
  line: 'industry',
  contract: 'trade',
  fulfil: 'trade',
  order: 'trade',
  slots: 'trade',
  aid: 'trade',
  rank: 'research',
  decode: 'alien',
  policy: 'alien',
  cave: 'alien',
  respond: 'response',
  ship: 'mission',
  assemble: 'mission',
  refuel: 'mission',
  fly: 'launch',
  project: 'settle',
  solar: 'industry',
  survey: 'discover',
  rescue: 'trade',
};
// All command paths check costs and prerequisites again at the point of mutation.
export function command(s, g, op, value, extra, reserve) {
  const i = Number(value),
    x = s.x,
    a = s.stock,
    h = x.ship,
    w = x.worlds[s.site - 1],
    n = g.n;
  const fail = 'Requirements unmet';
  const dispatch = (key = op === 'project' ? value : Number.isInteger(i) ? i : 0) => {
    if (reserve) reserve(op, key);
    else finishOrder(s, op, key);
  };
  switch (op) {
    case 'job':
      if (i >= a.crew) return fail;
      setJob(s, i, (assigned(s, i) + 1) % 5);
      break;
    case 'train':
      if (i >= a.crew || skill(s, i) >= 5 || !pay(s, trainCost(s, i))) return fail;
      dispatch();
      break;
    case 'hire':
      if (!specialties[i] || a.crew >= g.capacity || !pay(s, { credits: 60 }))
        return 'Need 60 credits and a free berth';
      dispatch();
      break;
    case 'rig':
      if (s.rover.driving || x.rig[i] >= 4 || !pay(s, rigCost(s, i))) return fail;
      dispatch();
      break;
    case 'rigSelect':
      if (s.rover.driving || (!x.vehicles.includes(i) && !pay(s, vehicles[i][1]))) return fail;
      dispatch();
      break;
    case 'park':
      if (x.vehicle === 4) return 'Equip a crewed vehicle in the garage first';
      if (x.walking) {
        if (distance(s.rover, x.parked) > 3) return 'Walk back within 3 m of your vehicle';
        Object.assign(s.rover, x.parked);
        x.walking = false;
      } else return dismount(s);
      break;
    case 'visit': {
      const b = s.buildings[i];
      if (!x.walking || s.site || !b || distance(s.rover, b) > 4 || b.broken) return fail;
      if (x.visits.includes(b.kind)) break;
      note(x.visits, b.kind);
      add(s, 'science', 8);
      add(s, 'credits', 10);
      break;
    }
    case 'outpost': {
      if (
        s.site ||
        !s.rover.driving ||
        x.walking ||
        x.vehicle === 4 ||
        s.work.filter((j) => j.op === 'build').length >= siteLimit ||
        s.buildings.length + s.work.filter((j) => j.op === 'build').length >= 512 ||
        distance(s.rover, s.buildings[0]) < 24
      )
        return 'Drive at least 24 m from the command hub';
      const p = { x: s.rover.x, y: s.rover.y + 4 };
      if (
        p.y > 160 ||
        s.buildings.some((b) => distance(p, b) < 5) ||
        s.work.some((j) => j.op === 'build' && distance(j.key, p) < 5) ||
        terrain(x.seed).deposits.some((v) => distance(p, v) < 2.2)
      )
        return 'Clear the construction area south of your vehicle';
      if (!pay(s, { alloy: 60, gas: 6 })) return fail;
      if (reserve) {
        reserve('build', { ...p, kind: 'outpost', rotation: 0, vein: '', kit: false });
        return '';
      }
      s.buildings.push({ ...p, kind: 'outpost', broken: false, vein: '', rotation: 0 });
      x.colonies = cap(x.colonies + 1);
      break;
    }
    case 'line':
      if (x.pauseLines.includes(i)) x.pauseLines.splice(x.pauseLines.indexOf(i), 1);
      else note(x.pauseLines, i);
      break;
    case 'contract':
      if (s.work.some((j) => j.op === 'fulfil')) return 'Delivery in transit';
      if (!x.contract && i === 5 && rescued(s)) return 'Pilot already rescued';
      x.contract = x.contract ? 0 : i + 1;
      x.tour = 0;
      x.target = cap(s.time);
      break;
    case 'fulfil': {
      const index = x.contract - 1;
      if (index < 0 || !g.online) return fail;
      if (index === 2 && !n.lab) return 'Build a lab first';
      if (index === 3 && x.tour < 30) return 'Host tourists in a villa with a theatre for 30 seconds';
      if (index === 4 && !n.rocket) return 'Build a launch pad';
      if (index === 5 && (!x.rescue || a.crew >= g.capacity))
        return 'Visit the wreck and make room for one pilot';
      if (!pay(s, contracts[index])) return fail;
      dispatch(index);
      break;
    }
    case 'order':
      if (!offers[i] || !pay(s, { credits: offers[i].credits })) return fail;
      dispatch();
      break;
    case 'slots':
      if (x.slots >= 3 || !pay(s, { credits: 120 })) return fail;
      dispatch();
      break;
    case 'aid':
      x.charge = 0;
      x.independent = !x.independent;
      x.arrival = s.time + 120;
      break;
    case 'rank':
      if (requiredFacility(s, i)) return 'Build the programme facility first';
      if ((!creative(s) && (!n.lab || !g.online)) || x.ranks[i] >= 10 || !pay(s, techCost(s, i))) return fail;
      dispatch();
      break;
    case 'decode':
      if (
        x.alien.includes(i) ||
        i >= x.path + (x.policy ? 2 : 0) ||
        (i >= 2 && !x.alien.includes(i - 2)) ||
        !pay(s, alienCost(i))
      )
        return fail;
      dispatch();
      break;
    case 'policy':
      if (x.policy || x.path !== 4 || ![1, 2, 3].includes(i)) return fail;
      x.policy = i;
      break;
    case 'cave':
      if (s.site || distance(s.rover, signal(s, 'tube')) > 5) return 'Approach the lava tube within 5 m';
      dispatch();
      break;
    case 'respond':
      if (!x.hazard || !pay(s, { alloy: 12, oxygen: 2 })) return fail;
      dispatch(x.hazard);
      break;
    case 'ship':
      if (!['hull', 'drive', 'module', 'captain'].includes(value)) return fail;
      if (value === 'captain') h.captain = Number(extra);
      else {
        h[value] = (h[value] + 1) % 3;
        h.built = false;
        h.propellant = Math.min(h.propellant, capacity(s));
      }
      break;
    case 'assemble':
      if (!n.yard || h.built || !pay(s, shipCost(s))) return fail;
      dispatch();
      break;
    case 'refuel': {
      const delta = Math.min(10, capacity(s) - h.propellant);
      if (!h.built || !delta || !pay(s, h.drive === 2 ? { fuel: 2 } : { hydrogen: 6, oxygen: 2 }))
        return fail;
      dispatch();
      break;
    }
    case 'fly':
      if (flightReason(s, i, g)) return flightReason(s, i, g);
      h.propellant -= fuelCost(s, i);
      dispatch();
      break;
    case 'project': {
      if (!w || !h.built || (!w.pop && value !== 'settle') || (value === 'settle' && w.pop) || w[value] >= 10)
        return fail;
      if (!w.pop && s.site !== 5 && !x.worlds[4].pop) return 'Settle orbit first';
      if (!pay(s, projectCosts[value])) return fail;
      dispatch();
      break;
    }
    case 'solar':
      if (x.recruits >= 5 || !n.foundry || !pay(s, { chips: 4 })) return fail;
      dispatch();
      break;
    case 'survey':
      if (s.site || !n.observatory || !pay(s, { science: 30 })) return fail;
      dispatch();
      break;
    default:
      return fail;
  }
  return '';
}

// Paid orders share the same settlement code at the end of their timer.
export function finishOrder(s, op, value) {
  const x = s.x,
    i = Number(value),
    h = x.ship,
    a = s.stock,
    w = x.worlds[s.site - 1];
  switch (op) {
    case 'fulfil': {
      const index = i;
      if (index === 5) {
        addCrew(s, 1, 2);
        x.rescue = 0;
      }
      add(s, 'credits', prize(s, index));
      x.done = cap(x.done + 1);
      x.contract = 0;
      break;
    }
    case 'respond': {
      if (x.hazard !== value) {
        if (!creative(s)) {
          add(s, 'alloy', 12);
          add(s, 'oxygen', 2);
        }
        return false;
      }
      if (x.hazard === 'damage') x.disabled = false;
      if (x.hazard === 'delay') x.arrival = Math.max(s.time + 1, x.arrival - 40);
      x.hazard = '';
      x.until = 0;
      break;
    }
    case 'train': {
      while (x.training.length <= i) x.training.push(0);
      x.training[i]++;
      break;
    }
    case 'hire': {
      if (a.crew >= 604) {
        if (!creative(s)) add(s, 'credits', 60);
        return false;
      }
      addCrew(s, 1, i);
      while (x.training.length < a.crew) x.training.push(0);
      x.training[a.crew - 1] = 2;
      break;
    }
    case 'rig': {
      x.rig[i]++;
      service(s);
      break;
    }
    case 'rigSelect': {
      note(x.vehicles, i);
      x.vehicle = i;
      service(s);
      break;
    }
    case 'order': {
      for (const [k, v] of Object.entries(offers[i].goods)) add(s, k, v);
      break;
    }
    case 'slots': {
      x.slots++;
      s.cargo.push('alloy');
      break;
    }
    case 'rank': {
      x.ranks[i]++;
      break;
    }
    case 'decode': {
      note(x.alien, i);
      break;
    }
    case 'cave': {
      embark(s, 6);
      break;
    }
    case 'assemble': {
      h.built = true;
      break;
    }
    case 'refuel': {
      h.propellant = Math.min(capacity(s), h.propellant + 10);
      break;
    }
    case 'fly': {
      embark(s, i);
      if (h.module === 1) add(s, 'science', 22);
      break;
    }
    case 'project': {
      if (value === 'settle') {
        w.pop = 4 + 2 * h.hull + (h.module === 2 ? 6 : 0);
        w.homes = 1;
      } else {
        w[value]++;
        if (value === 'homes') w.pop = Math.min(100, w.pop + 8);
      }
      break;
    }
    case 'solar': {
      x.recruits = cap(x.recruits + 1, 5);
      break;
    }
    case 'survey': {
      for (const v of terrain(x.seed).deposits) {
        note(s.seen, v.id);
        reveal({ ...s, site: 0 }, v, 12);
      }
      break;
    }
  }
  return true;
}
// Leave one minute of drinking water even when multiple electrolysers run.
export const waterReserve = (s) => 3 * Math.ceil(s.stock.crew / 6);
export function manufacture(s, g, field) {
  const x = s.x,
    n = g.n,
    goods = x.goods;
  if (n.repair && s.stock.alloy >= 3) {
    const broken = s.buildings.find(
      (b, i) => b.broken && !s.work.some((j) => ['repair', 'scrap'].includes(j.op) && j.key === i),
    );
    if (broken) {
      add(s, 'alloy', -3);
      broken.broken = false;
    }
  }
  if (!g.online) return;
  if (n.forest) add(s, 'oxygen', n.forest * 3);
  if (n.smelter) add(s, 'regolith', 2 * n.smelter);
  if (n.foundry && s.time % 20 === 0) add(s, 'silicon', n.foundry);
  for (const b of active(s, 'crawler')) {
    let nearest;
    for (const v of field)
      if (
        s.seen.includes(v.id) &&
        ['ice', 'ore', 'gas', 'rare', 'helium', 'silicon', 'regolith'].includes(v.kind) &&
        (!nearest || distance(v, b) < distance(nearest, b))
      )
        nearest = v;
    if (nearest) add(s, nearest.kind === 'ore' ? 'alloy' : nearest.kind, 5);
  }
  if (n.drone)
    for (const k of ['rare', 'helium', 'silicon'])
      if (field.some((p) => p.kind === k && s.seen.includes(p.id))) add(s, k, n.drone);
  const belts = active(s, 'belt');
  for (const [index, [kind, cost, yields]] of lines.entries()) {
    if (!n[kind] || x.pauseLines.includes(index)) continue;
    const batches = n[kind] + belts.filter((b) => active(s, kind).some((f) => distance(b, f) <= 10)).length;
    for (let j = 0; j < batches; j++) {
      if (kind === 'splitter' && !creative(s) && s.stock.ice < cost.ice + waterReserve(s)) break;
      if (!pay(s, cost)) break;
      for (const [k, v] of Object.entries(yields)) add(s, k, v + x.ranks[7]);
    }
  }
  if (s.tech.includes('fusion') && goods.fuel && !s.stock.gas && s.time % 20 === 0) add(s, 'fuel', -1);
  if (x.policy === 1) add(s, 'science', 20);
  if (x.policy === 2) add(s, 'rare', 3);
  add(s, 'science', 8 * n.university + 40 * n.observatory + (x.alien.includes(1) ? 12 : 0));
  add(s, 'credits', 3 * n.mall + (x.independent ? 8 : 0));
  if (n.rail || n.drone) add(s, 'alloy', 4 * n.outpost);
  if (g.morale >= 80) add(s, 'alloy', 2 * n.works);
  if (g.morale >= 85 && n.apartment + n.arcology + n.lodge && s.time % 30 === 0)
    addCrew(s, Math.max(0, Math.min(g.capacity - s.stock.crew, 2 * n.apartment + 8 * n.arcology + n.lodge)));
  x.worlds.forEach((w, i) => {
    if (!w.pop) return;
    const bonus = Math.floor(w.pop / 12) + 1;
    add(s, 'science', w.lab * bonus * 3);
    add(s, ['rare', 'helium', 'silicon', 'ice', 'parts'][i], w.industry * bonus);
    if (w.fleet && s.time % 30 === 0 && pay(s, { fuel: 1 })) {
      const q =
        w.fleet * (n.elevator ? 2 : 1) * (x.alien.includes(5) ? 2 : 1) * (x.ship.module === 0 ? 2 : 1);
      add(s, 'credits', 20 * q);
      add(s, 'parts', q);
      x.trades = cap(x.trades + 1);
    }
  });
}
export const disasterTime = (s) => (s.x.mode === 'hardcore' ? 100 : 150);
export function forecast(s) {
  const d = disasterTime(s),
    i = Math.floor(s.time / d) + 1;
  const t = Math.max(i, s.x.mode === 'hardcore' ? 1 : 2);
  return { in: t * d - s.time, kind: Object.keys(hazards)[(t * 3 + s.x.seed) % 7] };
}
export const raceScore = (s) =>
  Math.min(
    99999,
    s.buildings.length * 3 +
      s.x.done * 15 +
      s.x.ranks.reduce((a, b) => a + b, 0) * 3 +
      s.stock.crew +
      s.x.worlds.filter((w) => w.pop).length * 50 +
      s.tech.length * 5,
  );
export const awards = [
  ['Footprints', 'Visit a module on foot', (s) => s.x.visits.length],
  ['Long haul', 'Travel 500 m', (s) => s.x.distance >= 500],
  ['Curator', 'Find 12 collectibles', (s) => s.x.museums.length === 12],
  ['Industrialist', 'Make a robot', (s) => s.x.goods.robots],
  ['First contact', 'Decide the gateway’s fate', (s) => s.x.policy],
  ['Suburbia', 'Found another town', (s) => s.x.colonies],
  ['Charter city', 'Reach 100 residents', (s) => s.stock.crew >= 100],
  ['Red dawn', 'Settle Mars', (s) => s.x.worlds[3].pop],
  ['Pioneer', 'Complete five contracts', (s) => s.x.done >= 5],
  ['Polymath', 'Complete 100 programme levels', (s) => s.x.ranks.every((r) => r === 10)],
  [
    'Skyline',
    'Build all three wonders',
    (s) => ['arcology', 'elevator', 'observatory'].every((k) => owns(s, k)),
  ],
  ['Space race', 'Win a race', (s) => s.x.races],
  ['Sovereign', 'Operate without imports for a full day', (s) => s.x.independent && s.x.charge >= 240],
  ['Freight line', 'Run a trade convoy', (s) => s.x.trades],
  ['Trailblazer', 'Complete the campaign', (s) => s.chapter === 6],
];
export function frontierTick(s, g, emit) {
  const x = s.x,
    d = disasterTime(s),
    n = g.n;
  if (creative(s)) {
    for (const k of [...commodities, 'alloy', 'gas', 'ice', 'science']) add(s, k, 99999);
    return;
  }
  x.power = cap(x.power + g.supply - g.load, g.storage);
  if (x.independent && g.online) x.charge = cap(x.charge + 1);
  else x.charge = 0;
  if (x.contract === 4 && g.online && n.villa && n.theatre) x.tour = cap(x.tour + 1, 30);
  if (x.until <= s.time) x.hazard = '';
  if (x.policy !== 3 && forecast(s).in === (n.satellite ? 60 : 15))
    emit('warning', hazards[forecast(s).kind] + ' forecast');
  if (!(s.time % d) && (s.time >= 300 || x.mode === 'hardcore')) {
    const event = Object.keys(hazards)[((s.time / d) * 3 + x.seed) % 7];
    if (x.policy !== 3 && !(n.satellite && ['damage', 'delay'].includes(event))) {
      x.hazard = event;
      x.until = s.time + (event === 'night' ? 60 : 40);
      x.incidents = cap(x.incidents + 1);
      if (event === 'delay') x.arrival += 40;
      if (event === 'damage') x.disabled = true;
      if (event === 'fire' || event === 'quake') {
        const targets = s.buildings.filter(
          (b) =>
            !b.broken &&
            b.kind !== 'hub' &&
            (event === 'fire' ? !g.sheltered(b) : ['rail', 'tunnel'].includes(b.kind) && !n.shelter),
        );
        if (targets.length) targets[x.seed % targets.length].broken = true;
      }
      emit('warning', hazards[event] + ' · open Safety');
    }
  }
  if (x.hazard === 'leak' && s.time % 5 === 0) {
    if (x.goods.oxygen) add(s, 'oxygen', -2);
    else add(s, 'ice', -2);
  }
  if (s.time % 10) return;
  // Agencies specialise in discovery and engineering. Lagging rivals invest in catching up.
  const score = raceScore(s);
  x.rivals = x.rivals.map((v, i) =>
    cap(
      v +
        (i ? 3 : 2) +
        (i ? Number(n.works > 0) : Number(s.tech.length > 2) * 2) +
        (score > v + 35 ? 2 : 0) +
        ((x.seed + s.time / 10 + i) % 2),
    ),
  );
  if (!(s.time % 600)) {
    if (score > Math.max(...x.rivals)) {
      x.races = cap(x.races + 1);
      add(s, 'credits', 150);
      emit('award', 'Space race won · +150 credits');
    } else emit('warning', (x.rivals[0] > x.rivals[1] ? 'Selene' : 'Zenith') + ' won the space race');
    x.rivals = [Math.floor(score * 0.65), Math.floor(score * 0.65)];
  }
  awards.forEach(([name, , test], i) => {
    if (!x.badges.includes(i) && test(s)) {
      x.badges.push(i);
      add(s, 'credits', 25);
      emit('award', name + ' · +25 credits');
    }
  });
}
