import {maxStars, words} from './contract.js';

export function deal(previous) {
  const deck = words.map((_, i) => i);
  // Start with three familiar words, then mix the two lengths. Subsequent
  // trips around the pond have no fixed order or adjacent repeat.
  const first = previous ? 0 : 3;
  for (let i = deck.length - 1; i > first; --i) {
    const j = first + Math.floor(Math.random() * (i - first + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  if (previous && deck[0] === previous.deck.at(-1)) [deck[0], deck[1]] = [deck[1], deck[0]];
  return {version: 1, stars: previous?.stars ?? 0, deck, index: 0, done: false};
}

export const current = state => words[state.deck[state.index]];
export const advance = state => state.index + 1 === words.length ?
  deal(state) : {...state, index: state.index + 1, done: false};

export function award(state) {
  if (state.done) return false;
  state.done = true;
  state.stars = Math.min(maxStars, state.stars + 1);
  return true;
}

export function pair(target) {
  const options = words.filter(word => word !== target && ![target, word].every(w => ['cup', 'mug'].includes(w)));
  const other = options[Math.floor(Math.random() * options.length)];
  return Math.random() < .5 ? [target, other] : [other, target];
}

// Short words are only one letter apart (cat/cap/cup, car/cat). Use
// specific sound substitutions and common transcriptions instead of a
// general edit-distance threshold. Each form belongs to just one word.
export const soundsLike = {
  cat: ['kat', 'catt', 'tat'], sun: ['son', 'thun', 'shun'],
  dog: ['dawg', 'doggy', 'doggie', 'dod', 'gog'], cap: ['kap', 'capp', 'tap'],
  pig: ['piggy', 'piggie', 'pik'], bus: ['buss', 'buzz', 'buth'],
  duck: ['duk', 'ducky', 'duckie', 'tuck'], fish: ['phish', 'fis', 'fiss', 'pish', 'bish'],
  frog: ['fwog', 'fog', 'froggy', 'froggie'], cup: ['kup', 'tup'],
  plum: ['plumb', 'pum', 'pwum'], lamb: ['lam', 'wamb', 'wam'],
  car: ['kar', 'cah'], bee: ['be', 'b'],
  bed: ['bedd', 'bet'], hen: ['henn', 'en'],
  mug: ['mugg', 'muk'], fox: ['foks', 'foxx', 'foss'],
  moon: ['moom', 'mun'], crab: ['cwab', 'cab', 'crabb'],
  tree: ['twee', 'tee', 'three'], star: ['tar', 'stah'],
  boat: ['bote', 'bowt'], bell: ['bel', 'belle', 'bew'],
};

export function matches(word, transcript) {
  if (typeof transcript !== 'string' || !transcript.trim()) return false;
  const answer = transcript.toLowerCase().replace(/[’']/g, '').match(/[\p{L}\p{N}]+/gu)?.join(' ') ?? '';
  const parts = answer.replace(/^(?:(?:um|uh) )?(?:(?:i think )?(?:it is|its|thats|that is|i see|the word is|this is) )?(?:(?:a|the) )?/, '')
    .split(' ');
  // Allow a couple of false starts ("f-f-fwog"), but require a whole
  // answer. Never pick a matching substring out of a longer sentence.
  const forms = [word, ...soundsLike[word]];
  const whole = part => forms.includes(part) || (/([a-z])\1{2,}/.test(part) &&
    forms.some(form => form.replace(/([a-z])\1+/g, '$1') === part.replace(/([a-z])\1+/g, '$1')));
  let i = 0;
  while (i < 2 && i < parts.length - 1 && !whole(parts[i])) {
    const start = parts[i].replace(/^([a-z])\1+$/, '$1');
    if (start.length > 2 || !forms.some(form => form.startsWith(start))) return false;
    i++;
  }
  return parts.length - i <= 3 && parts.slice(i).every(whole);
}
