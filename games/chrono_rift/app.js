// Chrono Rift — Main Game Controller, Holographic Hangar UI, Keyboard & Dual-Stick Touch & Platform SDKs

import {
  MODES,
  FRAMES,
  FOUNDRY_KEYS,
  FOUNDRY_MAX_LEVEL,
  CODEX_MAX,
  MAX_HEAT,
  MAX_MASTERY_XP,
  MASTERY_THRESHOLDS,
  MAX_SCORE,
  MAX_WAVE,
  MAX_BOSSES,
  MAX_COMBO,
  MAX_SHARDS,
  MAX_KILLS,
  MAX_RUNS,
  emptyState,
  validState,
  normalizeState,
  mergeRecords,
  recordsFromState,
  foundryUpgradeCost,
  masteryLevel,
  paintsUnlocked,
  codexFrameUnlocks,
} from './progress.js';
import {
  EXO_FRAMES,
  FRAME_BY_ID,
  FRAME_UNLOCKS,
  PAINTS,
  SECTORS,
  RARITIES,
  SET_BONUSES,
  AUGMENTS,
  EVOLUTIONS,
  HEAT_MODS,
  ANOMALIES,
  OVERCLOCK_TIERS,
  FOUNDRY_UPGRADES,
  CODEX_ACHIEVEMENTS,
  frameColors,
  masteryXpForRun,
  todayIndex,
  dailyConfig,
} from './data.js';
import {
  rerollDraft,
  banishChoice,
  tagCounts,
  describeRoute,
} from './draft.js';
import {
  createWorld, chooseEncounter,
  refreshPlayerStats,
  sectorForWave,
  canUseShopOffer,
  serializeRunCheckpoint,
  stepWorld,
  chooseAugmentAndAdvance,
  chooseRoute,
  applyShopPurchase,
  leaveShop,
} from './engine.js';
import { VESSELS, MISSIONS, MUTATIONS, ENDINGS, configureFlight, finishFlight, chooseEnding, powerHint } from './frontier.js';
import { stationView } from './station.js';
import { ChronoRenderer, drawExoFrame } from './renderer.js';
import { ChronoAudio } from './audio.js';
import { createGameAnalytics } from './arcade-sdk.js';

const $ = id => document.getElementById(id);
const clone = structuredClone;
const GUEST_KEY = 'chrono-rift:guest:v1';
const fmt = n => Math.floor(Number(n) || 0).toLocaleString('en');

const renderer = new ChronoRenderer($('arena-canvas'), $('fx-overlay-canvas'));
const canvas = renderer.canvas;
const sound = new ChronoAudio();

// =========================================================================
// PERSISTENT STATE & PLATFORM ANALYTICS / SAVES / SCORES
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
  // Ignore malformed guest storage
}

let world = null;
let playing = false;
let runLifecycleOpen = false;
let platformPaused = false;
let privacyPaused = false;
let identityLoading = true;
let resetting = false;
let lastFocus = null;
let toastTimer = null;
let bgTime = 0;
let framePreviewCanvases = [];
let playedFramesMask = 0;

export let saves = null;
let scores = null;
let rankings = null;

// Live Input State
const keys = new Set();
// Previous saves defaulted to manual mouse fire. Keyboard pilots always start
// with assistance and can switch to J for this session. Touch keeps its preference.
const touchScreen = matchMedia('(pointer: coarse)');
let keyboardAutoFire = true;
const autoFireEnabled = () => touchScreen.matches ? progress.options.autoFire : keyboardAutoFire;

function setAutoFire(enabled) {
  if (touchScreen.matches) {
    progress.options.autoFire = enabled;
    void persist();
  } else {
    keyboardAutoFire = enabled;
  }
  syncAutoFireButton();
}

const touchState = {
  moveId: null,
  moveActive: false,
  moveOriginX: 0,
  moveOriginY: 0,
  moveCurX: 0,
  moveCurY: 0,
  moveX: 0,
  moveY: 0,
  aimId: null,
  aimActive: false,
  aimOriginX: 0,
  aimOriginY: 0,
  aimCurX: 0,
  aimCurY: 0,
  aimAngle: null,
  chronoHeld: false,
};
let pendingSkillTrigger = false;

export function active() {
  return Boolean(
    playing &&
    world &&
    world.phase === 'combat' &&
    !$('modal').open &&
    $('augment-overlay').hidden &&
    $('route-overlay').hidden &&
    $('shop-overlay').hidden &&
    $('title-screen').hidden &&
    !platformPaused &&
    !privacyPaused &&
    !identityLoading &&
    !resetting &&
    !document.hidden &&
    document.hasFocus()
  );
}

const analytics = createGameAnalytics({
  gameId: 'chrono-rift',
  isPlaying: active,
  mode: () => world?.mode || progress.mode,
});

function clearInputs() {
  keys.clear();
  touchState.moveId = null;
  touchState.moveActive = false;
  touchState.moveX = 0;
  touchState.moveY = 0;
  touchState.aimId = null;
  touchState.aimActive = false;
  touchState.aimAngle = null;
  touchState.chronoHeld = false;
  pendingSkillTrigger = false;
  $('btn-touch-chrono')?.classList.remove('active');
}

function hideBetweenWaveOverlays() {
  $('augment-overlay').hidden = true;
  $('route-overlay').hidden = true;
  $('shop-overlay').hidden = true;
}

function shouldPlayAudio() {
  return !document.hidden && true && !platformPaused && !privacyPaused && !identityLoading;
}

function updateAudioState() {
  if (!playing || !world) {
    sound.setTrack('title');
  } else if (world.phase === 'victory') {
    sound.setTrack('victory');
  } else if (world.boss || world.cosmos?.hunter || world.cosmos?.kind === 'duel') {
    sound.setTrack('boss');
  } else {
    sound.setTrack('combat');
  }

  const overlayOpen =
    $('modal').open ||
    !$('augment-overlay').hidden ||
    !$('route-overlay').hidden ||
    !$('shop-overlay').hidden;
  sound.setDucked(overlayOpen);
  sound.setChronoDilated(Boolean(world && world.dilation > 0.25 && active()));
  sound.setIntensity(world ? Math.min(1, 0.2 + (world.combo - 1) * 0.05) : 0.25);
  sound.setOverclockTier(world ? world.tier || 0 : 0);
  const silenced = !!(active() && world.silence);
  $('app-shell').classList.toggle('in-silence', silenced);
  sound.update(shouldPlayAudio() && !silenced);

  const btnSound = $('btn-sound');
  if (btnSound) {
    btnSound.setAttribute('aria-pressed', String(sound.prefs.muted));
    btnSound.querySelector('.sound-on')?.toggleAttribute('hidden', sound.prefs.muted);
    btnSound.querySelector('.sound-off')?.toggleAttribute('hidden', !sound.prefs.muted);
  }
}

function showToast(msg) {
  const el = $('toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 3200);
}

function hasGuestProgress(st) {
  if (!st) return false;
  const foundryUsed = FOUNDRY_KEYS.some(k => (st.foundry?.[k] || 0) > 0);
  return Boolean(
    st.history?.vessel || st.history?.signals || st.shards > 0 ||
    foundryUsed ||
    (st.unlocks && st.unlocks > 1) ||
    st.stats?.runsPlayed > 0 ||
    st.run !== null
  );
}

function foldWorldCounters() {
  if (!world) return;
  const dk = Math.max(0, Math.floor(world.kills) - (world.killsFolded || 0));
  if (dk > 0) {
    progress.stats.totalKills = Math.min(MAX_KILLS, progress.stats.totalKills + dk);
    world.killsFolded = Math.floor(world.kills);
  }
  const de = Math.max(0, (world.evolutionsFormed || 0) - (world.evolutionsFolded || 0));
  if (de > 0) {
    progress.stats.evolutionsFormed = Math.min(MAX_RUNS * 8, progress.stats.evolutionsFormed + de);
    world.evolutionsFolded = world.evolutionsFormed;
  }
  const dp = Math.max(0, (world.perfects || 0) - (world.perfectsFolded || 0));
  if (dp > 0) {
    progress.stats.perfectTimings = Math.min(MAX_KILLS, progress.stats.perfectTimings + dp);
    world.perfectsFolded = world.perfects;
  }
  const dl = Math.max(0, (world.elitesSlain || 0) - (world.elitesFolded || 0));
  if (dl > 0) {
    progress.stats.elitesDefeated = Math.min(MAX_KILLS, progress.stats.elitesDefeated + dl);
    world.elitesFolded = world.elitesSlain;
  }
}

function harvestWorldProgress({ includeCheckpoint = true } = {}) {
  if (!world) return;
  if (world.shardsEarned > 0) {
    progress.shards = Math.min(MAX_SHARDS, progress.shards + Math.floor(world.shardsEarned));
    world.shardsEarned = 0;
  }
  foldWorldCounters();
  progress.codex = (progress.codex | (world.codexUnlockedMask || 0)) & CODEX_MAX;
  progress.unlocks |= codexFrameUnlocks(progress.codex);
  progress.stats.bestCombo = Math.min(MAX_COMBO, Math.max(progress.stats.bestCombo, Math.floor(world.comboBest)));

  const sc = Math.min(MAX_SCORE, Math.floor(world.score));
  if (world.mode === 'campaign') {
    progress.stats.bestCampaignScore = Math.max(progress.stats.bestCampaignScore, sc);
  } else if (world.mode === 'endless') {
    progress.stats.bestEndlessScore = Math.max(progress.stats.bestEndlessScore, sc);
  } else if (world.mode === 'blitz') {
    progress.stats.bestBlitzScore = Math.max(progress.stats.bestBlitzScore, sc);
  } else if (world.mode === 'daily') {
    progress.stats.bestDailyScore = Math.max(progress.stats.bestDailyScore, sc);
  }

  if (includeCheckpoint && playing && world.phase !== 'victory' && world.phase !== 'defeat') {
    progress.run = serializeRunCheckpoint(world);
  }
  progress = normalizeState(progress);
  world.history = progress.history;
}

function syncProgressSnapshot() {
  if (playing && world) {
    const snap = clone(progress);
    const sc = Math.min(MAX_SCORE, Math.floor(world.score));
    if (world.mode === 'campaign') snap.stats.bestCampaignScore = Math.max(snap.stats.bestCampaignScore, sc);
    else if (world.mode === 'endless') snap.stats.bestEndlessScore = Math.max(snap.stats.bestEndlessScore, sc);
    else if (world.mode === 'blitz') snap.stats.bestBlitzScore = Math.max(snap.stats.bestBlitzScore, sc);
    else if (world.mode === 'daily') snap.stats.bestDailyScore = Math.max(snap.stats.bestDailyScore, sc);
    snap.stats.bestCombo = Math.min(MAX_COMBO, Math.max(snap.stats.bestCombo, Math.floor(world.comboBest)));
    return normalizeState(snap);
  }
  progress = normalizeState(progress);
  return clone(progress);
}

async function persist({ includeCheckpoint = true } = {}) {
  if (resetting || identityLoading) return;
  harvestWorldProgress({ includeCheckpoint });
  const snap = clone(progress);
  try {
    if (!saves?.uid) {
      localStorage.setItem(GUEST_KEY, JSON.stringify(snap));
    }
  } catch {
    // Ignore storage quota restrictions
  }
  if (saves) {
    try {
      await saves.stage(snap);
    } catch {
      // Queued by shared SDK outbox
    }
  }
}

function checkpointScores(immediate = false) {
  if (!scores || identityLoading || resetting) return;
  void scores.checkpoint({ immediate });
}

function saveStatus(st) {
  const fb = $('account-fallback');
  if (fb) fb.textContent = st?.kind === 'synced' ? 'Synced' : 'Guest';
}

function applyProgress(snapshot) {
  if (!snapshot || !validState(snapshot)) {
    progress = emptyState('campaign');
  } else {
    progress = normalizeState(clone(snapshot));
  }
  if (!playing) {
    buildFrameCards();
    updateTitleScreenUI();
    updateHud();
  }
}

async function resetProgress() {
  checkpointScores(true);
  resetting = true;
  clearInputs();
  try {
    if (runLifecycleOpen) {
      analytics.end('quit', Math.floor(world?.score ?? progress.run?.score ?? 0));
      runLifecycleOpen = false;
    }
    playing = false;
    world = null;
    hideBetweenWaveOverlays();
    $('boss-banner').hidden = true;
    $('combat-dock').hidden = true;
    if ($('modal').open) $('modal').close();

    playedFramesMask = 0;
    const fresh = emptyState('campaign');
    if (saves) {
      await saves.reset(fresh);
    }
    try {
      localStorage.removeItem(GUEST_KEY);
    } catch {
      // Ignore
    }
    progress = clone(fresh);
    $('title-screen').hidden = false;
    buildFrameCards();
    updateTitleScreenUI();
    updateHud();
    updateAudioState();
    analytics.track('feature_used', { feature: 'progress_reset' });
    showToast('Chrono Rift progress reset. Signed-in leaderboard bests & audio settings retained.');
  } finally {
    resetting = false;
  }
}

async function connectPlatform() {
  try {
    const sdk = await import('./arcade-sdk.js');
    saves = sdk.createGameSaves({
      gameId: 'chrono-rift',
      schemaVersion: 1,
      validate: validState,
      merge: mergeRecords,
      onApply: applyProgress,
      onStatus: saveStatus,
      onIdentity: state => {
        identityLoading = state.loading;
        clearInputs();
        if (state.loading) {
          playedFramesMask = 0;
          if ($('modal').open) $('modal').close();
          $('encounter').hidden = true;
          playing = false;
          world = null;
          runLifecycleOpen = false;
          hideBetweenWaveOverlays();
          $('combat-dock').hidden = true;
          $('boss-banner').hidden = true;
          $('title-screen').hidden = false;
          updateAudioState();
        } else {
          applyProgress(state.snapshot);
          updateAudioState();
        }
      },
    });
    scores = sdk.createGameScores({
      saves,
      sample: () => (identityLoading || resetting ? null : recordsFromState(syncProgressSnapshot())),
      isPlaying: () => active(),
    });
    const onOverlayOpenChange = open => {
      platformPaused = open;
      clearInputs();
      updateAudioState();
      if (open && playing) {
        checkpointScores(true);
        void persist();
      }
    };
    sdk.mountGameMenu({
      gameId: 'chrono-rift',
      title: 'Chrono Rift',
      accountApi: saves.auth,
      container: $('account-menu'),
      saves,
      progress: { reset: () => resetProgress() },
      saveHint: 'Your station, sector chart, lost pilots, discoveries, Exo-Frames, Mastery & Hull Paints, Quantum Shards, Foundry upgrades, Rift Heat, Daily streak, and active checkpoint sync together.',
      saveSummary: s => {
        const r = recordsFromState(s);
        return `Best ${fmt(r.score)} pts · Wave ${r.wave}${r.heat ? ` · Heat ${r.heat}` : ''} · ⬡ ${fmt(s?.shards || 0)} Shards`;
      },
      formatAllTime: r =>
        `${fmt(r.score || 0)} pts · Wave ${r.wave || 0} · ${r.bosses || 0} bosses · ×${r.combo || 0} streak${r.heat ? ` · Heat ${r.heat}` : ''}`,
      saveDetails: 'Station and fleet, galaxy history, Foundry upgrades, unlocked Exo-Frames & Paints, Quantum Shards, and wave checkpoints sync privately to your arcade account. Signed-in leaderboard bests survive resets.',
      resetDescription: 'Erase your station, ships, sector changes, lost pilots, signals, discoveries, Quantum Shards, unlocked frames/paints, Cyber Foundry upgrades, active run checkpoint, and Codex progress to start fresh. Signed-in leaderboard bests remain.',
      resetScope: () => (saves.uid ? 'Chrono Rift progress in my account' : 'Chrono Rift guest progress on this device'),
      resetContext: () => 'Audio preferences, account bests, and other arcade games remain untouched.',
      hasActiveRun: () => playing && Boolean(world) && world.phase !== 'victory' && world.phase !== 'defeat',
      beforeNavigate: async () => {
        checkpointScores(true);
        await persist();
        await saves.flush();
      },
      onOpenChange: onOverlayOpenChange,
    });
    $('account-fallback')?.remove();
    rankings = sdk.mountLeaderboards({
      games: [{ id: 'chrono-rift', title: 'Chrono Rift', hostingPath: '/chrono-rift/' }],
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
// HANGAR TITLE DECK, CUSTOMIZATION, RIFT HEAT, DAILY RIFT & RUN LAUNCH
// =========================================================================

function isFrameUnlocked(frameIndex) {
  return (progress.unlocks & (1 << frameIndex)) !== 0;
}

function buildFrameCards() {
  const host = $('frame-grid');
  host.innerHTML = '';
  framePreviewCanvases = [];

  for (const f of EXO_FRAMES) {
    const unlocked = isFrameUnlocked(f.index);
    const unlockInfo = FRAME_UNLOCKS[f.index];
    const lv = masteryLevel(progress.mastery[f.id] || 0);
    const colors = frameColors(f.id, progress.paints[f.id] || 0);

    const card = document.createElement('div');
    card.className = `frame-card ${unlocked ? '' : 'locked'}`;
    card.dataset.frameId = f.id;
    card.tabIndex = 0;
    card.setAttribute('role', 'radio');
    card.setAttribute('aria-checked', String(progress.frame === f.id));
    card.style.setProperty('--frame-accent', colors.color);

    const top = document.createElement('div');
    top.className = 'frame-top';

    const meta = document.createElement('div');
    meta.className = 'frame-meta';
    meta.innerHTML = `
      <strong>${unlocked ? '' : '🔒 '}${f.name}</strong>
      <small>${f.role}</small>
      <span class="frame-badge ${unlocked ? '' : 'lock-pill'}">${unlocked ? `MASTERY LV ${lv}` : 'LOCKED'}</span>
    `;

    const cv = document.createElement('canvas');
    cv.className = 'frame-preview';
    cv.width = 108;
    cv.height = 108;

    top.append(meta, cv);

    const desc = document.createElement('p');
    desc.className = 'frame-desc';
    desc.textContent = f.summary;

    card.append(top, desc);

    if (unlocked) {
      const tags = document.createElement('div');
      tags.className = 'frame-tags';
      tags.textContent = `⚡ ${f.weaponName} · ◈ ${f.skillName}`;
      card.append(tags);
    } else {
      const unlockRow = document.createElement('div');
      unlockRow.className = 'frame-unlock-row';
      const req = document.createElement('span');
      req.className = 'frame-req';
      req.textContent = unlockInfo.requirement;

      const uBtn = document.createElement('button');
      uBtn.type = 'button';
      uBtn.className = 'btn-unlock-frame';
      uBtn.dataset.unlockFrame = f.id;
      uBtn.disabled = progress.shards < unlockInfo.price;
      uBtn.textContent = `Unlock · ⬡ ${fmt(unlockInfo.price)}`;
      uBtn.addEventListener('click', e => {
        e.stopPropagation();
        sound.unlockFromGesture();
        if (progress.shards < unlockInfo.price || isFrameUnlocked(f.index)) return;
        progress.shards -= unlockInfo.price;
        progress.unlocks |= 1 << f.index;
        progress.frame = f.id;
        progress.history.vessel = 0;
        sound.playSfx('evolve');
        analytics.track('chrono_action', {
          mode: progress.mode,
          action: 'frame_unlock',
          choice: f.index,
          wave: 0,
        });
        showToast(`${f.name} unlocked and ready for deployment!`);
        buildFrameCards();
        updateTitleScreenUI();
        updateHud();
        void persist({ includeCheckpoint: false });
      });

      unlockRow.append(req, uBtn);
      card.append(unlockRow);
    }

    const selectCard = () => {
      sound.unlockFromGesture();
      if (!isFrameUnlocked(f.index)) {
        showToast(`${f.name}: ${unlockInfo.requirement} — or unlock for ⬡ ${fmt(unlockInfo.price)} Shards.`);
        return;
      }
      if (progress.frame !== f.id || progress.history.vessel) {
        progress.history.vessel = 0;
        progress.frame = f.id;
        analytics.track('chrono_action', {
          mode: progress.mode,
          action: 'frame_select',
          choice: f.index,
          wave: 0,
        });
        sound.playSfx('chakram', 1 + f.index * 0.08);
        updateTitleScreenUI();
        updateHud();
        void persist({ includeCheckpoint: false });
      }
    };

    card.addEventListener('click', selectCard);
    card.addEventListener('keydown', e => {
      if (!e.repeat && (e.key === 'Enter' || e.key === ' ')) {
        if (e.target instanceof HTMLElement && e.target.classList.contains('btn-unlock-frame')) return;
        e.preventDefault();
        selectCard();
      }
    });

    host.append(card);
    framePreviewCanvases.push({ id: f.id, canvas: cv });
  }
}

function renderFramePreviews(t) {
  for (const item of framePreviewCanvases) {
    const pctx = item.canvas.getContext('2d');
    pctx.clearRect(0, 0, 108, 108);
    drawExoFrame(pctx, item.id, 54, 54, -Math.PI * 0.25 + Math.sin(t * 1.6) * 0.16, 1.65, {
      thrust: 0.9,
      time: t,
      paint: progress.paints[item.id] || 0,
    });
  }
}

function updateCustomizationBar() {
  const f = FRAME_BY_ID[progress.frame] || EXO_FRAMES[0];
  const xp = progress.mastery[f.id] || 0;
  const lv = masteryLevel(xp);
  const unlockedCount = paintsUnlocked(xp);
  const curThreshold = MASTERY_THRESHOLDS[lv] || 0;
  const nextThreshold = MASTERY_THRESHOLDS[lv + 1] || curThreshold;
  const pct =
    lv >= 10 || nextThreshold <= curThreshold
      ? 100
      : Math.max(0, Math.min(100, ((xp - curThreshold) / (nextThreshold - curThreshold)) * 100));

  $('mastery-label').textContent =
    lv >= 10
      ? `${f.name.toUpperCase()} · MASTERY MAX (LV 10)`
      : `${f.name.toUpperCase()} · MASTERY LV ${lv} (${fmt(xp)}/${fmt(nextThreshold)} XP)`;
  $('mastery-fill').style.width = `${pct.toFixed(1)}%`;

  const swatchHost = $('paint-swatches');
  swatchHost.innerHTML = '';
  const activePaint = progress.paints[f.id] || 0;
  for (const p of PAINTS) {
    const allowed = p.id < unlockedCount;
    const cols = frameColors(f.id, p.id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'paint-swatch';
    btn.dataset.paintId = String(p.id);
    btn.disabled = !allowed;
    btn.setAttribute('aria-pressed', String(activePaint === p.id));
    btn.style.setProperty('--swatch-color', cols.color);
    btn.title = allowed ? `Paint: ${p.name}` : `${p.name} — Unlocks at ${f.name} Mastery Lv ${p.level}`;
    btn.setAttribute('aria-label', btn.title);
    if (!allowed) btn.textContent = `${p.level}`;
    btn.addEventListener('click', () => {
      if (!allowed) return;
      sound.unlockFromGesture();
      progress.paints[f.id] = p.id;
      sound.playSfx('prism', 1 + p.id * 0.06);
      buildFrameCards();
      updateTitleScreenUI();
      void persist({ includeCheckpoint: false });
    });
    swatchHost.append(btn);
  }
}

function updateHeatAndDailyUI() {
  const today = todayIndex();
  const dc = dailyConfig(today);
  const df = FRAME_BY_ID[dc.frame] || EXO_FRAMES[0];
  const m1 = HEAT_MODS[dc.mods[0] - 1];
  const m2 = HEAT_MODS[dc.mods[1] - 1];
  const startAug = AUGMENTS[dc.startAugment];
  const streak = progress.daily.lastDay >= today - 1 ? progress.daily.streak : 0;

  $('daily-mode-sub').textContent = `${df.name}${streak > 0 ? ` · 🔥${streak}d` : ' · 12 Waves'}`;

  const heatBar = $('heat-bar');
  const heatControls = $('heat-controls');

  if (progress.mode === 'daily') {
    heatBar.hidden = false;
    heatControls.hidden = true;
    const todayBest = progress.daily.lastDay === today ? progress.daily.todayScore : 0;
    $('heat-title').textContent = `◈ DAILY RIFT #${today}${streak > 0 ? ` · 🔥 ${streak}-DAY STREAK` : ''}`;
    $('heat-desc').textContent = `Chassis: ${df.name} · Start: ${startAug.name} · Modifiers: ${m1.name} + ${m2.name}${todayBest > 0 ? ` · Today's Best: ${fmt(todayBest)}` : ''}`;
    return;
  }

  if (progress.mode === 'blitz') {
    heatBar.hidden = true;
    return;
  }

  heatBar.hidden = false;
  const unlocked = progress.heat.unlocked;
  const sel = progress.heat.selected;
  if (unlocked <= 0) {
    heatControls.hidden = true;
    $('heat-title').textContent = '🔥 RIFT HEAT LOCKED';
    $('heat-desc').textContent = 'Conquer the 20-Wave Campaign to unlock Rift Heat 1–10 (+15% Score & +8% Shards per level).';
  } else {
    heatControls.hidden = false;
    $('heat-val').textContent = String(sel);
    $('btn-heat-down').disabled = sel <= 0;
    $('btn-heat-up').disabled = sel >= unlocked;
    $('heat-title').textContent = `🔥 RIFT HEAT ${sel} / ${unlocked}`;
    if (sel === 0) {
      $('heat-desc').textContent = `Standard threat baseline. Raise Heat up to ${unlocked} for +${unlocked * 15}% Score & +${unlocked * 8}% Shards.`;
    } else {
      const latest = HEAT_MODS[sel - 1];
      $('heat-desc').textContent = `+${sel * 15}% Score · +${sel * 8}% Shards · Active (1–${sel}): ${latest.name} — ${latest.desc}`;
    }
  }
}

function updateTitleScreenUI() {
  const rec = recordsFromState(progress);
  $('ts-score').textContent = fmt(rec.score);
  $('ts-wave').textContent = fmt(rec.wave);
  $('ts-bosses').textContent = fmt(rec.bosses);
  $('ts-shards').textContent = `⬡ ${fmt(progress.shards)}`;

  const cardCount = document.querySelectorAll('.frame-card').length;
  const unlockedDomCount = document.querySelectorAll('.frame-card:not(.locked)').length;
  const actualUnlockedCount = EXO_FRAMES.filter(f => isFrameUnlocked(f.index)).length;
  if (cardCount !== EXO_FRAMES.length || unlockedDomCount !== actualUnlockedCount) {
    buildFrameCards();
  }

  document.querySelectorAll('.frame-card').forEach(card => {
    const id = card.dataset.frameId;
    card.setAttribute('aria-checked', String(id === progress.frame));
    const cols = frameColors(id, progress.paints[id] || 0);
    card.style.setProperty('--frame-accent', cols.color);
    const uBtn = card.querySelector('.btn-unlock-frame');
    if (uBtn) {
      const info = FRAME_UNLOCKS.find(u => u.frame === id);
      uBtn.disabled = !info || progress.shards < info.price;
    }
  });

  document.querySelectorAll('input[name="rift-mode"]').forEach(el => {
    el.checked = el.value === progress.mode;
  });

  updateCustomizationBar();
  updateHeatAndDailyUI();

  const h = progress.history;
  const vessel = VESSELS[h.vessel];
  $('btn-station').textContent = '✦ Station (O)' + (h.signals ? ' · '+h.signals+'/3' : '');
  $('btn-station').title = 'Shipyard, weekly expeditions, prestige, signals and archive';
  const resumable = Boolean(progress.run);
  $('btn-play').textContent = resumable
    ? `RESUME WAVE ${progress.run.wave} (${progress.run.mode.toUpperCase()})`
    : progress.mode === 'daily'
      ? 'DEPLOY DAILY RIFT'
      : vessel ? 'DEPLOY '+vessel[0].toUpperCase() : 'DEPLOY INTO RIFT';
  $('btn-new-run').hidden = !resumable;
  if (resumable && vessel) $('btn-new-run').textContent='Fresh · '+vessel[0];
  else $('btn-new-run').textContent='Fresh Run';
}

function previewFrameForHangar() {
  if (progress.mode === 'daily') return dailyConfig(todayIndex()).frame;
  return progress.frame;
}

function openStation(tab = 0, focusKey = '') {
  if (playing || identityLoading || resetting) return;
  sound.unlockFromGesture();
  const view = stationView(progress, tab, {
    refresh: openStation, resolve: openEnding,
    select: index => {
      progress.frame = FRAMES[index];
      if (progress.mode === 'daily') progress.mode = 'campaign';
      analytics.track('chrono_action', {mode: progress.mode, action:'frame_select', choice:index, wave:0});
    },
    save: () => {
      const key = document.activeElement.dataset.upgrade;
      const focus = key !== undefined ? '[data-upgrade="'+key+'"]' : '';
      sound.playSfx('evolve');
      updateTitleScreenUI();
      updateHud();
      void persist({includeCheckpoint:false});
      openStation(tab, focus);
    },
    launch: mission => {
      closeModal();
      startNewRun(mission);
    },
  });
  openModal('Orbital station', view, [{ label: 'Back to hangar', onClick: closeModal }]);
  $('modal-body').scrollTop = 0;
  const btn = focusKey && view.querySelector(focusKey);
  (btn && !btn.disabled ? btn : view.querySelector('[data-station-tab="'+tab+'"]')).focus();
}

function startNewRun(mission = 0) {
  sound.unlockFromGesture();
  clearInputs();
  hideBetweenWaveOverlays();

  checkpointScores(true);
  if (runLifecycleOpen) {
    analytics.end('quit', Math.floor(world?.score ?? progress.run?.score ?? 0));
    runLifecycleOpen = false;
  }

  const day = todayIndex();
  if (mission) progress.mode = 'campaign';
  const launchFrame = mission === 1 ? 'valkyrie' : progress.mode === 'daily' ? dailyConfig(day).frame : progress.frame;
  const paint = progress.paints[launchFrame] || 0;
  const heat = progress.mode === 'campaign' || progress.mode === 'endless' ? progress.heat.selected : 0;

  progress.stats.runsPlayed++;
  configureFlight(progress.history, mission, progress.mode, Math.floor(Date.now()/86400000), progress.stats.runsPlayed);
  world = createWorld({
    mode: progress.mode,
    frame: launchFrame,
    foundry: progress.foundry,
    history: progress.history,
    heat: mission ? 0 : heat,
    paint,
    day,
  });
  progress.run = serializeRunCheckpoint(world);

  world.startUnlocks = progress.unlocks;
  playing = true;
  runLifecycleOpen = true;
  analytics.start(world.mode);
  if (progress.history.mutation) showToast('Mutation · '+MUTATIONS[progress.history.mutation]);

  $('title-screen').hidden = true;
  $('combat-dock').hidden = false;
  syncAutoFireButton();
  updateHud();
  updateAudioState();
  void persist();
  canvas.focus();
}

function resumeSavedRun() {
  if (!progress.run) {
    startNewRun();
    return;
  }
  sound.unlockFromGesture();
  clearInputs();
  hideBetweenWaveOverlays();

  const cpFrame = progress.run.frame;
  world = createWorld({
    mode: progress.run.mode,
    frame: cpFrame,
    foundry: progress.foundry,
    history: progress.history,
    checkpoint: progress.run,
    paint: progress.paints[cpFrame] || 0,
  });
  progress.mode = world.mode;
  if (isFrameUnlocked(FRAMES.indexOf(world.frame))) {
    if (progress.frame !== world.frame) progress.history.vessel = 0;
    progress.frame = world.frame;
  }

  world.startUnlocks = progress.unlocks;
  playing = true;
  runLifecycleOpen = true; // Resume without emitting another start.

  $('title-screen').hidden = true;
  $('combat-dock').hidden = false;
  syncAutoFireButton();
  if (world.phase === 'augment') openAugmentDraftOverlay();
  else if (world.phase === 'route') openRouteOverlay();
  else if (world.phase === 'shop') openShopOverlay();
  updateHud();
  updateAudioState();
  if (world.phase === 'combat') canvas.focus();
}

function syncAutoFireButton() {
  const btn = $('btn-autofire-toggle');
  const enabled = autoFireEnabled();
  btn.setAttribute('aria-pressed', String(enabled));
  btn.textContent = enabled ? 'AUTO-FIRE ON' : 'AUTO-FIRE OFF';
  $('fire-hint').textContent = enabled ? 'Auto-fire ON' : 'Auto-fire OFF · Hold J';
}
touchScreen.addEventListener('change', syncAutoFireButton);

function encounterChoice(choice) {
  if (!active() || !chooseEncounter(world,choice)) return;
  sound.unlockFromGesture();
  updateHud();
  canvas.focus();
}

function updateEncounter() {
  const bar = $('encounter');
  if (!playing || world?.phase !== 'combat') { bar.hidden=true; return; }
  const war = world.war, h = world.history;
  const ghost = world.ghosts.length && !world.ghostAction && world.ghostTime >= 1;
  bar.hidden = !war && !ghost;
  if (bar.hidden) return;
  const alert = war?.meltdown && !war.departed;
  const labels = ghost ? ['Rescue','Break'] : h.pact || war.meltdown ? [] : ['Join gold','Join violet','Fight both','Steal tech'];
  const status = war ? (['Fleet war','Gold ally','Violet ally','Both hostile','Reactor stolen'][h.pact]+' · '+war.strength.join(' / ')) : '';
  bar.querySelector('strong').textContent = ghost ? 'YOUR TIMELINE HAS FOUND YOU' :
    alert ? 'MOON COLLAPSE · REACH EXIT · '+Math.ceil(15-war.t)+'s' : status;
  const row=bar.querySelector('div');
  if (row.childElementCount === labels.length) {
    // A destroyed capital can no longer receive the pilot's allegiance.
    if (labels.length === 4) {
      row.children[0].disabled = !world.enemies.some(e => e.type === 'colossus' && e.side === -1 && e.hp > 0);
      row.children[1].disabled = !world.enemies.some(e => e.type === 'colossus' && e.side === 1 && e.hp > 0);
    }
    return;
  }
  row.replaceChildren();
  labels.forEach((label,i)=>{
    const btn=document.createElement('button');
    btn.innerHTML='<b>'+(i+1)+'</b> '+label;
    btn.onclick=()=>encounterChoice(i+1);
    row.append(btn);
  });
}

function updateHud() {
  updateEncounter();
  const p = world?.player;
  const f = FRAME_BY_ID[world?.frame || previewFrameForHangar()] || EXO_FRAMES[0];

  const hull = p ? Math.ceil(p.hull) : f.baseHull + progress.foundry.hull * 20;
  const maxHull = p ? p.maxHull : hull;
  const shield = p ? Math.floor(p.shield) : f.baseShield + progress.foundry.shield * 16;
  const maxShield = p ? p.maxShield : shield;
  const flux = p ? Math.floor(p.flux) : Math.round(f.baseFlux * (1 + progress.foundry.chrono * 0.15));
  const maxFlux = p ? p.maxFlux : flux;

  $('bar-hull').style.width = `${Math.max(0, Math.min(100, (hull / Math.max(1, maxHull)) * 100))}%`;
  $('val-hull').textContent = String(hull);
  $('bar-shield').style.width = `${Math.max(0, Math.min(100, (shield / Math.max(1, maxShield)) * 100))}%`;
  $('val-shield').textContent = String(shield);
  $('bar-flux').style.width = `${Math.max(0, Math.min(100, (flux / Math.max(1, maxFlux)) * 100))}%`;
  $('val-flux').textContent = String(flux);

  if (world) {
    const sec = SECTORS[world.sector - 1] || SECTORS[0];
    const heatTag = world.heat > 0 ? ` · 🔥H${world.heat}` : '';
    const anomTag = world.anomaly >= 0 ? ` · ◈ ${ANOMALIES[world.anomaly]?.name.toUpperCase()}` : '';
    if (world.history.mission) {
      $('hud-sector').textContent=MISSIONS[world.history.mission].toUpperCase()+' · W'+world.wave;
    } else if (world.mode === 'blitz') {
      const rem = Math.ceil(world.timeLeftMs / 1000);
      const mm = Math.floor(rem / 60);
      const ss = String(rem % 60).padStart(2, '0');
      $('hud-sector').textContent = `BLITZ · ${mm}:${ss} · W${world.wave}`;
    } else if (world.mode === 'daily') {
      $('hud-sector').textContent = `DAILY · S0${world.sector} · W${world.wave}/12${anomTag}`;
    } else {
      const name = world.system === 2 ? 'LOST SECTOR' : world.system === 1 ? 'ASTEROID BELT' : sec.name.toUpperCase();
      $('hud-sector').textContent = `S0${world.sector} ${name} · W${world.wave}${heatTag}${anomTag}`;
    }
    $('hud-score').textContent = fmt(world.score);

    const tierInfo = OVERCLOCK_TIERS[world.tier || 0] || OVERCLOCK_TIERS[0];
    const comboEl = $('hud-combo');
    comboEl.textContent = `×${world.combo} ${tierInfo.name}`;
    comboEl.style.color = tierInfo.color;
    comboEl.style.borderColor = `${tierInfo.color}88`;

    $('hud-shards').textContent = `⬡ ${fmt(progress.shards + Math.floor(world.shardsEarned))}`;

    $('btn-touch-chrono').classList.toggle('active', world.chronoActive);
    const skillReady = p.skillCd <= 0;
    $('hud-skill-state').textContent = skillReady ? 'SKILL READY' : `SKILL ${p.skillCd.toFixed(1)}s`;
    $('lbl-touch-skill').textContent = skillReady ? 'SKILL' : `${p.skillCd.toFixed(1)}s`;

    const anomaly = world.cosmos;
    const banner = $('boss-banner');
    banner.classList.toggle('cosmic', !!anomaly);
    if (anomaly && world.phase === 'combat') {
      const remaining = Math.max(0, anomaly.duration - anomaly.t);
      const toBurst = !anomaly.saved && (anomaly.kind === 'nova' || anomaly.kind === 'planet') && !anomaly.burst;
      banner.hidden = false;
      banner.style.setProperty('--event-color', anomaly.color);
      $('boss-name').textContent = anomaly.name.toUpperCase();
      $('boss-phase').textContent = anomaly.hunter ? 'FLEE · ' + Math.ceil(remaining) + 's'
        : toBurst ? 'BURST · ' + Math.ceil(3.4 - anomaly.t) + 's' : 'RIFT';
      $('boss-fill').style.width = (toBurst ? (3.4 - anomaly.t) / 3.4 : remaining / anomaly.duration) * 100 + '%';
      $('boss-status').hidden = false;
      const fleetHints = [
        'Pick a side or fight both fleets',
        'Gold allied · destroy the violet flagship',
        'Violet allied · destroy the gold flagship',
        'Both fleets hostile · dodge the laser lanes',
        'Reactor stolen · overdrive active',
      ];
      $('boss-status').textContent = anomaly.kind === 'duel' ? fleetHints[world.history.pact] : anomaly.hint;
    } else if (world.boss && world.boss.hp > 0) {
      $('boss-banner').hidden = false;
      $('boss-name').textContent = `${world.boss.name} — ${world.boss.title}`;
      $('boss-phase').textContent = `PHASE ${world.boss.phase}`;
      $('boss-fill').style.width = `${Math.max(0, Math.min(100, (world.boss.hp / world.boss.maxHp) * 100))}%`;
      const statusText = world.boss.mech?.status || (world.waveTime < 4 ? sec.bossHint : '');
      const statusEl = $('boss-status');
      statusEl.textContent = statusText;
      statusEl.hidden = !statusText;
    } else {
      $('boss-banner').hidden = true;
    }
  } else {
    $('hud-sector').textContent = 'HANGAR STANDBY';
    $('hud-score').textContent = fmt(recordsFromState(progress).score);
    const comboEl = $('hud-combo');
    comboEl.textContent = '×1 OVERCLOCK';
    comboEl.style.color = '';
    comboEl.style.borderColor = '';
    $('hud-shards').textContent = `⬡ ${fmt(progress.shards)}`;
    $('hud-skill-state').textContent = f.skillName.toUpperCase();
    $('boss-banner').hidden = true;
  }
}

// =========================================================================
// AUGMENT DRAFT (RARITY, SET BONUSES, EVOLUTIONS, REROLL/BANISH), ROUTES & BAZAAR
// =========================================================================

function evolutionHintFor(augmentId) {
  if (augmentId >= 24 || !world) return '';
  const evo = EVOLUTIONS.find(e => e.recipe.includes(augmentId));
  if (!evo || world.augments.includes(evo.id)) return '';
  const partnerId = evo.recipe.find(id => id !== augmentId);
  const partner = AUGMENTS[partnerId];
  if (!partner) return '';
  if (world.augments.includes(partnerId)) {
    return `✦ Owned ${partner.name} — unlocks ${evo.name} Evolution!`;
  }
  return `◇ Pairs with ${partner.name} → ${evo.name}`;
}

function renderAugmentDraftCards() {
  if (!world || world.phase !== 'augment') return;
  const tierLabels = ['STANDARD MATRIX DRAFT', '☠ ELITE REWARD · RARE+ DRAFT', '◈ ANOMALY REWARD · EPIC+ DRAFT'];
  $('augment-wave-tag').textContent = `WAVE ${world.wave} CLEARED · ${tierLabels[world.draftTier || 0]}`;

  const counts = tagCounts(world.augments);
  const synBar = $('augment-synergy-bar');
  synBar.innerHTML = '';
  for (const s of Object.values(SET_BONUSES)) {
    const c = counts[s.tag] || 0;
    const pill = document.createElement('span');
    pill.className = `set-pill ${c >= s.need ? 'active' : ''}`;
    pill.style.setProperty('--set-color', s.color);
    pill.title = `${s.name} (${s.need} ${s.tag}): ${s.desc}`;
    pill.textContent = `${c >= s.need ? '✦ ' : ''}${s.tag} ${Math.min(s.need, c)}/${s.need}`;
    synBar.append(pill);
  }

  const grid = $('augment-cards');
  grid.innerHTML = '';

  world.choices.forEach((augId, idx) => {
    const aug = AUGMENTS[augId];
    if (!aug) return;
    const rar = RARITIES[aug.rarity] || RARITIES.common;
    const hint = powerHint(world,aug.id) || evolutionHintFor(aug.id);

    const card = document.createElement('div');
    card.className = `augment-card ${aug.rarity === 'evolved' ? 'evolved-card' : ''}`;
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.dataset.augmentId = String(aug.id);
    card.style.setProperty('--aug-color', aug.color);
    card.style.setProperty('--rar-color', rar.color);

    const recipeText =
      aug.rarity === 'evolved' && aug.recipe
        ? `<div class="aug-hint">✦ Evolution of ${AUGMENTS[aug.recipe[0]].name} + ${AUGMENTS[aug.recipe[1]].name}</div>`
        : hint
          ? `<div class="aug-hint">${hint}</div>`
          : '';

    card.innerHTML = `
      <div class="aug-head">
        <div class="aug-badges">
          <span class="aug-rarity">${rar.label}</span>
          <span class="aug-tag">${aug.tag}</span>
        </div>
        <span class="aug-key">[${idx + 1}]</span>
      </div>
      <strong>${aug.name}</strong>
      <p>${aug.desc}</p>
      ${recipeText}
    `;

    if (world.banishes > 0 && aug.id < 24 && world.choices.length > 1) {
      const foot = document.createElement('div');
      foot.className = 'aug-card-foot';
      const spacer = document.createElement('span');
      const banBtn = document.createElement('button');
      banBtn.type = 'button';
      banBtn.className = 'btn-banish-card';
      banBtn.dataset.banishId = String(aug.id);
      banBtn.textContent = '✕ Banish';
      banBtn.title = 'Permanently exile this augment for the rest of this run and draw a replacement';
      banBtn.addEventListener('click', e => {
        e.stopPropagation();
        sound.unlockFromGesture();
        if (banishChoice(world, aug.id)) {
          sound.playSfx('streak_lost', 1.25);
          renderAugmentDraftCards();
          grid.children[idx]?.focus();
          void persist();
        } else {
          showToast('No replacement available at this rarity. Banish token kept.');
        }
      });
      foot.append(spacer, banBtn);
      card.append(foot);
    }

    card.addEventListener('click', () => selectAugmentChoice(aug.id));
    card.addEventListener('keydown', e => {
      if (!e.repeat && (e.key === 'Enter' || e.key === ' ')) {
        if (e.target instanceof HTMLElement && e.target.classList.contains('btn-banish-card')) return;
        e.preventDefault();
        selectAugmentChoice(aug.id);
      }
    });
    grid.append(card);
  });

  const rerollBtn = $('btn-reroll-draft');
  rerollBtn.disabled = world.rerolls <= 0;
  rerollBtn.textContent = `⟳ Reroll [R] · ${world.rerolls}`;
  $('draft-banish-info').textContent = `✕ ${world.banishes} Banish token${world.banishes === 1 ? '' : 's'} left`;
}

function openAugmentDraftOverlay() {
  if (!world || world.phase !== 'augment') return;
  clearInputs();
  $('route-overlay').hidden = true;
  $('shop-overlay').hidden = true;
  renderAugmentDraftCards();
  $('augment-overlay').hidden = false;
  updateAudioState();
  $('augment-cards').querySelector('.augment-card')?.focus();
}

function selectAugmentChoice(augmentId) {
  if (!world || world.phase !== 'augment') return;
  sound.unlockFromGesture();
  if (chooseAugmentAndAdvance(world, augmentId)) {
    $('augment-overlay').hidden = true;
    analytics.track('chrono_action', {
      mode: world.mode,
      action: 'augment_pick',
      choice: augmentId,
      wave: 0,
    });
    drainWorldEvents();
    updateHud();
    updateAudioState();
    void persist();
    if (world.phase === 'combat') canvas.focus();
  }
}

function openRouteOverlay() {
  if (!world || world.phase !== 'route') return;
  clearInputs();
  $('augment-overlay').hidden = true;
  $('shop-overlay').hidden = true;
  $('route-wave-tag').textContent = `SECTOR 0${sectorPreviewForNextWave()} · WAVE ${world.wave + 1} TRAJECTORY`;

  const grid = $('route-cards');
  grid.innerHTML = '';

  world.routes.forEach((code, idx) => {
    const desc = describeRoute(code);
    const col = desc.anomaly ? desc.anomaly.color : desc.info.color;
    const title = desc.anomaly ? `${desc.info.icon} ${desc.anomaly.name}` : `${desc.info.icon} ${desc.info.name}`;
    const body = desc.anomaly ? desc.anomaly.desc : desc.info.desc;

    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'augment-card route-card';
    card.dataset.routeIndex = String(idx);
    card.style.setProperty('--aug-color', col);
    card.style.setProperty('--rar-color', col);
    card.innerHTML = `
      <div class="aug-head">
        <span class="aug-tag">${desc.info.name.toUpperCase()}</span>
        <span class="aug-key">[${idx + 1}]</span>
      </div>
      <strong>${title}</strong>
      <p>${body}</p>
      <div class="route-reward">✦ ${desc.info.reward}</div>
    `;
    card.addEventListener('click', () => selectRouteChoice(idx));
    grid.append(card);
  });

  $('route-overlay').hidden = false;
  updateAudioState();
  grid.querySelector('button')?.focus();
}

function sectorPreviewForNextWave() {
  if (!world) return 1;
  return sectorForWave(world.wave + 1, world.mode, world.day);
}

function selectRouteChoice(index) {
  if (!world || world.phase !== 'route') return;
  sound.unlockFromGesture();
  const code = world.routes[index];
  const pickedNode = code !== undefined ? describeRoute(code).node : 0;
  const nextWave = world.wave + 1;
  if (chooseRoute(world, index)) {
    $('route-overlay').hidden = true;
    analytics.track('chrono_action', {
      mode: world.mode,
      action: 'route_pick',
      choice: pickedNode,
      wave: Math.min(MAX_WAVE, nextWave),
    });
    drainWorldEvents();
    updateHud();
    updateAudioState();
    void persist();
    if (world.phase === 'combat') canvas.focus();
  }
}

function renderShopOffers() {
  if (!world || world.phase !== 'shop') return;
  const spendable = progress.shards + Math.floor(world.shardsEarned);
  $('shop-shard-balance').textContent = `⬡ ${fmt(spendable)}`;

  const grid = $('shop-offers');
  grid.innerHTML = '';

  world.shop.forEach((offer, idx) => {
    const item = document.createElement('div');
    item.className = 'shop-item';

    let title = '';
    let desc = '';
    let badge = '';
    if (offer.kind === 'augment') {
      const aug = AUGMENTS[offer.id];
      const rar = RARITIES[aug.rarity] || RARITIES.common;
      badge = `<div class="aug-badges"><span class="aug-rarity" style="--rar-color:${rar.color}">${rar.label}</span><span class="aug-tag" style="--aug-color:${aug.color}">${aug.tag}</span></div>`;
      title = aug.name;
      const hint = evolutionHintFor(aug.id);
      desc = `${aug.desc}${hint ? ` (${hint})` : ''}`;
    } else if (offer.kind === 'repair') {
      badge = '<span class="aug-tag" style="--aug-color:#5eff9c">MAINTENANCE</span>';
      title = '✚ Nanoweave Hull Repair';
      desc = 'Immediately restores 50% of Maximum Hull integrity.';
    } else if (offer.kind === 'reroll') {
      badge = '<span class="aug-tag" style="--aug-color:#38f8ff">TACTICAL TOKEN</span>';
      title = '⟳ Draft Reroll Token';
      desc = `Adds +1 Reroll token (currently ${world.rerolls}).`;
    } else {
      badge = '<span class="aug-tag" style="--aug-color:#ff4d8d">TACTICAL TOKEN</span>';
      title = '✕ Matrix Banish Token';
      desc = `Adds +1 Banish token (currently ${world.banishes}).`;
    }

    item.innerHTML = `
      ${badge}
      <strong>${title}</strong>
      <p>${desc}</p>
    `;

    const useful = canUseShopOffer(world, offer);
    const buyBtn = document.createElement('button');
    buyBtn.type = 'button';
    buyBtn.className = 'btn-buy-upgrade';
    buyBtn.dataset.shopIndex = String(idx);
    buyBtn.disabled = !useful || spendable < offer.price;
    buyBtn.textContent = offer.sold ? 'PURCHASED' : !useful ? 'FULL' : `[${idx + 1}] Buy · ⬡ ${fmt(offer.price)}`;
    buyBtn.addEventListener('click', () => {
      sound.unlockFromGesture();
      const wallet = progress.shards + Math.floor(world.shardsEarned);
      if (wallet < offer.price || !applyShopPurchase(world, idx)) return;
      const fromRun = Math.min(Math.floor(world.shardsEarned), offer.price);
      world.shardsEarned -= fromRun;
      progress.shards -= offer.price - fromRun;
      drainWorldEvents();
      renderShopOffers();
      $('btn-leave-shop').focus();
      updateHud();
      void persist();
    });

    item.append(buyBtn);
    grid.append(item);
  });
}

function openShopOverlay() {
  if (!world || world.phase !== 'shop') return;
  clearInputs();
  $('augment-overlay').hidden = true;
  $('route-overlay').hidden = true;
  renderShopOffers();
  $('shop-overlay').hidden = false;
  updateAudioState();
  $('btn-leave-shop')?.focus();
}

function finishShopAndLaunch() {
  if (!world || world.phase !== 'shop') return;
  sound.unlockFromGesture();
  if (leaveShop(world)) {
    $('shop-overlay').hidden = true;
    drainWorldEvents();
    updateHud();
    updateAudioState();
    void persist();
    canvas.focus();
  }
}

function drainWorldEvents() {
  if (!world || world.pendingEvents.length === 0) return;
  const events = world.pendingEvents.splice(0);
  let waveCleared = false;
  for (const ev of events) {
    if (ev.type === 'discovery') {
      showToast(ev.text);
    } else if (ev.type === 'sfx') {
      sound.playSfx(ev.kind, ev.pitch || 1);
    } else if (ev.type === 'wave_clear') {
      const fIdx = FRAMES.indexOf(world.frame);
      if (fIdx >= 0) playedFramesMask |= 1 << fIdx;
      if (playedFramesMask === 0b1111) progress.codex |= 1 << 13;

      progress.stats.highestWave = Math.min(MAX_WAVE, Math.max(progress.stats.highestWave, ev.wave));
      analytics.track('chrono_action', {
        mode: world.mode,
        action: 'wave_clear',
        choice: 0,
        wave: Math.min(9999, ev.wave),
      });
      waveCleared = true;
    } else if (ev.type === 'boss_defeat') {
      const reward = FRAME_UNLOCKS.find(f => f.codexBit === ev.sector);
      if (reward && !isFrameUnlocked(FRAMES.indexOf(reward.frame))) {
        showToast(`${FRAME_BY_ID[reward.frame].name} unlocked in the Hangar!`);
      }
      progress.stats.bossesDefeated = Math.min(MAX_BOSSES, progress.stats.bossesDefeated + 1);
      analytics.track('chrono_action', {
        mode: world.mode,
        action: 'boss_defeat',
        choice: 0,
        wave: Math.min(9999, ev.wave),
      });
      harvestWorldProgress({ includeCheckpoint: true });
      checkpointScores(true);
    } else if (ev.type === 'sector_clear') {
      progress.stats.sectorsCleared++;
      analytics.track('chrono_action', {
        mode: world.mode,
        action: 'sector_clear',
        choice: ev.sector,
        wave: 0,
      });
    } else if (ev.type === 'augment_ready') {
      openAugmentDraftOverlay();
    } else if (ev.type === 'route_ready') {
      openRouteOverlay();
    } else if (ev.type === 'shop_ready') {
      openShopOverlay();
    } else if (ev.type === 'run_victory' || ev.type === 'run_defeat') {
      onRunFinished(ev.type === 'run_victory');
      return;
    }
  }
  // A sector clear follows its wave clear in the same batch. Save both together.
  if (waveCleared) {
    void persist();
    checkpointScores(true);
  }
}

function onRunFinished(isVictory) {
  clearInputs();
  hideBetweenWaveOverlays();

  const unlocksBefore = world.startUnlocks;
  const prevLv = masteryLevel(progress.mastery[world.frame] || 0);
  const prevHeatUnlocked = progress.heat.unlocked;
  const harvestedThisWave = Math.floor(world?.shardsEarned || 0);

  finishFlight(world,isVictory);
  if (isVictory && world?.mode === 'campaign' && !world.history.mission) {
    progress.stats.campaignsWon++;
    progress.heat.unlocked = Math.min(MAX_HEAT, Math.max(progress.heat.unlocked, world.heat + 1));
    progress.heat.best = Math.min(progress.heat.unlocked, Math.max(progress.heat.best, world.heat));
    progress.records.heat = Math.max(progress.records.heat, progress.heat.best);
  }

  const xpGain = masteryXpForRun({
    score: Math.floor(world?.score || 0),
    wavesCleared: isVictory && world.mode !== 'blitz' ? world.wave : Math.max(0, (world?.wave || 1) - 1),
    bosses: world?.bossesDefeated || 0,
    heat: world?.heat || 0,
    victory: isVictory,
  });
  if (world?.frame && FRAMES.includes(world.frame)) {
    progress.mastery[world.frame] = Math.min(MAX_MASTERY_XP, (progress.mastery[world.frame] || 0) + xpGain);
  }

  if (world?.mode === 'daily') {
    const day = world.day || todayIndex();
    const sc = Math.min(MAX_SCORE, Math.floor(world.score));
    progress.stats.bestDailyScore = Math.max(progress.stats.bestDailyScore, sc);
    progress.daily.runs = Math.min(MAX_RUNS, progress.daily.runs + 1);
    if (progress.daily.lastDay === day) {
      progress.daily.todayScore = Math.max(progress.daily.todayScore, sc);
    } else {
      progress.daily.streak = progress.daily.lastDay === day - 1 ? progress.daily.streak + 1 : 1;
      progress.daily.lastDay = day;
      progress.daily.todayScore = sc;
    }
    progress.daily.bestStreak = Math.max(progress.daily.bestStreak, progress.daily.streak);
    if (progress.daily.bestStreak >= 7) progress.codex |= 1 << 18;
  }

  harvestWorldProgress({ includeCheckpoint: false });
  progress.run = null;
  progress = normalizeState(progress);
  world.history = progress.history;

  const newLv = masteryLevel(progress.mastery[world.frame] || 0);
  const newlyUnlockedFrames = EXO_FRAMES.filter(
    f => (unlocksBefore & (1 << f.index)) === 0 && (progress.unlocks & (1 << f.index)) !== 0
  ).map(f => f.name);

  checkpointScores(true);
  void persist({ includeCheckpoint: false });

  const outcome = isVictory
    ? world?.mode === 'campaign'
      ? 'won'
      : 'completed'
    : 'lost';
  analytics.end(outcome, Math.floor(world?.score || 0));
  runLifecycleOpen = false;

  updateHud();
  updateAudioState();
  if (isVictory && world.history.mission === 3) {
    openEnding();
    return;
  }
  openResultsModal(isVictory, {
    recentShards: harvestedThisWave,
    xpGain,
    prevLv,
    newLv,
    newlyUnlockedFrames,
    heatUnlockedNow: progress.heat.unlocked > prevHeatUnlocked ? progress.heat.unlocked : 0,
  });
}

// =========================================================================
// BOUNDED HOLOGRAPHIC MODALS (FOUNDRY, PAUSE/SETTINGS, CODEX, HELP, RESULTS)
// =========================================================================

function openModal(title, bodyEl, buttons = []) {
  clearInputs();
  if (!$('modal').open) lastFocus = document.activeElement;
  $('modal-title').textContent = title;
  const body = $('modal-body');
  body.innerHTML = '';
  body.append(bodyEl);

  const footer = $('modal-footer');
  footer.innerHTML = '';
  for (const cfg of buttons) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = cfg.primary ? 'btn-launch' : 'btn-secondary';
    if (cfg.id) b.id = cfg.id;
    b.textContent = cfg.label;
    b.addEventListener('click', cfg.onClick);
    footer.append(b);
  }

  const dlg = $('modal');
  if (!dlg.open) dlg.showModal();
  updateAudioState();
  (footer.querySelector('.btn-launch') || footer.querySelector('button') || $('modal-close'))?.focus();
}

function closeModal() {
  const dlg = $('modal');
  if (dlg.open) dlg.close();
  clearInputs();
  updateAudioState();
  if (playing && (world.phase === 'victory' || world.phase === 'defeat')) showHangar();
  else if (active()) canvas.focus();
  else if (lastFocus && lastFocus.isConnected) lastFocus.focus();
  else canvas.focus();
}

function showHangar() {
  playing = false;
  world = null;
  hideBetweenWaveOverlays();
  $('combat-dock').hidden = true;
  $('boss-banner').hidden = true;
  $('title-screen').hidden = false;
  buildFrameCards();
  updateTitleScreenUI();
  updateHud();
  updateAudioState();
  $('btn-play').focus();
}

function openFoundryModal() {
  sound.unlockFromGesture();
  harvestWorldProgress({ includeCheckpoint: true });

  const wrap = document.createElement('div');
  const renderFoundry = () => {
    wrap.innerHTML = '';
    const banner = document.createElement('div');
    banner.className = 'foundry-banner';
    banner.innerHTML = `
      <span>Available Quantum Shards</span>
      <strong id="foundry-shard-balance">⬡ ${fmt(progress.shards)}</strong>
    `;

    const grid = document.createElement('div');
    grid.className = 'foundry-grid';

    for (const item of FOUNDRY_UPGRADES) {
      const lv = progress.foundry[item.key] || 0;
      const cost = foundryUpgradeCost(item.key, lv);
      const maxed = lv >= FOUNDRY_MAX_LEVEL;
      const canBuy = !maxed && progress.shards >= cost;

      const card = document.createElement('div');
      card.className = 'foundry-item';

      let pips = '';
      for (let i = 0; i < FOUNDRY_MAX_LEVEL; i++) {
        pips += `<span class="pip ${i < lv ? 'filled' : ''}"></span>`;
      }

      card.innerHTML = `
        <div class="foundry-top">
          <strong>${item.icon} ${item.name}</strong>
          <div class="level-pips" aria-label="Level ${lv} of ${FOUNDRY_MAX_LEVEL}">${pips}</div>
        </div>
        <span class="foundry-unit">${item.unit}</span>
        <p class="foundry-desc">${item.desc}</p>
      `;

      const buyBtn = document.createElement('button');
      buyBtn.type = 'button';
      buyBtn.className = 'btn-buy-upgrade';
      buyBtn.dataset.foundryKey = item.key;
      buyBtn.disabled = !canBuy;
      buyBtn.textContent = maxed ? 'MAX LEVEL' : `Upgrade · ⬡ ${fmt(cost)}`;
      buyBtn.addEventListener('click', () => {
        const curLv = progress.foundry[item.key] || 0;
        const curCost = foundryUpgradeCost(item.key, curLv);
        if (curLv >= FOUNDRY_MAX_LEVEL || progress.shards < curCost) return;
        progress.shards -= curCost;
        progress.foundry[item.key] = curLv + 1;
        if (progress.foundry[item.key] >= 3) {
          progress.codex |= 1 << 12;
        }
        if (world && world.history.mission !== 1) {
          world.foundry = { ...progress.foundry };
          refreshPlayerStats(world);
        }
        sound.playSfx('augment');
        analytics.track('chrono_action', {
          mode: world?.mode || progress.mode,
          action: 'foundry_upgrade',
          choice: item.index,
          wave: 0,
        });
        updateTitleScreenUI();
        updateHud();
        void persist();
        renderFoundry();
        const next = wrap.querySelector(`[data-foundry-key="${item.key}"]`);
        (next.disabled ? $('btn-foundry-done') : next).focus();
      });

      card.append(buyBtn);
      grid.append(card);
    }

    wrap.append(banner, grid);
  };

  renderFoundry();
  openModal('Cyber Foundry — Permanent Exo-Frame Engineering', wrap, [
    { id: 'btn-foundry-done', label: 'Done', primary: true, onClick: () => closeModal() },
  ]);
}

function openCodexModal() {
  sound.unlockFromGesture();
  const rec = recordsFromState(syncProgressSnapshot());
  const st = progress.stats;

  const wrap = document.createElement('div');
  const statsEl = document.createElement('div');
  statsEl.className = 'stats-grid';
  const rows = [
    ['Best Score', fmt(rec.score)],
    ['Highest Wave', fmt(rec.wave)],
    ['Bosses Defeated', fmt(rec.bosses)],
    ['Best Overclock', `×${fmt(rec.combo)}`],
    ['Highest Rift Heat', `🔥 ${fmt(rec.heat)}`],
    ['Daily Best Streak', `🔥 ${fmt(progress.daily.bestStreak)}d`],
    ['Evolutions Formed', fmt(st.evolutionsFormed)],
    ['Perfect Timings', fmt(st.perfectTimings)],
    ['Campaigns Won', fmt(st.campaignsWon)],
  ];
  for (const [k, v] of rows) {
    const c = document.createElement('div');
    c.className = 'stat-card';
    c.innerHTML = `<span>${k}</span><strong>${v}</strong>`;
    statsEl.append(c);
  }

  const list = document.createElement('div');
  list.className = 'codex-list';
  for (const ach of CODEX_ACHIEVEMENTS) {
    const unlocked = Boolean(progress.codex & (1 << ach.bit));
    const el = document.createElement('div');
    el.className = `codex-item ${unlocked ? 'unlocked' : ''}`;
    el.innerHTML = `
      <strong>${unlocked ? '✦' : '◇'} ${ach.name}</strong>
      <small>${ach.desc}</small>
    `;
    list.append(el);
  }

  wrap.append(statsEl, list);
  openModal('Tactical Codex & Career Telemetry', wrap, [
    { label: 'Close', primary: true, onClick: () => closeModal() },
  ]);
}

function openSettingsPauseModal() {
  sound.unlockFromGesture();
  analytics.track('feature_used', { feature: 'settings' });
  if (playing) {
    checkpointScores(true);
    void persist();
  }

  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div class="settings-group">
      <h3>Audio &amp; Synthwave Mix</h3>
      <label class="toggle-row">
        <span>Mute All Audio</span>
        <input type="checkbox" id="opt-mute" ${sound.prefs.muted ? 'checked' : ''}>
      </label>
      <label class="slider-row">
        <span>Music</span>
        <input type="range" id="opt-music" min="0" max="100" value="${Math.round(sound.prefs.music * 100)}">
        <strong id="opt-music-val">${Math.round(sound.prefs.music * 100)}%</strong>
      </label>
      <label class="slider-row">
        <span>Effects</span>
        <input type="range" id="opt-sfx" min="0" max="100" value="${Math.round(sound.prefs.sfx * 100)}">
        <strong id="opt-sfx-val">${Math.round(sound.prefs.sfx * 100)}%</strong>
      </label>
    </div>

    <div class="settings-group">
      <h3>Combat &amp; Holographic FX</h3>
      <label class="toggle-row">
        <span>${touchScreen.matches ? 'Touch auto-fire' : 'Auto-fire this session (T) · Hold J for manual fire'}</span>
        <input type="checkbox" id="opt-autofire" ${autoFireEnabled() ? 'checked' : ''}>
      </label>
      <label class="toggle-row">
        <span>Floating Combat Damage Numbers</span>
        <input type="checkbox" id="opt-dmgnums" ${progress.options.damageNumbers ? 'checked' : ''}>
      </label>
      <label class="toggle-row">
        <span>Kinetic Impact Screen Shake</span>
        <input type="checkbox" id="opt-shake" ${progress.options.screenShake ? 'checked' : ''}>
      </label>
      <label class="toggle-row">
        <span>Spacetime Warp-Grid Quality</span>
        <select id="opt-gridfx">
          <option value="2" ${progress.options.gridFx === 2 ? 'selected' : ''}>Ultra (HDR Energy Ripples)</option>
          <option value="1" ${progress.options.gridFx === 1 ? 'selected' : ''}>Standard Mesh</option>
          <option value="0" ${progress.options.gridFx === 0 ? 'selected' : ''}>Minimal (Off)</option>
        </select>
      </label>
    </div>
  `;

  wrap.querySelector('#opt-mute').addEventListener('change', e => {
    sound.setMuted(e.target.checked);
    updateAudioState();
  });
  wrap.querySelector('#opt-music').addEventListener('input', e => {
    const val = Number(e.target.value);
    wrap.querySelector('#opt-music-val').textContent = `${val}%`;
    sound.setMusicVolume(val / 100);
    updateAudioState();
  });
  wrap.querySelector('#opt-sfx').addEventListener('input', e => {
    const val = Number(e.target.value);
    wrap.querySelector('#opt-sfx-val').textContent = `${val}%`;
    sound.setSfxVolume(val / 100);
    sound.playSfx('rail');
  });
  wrap.querySelector('#opt-autofire').addEventListener('change', e => {
    setAutoFire(e.target.checked);
  });
  wrap.querySelector('#opt-dmgnums').addEventListener('change', e => {
    progress.options.damageNumbers = e.target.checked;
    void persist();
  });
  wrap.querySelector('#opt-shake').addEventListener('change', e => {
    progress.options.screenShake = e.target.checked;
    void persist();
  });
  wrap.querySelector('#opt-gridfx').addEventListener('change', e => {
    progress.options.gridFx = Number(e.target.value);
    void persist();
  });

  const actions = [
    { id: 'btn-resume', label: playing ? 'Resume Mission' : 'Close', primary: true, onClick: () => closeModal() },
  ];
  if (playing) {
    actions.push({
      id: 'btn-pause-foundry',
      label: '⬡ Foundry',
      onClick: () => openFoundryModal(),
    });
    actions.push({
      id: 'btn-return-hangar',
      label: 'Return to Hangar',
      onClick: () => {
        closeModal();
        checkpointScores(true);
        void persist({ includeCheckpoint: true });
        showHangar();
      },
    });
  }

  openModal(playing ? 'Tactical Pause & Systems' : 'System Preferences', wrap, actions);
}

function openHelpModal() {
  sound.unlockFromGesture();
  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div class="help-block">
      <h3>Flight controls</h3>
      <ul>
        <li>Press <code>Enter</code> to deploy or resume. Use <code>WASD</code> or the <code>arrow keys</code> to dodge. Your ship aims and fires at nearby threats, prioritizing boss weak points.</li>
        <li>Press <code>Space</code> or <code>E</code> for your skill. Valkyrie blinks in the direction you move, or toward the target when stationary.</li>
        <li>Hold <code>Shift</code> or <code>Q</code> to slow enemies and bullets. Release to recharge Flux. Use <code>T</code> to toggle auto-fire and hold <code>J</code> to shoot manually.</li>
        <li>On touchscreens, drag the left side to fly. Drag the right side to aim and shoot. Tap Chrono to toggle slow motion.</li>
        <li><code>Esc</code> or <code>P</code> pauses. <code>F</code> opens the Foundry, <code>M</code> mutes sound and <code>H</code> opens this manual.</li>
      </ul>
    </div>
    <div class="help-block">
      <h3>Signals from the rift</h3>
      <ul>
        <li>Open the station with <code>O</code> in the hangar. Use <code>1–5</code> for its tabs. Win one Campaign boss fight in each of three runs to locate the Origin.</li>
        <li>When a lost pilot appears, <code>1</code> rescues a wingman and <code>2</code> takes an upgrade. In a fleet war, <code>1–4</code> choose a side, battle both or steal technology.</li>
        <li>Hold <code>C</code> or Chrono to face the Watcher. The Silence blanks your instruments. Leave its ring to recover. Activate a skill inside a planet’s green ring to save it.</li>
        <li><strong>The Unwritten</strong> charges down a marked lane. <strong>The Missing Hour</strong> jumps to a marked circle. Neither can die. Flee until the clock runs out, or enter the green breach to escape with extra shield and a ready skill.</li>
        <li>Use twin wormholes to warp and boost your fire rate. Draw enemies into a black hole or the rotating jets of a neutron star.</li>
        <li>A fractured planet scatters shards. A supernova sends a burning ring through both fleets. Use your skill just as it reaches you.</li>
        <li>Keep clear of the Colossi’s marked laser lanes. They can hit each other and will turn on you when one falls.</li>
      </ul>
    </div>
    <div class="help-block">
      <h3>Combat and upgrades</h3>
      <ul>
        <li>Use a skill just before impact for Perfect Timing. Gain slow motion, 35 Flux and half your cooldown back.</li>
        <li>Pick a card with <code>1–3</code> or arrows and Enter. Press <code>R</code> to reroll. Tab to Banish and press Enter to replace a card. In the Bazaar, use the numbered keys to buy and <code>Esc</code> to leave.</li>
        <li><strong>Set Bonuses &amp; Evolutions:</strong> Stack 3 matching tags (<code>WEAPON</code>, <code>CHRONO</code>, <code>DEFENSE</code>, <code>OFFENSE</code>, <code>SKILL</code>) for Set Bonuses, or combine paired augments into 8 <strong>Evolutions</strong>.</li>
        <li><strong>Branching Routes &amp; Titans:</strong> After each draft, chart Standard, Elite, Quantum Bazaar, Repair Dock, or Rift Anomaly nodes—and exploit each Sector Titan's unique weak point!</li>
      </ul>
    </div>
  `;
  openModal('Field Manual — Chrono Rift', wrap, [
    { label: 'Ready', primary: true, onClick: () => closeModal() },
  ]);
}

function openEnding() {
  const wrap=document.createElement('div');
  wrap.className='station-grid';
  for (const [i,[name,desc]] of ENDINGS.entries()) {
    const btn=document.createElement('button');
    btn.className='end-choice';
    btn.dataset.ending=i+1;
    btn.innerHTML='<strong>'+(i+1)+' · '+name+'</strong>'+desc;
    btn.onclick=()=>{
      if (!wrap.isConnected || !progress.history.future || identityLoading) return;
      chooseEnding(progress,i);
      if (!playing) updateTitleScreenUI();
      sound.playSfx(['reverse','blink','orbital','starburst'][i]);
      void persist({includeCheckpoint:false});
      const epilogue=document.createElement('div');
      epilogue.className='results-hero';
      epilogue.innerHTML='<h3>'+name+'</h3><p>'+desc+'</p><p>Future recorded in the Station</p>';
      openModal('The Origin',epilogue,[{label:'Hangar deck',primary:true,onClick:closeModal}]);
    };
    wrap.append(btn);
  }
  openModal('The Origin · choose a future',wrap);
  wrap.firstElementChild.focus();
}

function openResultsModal(
  isVictory,
  { recentShards = 0, xpGain = 0, prevLv = 0, newLv = 0, newlyUnlockedFrames = [], heatUnlockedNow = 0 } = {}
) {
  const rec = recordsFromState(progress);
  const f = FRAME_BY_ID[world?.frame || progress.frame] || EXO_FRAMES[0];

  const milestones = [];
  if (isVictory && world.history.mission === 2) milestones.push('Alternate skill activated · Station → Missions');
  if (world.history.received) milestones.push('Signal decoded · Station → Signal');
  if (world.history.mission === 1) milestones.push('Weekly best '+fmt(world.history.weeklyBest));
  if (!isVictory && world.history.mission !== 1 && world.mode !== 'daily') milestones.push('Your lost pilot will return on the next flight.');
  if (newlyUnlockedFrames.length > 0) milestones.push(`✦ Unlocked Exo-Frame: ${newlyUnlockedFrames.join(', ')}!`);
  if (newLv > prevLv) milestones.push(`✦ ${f.name} reached Mastery Lv ${newLv}!`);
  if (heatUnlockedNow > 0) milestones.push(`🔥 Rift Heat ${heatUnlockedNow} Unlocked!`);

  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div class="results-hero">
      <h3>${isVictory ? '✦ QUANTUM BREACH CONQUERED!' : '⚠ HULL INTEGRITY DEPLETED'}</h3>
      <p>${
        isVictory
          ? 'All megastructure threats neutralized. Quantum Shards &amp; Mastery telemetry synced to Hangar.'
          : 'Emergency phase-recall complete. Upgrade your Exo-Frame in the Cyber Foundry and deploy again!'
      }</p>
      ${milestones.length ? `<p style="color:#ffc845;font-weight:800;margin-top:6px">${milestones.join(' · ')}</p>` : ''}
    </div>
    <div class="stats-grid">
      <div class="stat-card"><span>Final Score</span><strong>${fmt(world?.score || 0)}</strong></div>
      <div class="stat-card"><span>Wave Reached</span><strong>Wave ${world?.wave || 1}${world?.heat ? ` · 🔥H${world.heat}` : ''}</strong></div>
      <div class="stat-card"><span>Peak Overclock</span><strong>×${fmt(world?.comboBest || 1)}</strong></div>
      <div class="stat-card"><span>Shard Bank</span><strong>⬡ ${fmt(progress.shards)}${recentShards > 0 ? ` (+${recentShards})` : ''}</strong></div>
      <div class="stat-card"><span>${f.name} Mastery</span><strong>+${fmt(xpGain)} XP (Lv ${newLv})</strong></div>
      <div class="stat-card"><span>Build Synced</span><strong>${world?.augments?.length || 0} Aug · ${world?.evolutionsFormed || 0} Evo</strong></div>
      <div class="stat-card"><span>Perfect Timings</span><strong>${fmt(world?.perfects || 0)}</strong></div>
      <div class="stat-card"><span>Elites Slain</span><strong>${fmt(world?.elitesSlain || 0)}</strong></div>
      <div class="stat-card"><span>All-Time Best</span><strong>${fmt(rec.score)}</strong></div>
    </div>
  `;

  openModal(isVictory ? 'Chrono Rift — Mission Victory' : 'Chrono Rift — Debriefing', wrap, [
    {
      id: 'btn-res-foundry',
      label: '⬡ Cyber Foundry',
      onClick: () => {
        closeModal();
        openFoundryModal();
      },
    },
    {
      id: 'btn-res-hangar',
      label: 'Hangar Deck',
      onClick: closeModal,
    },
    {
      id: 'btn-res-again',
      label: 'Deploy Again',
      primary: true,
      onClick: () => {
        const mission = world.history.mission;
        closeModal();
        startNewRun(mission);
      },
    },
  ]);
}

function openLeaderboards() {
  sound.unlockFromGesture();
  if (rankings) {
    analytics.track('feature_used', { feature: 'leaderboard' });
    rankings.open('chrono-rift');
  } else {
    showToast('Leaderboards connect automatically on the More AI Slop arcade.');
  }
}

// =========================================================================
// WIRE CONTROLS, POINTERS, DUAL-STICK TOUCH & LIFECYCLE
// =========================================================================

$('btn-play').addEventListener('click', async () => {
  // Handle Enter during startup, but only choose a checkpoint after the
  // initial account/guest snapshot has been applied.
  sound.unlockFromGesture();
  await platformReady;
  if (playing || identityLoading || resetting || platformPaused || privacyPaused || $('modal').open) return;
  if (progress.run) resumeSavedRun();
  else startNewRun();
});
$('btn-new-run').addEventListener('click', () => startNewRun());
$('btn-title-foundry').addEventListener('click', () => openFoundryModal());
$('btn-station').addEventListener('click', () => openStation());
$('btn-title-help').addEventListener('click', () => openHelpModal());

$('btn-heat-down').addEventListener('click', () => {
  sound.unlockFromGesture();
  if (progress.heat.selected > 0) {
    progress.heat.selected--;
    sound.playSfx('route', 0.92);
    updateTitleScreenUI();
    void persist({ includeCheckpoint: false });
  }
});
$('btn-heat-up').addEventListener('click', () => {
  sound.unlockFromGesture();
  if (progress.heat.selected < progress.heat.unlocked) {
    progress.heat.selected++;
    sound.playSfx('route', 1.08);
    updateTitleScreenUI();
    void persist({ includeCheckpoint: false });
  }
});

$('btn-reroll-draft').addEventListener('click', () => {
  if (!world || world.phase !== 'augment') return;
  sound.unlockFromGesture();
  if (rerollDraft(world)) {
    sound.playSfx('prism', 1.1);
    renderAugmentDraftCards();
    $('augment-cards').querySelector('.augment-card')?.focus();
    void persist();
  } else {
    showToast('No new cards available at this rarity. Reroll kept.');
  }
});

$('btn-leave-shop').addEventListener('click', () => finishShopAndLaunch());

$('btn-foundry').addEventListener('click', () => openFoundryModal());
$('btn-codex').addEventListener('click', () => openCodexModal());
$('btn-leaderboards').addEventListener('click', () => openLeaderboards());
$('btn-help').addEventListener('click', () => openHelpModal());
$('btn-pause').addEventListener('click', () => openSettingsPauseModal());

$('btn-sound').addEventListener('click', () => {
  sound.unlockFromGesture();
  sound.toggleMute();
  updateAudioState();
});

$('btn-fullscreen').addEventListener('click', async () => {
  sound.unlockFromGesture();
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen?.();
  } catch {
    showToast('Fullscreen is unavailable in this browser window.');
  }
});

$('btn-autofire-toggle').addEventListener('click', () => {
  sound.unlockFromGesture();
  setAutoFire(!autoFireEnabled());
});

$('btn-touch-skill').addEventListener('pointerdown', e => {
  if (e.pointerType !== 'touch' || !active()) return;
  e.preventDefault();
  sound.unlockFromGesture();
  pendingSkillTrigger = true;
});

$('btn-touch-chrono').addEventListener('pointerdown', e => {
  if (e.pointerType !== 'touch' || !active()) return;
  e.preventDefault();
  sound.unlockFromGesture();
  touchState.chronoHeld = !touchState.chronoHeld;
});

document.querySelectorAll('input[name="rift-mode"]').forEach(el => {
  el.addEventListener('change', () => {
    if (MODES.includes(el.value)) {
      sound.unlockFromGesture();
      progress.mode = el.value;
      updateTitleScreenUI();
      updateHud();
      void persist({ includeCheckpoint: false });
    }
  });
});

$('modal-close').addEventListener('click', () => closeModal());
$('modal').addEventListener('cancel', e => {
  e.preventDefault();
  closeModal();
});

// Only touch pointers steer the mobile sticks. Ignore trackpads and mice.
canvas.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'touch' || !active()) return;
  sound.unlockFromGesture();
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  if (x < rect.width * 0.5 && touchState.moveId === null) {
    touchState.moveId = e.pointerId;
    touchState.moveActive = true;
    touchState.moveOriginX = x;
    touchState.moveOriginY = y;
    touchState.moveCurX = x;
    touchState.moveCurY = y;
    touchState.moveX = 0;
    touchState.moveY = 0;
  } else if (touchState.aimId === null) {
    touchState.aimId = e.pointerId;
    touchState.aimActive = true;
    touchState.aimOriginX = x;
    touchState.aimOriginY = y;
    touchState.aimCurX = x;
    touchState.aimCurY = y;
  }
  canvas.setPointerCapture?.(e.pointerId);
});

canvas.addEventListener('pointermove', e => {
  if (e.pointerType !== 'touch') return;
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  if (e.pointerId === touchState.moveId) {
    const dx = x - touchState.moveOriginX;
    const dy = y - touchState.moveOriginY;
    const maxR = 46;
    const d = Math.hypot(dx, dy);
    const clamped = Math.min(maxR, d);
    const ang = Math.atan2(dy, dx);
    touchState.moveCurX = touchState.moveOriginX + Math.cos(ang) * clamped;
    touchState.moveCurY = touchState.moveOriginY + Math.sin(ang) * clamped;
    touchState.moveX = d > 5 ? (Math.cos(ang) * clamped) / maxR : 0;
    touchState.moveY = d > 5 ? (Math.sin(ang) * clamped) / maxR : 0;
  } else if (e.pointerId === touchState.aimId) {
    const dx = x - touchState.aimOriginX;
    const dy = y - touchState.aimOriginY;
    const maxR = 46;
    const d = Math.hypot(dx, dy);
    const clamped = Math.min(maxR, d);
    const ang = Math.atan2(dy, dx);
    touchState.aimCurX = touchState.aimOriginX + Math.cos(ang) * clamped;
    touchState.aimCurY = touchState.aimOriginY + Math.sin(ang) * clamped;
    if (d > 8) touchState.aimAngle = ang;
  }
});

function releasePointer(e) {
  if (e.pointerType !== 'touch') return;
  if (e.pointerId === touchState.moveId) {
    touchState.moveId = null;
    touchState.moveActive = false;
    touchState.moveX = 0;
    touchState.moveY = 0;
  } else if (e.pointerId === touchState.aimId) {
    touchState.aimId = null;
    touchState.aimActive = false;
    touchState.aimAngle = null;
  }
}
canvas.addEventListener('pointerup', releasePointer);
canvas.addEventListener('pointercancel', releasePointer);
canvas.addEventListener('lostpointercapture', releasePointer);

const flightKeys = new Set([
  'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'KeyW', 'KeyA', 'KeyS', 'KeyD',
  'Space', 'KeyC', 'KeyE', 'ShiftLeft', 'ShiftRight', 'KeyQ', 'KeyJ',
]);

window.addEventListener('keydown', e => {
  if (e.defaultPrevented || platformPaused || privacyPaused || resetting ||
      e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;

  // A held skill or choice must not activate a freshly focused card or dialog.
  if (e.repeat && (flightKeys.has(e.code) || e.key === 'Enter' || e.key === 'Escape' || /^Digit[1-5]$/.test(e.code) || /^[1-5tmrfhp]$/i.test(e.key))) {
    e.preventDefault();
    return;
  }
  if ($('modal').open) {
    if (/^(Digit|Numpad)[1-5]$/.test(e.code)) {
      const n=Number(e.code.at(-1));
      const btn=$('modal').querySelector('[data-station-tab="'+(n-1)+'"],[data-ending="'+n+'"]');
      if (btn) { e.preventDefault(); btn.click(); return; }
    }
    if (e.key === 'Escape' || (e.code === 'KeyP' && $('btn-resume'))) {
      e.preventDefault();
      closeModal();
    }
    return;
  }

  // Read physical digit keys too, since Shift can still be down after slowing time.
  const number = /^(Digit|Numpad)[1-5]$/.test(e.code) ? Number(e.code.at(-1)) : 0;
  const k = e.key.toLowerCase();
  if (playing && (world.phase === 'augment' || world.phase === 'route')) {
    const draft = world.phase === 'augment';
    const grid = $(draft ? 'augment-cards' : 'route-cards');
    if (number && number <= grid.children.length) {
      e.preventDefault();
      grid.children[number - 1].click();
    } else if (draft && k === 'r') {
      e.preventDefault();
      $('btn-reroll-draft').click();
    } else if (e.code.startsWith('Arrow')) {
      e.preventDefault();
      const cards = [...grid.children];
      const current = cards.indexOf(document.activeElement.closest('.augment-card'));
      const step = e.code === 'ArrowRight' || e.code === 'ArrowDown' ? 1 : -1;
      cards[current < 0 ? 0 : (current + step + cards.length) % cards.length]?.focus();
    }
    return;
  }
  if (playing && world.phase === 'shop') {
    if (e.key === 'Escape') {
      e.preventDefault();
      finishShopAndLaunch();
    } else if (number) {
      e.preventDefault();
      $('shop-offers').querySelector(`[data-shop-index="${number - 1}"]`)?.click();
    }
    return;
  }

  if (!playing && e.key === 'Enter' && (e.target === document.body || e.target === canvas || e.target.matches('input[name="rift-mode"]'))) {
    e.preventDefault();
    $('btn-play').click();
  } else if (identityLoading) {
    return;
  } else if (number && active()) {
    e.preventDefault();
    encounterChoice(number);
  } else if (k === 'o' && !playing) {
    e.preventDefault();
    openStation();
  } else if (k === 'm') {
    e.preventDefault();
    $('btn-sound').click();
  } else if (k === 'h' || e.key === 'F1') {
    e.preventDefault();
    openHelpModal();
  } else if (k === 'f') {
    e.preventDefault();
    openFoundryModal();
  } else if ((e.key === 'Escape' || k === 'p') && playing) {
    e.preventDefault();
    openSettingsPauseModal();
  } else if (k === 't' && active()) {
    e.preventDefault();
    setAutoFire(!autoFireEnabled());
  } else if (flightKeys.has(e.code) && active()) {
    if (e.code === 'Space' && e.target.closest('button')) return;
    e.preventDefault();
    sound.unlockFromGesture();
    keys.add(e.code);
    if (e.code === 'Space' || e.code === 'KeyE') pendingSkillTrigger = true;
  }
});

window.addEventListener('keyup', e => {
  keys.delete(e.code);
});

const handleFocusChange = () => {
  clearInputs();
  updateAudioState();
  if (document.hidden && playing) {
    checkpointScores(false);
    void persist();
  }
};
document.addEventListener('visibilitychange', handleFocusChange);
window.addEventListener('blur', handleFocusChange);
window.addEventListener('focus', () => updateAudioState());
window.addEventListener('pagehide', () => checkpointScores(false));

// Observe shared Analytics Privacy shadow panel so opening Privacy silences audio & pauses combat
const privacyPoll = setInterval(() => {
  const host = document.querySelector('[data-arcade-analytics]');
  const panel = host?.shadowRoot?.querySelector('.consent-panel');
  const next = Boolean(panel && !panel.hidden);
  if (next !== privacyPaused) {
    privacyPaused = next;
    clearInputs();
    updateAudioState();
  }
}, 200);
window.addEventListener('beforeunload', () => clearInterval(privacyPoll));

function resizeStage() {
  const rect = $('app-shell').getBoundingClientRect();
  renderer.resize(rect.width || window.innerWidth, rect.height || window.innerHeight);
}
const resizeObs = new ResizeObserver(() => resizeStage());
resizeObs.observe($('app-shell'));
// Account controls and long scores can wrap onto a second row on small phones.
const hudLayout = new ResizeObserver(() => {
  const top = $('hud-bar').getBoundingClientRect().bottom;
  $('boss-banner').style.setProperty('--warning-top', Math.ceil(top + 4) + 'px');
});
hudLayout.observe($('hud-bar'));
window.addEventListener('resize', resizeStage);

// =========================================================================
// MAIN 60FPS ANIMATION LOOP
// =========================================================================

let lastTime = performance.now();
let hudAccum = 0;

function sampleCombatInput() {
  let moveX = touchState.moveX;
  let moveY = touchState.moveY;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) moveX -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) moveX += 1;
  if (keys.has('KeyW') || keys.has('ArrowUp')) moveY -= 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) moveY += 1;

  const chrono = keys.has('ShiftLeft') || keys.has('ShiftRight') || keys.has('KeyQ') || touchState.chronoHeld;
  const fire = keys.has('KeyJ') || touchState.aimActive;
  const skill = pendingSkillTrigger;
  pendingSkillTrigger = false;

  return {
    moveX,
    moveY,
    look: keys.has('KeyC'),
    aimAngle: touchState.aimAngle,
    fire,
    autoFire: autoFireEnabled(),
    chrono,
    skill,
  };
}

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;
  bgTime += dt;

  if (!$('title-screen').hidden) {
    renderFramePreviews(bgTime);
  }

  if (active()) {
    // Keep fast bolts and small targets collidable even on a slow display.
    const input = sampleCombatInput();
    const steps = Math.ceil(dt * 60);
    for (let i = 0; i < steps && world.phase === 'combat'; i++) {
      stepWorld(world, dt / steps, input);
      input.skill = false;
    }
    drainWorldEvents();
    updateAudioState();

    hudAccum += dt;
    if (hudAccum >= 0.08) {
      hudAccum = 0;
      updateHud();
    }
  } else if (playing && world?.phase !== 'combat' && !platformPaused && !privacyPaused) {
    // Let background warp-grid & particles decay gently behind draft/route/shop overlays
    stepWorld(world, dt, {});
  }

  const previewFrame = previewFrameForHangar();
  renderer.render(world, {
    gridFx: progress.options.gridFx,
    screenShake: progress.options.screenShake,
    damageNumbers: progress.options.damageNumbers,
    touchState,
    bgTime,
    previewFrame,
    previewVessel: progress.mode === 'daily' ? 0 : progress.history.vessel,
    previewPaint: progress.paints[previewFrame] || 0,
  });
}

// =========================================================================
// DIAGNOSTICS & DETERMINISTIC QA HOOKS
// =========================================================================

export function inspect() {
  return {
    renderer: renderer.kind || 'canvas2d',
    playing,
    active: active(),
    autoFire: autoFireEnabled(),
    waveTime: world?.waveTime || 0,
    cosmicEvent: world?.cosmos?.kind || null,
    history: clone(progress.history),
    powers: world?.powers || 0,
    fighters: world?.war?.fighters.length || 0,
    silenced: !!world?.silence,
    colossi: world?.enemies.filter(e => e.type === 'colossus').length || 0,
    bursts: world?.primaryBursts || 0,
    playerX: world?.player.x,
    playerY: world?.player.y,
    chronoActive: world?.chronoActive || false,
    skillCd: world?.player.skillCd || 0,
    identityLoading,
    mode: world?.mode || progress.mode,
    frame: world?.frame || progress.frame,
    paint: world ? world.paint || 0 : progress.paints[progress.frame] || 0,
    phase: world?.phase || 'hangar',
    sector: world?.sector || 0,
    wave: world?.wave || 0,
    heat: world ? world.heat : progress.heat.selected,
    heatState: { ...progress.heat },
    dailyState: { ...progress.daily },
    unlocks: progress.unlocks,
    mastery: { ...progress.mastery },
    paints: { ...progress.paints },
    score: Math.floor(world?.score || 0),
    combo: world?.combo || 1,
    tier: world?.tier || 0,
    shards: progress.shards + Math.floor(world?.shardsEarned || 0),
    foundry: { ...progress.foundry },
    options: { ...progress.options },
    augments: world ? [...world.augments] : [],
    sets: world ? [...(world.stats?.sets || [])] : [],
    augmentChoicesCount: world?.choices?.length || 0,
    routeChoicesCount: world?.routes?.length || 0,
    shopOffersCount: world?.shop?.length || 0,
    rerolls: world?.rerolls ?? 0,
    banishes: world?.banishes ?? 0,
    enemyCount: world?.enemies?.length || 0,
    hasBoss: Boolean(world?.boss),
    bossStatus: world?.boss?.mech?.status || '',
    hasCheckpoint: Boolean(progress.run),
    saveState: saves?.state?.kind || 'guest',
    records: recordsFromState(syncProgressSnapshot()),
    audio: {
      unlocked: sound.unlocked,
      muted: sound.prefs.muted,
      music: sound.prefs.music,
      sfx: sound.prefs.sfx,
      activeVoices: sound.activeVoices,
      loopRunning: Boolean(sound.loopTimer),
      track: sound.track,
      dilated: sound.dilated,
    },
  };
}

export function renderAudioDiagnostic() {
  return sound.renderDiagnosticSample(2.0);
}

export function grantShardsForQA(amount = 300) {
  progress.shards = Math.min(MAX_SHARDS, progress.shards + Math.max(0, Math.floor(amount)));
  updateTitleScreenUI();
  updateHud();
  return inspect();
}

export function completeCurrentWaveForQA() {
  if (!world || world.phase !== 'combat') return inspect();
  world.spawnQueue.length = 0;
  // Pass 1: eliminate escorts and boss shield/clone/tail parts first
  for (const pass of [false, true]) {
    for (const e of [...world.enemies]) {
      if (Boolean(e.isBoss) !== pass) continue;
      if (e.isBoss && e.mech) e.mech.reflectT = 0;
      e.hp = 1;
      world.playerBullets.push({
        x: e.x,
        y: e.y,
        prevX: e.x,
        prevY: e.y,
        vx: 0,
        vy: 0,
        r: 34,
        dmg: 999999,
        crit: true,
        color: '#ffe67a',
        life: 0.5,
        bounces: 0,
        pierce: 16,
        homing: false,
        refracted: true,
        hitIds: new Set(),
      });
    }
    stepWorld(world, 0.016, {});
  }
  drainWorldEvents();
  updateHud();
  return inspect();
}

// Bootstrap
resizeStage();
buildFrameCards();
updateTitleScreenUI();
updateHud();
syncAutoFireButton();
updateAudioState();
analytics.loaded();
const platformReady = connectPlatform();
requestAnimationFrame(frame);
