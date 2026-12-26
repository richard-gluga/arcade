// A completed step count is a settled repair. Never award it again on restore.
export const steps = Object.freeze([1,1,2,1,2,2,1,2,1,2,1,3,2,1,3,3]);
export const maxRepairs = 999999;
const fields = ['version', 'seed', 'job', 'step', 'repairs'];
const between = (n, max) => Number.isSafeInteger(n) && n >= 0 && n <= max;

export function validState(s) {
  return !!s && typeof s === 'object' && !Array.isArray(s) &&
    Object.keys(s).length === fields.length && fields.every(key => Object.hasOwn(s, key)) &&
    s.version === 1 && between(s.seed, 0xffffffff) && between(s.job, steps.length - 1) &&
    between(s.step, steps[s.job]) && between(s.repairs, maxRepairs) &&
    (s.repairs === maxRepairs || s.repairs % steps.length === (s.job + Number(s.step === steps[s.job])) % steps.length);
}
export const recordsFromState = ({repairs}) => ({repairs});
export const mergeAllTime = (a = {}, b = {}) => ({repairs: Math.max(a.repairs ?? 0, b.repairs ?? 0)});
export const canReplace = (previous, next) => !previous || previous.version <= next.version;
// The chosen town, repair count and partially assembled toy must travel together.
export function mergeRecords(chosen, other) {
  if (!validState(chosen) || !validState(other)) throw Error('Invalid workshop save.');
  return {...chosen};
}
