// One star per solved question. A settled nest has no active question.
// The seed reconstructs the same choices after a reload, including on a miss.
export const MAX_STARS = 1_000_000_000;
export const NEST_SIZE = 5;
export const CYCLE = NEST_SIZE * 3;
export const fresh = () => ({ version: 1, stars: 0, step: 0, seed: 0 });
const bounded = (n, max) => Number.isSafeInteger(n) && n >= 0 && n <= max;

export function validState(s) {
  return !!s && typeof s === 'object' && !Array.isArray(s) &&
    Object.keys(s).length === 4 && s.version === 1 &&
    bounded(s.stars, MAX_STARS) && bounded(s.step, CYCLE - 1) &&
    (s.stars === MAX_STARS || s.step === s.stars % CYCLE) &&
    bounded(s.seed, 0xffffffff) && (s.seed > 0 || s.step % NEST_SIZE === 0);
}

export const canReplace = (previous, next) => !previous || previous.version === next.version;
export const recordsFromState = s => ({ stars: s.stars });
export const mergeAllTime = (a = {}, b = {}) => ({ stars: Math.max(a.stars ?? 0, b.stars ?? 0) });
