// Chrono Rift — Pure run-building logic: rarity-weighted drafts, evolutions, set bonuses, rerolls/banishes,
// branching route generation and Quantum Bazaar offers. All randomness flows through world.rng.

import { AUGMENTS, EVOLUTIONS, RARITIES, DRAFT_WEIGHTS, SET_BONUSES, ROUTE_NODES, ANOMALIES, SHOP_PRICES } from './data.js';

export const NODE = Object.freeze({ STANDARD: 0, ELITE: 1, BAZAAR: 2, REPAIR: 3, ANOMALY: 4 });
const BASE_IDS = AUGMENTS.filter(a => a.id < 24).map(a => a.id);

// Repeating a capped or on/off effect wastes a pick, especially at higher tiers.
const STACK_LIMIT = { 0: 2, 1: 3, 2: 3, 10: 1, 12: 4, 16: 1, 19: 1, 21: 1, 22: 1 };

export function countAugment(augments, id) {
  let c = 0;
  for (let i = 0; i < augments.length; i++) if (augments[i] === id) c++;
  return c;
}

export function hasAugment(augments, id) {
  return augments.includes(id);
}

export function tagCounts(augments) {
  const counts = {};
  for (const id of augments) {
    const a = AUGMENTS[id];
    if (!a || id >= 24) continue;
    counts[a.tag] = (counts[a.tag] || 0) + 1;
  }
  return counts;
}

export function activeSets(augments) {
  const counts = tagCounts(augments);
  return Object.values(SET_BONUSES)
    .filter(s => (counts[s.tag] || 0) >= s.need)
    .map(s => s.tag);
}

export function setActive(augments, tag) {
  const s = SET_BONUSES[tag];
  return !!s && (tagCounts(augments)[tag] || 0) >= s.need;
}

export function availableEvolutions(augments) {
  return EVOLUTIONS.filter(e => !augments.includes(e.id) && e.recipe.every(r => augments.includes(r))).map(e => e.id);
}

function weightedPick(rng, entries) {
  const total = entries.reduce((s, e) => s + e.w, 0);
  if (total <= 0) return null;
  let r = rng() * total;
  for (const e of entries) {
    r -= e.w;
    if (r <= 0) return e.id;
  }
  return entries[entries.length - 1].id;
}

// Returns up to 3 augment IDs. An available evolution always occupies the first slot.
export function rollDraft(world, tier = 0, exclude = []) {
  const weights = DRAFT_WEIGHTS[Math.max(0, Math.min(2, tier))];
  const banned = new Set([...(world.banished || []), ...exclude]);
  const picks = [];
  const evo = availableEvolutions(world.augments).filter(id => !exclude.includes(id));
  if (evo.length > 0) picks.push(evo[Math.floor(world.rng() * evo.length)]);

  const entries = [];
  for (const id of BASE_IDS) {
    const weight = weights[AUGMENTS[id].rarity];
    if (!weight || banned.has(id)) continue;
    const owned = countAugment(world.augments, id);
    if (owned >= (STACK_LIMIT[id] ?? Infinity)) continue;
    entries.push({ id, w: weight * (owned ? 0.6 : 1) });
  }
  while (picks.length < 3 && entries.length) {
    const id = weightedPick(world.rng, entries);
    picks.push(id);
    entries.splice(entries.findIndex(e => e.id === id), 1);
  }
  return picks;
}

export function rerollDraft(world) {
  if (world.phase !== 'augment' || world.rerolls <= 0) return false;
  const next = rollDraft(world, world.draftTier, world.choices.filter(id => id < 24));
  if (!next.some(id => !world.choices.includes(id))) return false;
  // Keep a previous card if there aren't three fresh picks of the promised rarity.
  for (const id of world.choices) {
    if (next.length < 3 && !next.includes(id)) next.push(id);
  }
  world.rerolls--;
  world.choices = next;
  return true;
}

export function banishChoice(world, augmentId) {
  if (world.phase !== 'augment' || world.banishes <= 0 || augmentId >= 24) return false;
  const idx = world.choices.indexOf(augmentId);
  if (idx < 0) return false;
  const replacement = rollDraft(world, world.draftTier, world.choices).find(id => id < 24);
  if (replacement === undefined) return false;
  world.banishes--;
  if (!world.banished.includes(augmentId)) world.banished.push(augmentId);
  world.choices[idx] = replacement;
  return true;
}

export const encodeRoute = (node, mod = 0) => node * 6 + (node === NODE.ANOMALY ? mod : 0);
export const decodeRoute = code => ({ node: Math.floor(code / 6), mod: code % 6 });

export function isBossWave(world, wave) {
  return world.mode !== 'blitz' && wave % 4 === 0;
}

// Three route cards for the next wave; Standard Breach is always first.
export function generateRoutes(world) {
  const hullRatio = world.player.hull / Math.max(1, world.player.maxHull);
  const pool = [
    { id: NODE.ELITE, w: 30 },
    ...(world.lastRouteNode === NODE.BAZAAR ? [] : [{ id: NODE.BAZAAR, w: 16 }]),
    { id: NODE.REPAIR, w: hullRatio < 0.55 ? 34 : hullRatio < 0.85 ? 16 : 6 },
    { id: NODE.ANOMALY, w: 28 },
  ];
  const routes = [encodeRoute(NODE.STANDARD)];
  while (routes.length < 3 && pool.length > 0) {
    const node = weightedPick(world.rng, pool);
    pool.splice(pool.findIndex(p => p.id === node), 1);
    const mod = node === NODE.ANOMALY ? Math.floor(world.rng() * ANOMALIES.length) : 0;
    routes.push(encodeRoute(node, mod));
  }
  return routes;
}

export function describeRoute(code) {
  const { node, mod } = decodeRoute(code);
  const info = ROUTE_NODES[node] || ROUTE_NODES[0];
  return { node, mod, info, anomaly: node === NODE.ANOMALY ? ANOMALIES[mod] : null };
}

export function generateShop(world) {
  const offers = [];
  const picks = rollDraft(world, 1).filter(id => id < 24).slice(0, 2);
  for (const id of picks) {
    offers.push({ kind: 'augment', id, price: RARITIES[AUGMENTS[id].rarity].price, sold: false });
  }
  offers.push({ kind: 'repair', price: SHOP_PRICES.repair, sold: false });
  offers.push({ kind: 'reroll', price: SHOP_PRICES.reroll, sold: false });
  offers.push({ kind: 'banish', price: SHOP_PRICES.banish, sold: false });
  return offers;
}
