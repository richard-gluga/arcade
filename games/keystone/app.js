// Keystone — Main Game Loop, Precision Drafting Tools, Modals & Shared Platform SDK Integration

import {
  MODES,
  MATERIALS,
  emptyState,
  validState,
  normalizeState,
  mergeRecords,
  recordsFromState,
  unlockedForClearedCount,
} from './progress.js';
import { MATERIAL_LIST, MATERIAL_MAP } from './materials.js';
import {
  CHAPTERS,
  CAMPAIGN_LEVELS,
  LEVEL_MAP,
  SANDBOX_PRESETS,
  SANDBOX_TEMPLATES,
  DEMOLITION_LEVELS,
  generateContractLevel,
} from './levels.js';
import {
  FIXED_DT,
  roundGrid,
  createBlueprint,
  cloneBlueprint,
  serializeBlueprint,
  loadBlueprintFromSerialized,
  loadHintBlueprint,
  findJointNear,
  findMemberNear,
  placeMember,
  placeSpanLine,
  previewCurveSpan,
  placeCurveSpan,
  previewAutoTruss,
  placeAutoTruss,
  findJointsInBox,
  duplicateSelection,
  nudgeSelection,
  deleteSelection,
  computeStaticPreview,
  encodeBlueprintStamp,
  decodeBlueprintStamp,
  deleteMember,
  toggleSplitJoint,
  toggleCustomAnchorAt,
  cycleMemberGadget,
  describeMemberGadget,
  computeBlueprintCost,
  createSimulation,
  spawnSandboxVehicle,
  spawnSandboxBoulder,
  stepSimulation,
  triggerManualDetonation,
  applyLiveTug,
  buildReplayRenderState,
  evaluateOutcome,
} from './physics.js';
import { KeystoneRenderer } from './renderer3d.js';
import { KeystoneAudio } from './audio.js';
import { createGameAnalytics } from './arcade-sdk.js';

const $ = id => document.getElementById(id);
const clone = structuredClone;
const GUEST_KEY = 'keystone:guest:v1';
const esc = s =>
  String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => Math.floor(Number(n) || 0).toLocaleString('en');

const renderer = new KeystoneRenderer($('viewport-3d'), $('viewport-overlay'));
const sound = new KeystoneAudio();

// =========================================================================
// PERSISTENT PROGRESS & RUNTIME STATE
// =========================================================================

let progress = emptyState('campaign');
let guestSeed = emptyState('campaign');
try {
  const raw = localStorage.getItem(GUEST_KEY);
  if (raw) {
    const parsed = JSON.parse(raw);
    if (validState(parsed)) {
      progress = normalizeState(clone(parsed));
      guestSeed = clone(progress);
    }
  }
} catch {
  // Ignore malformed local storage
}

let playing = false;
let paused = false;
let platformPaused = false;
let privacyPaused = false;
let identityLoading = true;
let resetting = false;
let runActive = false;

export let saves = null;
let scores = null;
let rankings = null;
let lastFocus = null;
let toastTimer = null;

// Active Architectural Session
const SANDBOX_PINS_KEY = 'keystone:sandbox-pins:v1';
const PB_GHOSTS_KEY = 'keystone:pb-ghosts:v1';
const DEMO_STATE_KEY = 'keystone:demolition:v1';
let selectedMode = progress.mode || 'campaign';
let sandboxTerrain = 'meadow';
let sandboxHazards = { wind: false, snow: false, flood: false, quake: false };
let sandboxUnbreakable = false;
let sandboxCustomPins = {};
let pbGhosts = {};
let demoStore = { bps: {}, cleared: {} };
try {
  const rawPins = localStorage.getItem(SANDBOX_PINS_KEY);
  if (rawPins) sandboxCustomPins = JSON.parse(rawPins) || {};
  const rawGhosts = localStorage.getItem(PB_GHOSTS_KEY);
  if (rawGhosts) pbGhosts = JSON.parse(rawGhosts) || {};
  const rawDemo = localStorage.getItem(DEMO_STATE_KEY);
  if (rawDemo) demoStore = { bps: {}, cleared: {}, ...(JSON.parse(rawDemo) || {}) };
} catch {
  // Ignore local storage parse errors
}
let activeDemolitionId = null;
let activeLevel = LEVEL_MAP[progress.currentLevel] || CAMPAIGN_LEVELS[0];
let blueprint = createBlueprint(activeLevel);
let ghostBlueprint = null;
let ghostBestCost = 0;
let bpRev = 1;
let xrayCacheRev = -1;
let xrayPreview = null;
let sim = null;
let simSpeed = 1.0;
let replayActive = false;
let replayPlaying = false;
let replayFrameIdx = 0;
let replayTimer = 0;
let bulletSfxTriggered = false;

let selectedMat = 'wood';
let toolMode = 'build'; // 'build' | 'curve' | 'truss' | 'select' | 'erase' | 'hinge' | 'pin'
let mirrorMode = true;
let orbitDragMode = false;
let briefCollapsed = false;
let lastFirstBreak = null;

let curveAnchor = null; // { ax, ay, bx, by } during 2nd step of curve shaping
let curveRise = 1.5;
let selectedJointIds = [];
let selectBox = null;
let tugState = null;

let undoStack = [];
let redoStack = [];

// Pointer & Camera Interaction State
let hoverPos = null;
let hoverJoint = null;
let hoverMember = null;
let dragStart = null;
let dragCurrent = null;
let pointerMode = ''; // '' | 'draw' | 'erase' | 'orbit' | 'pan'
let pointerLastX = 0;
let pointerLastY = 0;
let lastJointClickTime = 0;
let lastJointClickId = -1;

// Live Title Screen Attract-Mode Diorama
const titleLevel = LEVEL_MAP[5];
const titleBp = loadHintBlueprint(titleLevel);
let titleSim = createSimulation(titleBp, titleLevel);

let windowFocused = typeof document !== 'undefined' ? document.hasFocus() : true;
const foreground = () => document.visibilityState === 'visible' && windowFocused && true;
const active = () =>
  playing &&
  !paused &&
  !platformPaused &&
  !privacyPaused &&
  !identityLoading &&
  !resetting &&
  !$('modal').open &&
  foreground();

const analytics = createGameAnalytics({
  gameId: 'keystone',
  isPlaying: active,
  mode: () => progress.mode || 'campaign',
});

// =========================================================================
// PROGRESS SERIALIZATION, CLOUD SAVES & LEADERBOARDS
// =========================================================================

function currentSlotKey() {
  if (progress.mode === 'sandbox') return 'sandbox';
  if (progress.mode === 'challenge') return 'challenge';
  return `L${activeLevel.id}`;
}

function saveCurrentBlueprintIntoProgress() {
  if (!playing || !activeLevel) return;
  if (activeLevel.isDemolition) {
    demoStore.bps[activeLevel.id] = serializeBlueprint('challenge', '', blueprint);
    try {
      localStorage.setItem(DEMO_STATE_KEY, JSON.stringify(demoStore));
    } catch {
      // Ignore storage error
    }
    return;
  }
  const slot = currentSlotKey();
  const terrain = progress.mode === 'sandbox' ? sandboxTerrain : '';
  const serialized = serializeBlueprint(slot, terrain, blueprint);
  const idx = progress.blueprints.findIndex(b => b.slot === slot);
  if (blueprint.members.length === 0) {
    if (idx >= 0) progress.blueprints.splice(idx, 1);
  } else if (idx >= 0) {
    progress.blueprints[idx] = serialized;
  } else if (progress.blueprints.length < 24) {
    progress.blueprints.push(serialized);
  }
}

function capture() {
  saveCurrentBlueprintIntoProgress();
  progress = normalizeState(clone(progress));
  return clone(progress);
}

function hasGuestProgress(state) {
  return (
    state &&
    (state.levels.length > 0 || state.blueprints.length > 0 || state.stats.structuresTested > 0)
  );
}

async function persist() {
  if (identityLoading || resetting) return;
  const snap = capture();
  if (!saves?.uid) {
    try {
      localStorage.setItem(GUEST_KEY, JSON.stringify(snap));
    } catch {
      // Ignore quota errors
    }
  }
  saves?.stage(snap);
}

function checkpointScores(immediate = false) {
  if (identityLoading || resetting) return;
  void scores?.checkpoint({ immediate });
}

function saveStatus(status) {
  const pill = $('title-save-status');
  if (!pill) return;
  const map = {
    guest: 'LOCAL DEVICE SAVE',
    loading: 'CHECKING CLOUD SAVE…',
    synced: 'CLOUD SYNCED ✓',
    queued: 'CLOUD SAVE QUEUED',
    sending: 'SYNCING TO CLOUD…',
    choice: 'SAVE CONFLICT · REVIEW IN ACCOUNT',
    error: 'CLOUD SYNC PAUSED (SAVED LOCALLY)',
  };
  pill.textContent = map[status?.kind] || 'LOCAL DEVICE SAVE';
}

function applyProgress(snapshot) {
  if (!snapshot || !validState(snapshot)) {
    progress = emptyState(selectedMode);
  } else {
    progress = normalizeState(clone(snapshot));
    selectedMode = progress.mode;
  }
  if (playing) {
    loadModeAndLevel(progress.mode, progress.currentLevel, false);
  } else {
    updateTitleUI();
  }
}

async function resetProgress() {
  checkpointScores(true);
  resetting = true;
  try {
    sim = null;
    const fresh = emptyState(selectedMode);
    if (saves) {
      await saves.reset(fresh);
    }
    try {
      localStorage.removeItem(GUEST_KEY);
    } catch {
      // Ignore
    }
    progress = clone(fresh);
    undoStack = [];
    redoStack = [];
    lastFirstBreak = null;
    if (playing) {
      loadModeAndLevel(selectedMode, 1, false);
    }
    updateTitleUI();
    analytics.track('feature_used', { feature: 'progress_reset' });
    showToast('Gameplay progress reset. Personal leaderboard bests & audio settings retained.');
  } finally {
    resetting = false;
  }
}

async function connectPlatform() {
  try {
    const sdk = await import('./arcade-sdk.js');
    saves = sdk.createGameSaves({
      gameId: 'keystone',
      schemaVersion: 1,
      validate: validState,
      merge: mergeRecords,
      onApply: applyProgress,
      onStatus: saveStatus,
      onIdentity: state => {
        identityLoading = state.loading;
        if (state.loading) {
          clearInteractions();
          sound.update(false);
        } else {
          applyProgress(state.snapshot);
          sound.update(active());
        }
      },
    });
    scores = sdk.createGameScores({
      saves,
      sample: () => (identityLoading || resetting ? null : recordsFromState(capture())),
      isPlaying: active,
    });
    const onOverlayOpenChange = open => {
      platformPaused = open;
      clearInteractions();
      sound.update(active());
      if (open && playing) {
        checkpointScores(true);
        void persist();
      }
    };
    sdk.mountGameMenu({
      gameId: 'keystone',
      title: 'Keystone',
      accountApi: saves.auth,
      container: $('account-menu'),
      saves,
      progress: { reset: () => resetProgress() },
      saveHint: 'Your unlocked structural materials, 18 commission blueprints, stars, and contract progress sync together.',
      saveSummary: s => {
        const r = recordsFromState(s);
        return `${r.cleared}/18 commissions · ${r.stars}/54 ★ · ${fmt(r.score)} pts`;
      },
      formatAllTime: r =>
        `${fmt(r.score || 0)} pts · ${r.stars || 0}/54 ★ · ${r.cleared || 0}/18 cleared · ${fmt(r.challenges || 0)} contracts`,
      saveDetails: 'Blueprints and campaign progress sync privately to your arcade account. Signed-in leaderboard bests survive resets.',
      resetDescription: 'Erase your campaign blueprints and unlocked materials to start fresh. Signed-in leaderboard bests remain.',
      resetScope: () => (saves.uid ? 'Keystone progress in my account' : 'Keystone guest progress on this device'),
      resetContext: () => 'Audio preferences, account bests, and other arcade games remain untouched.',
      hasActiveRun: () => playing && blueprint.members.length > 0,
      beforeNavigate: async () => {
        checkpointScores(true);
        await persist();
        await saves.flush();
      },
      onOpenChange: onOverlayOpenChange,
    });
    $('account-fallback')?.remove();
    rankings = sdk.mountLeaderboards({
      games: [{ id: 'keystone', title: 'Keystone', hostingPath: '/keystone/' }],
      loadSummary: () => saves.auth.leaderboardSummary(),
      loadBoard: id => saves.auth.leaderboard(id),
      onOpenChange: onOverlayOpenChange,
    });
    await saves.open(hasGuestProgress(guestSeed) ? guestSeed : null);
  } catch {
    identityLoading = false;
    saveStatus({ kind: 'guest' });
  }
}

// =========================================================================
// LEVEL LOADING, UNLOCK PROGRESSION & SANDBOX CONFIGURATION
// =========================================================================

function isMaterialUnlocked(matId) {
  if (progress.mode === 'sandbox' || activeLevel?.isDemolition) return true;
  return progress.unlocked.includes(matId);
}

function highestUnlockedLevel() {
  const clearedIds = progress.levels.filter(l => l.cleared).map(l => l.id);
  const highestCleared = clearedIds.length ? Math.max(...clearedIds) : 0;
  return Math.min(CAMPAIGN_LEVELS.length, highestCleared + 1);
}

function persistSandboxPins() {
  if (progress.mode !== 'sandbox') return;
  sandboxCustomPins[sandboxTerrain] = blueprint.joints
    .filter(j => j.fixed && j.customPin)
    .map(j => [Math.round(j.x * 100), Math.round(j.y * 100)]);
  try {
    localStorage.setItem(SANDBOX_PINS_KEY, JSON.stringify(sandboxCustomPins));
  } catch {
    // Ignore storage error
  }
}

function restoreSandboxPinsOntoBlueprint() {
  if (progress.mode !== 'sandbox') return;
  const list = sandboxCustomPins[sandboxTerrain];
  if (!Array.isArray(list)) return;
  for (const pair of list) {
    if (!Array.isArray(pair) || pair.length !== 2) continue;
    toggleCustomAnchorAt(blueprint, activeLevel, pair[0] / 100, pair[1] / 100);
  }
}

function buildEffectiveSandboxLevel() {
  const base = clone(SANDBOX_PRESETS[sandboxTerrain] || SANDBOX_PRESETS.meadow);
  if (sandboxHazards.flood && (base.waterY === null || base.waterY === undefined)) {
    base.waterY = -1.6;
  }
  base.hazards = {
    wind: sandboxHazards.wind ? { vx: 22, gust: 10, label: 'Sandbox Gale (32 m/s)' } : null,
    snow: sandboxHazards.snow ? { rate: 16, label: 'Sandbox Blizzard' } : null,
    flood: sandboxHazards.flood ? { rise: 1.65, velocity: 5.8, label: 'Flash Flood (+1.7m)' } : null,
    quake: sandboxHazards.quake ? { ampX: 0.30, ampY: 0.10, freq: 3.2, label: 'Richter 7.8 Quake' } : null,
    boulders: [],
  };
  return base;
}

function loadGhostForCurrentLevel() {
  ghostBlueprint = null;
  ghostBestCost = 0;
  if (progress.mode === 'campaign' && activeLevel && !activeLevel.isDemolition) {
    const entry = pbGhosts[`L${activeLevel.id}`];
    if (entry && entry.serialized) {
      ghostBlueprint = loadBlueprintFromSerialized(activeLevel, entry.serialized);
      ghostBestCost = entry.cost || 0;
    }
  }
}

function bumpBlueprintRevision() {
  bpRev += 1;
}

function loadDemolitionCommission(demoId) {
  stopSimulation(false);
  activeDemolitionId = demoId;
  progress.mode = 'challenge';
  selectedMode = 'challenge';
  undoStack = [];
  redoStack = [];
  selectedJointIds = [];
  curveAnchor = null;
  lastFirstBreak = null;

  activeLevel = DEMOLITION_LEVELS.find(d => d.id === demoId) || DEMOLITION_LEVELS[0];
  const savedDemo = demoStore.bps[activeLevel.id];
  blueprint = savedDemo ? loadBlueprintFromSerialized(activeLevel, savedDemo) : createBlueprint(activeLevel);
  ghostBlueprint = null;
  ghostBestCost = 0;
  toolMode = 'hinge'; // Default to Mechanism [J] so players can immediately arm Explosive Bolts!
  mirrorMode = typeof activeLevel.symmetryX === 'number';
  renderer.showHint = false;
  renderer.frameLevel(activeLevel, true);
  bumpBlueprintRevision();
  renderMaterialBar();
  updateHud();
}

function loadModeAndLevel(mode, levelId = progress.currentLevel, emitAnalytics = true) {
  stopSimulation(false);
  activeDemolitionId = null;
  progress.mode = MODES.includes(mode) ? mode : 'campaign';
  selectedMode = progress.mode;
  undoStack = [];
  redoStack = [];
  selectedJointIds = [];
  curveAnchor = null;
  lastFirstBreak = null;

  if (progress.mode === 'campaign') {
    const clampedId = Math.max(1, Math.min(CAMPAIGN_LEVELS.length, levelId || 1));
    progress.currentLevel = clampedId;
    activeLevel = LEVEL_MAP[clampedId];
  } else if (progress.mode === 'sandbox') {
    const savedSb = progress.blueprints.find(b => b.slot === 'sandbox');
    if (savedSb?.terrain && SANDBOX_PRESETS[savedSb.terrain]) {
      sandboxTerrain = savedSb.terrain;
    }
    activeLevel = buildEffectiveSandboxLevel();
  } else {
    const clearedCount = progress.levels.filter(l => l.cleared).length;
    activeLevel = generateContractLevel(progress.challengeSeed, Math.max(4, clearedCount));
  }

  // Restore saved blueprint for this slot if present
  const slot = currentSlotKey();
  const savedBp = progress.blueprints.find(
    b => b.slot === slot && (progress.mode !== 'sandbox' || !b.terrain || b.terrain === sandboxTerrain)
  );
  blueprint = savedBp ? loadBlueprintFromSerialized(activeLevel, savedBp) : createBlueprint(activeLevel);
  restoreSandboxPinsOntoBlueprint();
  loadGhostForCurrentLevel();
  bumpBlueprintRevision();

  if (progress.mode !== 'sandbox' && toolMode === 'pin') {
    toolMode = 'build';
  }

  // Ensure selectedMat is unlocked
  if (!isMaterialUnlocked(selectedMat)) {
    selectedMat = 'wood';
  }
  mirrorMode = typeof activeLevel.symmetryX === 'number';
  renderer.showHint = false;
  renderer.frameLevel(activeLevel, true);

  renderMaterialBar();
  updateHud();

  if (emitAnalytics && progress.mode === 'campaign') {
    const lvRec = progress.levels.find(l => l.id === activeLevel.id);
    analytics.track('keystone_action', {
      mode: 'campaign',
      action: 'level_start',
      level: activeLevel.id,
      stars: lvRec?.stars || 0,
    });
  }
}

// =========================================================================
// SIMULATION START / STOP, BLACK-BOX REPLAY & VICTORY SETTLEMENT
// =========================================================================

function openBlackBoxReplay(jumpToSnap = false) {
  if (!sim || !sim.history?.length) return;
  replayActive = true;
  replayPlaying = !jumpToSnap;
  if (jumpToSnap && sim.firstBreak) {
    const fbTime = sim.firstBreak.time ?? 0;
    const idx = sim.history.findIndex(f => f.time >= fbTime);
    replayFrameIdx = idx >= 0 ? idx : sim.history.length - 1;
  } else {
    replayFrameIdx = 0;
  }
  replayTimer = 0;
  const slider = $('replay-slider');
  slider.max = String(Math.max(0, sim.history.length - 1));
  slider.value = String(replayFrameIdx);
  updateHud();
}

function startSimulation() {
  if (sim) return;
  if (blueprint.members.length === 0 && progress.mode !== 'sandbox') {
    showToast('Draw beams or decks between the red foundation anchors first!');
    return;
  }
  clearInteractions();
  replayActive = false;
  replayPlaying = false;
  bulletSfxTriggered = false;
  sim = createSimulation(blueprint, activeLevel, {
    isSandbox: progress.mode === 'sandbox',
    unbreakable: progress.mode === 'sandbox' && sandboxUnbreakable,
  });
  progress.stats.structuresTested += 1;
  sound.setTrack('sim');

  analytics.track('keystone_action', {
    mode: progress.mode,
    action: 'test_run',
    level: progress.mode === 'campaign' ? activeLevel.id : 0,
    stars: 0,
  });

  updateHud();
  void persist();
}

function stopSimulation(restoreDraftView = true) {
  if (!sim) return;
  if (sim.firstBreak) {
    lastFirstBreak = sim.firstBreak;
  }
  sim = null;
  replayActive = false;
  replayPlaying = false;
  tugState = null;
  sound.setTrack('build');
  if (restoreDraftView) {
    renderer.snapToBlueprintView();
  }
  $('phase-banner').hidden = true;
  $('replay-bar').hidden = true;
  $('kinetic-bar').hidden = true;
  updateHud();
}

function settleSimulationOutcome() {
  if (!sim || sim.status === 'running') return;
  const outcome = evaluateOutcome(sim);

  if (!outcome.won) {
    sound.playSfx('fail');
    const reason =
      sim.failReason ||
      (sim.firstBreak
        ? `${sim.firstBreak.matName} failed under ${sim.firstBreak.stressPct}% ${sim.firstBreak.mode}!`
        : 'Structure collapsed!');
    showToast(`⚠ ${reason} — Click [⏪ Black-Box Replay] or press SPACE to reinforce!`, 4600);
    $('phase-banner').hidden = false;
    $('phase-banner').textContent = `✕ ${reason}`;
    updateHud();
    return;
  }

  sound.playSfx('victory');
  if (outcome.brokenCount === 0) {
    progress.stats.unbreakableClears += 1;
  }

  let newlyUnlockedMat = null;

  if (progress.mode === 'campaign' && !activeLevel.isDemolition) {
    const id = activeLevel.id;
    const prevUnlocked = new Set(progress.unlocked);
    const existing = progress.levels.find(l => l.id === id);
    if (!existing) {
      progress.levels.push({
        id,
        stars: outcome.stars,
        bestScore: outcome.score,
        bestCost: outcome.cost,
        bestStress: outcome.peakStressPct,
        cleared: true,
      });
    } else {
      existing.cleared = true;
      existing.stars = Math.max(existing.stars, outcome.stars);
      existing.bestScore = Math.max(existing.bestScore, outcome.score);
      existing.bestCost = existing.bestCost > 0 ? Math.min(existing.bestCost, outcome.cost) : outcome.cost;
      existing.bestStress = Math.min(existing.bestStress, outcome.peakStressPct);
    }

    // Save Personal-Best Ghost Blueprint if first clear or lower/equal material cost!
    const gKey = `L${id}`;
    if (!pbGhosts[gKey] || outcome.cost <= pbGhosts[gKey].cost) {
      pbGhosts[gKey] = {
        cost: outcome.cost,
        serialized: serializeBlueprint(gKey, '', blueprint),
      };
      try {
        localStorage.setItem(PB_GHOSTS_KEY, JSON.stringify(pbGhosts));
      } catch {
        // Ignore storage error
      }
      loadGhostForCurrentLevel();
    }

    progress = normalizeState(progress);
    for (const matId of progress.unlocked) {
      if (!prevUnlocked.has(matId)) {
        newlyUnlockedMat = MATERIAL_MAP[matId];
      }
    }

    analytics.track('keystone_action', {
      mode: 'campaign',
      action: 'level_clear',
      level: id,
      stars: outcome.stars,
    });
    if (newlyUnlockedMat) {
      analytics.track('keystone_action', {
        mode: 'campaign',
        action: 'material_unlock',
        level: id,
        stars: outcome.stars,
      });
    }
  } else if (activeLevel.isDemolition) {
    const wasCleared = !!demoStore.cleared[activeLevel.id];
    demoStore.cleared[activeLevel.id] = Math.max(demoStore.cleared[activeLevel.id] || 0, outcome.stars);
    try {
      localStorage.setItem(DEMO_STATE_KEY, JSON.stringify(demoStore));
    } catch {
      // Ignore
    }
    if (!wasCleared) {
      progress.stats.challengesCleared += 1;
      progress = normalizeState(progress);
      analytics.track('keystone_action', {
        mode: 'challenge',
        action: 'challenge_clear',
        level: 0,
        stars: outcome.stars,
      });
    }
  } else if (progress.mode === 'challenge') {
    progress.stats.challengesCleared += 1;
    progress = normalizeState(progress);
    analytics.track('keystone_action', {
      mode: 'challenge',
      action: 'challenge_clear',
      level: 0,
      stars: outcome.stars,
    });
  }

  checkpointScores(true);
  void persist();
  renderMaterialBar();
  updateHud();

  if (progress.mode !== 'sandbox') {
    openResultsModal(outcome, newlyUnlockedMat);
  } else {
    showToast('✓ Sandbox stability run completed!');
  }
}

// =========================================================================
// UNDO / REDO & DRAFTING HELPERS
// =========================================================================

function pushUndo() {
  undoStack.push(cloneBlueprint(blueprint));
  if (undoStack.length > 50) undoStack.shift();
  redoStack.length = 0;
  bumpBlueprintRevision();
}

function undo() {
  if (sim || !undoStack.length) return;
  redoStack.push(cloneBlueprint(blueprint));
  blueprint = undoStack.pop();
  selectedJointIds = [];
  curveAnchor = null;
  lastFirstBreak = null;
  bumpBlueprintRevision();
  sound.playSfx('undo');
  updateHud();
  void persist();
}

function redo() {
  if (sim || !redoStack.length) return;
  undoStack.push(cloneBlueprint(blueprint));
  blueprint = redoStack.pop();
  selectedJointIds = [];
  curveAnchor = null;
  bumpBlueprintRevision();
  sound.playSfx('redo');
  updateHud();
  void persist();
}

function clearInteractions() {
  dragStart = null;
  dragCurrent = null;
  selectBox = null;
  tugState = null;
  pointerMode = '';
}

function showToast(msg, ms = 2600) {
  const el = $('toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, ms);
}

// =========================================================================
// HUD, MATERIAL PALETTE & MODALS
// =========================================================================

function updateTitleUI() {
  const rec = recordsFromState(progress);
  $('rec-score').textContent = fmt(rec.score);
  $('rec-stars').textContent = `${rec.stars} / ${CAMPAIGN_LEVELS.length * 3}`;
  $('rec-cleared').textContent = `${rec.cleared} / ${CAMPAIGN_LEVELS.length}`;
  $('rec-challenges').textContent = fmt(rec.challenges);

  document.querySelectorAll('.mode-card').forEach(btn => {
    const sel = btn.dataset.mode === selectedMode;
    btn.classList.toggle('selected', sel);
    btn.setAttribute('aria-pressed', String(sel));
  });

  if (selectedMode === 'campaign') {
    const hasCleared = rec.cleared > 0 || progress.blueprints.length > 0;
    $('btn-play').textContent = hasCleared
      ? `CONTINUE · L${String(progress.currentLevel).padStart(2, '0')}`
      : 'START CAMPAIGN';
  } else if (selectedMode === 'sandbox') {
    $('btn-play').textContent = 'ENTER SANDBOX STUDIO';
  } else {
    $('btn-play').textContent = 'START CONTRACT';
  }
}

function renderMaterialBar() {
  const bar = $('material-bar');
  if (!bar) return;
  bar.innerHTML = '';

  for (const m of MATERIAL_LIST) {
    const unlocked = isMaterialUnlocked(m.id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `mat-btn${selectedMat === m.id && (toolMode === 'build' || toolMode === 'curve' || toolMode === 'truss') ? ' active' : ''}${unlocked ? '' : ' locked'}`;
    btn.dataset.mat = m.id;
    const isFreeSandbox = progress.mode === 'sandbox';
    btn.title = unlocked
      ? `${m.name} [${m.key}] — ${isFreeSandbox ? 'Unlimited Free Supply' : `$${m.costPerMeter}/m`} · Max ${m.maxLength}m · ${m.desc}`
      : `Locked — Clear Commission L${String(m.unlockLevel - 1).padStart(2, '0')} to unlock ${m.name}!`;

    btn.innerHTML = `
      <span class="mat-swatch" style="background:${m.color}">${m.icon}</span>
      <span class="mat-meta">
        <strong>${esc(m.short)}</strong>
        <small>${isFreeSandbox ? `∞ FREE · [${m.key}]` : unlocked ? `$${m.costPerMeter}/m · [${m.key}]` : `🔒 L${m.unlockLevel}`}</small>
      </span>
    `;
    btn.addEventListener('click', () => {
      sound.unlock();
      if (!unlocked) {
        showToast(`🔒 Clear Commission L${String(m.unlockLevel - 1).padStart(2, '0')} to unlock ${m.name}!`);
        return;
      }
      selectedMat = m.id;
      if (toolMode !== 'curve' && toolMode !== 'truss') {
        toolMode = 'build';
      }
      curveAnchor = null;
      sound.playSfx('ui');
      renderMaterialBar();
      updateHud();
    });
    bar.appendChild(btn);
  }
}

const SKY_LABELS = {
  day: '☀ DAY',
  sunset: '🌅 SUNSET',
  night: '🌙 NIGHT',
  dawn: '🌫 DAWN',
};

function updateHud() {
  const inGame = playing;
  $('title-screen').hidden = inGame;
  document.querySelectorAll('.ingame-only').forEach(el => {
    el.hidden = !inGame;
  });
  $('btn-sound').textContent = sound.prefs.muted ? '🔇' : '♪';

  if (!inGame || !activeLevel) return;

  // Header Level Pill
  $('hud-level-tag').textContent = activeLevel.isDemolition
    ? `D0${activeLevel.demoIndex || 1}`
    : progress.mode === 'campaign'
      ? `L${String(activeLevel.id).padStart(2, '0')}`
      : progress.mode === 'sandbox'
        ? 'STUDIO'
        : 'CONTRACT';
  $('hud-level-name').textContent = activeLevel.title.replace(
    /^Sandbox · |^Contract #\d+ · |^Demolition \d+ · /,
    ''
  );

  // Budget Meter (with Ghost PB Budget Duel delta!)
  const cost = sim ? sim.cost : computeBlueprintCost(blueprint);
  const budget = activeLevel.budget || 5000;
  if (progress.mode === 'sandbox') {
    $('hud-budget-text').textContent = `UNLIMITED · ∞ (${blueprint.members.length} beams)`;
    $('hud-budget-bar').style.width = '100%';
    $('hud-budget-bar').style.background = 'linear-gradient(90deg, #0ea5e9, #14b8a6)';
  } else {
    let pbDeltaTxt = '';
    if (!sim && ghostBestCost > 0 && cost > 0 && renderer.showGhost) {
      const diff = cost - ghostBestCost;
      pbDeltaTxt = diff <= 0 ? ` (${diff === 0 ? '=PB' : `-$${fmt(-diff)} PB`})` : ` (+$${fmt(diff)})`;
    }
    $('hud-budget-text').textContent = `$${fmt(cost)} / $${fmt(budget)}${pbDeltaTxt}`;
    const pct = Math.min(100, (cost / Math.max(1, budget)) * 100);
    $('hud-budget-bar').style.width = `${pct}%`;
    $('hud-budget-bar').style.background = cost <= budget ? '#22c55e' : '#f59e0b';
  }

  // Stress Meter
  const activeSimState =
    replayActive && sim ? buildReplayRenderState(sim, replayFrameIdx) : sim;
  const stressPct = activeSimState ? Math.min(150, Math.round(activeSimState.peakStress * 100)) : 0;
  $('hud-stress-text').textContent = `${stressPct}%`;
  $('hud-stress-bar').style.width = `${Math.min(100, stressPct)}%`;
  $('hud-stress-bar').style.background =
    stressPct <= 55 ? '#22c55e' : stressPct <= 85 ? '#f59e0b' : '#ef4444';

  // Brief Panel & Hazard Chips
  $('brief-kind-badge').textContent = (activeLevel.kind || 'BUILD').toUpperCase();
  $('brief-subtitle').textContent = activeLevel.subtitle || activeLevel.title;
  $('brief-body').hidden = briefCollapsed;
  $('brief-chevron').textContent = briefCollapsed ? '▸' : '▾';
  $('brief-text').textContent = activeLevel.brief;

  const chips = [];
  if (activeLevel.hazards?.wind) chips.push(`🌬 ${activeLevel.hazards.wind.label}`);
  if (activeLevel.hazards?.snow) chips.push(`❄ ${activeLevel.hazards.snow.label}`);
  if (activeLevel.hazards?.flood) chips.push(`🌊 ${activeLevel.hazards.flood.label}`);
  if (activeLevel.hazards?.quake) chips.push(`〰 ${activeLevel.hazards.quake.label}`);
  if (activeLevel.hazards?.boulders?.length) chips.push(`🪨 ${activeLevel.hazards.boulders.length} Boulders`);
  for (const pb of activeLevel.protectedBoxes || []) chips.push(`🛡 Protect ${pb.label}`);
  for (const bc of activeLevel.boatChannels || []) chips.push(`⛵ ${bc.name} (${bc.mastTopY}m)`);
  for (const v of activeLevel.vehicles || []) chips.push(`🚗 ${v.type.toUpperCase()}`);
  $('hazard-chips').innerHTML = chips.map(c => `<span class="hz-chip">${esc(c)}</span>`).join('');

  $('sandbox-controls').hidden = progress.mode !== 'sandbox';
  $('contract-controls').hidden = progress.mode !== 'challenge' || !!activeLevel.isDemolition;
  $('tool-pin').hidden = progress.mode !== 'sandbox';
  const sbSwitch = $('btn-sandbox-mode');
  if (sbSwitch && inGame) {
    sbSwitch.innerHTML =
      progress.mode === 'sandbox'
        ? '<span>🏛</span><small>CAMPAIGN</small>'
        : '<span>🏗</span><small>SANDBOX</small>';
    sbSwitch.title =
      progress.mode === 'sandbox'
        ? 'Return to 18-Level Campaign'
        : 'Switch to Free-Play Sandbox Mode (Unlimited Materials & Supplies)';
  }
  if (progress.mode === 'sandbox') {
    document.querySelectorAll('[data-sb-terrain]').forEach(b => {
      b.classList.toggle('active', b.dataset.sbTerrain === sandboxTerrain);
    });
    $('btn-sb-wind').classList.toggle('active', sandboxHazards.wind);
    $('btn-sb-snow').classList.toggle('active', sandboxHazards.snow);
    $('btn-sb-flood').classList.toggle('active', sandboxHazards.flood);
    $('btn-sb-quake').classList.toggle('active', sandboxHazards.quake);
    $('btn-sb-unbreakable').classList.toggle('active', sandboxUnbreakable);
    const tpl = SANDBOX_TEMPLATES[sandboxTerrain];
    if (tpl) $('btn-sb-template').textContent = `✨ Sample: ${tpl.label}`;
  }

  // Selection Stamp Bar
  const showSelBar = !sim && selectedJointIds.length > 0;
  $('selection-bar').hidden = !showSelBar;
  if (showSelBar) {
    $('sel-count-label').textContent = `${selectedJointIds.length} nodes`;
  }

  // Live Kinetic Detonate / Winch / Replay Bar
  if (sim && !replayActive) {
    const hasArmedBolts = sim.members.some(m => !m.broken && m.detonateAt !== null);
    const hasWinchOrHydro = sim.members.some(m => !m.broken && (m.isWinch || m.matDef.isHydraulic));
    const canReplay = sim.history.length >= 2 && (sim.status !== 'running' || sim.firstBreak);
    $('btn-detonate').hidden = !(sim.status === 'running' && hasArmedBolts);
    const showActControls = sim.status === 'running' && sim.isSandbox && hasWinchOrHydro;
    $('btn-act-retract').hidden = !showActControls;
    $('btn-act-auto').hidden = !showActControls;
    $('btn-act-extend').hidden = !showActControls;
    if (showActControls) {
      $('btn-act-retract').classList.toggle('active', sim.manualActuator === 1);
      $('btn-act-auto').classList.toggle('active', sim.manualActuator === null);
      $('btn-act-extend').classList.toggle('active', sim.manualActuator === -1);
    }
    $('btn-open-replay').hidden = !canReplay;
    $('kinetic-bar').hidden = !(
      (sim.status === 'running' && hasArmedBolts) ||
      showActControls ||
      canReplay
    );
  } else {
    $('kinetic-bar').hidden = true;
  }

  // Black-Box Replay Scrubber Bar
  $('replay-bar').hidden = !(sim && replayActive);
  if (sim && replayActive) {
    $('btn-rep-play').textContent = replayPlaying ? '⏸' : '▶';
    $('btn-rep-snap').hidden = !sim.firstBreak;
    const f = sim.history[replayFrameIdx] || { time: 0 };
    $('replay-time-label').textContent = `${Number(f.time || 0).toFixed(2)}s`;
    $('replay-slider').max = String(Math.max(0, sim.history.length - 1));
    $('replay-slider').value = String(replayFrameIdx);
  }

  // Test Button & Phase Banner
  const btnTest = $('btn-test');
  btnTest.classList.toggle('running', !!sim);
  $('test-icon').textContent = sim ? '■' : '▶';
  $('test-label').textContent = sim ? 'STOP' : 'TEST';

  if (sim && replayActive) {
    const f = sim.history[replayFrameIdx];
    $('phase-banner').hidden = false;
    $('phase-banner').textContent = `⏪ BLACK-BOX REPLAY · ${Number(f?.time || 0).toFixed(2)}s · ${f?.phaseLabel || ''}`;
  } else if (sim && sim.status === 'running') {
    const ph = sim.phases[sim.phaseIndex];
    $('phase-banner').hidden = false;
    $('phase-banner').textContent =
      sim.bulletTime > 0
        ? `⚡ FRACTURE CAM (0.2×) · ${sim.firstBreak?.matName || 'Strut'} Snapped!`
        : sim.phases.length > 1
          ? `⚡ Phase ${sim.phaseIndex + 1}/${sim.phases.length}: ${ph.label}`
          : `⚡ ${ph.label} · ${sim.time.toFixed(1)}s${progress.mode === 'sandbox' ? ' · Drag Structure to Tug!' : ''}`;
  } else if (!sim) {
    $('phase-banner').hidden = true;
  }

  // Material Spec Strip & Tool Active States
  const curMat = MATERIAL_MAP[selectedMat] || MATERIAL_MAP.wood;
  const priceTag = progress.mode === 'sandbox' ? '∞ Unlimited Supply' : `$${curMat.costPerMeter}/m`;
  $('mat-info-strip').textContent =
    toolMode === 'erase'
      ? '✖ Erase Tool — Click or drag across beams to remove'
      : toolMode === 'curve'
        ? curveAnchor
          ? '⌒ Curve Shaping — Move up/down to bend Arch or Parabolic Suspension Cable (+ auto-hangers), then Click to build!'
          : `⌒ Curve Tool [C] — Drag across a span with ${curMat.short} to shape an ideal Arch or Parabolic Cable!`
        : toolMode === 'truss'
          ? `△ Auto-Truss Brush [T] — Drag between anchors to auto-triangulate a complete ${curMat.short} Warren/Pratt Truss!`
          : toolMode === 'select'
            ? '⬚ Box-Select Tool [S] — Drag marquee around a floor or truss bay to Stack Story ↑, Clone, Nudge [Arrows], or Delete!'
            : toolMode === 'hinge'
              ? '⚙ Mechanism Tool [J] — Click Joint for Split Hinge, or Click Beam to cycle Winch % / Counterweight kg / Explosive Bolt 🧨 / Hydraulic %'
              : toolMode === 'pin'
                ? '📌 Sandbox Anchor Pin Tool — Click anywhere on the grid or an existing joint to place/remove immovable Foundation Pins!'
                : `${curMat.icon} ${curMat.name} · ${priceTag} · Max ${curMat.maxLength}m · ${curMat.role} — ${curMat.desc}`;

  $('tool-build').classList.toggle('active', toolMode === 'build');
  $('tool-curve').classList.toggle('active', toolMode === 'curve');
  $('tool-truss').classList.toggle('active', toolMode === 'truss');
  $('tool-select').classList.toggle('active', toolMode === 'select');
  $('tool-erase').classList.toggle('active', toolMode === 'erase');
  $('tool-hinge').classList.toggle('active', toolMode === 'hinge');
  $('tool-pin').classList.toggle('active', toolMode === 'pin');
  $('btn-mirror').classList.toggle('active', mirrorMode && typeof activeLevel.symmetryX === 'number');
  $('btn-mirror').disabled = typeof activeLevel.symmetryX !== 'number';
  $('btn-grid').classList.toggle('active', renderer.showGrid);
  $('btn-hint').classList.toggle('active', renderer.showHint);
  $('btn-hint').disabled = !activeLevel.hint;
  $('btn-sky').textContent = SKY_LABELS[renderer.lightingMood] || '☀ DAY';
  $('btn-sky').classList.toggle('active', renderer.lightingMood !== 'day');
  $('btn-ride-cam').classList.toggle('active', renderer.rideAlongCam);
  $('btn-orbit-mode').classList.toggle('active', orbitDragMode);
  $('btn-xray').classList.toggle('active', renderer.showXray);
  $('btn-ghost').classList.toggle('active', renderer.showGhost);
  $('btn-ghost').disabled = !ghostBlueprint;
  $('btn-heatmap').classList.toggle('active', renderer.showStress);
  $('btn-speed').textContent = `${simSpeed}×`;
}

// =========================================================================
// BOUNDED ACCESSIBLE MODALS (ATLAS, DEMOLITION LAB, STAMP SHARE, GUIDE)
// =========================================================================

function openModal(titleText, renderFn) {
  lastFocus = document.activeElement;
  clearInteractions();
  $('modal-title').textContent = titleText;
  const body = $('modal-body');
  body.innerHTML = '';
  renderFn(body);
  const dlg = $('modal');
  if (!dlg.open) dlg.showModal();
  sound.update(active());
  $('modal-close').focus();
}

function closeModal() {
  const dlg = $('modal');
  if (dlg.open) dlg.close();
  sound.update(active());
  if (lastFocus && typeof lastFocus.focus === 'function') {
    lastFocus.focus();
  } else if (playing) {
    $('viewport-overlay').focus();
  }
}

function openAtlasModal() {
  const maxUnlocked = highestUnlockedLevel();
  openModal('Commission Atlas & Controlled Demolition Lab', body => {
    const modeStrip = document.createElement('div');
    modeStrip.className = 'modal-actions';
    modeStrip.style.marginTop = '0';
    modeStrip.style.marginBottom = '14px';
    modeStrip.innerHTML = `
      <button type="button" class="btn-secondary" data-jump-mode="sandbox">🏗 Sandbox Studio (∞)</button>
      <button type="button" class="btn-secondary" data-jump-mode="challenge">🎲 Procedural Contracts</button>
    `;
    modeStrip.querySelectorAll('[data-jump-mode]').forEach(b => {
      b.addEventListener('click', () => {
        closeModal();
        enterGameplay(b.dataset.jumpMode, 1);
      });
    });
    body.appendChild(modeStrip);

    // Controlled Demolition Lab Section!
    const demoSec = document.createElement('section');
    demoSec.className = 'chapter-block';
    demoSec.innerHTML = `
      <div class="chapter-head">
        <h3>🧨 Controlled Demolition Lab</h3>
        <span>Timed Explosive Separation Bolts &amp; Precision Winch Felling</span>
      </div>
      <div class="level-grid"></div>
    `;
    const demoGrid = demoSec.querySelector('.level-grid');
    for (const dl of DEMOLITION_LEVELS) {
      const stars = demoStore.cleared[dl.id] || 0;
      const starStr = '★'.repeat(stars) + '☆'.repeat(3 - stars);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `level-card${playing && activeLevel?.id === dl.id ? ' current' : ''}`;
      card.innerHTML = `
        <div class="lc-top">
          <span>D0${dl.demoIndex} · DEMOLITION</span>
          <span class="lc-stars">${starStr}</span>
        </div>
        <strong>${esc(dl.title.replace(/^Demolition \d+ · /, ''))}</strong>
        <small>Drop &lt;= ${dl.demolitionMaxY}m · Budget $${fmt(dl.budget)}</small>
      `;
      card.addEventListener('click', () => {
        closeModal();
        sound.unlock();
        playing = true;
        paused = false;
        sound.setTrack('build');
        loadDemolitionCommission(dl.id);
        if (!runActive) {
          runActive = true;
          analytics.start('challenge');
        }
        sound.update(active());
        $('viewport-overlay').focus();
      });
      demoGrid.appendChild(card);
    }
    body.appendChild(demoSec);

    for (const ch of CHAPTERS) {
      const sec = document.createElement('section');
      sec.className = 'chapter-block';
      sec.innerHTML = `
        <div class="chapter-head">
          <h3>Chapter ${ch.id}: ${esc(ch.name)}</h3>
          <span>${esc(ch.subtitle)}</span>
        </div>
        <div class="level-grid"></div>
      `;
      const grid = sec.querySelector('.level-grid');
      const chLevels = CAMPAIGN_LEVELS.filter(l => l.chapter === ch.id);
      for (const lv of chLevels) {
        const rec = progress.levels.find(r => r.id === lv.id);
        const stars = rec?.stars || 0;
        const unlocked = lv.id <= maxUnlocked;
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `level-card${playing && progress.mode === 'campaign' && !activeLevel?.isDemolition && activeLevel.id === lv.id ? ' current' : ''}`;
        card.disabled = !unlocked;
        const starStr = unlocked ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '🔒 Locked';
        card.innerHTML = `
          <div class="lc-top">
            <span>L${String(lv.id).padStart(2, '0')} · ${esc(lv.kind.toUpperCase())}</span>
            <span class="lc-stars">${starStr}</span>
          </div>
          <strong>${esc(lv.title)}</strong>
          <small>Budget $${fmt(lv.budget)}${rec?.bestScore ? ` · Best ${fmt(rec.bestScore)} pts` : ''}</small>
        `;
        card.addEventListener('click', () => {
          closeModal();
          enterGameplay('campaign', lv.id);
        });
        grid.appendChild(card);
      }
      body.appendChild(sec);
    }
  });
}

function openStampModal() {
  const stamp = encodeBlueprintStamp(blueprint, progress.mode === 'sandbox' ? sandboxTerrain : '');
  openModal('📋 Blueprint Stamp · Share & Import', body => {
    body.innerHTML = `
      <p style="margin:0 0 8px;color:#cbd5e1;font-size:0.82rem">
        Copy your compact <strong>Blueprint Stamp</strong> to share this creation or back up a PB solution—or paste any <code>KS1.</code> Stamp below to import it onto the current site!
      </p>
      <label for="stamp-export" style="display:block;font-size:0.7rem;font-weight:800;color:#94a3b8;margin-bottom:4px">CURRENT BLUEPRINT STAMP (${blueprint.members.length} BEAMS)</label>
      <textarea id="stamp-export" class="stamp-box" readonly>${esc(stamp)}</textarea>
      <div class="modal-actions" style="margin-top:8px;margin-bottom:14px">
        <button id="btn-copy-stamp" type="button" class="btn-primary">📋 COPY STAMP CODE</button>
      </div>
      <label for="stamp-import" style="display:block;font-size:0.7rem;font-weight:800;color:#94a3b8;margin-bottom:4px">PASTE STAMP CODE TO IMPORT</label>
      <textarea id="stamp-import" class="stamp-box" placeholder="Paste a KS1.... Blueprint Stamp here"></textarea>
      <div class="modal-actions">
        <button id="btn-apply-stamp" type="button" class="btn-secondary">⬇ IMPORT BLUEPRINT</button>
        <button id="btn-close-stamp" type="button" class="btn-ghost">CLOSE</button>
      </div>
    `;

    body.querySelector('#btn-copy-stamp').addEventListener('click', async () => {
      const area = body.querySelector('#stamp-export');
      area.select();
      try {
        await navigator.clipboard.writeText(stamp);
      } catch {
        document.execCommand?.('copy');
      }
      sound.playSfx('stamp');
      analytics.track('feature_used', { feature: 'challenge_shared' });
      showToast('📋 Blueprint Stamp copied to clipboard!');
    });

    body.querySelector('#btn-apply-stamp').addEventListener('click', () => {
      const raw = body.querySelector('#stamp-import').value;
      const allowed =
        progress.mode === 'sandbox' || activeLevel?.isDemolition ? null : progress.unlocked;
      const res = decodeBlueprintStamp(raw, activeLevel, allowed);
      if (!res.ok) {
        showToast(`⚠ ${res.reason}`, 2600);
        return;
      }
      stopSimulation(true);
      pushUndo();
      if (progress.mode === 'sandbox' && res.terrain && SANDBOX_PRESETS[res.terrain] && res.terrain !== sandboxTerrain) {
        sandboxTerrain = res.terrain;
        activeLevel = buildEffectiveSandboxLevel();
        renderer.frameLevel(activeLevel, true);
        const reDecoded = decodeBlueprintStamp(raw, activeLevel, null);
        blueprint = reDecoded.ok ? reDecoded.blueprint : res.blueprint;
      } else {
        blueprint = res.blueprint;
      }
      sound.playSfx('stamp');
      closeModal();
      updateHud();
      void persist();
      showToast(
        res.skippedLocked
          ? `✓ Imported blueprint (${res.skippedLocked} locked beams skipped)!`
          : `✓ Imported Blueprint Stamp (${blueprint.members.length} beams)!`
      );
    });

    body.querySelector('#btn-close-stamp').addEventListener('click', () => closeModal());
  });
}

function openResultsModal(outcome, newlyUnlockedMat) {
  openModal(activeLevel.isDemolition ? 'Demolition Complete!' : 'Commission Complete!', body => {
    const starDisplay = '★'.repeat(outcome.stars) + '☆'.repeat(3 - outcome.stars);
    const nextId =
      progress.mode === 'campaign' && !activeLevel.isDemolition && activeLevel.id < CAMPAIGN_LEVELS.length
        ? activeLevel.id + 1
        : null;
    const nextDemo = activeLevel.isDemolition
      ? DEMOLITION_LEVELS.find(d => d.demoIndex === (activeLevel.demoIndex || 0) + 1)
      : null;

    let unlockHtml = '';
    if (newlyUnlockedMat) {
      unlockHtml = `
        <div class="unlock-banner">
          <span class="unlock-icon">${newlyUnlockedMat.icon}</span>
          <div>
            <strong style="color:#fde68a">NEW MATERIAL UNLOCKED: ${esc(newlyUnlockedMat.name.toUpperCase())}!</strong>
            <div style="font-size:0.78rem;color:#e2e8f0;margin-top:2px">${esc(newlyUnlockedMat.desc)}</div>
          </div>
        </div>
      `;
    }

    body.innerHTML = `
      <div class="result-hero">
        <div class="result-stars" aria-label="${outcome.stars} out of 3 stars">${starDisplay}</div>
        <div style="color:#cbd5e1;font-size:0.86rem">
          ${activeLevel.isDemolition
            ? 'Precision Demolition! Tower felled cleanly below target height with zero neighbor damage.'
            : outcome.stars === 3
              ? 'Masterpiece Engineering! Unbreakable, under budget, and high safety margin.'
              : outcome.stars === 2
                ? 'Solid On-Budget Clear! Keep peak stress <= 85% with zero breaks for 3 Stars.'
                : `Structure Held! Trim cost to $${fmt(outcome.budget)} or less for 2 & 3 Stars.`}
        </div>
      </div>
      ${unlockHtml}
      <div class="result-stats">
        <div class="stat-tile"><small>ENGINEERING SCORE</small><strong style="color:#fde68a">${fmt(outcome.score)}</strong></div>
        <div class="stat-tile"><small>MATERIAL COST</small><strong>$${fmt(outcome.cost)} / $${fmt(outcome.budget)}</strong></div>
        <div class="stat-tile"><small>PEAK STRESS</small><strong>${outcome.peakStressPct}% (${outcome.brokenCount} breaks)</strong></div>
      </div>
      <div class="modal-actions">
        ${nextId ? '<button id="res-next" type="button" class="btn-primary">NEXT COMMISSION →</button>' : ''}
        ${nextDemo ? '<button id="res-next-demo" type="button" class="btn-primary">NEXT DEMOLITION →</button>' : ''}
        ${progress.mode === 'challenge' && !activeLevel.isDemolition ? '<button id="res-next-contract" type="button" class="btn-primary">NEXT CONTRACT →</button>' : ''}
        <button id="res-replay" type="button" class="btn-secondary">⏪ BLACK-BOX REPLAY</button>
        <button id="res-stamp" type="button" class="btn-secondary">📋 SHARE STAMP</button>
        <button id="res-edit" type="button" class="btn-ghost">IMPROVE DESIGN</button>
        <button id="res-atlas" type="button" class="btn-ghost">ATLAS</button>
      </div>
    `;

    body.querySelector('#res-next')?.addEventListener('click', () => {
      closeModal();
      loadModeAndLevel('campaign', nextId, true);
    });
    body.querySelector('#res-next-demo')?.addEventListener('click', () => {
      closeModal();
      loadDemolitionCommission(nextDemo.id);
    });
    body.querySelector('#res-next-contract')?.addEventListener('click', () => {
      closeModal();
      progress.challengeSeed = ((progress.challengeSeed * 1664525 + 1013904223) >>> 0) % 2147483640 + 1;
      loadModeAndLevel('challenge', 1, true);
      void persist();
    });
    body.querySelector('#res-replay')?.addEventListener('click', () => {
      closeModal();
      openBlackBoxReplay(false);
    });
    body.querySelector('#res-stamp')?.addEventListener('click', () => {
      openStampModal();
    });
    body.querySelector('#res-edit')?.addEventListener('click', () => {
      closeModal();
      stopSimulation(true);
    });
    body.querySelector('#res-atlas')?.addEventListener('click', () => {
      openAtlasModal();
    });
  });
}

function openSettingsModal() {
  analytics.track('feature_used', { feature: 'settings' });
  openModal('Menu · Audio & Architectural Controls', body => {
    body.innerHTML = `
      <div class="settings-group">
        <div class="setting-row">
          <div>
            <strong>Master Audio Mute</strong>
            <div style="font-size:0.74rem;color:#94a3b8">Mute all soundtrack and physics sound effects</div>
          </div>
          <button id="set-mute" type="button" class="btn-secondary">${sound.prefs.muted ? '🔇 Muted (Click to Unmute)' : '♪ Sound Active'}</button>
        </div>
        <div class="setting-row">
          <label for="set-music"><strong>Music Volume</strong></label>
          <input id="set-music" type="range" min="0" max="100" value="${Math.round(sound.prefs.music * 100)}">
        </div>
        <div class="setting-row">
          <label for="set-sfx"><strong>Effects Volume</strong></label>
          <input id="set-sfx" type="range" min="0" max="100" value="${Math.round(sound.prefs.sfx * 100)}">
        </div>
      </div>
      <div class="modal-actions">
        ${playing ? '<button id="set-resume" type="button" class="btn-primary">RESUME BUILDING</button>' : ''}
        <button id="set-guide" type="button" class="btn-secondary">ARCHITECT’S GUIDE</button>
        ${playing ? '<button id="set-title" type="button" class="btn-ghost">RETURN TO TITLE</button>' : ''}
      </div>
    `;

    const muteBtn = body.querySelector('#set-mute');
    muteBtn.addEventListener('click', () => {
      sound.unlock();
      const m = sound.toggleMute();
      muteBtn.textContent = m ? '🔇 Muted (Click to Unmute)' : '♪ Sound Active';
      $('btn-sound').textContent = m ? '🔇' : '♪';
    });
    body.querySelector('#set-music').addEventListener('input', e => {
      sound.unlock();
      sound.setMusicVolume(Number(e.target.value) / 100);
    });
    body.querySelector('#set-sfx').addEventListener('input', e => {
      sound.unlock();
      sound.setSfxVolume(Number(e.target.value) / 100);
    });
    body.querySelector('#set-resume')?.addEventListener('click', () => closeModal());
    body.querySelector('#set-guide')?.addEventListener('click', () => openGuideModal());
    body.querySelector('#set-title')?.addEventListener('click', () => {
      closeModal();
      stopSimulation(false);
      checkpointScores(true);
      void persist();
      playing = false;
      sound.setTrack('title');
      renderer.frameLevel(titleLevel, true);
      updateTitleUI();
      updateHud();
    });
  });
}

function openGuideModal() {
  openModal('Architect’s Guide & Power Tools', body => {
    body.innerHTML = `
      <div class="guide-grid">
        <div class="guide-card">
          <h3>1. Smart CAD: Curve [C], Truss [T] &amp; Select [S]</h3>
          <p>Use <strong>Curve [C]</strong> to bend ideal Stone Arches or Parabolic Suspension Cables with auto-hangers! Use <strong>Truss [T]</strong> to triangulate spans in one drag, or <strong>Select [S]</strong> to box-select and <strong>Stack Stories</strong> upward.</p>
        </div>
        <div class="guide-card">
          <h3>2. Mechanisms [J]: Winches, Weights &amp; Bolts</h3>
          <p>Click joints with <strong>Mech [J]</strong> for Split Hinges, or click beams to cycle <strong>Hydraulic %</strong>, <strong>Motorized Cable Winches</strong>, <strong>Cast-Iron Counterweights</strong>, and <strong>Explosive Separation Bolts [D]</strong>!</p>
        </div>
        <div class="guide-card">
          <h3>3. Force-Flow X-Ray [F] &amp; Black-Box Replay [R]</h3>
          <p>Toggle <strong>X-Ray [F]</strong> while drafting to preview compression/tension flow and unbraced joints. After any collapse or clear, scrub the 10-second <strong>Black-Box Replay [R]</strong> to pinpoint the exact root-cause snap!</p>
        </div>
        <div class="guide-card">
          <h3>4. Ride-Along Cam [V], Sky Moods [K] &amp; Stamps</h3>
          <p>Cycle <strong>Day / Sunset / Night / Dawn [K]</strong>, ride across your swaying bridge with <strong>Ride-Along Cam [V]</strong>, tug structures live in Sandbox, and share creations via <strong>Blueprint Stamps</strong>!</p>
        </div>
      </div>
      <div class="modal-actions">
        <button id="guide-ok" type="button" class="btn-primary">GOT IT · LET’S BUILD</button>
      </div>
    `;
    body.querySelector('#guide-ok').addEventListener('click', () => closeModal());
  });
}

// =========================================================================
// ENTER GAMEPLAY FLOW
// =========================================================================

function enterGameplay(mode = selectedMode, levelId = progress.currentLevel) {
  sound.unlock();
  playing = true;
  paused = false;
  sound.setTrack('build');
  loadModeAndLevel(mode, levelId, true);

  if (!runActive) {
    runActive = true;
    analytics.start(progress.mode);
  } else {
    // Update mode getter cleanly
    checkpointScores(true);
  }
  sound.update(active());
  $('viewport-overlay').focus();
}

// =========================================================================
// POINTER, TOUCH & KEYBOARD INPUT HANDLERS
// =========================================================================

const overlay = $('viewport-overlay');

function canvasCoords(e) {
  const r = overlay.getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top };
}

function snappedPoint(wx, wy, fine = false) {
  const j = findJointNear(blueprint, wx, wy, 0.36);
  if (j) return { x: j.x, y: j.y, joint: j };
  const step = fine ? 0.25 : 0.5;
  return { x: roundGrid(wx, step), y: roundGrid(wy, step), joint: null };
}

overlay.addEventListener('contextmenu', e => e.preventDefault());

overlay.addEventListener('pointerdown', e => {
  if (!playing || $('modal').open) return;
  sound.unlock();
  sound.update(active());
  overlay.setPointerCapture?.(e.pointerId);

  const pt = canvasCoords(e);
  pointerLastX = e.clientX;
  pointerLastY = e.clientY;

  const world = renderer.screenToWorld(pt.x, pt.y);

  // Live Sandbox Physical Tug during Simulation!
  if (sim && sim.status === 'running' && !replayActive && progress.mode === 'sandbox' && e.button === 0 && !orbitDragMode && !e.altKey) {
    const tugged = applyLiveTug(sim, world.x, world.y, null);
    if (tugged) {
      pointerMode = 'tug';
      tugState = { joint: tugged, targetX: world.x, targetY: world.y };
      return;
    }
  }

  // Middle mouse, Alt+drag, Orbit Mode, or Simulation Drag -> 3D Camera Orbit
  if (e.button === 1 || (e.button === 0 && (e.altKey || orbitDragMode)) || (sim && e.button === 0)) {
    pointerMode = 'orbit';
    return;
  }

  // Right mouse button -> Cancel Curve Shaping, Erase hovered beam, or 3D Orbit!
  if (e.button === 2) {
    if (!sim && curveAnchor) {
      curveAnchor = null;
      updateHud();
      return;
    }
    if (!sim) {
      const m = findMemberNear(blueprint, world.x, world.y, 0.3);
      if (m) {
        if (m.preexisting) {
          showToast('Condemned strut — use Mechanism [J] to arm an Explosive Bolt!', 1800);
          return;
        }
        pushUndo();
        deleteMember(blueprint, m.id, activeLevel, mirrorMode);
        sound.playSfx('erase');
        pointerMode = 'erase';
        updateHud();
        void persist();
        return;
      }
    }
    pointerMode = 'orbit';
    return;
  }

  if (sim || e.button !== 0) return;

  // Step 2 of Curve Shaping: Click once to commit the shaped Arch / Parabolic Suspension Curve!
  if (toolMode === 'curve' && curveAnchor) {
    const snapCopy = cloneBlueprint(blueprint);
    const spandrelMat = isMaterialUnlocked('steel') ? 'steel' : 'wood';
    const res = placeCurveSpan(
      blueprint,
      activeLevel,
      curveAnchor.ax,
      curveAnchor.ay,
      curveAnchor.bx,
      curveAnchor.by,
      curveRise,
      selectedMat,
      { mirror: mirrorMode, spandrelMat }
    );
    curveAnchor = null;
    if (res.ok) {
      undoStack.push(snapCopy);
      if (undoStack.length > 50) undoStack.shift();
      redoStack.length = 0;
      bumpBlueprintRevision();
      lastFirstBreak = null;
      sound.playSfx('place', selectedMat);
      updateHud();
      void persist();
    } else if (res.reason) {
      showToast(res.reason, 1800);
    }
    return;
  }

  // Double-click joint shortcut -> Toggle Split Hinge!
  const nearJ = findJointNear(blueprint, world.x, world.y, 0.34);
  const nowMs = performance.now();
  if (nearJ && !nearJ.fixed && !nearJ.lugId && toolMode === 'build') {
    if (nearJ.id === lastJointClickId && nowMs - lastJointClickTime < 340) {
      pushUndo();
      toggleSplitJoint(blueprint, nearJ.id);
      sound.playSfx('hinge');
      showToast(nearJ.split ? '⚙ Split Drawbridge Hinge enabled on joint!' : 'Joint restored to solid pin.');
      updateHud();
      void persist();
      lastJointClickId = -1;
      return;
    }
    lastJointClickId = nearJ.id;
    lastJointClickTime = nowMs;
  }

  if (toolMode === 'erase') {
    pointerMode = 'erase';
    const m = findMemberNear(blueprint, world.x, world.y, 0.32);
    if (m) {
      if (m.preexisting) {
        showToast('Condemned strut — use Mechanism [J] to arm an Explosive Bolt!', 1800);
        return;
      }
      pushUndo();
      deleteMember(blueprint, m.id, activeLevel, mirrorMode);
      sound.playSfx('erase');
      updateHud();
      void persist();
    }
    return;
  }

  if (toolMode === 'hinge') {
    if (nearJ && !nearJ.fixed && !nearJ.lugId && !nearJ.preexisting) {
      pushUndo();
      toggleSplitJoint(blueprint, nearJ.id);
      sound.playSfx('hinge');
      showToast(nearJ.split ? '⚙ Split Drawbridge Hinge enabled!' : 'Joint restored to solid pin.');
      updateHud();
      void persist();
      return;
    }
    const nearM = findMemberNear(blueprint, world.x, world.y, 0.34);
    if (nearM) {
      pushUndo();
      const g = cycleMemberGadget(blueprint, nearM.id, activeLevel, mirrorMode);
      sound.playSfx(g?.kind === 'winch' ? 'winch' : 'hinge');
      const desc =
        !g || g.kind === 'none'
          ? 'Standard structural member (gadget cleared).'
          : g.kind === 'hydraulic'
            ? `⚙ Hydraulic Piston stroke set to ${g.badge}`
            : g.kind === 'winch'
              ? `⚙ Motorized Cable Winch set to ${g.badge}`
              : g.kind === 'counterweight'
                ? `⚖ Cast-Iron Counterweight (${g.massKg}kg) attached!`
                : `🧨 Explosive Separation Bolt armed (${g.delaySec.toFixed(1)}s / [D] manual)!`;
      showToast(desc, 2200);
      updateHud();
      void persist();
    }
    return;
  }

  if (toolMode === 'pin' && progress.mode === 'sandbox') {
    pushUndo();
    const res = toggleCustomAnchorAt(blueprint, activeLevel, world.x, world.y);
    if (res.ok) {
      sound.playSfx('hinge');
      persistSandboxPins();
      showToast(
        res.state === 'unpinned'
          ? 'Foundation pin removed.'
          : `📌 Fixed Foundation Anchor placed at (${res.joint.x.toFixed(1)}, ${res.joint.y.toFixed(1)})!`
      );
      updateHud();
      void persist();
    } else if (res.reason) {
      showToast(res.reason, 1600);
    }
    return;
  }

  // Build / Curve / Truss / Select Mode: Snap camera gently to front blueprint plane if rotated far
  if (Math.abs(renderer.orbitYaw) > 0.28 || Math.abs(renderer.orbitPitch) > 0.28) {
    renderer.snapToBlueprintView();
  }

  if (toolMode === 'select') {
    selectBox = { x1: world.x, y1: world.y, x2: world.x, y2: world.y };
    pointerMode = 'select';
    return;
  }

  const snap = snappedPoint(world.x, world.y, e.shiftKey);
  dragStart = { x: snap.x, y: snap.y };
  dragCurrent = { x: snap.x, y: snap.y };
  pointerMode = 'draw';
});

overlay.addEventListener('pointermove', e => {
  if (!playing) return;
  const pt = canvasCoords(e);
  const dx = e.clientX - pointerLastX;
  const dy = e.clientY - pointerLastY;
  pointerLastX = e.clientX;
  pointerLastY = e.clientY;

  if (pointerMode === 'orbit') {
    renderer.targetYaw = Math.max(-1.15, Math.min(1.15, renderer.targetYaw - dx * 0.0065));
    renderer.targetPitch = Math.max(-0.25, Math.min(0.85, renderer.targetPitch + dy * 0.0055));
    return;
  }

  const world = renderer.screenToWorld(pt.x, pt.y);
  if (pointerMode === 'tug' && sim && tugState?.joint) {
    tugState.targetX = world.x;
    tugState.targetY = world.y;
    applyLiveTug(sim, world.x, world.y, tugState.joint.id);
    return;
  }

  hoverJoint = !sim ? findJointNear(blueprint, world.x, world.y, 0.34) : null;
  hoverMember = !sim ? findMemberNear(blueprint, world.x, world.y, 0.28) : null;
  const snap = snappedPoint(world.x, world.y, e.shiftKey);
  hoverPos = { x: snap.x, y: snap.y };

  if (toolMode === 'curve' && curveAnchor && !sim) {
    const midY = (curveAnchor.ay + curveAnchor.by) * 0.5;
    curveRise = Math.max(-6.0, Math.min(6.0, roundGrid(world.y - midY, 0.25)));
    return;
  }

  if (pointerMode === 'select' && selectBox && !sim) {
    selectBox.x2 = world.x;
    selectBox.y2 = world.y;
    return;
  }

  if (pointerMode === 'erase' && !sim && hoverMember && !hoverMember.preexisting) {
    pushUndo();
    deleteMember(blueprint, hoverMember.id, activeLevel, mirrorMode);
    sound.playSfx('erase');
    updateHud();
    void persist();
  } else if (pointerMode === 'draw' && dragStart) {
    dragCurrent = { x: snap.x, y: snap.y, shift: !!e.shiftKey };
  }
});

window.addEventListener('pointerup', e => {
  if (pointerMode === 'select' && selectBox && !sim) {
    selectedJointIds = findJointsInBox(
      blueprint,
      selectBox.x1,
      selectBox.y1,
      selectBox.x2,
      selectBox.y2
    );
    selectBox = null;
    pointerMode = '';
    updateHud();
    return;
  }

  if (pointerMode === 'draw' && dragStart && dragCurrent && !sim) {
    const len = Math.hypot(dragCurrent.x - dragStart.x, dragCurrent.y - dragStart.y);
    if (len >= 0.35) {
      if (toolMode === 'curve' && len >= 0.9) {
        curveAnchor = {
          ax: dragStart.x,
          ay: dragStart.y,
          bx: dragCurrent.x,
          by: dragCurrent.y,
        };
        curveRise = selectedMat === 'cable' ? -1.5 : 1.75;
        clearInteractions();
        updateHud();
        return;
      }

      const beforeCount = blueprint.members.length;
      const snapCopy = cloneBlueprint(blueprint);
      const mat = MATERIAL_MAP[selectedMat] || MATERIAL_MAP.wood;
      let res;
      if (toolMode === 'truss' && len >= 0.9) {
        const deckMat = isMaterialUnlocked('concrete') && selectedMat === 'concrete'
          ? 'concrete'
          : isMaterialUnlocked('deck')
            ? 'deck'
            : null;
        const depth = e?.shiftKey || dragCurrent.shift ? -1.5 : 1.5;
        res = placeAutoTruss(
          blueprint,
          activeLevel,
          dragStart.x,
          dragStart.y,
          dragCurrent.x,
          dragCurrent.y,
          depth,
          selectedMat,
          deckMat,
          { mirror: mirrorMode }
        );
      } else {
        res =
          len <= mat.maxLength + 0.05
            ? placeMember(blueprint, activeLevel, dragStart.x, dragStart.y, dragCurrent.x, dragCurrent.y, selectedMat, {
                mirror: mirrorMode,
              })
            : placeSpanLine(blueprint, activeLevel, dragStart.x, dragStart.y, dragCurrent.x, dragCurrent.y, selectedMat, {
                mirror: mirrorMode,
              });
      }
      if (res.ok) {
        undoStack.push(snapCopy);
        if (undoStack.length > 50) undoStack.shift();
        redoStack.length = 0;
        bumpBlueprintRevision();
        lastFirstBreak = null;
        sound.playSfx('place', selectedMat);
        updateHud();
        void persist();
      } else if (res.reason && blueprint.members.length === beforeCount) {
        showToast(res.reason, 1600);
      }
    }
  }
  clearInteractions();
});

overlay.addEventListener(
  'wheel',
  e => {
    if (!playing || $('modal').open) return;
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    renderer.targetZoom = Math.max(0.55, Math.min(2.4, renderer.targetZoom * factor));
  },
  { passive: false }
);

// Keyboard Controls
window.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

  if (e.key === 'Escape') {
    if ($('modal').open) {
      e.preventDefault();
      closeModal();
      return;
    }
    if (!sim && curveAnchor) {
      e.preventDefault();
      curveAnchor = null;
      updateHud();
      return;
    }
    if (!sim && selectedJointIds.length > 0) {
      e.preventDefault();
      selectedJointIds = [];
      updateHud();
      return;
    }
    if (sim) {
      e.preventDefault();
      stopSimulation(true);
      return;
    }
    if (playing) {
      e.preventDefault();
      openSettingsModal();
    }
    return;
  }

  if (!playing || $('modal').open || platformPaused || privacyPaused) return;
  sound.unlock();

  // Number keys 1-9 for Materials
  if (/^[1-9]$/.test(e.key)) {
    const idx = Number(e.key) - 1;
    const m = MATERIAL_LIST[idx];
    if (m) {
      if (isMaterialUnlocked(m.id)) {
        selectedMat = m.id;
        if (toolMode !== 'curve' && toolMode !== 'truss') {
          toolMode = 'build';
        }
        curveAnchor = null;
        renderMaterialBar();
        updateHud();
      } else {
        showToast(`🔒 Clear Commission L${String(m.unlockLevel - 1).padStart(2, '0')} to unlock ${m.name}!`);
      }
    }
    return;
  }

  // Selection Arrow-Key Nudge & Delete
  if (!sim && selectedJointIds.length > 0) {
    if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      pushUndo();
      deleteSelection(blueprint, activeLevel, selectedJointIds);
      selectedJointIds = [];
      sound.playSfx('erase');
      updateHud();
      void persist();
      return;
    }
    const nudgeMap = {
      ArrowLeft: [-0.5, 0],
      ArrowRight: [0.5, 0],
      ArrowUp: [0, 0.5],
      ArrowDown: [0, -0.5],
    };
    if (nudgeMap[e.key]) {
      e.preventDefault();
      const snapCopy = cloneBlueprint(blueprint);
      const [nx, ny] = nudgeMap[e.key];
      const nr = nudgeSelection(blueprint, activeLevel, selectedJointIds, nx, ny);
      if (nr.ok) {
        undoStack.push(snapCopy);
        if (undoStack.length > 50) undoStack.shift();
        redoStack.length = 0;
        bumpBlueprintRevision();
        sound.playSfx('ui');
        updateHud();
        void persist();
      } else if (nr.reason) {
        showToast(nr.reason, 1500);
      }
      return;
    }
  }

  const k = e.key.toLowerCase();
  if (e.code === 'Space') {
    e.preventDefault();
    if (sim) stopSimulation(true);
    else startSimulation();
  } else if ((e.ctrlKey || e.metaKey) && k === 'z' && !e.shiftKey) {
    e.preventDefault();
    undo();
  } else if ((e.ctrlKey || e.metaKey) && (k === 'y' || (k === 'z' && e.shiftKey))) {
    e.preventDefault();
    redo();
  } else if (k === 'z' && !e.ctrlKey && !e.metaKey) {
    undo();
  } else if (k === 'y' && !e.ctrlKey && !e.metaKey) {
    redo();
  } else if (k === 'b') {
    toolMode = 'build';
    curveAnchor = null;
    renderMaterialBar();
    updateHud();
  } else if (k === 'c') {
    toolMode = 'curve';
    curveAnchor = null;
    renderMaterialBar();
    updateHud();
  } else if (k === 't') {
    toolMode = 'truss';
    curveAnchor = null;
    renderMaterialBar();
    updateHud();
  } else if (k === 's') {
    toolMode = 'select';
    curveAnchor = null;
    renderMaterialBar();
    updateHud();
  } else if (k === 'x') {
    toolMode = 'erase';
    curveAnchor = null;
    renderMaterialBar();
    updateHud();
  } else if (k === 'j') {
    toolMode = 'hinge';
    curveAnchor = null;
    renderMaterialBar();
    updateHud();
  } else if (k === 'p' && progress.mode === 'sandbox') {
    toolMode = 'pin';
    curveAnchor = null;
    renderMaterialBar();
    updateHud();
  } else if (k === 'd' && sim && sim.status === 'running') {
    const fired = triggerManualDetonation(sim);
    if (fired > 0) showToast(`🧨 Detonated ${fired} separation bolt(s)!`, 1600);
  } else if (k === 'r' && sim && sim.history?.length >= 2) {
    openBlackBoxReplay(!!sim.firstBreak);
  } else if (k === 'k') {
    const mood = renderer.cycleLightingMood();
    showToast(`Atmosphere: ${SKY_LABELS[mood]}`, 1400);
    updateHud();
  } else if (k === 'v') {
    renderer.rideAlongCam = !renderer.rideAlongCam;
    showToast(renderer.rideAlongCam ? '🎥 Ride-Along Cam ON (active during Test & Replay!)' : 'Ride-Along Cam OFF', 1600);
    updateHud();
  } else if (k === 'f') {
    renderer.showXray = !renderer.showXray;
    updateHud();
  } else if (k === 'u' && ghostBlueprint) {
    renderer.showGhost = !renderer.showGhost;
    updateHud();
  } else if (k === 'm' && typeof activeLevel.symmetryX === 'number') {
    mirrorMode = !mirrorMode;
    updateHud();
  } else if (k === 'g') {
    renderer.showGrid = !renderer.showGrid;
    updateHud();
  } else if (k === 'h') {
    renderer.showStress = !renderer.showStress;
    updateHud();
  } else if (e.key === '?' || e.key === '/') {
    if (activeLevel.hint) {
      renderer.showHint = !renderer.showHint;
      updateHud();
    }
  } else if (k === 'o') {
    orbitDragMode = !orbitDragMode;
    if (!orbitDragMode) renderer.snapToBlueprintView();
    updateHud();
  } else if (k === 'l') {
    openAtlasModal();
  } else if (e.key === 'Home') {
    renderer.frameLevel(activeLevel, false);
  } else if (e.key === '=' || e.key === '+') {
    renderer.targetZoom = Math.min(2.4, renderer.targetZoom * 1.15);
  } else if (e.key === '-') {
    renderer.targetZoom = Math.max(0.55, renderer.targetZoom * 0.87);
  }
});

// =========================================================================
// BUTTON BINDINGS & WINDOW LIFECYCLE
// =========================================================================

document.querySelectorAll('.mode-card').forEach(btn => {
  btn.addEventListener('click', () => {
    sound.unlock();
    selectedMode = btn.dataset.mode;
    updateTitleUI();
  });
});

$('btn-play').addEventListener('click', () => enterGameplay(selectedMode, progress.currentLevel));
$('btn-title-sandbox').addEventListener('click', () => enterGameplay('sandbox', 1));
$('btn-sandbox-mode').addEventListener('click', () => {
  sound.unlock();
  if (progress.mode === 'sandbox') {
    loadModeAndLevel('campaign', progress.currentLevel || 1, true);
  } else {
    loadModeAndLevel('sandbox', 1, false);
    showToast('🏗 Free-Play Sandbox: All 9 materials & unlimited supplies unlocked!');
  }
  void persist();
});
$('btn-stamp').addEventListener('click', () => {
  sound.unlock();
  openStampModal();
});
$('btn-title-atlas').addEventListener('click', () => {
  sound.unlock();
  openAtlasModal();
});
$('btn-title-guide').addEventListener('click', () => {
  sound.unlock();
  openGuideModal();
});

$('btn-level-select').addEventListener('click', () => openAtlasModal());
$('btn-atlas').addEventListener('click', () => openAtlasModal());
$('btn-ranks').addEventListener('click', e => {
  sound.unlock();
  analytics.track('feature_used', { feature: 'leaderboard' });
  rankings?.open('keystone', e.currentTarget);
});
$('btn-guide').addEventListener('click', () => openGuideModal());
$('btn-sound').addEventListener('click', () => {
  sound.unlock();
  const muted = sound.toggleMute();
  $('btn-sound').textContent = muted ? '🔇' : '♪';
});
$('btn-fullscreen').addEventListener('click', () => {
  sound.unlock();
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
});
$('btn-menu').addEventListener('click', () => {
  sound.unlock();
  openSettingsModal();
});
$('modal-close').addEventListener('click', () => closeModal());
$('modal').addEventListener('cancel', e => {
  e.preventDefault();
  closeModal();
});

$('btn-toggle-brief').addEventListener('click', () => {
  briefCollapsed = !briefCollapsed;
  $('brief-panel').classList.toggle('expanded-mobile', !briefCollapsed);
  updateHud();
});

document.querySelectorAll('[data-sb-terrain]').forEach(btn => {
  btn.addEventListener('click', () => {
    stopSimulation(false);
    saveCurrentBlueprintIntoProgress();
    sandboxTerrain = btn.dataset.sbTerrain;
    activeLevel = buildEffectiveSandboxLevel();
    const savedBp = progress.blueprints.find(b => b.slot === 'sandbox' && b.terrain === sandboxTerrain);
    blueprint = savedBp ? loadBlueprintFromSerialized(activeLevel, savedBp) : createBlueprint(activeLevel);
    restoreSandboxPinsOntoBlueprint();
    bumpBlueprintRevision();
    renderer.frameLevel(activeLevel, true);
    updateHud();
    void persist();
  });
});

function syncLiveSandboxHazards() {
  activeLevel = buildEffectiveSandboxLevel();
  if (sim && sim.isSandbox) {
    sim.level.hazards = activeLevel.hazards;
    sim.level.waterY = activeLevel.waterY;
    sim.unbreakable = sandboxUnbreakable;
  }
  renderer._rebuildEnvironment(activeLevel);
  updateHud();
}

$('btn-sb-wind').addEventListener('click', () => {
  sandboxHazards.wind = !sandboxHazards.wind;
  syncLiveSandboxHazards();
});
$('btn-sb-snow').addEventListener('click', () => {
  sandboxHazards.snow = !sandboxHazards.snow;
  syncLiveSandboxHazards();
});
$('btn-sb-flood').addEventListener('click', () => {
  sandboxHazards.flood = !sandboxHazards.flood;
  syncLiveSandboxHazards();
  if (sandboxHazards.flood) showToast('🌊 Flash-Flood River Surge enabled!');
});
$('btn-sb-quake').addEventListener('click', () => {
  sandboxHazards.quake = !sandboxHazards.quake;
  syncLiveSandboxHazards();
});
$('btn-sb-unbreakable').addEventListener('click', () => {
  sandboxUnbreakable = !sandboxUnbreakable;
  syncLiveSandboxHazards();
  showToast(sandboxUnbreakable ? '🛡 God Mode ON: Unbreakable beams!' : 'God Mode OFF: Normal structural stress limits.');
});
$('btn-sb-demolab').addEventListener('click', () => {
  sound.unlock();
  loadDemolitionCommission(DEMOLITION_LEVELS[0].id);
  showToast('🧨 Controlled Demolition Lab: Arm Explosive Bolts [J] to fell the tower!');
});

document.querySelectorAll('[data-sb-veh]').forEach(btn => {
  btn.addEventListener('click', () => {
    sound.unlock();
    if (!sim) startSimulation();
    if (sim) {
      const v = spawnSandboxVehicle(sim, btn.dataset.sbVeh);
      if (v) showToast(`🚗 Dispatched ${v.spec.name}!`, 1600);
    }
  });
});

$('btn-sb-boulder').addEventListener('click', () => {
  sound.unlock();
  if (!sim) startSimulation();
  if (sim) {
    spawnSandboxBoulder(sim);
    showToast('🪨 Rockslide boulder dropped!', 1500);
  }
});

$('btn-sb-template').addEventListener('click', () => {
  sound.unlock();
  stopSimulation(true);
  const tpl = SANDBOX_TEMPLATES[sandboxTerrain];
  if (!tpl) return;
  pushUndo();
  blueprint = loadHintBlueprint({ ...activeLevel, hint: tpl.spec });
  restoreSandboxPinsOntoBlueprint();
  sound.playSfx('place', 'steel');
  showToast(`✨ Loaded ${tpl.label}! Customize freely or press TEST.`);
  updateHud();
  void persist();
});
$('btn-next-contract').addEventListener('click', () => {
  progress.challengeSeed = ((progress.challengeSeed * 1664525 + 1013904223) >>> 0) % 2147483640 + 1;
  loadModeAndLevel('challenge', 1, true);
  void persist();
});

// Selection Stamp Bar Actions
$('btn-sel-stack').addEventListener('click', () => {
  if (!selectedJointIds.length || sim) return;
  const jMap = new Map(blueprint.joints.map(j => [j.id, j]));
  let minY = Infinity;
  let maxY = -Infinity;
  for (const id of selectedJointIds) {
    const j = jMap.get(id);
    if (j) {
      if (j.y < minY) minY = j.y;
      if (j.y > maxY) maxY = j.y;
    }
  }
  const storyH = Math.max(1.75, Math.min(2.5, roundGrid(maxY - minY, 0.25) || 2.0));
  const pillarMat = isMaterialUnlocked('steel') ? 'steel' : 'wood';
  pushUndo();
  const res = duplicateSelection(blueprint, activeLevel, selectedJointIds, 0, storyH, {
    connectPillars: true,
    pillarMat,
  });
  if (res.ok) {
    selectedJointIds = res.newJointIds;
    sound.playSfx('place', pillarMat);
    showToast(`↑ Stacked new story (+${storyH.toFixed(1)}m)! Click again to add another floor.`, 2000);
    updateHud();
    void persist();
  } else {
    showToast('Reached site ceiling bounds!', 1600);
  }
});
$('btn-sel-clone').addEventListener('click', () => {
  if (!selectedJointIds.length || sim) return;
  pushUndo();
  const res = duplicateSelection(blueprint, activeLevel, selectedJointIds, 2.5, 0, { connectPillars: false });
  if (res.ok) {
    selectedJointIds = res.newJointIds;
    sound.playSfx('place', selectedMat);
    updateHud();
    void persist();
  } else {
    showToast('Selection clone outside site bounds!', 1600);
  }
});
$('btn-sel-del').addEventListener('click', () => {
  if (!selectedJointIds.length || sim) return;
  pushUndo();
  deleteSelection(blueprint, activeLevel, selectedJointIds);
  selectedJointIds = [];
  sound.playSfx('erase');
  updateHud();
  void persist();
});
$('btn-sel-clear').addEventListener('click', () => {
  selectedJointIds = [];
  updateHud();
});

// Live Kinetic Bar & Black-Box Replay Controls
$('btn-detonate').addEventListener('click', () => {
  if (!sim) return;
  const fired = triggerManualDetonation(sim);
  if (fired > 0) showToast(`🧨 Detonated ${fired} separation bolt(s)!`, 1600);
  updateHud();
});
$('btn-act-retract').addEventListener('click', () => {
  if (!sim) return;
  sim.manualActuator = 1;
  sound.playSfx('winch');
  updateHud();
});
$('btn-act-auto').addEventListener('click', () => {
  if (!sim) return;
  sim.manualActuator = null;
  sound.playSfx('ui');
  updateHud();
});
$('btn-act-extend').addEventListener('click', () => {
  if (!sim) return;
  sim.manualActuator = -1;
  sound.playSfx('winch');
  updateHud();
});
$('btn-open-replay').addEventListener('click', () => {
  openBlackBoxReplay(!!sim?.firstBreak);
});
$('btn-rep-play').addEventListener('click', () => {
  replayPlaying = !replayPlaying;
  if (replayPlaying && sim && replayFrameIdx >= sim.history.length - 1) {
    replayFrameIdx = 0;
  }
  updateHud();
});
$('btn-rep-snap').addEventListener('click', () => {
  openBlackBoxReplay(true);
});
$('replay-slider').addEventListener('input', e => {
  replayPlaying = false;
  replayFrameIdx = Number(e.target.value) || 0;
  updateHud();
});
$('btn-rep-exit').addEventListener('click', () => {
  stopSimulation(true);
});

// Top-Right Pod Controls
$('btn-sky').addEventListener('click', () => {
  sound.unlock();
  const mood = renderer.cycleLightingMood();
  sound.playSfx('ui');
  showToast(`3D Lighting: ${SKY_LABELS[mood]}`, 1400);
  updateHud();
});
$('btn-ride-cam').addEventListener('click', () => {
  renderer.rideAlongCam = !renderer.rideAlongCam;
  sound.playSfx('ui');
  showToast(renderer.rideAlongCam ? '🎥 Ride-Along Cam ON!' : 'Ride-Along Cam OFF', 1500);
  updateHud();
});
$('btn-orbit-mode').addEventListener('click', () => {
  orbitDragMode = !orbitDragMode;
  if (!orbitDragMode) renderer.snapToBlueprintView();
  updateHud();
});
$('btn-cam-reset').addEventListener('click', () => {
  orbitDragMode = false;
  renderer.rideAlongCam = false;
  renderer.frameLevel(activeLevel, false);
  updateHud();
});
$('btn-zoom-in').addEventListener('click', () => {
  renderer.targetZoom = Math.min(2.4, renderer.targetZoom * 1.18);
});
$('btn-zoom-out').addEventListener('click', () => {
  renderer.targetZoom = Math.max(0.55, renderer.targetZoom * 0.85);
});
$('btn-xray').addEventListener('click', () => {
  renderer.showXray = !renderer.showXray;
  sound.playSfx('ui');
  showToast(renderer.showXray ? '⚡ Force-Flow X-Ray Preview ON' : 'Force-Flow X-Ray OFF', 1400);
  updateHud();
});
$('btn-ghost').addEventListener('click', () => {
  if (!ghostBlueprint) return;
  renderer.showGhost = !renderer.showGhost;
  updateHud();
});
$('btn-heatmap').addEventListener('click', () => {
  renderer.showStress = !renderer.showStress;
  updateHud();
});
$('btn-speed').addEventListener('click', () => {
  const speeds = [1.0, 2.0, 0.5];
  simSpeed = speeds[(speeds.indexOf(simSpeed) + 1) % speeds.length];
  updateHud();
});

$('btn-test').addEventListener('click', () => {
  sound.unlock();
  if (sim) stopSimulation(true);
  else startSimulation();
});
$('tool-build').addEventListener('click', () => {
  toolMode = 'build';
  curveAnchor = null;
  renderMaterialBar();
  updateHud();
});
$('tool-curve').addEventListener('click', () => {
  toolMode = 'curve';
  curveAnchor = null;
  renderMaterialBar();
  updateHud();
});
$('tool-truss').addEventListener('click', () => {
  toolMode = 'truss';
  curveAnchor = null;
  renderMaterialBar();
  updateHud();
});
$('tool-select').addEventListener('click', () => {
  toolMode = 'select';
  curveAnchor = null;
  renderMaterialBar();
  updateHud();
});
$('tool-erase').addEventListener('click', () => {
  toolMode = 'erase';
  curveAnchor = null;
  renderMaterialBar();
  updateHud();
});
$('tool-hinge').addEventListener('click', () => {
  toolMode = 'hinge';
  curveAnchor = null;
  renderMaterialBar();
  updateHud();
});
$('tool-pin').addEventListener('click', () => {
  if (progress.mode === 'sandbox') {
    toolMode = 'pin';
    curveAnchor = null;
    renderMaterialBar();
    updateHud();
  }
});
$('btn-mirror').addEventListener('click', () => {
  if (typeof activeLevel.symmetryX === 'number') {
    mirrorMode = !mirrorMode;
    updateHud();
  }
});
$('btn-grid').addEventListener('click', () => {
  renderer.showGrid = !renderer.showGrid;
  updateHud();
});
$('btn-hint').addEventListener('click', () => {
  if (activeLevel.hint) {
    renderer.showHint = !renderer.showHint;
    updateHud();
  }
});
$('btn-undo').addEventListener('click', () => undo());
$('btn-redo').addEventListener('click', () => redo());
$('btn-clear').addEventListener('click', () => {
  if (sim) return;
  const hasCustomPins = blueprint.joints.some(j => j.customPin);
  if (!blueprint.members.length && !hasCustomPins) return;
  pushUndo();
  blueprint = createBlueprint(activeLevel);
  if (progress.mode === 'sandbox') {
    sandboxCustomPins[sandboxTerrain] = [];
    persistSandboxPins();
  }
  selectedJointIds = [];
  curveAnchor = null;
  lastFirstBreak = null;
  sound.playSfx('erase');
  updateHud();
  void persist();
});

window.addEventListener('resize', () => renderer.resize());
document.addEventListener('fullscreenchange', () => renderer.resize());

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    clearInteractions();
    sound.update(false);
    if (playing) {
      checkpointScores(false);
      void persist();
    }
  } else {
    sound.update(active());
  }
});
window.addEventListener('blur', () => {
  windowFocused = false;
  clearInteractions();
  sound.update(false);
  if (playing) {
    checkpointScores(false);
    void persist();
  }
});
window.addEventListener('focus', () => {
  windowFocused = true;
  sound.update(active());
});
window.addEventListener('arcade:privacy-open', () => {
  privacyPaused = true;
  clearInteractions();
  sound.update(false);
});
window.addEventListener('arcade:privacy-close', () => {
  privacyPaused = false;
  sound.update(active());
});

// =========================================================================
// MAIN 60 FPS ANIMATION & SIMULATION LOOP
// =========================================================================

let lastFrame = performance.now();
let simAccumulator = 0;

function drainSimEvents(s) {
  if (s.members.some(m => !m.broken && m.stress > 0.78)) {
    sound.playSfx('creak');
  }
  if (!s.events.length) return;
  for (const ev of s.events) {
    if (ev.kind === 'break') {
      sound.playSfx('break', ev.mat || 'wood');
      renderer.spawnFractureBurst(ev.x, ev.y, ev.mat, 'break');
    } else if (ev.kind === 'detonate') {
      sound.playSfx('detonate', ev.mat || 'steel');
      renderer.spawnFractureBurst(ev.x, ev.y, ev.mat, 'detonate');
    } else if (ev.kind === 'splash') {
      sound.playSfx('splash');
      renderer.spawnFractureBurst(ev.x, ev.y, 'cable', 'splash');
    } else if (ev.kind === 'impact' || ev.kind === 'rumble') {
      sound.playSfx('impact');
      renderer.spawnFractureBurst(ev.x, ev.y, 'stone', 'impact');
    } else if (ev.kind === 'phase') {
      sound.playSfx('phase');
    } else if (ev.kind === 'checkpoint') {
      sound.playSfx('checkpoint');
    }
  }
  s.events.length = 0;
}

function frame(now) {
  const dt = Math.min(0.16, Math.max(0.001, (now - lastFrame) / 1000));
  lastFrame = now;

  if (!playing) {
    // Step Live 3D Title Diorama!
    stepSimulation(titleSim, FIXED_DT);
    titleSim.events.length = 0;
    if (titleSim.status !== 'running') {
      titleSim = createSimulation(titleBp, titleLevel);
    }
    renderer.targetYaw = Math.sin(now * 0.00035) * 0.42;
    renderer.targetPitch = 0.14 + Math.cos(now * 0.00025) * 0.05;
    renderer.render(
      {
        level: titleLevel,
        blueprint: titleBp,
        sim: titleSim,
        isTitleScreen: true,
        timeNow: now,
      },
      dt
    );
  } else {
    if (sim && replayActive && replayPlaying && active()) {
      replayTimer += dt;
      if (replayTimer >= 0.09) {
        replayTimer = 0;
        if (replayFrameIdx < sim.history.length - 1) {
          replayFrameIdx += 1;
        } else {
          replayPlaying = false;
        }
        updateHud();
      }
    } else if (sim && !replayActive && sim.status === 'running' && active()) {
      // Bullet-Time Slow-Motion (0.18x) on first unintended structural snap!
      let effSpeed = simSpeed;
      if (sim.bulletTime > 0) {
        if (!bulletSfxTriggered) {
          bulletSfxTriggered = true;
          sound.playSfx('slowmo');
        }
        sim.bulletTime = Math.max(0, sim.bulletTime - dt);
        effSpeed = 0.2;
      }
      const maxSteps = effSpeed > 1.5 ? 20 : 12;
      simAccumulator = Math.min(simAccumulator + dt * effSpeed, FIXED_DT * maxSteps);
      let steps = 0;
      while (simAccumulator >= FIXED_DT && steps < maxSteps && sim.status === 'running') {
        stepSimulation(sim, FIXED_DT);
        drainSimEvents(sim);
        simAccumulator -= FIXED_DT;
        steps++;
      }
      updateHud();
      if (sim.status !== 'running') {
        settleSimulationOutcome();
      }
    }

    // Recompute Static Force-Flow X-Ray only when enabled & blueprint changed
    if (!sim && renderer.showXray && xrayCacheRev !== bpRev) {
      xrayPreview = computeStaticPreview(blueprint, activeLevel);
      xrayCacheRev = bpRev;
    }

    // Compute live Curve or Auto-Truss preview when shaping/dragging
    let curvePreview = null;
    let trussPreview = null;
    if (!sim && toolMode === 'curve' && curveAnchor) {
      const spandrelMat = isMaterialUnlocked('steel') ? 'steel' : 'wood';
      curvePreview = previewCurveSpan(
        blueprint,
        activeLevel,
        curveAnchor.ax,
        curveAnchor.ay,
        curveAnchor.bx,
        curveAnchor.by,
        curveRise,
        selectedMat,
        { spandrelMat }
      );
    } else if (!sim && toolMode === 'truss' && pointerMode === 'draw' && dragStart && dragCurrent) {
      const deckMat = isMaterialUnlocked('concrete') && selectedMat === 'concrete'
        ? 'concrete'
        : isMaterialUnlocked('deck')
          ? 'deck'
          : null;
      trussPreview = previewAutoTruss(
        blueprint,
        activeLevel,
        dragStart.x,
        dragStart.y,
        dragCurrent.x,
        dragCurrent.y,
        dragCurrent.shift ? -1.5 : 1.5,
        selectedMat,
        deckMat
      );
    }

    const renderSim = sim && replayActive ? buildReplayRenderState(sim, replayFrameIdx) : sim;

    renderer.render(
      {
        level: activeLevel,
        blueprint,
        sim: renderSim,
        hoverPos,
        hoverJoint,
        hoverMember,
        dragStart,
        dragCurrent,
        curvePreview,
        trussPreview,
        selectedJointIds,
        selectBox,
        tugState,
        ghostBlueprint,
        xrayPreview: renderer.showXray ? xrayPreview : null,
        selectedMat,
        toolMode,
        mirrorMode,
        lastFirstBreak,
        isTitleScreen: false,
        timeNow: now,
      },
      dt
    );
  }

  requestAnimationFrame(frame);
}

// =========================================================================
// DIAGNOSTICS & TEST EXPORTS
// =========================================================================

export function inspect() {
  return {
    playing,
    active: active(),
    identityLoading,
    mode: progress.mode,
    currentLevel: activeLevel?.id || 0,
    isDemolition: !!activeLevel?.isDemolition,
    lightingMood: renderer.lightingMood,
    rideAlongCam: renderer.rideAlongCam,
    showXray: renderer.showXray,
    replayActive,
    replayFrames: sim?.history?.length || 0,
    unlocked: [...progress.unlocked],
    memberCount: blueprint.members.length,
    jointCount: blueprint.joints.length,
    simStatus: sim ? sim.status : 'idle',
    saveState: saves?.state?.kind || 'guest',
    records: recordsFromState(progress),
    webglOk: renderer.webglOk,
    audio: {
      unlocked: sound.unlocked,
      muted: sound.prefs.muted,
      music: sound.prefs.music,
      sfx: sound.prefs.sfx,
      activeVoices: sound.activeVoices,
      loopRunning: !!sound.loopTimer,
    },
  };
}

export function loadHintForQA() {
  if (!activeLevel?.hint) return false;
  blueprint = loadHintBlueprint(activeLevel);
  bumpBlueprintRevision();
  updateHud();
  void persist();
  return true;
}

export function getProgress() {
  return progress;
}

export function startSimulationForQA() {
  startSimulation();
}

export function renderAudioDiagnostic() {
  return sound.renderDiagnosticSample(2.0);
}

// Bootstrap
renderer.resize();
renderer.frameLevel(titleLevel, true);
updateTitleUI();
updateHud();
analytics.loaded();
void connectPlatform();
requestAnimationFrame(frame);
