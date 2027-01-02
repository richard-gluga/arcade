import { sin, cos, dist, clamp, random, min, abs, floor, PI } from './math.js'
import { missions, factions, doctrine, hulls } from './data.js'

export const names = {
  plant: 'Turbine',
  tower: 'Cannon',
  pill: 'Pillbox',
  aa: 'SAM site',
  spire: 'Obelisk',
  radar: 'Radar',
  factory: 'Factory',
  barracks: 'Barracks',
  helipad: 'Helipad',
  refinery: 'Refinery',
  switch: 'Rail switch',
  repair: 'Repair depot',
  veil: 'Cloak field',
  tunnel: 'Tunnel',
  relay: 'Grid relay',
  pylon: 'Shield pylon',
  prism: 'Prism array',
  intel: 'Uplink',
  lab: 'Research lab',
  depot: 'Depot',
  sensor: 'Sensor',
  silo: 'Crystal silo',
  hq: 'Command',
  clock: 'Warhead',
  home: 'Your relay',
  dummy: 'Turbine',
}
export const producers = ['factory', 'barracks', 'helipad', 'tunnel']
export const guns = ['tower', 'aa', 'pill', 'spire', 'prism']
export const generators = ['plant', 'relay']
export const cover = ['cliff', 'wall', 'dam', 'bridge']
export const hackable = (o) =>
  o.team === -1 &&
  o.building &&
  !['hq', 'clock', 'sensor', 'silo', 'repair'].includes(o.kind) &&
  !o.lock &&
  !o.timer
export const on = (o) => o.hp > 0 && !o.emp
export const at = (x, y) => ({ x, y })
const size = 56
// Rebuild the navigation grid when a solid is removed. Reuse a breadth-first search
// buffer across patrols. Routes are resolved to the nearest reachable cell at a solid goal.
function navigation(g) {
  const cells = size * size,
    prev = new Int16Array(cells),
    queue = new Int16Array(cells),
    blocked = new Uint8Array(cells)
  let version = -1
  function point(i) {
    return at((i % size) * 2 + 1, floor(i / size) * 2 + 1)
  }
  function index(p) {
    return clamp(floor(p.y / 2), 0, 55) * size + clamp(floor(p.x / 2), 0, 55)
  }
  return (o, target) => {
    if (version !== g.revision) {
      version = g.revision
      blocked.fill(0)
      for (let u of g.units)
        if (u.solid && u.hp > 0) {
          let r = Math.ceil(u.r / 2) + 1,
            center = index(u)
          for (let dy = -r; dy <= r; dy++)
            for (let dx = -r; dx <= r; dx++) {
              let j = center + dy * size + dx
              if (j >= 0 && j < cells && dist(point(j), u) < u.r + 1.35) blocked[j] = 1
            }
        }
      for (let i = 0; i < cells; i++) if (wet(g, point(i))) blocked[i] = 1
    }
    const start = index(o)
    prev.fill(-1)
    prev[start] = start
    queue[0] = start
    let best = start,
      score = dist(o, target)
    for (let read = 0, end = 1; read < end; read++) {
      let i = queue[read],
        d = dist(point(i), target)
      if (d < score) {
        score = d
        best = i
        if (d < 1.8) break
      }
      for (let j of [i - 1, i + 1, i - size, i + size]) {
        if (
          j < 0 ||
          j >= cells ||
          abs((j % size) - (i % size)) > 1 ||
          prev[j] >= 0 ||
          (blocked[j] && i !== start)
        )
          continue
        prev[j] = i
        queue[end++] = j
      }
    }
    while (prev[best] !== start && best !== start) best = prev[best]
    return best === start ? target : point(best)
  }
}
export function wet(g, o) {
  return g.water.some(
    (b) =>
      abs(o.x - b.x) < b.w / 2 &&
      abs(o.y - b.y) < b.l / 2 &&
      !g.bridges.some((t) => t.hp > 0 && dist(o, t) < 4),
  )
}
export function mount(g, index) {
  let id = g.bay[index],
    h = hulls[id],
    kit = g.save.kits[id],
    p = g.p
  g.slot = index
  g.hull = id
  g.paint = kit.paint
  g.kit = kit
  p.hp = g.health[index]
  p.max = h.hp
  p.scale = [1, 0.73, 0.95, 0.9, 1.05, 0.94, 1.36][id]
  p.r = p.scale * 1.4
  p.air = id === 5
  p.z = p.air ? 3.3 : id === 3 ? 0.4 : 0
  p.shield = g.shields[index]
  p.weapons = kit.guns
  g.light &&= id === 1 || id === 2
  g.heat = 0
  g.cap = 100
  g.overheat = false
  g.cool = [0, 0, 0, 0, 0]
  g.ability = [0, 0, 0]
  g.cloak = g.jump = g.matrix = g.over = g.repair = g.slow = g.boost = 0
  g.charge = null
  g.salvo = []
  g.surge = false
  g.hacking = 0
}
export function field(save, id = 0, mods = [], first = 0, wave = 1) {
  const m = missions[id],
    f = id === 15 ? (wave - 1) % 3 : m.f
  const seed = id * 131 + wave,
    rand = random(seed),
    bay = save.bay
  const g = {
    save,
    seed,
    id,
    mods,
    wave,
    rand,
    f,
    mode: m.mode,
    bay,
    kit: null,
    shots: [],
    fx: [],
    units: [],
    fire: [],
    warnings: [],
    drops: [],
    messages: [],
    audio: [],
    mines: [],
    bridges: [],
    water: [],
    cliffs: [],
    links: [],
    pipes: [],
    trucks: [],
    revision: 0,
    seen: new Set(id === 15 ? [] : save.maps[id].seen),
    counter: doctrine(save, f),
    history: save.history[0]?.[5] ?? 0,
    health: bay.map((i) => hulls[i].hp),
    shields: bay.map((i) => (i === 3 ? 160 : 0)),
    power: true,
    funds: 420,
    paint: 0,
    vet: 0,
    time: 0,
    range: 25,
    tier: 0,
    hacks: 0,
    cash: 0,
    plans: 0,
    xp: 0,
    kills: 0,
    profile: [0, 0, 0, 0],
    usage: Array(14).fill(0),
    loot: [],
    light: true,
    trees: save.trees,
    roads: [
      [34, 72, 9, 84, 0],
      [58, 64, 9, 88, PI / 2],
      [63, 30, 10, 84, PI / 2],
      [76, 47, 10, 77, 0],
    ],
    pads: [
      { x: 49, y: 64, progress: 0 },
      { x: 80, y: 45, progress: 0 },
    ],
    start: at(34, 88),
    drop: 0,
    alarm: 0,
    nextStrike: 15,
    storm: 9,
    spawnTime: 10,
    clock: 150,
    score: 0,
    rival: 0,
    req: 2,
    second: false,
    shake: 0,
    hit: 0,
    last: -20,
    lastKill: -20,
    blink: 0,
    scan: 0,
    virus: 0,
    jam: 0,
    phase: 0,
    signal: false,
    aug: [0, 0, 0],
    payout: 0,
  }
  g.route = navigation(g)
  const spawn = (g.spawn = (kind, x, y, hp = 100, r = 1, team = 0, extra = {}) => {
    const building = !!names[kind]
    const o = {
      kind,
      x,
      y,
      hp,
      max: hp,
      r,
      team,
      a: building ? 0 : -PI / 2,
      t: PI / 2,
      cd: 1 + rand(),
      vx: 0,
      vy: 0,
      shield: 0,
      flash: 0,
      emp: 0,
      acid: 0,
      lock: 0,
      timer: 0,
      building,
      solid: building || (cover.includes(kind) && kind !== 'bridge'),
      ...extra,
    }
    if (f === 2 && team === -1 && kind !== 'pylon') o.shield = min(90, hp * 0.35)
    if (!building && (kind === 'mine' || kind === 'gridmine' || kind === 'wall')) {
      const zone = kind === 'wall' ? 128 : 256
      o.key = zone + g.units.filter((u) => u.key >= zone && u.key < zone + 128).length
    }
    g.units.push(o)
    return o
  })
  g.p = spawn('player', 34, 88, 480, 1.45, 1, { t: -PI / 2 })
  mount(g, first)
  const regional = (effect) => save.wins.some((n) => missions[n].effect === effect && n < id && id - n <= 3)
  g.noAir = regional('air')
  g.noArmor = regional('armor')
  const fort = (kind, x, y, hp = 160, r = 2.15) => spawn(kind, x, y, hp * (f === 0 ? 1.14 : 1), r, -1)
  const unit = (g.unit = (kind, x, y, team = -1, stats = {}) => {
    let soft = ['rifle', 'flak', 'sapper', 'sniper'].includes(kind),
      air = ['jet', 'drone', 'swarm'].includes(kind),
      light = ['bike', 'drone', 'swarm'].includes(kind)
    let hp = soft ? 24 : light ? 57 : air ? 96 : kind === 'siege' ? 185 : 132
    return spawn(kind, x, y, hp, soft ? 0.38 : light ? 0.7 : 1.13, team, {
      a: PI / 2,
      soft,
      air,
      z: air ? 2.6 : 0,
      scale: light ? 0.64 : 0.84,
      speed: soft ? 3 : light ? 8 : air ? 6 : 4,
      stealth: ['mirage', 'sniper'].includes(kind),
      ...stats,
    })
  })
  const row = (x, y, n, dy = 0) => {
    for (let i = 0; i < n; i++)
      spawn('wall', x + (dy ? 0 : i * 2.45), y + (dy ? i * 2.45 : 0), 55, 1.17, 0, { a: dy ? PI / 2 : 0 })
  }
  const rocks = [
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
  ]
  if (id > 0)
    for (let i = 0; i < 8; i++) {
      let x = 10 + rand() * 92,
        y = 8 + rand() * 90
      if (abs(x - 34) > 10 && abs(y - 64) > 13 && abs(y - 30) > 11 && abs(x - 76) > 14)
        rocks.push([x, y, 2 + rand() * 3])
    }
  for (let [x, y, r] of rocks) g.cliffs.push(spawn('cliff', x, y, 1e7, r))
  g.pads.forEach((o) => (o.progress = 0))
  const defend = m.mode === 'hold' || id === 15
  if (defend) {
    g.p.x = 49
    g.p.y = 64
    g.pads[0].progress = 1
    if (id !== 15) g.home = spawn('home', 49, 60, 1250, 2.4, 1)
    g.nextWave = 1
    g.started = false
  }
  const escort = m.mode === 'escort',
    convoy = escort || m.mode === 'ambush' || m.mode === 'hunt'
  if (convoy) {
    for (let i = 0; i < (m.mode === 'hunt' ? 1 : 3); i++)
      g.trucks.push(
        spawn('truck', 20 - i * 4.2, 64, m.mode === 'hunt' ? 520 : 245, 1.45, escort ? 1 : -1, {
          a: 0,
          t: 0,
          scale: 1,
        }),
      )
    for (let i = 0; i < 4; i++) unit(i % 2 ? 'bike' : 'tank', 23 + i * 9, 59, -1, { escort: !escort })
    g.exit = at(101, 64)
  }
  if (id > 0) {
    g.water.push({ x: 64, y: 75, w: 5, l: 45 })
    g.bridges.push(spawn('bridge', 64, 64, 190, 2.5))
    g.dam = spawn('dam', 64, 51, 150, 2.5)
  }
  if (m.mode === 'scrap') g.zones = [at(34, 66), at(56, 33), at(84, 62)].map((o) => ({ ...o, hold: 0 }))
  // Offset the industrial blocks by region and move tactical sites off the main highway.
  if (f === 1) {
    g.roads.push([46, 38, 6, 56, PI / 2], [86, 67, 6, 66, 0])
    g.pads[1] = at(86, 44)
    g.pads[1].progress = 0
  } else if (f === 2) {
    g.roads.push([52, 51, 7, 75, 0], [59, 49, 7, 92, PI / 2])
    g.pads[1] = { x: 52, y: 44, progress: 0 }
    g.water.push({ x: 23, y: 27, w: 6, l: 40 })
  }
  if (id === 15)
    for (let j = 0; j < 4; j++) {
      const a = (j * PI) / 2 + rand() * 0.9
      const x = 48 + cos(a) * 17,
        y = 64 + sin(a) * 17
      row(x, y, 2 + floor(rand() * 3), j % 2)
    }
  g.main = fort(
    m.mode === 'clock' ? 'clock' : m.mode === 'heist' ? 'lab' : 'hq',
    f === 1 ? 82 : f === 2 ? 57 : 76,
    f === 2 ? 14 : 22,
    660,
    3.7,
  )
  if (m.mode === 'intel') {
    g.intel = fort('intel', 27, 54)
    g.depot = fort('depot', 56, 34)
  }
  if (m.mode !== 'heist') fort('lab', 98, 36, 170)
  let powerKind = f === 2 ? 'relay' : 'plant'
  const shift = id && !defend ? floor(rand() * 7) - 3 : 0
  g.plants = [fort(powerKind, 43 + shift, 49, 177), fort(powerKind, 88, 39 + shift, 177)]
  if (f === 2) g.plants.push(fort('relay', 64, 21, 186))
  g.factory = fort('factory', f === 1 ? 26 : 54, 23, 340, 3)
  g.factory.cd = 12
  g.radar = fort('radar', f === 2 ? 77 : 35, 27, 154)
  g.bank = fort('refinery', 95, 22, 290, 2.7)
  if (id && !g.noAir) fort('helipad', 92, 49, 193)
  if (id) fort('barracks', f === 2 ? 30 : 23, 31, 177)
  fort('pill', 39, 59, 135, 1.65)
  fort(f === 0 ? 'tower' : f === 1 ? 'spire' : 'prism', 28, 75, 145, 1.9)
  fort(f === 0 ? 'tower' : f === 1 ? 'spire' : 'prism', 71, 38, 214)
  if (id) fort('aa', 81, 31, 159)
  row(24, 79, 4)
  row(38, 79, 3)
  row(42, 55, 4)
  row(63, 34, 5)
  row(81, 35, 5)
  if (id) row(54, 38, 5, 1)
  if (m.mode === 'siege') {
    row(60, 18, 5, 1)
    row(84, 17, 5, 1)
  }
  if (m.mode === 'heist') {
    row(g.main.x - 8, g.main.y + 6, 6)
    row(g.main.x + 9, g.main.y - 3, 4, 1)
  }
  if (m.mode === 'clock') {
    row(g.main.x - 6, g.main.y + 7, 3)
    row(g.main.x + 4, g.main.y + 7, 3)
  }
  if (m.mode === 'intel') row(23, 48, 5)
  if (defend) {
    row(40, 57, 3)
    row(54, 55, 3)
  }
  for (let i = 0; i < 9; i++) g.pipes.push(spawn('fuel', 40 + i * 1.62, 76, 6, 0.68))
  for (let i = 0; i < 10; i++) g.pipes.push(spawn('fuel', (defend ? 70 : 49) + i * 1.61, 68, 6, 0.68))
  for (let [x, y] of [
    [30, 84],
    [43, 62],
    [80, 67],
    [35, 36],
    [57, 26],
    [74, 51],
  ])
    spawn('crate', x, y, 12, 0.84)
  for (let i = 0; i < 7 + (g.counter && f === 0 ? 9 : 0); i++)
    spawn(g.counter === 1 ? 'gridmine' : 'mine', 40 + rand() * 40, 38 + rand() * 17, 8, 0.55)
  for (let [x, y] of [
    [18, 72],
    [92, 59],
    [58, 82],
    [68, 13],
  ])
    spawn('crystal', x, y, 104, 2.5)
  if (f === 0) {
    g.train = spawn('train', 103, 16, 300, 2, -1, { a: PI })
    fort('switch', 63, 16, 95, 1.3)
    g.depotRepair = fort('repair', 46, 31)
  } else {
    g.ore = spawn('collector', 93, 28, 218, 1.4, -1, { a: PI / 2 })
    if (f === 1) {
      g.veil = fort('veil', 89, 26)
      fort('tunnel', 45, 42)
      fort('silo', 72, 34)
      if (g.counter) {
        fort('dummy', 36, 46)
        fort('tunnel', 55, 60)
        fort('dummy', 65, 40)
      }
    } else {
      fort('prism', 82, 40)
      fort('prism', 66, 27)
      fort('pylon', 74, 34)
    }
  }
  if (g.counter === 2) {
    fort('sensor', 37, 47)
    unit('drone', 46, 63)
  }
  if (g.counter === 3) {
    unit('sam', 48, 62)
    unit('sam', 64, 26)
    fort('aa', 40, 33)
  }
  if (g.counter === 1) fort('aa', 37, 36)
  if (g.counter === 4 && f === 2) unit('swarm', 66, 26)
  if (g.counter && f === 1) {
    const decoy = fort('hq', 51, 32, 30, 2.5)
    decoy.fake = true
  }
  if (f === 0 && g.counter) {
    row(37, 45, 4)
    fort('aa', 49, 45)
  }
  const roster = (g.roster = [
    ['rifle', 'bike', 'tank', 'flak', 'siege', 'flame'],
    ['sapper', 'bike', 'mirage', 'sniper', 'drill', 'scorch'],
    ['drone', 'lancer', 'bearer', 'swarm', 'jet', 'drone'],
  ][f])
  if (!defend) {
    unit(roster[1], 38, 72)
    for (let [j, x, y] of [
      [0, 32, 60],
      [0, 36, 57],
      [2, 44, 41],
      [3, 70, 28],
      [4, 80, 28],
      [5, 86, 52],
      [0, 41, 20],
      [1, 89, 33],
      [2, 68, 50],
    ]) {
      if ((!id && j > 2) || (g.noArmor && j === 2) || (g.noAir && j === 4 && f === 2)) continue
      unit(roster[j], x, y, -1, j === 1 ? { patrol: at(x - 13, y), origin: at(x, y) } : {})
    }
  }
  if (id % 5 >= 1 && id !== 15 && save.aces[f] !== 15) {
    let prototype = save.aces[f] > 0 ? 380 : 305
    g.ace = unit('ace', 65, 31, -1, {
      max: prototype,
      hp: prototype,
      name: factions[f][2],
      resist: save.aces[f] - 1,
      air: f === 2,
      z: f === 2 ? 2 : 0,
      speed: 6,
      scale: 1.22,
      stealth: f === 1,
    })
  }
  if (m.mode === 'boss') {
    g.boss = unit('boss', 75, 48, -1, {
      max: 1050,
      hp: 1050,
      r: 3.2,
      name: factions[f][3],
      scale: 2.3,
      air: f === 2,
      z: f === 2 ? 4 : 0,
      speed: f === 1 ? 5 : 1.85,
      stealth: f === 1,
    })
    g.wards = Array.from({ length: [2, 0, 4][f] }, (_, i) =>
      spawn(f === 0 ? 'vent' : 'orbit', 75, 48, 155, 1.1, -1, { index: i }),
    )
  }
  // Keep installation footprints clear of generated rocks and optional wall pieces.
  const buildings = g.units.filter((o) => o.building)
  g.units = g.units.filter(
    (u) =>
      !['wall', 'cliff', 'mine', 'gridmine'].includes(u.kind) ||
      !buildings.some((o) => dist(o, u) < o.r + u.r * 0.87),
  )
  g.cliffs = g.cliffs.filter((o) => g.units.includes(o))
  // Use a stable feature namespace even if regional effects remove a factory.
  for (let u of g.units)
    if (u.building) {
      const kind = Object.keys(names).indexOf(u.kind)
      u.key =
        kind * 5 +
        g.units.filter((a) => a.kind === u.kind && g.units.indexOf(a) < g.units.indexOf(u)).length
    }
  for (let o of g.units.filter((o) => o.building && o.team === -1 && !generators.includes(o.kind))) {
    const src = g.plants.reduce((a, b) => (dist(o, a) < dist(o, b) ? a : b))
    g.links.push([src, o])
  }
  for (let i = 1; i < g.plants.length; i++) g.links.push([g.plants[i - 1], g.plants[i]])
  return g
}
