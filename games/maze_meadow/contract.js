const LEGACY_MODES = ['tiny', 'stroll', 'tricky', 'expert'];
export const MODES = [...LEGACY_MODES, 'night'];
export const CHARACTER_IDS = ['fox', 'bunny', 'puppy', 'kitten', 'panda'];
export const MAX_LEVEL = 999999;
export const MAX_POINTS = 1000000000;
export const STAR_COUNTS = {tiny:3, stroll:4, tricky:5, expert:6, night:7};
export const REWARDS = {star:25, picnic:10, allStars:100};
const integer = (v, max) => Number.isSafeInteger(v) && v >= 0 && v <= max;
const exact = (v, keys) => !!v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length === keys.length && keys.every(k => Object.hasOwn(v, k));
export function dimensions(mode, level) {
  const index = MODES.indexOf(mode);
  if (index < 0 || !integer(level, MAX_LEVEL) || level < 1) throw Error('Invalid maze difficulty.');
  const step = Math.floor((level - 1) / 4);
  return { cols: Math.min(20, [4, 6, 9, 12, 14][index] + Math.ceil(step / 2)), rows: Math.min(16, [4, 5, 7, 9, 11][index] + Math.floor(step / 2)) };
}
export const CHASE_GRACE_MS = 3000;
export function challengeTimeLimit(level) {
  const {cols,rows}=dimensions('expert',level);
  return 90000+(cols*rows-108)*400;
}
export const TORCH_FADE_MS=30000, NIGHT_CHASE_MS=8000, NIGHT_WAKE_MS=1200, NIGHT_REST_MS=12000;
export function torchTimeLimit(level){const {cols,rows}=dimensions('night',level);return 120000+(cols*rows-154)*400;}
export const isCaught=run=>!!(run?.challenge?.caught||run?.night?.caught);
export const emptyState = () => ({ version: 5, run: null, records: {...Object.fromEntries(MODES.map(mode => [mode, 0])), points:0} });
export function validState(s) {
  if (!exact(s, ['version', 'run', 'records']) || ![1,2,3,4,5].includes(s.version)) return false;
  const modes=s.version>=5?MODES:LEGACY_MODES;
  if (!exact(s.records, s.version === 1 ? modes : [...modes, 'points']) || !modes.every(m => integer(s.records[m], MAX_LEVEL)) || (s.version >= 2 && !integer(s.records.points, MAX_POINTS))) return false;
  if (s.run === null) return true;
  const r = s.run;
  const keys = ['mode', 'level', 'seed', 'position', 'visited', 'completed'];
  if (s.version >= 2) keys.push('stars');
  if (s.version >= 3) keys.push('character');
  if (s.version >= 4) keys.push('challenge');
  if (s.version >= 5 && r?.mode==='night') keys.push('night');
  if (!exact(r, keys) || !modes.includes(r.mode) || !integer(r.level, MAX_LEVEL) || r.level < 1 || !integer(r.seed, 4294967295) || typeof r.completed !== 'boolean' || (s.version >= 3 && !CHARACTER_IDS.includes(r.character))) return false;
  const {cols, rows} = dimensions(r.mode, r.level), count = cols * rows;
  if(r.mode==='night'){
    const n=r.night;
    if(r.challenge!==null || !exact(n,['remainingMs','fadeMs','facing','creatures','caught']) || !integer(n.remainingMs,torchTimeLimit(r.level)) || !integer(n.fadeMs,TORCH_FADE_MS) || (n.remainingMs>0&&n.fadeMs!==0) || !integer(n.facing,3) || typeof n.caught!=='boolean' || (n.caught&&r.completed) || !Array.isArray(n.creatures) || n.creatures.length!==3) return false;
    for(const c of n.creatures){
      if(!exact(c,['position','chaseMs','wakeMs','cooldownMs','moveInMs']) || !integer(c.position,count-2) || !integer(c.chaseMs,NIGHT_CHASE_MS) || !integer(c.wakeMs,NIGHT_WAKE_MS) || !integer(c.cooldownMs,NIGHT_REST_MS) || !integer(c.moveInMs,500)) return false;
      if(c.chaseMs===0&&(c.wakeMs!==0||c.moveInMs!==0) || c.chaseMs>0&&c.cooldownMs!==0) return false;
      if(c.chaseMs>0&&c.wakeMs===0&&c.position===r.position&&!n.caught) return false;
    }
    if(n.caught&&!n.creatures.some(c=>c.chaseMs>0&&c.wakeMs===0&&c.position===r.position))return false;
  }
  if (s.version >= 4 && r.challenge !== null) {
    const c=r.challenge;
    if (r.mode!=='expert' || !exact(c,['remainingMs','hunter','moveInMs','caught']) || !integer(c.remainingMs,challengeTimeLimit(r.level)) || !integer(c.moveInMs,CHASE_GRACE_MS) || typeof c.caught!=='boolean') return false;
    if (c.remainingMs>0) {
      if (c.hunter!==-1 || c.moveInMs!==0 || c.caught) return false;
    } else if (!integer(c.hunter,count-1) || (c.caught && (c.hunter!==r.position || r.completed || c.moveInMs!==0)) || (!c.caught && c.hunter===r.position)) return false;
  }
  if (s.version >= 2 && r.stars !== null) {
    const stars = r.stars;
    if (!exact(stars, ['spots', 'found']) || !Array.isArray(stars.spots) || stars.spots.length !== STAR_COUNTS[r.mode] || !stars.spots.every(v => integer(v, count - 2) && v > 0) || new Set(stars.spots).size !== stars.spots.length || !Array.isArray(stars.found) || stars.found.length > stars.spots.length || new Set(stars.found).size !== stars.found.length || !stars.found.every(v => stars.spots.includes(v) && Array.isArray(r.visited) && r.visited.includes(v))) return false;
  }
  return integer(r.position, count - 1) && Array.isArray(r.visited) && r.visited.length > 0 && r.visited.length <= count && r.visited.every(v => integer(v, count - 1)) && new Set(r.visited).size === r.visited.length && r.visited.includes(0) && r.visited.includes(r.position) && (!r.completed || r.position === count - 1);
}
export const canReplace = (previous, next) => !previous || previous.version <= next.version;
export const recordsFromState = s => ({...s.records, night:s.records.night ?? 0, points:s.records.points ?? 0});
export const mergeAllTime = (a = {}, b = {}) => Object.fromEntries([...MODES, 'points'].map(m => [m, Math.max(a[m] ?? 0, b[m] ?? 0)]));
export function upgradeState(s) {
  if (!validState(s)) throw Error('Unsupported meadow save.');
  const result = structuredClone(s);
  if (result.version === 1) {
    result.version = 2; result.records.points = 0;
    // Keep the exact old trail. Stars begin with the next maze; restoring earns nothing.
    if (result.run) result.run.stars = null;
  }
  if (result.version === 2) {
    result.version = 3;
    if (result.run) result.run.character = 'fox';
  }
  if (result.version === 3) {
    result.version = 4;
    // Preserve the exact existing maze. Timed layouts start on the next expert run.
    if (result.run) result.run.challenge = null;
  }
  if(result.version===4){result.version=5;result.records.night=0;}
  return result;
}
export function mergeRecords(chosen, other) {
  if (!validState(chosen) || !validState(other)) throw Error('Unsupported meadow save.');
  return {...upgradeState(chosen), records: mergeAllTime(chosen.records, other.records)};
}
