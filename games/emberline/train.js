import { rival, raidStep } from './raid.js';
import { arm, combatStep, onKill } from './lockshot.js';
import {
  crewState,
  systemState,
  emit as signal,
  refill,
  service,
  journey,
  live,
  linked,
  mend,
  extinguish,
} from './crew.js';
import { formation, guardianDue, introduction } from './waves.js';
import { awaken, guardian } from './guardians.js';
import { mintYield, output, baseDamage, interval } from './railway.js';
import { manifest, mergeAllTime, limits } from './progress.js';

export const regions = ['Sector 09', 'Cryo Port', 'The Spire', 'Ashfall'];
export const bosses = ['Shrike', 'Winter Queen', 'Thunderhead', 'The Last Eclipse'];
export const engines = [
  ['Vanguard', 'Balanced • extra 30 hull', 0],
  ['Slipstream', 'Cryo car • 35% faster burst', 3],
  ['Bulldozer', 'Arc car • 25% stronger attacks', 6],
];
// Cost is for coupling a new car. Rank three installs a permanent specialization.
export const catalog = [
  [
    'Locomotive',
    0,
    'The heart of the train. Boosts hull and Burst power.',
    'Beacon • Burst mends every car',
    'Comet • double Burst power',
    '#ffab46',
  ],
  [
    'Vulcan',
    55,
    'Rotary cannon. Rips through fast drones one at a time.',
    'Duplex • hit a second foe',
    'Lance • double power against bosses and brutes',
    '#ffad56',
  ],
  [
    'Cryo tank',
    70,
    'Coolant shells slow a cluster for 2s.',
    'Deep ice • twice the slow time',
    'Shatter • double damage against chilled foes',
    '#85faff',
  ],
  [
    'Arc tower',
    80,
    'Lightning jumps between three nearby drones.',
    'Fork • chain to five foes',
    'Surge • faster strikes',
    '#af91ff',
  ],
  [
    'Aegis',
    65,
    'Spins a protective shield around the train.',
    'Mirror • reflect hits',
    'Aurora • shield charges twice as fast',
    '#6ef7da',
  ],
  [
    'Med bay',
    75,
    'Mends the most damaged car every few seconds.',
    'Spray • also douse flames',
    'Triage • heal the entire train',
    '#53f6a2',
  ],
  [
    'Missiles',
    90,
    'A guided rocket detonates over a cluster after 0.45s.',
    'Cluster • much larger splash',
    'Napalm • burn targets for 2s',
    '#ff6538',
  ],
  [
    'Foundry',
    60,
    'Collects bonus scrap at every station.',
    'Bounty • extra scrap per foe',
    'Tempered • boosts all attacks by 20%',
    '#ffe196',
  ],
  [
    'Railgun',
    105,
    'Heavy slug targets the toughest drone. Excess damage punches through to another.',
    'Twin rail • extra slug',
    'Focus • stronger against wounded foes',
    '#ff3b41',
  ],
];
export const research = [
  ['Iron heart', '+15 hull on every car'],
  ['Fleet boots', '+18% walking speed'],
  ['Toolbox', '+25% repair and dousing'],
  ['Hot start', '+15 starting scrap'],
  ['Bright core', '+10% attack power'],
  ['Capacitor', '−1 second Burst cooldown'],
];
export const relics = [
  ['Tailwind', 'Fast throttle adds 35% attack power.'],
  ['Fireproof', 'Cut all burn damage by 80%.'],
  ['Salvage rig', 'Each foe drops 2 extra scrap.'],
  ['Shield pack', 'Start each wave with 60 shield.'],
  ['Double shift', 'Engineer doubles the speed of a healthy car.'],
  ['Coolant', 'Burst cooldown drops by a third.'],
  ['Depot crew', 'Arrive at stations with full hull.'],
  ['Coolant leak', 'All attacks slow their targets.'],
  ['Reflex chip', 'Dodging a strike instantly readies Burst.'],
];
export const cap = (x, a, b) => Math.min(b, Math.max(a, x));
export function rng(seed) {
  let s = seed >>> 0;
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
}
export const region = (wave) => Math.floor((wave - 1) / 3);
export const has = (r, id) => r.relics.includes(id);
export const hull = (s, c) => (c.type ? 84 : s.engine ? 132 : 162) + s.tech[0] * 15 + 18 * (c.rank - 1);
function newCar(s, type) {
  const car = { type, rank: 1, path: 0, hp: 1 };
  car.hp = hull(s, car);
  return car;
}
export function embark(s, seed, difficulty = 0) {
  if (s.run || (difficulty && s.best.wave < 12)) return false;
  s.runs = Math.min(999999, s.runs + 1);
  s.run = {
    ...manifest(),
    seed,
    stage: 'fight',
    wave: 1,
    difficulty,
    scrap: s.tech[3] * 15,
    score: 0,
    combo: 0,
    rescues: 0,
    cars: [0, 1, [4, 2, 3][s.engine]].map((t) => newCar(s, t)),
    relics: [],
  };
  return true;
}
export const techPrice = (tier) => 2 + tier * 2;
export function study(s, i) {
  const tier = s.tech[i],
    price = techPrice(tier);
  if (s.run || tier === undefined || tier >= 4 || price > s.cinders) return false;
  s.tech[i]++;
  s.cinders -= price;
  return true;
}
export function choices(r) {
  const pool = relics.map((_, i) => i).filter((i) => !has(r, i)),
    pick = rng(r.seed + r.wave * 9127);
  return Array.from({ length: 3 }, () => pool.splice(Math.floor(pick() * pool.length), 1)[0]);
}
export function claim(r, id) {
  if (r.stage !== 'draft' || !choices(r).includes(id)) return false;
  r.relics.push(id);
  r.stage = 'station';
  return true;
}
export const canSalvage = (r, i) => r.cars.some((c, j) => j !== i && [1, 2, 3, 6, 8].includes(c.type));
export const upgradePrice = (c) => [0, 35, 60, 90, 120][c.rank];
export const refundPrice = (c) => Math.floor((catalog[c.type][1] + [0, 0, 35, 95, 185, 305][c.rank]) * 0.6);
export const repairPrice = (r) => 18 + 6 * region(r.wave);
export function purchase(s, action, i, path = 0) {
  const r = s.run;
  if (r?.stage !== 'station') return false;
  const car = r.cars[i];
  if (action === 'couple') {
    if (!catalog[i] || i === 0 || r.cars.length >= 6 || catalog[i][1] > r.scrap) return false;
    r.scrap -= catalog[i][1];
    r.cars.push(newCar(s, i));
  } else if (action === 'upgrade') {
    if (!car || car.rank >= 5 || upgradePrice(car) > r.scrap || (car.rank === 2 && ![1, 2].includes(path)))
      return false;
    r.scrap -= upgradePrice(car);
    if (car.rank === 2) car.path = path;
    car.rank++;
    car.hp = hull(s, car);
  } else if (action === 'salvage') {
    if (!car || !i || r.cars.length <= 3 || !canSalvage(r, i)) return false;
    r.cars.splice(i, 1);
    r.scrap = Math.min(99999, r.scrap + refundPrice(car));
  } else if (action === 'mend') {
    if (r.scrap < repairPrice(r) || r.cars.every((c) => c.hp === hull(s, c))) return false;
    r.scrap -= repairPrice(r);
    r.cars.forEach((c) => (c.hp = hull(s, c)));
  } else return false;
  return true;
}
export const cooldown = (s, r) => (14 - s.tech[5]) * (s.engine === 1 ? 0.65 : 1) * (has(r, 5) ? 0.67 : 1);
export function records(f) {
  const r = f.r;
  return { score: r.score, combo: r.combo, rescues: r.rescues, wave: r.wave - Number(f.end !== 'clear') };
}
// Positions are relative to the center of the consist. Enemy altitude is a
// fraction of the available sky so that rotating the phone never resets a wave.
export const spacing = 68;
export const carX = (f, i) => ((f.r.cars.length - 1) / 2 - i) * spacing + f.x;
// Don't give an all-clear for a guard that will expire before impact.
export function strikeSafe(f, aim) {
  const lightning = aim === f.bolt;
  if (Math.abs(carX(f, aim.i) - aim.x) > (lightning ? 31 : 30)) return true;
  if (lightning) return f.guard > aim.left;
  const frozen = Math.max(0, f.boss.frozen || 0);
  const slowed = Math.max(0, f.boss.slow - frozen);
  return f.guard > frozen + aim.left + Math.min(slowed * 0.2, aim.left * 0.25);
}
export const width = (f) => Math.max(388, f.r.cars.length * spacing + 134);
export const speed = (f) => (1 + f.x / 100) * (f.tempo ?? 0.52);
export function departure(s, { practice = false } = {}) {
  const r = structuredClone(s.run),
    rand = rng(r.seed + 9089 * r.wave),
    intro = practice ? undefined : introduction(r);
  const f = {
    r,
    ...crewState(s, r),
    ...arm(r),
    rand,
    t: 0,
    x: 0,
    gear: 0,
    person: 1,
    dest: 1,
    walk: 0,
    facing: 1,
    work: '',
    manual: false,
    burst: 0,
    guard: 0,
    shield: has(r, 3) ? 60 : 0,
    charge: cooldown(s, r),
    chain: 0,
    streak: 0,
    foes: [],
    rockets: [],
    events: [],
    spawn: 0,
    practice,
    intro,
    tempo: intro?.tempo ?? 1,
    next: intro?.arrivals?.[0] ?? intro?.first ?? 0.5,
    storm: intro?.storm ?? 5.4,
    signAt: intro?.signAt ?? (r.wave === 1 ? Infinity : 8.6),
    leakAt: intro?.leakAt ?? (r.wave === 1 ? Infinity : 3.3),
    bolt: null,
    total: 8 + r.wave * 2 + Math.floor(r.wave / 2),
    kills: 0,
    dodges: 0,
    mark: null,
    systems: r.cars.map((c, i) => ({ ...systemState(), max: hull(s, c), heat: 0, clock: i * 0.22, flash: 0 })),
  };
  f.raid = practice ? null : rival(r.wave, r.difficulty);
  if (f.raid) {
    // Give the heist its own opening before any of the usual warnings.
    if (!r.difficulty) {
      f.next = 2.6;
      f.storm = f.raid.left + 1.25;
    }
    if (intro) {
      f.leakAt = 12;
      f.signAt = 20.5;
    } else {
      f.leakAt = f.storm + 2.7;
      f.signAt = f.leakAt + 4.4;
    }
  }
  return f;
}
function harm(f, i, power, ignite = false) {
  if (f.guard > 0) return;
  const { r } = f,
    c = r.cars[i],
    sys = f.systems[i];
  if (sys.armour > 0) power *= 0.3;
  const blocked = Math.min(power, f.shield);
  if (blocked && r.cars.some((c) => c.type === 4 && c.hp > 0 && c.path === 1))
    for (const e of f.foes) e.hp -= blocked * 0.8;
  f.shield -= blocked;
  c.hp = Math.max(0, c.hp - power + blocked);
  // Full absorption stops ignition. Further hits cannot erase dousing work.
  const fire = ignite && f.soaked <= 0 && power > blocked && sys.heat <= 0;
  if (fire) sys.heat = 1;
  r.report.damage = Math.min(1000000, r.report.damage + Math.max(0, power - blocked));
  sys.flash = 0.24;
  signal(f, fire ? 'fire' : 'hurt', { i, blocked: blocked === power });
}
export function cast(f) {
  if (f.burst > 0 || f.end) return false;
  const c = f.r.cars[0];
  for (const e of f.foes) {
    e.hp -= (26 + 10 * c.rank) * (c.path === 2 ? 2 : 1);
    e.slow = 2;
    if (e.type !== 5) e.y = Math.min(0.96, e.y + 0.18);
    e.flash = 0.18;
  }
  if (c.path === 1) f.r.cars.forEach((_, i) => mend(f, i, 32));
  f.guard = 1.55;
  f.burst = f.charge;
  signal(f, 'burst');
  return true;
}
export function send(f, i) {
  f.dest = cap(i, 0, f.r.cars.length - 1);
  f.manual = false;
}
function engineer(f, s, dir, work, dt) {
  const { r } = f;
  const last = r.cars.length - 1,
    stride = dt * 2.45 * (1 + s.tech[1] * 0.18);
  if (dir) {
    f.dest = cap(f.person + dir * stride, 0, last);
    f.manual = true;
  }
  const step = cap(f.dest - f.person, -stride, stride);
  f.person += step;
  f.work = '';
  if (step) {
    f.walk += dt;
    f.facing = -Math.sign(step);
    return;
  }
  f.walk = 0;
  if (f.manual && !work) return;
  const i = Math.round(f.person);
  const amount = dt * (1 + s.tech[2] * 0.25) * (f.gear === -1 ? 1.4 : 1);
  service(f, i, amount);
}
function spawn(f) {
  const { r, rand } = f,
    n = f.spawn++,
    { type, hp, delay, side, y, ranged } = formation(f, n);
  const x = side * width(f) * (0.23 + rand() * 0.21);
  const i = rand() < 0.34 ? 0 : Math.floor(rand() * r.cars.length);
  f.foes.push({
    x,
    y,
    type,
    age: 0,
    hp,
    max: hp,
    i,
    side,
    slow: 0,
    burn: 0,
    flash: 0,
    // In later districts bombers and siphons shoot from the air.
    ranged,
    attack: ranged ? 2.5 - r.wave * 0.08 : 0,
  });
  // Give new players a clean sight of the first drone before the gun fires.
  if (n === 0 && f.intro && r.wave === 1) f.systems[1].clock = 0.55;
  if (type === 5) awaken(f, f.foes.at(-1));
  f.next += delay;
}
function approach(f, dt) {
  const { r } = f;
  for (const e of f.foes) {
    const { type, i } = e;
    e.flash -= dt;
    e.burn -= dt;
    e.slow -= dt;
    if (e.burn > 0) e.hp -= dt * 16;
    if (e.hp <= 0) continue;
    if (e.frozen > 0) {
      e.frozen -= dt;
      continue;
    }
    const step = dt * (type === 5 ? 1 : f.tempo) * (e.slow > 0 ? (type === 5 ? 0.8 : 0.46) : 1);
    e.age += step;
    if (type === 5) {
      guardian(f, e, step, harm, width(f), carX);
      continue;
    }
    const target = carX(f, i);
    const hover = [0.01, 0.01, 0.28, 0.01, 0.13, 0.62][type];
    const dive = r.wave >= 4 ? 1.25 : 1;
    const rate =
      dive * [0.147, 0.203, 0.148, 0.122, 0.164, 0.08][type] * (1 + 0.18 * r.difficulty + 0.022 * r.wave);
    e.y = Math.max(hover, e.y - step * rate);
    const aim = target + Math.sin(e.age * (type === 1 ? 5 : 2)) * Math.min(24, e.y * 90);
    e.x += (aim - e.x) * step * 1.35;
    const ranged = e.ranged;
    if (!ranged && e.y > hover) continue;
    e.attack -= step;
    if (e.attack > 0 || (!ranged && Math.abs(target - e.x) > 26)) continue;
    const power = [14, 10, 9, 24, 7][type] * (1 + 0.04 * r.wave + r.difficulty * 0.44);
    harm(f, i, power, type === 2);
    if (type === 4 && f.guard <= 0) {
      f.shield = Math.max(0, f.shield - 20);
      f.burst = Math.min(f.charge, f.burst + 1.5);
    }
    if (type < 2 || type === 3) {
      e.gone = true;
      f.chain = 0;
    } else {
      e.attack = 2.25;
      signal(f, 'sting', { e, i });
    }
  }
}
function strike(f, dt) {
  if (f.t >= f.storm && !f.bolt && !f.checkpoint && !f.boss?.aim) {
    const i = f.r.wave === 1 && f.dodges === 0 ? 2 : Math.floor(f.rand() * f.r.cars.length);
    f.bolt = { x: carX(f, i), i, left: f.intro?.warning ?? (f.r.difficulty ? 1.85 : 2.15) };
    signal(f, 'alarm', { i });
    f.storm = f.intro ? Infinity : f.t + Math.max(4.8, 8.7 - f.r.wave * 0.32);
  }
  const b = f.bolt;
  if (b && (b.left -= dt) <= 0) {
    const dodged = Math.abs(carX(f, b.i) - b.x) > 31;
    if (dodged) {
      f.dodges++;
      f.charged = true;
      refill(f, 14);
      f.r.scrap = Math.min(99999, f.r.scrap + 6);
      f.burst = has(f.r, 8) ? 0 : Math.max(0, f.burst - 3);
    } else harm(f, b.i, 19 + f.r.wave, true);
    signal(f, 'bolt', { ...b, dodged, blocked: !dodged && f.guard > 0 });
    f.bolt = null;
  }
}
// Target selection is shared by the firing logic and the moving gun mounts.
export function targetsFor(f, i) {
  const kind = f.r.cars[i].type;
  const priority = (e) =>
    e === f.mark
      ? -100
      : e.part
        ? 0.37
        : kind === 8
          ? -e.hp / 1000
          : e.y + (e.type === 5 ? -0.36 : 0) + Math.abs(carX(f, i) - e.x) / 850;
  return f.foes.filter((e) => e.hp > 0 && !e.gone).sort((a, b) => priority(a) - priority(b));
}
const distance = (a, b) => Math.hypot(a.x - b.x, 150 * (a.y - b.y));
function chain(targets, limit) {
  const hits = [targets[0]];
  while (hits.length < Math.min(limit, targets.length)) {
    const a = hits.at(-1);
    hits.push(
      targets.filter((e) => !hits.includes(e)).reduce((b, e) => (distance(e, a) < distance(b, a) ? e : b)),
    );
  }
  return hits;
}
// A rocket follows its lock through the dive. If the target is destroyed
// en route, guidance can reacquire the nearest surviving contact.
function detonate(f, dt) {
  for (let j = f.rockets.length - 1; j >= 0; j--) {
    const rocket = f.rockets[j];
    const lock = rocket.target;
    if (lock.hp <= 0 || lock.gone) {
      const remaining = f.foes.filter((e) => e.hp > 0 && !e.gone);
      if (remaining.length)
        rocket.target = remaining.reduce((b, e) => (distance(e, lock) < distance(b, lock) ? e : b));
    }
    if ((rocket.left -= dt) > 0) continue;
    f.rockets.splice(j, 1);
    const { target, i, path, damage } = rocket;
    const radius = path === 1 ? 145 : 95;
    for (const e of f.foes) {
      if (e.gone || e.hp <= 0 || distance(target, e) >= radius) continue;
      e.hp -= damage * (e === f.mark ? 1.2 : 1);
      e.flash = 0.16;
      if (path === 2) e.burn = 2;
      if (has(f.r, 7)) e.slow = Math.max(e.slow, 0.8);
    }
    signal(f, 'blast', { i, e: target, radius });
  }
}
// Slow the exchange of shots and fire damage together. Steering, service,
// guard and player ability timers remain in real seconds.
function operate(f, s, dt) {
  const { r } = f;
  const mint = r.cars.filter((c) => c.type === 7 && c.path === 2 && c.hp > 0).length;
  const boost =
    1 + s.tech[4] * 0.1 + mint * 0.2 + (s.engine === 2 ? 0.25 : 0) + (has(r, 0) && f.gear === 1 ? 0.35 : 0);
  for (let i = 0; i < r.cars.length; i++) {
    const c = r.cars[i],
      sys = f.systems[i],
      kind = c.type;
    sys.flash -= dt;
    if (sys.heat > 0) {
      const burn = Math.min(c.hp, dt * f.tempo * (has(r, 1) ? 1.4 : (f.intro?.burn ?? 7)));
      r.report.damage = Math.min(1000000, r.report.damage + burn);
      c.hp -= burn;
    }
    if (!live(f, i)) continue;
    const manned = f.work === 'Boosting' && Math.round(f.person) === i;
    const rate =
      (manned ? (has(r, 4) ? 2 : 1.45) : 1) * (f.turbo ? 2 : 1) * (kind === 1 && linked(f, i, 3) ? 1.4 : 1);
    if (kind === 7 && manned) f.burst = Math.max(0, f.burst - dt * 0.35);
    if (!kind && manned) f.burst = Math.max(0, f.burst - dt * (rate - 1));
    if (!kind || !c.hp || kind === 7 || (sys.clock -= dt * f.tempo * rate * (sys.heat > 0 ? 0.45 : 1)) > 0)
      continue;
    const level = output(c.rank);
    if (kind === 4) {
      const shield = f.shield;
      f.shield = Math.min(100, f.shield + level * (c.path === 2 ? 8 : 4));
      if (f.shield > shield) signal(f, 'charge', { i });
    } else if (kind === 5) {
      const target = r.cars.reduce(
        (a, b, j) => (b.hp / f.systems[j].max < r.cars[a].hp / f.systems[a].max ? j : a),
        0,
      );
      r.cars.forEach((v, j) => {
        if (c.path === 2 || j === target) {
          const surplus = mend(f, j, level * 10);
          if (linked(f, i, 1)) f.shield = Math.min(100, f.shield + surplus);
        }
        if (c.path === 1 && f.systems[j].heat > 0) {
          if (f.systems[j].heat <= 0.6) extinguish(f, j);
          else f.systems[j].heat -= 0.6;
        }
      });
      signal(f, 'mend', { i: target, source: i, all: c.path === 2 });
    } else {
      const targets = targetsFor(f, i);
      if (!targets.length) continue;
      const a = targets[0];
      let hits = targets.slice(0, 1);
      if (kind === 3) hits = chain(targets, c.path === 1 ? 5 : 3);
      if (kind === 2) hits = targets.filter((e) => distance(e, a) < 64);
      if ((kind === 1 || kind === 8) && c.path === 1) hits = targets.slice(0, 2);
      if (kind === 6) {
        const payload = linked(f, i, 2) && r.scrap > 0;
        if (payload) r.scrap--;
        const rocket = {
          i,
          target: a,
          path: c.path,
          damage: baseDamage[kind] * level * boost * (payload ? 2 : 1),
          left: 0.45,
        };
        f.rockets.push(rocket);
        signal(f, 'launch', { i, rocket });
        sys.clock = interval(c);
        continue;
      }
      const pierced = [];
      const liveRail = kind === 8 && linked(f, i, 4) && f.steam >= 2;
      // The linked engine can repeat the first slug if its target survives.
      for (let j = 0; j < hits.length + Number(liveRail); j++) {
        const e = hits[j] ?? a;
        if (e.hp <= 0) continue;
        if (j === hits.length) f.steam -= 2;
        let damage = baseDamage[kind] * level * boost;
        if (e === f.mark) damage *= 1.2;
        if (kind === 3 && linked(f, i, 0) && e.slow > 0) damage *= 3;
        if (
          c.path === 2 &&
          ((kind === 1 && [3, 5].includes(e.type)) ||
            (kind === 2 && e.slow > 0) ||
            (kind === 8 && e.hp < e.max * 0.55))
        )
          damage *= 2;
        e.hp -= damage;
        e.flash = 0.09;
        if (kind === 2) e.slow = c.path === 1 ? 4 : 2;
        else if (has(r, 7)) e.slow = Math.max(e.slow, 0.8);
        if (kind === 8 && e.hp < 0) {
          // Carry only the unused energy of this slug into a second target.
          const next = targets.find((b) => b.hp > 0 && !hits.includes(b));
          if (next) {
            next.hp += e.hp;
            next.flash = 0.14;
            pierced.push({ from: e, to: next });
          }
        }
      }
      signal(f, 'shot', { i, kind, hits, pierced });
    }
    sys.clock = interval(c);
  }
}
function settleHits(f) {
  const { r } = f;
  f.foes = f.foes.filter((e) => {
    if (e.hp > 0 && !e.gone && !(e.part && e.parent.hp <= 0)) return true;
    if (f.mark === e) f.mark = null;
    if (e.part) {
      if (e.hp <= 0) {
        e.parent.armoured = false;
        r.report.parts = Math.min(8, r.report.parts + 1);
        signal(f, 'break', { e });
      }
      return false;
    }
    if (e === f.boss) {
      f.boss = null;
      signal(f, 'defeat', { e });
    }
    if (!e.gone) {
      f.kills++;
      onKill(f);
      f.chain = Math.min(999, f.streak > 0 ? f.chain + 1 : 1);
      f.streak = 2.5;
      r.combo = Math.max(r.combo, f.chain);
      const points = Math.round(
        [80, 65, 110, 160, 120, 900][e.type] *
          (1 + Math.min(10, f.chain - 1) * 0.1) *
          (r.difficulty ? 1.6 : 1) *
          (f.gear === 1 ? 1.2 : 1),
      );
      r.score = Math.min(limits.score, r.score + points);
      r.scrap = Math.min(
        99999,
        r.scrap +
          (e.type === 5 ? 22 : r.wave <= 3 ? 3 : 2) +
          (has(r, 2) ? 2 : 0) +
          r.cars.filter((c) => c.type === 7 && c.hp && c.path === 1).length,
      );
      signal(f, 'pop', { e, points });
    }
    signal(f, 'poof', { e });
  });
}
export function tick(f, s, dt, dir = 0, work = false) {
  if (f.end) return;
  f.t += dt;
  f.streak -= dt;
  f.guard -= dt;
  journey(f, dt, harm);
  f.burst = Math.max(0, f.burst - dt);
  engineer(f, s, dir, work, dt);
  // A train which clears a pack early can keep its chain into the next one.
  // Leave the full respite if there's a service job or an active warning.
  if (
    f.r.wave >= 4 &&
    !f.intro &&
    !f.raid &&
    f.next < Infinity &&
    f.next - f.t > 1.8 &&
    f.foes.length === 0 &&
    !f.bolt &&
    !f.leak &&
    !f.checkpoint &&
    f.r.cars.every((c, i) => !f.systems[i].heat && !f.systems[i].ice && c.hp === f.systems[i].max)
  )
    f.next = f.t + 1.8;
  // A guardian can only start its dive after the route signal.
  if (f.t >= f.next && f.spawn < f.total) {
    if (guardianDue(f, f.spawn) && (f.checkpoint || Number.isFinite(f.signAt))) f.next = f.t + 0.7;
    else spawn(f);
  }
  strike(f, dt);
  raidStep(f, dt, harm);
  combatStep(f, dt);
  detonate(f, dt);
  approach(f, dt);
  operate(f, s, dt);
  settleHits(f);
  if (f.r.cars[0].hp <= 0 || f.r.cars.slice(1).every((c) => !c.hp)) f.end = 'lost';
  else if (f.spawn === f.total && !f.foes.length && !f.checkpoint) f.end = 'clear';
}
// Only station settlement can move the manifest forward or pay out a wave.
export function settle(s, f) {
  if (!f.end || f.paid || s.run?.stage !== 'fight' || s.run.wave !== f.r.wave || s.run.seed !== f.r.seed)
    return;
  f.paid = true;
  const r = f.r,
    clear = f.end === 'clear',
    boss = r.wave % 3 === 0;
  const bonus = clear ? Math.round((200 * f.r.cars[0].hp) / f.systems[0].max) + f.dodges * 60 : 0;
  const reward = clear ? (boss ? 4 : 1) + r.difficulty + f.earned : 0;
  r.report.damage = Math.round(r.report.damage);
  r.report.repaired = Math.round(r.report.repaired);
  r.score = Math.min(limits.score, r.score + bonus);
  s.best = mergeAllTime(s.best, records(f));
  s.cinders = Math.min(99999, s.cinders + reward);
  const scrap = clear
    ? (r.wave === 1 ? 60 : 30) +
      r.cars.reduce((sum, c) => sum + (c.type === 7 && c.hp ? mintYield(c.rank) : 0), 0)
    : 0;
  if (!clear || r.wave === 12) s.run = null;
  else {
    s.run = structuredClone(r);
    s.run.wave++;
    s.run.scrap = Math.min(99999, r.scrap + scrap);
    // Prevent one rough fight from starting a string of disabled cars.
    s.run.cars.forEach((c, i) => {
      const max = f.systems[i].max;
      const floor = Math.ceil(max * (boss ? 0.6 : 0.4));
      c.hp = has(r, 6) ? max : cap(Math.ceil(c.hp) + 18, floor, max);
    });
    s.run.stage = boss ? 'draft' : 'station';
  }
  return { bonus, reward, scrap };
}
