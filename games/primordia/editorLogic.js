// Primordia — Pure 6-Mode Creator Studio & Sporepedia Blueprint Controller

import {
  MAX_VERTEBRAE,
  MAX_BIO_ATTACH,
  MAX_OUTFIT_ATTACH,
  MAX_BLOCKS,
  MAX_SPOREPEDIA,
  MAX_COLOR,
  PATTERNS,
  BLOCK_KINDS,
  validSpecies,
  validSporepediaEntry,
} from './progress.js';
import {
  PART_CATALOG,
  OUTFIT_CATALOG,
  computeSpeciesStats,
  generateProceduralSpecies,
} from './genetics.js';

const clampInt = (v, min, max) => Math.max(min, Math.min(max, Math.round(Number(v) || 0)));

export function syncSpeciesDiet(species) {
  const stats = computeSpeciesStats(species);
  species.diet = stats.diet;
  return species;
}

// =========================================================================
// SPINE EDITING (CELL & CREATURE)
// =========================================================================

export function addVertebra(species) {
  if (!species || species.spine.length >= MAX_VERTEBRAE) return false;
  const last = species.spine[species.spine.length - 1];
  const prev = species.spine[species.spine.length - 2] || last;
  const dz = Math.max(120, Math.min(260, last.z - prev.z || 180));
  const nextV = {
    x: 0,
    y: clampInt(last.y + (last.y - prev.y) * 0.6, -2400, 2400),
    z: clampInt(last.z + dz, -2400, 2400),
    r: clampInt(last.r * 0.88, 60, 850),
  };
  species.spine.push(nextV);
  // Shift cranial parts (mouths/eyes on former head) onto new head vertebra
  const oldHead = species.spine.length - 2;
  const newHead = species.spine.length - 1;
  for (const p of species.parts) {
    const meta = PART_CATALOG[p.id];
    if (p.bone === oldHead && (meta?.category === 'mouth' || meta?.shape?.startsWith('eye_'))) {
      p.bone = newHead;
    }
  }
  return validSpecies(species);
}

export function removeVertebra(species, index) {
  if (!species || species.spine.length <= 2) return false;
  const idx = clampInt(index ?? species.spine.length - 1, 0, species.spine.length - 1);
  species.spine.splice(idx, 1);
  const maxBone = species.spine.length - 1;
  for (const p of species.parts) {
    if (p.bone >= idx && p.bone > 0) p.bone -= 1;
    p.bone = clampInt(p.bone, 0, maxBone);
  }
  for (const o of species.outfit) {
    if (o.bone >= idx && o.bone > 0) o.bone -= 1;
    o.bone = clampInt(o.bone, 0, maxBone);
  }
  return validSpecies(species);
}

export function adjustVertebra(species, index, { dy = 0, dz = 0, dr = 0 } = {}) {
  const v = species?.spine?.[index];
  if (!v) return false;
  v.y = clampInt(v.y + dy, -2400, 2400);
  v.z = clampInt(v.z + dz, -2400, 2400);
  v.r = clampInt(v.r + dr, 55, 850);
  return true;
}

export const SPINE_POSTURE_PRESETS = Object.freeze({
  biped: [
    { x: 0, y: 120, z: -460, r: 115 },
    { x: 0, y: 260, z: -180, r: 235 },
    { x: 0, y: 460, z: 40, r: 245 },
    { x: 0, y: 660, z: 210, r: 195 },
    { x: 0, y: 810, z: 360, r: 205 },
  ],
  quadruped: [
    { x: 0, y: 210, z: -560, r: 105 },
    { x: 0, y: 310, z: -260, r: 235 },
    { x: 0, y: 325, z: 60, r: 255 },
    { x: 0, y: 440, z: 340, r: 195 },
    { x: 0, y: 540, z: 560, r: 205 },
  ],
  tall: [
    { x: 0, y: 160, z: -520, r: 120 },
    { x: 0, y: 310, z: -210, r: 265 },
    { x: 0, y: 390, z: 70, r: 250 },
    { x: 0, y: 650, z: 240, r: 165 },
    { x: 0, y: 920, z: 390, r: 185 },
  ],
  crawler: [
    { x: 0, y: 140, z: -560, r: 115 },
    { x: 0, y: 185, z: -260, r: 220 },
    { x: 0, y: 205, z: 40, r: 240 },
    { x: 0, y: 215, z: 330, r: 210 },
    { x: 0, y: 260, z: 570, r: 195 },
  ],
});

export function applySpinePosturePreset(species, presetName = 'biped') {
  const template = SPINE_POSTURE_PRESETS[presetName];
  if (!species || !template) return false;
  const oldMax = Math.max(1, species.spine.length - 1);
  species.spine = template.map(v => ({ ...v }));
  const newHead = species.spine.length - 1;
  let legOrd = 0;

  for (const p of species.parts) {
    const meta = PART_CATALOG[p.id];
    if (!meta) {
      p.bone = clampInt(Math.round((p.bone / oldMax) * newHead), 0, newHead);
      continue;
    }
    if (meta.category === 'mouth' || meta.shape?.startsWith('eye_') || meta.shape === 'horn' || meta.shape === 'crest') {
      p.bone = newHead;
    } else if (meta.shape === 'mace' || meta.shape === 'flagella' || meta.shape === 'jet') {
      p.bone = 0;
    } else if (meta.isArm) {
      p.bone = Math.max(1, newHead - 1);
    } else if (meta.isLeg) {
      if (presetName === 'biped') {
        p.bone = 1;
      } else {
        // Space multiple leg pairs cleanly across hind hips and fore-shoulders for quadrupeds/crawlers!
        const legBones = [1, 2, 3];
        p.bone = legBones[legOrd % legBones.length];
        legOrd += 1;
      }
    } else if (meta.category === 'wing') {
      p.bone = 2;
    } else {
      p.bone = clampInt(Math.round((p.bone / oldMax) * newHead), 0, newHead);
    }
  }
  for (const o of species.outfit || []) {
    const meta = OUTFIT_CATALOG[o.id];
    o.bone = meta?.slot === 'head' ? newHead : Math.max(1, Math.floor(newHead * 0.55));
  }
  return validSpecies(species);
}

// =========================================================================
// BIOLOGICAL PART ATTACHMENT & TUNING
// =========================================================================

export function attachBioPart(species, partId, { dnaAvailable = Infinity, free = false, bone } = {}) {
  const meta = PART_CATALOG[partId];
  if (!meta || !species || species.parts.length >= MAX_BIO_ATTACH) {
    return { ok: false, cost: 0, reason: 'Part limit reached' };
  }
  const cost = free ? 0 : meta.cost;
  if (dnaAvailable < cost) {
    return { ok: false, cost: 0, reason: 'Not enough DNA' };
  }

  const headIdx = species.spine.length - 1;
  const midIdx = Math.max(0, Math.floor((species.spine.length - 1) * 0.5));
  let targetBone = typeof bone === 'number' ? clampInt(bone, 0, headIdx) : midIdx;
  let u = 500;
  let v = 0;
  let ry = 0;
  let mirror = true;

  if (meta.category === 'mouth') {
    targetBone = headIdx;
    u = 0;
    v = 900;
    mirror = false;
  } else if (meta.shape.startsWith('eye_')) {
    targetBone = headIdx;
    u = 420;
    v = 460;
    ry = 18;
    mirror = true;
  } else if (meta.isLeg) {
    // Space successive leg pairs across hind-hips (biped), fore-shoulders (quadruped), and mid-thorax (hexapod)!
    const existingLegs = species.parts.filter(p => PART_CATALOG[p.id]?.isLeg).length;
    const legSlots = headIdx >= 4 ? [1, 3, 2] : [1, Math.max(1, headIdx - 1), 0];
    targetBone = clampInt(legSlots[existingLegs % legSlots.length], 0, headIdx);
    u = 520;
    v = existingLegs === 0 ? -80 : existingLegs === 1 ? 80 : 0;
    mirror = true;
  } else if (meta.isArm) {
    targetBone = Math.max(0, headIdx - 1);
    u = 560;
    v = 120;
    mirror = true;
  } else if (meta.category === 'wing') {
    targetBone = midIdx;
    u = 480;
    v = 100;
    mirror = true;
  } else if (meta.shape === 'flagella' || meta.shape === 'jet' || meta.shape === 'mace') {
    targetBone = 0;
    u = meta.shape === 'mace' ? 0 : 260;
    v = -880;
    ry = 180;
    mirror = meta.shape !== 'mace';
  } else {
    targetBone = meta.shape === 'horn' || meta.shape === 'crest' ? headIdx : midIdx;
    u = meta.shape === 'horn' ? 0 : 350;
    v = 300;
    mirror = meta.shape !== 'horn';
  }

  species.parts.push({
    id: partId,
    bone: targetBone,
    u,
    v,
    rx: 0,
    ry,
    rz: 0,
    s: 100,
    m: mirror,
  });
  syncSpeciesDiet(species);
  return { ok: true, cost, partIndex: species.parts.length - 1 };
}

export function adjustBioPart(species, partIndex, delta = {}) {
  const p = species?.parts?.[partIndex];
  if (!p) return false;
  const maxBone = Math.max(0, species.spine.length - 1);
  if (typeof delta.dBone === 'number') p.bone = clampInt(p.bone + delta.dBone, 0, maxBone);
  if (typeof delta.du === 'number') p.u = clampInt(p.u + delta.du, -1000, 1000);
  if (typeof delta.dv === 'number') {
    let nextV = p.v + delta.dv;
    while (nextV > 560 && p.bone < maxBone) {
      p.bone += 1;
      nextV -= 760;
    }
    while (nextV < -560 && p.bone > 0) {
      p.bone -= 1;
      nextV += 760;
    }
    p.v = clampInt(nextV, -1000, 1000);
  }
  if (typeof delta.drx === 'number') p.rx = clampInt(p.rx + delta.drx, -360, 360);
  if (typeof delta.dry === 'number') p.ry = clampInt(p.ry + delta.dry, -360, 360);
  if (typeof delta.drz === 'number') p.rz = clampInt(p.rz + delta.drz, -360, 360);
  if (typeof delta.ds === 'number') p.s = clampInt(p.s + delta.ds, 35, 260);
  if (delta.toggleMirror) p.m = !p.m;
  return true;
}

export function removeBioPart(species, partIndex, { free = false } = {}) {
  const p = species?.parts?.[partIndex];
  if (!p) return { ok: false, refund: 0 };
  const meta = PART_CATALOG[p.id];
  species.parts.splice(partIndex, 1);
  syncSpeciesDiet(species);
  return { ok: true, refund: free ? 0 : meta?.cost || 15 };
}

// =========================================================================
// TRIBAL OUTFITTER
// =========================================================================

export function toggleOutfitPart(species, outfitId) {
  const meta = OUTFIT_CATALOG[outfitId];
  if (!meta || !species) return false;
  const existingIdx = species.outfit.findIndex(o => o.id === outfitId);
  if (existingIdx >= 0) {
    species.outfit.splice(existingIdx, 1);
    return true;
  }
  if (species.outfit.length >= MAX_OUTFIT_ATTACH) species.outfit.shift();
  const headIdx = species.spine.length - 1;
  const midIdx = Math.max(0, Math.floor(headIdx * 0.55));
  const bone = meta.slot === 'head' ? headIdx : midIdx;
  species.outfit.push({ id: outfitId, bone, s: 100 });
  return true;
}

// =========================================================================
// MODULAR SNAP-BLOCK STUDIO (BUILDING / VEHICLE / UFO)
// =========================================================================

export function blockKeyForEditorKind(editorKind) {
  if (editorKind === 'building') return 'cityBlocks';
  if (editorKind === 'vehicle') return 'vehicleBlocks';
  return 'ufoBlocks';
}

export function addModularBlock(species, editorKind, blockKind = 'hull') {
  if (!BLOCK_KINDS.includes(blockKind)) return -1;
  const arrKey = blockKeyForEditorKind(editorKind);
  const arr = species?.[arrKey];
  if (!Array.isArray(arr) || arr.length >= MAX_BLOCKS) return -1;

  const isLateral = blockKind === 'wheel' || blockKind === 'wing' || blockKind === 'thruster' || blockKind === 'pontoon';
  const topY = arr.reduce((m, b) => Math.max(m, b.y + b.sy * 0.6), 60);
  arr.push({
    kind: blockKind,
    x: isLateral ? 120 : 0,
    y: isLateral ? 75 : clampInt(topY + 45, 20, 900),
    z: blockKind === 'thruster' ? -110 : 0,
    rx: 0,
    ry: 0,
    rz: 0,
    sx: isLateral ? 55 : 110,
    sy: blockKind === 'saucer' ? 50 : 85,
    sz: isLateral ? 75 : 110,
    c: arr.length % 3,
    m: isLateral,
  });
  return arr.length - 1;
}

export function adjustModularBlock(species, editorKind, index, delta = {}) {
  const arr = species?.[blockKeyForEditorKind(editorKind)];
  const b = arr?.[index];
  if (!b) return false;
  if (typeof delta.dx === 'number') b.x = clampInt(b.x + delta.dx, -1200, 1200);
  if (typeof delta.dy === 'number') b.y = clampInt(b.y + delta.dy, 0, 1400);
  if (typeof delta.dz === 'number') b.z = clampInt(b.z + delta.dz, -1200, 1200);
  if (typeof delta.ds === 'number') {
    b.sx = clampInt(b.sx + delta.ds, 20, 380);
    b.sy = clampInt(b.sy + delta.ds, 20, 380);
    b.sz = clampInt(b.sz + delta.ds, 20, 380);
  }
  if (typeof delta.drx === 'number') b.rx = clampInt((b.rx || 0) + delta.drx, -360, 360);
  if (typeof delta.dry === 'number') b.ry = clampInt((b.ry || 0) + delta.dry, -360, 360);
  if (typeof delta.drz === 'number') b.rz = clampInt((b.rz || 0) + delta.drz, -360, 360);
  if (delta.cycleColor) b.c = ((b.c || 0) + 1) % 3;
  if (delta.toggleMirror) b.m = !b.m;
  return true;
}

export function computeEditorComplexity(species, editorKind = 'creature') {
  if (!species) return { current: 0, max: 28, label: '0/28' };
  if (editorKind === 'cell' || editorKind === 'creature') {
    const cur = (species.spine?.length || 0) + (species.parts?.length || 0);
    const max = MAX_VERTEBRAE + MAX_BIO_ATTACH;
    return { current: cur, max, label: `${cur}/${max}` };
  }
  if (editorKind === 'tribal') {
    const cur = species.outfit?.length || 0;
    return { current: cur, max: MAX_OUTFIT_ATTACH, label: `${cur}/${MAX_OUTFIT_ATTACH}` };
  }
  const arr = species[blockKeyForEditorKind(editorKind)] || [];
  return { current: arr.length, max: MAX_BLOCKS, label: `${arr.length}/${MAX_BLOCKS}` };
}

export function createStudioHistory(maxSteps = 20) {
  const stack = [];
  return {
    push(species, dna = 0) {
      if (!species) return;
      stack.push({
        species: structuredClone(species),
        dna: Number(dna) || 0,
      });
      if (stack.length > maxSteps) stack.shift();
    },
    canUndo() {
      return stack.length > 0;
    },
    size() {
      return stack.length;
    },
    clear() {
      stack.length = 0;
    },
    undo(targetSpecies) {
      if (!stack.length || !targetSpecies) return { ok: false, dna: 0 };
      const snap = stack.pop();
      for (const k of Object.keys(snap.species)) {
        targetSpecies[k] = structuredClone(snap.species[k]);
      }
      syncSpeciesDiet(targetSpecies);
      return { ok: true, dna: snap.dna };
    },
  };
}

export function removeModularBlock(species, editorKind, index) {
  const arr = species?.[blockKeyForEditorKind(editorKind)];
  if (!Array.isArray(arr) || arr.length <= 1) return false;
  const idx = clampInt(index, 0, arr.length - 1);
  arr.splice(idx, 1);
  return true;
}

// =========================================================================
// APPEARANCE, MUTATION & SPOREPEDIA SLOTS
// =========================================================================

export function setSpeciesAppearance(species, patch = {}) {
  if (!species) return false;
  if (typeof patch.prefix === 'number') species.prefix = clampInt(patch.prefix, 0, 63);
  if (typeof patch.suffix === 'number') species.suffix = clampInt(patch.suffix, 0, 63);
  if (typeof patch.c0 === 'number') species.c0 = clampInt(patch.c0, 0, MAX_COLOR);
  if (typeof patch.c1 === 'number') species.c1 = clampInt(patch.c1, 0, MAX_COLOR);
  if (typeof patch.c2 === 'number') species.c2 = clampInt(patch.c2, 0, MAX_COLOR);
  if (PATTERNS.includes(patch.pattern)) species.pattern = patch.pattern;
  return true;
}

export function randomizeEditorSubject(species, editorKind, seed = Date.now(), unlockedSet = null) {
  const stage = editorKind === 'cell' ? 1 : editorKind === 'tribal' ? 3 : 2;
  const gen = generateProceduralSpecies(seed, stage, ['herbivore', 'predator', 'social', 'balanced'][seed % 4]);
  if (unlockedSet) {
    gen.parts = gen.parts.filter(p => unlockedSet.has(p.id));
    if (!gen.parts.length) {
      const firstPart = [...unlockedSet][0] || 'm_proboscis';
      gen.parts = [{ id: firstPart, bone: gen.spine.length - 1, u: 0, v: 850, rx: 0, ry: 0, rz: 0, s: 100, m: false }];
    }
  }
  if (editorKind === 'cell' || editorKind === 'creature' || editorKind === 'tribal') {
    species.prefix = gen.prefix;
    species.suffix = gen.suffix;
    species.c0 = gen.c0;
    species.c1 = gen.c1;
    species.c2 = gen.c2;
    species.pattern = gen.pattern;
    species.spine = gen.spine;
    species.parts = gen.parts;
    if (editorKind === 'tribal') species.outfit = gen.outfit;
    syncSpeciesDiet(species);
  } else {
    species.c0 = gen.c0;
    species.c1 = gen.c1;
    species.c2 = gen.c2;
  }
  return species;
}

export function saveCreationToSporepedia(progress, kind = 'creature', customSlot = '') {
  const sp = progress.lineage.species;
  const slot =
    customSlot && /^[A-Za-z0-9_-]{1,24}$/.test(customSlot)
      ? customSlot
      : `${kind.toUpperCase().slice(0, 3)}_${progress.sporepedia.length + 1}`;

  const isBio = kind === 'cell' || kind === 'creature' || kind === 'tribal';
  const blocks = isBio ? [] : structuredClone(sp[blockKeyForEditorKind(kind)]);
  const entry = {
    slot,
    kind,
    prefix: sp.prefix,
    suffix: sp.suffix,
    c0: sp.c0,
    c1: sp.c1,
    c2: sp.c2,
    pattern: sp.pattern,
    spine: isBio ? structuredClone(sp.spine) : [],
    parts: isBio ? structuredClone(sp.parts) : [],
    outfit: kind === 'tribal' ? structuredClone(sp.outfit) : [],
    blocks,
  };
  if (!validSporepediaEntry(entry)) return false;

  const existingIdx = progress.sporepedia.findIndex(e => e.slot === slot);
  if (existingIdx >= 0) {
    progress.sporepedia[existingIdx] = entry;
  } else {
    if (progress.sporepedia.length >= MAX_SPOREPEDIA) progress.sporepedia.shift();
    progress.sporepedia.push(entry);
  }
  progress.stats.creationsSaved = Math.min(99_999, (progress.stats.creationsSaved || 0) + 1);
  return entry;
}

export function applySporepediaEntry(species, entry) {
  if (!species || !validSporepediaEntry(entry)) return false;
  species.prefix = entry.prefix;
  species.suffix = entry.suffix;
  species.c0 = entry.c0;
  species.c1 = entry.c1;
  species.c2 = entry.c2;
  species.pattern = entry.pattern;
  if (entry.kind === 'cell' || entry.kind === 'creature' || entry.kind === 'tribal') {
    species.spine = structuredClone(entry.spine);
    species.parts = structuredClone(entry.parts);
    if (entry.kind === 'tribal') species.outfit = structuredClone(entry.outfit);
    syncSpeciesDiet(species);
  } else {
    const k = blockKeyForEditorKind(entry.kind);
    species[k] = structuredClone(entry.blocks);
  }
  return validSpecies(species);
}
