// Keep IDs stable. The game artwork uses this order, six pictures per row.
export const words = Object.freeze([
  'cat', 'sun', 'dog', 'cap', 'pig', 'bus',
  'duck', 'fish', 'frog', 'cup', 'plum', 'lamb',
  'car', 'bee', 'bed', 'hen', 'mug', 'fox',
  'moon', 'crab', 'tree', 'star', 'boat', 'bell',
]);
export const maxStars = 999999;
const fields = ['version', 'stars', 'deck', 'index', 'done'];
const inRange = (n, max) => Number.isSafeInteger(n) && n >= 0 && n <= max;

export function validState(s) {
  return !!s && typeof s === 'object' && !Array.isArray(s) &&
    Object.keys(s).length === fields.length && fields.every(key => Object.hasOwn(s, key)) &&
    s.version === 1 && inRange(s.stars, maxStars) && typeof s.done === 'boolean' &&
    (!s.done || s.stars > 0) && inRange(s.index, words.length - 1) &&
    Array.isArray(s.deck) && s.deck.length === words.length &&
    new Set(s.deck).size === words.length && Array.from(s.deck).every(id => inRange(id, words.length - 1));
}
export const recordsFromState = ({stars}) => ({stars});
export const mergeAllTime = (a = {}, b = {}) => ({stars: Math.max(a.stars ?? 0, b.stars ?? 0)});
export const canReplace = (previous, next) => !previous || previous.version <= next.version;
export function mergeRecords(chosen, other) {
  if (!validState(chosen) || !validState(other)) throw Error('Invalid Word Pond save.');
  return {...chosen, ...mergeAllTime(chosen, other)};
}
