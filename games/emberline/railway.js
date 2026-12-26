// Route choices lock at departure and last until the next junction.
export const junction = (wave) => [2, 4, 7, 10].includes(wave);
export const district = (wave) => Math.floor((wave - 1) / 3);
export const routeId = (r) => district(r.wave) * 2 + ((r.routes >> district(r.wave)) & 1);
export const routes = [
  ['Sector Mine', 'Mine tunnel', 0, '+26 scrap', 'Hold Cruise to catch the ore trolley.', '#74ecf6'],
  ['Red Shift', 'Bridge out', 1, '+1 cinder', 'Race over a crumbling trestle. More bombers.', '#ffd373'],
  ['Ice Terminal', 'Icy descent', -1, '+38 shield', 'Brake before the frozen switch.', '#a8d9ff'],
  [
    'Dock 17',
    'Rescue stop',
    -1,
    '+8 passengers',
    'Slow at the platform. Each rescue pays 32 scrap.',
    '#f3a7d1',
  ],
  ['Copper Stack', 'Runaway', 1, '+32 scrap', 'Outrun a rockfall. Brutes patrol this line.', '#ff9555'],
  [
    'Relay District',
    'Signal tunnel',
    0,
    '+1 cinder',
    'Match the signal at Cruise. Siphons drain shields and delay Burst.',
    '#bc9aff',
  ],
  [
    'Blackwater',
    'Rescue stop',
    -1,
    '+12 passengers',
    'Brake for the last ferry. Rescue pays 48 scrap.',
    '#ffb971',
  ],
  ['Reactor Span', 'Bridge out', 1, '+2 cinders', 'Cross the burning span before it falls.', '#fe847b'],
];
export function switchLine(r, branch) {
  if (r.stage !== 'station' || !junction(r.wave) || ![0, 1].includes(branch)) return false;
  const bit = 1 << district(r.wave);
  r.routes = branch ? r.routes | bit : r.routes & ~bit;
  return true;
}
export const trades = [
  [
    'Mechanic',
    'Rebuild',
    'Rivet kit',
    'Restore 60 hull here, even from zero, and seal leaks.',
    ['+30 hull', 'Armour for 7s', 'Also repair neighbours'],
  ],
  [
    'Firefighter',
    'Deluge',
    'Water cannon',
    'Put out all fires and prevent ignition for 4s.',
    ['+3s protection', 'Cool frozen cars', 'Heal 30 per burning car'],
  ],
  [
    'Inventor',
    'Drone',
    'Maintenance drone',
    'Deploy a repair drone and a turret for 6s.',
    ['+3s flight', 'Double repairs', 'Double turret power'],
  ],
  [
    'Conductor',
    'Override',
    'Remote relay',
    'Overclock all cars for 4s and brake instantly for 2s.',
    ['+2s overclock', 'Refresh Burst', 'Instant shifts for 6s'],
  ],
];
export const tools = [
  ['Overdrive', 'Double output across the train for 5s.'],
  ['Volley', 'Strike every target for 65 damage.'],
  ['Blizzard', 'Freeze the swarm for 5s.'],
  ['Tempest', 'Arc for 100 damage per foe.'],
  ['Barrier', 'Gain 65 shield and block attacks for 3s.'],
  ['Refit', 'Mend 40 hull on every car.'],
  ['Firestorm', 'Scorch the swarm for 6s.'],
  ['Recycle', 'Forge 16 scrap.'],
  ['Killshot', 'Focus 280 damage on the strongest enemy.'],
];
export const links = [
  [2, 3, 'Shatter', 'Arc tower deals triple damage to chilled foes.'],
  [4, 5, 'Feedback', 'Excess Med bay healing becomes shield.'],
  [6, 7, 'Payload', 'Spend 1 scrap per missile for double damage.'],
  [1, 1, 'Crossfire', 'Both Vulcans fire 40% faster.'],
  [0, 8, 'Live rail', 'Spend 2 flux to fire a second rail slug.'],
];
export function pairing(a, b) {
  return links.findIndex(([x, y]) => (a === x && b === y) || (a === y && b === x));
}
export function connections(cars) {
  return cars.map((c, i) => pairing(c.type, cars[i + 1]?.type));
}
export function discover(s) {
  const r = s.run;
  const old = s.discovered;
  for (const link of connections(r.cars)) if (link >= 0) r.report.links |= 1 << link;
  s.discovered |= r.report.links;
  return s.discovered & ~old;
}
export function shunt(r, from, to) {
  if (
    r.stage !== 'station' ||
    from === to ||
    ![from, to].every((n) => Number.isInteger(n) && n > 0 && n < r.cars.length)
  )
    return false;
  r.cars.splice(to, 0, ...r.cars.splice(from, 1));
  return true;
}
export function prepare(s, i, training) {
  if (s.run || !Number.isInteger(i) || !trades[i]) return false;
  if (training) {
    const price = 2 + 3 * s.training[i];
    if (s.training[i] >= 3 || s.cinders < price) return false;
    s.training[i]++;
    s.cinders -= price;
  }
  s.trade = i;
  return true;
}
export const output = (rank) => 1 + (rank - 1) * 0.4;
export const mintYield = (rank) => 14 + 8 * rank;
export const baseDamage = [0, 6, 9, 11, 0, 0, 28, 0, 36];
export const interval = (c) =>
  c.type === 3 && c.path === 2 ? 0.76 : [0, 0.43, 1.35, 1.22, 2.4, 3, 2.15, 0, 1.54][c.type];
export function specs(c, rank = c.rank, tempo = 1) {
  const n = output(rank),
    kind = c.type,
    rate = Number((interval(c) / tempo).toFixed(2));
  const num = (x) => Number(x.toFixed(1));
  return kind === 0
    ? (26 + rank * 10) * (c.path === 2 ? 2 : 1) + ' burst damage'
    : kind === 7
      ? mintYield(rank) + ' scrap per stop'
      : kind === 4
        ? num(n * (c.path === 2 ? 8 : 4)) + ' shield / ' + rate + 's'
        : kind === 5
          ? num(n * 10) + ' hull / ' + rate + 's'
          : num(baseDamage[kind] * n) + ' damage / ' + rate + 's';
}
export const speedName = (gear) => ['Slow', 'Cruise', 'Fast'][gear + 1];
export const bossPlan = [
  ['Wing armour', 'Dive', 'Peck', 'Shrike dives onto a roof. Move the train to shake it off.'],
  ['Ice crown', 'Ice lock', 'Whiteout', 'The Winter Queen freezes cars. Send the engineer to thaw them.'],
  [
    'Storm heart',
    'Chain strike',
    'Thunder roll',
    'Thunderhead drains shields. Dodge the lightning and brace for a second strike.',
  ],
  ['Boiler', 'Broadside', 'Ram', 'Change speed to evade the rival train’s ram.'],
];
