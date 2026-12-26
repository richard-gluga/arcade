// Classic Solitaire — Main Game Controller, Classic Windows UI, Interaction & Platform SDKs

import {
  modeForOptions,
  emptyState,
  validState,
  normalizeState,
  mergeRecords,
  recordsFromState,
} from './progress.js';
import {
  rankOf,
  suitOf,
  RANK_LABELS,
  SUIT_SYMBOLS,
  createDeal,
  serializeDeal,
  deserializeDeal,
  undoMove,
  canRecycleStock,
  drawFromStock,
  canMove,
  executeMove,
  tickSecond,
  canAutoComplete,
  nextAutoCompleteStep,
  autoMoveCardToFoundation,
  findHint,
  createNearlyWonDeal,
} from './engine.js';
import {
  CARD_ASPECT,
  CARD_BACKS,
  TABLE_THEMES,
  roundedRectPath,
  drawCardFace,
  drawCardBack,
  CardSpriteAtlas,
} from './cards.js';
import { VictoryCascade } from './cascade.js';
import { SolitaireAudio } from './audio.js';
import { createGameAnalytics } from './arcade-sdk.js';

const $ = id => document.getElementById(id);
const clone = structuredClone;
const GUEST_KEY = 'solitaire:guest:v1';

const fmt = n => Math.floor(Number(n) || 0).toLocaleString('en');
const fmtScore = (score, scoring) => {
  if (scoring === 'none') return '—';
  if (scoring === 'vegas') return score < 0 ? `-$${Math.abs(score)}` : `$${score}`;
  return String(score);
};
const fmtTime = sec => {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m > 0 ? `${m}:${String(r).padStart(2, '0')}` : `${r}s`;
};

const canvas = $('board-canvas');
const ctx = canvas.getContext('2d');
const atlas = new CardSpriteAtlas();
const cascade = new VictoryCascade();
const sound = new SolitaireAudio();

// =========================================================================
// PERSISTENT STATE & PLATFORM ANALYTICS / SAVES / SCORES
// =========================================================================

let progress = emptyState('draw1');
let guestSeed = emptyState('draw1');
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

let game = progress.deal ? deserializeDeal(progress.deal) : createDeal({
  drawCount: progress.options.drawCount,
  scoring: progress.options.scoring,
  timed: progress.options.timed,
});

let playing = false;
let platformPaused = false;
let privacyPaused = false;
let identityLoading = true;
let resetting = false;
let runStarted = false;
let openDropdown = null;
let lastFocus = null;
let toastTimer = null;
let secondAccum = 0;

// Visual interaction state
let selected = null; // { zone, pile, index }
let drag = null; // { source, cards, pointerId, startX, startY, curX, curY, offsetX, offsetY, moved }
let hintGlow = null; // { kind, source, target, until }
let flyingAnim = []; // [{ card, fromX, fromY, toX, toY, t, dur }]
let autoCompleting = false;
let autoCompleteCooldown = 0;
let kbFocus = { zone: 'stock', pile: 0, index: 0 };
let kbActive = false;
let cardBackAnimStep = 0;
let cardBackAnimTimer = 0;
let lastClickInfo = { key: '', time: 0 };

// Computed table layout metrics
let layout = {
  w: 960,
  h: 640,
  dpr: 1,
  cardW: 90,
  cardH: 122,
  colGap: 14,
  padX: 20,
  padY: 16,
  topRowY: 16,
  tabTopY: 156,
  stockRect: { x: 20, y: 16, w: 90, h: 122 },
  wasteBase: { x: 124, y: 16 },
  wasteFanStep: 20,
  foundations: [],
  tableauX: [],
  tableauOffsets: [[], [], [], [], [], [], []],
};

export let saves = null;
let scores = null;
let rankings = null;

export function active() {
  return (
    playing &&
    !game?.won &&
    !cascade.active &&
    !$('modal').open &&
    !openDropdown &&
    !platformPaused &&
    !privacyPaused &&
    !identityLoading &&
    !resetting &&
    !document.hidden &&
    document.hasFocus()
  );
}

const analytics = createGameAnalytics({
  gameId: 'solitaire',
  isPlaying: active,
  mode: () => progress.mode,
});

function shouldPlayAudio() {
  return !document.hidden && true && !platformPaused && !privacyPaused && !identityLoading;
}

function updateAudioState() {
  if (!playing) sound.setTrack('title');
  else if (cascade.active || game?.won) sound.setTrack('victory');
  else sound.setTrack('play');

  sound.setDucked($('modal').open || !!openDropdown);
  sound.update(shouldPlayAudio());
  const btnSound = $('btn-sound');
  btnSound.setAttribute('aria-pressed', String(sound.prefs.muted));
  btnSound.querySelector('.sound-waves')?.toggleAttribute('hidden', sound.prefs.muted);
  btnSound.querySelector('.sound-mute-x')?.toggleAttribute('hidden', !sound.prefs.muted);
}

function showToast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 3000);
}

function setStatusMessage(msg) {
  const el = $('status-msg');
  if (el) el.textContent = msg;
}

function hasGuestProgress(st) {
  return !!(
    st &&
    (st.stats.gamesPlayed > 0 ||
      st.stats.gamesWon > 0 ||
      (st.deal && (st.deal.moves > 0 || st.deal.score > 0)))
  );
}

function syncProgressFromGame() {
  progress.mode = modeForOptions(progress.options.scoring, progress.options.drawCount);
  progress.deal = game ? serializeDeal(game) : null;
  progress = normalizeState(progress);
  return clone(progress);
}

async function persist() {
  if (resetting || identityLoading) return;
  const snap = syncProgressFromGame();
  try {
    if (!saves?.uid) {
      localStorage.setItem(GUEST_KEY, JSON.stringify(snap));
    }
  } catch {
    // Ignore storage quota errors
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
  if (!scores || identityLoading || resetting) return;
  void scores.checkpoint({ immediate });
}

function saveStatus(st) {
  const fb = $('account-fallback');
  if (fb) fb.textContent = st?.kind === 'synced' ? 'Synced' : 'Guest';
}

function applyTheme() {
  const theme = TABLE_THEMES[progress.options.tableTheme] || TABLE_THEMES[0];
  document.documentElement.style.setProperty('--win-felt', theme.felt);
  $('status-bar').hidden = !progress.options.statusBar;
  resizeCanvas();
}

function applyProgress(snapshot) {
  if (!snapshot || !validState(snapshot)) {
    progress = emptyState('draw1');
  } else {
    progress = normalizeState(clone(snapshot));
  }
  game = progress.deal
    ? deserializeDeal(progress.deal)
    : createDeal({
        drawCount: progress.options.drawCount,
        scoring: progress.options.scoring,
        timed: progress.options.timed,
        vegasStart: progress.options.cumulative ? progress.stats.vegasBankroll : 0,
      });
  selected = null;
  drag = null;
  hintGlow = null;
  autoCompleting = false;
  cascade.stop();
  $('cascade-banner').hidden = true;
  applyTheme();
  updateTitleScreenUI();
  updateHud();
}

async function resetProgress() {
  checkpointScores(true);
  resetting = true;
  try {
    if (runStarted) {
      analytics.end('abandoned', game?.score > 0 ? game.score : 0);
      runStarted = false;
    }
    cascade.stop();
    $('cascade-banner').hidden = true;
    autoCompleting = false;
    playing = false;
    const fresh = emptyState('draw1');
    if (saves) {
      await saves.reset(fresh);
    }
    try {
      localStorage.removeItem(GUEST_KEY);
    } catch {
      // Ignore
    }
    progress = clone(fresh);
    game = createDeal({
      drawCount: progress.options.drawCount,
      scoring: progress.options.scoring,
      timed: progress.options.timed,
    });
    selected = null;
    drag = null;
    hintGlow = null;
    applyTheme();
    $('title-screen').hidden = false;
    updateTitleScreenUI();
    updateHud();
    updateAudioState();
    analytics.track('feature_used', { feature: 'progress_reset' });
    showToast('Solitaire progress reset. Signed-in leaderboard bests & audio settings retained.');
  } finally {
    resetting = false;
  }
}

async function connectPlatform() {
  try {
    const sdk = await import('./arcade-sdk.js');
    saves = sdk.createGameSaves({
      gameId: 'solitaire',
      schemaVersion: 1,
      validate: validState,
      merge: mergeRecords,
      onApply: applyProgress,
      onStatus: saveStatus,
      onIdentity: state => {
        identityLoading = state.loading;
        if (state.loading) {
          drag = null;
          selected = null;
          updateAudioState();
        } else {
          applyProgress(state.snapshot);
          updateAudioState();
        }
      },
    });
    scores = sdk.createGameScores({
      saves,
      sample: () => (identityLoading || resetting ? null : recordsFromState(syncProgressFromGame())),
      isPlaying: () => active(),
    });
    const onOverlayOpenChange = open => {
      platformPaused = open;
      drag = null;
      closeDropdown();
      updateAudioState();
      if (open && playing) {
        checkpointScores(true);
        void persist();
      }
    };
    sdk.mountGameMenu({
      gameId: 'solitaire',
      title: 'Classic Solitaire',
      accountApi: saves.auth,
      container: $('account-menu'),
      saves,
      progress: { reset: () => resetProgress() },
      saveHint: 'Your active Solitaire deal, chosen card back, options, and career statistics sync together.',
      saveSummary: s => {
        const r = recordsFromState(s);
        return `${r.wins} wins · Best ${fmt(r.score)} pts · Streak ${r.streak}`;
      },
      formatAllTime: r =>
        `${fmt(r.score || 0)} pts · ${r.wins || 0} wins · ${r.streak || 0} streak · $${fmt(r.vegas || 0)} Vegas`,
      saveDetails: 'Active hand and career stats sync privately to your arcade account. Signed-in leaderboard bests survive resets.',
      resetDescription: 'Erase your active hand and career statistics to start fresh. Signed-in leaderboard bests remain.',
      resetScope: () => (saves.uid ? 'Classic Solitaire progress in my account' : 'Classic Solitaire guest progress on this device'),
      resetContext: () => 'Audio preferences, account bests, and other arcade games remain untouched.',
      hasActiveRun: () => playing && !game?.won,
      beforeNavigate: async () => {
        checkpointScores(true);
        await persist();
        await saves.flush();
      },
      onOpenChange: onOverlayOpenChange,
    });
    $('account-fallback')?.remove();
    rankings = sdk.mountLeaderboards({
      games: [{ id: 'solitaire', title: 'Classic Solitaire', hostingPath: '/solitaire/' }],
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
// RESPONSIVE LAYOUT & HIT GEOMETRY
// =========================================================================

function computeLayout() {
  const rect = $('table-stage').getBoundingClientRect();
  const w = Math.max(280, Math.floor(rect.width));
  const h = Math.max(200, Math.floor(rect.height));
  const dpr = Math.max(1, Math.min(2.5, window.devicePixelRatio || 1));

  // Choose crisp card size fitting 7 columns across AND comfortably fitting 2 rows + tableau vertically
  const padX = Math.max(6, Math.min(26, Math.round(w * 0.024)));
  const colGap = Math.max(4, Math.min(18, Math.round(w * 0.014)));
  const maxByWidth = Math.floor((w - padX * 2 - colGap * 6) / 7);
  const maxByHeight = Math.floor((h * 0.275) * CARD_ASPECT);
  const cardW = Math.max(36, Math.min(124, maxByWidth, maxByHeight));
  const cardH = Math.round(cardW / CARD_ASPECT);

  const totalRowW = cardW * 7 + colGap * 6;
  const startX = Math.max(padX, Math.floor((w - totalRowW) / 2));
  const topRowY = Math.max(6, Math.min(18, Math.round(h * 0.022)));
  const tabTopY = topRowY + cardH + Math.max(8, Math.min(22, Math.round(h * 0.028)));

  const tableauX = Array.from({ length: 7 }, (_, i) => startX + i * (cardW + colGap));
  const stockRect = { x: tableauX[0], y: topRowY, w: cardW, h: cardH };
  const wasteBase = { x: tableauX[1], y: topRowY };
  const wasteFanStep = Math.max(10, Math.min(24, Math.round(cardW * 0.23)));
  const foundations = [3, 4, 5, 6].map(col => ({ x: tableauX[col], y: topRowY, w: cardW, h: cardH }));

  // Adaptive per-column vertical spacing so tall stacks NEVER clip below the viewport!
  const availTabH = Math.max(cardH + 12, h - tabTopY - 8);
  const defaultDownGap = Math.max(5, Math.round(cardH * 0.11));
  const defaultUpGap = Math.max(14, Math.round(cardH * 0.24));

  const tableauOffsets = [];
  for (let col = 0; col < 7; col++) {
    const stack = game ? game.tableau[col] : [];
    const ys = [];
    let downCount = 0;
    let upCount = 0;
    for (let i = 0; i < stack.length - 1; i++) {
      if (stack[i].faceUp) upCount++;
      else downCount++;
    }
    const naturalSpan = downCount * defaultDownGap + upCount * defaultUpGap;
    const maxSpan = Math.max(0, availTabH - cardH);
    const scale = naturalSpan > maxSpan && naturalSpan > 0 ? maxSpan / naturalSpan : 1;
    const downGap = Math.max(3, Math.floor(defaultDownGap * scale));
    const upGap = Math.max(9, Math.floor(defaultUpGap * scale));

    let cy = tabTopY;
    for (let i = 0; i < stack.length; i++) {
      ys.push(cy);
      cy += stack[i].faceUp ? upGap : downGap;
    }
    tableauOffsets.push(ys);
  }

  layout = {
    w,
    h,
    dpr,
    cardW,
    cardH,
    colGap,
    padX: startX,
    padY: topRowY,
    topRowY,
    tabTopY,
    stockRect,
    wasteBase,
    wasteFanStep,
    foundations,
    tableauX,
    tableauOffsets,
  };

  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  atlas.ensureSize(cardW, cardH, dpr);
}

function resizeCanvas() {
  computeLayout();
  renderBoard();
}

function getWasteCardRects() {
  if (!game || game.waste.length === 0) return [];
  const visible = game.drawCount === 3 ? Math.max(1, Math.min(3, game.wasteShown || 1, game.waste.length)) : 1;
  const startIdx = game.waste.length - visible;
  const rects = [];
  for (let i = 0; i < visible; i++) {
    rects.push({
      index: startIdx + i,
      card: game.waste[startIdx + i],
      x: layout.wasteBase.x + i * layout.wasteFanStep,
      y: layout.wasteBase.y,
      w: layout.cardW,
      h: layout.cardH,
      isTop: i === visible - 1,
    });
  }
  return rects;
}

function rectForSource(source) {
  if (!source) return null;
  if (source.zone === 'stock') return layout.stockRect;
  if (source.zone === 'waste') {
    const rects = getWasteCardRects();
    return rects.length ? rects[rects.length - 1] : { x: layout.wasteBase.x, y: layout.wasteBase.y, w: layout.cardW, h: layout.cardH };
  }
  if (source.zone === 'foundation') {
    return layout.foundations[source.pile] || null;
  }
  if (source.zone === 'tableau') {
    const col = game.tableau[source.pile];
    const x = layout.tableauX[source.pile];
    const ys = layout.tableauOffsets[source.pile];
    if (!col || col.length === 0) return { x, y: layout.tabTopY, w: layout.cardW, h: layout.cardH };
    const idx = Math.max(0, Math.min(col.length - 1, source.index ?? col.length - 1));
    return { x, y: ys[idx] ?? layout.tabTopY, w: layout.cardW, h: layout.cardH };
  }
  return null;
}

function pointInRect(px, py, r) {
  return px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h;
}

function hitTestPoint(px, py) {
  if (!game) return null;

  // 1. Stock
  if (pointInRect(px, py, layout.stockRect)) {
    return { zone: 'stock', pile: 0, index: 0, rect: layout.stockRect };
  }

  // 2. Waste top playable card
  const wasteRects = getWasteCardRects();
  if (wasteRects.length > 0) {
    const top = wasteRects[wasteRects.length - 1];
    if (pointInRect(px, py, top)) {
      return { zone: 'waste', pile: 0, index: top.index, rect: top };
    }
  }

  // 3. Foundations
  for (let f = 0; f < 4; f++) {
    if (pointInRect(px, py, layout.foundations[f])) {
      return { zone: 'foundation', pile: f, index: Math.max(0, game.foundations[f].length - 1), rect: layout.foundations[f] };
    }
  }

  // 4. Tableau (top-most card down so overlapping hitboxes pick the visible card!)
  for (let col = 0; col < 7; col++) {
    const stack = game.tableau[col];
    const x = layout.tableauX[col];
    const ys = layout.tableauOffsets[col];
    if (stack.length === 0) {
      const emptyRect = { x, y: layout.tabTopY, w: layout.cardW, h: layout.cardH };
      if (pointInRect(px, py, emptyRect)) {
        return { zone: 'tableau', pile: col, index: -1, rect: emptyRect };
      }
      continue;
    }
    for (let i = stack.length - 1; i >= 0; i--) {
      const r = { x, y: ys[i], w: layout.cardW, h: layout.cardH };
      if (pointInRect(px, py, r)) {
        return { zone: 'tableau', pile: col, index: i, rect: r };
      }
    }
  }

  return null;
}

function overlapArea(a, b) {
  const ox = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x));
  const oy = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
  return ox * oy;
}

function findBestDropTarget(dragState) {
  const dragRect = {
    x: dragState.curX - dragState.offsetX,
    y: dragState.curY - dragState.offsetY,
    w: layout.cardW,
    h: layout.cardH,
  };
  let bestTarget = null;
  let bestArea = 0;

  // Check Foundations (single card only)
  if (dragState.cards.length === 1) {
    for (let f = 0; f < 4; f++) {
      const target = { zone: 'foundation', pile: f };
      if (!canMove(game, dragState.source, target)) continue;
      const area = overlapArea(dragRect, layout.foundations[f]);
      if (area > bestArea) {
        bestArea = area;
        bestTarget = target;
      }
    }
  }

  // Check Tableau columns
  for (let col = 0; col < 7; col++) {
    const target = { zone: 'tableau', pile: col };
    if (!canMove(game, dragState.source, target)) continue;
    const stack = game.tableau[col];
    const ys = layout.tableauOffsets[col];
    const targetRect = {
      x: layout.tableauX[col],
      y: stack.length > 0 ? ys[stack.length - 1] : layout.tabTopY,
      w: layout.cardW,
      h: layout.cardH,
    };
    const area = overlapArea(dragRect, targetRect);
    if (area > bestArea) {
      bestArea = area;
      bestTarget = target;
    }
  }

  return bestArea > layout.cardW * layout.cardH * 0.06 ? bestTarget : null;
}

// =========================================================================
// GAME LIFECYCLE, ACTIONS, AUTO-COMPLETE & VICTORY CASCADE
// =========================================================================

function markGamePlayedIfFresh() {
  if (game && game.moves === 1) {
    progress.stats.gamesPlayed++;
  }
}

function handleNewDeal({ replay = false, fromTitle = false } = {}) {
  sound.unlockFromGesture();
  if (playing && game && game.started && !game.won) {
    // Abandoning an in-progress hand resets win streak & ends prior analytics run
    progress.stats.currentStreak = 0;
    if (runStarted) {
      analytics.end('abandoned', game.score > 0 ? game.score : 0);
      runStarted = false;
    }
  }

  // Checkpoint before replacing the current run!
  checkpointScores(true);

  cascade.stop();
  $('cascade-banner').hidden = true;
  autoCompleting = false;
  selected = null;
  drag = null;
  hintGlow = null;
  flyingAnim = [];
  secondAccum = 0;

  const prevVegasCarry =
    progress.options.scoring === 'vegas' && progress.options.cumulative
      ? progress.stats.vegasBankroll
      : 0;

  const nextSeed = replay && game ? game.seed : undefined;
  game = createDeal({
    seed: nextSeed,
    drawCount: progress.options.drawCount,
    scoring: progress.options.scoring,
    timed: progress.options.timed,
    vegasStart: prevVegasCarry,
  });

  if (progress.options.scoring === 'vegas') {
    progress.stats.vegasBankroll = game.score;
  }

  playing = true;
  $('title-screen').hidden = true;

  if (!runStarted) {
    progress.mode = modeForOptions(progress.options.scoring, progress.options.drawCount);
    analytics.start(progress.mode);
    runStarted = true;
  }
  if (!fromTitle) {
    analytics.track('solitaire_action', {
      mode: progress.mode,
      action: replay ? 'replay' : 'deal',
      choice: 0,
    });
  }

  sound.playSfx('shuffle');
  setStatusMessage(
    game.scoring === 'vegas'
      ? `Vegas ${game.drawCount === 3 ? 'Draw 3 (3 passes)' : 'Draw 1 (1 pass)'} — Buy-in -$52, +$5 per foundation card.`
      : `New ${game.drawCount === 3 ? 'Draw 3' : 'Draw 1'} deal ready. Drag cards or double-click to foundations.`
  );
  computeLayout();
  spawnDealFlightAnimation();
  updateHud();
  updateAudioState();
  void persist();
}

function resumeExistingHand() {
  sound.unlockFromGesture();
  playing = true;
  $('title-screen').hidden = true;
  if (!runStarted && !game.won) {
    analytics.start(progress.mode);
    runStarted = true;
  }
  computeLayout();
  updateHud();
  updateAudioState();
  if (game.won) {
    startVictoryCascade({ alreadyRecorded: true });
  }
}

function spawnDealFlightAnimation() {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  flyingAnim = [];
  let delay = 0;
  for (let col = 0; col < 7; col++) {
    const stack = game.tableau[col];
    if (stack.length === 0) continue;
    const topIdx = stack.length - 1;
    flyingAnim.push({
      card: stack[topIdx].card,
      faceUp: true,
      fromX: layout.stockRect.x,
      fromY: layout.stockRect.y,
      toX: layout.tableauX[col],
      toY: layout.tableauOffsets[col][topIdx],
      t: -delay,
      dur: 0.16,
      hideTarget: { zone: 'tableau', pile: col, index: topIdx },
    });
    delay += 0.032;
  }
}

function onMoveCommitted(res, { fromRect = null, silent = false } = {}) {
  markGamePlayedIfFresh();

  if (game.scoring === 'vegas') {
    progress.stats.vegasBankroll = game.score;
    if (game.score > progress.stats.bestVegasBank) {
      progress.stats.bestVegasBank = game.score;
    }
  } else if (game.scoring === 'standard' && game.score > progress.stats.bestScore) {
    progress.stats.bestScore = game.score;
  }

  if (fromRect && res.target && res.cards?.length === 1) {
    const dstRect =
      res.target.zone === 'foundation'
        ? layout.foundations[res.target.pile]
        : rectForSource({ zone: 'tableau', pile: res.target.pile, index: game.tableau[res.target.pile].length - 1 });
    if (dstRect && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      flyingAnim.push({
        card: res.cards[0],
        faceUp: true,
        fromX: fromRect.x,
        fromY: fromRect.y,
        toX: dstRect.x,
        toY: dstRect.y,
        t: 0,
        dur: autoCompleting ? 0.11 : 0.13,
        hideTarget:
          res.target.zone === 'foundation'
            ? { zone: 'foundation', pile: res.target.pile, index: game.foundations[res.target.pile].length - 1 }
            : null,
      });
    }
  }

  if (!silent) {
    if (res.toFoundation) sound.playSfx('foundation', rankOf(res.cards[0]));
    else if (res.flippedCard !== null) sound.playSfx('flip');
    else sound.playSfx('place');
  }

  selected = null;
  hintGlow = null;
  computeLayout();
  updateHud();

  if (res.toFoundation) {
    checkpointScores(true);
  }

  if (res.won) {
    handleVictory();
  } else {
    if (canAutoComplete(game) && !autoCompleting) {
      setStatusMessage('All cards revealed! Click Auto-Complete to finish the hand.');
    }
    void persist();
  }
}

function handleVictory() {
  autoCompleting = false;
  progress.stats.gamesWon++;
  progress.stats.currentStreak++;
  if (progress.stats.currentStreak > progress.stats.bestStreak) {
    progress.stats.bestStreak = progress.stats.currentStreak;
  }

  if (game.scoring === 'vegas') {
    progress.stats.vegasWins++;
    progress.stats.vegasBankroll = game.score;
    if (game.score > progress.stats.bestVegasBank) {
      progress.stats.bestVegasBank = game.score;
    }
  } else if (game.drawCount === 3) {
    progress.stats.draw3Wins++;
    if (game.scoring === 'standard') {
      if (game.score > progress.stats.bestDraw3Score) progress.stats.bestDraw3Score = game.score;
      if (game.score > progress.stats.bestScore) progress.stats.bestScore = game.score;
    }
  } else {
    progress.stats.draw1Wins++;
    if (game.scoring === 'standard' && game.score > progress.stats.bestScore) {
      progress.stats.bestScore = game.score;
    }
  }

  if (game.elapsedSec > 0 && (progress.stats.fastestWinSec === 0 || game.elapsedSec < progress.stats.fastestWinSec)) {
    progress.stats.fastestWinSec = game.elapsedSec;
  }

  if (runStarted) {
    analytics.end('won', game.score > 0 ? game.score : 0);
    runStarted = false;
  }

  checkpointScores(true);
  void persist();
  startVictoryCascade({ alreadyRecorded: false });
}

function startVictoryCascade({ alreadyRecorded = false } = {}) {
  flyingAnim = [];
  selected = null;
  drag = null;
  hintGlow = null;
  computeLayout();
  // Render crisp final foundations onto main canvas before snapshotting into persistent trail canvas
  renderStaticTable();

  const reduced = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const bonusText = game.timeBonus > 0 ? ` (+${fmt(game.timeBonus)} time bonus)` : '';
  $('cascade-banner-text').textContent = `You Win! Score: ${fmtScore(game.score, game.scoring)}${bonusText}`;
  $('cascade-banner').hidden = false;

  setStatusMessage('You Win! Enjoy the classic bouncing card cascade — click anywhere or press Space for results.');
  if (!alreadyRecorded) sound.playSfx('win');
  updateAudioState();

  cascade.start({
    width: layout.w,
    height: layout.h,
    dpr: layout.dpr,
    cardW: layout.cardW,
    cardH: layout.cardH,
    foundationRects: layout.foundations,
    foundations: game.foundations,
    baseCanvas: canvas,
    atlas,
    reducedMotion: reduced,
    onBounce: (_card, normX) => sound.playSfx('bounce', normX),
    onAllDone: () => {
      openVictoryModal();
    },
  });
}

function handleStockClick() {
  if (!playing || !game || game.won) return;
  sound.unlockFromGesture();
  selected = null;
  hintGlow = null;
  const res = drawFromStock(game);
  if (res.ok) {
    markGamePlayedIfFresh();
    sound.playSfx(res.kind === 'recycle' ? 'shuffle' : 'deal');
    if (res.kind === 'recycle') {
      setStatusMessage(
        game.scoring === 'standard' && (game.drawCount === 1 || game.recycles >= 3)
          ? `Deck recycled (${game.drawCount === 1 ? '-100' : '-20'} pts).`
          : 'Deck recycled.'
      );
    } else {
      setStatusMessage(`Drew ${res.cards.length} card${res.cards.length > 1 ? 's' : ''}.`);
    }
    computeLayout();
    updateHud();
    void persist();
  } else if (res.kind === 'vegas_limit') {
    sound.playSfx('invalid');
    setStatusMessage('Vegas pass limit reached — no more stock recycles allowed.');
    showToast('Vegas pass limit reached');
  }
}

function handleUndo() {
  if (!playing || !game || game.won || cascade.active) return;
  sound.unlockFromGesture();
  if (undoMove(game)) {
    selected = null;
    hintGlow = null;
    autoCompleting = false;
    if (game.scoring === 'vegas') {
      progress.stats.vegasBankroll = game.score;
    }
    sound.playSfx('undo');
    setStatusMessage('Move undone.');
    computeLayout();
    updateHud();
    void persist();
  }
}

function handleHint() {
  if (!playing || !game || game.won || cascade.active) return;
  sound.unlockFromGesture();
  const hint = findHint(game);
  if (!hint) {
    sound.playSfx('invalid');
    setStatusMessage('No further moves available. Try Undo or Deal a fresh hand.');
    showToast('No moves available');
    return;
  }
  sound.playSfx('hint');
  hintGlow = { ...hint, until: performance.now() + 1800 };
  if (hint.kind === 'stock') setStatusMessage('Hint: Click the Stock pile to draw.');
  else if (hint.kind === 'recycle') setStatusMessage('Hint: Click the empty Stock circle to turn the deck over.');
  else setStatusMessage('Hint highlighted on the table.');
}

function startAutoComplete() {
  if (!playing || !game || game.won || !canAutoComplete(game) || autoCompleting) return;
  sound.unlockFromGesture();
  autoCompleting = true;
  autoCompleteCooldown = 0;
  selected = null;
  hintGlow = null;
  analytics.track('solitaire_action', {
    mode: progress.mode,
    action: 'autocomplete',
    choice: 0,
  });
  setStatusMessage('Auto-completing foundations…');
  updateHud();
}

function runRightClickAutoFoundations(hit) {
  if (!playing || !game || game.won || cascade.active) return;
  sound.unlockFromGesture();

  // If right-clicked directly on a playable card, try moving that specific card first
  if (hit && (hit.zone === 'waste' || hit.zone === 'tableau')) {
    const src =
      hit.zone === 'waste'
        ? { zone: 'waste', pile: 0, index: game.waste.length - 1 }
        : { zone: 'tableau', pile: hit.pile, index: game.tableau[hit.pile].length - 1 };
    const fromRect = rectForSource(src);
    const res = autoMoveCardToFoundation(game, src);
    if (res.ok) {
      onMoveCommitted(res, { fromRect });
      return;
    }
  }

  // Otherwise classic Windows right-click sweeps any currently eligible card to foundations
  let movedAny = false;
  let guard = 0;
  while (!game.won && guard++ < 52) {
    const step = nextAutoCompleteStep(game);
    if (!step) break;
    movedAny = true;
    onMoveCommitted(step, { silent: guard > 1 });
  }
  if (!movedAny) {
    sound.playSfx('invalid');
  }
}

// =========================================================================
// CANVAS RENDERING
// =========================================================================

function drawEmptySlot(x, y, w, h, kind, theme) {
  const r = Math.max(3, Math.round(w * 0.065));
  ctx.save();
  roundedRectPath(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r);
  ctx.fillStyle = theme.slotFill;
  ctx.fill();
  ctx.strokeStyle = theme.slotStroke;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const cx = x + w * 0.5;
  const cy = y + h * 0.5;
  if (kind === 'stock-recycle') {
    // Iconic classic bright-green recycle circle!
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = Math.max(3, w * 0.085);
    ctx.beginPath();
    ctx.arc(cx, cy, Math.min(w, h) * 0.28, 0, Math.PI * 2);
    ctx.stroke();
  } else if (kind === 'stock-locked') {
    // Iconic classic Windows Vegas red X when passes are exhausted!
    const sz = Math.min(w, h) * 0.26;
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = Math.max(3.5, w * 0.09);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - sz, cy - sz);
    ctx.lineTo(cx + sz, cy + sz);
    ctx.moveTo(cx + sz, cy - sz);
    ctx.lineTo(cx - sz, cy + sz);
    ctx.stroke();
    ctx.lineCap = 'butt';
  } else if (kind === 'foundation') {
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.font = `700 ${Math.round(w * 0.36)}px "Georgia", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('A', cx, cy);
  }
  ctx.restore();
}

function drawHighlightFrame(x, y, w, h, color, dashed = false) {
  const r = Math.max(3, Math.round(w * 0.065));
  ctx.save();
  roundedRectPath(ctx, x - 2, y - 2, w + 4, h + 4, r + 1);
  ctx.strokeStyle = color;
  ctx.lineWidth = dashed ? 2 : 3;
  if (dashed) ctx.setLineDash([4, 3]);
  ctx.stroke();
  ctx.restore();
}

function isHiddenByDrag(zone, pile, index) {
  if (!drag || !drag.moved || progress.options.outlineDrag) return false;
  if (drag.source.zone !== zone || drag.source.pile !== pile) return false;
  if (zone === 'tableau') return index >= drag.source.index;
  return index === drag.source.index;
}

function isHiddenByFlight(zone, pile, index) {
  return flyingAnim.some(
    a => a.t >= 0 && a.hideTarget && a.hideTarget.zone === zone && a.hideTarget.pile === pile && a.hideTarget.index === index
  );
}

function renderStaticTable() {
  const theme = TABLE_THEMES[progress.options.tableTheme] || TABLE_THEMES[0];
  ctx.save();
  ctx.setTransform(layout.dpr, 0, 0, layout.dpr, 0, 0);

  // Classic solid green felt with subtle authentic vignette depth
  const bg = ctx.createRadialGradient(
    layout.w * 0.5,
    layout.h * 0.32,
    Math.min(layout.w, layout.h) * 0.1,
    layout.w * 0.5,
    layout.h * 0.5,
    Math.max(layout.w, layout.h) * 0.85
  );
  bg.addColorStop(0, theme.felt);
  bg.addColorStop(1, theme.feltDeep);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, layout.w, layout.h);

  const { cardW, cardH } = layout;

  // 1. Stock Pile (with authentic subtle stacked-deck thickness!)
  const sr = layout.stockRect;
  if (game.stock.length > 0) {
    const layers = Math.min(3, Math.ceil(game.stock.length / 8));
    for (let l = layers - 1; l >= 1; l--) {
      ctx.drawImage(atlas.getBack(progress.options.cardBack, 0), sr.x - l * 1.5, sr.y - l * 1.5, cardW, cardH);
    }
    ctx.drawImage(atlas.getBack(progress.options.cardBack, cardBackAnimStep), sr.x, sr.y, cardW, cardH);
  } else {
    const stockKind = game.waste.length === 0 ? 'empty' : canRecycleStock(game) ? 'stock-recycle' : 'stock-locked';
    drawEmptySlot(sr.x, sr.y, cardW, cardH, stockKind, theme);
  }

  // 2. Waste Pile (authentic 3-card horizontal fan in Draw 3!)
  const wasteRects = getWasteCardRects();
  for (const wr of wasteRects) {
    if (isHiddenByDrag('waste', 0, wr.index)) continue;
    ctx.drawImage(atlas.getFace(wr.card), wr.x, wr.y, cardW, cardH);
    if (selected && selected.zone === 'waste' && wr.isTop) {
      drawHighlightFrame(wr.x, wr.y, cardW, cardH, '#fde047');
    }
  }

  // 3. Four Foundation Piles
  for (let f = 0; f < 4; f++) {
    const fr = layout.foundations[f];
    const pile = game.foundations[f];
    if (pile.length === 0) {
      drawEmptySlot(fr.x, fr.y, cardW, cardH, 'foundation', theme);
    } else {
      let topIdx = pile.length - 1;
      if (isHiddenByDrag('foundation', f, topIdx) || isHiddenByFlight('foundation', f, topIdx)) {
        topIdx--;
      }
      if (topIdx < 0) {
        drawEmptySlot(fr.x, fr.y, cardW, cardH, 'foundation', theme);
      } else {
        ctx.drawImage(atlas.getFace(pile[topIdx]), fr.x, fr.y, cardW, cardH);
      }
      if (selected && selected.zone === 'foundation' && selected.pile === f) {
        drawHighlightFrame(fr.x, fr.y, cardW, cardH, '#fde047');
      }
    }
  }

  // 4. Seven Tableau Columns
  for (let col = 0; col < 7; col++) {
    const stack = game.tableau[col];
    const x = layout.tableauX[col];
    const ys = layout.tableauOffsets[col];

    if (stack.length === 0) {
      drawEmptySlot(x, layout.tabTopY, cardW, cardH, 'empty', theme);
      continue;
    }

    for (let i = 0; i < stack.length; i++) {
      if (isHiddenByDrag('tableau', col, i) || isHiddenByFlight('tableau', col, i)) continue;
      const entry = stack[i];
      const sprite = entry.faceUp ? atlas.getFace(entry.card) : atlas.getBack(progress.options.cardBack, 0);
      ctx.drawImage(sprite, x, ys[i], cardW, cardH);
    }

    if (selected && selected.zone === 'tableau' && selected.pile === col && selected.index < stack.length) {
      const sy = ys[selected.index];
      const sh = ys[stack.length - 1] - sy + cardH;
      drawHighlightFrame(x, sy, cardW, sh, '#fde047');
    }
  }

  ctx.restore();
}

function renderBoard() {
  if (!game) return;

  if (cascade.active || (game.won && cascade.trailCanvas)) {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    cascade.renderTo(ctx, canvas.width, canvas.height);
    ctx.restore();
    return;
  }

  renderStaticTable();

  ctx.save();
  ctx.setTransform(layout.dpr, 0, 0, layout.dpr, 0, 0);
  const { cardW, cardH } = layout;

  // Hint highlight pulse
  if (hintGlow && performance.now() < hintGlow.until) {
    const pulse = 0.55 + 0.45 * Math.sin(performance.now() * 0.015);
    const col = `rgba(253, 224, 71, ${pulse.toFixed(2)})`;
    if (hintGlow.kind === 'stock' || hintGlow.kind === 'recycle') {
      drawHighlightFrame(layout.stockRect.x, layout.stockRect.y, cardW, cardH, col);
    } else {
      const sr = rectForSource(hintGlow.source);
      const tr = rectForSource(hintGlow.target);
      if (sr) drawHighlightFrame(sr.x, sr.y, cardW, cardH, col);
      if (tr) drawHighlightFrame(tr.x, tr.y, cardW, cardH, '#38bdf8', true);
    }
  } else if (hintGlow) {
    hintGlow = null;
  }

  // Keyboard focus cursor
  if (kbActive && playing && !$('modal').open && !openDropdown) {
    const kr = rectForSource(kbFocus);
    if (kr) drawHighlightFrame(kr.x, kr.y, cardW, cardH, '#ffffff', true);
  }

  // Flying deal / foundation animations
  for (const a of flyingAnim) {
    if (a.t < 0) continue;
    const p = Math.min(1, a.t / a.dur);
    const ease = 1 - Math.pow(1 - p, 3);
    const cx = a.fromX + (a.toX - a.fromX) * ease;
    const cy = a.fromY + (a.toY - a.fromY) * ease;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.32)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.drawImage(atlas.getFace(a.card), cx, cy, cardW, cardH);
    ctx.restore();
  }

  // Active dragged card / stack (smooth cards OR authentic classic Windows XOR dotted outline drag!)
  if (drag && drag.moved) {
    const dx = drag.curX - drag.offsetX;
    const dy = drag.curY - drag.offsetY;
    const stackGap = Math.max(15, Math.round(cardH * 0.23));

    if (progress.options.outlineDrag) {
      // Classic Windows 95 Outline Dragging!
      const totalH = cardH + (drag.cards.length - 1) * stackGap;
      ctx.save();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      roundedRectPath(ctx, dx + 1, dy + 1, cardW - 2, totalH - 2, Math.max(3, Math.round(cardW * 0.065)));
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.42)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetX = 4;
      ctx.shadowOffsetY = 6;
      for (let i = 0; i < drag.cards.length; i++) {
        ctx.drawImage(atlas.getFace(drag.cards[i]), dx, dy + i * stackGap, cardW, cardH);
      }
      ctx.restore();
    }
  }

  ctx.restore();
}

// =========================================================================
// POINTER, CLICK, DOUBLE-CLICK, RIGHT-CLICK & KEYBOARD INTERACTION
// =========================================================================

function canvasPoint(e) {
  const rect = canvas.getBoundingClientRect();
  return { x: e.clientX - rect.left, y: e.clientY - rect.top };
}

canvas.addEventListener('contextmenu', e => {
  e.preventDefault();
  if (!playing || $('modal').open || openDropdown) return;
  const pt = canvasPoint(e);
  runRightClickAutoFoundations(hitTestPoint(pt.x, pt.y));
});

canvas.addEventListener('pointerdown', e => {
  if (e.button === 2) return; // Handled by contextmenu
  if (!playing || $('modal').open) return;
  closeDropdown();
  sound.unlockFromGesture();
  kbActive = false;

  if (cascade.active) {
    cascade.stop();
    openVictoryModal();
    return;
  }
  if (game.won) {
    openVictoryModal();
    return;
  }

  const pt = canvasPoint(e);
  const hit = hitTestPoint(pt.x, pt.y);
  if (!hit) {
    selected = null;
    return;
  }

  if (hit.zone === 'stock') {
    handleStockClick();
    return;
  }

  // If a card is already selected, try moving selected -> hit target!
  if (selected) {
    const target =
      hit.zone === 'foundation'
        ? { zone: 'foundation', pile: hit.pile }
        : hit.zone === 'tableau'
          ? { zone: 'tableau', pile: hit.pile }
          : null;
    const sameCard =
      selected.zone === hit.zone &&
      selected.pile === hit.pile &&
      selected.index === hit.index;

    if (target && !sameCard && canMove(game, selected, target)) {
      const fromRect = rectForSource(selected);
      const res = executeMove(game, selected, target);
      if (res.ok) {
        onMoveCommitted(res, { fromRect });
        return;
      }
    }
  }

  // Check if hit is a movable card / face-up stack
  let source = null;
  if (hit.zone === 'waste' && game.waste.length > 0) {
    source = { zone: 'waste', pile: 0, index: game.waste.length - 1 };
  } else if (hit.zone === 'foundation' && game.foundations[hit.pile].length > 0) {
    source = { zone: 'foundation', pile: hit.pile, index: game.foundations[hit.pile].length - 1 };
  } else if (hit.zone === 'tableau' && hit.index >= 0 && game.tableau[hit.pile][hit.index]?.faceUp) {
    source = { zone: 'tableau', pile: hit.pile, index: hit.index };
  }

  if (!source) {
    selected = null;
    return;
  }

  // Double-click / double-tap detection for instant foundation send
  const clickKey = `${source.zone}:${source.pile}:${source.index}`;
  const now = performance.now();
  const isDouble = lastClickInfo.key === clickKey && now - lastClickInfo.time < 380;
  lastClickInfo = { key: clickKey, time: now };

  if (isDouble && (source.zone === 'waste' || (source.zone === 'tableau' && source.index === game.tableau[source.pile].length - 1))) {
    const fromRect = rectForSource(source);
    const res = autoMoveCardToFoundation(game, source);
    if (res.ok) {
      lastClickInfo = { key: '', time: 0 };
      onMoveCommitted(res, { fromRect });
      return;
    }
  }

  // Prepare drag operation
  const cards =
    source.zone === 'waste'
      ? [game.waste[game.waste.length - 1]]
      : source.zone === 'foundation'
        ? [game.foundations[source.pile][game.foundations[source.pile].length - 1]]
        : game.tableau[source.pile].slice(source.index).map(e => e.card);

  drag = {
    source,
    cards,
    pointerId: e.pointerId,
    startX: pt.x,
    startY: pt.y,
    curX: pt.x,
    curY: pt.y,
    offsetX: pt.x - hit.rect.x,
    offsetY: pt.y - hit.rect.y,
    moved: false,
  };
  canvas.setPointerCapture?.(e.pointerId);
});

canvas.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.pointerId) return;
  const pt = canvasPoint(e);
  drag.curX = pt.x;
  drag.curY = pt.y;
  if (!drag.moved && Math.hypot(pt.x - drag.startX, pt.y - drag.startY) >= 5) {
    drag.moved = true;
    selected = null;
  }
});

function endPointerDrag(e) {
  if (!drag || (e && e.pointerId !== drag.pointerId)) return;
  const finished = drag;
  drag = null;

  if (finished.moved) {
    const target = findBestDropTarget(finished);
    if (target) {
      const res = executeMove(game, finished.source, target);
      if (res.ok) {
        onMoveCommitted(res);
        return;
      }
    }
    sound.playSfx('invalid');
  } else {
    // Pure tap / click: toggle selection!
    if (
      selected &&
      selected.zone === finished.source.zone &&
      selected.pile === finished.source.pile &&
      selected.index === finished.source.index
    ) {
      selected = null;
    } else {
      selected = finished.source;
    }
  }
}

canvas.addEventListener('pointerup', endPointerDrag);
canvas.addEventListener('pointercancel', () => {
  drag = null;
});

// Keyboard navigation across the whole classic Solitaire window
function moveKbCursor(dx, dy) {
  kbActive = true;
  const topSlots = [
    { zone: 'stock', pile: 0 },
    { zone: 'waste', pile: 0 },
    { zone: 'foundation', pile: 0 },
    { zone: 'foundation', pile: 1 },
    { zone: 'foundation', pile: 2 },
    { zone: 'foundation', pile: 3 },
  ];

  if (kbFocus.zone !== 'tableau') {
    const curTop = topSlots.findIndex(s => s.zone === kbFocus.zone && s.pile === kbFocus.pile);
    if (dy > 0) {
      const col = curTop <= 1 ? curTop : Math.min(6, curTop + 1);
      const stack = game.tableau[col];
      kbFocus = { zone: 'tableau', pile: col, index: Math.max(0, stack.length - 1) };
      return;
    }
    if (dx !== 0) {
      const next = (curTop + dx + topSlots.length) % topSlots.length;
      kbFocus = { ...topSlots[next], index: 0 };
    }
    return;
  }

  // In tableau
  const stack = game.tableau[kbFocus.pile];
  const firstUp = stack.findIndex(e => e.faceUp);
  if (dx !== 0) {
    const nextCol = (kbFocus.pile + dx + 7) % 7;
    const nextStack = game.tableau[nextCol];
    kbFocus = { zone: 'tableau', pile: nextCol, index: Math.max(0, nextStack.length - 1) };
  } else if (dy < 0) {
    if (firstUp >= 0 && kbFocus.index > firstUp) {
      kbFocus.index--;
    } else {
      const topIdx = kbFocus.pile <= 1 ? kbFocus.pile : Math.min(5, Math.max(2, kbFocus.pile - 1));
      kbFocus = { ...topSlots[topIdx], index: 0 };
    }
  } else if (dy > 0) {
    if (kbFocus.index < stack.length - 1) kbFocus.index++;
  }
}

function activateKbFocus() {
  if (kbFocus.zone === 'stock') {
    handleStockClick();
    return;
  }
  if (selected) {
    const target =
      kbFocus.zone === 'foundation'
        ? { zone: 'foundation', pile: kbFocus.pile }
        : kbFocus.zone === 'tableau'
          ? { zone: 'tableau', pile: kbFocus.pile }
          : null;
    if (target && canMove(game, selected, target)) {
      const fromRect = rectForSource(selected);
      const res = executeMove(game, selected, target);
      if (res.ok) {
        onMoveCommitted(res, { fromRect });
        return;
      }
    }
    selected = null;
    return;
  }
  if (kbFocus.zone === 'waste' && game.waste.length > 0) {
    selected = { zone: 'waste', pile: 0, index: game.waste.length - 1 };
  } else if (kbFocus.zone === 'foundation' && game.foundations[kbFocus.pile].length > 0) {
    selected = { zone: 'foundation', pile: kbFocus.pile, index: game.foundations[kbFocus.pile].length - 1 };
  } else if (kbFocus.zone === 'tableau' && game.tableau[kbFocus.pile][kbFocus.index]?.faceUp) {
    selected = { zone: 'tableau', pile: kbFocus.pile, index: kbFocus.index };
  }
}

window.addEventListener('keydown', e => {
  if ($('modal').open) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
    }
    return;
  }
  if (platformPaused || privacyPaused) return;
  if (openDropdown && e.key === 'Escape') {
    e.preventDefault();
    closeDropdown();
    return;
  }
  if (!playing) return;

  if (cascade.active && (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape')) {
    e.preventDefault();
    cascade.stop();
    openVictoryModal();
    return;
  }

  if (e.key === 'F2') {
    e.preventDefault();
    handleNewDeal();
  } else if (e.key === 'F1') {
    e.preventDefault();
    openHelpModal();
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
    e.preventDefault();
    handleUndo();
  } else if (!e.ctrlKey && !e.metaKey && !e.altKey) {
    const k = e.key.toLowerCase();
    if (k === 'u') {
      e.preventDefault();
      handleUndo();
    } else if (k === 'h') {
      e.preventDefault();
      handleHint();
    } else if (k === 'm') {
      e.preventDefault();
      sound.unlockFromGesture();
      sound.toggleMute();
      updateAudioState();
    } else if (k === 'f') {
      e.preventDefault();
      const src =
        selected ||
        (kbFocus.zone === 'waste' && game.waste.length > 0
          ? { zone: 'waste', pile: 0, index: game.waste.length - 1 }
          : kbFocus.zone === 'tableau' && game.tableau[kbFocus.pile].length > 0
            ? { zone: 'tableau', pile: kbFocus.pile, index: game.tableau[kbFocus.pile].length - 1 }
            : null);
      if (src) {
        const fromRect = rectForSource(src);
        const res = autoMoveCardToFoundation(game, src);
        if (res.ok) onMoveCommitted(res, { fromRect });
      }
    } else if (e.key === 'Escape') {
      selected = null;
      kbActive = false;
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      moveKbCursor(-1, 0);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      moveKbCursor(1, 0);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      moveKbCursor(0, -1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      moveKbCursor(0, 1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      if (document.activeElement === canvas || document.activeElement === document.body) {
        e.preventDefault();
        sound.unlockFromGesture();
        activateKbFocus();
      }
    }
  }
});

// =========================================================================
// CLASSIC WINDOWS DROPDOWN MENUS, HUD & DIALOGS
// =========================================================================

function updateHud() {
  if (!game) return;
  const modeLabel =
    game.scoring === 'vegas'
      ? `Vegas ${game.drawCount === 3 ? 'Draw 3' : 'Draw 1'}`
      : game.drawCount === 3
        ? 'Draw 3'
        : 'Draw 1';
  $('status-mode').textContent = modeLabel;
  $('status-moves').textContent = `Moves: ${game.moves}`;
  $('status-score').textContent = `Score: ${fmtScore(game.score, game.scoring)}`;
  $('status-time').textContent = game.timed ? `Time: ${game.elapsedSec}` : 'Untimed';

  const canUndo = playing && !game.won && game.undoStack.length > 0 && !cascade.active;
  $('btn-undo').disabled = !canUndo;
  $('mi-undo').disabled = !canUndo;

  const autoReady = playing && canAutoComplete(game) && !autoCompleting;
  $('btn-autocomplete').hidden = !autoReady;
  $('mi-autocomplete').hidden = !autoReady;
}

function renderWelcomeFanCanvas() {
  const cv = $('welcome-fan-canvas');
  if (!cv) return;
  const fctx = cv.getContext('2d');
  fctx.clearRect(0, 0, cv.width, cv.height);
  const cw = 54;
  const ch = Math.round(cw / CARD_ASPECT);
  const sampleCards = [
    { back: true, rot: -0.26, x: 26, y: 18 },
    { card: 0, rot: -0.1, x: 58, y: 12 }, // Ace of Spades
    { card: 25, rot: 0.08, x: 96, y: 12 }, // King of Hearts
    { card: 50, rot: 0.24, x: 132, y: 18 }, // Queen of Diamonds
  ];
  for (const item of sampleCards) {
    fctx.save();
    fctx.translate(item.x + cw * 0.5, item.y + ch * 0.5);
    fctx.rotate(item.rot);
    fctx.shadowColor = 'rgba(0,0,0,0.4)';
    fctx.shadowBlur = 5;
    fctx.shadowOffsetY = 2;
    if (item.back) drawCardBack(fctx, progress.options.cardBack, -cw * 0.5, -ch * 0.5, cw, ch, 0);
    else drawCardFace(fctx, item.card, -cw * 0.5, -ch * 0.5, cw, ch);
    fctx.restore();
  }
}

function updateTitleScreenUI() {
  const rec = recordsFromState(progress);
  $('ws-wins').textContent = fmt(rec.wins);
  $('ws-score').textContent = fmt(rec.score);
  $('ws-streak').textContent = fmt(rec.streak);

  const curMode = modeForOptions(progress.options.scoring, progress.options.drawCount);
  document.querySelectorAll('input[name="title-mode"]').forEach(el => {
    el.checked = el.value === curMode;
  });

  const resumable = !!(progress.deal && progress.deal.moves > 0 && !progress.deal.won);
  $('btn-start-play').textContent = resumable ? 'Resume Hand' : 'Deal & Play';
  $('btn-start-new').hidden = !resumable;
  renderWelcomeFanCanvas();
}

function closeDropdown() {
  if (!openDropdown) return;
  openDropdown.menu.hidden = true;
  openDropdown.trigger.setAttribute('aria-expanded', 'false');
  openDropdown = null;
  updateAudioState();
}

function toggleDropdown(triggerId, menuId) {
  const trigger = $(triggerId);
  const menu = $(menuId);
  if (openDropdown && openDropdown.menu === menu) {
    closeDropdown();
    return;
  }
  closeDropdown();
  menu.hidden = false;
  trigger.setAttribute('aria-expanded', 'true');
  openDropdown = { trigger, menu };
  updateAudioState();
}

function openModal(title, bodyEl, footerButtons) {
  closeDropdown();
  lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  $('modal-title').textContent = title;
  const body = $('modal-body');
  body.innerHTML = '';
  body.append(bodyEl);
  const footer = $('modal-footer');
  footer.innerHTML = '';
  for (const cfg of footerButtons) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `win-btn ${cfg.primary ? 'win-btn-default' : ''}`;
    if (cfg.id) btn.id = cfg.id;
    btn.textContent = cfg.label;
    btn.addEventListener('click', cfg.onClick);
    footer.append(btn);
  }
  const dlg = $('modal');
  if (!dlg.open) dlg.showModal();
  updateAudioState();
  (footer.querySelector('.win-btn-default') || footer.querySelector('button') || $('modal-close'))?.focus();
}

function closeModal() {
  const dlg = $('modal');
  if (dlg.open) dlg.close();
  updateAudioState();
  if (lastFocus && lastFocus.isConnected) lastFocus.focus();
  else canvas.focus();
}

function openOptionsModal() {
  sound.unlockFromGesture();
  analytics.track('feature_used', { feature: 'settings' });
  const draft = { ...progress.options };

  const wrap = document.createElement('div');
  wrap.className = 'opt-list';
  wrap.innerHTML = `
    <div class="opt-two-col">
      <fieldset class="win-group">
        <legend>Draw</legend>
        <div class="opt-list">
          <label class="opt-row"><input type="radio" name="opt-draw" value="1" ${draft.drawCount === 1 ? 'checked' : ''}> Draw one</label>
          <label class="opt-row"><input type="radio" name="opt-draw" value="3" ${draft.drawCount === 3 ? 'checked' : ''}> Draw three</label>
        </div>
      </fieldset>
      <fieldset class="win-group">
        <legend>Scoring</legend>
        <div class="opt-list">
          <label class="opt-row"><input type="radio" name="opt-scoring" value="standard" ${draft.scoring === 'standard' ? 'checked' : ''}> Standard</label>
          <label class="opt-row"><input type="radio" name="opt-scoring" value="vegas" ${draft.scoring === 'vegas' ? 'checked' : ''}> Vegas</label>
          <label class="opt-row"><input type="radio" name="opt-scoring" value="none" ${draft.scoring === 'none' ? 'checked' : ''}> None</label>
        </div>
      </fieldset>
    </div>

    <fieldset class="win-group">
      <legend>Classic Behavior</legend>
      <div class="opt-two-col">
        <label class="opt-row"><input type="checkbox" id="opt-timed" ${draft.timed ? 'checked' : ''}> Timed game</label>
        <label class="opt-row"><input type="checkbox" id="opt-status" ${draft.statusBar ? 'checked' : ''}> Status bar</label>
        <label class="opt-row"><input type="checkbox" id="opt-outline" ${draft.outlineDrag ? 'checked' : ''}> Outline dragging</label>
        <label class="opt-row"><input type="checkbox" id="opt-cumul" ${draft.cumulative ? 'checked' : ''}> Cumulative Vegas score</label>
      </div>
    </fieldset>

    <fieldset class="win-group">
      <legend>Table Felt Theme</legend>
      <div class="theme-swatches" id="opt-themes"></div>
    </fieldset>

    <fieldset class="win-group">
      <legend>Audio &amp; Music</legend>
      <div class="opt-list">
        <label class="opt-row"><input type="checkbox" id="opt-mute" ${sound.prefs.muted ? 'checked' : ''}> Mute all audio</label>
        <label class="slider-row"><span>Music Volume</span><input type="range" id="opt-music" min="0" max="100" value="${Math.round(sound.prefs.music * 100)}"><span id="opt-music-val">${Math.round(sound.prefs.music * 100)}%</span></label>
        <label class="slider-row"><span>Sound Effects</span><input type="range" id="opt-sfx" min="0" max="100" value="${Math.round(sound.prefs.sfx * 100)}"><span id="opt-sfx-val">${Math.round(sound.prefs.sfx * 100)}%</span></label>
      </div>
    </fieldset>
  `;

  const swatchHost = wrap.querySelector('#opt-themes');
  const renderSwatches = () => {
    swatchHost.innerHTML = '';
    for (const th of TABLE_THEMES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'swatch-btn';
      btn.setAttribute('aria-pressed', String(draft.tableTheme === th.id));
      btn.innerHTML = `<span class="swatch-dot" style="background:${th.felt}"></span><span>${th.name}</span>`;
      btn.addEventListener('click', () => {
        draft.tableTheme = th.id;
        renderSwatches();
      });
      swatchHost.append(btn);
    }
  };
  renderSwatches();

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
    sound.playSfx('flip');
  });

  openModal('Options', wrap, [
    {
      id: 'btn-opt-ok',
      label: 'OK',
      primary: true,
      onClick: () => {
        const nextDraw = Number(wrap.querySelector('input[name="opt-draw"]:checked')?.value) === 3 ? 3 : 1;
        const nextScoring = wrap.querySelector('input[name="opt-scoring"]:checked')?.value || 'standard';
        const nextTimed = wrap.querySelector('#opt-timed').checked;
        const rulesChanged =
          nextDraw !== progress.options.drawCount ||
          nextScoring !== progress.options.scoring ||
          nextTimed !== progress.options.timed;

        progress.options.drawCount = nextDraw;
        progress.options.scoring = nextScoring;
        progress.options.timed = nextTimed;
        progress.options.statusBar = wrap.querySelector('#opt-status').checked;
        progress.options.outlineDrag = wrap.querySelector('#opt-outline').checked;
        progress.options.cumulative = wrap.querySelector('#opt-cumul').checked;
        progress.options.tableTheme = draft.tableTheme;
        progress.mode = modeForOptions(progress.options.scoring, progress.options.drawCount);

        applyTheme();
        closeModal();
        if (rulesChanged && playing) {
          handleNewDeal();
        } else {
          updateTitleScreenUI();
          updateHud();
          void persist();
        }
      },
    },
    { label: 'Cancel', onClick: () => closeModal() },
  ]);
}

function openDeckModal() {
  sound.unlockFromGesture();
  let chosen = progress.options.cardBack;

  const wrap = document.createElement('div');
  const grid = document.createElement('div');
  grid.className = 'deck-grid';
  grid.setAttribute('role', 'group');
  grid.setAttribute('aria-label', 'Classic card backs');

  const buttons = [];
  for (const back of CARD_BACKS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'deck-card-btn';
    btn.dataset.backId = String(back.id);
    btn.setAttribute('aria-pressed', String(chosen === back.id));
    btn.title = back.desc;

    const preview = document.createElement('canvas');
    preview.width = 128;
    preview.height = 172;
    const pctx = preview.getContext('2d');
    pctx.scale(2, 2);
    drawCardBack(pctx, back.id, 0, 0, 64, 86, 0.25);

    const lbl = document.createElement('span');
    lbl.textContent = back.name;
    btn.append(preview, lbl);

    btn.addEventListener('click', () => {
      chosen = back.id;
      for (const b of buttons) {
        b.setAttribute('aria-pressed', String(Number(b.dataset.backId) === chosen));
      }
      sound.playSfx('flip');
    });
    buttons.push(btn);
    grid.append(btn);
  }
  wrap.append(grid);

  openModal('Select Card Back', wrap, [
    {
      id: 'btn-deck-ok',
      label: 'OK',
      primary: true,
      onClick: () => {
        const changed = chosen !== progress.options.cardBack;
        progress.options.cardBack = chosen;
        atlas.backs.clear();
        renderWelcomeFanCanvas();
        renderBoard();
        if (changed) {
          analytics.track('solitaire_action', {
            mode: progress.mode,
            action: 'card_back',
            choice: chosen,
          });
          void persist();
        }
        closeModal();
      },
    },
    { label: 'Cancel', onClick: () => closeModal() },
  ]);
}

function openStatsModal() {
  const st = progress.stats;
  const rec = recordsFromState(progress);
  const winPct = st.gamesPlayed > 0 ? Math.round((st.gamesWon / st.gamesPlayed) * 100) : 0;

  const wrap = document.createElement('div');
  wrap.className = 'stats-grid';
  const rows = [
    ['Games Played', fmt(st.gamesPlayed)],
    ['Games Won', `${fmt(st.gamesWon)} (${winPct}%)`],
    ['Best Standard Score', fmt(rec.score)],
    ['Best Draw 3 Score', fmt(st.bestDraw3Score)],
    ['Current Win Streak', fmt(st.currentStreak)],
    ['Longest Win Streak', fmt(rec.streak)],
    ['Fastest Win Time', st.fastestWinSec > 0 ? fmtTime(st.fastestWinSec) : '—'],
    ['Best Vegas Bankroll', `$${fmt(rec.vegas)}`],
    ['Draw 1 / Draw 3 Wins', `${fmt(st.draw1Wins)} / ${fmt(st.draw3Wins)}`],
    ['Vegas Bankroll (Current)', fmtScore(st.vegasBankroll, 'vegas')],
  ];
  for (const [k, v] of rows) {
    const box = document.createElement('div');
    box.className = 'stat-box';
    box.innerHTML = `<span>${k}</span><strong>${v}</strong>`;
    wrap.append(box);
  }

  openModal('Statistics', wrap, [
    { label: 'Close', primary: true, onClick: () => closeModal() },
  ]);
}

function openHelpModal() {
  const wrap = document.createElement('div');
  wrap.className = 'opt-list';
  wrap.innerHTML = `
    <div class="help-section">
      <h3>Objective</h3>
      <p>Build all four Foundation piles up by suit from Ace to King (A, 2, 3… Q, K). Clear all 52 cards to trigger the classic bouncing card trail celebration!</p>
    </div>
    <div class="help-section">
      <h3>Klondike Rules</h3>
      <ul>
        <li><strong>Tableau:</strong> Build downward in alternating colors (red on black, black on red). Only a King (or King-headed stack) can fill an empty column.</li>
        <li><strong>Stock &amp; Waste:</strong> Click the deck to deal 1 or 3 cards. In Draw 3, only the rightmost fanned card is playable.</li>
        <li><strong>Controls:</strong> Drag cards smoothly, tap-to-select &amp; tap-to-place, <strong>double-click</strong> a card to send it to its foundation, or <strong>right-click</strong> anywhere on the felt to sweep eligible cards to foundations.</li>
      </ul>
    </div>
    <div class="help-section">
      <h3>Classic Windows Scoring</h3>
      <ul>
        <li><strong>Standard:</strong> Waste → Tableau (+5), To Foundation (+10), Reveal face-down card (+5), Foundation → Tableau (-15), Timed (-2 every 10s; Win Bonus = floor(700,000 / max(30, sec))).</li>
        <li><strong>Vegas:</strong> Buy-in -$52 per deal, +$5 for every card placed on a Foundation. Draw 1 allows 1 pass; Draw 3 allows 3 passes.</li>
      </ul>
    </div>
    <div class="help-section">
      <h3>Keyboard Shortcuts</h3>
      <ul>
        <li><strong>Arrow Keys + Enter/Space:</strong> Navigate &amp; move cards · <strong>F:</strong> Send to Foundation</li>
        <li><strong>Ctrl+Z / U:</strong> Undo · <strong>H:</strong> Hint · <strong>F2:</strong> Deal · <strong>M:</strong> Mute · <strong>Esc:</strong> Close</li>
      </ul>
    </div>
  `;
  openModal('How to Play Classic Solitaire', wrap, [
    { label: 'OK', primary: true, onClick: () => closeModal() },
  ]);
}

function openAboutModal() {
  const wrap = document.createElement('div');
  wrap.className = 'opt-list';
  wrap.innerHTML = `
    <div class="welcome-hero">
      <img src="./assets/icon.svg" alt="" width="48" height="48">
      <div class="welcome-copy">
        <h1>Classic Solitaire</h1>
        <p>A faithful browser tribute to classic Windows Klondike Solitaire with crisp 71:96 cards, 12 nostalgic card backs, original parlour lounge audio, cloud saves, and the iconic bouncing card cascade.</p>
      </div>
    </div>
  `;
  openModal('About Solitaire', wrap, [
    { label: 'OK', primary: true, onClick: () => closeModal() },
  ]);
}

function openVictoryModal() {
  $('cascade-banner').hidden = true;
  const rec = recordsFromState(progress);
  const bonusStr = game.timeBonus > 0 ? `+${fmt(game.timeBonus)} pts` : '—';

  const wrap = document.createElement('div');
  wrap.className = 'opt-list';
  wrap.innerHTML = `
    <div class="victory-banner">
      <h2>Congratulations — You Win!</h2>
      <p>All 52 cards stacked cleanly to the four foundations.</p>
    </div>
    <div class="stats-grid">
      <div class="stat-box"><span>Final Score</span><strong>${fmtScore(game.score, game.scoring)}</strong></div>
      <div class="stat-box"><span>Time Bonus</span><strong>${bonusStr}</strong></div>
      <div class="stat-box"><span>Elapsed Time</span><strong>${fmtTime(game.elapsedSec)}</strong></div>
      <div class="stat-box"><span>Total Moves</span><strong>${fmt(game.moves)}</strong></div>
      <div class="stat-box"><span>Career Wins</span><strong>${fmt(rec.wins)}</strong></div>
      <div class="stat-box"><span>Win Streak</span><strong>${fmt(progress.stats.currentStreak)} (Best ${fmt(rec.streak)})</strong></div>
    </div>
  `;

  openModal('Solitaire — Victory!', wrap, [
    {
      id: 'btn-win-cascade',
      label: 'Replay Cascade',
      onClick: () => {
        closeModal();
        startVictoryCascade({ alreadyRecorded: true });
      },
    },
    {
      id: 'btn-win-deal',
      label: 'Deal Again',
      primary: true,
      onClick: () => {
        closeModal();
        handleNewDeal();
      },
    },
  ]);
}

function openLeaderboards() {
  sound.unlockFromGesture();
  if (rankings) {
    analytics.track('feature_used', { feature: 'leaderboard' });
    rankings.open('solitaire');
  } else {
    showToast('Leaderboards require the More AI Slop arcade connection.');
  }
}

function executeMenuCommand(cmd) {
  closeDropdown();
  if (cmd === 'deal') handleNewDeal();
  else if (cmd === 'replay') handleNewDeal({ replay: true });
  else if (cmd === 'undo') handleUndo();
  else if (cmd === 'hint') handleHint();
  else if (cmd === 'autocomplete') startAutoComplete();
  else if (cmd === 'deck') openDeckModal();
  else if (cmd === 'options') openOptionsModal();
  else if (cmd === 'stats') openStatsModal();
  else if (cmd === 'leaderboards') openLeaderboards();
  else if (cmd === 'help') openHelpModal();
  else if (cmd === 'about') openAboutModal();
}

// =========================================================================
// WIRE UI CONTROLS & LIFECYCLE LISTENERS
// =========================================================================

$('menu-game-btn').addEventListener('click', e => {
  e.stopPropagation();
  toggleDropdown('menu-game-btn', 'menu-game');
});
$('menu-help-btn').addEventListener('click', e => {
  e.stopPropagation();
  toggleDropdown('menu-help-btn', 'menu-help');
});
document.querySelectorAll('.win-dropdown [data-cmd]').forEach(btn => {
  btn.addEventListener('click', () => executeMenuCommand(btn.dataset.cmd));
});
window.addEventListener('pointerdown', e => {
  if (openDropdown && !openDropdown.menu.contains(e.target) && !openDropdown.trigger.contains(e.target)) {
    closeDropdown();
  }
});

$('btn-deal').addEventListener('click', () => handleNewDeal());
$('btn-undo').addEventListener('click', () => handleUndo());
$('btn-hint').addEventListener('click', () => handleHint());
$('btn-deck').addEventListener('click', () => openDeckModal());
$('btn-options').addEventListener('click', () => openOptionsModal());
$('btn-autocomplete').addEventListener('click', () => startAutoComplete());
$('btn-leaderboards').addEventListener('click', () => openLeaderboards());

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

$('btn-cascade-results').addEventListener('click', () => {
  cascade.stop();
  openVictoryModal();
});
$('btn-cascade-deal').addEventListener('click', () => {
  handleNewDeal();
});

document.querySelectorAll('input[name="title-mode"]').forEach(el => {
  el.addEventListener('change', () => {
    const val = el.value;
    progress.options.scoring = val.startsWith('vegas') ? 'vegas' : 'standard';
    progress.options.drawCount = val.endsWith('3') ? 3 : 1;
    progress.mode = modeForOptions(progress.options.scoring, progress.options.drawCount);
  });
});

$('btn-start-play').addEventListener('click', () => {
  const resumable = !!(progress.deal && progress.deal.moves > 0 && !progress.deal.won);
  if (resumable) resumeExistingHand();
  else handleNewDeal({ fromTitle: true });
});
$('btn-start-new').addEventListener('click', () => handleNewDeal({ fromTitle: true }));
$('btn-title-deck').addEventListener('click', () => openDeckModal());
$('btn-title-help').addEventListener('click', () => openHelpModal());

$('modal-close').addEventListener('click', () => closeModal());
$('modal').addEventListener('cancel', e => {
  e.preventDefault();
  closeModal();
});

// Silence audio & pause timers when hidden/unfocused or when shared Privacy panel opens
const handleFocusChange = () => {
  drag = null;
  updateAudioState();
  if (document.hidden && playing) {
    checkpointScores(false);
    void persist();
  }
};
document.addEventListener('visibilitychange', handleFocusChange);
window.addEventListener('blur', handleFocusChange);
window.addEventListener('focus', () => updateAudioState());
window.addEventListener('pagehide', () => {
  checkpointScores(false);
});

// Observe shared Analytics Privacy shadow panel so opening Privacy silences audio & pauses timer
const privacyPoll = setInterval(() => {
  const host = document.querySelector('[data-arcade-analytics]');
  const panel = host?.shadowRoot?.querySelector('.consent-panel');
  const next = Boolean(panel && !panel.hidden);
  if (next !== privacyPaused) {
    privacyPaused = next;
    updateAudioState();
  }
}, 200);
window.addEventListener('beforeunload', () => clearInterval(privacyPoll));

const resizeObs = new ResizeObserver(() => resizeCanvas());
resizeObs.observe($('table-stage'));
window.addEventListener('resize', resizeCanvas);

// =========================================================================
// MAIN ANIMATION LOOP
// =========================================================================

let lastFrameTime = performance.now();

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, Math.max(0.001, (now - lastFrameTime) / 1000));
  lastFrameTime = now;

  // Classic subtle card-back micro-animation on Stock pile (e.g., Palm sun glint / Castle bats)
  cardBackAnimTimer += dt;
  if (cardBackAnimTimer >= 0.42) {
    cardBackAnimTimer = 0;
    cardBackAnimStep = (cardBackAnimStep + 1) % 8;
  }

  // Advance flying card animations
  if (flyingAnim.length > 0) {
    for (let i = flyingAnim.length - 1; i >= 0; i--) {
      flyingAnim[i].t += dt;
      if (flyingAnim[i].t >= flyingAnim[i].dur) flyingAnim.splice(i, 1);
    }
  }

  // Active gameplay timer & auto-complete stepper
  if (active()) {
    if (game.started) {
      secondAccum += dt;
      if (secondAccum >= 1) {
        const whole = Math.floor(secondAccum);
        secondAccum -= whole;
        for (let i = 0; i < whole; i++) tickSecond(game);
        updateHud();
      }
    }

    if (autoCompleting && !game.won) {
      autoCompleteCooldown -= dt;
      if (autoCompleteCooldown <= 0) {
        autoCompleteCooldown = 0.085;
        const step = nextAutoCompleteStep(game);
        if (step) {
          onMoveCommitted(step, { fromRect: rectForSource(step.source) });
        } else {
          autoCompleting = false;
          updateHud();
        }
      }
    }
  }

  // Iconic bouncing card waterfall victory cascade!
  if (cascade.active && !document.hidden && !$('modal').open && !platformPaused && !privacyPaused) {
    cascade.step(dt, atlas);
  }

  renderBoard();
}

// =========================================================================
// DIAGNOSTICS & QA TEST HOOKS
// =========================================================================

export function inspect() {
  return {
    playing,
    active: active(),
    identityLoading,
    mode: progress.mode,
    options: { ...progress.options },
    score: game?.score ?? 0,
    timeBonus: game?.timeBonus ?? 0,
    elapsedSec: game?.elapsedSec ?? 0,
    moves: game?.moves ?? 0,
    won: Boolean(game?.won),
    stockCount: game?.stock?.length ?? 0,
    wasteCount: game?.waste?.length ?? 0,
    foundationCounts: game ? game.foundations.map(f => f.length) : [0, 0, 0, 0],
    canAutoComplete: canAutoComplete(game),
    cascade: {
      active: cascade.active,
      finished: cascade.finished,
      stampsCount: cascade.stampsCount,
      cardsLaunched: cascade.cardsLaunched,
      cardsFinished: cascade.cardsFinished,
      bounces: cascade.bounces,
    },
    saveState: saves?.state?.kind || 'guest',
    records: recordsFromState(syncProgressFromGame()),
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

export function renderAudioDiagnostic() {
  return sound.renderDiagnosticSample(2.0);
}

// Deterministic QA helper: loads a legal 1-move-to-victory hand so browser/cloud tests can exercise real victory & cascade
export function loadNearlyWonDealForQA() {
  cascade.stop();
  $('cascade-banner').hidden = true;
  autoCompleting = false;
  game = createNearlyWonDeal({
    drawCount: progress.options.drawCount,
    scoring: progress.options.scoring,
    timed: progress.options.timed,
  });
  playing = true;
  $('title-screen').hidden = true;
  if (!runStarted) {
    analytics.start(progress.mode);
    runStarted = true;
  }
  computeLayout();
  updateHud();
  renderBoard();
  return inspect();
}

export function completeLastMoveForQA() {
  if (!game || game.won) return inspect();
  const src = { zone: 'tableau', pile: 0, index: game.tableau[0].length - 1 };
  const res = autoMoveCardToFoundation(game, src);
  if (res.ok) onMoveCommitted(res, { fromRect: rectForSource(src) });
  return inspect();
}

// Bootstrap
applyTheme();
updateTitleScreenUI();
updateHud();
updateAudioState();
analytics.loaded();
void connectPlatform();
requestAnimationFrame(frame);
