import { signalDurations } from './contract.js';
import { pairs } from './districts.js';
import { add, pay, canPay, creative, owns } from './frontier.js';
import { distance } from './terrain.js';

export const surveyed = (s) => s.taken.filter((id) => id >= 704 && id <= 730).length;
const find = (s, kind) => s.finds.includes(kind);
const flight = (s) => find(s, 'sample') || s.chapter === 6;
export function fieldRequirement(s, tech) {
  switch (tech) {
    case 'thermal':
      return surveyed(s) ? '' : 'Survey a crater on foot';
    case 'confinement':
      return s.tech.includes('fusion') ? '' : 'Research Fusion power';
    case 'aquatics':
      return find(s, 'ice') ? '' : 'Collect frozen water';
    case 'sport':
      return s.stock.crew >= 10 ? '' : 'Grow to 10 residents';
    case 'curation':
      return find(s, 'relic') ? '' : 'Collect a lunar artefact';
    case 'cooling':
      return find(s, 'gas') ? '' : 'Collect a gas sample';
    case 'additive':
      return owns(s, 'foundry') ? '' : 'Build a working chip foundry';
    case 'plasma':
      return owns(s, 'printer') ? '' : 'Build an orbital printer';
    case 'tracking':
      return s.tech.includes('ballistics') ? '' : 'Research Ballistics';
    case 'particles':
      return flight(s) ? '' : 'Return an asteroid sample';
    case 'transmission':
      return !owns(s, 'collider')
        ? 'Build a particle collider'
        : !s.x.worlds[4].pop
          ? 'Settle lunar orbit'
          : '';
    default:
      return '';
  }
}

// Each module has a production path and an alternative use. A signed tier
// encodes the installed path, so two bonuses can never stack on one module.
const designs = [
  ['hub outpost rail tunnel', ['Dispatch office', { credits: 4 }], ['Freight dock', { alloy: 3 }]],
  [
    'solar heliostat geothermal stellarator arcology',
    ['Power booster', { power: 9 }],
    ['Reserve bank', { storage: 480 }],
  ],
  ['battery flywheel', ['Extra cells', { storage: 700 }], ['Trickle generator', { power: 5 }]],
  ['hab apartment villa lodge', ['Bunk deck', { beds: 12 }], ['Guest suites', { credits: 6, morale: 3 }]],
  ['dome terrace forest cafe', ['Grow racks', { food: 18 }], ['Condensation loop', { ice: 3, oxygen: 1 }]],
  ['hospital school park reef lake', ['Community clinic', { morale: 6 }], ['Water treatment', { ice: 4 }]],
  [
    'stadium mall theatre gallery',
    ['Season tickets', { credits: 8 }],
    ['Public workshops', { science: 5, morale: 3 }],
  ],
  [
    'lab university observatory seismic collider',
    ['Instrument suite', { science: 6 }],
    ['Patent office', { credits: 9 }],
  ],
  [
    'mine crawler drone recycler smelter',
    ['Ore sorter', { alloy: 4 }],
    ['Crystal separator', { silicon: 2 }],
  ],
  ['works repair belt printer yard', ['Machine shop', { parts: 1 }], ['Salvage bay', { alloy: 5 }]],
  ['arms turret shelter lance', ['Interceptor press', { ammo: 1 }], ['Armour plating', { armour: 1 }]],
  ['tank condenser splitter cryo', ['Gas manifold', { gas: 2 }], ['Oxygen tanks', { oxygen: 3 }]],
  ['foundry silica robotics crucible', ['Circuit etching', { chips: 2 }], ['Mineral assay', { rare: 1 }]],
  ['refinery rocket elevator', ['Fuel depot', { fuel: 2 }], ['Assembly drones', { robots: 1 }]],
  ['satellite uplink beacon', ['Signal processor', { science: 7 }], ['Broadcast rights', { credits: 12 }]],
];
export const choices = Object.fromEntries(
  designs.flatMap(([names, ...paths]) => names.split(' ').map((k) => [k, paths])),
);
export function fitting(b) {
  if (!b.fit) return null;
  const [name, boost] = choices[b.kind][b.fit > 0 ? 0 : 1];
  const tier = Math.abs(b.fit);
  return { name, tier, bonus: Object.fromEntries(Object.entries(boost).map(([k, v]) => [k, v * tier])) };
}
export function quote(s, b, path) {
  if (!s.buildings.includes(b) || ![1, -1].includes(path)) return null;
  const current = (b.fit || 0) * path;
  const tier = current >= 1 ? 2 : 1;
  const cost = tier === 1 ? { alloy: 16, science: 8 } : { alloy: 34, science: 30, chips: 4 };
  const why = b.broken
    ? 'Repair this module first'
    : current === 2
      ? 'Fully upgraded'
      : !creative(s) && !owns(s, 'lab')
        ? 'Build a working science lab'
        : !creative(s) && tier === 2 && !owns(s, 'works')
          ? 'Build a working engineering bay'
          : !canPay(s, cost)
            ? 'Need more materials'
            : '';
  return { tier, cost, why, switching: current < 0, ...fitting({ kind: b.kind, fit: path * tier }) };
}
export function refit(s, b, path) {
  const offer = quote(s, b, path);
  if (!offer || offer.why || !pay(s, offer.cost)) return false;
  b.fit = path * offer.tier;
  return true;
}

export const partnerFor = (s, b) => {
  const type = pairs[b.kind]?.[0];
  return type && !b.broken && s.buildings.find((t) => t.kind === type && !t.broken && distance(t, b) <= 8);
};
function combine(out, delta) {
  for (const [key, value] of Object.entries(delta)) out[key] = (out[key] || 0) + value;
}
export function production(s, n, artefacts) {
  const out = {
    power: (s.x.hazard === 'night' ? 0 : n.heliostat * 32) + n.geothermal * 42 + n.stellarator * 120,
    storage: n.battery * 300 + n.flywheel * 1200,
    ice: n.condenser * 3 + n.reef * 4,
    food: n.terrace * 30 + n.reef * 36,
    beds: n.lodge * 22,
    morale: n.reef * 6 + n.stadium * 12 + n.gallery * 8,
    credits: n.stadium * 5 + n.gallery * artefacts * 3 + n.uplink * 3 + n.beacon * 25,
    science: n.seismic * (1 + Math.min(12, surveyed(s))) + n.gallery * artefacts * 4 + n.collider * 22,
    alloy: n.recycler * 2,
    regolith: n.recycler * 3,
    silicon: n.silica * 3,
    helium: n.cryo * 2,
    hydrogen: n.cryo * 2,
    parts: n.printer * 2,
    rare: n.crucible * 2,
    oxygen: n.terrace * 2,
  };
  for (const b of s.buildings) {
    if (b.broken) continue;
    if (b.fit) combine(out, fitting(b).bonus);
    if (pairs[b.kind] && partnerFor(s, b) && !(b.kind === 'heliostat' && s.x.hazard === 'night'))
      combine(out, pairs[b.kind][1]);
  }
  for (let i = 0; i < Math.min(signals.length, s.x.sky.completed); i++) combine(out, signals[i].perk);
  return out;
}
const infrastructure = new Set(['power', 'storage', 'ice', 'food', 'beds', 'morale', 'armour']);
export function deliver(s, output) {
  for (const [k, v] of Object.entries(output))
    if (v && !infrastructure.has(k)) {
      if (k === 'ammo') add(s, k, Math.min(v, Math.max(0, 12 - s.stock.ammo)));
      else add(s, k, v);
    }
}

// Each signal funds the next expedition. The final relay keeps issuing
// observation requests, but one-time perks only come from the six milestones.
export const signals = [
  {
    name: 'Echo in the dust',
    art: 'seismic',
    story:
      'A pulse repeats under the landing site. Compare a crater core with readings from the seismic array.',
    modules: ['seismic', 'lab'],
    goal: 'Survey one crater on foot',
    test: (s) => surveyed(s) >= 1,
    cost: { science: 18 },
    perk: { power: 5 },
  },
  {
    name: 'A second heartbeat',
    art: 'uplink',
    story:
      'A second pulse arrives from orbit. Tune two receivers together to separate it from the ground echo.',
    modules: ['uplink'],
    goal: 'Link a radio interferometer to a seismic array within 8 m',
    test: (s) => s.buildings.some((b) => b.kind === 'uplink' && partnerFor(s, b)),
    cost: { silicon: 6, science: 45 },
    perk: { ice: 3 },
  },
  {
    name: 'Voices from home',
    art: 'reef',
    story: 'The pulse copies your radio traffic. Send it the sounds of a living colony.',
    modules: ['reef', 'lodge'],
    goal: 'House 12 residents and reach 80 morale',
    test: (s, g) => s.stock.crew >= 12 && g.morale >= 80,
    cost: { oxygen: 20, credits: 80 },
    perk: { chips: 1 },
  },
  {
    name: 'A map in glass',
    art: 'printer',
    story: 'The reply describes a lens. Print a frame and fit second-generation instruments to a module.',
    modules: ['printer', 'silica'],
    goal: 'Install a tier II upgrade',
    test: (s) => s.buildings.some((b) => !b.broken && Math.abs(b.fit) === 2),
    cost: { chips: 16, rare: 6 },
    perk: { science: 12 },
  },
  {
    name: 'The missing frequency',
    art: 'collider',
    story:
      'Compare particles from a nearby asteroid with those in the signal. Only an off-world station can filter the Moon’s interference.',
    modules: ['collider', 'geothermal'],
    goal: 'Settle lunar orbit',
    test: (s) => s.x.worlds[4].pop > 0,
    cost: { robots: 8, parts: 18, fuel: 12 },
    perk: { parts: 2 },
  },
  {
    name: 'First light',
    art: 'beacon',
    story:
      'A distant system answers. Synchronise the Moon and your asteroid settlement to open a permanent channel.',
    modules: ['beacon', 'stellarator'],
    goal: 'Settle an asteroid and survey five lunar craters',
    test: (s) => s.x.worlds.slice(0, 3).some((w) => w.pop) && surveyed(s) >= 5,
    cost: { science: 600, parts: 45, rare: 25 },
    perk: { fuel: 2, credits: 25 },
  },
].map((signal, i) => ({ ...signal, duration: signalDurations[i] }));
export function observation(s) {
  const i = s.x.sky.completed;
  if (i < signals.length) return signals[i];
  const target = (s.x.seed + i) % 5;
  const [star, module, resource] = [
    ['Vega', 'gallery', 'chips'],
    ['Capella', 'cryo', 'helium'],
    ['Altair', 'stadium', 'oxygen'],
    ['Deneb', 'crucible', 'rare'],
    ['Sirius', 'flywheel', 'parts'],
  ][target];
  return {
    name: star + ' survey ' + (i - 5),
    art: module,
    modules: ['beacon', module],
    story:
      'An observatory on Earth has requested a new survey. Keep both facilities online until transmission ends.',
    cost: { [resource]: 20 + (i % 16) },
    duration: 60,
    reward: { credits: 250, science: 120, robots: 4 },
  };
}
export function skyStatus(s, g) {
  const m = observation(s);
  const missing = m.modules.filter((k) => !g.n[k]);
  const met = !m.test || m.test(s, g);
  const why = !g.online
    ? 'Restore life support and power'
    : missing.length
      ? 'Required modules offline'
      : !met
        ? 'Complete the field objective'
        : '';
  return { m, missing, met, why };
}
export function startObservation(s, g) {
  const sky = s.x.sky;
  if (sky.remaining || sky.completed >= 99999) return false;
  const { m, why } = skyStatus(s, g);
  if (why || !pay(s, m.cost)) return false;
  sky.remaining = m.duration;
  return true;
}
export function observe(s, g, emit) {
  const sky = s.x.sky;
  if (!sky.remaining) return;
  const { m, why } = skyStatus(s, g);
  if (why) return;
  sky.remaining--;
  if (sky.remaining) return;
  sky.completed++;
  if (m.reward) for (const [k, v] of Object.entries(m.reward)) add(s, k, v);
  emit(
    'award',
    m.name + ' complete · ' + (m.reward ? 'Survey payment received' : 'Permanent bonus unlocked'),
    s.buildings.find((b) => b.kind === m.art),
  );
}
