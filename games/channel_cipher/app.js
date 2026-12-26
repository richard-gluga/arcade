// Main game controller for The Channel Cipher.
// Coordinates state, realistic transit, panoramic scenes, puzzles, trivia, audio, saves, scores, and analytics.

import { emptyState, validState, computeScore, recordsFromState, LOCATIONS } from './contract.js';
import { DESTINATIONS, DEST_BY_ID, REGIONS, CIPHER_STAMPS } from './data-world.js';
import { SPOTS, SPOTS_BY_LOC } from './data-spots.js';
import { getRoutes, spendFunds, canAfford, formatMoney, formatClock, timeOfDayLabel, regionCurrency } from './transit.js';
import { PUZZLE_DEFS, FINALE_STEPS } from './puzzles.js';
import { createMapView } from './map.js';
import { createSceneView } from './scene.js';
import * as audio from './audio.js';
import { connect } from './account.js';
import { icon } from './icons.js';
import {
  nextMysteryLead,
  renderJourneyPlanner,
  renderSpotDialog,
  renderGuideDialog,
  renderPuzzleDialog,
  renderCasebookDialog,
  renderPassportDialog,
  renderFinaleDialog,
  renderHelpDialog,
  renderSettingsDialog,
  renderHintDialog,
} from './views.js';

const $ = (id) => document.getElementById(id);

export const state = emptyState();

let viewMode = 'home'; // 'home' | 'scene' | 'map'
let selectedMapLoc = 'eiffel';
let mapRegion = 'paris';
let activeDialog = null; // null | { type, ... }
let returnFocusEl = null;
let sharedOverlayOpen = false;
let traveling = false;
let saveStatusText = 'Loading…';
let toastTimer = null;
let startedRun = false;

function syncBest() {
  state.best = recordsFromState(state);
}

function showToast(msg) {
  const el = $('toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 3400);
}

const mapView = createMapView({
  wrap: $('mapInner'),
  scroller: $('mapStage'),
  canvas: $('mapCanvas'),
  pinsEl: $('mapPins'),
  onSelect: (locId) => {
    audio.unlock();
    audio.sfx('click');
    selectedMapLoc = locId;
    renderAll();
  },
});

const sceneView = createSceneView({
  panEl: $('scenePan'),
  sceneEl: $('sceneCanvasWrap'),
  imgEl: $('scenePainting'),
  fxCanvas: $('sceneFx'),
  spotsEl: $('sceneSpots'),
  edgesEl: $('sceneEdges'),
  onSpot: (spot) => {
    audio.unlock();
    inspectSpot(spot);
  },
});

export const account = connect({
  state: () => {
    syncBest();
    return structuredClone(state);
  },
  hasProgress: () => state.phase !== 'new',
  restore: (snap, opts = {}) => {
    const next = validState(snap) ? structuredClone(snap) : emptyState();
    Object.assign(state, next);
    selectedMapLoc = state.loc;
    mapRegion = state.region;
    audio.setRegion(state.region);
    if (opts.reset) {
      startedRun = false;
      closeDialog(false);
      viewMode = 'home';
    }
    renderAll();
  },
  active: () => viewMode !== 'home' && !activeDialog && !sharedOverlayOpen && !traveling,
  overlay: (open) => {
    sharedOverlayOpen = open;
    audio.updateMix(sharedOverlayOpen, !!activeDialog);
  },
  status: (text) => {
    saveStatusText = text;
    const el = $('saveStatusBadge');
    if (el) el.textContent = text;
  },
});

function persist(immediate = false) {
  syncBest();
  account.save(immediate);
}

function advanceTime(mins) {
  let total = state.minute + mins;
  while (total >= 1440) {
    total -= 1440;
    state.day = Math.min(99, state.day + 1);
  }
  state.minute = total;
}

function updateMuteButtons() {
  for (const id of ['homeMuteBtn', 'hudMuteBtn']) {
    const btn = $(id);
    if (!btn) continue;
    btn.innerHTML = icon(audio.prefs.mute ? 'muted' : 'sound');
    btn.title = audio.prefs.mute ? 'Unmute' : 'Mute';
    btn.setAttribute('aria-label', audio.prefs.mute ? 'Unmute audio' : 'Mute audio');
  }
}

function renderHome() {
  const hasSave = state.phase !== 'new';
  $('playBtn').textContent = hasSave ? 'Start Fresh Journey' : 'Begin Cross-Channel Journey';
  $('resumeBtn').hidden = !hasSave;
  if (hasSave) {
    const dest = DEST_BY_ID[state.loc];
    $('resumeBtn').textContent = `Resume · Day ${state.day} (${dest.short})`;
  }
  $('homeStats').textContent = hasSave
    ? `Progress: ${state.visited.length}/${LOCATIONS.length} stops · ${state.stamps.length}/6 Cipher Stamps · ${computeScore(state).toLocaleString()} pts`
    : '27 Real Destinations · 108 Interactive Hotspots · 8 Tactile Puzzles · Realistic Public Transport';
}

function renderHud() {
  const dest = DEST_BY_ID[state.loc];
  const reg = REGIONS[state.region];
  $('hudPlace').textContent = dest.short;
  $('hudRegion').textContent = `${reg.name} · Day ${state.day} · ${formatClock(state.minute)} (${timeOfDayLabel(state.minute)})`;
  $('hudFunds').textContent = `${formatMoney(state.eurCents, 'EUR')} · ${formatMoney(state.gbpPence, 'GBP')}`;
  $('hudEnergy').textContent = `${state.energy}%`;
  $('hudEnergyFill').style.width = `${state.energy}%`;
  $('hudStamps').textContent = `${state.stamps.length}/6`;
  $('hudScore').textContent = computeScore(state).toLocaleString();

  const toggleBtn = $('toggleViewBtn');
  toggleBtn.innerHTML = viewMode === 'map' ? `${icon('eye')} Scene` : `${icon('map')} Map`;
  toggleBtn.setAttribute('aria-label', viewMode === 'map' ? 'Switch to panoramic scene view' : 'Switch to interactive transit map');

  const lead = nextMysteryLead(state);
  $('dockObjective').textContent = lead.title;

  const spotsHere = SPOTS_BY_LOC[state.loc] || [];
  const foundHere = spotsHere.filter((sp) => state.spots.includes(sp.id)).length;
  $('guideBtn').innerHTML = `${icon('trivia')} Sights &amp; Trivia (${foundHere}/4)`;

  const readyFinale = state.stamps.length === CIPHER_STAMPS.length && state.phase !== 'solved';
  $('casebookBtn').classList.toggle('pulse-gold', readyFinale);
  $('casebookBtn').innerHTML = `${icon('book')} ${readyFinale ? 'Solve Vault!' : `Casebook (${state.stamps.length}/6)`}`;
}

function renderMapTabs() {
  const tabs = $('regionTabs');
  tabs.querySelectorAll('[data-region]').forEach((btn) => {
    const r = btn.dataset.region;
    btn.classList.toggle('active', r === mapRegion);
    btn.setAttribute('aria-pressed', String(r === mapRegion));
  });
}

function renderAll() {
  const inHome = viewMode === 'home';
  $('home').hidden = !inHome;
  $('shell').hidden = inHome;
  updateMuteButtons();

  if (inHome) {
    renderHome();
    return;
  }

  $('sceneView').hidden = viewMode !== 'scene';
  $('mapView').hidden = viewMode !== 'map';
  renderHud();

  if (viewMode === 'scene') {
    sceneView.render(state);
  } else {
    renderMapTabs();
    const lead = nextMysteryLead(state);
    mapView.update(state, { region: mapRegion, selected: selectedMapLoc, target: lead.loc });
    $('plannerSheet').innerHTML = renderJourneyPlanner(state, selectedMapLoc);
  }
}

function openDialog(type, payload = {}, triggerEl = document.activeElement) {
  if (!activeDialog && triggerEl instanceof HTMLElement) {
    returnFocusEl = triggerEl;
  }
  activeDialog = { type, ...payload };
  const dlg = $('modal');
  renderDialog();
  if (!dlg.open) dlg.showModal();
  const h = $('dialogTitle');
  if (h) h.focus({ preventScroll: true });
  audio.updateMix(sharedOverlayOpen, true);
}

function renderDialog() {
  if (!activeDialog) return;
  const sheet = $('modalSheet');
  const d = activeDialog;
  if (d.type === 'spot') sheet.innerHTML = renderSpotDialog(state, d.spot, d.fresh);
  else if (d.type === 'guide') sheet.innerHTML = renderGuideDialog(state, d.locId || state.loc, d.feedback || '');
  else if (d.type === 'puzzle') sheet.innerHTML = renderPuzzleDialog(state, d.puzzleId, d.pState, d.feedback || '');
  else if (d.type === 'casebook') sheet.innerHTML = renderCasebookDialog(state);
  else if (d.type === 'passport') sheet.innerHTML = renderPassportDialog(state);
  else if (d.type === 'finale') sheet.innerHTML = renderFinaleDialog(state, d.fState, d.feedback || '');
  else if (d.type === 'help') sheet.innerHTML = renderHelpDialog();
  else if (d.type === 'hint') sheet.innerHTML = renderHintDialog(state);
  else if (d.type === 'settings') {
    sheet.innerHTML = renderSettingsDialog(state, {
      saveStatus: saveStatusText,
      hasRankings: account.rankings,
      hasPrivacy: account.settings,
      isPaused: !!d.paused,
    });
  }
}

function closeDialog(restoreFocus = true) {
  const dlg = $('modal');
  activeDialog = null;
  if (dlg.open) dlg.close();
  audio.updateMix(sharedOverlayOpen, false);
  if (restoreFocus && returnFocusEl && returnFocusEl.isConnected) {
    returnFocusEl.focus({ preventScroll: true });
  }
  returnFocusEl = null;
}

function startJourney(fresh = false) {
  audio.unlock();
  audio.sfx('stamp');
  if (fresh || state.phase === 'new') {
    const prevBest = recordsFromState(state);
    Object.assign(state, emptyState());
    state.phase = 'active';
    state.best = recordsFromState({ ...state, best: prevBest });
    selectedMapLoc = 'eiffel';
    mapRegion = 'paris';
    startedRun = true;
    account.start();
    persist(true);
  }
  audio.setRegion(state.region);
  viewMode = 'scene';
  renderAll();
  if (fresh) {
    showToast('Welcome to Paris! Inspect glowing spots or press Map (M) to ride public transport.');
  }
}

function inspectSpot(spot) {
  const fresh = !state.spots.includes(spot.id);
  if (fresh) {
    state.spots.push(spot.id);
    audio.sfx('spot');
    account.track('spot', state.region);
    persist(false);
    renderAll();
  } else {
    audio.sfx('click');
  }
  openDialog('spot', { spot, fresh });
}

function initPuzzleState(puzzleId) {
  const def = PUZZLE_DEFS[puzzleId];
  if (def.kind === 'bearings') return { picks: def.targets.map(() => null), showHint: false };
  if (def.kind === 'rose') return { angles: [...def.startAngles], showHint: false };
  if (def.kind === 'match') return { picks: def.pairs.map(() => null), showHint: false };
  if (def.kind === 'dials') return { digits: [0, 0, 0, 0], showHint: false };
  if (def.kind === 'order') return { order: [], showHint: false };
  if (def.kind === 'maze') {
    let start = { r: 6, c: 4 };
    def.grid.forEach((row, r) => {
      const c = row.indexOf('S');
      if (c >= 0) start = { r, c };
    });
    return { pos: start, showHint: false };
  }
  return { showHint: false };
}

function openPuzzle(puzzleId) {
  if (!PUZZLE_DEFS[puzzleId]) return;
  openDialog('puzzle', { puzzleId, pState: initPuzzleState(puzzleId), feedback: '' });
}

function completePuzzle(puzzleId) {
  const def = PUZZLE_DEFS[puzzleId];
  if (!def || state.puzzles.includes(puzzleId)) return;
  state.puzzles.push(puzzleId);
  if (Number.isInteger(def.stampIndex) && !state.stamps.includes(def.stampIndex)) {
    state.stamps.push(def.stampIndex);
  }
  if (def.grantEur) state.eurCents = Math.min(999999, state.eurCents + def.grantEur);
  if (def.grantGbp) state.gbpPence = Math.min(999999, state.gbpPence + def.grantGbp);
  audio.sfx('puzzle_solve');
  account.track('puzzle', state.region);
  persist(true);
  renderAll();
  if (activeDialog?.type === 'puzzle') {
    activeDialog.feedback = '';
    renderDialog();
  }
  showToast(
    Number.isInteger(def.stampIndex)
      ? `Unlocked ${CIPHER_STAMPS[def.stampIndex].title}! (+350 pts)`
      : `Solved ${def.title}! (+350 pts)`,
  );
}

async function departTo(targetId, routeIndex) {
  if (traveling) return;
  const routes = getRoutes(state.loc, targetId, state);
  const route = routes[routeIndex];
  const dest = DEST_BY_ID[targetId];
  if (!route || !dest) return;

  const spent = spendFunds(state, route.costCents, route.currency);
  if (!spent) {
    showToast('Insufficient stipend! Answer trivia, walk free routes, or rest overnight for a Valmont grant.');
    return;
  }

  traveling = true;
  const prevLoc = state.loc;
  const prevRegion = state.region;
  audio.sfx(route.sound || 'metro');
  showToast(`Boarding ${route.title} to ${dest.short} (${route.durationMin} min)…`);

  // Animate path on the interactive map if within the same region map
  await mapView.animateTrip(prevLoc, targetId, route.color);

  state.eurCents = spent.eurCents;
  state.gbpPence = spent.gbpPence;
  if (route.countsTowardOyster && route.currency === 'GBP') {
    if (state.oysterDay !== state.day) {
      state.oysterDay = state.day;
      state.oysterSpentPence = 0;
    }
    state.oysterSpentPence = Math.min(850, state.oysterSpentPence + route.costCents);
  }

  advanceTime(route.durationMin);
  state.energy = Math.max(10, Math.min(100, state.energy + route.energyDelta));
  state.loc = targetId;
  state.region = dest.region;
  state.trips = Math.min(9999, state.trips + 1);
  state.kmTenths = Math.min(999999, state.kmTenths + Math.round(route.km * 10));
  const newlyVisited = !state.visited.includes(targetId);
  if (newlyVisited) state.visited.push(targetId);

  selectedMapLoc = targetId;
  mapRegion = dest.region;
  audio.setRegion(dest.region);
  traveling = false;

  account.track(prevRegion !== dest.region ? 'crossing' : 'travel', dest.region);
  persist(newlyVisited || prevRegion !== dest.region);

  viewMode = 'scene';
  renderAll();
  showToast(
    `Arrived at ${dest.name}${newlyVisited ? ' · New stop +100 pts!' : ''}${spent.converted ? ' (Card FX converted)' : ''}`,
  );
}

function doExperience(locId) {
  const dest = DEST_BY_ID[locId];
  if (!dest || state.experiences.includes(locId)) return;
  const cur = regionCurrency(dest.region);
  const spent = spendFunds(state, dest.experience.costCents, cur);
  if (!spent) {
    if (activeDialog?.type === 'guide') {
      activeDialog.feedback = 'Not enough funds yet—answer trivia (+€20/£20) or rest overnight for a grant!';
      renderDialog();
    }
    return;
  }
  state.eurCents = spent.eurCents;
  state.gbpPence = spent.gbpPence;
  advanceTime(dest.experience.minutes);
  state.energy = Math.max(10, Math.min(100, state.energy + dest.experience.energyDelta));
  state.experiences.push(locId);
  audio.sfx(locId === 'disneyland' ? 'fireworks' : 'stamp');
  account.track('experience', dest.region);
  persist(true);
  renderAll();
  if (activeDialog?.type === 'guide') {
    activeDialog.feedback = `Passport stamped! ${dest.experience.stampText} (+120 pts)`;
    renderDialog();
  }
}

function answerTrivia(locId, choiceIdx) {
  const dest = DEST_BY_ID[locId];
  if (!dest || state.trivia.includes(locId)) return;
  if (choiceIdx === dest.trivia.answer) {
    state.trivia.push(locId);
    const cur = regionCurrency(dest.region);
    if (cur === 'GBP') state.gbpPence = Math.min(999999, state.gbpPence + 2000);
    else state.eurCents = Math.min(999999, state.eurCents + 2000);
    audio.sfx('trivia_ok');
    account.track('trivia', dest.region);
    persist(true);
    renderAll();
    if (activeDialog?.type === 'guide') {
      activeDialog.feedback = `Correct! +150 pts & +${cur === 'GBP' ? '£20.00' : '€20.00'} Valmont Research Stipend!`;
      renderDialog();
    }
  } else {
    audio.sfx('trivia_miss');
    if (activeDialog?.type === 'guide') {
      activeDialog.feedback = 'Not quite—try another answer! (Hint: inspect the scene hotspots for clues.)';
      renderDialog();
    }
  }
}

function handlePuzzleAction(act) {
  if (activeDialog?.type !== 'puzzle') return;
  const def = PUZZLE_DEFS[activeDialog.puzzleId];
  const ps = activeDialog.pState;

  if (act === 'puz-hint') {
    ps.showHint = true;
    state.hints = Math.min(99, state.hints + 1);
    audio.sfx('click');
    account.track('hint', state.region);
    persist(false);
    renderDialog();
    return;
  }

  if (act.startsWith('puz-pick:')) {
    const [, idxStr, val] = act.split(':');
    ps.picks[Number(idxStr)] = val;
    audio.sfx('puzzle_tick');
    activeDialog.feedback = '';
    renderDialog();
    return;
  }

  if (act.startsWith('puz-rose:')) {
    const idx = Number(act.split(':')[1]);
    ps.angles[idx] = (ps.angles[idx] + 45) % 360;
    audio.sfx('puzzle_tick');
    if (ps.angles.every((deg) => deg === 0)) {
      completePuzzle(def.id);
    } else {
      renderDialog();
    }
    return;
  }

  if (act.startsWith('puz-match:')) {
    const [, iStr, ciStr] = act.split(':');
    ps.picks[Number(iStr)] = Number(ciStr);
    audio.sfx('puzzle_tick');
    activeDialog.feedback = '';
    renderDialog();
    return;
  }

  if (act.startsWith('puz-dial:')) {
    const [, iStr, deltaStr] = act.split(':');
    const i = Number(iStr);
    ps.digits[i] = (ps.digits[i] + Number(deltaStr) + 10) % 10;
    audio.sfx('puzzle_tick');
    activeDialog.feedback = '';
    renderDialog();
    return;
  }

  if (act.startsWith('puz-order:')) {
    const id = act.split(':')[1];
    const at = ps.order.indexOf(id);
    if (at >= 0) ps.order.splice(at, 1);
    else ps.order.push(id);
    audio.sfx('puzzle_tick');
    activeDialog.feedback = '';
    renderDialog();
    return;
  }

  if (act === 'puz-order-clear') {
    ps.order = [];
    audio.sfx('click');
    renderDialog();
    return;
  }

  if (act.startsWith('puz-maze:') || act.startsWith('puz-maze-dir:')) {
    let nr = ps.pos.r;
    let nc = ps.pos.c;
    if (act.startsWith('puz-maze:')) {
      const [, rStr, cStr] = act.split(':');
      nr = Number(rStr);
      nc = Number(cStr);
      if (Math.abs(nr - ps.pos.r) + Math.abs(nc - ps.pos.c) !== 1) return;
    } else {
      const [, dr, dc] = act.split(':');
      nr += Number(dr);
      nc += Number(dc);
    }
    const row = def.grid[nr];
    if (!row || !row[nc] || row[nc] === '#') {
      audio.sfx('trivia_miss');
      return;
    }
    ps.pos = { r: nr, c: nc };
    audio.sfx('walk');
    if (row[nc] === 'G') {
      completePuzzle(def.id);
    } else {
      renderDialog();
    }
    return;
  }

  if (act === 'puz-submit') {
    let ok = false;
    if (def.kind === 'bearings') {
      ok = def.targets.every((t, i) => ps.picks[i] === t.answer);
    } else if (def.kind === 'match') {
      ok = def.pairs.every((p, i) => p.choices[ps.picks[i]] === p.answer);
    } else if (def.kind === 'dials') {
      ok = def.answer.every((val, i) => ps.digits[i] === val);
    } else if (def.kind === 'order') {
      ok = def.answer.every((val, i) => ps.order[i] === val);
    }
    if (ok) {
      completePuzzle(def.id);
    } else {
      audio.sfx('trivia_miss');
      activeDialog.feedback = 'Not quite aligned yet—double-check the clues or use the Cartographer’s Hint!';
      renderDialog();
    }
  }
}

function handleAction(act, el) {
  audio.unlock();

  if (act === 'close-dialog') {
    audio.sfx('click');
    closeDialog(true);
    return;
  }
  if (act === 'enter-scene') {
    audio.sfx('click');
    viewMode = 'scene';
    renderAll();
    return;
  }
  if (act === 'open-map') {
    audio.sfx('click');
    closeDialog(false);
    mapRegion = state.region;
    selectedMapLoc = state.loc;
    viewMode = 'map';
    renderAll();
    return;
  }
  if (act.startsWith('plan-to:')) {
    const locId = act.split(':')[1];
    const dest = DEST_BY_ID[locId];
    if (!dest) return;
    audio.sfx('click');
    closeDialog(false);
    mapRegion = dest.region;
    selectedMapLoc = locId;
    viewMode = 'map';
    renderAll();
    return;
  }
  if (act.startsWith('depart:')) {
    const [, targetId, idxStr] = act.split(':');
    void departTo(targetId, Number(idxStr));
    return;
  }
  if (act === 'buy-navigo') {
    const spent = spendFunds(state, 1200, 'EUR');
    if (!spent) return;
    state.eurCents = spent.eurCents;
    state.gbpPence = spent.gbpPence;
    state.navigoDay = state.day;
    audio.sfx('stamp');
    persist(true);
    renderAll();
    showToast(`Paris Navigo Day Pass activated for Day ${state.day} — unlimited Métro, RER & Bus!`);
    return;
  }
  if (act.startsWith('do-exp:')) {
    doExperience(act.split(':')[1]);
    return;
  }
  if (act.startsWith('answer-trivia:')) {
    const [, locId, idxStr] = act.split(':');
    answerTrivia(locId, Number(idxStr));
    return;
  }
  if (act.startsWith('focus-spot:')) {
    const sid = Number(act.split(':')[1]);
    closeDialog(false);
    viewMode = 'scene';
    renderAll();
    sceneView.focusSpot(sid);
    return;
  }
  if (act.startsWith('open-puzzle:')) {
    audio.sfx('click');
    openPuzzle(act.split(':')[1]);
    return;
  }
  if (act.startsWith('puz-')) {
    handlePuzzleAction(act);
    return;
  }
  if (act === 'open-finale') {
    audio.sfx('click');
    openDialog('finale', { fState: { picks: [null, null, null] }, feedback: '' }, el);
    return;
  }
  if (act.startsWith('finale-pick:')) {
    if (activeDialog?.type !== 'finale') return;
    const [, iStr, oStr] = act.split(':');
    activeDialog.fState.picks[Number(iStr)] = Number(oStr);
    audio.sfx('puzzle_tick');
    activeDialog.feedback = '';
    renderDialog();
    return;
  }
  if (act === 'finale-submit') {
    if (activeDialog?.type !== 'finale') return;
    const ok = FINALE_STEPS.every((st, i) => activeDialog.fState.picks[i] === st.answer);
    if (ok) {
      state.phase = 'solved';
      syncBest();
      audio.sfx('victory');
      account.track('solve', 'oxford');
      account.end('won', computeScore(state));
      persist(true);
      renderAll();
      renderDialog();
      showToast('The Channel Cipher Solved! Professor Valmont & the Folio of Two Crowns are safe!');
    } else {
      audio.sfx('trivia_miss');
      activeDialog.feedback = 'One of your deductions doesn’t match the six Cipher Stamps—review the clues and try again!';
      renderDialog();
    }
    return;
  }
  if (act === 'open-passport') {
    audio.sfx('click');
    openDialog('passport', {}, el);
    return;
  }
  if (act === 'open-help') {
    audio.sfx('click');
    openDialog('help', {}, el);
    return;
  }
  if (act === 'open-boards') {
    audio.sfx('click');
    account.feature('leaderboard');
    account.boards(el);
    return;
  }
  if (act === 'open-privacy') {
    audio.sfx('click');
    closeDialog(false);
    account.privacy();
    return;
  }
  if (act === 'toggle-fullscreen') {
    audio.sfx('click');
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    } else {
      void document.documentElement.requestFullscreen().catch(() => {});
    }
    return;
  }
  if (act === 'rest-night') {
    state.day = Math.min(99, state.day + 1);
    state.minute = 540;
    state.energy = 100;
    // Daily archive fellowship grant so travelers never get soft-locked!
    state.eurCents = Math.min(999999, state.eurCents + 3000);
    state.gbpPence = Math.min(999999, state.gbpPence + 3000);
    audio.sfx('stamp');
    persist(true);
    closeDialog(true);
    renderAll();
    showToast(`Good morning — Day ${state.day} (09:00)! Full energy restored + €30 / £30 Valmont Fellowship Grant.`);
  }
}

// Wire top-level buttons & delegated dialog/planner interactions
$('playBtn').addEventListener('click', () => startJourney(true));
$('resumeBtn').addEventListener('click', () => startJourney(false));
$('homeHelpBtn').addEventListener('click', (e) => {
  audio.unlock();
  audio.sfx('click');
  openDialog('help', {}, e.currentTarget);
});
$('homeSettingsBtn').addEventListener('click', (e) => {
  audio.unlock();
  audio.sfx('click');
  account.feature('settings');
  openDialog('settings', { paused: false }, e.currentTarget);
});
$('homeMuteBtn').addEventListener('click', () => {
  audio.unlock();
  audio.setPref('mute', !audio.prefs.mute);
  updateMuteButtons();
});

$('toggleViewBtn').addEventListener('click', () => {
  audio.unlock();
  audio.sfx('click');
  if (viewMode === 'map') {
    viewMode = 'scene';
  } else {
    mapRegion = state.region;
    selectedMapLoc = state.loc;
    viewMode = 'map';
  }
  renderAll();
});

$('hudPlaceBtn').addEventListener('click', () => {
  audio.unlock();
  audio.sfx('click');
  mapRegion = state.region;
  selectedMapLoc = state.loc;
  viewMode = viewMode === 'map' ? 'scene' : 'map';
  renderAll();
});

$('guideBtn').addEventListener('click', (e) => {
  audio.unlock();
  audio.sfx('click');
  openDialog('guide', { locId: state.loc }, e.currentTarget);
});

$('casebookBtn').addEventListener('click', (e) => {
  audio.unlock();
  audio.sfx('click');
  if (state.stamps.length === CIPHER_STAMPS.length && state.phase !== 'solved') {
    openDialog('finale', { fState: { picks: [null, null, null] }, feedback: '' }, e.currentTarget);
  } else {
    openDialog('casebook', {}, e.currentTarget);
  }
});

$('passportBtn').addEventListener('click', (e) => {
  audio.unlock();
  audio.sfx('click');
  openDialog('passport', {}, e.currentTarget);
});

$('hintBtn').addEventListener('click', (e) => {
  audio.unlock();
  audio.sfx('click');
  openDialog('hint', {}, e.currentTarget);
});

$('hudMuteBtn').addEventListener('click', () => {
  audio.unlock();
  audio.setPref('mute', !audio.prefs.mute);
  updateMuteButtons();
});

$('hudMenuBtn').addEventListener('click', (e) => {
  audio.unlock();
  audio.sfx('click');
  account.feature('settings');
  account.checkpoint();
  openDialog('settings', { paused: true }, e.currentTarget);
});

$('dockTaskBtn').addEventListener('click', (e) => {
  audio.unlock();
  audio.sfx('click');
  openDialog('casebook', {}, e.currentTarget);
});

$('panLeftBtn').addEventListener('click', () => {
  audio.unlock();
  sceneView.pan(-1);
});
$('panRightBtn').addEventListener('click', () => {
  audio.unlock();
  sceneView.pan(1);
});

$('regionTabs').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-region]');
  if (!btn) return;
  audio.unlock();
  audio.sfx('click');
  mapRegion = btn.dataset.region;
  const firstInRegion = DESTINATIONS.find((d) => d.region === mapRegion);
  if (firstInRegion) {
    selectedMapLoc = state.region === mapRegion ? state.loc : firstInRegion.id;
  }
  renderAll();
});

$('plannerSheet').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-act]');
  if (btn && !btn.disabled) handleAction(btn.dataset.act, btn);
});

$('modalCloseBtn').addEventListener('click', () => handleAction('close-dialog'));
$('modal').addEventListener('cancel', (e) => {
  e.preventDefault();
  closeDialog(true);
});
$('modalSheet').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-act]');
  if (btn && !btn.disabled) handleAction(btn.dataset.act, btn);
});
$('modalSheet').addEventListener('input', (e) => {
  const slider = e.target.closest('[data-volume]');
  if (!slider) return;
  audio.unlock();
  const key = slider.dataset.volume;
  audio.setPref(key, Number(slider.value));
  const out = $(key === 'music' ? 'musicOut' : 'effectsOut');
  if (out) out.textContent = `${audio.prefs[key]}%`;
  if (key === 'effects') audio.sfx('puzzle_tick');
});
$('modalSheet').addEventListener('change', (e) => {
  if (e.target.id === 'muteCheck') {
    audio.unlock();
    audio.setPref('mute', e.target.checked);
    updateMuteButtons();
  }
});

// Keyboard shortcuts & maze arrow support
window.addEventListener('keydown', (e) => {
  if (sharedOverlayOpen) return;
  if (e.target.closest('input, textarea, select')) return;

  if (activeDialog?.type === 'puzzle' && PUZZLE_DEFS[activeDialog.puzzleId]?.kind === 'maze') {
    const dirMap = {
      ArrowUp: '-1:0', w: '-1:0', W: '-1:0',
      ArrowDown: '1:0', s: '1:0', S: '1:0',
      ArrowLeft: '0:-1', a: '0:-1', A: '0:-1',
      ArrowRight: '0:1', d: '0:1', D: '0:1',
    };
    if (dirMap[e.key]) {
      e.preventDefault();
      handlePuzzleAction('puz-maze-dir:' + dirMap[e.key]);
      return;
    }
  }

  if (activeDialog || viewMode === 'home') return;

  if (e.key === 'm' || e.key === 'M') {
    e.preventDefault();
    $('toggleViewBtn').click();
  } else if (e.key === 'c' || e.key === 'C') {
    e.preventDefault();
    $('casebookBtn').click();
  } else if (e.key === 'p' || e.key === 'P') {
    e.preventDefault();
    $('passportBtn').click();
  } else if (e.key === 'h' || e.key === 'H') {
    e.preventDefault();
    $('hintBtn').click();
  } else if (viewMode === 'scene' && e.key === 'ArrowLeft') {
    e.preventDefault();
    sceneView.pan(-1);
  } else if (viewMode === 'scene' && e.key === 'ArrowRight') {
    e.preventDefault();
    sceneView.pan(1);
  }
});

// Silence audio cleanly on tab hide / window blur / fullscreen change
window.addEventListener('blur', () => audio.setBlurred(true));
window.addEventListener('focus', () => audio.setBlurred(false));
document.addEventListener('visibilitychange', () => audio.updateMix(sharedOverlayOpen, !!activeDialog));
document.addEventListener('fullscreenchange', () => {
  if (activeDialog?.type === 'settings') renderDialog();
  sceneView.fit();
});

// Expose helpers cleanly for automated browser/cloud test verification
export const api = {
  state,
  account,
  audio,
  startJourney,
  departTo,
  inspectSpot,
  doExperience,
  answerTrivia,
  completePuzzle,
  openDialog,
  closeDialog,
  getViewMode: () => viewMode,
  setViewMode: (m) => {
    viewMode = m;
    renderAll();
  },
  getSpots: () => SPOTS,
};

renderAll();
void account.init();
