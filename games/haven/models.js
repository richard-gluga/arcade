import { luxury } from './luxury.js';
import { collection } from './collections.js';
import { details } from './details.js';
import { kit } from './kit.js';
import { architecture } from './architecture.js';
import { interior } from './interior.js';
import { garden } from './garden.js';
const cache = new Map();
export function model(i, c = -1) {
  const code = i + ':' + c;
  if (!cache.has(code)) {
    const k = kit(i, c);
    if (i < 48) architecture(k, i);
    else if (i < 160) interior(k, i);
    else if (i < 256) garden(k, i);
    else if (i < 320) details(k, i);
    else if (i < 2320) collection(k, i);
    else luxury(k, i - 2320);
    if (cache.size >= 512) cache.delete(cache.keys().next().value);
    cache.set(code, k.parts);
  }
  return cache.get(code);
}
