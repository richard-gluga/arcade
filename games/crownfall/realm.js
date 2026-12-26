import {
  campaign,
  conquered,
  heroes,
  heroLevel,
  incidents,
  maximum,
  relicIds,
  unlockAt,
} from './contract.js';

export const champions = {
  paladin: [
    'Paladin',
    'Sunburst',
    'Holds the line with a shield. Smite enemies and heal nearby troops.',
    'Judgment',
    'Sanctuary',
  ],
  ranger: [
    'Ranger',
    'Eagle eye',
    'Hunts flying foes and siege crews. Pierce a priority target and its escort.',
    'Deadeye',
    'Quickdraw',
  ],
  mage: [
    'Archmage',
    'Fireball',
    'Lightning jumps between foes. Blast a wide area and ignite oil.',
    'Inferno',
    'Spellweave',
  ],
  necro: [
    'Necromancer',
    'Raise dead',
    'Turns fallen enemies into skeletons. Drain life and summon two more.',
    'Soul feast',
    'Requiem',
  ],
};
export const relics = {
  horn: ['Horn of Dawn', 'Two free knights join every wave.'],
  sun: ['Solar Lens', 'All towers gain half a tile of range.'],
  glacier: ['Shard of Winter', 'Frozen targets take double shatter damage. Volleys chill.'],
  ember: ['Everflame', 'All volleys inflict 60% more damage.'],
  hammer: ['Stoneheart', 'Every structure recovers 35 HP between waves.'],
  chalice: ['Royal Grail', 'Each victory yields 50 gold and 1 extra lore.'],
};
export const styles = ['Highland stone', 'Sunspire citadel', 'Moonlit bastion'];
export const unlocks = [
  'Ranger',
  'Archmage & Sunspire citadel',
  'Open Plains',
  'Necromancer & Moonlit bastion',
  'Frozen Tundra',
  'Volcanic Rift',
  'Endless survival',
];
export const allowedHero = (s, r, id) =>
  heroes.includes(id) && (r.mode !== 'campaign' || unlockAt[heroes.indexOf(id)] <= conquered(s));
export function equip(r, id) {
  if (['blade', 'charm'].includes(id) && r.gear !== id && r.gold >= 60) {
    r.gear = id;
    r.gold -= 60;
    return true;
  }
  if (['power', 'haste'].includes(id) && !r.skill && heroLevel(r) >= 2) {
    r.skill = id;
    return true;
  }
  return false;
}
export const heroPower = (r) =>
  (1 + 0.24 * (heroLevel(r) - 1)) * (r.skill === 'power' ? 1.55 : 1) * (r.gear === 'blade' ? 1.4 : 1);
export const castDelay = (r) => 12 * (r.skill === 'haste' ? 0.6 : 1) * (r.gear === 'charm' ? 0.7 : 1);
export const levels = (r, kind) => r.built.reduce((sum, b) => sum + (b.kind === kind ? b.level : 0), 0);
export function village(r) {
  const harvest = levels(r, 'farm') * (r.land === 'plains' ? 14 : 8);
  const capacity = Math.min(16, r.recruits + levels(r, 'barracks') * 2);
  const available = r.food + harvest;
  const upkeep = Math.ceil(r.workers / 5);
  const fed = Math.min(r.workers, available * 5);
  const soldiers = Math.max(0, Math.min(capacity, Math.floor((available - upkeep) / 2)));
  const food = Math.max(0, Math.min(999, available - upkeep - soldiers * 2));
  const smith = Math.min(50, levels(r, 'forge') * 10);
  return { stored: r.food, harvest, capacity, soldiers, upkeep, fed, food, smith, wages: fed * 2 };
}
export function weather(r) {
  const w = r.cleared;
  const type =
    r.land === 'tundra'
      ? 'Snow'
      : ['Clear', 'Rain', 'Clear', 'Fog', 'Clear', 'Storm', 'Clear', 'Rain', 'Storm', 'Clear', 'Fog', 'Storm'][
          w % 12
        ];
  const night = w % 4 === 3 || w % 4 === 2;
  return {
    type,
    night,
    tip: {
      Clear: 'Clear skies. Full range and visibility.',
      Snow: 'Frost slows ground troops by 20%. Water moats freeze solid.',
      Rain: 'Ground troops move 12% slower. Fires burn out twice as fast.',
      Fog: 'Towers lose 15% of their range.',
      Storm: 'Lightning boosts arcane damage by 40%. Wind slows fliers.',
    }[type],
  };
}
const choice = (label, changes = {}, costHp = 0) => ({ label, changes, costHp });
export const council = {
  refugees: [
    'Refugees at the gate',
    'Twenty families seek shelter. Every five workers eat one food and each fed worker earns two gold per wave.',
    [
      choice('Welcome 20 workers · 8 food', { workers: 20, food: -8 }),
      choice('Recruit 4 guards · 100 gold', { recruits: 4, gold: -100 }),
      choice('Turn them away'),
    ],
  ],
  merchant: [
    'A wandering merchant',
    'A caravan offers provisions before the next assault.',
    [
      choice('Buy 20 food · 35 gold', { food: 20, gold: -35 }),
      choice('Sell 8 food · gain 70 gold', { food: -8, gold: 70 }),
      choice('Let the caravan pass'),
    ],
  ],
  plague: [
    'Fever in the village',
    'The healers need funds for medicine. A quarantine will cost supplies.',
    [
      choice('Hire healers · 50 gold', { gold: -50 }),
      choice('Quarantine · spend 6 food', { food: -6 }),
      choice('Lose up to 4 workers', { workers: -4 }),
    ],
  ],
  wizard: [
    'The wizard’s bargain',
    'An archivist has deciphered a banned spell. The keep itself can power the ritual.',
    [
      choice('Study it · 70 gold for 3 lore', { gold: -70, lore: 3 }),
      choice('Sacrifice 45 keep HP for 2 lore', { lore: 2 }, 45),
      choice('Refuse the ritual'),
    ],
  ],
  crown: [
    'A royal demand',
    'The queen needs provisions for her armies. Her engineers offer knowledge in return.',
    [
      choice('Send 10 food · gain 3 lore', { food: -10, lore: 3 }),
      choice('Send 60 gold · gain 2 guards', { gold: -60, recruits: 2 }),
      choice('Decline · lose up to 1 lore', { lore: -1 }),
    ],
  ],
};
const caps = { gold: 99999, food: 999, workers: 99, recruits: 12, lore: 50 };
export function affordable(r, c) {
  return (
    !!c &&
    r.built[0].hp > c.costHp &&
    Object.entries(c.changes).every(
      ([k, v]) => (r[k] + v >= 0 || k === 'workers' || k === 'lore') && (v <= 0 || r[k] < caps[k]),
    )
  );
}
export function decide(r, i) {
  const c = council[r.event]?.[2][i];
  if (!affordable(r, c)) return false;
  for (const [k, v] of Object.entries(c.changes)) r[k] = Math.max(0, Math.min(caps[k], r[k] + v));
  r.built[0].hp -= c.costHp;
  r.event = '';
  return true;
}
export function spoils(f, random = Math.random) {
  const r = f.run;
  if (f.bossKills) {
    const pool = relicIds.filter((id) => !r.relics.includes(id));
    if (pool.length) {
      f.drop = pool[Math.floor(random() * pool.length)];
      r.relics.push(f.drop);
    }
  }
  if (r.relics.includes('hammer')) for (const b of r.built) b.hp = Math.min(maximum(b), b.hp + 35);
  if ([2, 5, 7, 10].includes(r.cleared % 12)) r.event = incidents[Math.floor(random() * incidents.length)];
}
export const objectives = (r) => [
  ['Reclaim the territory', true],
  ['Finish with at least 90% keep health', r.built[0].hp >= 0.9 * maximum(r.built[0])],
  ['Finish with 150 gold in reserve', r.gold >= 150],
];
export function record(s, r, won) {
  for (const id of r.relics) if (!s.codex.includes(id)) s.codex.push(id);
  if (r.mode === 'endless') s.survival = Math.max(s.survival, r.cleared);
  else s.best[r.land] = Math.max(s.best[r.land], r.score);
  if (!won || r.mode !== 'campaign') return '';
  const first = !s.crowns[r.land];
  const result = objectives(r);
  s.crowns[r.land] |= result.reduce((sum, [, met], i) => sum + (met ? 1 << i : 0), 0);
  return (
    result.filter(([, met]) => met).length +
    ' of 3 crowns earned' +
    (first ? ' · Unlocked ' + unlocks[campaign.indexOf(r.land)] : '')
  );
}
