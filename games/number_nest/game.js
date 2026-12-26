import { CYCLE, NEST_SIZE, MAX_STARS } from './contract.js';

// Each pair shows a group joining, then the reverse sum as a take-away.
// The first nest starts with counting. Later nests practise number pairs.
const warmup = [2, 1, 3];
const firstPairs = [[1, 1], [2, 1], [2, 2], [3, 2], [4, 2], [4, 5]];
export const mode = step => step < NEST_SIZE ? 'count' : 'add';
export const colour = stars => Math.floor(stars / NEST_SIZE) % 6;

export function begin(state, random = Math.random) {
  return state.seed ? state : { ...state, seed: 1 + Math.floor(random() * 0xffffffff) };
}

function pairFor(index, seed, stars) {
  // The fourth pair spans a hatch (and a new seed). Keep it the same on both sides.
  if (stars < CYCLE || index === 3) return firstPairs[index];
  const bits = Math.imul(seed ^ (index + 1), 0x9e3779b1) >>> 0;
  const limit = index === 0 ? 3 : index < 3 ? 5 : 9;
  const size = 2 + (bits >>> 12) % (limit - 1);
  const min = Math.max(1, size - 5);
  const fixed = min + (bits >>> 5) % (Math.min(5, size - 1) - min + 1);
  return [fixed, size - fixed];
}

export function question({ step, seed, stars }) {
  const index = step - warmup.length;
  const bits = Math.imul(seed ^ (step + 1), 0x9e3779b1) >>> 0;
  let kind = 'count', left = stars < CYCLE ? warmup[step] : 1 + (bits >>> 12) % 3;
  let right = 0;
  if (index >= 0) {
    const [stay, move] = pairFor(Math.floor(index / 2), seed, stars);
    kind = index % 2 ? 'subtract' : 'add';
    left = kind === 'subtract' ? stay + move : stay;
    right = move;
  }
  const total = kind === 'subtract' ? left - right : left + right;
  const limit = step < NEST_SIZE ? 3 : step < 2 * NEST_SIZE ? 5 : 9;
  const other = total === 1 || (total < limit && bits & 16) ? total + 1 : total - 1;
  return { kind, left, right, total, choices: bits & 0x8000 ? [total, other] : [other, total] };
}

export function solve(state, choice) {
  if (!state.seed || question(state).total !== choice) return state;
  const step = (state.step + 1) % CYCLE;
  return {
    ...state, step, stars: Math.min(MAX_STARS, state.stars + 1),
    seed: step % NEST_SIZE ? state.seed : 0,
  };
}
