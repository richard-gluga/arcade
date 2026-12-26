import {
  CLASSES, SLOTS,
  emptyState, emptyHero, validState, normalizeState, mergeRecords, recordsFromState, mergeAllTime,
} from './progress.js';
import {
  RARITIES, BLESSINGS, CLASS_DEFS, LEGENDARY_POWERS, xpForNextLevel,
  itemName, effectiveItemStats, itemPower, itemSellValue, itemBuyPrice, reforgeCost,
  CLASS_PORTRAIT_CELL, CONSUMABLE_CELLS, itemSpriteCell,
} from './catalog.js';
import {
  SKILL_TREES, ensureHeroSkillTree, totalSkillPointsSpent, allNodesForClass,
  findSkillNode, getNodeRank, getNodeStatus, effectiveSkillSpec, effectiveUltimateSpec, skillEmblemSVG,
} from './skills.js';
import {
  createSession, enterDungeonFloor, returnToTown, restAtSanctum,
  buyPotion, buyBlessing, buyShopItem, buyAndEquipShopItem, equipBagItem, equipAllUpgrades, unequipSlot,
  sellBagItem, sellAllLowRarity, reforgeEquipped, allocateAttribute,
  allocateHeroSkill, respecHeroSkills, castUltimateSkill,
  usePotion, performPrimaryAttack, performEvade, castClassSkill, triggerContextAction,
  cycleFocusTarget, findNearestInteractable,
  refreshArmoryStock, stepWorld, bossAliveOnFloor,
} from './core.js';
import { biomeForFloor, monsterScaleForFloor } from './world.js';
import { SanctumRenderer } from './render.js';
import { SanctumAudio, TRACKS } from './audio.js';
import { PRIMARY_ICONS, CLASS_SKILL_ICONS, UTILITY_ICONS, SLOT_EMBLEMS, BLESSING_ICONS, heroRigSilhouetteSVG } from './ui-icons.js';
import { createTooltipController } from './ui-codex.js';
import {
  BAR_SLOT_IDS, ALL_ABILITIES, DEFAULT_BAR_LOADOUT, BINDABLE_ACTIONS,
  DEFAULT_KEYBINDS, CONTROL_PRESETS,
  cloneKeybinds, formatKeyCode, formatActionCombo, formatPromptGlyph,
  matchesAction, findExplicitBinding, findSlotIndexForKey, assignKeybind, applyControlPreset,
  getClassBarLoadout, findBarSlotForAbility, getAbilityBoundCombo,
  assignBarSlot, swapBarSlots, getClassRmbAbility, setClassRmbAbility, resetClassBarLoadout,
  buildDynamicKbmHint, normalizeControlPrefs,
} from './controls.js';
import { createGameAnalytics } from './arcade-sdk.js';

const $ = id => document.getElementById(id);
const clone = structuredClone;
const guestKey = 'cyber-sanctum:guest:v1';
const prefsKey = 'cyber-sanctum:prefs:v1';

const renderer = new SanctumRenderer($('viewport'));
const sound = new SanctumAudio();

let prefs = {
  reducedMotion: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false,
  autoStim: false,
  rumble: true,
  rmbSlot: 0,
  showTouch: false,
  preset: 'modern',
  keybinds: cloneKeybinds(DEFAULT_KEYBINDS),
  classLoadouts: {},
  classRmb: {},
};
normalizeControlPrefs(null, prefs);
try {
  const rawPrefs = localStorage.getItem(prefsKey);
  if (rawPrefs) {
    const parsed = JSON.parse(rawPrefs);
    if (typeof parsed?.reducedMotion === 'boolean') prefs.reducedMotion = parsed.reducedMotion;
    if (typeof parsed?.autoStim === 'boolean') prefs.autoStim = parsed.autoStim;
    if (typeof parsed?.rumble === 'boolean') prefs.rumble = parsed.rumble;
    if (Number.isInteger(parsed?.rmbSlot) && parsed.rmbSlot >= 0 && parsed.rmbSlot <= 3) prefs.rmbSlot = parsed.rmbSlot;
    normalizeControlPrefs(parsed, prefs);
  }
} catch { /* Optional device prefs. */ }

function savePrefs() {
  try {
    localStorage.setItem(prefsKey, JSON.stringify({
      reducedMotion: prefs.reducedMotion,
      autoStim: prefs.autoStim,
      rumble: prefs.rumble,
      rmbSlot: prefs.rmbSlot,
      preset: prefs.preset,
      keybinds: prefs.keybinds,
      classLoadouts: prefs.classLoadouts,
      classRmb: prefs.classRmb,
    }));
  } catch { }
}

let progress = emptyState();
let guestSeed = emptyState();
let invalidGuest = false;
try {
  const raw = localStorage.getItem(guestKey);
  if (raw) {
    const parsed = JSON.parse(raw);
    if (validState(parsed)) {
      progress = normalizeState(clone(parsed));
      guestSeed = clone(progress);
    } else {
      invalidGuest = true;
    }
  }
} catch {
  invalidGuest = true;
}

let session = null;
let playing = false;
let paused = false;
let platformPaused = false;
let privacyPaused = false;
let identityLoading = true;
let resetting = false;
let runActive = false;
let saves = null;
let scores = null;
let rankings = null;
let pendingSave = Promise.resolve();
let modalKind = '';
let lastFocus = null;
let audioPreview = false;
let toastUntil = 0;
let mapExpanded = false;
let bufferedAction = null;
let shiftDownAt = 0;
let shiftUsedForAttack = false;
let cinematicTimer = null;
let veilTimer = null;
let vignetteTimer = null;

// Console Gamepad, Haptics & Dynamic Glyph State
let inputDevice = 'kbm'; // 'kbm' | 'ps' | 'xbox'
let lastSyncedGlyphMode = '';
let gamepadConnected = false;
let gamepadLabel = '';
const gamepadState = {
  moveX: 0,
  moveY: 0,
  aimActive: false,
  aimScreenX: 0,
  aimScreenY: 0,
  holdAttack: false,
  holdStandGround: false,
  prevButtons: [],
  navCooldownUntil: 0,
};

const CONTROLLER_GLYPH_SETS = Object.freeze({
  ps: {
    primary: '□·R2', sk0: '△', sk1: 'L1', sk2: 'R1', ult: 'R3', evade: '◯',
    hpPot: '▲', fluxPot: '▼', portal: '◀', interact: '✕',
    hint: 'LS MOVE · RS AIM · □/R2 ATK · △/L1/R1 SKILLS · R3/L1+R1 ULT · ◯ EVADE · OPTIONS MENU',
  },
  xbox: {
    primary: 'X·RT', sk0: 'Y', sk1: 'LB', sk2: 'RB', ult: 'RS', evade: 'B',
    hpPot: '▲', fluxPot: '▼', portal: '◀', interact: 'A',
    hint: 'LS MOVE · RS AIM · X/RT ATK · Y/LB/RB SKILLS · RS/LB+RB ULT · B EVADE · MENU PAUSE',
  },
});

function getActiveGlyphs() {
  if (inputDevice === 'ps' || inputDevice === 'xbox') return CONTROLLER_GLYPH_SETS[inputDevice];
  const kb = prefs.keybinds;
  const cid = session?.classId || progress.activeClass;
  return {
    primary: getAbilityBoundCombo(prefs, cid, 'primary'),
    sk0: getAbilityBoundCombo(prefs, cid, 'skill-0'),
    sk1: getAbilityBoundCombo(prefs, cid, 'skill-1'),
    sk2: getAbilityBoundCombo(prefs, cid, 'skill-2'),
    ult: getAbilityBoundCombo(prefs, cid, 'ult'),
    evade: getAbilityBoundCombo(prefs, cid, 'evade'),
    hpPot: getAbilityBoundCombo(prefs, cid, 'hp-pot'),
    fluxPot: getAbilityBoundCombo(prefs, cid, 'flux-pot'),
    portal: getAbilityBoundCombo(prefs, cid, 'portal'),
    interact: formatPromptGlyph(kb, 'interact'),
    hint: buildDynamicKbmHint(kb),
  };
}

function controllerGlyphForAbility(device, abilityId) {
  const g = CONTROLLER_GLYPH_SETS[device] || CONTROLLER_GLYPH_SETS.xbox;
  if (abilityId === 'primary') return g.primary;
  if (abilityId === 'skill-0') return g.sk0;
  if (abilityId === 'skill-1') return g.sk1;
  if (abilityId === 'skill-2') return g.sk2;
  if (abilityId === 'ult') return g.ult;
  if (abilityId === 'evade') return g.evade;
  if (abilityId === 'hp-pot') return g.hpPot;
  if (abilityId === 'flux-pot') return g.fluxPot;
  if (abilityId === 'portal') return g.portal;
  return g.primary;
}

const CLASS_ARCHETYPE_SPECS = Object.freeze({
  technomancer: { weapon: 'Astral Conduit Staff', offense: 3, arcana: 5, defense: 2, mobility: 4 },
  ronin: { weapon: 'Monomolecular Katana', offense: 5, arcana: 2, defense: 3, mobility: 5 },
  paladin: { weapon: 'Solar Maul & Bulwark', offense: 4, arcana: 3, defense: 5, mobility: 2 },
  hexslinger: { weapon: 'Twin Cursed Revolvers', offense: 5, arcana: 3, defense: 2, mobility: 4 },
  necrorigger: { weapon: 'Soul-Harvester Scythe', offense: 3, arcana: 5, defense: 3, mobility: 3 },
});

function detectGamepadBrand(id = '') {
  return /054c|dualsense|dualshock|playstation|wireless controller/i.test(id) ? 'ps' : 'xbox';
}

function getActiveGamepads() {
  try {
    return typeof navigator.getGamepads === 'function' ? Array.from(navigator.getGamepads() || []).filter(Boolean) : [];
  } catch {
    return [];
  }
}

function triggerRumble(weak = 0.4, strong = 0.4, duration = 90) {
  if (!prefs.rumble || prefs.reducedMotion || !foreground()) return;
  for (const pad of getActiveGamepads()) {
    try {
      pad.vibrationActuator?.playEffect?.('dual-rumble', {
        startDelay: 0,
        duration,
        weakMagnitude: Math.max(0, Math.min(1, weak)),
        strongMagnitude: Math.max(0, Math.min(1, strong)),
      })?.catch?.(() => { });
    } catch { /* Rumble optional across browsers/controllers. */ }
  }
}

function triggerSceneVeil() {
  const el = $('scene-veil');
  if (!el || prefs.reducedMotion) return;
  if (veilTimer) clearTimeout(veilTimer);
  el.classList.add('active');
  veilTimer = setTimeout(() => el.classList.remove('active'), 210);
}

function pulseVignette(cls, ms = 260) {
  const el = $('combat-vignette');
  if (!el || prefs.reducedMotion) return;
  if (vignetteTimer) clearTimeout(vignetteTimer);
  el.classList.remove('flash-hit', 'flash-gold');
  void el.offsetWidth;
  el.classList.add(cls);
  vignetteTimer = setTimeout(() => el.classList.remove('flash-hit', 'flash-gold'), ms);
}

function showZoneCinematic(kicker, title, sub, accent = '#3bf0ff', holdMs = 2400) {
  const el = $('zone-cinematic');
  if (!el) return;
  if (cinematicTimer) clearTimeout(cinematicTimer);
  $('zc-kicker').textContent = kicker;
  $('zc-title').textContent = title;
  $('zc-sub').textContent = sub;
  el.style.setProperty('--accent', accent);
  el.classList.add('visible');
  cinematicTimer = setTimeout(() => el.classList.remove('visible'), prefs.reducedMotion ? Math.min(1400, holdMs) : holdMs);
}

function announceZoneArrival() {
  if (!session) return;
  triggerSceneVeil();
  if (session.world.zone === 'town') {
    showZoneCinematic('SAFE SANCTUARY', 'SANCTUM PLAZA', 'REST · TEMPER RELICS · ATTUNE WAYPOINTS', '#3bf0ff', 2200);
    return;
  }
  const f = session.world.floor;
  if (bossAliveOnFloor(session)) {
    const boss = session.world.monsters.find(m => m.rank >= 3 && m.hp > 0);
    sound.play('boss-intro');
    triggerRumble(0.55, 0.75, 220);
    showZoneCinematic(
      `FLOOR ${f} · SOVEREIGN VAULT`,
      boss ? boss.name.toUpperCase() : session.world.theme.name.toUpperCase(),
      'SLAY THE ABYSSAL SOVEREIGN TO UNSEAL DEEPER VAULTS',
      '#ff7b29',
      3200
    );
  } else {
    const sc = monsterScaleForFloor(f);
    showZoneCinematic(
      `ABYSSAL DEPTH · FLOOR ${f}`,
      session.world.theme.name.toUpperCase(),
      `THREAT ×${sc.hp.toFixed(1)} · LOOT TIER iLVL ${f}`,
      session.world.theme.neon || '#3bf0ff',
      2300
    );
  }
}

const keys = new Set();
const inputState = {
  moveX: 0,
  moveY: 0,
  stickX: 0,
  stickY: 0,
  pointerDown: false,
  pointerButton: 0,
  standGround: false,
  chaseTargetId: null,
  chasePropId: null,
  pendingInteract: null,
  aimExplicit: false,
  mouseAimActive: false,
  mouseClientX: NaN,
  mouseClientY: NaN,
  mouseMovedAt: 0,
  hoveredLabelKey: null,
  aimWorldX: NaN,
  aimWorldY: NaN,
  walkTo: null,
};
let stickPointerId = null;
let lastWheelAt = 0;
let hasWindowFocus = document.hasFocus();
let smartInteractAttackHeld = false;
let rebindingTarget = null;
let selectedControlsSlot = 1;
let draggedHudSlot = -1;

function isActionKeyHeld(actionId) {
  for (const code of keys) {
    if (matchesAction(prefs.keybinds, actionId, code)) return true;
  }
  return false;
}

const isKeyboardMoving = () =>
  isActionKeyHeld('moveUp') || isActionKeyHeld('moveDown') || isActionKeyHeld('moveLeft') || isActionKeyHeld('moveRight');

function isKeyboardAttackHeld() {
  const cid = session?.classId || progress.activeClass;
  const pSlot = findBarSlotForAbility(getClassBarLoadout(prefs, cid), 'primary');
  if (pSlot >= 0 && isActionKeyHeld(`slot${pSlot}`)) return true;
  if (keys.has('Numpad0') && !findExplicitBinding(prefs.keybinds, 'Numpad0')) return true;
  if (smartInteractAttackHeld && isActionKeyHeld('interact')) return true;
  return false;
}

function disengageMouseAim() {
  inputState.mouseAimActive = false;
  inputState.aimExplicit = false;
  if (session) session.hoveredMonsterId = null;
}

function effectiveRmbAbility() {
  const cid = session?.classId || progress.activeClass;
  const hero = progress.heroes[cid];
  const raw = getClassRmbAbility(prefs, cid);
  if (raw === 'ult' && ensureHeroSkillTree(hero).ultCore < 1) return 'skill-0';
  return raw;
}

function effectiveRmbSlot() {
  const ab = effectiveRmbAbility();
  if (ab === 'skill-0') return 0;
  if (ab === 'skill-1') return 1;
  if (ab === 'skill-2') return 2;
  if (ab === 'ult') return 3;
  return Math.max(0, ALL_ABILITIES.indexOf(ab));
}

function describeAbilityForHero(classId, hero, sess, abilityId) {
  const def = CLASS_DEFS[classId] || CLASS_DEFS.technomancer;
  const st = ensureHeroSkillTree(hero);
  const p = sess?.player || null;
  const s = sess?.stats || null;
  const cdrFactor = s ? 1 - Math.min(0.55, (s.cdr || 0) / 100) : 1;

  if (abilityId === 'primary') {
    const pLabels = { bolt: 'BOLT', cleave: 'SLASH', hammer: 'MAUL', revolver: 'SHOT', lance: 'LANCE' };
    const pNames = { bolt: 'Arcane Bolt Volley', cleave: 'Monowire 3-Hit Slash', hammer: 'Solar Reactor Slam', revolver: 'Twin Hex-Shot', lance: 'Soul-Code Lance' };
    return {
      id: 'primary',
      name: pNames[def.primaryStyle] || 'Primary Attack',
      shortHud: pLabels[def.primaryStyle] || 'ATK',
      subText: 'COMBO',
      iconSVG: PRIMARY_ICONS[def.primaryStyle] || PRIMARY_ICONS.bolt,
      iconSig: `pri:${def.primaryStyle}`,
      color: def.color,
      roleCls: 'primary-atk',
      morphed: false,
      locked: false,
      ultActive: false,
      noFlux: false,
      disabled: false,
      cdRemaining: 0,
      cdMax: 1,
    };
  }
  if (abilityId.startsWith('skill-')) {
    const idx = Number(abilityId.slice(-1));
    const sp = effectiveSkillSpec(hero, classId, idx);
    const cIcons = CLASS_SKILL_ICONS[classId] || [];
    const iconSVG = sp.morph > 0
      ? skillEmblemSVG(sp.icon, sp.color, def.secondary)
      : (cIcons[idx] || skillEmblemSVG(sp.icon, sp.color));
    const cd = p ? (p.cooldowns[idx] || 0) : 0;
    const maxCd = Math.max(0.8, sp.cd * cdrFactor);
    return {
      id: abilityId,
      name: sp.name,
      shortHud: sp.shortHud,
      subText: `${sp.cost} FX`,
      iconSVG,
      iconSig: `sk:${classId}:${idx}:${sp.morph}`,
      color: sp.color,
      roleCls: '',
      morphed: sp.morph > 0,
      locked: false,
      ultActive: false,
      noFlux: p ? p.flux < sp.cost : false,
      disabled: false,
      cdRemaining: cd > 0.05 ? cd : 0,
      cdMax: maxCd,
    };
  }
  if (abilityId === 'ult') {
    const u = effectiveUltimateSpec(hero, classId);
    const uCd = p ? (p.ultCd || 0) : 0;
    const uMax = Math.max(4.5, u.cd * cdrFactor);
    return {
      id: 'ult',
      name: u.name,
      shortHud: u.shortHud,
      subText: u.unlocked ? `${u.cost} FX` : (st.points > 0 ? 'UNLOCK' : 'LOCKED'),
      iconSVG: skillEmblemSVG(u.icon, u.color, '#ffd147'),
      iconSig: `ult:${classId}:${u.coreRank}:${u.morph}`,
      color: '#ffd86b',
      roleCls: 'ult-btn',
      morphed: u.morph > 0,
      locked: !u.unlocked,
      ultActive: Boolean(u.unlocked && sess && sess.time < (p?.ultActiveUntil || 0)),
      noFlux: Boolean(u.unlocked && p && p.flux < u.cost),
      disabled: false,
      cdRemaining: u.unlocked && uCd > 0.05 ? uCd : 0,
      cdMax: uMax,
    };
  }
  if (abilityId === 'evade') {
    const evCharges = p ? (p.evadeCharges ?? 2) : 2;
    const evMaxCd = Math.max(1.6, ((p?.evadeCdDuration) || 3.2) * (1 - Math.min(0.45, (s?.cdr || 0) / 100)));
    const rech = evCharges < 1 && p ? (p.evadeRecharge || 0) : 0;
    return {
      id: 'evade',
      name: 'Cyber-Step Phase Evade',
      shortHud: 'EVADE',
      subText: `×${evCharges}`,
      iconSVG: UTILITY_ICONS.evade,
      iconSig: 'util:evade',
      color: '#38e8ff',
      roleCls: 'evade-btn',
      morphed: false,
      locked: false,
      ultActive: false,
      noFlux: false,
      disabled: false,
      cdRemaining: rech > 0.05 ? rech : 0,
      cdMax: evMaxCd,
    };
  }
  if (abilityId === 'hp-pot') {
    const potCd = p ? (p.potCd || 0) : 0;
    return {
      id: 'hp-pot',
      name: 'Nano-Stim Injector',
      shortHud: 'STIM',
      subText: `×${hero.hpPots}`,
      iconSVG: UTILITY_ICONS.hpPot,
      iconSig: 'util:hp-pot',
      color: '#ff3868',
      roleCls: 'pot-hp',
      morphed: false,
      locked: false,
      ultActive: false,
      noFlux: hero.hpPots < 1,
      disabled: false,
      cdRemaining: potCd > 0.05 ? potCd : 0,
      cdMax: 1.2,
    };
  }
  if (abilityId === 'flux-pot') {
    const potCd = p ? (p.potCd || 0) : 0;
    return {
      id: 'flux-pot',
      name: 'Aether Flux Cell',
      shortHud: 'CELL',
      subText: `×${hero.fluxPots}`,
      iconSVG: UTILITY_ICONS.fluxPot,
      iconSig: 'util:flux-pot',
      color: '#38b6ff',
      roleCls: 'pot-flux',
      morphed: false,
      locked: false,
      ultActive: false,
      noFlux: hero.fluxPots < 1,
      disabled: false,
      cdRemaining: potCd > 0.05 ? potCd : 0,
      cdMax: 1.2,
    };
  }
  const inTownNoPortal = sess ? (sess.world.zone === 'town' && hero.portalFloor === 0) : false;
  return {
    id: 'portal',
    name: sess?.world.zone === 'town' && hero.portalFloor > 0 ? `Return to Floor ${hero.portalFloor} Rift` : 'Rift Town Portal',
    shortHud: 'TOWN',
    subText: 'WARP',
    iconSVG: UTILITY_ICONS.portal,
    iconSig: 'util:portal',
    color: '#4ef2ff',
    roleCls: 'portal-btn',
    morphed: false,
    locked: false,
    ultActive: false,
    noFlux: false,
    disabled: inTownNoPortal,
    cdRemaining: 0,
    cdMax: 1,
  };
}

function setRmbAbility(abilityId, announce = true) {
  const cid = session?.classId || progress.activeClass;
  const hero = progress.heroes[cid];
  if (!ALL_ABILITIES.includes(abilityId)) return false;
  if (abilityId === 'ult' && ensureHeroSkillTree(hero).ultCore < 1) {
    if (announce) toast('UNLOCK AWAKENING ULTIMATE [K] TO BIND TO RIGHT-CLICK');
    return false;
  }
  setClassRmbAbility(prefs, cid, abilityId);
  savePrefs();
  sound.play('ui-select');
  syncHUD();
  if (announce) {
    const info = describeAbilityForHero(cid, hero, session, abilityId);
    toast(`RIGHT-CLICK BOUND · ${info.name.toUpperCase()}`);
  }
  return true;
}

function setRmbSlot(slot, announce = true) {
  const n = Math.max(0, Math.min(3, Math.floor(slot)));
  const ab = n === 3 ? 'ult' : `skill-${n}`;
  return setRmbAbility(ab, announce);
}

function cycleRmbSlot(delta) {
  if (!session) return;
  const hero = progress.heroes[session.classId];
  const cycleOrder = ensureHeroSkillTree(hero).ultCore >= 1
    ? ['skill-0', 'skill-1', 'skill-2', 'ult']
    : ['skill-0', 'skill-1', 'skill-2'];
  const cur = effectiveRmbAbility();
  const idx = cycleOrder.indexOf(cur);
  const next = idx < 0
    ? cycleOrder[0]
    : cycleOrder[(idx + (delta >= 0 ? 1 : -1) + cycleOrder.length) % cycleOrder.length];
  setRmbAbility(next, true);
}

const foreground = () => !document.hidden && hasWindowFocus && true;
const privacyOpen = () => document.querySelector('[data-arcade-analytics]')?.shadowRoot?.querySelector('.consent-panel')?.hidden === false;
const active = () =>
  playing &&
  !!session &&
  !session.defeated &&
  !renderer.contextLost &&
  !paused &&
  !platformPaused &&
  !privacyPaused &&
  !identityLoading &&
  !resetting &&
  !$('modal').open &&
  foreground();

const analytics = createGameAnalytics({
  gameId: 'cyber-sanctum',
  isPlaying: active,
  mode: () => progress.activeClass,
});

const fmt = n => Math.floor(n).toLocaleString('en');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function artIconHTML(cell, extraClass = '', borderColor = '') {
  const [col, row] = cell || [0, 0];
  const bx = (col / 5) * 100;
  const by = (row / 2) * 100;
  const bStyle = borderColor
    ? `;border-color:${borderColor};box-shadow:inset 0 0 12px rgba(0,0,0,0.85),0 0 10px ${borderColor}38`
    : '';
  return `<span class="art-icon ${extraClass}" aria-hidden="true" style="background-position:${bx}% ${by}%${bStyle}"></span>`;
}

function toast(msg) {
  $('toast').textContent = msg;
  $('toast').classList.add('visible');
  toastUntil = performance.now() + 2600;
}

function clearInput() {
  keys.clear();
  smartInteractAttackHeld = false;
  inputState.pointerDown = false;
  inputState.pointerButton = 0;
  inputState.standGround = false;
  inputState.chaseTargetId = null;
  inputState.chasePropId = null;
  inputState.pendingInteract = null;
  inputState.hoveredLabelKey = null;
  inputState.stickX = 0;
  inputState.stickY = 0;
  inputState.walkTo = null;
  gamepadState.moveX = 0;
  gamepadState.moveY = 0;
  gamepadState.holdAttack = false;
  gamepadState.holdStandGround = false;
  bufferedAction = null;
  stickPointerId = null;
  $('stick-nub').style.transform = 'translate(0px, 0px)';
}

function hasGuestProgress(state) {
  if (!state || !validState(state)) return false;
  if (state.records.renown > 0 || state.records.depth > 0 || state.records.slain > 0) return true;
  return CLASSES.some(c => {
    const h = state.heroes[c];
    return h.level > 1 || h.xp > 0 || h.deepest > 0 || h.bag.length > 0 || h.creds !== 75;
  });
}

function capture() {
  progress.records = mergeAllTime(progress.records, recordsFromState(progress));
  return clone(progress);
}

function checkpoint() {
  capture();
  void scores?.checkpoint({ immediate: true });
}

function persist() {
  if (identityLoading || resetting) return Promise.resolve();
  const snapshot = capture();
  if (!validState(snapshot)) return Promise.resolve();
  if (saves) {
    const uid = saves.uid;
    const epoch = saves.epoch;
    pendingSave = pendingSave
      .catch(() => { })
      .then(() => (!identityLoading && !resetting && uid === saves.uid && epoch === saves.epoch ? saves.stage(snapshot) : false))
      .catch(() => { $('save-status').textContent = 'SAVE UNAVAILABLE · KEEP THIS TAB OPEN'; });
    return pendingSave;
  }
  if (!invalidGuest) {
    try {
      localStorage.setItem(guestKey, JSON.stringify(snapshot));
      $('save-status').textContent = 'SANCTUM SAVED ON THIS DEVICE';
    } catch {
      $('save-status').textContent = 'SESSION ONLY · KEEP THIS TAB OPEN';
    }
  }
  return Promise.resolve();
}

const tooltip = createTooltipController(() => ({
  progress,
  session,
  playing,
  sound,
  prefs,
  inputDevice,
  effectiveRmbSlot,
  effectiveRmbAbility,
  glyphs: getActiveGlyphs(),
  resolveActiveTargetMonster,
  mouseAimActive: inputState.mouseAimActive,
  isTouchLayout: () => prefs.showTouch || Boolean(window.matchMedia?.('(pointer: coarse)').matches),
}));

function renderClassSelector() {
  const grid = $('class-grid');
  grid.innerHTML = CLASSES.map(id => {
    const def = CLASS_DEFS[id];
    const h = progress.heroes[id];
    const selected = progress.activeClass === id;
    return `<button type="button" class="class-card${selected ? ' selected' : ''}" data-class="${id}" data-tip-kind="title-class" data-tip-arg="${id}" aria-pressed="${selected}" style="--class-accent:${def.color}">
      ${artIconHTML(CLASS_PORTRAIT_CELL[id], 'portrait-thumb')}
      <span>${esc(def.badge)}</span>
      <strong>${esc(def.name)}</strong>
      <small>Lv.${h.level} · ${h.deepest > 0 ? `Best F${h.deepest}` : 'Fresh Operative'}</small>
    </button>`;
  }).join('');

  grid.querySelectorAll('[data-class]').forEach(btn => {
    btn.onclick = () => {
      progress.activeClass = btn.dataset.class;
      sound.play('ui-select');
      renderClassSelector();
      syncHUD();
      tooltip.refresh();
    };
  });

  const def = CLASS_DEFS[progress.activeClass];
  const hero = progress.heroes[progress.activeClass];
  const skillIcons = CLASS_SKILL_ICONS[progress.activeClass] || [];
  const tree = SKILL_TREES[progress.activeClass] || SKILL_TREES.technomancer;
  const ultCore = tree.ultimate.core;
  const arch = CLASS_ARCHETYPE_SPECS[progress.activeClass] || CLASS_ARCHETYPE_SPECS.technomancer;
  const pipsHTML = (val, col) =>
    `<span class="meter-pips" style="--meter-col:${col}">${Array.from({ length: 5 }, (_, k) => `<i class="${k < val ? 'lit' : ''}"></i>`).join('')}</span>`;

  $('class-dossier').innerHTML = `
    <div class="dossier-head">
      ${artIconHTML(CLASS_PORTRAIT_CELL[progress.activeClass], 'dossier-portrait', def.color)}
      <div class="dossier-meta">
        <div class="dossier-top">
          <strong style="color:${def.color}">${esc(def.name)} · ${esc(def.title)}</strong>
          <span class="dossier-weapon-tag" data-tip-kicker="SIGNATURE ARMAMENT" data-tip-title="${esc(arch.weapon)}" data-tip-body="Range ${def.range}m · Base Cadence ${def.primaryCooldown}s · Chains into a 1.65× AoE Finisher on every 3rd strike." data-tip-accent="${def.color}">⚔ ${esc(arch.weapon)}</span>
          <small class="dossier-passive-row" data-tip-kicker="INNATE CLASS PASSIVE" data-tip-title="${esc(def.passiveName)}" data-tip-body="${esc(def.passiveDesc)}" data-tip-accent="${def.color}">Passive · <b>${esc(def.passiveName)}:</b> ${esc(def.passiveDesc)}</small>
        </div>
      </div>
    </div>
    <div class="dossier-meters">
      <div class="meter-row" data-tip-kicker="ARCHETYPE RATING" data-tip-title="Weapon Offense (${arch.offense}/5)" data-tip-body="Reflects physical/ballistic weapon scaling, base Attack Power (${def.base.atk}), and Critical Strike lethality (${def.base.crit}%)." data-tip-accent="#ff5c7c"><span>OFFENSE</span>${pipsHTML(arch.offense, '#ff5c7c')}</div>
      <div class="meter-row" data-tip-kicker="ARCHETYPE RATING" data-tip-title="Techno-Arcana (${arch.arcana}/5)" data-tip-body="Reflects Spell Power (${def.base.mag}), Astral Flux pool (${def.base.flux}), and AoE spell/summon dominance." data-tip-accent="#3bf0ff"><span>ARCANA</span>${pipsHTML(arch.arcana, '#3bf0ff')}</div>
      <div class="meter-row" data-tip-kicker="ARCHETYPE RATING" data-tip-title="Armor &amp; Sustain (${arch.defense}/5)" data-tip-body="Reflects starting Life (${def.base.hp}), Armor Defense (${def.base.def}), Hardlight Wards, and frontline survivability." data-tip-accent="#ffbe3b"><span>DEFENSE</span>${pipsHTML(arch.defense, '#ffbe3b')}</div>
      <div class="meter-row" data-tip-kicker="ARCHETYPE RATING" data-tip-title="Tactical Mobility (${arch.mobility}/5)" data-tip-body="Reflects base Move Speed (${def.base.speed}%), Combat Haste (${def.base.haste}%), and dash/teleport kiting agility." data-tip-accent="#3dff9e"><span>MOBILITY</span>${pipsHTML(arch.mobility, '#3dff9e')}</div>
    </div>
    <p class="dossier-summary">${esc(def.summary)}</p>
    <div class="dossier-skills">
      ${def.skills.map((sk, idx) => {
        const doc = tree.doctrines[idx];
        const liveCombo = getAbilityBoundCombo(prefs, progress.activeClass, `skill-${idx}`);
        return `<div class="dossier-skill" data-tip-kind="title-skill" data-tip-arg="${idx}"><span class="dossier-skill-ico">${skillIcons[idx] || ''}</span><div><b>[${esc(liveCombo)}] ${esc(sk.name)}</b> · <span style="color:#9bf4ff">Morphs: ${esc(doc.morphA.shortHud)} / ${esc(doc.morphB.shortHud)}</span></div></div>`;
      }).join('')}
      <div class="dossier-skill dossier-ult" data-tip-kind="title-skill" data-tip-arg="ult"><span class="dossier-skill-ico">${skillEmblemSVG(ultCore.icon, ultCore.color, '#ffd147')}</span><div><b style="color:#ffe082">[${esc(getAbilityBoundCombo(prefs, progress.activeClass, 'ult'))}] Awakening · ${esc(ultCore.name)}</b> · ${esc(ultCore.vfxBadge)}</div></div>
    </div>
  `;
  $('btn-enter').innerHTML = `${hero.zone === 'dungeon' ? `RESUME FLOOR ${hero.floor}` : hero.level > 1 || hero.deepest > 0 ? `CONTINUE LV.${hero.level} ${def.name.toUpperCase()}` : `DEPLOY ${def.name.toUpperCase()}`} <span>→</span>`;
}

const slotIconSigs = Array(9).fill('');
let lastBuffHtml = '';
let lastHudSession = null;
let prevHudHp = -1;
let prevEvadeCharges = 2;
let prevUltCd = 0;
const prevSkillCd = [0, 0, 0];

function pulseAnimClass(el, cls, ms = 320) {
  if (!el || prefs.reducedMotion) return;
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
  setTimeout(() => el.classList.remove(cls), ms);
}

function findHudButtonForAbility(abilityId) {
  return document.querySelector(`.skill-bar .skill-btn[data-ability="${abilityId}"]`);
}

function resolveActiveTargetMonster(sess) {
  if (!sess || sess.world.zone !== 'dungeon') return null;
  const p = sess.player;
  const candIds = [sess.hoveredMonsterId, inputState.chaseTargetId, sess.lockedTargetId, sess.focusTargetId];
  for (const id of candIds) {
    if (!id) continue;
    const m = sess.world.monsters.find(foe => foe.id === id && foe.hp > 0);
    if (m && Math.hypot(m.x - p.x, m.y - p.y) <= 13.5) return m;
  }
  return null;
}

const ROLE_CLASSES = ['primary-atk', 'ult-btn', 'evade-btn', 'pot-hp', 'pot-flux', 'portal-btn'];

function syncHUD() {
  document.body.classList.toggle('reduced-motion', Boolean(prefs.reducedMotion));
  $('welcome').hidden = playing;
  $('hud-dock').hidden = !playing;
  $('zone-readout').hidden = !playing;
  $('btn-hero').hidden = !playing;
  if ($('btn-skills')) $('btn-skills').hidden = !playing;
  $('btn-waypoints').hidden = !playing;
  if ($('btn-controls')) $('btn-controls').hidden = !playing;
  $('btn-enter').disabled = identityLoading || resetting;

  const isTouchLayout = prefs.showTouch || window.matchMedia?.('(pointer: coarse)').matches || window.innerWidth <= 760;
  $('touch-pad').hidden = !playing || !isTouchLayout || $('modal').open || platformPaused || privacyPaused;

  $('btn-sound').textContent = sound.settings.muted ? '♪̸' : '♪';
  $('btn-sound').setAttribute('aria-label', sound.settings.muted ? 'Unmute audio' : 'Mute audio');

  const recs = recordsFromState(progress);
  $('renown-readout').textContent = `RENOWN ${fmt(recs.renown)} · DEEPEST F${recs.depth}`;

  const activeClassId = session?.classId || progress.activeClass;
  const barLoadout = getClassBarLoadout(prefs, activeClassId);
  const glyphs = getActiveGlyphs();
  const glyphSig = `${inputDevice}:${activeClassId}:${barLoadout.join(',')}:${JSON.stringify(prefs.keybinds)}`;
  if (lastSyncedGlyphMode !== glyphSig) {
    lastSyncedGlyphMode = glyphSig;
    for (let slotIdx = 0; slotIdx < 9; slotIdx++) {
      const btn = $(BAR_SLOT_IDS[slotIdx]);
      const kbdEl = btn?.querySelector('kbd');
      if (!kbdEl) continue;
      const abId = barLoadout[slotIdx];
      kbdEl.textContent = inputDevice === 'kbm'
        ? formatActionCombo(prefs.keybinds, `slot${slotIdx}`)
        : controllerGlyphForAbility(inputDevice, abId);
    }
    if ($('control-hint')) $('control-hint').textContent = glyphs.hint;
  }

  if (!playing || !session) {
    $('boss-bar').hidden = true;
    if ($('target-banner')) $('target-banner').hidden = true;
    if ($('buff-strip')) $('buff-strip').hidden = true;
    $('context-banner').hidden = true;
    $('combat-vignette')?.classList.remove('low-hp');
    return;
  }

  const hero = progress.heroes[session.classId];
  const st = ensureHeroSkillTree(hero);
  const def = CLASS_DEFS[session.classId];
  const p = session.player;
  const s = session.stats;

  if (session.world.zone === 'town') {
    $('zone-tag').textContent = 'SAFE SANCTUARY';
    $('zone-name').textContent = 'SANCTUM PLAZA';
  } else {
    $('zone-tag').textContent = `DUNGEON FLOOR ${session.world.floor}`;
    $('zone-name').textContent = session.world.theme.name.toUpperCase();
  }

  $('attr-badge').hidden = hero.points < 1;
  $('attr-badge').textContent = hero.points > 9 ? '9+' : String(hero.points);
  if ($('skill-badge')) {
    $('skill-badge').hidden = st.points < 1;
    $('skill-badge').textContent = st.points > 9 ? '9+' : String(st.points);
  }

  const hpPct = `${Math.max(0, Math.min(100, (p.hp / s.maxHp) * 100))}%`;
  const fluxPct = `${Math.max(0, Math.min(100, (p.flux / s.maxFlux) * 100))}%`;
  $('hp-fill').style.width = hpPct;
  if ($('hp-orb-fill')) $('hp-orb-fill').style.height = hpPct;
  $('hp-text').textContent = `${Math.ceil(p.hp)} / ${s.maxHp}`;
  $('flux-fill').style.width = fluxPct;
  if ($('flux-orb-fill')) $('flux-orb-fill').style.height = fluxPct;
  if ($('flux-orb-fill-mob')) $('flux-orb-fill-mob').style.height = fluxPct;
  $('flux-text').textContent = `${Math.floor(p.flux)} / ${s.maxFlux}`;

  if (lastHudSession !== session) {
    lastHudSession = session;
    prevHudHp = p.hp;
    prevEvadeCharges = p.evadeCharges ?? 2;
    prevUltCd = p.ultCd || 0;
    for (let i = 0; i < 3; i++) prevSkillCd[i] = p.cooldowns[i];
  } else {
    const hpGlobe = document.querySelector('.hp-globe');
    if (p.hp <= prevHudHp - 2) pulseAnimClass(hpGlobe, 'hit-pulse', 260);
    else if (p.hp >= prevHudHp + 6) pulseAnimClass(hpGlobe, 'heal-pulse', 360);
    prevHudHp = p.hp;
  }

  $('hero-lv').textContent = `LV.${hero.level}`;
  $('xp-fill').style.width = `${Math.min(100, (hero.xp / xpForNextLevel(hero.level)) * 100)}%`;
  $('creds-text').textContent = `${fmt(hero.creds)} ¤`;
  $('ward-text').hidden = p.ward <= 0;
  $('ward-text').textContent = `WARD ${Math.round(p.ward)}`;

  const activeRmbAb = effectiveRmbAbility();
  for (let slotIdx = 0; slotIdx < 9; slotIdx++) {
    const btn = $(BAR_SLOT_IDS[slotIdx]);
    if (!btn) continue;
    const abilityId = barLoadout[slotIdx];
    const info = describeAbilityForHero(session.classId, hero, session, abilityId);

    btn.dataset.barSlot = String(slotIdx);
    btn.dataset.ability = abilityId;
    btn.dataset.tipKind = 'hud-action';
    btn.dataset.tipArg = abilityId;
    btn.draggable = true;
    btn.setAttribute('aria-label', `${info.name} (Slot ${slotIdx + 1})`);

    for (const rc of ROLE_CLASSES) {
      btn.classList.toggle(rc, rc === info.roleCls);
    }
    btn.classList.toggle('locked', info.locked);
    btn.classList.toggle('ult-active', info.ultActive);
    btn.classList.toggle('no-flux', info.noFlux);
    btn.classList.toggle('morphed', info.morphed);
    btn.disabled = info.disabled;
    btn.dataset.rmb = inputDevice === 'kbm' && !info.locked && activeRmbAb === abilityId ? 'true' : 'false';
    btn.style.setProperty('--skill-col', info.color);

    const artEl = btn.querySelector('.skill-art');
    if (artEl && slotIconSigs[slotIdx] !== info.iconSig) {
      slotIconSigs[slotIdx] = info.iconSig;
      artEl.innerHTML = info.iconSVG;
    }
    const lblEl = btn.querySelector('strong');
    if (lblEl) lblEl.textContent = info.shortHud;
    const subEl = btn.querySelector('small');
    if (subEl) subEl.textContent = info.subText;
    const cdEl = btn.querySelector('em');
    if (cdEl) {
      cdEl.hidden = info.cdRemaining <= 0.05;
      if (!cdEl.hidden) {
        cdEl.textContent = info.cdRemaining.toFixed(1);
        cdEl.style.setProperty('--cd-deg', `${Math.round(Math.min(1, info.cdRemaining / Math.max(0.2, info.cdMax)) * 360)}deg`);
      }
    }
  }

  for (let i = 0; i < 3; i++) {
    const cd = p.cooldowns[i];
    if (prevSkillCd[i] > 0.05 && cd <= 0.05) {
      pulseAnimClass(findHudButtonForAbility(`skill-${i}`), 'skill-ready-flash', 520);
    }
    prevSkillCd[i] = cd;
  }
  const uCdNow = p.ultCd || 0;
  if (prevUltCd > 0.05 && uCdNow <= 0.05) {
    pulseAnimClass(findHudButtonForAbility('ult'), 'skill-ready-flash', 540);
  }
  prevUltCd = uCdNow;
  const evChargesNow = p.evadeCharges ?? 2;
  if (evChargesNow > prevEvadeCharges) {
    pulseAnimClass(findHudButtonForAbility('evade'), 'skill-ready-flash', 420);
  }
  prevEvadeCharges = evChargesNow;

  // Boss health bar (+ white catch-up damage trail) & Target Elite/Foe Banner
  const boss = session.world.monsters.find(m => m.rank >= 3 && m.hp > 0);
  $('boss-bar').hidden = !boss;
  if (boss) {
    const bPct = `${Math.max(0, Math.min(100, (boss.hp / boss.maxHp) * 100))}%`;
    $('boss-name').textContent = boss.name.toUpperCase();
    $('boss-hp-fill').style.width = bPct;
    if ($('boss-hp-trail')) $('boss-hp-trail').style.width = bPct;
  }

  const targetFoe = !boss ? resolveActiveTargetMonster(session) : null;
  if ($('target-banner')) {
    $('target-banner').hidden = !targetFoe || $('modal').open;
    if (targetFoe) {
      $('target-banner').classList.toggle('elite-target', targetFoe.rank === 2);
      $('target-name').textContent = `${targetFoe.rank === 2 ? '★ ' : ''}${targetFoe.name.toUpperCase()}`;
      $('target-affixes').textContent = targetFoe.affixes?.length ? targetFoe.affixes.join(' · ').toUpperCase() : `LV.${session.world.floor} FOE`;
      const tPct = `${Math.max(0, Math.min(100, (targetFoe.hp / targetFoe.maxHp) * 100))}%`;
      $('target-hp-fill').style.width = tPct;
      $('target-hp-trail').style.width = tPct;
      const shPct = targetFoe.shield > 0 ? `${Math.min(100, (targetFoe.shield / Math.max(1, targetFoe.maxHp * 0.4)) * 100)}%` : '0%';
      $('target-shield-fill').style.width = shPct;
    }
  }

  // Live Tactical Buff, Streak, Finisher & Shrine Strip (with hover tooltips!)
  if ($('buff-strip')) {
    const pills = [];
    const t = session.time;
    if (t < (p.ultActiveUntil || 0)) {
      pills.push(`<span class="buff-pill" data-tip-kind="buff" data-tip-arg="awakened" style="border-color:#ffd86b;color:#fff0a8">✵ AWAKENED ${Math.ceil(p.ultActiveUntil - t)}s</span>`);
    }
    if (t < (p.oniFuryUntil || 0)) {
      pills.push(`<span class="buff-pill" data-tip-kind="buff" data-tip-arg="oni" style="border-color:#ff2e7e;color:#ff9ec0">👹 ONI FURY ${Math.ceil(p.oniFuryUntil - t)}s</span>`);
    }
    if (t < (p.hyperTriggerUntil || 0)) {
      pills.push(`<span class="buff-pill" data-tip-kind="buff" data-tip-arg="gatling" style="border-color:#ff8a2b;color:#ffd09b">⚡ HYPER-GATLING ${Math.ceil(p.hyperTriggerUntil - t)}s</span>`);
    }
    if (t < (p.soulTetherUntil || 0)) {
      pills.push(`<span class="buff-pill" data-tip-kind="buff" data-tip-arg="tether" style="border-color:#c475ff;color:#e8c4ff">⛓ SOUL-TETHER ${Math.ceil(p.soulTetherUntil - t)}s</span>`);
    }
    if (t < (p.guaranteedCritUntil || 0)) {
      pills.push(`<span class="buff-pill" data-tip-kind="buff" data-tip-arg="counter-crit" style="border-color:#ffd147;color:#ffe484">★ COUNTER CRIT ${(p.guaranteedCritUntil - t).toFixed(1)}s</span>`);
    }
    if ((p.comboWindow || 0) > 0 && p.comboStep === 1) {
      pills.push(`<span class="buff-pill" data-tip-kind="buff" data-tip-arg="finisher" style="border-color:${def.secondary};color:${def.secondary}">⚔ FINISHER READY</span>`);
    }
    if ((p.killStreak || 0) >= 2 && t < (p.streakUntil || 0)) {
      pills.push(`<span class="buff-pill" data-tip-kind="buff" data-tip-arg="streak" style="border-color:#ffb03b;color:#ffd88a">STREAK ×${p.killStreak}</span>`);
    }
    if (t < (p.shrineHasteUntil || 0)) {
      pills.push(`<span class="buff-pill" data-tip-kind="buff" data-tip-arg="overclock" style="border-color:#3bf0ff;color:#8af4ff">OVERCLOCK ${Math.ceil(p.shrineHasteUntil - t)}s</span>`);
    }
    if (t < (p.shrineConduitUntil || 0)) {
      pills.push(`<span class="buff-pill" data-tip-kind="buff" data-tip-arg="conduit" style="border-color:#c266ff;color:#e3b3ff">CONDUIT ${Math.ceil(p.shrineConduitUntil - t)}s</span>`);
    }
    if (t < p.overdriveUntil) {
      pills.push(`<span class="buff-pill" data-tip-kind="buff" data-tip-arg="overdrive" style="border-color:#ff2e7e;color:#ff8fb8">OVERDRIVE ${Math.ceil(p.overdriveUntil - t)}s</span>`);
    }
    if (t < p.radiantUntil) {
      pills.push(`<span class="buff-pill" data-tip-kind="buff" data-tip-arg="aegis" style="border-color:#4ef2ff;color:#9df7ff">AEGIS ${Math.ceil(p.radiantUntil - t)}s</span>`);
    }
    if (t < p.droneFrenzyUntil) {
      pills.push(`<span class="buff-pill" data-tip-kind="buff" data-tip-arg="overload" style="border-color:#3dff9e;color:#98ffcb">OVERLOAD ${Math.ceil(p.droneFrenzyUntil - t)}s</span>`);
    }
    if (t < (p.chillUntil || 0)) {
      pills.push(`<span class="buff-pill" data-tip-kind="buff" data-tip-arg="chilled" style="border-color:#38e8ff;color:#a8f7ff">❄ CHILLED ${(p.chillUntil - t).toFixed(1)}s</span>`);
    }
    if (hero.blessing > 0 && hero.blessingFloors > 0 && session.world.zone === 'dungeon') {
      pills.push(`<span class="buff-pill" data-tip-kind="buff" data-tip-arg="blessing" style="border-color:#3dff9e66;color:#9effca">${esc(BLESSINGS[hero.blessing].name.split(' ')[0].toUpperCase())} (${hero.blessingFloors}F)</span>`);
    }
    $('buff-strip').hidden = pills.length === 0 || $('modal').open;
    const nextBuffHtml = pills.slice(0, 5).join('');
    if (nextBuffHtml !== lastBuffHtml) {
      lastBuffHtml = nextBuffHtml;
      $('buff-strip').innerHTML = nextBuffHtml;
    }
  }

  // Low-HP screen-edge crimson warning vignette
  $('combat-vignette')?.classList.toggle('low-hp', !session.defeated && !$('modal').open && p.hp / s.maxHp < 0.30);

  // Context interaction prompt (dynamically reflects Keyboard [R], DualSense [✕], or Xbox [A])
  const useKey = glyphs.interact;
  const promptTarget = session.nearbyLoot
    ? `PICK UP ${itemName(session.nearbyLoot.item).toUpperCase()} [${useKey}]`
    : session.nearbyStation
      ? `${session.nearbyStation.label} [${useKey}]`
      : '';
  $('context-banner').hidden = !promptTarget || $('modal').open;
  if (promptTarget) $('btn-interact').textContent = promptTarget;
}

function captureModalFocusToken() {
  const cur = document.activeElement;
  if (!cur || !$('modal').contains(cur)) return null;
  if (cur.id) return { type: 'id', val: cur.id };
  for (const attr of ['modalTab', 'skillNode', 'barTarget', 'abilityPick', 'rebindKey', 'presetId', 'attr', 'attrBulk', 'satchelIdx', 'equip', 'sell', 'unequip', 'reforge', 'buyEquip', 'buy', 'armoryForge', 'blessing', 'warp']) {
    if (cur.dataset[attr] !== undefined) return { type: 'data', attr, val: cur.dataset[attr] };
  }
  return null;
}

function restoreModalFocusToken(token) {
  if (!token) return false;
  let target = null;
  if (token.type === 'id') {
    target = $(token.val);
  } else if (token.type === 'data') {
    const kebab = token.attr.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`);
    target = $('modal').querySelector(`[data-${kebab}="${CSS.escape(token.val)}"]:not([disabled])`);
    if (!target && (token.attr === 'equip' || token.attr === 'sell' || token.attr === 'buyEquip' || token.attr === 'buy' || token.attr === 'satchelIdx')) {
      target = $('modal').querySelector(`[data-${kebab}]:not([disabled])`);
    }
  }
  if (target && target.offsetParent !== null && !target.disabled) {
    target.classList.add('gamepad-focus');
    target.focus({ preventScroll: true });
    return true;
  }
  return false;
}

const TABBED_MODAL_KINDS = new Set(['inventory', 'skills', 'waypoints', 'armory', 'healer', 'controls', 'pause', 'help']);

function renderModalTabs(kind) {
  const nav = $('modal-tabs');
  if (!nav) return;
  if (!playing || !session || session.defeated || !TABBED_MODAL_KINDS.has(kind)) {
    nav.hidden = true;
    nav.innerHTML = '';
    return;
  }
  const hero = progress.heroes[session.classId];
  const st = ensureHeroSkillTree(hero);
  const inTown = session.world.zone === 'town';
  const tabs = [
    {
      id: 'inventory',
      icon: '⚔',
      label: 'Loadout',
      badge: hero.points > 0 ? String(hero.points) : '',
      badgeCls: '',
      kicker: `OPERATIVE SHEET · [${formatActionCombo(prefs.keybinds, 'inventory')}]`,
      title: 'Hero Stats, Paper-Doll & Satchel',
      body: 'Inspect all 12 combat ratings, allocate Attribute Points, manage your 6 equipped Cyber-Relics, and equip or salvage satchel loot.',
      accent: '#f2cb78',
      open: () => openInventory(),
    },
    {
      id: 'skills',
      icon: '✵',
      label: 'Constellation',
      badge: st.points > 0 ? String(st.points) : '',
      badgeCls: 'cyan',
      kicker: `ASTRAL CONSTELLATION · [${formatActionCombo(prefs.keybinds, 'skills')}]`,
      title: 'Skill Specialization & Awakening',
      body: 'Unlock Core Doctrines, swap Exclusive Skill Morphs freely at zero cost, activate Keystones, and attune your Awakening Ultimate.',
      accent: '#38e8ff',
      open: () => openSkillTree(),
    },
    {
      id: 'waypoints',
      icon: '✦',
      label: 'Waypoints',
      badge: '',
      badgeCls: '',
      kicker: `FAST TRAVEL · [${formatActionCombo(prefs.keybinds, 'waypoints')}]`,
      title: 'Astral Waypoint Matrix',
      body: 'Teleport directly to any attuned dungeon vault floor or open a Rift Portal back to Sanctum Plaza.',
      accent: '#b86bff',
      open: () => openWaypoints(),
    },
    ...(inTown ? [
      {
        id: 'armory',
        icon: '⚒',
        label: 'Armory',
        badge: '',
        badgeCls: '',
        kicker: 'SANCTUM TOWN WORKSHOP',
        title: "Kael's Chrome Armory & Forge",
        body: 'Browse level-scaled weapons & relics or temper your 6 equipped relics up to Rank +10 on the Chrome Anvil.',
        accent: '#ff9b38',
        open: () => openArmory(),
      },
      {
        id: 'healer',
        icon: '✚',
        label: 'Bio-Sanctum',
        badge: '',
        badgeCls: '',
        kicker: 'SANCTUM TOWN RELIQUARY',
        title: "Vesper's Bio-Sanctum",
        body: 'Rest free to restore 100% Life & Flux, restock Nano-Stims & Aether Cells, and attune 3-floor Cathedral Blessings.',
        accent: '#3dff9e',
        open: () => openHealer(),
      },
    ] : []),
    {
      id: 'controls',
      icon: '⌨',
      label: 'Controls',
      badge: '',
      badgeCls: '',
      kicker: `KEYBINDS & ABILITY SLOTS · [${formatActionCombo(prefs.keybinds, 'controls')}]`,
      title: 'Customize Keybindings & Action Bar',
      body: 'Re-assign any keyboard hotkey, choose a control preset, and substitute which skills or abilities sit in each HUD slot and on Right-Click.',
      accent: '#48e5ff',
      open: () => openControlsModal(),
    },
    {
      id: 'pause',
      icon: '⚙',
      label: 'Command',
      badge: '',
      badgeCls: '',
      kicker: 'SYSTEM & AUDIO · [ESC]',
      title: 'Sanctum Command & Settings',
      body: 'Adjust music & SFX volumes, DualSense/Xbox rumble, Reduced Motion, Auto-Stim, leaderboards, or operative selection.',
      accent: '#f2cb78',
      open: () => openPauseMenu(),
    },
    {
      id: 'help',
      icon: '?',
      label: 'Guide',
      badge: '',
      badgeCls: '',
      kicker: `FIELD MANUAL · [${formatActionCombo(prefs.keybinds, 'help')}]`,
      title: 'Controls & Combat Codex',
      body: 'Quick reference for Keyboard-Only, Mouse-Only, Hybrid WASD + Mouse, Controller play, and combat mechanics.',
      accent: '#38e8ff',
      open: () => openHelp(),
    },
  ];

  nav.hidden = false;
  nav.innerHTML = tabs.map(t => {
    const activeTab = t.id === kind;
    const badgeHTML = t.badge ? `<b class="tab-badge ${t.badgeCls}">${esc(t.badge)}</b>` : '';
    return `<button type="button" class="modal-tab${activeTab ? ' is-active' : ''}" data-modal-tab="${t.id}" aria-current="${activeTab ? 'page' : 'false'}" data-tip-kicker="${esc(t.kicker)}" data-tip-title="${esc(t.title)}" data-tip-body="${esc(t.body)}" data-tip-accent="${t.accent}"><span class="tab-ico" aria-hidden="true">${t.icon}</span><span>${esc(t.label)}</span>${badgeHTML}</button>`;
  }).join('');

  nav.querySelectorAll('[data-modal-tab]').forEach(btn => {
    btn.onclick = () => {
      const target = tabs.find(t => t.id === btn.dataset.modalTab);
      if (!target || target.id === kind) return;
      sound.play('ui-select');
      target.open();
    };
  });
}

function openModal(kicker, title, html, kind) {
  const wasClosed = !$('modal').open;
  const sameKindRefresh = !wasClosed && modalKind === kind;
  const focusToken = sameKindRefresh ? captureModalFocusToken() : null;
  if (wasClosed && kind !== 'defeat') sound.play('ui-open');
  mapExpanded = false;
  if (kind !== 'controls') rebindingTarget = null;
  clearInput();
  void persist();
  if (wasClosed) lastFocus = document.activeElement;
  modalKind = kind;
  $('modal').classList.toggle('skills-modal', kind === 'skills');
  $('modal').classList.toggle('wide-modal', kind === 'inventory' || kind === 'armory' || kind === 'healer' || kind === 'waypoints' || kind === 'controls' || kind === 'help');
  $('modal-kicker').textContent = kicker;
  $('modal-title').textContent = title;
  renderModalTabs(kind);
  $('modal-body').innerHTML = html;
  if (wasClosed) $('modal').showModal();
  tooltip.onModalToggle(true);
  if (!sameKindRefresh || !restoreModalFocusToken(focusToken)) {
    $('modal-close').focus();
  }
  tooltip.refresh();
  syncHUD();
}

function closeModal(restoreFocus = true) {
  const wasOpen = $('modal').open;
  rebindingTarget = null;
  tooltip.onModalToggle(false);
  if (wasOpen) $('modal').close();
  $('modal').classList.remove('skills-modal', 'wide-modal');
  if ($('modal-tabs')) {
    $('modal-tabs').hidden = true;
    $('modal-tabs').innerHTML = '';
  }
  modalKind = '';
  audioPreview = false;
  clearInput();
  if (restoreFocus) {
    (playing ? $('viewport') : lastFocus || $('btn-enter')).focus({ preventScroll: true });
  }
  syncHUD();
}

function enterGame() {
  if (identityLoading || resetting || privacyOpen()) return;
  const hero = progress.heroes[progress.activeClass];
  const wasSavedDungeon = hero.zone === 'dungeon' && hero.floor >= 1;
  session = createSession(progress);
  playing = true;
  paused = false;
  if (!runActive) {
    runActive = true;
    if (!wasSavedDungeon) analytics.start(progress.activeClass);
  }
  closeModal(false);
  void persist();
  renderClassSelector();
  syncHUD();
  $('viewport').focus({ preventScroll: true });
  announceZoneArrival();
  toast(session.world.zone === 'town' ? 'SANCTUM PLAZA · WALK EAST TO ENTER THE BREACH' : `RESUMED FLOOR ${session.world.floor}`);
}

function returnToClassSelect() {
  checkpoint();
  void persist();
  if (runActive) {
    analytics.end('quit', progress.records.renown);
    runActive = false;
  }
  playing = false;
  paused = false;
  session = null;
  closeModal(false);
  renderClassSelector();
  syncHUD();
  $('btn-enter').focus({ preventScroll: true });
}

function formatItemAffixPillsHTML(item) {
  const s = effectiveItemStats(item);
  const specs = [
    ['atk', 'ATK', ''],
    ['mag', 'MAG', ''],
    ['def', 'DEF', ''],
    ['hp', 'HP', ''],
    ['flux', 'FLUX', ''],
    ['crit', 'CRIT', '%'],
    ['haste', 'HASTE', '%'],
    ['leech', 'LEECH', '%'],
    ['cdr', 'CDR', '%'],
    ['speed', 'SPD', '%'],
    ['find', 'FIND', '%'],
  ];
  const pills = [];
  for (const [k, label, suf] of specs) {
    if (s[k]) pills.push(`<span class="item-affix-pill">+${s[k]}${suf} <em>${label}</em></span>`);
  }
  return pills.length ? `<div class="item-affix-grid">${pills.join('')}</div>` : '<div class="item-affix-grid"><span class="item-affix-pill">Standard Spec</span></div>';
}

function formatStatDeltasHTML(item, currentEquipped) {
  if (currentEquipped === item) return '';
  const cand = effectiveItemStats(item);
  const cur = currentEquipped ? effectiveItemStats(currentEquipped) : {};
  const specs = [
    ['atk', 'ATK', ''],
    ['mag', 'MAG', ''],
    ['def', 'DEF', ''],
    ['hp', 'HP', ''],
    ['flux', 'FLUX', ''],
    ['crit', 'CRIT', '%'],
    ['haste', 'HASTE', '%'],
    ['leech', 'LEECH', '%'],
    ['cdr', 'CDR', '%'],
    ['speed', 'SPD', '%'],
    ['find', 'FIND', '%'],
  ];
  const chips = [];
  for (const [k, label, suffix] of specs) {
    const d = (cand[k] || 0) - (cur[k] || 0);
    if (d !== 0) {
      chips.push(`<span class="stat-delta-chip ${d > 0 ? 'pos' : 'neg'}">${d > 0 ? '+' : ''}${d}${suffix} ${label}</span>`);
    }
  }
  return chips.length ? `<div class="stat-delta-row">${chips.join('')}</div>` : '';
}

function itemCardHTML(item, currentEquipped, actionButtonsHTML, tipKind = '', tipArg = '') {
  const rInfo = RARITIES[item.rarity];
  const pwr = itemPower(item, progress.activeClass);
  const eqPwr = currentEquipped ? itemPower(currentEquipped, progress.activeClass) : 0;
  const diff = pwr - eqPwr;
  const isEquipped = currentEquipped === item;
  const diffTag = isEquipped
    ? `<span class="eyebrow">EQUIPPED · PWR ${pwr}</span>`
    : `${diff > 0 ? '<span class="upgrade-pill">▲ UPGRADE</span> ' : ''}<span class="${diff >= 0 ? 'delta-pos' : 'delta-neg'}">PWR ${pwr} (${diff >= 0 ? '+' : ''}${diff})</span>`;
  const forgePips = item.upgrade > 0
    ? `<span class="forge-pips" aria-label="Tempered +${item.upgrade}">${Array.from({ length: Math.min(10, item.upgrade) }, () => '<i></i>').join('')}</span>`
    : '';
  const leg = item.legendary > 0 && LEGENDARY_POWERS[item.legendary]
    ? `<div class="item-aspect-box"><strong>★ ${esc(LEGENDARY_POWERS[item.legendary].name)}</strong><span>${esc(LEGENDARY_POWERS[item.legendary].desc)}</span></div>`
    : '';
  const tipAttrs = tipKind ? ` data-tip-kind="${esc(tipKind)}" data-tip-arg="${esc(String(tipArg))}"` : '';
  return `<div class="item-card" data-rarity="${item.rarity}" style="--rarity-col:${rInfo.color}"${tipAttrs}>
    <div class="item-card-top">
      ${artIconHTML(itemSpriteCell(item), 'item-card-icon', rInfo.color)}
      <div class="item-card-heading">
        <div class="item-card-meta-row">
          <span class="item-rarity-tag" style="color:${rInfo.color}">${esc(rInfo.name)} ${esc(item.slot)} · iLvl ${item.ilvl}</span>
          <span>${diffTag}</span>
        </div>
        <strong style="color:${rInfo.color}">${esc(itemName(item))}${forgePips}</strong>
      </div>
    </div>
    ${formatItemAffixPillsHTML(item)}
    ${formatStatDeltasHTML(item, currentEquipped)}
    ${leg}
    <div class="item-actions">${actionButtonsHTML}</div>
  </div>`;
}

function openInventory() {
  if (!playing || !session || identityLoading || resetting) return;
  paused = true;
  const prevScroll = modalKind === 'inventory' ? $('modal-body').scrollTop : 0;
  const hero = progress.heroes[session.classId];
  const def = CLASS_DEFS[session.classId];
  const st = ensureHeroSkillTree(hero);
  const s = session.stats;
  const inTown = session.world.zone === 'town';
  const nextXp = xpForNextLevel(hero.level);
  const xpPct = Math.min(100, Math.round((hero.xp / Math.max(1, nextXp)) * 100));
  const totalPower = SLOTS.reduce((acc, sl) => acc + (hero.equipped[sl] ? itemPower(hero.equipped[sl], session.classId) : 0), 0);
  const equippedCount = SLOTS.filter(sl => Boolean(hero.equipped[sl])).length;

  const statTiles = [
    ['atk', 'Attack', s.atk, '#ff6b7c'],
    ['mag', 'Spell Pwr', s.mag, '#38e8ff'],
    ['def', 'Defense', s.def, '#f0c35a'],
    ['hp', 'Max Life', s.maxHp, '#ff3868'],
    ['flux', 'Max Flux', s.maxFlux, '#38b6ff'],
    ['crit', 'Crit Rate', `${s.crit}%`, '#ffd166'],
    ['haste', 'Haste', `${s.haste}%`, '#4ef2ff'],
    ['leech', 'Leech', `${s.leech}%`, '#ff5c93'],
    ['cdr', 'CDR', `${s.cdr}%`, '#8af4ff'],
    ['speed', 'Velocity', `${s.speed}%`, '#3dff9e'],
    ['find', 'Loot Find', `+${s.find}%`, '#ffd147'],
    ['creds', 'Creds', `${fmt(hero.creds)} ¤`, '#f0c35a'],
  ].map(([k, lbl, val, col]) => `
    <div class="stat-tile" data-tip-kind="stat" data-tip-arg="${k}" style="--st-col:${col}">
      <span>${lbl}</span>
      <strong>${val}</strong>
    </div>
  `).join('');

  const attrDefs = [
    ['vit', 'VIT', 'Vitality', 'HP · DEF', '#ff4d6d'],
    ['syn', 'SYN', 'Synapse', 'MAG · ATK · FX', '#38e8ff'],
    ['ref', 'REF', 'Reflex', 'ATK · CRIT · HASTE', '#ffd166'],
    ['aeg', 'AEG', 'Aegis', 'DEF · CDR · FIND', '#3dff9e'],
  ];

  const attrCardsHTML = attrDefs.map(([k, code, full, sub, col]) => `
    <div class="attr-card" style="--attr-col:${col}" data-tip-kind="attr" data-tip-arg="${k}:1">
      <div class="attr-card-info">
        <span class="attr-code">${code} · ${full}</span>
        <strong>${hero.attrs[k]}</strong>
        <small>${sub}</small>
      </div>
      <div class="attr-card-btns">
        <button type="button" data-attr="${k}" data-tip-kind="attr" data-tip-arg="${k}:1" ${hero.points < 1 ? 'disabled' : ''}>+1</button>
        ${hero.points >= 5 ? `<button type="button" data-attr-bulk="${k}" data-tip-kind="attr" data-tip-arg="${k}:5">+5</button>` : ''}
      </div>
    </div>
  `).join('');

  const renderDollSocket = slot => {
    const item = hero.equipped[slot];
    if (!item) {
      return `<div class="doll-socket is-empty" data-tip-kind="equip-slot" data-tip-arg="${slot}">
        <span class="doll-slot-ico" aria-hidden="true">${SLOT_EMBLEMS[slot] || ''}</span>
        <div class="doll-slot-copy">
          <span class="eyebrow">${esc(slot)}</span>
          <strong class="doll-empty-lbl">Empty Socket</strong>
          <small>Hover to view slot rolls</small>
        </div>
      </div>`;
    }
    const rInfo = RARITIES[item.rarity];
    const pwr = itemPower(item, session.classId);
    const rCost = reforgeCost(item);
    const forgeTag = item.upgrade > 0 ? `<em class="doll-forge-tag">+${item.upgrade}</em>` : '';
    return `<div class="doll-socket is-filled item-card" data-rarity="${item.rarity}" style="--rarity-col:${rInfo.color}" data-tip-kind="equip-slot" data-tip-arg="${slot}">
      <div class="doll-socket-head">
        <div class="doll-icon-wrap">
          ${artIconHTML(itemSpriteCell(item), 'doll-item-icon', rInfo.color)}
          ${forgeTag}
        </div>
        <div class="doll-slot-copy">
          <div class="doll-meta-line">
            <span class="doll-slot-tag" style="color:${rInfo.color}">${esc(slot)} · iL${item.ilvl}</span>
            <span class="doll-pwr-badge">PWR ${pwr}</span>
          </div>
          <strong style="color:${rInfo.color}">${esc(itemName(item))}</strong>
          <small class="doll-mini-stats">${esc(
            Object.entries(effectiveItemStats(item))
              .filter(([, v]) => v > 0)
              .slice(0, 3)
              .map(([k, v]) => `+${v}${['crit', 'haste', 'leech', 'cdr', 'speed', 'find'].includes(k) ? '%' : ''} ${k.toUpperCase()}`)
              .join(' · ')
          )}</small>
        </div>
      </div>
      <div class="doll-socket-actions">
        <button type="button" data-unequip="${slot}" data-tip-kicker="UNEQUIP RELIC" data-tip-title="Move to Loot Satchel" data-tip-body="${hero.bag.length >= 16 ? 'Your 16-slot Satchel is full — salvage or sell an item first.' : 'Unequip this relic into your Loot Satchel (or Right-Click the socket).'}" ${hero.bag.length >= 16 ? 'disabled' : ''}>Unequip</button>
        ${inTown && rCost !== null ? `<button type="button" data-reforge="${slot}" data-tip-kind="forge-item" data-tip-arg="${slot}" ${hero.creds < rCost ? 'disabled' : ''}>Forge +1 (${rCost} ¤)</button>` : ''}
      </div>
    </div>`;
  };

  const leftSlotsHTML = ['helm', 'weapon', 'boots'].map(renderDollSocket).join('');
  const rightSlotsHTML = ['implant', 'armor', 'relic'].map(renderDollSocket).join('');

  const doctrineChipsHTML = [0, 1, 2].map(i => {
    const sp = effectiveSkillSpec(hero, session.classId, i);
    const liveKey = getAbilityBoundCombo(prefs, session.classId, `skill-${i}`);
    return `<span class="doc-mini-pill" style="--pill-col:${sp.color}" data-tip-kind="skill-spire" data-tip-arg="${i}"><b>[${esc(liveKey)}]</b> ${esc(sp.shortHud || sp.name)}${sp.coreRank > 0 ? ` <em>R${sp.coreRank}</em>` : ''}</span>`;
  }).join('');
  const ultSpec = effectiveUltimateSpec(hero, session.classId);
  const ultChipHTML = `<span class="doc-mini-pill ult-pill ${ultSpec.unlocked ? 'unlocked' : ''}" data-tip-kind="skill-spire" data-tip-arg="ult"><b>[${esc(getAbilityBoundCombo(prefs, session.classId, 'ult'))}]</b> ${esc(ultSpec.unlocked ? ultSpec.shortHud : 'Awakening Locked')}</span>`;

  const satchelMatrixHTML = Array.from({ length: 16 }, (_, idx) => {
    const it = hero.bag[idx];
    if (!it) {
      return `<div class="satchel-cell is-empty" data-tip-kind="bag-item" data-tip-arg="${idx}" aria-label="Empty satchel slot ${idx + 1}">
        <span>${idx + 1}</span>
      </div>`;
    }
    const rInfo = RARITIES[it.rarity];
    const eq = hero.equipped[it.slot];
    const isUpg = itemPower(it, session.classId) > (eq ? itemPower(eq, session.classId) : 0);
    return `<button type="button" class="satchel-cell is-filled${isUpg ? ' is-upgrade' : ''}" data-satchel-idx="${idx}" data-rarity="${it.rarity}" style="--rarity-col:${rInfo.color}" data-tip-kind="bag-item" data-tip-arg="${idx}" aria-label="Equip ${esc(itemName(it))}">
      ${artIconHTML(itemSpriteCell(it), 'satchel-icon', rInfo.color)}
      ${isUpg ? '<b class="satchel-upg" aria-hidden="true">▲</b>' : ''}
      ${it.upgrade > 0 ? `<em class="satchel-plus">+${it.upgrade}</em>` : ''}
      <small class="satchel-slot-tag">${esc(it.slot.slice(0, 3))}</small>
    </button>`;
  }).join('');

  const bagCardsHTML = hero.bag.length
    ? `<div class="item-list" style="margin-top:10px">${hero.bag.map((item, idx) => itemCardHTML(
      item,
      hero.equipped[item.slot],
      `<button type="button" data-equip="${idx}">Equip</button>
       <button type="button" data-sell="${idx}">Salvage (+${itemSellValue(item)} ¤)</button>`,
      'bag-item',
      idx
    )).join('')}</div>`
    : `<p class="empty-satchel-note">Your 16-slot satchel has open capacity — slay dungeon elites, crack Vault Chests, or browse Kael’s Chrome Armory.</p>`;

  const hasUpgrades = hero.bag.some(it => {
    const eq = hero.equipped[it.slot];
    return itemPower(it, session.classId) > (eq ? itemPower(eq, session.classId) : 0);
  });
  const lowCount = hero.bag.filter(i => i.rarity <= 1).length;

  openModal(
    'OPERATIVE LOADOUT & RELIQUARY',
    `${def.name} · Character Sheet & Satchel (${hero.bag.length}/16)`,
    `<div class="inv-showcase-grid">
       <div class="inv-hero-col">
         <div class="card-box hero-summary-card">
           <div class="hero-sheet-head">
             ${artIconHTML(CLASS_PORTRAIT_CELL[session.classId], 'hero-sheet-portrait', def.color)}
             <div class="hero-head-copy">
               <div class="hero-head-top">
                 <h3 style="margin:0;color:#fff5e4">${esc(def.name)} · <span style="color:${def.color}">Lv.${hero.level}</span></h3>
                 <span class="power-seal" data-tip-kind="stat" data-tip-arg="power">⚔ PWR ${fmt(totalPower)}</span>
               </div>
               <small class="hero-subtitle-line">${esc(def.title)} · Deepest Vault F${hero.deepest}</small>
               <div class="hero-xp-meter" data-tip-kind="vital" data-tip-arg="xp">
                 <div class="hero-xp-track"><i style="width:${xpPct}%"></i></div>
                 <span>${fmt(hero.xp)} / ${fmt(nextXp)} XP (${xpPct}%)</span>
               </div>
             </div>
           </div>
           <div class="stat-ledger-grid">${statTiles}</div>
         </div>

         <div class="card-box attr-console-wrap">
           <div class="section-bar-head">
             <h3>Core Attributes</h3>
             <span class="pts-pill ${hero.points > 0 ? 'has-pts' : ''}" data-tip-kicker="ATTRIBUTE POINTS" data-tip-title="${hero.points} Unspent Attribute Points" data-tip-body="Gain +3 Attribute Points every time you level up. Hover any attribute card to inspect exact stat scaling." data-tip-accent="#f0c35a">${hero.points} UNSPENT PTS</span>
           </div>
           <div class="attr-console-grid">${attrCardsHTML}</div>
         </div>
       </div>

       <div class="inv-doll-col">
         <div class="card-box paperdoll-card">
           <div class="section-bar-head">
             <h3>Cyber-Arcane Reliquary Rig</h3>
             <span class="pts-pill" data-tip-kicker="EQUIPMENT LOADOUT" data-tip-title="${equippedCount} / 6 Relic Sockets Bound" data-tip-body="Hover any socket to inspect full affixes, Legendary Aspects, and Temper ranks. Right-click an equipped relic to unequip." data-tip-accent="#38e8ff">${equippedCount}/6 BOUND</span>
           </div>
           <div class="paperdoll-arena">
             <div class="paperdoll-col">${leftSlotsHTML}</div>
             <div class="paperdoll-figure" style="--rig-col:${def.color}" data-tip-kicker="INNATE CLASS PASSIVE" data-tip-title="${esc(def.passiveName)}" data-tip-body="${esc(def.passiveDesc)}" data-tip-accent="${def.color}">
               <div class="rig-svg-stage">${heroRigSilhouetteSVG(session.classId, def.color, def.secondary, hero.equipped)}</div>
               <span class="rig-passive-chip">✦ ${esc(def.passiveName)}</span>
             </div>
             <div class="paperdoll-col">${rightSlotsHTML}</div>
           </div>
           <div class="inv-doctrine-strip">
             <div class="doc-pill-row">${doctrineChipsHTML}${ultChipHTML}</div>
             <div class="row-actions" style="margin-top:7px">
               <button type="button" id="inv-open-skills" class="primary" data-tip-kicker="ASTRAL CONSTELLATION · [K]" data-tip-title="Open Skill Specialization Tree" data-tip-body="Invest Mastery Points, swap Exclusive Skill Morphs freely, and unlock your Awakening Ultimate." data-tip-accent="#38e8ff">✵ SKILL CONSTELLATION (${st.points} PTS)</button>
               ${inTown ? '<button type="button" id="inv-switch-class" data-tip-kicker="SANCTUM ROSTER" data-tip-title="Switch Operative Class" data-tip-body="Return to the 3D Reliquary Stage to select another operative. Your current hero’s progress is saved." data-tip-accent="#f2cb78">SWITCH CLASS</button>' : ''}
             </div>
           </div>
         </div>
       </div>
     </div>

     <div class="card-box satchel-section">
       <div class="section-bar-head">
         <div>
           <h3 style="margin:0">Loot Satchel Matrix (${hero.bag.length}/16)</h3>
           <small style="color:var(--muted);font-size:11px">Hover any socket or card to compare against equipped gear · Click a matrix icon or Right-Click a card to quick-equip</small>
         </div>
         <div style="display:flex;gap:6px;flex-wrap:wrap">
           <button type="button" id="inv-equip-upgrades" data-tip-kicker="AUTO-LOADOUT" data-tip-title="Equip All Higher-Power Relics" data-tip-body="Automatically equips every item in your satchel that has higher Combat Power (PWR) than your currently equipped slot." data-tip-accent="#3dff9e" ${hasUpgrades ? '' : 'disabled'}>▲ Equip All Upgrades</button>
           <button type="button" id="inv-salvage-low" data-tip-kicker="BULK SALVAGE" data-tip-title="Salvage Common &amp; Augmented Gear" data-tip-body="Breaks down all Rarity 0–1 (Common &amp; Augmented) items in your satchel into Sanctum Creds while keeping Rare, Epic, Legendary, and Mythic loot safe." data-tip-accent="#f0c35a" ${lowCount > 0 ? '' : 'disabled'}>Salvage Common/Augmented${lowCount > 0 ? ` (${lowCount})` : ''}</button>
         </div>
       </div>
       <div class="satchel-matrix">${satchelMatrixHTML}</div>
       ${bagCardsHTML}
     </div>

     <div class="row-actions"><button type="button" id="inv-resume" class="primary" data-tip-kicker="RESUME PLAY · [I / ESC]" data-tip-title="Return to Sanctum" data-tip-body="Close your character sheet and resume active combat.">BACK TO SANCTUM →</button></div>`,
    'inventory'
  );
  $('modal-body').scrollTop = prevScroll;

  $('modal-body').querySelectorAll('[data-attr]').forEach(b => {
    b.onclick = () => {
      if (allocateAttribute(session, b.dataset.attr, 1)) {
        sound.play('buy');
        void persist();
        openInventory();
      }
    };
  });
  $('modal-body').querySelectorAll('[data-attr-bulk]').forEach(b => {
    b.onclick = () => {
      if (allocateAttribute(session, b.dataset.attrBulk, 5)) {
        sound.play('buy');
        void persist();
        openInventory();
      }
    };
  });
  $('inv-equip-upgrades').onclick = () => {
    const equippedCountNow = equipAllUpgrades(session);
    if (equippedCountNow > 0) {
      sound.play('rare-drop');
      analytics.track('sanctum_action', { action: 'equip', mode: progress.activeClass, depth: session.world.floor });
      toast(`EQUIPPED ${equippedCountNow} UPGRADE${equippedCountNow > 1 ? 'S' : ''}`);
      checkpoint();
      void persist();
      openInventory();
    }
  };
  const triggerEquipBagIdx = idx => {
    if (equipBagItem(session, idx)) {
      sound.play('item-pickup');
      analytics.track('sanctum_action', { action: 'equip', mode: progress.activeClass, depth: session.world.floor });
      checkpoint();
      void persist();
      openInventory();
    }
  };
  $('modal-body').querySelectorAll('[data-satchel-idx]').forEach(cell => {
    const idx = Number(cell.dataset.satchelIdx);
    cell.onclick = () => triggerEquipBagIdx(idx);
    cell.addEventListener('contextmenu', e => {
      e.preventDefault();
      triggerEquipBagIdx(idx);
    });
  });
  $('modal-body').querySelectorAll('[data-equip]').forEach(b => {
    const idx = Number(b.dataset.equip);
    const doEquip = () => triggerEquipBagIdx(idx);
    b.onclick = doEquip;
    b.closest('.item-card')?.addEventListener('contextmenu', e => {
      e.preventDefault();
      doEquip();
    });
  });
  $('modal-body').querySelectorAll('[data-unequip]').forEach(b => {
    const doUnequip = () => {
      if (unequipSlot(session, b.dataset.unequip)) {
        sound.play('item-pickup');
        void persist();
        openInventory();
      }
    };
    b.onclick = doUnequip;
    b.closest('.doll-socket')?.addEventListener('contextmenu', e => {
      e.preventDefault();
      if (!b.disabled) doUnequip();
    });
  });
  $('modal-body').querySelectorAll('[data-reforge]').forEach(b => {
    b.onclick = () => {
      if (reforgeEquipped(session, b.dataset.reforge)) {
        sound.play('rare-drop');
        checkpoint();
        void persist();
        openInventory();
      }
    };
  });
  $('modal-body').querySelectorAll('[data-sell]').forEach(b => {
    b.onclick = () => {
      const gained = sellBagItem(session, Number(b.dataset.sell));
      if (gained > 0) {
        sound.play('coin');
        analytics.track('sanctum_action', { action: 'sell', mode: progress.activeClass, depth: session.world.floor });
        void persist();
        openInventory();
      }
    };
  });
  $('inv-salvage-low').onclick = () => {
    const res = sellAllLowRarity(session, 1);
    if (res.count > 0) {
      sound.play('coin');
      analytics.track('sanctum_action', { action: 'sell', mode: progress.activeClass, depth: session.world.floor });
      toast(`SALVAGED ${res.count} ITEMS · +${res.earned} ¤`);
      void persist();
      openInventory();
    }
  };
  if ($('inv-open-skills')) $('inv-open-skills').onclick = () => openSkillTree();
  if ($('inv-switch-class')) $('inv-switch-class').onclick = returnToClassSelect;
  $('inv-resume').onclick = () => { paused = false; closeModal(); };
}

let selectedSkillNode = '';

function openSkillTree(focusNodeId = null) {
  if (!playing || !session || identityLoading || resetting) return;
  paused = true;
  const prevScroll = modalKind === 'skills' ? $('modal-body').scrollTop : 0;
  const classId = session.classId;
  const hero = progress.heroes[classId];
  const st = ensureHeroSkillTree(hero);
  const def = CLASS_DEFS[classId];
  const tree = SKILL_TREES[classId] || SKILL_TREES.technomancer;
  const allNodes = allNodesForClass(classId);
  const spent = totalSkillPointsSpent(st);
  const cdrFactor = 1 - Math.min(0.55, (session.stats.cdr || 0) / 100);

  if (focusNodeId && findSkillNode(classId, focusNodeId)) {
    selectedSkillNode = focusNodeId;
  } else if (!selectedSkillNode || !findSkillNode(classId, selectedSkillNode)) {
    const firstAvail = allNodes.find(n => getNodeStatus(hero, classId, n.id)?.canUpgrade);
    selectedSkillNode = (firstAvail || tree.doctrines[0].core).id;
  }

  const renderNode = (node, extraCls = '') => {
    const ns = getNodeStatus(hero, classId, node.id);
    const isBranch = node.kind === 'morph' || node.kind === 'ultAsc';
    const rankTag = isBranch
      ? (ns.rank > 0 ? 'ACTIVE' : ns.canSwitchMorph ? '⇄ SWAP' : node.kind === 'ultAsc' ? 'ASCEND' : 'MORPH')
      : `${ns.rank}/${ns.maxRank}`;
    const pipsHTML = !isBranch && ns.maxRank > 1
      ? `<span class="c-node-pips" aria-hidden="true">${Array.from({ length: ns.maxRank }, (_, p) => `<i class="${p < ns.rank ? 'lit' : ''}"></i>`).join('')}</span>`
      : '';
    const cls = [
      'c-node',
      `kind-${node.kind}`,
      extraCls,
      ns.rank > 0 ? 'is-unlocked' : '',
      ns.canUpgrade ? 'can-upgrade' : '',
      ns.canSwitchMorph ? 'can-swap' : '',
      !ns.prereqMet ? 'is-locked' : '',
      node.id === selectedSkillNode ? 'is-selected' : '',
    ].filter(Boolean).join(' ');
    return `<div class="c-node-wrap">
      <button type="button" class="${cls}" data-skill-node="${node.id}" data-tip-kind="skill-node" data-tip-arg="${node.id}" style="--node-col:${node.color}" aria-label="${esc(node.name)} (${rankTag})" aria-pressed="${node.id === selectedSkillNode}">
        <span class="c-node-halo" aria-hidden="true"></span>
        <span class="c-node-art">${skillEmblemSVG(node.icon, node.color, def.secondary)}</span>
        ${pipsHTML}
        <span class="c-node-rank">${rankTag}</span>
      </button>
      <span class="c-node-cap">${esc(node.shortHud || node.name)}</span>
    </div>`;
  };

  const slotBadges = [0, 1, 2].map(i => `SKILL ${i + 1} · ${getAbilityBoundCombo(prefs, classId, `skill-${i}`)}`);
  const doctrinesHTML = tree.doctrines.map((doc, i) => {
    const coreRk = st[`s${i}Core`] || 0;
    const br = st[`s${i}Branch`] || 0;
    const ky = st[`s${i}Key`] || 0;
    const liveSp = effectiveSkillSpec(hero, classId, i);
    const effCd = Math.max(0.8, liveSp.cd * cdrFactor).toFixed(1);
    const mAvail = coreRk >= 1 && br === 0 && st.points > 0;
    const kAvail = br > 0 && ky === 0 && st.points > 0;
    return `<section class="doctrine-spire" style="--doc-col:${doc.color}">
      <div class="spire-head" data-tip-kind="skill-spire" data-tip-arg="${i}">
        <div class="spire-head-tags">
          <span class="spire-slot-tag">${slotBadges[i]}</span>
          <span class="spire-cost-tag">${liveSp.cost} FX · ${effCd}s</span>
        </div>
        <h3>${esc(doc.title)}</h3>
        <small>${esc(liveSp.morph > 0 ? liveSp.name : doc.subtitle)}</small>
      </div>
      <div class="spire-graph">
        <svg class="spire-links" viewBox="0 0 200 220" preserveAspectRatio="none" aria-hidden="true">
          <path class="spire-line-bg" d="M 100 34 C 100 68, 48 74, 48 110"/>
          <path class="spire-line-bg" d="M 100 34 C 100 68, 152 74, 152 110"/>
          <path class="spire-line-bg" d="M 48 110 C 48 152, 100 156, 100 192"/>
          <path class="spire-line-bg" d="M 152 110 C 152 152, 100 156, 100 192"/>
          <path class="spire-line ${br === 1 ? 'lit' : mAvail ? 'avail' : ''}" d="M 100 34 C 100 68, 48 74, 48 110"/>
          <path class="spire-line ${br === 2 ? 'lit' : mAvail ? 'avail' : ''}" d="M 100 34 C 100 68, 152 74, 152 110"/>
          <path class="spire-line ${br === 1 && ky > 0 ? 'lit' : br === 1 && kAvail ? 'avail' : ''}" d="M 48 110 C 48 152, 100 156, 100 192"/>
          <path class="spire-line ${br === 2 && ky > 0 ? 'lit' : br === 2 && kAvail ? 'avail' : ''}" d="M 152 110 C 152 152, 100 156, 100 192"/>
          <circle class="spire-joint ${coreRk > 0 ? 'lit' : ''}" cx="100" cy="34" r="3.5"/>
          <circle class="spire-joint ${br === 1 ? 'lit' : ''}" cx="48" cy="110" r="3"/>
          <circle class="spire-joint ${br === 2 ? 'lit' : ''}" cx="152" cy="110" r="3"/>
          <circle class="spire-joint ${ky > 0 ? 'lit' : ''}" cx="100" cy="192" r="3.5"/>
        </svg>
        <div class="spire-tier tier-core">${renderNode(doc.core)}</div>
        <div class="spire-tier tier-morph">
          ${renderNode(doc.morphA)}
          <span class="morph-or" data-tip-kicker="EXCLUSIVE MORPH CHOICE" data-tip-title="Zero-Cost Morph Swapping" data-tip-body="Once you invest 1 Mastery Point into either Morph A or Morph B, you can freely toggle between both Morphs anytime at 0 cost!">⇄ MORPH</span>
          ${renderNode(doc.morphB)}
        </div>
        <div class="spire-tier tier-key">${renderNode(doc.keystone, 'node-key')}</div>
      </div>
    </section>`;
  }).join('');

  const ult = tree.ultimate;
  const liveUlt = effectiveUltimateSpec(hero, classId);
  const ultEffCd = Math.max(4.5, liveUlt.cd * cdrFactor).toFixed(1);
  const uAscAvail = st.ultCore >= 1 && st.ultBranch === 0 && st.points > 0;
  const ultSpireHTML = `<section class="doctrine-spire ult-spire" style="--doc-col:#ffd86b">
    <div class="spire-head" data-tip-kind="skill-spire" data-tip-arg="ult">
      <div class="spire-head-tags">
        <span class="spire-slot-tag" style="color:#ffe285">AWAKENING · ${esc(getAbilityBoundCombo(prefs, classId, 'ult'))}</span>
        <span class="spire-cost-tag">${liveUlt.cost} FX · ${ultEffCd}s</span>
      </div>
      <h3>${esc(ult.title)}</h3>
      <small>${esc(liveUlt.unlocked ? liveUlt.name : 'Apex Transformation & Ascensions')}</small>
    </div>
    <div class="spire-graph">
      <svg class="spire-links" viewBox="0 0 200 220" preserveAspectRatio="none" aria-hidden="true">
        <path class="spire-line-bg" d="M 100 56 C 100 105, 48 112, 48 164"/>
        <path class="spire-line-bg" d="M 100 56 C 100 105, 152 112, 152 164"/>
        <path class="spire-line ${st.ultBranch === 1 ? 'lit' : uAscAvail ? 'avail' : ''}" d="M 100 56 C 100 105, 48 112, 48 164"/>
        <path class="spire-line ${st.ultBranch === 2 ? 'lit' : uAscAvail ? 'avail' : ''}" d="M 100 56 C 100 105, 152 112, 152 164"/>
        <circle class="spire-joint ${st.ultCore > 0 ? 'lit' : ''}" cx="100" cy="56" r="4"/>
        <circle class="spire-joint ${st.ultBranch === 1 ? 'lit' : ''}" cx="48" cy="164" r="3.2"/>
        <circle class="spire-joint ${st.ultBranch === 2 ? 'lit' : ''}" cx="152" cy="164" r="3.2"/>
      </svg>
      <div class="spire-tier tier-core">${renderNode(ult.core, 'node-ult')}</div>
      <div class="spire-tier tier-morph">
        ${renderNode(ult.ascA)}
        <span class="morph-or" data-tip-kicker="APEX ASCENSION CHOICE" data-tip-title="Zero-Cost Ascension Swapping" data-tip-body="Unlocking either Ultimate Ascension lets you swap between Ascension A and B anytime for free!" data-tip-accent="#ffd86b">⇄ ASCEND</span>
        ${renderNode(ult.ascB)}
      </div>
    </div>
  </section>`;

  const selStatus = getNodeStatus(hero, classId, selectedSkillNode) || getNodeStatus(hero, classId, 's0_core');
  const selNode = selStatus.node;
  const isBranch = selNode.kind === 'morph' || selNode.kind === 'ultAsc';
  const kindLabels = {
    core: `CORE DOCTRINE · RANK ${selStatus.rank}/${selStatus.maxRank}`,
    morph: `EXCLUSIVE SKILL MORPH · ${selStatus.rank > 0 ? 'ACTIVE' : 'FREE SWAP'}`,
    keystone: `KEYSTONE PASSIVE · RANK ${selStatus.rank}/${selStatus.maxRank}`,
    ultCore: `AWAKENING ULTIMATE · RANK ${selStatus.rank}/${selStatus.maxRank}`,
    ultAsc: `ULTIMATE ASCENSION · ${selStatus.rank > 0 ? 'ACTIVE' : 'FREE SWAP'}`,
  };
  let actionLabel = 'LOCKED';
  let actionEnabled = false;
  if (selStatus.canUpgrade) {
    actionLabel = selStatus.rank === 0 ? 'UNLOCK NODE (1 PT)' : 'UPGRADE RANK (1 PT)';
    actionEnabled = true;
  } else if (selStatus.canSwitchMorph) {
    actionLabel = 'SWITCH MORPH (FREE)';
    actionEnabled = true;
  } else if (selStatus.rank >= selStatus.maxRank && !selStatus.siblingActive) {
    actionLabel = isBranch ? 'ACTIVE SPECIALIZATION' : 'MAX RANK MASTERED';
  } else if (selStatus.prereqMet && st.points < 1) {
    actionLabel = 'NEED 1 MASTERY PT';
  }

  const isUltLane = selNode.lane === 3 || selNode.lane === 'ult';
  const selLaneRmbTarget = isUltLane ? 3 : Number(selNode.lane);
  const selAbilityId = isUltLane ? 'ult' : `skill-${selLaneRmbTarget}`;
  const canBindRmb = inputDevice === 'kbm' && (selLaneRmbTarget < 3 || st.ultCore >= 1);
  const isAlreadyRmb = canBindRmb && effectiveRmbAbility() === selAbilityId;
  const selLiveSpec = isUltLane ? liveUlt : effectiveSkillSpec(hero, classId, selLaneRmbTarget);
  const selLiveCd = isUltLane ? ultEffCd : Math.max(0.8, selLiveSpec.cd * cdrFactor).toFixed(1);
  const curBarLoadout = getClassBarLoadout(prefs, classId);
  const curAssignedSlot = findBarSlotForAbility(curBarLoadout, selAbilityId);
  const quickAssignSlotsHTML = inputDevice === 'kbm' && (!isUltLane || st.ultCore >= 1)
    ? `<div class="insp-slot-strip" role="group" aria-label="Assign skill to HUD hotkey slot">
         <span class="insp-slot-lbl">HOTKEY SLOT:</span>
         ${[1, 2, 3, 4, 5].map(sIdx => {
           const kShort = formatKeyCode(prefs.keybinds[`slot${sIdx}`]?.[0] || '') || `S${sIdx + 1}`;
           const isCur = curAssignedSlot === sIdx;
           return `<button type="button" class="slot-assign-pill${isCur ? ' is-active' : ''}" data-assign-spire-slot="${sIdx}" data-tip-kicker="SUBSTITUTE ABILITY SLOT" data-tip-title="Assign ${esc(selLiveSpec.name)} to Slot ${sIdx + 1} [${esc(formatActionCombo(prefs.keybinds, `slot${sIdx}`))}]" data-tip-body="Swaps this ability onto HUD Socket ${sIdx + 1}. Open [B] Controls anytime to customize all 9 slots and keybindings." data-tip-accent="#48e5ff">${esc(kShort)}</button>`;
         }).join('')}
       </div>`
    : '';

  openModal(
    `${def.name.toUpperCase()} · ASTRAL CONSTELLATION`,
    `Skill Specialization & Awakening Tree`,
    `<div class="constellation-bar">
       <div class="mastery-pool ${st.points > 0 ? 'has-pts' : ''}" data-tip-kicker="CONSTELLATION MASTERY" data-tip-title="${st.points} Mastery Point${st.points === 1 ? '' : 's'} Available (${spent} Invested)" data-tip-body="Operatives begin with 2 Mastery Points, earn +1 per Level-Up, and claim +1 bonus Mastery Point on milestone Floor Sovereign boss kills." data-tip-accent="#38e8ff">
         <strong>✵ ${st.points} MASTERY POINT${st.points === 1 ? '' : 'S'} AVAILABLE</strong>
         <small>Invested: ${spent} · +1 per Level-Up &amp; Boss Vault Milestone · Hover any node or spire to inspect</small>
       </div>
       <div style="display:flex;gap:6px;flex-wrap:wrap">
         <button type="button" id="btn-respec-skills" data-tip-kicker="FULL REFUND" data-tip-title="Reset Entire Constellation (0 ¤)" data-tip-body="Refunds all ${spent} invested Mastery Points instantly at zero cost so you can experiment with new doctrines, morphs, and ascensions anytime." data-tip-accent="#ffd166" ${spent < 1 ? 'disabled' : ''}>↺ RESET CONSTELLATION (FREE)</button>
         <button type="button" id="skills-resume" data-tip-kicker="RESUME PLAY · [K / ESC]" data-tip-title="Return to Sanctum" data-tip-body="Close the Constellation board and unleash your specialized skills in combat.">BACK TO SANCTUM →</button>
       </div>
     </div>
     <div class="constellation-board">${doctrinesHTML}${ultSpireHTML}</div>
     <div class="skill-inspector" style="--insp-col:${selNode.color}">
       <div class="insp-main">
         <span class="insp-emblem" data-tip-kind="skill-node" data-tip-arg="${selNode.id}">${skillEmblemSVG(selNode.icon, selNode.color, def.secondary)}</span>
         <div class="insp-copy">
           <div class="insp-tags">
             <span class="insp-kind">${kindLabels[selNode.kind] || 'SKILL NODE'}</span>
             <span class="vfx-flare-pill">✦ ${esc(selNode.vfxBadge)}</span>
             <span class="insp-metric-pill">${selLiveSpec.cost} FLUX · ${selLiveCd}s CD</span>
           </div>
           <h4>${esc(selNode.name)}</h4>
           <p>${esc(selNode.desc)}</p>
           ${selStatus.reason ? `<span class="insp-reason">${esc(selStatus.reason)}</span>` : ''}
         </div>
       </div>
       <div class="insp-actions">
         <button type="button" id="btn-learn-skill" class="${actionEnabled ? 'primary' : ''}" data-tip-kind="skill-node" data-tip-arg="${selNode.id}" ${actionEnabled ? '' : 'disabled'}>${actionLabel}</button>
         ${canBindRmb ? `<button type="button" id="btn-bind-rmb-skill" class="rmb-bind-btn${isAlreadyRmb ? ' is-bound' : ''}" data-tip-kicker="MOUSE-ONLY &amp; HYBRID CONTROL" data-tip-title="${isAlreadyRmb ? 'Currently Bound to Right-Click' : 'Bind Spire to Right-Click [RMB]'}" data-tip-body="Assigns this skill spire to your Right Mouse Button for effortless 1-hand or hybrid casting (you can also scroll the Mouse Wheel anytime)." data-tip-accent="#ffd166">${isAlreadyRmb ? '✓ BOUND TO RMB' : 'BIND TO RMB'}</button>` : ''}
         ${quickAssignSlotsHTML}
       </div>
     </div>`,
    'skills'
  );
  $('modal-body').scrollTop = prevScroll;

  const commitNode = nodeId => {
    const nodeObj = findSkillNode(classId, nodeId);
    const res = allocateHeroSkill(session, nodeId);
    if (res) {
      sound.play('skill-learn');
      triggerRumble(0.45, 0.35, 90);
      toast(res === 'switched' ? `MORPH ATTUNED · ${nodeObj.name.toUpperCase()}` : `CONSTELLATION UNLOCKED · ${nodeObj.name.toUpperCase()}`);
      checkpoint();
      void persist();
      openSkillTree(nodeId);
      return true;
    }
    return false;
  };

  $('modal-body').querySelectorAll('[data-skill-node]').forEach(btn => {
    const nid = btn.dataset.skillNode;
    btn.onclick = () => {
      if (nid === selectedSkillNode) {
        if (!commitNode(nid)) sound.play('ui-select');
      } else {
        sound.play('ui-select');
        openSkillTree(nid);
      }
    };
  });
  $('btn-learn-skill').onclick = () => { commitNode(selectedSkillNode); };
  if ($('btn-bind-rmb-skill')) {
    $('btn-bind-rmb-skill').onclick = () => {
      setRmbAbility(selAbilityId, true);
      openSkillTree(selectedSkillNode);
    };
  }
  $('modal-body').querySelectorAll('[data-assign-spire-slot]').forEach(btn => {
    btn.onclick = () => {
      const targetSlot = Number(btn.dataset.assignSpireSlot);
      if (assignBarSlot(prefs, classId, targetSlot, selAbilityId)) {
        savePrefs();
        sound.play('ui-select');
        syncHUD();
        toast(`${selLiveSpec.name.toUpperCase()} → SLOT ${targetSlot + 1} [${formatActionCombo(prefs.keybinds, `slot${targetSlot}`)}]`);
        openSkillTree(selectedSkillNode);
      }
    };
  });
  $('btn-respec-skills').onclick = () => {
    const refunded = respecHeroSkills(session);
    if (refunded > 0) {
      sound.play('skill-respec');
      toast(`CONSTELLATION RESET · +${refunded} MASTERY POINTS REFUNDED`);
      void persist();
      openSkillTree('s0_core');
    }
  };
  $('skills-resume').onclick = () => { paused = false; closeModal(); };
}

function openArmory() {
  if (!playing || !session) return;
  paused = true;
  const prevScroll = modalKind === 'armory' ? $('modal-body').scrollTop : 0;
  const hero = progress.heroes[session.classId];
  if (!hero.shop.length) refreshArmoryStock(progress, session.classId, false);
  const refreshFee = Math.max(15, hero.level * 12);
  const stockTier = Math.max(1, hero.level, hero.deepest);
  const lowCount = hero.bag.filter(i => i.rarity <= 1).length;

  const shopHTML = hero.shop.map((item, idx) => {
    const price = itemBuyPrice(item);
    const curEq = hero.equipped[item.slot];
    const canBuyEquip = hero.creds >= price && (!curEq || hero.bag.length < 16);
    return itemCardHTML(
      item,
      curEq,
      `<button type="button" data-buy-equip="${idx}" ${!canBuyEquip ? 'disabled' : ''}>Buy &amp; Equip (${price} ¤)</button>
       <button type="button" data-buy="${idx}" ${hero.creds < price || hero.bag.length >= 16 ? 'disabled' : ''}>Buy to Bag</button>`,
      'shop-item',
      idx
    );
  }).join('');

  const forgeHTML = SLOTS.filter(sl => hero.equipped[sl]).map(sl => {
    const item = hero.equipped[sl];
    const rCost = reforgeCost(item);
    const temperBar = `<div class="temper-track" aria-label="Temper rank ${item.upgrade} of 10">
      <span class="temper-lbl">ANVIL RANK +${item.upgrade}/10</span>
      <span class="temper-pips">${Array.from({ length: 10 }, (_, k) => `<i class="${k < item.upgrade ? 'lit' : k === item.upgrade ? 'next' : ''}"></i>`).join('')}</span>
    </div>`;
    return itemCardHTML(
      item,
      item,
      `${temperBar}
       ${rCost !== null
        ? `<button type="button" data-armory-forge="${sl}" ${hero.creds < rCost ? 'disabled' : ''}>⚒ Temper +1 (${rCost} ¤)</button>`
        : `<span class="max-temper-seal">★ MAX TEMPER +10</span>`}`,
      'forge-item',
      sl
    );
  }).join('');

  openModal(
    "KAEL'S CHROME ARMORY & CYBER-FORGE",
    `Weapons, Relics & Temper Anvil (${fmt(hero.creds)} ¤)`,
    `<div class="npc-banner armory-banner">
       ${artIconHTML([1, 1], 'npc-portrait', '#ff9b38')}
       <div style="flex:1;min-width:0">
         <div class="npc-banner-top">
           <strong style="color:#ffd166;font-family:var(--serif-display)">MASTER ARTIFICER KAEL · CHROME FORGE</strong>
           <div class="workshop-chips">
             <span class="ws-chip gold" data-tip-kind="stat" data-tip-arg="creds">¤ ${fmt(hero.creds)} CREDS</span>
             <span class="ws-chip" data-tip-kicker="ARMORY SCALING" data-tip-title="Stock Tier iLvl ${stockTier}" data-tip-body="Kael’s forged inventory scales automatically with your Operative Level (${hero.level}) and Deepest Vault Floor (${hero.deepest}).">STOCK TIER iL${stockTier}+</span>
             <span class="ws-chip">SATCHEL ${hero.bag.length}/16</span>
           </div>
         </div>
         <blockquote>“Every edge tempered in astral plasma, Operative. Hover any relic on the anvil to preview its next +8% Temper rank before you strike.”</blockquote>
       </div>
     </div>
     <div class="row-actions" style="margin:0 0 12px">
       <button type="button" id="shop-refresh" data-tip-kicker="FORGE RESTOCK" data-tip-title="Commission Fresh Stock (${refreshFee} ¤)" data-tip-body="Replaces Kael’s current 6-item showcase with newly forged weapons, armor, implants, and relics scaled to your highest vault tier." data-tip-accent="#ff9b38" ${hero.creds < refreshFee ? 'disabled' : ''}>↻ Restock Armory (${refreshFee} ¤)</button>
       <button type="button" id="shop-open-inv" data-tip-kicker="OPERATIVE SATCHEL" data-tip-title="Inspect Loadout &amp; Backpack" data-tip-body="Switch to your Character Sheet &amp; 16-slot Loot Satchel to manage equipped relics." data-tip-accent="#f2cb78">⚔ Open Loadout (${hero.bag.length}/16)</button>
       <button type="button" id="shop-sell-low" data-tip-kicker="BULK SALVAGE" data-tip-title="Sell Common &amp; Augmented Loot" data-tip-body="Instantly converts all Rarity 0–1 items in your satchel into Sanctum Creds." data-tip-accent="#3dff9e" ${lowCount > 0 ? '' : 'disabled'}>¤ Sell Common/Augmented${lowCount > 0 ? ` (${lowCount})` : ''}</button>
     </div>
     <div class="section-bar-head">
       <h3 style="margin:0;color:var(--cyan)">Forged Armory Stock</h3>
       <small style="color:var(--muted);font-size:11px">Hover to compare vs equipped · Right-Click card to Buy &amp; Equip immediately</small>
     </div>
     <div class="item-list" style="margin-bottom:14px">${shopHTML || '<p style="color:var(--muted)">Sold out — restock for fresh cyber-relics!</p>'}</div>
     <div class="section-bar-head">
       <h3 style="margin:0;color:#ffd166">Chrome Temper Anvil (Equipped Gear)</h3>
       <small style="color:var(--muted);font-size:11px">Hover any equipped relic below to preview exact +1 Temper stat gains</small>
     </div>
     <div class="item-list">${forgeHTML}</div>
     <div class="row-actions"><button type="button" id="armory-close" class="primary" data-tip-kicker="EXIT WORKSHOP" data-tip-title="Return to Sanctum Plaza" data-tip-body="Step away from the Chrome Forge and resume play.">STEP BACK INTO PLAZA →</button></div>`,
    'armory'
  );
  $('modal-body').scrollTop = prevScroll;

  $('modal-body').querySelectorAll('[data-buy-equip]').forEach(b => {
    const doBuyEquip = () => {
      if (b.disabled) return;
      if (buyAndEquipShopItem(session, Number(b.dataset.buyEquip))) {
        sound.play('rare-drop');
        analytics.track('sanctum_action', { action: 'buy', mode: progress.activeClass, depth: 0 });
        analytics.track('sanctum_action', { action: 'equip', mode: progress.activeClass, depth: 0 });
        toast('PURCHASED & EQUIPPED IMMEDIATELY');
        checkpoint();
        void persist();
        openArmory();
      }
    };
    b.onclick = doBuyEquip;
    b.closest('.item-card')?.addEventListener('contextmenu', e => {
      e.preventDefault();
      doBuyEquip();
    });
  });
  $('modal-body').querySelectorAll('[data-buy]').forEach(b => {
    b.onclick = () => {
      if (buyShopItem(session, Number(b.dataset.buy))) {
        sound.play('buy');
        analytics.track('sanctum_action', { action: 'buy', mode: progress.activeClass, depth: 0 });
        toast('PURCHASED · EQUIP IN HERO MENU OR CONTINUE SHOPPING');
        checkpoint();
        void persist();
        openArmory();
      }
    };
  });
  $('modal-body').querySelectorAll('[data-armory-forge]').forEach(b => {
    b.onclick = () => {
      if (reforgeEquipped(session, b.dataset.armoryForge)) {
        sound.play('rare-drop');
        checkpoint();
        void persist();
        openArmory();
      }
    };
  });
  $('shop-refresh').onclick = () => {
    if (refreshArmoryStock(progress, session.classId, true)) {
      sound.play('loot-drop');
      void persist();
      openArmory();
    }
  };
  $('shop-open-inv').onclick = openInventory;
  $('shop-sell-low').onclick = () => {
    const res = sellAllLowRarity(session, 1);
    if (res.count > 0) {
      sound.play('coin');
      analytics.track('sanctum_action', { action: 'sell', mode: progress.activeClass, depth: 0 });
      toast(`SOLD ${res.count} ITEMS · +${res.earned} ¤`);
      void persist();
      openArmory();
    }
  };
  $('armory-close').onclick = () => { paused = false; closeModal(); };
}

function openHealer() {
  if (!playing || !session) return;
  paused = true;
  const prevScroll = modalKind === 'healer' ? $('modal-body').scrollTop : 0;
  const hero = progress.heroes[session.classId];
  const p = session.player;
  const s = session.stats;
  const hpPct = Math.min(100, Math.round((p.hp / Math.max(1, s.maxHp)) * 100));
  const fxPct = Math.min(100, Math.round((p.flux / Math.max(1, s.maxFlux)) * 100));

  const blessingCards = BLESSINGS.slice(1).map(b => {
    const isActive = hero.blessing === b.id && hero.blessingFloors > 0;
    return `
      <div class="blessing-tarot${isActive ? ' is-active' : ''}" data-tip-kind="blessing" data-tip-arg="${b.id}">
        <div class="blessing-tarot-top">
          <span class="blessing-svg-seal" aria-hidden="true">${BLESSING_ICONS[b.id] || ''}</span>
          <div class="blessing-tarot-head">
            <span class="eyebrow">${isActive ? `ATTUNED · ${hero.blessingFloors} FLOORS LEFT` : '3-FLOOR RELIQUARY RITE'}</span>
            <strong>${esc(b.name)}</strong>
          </div>
        </div>
        <p>${esc(b.desc)}</p>
        <div class="item-actions">
          <button type="button" data-blessing="${b.id}" class="${isActive ? '' : 'primary'}" ${hero.creds < b.cost ? 'disabled' : ''}>${isActive ? `Renew 3F (${b.cost} ¤)` : `Imbue Blessing (${b.cost} ¤)`}</button>
        </div>
      </div>
    `;
  }).join('');

  openModal(
    "VESPER'S BIO-SANCTUM & RELIQUARY",
    `Sanctuary Restoration, Stims & Blessings (${fmt(hero.creds)} ¤)`,
    `<div class="npc-banner healer-banner">
       ${artIconHTML([2, 2], 'npc-portrait', '#3dff9e')}
       <div style="flex:1;min-width:0">
         <div class="npc-banner-top">
           <strong style="color:#65ffba;font-family:var(--serif-display)">ARCH-MEDIC VESPER · CATHEDRAL ALTAR</strong>
           <span class="ws-chip gold" data-tip-kind="stat" data-tip-arg="creds">¤ ${fmt(hero.creds)} CREDS</span>
         </div>
         <blockquote>“Step into the cathedral light. Rest freely beside the reliquary to mend your vitals, replenish starter Nano-Stims, and attune 3-floor Cathedral Blessings.”</blockquote>
       </div>
     </div>
     <div class="card-box healer-vitals-card" style="margin-bottom:12px">
       <div class="healer-gauges-grid">
         <div class="healer-gauge" data-tip-kind="vital" data-tip-arg="hp">
           <div class="hg-row"><span>LIFE VITALS</span><b>${Math.ceil(p.hp)} / ${s.maxHp}${p.ward > 0 ? ` (+${Math.round(p.ward)} Ward)` : ''}</b></div>
           <div class="hg-bar hp"><i style="width:${hpPct}%"></i></div>
         </div>
         <div class="healer-gauge" data-tip-kind="vital" data-tip-arg="flux">
           <div class="hg-row"><span>ASTRAL FLUX</span><b>${Math.floor(p.flux)} / ${s.maxFlux}</b></div>
           <div class="hg-bar fx"><i style="width:${fxPct}%"></i></div>
         </div>
         <div class="healer-belt-pills">
           <span class="belt-pill hp" data-tip-kind="hud-action" data-tip-arg="hp-pot">${artIconHTML(CONSUMABLE_CELLS['hp-pot'], 'mini-pot-ico', '#ff4d6d')} Stims <b>${hero.hpPots}/20</b></span>
           <span class="belt-pill fx" data-tip-kind="hud-action" data-tip-arg="flux-pot">${artIconHTML(CONSUMABLE_CELLS['flux-pot'], 'mini-pot-ico', '#38e8ff')} Cells <b>${hero.fluxPots}/20</b></span>
         </div>
       </div>
       <div class="row-actions" style="margin-top:10px">
         <button type="button" id="heal-rest" class="primary" data-tip-kicker="SANCTUARY ALTAR · FREE" data-tip-title="Rest &amp; Restore Vitals (0 ¤)" data-tip-body="Heals 100% Life &amp; Flux, grants a protective Hardlight Ward, and refills starter Nano-Stims up to ×3 at zero cost." data-tip-accent="#3dff9e">✚ REST &amp; RESTORE VITALS (FREE)</button>
         <button type="button" id="buy-hp-pot" data-tip-kind="hud-action" data-tip-arg="hp-pot" ${hero.creds < 25 || hero.hpPots >= 20 ? 'disabled' : ''}>Buy Nano-Stim (${hero.hpPots}/20 · 25 ¤)</button>
         <button type="button" id="buy-flux-pot" data-tip-kind="hud-action" data-tip-arg="flux-pot" ${hero.creds < 22 || hero.fluxPots >= 20 ? 'disabled' : ''}>Buy Aether Cell (${hero.fluxPots}/20 · 22 ¤)</button>
       </div>
     </div>
     <div class="section-bar-head">
       <h3 style="margin:0;color:#65ffba">Sanctum Cathedral Blessings</h3>
       <small style="color:var(--muted);font-size:11px">Attune 1 active blessing at a time · Persists across your next 3 dungeon floors</small>
     </div>
     <div class="blessing-grid">${blessingCards}</div>
     <div class="row-actions"><button type="button" id="healer-close" data-tip-kicker="EXIT BIO-SANCTUM" data-tip-title="Return to Sanctum Plaza" data-tip-body="Step back out into Sanctum Plaza.">RETURN TO PLAZA →</button></div>`,
    'healer'
  );
  $('modal-body').scrollTop = prevScroll;

  $('heal-rest').onclick = () => {
    restAtSanctum(session);
    sound.play('heal');
    analytics.track('sanctum_action', { action: 'rest', mode: progress.activeClass, depth: 0 });
    void persist();
    openHealer();
  };
  $('buy-hp-pot').onclick = () => {
    if (buyPotion(session, 'hp')) {
      sound.play('buy');
      analytics.track('sanctum_action', { action: 'buy', mode: progress.activeClass, depth: 0 });
      void persist();
      openHealer();
    }
  };
  $('buy-flux-pot').onclick = () => {
    if (buyPotion(session, 'flux')) {
      sound.play('buy');
      analytics.track('sanctum_action', { action: 'buy', mode: progress.activeClass, depth: 0 });
      void persist();
      openHealer();
    }
  };
  $('modal-body').querySelectorAll('[data-blessing]').forEach(b => {
    b.onclick = () => {
      if (buyBlessing(session, Number(b.dataset.blessing))) {
        sound.play('shrine');
        analytics.track('sanctum_action', { action: 'buy', mode: progress.activeClass, depth: 0 });
        void persist();
        openHealer();
      }
    };
  });
  $('healer-close').onclick = () => { paused = false; closeModal(); };
}

function openWaypoints() {
  if (!playing || !session) return;
  paused = true;
  const hero = progress.heroes[session.classId];
  const floors = [1];
  for (let f = 4; f <= hero.maxWaypoint; f += 3) floors.push(f);

  const cards = floors.map(f => {
    const bm = biomeForFloor(f);
    const sc = monsterScaleForFloor(f);
    const isBoss = f % 5 === 0;
    const isHere = session.world.zone === 'dungeon' && session.world.floor === f;
    return `<button type="button" data-warp="${f}" data-tip-kind="waypoint" data-tip-arg="${f}" style="--wp-col:${isBoss ? '#ff7b29' : bm.neon}" class="waypoint-card${isBoss ? ' boss-vault' : ''}${f === hero.maxWaypoint ? ' deepest-vault' : ''}${isHere ? ' current-vault' : ''}">
      <div class="wp-card-top">
        <span class="wp-floor">${isBoss ? '★' : '✦'} FLOOR ${f}${isBoss ? ' · BOSS' : ''}</span>
        ${isHere ? '<span class="wp-here-tag">HERE</span>' : f === hero.maxWaypoint ? '<span class="wp-here-tag gold">FRONTIER</span>' : ''}
      </div>
      <span class="wp-biome" style="color:${bm.neon}">${esc(bm.name)}</span>
      <div class="wp-chips">
        <span>HP ×${sc.hp.toFixed(1)}</span>
        <span>iLvl ${f}+</span>
      </div>
    </button>`;
  }).join('');

  const nextWp = hero.maxWaypoint < 4 ? 4 : hero.maxWaypoint + 3;

  openModal(
    'ASTRAL WAYPOINT MATRIX',
    `Teleport Across Attuned Vaults (${floors.length} Unlocked)`,
    `<div class="wp-intro-bar">
       <div>
         <strong style="color:#f7ecda">Attuned Dimensional Conduit</strong>
         <small style="display:block;color:var(--muted)">Every 3rd floor reached permanently attunes a new Waypoint · Next unlock at <b>Floor ${nextWp}</b> · Sovereign Bosses rule every 5th floor.</small>
       </div>
       ${(session.world.zone === 'dungeon' || (hero.portalFloor > 0 && session.world.zone === 'town')) ? `<div style="display:flex;gap:6px;flex-wrap:wrap">
         ${session.world.zone === 'dungeon' ? '<button type="button" id="wp-town" class="primary" data-tip-kind="hud-action" data-tip-arg="portal">✦ WARP TO SANCTUM TOWN (PORTAL)</button>' : ''}
         ${hero.portalFloor > 0 && session.world.zone === 'town' ? `<button type="button" id="wp-portal" class="primary" data-tip-kind="hud-action" data-tip-arg="portal">✦ RETURN TO RIFT PORTAL (FLOOR ${hero.portalFloor})</button>` : ''}
       </div>` : ''}
     </div>
     <div class="waypoint-grid">${cards}</div>
     <div class="row-actions"><button type="button" id="wp-close" data-tip-kicker="CLOSE MATRIX · [V / ESC]" data-tip-title="Stay in Current Zone" data-tip-body="Close the Waypoint Matrix without teleporting.">CANCEL</button></div>`,
    'waypoints'
  );

  if ($('wp-town')) {
    $('wp-town').onclick = () => {
      returnToTown(session, { createPortal: true });
      sound.play('portal');
      analytics.track('sanctum_action', { action: 'portal', mode: progress.activeClass, depth: 0 });
      checkpoint();
      void persist();
      paused = false;
      closeModal();
      announceZoneArrival();
    };
  }
  if ($('wp-portal')) {
    $('wp-portal').onclick = () => {
      const f = enterDungeonFloor(session, hero.portalFloor, { viaPortal: true });
      sound.play('enter-dungeon');
      analytics.track('sanctum_action', { action: 'descend', mode: progress.activeClass, depth: f });
      checkpoint();
      void persist();
      paused = false;
      closeModal();
      announceZoneArrival();
    };
  }
  $('modal-body').querySelectorAll('[data-warp]').forEach(b => {
    b.onclick = () => {
      const f = enterDungeonFloor(session, Number(b.dataset.warp));
      sound.play('enter-dungeon');
      analytics.track('sanctum_action', { action: 'descend', mode: progress.activeClass, depth: f });
      checkpoint();
      void persist();
      paused = false;
      closeModal();
      announceZoneArrival();
    };
  });
  $('wp-close').onclick = () => { paused = false; closeModal(); };
}

function runTelemetryHTML() {
  if (!session) return '';
  const hero = progress.heroes[session.classId];
  const def = CLASS_DEFS[session.classId];
  const zoneLabel = session.world.zone === 'town' ? 'Sanctum Plaza' : `Floor ${session.world.floor} · ${session.world.theme.name}`;
  return `<div class="telemetry-strip">
    <div class="telemetry-box" data-tip-kind="vital" data-tip-arg="xp"><small>Operative</small><strong style="color:${def.color}">${esc(def.name)} Lv.${hero.level}</strong></div>
    <div class="telemetry-box" data-tip-kind="topbar" data-tip-arg="zone"><small>Location</small><strong>${esc(zoneLabel)}</strong></div>
    <div class="telemetry-box" data-tip-kind="footer" data-tip-arg="renown"><small>Session Slain</small><strong>${fmt(session.runSlain)} Foes</strong></div>
    <div class="telemetry-box" data-tip-kind="footer" data-tip-arg="renown"><small>Session Renown</small><strong style="color:var(--gold)">+${fmt(session.runRenown)}</strong></div>
    <div class="telemetry-box" data-tip-kind="footer" data-tip-arg="renown"><small>Deepest Vault</small><strong>Floor ${progress.records.depth}</strong></div>
  </div>`;
}

function openDefeatModal() {
  checkpoint();
  void persist();
  if (runActive) {
    analytics.end('lost', progress.records.renown);
    runActive = false;
  }
  triggerRumble(0.8, 1.0, 260);
  openModal(
    'EMERGENCY SOUL-LINK RECALL',
    `Extracted from Floor ${session.lastDefeatFloor}`,
    `<p style="margin:0 0 10px;font-size:13px;color:var(--muted)">Your operative's emergency beacon warped you out before permanent termination. All levels, equipped cyber-gear, and backpack loot remain 100% intact.</p>
     ${runTelemetryHTML()}
     <div class="modal-grid">
       <div class="card-box" data-tip-kind="footer" data-tip-arg="renown"><h3>Floor Reached</h3><strong style="font-size:20px;color:var(--cyan)">Floor ${session.lastDefeatFloor}</strong></div>
       <div class="card-box" data-tip-kind="footer" data-tip-arg="renown"><h3>Total Renown</h3><strong style="font-size:20px;color:var(--gold)">${fmt(progress.records.renown)}</strong></div>
     </div>
     <div class="row-actions">
       <button type="button" id="defeat-revive" class="primary" data-tip-kicker="REDEPLOY IN TOWN" data-tip-title="Revive at Vesper's Bio-Sanctum" data-tip-body="Return to Sanctum Plaza at full Life &amp; Flux with all gear, XP, Creds, and Satchel loot preserved.">REVIVE IN SANCTUM TOWN →</button>
       <button type="button" id="defeat-rankings" data-tip-kicker="GLOBAL TOP 100" data-tip-title="View Sanctum Leaderboards" data-tip-body="Check your Renown, Deepest Breach, and Monsters Vanquished rankings.">LEADERBOARDS</button>
       <button type="button" id="defeat-title" data-tip-kicker="OPERATIVE SELECT" data-tip-title="Switch Operative Class" data-tip-body="Return to the 3D Reliquary Stage to choose another class.">SWITCH OPERATIVE</button>
     </div>`,
    'defeat'
  );
  $('defeat-revive').onclick = () => {
    returnToTown(session, { spawnAt: 'healer' });
    runActive = true;
    analytics.start(progress.activeClass);
    sound.play('heal');
    void persist();
    paused = false;
    closeModal();
    announceZoneArrival();
    toast('REVIVED AT BIO-SANCTUM · REFORGE & DESCEND AGAIN');
  };
  $('defeat-rankings').onclick = openRankings;
  $('defeat-title').onclick = returnToClassSelect;
}

function currentTrackKey() {
  if (!playing) return 'title';
  if (session?.world.zone === 'town') return 'town';
  return session && bossAliveOnFloor(session) ? 'boss' : 'dungeon';
}

function settingsBlockHTML() {
  const tr = TRACKS[currentTrackKey()] || TRACKS.title;
  const padStatus = gamepadConnected
    ? `🎮 Connected: ${esc(gamepadLabel || (inputDevice === 'ps' ? 'DualSense / PlayStation Wireless' : 'Xbox / XInput Controller'))}`
    : '🎮 Controller Ready · Connect DualSense, Xbox, or Steam Deck pad anytime';
  return `
    <div class="card-box" style="margin-bottom:10px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
        <div data-tip-kind="topbar" data-tip-arg="sound">
          <h3 style="margin:0">Soundtrack · ${esc(tr.title)} (${tr.bpm} BPM)</h3>
          <small style="color:var(--muted)">${esc(tr.style)} · Procedural Cyber-Arcane Synth Engine</small>
        </div>
        <span class="pad-status-pill" data-tip-kicker="CONTROLLER DETECTION" data-tip-title="Console Gamepad Support" data-tip-body="Automatically detects PlayStation DualSense/DualShock and Xbox/Steam Deck controllers, switching HUD button prompts dynamically.">${padStatus}</span>
      </div>
      <div class="settings-list" style="margin-top:8px">
        <label data-tip-kicker="AUDIO MASTER · [M]" data-tip-title="Mute All Game Audio" data-tip-body="Silences both procedural soundtrack music and combat sound effects immediately. Saved automatically across sessions.">Mute all audio <input id="set-mute" type="checkbox" ${sound.settings.muted ? 'checked' : ''}></label>
        <label data-tip-kicker="SOUNDTRACK MIX" data-tip-title="Background Music Volume" data-tip-body="Controls the volume of the dynamic Title, Sanctum Town, Vault Exploration, and Sovereign Boss synth scores.">Music volume <input id="set-music" aria-label="Music volume" type="range" min="0" max="100" value="${Math.round(sound.settings.music * 100)}"></label>
        <label data-tip-kicker="COMBAT &amp; UI AUDIO" data-tip-title="Sound Effects Volume" data-tip-body="Controls weapon impacts, spell blasts, critical chimes, loot drops, shrine attunements, and menu cues.">Sound effects volume <input id="set-sfx" aria-label="Sound effects volume" type="range" min="0" max="100" value="${Math.round(sound.settings.effects * 100)}"></label>
        <label data-tip-kicker="GAMEPAD HAPTICS" data-tip-title="Controller Vibration &amp; Rumble" data-tip-body="Triggers tactile dual-motor rumble on Critical Strikes, Awakening Ultimates, Boss introductions, and heavy hits.">Controller vibration / DualSense haptics <input id="set-rumble" type="checkbox" ${prefs.rumble ? 'checked' : ''}></label>
        <label data-tip-kicker="COMFORT &amp; ACCESSIBILITY" data-tip-title="Reduced Motion &amp; Camera Shake" data-tip-body="Disables combat camera shake, screen-edge hit flashes, liquid orb waves, and rapid UI pulse animations.">Reduced motion / shake <input id="set-motion" type="checkbox" ${prefs.reducedMotion ? 'checked' : ''}></label>
        <label data-tip-kicker="COMBAT ASSIST" data-tip-title="Emergency Auto-Stim (&lt;28% Life)" data-tip-body="Automatically injects a Nano-Stim health potion when your Life drops below 28% in combat (if a charge is available and off cooldown).">Auto-use Nano-Stim below 28% Life <input id="set-autostim" type="checkbox" ${prefs.autoStim ? 'checked' : ''}></label>
      </div>
      <div class="row-actions">
        <button type="button" id="btn-preview-audio" data-tip-kicker="SOUND CHECK" data-tip-title="Audition Current Zone Music &amp; SFX" data-tip-body="Plays the active soundtrack and a sample relic chime while paused so you can dial in your preferred volume levels.">${audioPreview ? 'STOP PREVIEW' : '♪ PREVIEW AUDIO'}</button>
      </div>
    </div>
  `;
}

function bindSettingsControls() {
  $('set-mute').oninput = e => { sound.set('muted', e.target.checked); syncHUD(); };
  $('set-music').oninput = e => { sound.set('music', Number(e.target.value) / 100); };
  $('set-sfx').oninput = e => { sound.set('effects', Number(e.target.value) / 100); };
  if ($('set-rumble')) $('set-rumble').oninput = e => { prefs.rumble = e.target.checked; savePrefs(); if (prefs.rumble) triggerRumble(0.45, 0.35, 80); };
  $('set-motion').oninput = e => { prefs.reducedMotion = e.target.checked; savePrefs(); };
  $('set-autostim').oninput = e => { prefs.autoStim = e.target.checked; savePrefs(); };
  $('btn-preview-audio').onclick = () => {
    void sound.unlock().then(() => {
      audioPreview = !audioPreview;
      $('btn-preview-audio').textContent = audioPreview ? 'STOP PREVIEW' : '♪ PREVIEW AUDIO';
      sound.update(audioPreview && foreground(), currentTrackKey(), 0.5);
      if (audioPreview) sound.play('rare-drop');
    });
  };
}

function openPauseMenu() {
  if (platformPaused || identityLoading || resetting) return;
  if (playing && session?.defeated) {
    openDefeatModal();
    return;
  }
  paused = playing;
  analytics.track('feature_used', { feature: 'settings' });

  openModal(
    'SANCTUM COMMAND',
    playing ? 'Paused · Operative Menu' : 'Audio & Settings',
    `${playing ? runTelemetryHTML() : ''}
     ${playing ? `<div class="row-actions" style="margin:0 0 12px">
        <button type="button" id="menu-resume" class="primary" data-tip-kicker="UNPAUSE · [ESC]" data-tip-title="Resume Sanctum Combat" data-tip-body="Close Command menu and return immediately to your operative.">RESUME SANCTUM →</button>
        <button type="button" id="menu-skills" data-tip-kicker="SHORTCUT · [${esc(formatActionCombo(prefs.keybinds, 'skills'))}]" data-tip-title="Astral Skill Constellation" data-tip-body="Customize Core Doctrines, Skill Morphs, Keystones, and Awakening Ultimate.">✵ SKILL TREE</button>
        <button type="button" id="menu-hero" data-tip-kicker="SHORTCUT · [${esc(formatActionCombo(prefs.keybinds, 'inventory'))}]" data-tip-title="Hero Sheet &amp; Satchel" data-tip-body="Inspect combat stats, allocate Attributes, and equip Cyber-Relics.">⚔ HERO &amp; GEAR</button>
        <button type="button" id="menu-controls" data-tip-kicker="SHORTCUT · [${esc(formatActionCombo(prefs.keybinds, 'controls'))}]" data-tip-title="Keybindings &amp; Action Bar Slots" data-tip-body="Rebind any keyboard hotkey, choose a control preset, and substitute abilities across HUD slots and Right-Click." data-tip-accent="#48e5ff">⌨ CONTROLS &amp; SLOTS</button>
        ${session?.world.zone === 'dungeon' ? '<button type="button" id="menu-town-warp" data-tip-kind="hud-action" data-tip-arg="portal">✦ TOWN PORTAL</button>' : ''}
        <button type="button" id="menu-switch" data-tip-kicker="CLASS ROSTER" data-tip-title="Switch Operative Class" data-tip-body="Save your current operative and return to the 5-class 3D selection stage.">SWITCH OPERATIVE</button>
      </div>` : ''}
     ${settingsBlockHTML()}
     <div class="row-actions">
       ${!playing ? '<button type="button" id="menu-controls" data-tip-kicker="KEYBINDS &amp; ABILITY SLOTS · [B]" data-tip-title="Customize Controls &amp; Action Bar" data-tip-body="Re-assign any keyboard hotkey, choose a control preset, and substitute skills across HUD slots." data-tip-accent="#48e5ff">⌨ CONTROLS &amp; KEYBINDS</button>' : ''}
       <button type="button" id="menu-help" data-tip-kicker="CONTROLS &amp; MECHANICS · [H]" data-tip-title="Operative Field Manual" data-tip-body="Read tri-modal controls and combat tips.">HOW TO PLAY</button>
       <button type="button" id="menu-rankings" data-tip-kicker="TOP-100 RANKINGS" data-tip-title="Sanctum Leaderboards" data-tip-body="Inspect personal bests and global Top-100 scores.">LEADERBOARDS</button>
       <button type="button" id="menu-new-hero" data-tip-kicker="FRESH CLASS RUN" data-tip-title="Rebirth Current Operative" data-tip-body="Resets only the currently selected class back to Level 1 while preserving your other 4 classes and all-time records." data-tip-accent="#ff5c7c">REBIRTH CURRENT CLASS</button>
       ${!playing ? '<button type="button" id="menu-close-btn" class="primary">DONE</button>' : ''}
     </div>`,
    'pause'
  );

  bindSettingsControls();
  if ($('menu-resume')) $('menu-resume').onclick = () => { paused = false; closeModal(); };
  if ($('menu-skills')) $('menu-skills').onclick = () => openSkillTree();
  if ($('menu-hero')) $('menu-hero').onclick = openInventory;
  if ($('menu-controls')) $('menu-controls').onclick = () => openControlsModal();
  if ($('menu-town-warp')) {
    $('menu-town-warp').onclick = () => {
      returnToTown(session, { createPortal: true });
      sound.play('portal');
      analytics.track('sanctum_action', { action: 'portal', mode: progress.activeClass, depth: 0 });
      checkpoint();
      void persist();
      paused = false;
      closeModal();
      announceZoneArrival();
    };
  }
  if ($('menu-switch')) $('menu-switch').onclick = returnToClassSelect;
  if ($('menu-close-btn')) $('menu-close-btn').onclick = () => closeModal();
  $('menu-help').onclick = openHelp;
  $('menu-rankings').onclick = openRankings;
  $('menu-new-hero').onclick = confirmRebirthClass;
}

function confirmRebirthClass() {
  const def = CLASS_DEFS[progress.activeClass];
  openModal(
    'OPERATIVE REBIRTH',
    `Start a fresh ${def.name}?`,
    `<p style="font-size:13px;color:var(--muted)">This resets only your <b>${esc(def.name)}</b> back to Level 1 in Sanctum Town. Your other four classes and all-time Renown/Depth records stay intact.</p>
     <div class="row-actions">
       <button type="button" id="confirm-rebirth" class="primary" data-tip-kicker="CONFIRM RESET" data-tip-title="Reset ${esc(def.name)} to Lv.1" data-tip-body="Begins a brand-new journey for this class while keeping all other classes and leaderboard bests untouched." data-tip-accent="#ff5c7c">REBIRTH ${esc(def.name.toUpperCase())} →</button>
       <button type="button" id="cancel-rebirth">KEEP CURRENT OPERATIVE</button>
     </div>`,
    'rebirth'
  );
  $('confirm-rebirth').onclick = () => {
    checkpoint();
    progress.heroes[progress.activeClass] = emptyHero(progress.activeClass);
    if (playing) {
      session = createSession(progress);
      paused = false;
    }
    renderClassSelector();
    void persist();
    closeModal();
    toast(`${def.name.toUpperCase()} REBORN AT LV.1`);
  };
  $('cancel-rebirth').onclick = openPauseMenu;
}

function openControlsModal(focusSlot = null) {
  if (platformPaused || identityLoading || resetting) return;
  paused = playing;
  const prevScroll = modalKind === 'controls' ? $('modal-body').scrollTop : 0;
  if (focusSlot !== null && (focusSlot === 'rmb' || (Number.isInteger(focusSlot) && focusSlot >= 0 && focusSlot < 9))) {
    selectedControlsSlot = focusSlot;
  }
  const classId = session?.classId || progress.activeClass;
  const hero = progress.heroes[classId];
  const def = CLASS_DEFS[classId];
  const st = ensureHeroSkillTree(hero);
  const tree = SKILL_TREES[classId] || SKILL_TREES.technomancer;
  const barLoadout = getClassBarLoadout(prefs, classId);
  const rmbAbility = effectiveRmbAbility();

  const presetsHTML = Object.values(CONTROL_PRESETS).map(pr => {
    const isAct = prefs.preset === pr.id;
    return `<button type="button" class="preset-card${isAct ? ' is-active' : ''}" data-preset-id="${pr.id}" data-tip-kicker="KEYBOARD PRESET" data-tip-title="${esc(pr.name)}" data-tip-body="${esc(pr.desc)}" data-tip-accent="#48e5ff">
      <span class="preset-badge">${esc(pr.badge)}</span>
      <strong>${isAct ? '✓ ' : ''}${esc(pr.name)}</strong>
    </button>`;
  }).join('');

  const slotButtonsHTML = Array.from({ length: 9 }, (_, sIdx) => {
    const abId = barLoadout[sIdx];
    const info = describeAbilityForHero(classId, hero, session, abId);
    const combo = formatActionCombo(prefs.keybinds, `slot${sIdx}`);
    const isSel = selectedControlsSlot === sIdx;
    return `<button type="button" class="bar-editor-slot${isSel ? ' is-selected' : ''}${info.locked ? ' is-locked' : ''}" draggable="true" data-bar-target="${sIdx}" data-tip-kind="hud-action" data-tip-arg="${abId}" data-bar-slot="${sIdx}" style="--slot-col:${info.color}" aria-pressed="${isSel}">
      <span class="bes-top"><kbd>${esc(combo)}</kbd><i>S${sIdx + 1}</i></span>
      <span class="bes-art">${info.iconSVG}</span>
      <strong>${esc(info.shortHud)}</strong>
    </button>`;
  }).join('');

  const rmbInfo = describeAbilityForHero(classId, hero, session, rmbAbility);
  const isRmbSel = selectedControlsSlot === 'rmb';
  const rmbSocketHTML = `<button type="button" class="bar-editor-slot rmb-socket${isRmbSel ? ' is-selected' : ''}" data-bar-target="rmb" data-tip-kind="hud-action" data-tip-arg="${rmbAbility}" style="--slot-col:${rmbInfo.color}" aria-pressed="${isRmbSel}">
    <span class="bes-top"><kbd>RMB</kbd><i>MOUSE</i></span>
    <span class="bes-art">${rmbInfo.iconSVG}</span>
    <strong>${esc(rmbInfo.shortHud)}</strong>
  </button>`;

  const targetSlotTitle = selectedControlsSlot === 'rmb'
    ? 'Right-Click [RMB] Socket'
    : `HUD Action Slot ${Number(selectedControlsSlot) + 1} [${formatActionCombo(prefs.keybinds, `slot${selectedControlsSlot}`)}]`;
  const curTargetAb = selectedControlsSlot === 'rmb' ? rmbAbility : barLoadout[Number(selectedControlsSlot)];

  const paletteCardsHTML = ALL_ABILITIES.map(abId => {
    const info = describeAbilityForHero(classId, hero, session, abId);
    const inBarIdx = findBarSlotForAbility(barLoadout, abId);
    const inBarCombo = inBarIdx >= 0 ? formatActionCombo(prefs.keybinds, `slot${inBarIdx}`) : '—';
    const isAssignedHere = curTargetAb === abId;
    const isRmbNow = rmbAbility === abId;

    let morphBtnHTML = '';
    if (abId.startsWith('skill-')) {
      const lane = Number(abId.slice(-1));
      const br = st[`s${lane}Branch`] || 0;
      const doc = tree.doctrines[lane];
      if (br > 0 && playing && session) {
        const nextMorph = br === 1 ? doc.morphB : doc.morphA;
        morphBtnHTML = `<button type="button" class="palette-morph-btn" data-quick-morph="${nextMorph.id}" data-tip-kind="skill-node" data-tip-arg="${nextMorph.id}">⇄ ${esc(nextMorph.shortHud)}</button>`;
      } else if (playing && session && st.points > 0) {
        morphBtnHTML = `<button type="button" class="palette-morph-btn" data-jump-tree="${doc.core.id}">✵ Tree</button>`;
      }
    } else if (abId === 'ult') {
      if (st.ultBranch > 0 && playing && session) {
        const nextAsc = st.ultBranch === 1 ? tree.ultimate.ascB : tree.ultimate.ascA;
        morphBtnHTML = `<button type="button" class="palette-morph-btn" data-quick-morph="${nextAsc.id}" data-tip-kind="skill-node" data-tip-arg="${nextAsc.id}">⇄ ${esc(nextAsc.shortHud)}</button>`;
      } else if (!st.ultCore && playing && session) {
        morphBtnHTML = `<button type="button" class="palette-morph-btn" data-jump-tree="${tree.ultimate.core.id}">✵ Unlock</button>`;
      }
    }

    const assignDisabled = selectedControlsSlot === 'rmb' && abId === 'ult' && st.ultCore < 1;
    const btnLbl = isAssignedHere
      ? '✓ ACTIVE IN SOCKET'
      : assignDisabled
        ? 'UNLOCK IN [K] FIRST'
        : selectedControlsSlot === 'rmb'
          ? 'BIND TO RMB'
          : `SUBSTITUTE → S${Number(selectedControlsSlot) + 1}`;

    return `<div class="palette-ability-card${isAssignedHere ? ' is-current' : ''}" style="--pal-col:${info.color}" data-tip-kind="hud-action" data-tip-arg="${abId}">
      <div class="pal-card-main">
        <span class="pal-art">${info.iconSVG}</span>
        <div class="pal-copy">
          <strong>${esc(info.name)}</strong>
          <small>${esc(info.subText)} · Slot ${inBarIdx + 1} [${esc(inBarCombo)}]${isRmbNow ? ' · RMB' : ''}</small>
        </div>
      </div>
      <div class="pal-card-actions">
        ${morphBtnHTML}
        <button type="button" class="${isAssignedHere ? '' : 'primary'} pal-assign-btn" data-ability-pick="${abId}" ${isAssignedHere || assignDisabled ? 'disabled' : ''}>${btnLbl}</button>
      </div>
    </div>`;
  }).join('');

  const listeningBannerHTML = rebindingTarget
    ? `<div class="rebind-listening-banner" role="status">
         <strong>⌨ PRESS ANY KEY FOR ${esc(rebindingTarget.label.toUpperCase())} (${rebindingTarget.col === 0 ? 'PRIMARY' : 'ALT'})</strong>
         <span>Press <b>Backspace</b> to clear · Press <b>Escape</b> to cancel · Duplicate keys swap automatically</span>
       </div>`
    : '';

  const renderRebindRows = groupIds => BINDABLE_ACTIONS.filter(a => groupIds.includes(a.group)).map(act => {
    const pair = prefs.keybinds[act.id] || ['', ''];
    let rowTitle = act.label;
    if (act.barSlot >= 0) {
      const slottedInfo = describeAbilityForHero(classId, hero, session, barLoadout[act.barSlot]);
      rowTitle = `Slot ${act.barSlot + 1} · ${slottedInfo.name}`;
    }
    const renderKeyBtn = col => {
      const isListening = rebindingTarget && rebindingTarget.actionId === act.id && rebindingTarget.col === col;
      const code = pair[col] || '';
      const disp = isListening ? 'PRESS KEY…' : (code ? formatKeyCode(code, true) : '—');
      return `<button type="button" class="keycap-btn${isListening ? ' is-listening' : ''}${!code && !isListening ? ' is-empty' : ''}" data-rebind-key="${act.id}:${col}" data-rebind-label="${esc(rowTitle)}" data-tip-kicker="${col === 0 ? 'PRIMARY KEYBIND' : 'ALTERNATE KEYBIND'}" data-tip-title="${esc(rowTitle)}" data-tip-body="${esc(act.desc)} Click and press any key to assign (or Backspace to clear)." data-tip-accent="#48e5ff">${esc(disp)}</button>`;
    };
    return `<div class="rebind-row">
      <div class="rebind-lbl">
        <strong>${esc(rowTitle)}</strong>
      </div>
      <div class="rebind-keys">
        ${renderKeyBtn(0)}
        ${renderKeyBtn(1)}
      </div>
    </div>`;
  }).join('');

  openModal(
    `${def.name.toUpperCase()} · CONTROLS & ABILITY LOADOUT`,
    'Keyboard Bindings, Presets & Skill Slot Substitution',
    `<div class="card-box controls-preset-box">
       <div class="section-bar-head">
         <div>
           <h3 style="margin:0">Control Layout Presets</h3>
           <small style="color:var(--muted);font-size:11px">Switch instant keyboard layouts or customize individual keys &amp; ability slots below</small>
         </div>
         <div style="display:flex;gap:6px;flex-wrap:wrap">
           <button type="button" id="btn-reset-loadout" data-tip-kicker="RESTORE DEFAULT BAR" data-tip-title="Reset ${esc(def.name)} Action Bar" data-tip-body="Restores the default 9-slot ability order and Right-Click skill for your ${esc(def.name)}." data-tip-accent="#ffd166">↺ Reset Bar Slots</button>
           <button type="button" id="btn-reset-keybinds" data-tip-kicker="RESTORE DEFAULT KEYS" data-tip-title="Reset All Keyboard Bindings" data-tip-body="Restores the optimized Modern ARPG bindings (WASD/Arrows, 1–4 Skills/Ult, Space Evade, Enter Interact/Attack, 5–7 Belt)." data-tip-accent="#48e5ff">↺ Reset All Keys</button>
         </div>
       </div>
       <div class="preset-strip">${presetsHTML}</div>
     </div>

     <div class="card-box controls-bar-card">
       <div class="section-bar-head">
         <div>
           <h3 style="margin:0">Substitute Skills &amp; Abilities (${esc(def.name)})</h3>
           <small style="color:var(--muted);font-size:11px">Select any HUD Socket (or drag &amp; drop sockets directly, even on the live HUD!), then pick an ability below to substitute</small>
         </div>
         <span class="pts-pill has-pts">EDITING: ${esc(targetSlotTitle.toUpperCase())}</span>
       </div>
       <div class="bar-editor-strip">
         <div class="bar-editor-main">${slotButtonsHTML}</div>
         <div class="bar-editor-rmb">${rmbSocketHTML}</div>
       </div>
       <div class="ability-palette-grid">${paletteCardsHTML}</div>
     </div>

     <div class="card-box controls-rebind-card">
       <div class="section-bar-head">
         <div>
           <h3 style="margin:0">Keyboard Keybindings (Primary &amp; Alternate)</h3>
           <small style="color:var(--muted);font-size:11px">Click any keycap and press a new key · Assigning an in-use key automatically swaps with its prior slot</small>
         </div>
       </div>
       ${listeningBannerHTML}
       <div class="rebind-matrix-grid">
         <div class="rebind-col">
           <h4 class="rebind-group-head">Action Bar Hotkeys (Slots 1–9)</h4>
           ${renderRebindRows(['bar'])}
         </div>
         <div class="rebind-col">
           <h4 class="rebind-group-head">Movement, Combat &amp; Sanctum Screens</h4>
           ${renderRebindRows(['movement', 'tactical', 'screens'])}
         </div>
       </div>
     </div>

     <div class="row-actions">
       <button type="button" id="controls-done" class="primary">${playing ? 'BACK TO SANCTUM →' : 'SAVE &amp; DONE →'}</button>
       <button type="button" id="controls-open-help">OPERATIVE FIELD MANUAL [H]</button>
     </div>`,
    'controls'
  );
  $('modal-body').scrollTop = prevScroll;

  $('modal-body').querySelectorAll('[data-preset-id]').forEach(btn => {
    btn.onclick = () => {
      const pr = applyControlPreset(prefs, btn.dataset.presetId);
      rebindingTarget = null;
      savePrefs();
      sound.play('ui-select');
      renderClassSelector();
      syncHUD();
      toast(`CONTROL PRESET · ${pr.name.toUpperCase()}`);
      openControlsModal();
    };
  });

  $('btn-reset-keybinds').onclick = () => {
    applyControlPreset(prefs, 'modern');
    rebindingTarget = null;
    savePrefs();
    sound.play('skill-respec');
    renderClassSelector();
    syncHUD();
    toast('KEYBOARD BINDINGS RESTORED TO MODERN ARPG DEFAULTS');
    openControlsModal();
  };

  $('btn-reset-loadout').onclick = () => {
    resetClassBarLoadout(prefs, classId);
    rebindingTarget = null;
    savePrefs();
    sound.play('skill-respec');
    renderClassSelector();
    syncHUD();
    toast(`${def.name.toUpperCase()} ACTION BAR RESTORED TO DEFAULT`);
    openControlsModal(1);
  };

  let modalDragSlot = -1;
  $('modal-body').querySelectorAll('[data-bar-target]').forEach(btn => {
    const raw = btn.dataset.barTarget;
    const target = raw === 'rmb' ? 'rmb' : Number(raw);
    btn.onclick = () => {
      rebindingTarget = null;
      sound.play('ui-select');
      openControlsModal(target);
    };
    if (target !== 'rmb') {
      btn.addEventListener('dragstart', e => {
        modalDragSlot = target;
        btn.classList.add('is-dragging');
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', String(target));
        }
      });
      btn.addEventListener('dragend', () => {
        modalDragSlot = -1;
        btn.classList.remove('is-dragging');
      });
      btn.addEventListener('dragover', e => {
        e.preventDefault();
        btn.classList.add('drag-over');
      });
      btn.addEventListener('dragleave', () => btn.classList.remove('drag-over'));
      btn.addEventListener('drop', e => {
        e.preventDefault();
        btn.classList.remove('drag-over');
        const from = modalDragSlot >= 0 ? modalDragSlot : Number(e.dataTransfer?.getData('text/plain'));
        if (Number.isInteger(from) && from >= 0 && from < 9 && from !== target) {
          swapBarSlots(prefs, classId, from, target);
          savePrefs();
          sound.play('ui-select');
          renderClassSelector();
          syncHUD();
          toast(`SWAPPED SLOT ${from + 1} ⇄ SLOT ${target + 1}`);
          openControlsModal(target);
        }
      });
    }
  });

  $('modal-body').querySelectorAll('[data-ability-pick]').forEach(btn => {
    btn.onclick = () => {
      const abId = btn.dataset.abilityPick;
      rebindingTarget = null;
      const info = describeAbilityForHero(classId, hero, session, abId);
      if (selectedControlsSlot === 'rmb') {
        setRmbAbility(abId, true);
        openControlsModal('rmb');
      } else {
        const sIdx = Number(selectedControlsSlot);
        if (assignBarSlot(prefs, classId, sIdx, abId)) {
          savePrefs();
          sound.play('ui-select');
          renderClassSelector();
          syncHUD();
          toast(`${info.name.toUpperCase()} → SLOT ${sIdx + 1} [${formatActionCombo(prefs.keybinds, `slot${sIdx}`)}]`);
          openControlsModal(sIdx);
        }
      }
    };
  });

  $('modal-body').querySelectorAll('[data-quick-morph]').forEach(btn => {
    btn.onclick = () => {
      if (!session) return;
      const nid = btn.dataset.quickMorph;
      const nodeObj = findSkillNode(classId, nid);
      if (allocateHeroSkill(session, nid)) {
        sound.play('skill-learn');
        toast(`MORPH ATTUNED · ${nodeObj?.name?.toUpperCase() || ''}`);
        void persist();
        syncHUD();
        openControlsModal(selectedControlsSlot);
      }
    };
  });

  $('modal-body').querySelectorAll('[data-jump-tree]').forEach(btn => {
    btn.onclick = () => openSkillTree(btn.dataset.jumpTree);
  });

  $('modal-body').querySelectorAll('[data-rebind-key]').forEach(btn => {
    btn.onclick = () => {
      const [actId, colStr] = btn.dataset.rebindKey.split(':');
      const col = Number(colStr);
      if (rebindingTarget && rebindingTarget.actionId === actId && rebindingTarget.col === col) {
        rebindingTarget = null;
      } else {
        rebindingTarget = { actionId: actId, col, label: btn.dataset.rebindLabel || actId };
      }
      sound.play('ui-select');
      openControlsModal(selectedControlsSlot);
    };
  });

  $('controls-done').onclick = () => { paused = false; closeModal(); };
  $('controls-open-help').onclick = () => openHelp();
}

function openHelp() {
  paused = playing;
  const kb = prefs.keybinds;
  openModal(
    'OPERATIVE FIELD MANUAL',
    'Tri-Modal Controls & Combat Codex',
    `<div class="modal-grid help-grid">
       <div class="card-box help-card">
         <span class="eyebrow">MODE 01 · ZERO MOUSE REQUIRED</span>
         <h3>⌨ Keyboard-Only Mastery</h3>
         <p class="help-body">
           <b>Move:</b> <kbd>WASD</kbd> or <kbd>Arrows</kbd> · <b>Smart Interact &amp; Attack:</b> <kbd>${esc(formatPromptGlyph(kb, 'interact'))}</kbd> or <kbd>${esc(formatActionCombo(kb, 'slot0'))}</kbd><br>
           <b>Skills 1–3:</b> <kbd>${esc(formatActionCombo(kb, 'slot1'))}</kbd>, <kbd>${esc(formatActionCombo(kb, 'slot2'))}</kbd>, <kbd>${esc(formatActionCombo(kb, 'slot3'))}</kbd> · <b>Ultimate:</b> <kbd>${esc(formatActionCombo(kb, 'slot4'))}</kbd><br>
           <b>Evade:</b> <kbd>${esc(formatActionCombo(kb, 'slot5'))}</kbd> · <b>Stims/Portal:</b> <kbd>${esc(formatActionCombo(kb, 'slot6'))}</kbd> <kbd>${esc(formatActionCombo(kb, 'slot7'))}</kbd> <kbd>${esc(formatActionCombo(kb, 'slot8'))}</kbd><br>
           <b>Target Lock:</b> <kbd>[</kbd> <kbd>]</kbd> · <b>Screens:</b> <kbd>${esc(formatActionCombo(kb, 'inventory'))}</kbd> Gear · <kbd>${esc(formatActionCombo(kb, 'skills'))}</kbd> Tree · <kbd>${esc(formatActionCombo(kb, 'controls'))}</kbd> Keys &amp; Slots
         </p>
       </div>
       <div class="card-box help-card">
         <span class="eyebrow">MODE 02 · ONE-HANDED ARPG</span>
         <h3>🖱 Mouse-Only Mastery</h3>
         <p class="help-body">
           <b>Left-Click (Tap or Hold):</b> Walk, chase &amp; attack foes, smash casks, or click any floating 3D station/chest/loot plaque!<br>
           <b>Right-Click:</b> Cast bound RMB ability (auto-weaves Primary Attack while cooling down)<br>
           <b>Scroll Wheel / Right-Click HUD Socket:</b> Bind any ability socket to RMB!<br>
           <b>Middle-Click / Mouse Back:</b> Tactical Evade · <b>Drag HUD Socket:</b> Swap ability slots!
         </p>
       </div>
       <div class="card-box help-card">
         <span class="eyebrow">MODE 03 · TWIN-INPUT PRECISION</span>
         <h3>⚔ Hybrid WASD + Mouse</h3>
         <p class="help-body">
           <b>360° Strafe &amp; Fire:</b> Hold <kbd>WASD</kbd> to kite in any direction while tapping or holding <b>Left-Click</b> to fire aimed attacks without stopping!<br>
           <b>Cursor-Aimed Spells:</b> Press <b>Right-Click</b>, <kbd>1–4</kbd> (<kbd>Q/E/R/X</kbd>) toward cursor · <kbd>Space</kbd> Evade · <kbd>Shift+Click</kbd> Stand-ground
         </p>
       </div>
       <div class="card-box help-card">
         <span class="eyebrow">MODE 04 · CONSOLE GAMEPAD</span>
         <h3>🎮 DualSense / Xbox / Deck</h3>
         <p class="help-body">
           <b>Left Stick:</b> Move · <b>Right Stick:</b> Twin-Stick Aim · <b>R3 / L1+R1:</b> Awakening<br>
           <b>✕/A:</b> Interact / Attack · <b>□/X/R2:</b> Combo Attack · <b>◯/B:</b> Cyber-Step Evade<br>
           <b>△/Y, L1/LB, R1/RB:</b> Class Skills 1–3 · <b>D-Pad:</b> ▲ Stim, ▼ Cell, ◀ Town, ▶ Warp · <b>L3:</b> Gear
         </p>
       </div>
     </div>
     <div class="card-box codex-mechanics-strip">
       <h3>Sanctum Combat &amp; Progression Mechanics <small style="font-weight:400;color:var(--muted);font-family:inherit">(Hover any badge for details)</small></h3>
       <div class="doc-pill-row">
         <span class="doc-mini-pill" style="--pill-col:#f0c35a" data-tip-kicker="WEAPON CADENCE" data-tip-title="3-Hit Combo Finisher" data-tip-body="Every 3rd consecutive Primary Attack unleashes an amplified 1.65× Finisher strike with expanded AoE cleave.">⚔ 3-Hit Combo Finisher</span>
         <span class="doc-mini-pill" style="--pill-col:#38e8ff" data-tip-kicker="PERFECT TIMING" data-tip-title="Perfect Evade Counter-Crit" data-tip-body="Dodging through an enemy strike with Cyber-Step restores +16 Astral Flux and guarantees your next hit is a 100% Critical Strike!">✦ Perfect Evade Counter-Crit</span>
         <span class="doc-mini-pill" style="--pill-col:#48e5ff" data-tip-kicker="ACTION BAR CUSTOMIZATION [B]" data-tip-title="Drag-and-Drop Ability Substitution &amp; Key Rebinding" data-tip-body="Drag any socket on the HUD Action Bar to swap slots instantly, Right-Click any socket to bind it to RMB, or press B to rebind any key.">⌨ Custom Keys &amp; Slots</span>
         <span class="doc-mini-pill" style="--pill-col:#c266ff" data-tip-kicker="SKILL CONSTELLATION [K]" data-tip-title="Free Morph &amp; Ascension Swapping" data-tip-body="Unlocking either Morph in a skill spire lets you swap between Morph A and Morph B anytime for 0 Mastery Points. Full Constellation resets are also 100% free!">✵ Free Morph Swaps</span>
         <span class="doc-mini-pill" style="--pill-col:#ff9b38" data-tip-kicker="CHROME FORGE" data-tip-title="Anvil Tempering (+1 to +10)" data-tip-body="Visit Kael’s Chrome Armory in Town to temper any equipped relic up to +10, permanently boosting all its affixes by +8% per rank.">⚒ +10 Relic Tempering</span>
         <span class="doc-mini-pill" style="--pill-col:#3dff9e" data-tip-kicker="BOSS MILESTONES" data-tip-title="Sovereign Vaults (Every 5th Floor)" data-tip-body="Floors 5, 10, 15... host an Abyssal Sovereign boss! Defeating them drops high-rarity relics and grants +1 bonus Mastery Point on milestone clears.">★ Sovereign Boss Vaults</span>
       </div>
     </div>
     <div class="row-actions">
       <button type="button" id="help-done" class="primary">GOT IT →</button>
       <button type="button" id="help-open-controls" data-tip-kicker="CUSTOMIZE KEYS &amp; SLOTS · [B]" data-tip-title="Open Keybindings &amp; Action Bar Editor" data-tip-body="Rebind any keyboard shortcut or substitute abilities across your 9 HUD slots and Right-Click." data-tip-accent="#48e5ff">⌨ CUSTOMIZE CONTROLS &amp; SLOTS</button>
     </div>`,
    'help'
  );
  $('help-done').onclick = () => { paused = false; closeModal(); };
  if ($('help-open-controls')) $('help-open-controls').onclick = () => openControlsModal();
}

function openRankings() {
  checkpoint();
  analytics.track('feature_used', { feature: 'leaderboard' });
  if (rankings) {
    closeModal(false);
    rankings.open('cyber-sanctum');
  } else {
    const recs = recordsFromState(progress);
    openModal(
      'PERSONAL SANCTUM RECORDS',
      'Your Best Operatives',
      `<p style="font-size:12.5px;color:var(--muted)">Signed-in personal bests publish automatically to the shared Top-100 boards when connected.</p>
       <div class="modal-grid">
         <div class="card-box" data-tip-kind="footer" data-tip-arg="renown"><h3>Best Renown</h3><strong style="font-size:18px;color:var(--gold)">${fmt(recs.renown)} pts</strong></div>
         <div class="card-box" data-tip-kind="footer" data-tip-arg="renown"><h3>Deepest Breach</h3><strong style="font-size:18px;color:var(--cyan)">Floor ${recs.depth}</strong></div>
         <div class="card-box" data-tip-kind="footer" data-tip-arg="renown"><h3>Foes Vanquished</h3><strong style="font-size:18px;color:var(--green)">${fmt(recs.slain)}</strong></div>
       </div>
       <div class="row-actions"><button type="button" id="rank-close" class="primary">CLOSE</button></div>`,
      'rankings'
    );
    $('rank-close').onclick = () => { paused = false; closeModal(); };
  }
}

function handleInteract(allowWalk = true, smartCombatFallback = false) {
  if (!playing || !session || $('modal').open) return false;
  const foeClose = smartCombatFallback && session.world.zone === 'dungeon' &&
    session.world.monsters.some(m => m.hp > 0 && Math.hypot(m.x - session.player.x, m.y - session.player.y) < 5.2);

  if (smartCombatFallback && foeClose && !session.nearbyLoot && session.nearbyStation?.kind === 'stairs-up') {
    smartInteractAttackHeld = true;
    const evs = [];
    if (performPrimaryAttack(session, evs)) pulseAnimClass(findHudButtonForAbility('primary'), 'skill-cast-pop', 220);
    evs.forEach(dispatchCombatEventFeedback);
    syncHUD();
    return true;
  }

  if (!session.nearbyLoot && !session.nearbyStation && allowWalk) {
    const searchRadius = session.world.zone === 'town' ? 5.2 : 3.2;
    const near = findNearestInteractable(session, searchRadius);
    const ignoreExitStairs = smartCombatFallback && near?.type === 'station' && near.id === 'stairs-up';
    if (near && !ignoreExitStairs) {
      inputState.chaseTargetId = null;
      inputState.chasePropId = null;
      inputState.walkTo = { x: near.x, y: near.y };
      inputState.pendingInteract = { type: near.type, id: near.id };
      sound.play('ui-select');
      return true;
    }
    if (smartCombatFallback && session.world.zone === 'dungeon' && active()) {
      smartInteractAttackHeld = true;
      const evs = [];
      if (performPrimaryAttack(session, evs)) pulseAnimClass(findHudButtonForAbility('primary'), 'skill-cast-pop', 220);
      evs.forEach(dispatchCombatEventFeedback);
      syncHUD();
      return true;
    }
    return false;
  }
  const evs = [];
  const kind = triggerContextAction(session, evs);
  for (const ev of evs) sound.play(ev);
  if (kind === 'healer') openHealer();
  else if (kind === 'armory') openArmory();
  else if (kind === 'stash') openInventory();
  else if (kind === 'waypoint') openWaypoints();
  else if (kind === 'dungeon-gate' || kind === 'town-portal' || kind === 'stairs-down' || kind === 'stairs-up' || kind === 'town') {
    if (session.world.zone === 'dungeon') {
      analytics.track('sanctum_action', { action: 'descend', mode: progress.activeClass, depth: session.world.floor });
    } else {
      analytics.track('sanctum_action', { action: 'portal', mode: progress.activeClass, depth: 0 });
    }
    checkpoint();
    void persist();
    syncHUD();
    announceZoneArrival();
  } else if (kind) {
    void persist();
    syncHUD();
  }
}

function applyProgress(value) {
  clearInput();
  progress = value && validState(value) ? normalizeState(clone(value)) : emptyState();
  playing = false;
  paused = false;
  runActive = false;
  session = null;
  closeModal(false);
  renderClassSelector();
  syncHUD();
}

async function resetProgress() {
  if (!saves || resetting) return;
  checkpoint();
  await scores?.checkpoint({ immediate: true });
  const uid = saves.uid;
  const epoch = saves.epoch;
  resetting = true;
  try {
    await pendingSave;
    if (uid !== saves.uid || epoch !== saves.epoch) throw new Error('Account changed. Review reset again.');
    await saves.reset();
    if (uid !== saves.uid || epoch !== saves.epoch) throw new Error('Account changed. Review reset again.');
    analytics.track('feature_used', { feature: 'progress_reset' });
    applyProgress(null);
    if (!uid) {
      try { localStorage.removeItem(guestKey); } catch { }
    }
  } finally {
    resetting = false;
    syncHUD();
  }
}

function saveStatus(s) {
  const labels = {
    loading: 'OPENING SANCTUM VAULT…',
    local: 'SAVED ON THIS DEVICE',
    queued: 'SAVED LOCALLY · CLOUD QUEUED',
    sending: 'SYNCING SANCTUM VAULT…',
    synced: s.uid ? 'VAULT SYNCED TO ACCOUNT' : 'SAVED ON THIS DEVICE',
    offline: 'SAVED LOCALLY · OFFLINE',
    conflict: 'SAVE CHOICE WAITING · OPEN ACCOUNT',
    candidate: 'CLOUD VAULT AVAILABLE · OPEN ACCOUNT',
    choice: 'SAVE CHOICE WAITING · OPEN ACCOUNT',
    unverified: 'VERIFY EMAIL TO SYNC',
    'profile-required': 'CHOOSE DISPLAY NAME TO SYNC',
    unsupported: 'NEWER SAVE PRESERVED · UPDATE REQUIRED',
    'session-only': 'SESSION ONLY · KEEP THIS TAB OPEN',
  };
  $('save-status').textContent = s.durable === false ? 'SESSION ONLY · KEEP THIS TAB OPEN' : labels[s.kind] || 'OPEN ACCOUNT FOR SAVE DETAILS';
}

async function connectPlatform() {
  try {
    const sdk = await import('./arcade-sdk.js');
    saves = sdk.createGameSaves({
      gameId: 'cyber-sanctum',
      schemaVersion: 1,
      validate: validState,
      merge: mergeRecords,
      onApply: applyProgress,
      onStatus: saveStatus,
      onIdentity: state => {
        identityLoading = state.loading;
        applyProgress(state.loading ? null : state.snapshot);
      },
    });
    scores = sdk.createGameScores({
      saves,
      sample: () => (identityLoading || resetting ? null : recordsFromState(capture())),
      isPlaying: () => active(),
    });
    const openChange = open => {
      platformPaused = open;
      clearInput();
      sound.update(false);
      if (open && playing && session) {
        checkpoint();
        void persist();
      }
      syncHUD();
    };
    sdk.mountGameMenu({
      gameId: 'cyber-sanctum',
      title: 'Cyber Sanctum',
      accountApi: saves.auth,
      container: $('account-menu'),
      saves,
      progress: { reset: resetProgress },
      saveHint: 'All five operative classes, equipped relics, stash loot and unlocked waypoints sync together.',
      saveSummary: s => {
        const h = s.heroes?.[s.activeClass];
        const def = CLASS_DEFS[s.activeClass] || CLASS_DEFS.technomancer;
        const r = recordsFromState(s);
        return h ? `${def.name} Lv.${h.level} · Deepest Floor ${r.depth} · ${fmt(r.renown)} renown` : 'Ready in Sanctum Plaza';
      },
      formatAllTime: r => `${fmt(r.renown || 0)} renown · Floor ${r.depth || 0} · ${fmt(r.slain || 0)} foes`,
      saveDetails: 'Each of the five classes keeps its own level, attributes, equipped cyber-relics, backpack and unlocked Astral Waypoints. Signed-in personal bests survive gameplay resets.',
      resetDescription: 'Clear all five Cyber Sanctum operatives and stash items. Signed-in leaderboard bests remain.',
      resetScope: () => (saves.uid ? 'Cyber Sanctum operatives in my account' : 'Cyber Sanctum guest progress on this device'),
      resetContext: () => 'Audio preferences, account bests and other arcade games remain.',
      hasActiveRun: () => playing && session?.world.zone === 'dungeon',
      beforeNavigate: async () => {
        checkpoint();
        await persist();
        await saves.flush();
      },
      onOpenChange: openChange,
    });
    $('account-fallback')?.remove();
    rankings = sdk.mountLeaderboards({
      games: [{ id: 'cyber-sanctum', title: 'Cyber Sanctum', hostingPath: '/cyber-sanctum/' }],
      loadSummary: () => saves.auth.leaderboardSummary(),
      loadBoard: id => saves.auth.leaderboard(id),
      onOpenChange: openChange,
    });
    await saves.open(hasGuestProgress(guestSeed) ? guestSeed : null);
  } catch {
    identityLoading = false;
    if (saves) {
      saves.blocked = true;
      $('save-status').textContent = 'ACCOUNT UNAVAILABLE · SESSION ONLY';
    } else {
      progress = clone(guestSeed);
      $('save-status').textContent = invalidGuest ? 'UNRECOGNIZED SAVE · SESSION ONLY' : 'LOCAL SANCTUM · READY';
    }
    renderClassSelector();
    syncHUD();
  }
}

// UI Button Bindings
$('btn-enter').onclick = enterGame;
$('btn-help').onclick = openHelp;
if ($('btn-welcome-controls')) $('btn-welcome-controls').onclick = () => openControlsModal();
$('btn-rankings').onclick = openRankings;
$('btn-settings').onclick = openPauseMenu;
$('btn-menu').onclick = openPauseMenu;
$('btn-hero').onclick = openInventory;
if ($('btn-skills')) $('btn-skills').onclick = () => openSkillTree();
$('btn-waypoints').onclick = openWaypoints;
if ($('btn-controls')) $('btn-controls').onclick = () => openControlsModal();
if ($('control-hint')) $('control-hint').onclick = () => openControlsModal();
$('btn-interact').onclick = () => handleInteract(true, false);
$('btn-sound').onclick = () => { sound.set('muted', !sound.settings.muted); syncHUD(); };
$('btn-fullscreen').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
    else toast('Fullscreen is unavailable in this browser.');
  } catch {
    toast('Fullscreen is unavailable in this browser.');
  }
};
document.addEventListener('fullscreenchange', () => {
  $('btn-fullscreen').setAttribute('aria-label', document.fullscreenElement ? 'Exit fullscreen' : 'Enter fullscreen');
  renderer.resize();
});

$('modal-close').onclick = () => {
  if (modalKind === 'defeat') return;
  paused = false;
  closeModal();
};
$('modal').addEventListener('cancel', e => {
  e.preventDefault();
  if (rebindingTarget) {
    rebindingTarget = null;
    sound.play('ui-close');
    if (modalKind === 'controls') openControlsModal(selectedControlsSlot);
    return;
  }
  if (modalKind === 'defeat') return;
  paused = false;
  closeModal();
});
$('modal').addEventListener('pointerdown', e => {
  if (e.target === $('modal') && modalKind !== 'defeat') {
    paused = false;
    closeModal();
  }
});

function navigateModalFocus(dx, dy) {
  const modalEl = $('modal');
  if (!modalEl.open) return false;
  const items = Array.from(modalEl.querySelectorAll('button:not([disabled]), input:not([disabled])'))
    .filter(el => el.offsetParent !== null);
  if (!items.length) return false;
  const cur = document.activeElement;
  const curIdx = items.indexOf(cur);
  let target = null;

  if (curIdx < 0) {
    target = items.find(el => el.id !== 'modal-close') || items[0];
  } else {
    const cr = cur.getBoundingClientRect();
    const cx = cr.left + cr.width * 0.5;
    const cy = cr.top + cr.height * 0.5;
    let bestScore = Infinity;
    for (const cand of items) {
      if (cand === cur) continue;
      const r = cand.getBoundingClientRect();
      const tx = r.left + r.width * 0.5;
      const ty = r.top + r.height * 0.5;
      const vx = tx - cx;
      const vy = ty - cy;
      const along = vx * dx + vy * dy;
      if (along <= 4) continue;
      const perp = Math.abs(vx * dy - vy * dx);
      const score = along + perp * 2.25;
      if (score < bestScore) {
        bestScore = score;
        target = cand;
      }
    }
    if (!target) {
      const step = dx + dy >= 0 ? 1 : -1;
      target = items[(curIdx + step + items.length) % items.length];
    }
  }

  if (!target) return false;
  items.forEach(el => el.classList.remove('gamepad-focus'));
  target.classList.add('gamepad-focus');
  target.focus({ preventScroll: false });
  target.scrollIntoView?.({ block: 'nearest' });
  sound.play('ui-select');

  if (modalKind === 'skills' && target.dataset.skillNode && target.dataset.skillNode !== selectedSkillNode) {
    openSkillTree(target.dataset.skillNode);
  }
  return true;
}

function getDesiredWorldMove() {
  const kx = (isActionKeyHeld('moveRight') ? 1 : 0) - (isActionKeyHeld('moveLeft') ? 1 : 0);
  const ky = (isActionKeyHeld('moveDown') ? 1 : 0) - (isActionKeyHeld('moveUp') ? 1 : 0);
  const rawX = Math.abs(inputState.stickX) > 0.05 ? inputState.stickX : Math.abs(gamepadState.moveX) > 0.05 ? gamepadState.moveX : kx;
  const rawY = Math.abs(inputState.stickY) > 0.05 ? inputState.stickY : Math.abs(gamepadState.moveY) > 0.05 ? gamepadState.moveY : ky;
  return renderer.screenVecToWorld(rawX, rawY);
}

function dispatchCombatEventFeedback(ev) {
  sound.play(ev);
  if (ev === 'combo-finisher') triggerRumble(0.42, 0.35, 75);
  else if (ev === 'perfect-evade') {
    pulseVignette('flash-gold', 260);
    triggerRumble(0.65, 0.25, 95);
  } else if (ev === 'shield-break') {
    triggerRumble(0.55, 0.5, 90);
  } else if (ev === 'player-hit') {
    pulseVignette('flash-hit', 220);
    triggerRumble(0.5, 0.78, 125);
  } else if (ev === 'mythic-drop' && session?.lastDropHerald) {
    pulseVignette('flash-gold', 420);
    triggerRumble(0.75, 0.62, 220);
    showZoneCinematic(
      `${session.lastDropHerald.tier.toUpperCase()} RELIC MANIFESTED`,
      session.lastDropHerald.name.toUpperCase(),
      'CLAIM YOUR RELIC BEFORE DESCENDING',
      session.lastDropHerald.color,
      3000
    );
  }
}

function cycleSelectedClass(delta) {
  const idx = CLASSES.indexOf(progress.activeClass);
  const next = CLASSES[(idx + delta + CLASSES.length) % CLASSES.length];
  progress.activeClass = next;
  sound.play('ui-select');
  renderClassSelector();
  syncHUD();
  $('btn-enter')?.focus({ preventScroll: true });
}

function pollGamepad(now) {
  const pads = getActiveGamepads();
  const pad = pads[0] || null;
  gamepadConnected = Boolean(pad);
  gamepadLabel = pad ? pad.id || '' : '';
  if (!pad) {
    gamepadState.moveX = 0;
    gamepadState.moveY = 0;
    gamepadState.holdAttack = false;
    gamepadState.holdStandGround = false;
    gamepadState.aimActive = false;
    gamepadState.prevButtons = [];
    return;
  }

  let lx = pad.axes?.[0] || 0;
  let ly = pad.axes?.[1] || 0;
  const lMag = Math.hypot(lx, ly);
  if (lMag < 0.16) {
    lx = 0;
    ly = 0;
  } else {
    const scaled = Math.min(1, (lMag - 0.16) / 0.84);
    lx = (lx / lMag) * scaled;
    ly = (ly / lMag) * scaled;
  }

  const rx = pad.axes?.[2] || 0;
  const ry = pad.axes?.[3] || 0;
  const rMag = Math.hypot(rx, ry);

  const btns = Array.from({ length: Math.max(16, pad.buttons?.length || 0) }, (_, i) => {
    const b = pad.buttons?.[i];
    return Boolean(b && (b.pressed || b.value > 0.42));
  });
  const justPressed = i => Boolean(btns[i] && !gamepadState.prevButtons[i]);
  const anyPadInput = lMag >= 0.18 || rMag >= 0.22 || btns.some(Boolean);

  if (anyPadInput) {
    hasWindowFocus = true;
    void sound.unlock();
    const brand = detectGamepadBrand(pad.id);
    if (inputDevice !== brand) {
      inputDevice = brand;
      syncHUD();
    }
  }

  if (platformPaused || privacyPaused || identityLoading || resetting) {
    gamepadState.prevButtons = btns;
    return;
  }

  // 1. Modal <dialog> Navigation
  if ($('modal').open) {
    gamepadState.moveX = 0;
    gamepadState.moveY = 0;
    gamepadState.holdAttack = false;
    if (justPressed(1) || justPressed(9)) {
      if (modalKind !== 'defeat') {
        paused = false;
        closeModal();
      }
      gamepadState.prevButtons = btns;
      return;
    }
    const items = Array.from($('modal').querySelectorAll('button:not([disabled]), input:not([disabled])')).filter(el => el.offsetParent !== null);
    const cur = document.activeElement;
    if (cur?.tagName === 'INPUT' && cur.type === 'range' && (justPressed(14) || justPressed(15) || (Math.abs(lx) > 0.55 && now > gamepadState.navCooldownUntil))) {
      const step = justPressed(14) || lx < -0.55 ? -8 : 8;
      cur.value = String(Math.max(0, Math.min(100, Number(cur.value) + step)));
      cur.dispatchEvent(new Event('input', { bubbles: true }));
      sound.play('ui-select');
      gamepadState.navCooldownUntil = now + 150;
      gamepadState.prevButtons = btns;
      return;
    }
    const navPrev = justPressed(12) || justPressed(14) || ((ly < -0.55 || lx < -0.55) && now > gamepadState.navCooldownUntil);
    const navNext = justPressed(13) || justPressed(15) || ((ly > 0.55 || lx > 0.55) && now > gamepadState.navCooldownUntil);
    if ((navPrev || navNext) && items.length) {
      const curIdx = items.indexOf(cur);
      const nextIdx = curIdx < 0 ? 0 : (curIdx + (navNext ? 1 : -1) + items.length) % items.length;
      items.forEach(el => el.classList.remove('gamepad-focus'));
      const target = items[nextIdx];
      target.classList.add('gamepad-focus');
      target.focus({ preventScroll: false });
      target.scrollIntoView?.({ block: 'nearest' });
      sound.play('ui-select');
      gamepadState.navCooldownUntil = now + 185;
    } else if (justPressed(0) && cur && $('modal').contains(cur)) {
      if (cur.tagName === 'INPUT' && cur.type === 'checkbox') {
        cur.checked = !cur.checked;
        cur.dispatchEvent(new Event('input', { bubbles: true }));
        sound.play('ui-select');
      } else {
        cur.click();
      }
    }
    gamepadState.prevButtons = btns;
    return;
  }

  // 2. Title Screen Operative Selection
  if (!playing) {
    const prevCls = justPressed(14) || justPressed(12) || justPressed(4) || (lx < -0.55 && now > gamepadState.navCooldownUntil);
    const nextCls = justPressed(15) || justPressed(13) || justPressed(5) || (lx > 0.55 && now > gamepadState.navCooldownUntil);
    if (prevCls || nextCls) {
      cycleSelectedClass(nextCls ? 1 : -1);
      gamepadState.navCooldownUntil = now + 220;
    } else if (justPressed(0) || justPressed(9)) {
      enterGame();
    } else if (justPressed(3)) {
      openHelp();
    } else if (justPressed(2)) {
      openRankings();
    }
    gamepadState.prevButtons = btns;
    return;
  }

  // 3. Active Dungeon & Town Gameplay
  if (!session || session.defeated) {
    gamepadState.prevButtons = btns;
    return;
  }

  gamepadState.moveX = lx;
  gamepadState.moveY = ly;
  if (lMag >= 0.16) {
    inputState.walkTo = null;
    inputState.chaseTargetId = null;
    inputState.pendingInteract = null;
  }

  if (rMag >= 0.22) {
    gamepadState.aimActive = true;
    const aimVec = renderer.screenVecToWorld(rx / rMag, ry / rMag);
    inputState.aimExplicit = true;
    inputState.aimWorldX = session.player.x + aimVec.x * 4.2;
    inputState.aimWorldY = session.player.y + aimVec.y * 4.2;
  } else if (inputDevice !== 'kbm') {
    gamepadState.aimActive = false;
    inputState.aimExplicit = false;
  }

  gamepadState.holdStandGround = Boolean(btns[6]);
  const hasContext = Boolean(session.nearbyLoot || session.nearbyStation);

  if (justPressed(0)) {
    if (hasContext) {
      handleInteract(true, false);
    } else if (active()) {
      const evs = [];
      if (performPrimaryAttack(session, evs)) pulseAnimClass(findHudButtonForAbility('primary'), 'skill-cast-pop', 220);
      evs.forEach(dispatchCombatEventFeedback);
      syncHUD();
    }
  }
  gamepadState.holdAttack = Boolean(btns[2] || btns[7] || (btns[0] && !hasContext));

  if (justPressed(1)) {
    if (mapExpanded) {
      mapExpanded = false;
      sound.play('ui-close');
    } else {
      triggerEvade(true);
    }
  }
  const ultChord = btns[4] && btns[5] && (!gamepadState.prevButtons[4] || !gamepadState.prevButtons[5]);
  if (justPressed(3)) triggerSkill(0, true);
  if (ultChord || justPressed(11)) {
    triggerUltimate(true);
  } else {
    if (justPressed(4)) triggerSkill(1, true);
    if (justPressed(5)) triggerSkill(2, true);
  }
  if (justPressed(8)) {
    mapExpanded = !mapExpanded;
    sound.play('ui-select');
  }
  if (justPressed(9)) openPauseMenu();
  if (justPressed(10)) openInventory();
  if (justPressed(12)) triggerPotion('hp', true);
  if (justPressed(13)) triggerPotion('flux', true);
  if (justPressed(14)) triggerTownPortal();
  if (justPressed(15)) openWaypoints();

  gamepadState.prevButtons = btns;
}

function triggerEvade(allowBuffer = true) {
  if (!active()) return false;
  const mv = getDesiredWorldMove();
  const evs = [];
  if (performEvade(session, mv.x, mv.y, evs)) {
    inputState.walkTo = null;
    inputState.chaseTargetId = null;
    inputState.pendingInteract = null;
    pulseAnimClass(findHudButtonForAbility('evade'), 'skill-cast-pop', 220);
    evs.forEach(dispatchCombatEventFeedback);
    syncHUD();
    return true;
  }
  if (allowBuffer && (session.player.evadeLock <= 0.24 || (session.player.evadeCharges < 1 && session.player.evadeRecharge <= 0.26))) {
    bufferedAction = { kind: 'evade', until: performance.now() + 180 };
  }
  return false;
}

function triggerSkill(slotIndex, allowBuffer = true) {
  if (!active()) return false;
  const evs = [];
  if (castClassSkill(session, slotIndex, evs)) {
    pulseAnimClass(findHudButtonForAbility(`skill-${slotIndex}`), 'skill-cast-pop', 240);
    evs.forEach(dispatchCombatEventFeedback);
    syncHUD();
    return true;
  }
  if (allowBuffer && session.player.cooldowns[slotIndex] > 0 && session.player.cooldowns[slotIndex] <= 0.28) {
    bufferedAction = { kind: 'skill', slot: slotIndex, until: performance.now() + 180 };
  }
  return false;
}

function triggerUltimate(allowBuffer = true) {
  if (!active()) return false;
  const hero = progress.heroes[session.classId];
  if (ensureHeroSkillTree(hero).ultCore < 1) {
    openSkillTree('ult_core');
    return false;
  }
  const evs = [];
  if (castUltimateSkill(session, evs)) {
    pulseAnimClass(findHudButtonForAbility('ult'), 'skill-cast-pop', 280);
    pulseVignette('flash-gold', 340);
    triggerRumble(0.75, 0.85, 210);
    evs.forEach(dispatchCombatEventFeedback);
    syncHUD();
    return true;
  }
  if (allowBuffer && (session.player.ultCd || 0) > 0 && session.player.ultCd <= 0.3) {
    bufferedAction = { kind: 'ult', until: performance.now() + 190 };
  }
  return false;
}

function triggerPotion(kind, allowBuffer = true) {
  if (!active()) return false;
  if (usePotion(session, kind)) {
    pulseAnimClass(findHudButtonForAbility(kind === 'hp' ? 'hp-pot' : 'flux-pot'), 'skill-cast-pop', 240);
    sound.play(kind === 'hp' ? 'heal' : 'shrine');
    void persist();
    syncHUD();
    return true;
  }
  if (allowBuffer && session.player.potCd > 0 && session.player.potCd <= 0.25) {
    bufferedAction = { kind: 'potion', potKind: kind, until: performance.now() + 180 };
  }
  return false;
}

function triggerTownPortal() {
  if (!active() || !session) return false;
  const hero = progress.heroes[session.classId];
  if (session.world.zone === 'dungeon') {
    pulseAnimClass(findHudButtonForAbility('portal'), 'skill-cast-pop', 240);
    returnToTown(session, { createPortal: true });
    sound.play('portal');
    analytics.track('sanctum_action', { action: 'portal', mode: progress.activeClass, depth: 0 });
    toast('RIFT PORTAL OPENED · REST & SHOP IN TOWN');
    checkpoint();
    void persist();
    syncHUD();
    announceZoneArrival();
    return true;
  }
  if (hero.portalFloor > 0) {
    pulseAnimClass(findHudButtonForAbility('portal'), 'skill-cast-pop', 240);
    const f = enterDungeonFloor(session, hero.portalFloor, { viaPortal: true });
    sound.play('enter-dungeon');
    analytics.track('sanctum_action', { action: 'descend', mode: progress.activeClass, depth: f });
    checkpoint();
    void persist();
    syncHUD();
    announceZoneArrival();
    return true;
  }
  return false;
}

function withSmartHudAim(fn, forEvade = false) {
  if (!session) return fn();
  const prevExplicit = session.aimExplicit;
  const prevInputExplicit = inputState.aimExplicit;
  session.aimExplicit = false;
  inputState.aimExplicit = false;
  if (forEvade && session.world.zone === 'dungeon' && !isKeyboardMoving()) {
    const p = session.player;
    let threat = null;
    let bestD = 2.6;
    for (const m of session.world.monsters) {
      if (m.hp <= 0) continue;
      const d = Math.hypot(m.x - p.x, m.y - p.y);
      if (d < bestD) {
        bestD = d;
        threat = m;
      }
    }
    if (threat && bestD > 0.05) {
      p.facingX = (p.x - threat.x) / bestD;
      p.facingY = (p.y - threat.y) / bestD;
    }
  }
  try {
    return fn();
  } finally {
    session.aimExplicit = prevExplicit;
    inputState.aimExplicit = prevInputExplicit;
  }
}

function triggerAbilityById(abilityId, { allowBuffer = true, fromHud = false } = {}) {
  if (!active() || !session) return false;
  const run = fn => (fromHud ? withSmartHudAim(fn, abilityId === 'evade') : fn());
  if (abilityId === 'primary') {
    return run(() => {
      const evs = [];
      const ok = performPrimaryAttack(session, evs);
      if (ok) pulseAnimClass(findHudButtonForAbility('primary'), 'skill-cast-pop', 220);
      evs.forEach(dispatchCombatEventFeedback);
      syncHUD();
      return ok;
    });
  }
  if (abilityId === 'skill-0') return run(() => triggerSkill(0, allowBuffer));
  if (abilityId === 'skill-1') return run(() => triggerSkill(1, allowBuffer));
  if (abilityId === 'skill-2') return run(() => triggerSkill(2, allowBuffer));
  if (abilityId === 'ult') return run(() => triggerUltimate(allowBuffer));
  if (abilityId === 'evade') return run(() => triggerEvade(allowBuffer));
  if (abilityId === 'hp-pot') return triggerPotion('hp', allowBuffer);
  if (abilityId === 'flux-pot') return triggerPotion('flux', allowBuffer);
  if (abilityId === 'portal') return triggerTownPortal();
  return false;
}

// Dynamic HUD Action Bar Buttons: Click to Cast, Right-Click to Bind RMB, Drag-and-Drop to Swap Slots!
BAR_SLOT_IDS.forEach((domId, slotIdx) => {
  const btn = $(domId);
  if (!btn) return;
  btn.draggable = true;
  btn.onclick = () => {
    if (!active() || !session) return;
    const abId = getClassBarLoadout(prefs, session.classId)[slotIdx];
    triggerAbilityById(abId, { allowBuffer: true, fromHud: true });
  };
  btn.addEventListener('contextmenu', e => {
    e.preventDefault();
    if (!playing || !session) return;
    const abId = getClassBarLoadout(prefs, session.classId)[slotIdx];
    setRmbAbility(abId, true);
  });
  btn.addEventListener('dragstart', e => {
    draggedHudSlot = slotIdx;
    btn.classList.add('is-dragging');
    tooltip.hide();
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', String(slotIdx));
    }
  });
  btn.addEventListener('dragend', () => {
    draggedHudSlot = -1;
    btn.classList.remove('is-dragging');
    BAR_SLOT_IDS.forEach(id => $(id)?.classList.remove('drag-over'));
  });
  btn.addEventListener('dragover', e => {
    e.preventDefault();
    if (draggedHudSlot !== slotIdx) btn.classList.add('drag-over');
  });
  btn.addEventListener('dragleave', () => btn.classList.remove('drag-over'));
  btn.addEventListener('drop', e => {
    e.preventDefault();
    btn.classList.remove('drag-over');
    const from = draggedHudSlot >= 0 ? draggedHudSlot : Number(e.dataTransfer?.getData('text/plain'));
    draggedHudSlot = -1;
    if (!Number.isInteger(from) || from < 0 || from >= 9 || from === slotIdx) return;
    const cid = session?.classId || progress.activeClass;
    swapBarSlots(prefs, cid, from, slotIdx);
    savePrefs();
    sound.play('ui-select');
    syncHUD();
    tooltip.refresh();
    toast(`SWAPPED SLOT ${from + 1} ⇄ SLOT ${slotIdx + 1}`);
  });
});

// Pointer, Mouse-Wheel & Touch Input
document.addEventListener('pointerdown', e => {
  hasWindowFocus = true;
  if (e.pointerType === 'touch') prefs.showTouch = true;
  else if (e.pointerType === 'mouse' && inputDevice !== 'kbm') {
    inputDevice = 'kbm';
    gamepadState.aimActive = false;
    syncHUD();
  }
  void sound.unlock();
}, { capture: true });

const viewport = $('viewport');
viewport.addEventListener('contextmenu', e => e.preventDefault());
viewport.addEventListener('auxclick', e => {
  if (e.button === 1) e.preventDefault();
});

viewport.addEventListener('wheel', e => {
  if (!active() || !session) return;
  if (Math.abs(e.deltaY) < 1 && Math.abs(e.deltaX) < 1) return;
  e.preventDefault();
  const now = performance.now();
  if (now - lastWheelAt < 75) return;
  lastWheelAt = now;
  const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
  cycleRmbSlot(delta > 0 ? 1 : -1);
}, { passive: false });

function findMonsterNearWorld(wx, wy, maxRadius = 0.95) {
  if (!session || session.world.zone !== 'dungeon') return null;
  let best = null;
  let bestDist = Infinity;
  for (const m of session.world.monsters) {
    if (m.hp <= 0) continue;
    const d = Math.hypot(m.x - wx, m.y - wy);
    if (d <= maxRadius + (m.radius || 0.4) * 0.55 && d < bestDist) {
      bestDist = d;
      best = m;
    }
  }
  return best;
}

function hitTestLabelRect(clientX, clientY) {
  const rects = renderer.labelRects;
  if (!rects?.length) return null;
  const vr = viewport.getBoundingClientRect();
  const sx = clientX - vr.left;
  const sy = clientY - vr.top;
  for (let i = rects.length - 1; i >= 0; i--) {
    const r = rects[i];
    if (sx >= r.x - 8 && sx <= r.x + r.w + 8 && sy >= r.y - 8 && sy <= r.y + r.h + 8) {
      return r;
    }
  }
  return null;
}

function triggerPointedInteract(type, id) {
  if (!session) return false;
  const p = session.player;
  inputState.chaseTargetId = null;
  inputState.chasePropId = null;
  if (type === 'loot') {
    const item = session.world.groundLoot.find(l => l.id === id && l.kind === 'item');
    if (!item) return false;
    if (Math.hypot(item.x - p.x, item.y - p.y) < 1.85) {
      session.nearbyLoot = item;
      handleInteract(false);
    } else {
      inputState.walkTo = { x: item.x, y: item.y };
      inputState.pendingInteract = { type: 'loot', id: item.id };
    }
    return true;
  }
  if (type === 'station') {
    const st = session.world.stations.find(s => s.id === id);
    if (!st) return false;
    if (Math.hypot(st.x - p.x, st.y - p.y) < 2.15) {
      session.nearbyStation = st;
      handleInteract(false);
    } else {
      inputState.walkTo = { x: st.x, y: st.y };
      inputState.pendingInteract = { type: 'station', id: st.id };
    }
    return true;
  }
  if (type === 'prop') {
    const pr = session.world.props.find(o => o.id === id && !o.opened && o.kind !== 'barrel');
    if (!pr) return false;
    if (Math.hypot(pr.x - p.x, pr.y - p.y) < 1.9) {
      session.nearbyStation = { id: `prop-${pr.id}`, kind: pr.kind, prop: pr, x: pr.x, y: pr.y };
      handleInteract(false);
    } else {
      inputState.walkTo = { x: pr.x, y: pr.y };
      inputState.pendingInteract = { type: 'prop', id: pr.id };
    }
    return true;
  }
  return false;
}

function updateMouseWorldAim(clientX, clientY) {
  if (!playing || !session || !Number.isFinite(clientX) || !Number.isFinite(clientY)) return null;
  const w = renderer.screenToWorld(clientX, clientY);
  const hoveredFoe = findMonsterNearWorld(w.x, w.y, 0.95);
  session.hoveredMonsterId = hoveredFoe ? hoveredFoe.id : null;
  if (hoveredFoe) {
    inputState.aimWorldX = w.x * 0.55 + hoveredFoe.x * 0.45;
    inputState.aimWorldY = w.y * 0.55 + hoveredFoe.y * 0.45;
  } else {
    inputState.aimWorldX = w.x;
    inputState.aimWorldY = w.y;
  }
  inputState.aimExplicit = true;
  return { w, hoveredFoe };
}

function castAssignedRmbSkill(allowFallbackAttack = true) {
  if (!active() || !session) return false;
  const hero = progress.heroes[session.classId];
  const abId = effectiveRmbAbility();
  if (session.world.zone === 'town') {
    if (abId === 'skill-0' && session.classId === 'necrorigger') {
      const sp0 = effectiveSkillSpec(hero, session.classId, 0);
      if (session.player.cooldowns[0] <= 0 && session.player.flux >= sp0.cost && triggerSkill(0, false)) return true;
    }
    if (abId === 'portal') return triggerTownPortal();
    return allowFallbackAttack ? triggerEvade(true) : false;
  }
  if (abId === 'primary') {
    return triggerAbilityById('primary', { allowBuffer: false, fromHud: false });
  }
  if (abId === 'evade') {
    return allowFallbackAttack ? triggerEvade(true) : false;
  }
  if (abId === 'hp-pot' || abId === 'flux-pot' || abId === 'portal') {
    return allowFallbackAttack ? triggerAbilityById(abId, { allowBuffer: true, fromHud: false }) : false;
  }
  if (abId === 'ult') {
    const ultSp = effectiveUltimateSpec(hero, session.classId);
    if (ultSp.unlocked && (session.player.ultCd || 0) <= 0 && session.player.flux >= ultSp.cost) {
      if (triggerUltimate(false)) return true;
    }
  } else if (abId.startsWith('skill-')) {
    const slot = Number(abId.slice(-1));
    const sp = effectiveSkillSpec(hero, session.classId, slot);
    if (session.player.cooldowns[slot] <= 0 && session.player.flux >= sp.cost) {
      if (triggerSkill(slot, false)) return true;
    }
  }
  if (allowFallbackAttack) {
    const evs = [];
    if (performPrimaryAttack(session, evs)) pulseAnimClass(findHudButtonForAbility('primary'), 'skill-cast-pop', 220);
    evs.forEach(dispatchCombatEventFeedback);
    syncHUD();
    return true;
  }
  return false;
}

function checkMinimapHit(clientX, clientY, pointerType = 'mouse', toggleOnHit = false) {
  const mr = renderer.minimapRect;
  if (!mr) return false;
  const rect = viewport.getBoundingClientRect();
  const sx = clientX - rect.left;
  const sy = clientY - rect.top;
  if (sx < mr.x || sx > mr.x + mr.w || sy < mr.y || sy > mr.y + mr.h) return false;
  if (!mapExpanded) {
    if (toggleOnHit) {
      mapExpanded = true;
      sound.play('coin');
    }
    return true;
  }
  if (sy <= mr.y + 34 || pointerType === 'touch') {
    if (toggleOnHit) {
      mapExpanded = false;
      sound.play('coin');
    }
    return true;
  }
  return false;
}

viewport.addEventListener('pointermove', e => {
  if (!playing || !session) return;
  if (e.pointerType === 'mouse') {
    const moved = !Number.isFinite(inputState.mouseClientX) ||
      Math.hypot(e.clientX - inputState.mouseClientX, e.clientY - inputState.mouseClientY) >= 1.5;
    inputState.mouseClientX = e.clientX;
    inputState.mouseClientY = e.clientY;
    if (moved) {
      inputState.mouseAimActive = true;
      inputState.mouseMovedAt = performance.now();
    }
    const hitLbl = hitTestLabelRect(e.clientX, e.clientY);
    inputState.hoveredLabelKey = hitLbl ? hitLbl.key : null;
  }

  const w = renderer.screenToWorld(e.clientX, e.clientY);
  const hoveredFoe = e.pointerType === 'mouse' ? findMonsterNearWorld(w.x, w.y, 0.95) : null;
  session.hoveredMonsterId = hoveredFoe ? hoveredFoe.id : null;

  if (e.pointerType === 'mouse' && inputState.mouseAimActive) {
    if (hoveredFoe) {
      inputState.aimWorldX = w.x * 0.55 + hoveredFoe.x * 0.45;
      inputState.aimWorldY = w.y * 0.55 + hoveredFoe.y * 0.45;
    } else {
      inputState.aimWorldX = w.x;
      inputState.aimWorldY = w.y;
    }
    inputState.aimExplicit = true;
  } else if (e.pointerType !== 'mouse') {
    inputState.aimWorldX = w.x;
    inputState.aimWorldY = w.y;
    inputState.aimExplicit = false;
  }

  if (e.pointerType === 'mouse') {
    const overMap = checkMinimapHit(e.clientX, e.clientY, 'mouse', false);
    const overLabel = Boolean(inputState.hoveredLabelKey);
    const overLoot = session.world.groundLoot.some(l => l.kind === 'item' && Math.hypot(l.x - w.x, l.y - w.y) < 1.0);
    const overStation = session.world.stations.some(st => Math.hypot(st.x - w.x, st.y - w.y) < 1.65);
    const overProp = session.world.props.some(pr => !pr.opened && Math.hypot(pr.x - w.x, pr.y - w.y) < 1.35);
    viewport.style.cursor = overMap || overLabel || overLoot || overStation || overProp
      ? 'pointer'
      : session.world.zone === 'dungeon'
        ? 'crosshair'
        : 'default';
  }

  if (inputState.pointerDown && inputState.pointerButton === 0 && active()) {
    inputState.standGround = Boolean(e.shiftKey);
    if (!inputState.standGround && !isKeyboardMoving() && !inputState.chaseTargetId && !inputState.chasePropId && !inputState.pendingInteract) {
      inputState.walkTo = { x: w.x, y: w.y };
    }
  }
});

viewport.addEventListener('pointerdown', e => {
  if (!active() || ![0, 1, 2, 3, 4].includes(e.button)) return;
  viewport.focus({ preventScroll: true });

  if (e.pointerType === 'mouse') {
    inputState.mouseClientX = e.clientX;
    inputState.mouseClientY = e.clientY;
    inputState.mouseAimActive = true;
    inputState.mouseMovedAt = performance.now();
  }

  if (e.button === 0 && checkMinimapHit(e.clientX, e.clientY, e.pointerType, true)) {
    e.preventDefault();
    return;
  }

  const w = renderer.screenToWorld(e.clientX, e.clientY);
  const foeUnderCursor = findMonsterNearWorld(w.x, w.y, 1.05);
  inputState.aimWorldX = foeUnderCursor ? foeUnderCursor.x : w.x;
  inputState.aimWorldY = foeUnderCursor ? foeUnderCursor.y : w.y;
  inputState.aimExplicit = true;

  // Middle-Click or Mouse Back (Button 1 / 3): One-handed Tactical Evade toward cursor!
  if (e.button === 1 || e.button === 3) {
    e.preventDefault();
    const rx = w.x - session.player.x;
    const ry = w.y - session.player.y;
    const rl = Math.hypot(rx, ry);
    if (rl > 0.1) {
      const evs = [];
      if (performEvade(session, rx / rl, ry / rl, evs)) {
        inputState.walkTo = null;
        inputState.chaseTargetId = null;
        inputState.chasePropId = null;
        inputState.pendingInteract = null;
        pulseAnimClass(findHudButtonForAbility('evade'), 'skill-cast-pop', 220);
        evs.forEach(dispatchCombatEventFeedback);
        syncHUD();
      }
    } else {
      triggerEvade(true);
    }
    return;
  }

  // Mouse Forward (Button 4): Awakening Ultimate (if unlocked) or Skill 2!
  if (e.button === 4) {
    e.preventDefault();
    const hero = progress.heroes[session.classId];
    if (ensureHeroSkillTree(hero).ultCore >= 1) triggerUltimate(true);
    else triggerSkill(1, true);
    return;
  }

  // Right-Click: Cast assigned RMB Skill (0..2 or Ultimate 3; scroll wheel cycles!) with Primary Attack weave
  if (e.button === 2) {
    e.preventDefault();
    inputState.pointerDown = true;
    inputState.pointerButton = 2;
    inputState.standGround = true;
    inputState.walkTo = null;
    inputState.chaseTargetId = null;
    inputState.chasePropId = null;
    inputState.pendingInteract = null;
    if (foeUnderCursor) {
      session.focusTargetId = foeUnderCursor.id;
      session.lockedTargetId = foeUnderCursor.id;
    }
    castAssignedRmbSkill(true);
    return;
  }

  // Left-Click on any floating 3D Station / Chest / Shrine / Ground Loot Plaque
  const hitLabel = hitTestLabelRect(e.clientX, e.clientY);
  if (hitLabel && triggerPointedInteract(hitLabel.kind, hitLabel.id)) {
    e.preventDefault();
    return;
  }

  // Shift + Left-Click in Dungeon: Stand-Ground Primary Attack toward cursor
  if (e.shiftKey && session.world.zone === 'dungeon') {
    shiftUsedForAttack = true;
    inputState.pointerDown = true;
    inputState.pointerButton = 0;
    inputState.standGround = true;
    inputState.walkTo = null;
    inputState.chaseTargetId = null;
    inputState.chasePropId = null;
    inputState.pendingInteract = null;
    if (foeUnderCursor) {
      session.focusTargetId = foeUnderCursor.id;
      session.lockedTargetId = foeUnderCursor.id;
    }
    const evs = [];
    if (performPrimaryAttack(session, evs)) pulseAnimClass(findHudButtonForAbility('primary'), 'skill-cast-pop', 220);
    evs.forEach(dispatchCombatEventFeedback);
    syncHUD();
    return;
  }

  // Check if clicking/tapping an interactive station, chest, shrine or item in 3D ground space
  const clickedLoot = session.world.groundLoot.find(l => l.kind === 'item' && Math.hypot(l.x - w.x, l.y - w.y) < 1.05);
  if (clickedLoot && triggerPointedInteract('loot', clickedLoot.id)) return;

  const clickedStation = session.world.stations.find(st => Math.hypot(st.x - w.x, st.y - w.y) < 1.7);
  if (clickedStation && triggerPointedInteract('station', clickedStation.id)) return;

  const clickedProp = session.world.props.find(pr => !pr.opened && pr.kind !== 'barrel' && Math.hypot(pr.x - w.x, pr.y - w.y) < 1.4);
  if (clickedProp && triggerPointedInteract('prop', clickedProp.id)) return;

  inputState.pointerDown = true;
  inputState.pointerButton = 0;
  inputState.standGround = false;
  inputState.pendingInteract = null;

  // Hybrid KBM: While WASD/Arrow keys are held in the dungeon, Left-Click fires aimed Primary Attacks without interrupting WASD movement!
  if (isKeyboardMoving() && session.world.zone === 'dungeon') {
    inputState.walkTo = null;
    inputState.chaseTargetId = null;
    inputState.chasePropId = null;
    if (foeUnderCursor) {
      session.focusTargetId = foeUnderCursor.id;
      session.lockedTargetId = foeUnderCursor.id;
    }
    const evs = [];
    if (performPrimaryAttack(session, evs)) pulseAnimClass(findHudButtonForAbility('primary'), 'skill-cast-pop', 220);
    evs.forEach(dispatchCombatEventFeedback);
    syncHUD();
    return;
  }

  if (session.world.zone === 'town') {
    inputState.chaseTargetId = null;
    inputState.chasePropId = null;
    inputState.walkTo = { x: w.x, y: w.y };
  } else if (foeUnderCursor) {
    session.focusTargetId = foeUnderCursor.id;
    session.lockedTargetId = foeUnderCursor.id;
    inputState.chaseTargetId = foeUnderCursor.id;
    inputState.chasePropId = null;
    inputState.walkTo = null;
    const defRange = CLASS_DEFS[session.classId].range;
    if (Math.hypot(foeUnderCursor.x - session.player.x, foeUnderCursor.y - session.player.y) <= defRange + (foeUnderCursor.radius || 0.4) * 0.5) {
      const evs = [];
      if (performPrimaryAttack(session, evs)) pulseAnimClass(findHudButtonForAbility('primary'), 'skill-cast-pop', 220);
      evs.forEach(dispatchCombatEventFeedback);
      syncHUD();
    }
  } else {
    const clickedBarrel = session.world.props.find(pr => !pr.opened && pr.kind === 'barrel' && Math.hypot(pr.x - w.x, pr.y - w.y) < 1.05);
    if (clickedBarrel) {
      inputState.chasePropId = clickedBarrel.id;
      inputState.chaseTargetId = null;
      inputState.walkTo = null;
      const smashR = Math.min(Math.max(2.05, CLASS_DEFS[session.classId].range * 0.8), 6.2);
      if (Math.hypot(clickedBarrel.x - session.player.x, clickedBarrel.y - session.player.y) <= smashR) {
        const evs = [];
        if (performPrimaryAttack(session, evs)) pulseAnimClass(findHudButtonForAbility('primary'), 'skill-cast-pop', 220);
        evs.forEach(dispatchCombatEventFeedback);
        syncHUD();
      }
    } else {
      inputState.chaseTargetId = null;
      inputState.chasePropId = null;
      inputState.walkTo = { x: w.x, y: w.y };
    }
  }
});

const releasePointer = () => {
  inputState.pointerDown = false;
  inputState.standGround = false;
  // Preserve chaseTargetId / chasePropId on single-click release so Diablo click-to-chase completes!
};
window.addEventListener('pointerup', releasePointer);
window.addEventListener('pointercancel', releasePointer);

// Virtual Thumbstick
const stickBase = $('stick-base');
stickBase.addEventListener('pointerdown', e => {
  if (!active()) return;
  e.preventDefault();
  e.stopPropagation();
  stickPointerId = e.pointerId;
  stickBase.setPointerCapture(e.pointerId);
  updateStick(e);
});
stickBase.addEventListener('pointermove', e => {
  if (e.pointerId === stickPointerId) updateStick(e);
});
const releaseStick = e => {
  if (e.pointerId !== stickPointerId) return;
  stickPointerId = null;
  inputState.stickX = 0;
  inputState.stickY = 0;
  $('stick-nub').style.transform = 'translate(0px, 0px)';
};
stickBase.addEventListener('pointerup', releaseStick);
stickBase.addEventListener('pointercancel', releaseStick);

function updateStick(e) {
  const rect = stickBase.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const maxR = rect.width * 0.38;
  let dx = e.clientX - cx;
  let dy = e.clientY - cy;
  const d = Math.hypot(dx, dy);
  if (d > maxR) {
    dx = (dx / d) * maxR;
    dy = (dy / d) * maxR;
  }
  $('stick-nub').style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  inputState.stickX = dx / maxR;
  inputState.stickY = dy / maxR;
  inputState.walkTo = null;
  inputState.chaseTargetId = null;
  inputState.chasePropId = null;
  inputState.pendingInteract = null;
  disengageMouseAim();
}

// Capture-phase Keyboard Rebinding Listener (cleanly captures Space, Enter, Tab, Arrows, etc.)
document.addEventListener('keydown', e => {
  if (!rebindingTarget || modalKind !== 'controls' || !$('modal').open) return;
  e.preventDefault();
  e.stopPropagation();
  if (e.repeat) return;
  const target = rebindingTarget;
  if (e.code === 'Escape') {
    rebindingTarget = null;
    sound.play('ui-close');
    openControlsModal(selectedControlsSlot);
    return;
  }
  if (e.code === 'Backspace' || e.code === 'Delete') {
    assignKeybind(prefs, target.actionId, target.col, '');
    rebindingTarget = null;
    savePrefs();
    sound.play('ui-select');
    renderClassSelector();
    syncHUD();
    toast(`CLEARED ${target.label.toUpperCase()} (${target.col === 0 ? 'PRIMARY' : 'ALT'})`);
    openControlsModal(selectedControlsSlot);
    return;
  }
  const res = assignKeybind(prefs, target.actionId, target.col, e.code);
  if (!res.ok) {
    sound.play('ui-close');
    toast('RESERVED SYSTEM KEY · PRESS ANOTHER KEY OR ESC TO CANCEL');
    return;
  }
  rebindingTarget = null;
  savePrefs();
  sound.play('skill-learn');
  renderClassSelector();
  syncHUD();
  const keyName = formatKeyCode(e.code, true);
  if (res.swappedWith && res.swappedWith !== target.actionId) {
    const otherAct = BINDABLE_ACTIONS.find(a => a.id === res.swappedWith);
    toast(`BOUND [${keyName}] → ${target.label.toUpperCase()} (SWAPPED WITH ${(otherAct?.label || res.swappedWith).toUpperCase()})`);
  } else {
    toast(`BOUND [${keyName}] → ${target.label.toUpperCase()}`);
  }
  openControlsModal(selectedControlsSlot);
}, { capture: true });

// Keyboard Input (Effortless Keyboard-Only + Seamless Hybrid KBM + Full Custom Bindings)
document.addEventListener('keydown', e => {
  hasWindowFocus = true;
  if (inputDevice !== 'kbm') {
    inputDevice = 'kbm';
    gamepadState.aimActive = false;
    syncHUD();
  }
  if (platformPaused || privacyPaused || identityLoading || resetting) return;
  if (rebindingTarget && modalKind === 'controls' && $('modal').open) return;
  void sound.unlock();
  if (e.target.matches('textarea,select,input:not([type="range"]):not([type="checkbox"])')) return;

  const kb = prefs.keybinds;

  if (e.code === 'Escape' && !e.repeat) {
    e.preventDefault();
    mapExpanded = false;
    if ($('modal').open) {
      if (modalKind !== 'defeat') { paused = false; closeModal(); }
    } else if (playing) {
      openPauseMenu();
    }
    return;
  }
  if (matchesAction(kb, 'skills', e.code) && !e.repeat && playing) {
    e.preventDefault();
    if ($('modal').open && modalKind === 'skills') {
      paused = false;
      closeModal();
    } else if (!$('modal').open || TABBED_MODAL_KINDS.has(modalKind)) {
      openSkillTree();
    }
    return;
  }

  // Full 2D Spatial Keyboard Navigation inside all <dialog id="modal"> screens
  if ($('modal').open) {
    if (!e.repeat) {
      if (matchesAction(kb, 'inventory', e.code) && modalKind === 'inventory') {
        e.preventDefault();
        paused = false;
        closeModal();
        return;
      }
      if (matchesAction(kb, 'waypoints', e.code) && modalKind === 'waypoints') {
        e.preventDefault();
        paused = false;
        closeModal();
        return;
      }
      if (matchesAction(kb, 'controls', e.code) && modalKind === 'controls') {
        e.preventDefault();
        paused = false;
        closeModal();
        return;
      }
      if ((matchesAction(kb, 'help', e.code) || e.code === 'F1') && modalKind === 'help') {
        e.preventDefault();
        paused = false;
        closeModal();
        return;
      }
    }
    const cur = document.activeElement;
    const isRange = cur?.tagName === 'INPUT' && cur.type === 'range';
    if (isRange && (e.code === 'ArrowLeft' || e.code === 'ArrowRight')) {
      sound.play('ui-select');
      return;
    }
    if (e.code === 'ArrowUp' || (!isRange && e.code === 'KeyW')) {
      e.preventDefault();
      navigateModalFocus(0, -1);
      return;
    }
    if (e.code === 'ArrowDown' || (!isRange && e.code === 'KeyS')) {
      e.preventDefault();
      navigateModalFocus(0, 1);
      return;
    }
    if (e.code === 'ArrowLeft' || (!isRange && e.code === 'KeyA')) {
      if (!isRange) {
        e.preventDefault();
        navigateModalFocus(-1, 0);
      }
      return;
    }
    if (e.code === 'ArrowRight' || (!isRange && e.code === 'KeyD')) {
      if (!isRange) {
        e.preventDefault();
        navigateModalFocus(1, 0);
      }
      return;
    }
    if (!e.repeat && (e.code === 'Enter' || e.code === 'NumpadEnter') && cur?.tagName === 'INPUT' && cur.type === 'checkbox') {
      e.preventDefault();
      cur.checked = !cur.checked;
      cur.dispatchEvent(new Event('input', { bubbles: true }));
      sound.play('ui-select');
    }
    return;
  }

  // Title Screen Keyboard Operative Selection & Launch
  if (!playing) {
    if (!e.repeat) {
      const digitMatch = /^Digit([1-5])$/.exec(e.code);
      if (digitMatch) {
        progress.activeClass = CLASSES[Number(digitMatch[1]) - 1];
        sound.play('ui-select');
        renderClassSelector();
        syncHUD();
        $('btn-enter')?.focus({ preventScroll: true });
        return;
      }
      if (e.code === 'ArrowLeft' || e.code === 'ArrowUp' || e.code === 'KeyA' || e.code === 'KeyW') {
        e.preventDefault();
        cycleSelectedClass(-1);
        return;
      }
      if (e.code === 'ArrowRight' || e.code === 'ArrowDown' || e.code === 'KeyD' || e.code === 'KeyS') {
        e.preventDefault();
        cycleSelectedClass(1);
        return;
      }
      if (matchesAction(kb, 'controls', e.code)) {
        e.preventDefault();
        openControlsModal();
        return;
      }
      if (matchesAction(kb, 'help', e.code) || e.code === 'F1') {
        e.preventDefault();
        openHelp();
        return;
      }
      if (e.code === 'Enter' || e.code === 'NumpadEnter' || e.code === 'Space') {
        const focusedBtn = document.activeElement?.closest?.('button');
        if (focusedBtn && focusedBtn.id !== 'btn-enter' && !focusedBtn.hasAttribute('data-class')) {
          return;
        }
        e.preventDefault();
        enterGame();
      }
    }
    return;
  }

  const staleCursor = !inputState.pointerDown && (performance.now() - inputState.mouseMovedAt > 1600);
  const barLoadout = getClassBarLoadout(prefs, session.classId);
  const isShiftCode = e.code === 'ShiftLeft' || e.code === 'ShiftRight';
  const isMoveKey =
    matchesAction(kb, 'moveUp', e.code) ||
    matchesAction(kb, 'moveDown', e.code) ||
    matchesAction(kb, 'moveLeft', e.code) ||
    matchesAction(kb, 'moveRight', e.code);

  // Hold Shift + Click stands ground; quick Shift tap triggers its bound slot (default: Evade)
  if (isShiftCode && !isMoveKey) {
    if (!e.repeat) {
      shiftDownAt = performance.now();
      shiftUsedForAttack = false;
    }
    keys.add(e.code);
    return;
  }

  // Check Action Bar Hotkeys (Slots 0..8 -> executes whichever ability is currently slotted!)
  const matchedBarSlot = findSlotIndexForKey(kb, e.code);
  if (matchedBarSlot >= 0) {
    e.preventDefault();
    const slottedAbility = barLoadout[matchedBarSlot];
    if (slottedAbility === 'primary') {
      if (keys.has('ShiftLeft') || keys.has('ShiftRight')) shiftUsedForAttack = true;
      if (!inputState.pointerDown) disengageMouseAim();
      keys.add(e.code);
      if (!e.repeat && active()) {
        triggerAbilityById('primary', { allowBuffer: false, fromHud: false });
      }
      return;
    }
    if (!e.repeat) {
      if (staleCursor) disengageMouseAim();
      triggerAbilityById(slottedAbility, { allowBuffer: true, fromHud: false });
    }
    return;
  }

  if (!e.repeat) {
    if (matchesAction(kb, 'automap', e.code)) {
      e.preventDefault();
      mapExpanded = !mapExpanded;
      sound.play('coin');
      return;
    }
    if (matchesAction(kb, 'targetPrev', e.code)) {
      e.preventDefault();
      disengageMouseAim();
      if (cycleFocusTarget(session, -1)) sound.play('ui-select');
      syncHUD();
      return;
    }
    if (matchesAction(kb, 'targetNext', e.code)) {
      e.preventDefault();
      disengageMouseAim();
      if (cycleFocusTarget(session, 1)) sound.play('ui-select');
      syncHUD();
      return;
    }
    if (matchesAction(kb, 'inventory', e.code)) { e.preventDefault(); openInventory(); return; }
    if (matchesAction(kb, 'waypoints', e.code)) { e.preventDefault(); openWaypoints(); return; }
    if (matchesAction(kb, 'controls', e.code)) { e.preventDefault(); openControlsModal(); return; }
    if (matchesAction(kb, 'help', e.code) || (!findExplicitBinding(kb, 'F1') && e.code === 'F1')) {
      e.preventDefault();
      openHelp();
      return;
    }
    if (matchesAction(kb, 'mute', e.code)) {
      e.preventDefault();
      sound.set('muted', !sound.settings.muted);
      syncHUD();
      return;
    }
    if (matchesAction(kb, 'interact', e.code)) {
      e.preventDefault();
      if (!inputState.pointerDown && staleCursor) disengageMouseAim();
      keys.add(e.code);
      handleInteract(true, true);
      return;
    }
    // Unbound ergonomic fallbacks (KeyZ Evade, Numpad0 Attack) when those keys aren't assigned elsewhere
    if (e.code === 'KeyZ' && !findExplicitBinding(kb, 'KeyZ')) {
      e.preventDefault();
      if (staleCursor) disengageMouseAim();
      triggerEvade(true);
      return;
    }
  }

  if (e.code === 'Numpad0' && !findExplicitBinding(kb, 'Numpad0')) {
    e.preventDefault();
    if (!inputState.pointerDown) disengageMouseAim();
    keys.add(e.code);
    if (!e.repeat && active()) triggerAbilityById('primary', { allowBuffer: false, fromHud: false });
    return;
  }

  if (isMoveKey) {
    e.preventDefault();
    inputState.walkTo = null;
    inputState.chaseTargetId = null;
    inputState.chasePropId = null;
    inputState.pendingInteract = null;
    if (staleCursor) disengageMouseAim();
    keys.add(e.code);
  }
});

document.addEventListener('keyup', e => {
  const wasShift = e.code === 'ShiftLeft' || e.code === 'ShiftRight';
  keys.delete(e.code);
  if (smartInteractAttackHeld && !isActionKeyHeld('interact')) {
    smartInteractAttackHeld = false;
  }
  if (wasShift && !shiftUsedForAttack && performance.now() - shiftDownAt < 260 && active() && session) {
    const moving = isKeyboardMoving() || Math.hypot(inputState.stickX, inputState.stickY) > 0.1;
    if (moving || session.world.zone === 'dungeon') {
      if (!inputState.pointerDown && performance.now() - inputState.mouseMovedAt > 1600) disengageMouseAim();
      const shiftSlot = findSlotIndexForKey(prefs.keybinds, e.code);
      const abId = shiftSlot >= 0 ? getClassBarLoadout(prefs, session.classId)[shiftSlot] : 'evade';
      triggerAbilityById(abId, { allowBuffer: true, fromHud: false });
    }
  }
});

function suspend() {
  clearInput();
  sound.update(false);
  audioPreview = false;
  if (playing && session) {
    checkpoint();
    void persist();
  }
}

window.addEventListener('focus', () => { hasWindowFocus = true; });
window.addEventListener('blur', () => { hasWindowFocus = false; suspend(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) suspend(); });
window.addEventListener('pagehide', suspend);
window.addEventListener('resize', () => { renderer.resize(); syncHUD(); });

// Main 60 FPS Simulation & Render Loop
let lastTime = performance.now();
let lastHudAt = 0;
let lastAutoSaveAt = 0;

function frame(now) {
  requestAnimationFrame(frame);
  const consentOpen = privacyOpen();
  if (consentOpen !== privacyPaused) {
    privacyPaused = consentOpen;
    clearInput();
    if (consentOpen) {
      sound.update(false);
      checkpoint();
      void persist();
    }
    syncHUD();
  }

  const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
  lastTime = now;
  pollGamepad(now);
  const live = active();

  const desiredTrack = currentTrackKey();
  const combatHot = live && session?.world.monsters.some(m => m.hp > 0 && m.aggro) ? 1 : 0;
  const shouldPlayAudio =
    foreground() &&
    !platformPaused &&
    !privacyPaused &&
    !identityLoading &&
    !resetting &&
    ((!$('modal').open && !paused) || audioPreview);
  sound.update(shouldPlayAudio, desiredTrack, combatHot);

  if (live && session) {
    if (bufferedAction) {
      if (now > bufferedAction.until) {
        bufferedAction = null;
      } else {
        let fired = false;
        if (bufferedAction.kind === 'evade') fired = triggerEvade(false);
        else if (bufferedAction.kind === 'skill') fired = triggerSkill(bufferedAction.slot, false);
        else if (bufferedAction.kind === 'ult') fired = triggerUltimate(false);
        else if (bufferedAction.kind === 'potion') fired = triggerPotion(bufferedAction.potKind, false);
        if (fired) bufferedAction = null;
      }
    }

    if (prefs.autoStim && session.world.zone === 'dungeon' && session.player.hp > 0 && session.player.hp / session.stats.maxHp < 0.28) {
      triggerPotion('hp', false);
    }

    const kbMoving = isKeyboardMoving();
    const kbAttack = isKeyboardAttackHeld();

    // Live 60 FPS camera-compensated mouse world tracking for dead-accurate hybrid strafing & held-mouse steering
    if (inputDevice === 'kbm' && !gamepadState.aimActive && inputState.mouseAimActive) {
      updateMouseWorldAim(inputState.mouseClientX, inputState.mouseClientY);
    }

    const worldMove = getDesiredWorldMove();
    const holdStandGround = inputState.standGround || gamepadState.holdStandGround || keys.has('ShiftLeft') || keys.has('ShiftRight');

    // Held Right-Click continuously casts assigned RMB skill when ready & weaves Primary Attacks on cooldown
    if (inputState.pointerDown && inputState.pointerButton === 2 && session.world.zone === 'dungeon') {
      castAssignedRmbSkill(false);
    }

    // Held Left-Click (when not strafing with WASD or standing ground) dynamically steers & chains across monster packs
    if (inputState.pointerDown && inputState.pointerButton === 0 && !holdStandGround && !kbMoving && !inputState.pendingInteract) {
      if (inputState.chaseTargetId && !session.world.monsters.some(m => m.id === inputState.chaseTargetId && m.hp > 0)) {
        inputState.chaseTargetId = null;
      }
      if (inputState.chasePropId && !session.world.props.some(pr => pr.id === inputState.chasePropId && !pr.opened)) {
        inputState.chasePropId = null;
      }
      if (!inputState.chaseTargetId && !inputState.chasePropId && Number.isFinite(inputState.aimWorldX)) {
        const liveFoe = session.world.zone === 'dungeon' ? findMonsterNearWorld(inputState.aimWorldX, inputState.aimWorldY, 1.15) : null;
        if (liveFoe) {
          inputState.chaseTargetId = liveFoe.id;
          session.focusTargetId = liveFoe.id;
          session.lockedTargetId = liveFoe.id;
          inputState.walkTo = null;
        } else {
          inputState.walkTo = { x: inputState.aimWorldX, y: inputState.aimWorldY };
        }
      }
    }

    const hybridLmbFire = inputState.pointerDown && inputState.pointerButton === 0 && session.world.zone === 'dungeon' && (holdStandGround || kbMoving);
    const holdAttack =
      (inputState.pointerDown && inputState.pointerButton === 2 && session.world.zone === 'dungeon') ||
      hybridLmbFire ||
      gamepadState.holdAttack ||
      kbAttack;

    const stepInput = {
      moveX: worldMove.x,
      moveY: worldMove.y,
      walkTo: inputState.walkTo,
      pendingInteract: inputState.pendingInteract,
      chaseTargetId: inputState.chaseTargetId,
      chasePropId: inputState.chasePropId,
      kbMeleeChase: kbAttack && !kbMoving && !inputState.aimExplicit,
      standGround: holdStandGround && !kbMoving,
      aimExplicit: inputState.aimExplicit,
      aimWorldX: inputState.aimWorldX,
      aimWorldY: inputState.aimWorldY,
      attack: holdAttack,
      reducedMotion: prefs.reducedMotion,
    };

    const events = stepWorld(session, stepInput, dt);
    inputState.walkTo = stepInput.walkTo;
    inputState.pendingInteract = stepInput.pendingInteract;
    inputState.chaseTargetId = stepInput.chaseTargetId;
    inputState.chasePropId = stepInput.chasePropId;

    for (const ev of events) {
      if (ev === 'auto-interact') {
        handleInteract(false);
        continue;
      }
      dispatchCombatEventFeedback(ev);
      if (ev === 'enter-dungeon' || ev === 'descend') {
        analytics.track('sanctum_action', { action: 'descend', mode: progress.activeClass, depth: session.world.floor });
        toast(`FLOOR ${session.world.floor} · ${session.world.theme.name.toUpperCase()}`);
        checkpoint();
        void persist();
        announceZoneArrival();
      } else if (ev === 'boss-defeated') {
        analytics.track('sanctum_action', { action: 'boss', mode: progress.activeClass, depth: session.world.floor });
        triggerRumble(0.85, 0.95, 280);
        pulseVignette('flash-gold', 420);
        showZoneCinematic('SOVEREIGN VANQUISHED', 'DEEPER BREACH UNSEALED', 'DESCEND THE ABYSSAL STAIRWAY FOR RICHER LOOT', '#ff9b38', 2600);
        toast('ABYSSAL BOSS SLAIN · DEEPER BREACH UNSEALED!');
        checkpoint();
        void persist();
      } else if (ev === 'level-up') {
        triggerRumble(0.6, 0.45, 165);
        pulseVignette('flash-gold', 380);
        toast('LEVEL UP! +3 ATTR [I] & +1 SKILL MASTERY [K]');
        checkpoint();
        void persist();
      } else if (ev === 'player-defeated') {
        openDefeatModal();
      }
    }

    if (now - lastAutoSaveAt > 6000) {
      lastAutoSaveAt = now;
      void persist();
    }
  }

  if (!document.hidden && (hasWindowFocus || renderer.pose.frames < 3)) {
    if (playing && session) {
      const glyphs = getActiveGlyphs();
      renderer.draw(session, {
        time: now / 1000,
        showMinimap: true,
        mapExpanded,
        targetId: resolveActiveTargetMonster(session)?.id || null,
        hoveredLabelKey: inputState.hoveredLabelKey,
        reducedMotion: prefs.reducedMotion,
        walkTo: inputState.walkTo,
        aimReticle: gamepadState.aimActive ? { x: inputState.aimWorldX, y: inputState.aimWorldY } : null,
        interactGlyph: glyphs.interact,
      });
    } else {
      renderer.drawTitleBackdrop(now / 1000, progress.activeClass, prefs.reducedMotion);
    }
  }

  if (now > toastUntil) $('toast').classList.remove('visible');
  if (now - lastHudAt > 80) {
    lastHudAt = now;
    syncHUD();
  }
}

renderClassSelector();
void connectPlatform();
analytics.loaded();
syncHUD();
requestAnimationFrame(frame);

export const inspect = () => ({
  playing,
  paused,
  mapExpanded,
  inputDevice,
  gamepadConnected,
  rmbSlot: effectiveRmbSlot(),
  rmbAbility: effectiveRmbAbility(),
  preset: prefs.preset,
  keybinds: cloneKeybinds(prefs.keybinds),
  barLoadout: [...getClassBarLoadout(prefs, session?.classId || progress.activeClass)],
  rebinding: rebindingTarget ? `${rebindingTarget.actionId}:${rebindingTarget.col}` : null,
  mouseAimActive: inputState.mouseAimActive,
  contextLost: Boolean(renderer.contextLost),
  platformPaused,
  privacyPaused,
  identityLoading,
  resetting,
  active: active(),
  modal: modalKind,
  activeClass: progress.activeClass,
  progress: capture(),
  session: session
    ? {
      classId: session.classId,
      zone: session.world.zone,
      floor: session.world.floor,
      player: {
        x: session.player.x,
        y: session.player.y,
        hp: session.player.hp,
        flux: session.player.flux,
        ward: session.player.ward,
        evadeCharges: session.player.evadeCharges,
        comboStep: session.player.comboStep,
        killStreak: session.player.killStreak,
      },
      lockedTargetId: session.lockedTargetId || null,
      focusTargetId: session.focusTargetId || null,
      monstersAlive: session.world.monsters.filter(m => m.hp > 0).length,
      drones: session.drones.length,
      orbitals: session.orbitals?.length || 0,
      allies: session.allies?.length || 0,
      ultCd: session.player.ultCd || 0,
      skillPoints: progress.heroes[session.classId]?.skillTree?.points || 0,
      groundLoot: session.world.groundLoot.length,
      stations: session.world.stations.map(s => ({ id: s.id, kind: s.kind, x: s.x, y: s.y })),
      labelRects: (renderer.labelRects || []).map(r => ({ key: r.key, kind: r.kind, id: r.id, x: r.x, y: r.y, w: r.w, h: r.h })),
    }
    : null,
  audio: sound.inspect(),
  visual: renderer.pose,
  tooltip: tooltip.inspectState(),
  saveState: saves?.state?.kind,
  scoreState: scores?.state?.kind,
  held: [...keys],
});

export {
  renderer, sound as audio, saves, scores, persist, resetProgress,
  enterGame, openArmory, openHealer, openInventory, openSkillTree, openWaypoints, openControlsModal, openPauseMenu, triggerUltimate,
};
