/**
 * Cyber Sanctum — Customizable Keyboard Controls, Presets & Action Bar Loadout Manager
 * Persists per-device keybindings and per-class HUD Action Bar / Right-Click substitutions
 * in localStorage (`cyber-sanctum:prefs:v1`) without altering the cloud-save contract.
 */
import { CLASSES } from './progress.js';

export const BAR_SLOT_IDS = Object.freeze([
  'act-primary',
  'act-skill-0',
  'act-skill-1',
  'act-skill-2',
  'act-ult',
  'act-evade',
  'act-hp-pot',
  'act-flux-pot',
  'act-portal',
]);

export const ALL_ABILITIES = Object.freeze([
  'primary',
  'skill-0',
  'skill-1',
  'skill-2',
  'ult',
  'evade',
  'hp-pot',
  'flux-pot',
  'portal',
]);

export const DEFAULT_BAR_LOADOUT = Object.freeze([
  'primary',
  'skill-0',
  'skill-1',
  'skill-2',
  'ult',
  'evade',
  'hp-pot',
  'flux-pot',
  'portal',
]);

export const BINDABLE_ACTIONS = Object.freeze([
  { id: 'moveUp', group: 'movement', label: 'Move North / Up', barSlot: -1, desc: 'Move operative upward (+North-West isometric vector).' },
  { id: 'moveLeft', group: 'movement', label: 'Move West / Left', barSlot: -1, desc: 'Move operative leftward.' },
  { id: 'moveDown', group: 'movement', label: 'Move South / Down', barSlot: -1, desc: 'Move operative downward.' },
  { id: 'moveRight', group: 'movement', label: 'Move East / Right', barSlot: -1, desc: 'Move operative rightward.' },

  { id: 'slot0', group: 'bar', label: 'Action Slot 1', barSlot: 0, desc: 'Triggers the ability assigned to HUD Socket 1 (Default: Primary Attack).' },
  { id: 'slot1', group: 'bar', label: 'Action Slot 2', barSlot: 1, desc: 'Triggers the ability assigned to HUD Socket 2 (Default: Class Skill 1).' },
  { id: 'slot2', group: 'bar', label: 'Action Slot 3', barSlot: 2, desc: 'Triggers the ability assigned to HUD Socket 3 (Default: Class Skill 2).' },
  { id: 'slot3', group: 'bar', label: 'Action Slot 4', barSlot: 3, desc: 'Triggers the ability assigned to HUD Socket 4 (Default: Class Skill 3).' },
  { id: 'slot4', group: 'bar', label: 'Action Slot 5', barSlot: 4, desc: 'Triggers the ability assigned to HUD Socket 5 (Default: Awakening Ultimate).' },
  { id: 'slot5', group: 'bar', label: 'Action Slot 6', barSlot: 5, desc: 'Triggers the ability assigned to HUD Socket 6 (Default: Tactical Evade).' },
  { id: 'slot6', group: 'bar', label: 'Action Slot 7', barSlot: 6, desc: 'Triggers the ability assigned to HUD Socket 7 (Default: Nano-Stim HP).' },
  { id: 'slot7', group: 'bar', label: 'Action Slot 8', barSlot: 7, desc: 'Triggers the ability assigned to HUD Socket 8 (Default: Aether Flux Cell).' },
  { id: 'slot8', group: 'bar', label: 'Action Slot 9', barSlot: 8, desc: 'Triggers the ability assigned to HUD Socket 9 (Default: Town Portal).' },

  { id: 'interact', group: 'tactical', label: 'Interact / Smart Attack', barSlot: -1, desc: 'Claims loot, opens chests/shrines/NPCs, confirms menus, or swings Primary Attack in combat.' },
  { id: 'targetPrev', group: 'tactical', label: 'Target Lock Previous', barSlot: -1, desc: 'Cycles target lock backward among nearby dungeon threats.' },
  { id: 'targetNext', group: 'tactical', label: 'Target Lock Next', barSlot: -1, desc: 'Cycles target lock forward among nearby dungeon threats.' },
  { id: 'automap', group: 'tactical', label: 'Tactical Automap', barSlot: -1, desc: 'Expands or collapses the full-room holo-map overlay.' },
  { id: 'inventory', group: 'screens', label: 'Hero Sheet & Gear', barSlot: -1, desc: 'Opens or closes Character Stats, Paper-Doll Rig, and 16-slot Loot Satchel.' },
  { id: 'skills', group: 'screens', label: 'Skill Constellation', barSlot: -1, desc: 'Opens or closes the branching Astral Skill & Awakening Tree.' },
  { id: 'waypoints', group: 'screens', label: 'Astral Waypoints', barSlot: -1, desc: 'Opens or closes the fast-travel Waypoint Matrix.' },
  { id: 'controls', group: 'screens', label: 'Controls & Ability Bar', barSlot: -1, desc: 'Opens or closes Keybindings, Presets, and Action Bar Slot Assignment.' },
  { id: 'help', group: 'screens', label: 'Field Manual', barSlot: -1, desc: 'Opens or closes the Tri-Modal Control & Combat Guide.' },
  { id: 'mute', group: 'screens', label: 'Mute / Unmute Audio', barSlot: -1, desc: 'Toggles master audio mute immediately.' },
]);

export const DEFAULT_KEYBINDS = Object.freeze({
  moveUp: Object.freeze(['KeyW', 'ArrowUp']),
  moveLeft: Object.freeze(['KeyA', 'ArrowLeft']),
  moveDown: Object.freeze(['KeyS', 'ArrowDown']),
  moveRight: Object.freeze(['KeyD', 'ArrowRight']),
  slot0: Object.freeze(['KeyJ', 'ControlLeft']),
  slot1: Object.freeze(['Digit1', 'KeyQ']),
  slot2: Object.freeze(['Digit2', 'KeyE']),
  slot3: Object.freeze(['Digit3', 'KeyR']),
  slot4: Object.freeze(['Digit4', 'KeyX']),
  slot5: Object.freeze(['Space', 'ShiftLeft']),
  slot6: Object.freeze(['Digit5', 'KeyF']),
  slot7: Object.freeze(['Digit6', 'KeyG']),
  slot8: Object.freeze(['Digit7', 'KeyT']),
  interact: Object.freeze(['Enter', 'NumpadEnter']),
  targetPrev: Object.freeze(['BracketLeft', '']),
  targetNext: Object.freeze(['BracketRight', 'Backquote']),
  automap: Object.freeze(['Tab', 'KeyN']),
  inventory: Object.freeze(['KeyI', 'KeyC']),
  skills: Object.freeze(['KeyK', 'KeyU']),
  waypoints: Object.freeze(['KeyV', '']),
  controls: Object.freeze(['KeyB', '']),
  help: Object.freeze(['KeyH', 'F1']),
  mute: Object.freeze(['KeyM', '']),
});

export const CONTROL_PRESETS = Object.freeze({
  modern: {
    id: 'modern',
    name: 'Modern ARPG',
    badge: 'DEFAULT · 1–4 + SPACE + ENTER',
    desc: 'WASD/Arrows move · 1–4 (or Q/E/R/X) Skills & Ultimate · Space Evade · Enter Smart Interact/Attack · 5–7 Belt.',
    keybinds: DEFAULT_KEYBINDS,
  },
  numberbar: {
    id: 'numberbar',
    name: 'Number Row 1–8',
    badge: 'SEQUENTIAL 1–8 · SPACE · ENTER',
    desc: 'Sequential 1–8 across the entire HUD bar (1 Attack, 2–4 Skills, 5 Ultimate, 6–7 Stims, 8 Portal), Space Evade, Enter Interact.',
    keybinds: Object.freeze({
      ...DEFAULT_KEYBINDS,
      slot0: Object.freeze(['Digit1', 'KeyJ']),
      slot1: Object.freeze(['Digit2', 'KeyQ']),
      slot2: Object.freeze(['Digit3', 'KeyE']),
      slot3: Object.freeze(['Digit4', 'KeyR']),
      slot4: Object.freeze(['Digit5', 'KeyX']),
      slot5: Object.freeze(['Space', 'ShiftLeft']),
      slot6: Object.freeze(['Digit6', 'KeyF']),
      slot7: Object.freeze(['Digit7', 'KeyG']),
      slot8: Object.freeze(['Digit8', 'KeyT']),
    }),
  },
  moba: {
    id: 'moba',
    name: 'MOBA (Q W E R)',
    badge: 'Q W E R SKILLS · SPACE EVADE',
    desc: 'Click or Arrow-key movement · Q/W/E/R Skills & Ultimate · A Attack · Space Evade · D/F Potions · Enter Interact.',
    keybinds: Object.freeze({
      ...DEFAULT_KEYBINDS,
      moveUp: Object.freeze(['ArrowUp', '']),
      moveLeft: Object.freeze(['ArrowLeft', '']),
      moveDown: Object.freeze(['ArrowDown', '']),
      moveRight: Object.freeze(['ArrowRight', '']),
      slot0: Object.freeze(['KeyA', 'ControlLeft']),
      slot1: Object.freeze(['KeyQ', 'Digit1']),
      slot2: Object.freeze(['KeyW', 'Digit2']),
      slot3: Object.freeze(['KeyE', 'Digit3']),
      slot4: Object.freeze(['KeyR', 'Digit4']),
      slot5: Object.freeze(['Space', 'ShiftLeft']),
      slot6: Object.freeze(['KeyD', 'Digit5']),
      slot7: Object.freeze(['KeyF', 'Digit6']),
      slot8: Object.freeze(['KeyT', 'Digit7']),
    }),
  },
  arrows: {
    id: 'arrows',
    name: 'Arrows + Z X C V',
    badge: 'RIGHT-HAND ARROWS · LEFT-HAND SKILLS',
    desc: 'Arrow-key movement · Z/X/C/V (or 1–4) Skills & Ultimate · Space Evade · Enter Attack/Interact · A/S Potions.',
    keybinds: Object.freeze({
      ...DEFAULT_KEYBINDS,
      moveUp: Object.freeze(['ArrowUp', '']),
      moveLeft: Object.freeze(['ArrowLeft', '']),
      moveDown: Object.freeze(['ArrowDown', '']),
      moveRight: Object.freeze(['ArrowRight', '']),
      slot0: Object.freeze(['ShiftRight', 'KeyQ']),
      slot1: Object.freeze(['KeyZ', 'Digit1']),
      slot2: Object.freeze(['KeyX', 'Digit2']),
      slot3: Object.freeze(['KeyC', 'Digit3']),
      slot4: Object.freeze(['KeyV', 'Digit4']),
      slot5: Object.freeze(['Space', 'ShiftLeft']),
      slot6: Object.freeze(['KeyA', 'Digit5']),
      slot7: Object.freeze(['KeyS', 'Digit6']),
      slot8: Object.freeze(['KeyD', 'Digit7']),
      inventory: Object.freeze(['KeyI', 'KeyO']),
      waypoints: Object.freeze(['KeyG', '']),
    }),
  },
});

const DISALLOWED_CODES = new Set([
  'Escape',
  'MetaLeft',
  'MetaRight',
  'OSLeft',
  'OSRight',
  'ContextMenu',
  'CapsLock',
  'NumLock',
  'ScrollLock',
  'PrintScreen',
  'Pause',
  'F5',
  'F11',
  'F12',
]);

const SYMMETRIC_PAIRS = Object.freeze({
  Enter: 'NumpadEnter',
  NumpadEnter: 'Enter',
  ShiftLeft: 'ShiftRight',
  ShiftRight: 'ShiftLeft',
  ControlLeft: 'ControlRight',
  ControlRight: 'ControlLeft',
  AltLeft: 'AltRight',
  AltRight: 'AltLeft',
});

export function isDisallowedBindCode(code) {
  return !code || typeof code !== 'string' || DISALLOWED_CODES.has(code);
}

export function cloneKeybinds(source = DEFAULT_KEYBINDS) {
  const out = {};
  for (const act of BINDABLE_ACTIONS) {
    const pair = source[act.id] || DEFAULT_KEYBINDS[act.id] || ['', ''];
    out[act.id] = [
      typeof pair[0] === 'string' && !DISALLOWED_CODES.has(pair[0]) ? pair[0] : '',
      typeof pair[1] === 'string' && !DISALLOWED_CODES.has(pair[1]) ? pair[1] : '',
    ];
  }
  return out;
}

export function formatKeyCode(code, longForm = false) {
  if (!code) return longForm ? 'UNBOUND' : '';
  if (code.startsWith('Digit')) return code.slice(5);
  if (code.startsWith('Key')) return code.slice(3).toUpperCase();
  if (/^F([1-9]|1[0-2])$/.test(code)) return code;
  if (code.startsWith('Numpad')) {
    const rest = code.slice(6);
    if (rest === 'Enter') return longForm ? 'NUM ENTER' : 'ENT';
    if (/^\d$/.test(rest)) return longForm ? `NUM ${rest}` : `N${rest}`;
    return longForm ? `NUM ${rest.toUpperCase()}` : `N${rest.slice(0, 2).toUpperCase()}`;
  }
  const mapShort = {
    Space: 'SPC',
    Enter: 'ENT',
    Tab: 'TAB',
    ShiftLeft: 'SHF',
    ShiftRight: 'SHF',
    ControlLeft: 'CTL',
    ControlRight: 'CTL',
    AltLeft: 'ALT',
    AltRight: 'ALT',
    ArrowUp: '↑',
    ArrowDown: '↓',
    ArrowLeft: '←',
    ArrowRight: '→',
    BracketLeft: '[',
    BracketRight: ']',
    Backquote: '`',
    Minus: '-',
    Equal: '=',
    Semicolon: ';',
    Quote: "'",
    Comma: ',',
    Period: '.',
    Slash: '/',
    Backslash: '\\',
    Backspace: 'BKSP',
    Delete: 'DEL',
    Insert: 'INS',
    Home: 'HOME',
    End: 'END',
    PageUp: 'PGUP',
    PageDown: 'PGDN',
  };
  const mapLong = {
    Space: 'SPACE',
    Enter: 'ENTER',
    Tab: 'TAB',
    ShiftLeft: 'L-SHIFT',
    ShiftRight: 'R-SHIFT',
    ControlLeft: 'L-CTRL',
    ControlRight: 'R-CTRL',
    AltLeft: 'L-ALT',
    AltRight: 'R-ALT',
    ArrowUp: '↑ UP',
    ArrowDown: '↓ DOWN',
    ArrowLeft: '← LEFT',
    ArrowRight: '→ RIGHT',
    BracketLeft: '[',
    BracketRight: ']',
    Backquote: '` TILDE',
  };
  if (longForm && mapLong[code]) return mapLong[code];
  if (mapShort[code]) return mapShort[code];
  return code.slice(0, 4).toUpperCase();
}

export function formatActionCombo(keybinds, actionId) {
  const pair = keybinds?.[actionId] || DEFAULT_KEYBINDS[actionId] || ['', ''];
  const a = formatKeyCode(pair[0], false);
  const b = formatKeyCode(pair[1], false);
  if (a && b && a !== b) return `${a}·${b}`;
  return a || b || '—';
}

export function formatPromptGlyph(keybinds, actionId) {
  const pair = keybinds?.[actionId] || DEFAULT_KEYBINDS[actionId] || ['', ''];
  const first = pair[0] || pair[1] || '';
  if (!first) return 'CLICK';
  if (first === 'Enter' || first === 'NumpadEnter') return 'ENTER';
  if (first === 'Space') return 'SPACE';
  return formatKeyCode(first, false) || 'ENTER';
}

export function findExplicitBinding(keybinds, code) {
  if (!code) return null;
  for (const act of BINDABLE_ACTIONS) {
    const pair = keybinds?.[act.id];
    if (!pair) continue;
    if (pair[0] === code) return { actionId: act.id, col: 0 };
    if (pair[1] === code) return { actionId: act.id, col: 1 };
  }
  return null;
}

export function matchesAction(keybinds, actionId, code) {
  if (!code) return false;
  const pair = keybinds?.[actionId] || DEFAULT_KEYBINDS[actionId];
  if (!pair) return false;
  if (pair[0] === code || pair[1] === code) return true;
  const sym = SYMMETRIC_PAIRS[code];
  if (sym && (pair[0] === sym || pair[1] === sym) && !findExplicitBinding(keybinds, code)) {
    return true;
  }
  return false;
}

export function findSlotIndexForKey(keybinds, code) {
  for (let i = 0; i < 9; i++) {
    if (matchesAction(keybinds, `slot${i}`, code)) return i;
  }
  return -1;
}

export function assignKeybind(prefs, actionId, colIndex, newCode) {
  if (!prefs.keybinds) prefs.keybinds = cloneKeybinds(DEFAULT_KEYBINDS);
  const targetPair = prefs.keybinds[actionId];
  if (!targetPair || (colIndex !== 0 && colIndex !== 1)) {
    return { ok: false, reason: 'invalid-target' };
  }
  if (newCode === '') {
    const prev = targetPair[colIndex];
    targetPair[colIndex] = '';
    prefs.preset = 'custom';
    return { ok: true, cleared: true, prevCode: prev, swappedWith: null };
  }
  if (isDisallowedBindCode(newCode)) {
    return { ok: false, reason: 'reserved-key' };
  }
  const prevCode = targetPair[colIndex];
  if (prevCode === newCode) {
    return { ok: true, unchanged: true, prevCode, swappedWith: null };
  }
  const otherCol = colIndex === 0 ? 1 : 0;
  if (targetPair[otherCol] === newCode) {
    targetPair[otherCol] = prevCode;
    targetPair[colIndex] = newCode;
    prefs.preset = 'custom';
    return { ok: true, swappedWith: actionId, prevCode };
  }
  const existing = findExplicitBinding(prefs.keybinds, newCode);
  let swappedWith = null;
  if (existing) {
    prefs.keybinds[existing.actionId][existing.col] = prevCode;
    swappedWith = existing.actionId;
  }
  targetPair[colIndex] = newCode;
  prefs.preset = 'custom';
  return { ok: true, swappedWith, prevCode };
}

export function applyControlPreset(prefs, presetId) {
  const preset = CONTROL_PRESETS[presetId] || CONTROL_PRESETS.modern;
  prefs.keybinds = cloneKeybinds(preset.keybinds);
  prefs.preset = preset.id;
  return preset;
}

export function sanitizeBarLoadout(arr) {
  if (!Array.isArray(arr) || arr.length !== 9) return [...DEFAULT_BAR_LOADOUT];
  const valid = arr.every(id => ALL_ABILITIES.includes(id));
  if (!valid) return [...DEFAULT_BAR_LOADOUT];
  return [...arr];
}

export function getClassBarLoadout(prefs, classId) {
  if (!prefs.classLoadouts) prefs.classLoadouts = {};
  if (!CLASSES.includes(classId)) return [...DEFAULT_BAR_LOADOUT];
  if (!Array.isArray(prefs.classLoadouts[classId]) || prefs.classLoadouts[classId].length !== 9) {
    prefs.classLoadouts[classId] = [...DEFAULT_BAR_LOADOUT];
  }
  return prefs.classLoadouts[classId];
}

export function findBarSlotForAbility(loadout, abilityId) {
  if (!Array.isArray(loadout)) return DEFAULT_BAR_LOADOUT.indexOf(abilityId);
  return loadout.indexOf(abilityId);
}

export function getAbilityBoundCombo(prefs, classId, abilityId) {
  const loadout = getClassBarLoadout(prefs, classId);
  const idx = findBarSlotForAbility(loadout, abilityId);
  if (idx < 0) return 'UNSLOTTED';
  return formatActionCombo(prefs.keybinds, `slot${idx}`);
}

export function assignBarSlot(prefs, classId, slotIndex, abilityId) {
  if (slotIndex < 0 || slotIndex >= 9 || !ALL_ABILITIES.includes(abilityId)) return false;
  const loadout = getClassBarLoadout(prefs, classId);
  const prevAbility = loadout[slotIndex];
  if (prevAbility === abilityId) return true;
  const existingIdx = loadout.indexOf(abilityId);
  loadout[slotIndex] = abilityId;
  if (existingIdx >= 0 && existingIdx !== slotIndex) {
    loadout[existingIdx] = prevAbility;
  }
  return true;
}

export function swapBarSlots(prefs, classId, slotA, slotB) {
  if (slotA < 0 || slotA >= 9 || slotB < 0 || slotB >= 9 || slotA === slotB) return false;
  const loadout = getClassBarLoadout(prefs, classId);
  const tmp = loadout[slotA];
  loadout[slotA] = loadout[slotB];
  loadout[slotB] = tmp;
  return true;
}

export function getClassRmbAbility(prefs, classId) {
  if (!prefs.classRmb) prefs.classRmb = {};
  const val = prefs.classRmb[classId];
  if (ALL_ABILITIES.includes(val)) return val;
  return 'skill-0';
}

export function setClassRmbAbility(prefs, classId, abilityId) {
  if (!ALL_ABILITIES.includes(abilityId)) return false;
  if (!prefs.classRmb) prefs.classRmb = {};
  prefs.classRmb[classId] = abilityId;
  if (abilityId === 'skill-0') prefs.rmbSlot = 0;
  else if (abilityId === 'skill-1') prefs.rmbSlot = 1;
  else if (abilityId === 'skill-2') prefs.rmbSlot = 2;
  else if (abilityId === 'ult') prefs.rmbSlot = 3;
  return true;
}

export function resetClassBarLoadout(prefs, classId) {
  if (!prefs.classLoadouts) prefs.classLoadouts = {};
  if (!prefs.classRmb) prefs.classRmb = {};
  prefs.classLoadouts[classId] = [...DEFAULT_BAR_LOADOUT];
  prefs.classRmb[classId] = 'skill-0';
  prefs.rmbSlot = 0;
}

export function buildDynamicKbmHint(keybinds) {
  const s1 = formatKeyCode(keybinds?.slot1?.[0] || 'Digit1');
  const s4 = formatKeyCode(keybinds?.slot4?.[0] || 'Digit4');
  const ev = formatKeyCode(keybinds?.slot5?.[0] || 'Space');
  const use = formatPromptGlyph(keybinds, 'interact');
  const ctl = formatKeyCode(keybinds?.controls?.[0] || 'KeyB');
  return `WASD/CLICK MOVE · ${s1}–${s4} SKILLS & ULT · ${ev} EVADE · ${use} INTERACT/ATK · RMB SKILL · [${ctl}] KEYS & SLOTS`;
}

export function normalizeControlPrefs(parsed, targetPrefs) {
  targetPrefs.preset = typeof parsed?.preset === 'string' && (parsed.preset === 'custom' || CONTROL_PRESETS[parsed.preset])
    ? parsed.preset
    : 'modern';
  if (parsed?.keybinds && typeof parsed.keybinds === 'object') {
    targetPrefs.keybinds = cloneKeybinds(parsed.keybinds);
  } else {
    targetPrefs.keybinds = cloneKeybinds(DEFAULT_KEYBINDS);
  }
  targetPrefs.classLoadouts = {};
  targetPrefs.classRmb = {};
  const fallbackRmb = Number.isInteger(parsed?.rmbSlot) && parsed.rmbSlot >= 0 && parsed.rmbSlot <= 3
    ? (parsed.rmbSlot === 3 ? 'ult' : `skill-${parsed.rmbSlot}`)
    : 'skill-0';

  for (const c of CLASSES) {
    targetPrefs.classLoadouts[c] = sanitizeBarLoadout(parsed?.classLoadouts?.[c]);
    const rawRmb = parsed?.classRmb?.[c];
    targetPrefs.classRmb[c] = ALL_ABILITIES.includes(rawRmb) ? rawRmb : fallbackRmb;
  }
  return targetPrefs;
}
