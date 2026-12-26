// Primordia — Main Game Controller, 5-Stage Loop, 6-Mode Studio & Shared Platform SDKs

import {
  MODES,
  BIO_PARTS,
  OUTFIT_PARTS,
  BLOCK_KINDS,
  defaultLineage,
  emptyState,
  validState,
  normalizeState,
  mergeRecords,
  recordsFromState,
} from './progress.js';
import {
  PART_CATALOG,
  OUTFIT_CATALOG,
  BLOCK_CATALOG,
  speciesName,
  computeSpeciesStats,
  computeBlockStats,
} from './genetics.js';
import {
  CONSEQUENCE_CARDS,
  ARCHETYPE_CATALOG,
  EXPEDITION_CATALOG,
} from './consequences.js';
import { SPICE_TYPES } from './planet.js';
import {
  addVertebra,
  removeVertebra,
  adjustVertebra,
  applySpinePosturePreset,
  attachBioPart,
  adjustBioPart,
  removeBioPart,
  toggleOutfitPart,
  addModularBlock,
  adjustModularBlock,
  removeModularBlock,
  setSpeciesAppearance,
  randomizeEditorSubject,
  saveCreationToSporepedia,
  applySporepediaEntry,
  blockKeyForEditorKind,
  computeEditorComplexity,
  createStudioHistory,
} from './editorLogic.js';
import {
  CELL_DNA_GOAL,
  EPOCH_NAMES,
  describeCellAbilities,
  createCellSimulation,
  refreshCellPlayerStats,
  triggerCellJetBoost,
  triggerCellBioPulse,
  triggerCellFeedingSkill,
  triggerCellMatingCall,
  stepCellSimulation,
  finalizeCellStage,
} from './stageCell.js';
import {
  createCreatureSimulation,
  syncCreatureRivalsToLineage,
  refreshCreaturePlayerStats,
  triggerCreatureJump,
  triggerCreatureMatingCall,
  triggerCreatureAbility,
  stepCreatureSimulation,
  finalizeCreatureStage,
} from './stageCreature.js';
import {
  createTribalSimulation,
  refreshTribalStats,
  syncTribalRivalsToLineage,
  recruitTribalVillager,
  tameWildBeast,
  commandTribalSquadTo,
  executeTribalOrder,
  stepTribalSimulation,
  finalizeTribalStage,
} from './stageTribal.js';
import {
  createCivSimulation,
  refreshCivStats,
  syncCivToLineage,
  buildCityStructure,
  claimSpiceGeyser,
  commandCivFleetTo,
  executeCivAction,
  stepCivSimulation,
  finalizeCivStage,
} from './stageCiv.js';
import {
  DRIVE_UPGRADE_COSTS,
  createSpaceSimulation,
  syncSpaceToLineage,
  travelToStar,
  enterPlanetSurface,
  upgradeInterstellarDrive,
  rechargeUfo,
  useTerraformingTool,
  foundPlanetColony,
  harvestAndTradeSpice,
  interactWithEmpire,
  triggerArchetypeSuperpower,
  stepSpaceSimulation,
} from './stageSpace.js';
import { PrimordiaRenderer } from './renderer3d.js';
import { PrimordiaAudio } from './audio.js';
import { createGameAnalytics } from './arcade-sdk.js';

const $ = id => document.getElementById(id);
const clone = structuredClone;
const GUEST_KEY = 'primordia:guest:v1';
const STAGE_NAMES = ['', 'Cell', 'Creature', 'Tribal', 'Civilization', 'Space'];

const esc = s =>
  String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => Math.floor(Number(n) || 0).toLocaleString('en');

const renderer = new PrimordiaRenderer($('viewport-3d'));
const sound = new PrimordiaAudio();

// =========================================================================
// PERSISTENT STATE & PLATFORM ANALYTICS / SAVES / SCORES
// =========================================================================

let progress = emptyState('lineage');
let guestSeed = emptyState('lineage');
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
  // Ignore malformed guest storage
}

let playing = false;
let editorOpen = false;
let paused = false;
let platformPaused = false;
let privacyPaused = false;
let identityLoading = true;
let resetting = false;
let runStarted = false;

export let saves = null;
let scores = null;
let rankings = null;
let lastFocus = null;
let toastTimer = null;

let selectedMode = progress.mode || 'lineage';
let chosenStartStage = progress.lineage.stage || 1;
let sim = null;

const editorState = {
  kind: 'cell',
  category: 'all',
  transition: '',
  pendingTrait: '',
  selectedIndex: 0,
  selectedVertebra: 1,
  testAnim: 'walk',
  turntable: true,
  showHandles: true,
};
const studioHistory = createStudioHistory(20);

function pushStudioUndo() {
  const dna = sim?.dna ?? progress.lineage.dna;
  studioHistory.push(progress.lineage.species, dna);
}

function performStudioUndo() {
  if (!studioHistory.canUndo()) return false;
  const res = studioHistory.undo(progress.lineage.species);
  if (!res.ok) return false;
  const isBio = editorState.kind === 'cell' || editorState.kind === 'creature';
  const isFree = !playing || progress.mode === 'sandbox' || !isBio;
  if (!isFree) {
    if (sim) sim.dna = res.dna;
    progress.lineage.dna = res.dna;
  }
  editorState.selectedIndex = Math.max(0, (progress.lineage.species.parts?.length || 1) - 1);
  editorState.selectedVertebra = Math.max(0, progress.lineage.species.spine.length - 1);
  sound.playSfx('ui');
  renderEditorUI();
  return true;
}

const inputState = {
  keys: new Set(),
  joyX: 0,
  joyZ: 0,
  draggingOrbit: false,
  dragButton: 0,
  dragMode: 'orbit',
  dragLastX: 0,
  dragLastY: 0,
  movedDrag: false,
};

function exitFreeMouseLook() {
  if (document.pointerLockElement) {
    document.exitPointerLock?.();
  }
}

function toggleFreeMouseLook() {
  const cv = $('viewport-3d');
  if (document.pointerLockElement === cv) {
    exitFreeMouseLook();
  } else {
    cv?.requestPointerLock?.();
  }
}

export function active() {
  return (
    playing &&
    !editorOpen &&
    !paused &&
    !$('modal').open &&
    !platformPaused &&
    !privacyPaused &&
    !identityLoading &&
    !resetting &&
    !document.hidden &&
    document.hasFocus()
  );
}

const analytics = createGameAnalytics({
  gameId: 'primordia',
  isPlaying: active,
  mode: () => progress.mode,
});

function shouldPlayAudio() {
  return !document.hidden && true && !platformPaused && !privacyPaused && !identityLoading;
}

function updateAudioState() {
  if (!playing) sound.setTrack('title');
  else if (editorOpen) sound.setTrack('editor');
  else sound.setTrack(['', 'cell', 'creature', 'tribal', 'civ', 'space'][progress.lineage.stage] || 'title');

  sound.setDucked($('modal').open || paused);
  sound.update(shouldPlayAudio());
  $('btn-sound').textContent = sound.prefs.muted ? '🔇' : '🔊';
}

function showToast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 3400);
}

function hasGuestProgress(st) {
  return (
    st &&
    (st.lineage.runScore > 0 ||
      st.lineage.stage > 1 ||
      st.sporepedia.length > 0 ||
      st.expeditions.length > 0)
  );
}

function syncActiveSimToLineage() {
  if (!sim || progress.mode === 'sandbox') return;
  const lin = progress.lineage;
  if (sim.stage === 1) {
    lin.dna = Math.round(sim.dna);
    lin.moltTier = sim.moltTier;
    progress.unlockedParts = [...new Set([...progress.unlockedParts, ...sim.unlockedSet])];
  } else if (sim.stage === 2) {
    lin.dna = Math.round(sim.dna);
    lin.brainTier = sim.brainTier;
    progress.unlockedParts = [...new Set([...progress.unlockedParts, ...sim.unlockedSet])];
    syncCreatureRivalsToLineage(sim, lin);
  } else if (sim.stage === 3) {
    syncTribalRivalsToLineage(sim, lin);
  } else if (sim.stage === 4) {
    syncCivToLineage(sim, lin);
  } else if (sim.stage === 5) {
    syncSpaceToLineage(sim, lin);
  }
}

function captureSnapshot() {
  syncActiveSimToLineage();
  progress = normalizeState(progress);
  return clone(progress);
}

async function persist() {
  if (resetting || identityLoading) return;
  const snap = captureSnapshot();
  try {
    if (!saves?.uid) {
      localStorage.setItem(GUEST_KEY, JSON.stringify(snap));
    }
  } catch {
    // Ignore local storage quota errors
  }
  if (saves) {
    try {
      await saves.stage(snap);
    } catch {
      // Handled by shared SDK outbox
    }
  }
}

function checkpointScores(immediate = false) {
  if (!scores || identityLoading || resetting || progress.mode === 'sandbox') return;
  void scores.checkpoint({ immediate });
}

function saveStatus(st) {
  const fb = $('account-fallback');
  if (fb) fb.textContent = st?.kind === 'synced' ? 'Synced' : 'Guest';
}

function applyProgress(snapshot) {
  if (!snapshot || !validState(snapshot)) {
    progress = emptyState(selectedMode);
  } else {
    progress = normalizeState(clone(snapshot));
    selectedMode = progress.mode;
    chosenStartStage = progress.lineage.stage;
  }
  if (playing) {
    bootStageSimulation(progress.lineage.stage);
    updateHud();
  } else {
    renderTitleUI();
  }
}

async function resetProgress() {
  checkpointScores(true);
  resetting = true;
  try {
    if (runStarted) {
      analytics.end('abandoned', recordsFromState(progress).score);
      runStarted = false;
    }
    sim = null;
    playing = false;
    editorOpen = false;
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
    chosenStartStage = 1;
    syncShellVisibility();
    renderTitleUI();
    updateAudioState();
    analytics.track('feature_used', { feature: 'progress_reset' });
    showToast('Lineage & Sporepedia reset. Signed-in leaderboard bests & audio settings retained.');
  } finally {
    resetting = false;
  }
}

async function connectPlatform() {
  try {
    const sdk = await import('./arcade-sdk.js');
    saves = sdk.createGameSaves({
      gameId: 'primordia',
      schemaVersion: 1,
      validate: validState,
      merge: mergeRecords,
      onApply: applyProgress,
      onStatus: saveStatus,
      onIdentity: state => {
        identityLoading = state.loading;
        if (state.loading) {
          inputState.keys.clear();
          updateAudioState();
        } else {
          applyProgress(state.snapshot);
          updateAudioState();
        }
      },
    });
    scores = sdk.createGameScores({
      saves,
      sample: () =>
        identityLoading || resetting || progress.mode === 'sandbox'
          ? null
          : recordsFromState(captureSnapshot()),
      isPlaying: () => active() && progress.mode !== 'sandbox',
    });
    const onOverlayOpenChange = open => {
      platformPaused = open;
      inputState.keys.clear();
      updateAudioState();
      if (open && playing) {
        checkpointScores(true);
        void persist();
      }
    };
    sdk.mountGameMenu({
      gameId: 'primordia',
      title: 'Primordia',
      accountApi: saves.auth,
      container: $('account-menu'),
      saves,
      progress: { reset: () => resetProgress() },
      saveHint: 'Your evolved species, unlocked parts, Sporepedia creations, 5-stage lineage, and terraformed worlds sync together.',
      saveSummary: s => {
        const r = recordsFromState(s);
        const stg = STAGE_NAMES[s?.lineage?.stage || 1];
        return `Era: ${stg} · ${r.eras} eras · ${r.terraformed} worlds · ${fmt(r.score)} pts`;
      },
      formatAllTime: r =>
        `${fmt(r.score || 0)} pts · ${r.eras || 0} eras · ${r.terraformed || 0} worlds · ${r.expeditions || 0} expeditions`,
      saveDetails: 'Species blueprints and galactic progress sync privately to your arcade account. Signed-in leaderboard bests survive resets.',
      resetDescription: 'Erase your current evolutionary lineage, unlocked parts, and Sporepedia to begin anew. Signed-in leaderboard bests remain.',
      resetScope: () => (saves.uid ? 'Primordia progress in my account' : 'Primordia guest progress on this device'),
      resetContext: () => 'Audio preferences, account bests, and other arcade games remain untouched.',
      hasActiveRun: () => playing,
      beforeNavigate: async () => {
        checkpointScores(true);
        await persist();
        await saves.flush();
      },
      onOpenChange: onOverlayOpenChange,
    });
    $('account-fallback')?.remove();
    rankings = sdk.mountLeaderboards({
      games: [{ id: 'primordia', title: 'Primordia', hostingPath: '/primordia/' }],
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
// STAGE BOOTSTRAP, TRANSITIONS & EXPEDITIONS
// =========================================================================

function bootStageSimulation(stageNum, { allowAutoMorph = true } = {}) {
  const lin = progress.lineage;
  lin.stage = Math.max(1, Math.min(5, stageNum | 0));
  if (lin.stage >= 2 && allowAutoMorph) {
    const hasLegs = lin.species.parts.some(p => PART_CATALOG[p.id]?.isLeg);
    if (!hasLegs) {
      // Quickstart / Sandbox fallback when jumping directly into Stage 2..5 from Title Screen without sculpting first
      const ys = lin.species.spine.map(v => v.y);
      const isFlatAquatic = Math.max(...ys) - Math.min(...ys) < 180;
      if (lin.species.spine.length <= 4 && isFlatAquatic) {
        lin.species.spine = [
          { x: 0, y: 120, z: -480, r: 125 },
          { x: 0, y: 230, z: -180, r: 235 },
          { x: 0, y: 340, z: 90, r: 250 },
          { x: 0, y: 500, z: 310, r: 195 },
          { x: 0, y: 620, z: 500, r: 205 },
        ];
      }
      const headIdx = Math.max(0, lin.species.spine.length - 1);
      const chestIdx = Math.max(1, headIdx - 2);
      const hipIdx = Math.max(0, chestIdx - 1);
      lin.species.parts = lin.species.parts
        .filter(p => p.id !== 'l_flagella' && p.id !== 'l_jet')
        .map(p => ({
          ...p,
          bone: PART_CATALOG[p.id]?.category === 'mouth' || PART_CATALOG[p.id]?.shape?.startsWith('eye_')
            ? headIdx
            : Math.min(headIdx, p.bone),
        }));
      lin.species.parts.push(
        { id: 'l_sprinter', bone: hipIdx, u: 520, v: -80, rx: 0, ry: 0, rz: 0, s: 112, m: true },
        { id: 'g_claw', bone: chestIdx, u: 540, v: 90, rx: 0, ry: 12, rz: 0, s: 100, m: true },
        { id: 's_crest', bone: headIdx, u: 0, v: 260, rx: -18, ry: 0, rz: 0, s: 105, m: false }
      );
    }
    if (lin.stage >= 3 && (!lin.species.outfit || lin.species.outfit.length === 0)) {
      const headIdx = Math.max(0, lin.species.spine.length - 1);
      lin.species.outfit = [{ id: 't_sun_crest', bone: headIdx, s: 105 }];
    }
  }
  renderer.camYaw = 0;
  renderer.camZoom = 1.0;

  if (lin.stage === 1) sim = createCellSimulation(lin, progress.unlockedParts);
  else if (lin.stage === 2) sim = createCreatureSimulation(lin, progress.unlockedParts);
  else if (lin.stage === 3) sim = createTribalSimulation(lin);
  else if (lin.stage === 4) sim = createCivSimulation(lin);
  else sim = createSpaceSimulation(lin);

  renderer.resetGlobeCameraForStage?.(lin.stage, sim);

  const isTouchCapable = matchMedia('(pointer: coarse)').matches || window.innerWidth <= 760;
  $('touch-pad').hidden = !(isTouchCapable && lin.stage >= 1);
  renderStageActionDock();
  updateHud();
  updateAudioState();
}

function startPlaySession() {
  sound.unlock();
  sound.playSfx('crystal');
  progress.mode = selectedMode;

  if (selectedMode === 'sandbox') {
    progress.lineage.stage = chosenStartStage || 2;
  } else if (selectedMode === 'expedition') {
    const exp = EXPEDITION_CATALOG.find(e => e.id === progress.activeExpedition) || EXPEDITION_CATALOG[0];
    const freshLin = defaultLineage(exp.seed);
    freshLin.species = clone(progress.lineage.species);
    freshLin.stage = exp.stage;
    if (exp.id === 6) {
      freshLin.starIdx = 1;
      freshLin.planetIdx = 1;
    } else if (exp.id === 8) {
      freshLin.driveRank = 5;
      freshLin.energy = 1000;
    }
    progress.lineage = freshLin;
  } else if (chosenStartStage !== progress.lineage.stage && chosenStartStage <= progress.unlockedStage) {
    progress.lineage.stage = chosenStartStage;
    progress.lineage.rivals = [];
  }

  playing = true;
  editorOpen = false;
  paused = false;
  bootStageSimulation(progress.lineage.stage);
  syncShellVisibility();

  if (!runStarted) {
    runStarted = true;
    analytics.start(progress.mode);
  }
  analytics.track('primordia_action', {
    action: 'stage_enter',
    mode: progress.mode,
    stage: progress.lineage.stage,
    tier: 0,
  });
  void persist();
}

function advanceToNextEra() {
  if (!sim || !sim.readyToAdvance) return;
  sound.unlock();
  sound.playSfx('ally');

  const clearedStage = progress.lineage.stage;
  let earnedTrait = '';
  if (clearedStage === 1) earnedTrait = finalizeCellStage(sim, progress);
  else if (clearedStage === 2) earnedTrait = finalizeCreatureStage(sim, progress);
  else if (clearedStage === 3) earnedTrait = finalizeTribalStage(sim, progress);
  else if (clearedStage === 4) earnedTrait = finalizeCivStage(sim, progress);

  analytics.track('primordia_action', {
    action: 'stage_clear',
    mode: progress.mode,
    stage: clearedStage,
    tier: 0,
  });

  if (progress.mode === 'expedition') {
    completeActiveExpedition();
    return;
  }

  // Spore-style Guided Evolution Milestone: open the Era Transition Creator Studio so the player designs their next form!
  sim = null;
  checkpointScores(true);
  void persist();

  if (clearedStage === 1) {
    openEditor('creature', { transition: 'landfall', pendingTrait: earnedTrait, category: 'legs' });
    showToast(`🏝 Landfall Evolution (${earnedTrait.toUpperCase()}): Choose your Legs, Posture & Anatomy before walking ashore!`);
  } else if (clearedStage === 2) {
    openEditor('tribal', { transition: 'tribal', pendingTrait: earnedTrait });
    showToast(`🔥 Dawn of Fire (${earnedTrait.toUpperCase()}): Outfit your tribe before founding your first village!`);
  } else if (clearedStage === 3) {
    openEditor('vehicle', { transition: 'civ', pendingTrait: earnedTrait });
    showToast(`🏛 Age of Cities (${earnedTrait.toUpperCase()}): Design your signature Vehicle & City architecture!`);
  } else if (clearedStage === 4) {
    openEditor('ufo', { transition: 'space', pendingTrait: earnedTrait });
    showToast(`🚀 Starlight Ascension (${earnedTrait.toUpperCase()}): Build your custom 3D Spaceship for orbit!`);
  }
}

function checkExpeditionGoals() {
  if (progress.mode !== 'expedition' || !sim) return;
  const exp = EXPEDITION_CATALOG.find(e => e.id === progress.activeExpedition) || EXPEDITION_CATALOG[0];
  let won = false;
  if (exp.id === 1 && sim.stage === 1 && ((sim.growthDna ?? sim.dna) >= CELL_DNA_GOAL || sim.readyToAdvance)) won = true;
  if (exp.id === 2 && sim.stage === 2 && sim.alliedCount >= 3) won = true;
  if (exp.id === 3 && sim.stage === 2 && (sim.huntedCount >= 3 || sim.epic.hp === 0)) won = true;
  if (exp.id === 4 && sim.stage === 3 && sim.totemCount >= 5) won = true;
  if (exp.id === 5 && sim.stage === 4 && sim.citiesOwned >= 8) won = true;
  if (exp.id === 6 && sim.stage === 5 && sim.activePlanetState?.tScore >= 3) won = true;
  if (exp.id === 7 && sim.stage === 5 && sim.money >= 25_000) won = true;
  if (exp.id === 8 && sim.stage === 5 && sim.ascended) won = true;
  if (won) completeActiveExpedition();
}

function completeActiveExpedition() {
  const exp = EXPEDITION_CATALOG.find(e => e.id === progress.activeExpedition) || EXPEDITION_CATALOG[0];
  const prev = progress.expeditions.find(e => e.id === exp.id);
  const score = exp.baseReward + Math.round(progress.lineage.runScore * 0.5);
  if (prev) {
    prev.cleared = true;
    prev.stars = 3;
    prev.bestScore = Math.max(prev.bestScore, score);
  } else {
    progress.expeditions.push({ id: exp.id, cleared: true, bestScore: score, stars: 3 });
  }
  progress.stats.expeditionsCleared = progress.expeditions.filter(e => e.cleared).length;
  progress.stats.totalScore += exp.baseReward;

  analytics.track('primordia_action', {
    action: 'expedition_clear',
    mode: 'expedition',
    stage: exp.stage,
    tier: 0,
  });
  checkpointScores(true);
  void persist();
  sound.playSfx('ally');
  showToast(`Expedition "${exp.name}" Cleared! +${fmt(exp.baseReward)} Mastery!`);
  progress.activeExpedition = (exp.id % EXPEDITION_CATALOG.length) + 1;
}

// =========================================================================
// HUD, ACTION DOCK & TITLE RENDERING
// =========================================================================

function syncShellVisibility() {
  document.body.classList.toggle('editor-mode', editorOpen);
  $('title-screen').hidden = playing || editorOpen;
  $('hud-bottom').hidden = !playing || editorOpen;
  $('editor-overlay').hidden = !editorOpen;
  $('stage-pill').hidden = !playing && !editorOpen;
  $('resource-pill').hidden = !playing && !editorOpen;
  $('score-pill').hidden = !playing && !editorOpen;
  $('btn-editor').hidden = !playing || editorOpen;
  if (!playing || editorOpen) $('touch-pad').hidden = true;
}

function renderTitleUI() {
  document.querySelectorAll('.mode-tab').forEach(btn => {
    const isSel = btn.dataset.mode === selectedMode;
    btn.classList.toggle('active', isSel);
    btn.setAttribute('aria-selected', String(isSel));
  });

  const descs = {
    lineage: 'Progress across all 5 eras—Cell, Creature, Tribal, Civilization, and Space—carrying your species genetics and consequence traits forward.',
    expedition: `Seeded evolutionary challenge: "${(EXPEDITION_CATALOG.find(e => e.id === progress.activeExpedition) || EXPEDITION_CATALOG[0]).name}" — ${(EXPEDITION_CATALOG.find(e => e.id === progress.activeExpedition) || EXPEDITION_CATALOG[0]).goal}.`,
    sandbox: 'All 36 biological parts, 12 tribal outfits, and 16 civic/UFO blocks unlocked for free sculpting and planetary exploration.',
  };
  $('mode-desc').textContent = descs[selectedMode];

  const row = $('era-buttons');
  row.innerHTML = '';
  if (selectedMode === 'expedition') {
    EXPEDITION_CATALOG.forEach(ex => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'era-chip' + (progress.activeExpedition === ex.id ? ' active' : '');
      const done = progress.expeditions.some(r => r.id === ex.id && r.cleared);
      b.textContent = `E${ex.id}${done ? ' ★' : ''}`;
      b.title = `${ex.name}: ${ex.goal}`;
      b.addEventListener('click', () => {
        progress.activeExpedition = ex.id;
        renderTitleUI();
      });
      row.appendChild(b);
    });
  } else {
    for (let s = 1; s <= 5; s++) {
      const unlocked = selectedMode === 'sandbox' || s <= progress.unlockedStage;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'era-chip' + (chosenStartStage === s ? ' active' : '');
      b.disabled = !unlocked;
      b.textContent = `${s} · ${STAGE_NAMES[s]}`;
      b.addEventListener('click', () => {
        chosenStartStage = s;
        renderTitleUI();
      });
      row.appendChild(b);
    }
  }

  const rec = recordsFromState(progress);
  const spName = speciesName(progress.lineage.species.prefix, progress.lineage.species.suffix);
  $('btn-play').textContent =
    selectedMode === 'lineage' && progress.lineage.runScore > 0 && chosenStartStage === progress.lineage.stage
      ? `▶ Continue ${spName} (${STAGE_NAMES[progress.lineage.stage]})`
      : selectedMode === 'expedition'
        ? '▶ Launch Expedition'
        : '▶ Begin Evolution';

  $('title-summary').textContent =
    `Species: ${spName} · Best Mastery: ${fmt(rec.score)} pts · Eras Cleared: ${rec.eras} · Terraformed: ${rec.terraformed} · Sporepedia: ${progress.sporepedia.length}/24`;
}

function renderStageActionDock() {
  const bar = $('action-bar');
  bar.innerHTML = '';
  if (!sim) return;

  const mkBtn = (label, onClick, extraClass = '') => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = ('act-btn ' + extraClass).trim();
    b.textContent = label;
    b.addEventListener('click', () => {
      sound.unlock();
      onClick();
      updateHud();
    });
    bar.appendChild(b);
    return b;
  };

  if (sim.stage === 1) {
    const ab = sim.abilities || describeCellAbilities(progress.lineage.species);
    mkBtn(ab.dashLabel, () => triggerCellJetBoost(sim));
    mkBtn(ab.pulseLabel, () => triggerCellBioPulse(sim, progress.lineage));
    mkBtn(ab.feedLabel, () => triggerCellFeedingSkill(sim, progress.lineage));
    mkBtn(ab.mateLabel, () => triggerCellMatingCall(sim, progress.lineage.species));
    mkBtn('🧬 Studio [B]', () => openEditor('cell'));
  } else if (sim.stage === 2) {
    mkBtn(
      sim.stance === 'social' ? '🎵 Stance: Social [Tab]' : '⚔ Stance: Combat [Tab]',
      () => {
        sim.stance = sim.stance === 'social' ? 'combat' : 'social';
        renderStageActionDock();
      },
      'active-stance'
    );
    const labels =
      sim.stance === 'social'
        ? ['1 · Sing', '2 · Dance', '3 · Charm', '4 · Pose']
        : ['1 · Bite', '2 · Charge', '3 · Strike', '4 · Spit'];
    labels.forEach((lbl, idx) =>
      mkBtn(lbl, () => triggerCreatureAbility(sim, idx, progress.lineage, progress))
    );
    mkBtn('🪽 Leap [Space]', () => triggerCreatureJump(sim));
    mkBtn('💖 Mate & Evolve [M]', () => triggerCreatureMatingCall(sim, progress.lineage));
    mkBtn(
      document.pointerLockElement === $('viewport-3d') ? '🎥 Look: ON [V]' : '🎥 360° Look [V]',
      () => toggleFreeMouseLook(),
      document.pointerLockElement === $('viewport-3d') ? 'active-stance' : ''
    );
    mkBtn('🎯 Next Nest', () => {
      const activeList = sim.rivals.filter(r => r.status !== 'extinct');
      if (activeList.length) {
        const curIdx = activeList.findIndex(r => r.id === sim.selectedRivalId);
        const next = activeList[(curIdx + 1) % activeList.length];
        sim.selectedRivalId = next.id;
        sim.player.targetPos = { ...next.pos };
      }
    });
  } else if (sim.stage === 3) {
    mkBtn('🎵 Concert (15)', () => executeTribalOrder(sim, 'concert', progress.lineage, progress));
    mkBtn('⚔ Raid (10)', () => executeTribalOrder(sim, 'raid', progress.lineage, progress));
    mkBtn('🎁 Gift (25)', () => executeTribalOrder(sim, 'gift', progress.lineage, progress));
    mkBtn('+ Villager (20)', () => {
      const roles = ['forager', 'musician', 'hunter'];
      recruitTribalVillager(sim, roles[sim.villagers.length % 3], progress.lineage);
    });
    mkBtn('🐾 Tame Beast (15)', () => tameWildBeast(sim, progress.lineage));
    mkBtn('⚡ Superpower', () => executeTribalOrder(sim, 'super', progress.lineage, progress));
  } else if (sim.stage === 4) {
    mkBtn('💰 Trade (§650)', () => executeCivAction(sim, 'economic', progress.lineage, progress));
    mkBtn('🎭 Festival (§500)', () => executeCivAction(sim, 'cultural', progress.lineage, progress));
    mkBtn('🚀 Siege (§400)', () => executeCivAction(sim, 'military', progress.lineage, progress));
    mkBtn('⛲ Claim Spice (§300)', () => claimSpiceGeyser(sim, progress.lineage));
    mkBtn('🏭 +Factory (§450)', () => buildCityStructure(sim, 'factory', progress.lineage));
    mkBtn('🎪 +Hall (§450)', () => buildCityStructure(sim, 'entertainment', progress.lineage));
  } else if (sim.stage === 5) {
    mkBtn(
      `🔭 View: ${sim.zoomMode.toUpperCase()} [Tab]`,
      () => {
        sim.zoomMode =
          sim.zoomMode === 'surface' ? 'system' : sim.zoomMode === 'system' ? 'galaxy' : 'surface';
        renderStageActionDock();
      },
      'active-stance'
    );
    if (sim.zoomMode === 'surface') {
      mkBtn('🔥 Heat', () => useTerraformingTool(sim, 'heat_ray', progress.lineage, progress));
      mkBtn('❄ Cool', () => useTerraformingTool(sim, 'cool_ray', progress.lineage, progress));
      mkBtn('☁ Atmo', () => useTerraformingTool(sim, 'atmo_gen', progress.lineage, progress));
      mkBtn('🛸 Abduct', () => useTerraformingTool(sim, 'abduct', progress.lineage, progress));
      mkBtn('🌱 Seed Life', () => useTerraformingTool(sim, 'seed_life', progress.lineage, progress));
      mkBtn('🏙 +Colony (§1.2k)', () => foundPlanetColony(sim, progress.lineage));
      mkBtn('💎 Collect Spice', () => harvestAndTradeSpice(sim, 'harvest', progress.lineage));
      mkBtn('💱 Sell Spice', () => harvestAndTradeSpice(sim, 'sell_all', progress.lineage));
      if (sim.activePlanetState?.owner >= 2) {
        mkBtn('⚔ Bombard Grid', () => interactWithEmpire(sim, 'attack', progress.lineage));
      }
      if (sim.staffCharges > 0) {
        mkBtn(`🌟 Staff (${sim.staffCharges})`, () =>
          useTerraformingTool(sim, 'staff_of_life', progress.lineage, progress)
        );
      }
    } else {
      const nextRank = Math.min(5, sim.driveRank + 1);
      mkBtn(
        sim.driveRank < 5 ? `⚡ Drive R${nextRank} (§${fmt(DRIVE_UPGRADE_COSTS[nextRank])})` : '⚡ Drive MAX',
        () => {
          upgradeInterstellarDrive(sim, progress.lineage);
          renderStageActionDock();
        }
      );
      mkBtn('🔋 Recharge', () => rechargeUfo(sim, progress.lineage));
      mkBtn('🤝 Tribute (§800)', () => interactWithEmpire(sim, 'gift', progress.lineage));
      mkBtn('⚔ Conquer', () => interactWithEmpire(sim, 'attack', progress.lineage));
      mkBtn('✨ Archetype Power', () => triggerArchetypeSuperpower(sim, progress.lineage, progress));
      if (sim.zoomMode === 'galaxy') {
        mkBtn('🎯 Jump Coreward', () => {
          // Convenience button to hop toward highest-index reachable star toward Galactic Core!
          const cur = sim.stars[sim.starIdx];
          let bestIdx = sim.starIdx;
          for (let i = sim.stars.length - 1; i > sim.starIdx; i--) {
            const s = sim.stars[i];
            if (Math.hypot(s.x - cur.x, s.y - cur.y, s.z - cur.z) <= sim.jumpRadius) {
              bestIdx = i;
              break;
            }
          }
          if (bestIdx !== sim.starIdx) {
            travelToStar(sim, bestIdx, progress.lineage, progress);
            renderStageActionDock();
          } else {
            showToast('Upgrade Interstellar Drive or recharge Energy to jump closer to the Galactic Core!');
          }
        });
      }
    }
  }
}

function updateHud() {
  const lin = progress.lineage;
  const spName = speciesName(lin.species.prefix, lin.species.suffix);
  $('hud-era-badge').textContent = `Era ${lin.stage} · ${STAGE_NAMES[lin.stage]}`;
  $('hud-species-name').textContent = spName;
  $('hud-score').textContent = `${fmt(recordsFromState(progress).score)} pts`;

  if (!sim) {
    if (editorOpen && editorState.transition) {
      $('hud-resource-main').textContent =
        lin.stage <= 2 ? `${fmt(lin.dna)} DNA` : lin.stage === 3 ? `${fmt(lin.food)} Food` : `§${fmt(lin.money)}`;
      $('hud-resource-sub').textContent = `Evolution Studio · Era ${lin.stage}`;
    }
    return;
  }
  const advBanner = $('advance-banner');
  advBanner.hidden = !sim.readyToAdvance || progress.mode === 'sandbox';

  if (sim.stage === 1) {
    const epochIdx = Math.max(0, Math.min(3, sim.moltTier || 0));
    const growth = Math.round(sim.growthDna ?? sim.dna);
    $('hud-resource-main').textContent = `${fmt(sim.dna)} DNA · ${fmt(growth)}/${CELL_DNA_GOAL}`;
    $('hud-resource-sub').textContent = `Epoch ${epochIdx + 1}/4 · ${sim.biome || 'Sunlit Shallows'}`;
    const q = sim.quests?.[sim.questIndex];
    const questHtml = q
      ? `🎯 ${esc(q.title)} (${sim.questProgress}/${q.goal})`
      : '🌟 All Tidepool Quests Complete — Ready for Landfall!';
    const statusBadges = [
      `HP ${Math.round(sim.player.hp)}/${sim.player.maxHp}`,
      `${EPOCH_NAMES[epochIdx]} (${sim.stats.diet})`,
      sim.player.stealthed ? '🌿 Stealthed' : '',
      sim.player.frenzyTimer > 0 ? '🔥 Frenzy' : '',
      sim.player.poisonTimer > 0 ? '☠ Toxin' : '',
      sim.boss ? `👑 ${esc(sim.boss.title)} (${Math.max(1, Math.round(sim.boss.hp))} HP)` : '',
    ]
      .filter(Boolean)
      .join(' · ');
    $('context-status').innerHTML = `<span>${statusBadges}</span><span>${questHtml}</span>`;
    $('btn-advance').textContent = 'Sprout Legs → Creature Era';
  } else if (sim.stage === 2) {
    $('hud-resource-main').textContent = `${fmt(sim.dna)} DNA`;
    $('hud-resource-sub').textContent = `Brain ${sim.brainTier}/4 · Gen ${sim.generation || 1} · Pack ${sim.packmates.length}/3`;
    const r = sim.rivals.find(x => x.id === sim.selectedRivalId);
    const rText = r
      ? `Target: ${esc(r.name)} (${r.status === 'allied' ? 'Allied' : r.status === 'extinct' ? 'Extinct' : `Rel ${r.rel} · Call: ${r.desiredMove.toUpperCase()} · HP ${r.hp}`})`
      : 'Explore nests, fruit groves & bone piles';
    const hungerPct = Math.round(sim.player.hunger ?? 85);
    const streakTxt = sim.duetStreak > 0 ? ` · 🎵 Harmony x${sim.duetStreak}` : '';
    $('context-status').innerHTML =
      `<span>HP ${Math.round(sim.player.hp)}/${sim.player.maxHp} · Hunger ${hungerPct}% (${sim.stats.diet}) · Allied ${sim.alliedCount} · Hunted ${sim.huntedCount}${streakTxt}</span>` +
      `<span>${rText}</span>`;
    $('btn-advance').textContent = 'Spark Fire → Tribal Era';
  } else if (sim.stage === 3) {
    $('hud-resource-main').textContent = `${fmt(sim.food)} Food`;
    $('hud-resource-sub').textContent = `Totem ${sim.totemCount}/5 · Tribe ${sim.villagers.length}/12`;
    const tr = sim.tribes.find(t => t.id === sim.selectedTribeId);
    const raiderAlert = sim.raiders?.length ? ` · ⚔️ ${sim.raiders.length} Raiders Incoming!` : '';
    $('context-status').innerHTML =
      `<span>Hearth ${Math.round(sim.villageHp ?? 300)}/300 · Beasts ${sim.livestock}/4 · Allied ${sim.alliedCount} · Raided ${sim.raidedCount}${raiderAlert}</span>` +
      `<span>${tr ? `${esc(tr.name)}: ${tr.status.toUpperCase()} (Rel ${tr.rel} · HP ${tr.hp})` : 'All tribes united!'}</span>`;
    $('btn-advance').textContent = 'Raise City Walls → Civilization Era';
  } else if (sim.stage === 4) {
    const myFleet = sim.vehicles.filter(v => v.owner === 1).length;
    $('hud-resource-main').textContent = `§${fmt(sim.money)}`;
    $('hud-resource-sub').textContent = `Cities ${sim.citiesOwned}/8 · Fleet ${myFleet}`;
    const c = sim.cities.find(x => x.id === sim.selectedCityId);
    const siegeAlert = sim.cities.some(ct => ct.owner === 1 && ct.underSiegeTimer > 0) ? ' · ⚠️ City Under Siege!' : '';
    $('context-status').innerHTML =
      `<span>Spice Derricks: ${sim.geysers.filter(g => g.owner === 1).length}/10${siegeAlert}</span>` +
      `<span>${c ? `${esc(c.name)} (${c.owner === 1 ? `Yours · HP ${Math.round(c.hp)}` : `Trade ${c.tradeProgress}% · Culture ${c.cultureProgress}% · HP ${Math.round(c.hp)}`})` : ''}</span>`;
    $('btn-advance').textContent = 'Launch Spaceship → Space Era';
  } else if (sim.stage === 5) {
    const p = sim.activePlanetState;
    const spice = SPICE_TYPES[p.spiceCode] || SPICE_TYPES[0];
    const arch = ARCHETYPE_CATALOG[lin.archetype] || ARCHETYPE_CATALOG.wanderer;
    $('hud-resource-main').textContent = `§${fmt(sim.money)}`;
    $('hud-resource-sub').textContent = `Hull ${Math.round(sim.hull)} · Energy ${Math.round(sim.energy)} · R${sim.driveRank}`;
    const bioPods = sim.cargo.filter(c => c.kind !== 'spice').reduce((s, c) => s + c.qty, 0);
    const spiceTons = sim.cargo.filter(c => c.kind === 'spice').reduce((s, c) => s + c.qty, 0);
    const defText =
      p.owner >= 2 && sim.planetDefense
        ? ` · 🛡️ Grid ${sim.planetDefense.hp}/${sim.planetDefense.maxHp}`
        : '';
    const missionText = sim.activeMission ? ` · 📡 ${esc(sim.activeMission.title)}` : '';
    $('context-status').innerHTML =
      `<span>${esc(p.name)} · <strong>T${p.tScore}</strong> (Temp ${p.temp}°, Atmo ${p.atmo}%) · ${esc(spice.name)} (${p.spice || 0}t)${defText}</span>` +
      `<span>${arch.name} · Bio-Pods ${bioPods} · Spice ${spiceTons}t${missionText} · ${sim.ascended ? '🌟 Core Ascended!' : `Star #${sim.starIdx}/47`}</span>`;
  }
}

// =========================================================================
// 6-MODE 3D CREATOR STUDIO CONTROLLER
// =========================================================================

function defaultEditorKindForStage(stage) {
  if (stage === 1) return 'cell';
  if (stage === 2) return 'creature';
  if (stage === 3) return 'tribal';
  if (stage === 4) return 'vehicle';
  return 'ufo';
}

const BIO_CATEGORY_TABS = {
  creature: [
    ['all', 'All'],
    ['legs', '🦵 Legs'],
    ['arms', '🦾 Arms'],
    ['mouth', '🦷 Mouths'],
    ['weapon', '⚔ Weapons'],
    ['sense', '👁 Senses'],
    ['wing', '🪽 Wings'],
  ],
  cell: [
    ['all', 'All'],
    ['mouth', '🦷 Mouths'],
    ['jets', '💨 Jets'],
    ['weapon', '⚔ Weapons'],
    ['sense', '👁 Senses'],
  ],
};

function matchesBioCategory(meta, cat) {
  if (!cat || cat === 'all') return true;
  if (cat === 'legs') return Boolean(meta.isLeg);
  if (cat === 'arms') return Boolean(meta.isArm);
  if (cat === 'jets') return meta.category === 'limb' && !meta.isLeg;
  return meta.category === cat;
}

function summarizePartBonus(meta) {
  const s = meta.stats || {};
  const bits = [];
  if (s.speed) bits.push(`Spd +${s.speed}`);
  if (s.bite) bits.push(`Bite +${s.bite}`);
  if (s.charge) bits.push(`Chg +${s.charge}`);
  if (s.strike) bits.push(`Str +${s.strike}`);
  if (s.spit) bits.push(`Spit +${s.spit}`);
  if (s.sing) bits.push(`Sing +${s.sing}`);
  if (s.dance) bits.push(`Dnc +${s.dance}`);
  if (s.charm) bits.push(`Chm +${s.charm}`);
  if (s.pose) bits.push(`Pose +${s.pose}`);
  if (s.glide) bits.push(`Glide +${s.glide}`);
  if (s.health) bits.push(`HP +${s.health}`);
  if (s.sight && !bits.length) bits.push(`Sight +${s.sight}`);
  return bits.slice(0, 2).join(' · ') || meta.category;
}

function partCategoryIcon(meta) {
  if (!meta) return '•';
  if (meta.isLeg) return '🦵';
  if (meta.isArm) return '🦾';
  if (meta.category === 'mouth') return '🦷';
  if (meta.category === 'wing') return '🪽';
  if (meta.category === 'weapon') return '⚔';
  if (meta.category === 'sense') return '👁';
  return '💨';
}

function openEditor(kind, opts = {}) {
  exitFreeMouseLook();
  sound.unlock();
  sound.playSfx('ui');
  studioHistory.clear();
  editorState.kind = kind || defaultEditorKindForStage(progress.lineage.stage);
  editorState.transition = opts.transition || '';
  editorState.pendingTrait = opts.pendingTrait || '';
  editorState.category = opts.category || (editorState.transition === 'landfall' ? 'legs' : 'all');
  editorState.selectedIndex = Math.max(0, (progress.lineage.species.parts?.length || 1) - 1);
  editorState.selectedVertebra = Math.max(0, progress.lineage.species.spine.length - 1);
  renderer.camYaw = 0;
  renderer.camZoom = 1.0;
  renderer.resetEditorTurnOrigin?.();
  editorOpen = true;
  syncShellVisibility();
  renderEditorUI();
  updateHud();
  updateAudioState();
}

function closeEditor() {
  const sp = progress.lineage.species;
  if (editorState.transition === 'landfall') {
    const hasLegs = sp.parts.some(p => PART_CATALOG[p.id]?.isLeg);
    if (!hasLegs) {
      editorState.kind = 'creature';
      editorState.category = 'legs';
      sound.playSfx('ui');
      renderEditorUI();
      showToast('🦵 Choose & attach at least one pair of Legs below so your creature can walk ashore!');
      return;
    }
  }

  sound.playSfx('crystal');
  editorOpen = false;

  if (editorState.transition) {
    const earnedTrait = editorState.pendingTrait;
    editorState.transition = '';
    editorState.pendingTrait = '';
    bootStageSimulation(progress.lineage.stage, { allowAutoMorph: false });
    analytics.track('primordia_action', {
      action: 'evolve',
      mode: progress.mode,
      stage: progress.lineage.stage,
      tier: 0,
    });
    analytics.track('primordia_action', {
      action: 'stage_enter',
      mode: progress.mode,
      stage: progress.lineage.stage,
      tier: 0,
    });
    checkpointScores(true);
    syncShellVisibility();
    updateHud();
    updateAudioState();
    void persist();
    showToast(
      `Entered Era ${progress.lineage.stage}: ${STAGE_NAMES[progress.lineage.stage]}!${earnedTrait ? ` Earned trait: ${earnedTrait.toUpperCase()}.` : ''}`
    );
    return;
  }

  if (playing && sim) {
    if (sim.stage === 1) {
      refreshCellPlayerStats(sim, progress.lineage.species);
      renderStageActionDock();
    } else if (sim.stage === 2) refreshCreaturePlayerStats(sim, progress.lineage.species);
    else if (sim.stage === 3) refreshTribalStats(sim, progress.lineage.species);
    else if (sim.stage === 4) refreshCivStats(sim, progress.lineage.species);
    analytics.track('primordia_action', {
      action: 'evolve',
      mode: progress.mode,
      stage: progress.lineage.stage,
      tier: 0,
    });
    checkpointScores(true);
  }
  syncShellVisibility();
  if (!playing) renderTitleUI();
  else updateHud();
  updateAudioState();
  void persist();
}

function renderEditorUI() {
  const sp = progress.lineage.species;
  const isBio = editorState.kind === 'cell' || editorState.kind === 'creature';
  const isFree = !playing || progress.mode === 'sandbox' || !isBio;
  const dna = sim?.dna ?? progress.lineage.dna;

  const evoBanner = $('editor-evo-banner');
  const doneBtn = $('btn-editor-done');
  const transitionInfo = {
    landfall: {
      banner: '🏝 Landfall Evolution — Pick a Posture, attach Legs & Arms, and sculpt your creature before walking ashore!',
      cta: '✓ Walk Ashore → Creature Era',
    },
    tribal: {
      banner: '🔥 Dawn of Fire — Outfit your species with ceremonial Tribal masks, armor & harvest packs!',
      cta: '✓ Found Village → Tribal Era',
    },
    civ: {
      banner: '🏛 Age of Cities — Design your civilization’s signature Vehicle & City architecture!',
      cta: '✓ Raise Walls → Civilization Era',
    },
    space: {
      banner: '🚀 Starlight Ascension — Engineer your custom 3D Spaceship before launching into orbit!',
      cta: '✓ Launch Spaceship → Space Era',
    },
  }[editorState.transition];

  if (transitionInfo) {
    evoBanner.hidden = false;
    evoBanner.textContent = transitionInfo.banner;
    doneBtn.textContent = transitionInfo.cta;
  } else {
    evoBanner.hidden = true;
    doneBtn.textContent = '✓ Save & Return';
  }

  const comp = computeEditorComplexity(sp, editorState.kind);
  $('editor-complexity-badge').textContent = `⬡ ${comp.label}`;
  $('btn-editor-undo').disabled = !studioHistory.canUndo();

  $('editor-dna-badge').textContent = isFree ? 'Sandbox / Free' : `DNA: ${fmt(dna)}`;
  $('editor-species-title').textContent = speciesName(sp.prefix, sp.suffix);
  $('editor-pattern').value = sp.pattern;

  document.querySelectorAll('#editor-kind-tabs button').forEach(b => {
    const k = b.dataset.ekind;
    let allowed =
      !playing ||
      progress.mode === 'sandbox' ||
      (k === 'cell' && progress.lineage.stage === 1) ||
      (k === 'creature' && progress.lineage.stage >= 2) ||
      (k === 'tribal' && progress.lineage.stage >= 3) ||
      ((k === 'building' || k === 'vehicle') && progress.lineage.stage >= 4) ||
      (k === 'ufo' && progress.lineage.stage >= 5);
    if (editorState.transition === 'landfall') allowed = k === 'creature';
    else if (editorState.transition === 'tribal') allowed = k === 'tribal' || k === 'creature';
    else if (editorState.transition === 'civ') allowed = k === 'vehicle' || k === 'building';
    else if (editorState.transition === 'space') allowed = k === 'ufo';
    b.disabled = !allowed;
    b.classList.toggle('active', k === editorState.kind);
  });

  const isBlockMode =
    editorState.kind === 'building' || editorState.kind === 'vehicle' || editorState.kind === 'ufo';
  $('spine-controls').hidden = !isBio;
  $('posture-controls').hidden = editorState.kind !== 'creature' && editorState.kind !== 'tribal';
  $('btn-item-bone-prev').hidden = !isBio;
  $('btn-item-bone-next').hidden = !isBio;
  $('btn-item-depth-back').hidden = !isBlockMode;
  $('btn-item-depth-fwd').hidden = !isBlockMode;
  $('btn-item-paint').hidden = !isBlockMode;

  if (isBio || editorState.kind === 'tribal') {
    const st = computeSpeciesStats(sp);
    $('editor-stats-line').textContent =
      `Diet: ${st.diet.toUpperCase()} · Voice: ${st.voice} · Spd ${st.speed} · HP ${st.health} · Combat ${st.combatRating} · Social ${st.socialRating}`;
  } else {
    const bst = computeBlockStats(sp[blockKeyForEditorKind(editorState.kind)]);
    $('editor-stats-line').textContent =
      `Hull ${bst.hull} · Speed ${bst.speed} · Power ${bst.power} · Charm ${bst.charm} · Drag 3D (Shift=Depth)`;
  }

  // Category Filter Tabs for Biological Parts
  const catRow = $('editor-cat-tabs');
  catRow.innerHTML = '';
  catRow.hidden = !isBio;
  if (isBio) {
    const tabs = BIO_CATEGORY_TABS[editorState.kind] || BIO_CATEGORY_TABS.creature;
    if (!tabs.some(([c]) => c === editorState.category)) editorState.category = 'all';
    for (const [catId, label] of tabs) {
      const cb = document.createElement('button');
      cb.type = 'button';
      cb.className = 'cat-chip' + (editorState.category === catId ? ' active' : '');
      cb.dataset.ecat = catId;
      cb.textContent = label;
      cb.addEventListener('click', () => {
        editorState.category = catId;
        sound.playSfx('ui');
        renderEditorUI();
      });
      catRow.appendChild(cb);
    }
  }

  // Render Attachable Palette
  const pal = $('editor-palette');
  pal.innerHTML = '';
  const hasAnyLeg = sp.parts.some(p => PART_CATALOG[p.id]?.isLeg);

  if (isBio) {
    const unlockedSet = new Set(progress.unlockedParts);
    for (const id of BIO_PARTS) {
      const meta = PART_CATALOG[id];
      if (editorState.kind === 'cell' && meta.isLeg) continue;
      if (editorState.kind === 'creature' && (id === 'l_flagella' || id === 'l_jet')) continue;
      if (!matchesBioCategory(meta, editorState.category)) continue;
      const unlocked = !playing || progress.mode === 'sandbox' || unlockedSet.has(id);
      if (!unlocked) continue;
      // Guarantee first pair of legs at Landfall is always attachable even if player spent DNA on horns/wings first!
      const landfallFreeLeg = editorState.transition === 'landfall' && !hasAnyLeg && meta.isLeg && dna < meta.cost;
      const partFree = isFree || landfallFreeLeg;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'part-card';
      btn.dataset.partId = id;
      btn.innerHTML = `<span>${partCategoryIcon(meta)} ${esc(meta.name)}</span><small>${partFree ? 'Free' : `${meta.cost} DNA`} · ${esc(summarizePartBonus(meta))}</small>`;
      btn.addEventListener('click', () => {
        pushStudioUndo();
        const res = attachBioPart(sp, id, {
          dnaAvailable: dna,
          free: partFree,
          bone: meta.isLeg ? undefined : editorState.selectedVertebra,
        });
        if (!res.ok) {
          studioHistory.undo(sp);
          showToast(res.reason);
          renderEditorUI();
          return;
        }
        if (!partFree && sim) sim.dna -= res.cost;
        if (!partFree) progress.lineage.dna = Math.max(0, progress.lineage.dna - res.cost);
        editorState.selectedIndex = res.partIndex;
        editorState.selectedVertebra = sp.parts[res.partIndex]?.bone ?? editorState.selectedVertebra;
        sound.playSfx('place_part');
        renderEditorUI();
      });
      pal.appendChild(btn);
    }
  } else if (editorState.kind === 'tribal') {
    for (const id of OUTFIT_PARTS) {
      const meta = OUTFIT_CATALOG[id];
      const activeOut = sp.outfit.some(o => o.id === id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'part-card';
      btn.innerHTML = `<span>${activeOut ? '✓ ' : ''}${esc(meta.name)}</span><small>+${meta.diplomacy} Dip · +${meta.combat} Atk · +${meta.gather} Food</small>`;
      btn.addEventListener('click', () => {
        pushStudioUndo();
        toggleOutfitPart(sp, id);
        sound.playSfx('place_part');
        renderEditorUI();
      });
      pal.appendChild(btn);
    }
  } else {
    for (const k of BLOCK_KINDS) {
      const meta = BLOCK_CATALOG[k];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'part-card';
      btn.innerHTML = `<span>${esc(meta.name)}</span><small>Hull +${meta.hull} · Spd ${meta.speed >= 0 ? '+' + meta.speed : meta.speed}</small>`;
      btn.addEventListener('click', () => {
        pushStudioUndo();
        const idx = addModularBlock(sp, editorState.kind, k);
        if (idx >= 0) {
          editorState.selectedIndex = idx;
          sound.playSfx('place_part');
          renderEditorUI();
        } else {
          studioHistory.undo(sp);
        }
      });
      pal.appendChild(btn);
    }
  }

  // Render Equipped Parts / Blocks Chip Selector Strip
  const eqRow = $('editor-equipped');
  eqRow.innerHTML = '';
  if (isBio) {
    sp.parts.forEach((p, idx) => {
      const meta = PART_CATALOG[p.id];
      if (!meta) return;
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'equip-chip' + (idx === editorState.selectedIndex ? ' active' : '');
      chip.textContent = `${partCategoryIcon(meta)} ${meta.name} · B${(p.bone || 0) + 1}`;
      chip.addEventListener('click', () => {
        editorState.selectedIndex = idx;
        editorState.selectedVertebra = p.bone || 0;
        sound.playSfx('ui');
        renderEditorUI();
      });
      eqRow.appendChild(chip);
    });
  } else if (editorState.kind === 'tribal') {
    sp.outfit.forEach(o => {
      const meta = OUTFIT_CATALOG[o.id];
      if (!meta) return;
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'equip-chip active';
      chip.textContent = `✓ ${meta.name}`;
      chip.addEventListener('click', () => {
        pushStudioUndo();
        toggleOutfitPart(sp, o.id);
        sound.playSfx('ui');
        renderEditorUI();
      });
      eqRow.appendChild(chip);
    });
  } else {
    const blocks = sp[blockKeyForEditorKind(editorState.kind)] || [];
    blocks.forEach((b, idx) => {
      const meta = BLOCK_CATALOG[b.kind];
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'equip-chip' + (idx === editorState.selectedIndex ? ' active' : '');
      chip.textContent = `${meta?.name || b.kind} #${idx + 1}`;
      chip.addEventListener('click', () => {
        editorState.selectedIndex = idx;
        sound.playSfx('ui');
        renderEditorUI();
      });
      eqRow.appendChild(chip);
    });
  }
}

// =========================================================================
// BOUNDED MODAL DIALOGS (MENU / AUDIO SETTINGS, GUIDE & SPOREPEDIA)
// =========================================================================

function openModal(title, renderContentFn) {
  exitFreeMouseLook();
  sound.unlock();
  lastFocus = document.activeElement;
  $('modal-title').textContent = title;
  const body = $('modal-body');
  body.innerHTML = '';
  renderContentFn(body);
  const dlg = $('modal');
  if (!dlg.open) dlg.showModal();
  updateAudioState();
}

function closeModal() {
  const dlg = $('modal');
  if (dlg.open) dlg.close();
  updateAudioState();
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
}

function openSettingsAndMenuModal() {
  analytics.track('feature_used', { feature: 'settings' });
  openModal('Primordia Menu & Settings', body => {
    const lin = progress.lineage;
    const traits = [
      lin.cellTrait && `Cell: ${CONSEQUENCE_CARDS.cell[lin.cellTrait]?.label}`,
      lin.creatureTrait && `Creature: ${CONSEQUENCE_CARDS.creature[lin.creatureTrait]?.label}`,
      lin.tribalTrait && `Tribal: ${CONSEQUENCE_CARDS.tribal[lin.tribalTrait]?.label}`,
      lin.civTrait && `Civ: ${CONSEQUENCE_CARDS.civ[lin.civTrait]?.label}`,
      lin.archetype && `Space: ${ARCHETYPE_CATALOG[lin.archetype]?.name}`,
    ].filter(Boolean);

    body.innerHTML = `
      <div class="setting-row">
        <label for="set-mute"><strong>Master Audio</strong></label>
        <button id="set-mute" class="mini-btn" type="button">${sound.prefs.muted ? 'Unmute Audio' : 'Mute Audio'}</button>
      </div>
      <div class="setting-row">
        <label for="set-music">Music Volume (<span id="lbl-music">${Math.round(sound.prefs.music * 100)}</span>%)</label>
        <input id="set-music" type="range" min="0" max="100" value="${Math.round(sound.prefs.music * 100)}">
      </div>
      <div class="setting-row">
        <label for="set-sfx">Effects &amp; Voices (<span id="lbl-sfx">${Math.round(sound.prefs.sfx * 100)}</span>%)</label>
        <input id="set-sfx" type="range" min="0" max="100" value="${Math.round(sound.prefs.sfx * 100)}">
      </div>
      <hr style="border-color:rgba(148,163,184,0.18);width:100%">
      <div><strong>Evolutionary Consequence Timeline:</strong><br>
        <span class="muted-text">${traits.length ? esc(traits.join(' → ')) : 'Begin evolving to forge your species history!'}</span>
      </div>
      <div class="editor-row">
        <button id="mdl-sporepedia" class="secondary-cta" type="button">📚 Sporepedia (${progress.sporepedia.length})</button>
        <button id="mdl-guide" class="secondary-cta" type="button">📖 Stage Guide</button>
        ${playing ? '<button id="mdl-title" class="secondary-cta" type="button">🏠 Title Screen</button>' : ''}
      </div>
    `;

    body.querySelector('#set-mute').addEventListener('click', e => {
      sound.prefs.muted = !sound.prefs.muted;
      sound.savePrefs();
      updateAudioState();
      e.currentTarget.textContent = sound.prefs.muted ? 'Unmute Audio' : 'Mute Audio';
    });
    body.querySelector('#set-music').addEventListener('input', e => {
      sound.prefs.music = Number(e.target.value) / 100;
      body.querySelector('#lbl-music').textContent = e.target.value;
      sound.savePrefs();
      sound._syncScheduler?.();
    });
    body.querySelector('#set-sfx').addEventListener('input', e => {
      sound.prefs.sfx = Number(e.target.value) / 100;
      body.querySelector('#lbl-sfx').textContent = e.target.value;
      sound.savePrefs();
      sound.playSfx('ui');
    });
    body.querySelector('#mdl-sporepedia').addEventListener('click', openSporepediaModal);
    body.querySelector('#mdl-guide').addEventListener('click', openGuideModal);
    body.querySelector('#mdl-title')?.addEventListener('click', () => {
      checkpointScores(true);
      void persist();
      playing = false;
      editorOpen = false;
      closeModal();
      syncShellVisibility();
      renderTitleUI();
      updateAudioState();
    });
  });
}

function openGuideModal() {
  openModal('Evolutionary Guide — All 5 Eras', body => {
    body.innerHTML = `
      <div><strong>1. Cell Era:</strong> Explore 5 primordial biomes (<strong>Sunlit Shallows</strong>, <strong>Thermal Vents</strong>, <strong>Crystal Trench</strong>, <strong>Toxic Gardens</strong>, and <strong>Kelp Sanctuaries</strong> for stealth &amp; healing). Use <code>Space</code> (Dash / Spine Ram), <code>1</code> (Hydro-Pulse / Bio-Volt EMP / Venom Volley), <code>2</code> (Filter Vortex / Siphon Leech / Frenzy Crunch), and <code>3</code> (Mating Call to divide &amp; evolve). Crack purple Meteor Geodes, defeat 3 Apex Leviathan Bosses, and reach <strong>650 Growth Biomass</strong> across 4 Epochs—spending DNA on organelles never delays growth!</div>
      <div><strong>2. Creature Era:</strong> Sprouting legs opens the <strong>3D Landfall Creature Creator</strong>—choose a Posture, attach Legs &amp; Arms, and walk ashore into a full 3D daylit continent! Roam freely in 360° with <code>WASD</code> (smooth follow-steer &amp; 180° turnaround), rotate the camera 360° via <strong>Mouse Drag</strong>, <code>V</code> (<strong>Free Mouse-Look</strong>), or <code>Q / E</code> (<code>R / F</code> pitch, <code>Wheel</code> zoom), leap/glide with <code>Space</code>, press <code>M</code> to Mate &amp; evolve, and use <code>Tab</code> + <code>1–4</code> to ally or hunt rivals!</div>
      <div><strong>3. Tribal Era:</strong> Gather food, tame wild beasts, and command tribespeople to perform <strong>Harmony Concerts</strong> or <strong>Raids</strong> across 5 rival villages to stack your Totem Pole.</div>
      <div><strong>4. Civilization Era:</strong> Claim glowing Spice Geysers, build Factories &amp; Festival Halls, and unify all 8 walled cities through Trade Mergers, Cultural Festivals, or Fleet Sieges.</div>
      <div><strong>5. Space Era:</strong> Switch between <strong>Planet Surface</strong>, <strong>Solar System</strong>, and the <strong>48-Star Galaxy</strong> (<code>Tab</code>). Use Heat/Cool/Atmo beams + Abducted Flora/Fauna to terraform worlds to <strong>T3</strong>, trade 6 spice colors, upgrade your Drive to Rank 5, and reach the <strong>Galactic Core</strong> for the Staff of Life!</div>
    `;
  });
}

function openSporepediaModal() {
  openModal(`Sporepedia Library (${progress.sporepedia.length}/24)`, body => {
    if (!progress.sporepedia.length) {
      body.innerHTML = `<p class="muted-text">No saved custom creations yet! Open the Creator Studio and click <strong>💾 Sporepedia</strong> to archive your favorite cells, creatures, cities, vehicles, and UFOs.</p>`;
      return;
    }
    for (const entry of progress.sporepedia) {
      const row = document.createElement('div');
      row.className = 'card-list-item';
      row.innerHTML = `
        <div><strong>${esc(speciesName(entry.prefix, entry.suffix))}</strong> <span class="muted-text">(${esc(entry.kind)} · ${esc(entry.slot)})</span></div>
        <button type="button" class="mini-btn accent-btn">Load Blueprint</button>
      `;
      row.querySelector('button').addEventListener('click', () => {
        applySporepediaEntry(progress.lineage.species, entry);
        sound.playSfx('crystal');
        closeModal();
        if (editorOpen) renderEditorUI();
        void persist();
        showToast(`Loaded ${speciesName(entry.prefix, entry.suffix)} from Sporepedia!`);
      });
      body.appendChild(row);
    }
  });
}

// =========================================================================
// INPUT WIRING (KEYBOARD, POINTER RAYCAST, ORBIT & TOUCH THUMBPAD)
// =========================================================================

window.addEventListener('keydown', e => {
  if ($('modal').open || platformPaused || privacyPaused) {
    if (e.key === 'Escape' && $('modal').open) closeModal();
    return;
  }
  sound.unlock();
  const k = e.key.toLowerCase();
  inputState.keys.add(k);

  if (k === 'escape') {
    if (document.pointerLockElement) exitFreeMouseLook();
    else if (editorOpen) closeEditor();
    else openSettingsAndMenuModal();
  } else if (editorOpen && (e.ctrlKey || e.metaKey) && k === 'z') {
    e.preventDefault();
    performStudioUndo();
  } else if (playing && !editorOpen) {
    if (k === 'b' || (k === 'e' && sim?.stage === 1)) openEditor();
    else if (k === 'v' && sim?.stage >= 2) {
      toggleFreeMouseLook();
    } else if (k === ' ' && sim?.stage === 1) {
      e.preventDefault();
      triggerCellJetBoost(sim);
    } else if (k === '1' && sim?.stage === 1) {
      triggerCellBioPulse(sim, progress.lineage);
    } else if (k === '2' && sim?.stage === 1) {
      triggerCellFeedingSkill(sim, progress.lineage);
    } else if (k === '3' && sim?.stage === 1) {
      triggerCellMatingCall(sim, progress.lineage.species);
    } else if (k === ' ' && sim?.stage === 2) {
      e.preventDefault();
      triggerCreatureJump(sim);
    } else if (k === 'm' && sim?.stage === 2) {
      triggerCreatureMatingCall(sim, progress.lineage);
    } else if (k === 'h' && sim) {
      if (sim.stage === 2) sim.player.targetPos = { ...sim.nestPos };
      else if (sim.stage === 3) sim.cameraFocus = { ...sim.homePos };
      else if (sim.stage === 4 && sim.cities[0]) sim.cameraFocus = { ...sim.cities[0].pos };
      else if (sim.stage === 5) {
        sim.panX = 0;
        sim.panZ = 0;
      }
    } else if (k === 'tab' && (sim?.stage === 2 || sim?.stage === 5)) {
      e.preventDefault();
      if (sim.stage === 2) sim.stance = sim.stance === 'social' ? 'combat' : 'social';
      else sim.zoomMode = sim.zoomMode === 'surface' ? 'system' : sim.zoomMode === 'system' ? 'galaxy' : 'surface';
      renderStageActionDock();
    } else if (['1', '2', '3', '4'].includes(k) && sim?.stage === 2) {
      triggerCreatureAbility(sim, Number(k) - 1, progress.lineage, progress);
    }
  }
});

window.addEventListener('keyup', e => {
  inputState.keys.delete(e.key.toLowerCase());
});

const canvas = $('viewport-3d');
canvas.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('pointerlockchange', () => {
  if (playing && sim?.stage === 2) renderStageActionDock();
});

canvas.addEventListener('pointerdown', e => {
  sound.unlock();
  if (e.button === 1 && playing && !editorOpen && sim?.stage >= 2) {
    e.preventDefault();
    toggleFreeMouseLook();
    return;
  }
  inputState.draggingOrbit = true;
  inputState.dragButton = e.button;
  inputState.dragMode = 'orbit';
  inputState.dragLastX = e.clientX;
  inputState.dragLastY = e.clientY;
  inputState.movedDrag = false;

  // In 3D Creator Studio, left-dragging directly on a spine vertebra, attached part, or block sculpts/moves it in 3D!
  if (editorOpen && e.button === 0) {
    const hit = renderer.pick(e.clientX, e.clientY, 'editor');
    if (hit?.kind === 'vertebra') {
      editorState.selectedVertebra = hit.index;
      inputState.dragMode = 'vertebra';
      inputState.undoPushed = false;
      sound.playSfx('ui');
    } else if (hit?.kind === 'part') {
      editorState.selectedIndex = hit.index;
      inputState.dragMode = 'part';
      inputState.undoPushed = false;
      sound.playSfx('ui');
    } else if (hit?.kind === 'block') {
      editorState.selectedIndex = hit.index;
      inputState.dragMode = 'block';
      inputState.undoPushed = false;
      sound.playSfx('ui');
    }
  }
});

window.addEventListener('pointermove', e => {
  if (document.pointerLockElement === canvas && playing && !editorOpen && sim?.stage >= 2) {
    renderer.adjustOrbit((e.movementX || 0) * 0.0045, (e.movementY || 0) * 0.0035, 0);
    return;
  }
  if (!inputState.draggingOrbit) return;
  const dx = e.clientX - inputState.dragLastX;
  const dy = e.clientY - inputState.dragLastY;
  if (Math.hypot(dx, dy) > 4) inputState.movedDrag = true;
  inputState.dragLastX = e.clientX;
  inputState.dragLastY = e.clientY;

  if (!inputState.movedDrag) return;
  if (editorOpen) {
    const sp = progress.lineage.species;
    if (inputState.dragMode !== 'orbit' && !inputState.undoPushed) {
      pushStudioUndo();
      inputState.undoPushed = true;
    }
    if (inputState.dragMode === 'vertebra') {
      editorState.turntable = false;
      adjustVertebra(sp, editorState.selectedVertebra, { dy: -dy * 5.2, dz: dx * 5.2 });
      renderEditorUI();
      return;
    }
    if (inputState.dragMode === 'part') {
      editorState.turntable = false;
      adjustBioPart(sp, editorState.selectedIndex, { du: dx * 4.2, dv: -dy * 5.0 });
      return;
    }
    if (inputState.dragMode === 'block') {
      editorState.turntable = false;
      // Camera-yaw-projected 3D X/Y/Z dragging: horizontal drag projects across X & Z; Shift+vertical slides along 3D depth!
      const yaw = (renderer.camYaw || 0) + 0.58;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      if (e.shiftKey) {
        adjustModularBlock(sp, editorState.kind, editorState.selectedIndex, {
          dx: (dx * cosY + dy * sinY) * 3.4,
          dz: (-dx * sinY + dy * cosY) * 3.4,
        });
      } else {
        adjustModularBlock(sp, editorState.kind, editorState.selectedIndex, {
          dx: dx * cosY * 3.4,
          dz: -dx * sinY * 3.4,
          dy: -dy * 3.4,
        });
      }
      return;
    }
    editorState.turntable = false;
    renderer.adjustOrbit(-dx * 0.0075, dy * 0.006, 0);
  } else if (playing && sim?.stage >= 2) {
    renderer.adjustOrbit(dx * 0.0068, dy * 0.0052, 0);
  }
});

window.addEventListener('pointerup', e => {
  if (!inputState.draggingOrbit) return;
  const wasClick = !inputState.movedDrag && e.button !== 2;
  const prevDragMode = inputState.dragMode;
  inputState.draggingOrbit = false;
  inputState.dragMode = 'orbit';
  if (!wasClick || e.target !== canvas) {
    if (editorOpen && prevDragMode !== 'orbit') renderEditorUI();
    return;
  }

  const sceneKind = editorOpen
    ? 'editor'
    : !playing
      ? 'title'
      : sim?.stage === 1
        ? 'cell'
        : sim?.stage === 5
          ? `space_${sim.zoomMode}`
          : ['', 'cell', 'creature', 'tribal', 'civ'][sim?.stage || 1];

  const hit = renderer.pick(e.clientX, e.clientY, sceneKind);
  if (!hit) return;

  if (editorOpen) {
    if (hit.kind === 'vertebra') editorState.selectedVertebra = hit.index;
    else if (hit.kind === 'part' || hit.kind === 'block') editorState.selectedIndex = hit.index;
    sound.playSfx('ui');
    renderEditorUI();
  } else if (sim?.stage === 1 && hit.kind === 'cell_plane') {
    sim.player.targetX = hit.x;
    sim.player.targetZ = hit.z;
    sim.vfx?.push({ kind: 'waypoint', x: hit.x, z: hit.z, color: 0x38bdf8, age: 0, life: 0.6 });
  } else if (sim?.stage === 2) {
    if (hit.kind === 'nest_mate') {
      triggerCreatureMatingCall(sim, progress.lineage);
    } else if (hit.kind === 'rival_creature') {
      sim.selectedRivalId = hit.id;
      sim.player.targetPos = hit.unitPos;
      sim.player.facePos = hit.unitPos;
      sound.playSfx('ui');
    } else if (hit.unitPos) {
      sim.player.targetPos = hit.unitPos;
      sim.vfx?.push({ kind: 'waypoint_ring', pos: hit.unitPos, color: 0x38bdf8, age: 0, life: 0.75 });
    }
  } else if (sim?.stage === 3) {
    if (hit.kind === 'rival_tribe') {
      sim.selectedTribeId = hit.id;
      sim.cameraFocus = hit.unitPos;
      sound.playSfx('ui');
    } else if (hit.unitPos) {
      commandTribalSquadTo(sim, hit.unitPos);
      sound.playSfx('ui');
    }
  } else if (sim?.stage === 4) {
    if (hit.kind === 'city') {
      sim.selectedCityId = hit.id;
      sim.cameraFocus = hit.unitPos;
      sound.playSfx('ui');
    } else if (hit.unitPos) {
      commandCivFleetTo(sim, hit.unitPos);
      sound.playSfx('ui');
    }
  } else if (sim?.stage === 5) {
    if (hit.kind === 'star') {
      travelToStar(sim, hit.starIndex, progress.lineage, progress);
      renderStageActionDock();
    } else if (hit.kind === 'planet') {
      enterPlanetSurface(sim, hit.planetIndex);
      renderStageActionDock();
    } else if (sim.zoomMode === 'surface' && hit.unitPos) {
      sim.ufo.targetPos = hit.unitPos;
      sim.vfx?.push({ kind: 'waypoint_ring', pos: hit.unitPos, color: 0x38bdf8, age: 0, life: 0.75 });
    }
  }
  updateHud();
});

canvas.addEventListener(
  'wheel',
  e => {
    e.preventDefault();
    if (editorOpen && e.shiftKey) {
      // Shift+Wheel scales selected bone thickness or attached part size just like Spore!
      const sp = progress.lineage.species;
      const step = e.deltaY < 0 ? 18 : -18;
      if (editorState.kind === 'cell' || editorState.kind === 'creature') {
        if (sp.parts[editorState.selectedIndex]) adjustBioPart(sp, editorState.selectedIndex, { ds: step });
        else adjustVertebra(sp, editorState.selectedVertebra, { dr: step * 1.4 });
      } else if (editorState.kind !== 'tribal') {
        adjustModularBlock(sp, editorState.kind, editorState.selectedIndex, { ds: step });
      }
      renderEditorUI();
      return;
    }
    renderer.adjustOrbit(0, 0, e.deltaY * 0.001);
  },
  { passive: false }
);

// Virtual Touch Steering Pad
const pad = $('touch-pad');
const knob = $('touch-knob');
let padPointerId = null;
pad.addEventListener('pointerdown', e => {
  sound.unlock();
  padPointerId = e.pointerId;
  pad.setPointerCapture(e.pointerId);
  updateTouchPad(e);
});
pad.addEventListener('pointermove', e => {
  if (e.pointerId === padPointerId) updateTouchPad(e);
});
const releasePad = e => {
  if (e.pointerId === padPointerId) {
    padPointerId = null;
    inputState.joyX = 0;
    inputState.joyZ = 0;
    knob.style.transform = 'translate(0px, 0px)';
  }
};
pad.addEventListener('pointerup', releasePad);
pad.addEventListener('pointercancel', releasePad);

function updateTouchPad(e) {
  const r = pad.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  const maxR = r.width * 0.38;
  let dx = e.clientX - cx;
  let dy = e.clientY - cy;
  const d = Math.hypot(dx, dy);
  if (d > maxR) {
    dx = (dx / d) * maxR;
    dy = (dy / d) * maxR;
  }
  knob.style.transform = `translate(${dx}px, ${dy}px)`;
  inputState.joyX = dx / maxR;
  inputState.joyZ = dy / maxR;
}

// UI Button Bindings
document.querySelectorAll('.mode-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    sound.unlock();
    sound.playSfx('ui');
    selectedMode = MODES.includes(btn.dataset.mode) ? btn.dataset.mode : 'lineage';
    if (selectedMode === 'sandbox') chosenStartStage = Math.max(2, chosenStartStage);
    else chosenStartStage = Math.min(progress.unlockedStage, progress.lineage.stage);
    renderTitleUI();
  });
});

$('btn-play').addEventListener('click', startPlaySession);
$('btn-title-studio').addEventListener('click', () => openEditor('creature'));
$('btn-title-guide').addEventListener('click', openGuideModal);
$('btn-editor').addEventListener('click', () => openEditor());
$('btn-editor-done').addEventListener('click', closeEditor);
$('btn-advance').addEventListener('click', advanceToNextEra);
$('btn-menu').addEventListener('click', openSettingsAndMenuModal);
$('modal-close').addEventListener('click', closeModal);

$('btn-rankings').addEventListener('click', () => {
  sound.unlock();
  analytics.track('feature_used', { feature: 'leaderboard' });
  if (rankings?.open) rankings.open('primordia');
  else showToast('Sign in on the More AI Slop arcade to view global rankings!');
});

$('btn-sound').addEventListener('click', () => {
  sound.unlock();
  sound.prefs.muted = !sound.prefs.muted;
  sound.savePrefs();
  updateAudioState();
});

$('btn-fullscreen').addEventListener('click', () => {
  sound.unlock();
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => { });
  } else {
    document.exitFullscreen?.().catch(() => { });
  }
});

// Editor Studio Controls
$('btn-editor-undo').addEventListener('click', () => {
  performStudioUndo();
});

document.querySelectorAll('#editor-kind-tabs button').forEach(b => {
  b.addEventListener('click', () => {
    if (b.disabled) return;
    editorState.kind = b.dataset.ekind;
    editorState.selectedIndex = 0;
    sound.playSfx('ui');
    renderEditorUI();
  });
});

$('btn-prev-name').addEventListener('click', () => {
  const sp = progress.lineage.species;
  pushStudioUndo();
  setSpeciesAppearance(sp, { prefix: (sp.prefix + 63) % 64 });
  renderEditorUI();
});
$('btn-next-name').addEventListener('click', () => {
  const sp = progress.lineage.species;
  pushStudioUndo();
  setSpeciesAppearance(sp, { suffix: (sp.suffix + 1) % 64 });
  renderEditorUI();
});
$('btn-mutate').addEventListener('click', () => {
  pushStudioUndo();
  const unlockedSet = !playing || progress.mode === 'sandbox' ? null : new Set(progress.unlockedParts);
  randomizeEditorSubject(progress.lineage.species, editorState.kind, (Date.now() & 0xfffffff) + 1, unlockedSet);
  sound.playSfx('crystal');
  renderEditorUI();
});

$('btn-vert-add').addEventListener('click', () => {
  pushStudioUndo();
  if (addVertebra(progress.lineage.species)) {
    editorState.selectedVertebra = progress.lineage.species.spine.length - 1;
    sound.playSfx('place_part');
    renderEditorUI();
  } else {
    studioHistory.undo(progress.lineage.species);
  }
});
$('btn-vert-rem').addEventListener('click', () => {
  pushStudioUndo();
  if (removeVertebra(progress.lineage.species, editorState.selectedVertebra)) {
    editorState.selectedVertebra = Math.max(0, progress.lineage.species.spine.length - 1);
    sound.playSfx('ui');
    renderEditorUI();
  } else {
    studioHistory.undo(progress.lineage.species);
  }
});
$('btn-vert-fat').addEventListener('click', () => {
  pushStudioUndo();
  adjustVertebra(progress.lineage.species, editorState.selectedVertebra, { dr: 35 });
  sound.playSfx('ui');
  renderEditorUI();
});
$('btn-vert-slim').addEventListener('click', () => {
  pushStudioUndo();
  adjustVertebra(progress.lineage.species, editorState.selectedVertebra, { dr: -35 });
  sound.playSfx('ui');
  renderEditorUI();
});
$('btn-vert-up').addEventListener('click', () => {
  pushStudioUndo();
  adjustVertebra(progress.lineage.species, editorState.selectedVertebra, { dy: 48 });
  sound.playSfx('ui');
  renderEditorUI();
});
$('btn-vert-down').addEventListener('click', () => {
  pushStudioUndo();
  adjustVertebra(progress.lineage.species, editorState.selectedVertebra, { dy: -48 });
  sound.playSfx('ui');
  renderEditorUI();
});

document.querySelectorAll('[data-posture]').forEach(btn => {
  btn.addEventListener('click', () => {
    pushStudioUndo();
    if (applySpinePosturePreset(progress.lineage.species, btn.dataset.posture)) {
      editorState.selectedVertebra = Math.max(0, progress.lineage.species.spine.length - 1);
      sound.playSfx('place_part');
      renderEditorUI();
    }
  });
});

document.querySelectorAll('.swatch').forEach(sw => {
  sw.addEventListener('click', () => {
    pushStudioUndo();
    const [c0, c1, c2] = sw.dataset.swatch.split(',').map(Number);
    setSpeciesAppearance(progress.lineage.species, { c0, c1, c2 });
    sound.playSfx('ui');
    renderEditorUI();
  });
});
$('editor-pattern').addEventListener('change', e => {
  pushStudioUndo();
  setSpeciesAppearance(progress.lineage.species, { pattern: e.target.value });
  sound.playSfx('ui');
  renderEditorUI();
});

$('btn-item-bone-prev').addEventListener('click', () => {
  const sp = progress.lineage.species;
  if ((editorState.kind === 'cell' || editorState.kind === 'creature') && sp.parts[editorState.selectedIndex]) {
    pushStudioUndo();
    adjustBioPart(sp, editorState.selectedIndex, { dBone: -1 });
    editorState.selectedVertebra = sp.parts[editorState.selectedIndex].bone;
    sound.playSfx('ui');
    renderEditorUI();
  }
});
$('btn-item-bone-next').addEventListener('click', () => {
  const sp = progress.lineage.species;
  if ((editorState.kind === 'cell' || editorState.kind === 'creature') && sp.parts[editorState.selectedIndex]) {
    pushStudioUndo();
    adjustBioPart(sp, editorState.selectedIndex, { dBone: 1 });
    editorState.selectedVertebra = sp.parts[editorState.selectedIndex].bone;
    sound.playSfx('ui');
    renderEditorUI();
  }
});
$('btn-item-depth-back').addEventListener('click', () => {
  const sp = progress.lineage.species;
  if (editorState.kind !== 'cell' && editorState.kind !== 'creature' && editorState.kind !== 'tribal') {
    pushStudioUndo();
    adjustModularBlock(sp, editorState.kind, editorState.selectedIndex, { dz: -40 });
    sound.playSfx('ui');
    renderEditorUI();
  }
});
$('btn-item-depth-fwd').addEventListener('click', () => {
  const sp = progress.lineage.species;
  if (editorState.kind !== 'cell' && editorState.kind !== 'creature' && editorState.kind !== 'tribal') {
    pushStudioUndo();
    adjustModularBlock(sp, editorState.kind, editorState.selectedIndex, { dz: 40 });
    sound.playSfx('ui');
    renderEditorUI();
  }
});
$('btn-item-bigger').addEventListener('click', () => {
  const sp = progress.lineage.species;
  pushStudioUndo();
  if (editorState.kind === 'cell' || editorState.kind === 'creature') {
    adjustBioPart(sp, editorState.selectedIndex, { ds: 18 });
  } else if (editorState.kind !== 'tribal') {
    adjustModularBlock(sp, editorState.kind, editorState.selectedIndex, { ds: 18 });
  }
  sound.playSfx('ui');
  renderEditorUI();
});
$('btn-item-smaller').addEventListener('click', () => {
  const sp = progress.lineage.species;
  pushStudioUndo();
  if (editorState.kind === 'cell' || editorState.kind === 'creature') {
    adjustBioPart(sp, editorState.selectedIndex, { ds: -18 });
  } else if (editorState.kind !== 'tribal') {
    adjustModularBlock(sp, editorState.kind, editorState.selectedIndex, { ds: -18 });
  }
  sound.playSfx('ui');
  renderEditorUI();
});
$('btn-item-rot').addEventListener('click', () => {
  const sp = progress.lineage.species;
  pushStudioUndo();
  if (editorState.kind === 'cell' || editorState.kind === 'creature') {
    adjustBioPart(sp, editorState.selectedIndex, { dry: 30 });
  } else if (editorState.kind !== 'tribal') {
    adjustModularBlock(sp, editorState.kind, editorState.selectedIndex, { dry: 30 });
  }
  sound.playSfx('ui');
  renderEditorUI();
});
$('btn-item-tilt').addEventListener('click', () => {
  const sp = progress.lineage.species;
  pushStudioUndo();
  if (editorState.kind === 'cell' || editorState.kind === 'creature') {
    adjustBioPart(sp, editorState.selectedIndex, { drx: 24 });
  } else if (editorState.kind !== 'tribal') {
    adjustModularBlock(sp, editorState.kind, editorState.selectedIndex, { drx: 24 });
  }
  sound.playSfx('ui');
  renderEditorUI();
});
$('btn-item-paint').addEventListener('click', () => {
  const sp = progress.lineage.species;
  if (editorState.kind !== 'cell' && editorState.kind !== 'creature' && editorState.kind !== 'tribal') {
    pushStudioUndo();
    adjustModularBlock(sp, editorState.kind, editorState.selectedIndex, { cycleColor: true });
    sound.playSfx('ui');
    renderEditorUI();
  }
});
$('btn-item-mirror').addEventListener('click', () => {
  const sp = progress.lineage.species;
  pushStudioUndo();
  if (editorState.kind === 'cell' || editorState.kind === 'creature') {
    adjustBioPart(sp, editorState.selectedIndex, { toggleMirror: true });
  } else if (editorState.kind !== 'tribal') {
    adjustModularBlock(sp, editorState.kind, editorState.selectedIndex, { toggleMirror: true });
  }
  sound.playSfx('ui');
  renderEditorUI();
});
$('btn-item-del').addEventListener('click', () => {
  const sp = progress.lineage.species;
  const isFree = !playing || progress.mode === 'sandbox';
  pushStudioUndo();
  if (editorState.kind === 'cell' || editorState.kind === 'creature') {
    const res = removeBioPart(sp, editorState.selectedIndex, { free: isFree });
    if (res.ok && !isFree) {
      if (sim) sim.dna += res.refund;
      progress.lineage.dna += res.refund;
    }
  } else if (editorState.kind !== 'tribal') {
    removeModularBlock(sp, editorState.kind, editorState.selectedIndex);
  }
  editorState.selectedIndex = 0;
  sound.playSfx('ui');
  renderEditorUI();
});

document.querySelectorAll('[data-anim]').forEach(btn => {
  btn.addEventListener('click', () => {
    editorState.testAnim = btn.dataset.anim;
    if (btn.dataset.anim === 'sing') {
      const st = computeSpeciesStats(progress.lineage.species);
      sound.playSfx('sing', st.pitchHz, st.voice);
    } else {
      sound.playSfx('ui');
    }
  });
});

$('btn-save-sporepedia').addEventListener('click', () => {
  const saved = saveCreationToSporepedia(progress, editorState.kind);
  if (saved) {
    sound.playSfx('ally');
    void persist();
    showToast(`Saved ${speciesName(saved.prefix, saved.suffix)} to Sporepedia (${saved.slot})!`);
  }
});

// Window Focus / Visibility / Resize / Privacy Lifecycle
window.addEventListener('resize', () => renderer.resize());
document.addEventListener('fullscreenchange', () => renderer.resize());
document.addEventListener('visibilitychange', () => {
  inputState.keys.clear();
  updateAudioState();
  if (document.hidden && playing) {
    checkpointScores(true);
    void persist();
  }
});
window.addEventListener('blur', () => {
  inputState.keys.clear();
  updateAudioState();
});
window.addEventListener('focus', () => updateAudioState());
window.addEventListener('arcade:privacy-open', () => {
  privacyPaused = true;
  inputState.keys.clear();
  updateAudioState();
});
window.addEventListener('arcade:privacy-close', () => {
  privacyPaused = false;
  updateAudioState();
});

// =========================================================================
// MAIN ANIMATION & FIXED-STEP SIMULATION LOOP
// =========================================================================

function drainSimulationEvents() {
  if (!sim?.events?.length) return;
  for (const ev of sim.events.splice(0)) {
    if (ev.type === 'sfx') {
      const voice = ev.voice || sim?.stats?.voice || computeSpeciesStats(progress.lineage.species).voice;
      sound.playSfx(ev.cue, ev.pitch || 320, voice);
    } else if (ev.type === 'toast') {
      showToast(ev.text);
    } else if (ev.type === 'part_unlock') {
      const meta = PART_CATALOG[ev.partId];
      progress.unlockedParts = [...new Set([...progress.unlockedParts, ev.partId])];
      if (meta) showToast(`Unlocked new gene: ${meta.name}!`);
    } else if (ev.type === 'molt') {
      showToast(`Epoch ${(ev.tier || 0) + 1}/4 (${ev.epochName || 'Molt'})! Your cell grew larger & deeper tidepool waters opened!`);
      checkpointScores(true);
    } else if (ev.type === 'mate_complete') {
      showToast(ev.text);
      checkpointScores(true);
      void persist();
    } else if (ev.type === 'brain_up') {
      showToast(`🧠 Brain Evolved to Tier ${ev.tier}/4! Press [M] to Mate & sculpt your next creature generation!`);
      checkpointScores(true);
    } else if (ev.type === 'stage_ready') {
      sound.playSfx('ally');
      showToast(`Era ${ev.stage} Milestone Reached! Click "Advance to Next Era" when ready!`);
      checkpointScores(true);
      void persist();
    } else if (ev.type === 'terraform_up') {
      analytics.track('primordia_action', {
        action: 'terraform',
        mode: progress.mode,
        stage: 5,
        tier: ev.tier,
      });
      checkpointScores(true);
      void persist();
      showToast(`${ev.planetName} terraformed to T${ev.tier}!`);
    } else if (ev.type === 'ascend') {
      analytics.track('primordia_action', {
        action: 'ascend',
        mode: progress.mode,
        stage: 5,
        tier: 0,
      });
      checkpointScores(true);
      void persist();
    }
  }
}

let lastTime = performance.now();
let hudTimer = 0;

function frame(now) {
  requestAnimationFrame(frame);
  const rawDt = Math.min(0.15, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;
  const tSec = now / 1000;
  const subSteps = rawDt > 0.055 ? Math.min(3, Math.ceil(rawDt / 0.05)) : 1;
  const dt = rawDt / subSteps;

  if (playing && !editorOpen && !$('modal').open && !paused && !platformPaused && !privacyPaused && !identityLoading) {
    for (let stepIdx = 0; stepIdx < subSteps; stepIdx++) {
      // Full 360° Keyboard Q/E (or [/]) camera yaw orbit + R/F vertical pitch tilt!
      let orbitRate = 0;
      let pitchRate = 0;
      if (inputState.keys.has('q') || inputState.keys.has('[')) orbitRate -= 2.25;
      if (inputState.keys.has('e') || inputState.keys.has(']')) orbitRate += 2.25;
      if (inputState.keys.has('r')) pitchRate -= 1.15;
      if (inputState.keys.has('f')) pitchRate += 1.15;
      if ((orbitRate !== 0 || pitchRate !== 0) && sim?.stage >= 2) {
        renderer.adjustOrbit(orbitRate * dt, pitchRate * dt, 0);
      }

      let mx = inputState.joyX;
      let mz = inputState.joyZ;
      if (inputState.keys.has('a') || inputState.keys.has('arrowleft')) mx -= 1;
      if (inputState.keys.has('d') || inputState.keys.has('arrowright')) mx += 1;
      if (inputState.keys.has('w') || inputState.keys.has('arrowup')) mz -= 1;
      if (inputState.keys.has('s') || inputState.keys.has('arrowdown')) mz += 1;

      // Smooth 3rd-person lateral follow-steer when turning left/right (never triggers when backing toward camera with S!)
      if (
        sim?.stage === 2 &&
        Math.abs(mx) > 0.08 &&
        mz <= 0.08 &&
        orbitRate === 0 &&
        !inputState.draggingOrbit &&
        document.pointerLockElement !== canvas
      ) {
        renderer.steerCameraFollow?.(mx * 1.38 * dt);
      }
      const basis = renderer.getControlBasis ? renderer.getControlBasis() : {};
      const inp = {
        moveX: mx,
        moveZ: mz,
        camFwd: basis.camFwd,
        camRight: basis.camRight,
        camYaw: basis.camYaw || 0,
        orbitDragging: inputState.draggingOrbit,
      };

      if (sim?.stage === 1) stepCellSimulation(sim, inp, dt, progress.lineage);
      else if (sim?.stage === 2) stepCreatureSimulation(sim, inp, dt, progress.lineage);
      else if (sim?.stage === 3) stepTribalSimulation(sim, inp, dt, progress.lineage);
      else if (sim?.stage === 4) stepCivSimulation(sim, inp, dt, progress.lineage);
      else if (sim?.stage === 5) stepSpaceSimulation(sim, inp, dt, progress.lineage);
    }

    drainSimulationEvents();
    if ((sim?.stage === 1 || sim?.stage === 2) && sim.openStudioRequested) {
      const targetKind = sim.stage === 1 ? 'cell' : 'creature';
      sim.openStudioRequested = false;
      openEditor(targetKind);
    }
    checkExpeditionGoals();

    hudTimer += rawDt;
    if (hudTimer >= 0.2) {
      hudTimer = 0;
      updateHud();
    }
  }

  renderer.render(
    {
      screen: playing || editorOpen ? 'game' : 'title',
      editorOpen,
      editor: editorState,
      stage: progress.lineage.stage,
      seed: progress.lineage.seed,
      species: progress.lineage.species,
      sim,
      time: tSec,
    },
    rawDt
  );
}

// =========================================================================
// DIAGNOSTICS & QA TEST HOOKS
// =========================================================================

export function inspect() {
  return {
    playing,
    editorOpen,
    active: active(),
    identityLoading,
    mode: progress.mode,
    stage: progress.lineage.stage,
    unlockedStage: progress.unlockedStage,
    unlockedPartsCount: progress.unlockedParts.length,
    sporepediaCount: progress.sporepedia.length,
    saveState: saves?.state?.kind || 'guest',
    records: recordsFromState(captureSnapshot()),
    webglOk: renderer.webglOk,
    webglGeometries: renderer.renderer?.info?.memory?.geometries || 0,
    webglTextures: renderer.renderer?.info?.memory?.textures || 0,
    camPitch: Number((renderer.camPitch || 0).toFixed(3)),
    camBasisFwd: renderer.getControlBasis ? renderer.getControlBasis().camFwd : null,
    editorTransition: editorState.transition,
    editorCategory: editorState.category,
    editorUndoDepth: studioHistory.size(),
    legCount: computeSpeciesStats(progress.lineage.species).legCount,
    voice: computeSpeciesStats(progress.lineage.species).voice,
    equippedPartIds: progress.lineage.species.parts.map(p => p.id),
    cell:
      sim?.stage === 1
        ? {
          biome: sim.biome,
          dna: Math.round(sim.dna),
          growthDna: Math.round(sim.growthDna),
          moltTier: sim.moltTier,
          mateActive: Boolean(sim.mate),
          vortexActive: sim.player.vortexTimer > 0,
          questIndex: sim.questIndex,
        }
        : null,
    creature:
      sim?.stage === 2
        ? {
          hunger: Math.round(sim.player.hunger ?? 85),
          fruitsCount: sim.fruits?.length || 0,
          carcassesCount: sim.carcasses?.length || 0,
          herdTotal: sim.rivals.reduce((s, r) => s + (r.herd?.length || 0), 0),
          duetStreak: sim.duetStreak || 0,
        }
        : null,
    tribal:
      sim?.stage === 3
        ? {
          villageHp: Math.round(sim.villageHp ?? 300),
          rivalVillagers: sim.tribes.reduce((s, tr) => s + (tr.members?.length || 0), 0),
          raidersCount: sim.raiders?.length || 0,
        }
        : null,
    civ:
      sim?.stage === 4
        ? {
          playerFleet: sim.vehicles.filter(v => v.owner === 1).length,
          rivalFleet: sim.vehicles.filter(v => v.owner !== 1).length,
          distinctRivalArchitectures: sim.cities.filter(c => c.id > 0 && Array.isArray(c.cityBlocks)).length,
        }
        : null,
    space:
      sim?.stage === 5
        ? {
          surfaceLifeCount: sim.surfaceLife?.length || 0,
          bioPods: sim.cargo.filter(c => c.kind !== 'spice').reduce((s, c) => s + c.qty, 0),
          hasDefenseGrid: Boolean(sim.planetDefense),
          hasActiveMission: Boolean(sim.activeMission),
        }
        : null,
    audio: {
      unlocked: sound.unlocked,
      muted: sound.prefs.muted,
      music: sound.prefs.music,
      sfx: sound.prefs.sfx,
      activeVoices: sound.activeVoices,
      loopRunning: !!sound.loopTimer,
      track: sound.track,
    },
  };
}

export function renderAudioDiagnostic(voiceType = 'warble') {
  return sound.renderDiagnosticSample(2.0, voiceType);
}

export function inspectControlAlignment() {
  if (!sim?.player?.fwd || !renderer?.getControlBasis) return 0;
  const { camFwd } = renderer.getControlBasis();
  return sim.player.fwd.x * camFwd.x + sim.player.fwd.y * camFwd.y + sim.player.fwd.z * camFwd.z;
}

export function jumpToStageForQA(stageNum) {
  editorOpen = false;
  editorState.transition = '';
  progress.unlockedStage = 5;
  chosenStartStage = stageNum;
  if (!playing) startPlaySession();
  else bootStageSimulation(stageNum);
  syncShellVisibility();
  return inspect();
}

export function readyActiveEraForQA() {
  if (sim) {
    if (sim.stage === 1) sim.growthDna = Math.max(sim.growthDna || 0, CELL_DNA_GOAL);
    sim.readyToAdvance = true;
    updateHud();
  }
  return inspect();
}

export async function awardMilestoneForQA(points = 5000) {
  progress.lineage.runScore += points;
  checkpointScores(true);
  await persist();
  return recordsFromState(captureSnapshot());
}

// Bootstrap
renderer.resize();
syncShellVisibility();
renderTitleUI();
updateAudioState();
analytics.loaded();
void connectPlatform();
requestAnimationFrame(frame);
