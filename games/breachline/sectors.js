import { sites } from './vault.js'
import { dist, PI } from './math.js'

// Each operation has its own road plan, insertion point, forward base and terrain.
// Horizontal and vertical runs are joined in sequence, with gaps between routes.
const charts = [
  [
    'North road',
    'pass',
    [34, 88],
    [49, 64],
    [76, 22],
    [],
    [
      [18, 87, 8],
      [49, 86, 5],
      [18, 55, 5],
      [48, 100, 6],
      [26, 40, 7],
      [58, 46, 6],
      [90, 82, 8],
      [9, 19, 8],
      [47, 14, 6],
      [97, 56, 6],
      [103, 15, 7],
      [68, 101, 7],
    ],
  ],
  [
    'Foundry quarter',
    'city',
    [14, 89],
    [47, 73],
    [83, 21],
    [
      [14, 98, 14, 52, 56, 52, 56, 14],
      [9, 73, 95, 73, 95, 31, 14, 31],
      [36, 98, 36, 21],
      [75, 87, 75, 14],
    ],
    [
      [5, 34, 5],
      [103, 88, 6],
    ],
  ],
  [
    'East freight terminal',
    'port',
    [81, 92],
    [73, 64],
    [35, 21],
    [
      [81, 97, 81, 13],
      [5, 64, 107, 64],
      [26, 15, 26, 64],
      [24, 35, 99, 35],
    ],
    [
      [11, 20, 6],
      [98, 44, 5],
    ],
  ],
  [
    'Alder ridge',
    'pass',
    [49, 64],
    [49, 64],
    [81, 23],
    [
      [49, 105, 49, 12],
      [12, 64, 100, 64],
      [20, 32, 83, 32, 83, 94],
      [48, 83, 98, 83],
    ],
    [
      [28, 79, 8],
      [68, 85, 6],
      [27, 45, 6],
      [63, 41, 7],
      [90, 56, 4],
      [12, 99, 8],
    ],
  ],
  [
    'Crownworks',
    'city',
    [14, 58],
    [31, 46],
    [91, 20],
    [
      [8, 58, 99, 58, 99, 24, 31, 24, 31, 91, 76, 91, 76, 22],
      [8, 45, 91, 45],
    ],
    [
      [49, 78, 7],
      [15, 29, 7],
      [95, 89, 5],
    ],
  ],
  [
    'Sulfur flats',
    'desert',
    [44, 93],
    [45, 64],
    [89, 16],
    [
      [44, 100, 44, 20, 93, 20],
      [5, 64, 108, 64],
      [92, 38, 92, 94, 21, 94],
    ],
    [
      [32, 82, 6],
      [56, 88, 7],
      [74, 45, 5],
      [8, 40, 6],
      [87, 80, 6],
    ],
  ],
  [
    'Flooded vault',
    'port',
    [95, 89],
    [81, 54],
    [20, 19],
    [
      [95, 93, 95, 53, 19, 53, 19, 12],
      [76, 96, 76, 34, 16, 34],
      [7, 76, 98, 76],
    ],
    [
      [40, 23, 7],
      [8, 94, 6],
    ],
  ],
  [
    'Sunfall airfield',
    'airstrip',
    [18, 89],
    [52, 73],
    [92, 23],
    [
      [18, 93, 18, 73, 91, 73, 91, 16],
      [10, 45, 100, 45],
      [52, 89, 52, 14],
    ],
    [
      [6, 71, 5],
      [36, 95, 8],
      [102, 38, 5],
    ],
  ],
  [
    'Salt channel',
    'port',
    [13, 78],
    [43, 64],
    [97, 25],
    [
      [13, 98, 13, 27, 94, 27, 94, 92],
      [5, 64, 108, 64],
      [38, 87, 38, 39, 99, 39],
    ],
    [
      [29, 50, 4],
      [76, 19, 5],
    ],
  ],
  [
    'Mirage basin',
    'desert',
    [91, 95],
    [79, 71],
    [15, 33],
    [
      [91, 99, 91, 73, 38, 73, 38, 36, 13, 36],
      [66, 94, 66, 18],
      [18, 52, 94, 52],
    ],
    [
      [78, 89, 6],
      [57, 59, 5],
      [94, 30, 6],
      [16, 81, 9],
      [53, 86, 6],
      [40, 22, 6],
    ],
  ],
  [
    'Cobalt quarry',
    'glacier',
    [60, 92],
    [57, 65],
    [48, 18],
    [
      [60, 101, 60, 65, 30, 65, 30, 33, 95, 33, 95, 62, 60, 62],
      [56, 69, 56, 18],
    ],
    [
      [44, 80, 9],
      [76, 82, 9],
      [20, 54, 7],
      [88, 49, 6],
      [48, 48, 6],
    ],
  ],
  [
    'Needle pass',
    'glacier',
    [93, 90],
    [68, 52],
    [21, 16],
    [
      [94, 99, 94, 78, 49, 78, 49, 53, 75, 53, 75, 30, 20, 30, 20, 10],
      [15, 54, 50, 54],
    ],
    [
      [92, 65, 8],
      [68, 66, 7],
      [37, 79, 7],
      [61, 42, 6],
      [41, 42, 6],
      [90, 42, 7],
      [29, 17, 6],
    ],
  ],
  [
    'Whitewater docks',
    'port',
    [22, 18],
    [27, 58],
    [88, 90],
    [
      [22, 12, 22, 92, 90, 92],
      [9, 58, 98, 58],
      [79, 22, 79, 92],
      [15, 39, 89, 39],
    ],
    [
      [10, 75, 5],
      [93, 25, 8],
    ],
  ],
  [
    'Polar battery',
    'airstrip',
    [89, 16],
    [65, 48],
    [17, 87],
    [
      [89, 10, 89, 49, 20, 49, 20, 98],
      [51, 11, 51, 92],
      [11, 76, 96, 76],
    ],
    [
      [33, 19, 8],
      [69, 88, 7],
      [98, 82, 7],
    ],
  ],
  [
    'Crown citadel',
    'city',
    [56, 99],
    [56, 72],
    [56, 13],
    [
      [56, 105, 56, 7],
      [17, 90, 95, 90, 95, 25, 17, 25, 17, 90],
      [9, 71, 104, 71],
      [36, 72, 36, 38, 76, 38, 76, 72],
    ],
    [
      [8, 48, 6],
      [100, 51, 5],
    ],
  ],
  [
    'Forward station',
    'pass',
    [49, 64],
    [49, 64],
    [76, 22],
    [],
    [
      [18, 87, 8],
      [49, 94, 6],
      [18, 55, 5],
      [26, 40, 7],
      [58, 36, 7],
      [90, 82, 8],
      [97, 56, 6],
    ],
  ],
]
charts.push(...sites.map((site) => site.chart))
export const regions = charts.map((c) => c[0])
export const dispatches = [
  [
    'Kestrel to Six. Our last evacuation train is trapped north of the pass. Take the gate and give us a landing zone.',
    'The train is through. We can send scouts into the foundry or chase the command convoy.',
  ],
  [
    'Vane has the passenger lists. Copy the uplink and burn the paper trail before his patrols lock us in.',
    'Our people are off the list. The air patrol has lost its orders.',
  ],
  [
    'The marshal sent his reserve commander east by truck. Stop the carrier at the docks.',
    'Their reserve crews have no orders. The road to the relay is open.',
  ],
  [
    'These are the only antennas high enough to reach the coast. Hold the ridge while our crews transmit.',
    'We have a signal. Vane is moving his landship into the old city.',
  ],
  [
    'Vane has turned the city into a fortress. Circle behind his landship and break the steam vents.',
    'The Directorate has fallen. The last radio burst came from across the salt flats.',
  ],
  [
    'Kael is buying the war with stolen fuel. Cut his convoy off at the refinery.',
    'The fuel column is gone. A driver gave us the vault coordinates.',
  ],
  [
    'The vault holds a navigation core. Get close under cover, then carry it back across the flooded yards.',
    'The core has the coordinates of every Covenant foundry.',
  ],
  [
    'Their launch rails are hot. Cross the runway, overload a generator for time and break the silo.',
    'The launch crew has abandoned the airfield. Our transports can fly again.',
  ],
  [
    'The dock crews are defecting. Signal their trucks and keep a shield over them until one gets clear.',
    'We have the crews. They know where Kael hides his war machine.',
  ],
  [
    'Kael can project a whole squadron into the dust. Track the real Widowmaker through the mirages.',
    'Kael is silent. Something in the ice has taken control of his remaining forces.',
  ],
  [
    'The Lattice is mining crystal to keep its carrier airborne. Capture the quarry before its collectors do.',
    'We have a sample. Every crystal repeats the same distress call.',
  ],
  [
    'That call belongs to our missing survey team. Trace the uplink through the switchbacks and erase their trail.',
    'The survey team is alive under the capital. Their flight codes are ours.',
  ],
  [
    'The second core can open the capital gates. Bring it north through the frozen shipping lanes.',
    'The gates answer to us. The carrier is turning toward the valley.',
  ],
  [
    'An ion battery is targeting the shelters. Hit it from the north before it fires.',
    'The shelters are intact. Six, the carrier is all that stands between us and home.',
  ],
  [
    'The Sovereign hangs over the city. Break its orbiting pylons and pull it out of the sky.',
    'The lights come back across the valley. The first train home leaves at dawn. Kestrel out.',
  ],
  [
    'Hold the forward station. The next wave will find us on a different front.',
    'The last dropship clears the perimeter.',
  ],
]

dispatches.push(...sites.map((site) => site.story))
export function layOut(g) {
  const [region, theme, start, pad, objective, paths, rocks] = charts[g.id]
  g.theme = theme
  g.region = region
  const place = (o, [x, y]) => Object.assign(o, { x, y })
  place(g.start, start)
  place(g.p, start)
  place(g.main, objective)
  place(g.pads[0], pad)
  if (paths.length) {
    g.roads = []
    for (const path of paths)
      for (let i = 2; i < path.length; i += 2) {
        const [x, y, X, Y] = path.slice(i - 2, i + 2)
        g.roads.push([(x + X) / 2, (y + Y) / 2, 8, Math.hypot(X - x, Y - y) + 7, x === X ? 0 : PI / 2])
      }
    place(g.pads[1], paths.at(-1).slice(-2))
    // One installation covers the approach, another protects the inner road.
    place(g.plants[0], [pad[0] + (pad[0] < 65 ? 10 : -10), pad[1] - 10])
    place(g.plants[1], [
      objective[0] + (objective[0] < 60 ? 15 : -15),
      objective[1] + (objective[1] < 50 ? 9 : -9),
    ])
    place(g.gate, [start[0] + (start[0] < 55 ? 11 : -11), start[1] + (start[1] < 55 ? 10 : -10)])
    place(g.pill, [pad[0] - 6, pad[1] - 6])
    place(g.factory, [objective[0] < 50 ? 76 : 31, objective[1] < 50 ? 27 : 82])
    if (g.id === 2) place(g.plants[1], [62, 31])
    if (g.id === 12) place(g.plants[2], [78, 24])
    if (g.id === 11) place(g.plants[1], [13, 25])
    if (g.id === 11) {
      place(g.intel, [74, 45])
      place(g.depot, [28, 29])
    }
    if (g.id === 14) {
      place(g.boss, [56, 49])
      place(g.plants[2], [80, 35])
    }
    if (g.id === 9) place(g.boss, [42, 48])
    if (g.id === 4) place(g.boss, [80, 52])
    if (theme === 'airstrip') {
      g.runway = g.id === 7 ? 52 : 51
      g.roads.push([g.runway, 54, 17, 98, 0])
      place(g.radar, [g.runway + 15, 24])
    }
    if (theme === 'port') {
      const water =
        g.id === 2
          ? [
              [48, 33, 9, 64],
              [63, 91, 9, 52],
            ]
          : g.id === 6
            ? [
                [52, 56, 12, 110],
                [69, 82, 8, 57],
              ]
            : g.id === 8
              ? [
                  [62, 56, 9, 110],
                  [79, 87, 9, 46],
                ]
              : [
                  [47, 56, 11, 110],
                  [65, 56, 8, 110],
                ]
      for (const [x, y, w, l] of water) g.water.push({ x, y, w, l })
      for (const [x, y] of g.id === 2
        ? [
            [48, 64],
            [63, 64],
          ]
        : g.id === 6
          ? [
              [52, 53],
              [52, 76],
              [69, 76],
            ]
          : g.id === 8
            ? [
                [62, 64],
                [79, 64],
                [62, 39],
              ]
            : [
                [47, 58],
                [65, 58],
                [47, 92],
                [65, 92],
              ]) {
        g.bridges.push(g.spawn('bridge', x, y, 245, 3.2, 0, { span: 1.65 }))
      }
    } else if (theme === 'glacier') {
      g.water.push({ x: 36, y: 57, w: 5, l: 72 })
      for (const y of [33, 54, 65]) g.bridges.push(g.spawn('bridge', 36, y, 200, 2.5))
      g.dam = g.spawn('dam', 36, 24, 180, 2.5)
    }
    // Fuel belongs to industrial corridors, away from the insertion point.
    for (const [j, o] of g.pipes.entries()) {
      o.x = (theme === 'airstrip' ? 26 : theme === 'port' ? 30 : 54) + (j % 10) * 1.62
      o.y = (g.id === 5 ? 61 : g.id === 8 ? 55 : 42) + Math.floor(j / 10) * 9
    }
  }
  if (g.site) {
    // Keep objective circles and the optional field cipher clear of scenery.
    g.nodes = g.site.points.map(([x, y]) => ({ x, y, r: 4, progress: 0 }))
    if (g.site.cache && !g.save.ciphers.includes(g.f)) {
      const [x, y] = g.site.cache
      g.cache = { x, y, r: 2.3 }
    }
    // Service pads are deliberately separate from pickup and detonation zones.
    if (g.id === 17) {
      place(g.pads[0], [60, 90])
      place(g.pads[1], [60, 20])
    }
    if (g.id === 19) place(g.pads[1], [73, 61])
    if (g.id === 20) {
      place(g.pads[0], [15, 40])
      place(g.pads[1], [51, 18])
    }
    if (g.id === 22) {
      place(g.pads[1], [50, 86])
      place(g.plants[2], [49, 16])
    }
    if (g.id === 23) {
      place(g.pads[0], [30, 92])
      place(g.pads[1], [90, 58])
      place(g.plants[0], [21, 45])
      place(g.plants[2], [75, 12])
    }
    if (g.id === 24) {
      place(g.pads[1], [18, 29])
      // One approach can silence the batteries. Leave the walker room to maneuver.
      place(g.plants[2], [28, 71])
      const batteries = g.units.filter((o) => o.kind === 'prism' && o !== g.gate)
      for (const [index, o] of batteries.entries())
        place(
          o,
          [
            [91, 20],
            [19, 17],
            [98, 85],
          ][index],
        )
    }
    if (g.id === 21)
      place(
        g.units.find((o) => o.kind === 'tunnel'),
        [31, 21],
      )
  }
  const avoid = [
    ...(g.nodes || []),
    g.cache,
    g.p,
    g.main,
    ...g.pads,
    ...g.plants,
    g.boss,
    g.home,
    g.depot,
    g.intel,
    ...(g.zones || []),
  ].filter(Boolean)
  const lane = (o) => g.trucks.length && Math.abs(o.y - 64) < o.r + 2
  const near = (o, a, buffer = 1) => dist(a, o) < (o.r || 0) + (a.r || 2) + buffer
  const conflicts = (o, margin = 1) =>
    avoid.some((a) => a !== o && near(o, a, a === g.p ? 6 : margin)) || lane(o)
  if (paths.length) {
    // Keep the approaches clear of incidental barricades and stranded spawns.
    const removed = new Set(
      g.units.filter(
        (o) => ['wall', 'mine', 'gridmine', 'fuel', 'crystal'].includes(o.kind) && conflicts(o, 2),
      ),
    )
    g.units = g.units.filter((o) => !removed.has(o))
    g.pipes = g.pipes.filter((o) => !removed.has(o))
    const fixed = [...avoid]
    for (const o of g.units) {
      if (avoid.includes(o) || !(o.building || o.kind === 'crate' || (o.team < 0 && o.speed))) continue
      const free = (q) =>
        !conflicts(q, 1.5) &&
        !fixed.some((a) => near(q, a, 0.5)) &&
        !g.water.some((b) => Math.abs(q.x - b.x) < b.w / 2 && Math.abs(q.y - b.y) < b.l / 2)
      if (!free(o))
        for (let k = 0; k < 90; k++) {
          const q = {
            x: o.x + Math.cos(k * 2.4) * (4 + k * 0.3),
            y: o.y + Math.sin(k * 2.4) * (4 + k * 0.3),
            r: o.r,
          }
          if (q.x > 4 && q.x < 108 && q.y > 4 && q.y < 108 && free(q)) {
            place(o, [q.x, q.y])
            break
          }
        }
      if (o.building) fixed.push(o)
    }
  }
  for (const [x, y, r] of rocks) {
    const q = { x, y, r }
    if (paths.length && (conflicts(q, 1) || g.units.some((o) => o.building && near(q, o, 0)))) continue
    g.cliffs.push(g.spawn('cliff', x, y, 1e7, r))
  }
  // Solid but destructible silhouettes define each district at street level.
  const landmark = (kind, x, y, r, a = 0) => {
    const q = { x, y, r }
    if (conflicts(q, 1) || g.units.some((o) => (o.solid || o.kind === 'truck') && near(q, o, 0))) return
    g.spawn(kind, x, y, kind === 'block' ? 230 : 115, r, 0, { solid: true, a })
  }
  if (theme === 'city') {
    for (let y = 12; y < 106; y += 13)
      for (let x = 10; x < 104; x += 12) {
        if (
          g.roads.some(
            ([X, Y, w, l, a]) =>
              Math.abs(x - X) < (a ? l : w) / 2 + 3 && Math.abs(y - Y) < (a ? w : l) / 2 + 3,
          )
        )
          continue
        landmark('block', x, y, 3.3)
      }
    if (g.id === 14) for (let x of [40, 71]) for (let y of [18, 32, 46, 60, 82]) landmark('bastion', x, y, 3)
  }
  if (theme === 'airstrip')
    for (const x of [g.runway - 16, g.runway + 16])
      for (const y of [15, 31, 59, 88]) landmark('hangar', x, y, 4.3)
  if (theme === 'port')
    for (const [j, b] of g.water.entries()) {
      for (let y of [17, 48, 82]) landmark('crane', b.x - b.w / 2 - 3, y, 2.4)
      for (let y = 11; y < 105; y += 8) landmark('cargo', b.x + b.w / 2 + 3 + (j % 2) * 0.8, y, 2.6, PI / 2)
    }
  if (theme === 'desert')
    for (let y of [19, 38, 85]) for (let x of [13, 25, 78, 95]) landmark('stack', x, y, 2.5)
  if (theme === 'glacier')
    for (let x of [12, 80, 99]) for (let y of [14, 41, 75]) landmark('bastion', x, y, 2.65)
}
