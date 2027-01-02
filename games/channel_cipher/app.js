import { overture, frontPage } from './overture.js';
import { newStory, chapters, currentScene, advanceStory } from './serial.js';
import { episode } from './episode.js';
import { passage } from './passage.js';
import { connectPad } from './input.js';
import { createStage } from './stage.js';
// Main game controller for The Channel Cipher.
// Coordinates state, realistic transit, panoramic scenes, puzzles, trivia, audio, saves, scores, and analytics.

import { newCase, validSave as validState } from './case.js';
import { createTrail } from './trail.js';
import { computeScore, recordsFromState, bankStunts } from './case.js';
import { emptyState, LOCATIONS } from './contract.js';
import { DESTINATIONS, DEST_BY_ID, REGIONS, CIPHER_STAMPS } from './data-world.js';
import { SPOTS, SPOTS_BY_LOC } from './data-spots.js';
import {
  getRoutes,
  spendFunds,
  formatMoney,
  formatClock,
  timeOfDayLabel,
  regionCurrency,
} from './transit.js';
import { PUZZLE_DEFS, availableTools, TOOLS, toolFor } from './puzzles.js';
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
  renderCasebookDialog,
  renderPassportDialog,
  renderVictory,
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
let explorer = false,
  relaxed = false;
try {
  relaxed = localStorage.getItem('arcade.channel_cipher.relaxed') === '1';
} catch {}
try {
  explorer = localStorage.getItem('arcade.channel_cipher.explorer') === '1';
} catch {}
try {
  document.documentElement.classList.toggle(
    'steady',
    localStorage.getItem('arcade.channel_cipher.steady') === '1' ||
      matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
} catch {}
overture($('home'));
let travelEpoch = 0;
let shortcut = null;
const stage = createStage({
  intel: () => state.intel,
  award(id, n) {
    bankStunts(state, id, n);
    persist();
    renderHud();
  },
  finish: completePuzzle,
  escape() {
    if (state.intel?.story) finishScene();
    else finishGame();
  },
  collect: collectSpot,
  hint() {
    if (state.phase === 'solved') return;
    state.hints = Math.min(99, state.hints + 1);
    account.track('hint', state.region);
    persist();
  },
});

const trail = createTrail({
  state,
  stage,
  active: () => viewMode !== 'home' && !activeDialog && !sharedOverlayOpen && !traveling,
  save: persist,
  render: renderAll,
  notify: showToast,
  dialog: openDialog,
  close: closeDialog,
  visit,
});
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
    if (!explorer || locId === state.loc) return visit(locId);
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
  onCue: audio.sfx,
  notify: showToast,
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
    travelEpoch++;
    $('passage')?.click();
    traveling = false;
    $('shell').inert = false;
    stage.reset();
    shortcut = null;
    $('dispatch').hidden = true;
    delete state.intel;
    Object.assign(state, next);
    selectedMapLoc = state.loc;
    mapRegion = state.region;
    audio.setRegion(state.region);
    if (opts.reset || next.phase === 'new') {
      closeDialog(false);
      viewMode = 'home';
    }
    renderAll();
  },
  active: () => viewMode !== 'home' && !activeDialog && !sharedOverlayOpen && !traveling,
  overlay: (open) => {
    sharedOverlayOpen = open;
    if (open) stage.pause();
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
  $('playBtn').textContent = hasSave ? 'Start Fresh Journey' : 'Start the hunt';
  $('resumeBtn').hidden = !hasSave;
  if (hasSave) {
    const dest = DEST_BY_ID[state.loc];
    const story = state.intel?.story;
    $('resumeBtn').textContent =
      story && state.phase === 'active'
        ? 'Resume · ' + chapters[story.chapter].title
        : `Resume · Day ${state.day} (${dest.short})`;
  }
  $('homeStats').textContent = hasSave
    ? (state.intel?.story
        ? state.phase === 'solved'
          ? 'Case closed · '
          : 'Chapter ' + (state.intel.story.chapter + 1) + '/12 · '
        : '') +
      `${state.visited.length}/${LOCATIONS.length} stops · ${state.stamps.length}/6 seals · ${computeScore(state).toLocaleString()} pts`
    : '12 chapters · 27 places · 1 missing professor';
}

function renderHud() {
  trail.hud();
  const dest = DEST_BY_ID[state.loc];
  const reg = REGIONS[state.region];
  $('hudPlace').textContent = dest.short;
  $('hudRegion').textContent = !explorer
    ? reg.name
    : `${reg.name} · Day ${state.day} · ${formatClock(state.minute)} (${timeOfDayLabel(state.minute)})`;
  $('hudFunds').textContent = `${formatMoney(state.eurCents, 'EUR')} · ${formatMoney(state.gbpPence, 'GBP')}`;
  $('hudEnergy').textContent = `${state.energy}%`;
  $('hudEnergyFill').style.width = `${state.energy}%`;
  $('hudStamps').textContent = `${state.stamps.length}/6`;
  const score = computeScore(state).toLocaleString();
  const counter = $('hudScore');
  if (
    counter.textContent !== score &&
    !document.documentElement.classList.contains('steady') &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    counter.animate([{ color: '#90ffd7', transform: 'scale(1.18)' }, { transform: 'scale(1)' }], {
      duration: 600,
    });
  }
  counter.textContent = score;

  const toggleBtn = $('toggleViewBtn');
  toggleBtn.innerHTML = viewMode === 'map' ? `${icon('eye')} Scene` : `${icon('map')} Map`;
  toggleBtn.setAttribute(
    'aria-label',
    viewMode === 'map' ? 'Switch to panoramic scene view' : 'Switch to interactive transit map',
  );

  const lead = nextMysteryLead(state);
  $('shell').classList.toggle('explorer', explorer);
  $('dockObjective').textContent = lead.title;
  const progress = state.intel?.story;
  $('leadLabel').textContent =
    lead.action === 'episode'
      ? 'Chapter ' +
        (progress.chapter + 1) +
        ' · ' +
        (progress.scene + 1) +
        '/' +
        chapters[progress.chapter].scenes.length
      : state.stamps.length + '/6 seals · ' + (lead.loc === state.loc ? 'Investigate' : 'Follow lead');
  $('shortcut').hidden = !shortcut;
  if (shortcut) $('shortcut').textContent = '↗ Secret route · ' + DEST_BY_ID[shortcut].short;

  const spotsHere = SPOTS_BY_LOC[state.loc] || [];
  const foundHere = spotsHere.filter((sp) => state.spots.includes(sp.id)).length;
  $('guideBtn').innerHTML = `${icon('trivia')} Notes (${foundHere}/4)`;

  const readyFinale = state.stamps.length === CIPHER_STAMPS.length && state.phase !== 'solved';
  $('casebookBtn').classList.toggle('pulse-gold', readyFinale);
  $('casebookBtn').innerHTML =
    `${icon('book')} ${state.intel && state.phase === 'active' && (!readyFinale || trail.blocked()) ? 'Board' : readyFinale ? 'Vault' : 'Casebook'}`;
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
    $('plannerSheet').innerHTML = explorer ? renderJourneyPlanner(state, selectedMapLoc) : '';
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
  if (['board', 'choice', 'base'].includes(d.type)) sheet.innerHTML = trail.sheet(d.type);
  else if (d.type === 'spot') sheet.innerHTML = renderSpotDialog(state, d.spot, d.fresh);
  else if (d.type === 'guide')
    sheet.innerHTML = renderGuideDialog(state, d.locId || state.loc, d.feedback || '');
  else if (d.type === 'casebook') sheet.innerHTML = renderCasebookDialog(state);
  else if (d.type === 'passport') sheet.innerHTML = renderPassportDialog(state);
  else if (d.type === 'finale') {
    sheet.innerHTML = renderVictory(state);
    const print = sheet.querySelector('.press-photo canvas');
    if (print) frontPage(print, state.intel.story);
  }
  else if (d.type === 'help') sheet.innerHTML = renderHelpDialog();
  else if (d.type === 'hint') sheet.innerHTML = renderHintDialog(state);
  else if (d.type === 'settings') {
    sheet.innerHTML = renderSettingsDialog(state, {
      saveStatus: saveStatusText,
      hasRankings: account.rankings,
      hasPrivacy: account.settings,
      isPaused: !!d.paused,
      relaxed: state.intel?.relaxed ?? relaxed,
      explorer,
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
    stage.reset();
    shortcut = null;
    const prevBest = recordsFromState(state);
    Object.assign(state, emptyState());
    state.phase = 'active';
    state.intel = { ...newCase(), story: newStory(), relaxed };
    state.best = recordsFromState({ ...state, best: prevBest });
    selectedMapLoc = 'eiffel';
    mapRegion = 'paris';

    account.start();
    persist(true);
  }
  audio.setRegion(state.region);
  viewMode = 'scene';
  renderAll();
  if (fresh) {
    sceneView.focusSpot(2);
    stage.intro();
  }
}

function openPuzzle(id) {
  closeDialog(false);
  if (id === 'vault' && (state.stamps.length !== 6 || state.phase === 'solved')) return;
  if (id !== 'vault' && !PUZZLE_DEFS[id]) return;
  if (id === 'vault') {
    if (trail.blocked()) return $('dockTaskBtn').click();
    if (state.intel?.story && state.loc !== 'bodleian') return visit('bodleian', false, true);
  }
  $('toast').hidden = true;
  stage.open(id);
}

function inspectSpot(spot) {
  if (spot.puzzle) return openPuzzle(spot.puzzle);
  if (!state.spots.includes(spot.id) && (spot.id === 3 || [1, 3, 4, 5].includes(toolFor(spot)))) {
    $('toast').hidden = true;
    return stage.investigate(spot);
  }
  collectSpot(spot);
}

function collectSpot(spot) {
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
  if (toolFor(spot) === 5) {
    const region = DESTINATIONS.filter((d) => d.region === state.region && d.id !== state.loc);
    shortcut = region[spot.id % region.length]?.id || 'westminster';
    renderHud();
  }
  showToast((fresh ? '+35 · ' : '') + (toolFor(spot) === 2 ? 'Photo saved · ' : '') + spot.title);
}

function completePuzzle(puzzleId) {
  const def = PUZZLE_DEFS[puzzleId];
  if (!def) return;
  if (state.puzzles.includes(puzzleId)) {
    audio.sfx('puzzle_solve');
    showToast(def.title + ' ✓');
    return;
  }
  const count = availableTools(state);
  const spot = SPOTS.find((sp) => sp.puzzle === puzzleId);
  if (spot && !state.spots.includes(spot.id)) state.spots.push(spot.id);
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
  const unlocked = TOOLS.slice(count, availableTools(state))
    .map((t) => t[0])
    .join(' + ');
  const reward = Number.isInteger(def.stampIndex) ? 'Seal ' + CIPHER_STAMPS[def.stampIndex].code : def.title;
  showToast(reward + ' ✓  ·  ' + (unlocked ? unlocked + ' unlocked' : '+350 pts'));
}

function openScene() {
  const c = state.intel,
    p = c.story,
    ch = chapters[p.chapter];
  const [kind, title] = currentScene(c);
  $('toast').hidden = true;
  const caption = p.chapter + 1 + ' · ' + ch.title + ' · ' + (p.scene + 1) + '/' + ch.scenes.length;
  stage.mount(
    { loc: ch.loc, kind: 'episode', caption, title, pursuit: ['flight', 'duel'].includes(kind) },
    episode,
    finishScene,
  );
}
function finishScene(choice, points) {
  const c = state.intel,
    p = c.story;
  advanceStory(c, choice, points);
  if (p.chapter === chapters.length) return finishGame();
  persist(true);
  renderAll();
  if (p.scene) return openScene();
  audio.sfx('puzzle_solve');
  showToast('Chapter ' + p.chapter + ' complete · Saved');
}

function finishGame() {
  if (state.stamps.length !== 6 || state.phase === 'solved') return;
  state.phase = 'solved';
  syncBest();
  audio.sfx('victory');
  account.track('solve', 'oxford');
  account.end('won', computeScore(state));
  persist(true);
  renderAll();
  openDialog('finale');
}

function visit(id, free = false, follow = false) {
  if (!DEST_BY_ID[id] || traveling) return;
  closeDialog(false);
  if (id === state.loc) {
    viewMode = 'scene';
    renderAll();
    return;
  }
  mapRegion = DEST_BY_ID[id].region;
  selectedMapLoc = id;
  if (!explorer || free) return void departTo(id, 0, true, follow);
  viewMode = 'map';
  renderAll();
}

async function departTo(targetId, routeIndex, express = false, follow = false) {
  if (traveling) return;
  $('dispatch').hidden = true;
  const routes = getRoutes(state.loc, targetId, state);
  const route = routes[routeIndex];
  const dest = DEST_BY_ID[targetId];
  if (!route || !dest) return;

  const spent = express ? state : spendFunds(state, route.costCents, route.currency);
  if (!spent) {
    showToast(
      'Insufficient stipend! Answer trivia, walk free routes, or rest overnight for a Valmont grant.',
    );
    return;
  }

  const epoch = ++travelEpoch;
  traveling = true;
  $('shell').inert = true;
  shortcut = null;
  const prevLoc = state.loc;
  const prevRegion = state.region;
  audio.sfx(route.sound || 'metro');
  if (!express) showToast(`Boarding ${route.title} to ${dest.short} (${route.durationMin} min)…`);

  // Animate path on the interactive map if within the same region map
  if (express) await passage(dest, prevRegion);
  else await mapView.animateTrip(prevLoc, targetId, route.color);

  if (epoch !== travelEpoch) return;
  $('shell').inert = false;
  state.eurCents = spent.eurCents;
  state.gbpPence = spent.gbpPence;
  if (!express && route.countsTowardOyster && route.currency === 'GBP') {
    if (state.oysterDay !== state.day) {
      state.oysterDay = state.day;
      state.oysterSpentPence = 0;
    }
    state.oysterSpentPence = Math.min(850, state.oysterSpentPence + route.costCents);
  }

  advanceTime(route.durationMin);
  state.energy = Math.max(10, Math.min(100, state.energy + (express ? 0 : route.energyDelta)));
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
  if (targetId === 'eurostar' && !state.stamps.includes(2)) return openPuzzle('eurostar-signal');
  if (follow) {
    const lead = nextMysteryLead(state);
    if (lead.loc === targetId && (lead.action || lead.puzzle || lead.finale)) return playLead(lead);
  }
  const puzzle = SPOTS_BY_LOC[targetId].find((sp) => sp.puzzle && !state.puzzles.includes(sp.puzzle));
  if (puzzle) sceneView.focusSpot(puzzle.id);
  // An occasional courier drops a cash envelope. Missed pickups never block the route.
  if (newlyVisited && state.trips % 4 === 2) {
    const mail = $('dispatch');
    mail.hidden = false;
    const origin = state.loc;
    const flight = mail.animate(
      matchMedia('(prefers-reduced-motion: reduce)').matches
        ? [{ opacity: 1 }, { opacity: 1 }]
        : [
            { left: '8%', rotate: '-12deg' },
            { left: '45%', rotate: '10deg' },
            { left: '88%', rotate: '-12deg' },
          ],
      { duration: 6800 },
    );
    mail.onclick = () => {
      if (mail.hidden || state.loc !== origin) return;
      mail.hidden = true;
      flight.cancel();
      const pound = regionCurrency(state.region) === 'GBP';
      const key = pound ? 'gbpPence' : 'eurCents';
      state[key] = Math.min(999999, state[key] + 1500);
      audio.sfx('spot');
      renderHud();
      persist();
      showToast('Courier intercepted · +' + (pound ? '£' : '€') + '15');
    };
    flight.onfinish = () => {
      mail.hidden = true;
    };
  }
  if (!express)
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

function handleAction(act, el) {
  audio.unlock();

  if (act.startsWith('trail-')) return trail.action(act.slice(6));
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
  if (act.startsWith('plan-to:')) return visit(act.split(':')[1]);
  if (act.startsWith('read-spot:')) {
    const spot = SPOTS.find((sp) => sp.id === Number(act.split(':')[1]));
    if (spot && state.spots.includes(spot.id)) openDialog('spot', { spot });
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
  if (act === 'open-finale') return openPuzzle('vault');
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
    showToast(
      `Good morning — Day ${state.day} (09:00)! Full energy restored + €30 / £30 Valmont Fellowship Grant.`,
    );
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
  if (state.intel && state.phase === 'active' && (state.stamps.length < 6 || trail.blocked()))
    return openDialog('board');
  if (state.stamps.length === CIPHER_STAMPS.length && state.phase !== 'solved') {
    openPuzzle('vault');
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

$('dockTaskBtn').addEventListener('click', () => {
  audio.unlock();
  playLead(nextMysteryLead(state));
});
function playLead(lead) {
  if (lead.finale) return openPuzzle('vault');
  if (lead.loc !== state.loc) return visit(lead.loc, false, true);
  if (lead.action === 'episode') return openScene();
  if (lead.puzzle) return openPuzzle(lead.puzzle);
  if (lead.action) return trail.action(lead.action);
  openDialog('passport');
}

$('shortcut').addEventListener('click', () => visit(shortcut, true));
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
  if (e.target.id === 'motionCheck') {
    document.documentElement.classList.toggle('steady', e.target.checked);
    try {
      localStorage.setItem('arcade.channel_cipher.steady', e.target.checked ? '1' : '0');
    } catch {}
  }
  if (e.target.id === 'relaxedCheck') {
    relaxed = e.target.checked;
    if (state.intel) {
      state.intel.relaxed = relaxed;
      if (relaxed) {
        state.intel.heat = 0;
        state.intel.stolen = false;
      }
      persist(true);
    }
    try {
      localStorage.setItem('arcade.channel_cipher.relaxed', relaxed ? '1' : '0');
    } catch {}
    renderAll();
  }
  if (e.target.id === 'explorerCheck') {
    explorer = e.target.checked;
    try {
      localStorage.setItem('arcade.channel_cipher.explorer', explorer ? '1' : '0');
    } catch {}
    renderAll();
  }
  if (e.target.id === 'muteCheck') {
    audio.unlock();
    audio.setPref('mute', e.target.checked);
    updateMuteButtons();
  }
});

// Keyboard shortcuts & maze arrow support
window.addEventListener('keydown', (e) => {
  if (sharedOverlayOpen) return;
  if (!stage.active && e.target.closest('input, textarea, select') && e.key !== 'Escape') return;

  if (stage.active) {
    if (e.repeat && (e.key === 'Enter' || e.key === ' ') && $('playfield').classList.contains('episode')) {
      e.preventDefault();
      return;
    }
    return stage.key(e);
  }
  if (activeDialog || viewMode === 'home' || traveling) return;
  if (e.key === 'Escape') return $('hudMenuBtn').click();
  if (/^[1-6]$/.test(e.key)) return sceneView.equip(Number(e.key) - 1);
  if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('button')) {
    e.preventDefault();
    return $('dockTaskBtn').click();
  }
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

connectPad({ stage, available: () => !traveling && !sharedOverlayOpen, unlock: audio.unlock });
renderAll();
void account.init();
