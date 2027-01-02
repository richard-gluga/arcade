import { sites, siteOpen } from './vault.js'
// Socket letters are light, medium, heavy and utility. A weapon can fit several sockets.
export const weapons = [
  ['Vulcan', 'L', 2, 3, 3, 0.085, 8, 2, 'Rapid fire against troops and shields. Weak against armor.'],
  ['120 mm', 'H', 9, 4, 6, 0.91, 86, 17, 'Heavy shells with splash and knockback. Lead moving targets.'],
  ['Rocket pod', 'LM', 4, 3, 5, 2.2, 16, 20, 'Six unguided rockets in a tight salvo.'],
  ['Acid spray', 'LU', 2, 3, 2, 0.19, 8, 3, 'Corrodes armor for 8 seconds. Short range.'],
  ['Railgun', 'H', 7, 12, 8, 1.65, 170, 35, 'Charges, then pierces everything in a straight line.'],
  ['Flak', 'M', 5, 4, 4, 0.45, 34, 8, 'Proximity airburst shreds troops, missiles and aircraft.'],
  ['Seeker', 'M', 5, 6, 4, 1.45, 106, 19, 'Guided missile. Ideal for mobile targets.'],
  ['Siege mortar', 'H', 10, 3, 6, 2.3, 162, 26, 'Arcing shell. Aim at the ground beyond walls.'],
  ['Mine layer', 'U', 3, 1, 1, 1.8, 170, 4, 'Drops a proximity charge at your tracks.'],
  ['Flamer', 'M', 5, 3, 6, 0.1, 12, 2, 'Wide cone ignites ground and clears garrisons.'],
  ['Prism', 'MH', 4, 9, 7, 0.08, 5, 2, 'Stay on one target to amplify the beam.'],
  ['Tesla coil', 'H', 8, 11, 9, 1.14, 80, 24, 'Chain stun ignores shields and leaps to three targets.'],
  ['Vampire', 'H', 8, 10, 9, 1, 82, 21, 'Prototype Tesla converts 15% of damage to shields.'],
  ['Hydra', 'H', 9, 4, 6, 2.1, 150, 23, 'Prototype mortar scatters three live mines.'],
  [
    'Rivet gun',
    'H',
    8,
    6,
    7,
    0.84,
    48,
    14,
    'Bolts stick for 0.9s, then detonate. Hit a moving target to carry a blast into its squad.',
  ],
  [
    'Razor fan',
    'L',
    3,
    4,
    4,
    0.53,
    16,
    9,
    'Five flechettes per trigger pull. Close the distance to land the full spread.',
  ],
  [
    'Gravity well',
    'MU',
    4,
    5,
    4,
    3.4,
    118,
    22,
    'Folds infantry and armor into a singularity. Collapses after 1.5s.',
  ],
].map(([name, slot, weight, draw, heat, delay, damage, cost, info]) => ({
  name,
  slot,
  weight,
  draw,
  heat,
  delay,
  damage,
  cost,
  info,
}))
export const skills = [
  ['Ram boost', 7, 15, 'Burst forward through light vehicles.'],
  ['Point defense', 17, 26, 'Intercept incoming ordnance for 6s.'],
  ['Armor surge', 12, 22, 'Reflect the next heavy hit as shrapnel.'],
  ['Phase cloak', 18, 32, 'Break lock until firing or collision.'],
  ['Nanite repair', 24, 40, 'Repair 40% over 4s. Weapons offline.'],
  ['Overclock', 19, 32, 'Double fire rate without heat for 5s. Brief slowdown follows.'],
  ['Orbital strike', 22, 46, 'Designate a blast after 3s. Disable enemy radar first.'],
  ['EMP', 16, 35, 'Disarm nearby electronics for 4s.'],
  ['Drone bay', 22, 32, 'Launch gun, repair and siphon drones.'],
  ['Decoy', 15, 20, 'Draw fire with a false hull signature.'],
  ['Pulse scan', 12, 15, 'Reveal mines, stealth, cables and weak points.'],
]
export const modules = [
  ['Stock drive', 'No change to mobility.', 0, 0, 0],
  ['Crusher treads', 'Breach walls and traps.', 3, 0, 1],
  ['Stabilizers', 'Remove movement spread.', 1, 3, 0],
  ['Amphibious jets', 'Cross water safely.', 1, 2, 2],
  ['Stock plating', 'Standard protection.', 0, 0, 0],
  ['Sloped composite', 'Tougher front, fragile rear.', 3, 0, 0],
  ['Reactive mesh', 'Resist blasts. Vulnerable to beams.', 2, 1, 1],
  ['Crystal plate', 'Heal in crystal fields.', 1, 3, 0],
  ['Stock core', 'Standard hardpoints.', 0, 0, 0],
  ['Medium socket', 'Replace first light socket. Slower drive.', 3, 1, 1],
  ['Utility rig', 'Add a utility socket. Slower drive.', 3, 1, 0],
  ['Unstable core', 'Extra output. Boost inflicts heat.', 1, -5, -3],
]
export const mods = ['Autoloader', 'Thermite', 'Smart link', 'Capacitor']
export const modInfo = ['Reload 20% faster', 'Ignite on impact', 'Aim at nearby infantry', 'Brief EMP stun']
export const trees = [
  ['Vanguard', 'Rear criticals', 'Faster promotions', 'Heroic shields', 'Double ram damage'],
  ['Tactician', 'Quicker hacks', 'Longer hijacks', 'Shorter drops', 'Faster orbital fire'],
  ['Scavenger', 'Extra salvage', 'Second wind', 'Wider radar', 'Half blueprint cost'],
]
export const hulls = [
  [
    'Vanguard',
    'Main battle tank',
    'HLU',
    480,
    9,
    4.2,
    20,
    17,
    17,
    [1, 2, 3],
    [4, 1],
    'Pivot tracks crush infantry and breach concrete.',
    0,
  ],
  [
    'Jackal',
    'Recon buggy',
    'LU',
    235,
    16,
    7,
    9,
    10,
    10,
    [0, 3],
    [3, 10],
    'Wide radar, evasion at speed and double hack speed.',
    0,
  ],
  [
    'Bastion',
    'Combat APC',
    'LLUU',
    385,
    11,
    5.2,
    16,
    18,
    15,
    [2, 0, 3, 8],
    [8, 4],
    'Double hacks, repair aura and automatic sentry drops.',
    0,
  ],
  [
    'Manta',
    'Hover skimmer',
    'MMU',
    220,
    14,
    6,
    16,
    22,
    17,
    [5, 6, 8],
    [7, 3],
    'Strafe over water and mines with a 160 HP shield.',
    800,
  ],
  [
    'Atlas',
    'Assault walker',
    'MMH',
    520,
    8,
    3.9,
    25,
    24,
    21,
    [9, 5, 4],
    [5, 4],
    'Walk and fire over cover. Boost to jump cliffs.',
    1200,
  ],
  [
    'Kestrel',
    'Low-alt gunship',
    'MML',
    255,
    15,
    6.5,
    14,
    20,
    16,
    [6, 5, 0],
    [1, 5],
    'Fly over obstacles. Watch heat and avoid flak.',
    1550,
  ],
  [
    'Goliath',
    'Mammoth siege',
    'HHMMU',
    790,
    6,
    2.9,
    36,
    30,
    30,
    [1, 7, 5, 6, 3],
    [2, 4],
    'Dual reactors and linked guns. Slow redeployment.',
    2100,
  ],
  [
    'Ram',
    'Line breaker',
    'HMU',
    620,
    8.1,
    3.9,
    26,
    22,
    22,
    [1, 2, 8],
    [2, 4],
    'Four track pods break walls. Boost releases a shock wave that stuns and damages nearby enemies.',
    -1,
  ],
  [
    'Nightjar',
    'Infiltration skimmer',
    'LLU',
    260,
    16,
    7.5,
    14,
    18,
    16,
    [0, 2, 3],
    [10, 5],
    'Skims water and mines. Boost leaves a decoy and cloaks you for three seconds. Double hack speed.',
    -1,
  ],
  [
    'Seraph',
    'Quadruped carrier',
    'MLU',
    435,
    10,
    5.5,
    19,
    23,
    20,
    [6, 0, 8],
    [7, 4],
    'Steps over low walls. Two autonomous gun drones orbit the hull and rebuild after destruction.',
    -1,
  ],
].map(([name, role, slots, hp, speed, traverse, mass, power, thermal, guns, active, info, price]) => ({
  name,
  role,
  slots,
  hp,
  speed,
  traverse,
  mass,
  power,
  thermal,
  guns,
  active,
  info,
  price,
}))
export function sockets(id, kit) {
  let slots = hulls[id].slots
  return kit.parts[2] === 9 ? slots.replace('L', 'M') : kit.parts[2] === 10 ? slots + 'U' : slots
}
export function budget(id, kit) {
  const h = hulls[id],
    load = kit.guns.filter((i) => i >= 0).map((i) => weapons[i]),
    parts = kit.parts.map((i) => modules[i])
  return ['weight', 'draw', 'heat'].map((key, i) => [
    load.reduce((n, w) => n + w[key], 0) + parts.reduce((n, m) => n + m[i + 2], 0),
    [h.mass, h.power, h.thermal][i],
  ])
}
export function fits(id, kit) {
  const slots = sockets(id, kit)
  return (
    kit.guns.length === slots.length &&
    kit.guns[0] >= 0 &&
    kit.guns.every((w, i) => w === -1 || weapons[w]?.slot.includes(slots[i])) &&
    budget(id, kit).every(([used, cap]) => used <= cap)
  )
}
export const factions = [
  [
    'Iron Directorate',
    'Marshal Vane',
    'Anvil',
    'Dreadnought',
    'Steam lines feed heavy armor. Overload boilers or derail the supply train.',
    'Destroy both rear vents to breach the landship.',
  ],
  [
    'Obsidian Covenant',
    'Archon Kael',
    'Vesper',
    'Widowmaker',
    'Hidden cells deploy ambushes. Burn tunnels and turn cloak fields.',
    'Scan for the real stalker among its holograms.',
  ],
  [
    'Aegis Lattice',
    'Unit 00-OPTIMA',
    'Unit 09-AEGIS',
    'Sovereign',
    'Linked prisms amplify damage. Hack a pylon to suppress all shields.',
    'Break the four orbiting pylons before attacking the carrier.',
  ],
]
export const missions = [
  [
    'Breaker Pass',
    'Base cracker',
    'Silence the gate cannon',
    'Silence the gate gun, defend the landing zone and cut a turbine to expose the command center.',
  ],
  [
    'Dead Letter',
    'Deep recon',
    'Hack the intel node',
    'Hack the uplink, overload the depot and return to drop before lockdown.',
    'air',
  ],
  [
    'Red Freight',
    'Interception',
    'Intercept the commander',
    'Hunt the command carrier before it escapes along the east highway.',
    'armor',
  ],
  [
    'Sentry Hill',
    'Hold the line',
    'Protect the relay',
    'Survive three assaults. Spend field requisition on defenses between waves.',
  ],
  ['Iron Crown', 'Landship', 'Destroy the Dreadnought', factions[0][5]],
  [
    'Cinder Run',
    'Convoy ambush',
    'Stop the supply column',
    'Destroy three trucks before they cross the valley. Fire travels along the pipeline.',
  ],
  [
    'Black Vault',
    'Core heist',
    'Tether the core',
    'Hack the lab, then carry its core to drop. Expect slower movement, no cloak and a full response.',
    'armor',
  ],
  [
    'Glass Hammer',
    'Doomsday clock',
    'Destroy the missile silo',
    'Overload generators to reset the launch sequence.',
    'air',
  ],
  [
    'Long Shadow',
    'Convoy escort',
    'Escort the trucks',
    'Signal stop or go and stay close to share capacitor shielding. Bring one truck across.',
  ],
  ['Veil of Ash', 'Stalker', 'Destroy the Widowmaker', factions[1][5]],
  [
    'Cold Claim',
    'Scrapyard',
    'Capture crystal sectors',
    'Stand inside a ring to claim it. Race enemy collectors to 100 resources.',
  ],
  [
    'Ghost Signal',
    'Deep recon',
    'Hack the intel node',
    'Hack the uplink, overload the depot and return before lockdown.',
    'air',
  ],
  [
    'White Night',
    'Core heist',
    'Tether the core',
    'Steal the lab core and return to drop under red alert.',
    'armor',
  ],
  ['Last Light', 'Doomsday clock', 'Destroy the ion array', 'Overload relays to reset the countdown.'],
  ['Sky Burial', 'Orbital carrier', 'Destroy the Sovereign', factions[2][5]],
  [
    'Iron Tide',
    'Endless gauntlet',
    'Clear the wave',
    'Survive across shifting sectors. Choose an augment or extract with your accumulated bounty.',
  ],
].map(([name, type, goal, brief, effect], i) => ({
  name,
  type,
  goal,
  brief,
  effect,
  f: minFaction(i),
  mode: [
    'siege',
    'intel',
    'hunt',
    'hold',
    'boss',
    'ambush',
    'heist',
    'clock',
    'escort',
    'boss',
    'scrap',
    'intel',
    'heist',
    'clock',
    'boss',
    'endless',
  ][i],
}))
missions.push(...sites.map((site, i) => ({ ...site, f: Math.floor(i / 3) })))
function minFaction(i) {
  return Math.min(2, Math.floor(i / 5))
}
export const contracts = ['Ion storms', 'Elite engineers', 'Volatile ammo', 'No repair crates']
export const factors = [0.2, 0.3, 0.4, 0.5]
export const par = [
  65,
  75,
  26,
  100,
  120,
  32,
  80,
  55,
  75,
  120,
  60,
  75,
  70,
  55,
  135,
  90,
  ...sites.map((site) => site.par),
]
export const challenges = (id) => [
  'Finish in ' + par[id] + ' seconds',
  'Hack two structures',
  'Jackal or Bastion only',
]
export const available = (s, n) =>
  n >= 16
    ? siteOpen(s, n)
    : n === 15 ||
      n === 0 ||
      s.wins.includes(n) ||
      (n % 5 === 3 ? [n - 1, n - 2] : [n - (n % 5 === 2 ? 2 : 1)]).some((i) => s.wins.includes(i))
export const rank = (x) => Math.min(10, 1 + Math.floor(Math.sqrt(x / 75)))
export function doctrine(s, f) {
  let hist = s.history.filter((a) => a[0] === f || Math.abs(a[0] - f) === 1)
  const sum = (i) => hist.reduce((n, a) => n + a[i], 0)
  const weights = [sum(1), sum(2), sum(3), sum(4)]
  return Math.max(...weights) > 0 ? weights.indexOf(Math.max(...weights)) + 1 : 0
}
export const counters = [
  'Standard patrol',
  'EMP traps & flak',
  'Sensors & firewalls',
  'Mobile SAM network',
  'Reactive reinforcements',
]
export const digits = (n) => String(n).padStart(2, '0')
export const clock = (n) => digits(Math.floor(n / 60)) + ':' + digits(Math.floor(n % 60))
