// Original sectors and Iron Tide keep their save indices. Each theater adds
// two field assignments and a classified recovery behind its own cipher.
export const branchStart = (f) => 16 + f * 3
export const branches = ['Iron', 'Obsidian', 'Aegis']
export const sites = [
  {
    name: 'Last Freight',
    mode: 'rescue',
    type: 'Crew recovery',
    goal: 'Find the stranded crews',
    par: 51,
    brief:
      'Hold inside three rescue circles, then carry the rail crews back to the drop. Each rescue draws pursuers.',
    story: [
      'The last train came through empty. Three crews jumped before the bridge collapsed. Pick them up before Vane seals the cutting.',
      'A rescued machinist marked three cooling valves on our map. Without those, the entire forge goes dark.',
    ],
    chart: [
      'Cutting 17',
      'pass',
      [20, 94],
      [49, 65],
      [86, 22],
      [
        [20, 101, 20, 65, 86, 65, 86, 12],
        [10, 33, 86, 33],
        [49, 91, 49, 22],
        [20, 94, 68, 94, 68, 65],
      ],
      [
        [10, 76, 6],
        [35, 79, 8],
        [56, 80, 6],
        [74, 49, 7],
        [34, 47, 6],
        [67, 15, 7],
        [97, 38, 6],
      ],
    ],
    points: [
      [20, 65],
      [49, 33],
      [86, 65],
    ],
    cache: [68, 94],
    clue: 'Follow the southern road east from your drop to the bend.',
  },
  {
    name: 'Fuse Alley',
    mode: 'demolition',
    type: 'Demolition',
    goal: 'Prime the cooling valves',
    par: 49,
    brief:
      'Stop inside each valve circle to arm a charge. When the last one locks, race back to extraction before the blast.',
    story: [
      'Every track in the capital runs through this forge. Plant charges at all three valves. Leave the main furnace to us.',
      'The furnace cracked open. Something with four sets of tracks drove out of the fire.',
    ],
    chart: [
      'Copper quarter',
      'city',
      [92, 90],
      [60, 68],
      [22, 19],
      [
        [92, 100, 92, 20, 22, 20, 22, 90, 92, 90],
        [10, 68, 104, 68],
        [60, 98, 60, 20],
        [22, 42, 92, 42],
      ],
      [
        [11, 35, 5],
        [79, 10, 5],
        [102, 82, 5],
      ],
    ],
    points: [
      [60, 68],
      [22, 42],
      [92, 42],
    ],
    cache: [22, 90],
    clue: 'Trace the bottom boulevard to its western corner.',
  },
  {
    name: 'Anvil Zero',
    mode: 'recover',
    type: 'Vault I',
    goal: 'Disable the Ram',
    par: 56,
    brief:
      'Cut power to break the Ram’s armor, dodge its shock fronts and secure the wreck before its crew recovers it.',
    story: [
      'That hull survived a furnace. Its magnetic shoes are drawing current straight from the grid. Pull the plug.',
      'We found a second stencil beneath the soot. A courier in the salt flats has the rest of these designs.',
    ],
    chart: [
      'Foundry bowl',
      'desert',
      [54, 98],
      [54, 70],
      [58, 14],
      [
        [54, 100, 54, 13],
        [17, 70, 91, 70, 91, 39, 17, 39, 17, 70],
        [30, 22, 82, 22],
        [34, 81, 69, 81],
      ],
      [
        [24, 54, 5],
        [80, 54, 6],
        [39, 14, 6],
        [10, 95, 6],
      ],
    ],
    points: [[54, 39]],
  },
  {
    name: 'Dead Air',
    mode: 'listen',
    type: 'Signals intercept',
    goal: 'Record the transmissions',
    par: 54,
    brief:
      'Stop firing inside each receiver circle. Weapons noise breaks the recording. Cloak to stay out of sight.',
    story: [
      'A courier is using abandoned weather stations to send bursts of numbers. We need three clean recordings.',
      'The numbers are fuel stops. We can trail the courier if we keep moving.',
    ],
    chart: [
      'Glass dunes',
      'desert',
      [16, 17],
      [52, 45],
      [93, 87],
      [
        [16, 9, 16, 88, 52, 88, 52, 45, 96, 45],
        [16, 17, 73, 17, 73, 88, 99, 88],
        [16, 61, 98, 61],
        [12, 32, 34, 32],
      ],
      [
        [32, 49, 5],
        [41, 75, 7],
        [62, 29, 6],
        [87, 29, 7],
        [83, 76, 5],
      ],
    ],
    points: [
      [16, 61],
      [52, 88],
      [73, 17],
    ],
    cache: [34, 32],
    clue: 'Look for a short dead end southeast of insertion.',
  },
  {
    name: 'Burn Window',
    mode: 'sprint',
    type: 'Fuel run',
    goal: 'Cross the ignition gate',
    par: 30,
    brief:
      'Drive through the gates in sequence. The first gate starts the fuel clock. Each new gate gives you more time and a fresh boost.',
    story: [
      'The courier burned every reserve tank behind her. Ride the last pressure wave and hit every refueling gate.',
      'The runway ends at a painted wall. The heat trail goes straight through it.',
    ],
    chart: [
      'Afterburn strip',
      'airstrip',
      [15, 92],
      [51, 69],
      [91, 17],
      [
        [15, 98, 15, 69, 91, 69, 91, 18, 51, 18, 51, 92],
        [15, 40, 103, 40],
        [15, 92, 93, 92],
      ],
      [
        [27, 81, 6],
        [75, 80, 6],
        [26, 21, 5],
        [101, 55, 5],
      ],
    ],
    points: [
      [15, 69],
      [51, 69],
      [51, 40],
      [91, 40],
      [91, 69],
      [91, 92],
    ],
    cache: [51, 92],
    clue: 'Search the south end of the runway before the first gate.',
  },
  {
    name: 'False Horizon',
    mode: 'recover',
    type: 'Vault II',
    goal: 'Track the Nightjar',
    par: 55,
    brief:
      'Track the real skimmer among the echoes. Its copies have no health bar. Close in on the wreck to recover it.',
    story: [
      'There are six identical radar returns and one pilot. Only a real hull can bleed coolant. Watch for sparks.',
      'The pilot traded us her transponder. Its final destination is a weather station north of the ice shelf.',
    ],
    chart: [
      'Mirage loop',
      'airstrip',
      [88, 94],
      [80, 61],
      [25, 23],
      [
        [88, 101, 88, 33, 25, 33, 25, 94, 88, 94],
        [16, 61, 98, 61],
        [25, 44, 51, 44, 51, 15],
        [66, 93, 66, 73],
      ],
      [
        [11, 27, 6],
        [34, 79, 6],
        [100, 73, 6],
        [74, 18, 5],
      ],
    ],
    points: [[51, 44]],
  },
  {
    name: 'Thunder Snow',
    mode: 'ground',
    type: 'Storm control',
    goal: 'Ground the lightning',
    par: 48,
    brief:
      'Stand inside a conductor until the storm targets you. Dodge out before impact. Ground three bolts to clear the pass.',
    story: [
      'The weather station is a lightning gun. Make it strike its own conductors. The red ring is your cue to move.',
      'The sky has gone quiet. Three charge cells are still sending a pulse down to the harbor.',
    ],
    chart: [
      'Induction shelf',
      'glacier',
      [93, 15],
      [67, 54],
      [14, 88],
      [
        [93, 10, 93, 86, 50, 86, 50, 33, 14, 33, 14, 96],
        [9, 54, 102, 54],
        [21, 65, 93, 65],
        [67, 54, 67, 18],
      ],
      [
        [76, 36, 7],
        [58, 17, 6],
        [23, 44, 5],
        [77, 75, 6],
        [55, 98, 6],
      ],
    ],
    points: [
      [93, 54],
      [50, 33],
      [21, 65],
    ],
    cache: [67, 18],
    clue: 'A spur north of the landing zone ends at the signal.',
  },
  {
    name: 'Cold Circuit',
    mode: 'battery',
    type: 'Reactor siege',
    goal: 'Recover a charge cell',
    par: 50,
    brief:
      'Drive through charge cells to collapse the command shield. Each cell gives a 16-second firing window. Return to any recharged cell if the shield rises.',
    story: [
      'The port is running on stolen cells. Take one to reverse the current and bring down the command shield.',
      'A machine beneath the harbor just answered. Its leg servos have been running under the ice for years.',
    ],
    chart: [
      'Indigo harbor',
      'port',
      [15, 92],
      [30, 58],
      [90, 25],
      [
        [15, 103, 15, 58, 90, 58, 90, 13],
        [15, 92, 90, 92, 90, 58],
        [30, 92, 30, 21],
        [78, 92, 78, 25, 90, 25],
      ],
      [
        [11, 23, 6],
        [99, 70, 6],
        [13, 76, 5],
        [100, 39, 5],
      ],
    ],
    points: [
      [30, 58],
      [78, 58],
      [78, 25],
    ],
    cache: [30, 21],
    clue: 'Take the west quay north past the landing zone.',
  },
  {
    name: 'Nine Lives',
    mode: 'recover',
    type: 'Vault III',
    goal: 'Bring down the Seraph',
    par: 68,
    brief:
      'Destroy the shield drones before attacking the walker. A second escort launches at half hull. Recover the wreck.',
    story: [
      'There are no pilots down here. Its drones are trying to rebuild the carrier. Bring the machine back intact.',
      'The missing pilots are home. The machines they left behind now answer to us.',
    ],
    chart: [
      'Underice yard',
      'city',
      [18, 87],
      [42, 68],
      [88, 14],
      [
        [18, 96, 18, 29, 87, 29, 87, 87, 18, 87],
        [9, 68, 103, 68],
        [42, 98, 42, 14],
        [18, 48, 87, 48],
        [70, 88, 70, 29],
      ],
      [
        [10, 10, 6],
        [102, 34, 6],
        [34, 79, 4],
      ],
    ],
    points: [[70, 48]],
  },
]
export const projects = [
  ['Heat sink', 'Boost to convert up to 35 heat into shield charge.', 1, 16],
  ['Rivet gun', 'Heavy mount · Bolts stick to armor and burst a moment later.', 3, 17, 14],
  ['Ghost relay', 'A manual hack cloaks your vehicle for five seconds.', 1, 19],
  ['Razor fan', 'Light mount · Five flechettes shred targets at close range.', 3, 20, 15],
  ['Flux loop', 'Every fourth kill restores 35 energy and sends out an EMP.', 1, 22],
  ['Gravity well', 'Utility or medium · Pulls enemy units together before collapsing.', 3, 23, 16],
  ['Phoenix', 'Survive one fatal hit per sortie with a repair and a brief shield.', 0, null],
].map(([name, info, cost, requires, weapon]) => ({ name, info, cost, requires, weapon }))

export const aceWeapon = (n) => (n > 15 ? n - 2 : n - 1)
export const projectReady = (s, i) =>
  i === 6 ? [18, 21, 24].every((n) => s.wins.includes(n)) : s.wins.includes(projects[i].requires)
export const costOf = (s, i) => Math.ceil(projects[i].cost * (s.trees[2] === 4 ? 0.5 : 1))
export function study(s, i) {
  const p = projects[i]
  if (!p || !projectReady(s, i)) return false
  if (!s.research.includes(i)) {
    if (s.plans < costOf(s, i)) return false
    s.plans -= costOf(s, i)
    s.research.push(i)
    if (p.weapon !== undefined && !s.gear.includes(p.weapon)) s.gear.push(p.weapon)
  } else if (p.weapon !== undefined) return false
  if (p.weapon === undefined) s.protocol = s.protocol === i ? -1 : i
  return true
}
export function siteOpen(s, id) {
  const site = sites[id - 16]
  if (!site) return false
  const f = Math.floor((id - 16) / 3),
    base = branchStart(f)
  if (s.wins.includes(id)) return true
  if (id === base) return s.wins.includes(f * 5) || (f > 0 && s.wins.includes(base - 1))
  if (id === base + 1) return s.wins.includes(base)
  return s.wins.includes(base) && s.wins.includes(base + 1) && s.ciphers.includes(f)
}
export const siteCode = (id) =>
  ['I', 'O', 'A'][Math.floor((id - 16) / 3)] + '–' + ['01', '02', 'X'][(id - 16) % 3]
