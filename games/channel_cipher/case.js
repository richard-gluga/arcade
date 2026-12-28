import { storyLead, validStory, epilogue, chapters } from './serial.js';
// Save extension for the pursuit. Keep the original passport and scoring rules intact.
import {
  validState,
  mergeRecords,
  LOCATION_REGION,
  computeScore as baseScore,
  recordsFromState as baseRecords,
  LIMITS,
} from './contract.js';
import { DEST_BY_ID } from './data-world.js';
export const suspects = ['Finch', 'Rook', 'Viper'];
export const drops = ['tower', 'borough', 'city'];
export const printing = ['Arch', 'Loop', 'Whorl'];
export const evidence = ['Photograph', 'Fingerprint', 'Ticket', 'Receipt'];
export const upgrades = ['Night vision', 'Disguise', 'Drone'];
export const routes = {
  paris: ['eiffel', 'cite', 'louvre', 'seine', 'opera'],
  channel: ['eurostar', 'tower', 'borough'],
  london: ['westminster', 'tower', 'hampton-court', 'british-museum', 'borough', 'city'],
  oxford: ['bodleian', 'christ-church', 'oxford-science'],
};
export function newCase(seed = Math.floor(Math.random() * 65536)) {
  return {
    seed,
    clues: 0,
    kit: 0,
    fox: 'cite',
    seconds: 32,
    trapped: false,
    tagged: false,
    stolen: false,
    heat: 0,
    traced: false,
    route: '',
    resolved: false,
    proof: false,
    ride: false,
    relaxed: false,
  };
}
const base = (s) => {
  if (!s || !Object.hasOwn(s, 'intel')) return s;
  const { intel, ...passport } = s;
  return passport;
};
export function validSave(s) {
  if (!validState(base(s))) return false;
  if (!Object.hasOwn(s, 'intel')) return true;
  const c = s.intel;
  if (!c || typeof c !== 'object' || Array.isArray(c)) return false;
  const template = newCase(0);
  if (Object.hasOwn(c, 'story')) {
    if (!validStory(c.story) || (s.phase === 'solved') !== (c.story.chapter === chapters.length))
      return false;
    template.story = {};
  }
  if (Object.hasOwn(c, 'stunts')) {
    if (
      !Array.isArray(c.stunts) ||
      c.stunts.length !== courses.length ||
      !c.stunts.every((n) => Number.isSafeInteger(n) && n >= 0 && n <= 1200)
    )
      return false;
    template.stunts = [];
  }
  if (
    Object.keys(c).length !== Object.keys(template).length ||
    Object.keys(template).some((k) => typeof c[k] !== typeof template[k])
  )
    return false;
  return (
    ['', 'trap', 'tail'].includes(c.route) &&
    Object.hasOwn(LOCATION_REGION, c.fox) &&
    Object.entries({ seed: 65535, clues: 15, kit: 7, seconds: 60, heat: 3 }).every(
      ([key, max]) => Number.isInteger(c[key]) && c[key] >= 0 && c[key] <= max,
    )
  );
}
export function mergeSaves(a, b) {
  const first = validSave(a) ? a : null;
  const out = mergeRecords(base(first), validSave(b) ? base(b) : null);
  if (first?.intel) out.intel = structuredClone(first.intel);
  return out;
}
export function dossier(c) {
  const who = c.seed % 3,
    where = Math.floor(c.seed / 3) % 3,
    mark = Math.floor(c.seed / 9) % 3;
  const spots = ['cite', 'louvre', 'seine'];
  const first = Math.floor(c.seed / 27) % 3;
  if (c.seed & 128) spots.reverse();
  return {
    who,
    where,
    mark,
    hat: (i) => (i !== (who + 1) % 3) !== !!(c.seed & 512),
    print: (i) => printing[i === (who + 2) % 3 ? (mark + 1) % 3 : mark],
    locations: ['eiffel', ...spots.slice(first), ...spots.slice(0, first)],
    forged: !!(c.seed & 256),
  };
}
export function pursuitLead(s) {
  const c = s.intel;
  if (!c || s.phase !== 'active') return;
  const story = storyLead(s);
  const { locations, where } = dossier(c);
  const mission = (loc, title, action) => ({
    loc,
    title: loc === s.loc ? title : 'Go to ' + DEST_BY_ID[loc].short,
    action,
    body: title + ' · ' + DEST_BY_ID[loc].short,
  });
  if (!s.puzzles.includes('eiffel-dial') && !s.stamps.length) return;
  // Finish the current search before following a chapter across town.
  if (story) {
    const i = locations.indexOf(s.loc);
    const onSite = (s.loc === 'cite' && s.stamps.includes(0)) || (s.loc === 'louvre' && s.stamps.includes(1));
    if (!c.story.scene && onSite && i >= 0 && !(c.clues & (1 << i)))
      return mission(s.loc, evidence[i] + ' · gather', 'clue');
    return story;
  }
  for (const [i, loc] of locations.entries()) {
    if (c.clues & (1 << i)) continue;
    if ((loc === 'cite' && !s.stamps.includes(0)) || (loc === 'louvre' && !s.stamps.includes(1))) continue;
    if (loc !== s.loc && s.stamps.length < 2) continue;
    if (loc === 'seine' && !c.ride) return mission(loc, 'Race the Seine', 'bike');
    return mission(loc, evidence[i] + ' · gather', 'clue');
  }
  if (c.clues === 15 && !c.route) return mission(s.loc, 'Link the evidence', 'board');
  if (c.route && s.stamps.includes(2) && !c.resolved) {
    const tail = c.route === 'tail';
    const target = tail ? 'hampton-court' : drops[where];
    if (tail && !s.puzzles.includes('hampton-maze'))
      return { ...mission(target, 'Shadow the Fox', 'maze'), puzzle: 'hampton-maze' };
    return mission(target, tail ? 'Recover the ledger' : 'Spring the trap', 'raid');
  }
}
export function conclusion(s) {
  const c = s.intel;
  if (c?.story?.edition) return epilogue(c);
  if (c?.proof && c.route === 'tail')
    return dossier(c).forged
      ? [
          'The counterfeit crown',
          'The ledger reveals a swap. You recover the real Folio from the bindery and leave the Fox holding a copy.',
        ]
      : [
          'A double signature',
          'Valmont paid the Fox. Your photograph and the ledger put both conspirators on the front page.',
        ];
  if (c?.route === 'trap')
    return c.proof
      ? [
          'Caught red-handed',
          'Your surveillance leads the police to the Fox and the original Folio. Valmont slips away at dawn.',
        ]
      : ['An empty victory', 'The Fox is in custody. Under the lamp, the ink on the Folio is still wet.'];
  return [
    'You got Valmont out!',
    'Dawn breaks over Oxford. The Fox has vanished, leaving only a red scarf on the vault steps.',
  ];
}
export function countBits(n) {
  return n.toString(2).split('1').length - 1;
}
export function nextFox(c, s) {
  if (s) {
    if (c.trapped) return c.fox;
    if (c.heat >= 2 && c.fox !== s.loc) return s.loc;
    if (c.fox === 'opera' && s.stamps.length >= 2) return 'eurostar';
    if (c.fox === 'city' && s.stamps.length >= 5) return 'bodleian';
  }
  const route = routes[LOCATION_REGION[c.fox]];
  return route[(route.indexOf(c.fox) + 1) % route.length];
}
export function advanceFox(s) {
  const c = s.intel;
  if (c.relaxed || s.phase !== 'active' || --c.seconds > 0) return;
  c.seconds = 32;
  if (c.trapped) {
    c.trapped = false;
    c.stolen = false;
    c.heat = 0;
    c.seconds = 52;
    return 'Snared the Fox · All tools recovered';
  }
  // The Fox crosses the Channel independently once the Paris seals have surfaced.
  c.fox = nextFox(c, s);
  if (c.fox === s.loc) {
    if (c.kit & 2) {
      c.heat = 0;
      return 'Disguise held · The Fox walked past';
    }
    c.heat = Math.min(3, c.heat + 1);
    if (s.stamps.length || s.puzzles.includes('eiffel-dial')) c.stolen = true;
    return c.stolen ? 'UV torch stolen · Catch the Fox or set a trap' : 'The Fox spotted you · Move!';
  }
  return 'Fox sighted · ' + DEST_BY_ID[c.fox].short;
}

// Keep the best combo score per course so repeated attempts cannot farm points.
export const courses = ['cafe', 'market', 'bike', 'river', 'roof', 'escape', 'rewind'];
export function stuntTotal(s) {
  return (s?.intel?.story?.bonus ?? 0) + (s?.intel?.stunts ?? []).reduce((a, b) => a + b, 0);
}
export function computeScore(s) {
  return Math.min(LIMITS.score, baseScore(s) + stuntTotal(s));
}
export function recordsFromState(s) {
  const best = baseRecords(s);
  if (s?.phase !== 'new') best.score = Math.max(best.score, computeScore(s));
  return best;
}
export function bankStunts(s, id, n) {
  const i = courses.indexOf(id);
  if (!s?.intel || s.phase !== 'active' || i < 0 || n <= 0) return;
  const scores = (s.intel.stunts ??= courses.map(() => 0));
  scores[i] = Math.max(scores[i], Math.min(n, 1200));
}
