// Keep a single coherent investigation. Evidence cannot migrate between different endings.
export const proof = [6, 7, 2, 4];
export const essential = [0, 1, 3, 5, 8, 12, 13, ...proof];
export const corroboration = [1,6,10,15,17,22,25,30,33,38];
const firstCase = () => ({
  version: 1, variant: 0, room: 0, phase: 'new',
  clues: [], asked: [], exposed: [], hints: [], mistakes: 0, best: 0,
});
export const emptyState = () => ({
  ...firstCase(), version: 2, chapter: 0, trail: [], heard: [], broken: [], choices: [], tips: [],
});
export const readyToAccuse = s => s.chapter
  ? s.trail.length === s.chapter * 8 && s.broken.length === s.chapter * 2
  : s.exposed.length === 4 && essential.every(id => s.clues.includes(id));

export function points(s) {
  if (s.version === 1) return s.clues.length*40 + s.exposed.length*150 +
    (s.phase==='solved' ? Math.max(100,800-100*s.mistakes-50*s.hints.length) : 0);
  const bonus = s.phase === 'solved' ? Math.max(50,400 - 50*s.mistakes - 25*(s.hints.length+s.tips.length)) : 0;
  return 40*s.clues.length + 50*s.exposed.length + 15*s.trail.length + 20*s.broken.length + bonus;
}
const integer = (n, max) => Number.isSafeInteger(n) && n >= 0 && n <= max;
const ids = (v, max) => Array.isArray(v) && v.length <= max + 1 &&
  new Set(v).size === v.length && Array.from(v).every(id => integer(id, max));
const through = (list, count) => Array.from({length: count}, (_, i) => i).every(i => list.includes(i));
export function validState(s) {
  if (!s || ![1,2].includes(s.version)) return false;
  const old = s.version === 1;
  const schema = old ? firstCase() : emptyState();
  if (Object.keys(s).sort().join() !== Object.keys(schema).sort().join()) return false;
  if (!old) {
    const c = s.chapter;
    if (!integer(c,5) || !ids(s.trail,8*c-1) || !ids(s.heard,4*c-1) || !ids(s.broken,2*c-1) ||
        !ids(s.tips,8*c-1) || !Array.isArray(s.choices) || s.choices.length !== c+Number(s.phase==='solved') ||
        !Array.from(s.choices).every(i=>integer(i,1)) ||
        !s.broken.every(i=>s.heard.includes(2*i) && s.trail.includes(corroboration[i])) ||
        (s.phase==='solved' && c!==5)) return false;
    if (c && (!readyToAccuse({...s,chapter:0}) || !through(s.trail,8*(c-1)) ||
      !through(s.broken,2*(c-1)) || s.phase==='new')) return false;
  }
  return integer(s.variant,3) && integer(s.room,s.chapter ? 1 : 2) &&
    (['new','active','solved'].includes(s.phase) || (!old && s.phase==='interlude')) &&
    ids(s.clues,14) && ids(s.asked,7) && ids(s.exposed,3) && ids(s.hints,14) &&
    integer(s.mistakes,99) && integer(s.best,2000) && s.best>=points(s) &&
    s.exposed.every(i => s.asked.includes(i*2) && s.clues.includes(proof[i])) &&
    (!s.clues.includes(2) || s.clues.includes(3)) && (!s.clues.includes(5) || s.clues.includes(2)) &&
    (s.phase!=='new' || !(s.clues.length || s.asked.length || s.hints.length || s.mistakes || s.room)) &&
    (!['solved','interlude'].includes(s.phase) || readyToAccuse(s));
}
export const normalize = s => s?.version === 1 ? {
  ...emptyState(), ...s, version:2, phase:s.phase==='solved'?'interlude':s.phase,
} : s ?? emptyState();
export const canReplace = (old,next) => (!old || old.version<=next?.version) && validState(next);
export const mergeAllTime = (a,b) => ({
  score: Math.max(...[a,b].map(o=>integer(o?.score,2000)?o.score:0)),
});
export const recordsFromState = s => mergeAllTime({score:s?.best});
export function mergeRecords(preferred,other) {
  const s = validState(preferred) ? normalize(structuredClone(preferred)) : emptyState();
  if (validState(other)) s.best = Math.max(s.best,other.best);
  return s;
}
