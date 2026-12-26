import { racks, rob } from './raid.js';
import { carIndex, emit, live, mend } from './crew.js';

// All combat equipment belongs to the live fight. Station saves contain only
// settled rewards, so replaying a departure can't bank a second supply crate.
export const reload = 4;
export const aimWindow = 1.6;
export const rounds = [
  ['Repulsor', 'Push drones back'],
  ['Hollow point', '35% more damage'],
  ['Cryo', 'Freeze for 1.6s'],
  ['Fork', 'Jump to two other foes'],
  ['Siphon', 'Gain 5 shield per hit'],
  ['Repair', 'Mend 6 hull per hit'],
  ['Incendiary', 'Burn nearby drones'],
  ['Salvage', 'Earn 2 scrap per hit, up to 12 per wave'],
  ['Sabot', 'Double damage to brutes and bosses'],
];
export const supplies = {
  escort: ['Wingman', 'Auto fire', 'wing', 'Wingman • fires every 2s'],
  scrap: ['+15 scrap', 'For the shop', 'coin', 'Salvaged 15 scrap'],
  stasis: ['Stasis', 'Freeze pulses', 'ice', 'Stasis • freeze pulse every 5s'],
  shield: ['+48 shield', 'Instant cover', 'shield', 'Shield charged'],
  rapid: ['Fast reload', '2× Lockshot', 'scope', 'Lockshot • 2s reload'],
  repair: ['Leech', 'Kills repair', 'tools', 'Each kill repairs 5 hull'],
};
const offers = [
  ['escort', 'scrap'],
  ['stasis', 'rapid'],
  ['repair', 'escort'],
  ['scrap', 'shield'],
  ['stasis', 'repair'],
  ['rapid', 'scrap'],
  ['shield', 'escort'],
  ['rapid', 'repair'],
];
export function arm(r) {
  const index = r.wave === 1 ? 0 : ((r.seed % offers.length) + (r.wave - 2) * 3) % offers.length;
  return {
    aim: null,
    reload: 0,
    charged: false,
    shots: 0,
    bestLock: 0,
    recovered: 0,
    choices: [...offers[index]],
    supply: null,
    pulse: 0,
  };
}

export function supplyReady(f) {
  if (
    f.practice ||
    (f.raid && !f.raid.exit) ||
    f.end ||
    f.supply ||
    f.kills < 3 ||
    f.aim ||
    f.bolt ||
    f.boss?.aim ||
    f.checkpoint ||
    f.leak
  )
    return false;
  if (f.r.wave === 1 && f.intro && f.t < 16.45) return false;
  return !f.systems.some((sys) => sys.heat || sys.ice);
}
function scrap(f, n) {
  f.r.scrap = Math.min(99999, f.r.scrap + n);
}
export function takeSupply(f, slot) {
  if (!supplyReady(f) || (slot !== 0 && slot !== 1)) return false;
  const id = (f.supply = f.choices[slot]);
  if (id === 'scrap') scrap(f, 15);
  if (id === 'shield') f.shield = Math.min(100, f.shield + 48);
  if (id === 'rapid') f.reload *= 0.5;
  emit(f, 'supply', { label: supplies[id][3] });
  return true;
}
function restoreHull(f, amount) {
  let index = 0;
  for (const [j, c] of f.r.cars.entries()) {
    if (c.hp / f.systems[j].max < f.r.cars[index].hp / f.systems[index].max) index = j;
  }
  if (f.r.cars[index].hp < f.systems[index].max) {
    mend(f, index, amount);
    emit(f, 'patch', { i: index });
  }
}
export function onKill(f) {
  if (f.supply === 'repair') restoreHull(f, 5);
}
const alive = (e) => e.hp > 0 && !e.gone && (!e.part || e.parent.hp > 0);
const threats = (f) => f.foes.filter(alive).sort((a, b) => Number(b.part) - Number(a.part) || a.y - b.y);
export function combatStep(f, dt) {
  f.reload = Math.max(0, f.reload - dt);
  if (f.aim) f.aim.locks = f.aim.locks.filter(alive);
  if (f.supply !== 'escort' && f.supply !== 'stasis') return;
  f.pulse = Math.max(0, f.pulse - dt);
  if (f.pulse || !f.foes.length) return;
  const targets = threats(f);
  if (!targets.length) return;
  if (f.supply === 'escort') {
    const e = targets[0];
    e.hp -= 8 + f.r.wave * 1.5;
    e.flash = 0.1;
    f.pulse = 2;
    emit(f, 'escort', { e });
  } else {
    for (const e of targets) e.frozen = Math.max(e.frozen || 0, e.type === 5 ? 0.45 : 1);
    f.pulse = 5;
    emit(f, 'stasis', { hits: targets });
  }
}

export function payload(f) {
  const i = carIndex(f);
  return live(f, i) ? f.r.cars[i].type : 0;
}
const available = (f, e) => alive(e) && (e.rack ? racks(f) : f.foes).includes(e);
export function tag(f, e) {
  const a = f.aim;
  if (
    !a ||
    !e ||
    !available(f, e) ||
    (a.locks.length && !!e.rack !== !!a.locks[0].rack) ||
    a.locks.includes(e) ||
    a.locks.length >= 3
  )
    return false;
  a.locks.push(e);
  emit(f, 'lock', { kind: a.locks.length });
  return true;
}
export function beginAim(f, target, input) {
  if (f.end || f.aim || !target || !available(f, target)) return false;
  if (!target.rack) f.mark = target;
  if (f.reload > 0) return false;
  f.aim = { input, elapsed: 0, locks: [] };
  return tag(f, target);
}
export function aimKey(f) {
  return beginAim(f, racks(f)[0] || threats(f)[0], 'key');
}
// A player gets one short aiming window, even with the trigger held. A quick
// tap fires straight away. Time dilation never advances the simulation twice.
export function aimStep(f, dt) {
  const a = f.aim;
  if (!a) return dt;
  a.elapsed += dt;
  if (a.input === 'key' && a.locks.length < 3 && a.elapsed >= a.locks.length * 0.22) {
    tag(
      f,
      (a.locks[0]?.rack ? racks(f) : threats(f)).find((e) => !a.locks.includes(e)),
    );
  }
  if (a.elapsed >= aimWindow) fire(f);
  return dt * 0.28;
}

const range = (a, b) => Math.hypot(a.x - b.x, 150 * (a.y - b.y));
export function fire(f) {
  const a = f.aim;
  f.aim = null;
  if (!a || f.end || f.reload > 0) return false;
  const hits = a.locks.filter((e) => available(f, e));
  if (!hits.length) return false;
  if (!hits[0].rack) f.mark = hits[0];
  const kind = payload(f),
    n = hits.length,
    charged = f.charged;
  if (!hits[0].rack) f.charged = false;
  f.shots++;
  f.bestLock = Math.max(f.bestLock, n);
  f.reload = f.supply === 'rapid' ? reload / 2 : reload;
  if (hits[0].rack) {
    emit(f, 'lockshot', { kind, hits, extra: [], charged: false });
    rob(f, hits);
    return true;
  }
  const power = (10 + 2 * f.r.wave) * (n === 3 ? 1.3 : 1);
  const extra = [];
  for (const e of hits) {
    const heavy = kind === 8 && (e.type === 3 || e.type === 5);
    e.hp -= power * (heavy ? 2 : kind === 1 ? 1.35 : 1);
    e.flash = 0.14;
    if (kind === 0 && e.type !== 5) e.y = Math.min(1, e.y + 0.2);
    if (kind === 2) e.frozen = Math.max(e.frozen || 0, 1.6);
    if (kind === 6)
      for (const other of f.foes) {
        if (range(e, other) < 72) other.burn = Math.max(other.burn || 0, 1.25);
      }
  }
  if (kind === 4) f.shield = Math.min(100, f.shield + 5 * n);
  if (kind === 5) restoreHull(f, 6 * n);
  if (kind === 7) {
    const amount = Math.min(12 - f.recovered, n * 2);
    f.recovered += amount;
    scrap(f, amount);
  }
  if (kind === 3 || charged) {
    const other = threats(f).filter((e) => !hits.includes(e));
    let prev = hits.at(-1);
    const jumps = (kind === 3 ? 2 : 0) + (charged ? 2 : 0);
    while (other.length && extra.length < jumps) {
      other.sort((a, b) => range(prev, a) - range(prev, b));
      const e = other.shift();
      e.hp -= power * 0.7;
      e.flash = 0.14;
      extra.push(e);
      prev = e;
    }
  }
  // Stored lightning also works against a lone guardian.
  if (charged) for (const e of hits) e.hp -= power * 0.6;
  emit(f, 'lockshot', { kind, hits, extra, charged });
  return true;
}
