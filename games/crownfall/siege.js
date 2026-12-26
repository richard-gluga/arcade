import {
  buildable,
  terrain,
  width,
  height,
  cell,
  col,
  row,
  maximum,
  province,
  prerequisite,
  technologies,
  limit,
  campaign,
  heroLevel,
  maxScore,
} from './contract.js';

import { castDelay, heroPower, village, weather, spoils } from './realm.js';
export const realms = {
  pass: {
    name: 'Mountain Pass',
    difficulty: 'Easy',
    text: 'Steep cliffs funnel the horde through a single narrow pass.',
    gates: [cell(0, 5)],
  },
  river: {
    name: 'River Valley',
    difficulty: 'Normal',
    text: 'Two stone bridges split the attack between opposite banks.',
    gates: [cell(0, 3), cell(14, 7)],
  },
  plains: {
    name: 'Open Plains',
    difficulty: 'Hard',
    text: 'Rich farms yield extra food. Enemies attack from all four sides.',
    gates: [cell(0, 5), cell(14, 5), cell(7, 0), cell(7, 10)],
  },
  forest: {
    name: 'Enchanted Forest',
    difficulty: 'Normal',
    text: 'Gain extra lore and stronger magic. Raiders emerge from the trees.',
    gates: [cell(3, 2), cell(11, 8), cell(3, 8)],
  },
  coast: {
    name: 'Coastal Cliffs',
    difficulty: 'Normal',
    text: 'Cliffs protect two flanks. Ships land raiders on opposite beaches.',
    gates: [cell(2, 4), cell(12, 6)],
  },
  tundra: {
    name: 'Frozen Tundra',
    difficulty: 'Hard',
    text: 'Snow slows ground troops, but water moats freeze solid.',
    gates: [cell(0, 5), cell(14, 5), cell(7, 0)],
  },
  volcano: {
    name: 'Volcanic Rift',
    difficulty: 'Hard',
    text: 'Lava burns invaders. Eruptions can damage buildings near the flows.',
    gates: [cell(0, 5), cell(14, 5), cell(7, 10)],
  },
};
export const groups = {
  Defense: ['archer', 'cannon', 'wall', 'moat', 'frost', 'ballista'],
  Village: ['farm', 'barracks', 'forge', 'market'],
  Traps: ['oil', 'cauldron', 'spike', 'bridge', 'gate'],
};
export const locks = { frost: 'ice', ballista: 'ballistics' };
export const ground = ['oil', 'spike', 'bridge', 'moat'];
export const plans = {
  archer: { name: 'Archers', price: 65, tip: 'Fast shots against ground and flying foes.' },
  cannon: { name: 'Cannon', price: 100, tip: 'Explosive shells hit groups on the ground.' },
  wall: { name: 'Stone wall', price: 15, tip: 'Blocks foes. Adjacent towers fire 25% faster.' },
  moat: { name: 'Moat', price: 20, tip: 'Flood a tile to slow passing ground troops.' },
  market: { name: 'Market', price: 80, tip: 'Earn 25 gold per level after each wave.' },
  frost: { name: 'Frost spire', price: 90, tip: 'Chill foes for a cannon shatter combo.' },
  farm: { name: 'Farm', price: 40, tip: 'Harvest 8 food per level each wave, or 14 on the plains.' },
  barracks: { name: 'Barracks', price: 75, tip: 'Train two guards per level each wave. Each needs 2 food.' },
  forge: { name: 'Forge', price: 85, tip: 'Allied weapons gain 10% damage per level, up to 50%.' },
  ballista: { name: 'Ballista', price: 115, tip: 'Long-range bolts hunt siege engines and flying beasts.' },
  oil: {
    name: 'Oil moat',
    price: 35,
    tip: 'Slows ground foes. Ignite with fire arrows, volleys or boiling oil.',
  },
  cauldron: { name: 'Cauldron', price: 65, tip: 'Scald nearby ground troops and light adjacent oil moats.' },
  spike: { name: 'Spikes', price: 30, tip: 'Retractable spikes strike groups passing over this tile.' },
  bridge: {
    name: 'Drawbridge',
    price: 50,
    tip: 'Drops a group into a pit, stunning it for 2 seconds. Resets automatically.',
  },
  gate: { name: 'Portcullis', price: 40, tip: 'Heavy iron gate. Stops ladders and reveals nearby sappers.' },
  keep: { name: 'Royal keep', price: 135, tip: 'Your last line of defense. If it falls, the siege is lost.' },
};
export const studies = {
  armor: ['Plate armor', 'Double the health of trained guards.'],
  knights: ['Elite knights', 'Trained guards deal double damage.'],
  ballistics: ['Ballistics', 'Unlock the long-range ballista.'],
  automata: ['Clockwork', 'Towers and traps reload 25% faster.'],
  enchant: ['Enchanted steel', 'Allied weapons deal 15% extra damage.'],
  summon: ['Spirit pact', 'Two spirits defend your keep.'],
  barrier: ['Ward', 'The keep absorbs 100 damage each wave.'],
  storm: ['Elemental fury', 'Frost and lightning hit twice as hard.'],
  bows: ['Longbows', 'Archers gain 1 tile of range.'],
  fire: ['Fire arrows', 'Archers deal 50% more damage.'],
  powder: ['Black powder', 'Cannons deal 40% more damage.'],
  bomb: ['Shrapnel', 'Shells burst over a wider area.'],
  ice: ['Ice magic', 'Unlock frost spires.'],
  winter: ['Deep freeze', 'Frost rays chain to nearby foes.'],
  masonry: ['Masonry', 'All structures take 30% less damage.'],
  spikes: ['Thorns', 'Stone walls strike back for 35 damage.'],
  trade: ['Trade routes', 'Earn 35 extra gold per wave.'],
  guild: ['Royal mint', 'All upgrades cost 25% less.'],
};
export function study(r, id) {
  const i = technologies.indexOf(id),
    needs = prerequisite[id],
    cost = needs ? 3 : 2;
  return {
    cost,
    needs,
    known: r.tech.includes(id),
    available: i >= 0 && !r.tech.includes(id) && (!needs || r.tech.includes(needs)) && r.lore >= cost,
  };
}
export function learn(r, id) {
  const s = study(r, id);
  if (!s.available) return false;
  r.tech.push(id);
  r.lore -= s.cost;
  return true;
}
function structure(kind, pos) {
  const b = { kind, pos, level: 1 };
  b.hp = maximum(b);
  return b;
}
export function start(land, mode = 'siege', hero = 'paladin') {
  return {
    ...province(),
    mode,
    hero,
    land,
    gold: land === 'pass' ? 255 : land === 'river' ? 290 : 345,
    score: 0,
    cleared: 0,
    lore: 0,
    tech: [],
    built: [structure('keep', cell(land === 'pass' ? 10 : 7, 5))],
  };
}
export function canPlace(r, kind, pos) {
  if (kind === 'rally') return buildable(r.land, pos);
  return (
    Object.hasOwn(plans, kind) &&
    buildable(r.land, pos, kind === 'keep') &&
    !r.built.some((b) => b.pos === pos) &&
    (!locks[kind] || r.tech.includes(locks[kind])) &&
    (kind === 'keep' ? r.cleared === 0 : r.gold >= plans[kind].price)
  );
}
export function place(r, kind, pos) {
  if (!canPlace(r, kind, pos)) return false;
  if (kind === 'rally') r.rally = pos;
  else if (kind === 'keep') r.built[0].pos = pos;
  else {
    r.gold -= plans[kind].price;
    r.built.push(structure(kind, pos));
  }
  return true;
}
export const upgradePrice = (r, b) =>
  Math.ceil(plans[b.kind].price * b.level * (r.tech.includes('guild') ? 0.75 : 1));
export const repairPrice = (b) => Math.ceil((1 - b.hp / maximum(b)) * plans[b.kind].price * b.level * 0.4);
export const refund = (b) => Math.floor((plans[b.kind].price * b.level * 0.7 * b.hp) / maximum(b));
export function modify(r, b, action) {
  if (!r.built.includes(b)) return false;
  if (action === 'sell' && b.kind !== 'keep') {
    r.gold = Math.min(99999, r.gold + refund(b));
    r.built.splice(r.built.indexOf(b), 1);
  } else if (action === 'upgrade' && b.level < 3 && r.gold >= upgradePrice(r, b)) {
    r.gold -= upgradePrice(r, b);
    b.level++;
    b.hp = maximum(b);
  } else if (action === 'repair' && b.hp < maximum(b) && r.gold >= repairPrice(b)) {
    r.gold -= repairPrice(b);
    b.hp = maximum(b);
  } else return false;
  return true;
}
export const branch = {
  Military: ['bows', 'fire', 'ballistics', 'armor', 'knights'],
  Engineering: ['powder', 'bomb', 'automata', 'masonry', 'spikes', 'trade', 'guild'],
  Arcane: ['ice', 'winter', 'storm', 'enchant', 'summon', 'barrier'],
};
export function stats(r, b) {
  const s = base(r, b),
    w = weather(r);
  if (s.damage) {
    s.damage = Math.round(
      s.damage *
        (1 + village(r).smith / 100) *
        (r.tech.includes('enchant') ? 1.15 : 1) *
        (b.kind === 'frost' ? arcane(r) : 1),
    );
    s.delay *= r.tech.includes('automata') ? 0.75 : 1;
    if (s.range) s.range = (s.range + Number(r.relics.includes('sun')) * 0.5) * (w.type === 'Fog' ? 0.85 : 1);
  }
  return s;
}
function arcane(r) {
  return (
    (r.land === 'forest' ? 1.3 : 1) *
    (weather(r).type === 'Storm' ? 1.4 : 1) *
    (r.tech.includes('storm') ? 2 : 1)
  );
}
function base(r, b) {
  const t = (id) => r.tech.includes(id),
    l = b.level;
  switch (b.kind) {
    case 'keep':
      return { range: 2.6 + 0.3 * l, damage: 5 * l, delay: 0.95 };
    case 'archer':
      return {
        range: 3.1 + 0.3 * l + Number(t('bows')),
        damage: Math.round(12 * l * (t('fire') ? 1.5 : 1)),
        delay: 0.56,
      };
    case 'cannon':
      return {
        range: 3.3 + 0.3 * l,
        damage: Math.round(42 * l * (t('powder') ? 1.4 : 1)),
        delay: 1.95,
        radius: t('bomb') ? 1.65 : 1.05,
      };
    case 'ballista':
      return { range: 5.8 + 0.25 * l, damage: 67 * l, delay: 2.1 };
    case 'cauldron':
      return { range: 1.55, damage: 38 * l, delay: 2.6, radius: 1.2 };
    case 'spike':
      return { damage: 42 * l, delay: 2.4, radius: 0.85 };
    case 'bridge':
      return { damage: 55 * l, delay: 5, radius: 1.15 };
    case 'oil':
      return { slow: 0.4 + 0.1 * l };
    case 'moat':
      return { slow: r.land === 'tundra' ? 0 : 0.4 + 0.15 * l };
    case 'frost':
      return { range: 3.4 + 0.25 * l, damage: 8 * l, delay: 0.85, radius: t('winter') ? 1.4 : 0 };
    case 'market':
      return { income: 25 * l };
    default:
      return {};
  }
}
export function fortified(r, b) {
  return r.built.some(
    (v) => v.kind === 'wall' && Math.abs(col(b.pos) - col(v.pos)) + Math.abs(row(b.pos) - row(v.pos)) === 1,
  );
}
// A reverse shortest-path field is shared by scouting and movement. A wall can
// be breached, so even a fully enclosed keep always has a finite route.
function neighbors(i) {
  return [col(i) > 0 ? i - 1 : -1, col(i) < width - 1 ? i + 1 : -1, i - width, i + width].filter(
    (n) => n >= 0 && n < width * height,
  );
}
export function routes(r, climb = false) {
  const keep = r.built[0].pos,
    open = [keep],
    cost = Array(width * height).fill(Infinity),
    next = [];
  const blocked = new Map(r.built.map((b) => [b.pos, b]));
  cost[keep] = 0;
  while (open.length) {
    open.sort((a, b) => cost[b] - cost[a]);
    const i = open.pop(),
      b = blocked.get(i);
    let toll = 1;
    if (b && i !== keep)
      toll += ground.includes(b.kind)
        ? 0.28 * b.level
        : climb && b.kind === 'wall'
          ? 0.2
          : Math.min(9, b.hp / 32);
    for (const n of neighbors(i)) {
      if (cost[n] <= cost[i] + toll || ['rock', 'water'].includes(terrain(r.land, n))) continue;
      cost[n] = cost[i] + toll;
      next[n] = i;
      if (!open.includes(n)) open.push(n);
    }
  }
  return next;
}
export function trails(r) {
  const next = routes(r);
  return realms[r.land].gates.map((g) => {
    const path = [g];
    while (next[g] !== undefined) path.push((g = next[g]));
    return path;
  });
}
export const foes = {
  ladder: {
    name: 'Ladder goblin',
    hp: 40,
    speed: 1.25,
    hit: 12,
    tip: 'Climbs stone walls. Use a portcullis or spikes.',
  },
  sapper: {
    name: 'Dwarven sapper',
    hp: 61,
    speed: 0.92,
    hit: 35,
    tip: 'Tunnels toward the keep. Gates reveal it early. Volleys pierce the ground.',
  },
  warlock: {
    name: 'Bone caller',
    hp: 92,
    speed: 0.8,
    hit: 16,
    tip: 'Resurrects fallen enemies. Hunt it with a ranger or a ballista.',
  },
  dragon: {
    name: 'Fire drake',
    hp: 127,
    speed: 0.9,
    hit: 19,
    air: true,
    tip: 'Burns nearby structures. Frost and rain quench the flames.',
  },
  trebuchet: {
    name: 'Trebuchet',
    hp: 145,
    speed: 0.57,
    hit: 42,
    tip: 'Sets up for one second and fires from five tiles away. Ballistas and volleys can reach the crew.',
  },
  goblin: { name: 'Goblin', hp: 32, speed: 1.15, hit: 11, tip: 'Marches straight for the keep.' },
  wolf: { name: 'Dire wolf', hp: 39, speed: 1.9, hit: 12, tip: 'Fast runner. Moats buy precious time.' },
  orc: {
    name: 'Iron orc',
    hp: 86,
    speed: 0.84,
    hit: 22,
    armor: 4,
    tip: 'Plate armor shrugs off light arrows.',
  },
  bat: {
    name: 'Nightwing',
    hp: 42,
    speed: 1.38,
    hit: 14,
    air: true,
    tip: 'Flies over obstacles. Immune to cannons.',
  },
  troll: {
    name: 'Siege troll',
    hp: 260,
    speed: 0.65,
    hit: 44,
    boss: true,
    tip: 'A battering ram smashes walls and gates. Enrages at half health.',
  },
  wraith: { name: 'Wraith', hp: 85, speed: 1.02, hit: 24, air: true, tip: 'Glides over walls and water.' },
  wyrm: {
    name: 'Elder wyrm',
    hp: 415,
    speed: 0.58,
    hit: 60,
    air: true,
    boss: true,
    tip: 'Circles the keep breathing fire, then lands for a tail sweep. Cannons can hit it on the ground.',
  },
  king: {
    name: 'Ash King',
    hp: 920,
    speed: 0.62,
    hit: 85,
    armor: 9,
    boss: true,
    tip: 'Summons guards at half health. Shatter frozen armor with cannons.',
  },
};
const formations = [
  [
    'Goblin scouts',
    { goblin: 8 },
    'Try two archers and a cannon near the keep. Tap a group of scouts to fire a volley.',
  ],
  [
    'The hunt',
    { wolf: 6, goblin: 7 },
    'Wolves outrun the pack. Place a wall beside your archers to speed up their shots.',
  ],
  [
    'Iron vanguard',
    { goblin: 7, ladder: 4, orc: 5 },
    'Cannons punch through orc armor. Open Hero to choose your free level two talent.',
  ],
  [
    'The bridgebreaker',
    { wolf: 8, orc: 5, troll: 1 },
    'Save your hero ability for the troll. It hits harder below half health.',
  ],
  [
    'Wings at dusk',
    { bat: 8, goblin: 8, sapper: 3, wraith: 1 },
    'Nightwings fly over walls. Upgrade archers near the keep and aim volleys at burrowing sappers.',
  ],
  [
    'Wolf riders',
    { wolf: 10, orc: 8, warlock: 2, dragon: 1 },
    'Take out bone callers before they raise the fallen. A ballista will target them first.',
  ],
  [
    'Ghost procession',
    { wraith: 3, bat: 5, orc: 8, dragon: 1 },
    'Wraiths and fire drakes fly straight to the keep. Cover both sides with archers.',
  ],
  [
    'The twin giants',
    { orc: 10, ladder: 10, trebuchet: 2, troll: 2 },
    'Research Ballistics to reach the trebuchets. Aim volleys at the crews while they set up.',
  ],
  [
    'Blood moon',
    { wraith: 10, bat: 12, dragon: 2, wyrm: 1 },
    'The wyrm circles the keep. Target it in the air before its landing damages nearby towers.',
  ],
  [
    'Siege train',
    { sapper: 6, orc: 12, trebuchet: 3, troll: 3 },
    'These three trebuchets hold their ground. Repair the keep and cover the approaches with ballistas.',
  ],
  [
    'Eclipse',
    { wraith: 10, warlock: 4, bat: 10, wyrm: 1 },
    'Keep archers close to the keep. Save a volley for the pack around the wyrm.',
  ],
  [
    'The Ash King',
    { orc: 10, dragon: 4, wraith: 9, troll: 2, king: 1 },
    'The Ash King comes last. Chill him with a frost spire for double cannon damage.',
  ],
];
export function wave(r) {
  const [name, roster, tip] = formations[r.cleared < 12 ? r.cleared : 6 + (r.cleared % 6)],
    counts = { ...roster },
    queue = [];
  if (r.mode === 'campaign' && r.cleared + 1 === limit(r) && !Object.keys(counts).some((k) => foes[k].boss))
    counts.troll = 1;
  if (r.cleared >= 12) {
    // Repeating the introductory air wave in endless needs a full escort.
    const escort = ['dragon', 'warlock', 'sapper'][r.cleared % 3];
    counts[escort] = (counts[escort] || 0) + Math.min(24, Math.max(4, r.cleared - 10));
  }
  // Spread each regiment through the column and hold the boss for the rear.
  for (const [type, count] of Object.entries(counts)) {
    const delay = type === 'king' ? 1 : foes[type].boss ? 0.48 : 0;
    for (let j = 0; j < count; j++) queue.push({ type, order: (j + 0.5) / count + delay });
  }
  queue.sort((a, b) => a.order - b.order);
  return { name, tip, counts, queue: queue.map((e) => e.type) };
}
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const point = (i) => ({ x: col(i), y: row(i) });
const pointOf = ({ x, y }) => ({ x, y });
const flying = (u) => foes[u.type].air && !u.landed;
const siegeTarget = (u) => ['trebuchet', 'warlock'].includes(u.type) || foes[u.type].boss;
const nearest = (list, source, range, filter = () => true, weight = () => 0) => {
  let best,
    priority = Infinity;
  for (const u of list) {
    if (u.hp <= 0 || !filter(u)) continue;
    const d = dist(source, u);
    if (d > range) continue;
    const value = d + weight(u);
    if (value < priority) {
      best = u;
      priority = value;
    }
  }
  return best;
};
function ally(f, type, pos) {
  const r = f.run,
    hero = type === r.hero,
    armored = r.tech.includes('armor');
  const hp = hero
    ? (type === 'paladin' ? 115 : 68) + heroLevel(r) * 9
    : type === 'skeleton'
      ? 40
      : type === 'spirit'
        ? 65
        : armored || type === 'knight'
          ? 130
          : 65;
  const a = { ...pos, type, hero, hp, max: hp, timer: 0 };
  f.allies.push(a);
  return a;
}
export const rallyPoint = (r) => point(r.rally < 0 ? r.built[0].pos - 1 : r.rally);
export function begin(r) {
  if (r.event) throw Error('Resolve the council before launching a wave');
  const run = structuredClone(r),
    town = village(run);
  const f = {
    run,
    queue: wave(run).queue,
    next: routes(run),
    climb: routes(run, true),
    spawned: 0,
    uid: 0,
    units: [],
    allies: [],
    fallen: [],
    fires: new Map(),
    burning: new Map(),
    clock: r.land === 'coast' ? 1.2 : 0,
    cool: 0,
    cast: 0,
    aim: false,
    time: 0,
    defeated: 0,
    bossKills: 0,
    raised: 0,
    weather: weather(run),
    town,
    ward: r.tech.includes('barrier') ? 100 : 0,
    eruption: 6,
    weapons: run.built.map((b) => ({ b, ...stats(run, b), timer: 0 })).filter((w) => w.damage),
    structures: new Map(run.built.map((b) => [b.pos, b])),
    outcome: null,
    events: [],
  };
  run.food = town.food;
  const rally = rallyPoint(run);
  f.hero = ally(f, r.hero, rally);
  const extra = r.relics.includes('horn') ? 2 : 0;
  for (let i = 0; i < town.soldiers + extra; i++)
    ally(f, i < extra || r.tech.includes('knights') ? 'knight' : 'guard', {
      x: rally.x + Math.cos(i * 2.4) * 0.65,
      y: rally.y + Math.sin(i * 2.4) * 0.65,
    });
  if (r.tech.includes('summon')) for (const j of [-1, 1]) ally(f, 'spirit', { x: rally.x, y: rally.y + j });
  return f;
}
function spawn(f, type, pos, raised = false) {
  const r = f.run,
    a = foes[type],
    n = r.cleared;
  // After the first trebuchets, keep pace with upgraded towers. Late bosses
  // use a fixed bonus so the regional bonus never stacks on top of it.
  const late = 1 + 0.07 * Math.max(0, n - 7);
  const regional = r.mode === 'campaign' ? 1 + campaign.indexOf(r.land) * 0.03 : 1;
  const scale = (1 + 0.135 * n + 0.013 * n * n) * late * (a.boss && n >= 7 ? 1.25 : regional);
  const hp = Math.round(a.hp * scale * (raised ? 0.42 : 1));
  f.units.push({
    ...point(pos),
    pos,
    type,
    hp,
    max: hp,
    chill: 0,
    stun: 0,
    hit: 0,
    id: f.uid++,
    special: 1.6,
    phase: 0,
    raised,
    hidden: type === 'sapper',
  });
  if (raised) f.raised++;
}
function fx(f, kind, target, radius, source) {
  f.events.push({
    kind,
    ...pointOf(target),
    radius,
    source: source && pointOf(source),
    fromAir: !!foes[source?.type]?.air && !source.landed,
    toAir: !!foes[target.type]?.air && !target.landed,
  });
}
function damage(f, u, amt) {
  if (u.hp <= 0) return;
  u.hp -= amt;
  if (u.hp > 0) return;
  const r = f.run,
    boss = foes[u.type].boss;
  if (boss) f.bossKills++;
  f.defeated++;
  r.gold = Math.min(99999, r.gold + (boss ? 18 : 3));
  r.xp = Math.min(99999, r.xp + (boss ? 6 : 1));
  const interception = Math.floor(dist(u, point(r.built[0].pos)) * 3);
  r.score = Math.min(maxScore, r.score + (boss ? 500 : 25) + interception);
  if (!u.raised && !boss && !flying(u)) {
    if (
      r.hero === 'necro' &&
      f.hero.hp > 0 &&
      f.defeated % (r.skill === 'power' ? 2 : 3) === 0 &&
      f.allies.length < 26
    )
      ally(f, 'skeleton', pointOf(u));
    else f.fallen.push({ type: u.type, pos: u.pos });
  }
  fx(f, 'kill', u, boss ? 1 : 0);
}
function ignite(f, target, radius) {
  for (const b of f.run.built)
    if (b.kind === 'oil' && dist(point(b.pos), target) <= radius) f.burning.set(b.pos, 4);
}
export function volley(f, target) {
  if (f.outcome || f.cool > 0 || !f.units.length) return false;
  f.cool = 7;
  fx(f, 'volley', target, 1.65);
  ignite(f, target, 1.65);
  for (const u of f.units)
    if (dist(u, target) <= 1.65) {
      if (f.run.relics.includes('glacier')) u.chill = 2;
      damage(f, u, (50 + f.run.cleared * 6) * (f.run.relics.includes('ember') ? 1.6 : 1));
    }
  return true;
}
export function cast(f, target) {
  if (f.outcome || f.cast > 0 || f.hero.hp <= 0 || !f.units.length) return false;
  const r = f.run,
    id = r.hero,
    power = heroPower(r);
  f.cast = castDelay(r);
  f.aim = false;
  const radius = id === 'mage' ? 2.3 : 1.85;
  const marked = nearest(
    f.units,
    target,
    radius,
    () => true,
    (u) => (siegeTarget(u) ? -5 : 0),
  );
  fx(f, id === 'mage' ? 'fireball' : id, target, radius, f.hero);
  if (id === 'paladin')
    for (const a of f.allies) if (dist(a, target) < 2.5) a.hp = Math.min(a.max, a.hp + 65 * power);
  if (id === 'necro') {
    for (const d of [-0.3, 0.3]) ally(f, 'skeleton', { x: target.x + d, y: target.y });
    f.hero.hp = Math.min(
      f.hero.max,
      f.hero.hp + Math.round(power * 12 * f.units.filter((u) => dist(u, target) <= radius).length),
    );
  }
  if (id === 'paladin' && r.skill === 'haste') f.ward += 30;
  if (id === 'mage' && r.skill === 'haste')
    for (const u of f.units) if (dist(u, target) <= radius) u.chill = 2;
  if (id === 'necro' && r.skill === 'haste')
    for (const a of f.allies) if (a.type === 'skeleton') a.hp = a.max;
  if (id === 'mage') ignite(f, target, radius);
  for (const u of f.units)
    if (dist(u, target) <= radius) {
      if (id === 'paladin') u.stun = r.skill === 'power' ? 2.6 : 1.4;
      if (id === 'ranger' && r.skill === 'haste' && flying(u)) u.stun = 2;
      damage(f, u, power * (id === 'mage' ? 97 * arcane(r) : id === 'ranger' && u === marked ? 250 : 65));
    }
  return true;
}
function defend(f, a, dt) {
  if (a.hp <= 0 || (a.timer -= dt) > 0) return;
  const r = f.run,
    magic = a.type === 'mage' || a.type === 'spirit',
    archer = a.type === 'ranger';
  const ranged = magic || archer || a.type === 'necro';
  const u = nearest(
    f.units,
    a,
    archer ? 5.5 : ranged ? 3.5 : 1.22,
    (u) => !u.hidden && (ranged || !flying(u)),
    (u) => (archer ? (siegeTarget(u) ? -12 : flying(u) ? -6 : 0) : 0),
  );
  if (!u) return;
  a.timer = a.hero ? 1.25 : 0.95;
  const power =
    (a.hero ? 7 * heroPower(r) : a.type === 'knight' ? 26 : 13) *
    (1 + f.town.smith / 100) *
    (r.tech.includes('enchant') ? 1.15 : 1) *
    (magic ? arcane(r) : 1) *
    (archer && siegeTarget(u) && r.skill === 'power' ? 2 : 1);
  fx(f, magic ? 'bolt' : archer ? 'archer' : 'strike', u, 0, a);
  damage(f, u, power);
  if (a.type === 'mage') {
    const hit = [u];
    for (let i = 0; i < (r.skill === 'power' ? 4 : 2); i++) {
      const prev = hit.at(-1),
        other = nearest(f.units, prev, 1.8, (target) => !target.hidden && !hit.includes(target));
      if (!other) break;
      hit.push(other);
      fx(f, 'bolt', other, 0, prev);
      damage(f, other, power * 0.72);
    }
  }
}
function fire(f, w) {
  const source = point(w.b.pos),
    kind = w.b.kind,
    r = f.run;
  const trap = kind === 'spike' || kind === 'bridge',
    groundOnly = trap || kind === 'cannon' || kind === 'cauldron';
  const valid = (u) => !u.hidden && (!groundOnly || !flying(u));
  const target = nearest(
    f.units,
    source,
    trap ? 0.65 : w.range,
    valid,
    (u) =>
      dist(u, point(r.built[0].pos)) -
      dist(u, source) -
      (kind === 'ballista' && siegeTarget(u) ? 10 : kind === 'archer' && flying(u) ? 2 : 0),
  );
  if (!target) return;
  w.timer = w.delay * (fortified(r, w.b) ? 0.8 : 1);
  const flame = kind === 'archer' && r.tech.includes('fire');
  fx(f, flame ? 'flame' : kind, target, w.radius, trap ? null : source);
  if (flame || kind === 'cauldron') ignite(f, target, 1.55);
  for (const u of f.units) {
    if (!valid(u) || (u !== target && (!w.radius || dist(u, target) > w.radius))) continue;
    if (kind === 'frost') {
      u.chill = 1.4;
      for (const pos of f.fires.keys()) if (dist(point(pos), u) < 1.8) f.fires.delete(pos);
    }
    if (kind === 'bridge') u.stun = 2;
    const armor = kind === 'archer' || kind === 'keep' ? foes[u.type].armor || 0 : 0;
    const shatter = kind === 'cannon' && u.chill > 0;
    if (shatter) {
      u.chill = 0;
      fx(f, 'shatter', u, 1);
    }
    damage(f, u, Math.max(1, w.damage - armor) * (shatter ? (r.relics.includes('glacier') ? 4 : 2) : 1));
  }
}
function strike(f, b, amount) {
  if (!b || b.hp <= 0 || ground.includes(b.kind)) return;
  const r = f.run;
  let hit = Math.round(amount * (r.tech.includes('masonry') ? 0.7 : 1));
  if (b === r.built[0] && f.ward) {
    const blocked = Math.min(hit, f.ward);
    hit -= blocked;
    f.ward -= blocked;
    fx(f, 'frost', point(b.pos), 1);
  }
  b.hp -= hit;
  fx(f, 'hit', point(b.pos));
  if (b.hp > 0) return;
  if (b === r.built[0]) {
    b.hp = 0;
    f.outcome = 'lost';
    return;
  }
  r.built.splice(r.built.indexOf(b), 1);
  f.structures.delete(b.pos);
  f.fires.delete(b.pos);
  f.next = routes(r);
  f.climb = routes(r, true);
  fx(f, 'rubble', point(b.pos));
}
function breathe(f, u) {
  const b = f.run.built
    .filter((b) => !ground.includes(b.kind))
    .sort((a, b) => dist(u, point(a.pos)) - dist(u, point(b.pos)))[0];
  if (dist(u, point(b.pos)) <= 4.5) {
    fx(f, 'fireball', point(b.pos), 0.7, u);
    f.fires.set(b.pos, 3.5);
  }
}
// Bosses change attack patterns in combat. Landing opens the wyrm to cannon fire.
function special(f, u, dt, keep) {
  const d = dist(u, keep);
  u.special -= dt;
  if (u.type === 'wyrm' && !u.landed && d <= 3.4) {
    if (!u.phase) {
      u.phase = 1;
      u.orbit = Math.atan2(u.y - keep.y, u.x - keep.x);
      u.turn = 0;
      u.special = 0;
    }
    u.turn += dt;
    const angle = u.orbit + u.turn * 1.55;
    u.x = keep.x + Math.cos(angle) * 3.3;
    u.y = keep.y + Math.sin(angle) * 3.3;
    if (u.special <= 0) {
      breathe(f, u);
      u.special = 1;
    }
    if (u.turn >= 4 || (u.hp < u.max * 0.48 && u.turn > 1.5)) {
      u.phase = 2;
      u.landed = true;
      u.pos = cell(Math.round(u.x), Math.round(u.y));
      fx(f, 'sweep', u, 2.4);
      for (const b of [...f.run.built]) if (dist(u, point(b.pos)) <= 2.4) strike(f, b, 90);
    }
    return true;
  }
  if ((u.type === 'king' || u.type === 'troll') && !u.phase && u.hp <= u.max * 0.5) {
    u.phase = 1;
    fx(f, 'sweep', u, 1.6);
    if (u.type === 'king') for (let i = 0; i < 3; i++) spawn(f, 'orc', u.pos, true);
  }
  if (u.type === 'warlock' && f.fallen.length && u.special <= 0) {
    const corpse = f.fallen.pop();
    spawn(f, corpse.type, corpse.pos, true);
    fx(f, 'necro', point(corpse.pos), 0.6, u);
    u.special = 3;
  }
  if (u.type === 'dragon' && u.special <= 0) {
    breathe(f, u);
    u.special = 2;
  }
  if (u.type === 'trebuchet' && d <= 5.2) {
    if (!u.phase) {
      u.phase = 1;
      u.special = 1;
    }
    if (u.special <= 0) {
      strike(f, f.run.built[0], 42);
      fx(f, 'boulder', keep, 1, u);
      u.special = 3.8;
      u.phase++;
    }
    // The first crews advance while reloading. A castle without long-range
    // weapons gets a chance to recover before facing emplaced crews in wave 10.
    const advance = f.run.cleared === 7 ? Math.min(2, u.phase - 1) : 0;
    return d <= 5.2 - advance;
  }
  return false;
}
function advance(f, u, dt) {
  if (u.hp <= 0) return;
  const r = f.run,
    a = foes[u.type],
    keep = r.built[0],
    center = point(keep.pos);
  u.chill = Math.max(0, u.chill - dt);
  if ((u.stun -= dt) > 0 || special(f, u, dt, center)) return;
  const air = flying(u),
    ladder = u.type === 'ladder';
  if (
    u.hidden &&
    (dist(u, center) < 2.6 || r.built.some((b) => b.kind === 'gate' && dist(u, point(b.pos)) < 2.3))
  ) {
    u.hidden = false;
    fx(f, 'rubble', u);
  }
  // Direct movement can end between grid cells, including above a lake.
  const direct = air || u.type === 'sapper' || u.landed;
  const next = direct ? keep.pos : ((ladder ? f.climb : f.next)[u.pos] ?? keep.pos);
  const dest = point(next),
    obstruction = f.structures.get(next),
    here = f.structures.get(u.pos);
  const d = dist(u, dest);
  if (!air && !u.hidden) {
    if (terrain(r.land, u.pos) === 'lava') damage(f, u, dt * 12);
    if (f.burning.has(u.pos)) damage(f, u, dt * 60 * here.level);
    if (u.hp <= 0) return;
    const guard = nearest(f.allies, u, 0.88, (v) =>
      ['guard', 'knight', 'skeleton', 'paladin'].includes(v.type),
    );
    if (guard) {
      if ((u.hit -= dt) <= 0) {
        guard.hp -= a.hit;
        u.hit = 1.1;
        fx(f, 'hit', guard);
      }
      return;
    }
  }
  const climb = ladder && obstruction?.kind === 'wall';
  if (obstruction && !ground.includes(obstruction.kind) && !climb && d <= 1.02) {
    if ((u.hit -= dt) > 0) return;
    u.hit = 1.1;
    const ram = u.type === 'troll' && ['gate', 'wall'].includes(obstruction.kind);
    strike(f, obstruction, a.hit * (ram ? 3 : 1) * (u.phase && u.type === 'troll' ? 1.5 : 1));
    if (obstruction.kind === 'wall' && r.tech.includes('spikes')) damage(f, u, 35);
    return;
  }
  const slow = !air && !u.hidden && here && ['moat', 'oil'].includes(here.kind) ? 1 - base(r, here).slow : 1;
  const climate = air
    ? f.weather.type === 'Storm'
      ? 0.78
      : 1
    : f.weather.type === 'Snow'
      ? 0.8
      : f.weather.type === 'Rain'
        ? 0.88
        : 1;
  const step = Math.min(d, dt * a.speed * climate * slow * (climb ? 0.45 : 1) * (u.chill > 0 ? 0.48 : 1));
  if (step >= d) {
    u.x = dest.x;
    u.y = dest.y;
    u.pos = next;
  } else {
    u.x += ((dest.x - u.x) * step) / d;
    u.y += ((dest.y - u.y) * step) / d;
    if (direct) u.pos = cell(Math.round(u.x), Math.round(u.y));
  }
}
function hazards(f, dt) {
  const r = f.run;
  for (const map of [f.fires, f.burning])
    for (const [pos, t] of map) {
      const remaining = t - dt * (f.weather.type === 'Rain' ? 2 : 1);
      if (remaining <= 0) map.delete(pos);
      else map.set(pos, remaining);
      if (map === f.fires && Math.floor(t * 2) !== Math.floor(remaining * 2))
        strike(f, f.structures.get(pos), 5);
    }
  if (r.land === 'volcano' && (f.eruption -= dt) <= 0) {
    const vent = cell(Math.floor(f.time / 6) % 2 ? 3 : 11, 5);
    fx(f, 'fireball', point(vent), 2.3);
    for (const b of [...r.built]) if (dist(point(b.pos), point(vent)) <= 2.3) strike(f, b, 25);
    for (const u of f.units) if (dist(u, point(vent)) <= 2.3) damage(f, u, 45);
    f.eruption = 6;
  }
}
function finish(f, random) {
  const r = f.run;
  r.cleared++;
  spoils(f, random);
  const grail = r.relics.includes('chalice');
  f.income =
    65 +
    f.town.wages +
    (grail ? 50 : 0) +
    (r.tech.includes('trade') ? 35 : 0) +
    r.built.reduce((sum, b) => sum + (base(r, b).income || 0), 0);
  r.gold = Math.min(99999, r.gold + f.income);
  f.reward =
    (r.cleared % 4 === 0 ? 3 : r.cleared % 2 === 0 ? 1 : 2) + Number(r.land === 'forest') + Number(grail);
  r.lore = Math.min(50, r.lore + f.reward);
  r.score = Math.min(
    maxScore,
    r.score + 200 * r.cleared + Math.round((100 * r.built[0].hp) / maximum(r.built[0])),
  );
  f.outcome = r.cleared >= limit(r) ? 'won' : 'clear';
}
export function tick(f, dt, random = Math.random) {
  if (f.outcome) return;
  f.time += dt;
  f.cool = Math.max(0, f.cool - dt);
  f.cast = Math.max(0, f.cast - dt);
  f.clock -= dt;
  if (f.spawned < f.queue.length && f.clock <= 0) {
    const i = f.spawned++,
      gates = realms[f.run.land].gates;
    spawn(f, f.queue[i], gates[(i + f.run.cleared) % gates.length]);
    const naval = f.run.land === 'coast';
    // Two ships unload three soldiers each before returning for the next group.
    f.clock =
      naval && f.spawned % 6 === 0 ? 2.4 : Math.max(0.41, 0.87 - f.run.cleared * 0.04) * (naval ? 0.75 : 1);
  }
  hazards(f, dt);
  if (f.outcome) return;
  for (const w of f.weapons) if (w.b.hp > 0 && (w.timer -= dt) <= 0) fire(f, w);
  for (const a of f.allies) defend(f, a, dt);
  f.units = f.units.filter((u) => u.hp > 0);
  for (const u of f.units) {
    advance(f, u, dt);
    if (f.outcome) return;
  }
  f.allies = f.allies.filter((v) => v.hp > 0);
  if (f.spawned === f.queue.length && !f.units.length) finish(f, random);
}
