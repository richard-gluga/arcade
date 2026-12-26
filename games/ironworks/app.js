// Ironworks — Full-Screen Game Loop, Factorio Controls, Rich Modals & Platform SDK Integration

import {
  MODES, emptyState, validState, normalizeState, mergeRecords, recordsFromState,
} from './progress.js';
import {
  CATEGORIES, ITEMS, ENTITIES, FLUIDS, RECIPES, TECHS, TECH_MAP, MILESTONES, BLUEPRINT_PRESETS,
  isRecipeUnlocked, canTechResearch, fuelValueKj,
} from './catalog.js';
import {
  BIOME, ORE_IRON, ORE_TO_ITEM, tileIdx, inBounds, pollutionAt,
  DEATHWORLD_SEED_MIN, RIBBON_SEED_MIN, isDeathworldSeed, isRibbonSeed,
} from './world.js';
import {
  FIXED_DT, ROCKET_PARTS_REQUIRED,
  createSession, exportState, stepSession,
  entityAt, canPlace, placeItem, placeGhost, rotateEntityAt, deconstructEntity, batchDeconstructArea, undoLastBuild,
  queueHandCraft, cancelCraftAt, maxCraftable, startResearch, queueResearch,
  quickTransfer, triggerRocketLaunch, throwGrenade, repairAt, useFieldRation, firePlayerWeapon,
  slottedModulesOf, slotModuleInEntity, unslotModuleFromEntity, toggleBoardVehicle,
  countInv, addInv, takeInv, getProductionRates, daylightFactor,
} from './sim.js';
import { IronworksRenderer } from './render.js';
import { IronworksAudio } from './audio.js';
import { createGameAnalytics } from './arcade-sdk.js';

const $ = id => document.getElementById(id);
const clone = structuredClone;
const GUEST_KEY = 'ironworks:guest:v1';
const BP_BOOK_KEY = 'ironworks:bpbook:v1';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => Math.floor(n).toLocaleString('en');

const renderer = new IronworksRenderer($('viewport'));
const sound = new IronworksAudio();

let progress = emptyState();
let guestSeed = emptyState();
let invalidGuest = false;
try {
  const raw = localStorage.getItem(GUEST_KEY);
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

let session = createSession(progress);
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
let inspectedEntId = 0;
let craftTab = 'logistics';
let craftSearch = '';
let selectedRecipeId = 'belt_1';
let mapZoom = 2.2;
let mapPanX = 80;
let mapPanY = 80;
let lastFocus = null;
let toastTimer = null;
function scenarioOfState(s) {
  if (!s) return 'standard';
  if (isRibbonSeed(s.seed)) return 'ribbon';
  if (isDeathworldSeed(s.seed)) return 'deathworld';
  return s.mode || 'standard';
}

function seedAndModeForScenario(scen) {
  if (scen === 'ribbon') {
    return { mode: 'standard', seed: RIBBON_SEED_MIN + Math.floor(Math.random() * 85_000_000) + 10_000 };
  }
  if (scen === 'deathworld') {
    return { mode: 'standard', seed: DEATHWORLD_SEED_MIN + Math.floor(Math.random() * 85_000_000) + 10_000 };
  }
  const m = MODES.includes(scen) ? scen : 'standard';
  return { mode: m, seed: Math.max(1, Math.floor(Math.random() * 900_000) + 10_000) };
}

function createTitleDioramaSession() {
  const ds = createSession(emptyState('peaceful', 904210));
  for (const t of TECHS) ds.unlocked.add(t.id);
  for (let y = 66; y <= 88; y++) {
    for (let x = 68; x <= 94; x++) {
      const idx = tileIdx(x, y);
      const water = x <= 71 && y >= 73 && y <= 78;
      ds.world.biome[idx] = water ? BIOME.WATER : BIOME.STEPPE;
      ds.world.propType[idx] = 0;
      ds.world.oreType[idx] = 0;
      ds.world.oreAmount[idx] = 0;
      if (!water && x >= 75 && x <= 80 && y >= 69 && y <= 72) {
        ds.world.oreType[idx] = ORE_IRON;
        ds.world.oreAmount[idx] = 9000;
      }
      const ex = entityAt(ds, x, y);
      if (ex) deconstructEntity(ds, ex);
    }
  }
  for (let y = 73; y <= 83; y++) {
    for (let x = 73; x <= 88; x++) {
      if (ds.world.biome[tileIdx(x, y)] !== BIOME.WATER) {
        ds.world.biome[tileIdx(x, y)] = BIOME.PAVED;
      }
    }
  }

  // Power Grid: Offshore Pump -> Boiler -> Steam Turbine + Solar + Accumulator + Substations
  placeItem(ds, 'offshore_pump', 72, 75, 1, true);
  const b = placeItem(ds, 'boiler', 73, 75, 1, true).entity;
  if (b) addInv(b.inv, 'solid_fuel', 60);
  placeItem(ds, 'steam_engine', 75, 75, 0, true);
  placeItem(ds, 'solar_panel', 71, 69, 0, true);
  const acc = placeItem(ds, 'accumulator', 74, 69, 0, true).entity;
  if (acc) acc.fuelKj = 4500;
  placeItem(ds, 'substation', 78, 76, 0, true);
  placeItem(ds, 'substation', 85, 76, 0, true);
  placeItem(ds, 'lamp', 77, 78, 0, true);
  placeItem(ds, 'lamp', 84, 78, 0, true);

  // Mining + Electric Smelting + Continuous Curved Express/Turbo Belt Loop!
  placeItem(ds, 'drill_elec', 76, 70, 2, true);
  const ef = placeItem(ds, 'furnace_elec', 80, 70, 2, true).entity;
  if (ef) addInv(ef.inv, 'iron_ore', 80);

  for (let x = 78; x <= 83; x++) placeItem(ds, 'belt_3', x, 73, 1, true);
  placeItem(ds, 'belt_3', 84, 73, 2, true);
  placeItem(ds, 'belt_3', 84, 74, 2, true);
  placeItem(ds, 'belt_3', 84, 75, 3, true);
  for (let x = 83; x >= 79; x--) placeItem(ds, 'belt_3', x, 75, 3, true);
  placeItem(ds, 'belt_3', 78, 75, 0, true);
  placeItem(ds, 'belt_3', 78, 74, 0, true);
  // Seed colorful 3D items onto the loop
  const loopItems = ['green_circuit', 'red_circuit', 'blue_circuit', 'sci_red', 'sci_green', 'sci_blue', 'sci_gold', 'iron_plate'];
  let li = 0;
  for (const e of ds.entities) {
    if (e.t === 'belt_3') {
      e.lanes[0].push({ item: loopItems[li++ % loopItems.length], pos: 0.25 }, { item: loopItems[li++ % loopItems.length], pos: 0.72 });
      e.lanes[1].push({ item: loopItems[li++ % loopItems.length], pos: 0.48 });
    }
  }

  // Fabricators + Crackling Arc-Lightning Beacon + Geodesic Research Lab!
  const a2 = placeItem(ds, 'asm_2', 77, 79, 0, true).entity;
  if (a2) { a2.r = 'green_circuit'; addInv(a2.inv, 'iron_plate', 90); addInv(a2.inv, 'copper_cable', 200); }
  const bc = placeItem(ds, 'beacon', 80, 79, 0, true).entity;
  if (bc) { addInv(bc.inv, 'mod_speed', 1); addInv(bc.inv, 'mod_eff', 1); }
  const a3 = placeItem(ds, 'asm_3', 83, 79, 0, true).entity;
  if (a3) { a3.r = 'red_circuit'; addInv(a3.inv, 'green_circuit', 90); addInv(a3.inv, 'plastic_bar', 90); addInv(a3.inv, 'copper_cable', 180); }
  const lab = placeItem(ds, 'lab', 74, 79, 0, true).entity;
  if (lab) {
    for (const v of ['sci_red', 'sci_green', 'sci_blue', 'sci_gold']) addInv(lab.inv, v, 40);
    ds.unlocked.delete('orbital_silo');
    ds.research.tech = 'orbital_silo';
  }

  // Roboport Tower + Provider/Requester Chests so Flying 3D Quad-Drones soar across the diorama!
  const port = placeItem(ds, 'roboport', 71, 79, 0, true).entity;
  if (port) addInv(port.inv, 'drone_bot', 4);
  const prov = placeItem(ds, 'chest_provider', 74, 82, 0, true).entity;
  if (prov) addInv(prov.inv, 'blue_circuit', 200);
  const req = placeItem(ds, 'chest_requester', 85, 82, 0, true).entity;
  if (req) req.r = 'blue_circuit';

  // Showcase Spider-Walker Mech, Frontier Rover, Siege Artillery & Orbital Launch Silo!
  placeItem(ds, 'spider_mech', 75, 82, 1, true);
  placeItem(ds, 'rover', 86, 79, 3, true);
  placeItem(ds, 'turret_artillery', 87, 74, 0, true);
  const silo = placeItem(ds, 'silo', 87, 68, 0, true).entity;
  if (silo) silo.rocketParts = 18;

  ds.dayTime = 0.30;
  ds.player.x = 80.5;
  ds.player.y = 77.2;
  const dIn = { up: false, down: false, left: false, right: false, mine: false, pickup: false, fire: false, joyX: 0, joyY: 0, cursorTx: 80, cursorTy: 77, cursorWx: 80, cursorWy: 77 };
  for (let i = 0; i < 80; i++) stepSession(ds, dIn, FIXED_DT);
  ds.events.length = 0;
  return ds;
}

const titleDiorama = createTitleDioramaSession();

let selectedMode = scenarioOfState(progress);
let powerOnlineLogged = false;
let oilOnlineLogged = false;
let lastAutosaveAt = 0;
let hudTickCounter = 0;

const uiState = {
  selectedItem: '',
  toolMode: '', // '' | 'blueprint' | 'deconstruct'
  dragBox: null, // { x0, y0, x1, y1, mode }
  blueprint: null, // [{ t, dx, dy, d, r }]
  blueprintId: 0,
  buildDir: 0,
  cursorSx: 0,
  cursorSy: 0,
  cursorWx: 80,
  cursorWy: 80,
  cursorTx: 80,
  cursorTy: 80,
  inspectedId: 0,
  mouseDownL: false,
  mouseDownR: false,
  lastDragKey: '',
  prevDragTx: -1,
  prevDragTy: -1,
  lastPolePos: null,
};

const input = {
  up: false, down: false, left: false, right: false,
  mine: false, pickup: false, fire: false,
  joyX: 0, joyY: 0, camYaw: 0,
  cursorTx: 80, cursorTy: 80, cursorWx: 80, cursorWy: 80,
};

const DIR_LABELS = ['NORTH ▲', 'EAST ▶', 'SOUTH ▼', 'WEST ◀'];
let camDragMode = ''; // '' | 'orbit' | 'pan'
let camDragLastX = 0;
let camDragLastY = 0;
let altTapCandidate = false;
let mouseFireHold = false;

let windowFocused = typeof document !== 'undefined' ? document.hasFocus() : true;
const foreground = () => document.visibilityState === 'visible' && windowFocused && true;
const active = () =>
  playing &&
  !!session &&
  !paused &&
  !platformPaused &&
  !privacyPaused &&
  !identityLoading &&
  !resetting &&
  !$('modal').open &&
  foreground();

const analytics = createGameAnalytics({
  gameId: 'ironworks',
  isPlaying: active,
  mode: () => session?.mode || (MODES.includes(selectedMode) ? selectedMode : 'standard'),
});

function clearInput() {
  input.up = input.down = input.left = input.right = false;
  input.mine = input.pickup = input.fire = false;
  input.joyX = input.joyY = 0;
  uiState.mouseDownL = uiState.mouseDownR = false;
  uiState.lastDragKey = '';
  camDragMode = '';
  mouseFireHold = false;
}

function showToast(msg, durationMs = 2600) {
  const el = $('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, durationMs);
}

// ============================================================
// SAVE, SCORE & PLATFORM ADAPTER
// ============================================================

function capture() {
  if (!session) return clone(progress);
  const snap = exportState(session);
  snap.records = recordsFromState({
    stats: snap.stats,
    unlocked: snap.unlocked,
    records: {
      score: Math.max(progress.records.score, snap.records.score),
      items: Math.max(progress.records.items, snap.records.items),
      techs: Math.max(progress.records.techs, snap.records.techs),
      rockets: Math.max(progress.records.rockets, snap.records.rockets),
    },
  });
  progress = snap;
  return clone(snap);
}

function writeGuestLocal(snap) {
  try {
    localStorage.setItem(GUEST_KEY, JSON.stringify(snap));
  } catch { /* quota */ }
}

function hasGuestProgress(s) {
  return !!(s && (s.tick > 0 || s.entities?.length > 0 || s.unlocked?.length > 0 || s.stats?.produced > 0 || s.records?.score > 0));
}

export async function persist() {
  if (identityLoading || resetting) return;
  const snap = capture();
  if (!validState(snap)) return;
  if (saves) {
    const uid = saves.uid;
    const epoch = saves.epoch;
    pendingSave = pendingSave
      .catch(() => {})
      .then(() => (!identityLoading && !resetting && uid === saves.uid && epoch === saves.epoch ? saves.stage(snap) : false))
      .catch(() => {});
    return pendingSave;
  }
  writeGuestLocal(snap);
}

function checkpoint(immediate = false) {
  if (identityLoading || resetting) return;
  capture();
  scores?.checkpoint?.({ immediate });
}

function applyProgress(incoming) {
  const next = incoming && validState(incoming)
    ? normalizeState(clone(incoming))
    : (saves?.uid ? emptyState() : clone(guestSeed));
  progress = next;
  selectedMode = scenarioOfState(progress);
  session = createSession(progress);
  powerOnlineLogged = session.powerSummary.capKw > 0;
  oilOnlineLogged = session.entities.some(e => e.t === 'refinery');
  renderer.camX = session.player.x;
  renderer.camY = session.player.y;
  updateTitleScreen();
  renderQuickbar();
  updateHud();
}

function saveStatus(s) {
  const labels = {
    guest: 'LOCAL DEVICE SAVE',
    loading: 'CHECKING CLOUD SAVE...',
    synced: 'CLOUD SYNCED',
    saving: 'SYNCING FACTORY...',
    queued: 'SAVE QUEUED OFFLINE',
    choice: 'SAVE CHOICE READY · OPEN ACCOUNT',
    unverified: 'VERIFY EMAIL TO SYNC',
    'profile-required': 'CHOOSE DISPLAY NAME TO SYNC',
    unsupported: 'NEWER SAVE PRESERVED · UPDATE REQUIRED',
    'session-only': 'SESSION ONLY · KEEP TAB OPEN',
  };
  const label = s?.durable === false ? 'SESSION ONLY · KEEP TAB OPEN' : (labels[s?.kind] || 'LOCAL DEVICE SAVE');
  if ($('title-save-status')) $('title-save-status').textContent = label;
  const menuEl = document.getElementById('menu-save-status');
  if (menuEl) menuEl.textContent = label;
}

export async function resetProgress(newMode = selectedMode) {
  if (resetting) return;
  if (saves?.uid) {
    checkpoint(true);
    await scores?.checkpoint?.({ immediate: true });
  }
  const uid = saves?.uid;
  const epoch = saves?.epoch;
  resetting = true;
  clearInput();
  try {
    await pendingSave;
    const keptRecords = recordsFromState(capture());
    const { mode: realMode, seed: nextSeed } = seedAndModeForScenario(newMode);
    const fresh = emptyState(realMode, nextSeed);
    if (saves?.uid) {
      if (uid !== saves.uid || epoch !== saves.epoch) throw new Error('Account changed. Review reset again.');
      await saves.reset();
      if (uid !== saves.uid || epoch !== saves.epoch) throw new Error('Account changed. Review reset again.');
      progress = emptyState(realMode, nextSeed);
    } else {
      fresh.records = keptRecords;
      progress = fresh;
      guestSeed = clone(fresh);
      writeGuestLocal(fresh);
    }
    selectedMode = newMode;
    session = createSession(progress);
    uiState.selectedItem = '';
    uiState.toolMode = '';
    uiState.blueprint = null;
    inspectedEntId = 0;
    uiState.inspectedId = 0;
    powerOnlineLogged = false;
    oilOnlineLogged = false;
    renderer.camX = session.player.x;
    renderer.camY = session.player.y;
    analytics.track('ironworks_milestone', { mode: session.mode, action: 'new_world', tier: 0 });
    updateTitleScreen();
    renderQuickbar();
    updateHud();
    showToast(`New ${modeLabel(progress)} frontier generated!`);
  } finally {
    resetting = false;
  }
}

async function connectPlatform() {
  try {
    const sdk = await import('./arcade-sdk.js');
    saves = sdk.createGameSaves({
      gameId: 'ironworks',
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
        checkpoint(true);
        void persist();
      }
    };
    sdk.mountGameMenu({
      gameId: 'ironworks',
      title: 'Ironworks',
      accountApi: saves.auth,
      container: $('account-menu'),
      saves,
      progress: { reset: () => resetProgress(selectedMode) },
      saveHint: 'Your factory layout, conveyor lines, power grid, inventories, and 24-tech research tree sync together.',
      saveSummary: s => {
        const r = recordsFromState(s);
        return `${modeLabel(s)} · ${s.entities?.length || 0} buildings · ${r.techs}/24 techs · ${fmt(r.rockets)} rockets`;
      },
      formatAllTime: r => `${fmt(r.score || 0)} rating · ${fmt(r.items || 0)} items · ${r.techs || 0} techs · ${fmt(r.rockets || 0)} rockets`,
      saveDetails: 'Factory state syncs privately to your arcade account. Signed-in personal bests survive gameplay resets.',
      resetDescription: 'Clear your active Ironworks factory and start a fresh frontier. Signed-in leaderboard bests remain.',
      resetScope: () => (saves.uid ? 'Ironworks factory in my account' : 'Ironworks guest progress on this device'),
      resetContext: () => 'Audio preferences, account bests and other arcade games remain.',
      hasActiveRun: () => playing && session?.entities?.length > 1,
      beforeNavigate: async () => {
        checkpoint(true);
        await persist();
        await saves.flush();
      },
      onOpenChange: openChange,
    });
    $('account-fallback')?.remove();
    rankings = sdk.mountLeaderboards({
      games: [{ id: 'ironworks', title: 'Ironworks', hostingPath: '/ironworks/' }],
      loadSummary: () => saves.auth.leaderboardSummary(),
      loadBoard: id => saves.auth.leaderboard(id),
      onOpenChange: openChange,
    });
    await saves.open(hasGuestProgress(guestSeed) ? guestSeed : null);
  } catch {
    identityLoading = false;
    saveStatus({ kind: 'guest' });
  }
}

function modeLabel(mOrState) {
  const scen = typeof mOrState === 'object' ? scenarioOfState(mOrState) : mOrState;
  if (scen === 'ribbon') return 'Ribbon World';
  if (scen === 'deathworld') return 'Deathworld Outpost';
  if (scen === 'peaceful') return 'Architect (Peaceful)';
  if (scen === 'railworld') return 'Rich Frontier';
  return 'Frontier';
}

// ============================================================
// TITLE SCREEN & START FLOW
// ============================================================

function updateTitleScreen() {
  const rec = recordsFromState(progress);
  $('rec-score').textContent = fmt(rec.score);
  $('rec-items').textContent = fmt(rec.items);
  $('rec-techs').textContent = `${rec.techs} / ${TECHS.length}`;
  $('rec-rockets').textContent = fmt(rec.rockets);

  const hasFactory = progress.tick > 0 || progress.entities.length > 0;
  $('btn-play').textContent = hasFactory ? 'RESUME FACTORY' : 'DEPLOY ENGINEER';
  $('btn-new-world').hidden = !hasFactory;

  document.querySelectorAll('.mode-card').forEach(btn => {
    const on = btn.dataset.mode === selectedMode;
    btn.classList.toggle('selected', on);
    btn.setAttribute('aria-pressed', String(on));
  });
}

function enterWorld() {
  sound.unlock();
  sound.setTrack('ambient');
  $('title-screen').hidden = true;
  document.querySelectorAll('.ingame-only').forEach(el => { el.hidden = false; });
  $('hud-bottom').hidden = false;
  $('minimap-box').hidden = false;
  $('milestone-panel').hidden = false;
  if (window.innerWidth <= 640) $('milestone-panel').classList.add('collapsed');
  $('craft-queue').hidden = false;
  if (window.matchMedia?.('(pointer: coarse)').matches) {
    $('touch-controls').hidden = false;
  }
  renderer.resetCamera?.();
  renderer.camYaw = 0;
  renderer.zoom = 1.0;
  renderer.camX = session.player.x;
  renderer.camY = session.player.y;
  playing = true;
  paused = false;
  if (!runActive) {
    runActive = true;
    analytics.start(session.mode);
  }
  renderer.resize();
  renderQuickbar();
  updateHud();
  sound.update(active());
  $('viewport').focus();
}

// ============================================================
// HUD & QUICKBAR RENDERING
// ============================================================

function iconImg(id, alt = '') {
  const url = renderer.atlas.getIconUrl(id);
  return url ? `<img src="${url}" alt="${esc(alt)}">` : '';
}

function renderQuickbar() {
  const bar = $('quickbar');
  bar.innerHTML = '';
  for (let i = 0; i < 10; i++) {
    const itemId = session.quickbar[i] || '';
    const count = itemId ? countInv(session.inv, itemId) : 0;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'qb-slot';
    if (itemId && uiState.selectedItem === itemId) btn.classList.add('selected');
    if (itemId && count === 0) btn.classList.add('empty-count');
    btn.dataset.slot = String(i);
    btn.dataset.item = itemId;
    const keyNum = i === 9 ? '0' : String(i + 1);
    btn.innerHTML = `<span class="qb-key">${keyNum}</span>${itemId ? iconImg(itemId, ITEMS[itemId]?.name) : ''}${itemId ? `<span class="qb-count">${count}</span>` : ''}`;
    btn.addEventListener('click', ev => {
      if (ev.shiftKey && itemId && RECIPES[itemId]) {
        const qty = ev.ctrlKey ? 5 : 1;
        if (queueHandCraft(session, itemId, qty)) {
          showToast(`Crafting ${qty}× ${ITEMS[itemId]?.name || itemId}`, 1400);
          updateHud();
        } else {
          showToast(`Need raw materials for ${ITEMS[itemId]?.name || itemId}`, 1400);
        }
        return;
      }
      selectQuickbarSlot(i);
    });
    btn.addEventListener('contextmenu', ev => {
      ev.preventDefault();
      session.quickbar[i] = '';
      renderQuickbar();
    });
    if (itemId) bindItemTooltip(btn, itemId);
    bar.appendChild(btn);
  }
}

function selectQuickbarSlot(idx) {
  sound.unlock();
  const id = session.quickbar[idx];
  if (!id) return;
  uiState.toolMode = '';
  uiState.dragBox = null;
  if (uiState.selectedItem === id) {
    uiState.selectedItem = '';
  } else {
    uiState.selectedItem = id;
    sound.playSfx('ui_click');
  }
  renderQuickbar();
  updateHud();
}

function updateHud() {
  if (!session) return;
  const ps = session.powerSummary;
  const pEl = $('hud-power-val');
  const pFill = $('hud-power-fill');
  const fmtKw = kw => kw >= 1000 ? `${(kw / 1000).toFixed(1)} MW` : `${kw} kW`;
  pEl.textContent = `${fmtKw(ps.genKw)} / ${fmtKw(ps.capKw)}`;
  const satPct = Math.round(ps.sat * 100);
  pFill.style.width = `${ps.capKw > 0 ? Math.max(6, satPct) : 0}%`;
  pFill.style.background = ps.sat >= 0.9 ? 'var(--green)' : ps.sat >= 0.45 ? 'var(--amber)' : 'var(--red)';

  // Mini live 60s power generation sparkline in HUD!
  const spark = $('power-spark');
  if (spark) {
    const sctx = spark.getContext('2d');
    const sw = spark.width, sh = spark.height;
    sctx.clearRect(0, 0, sw, sh);
    const hist = session.powerHistory;
    let maxP = 50;
    for (let i = 0; i < 60; i++) maxP = Math.max(maxP, hist.gen[i], hist.demand[i]);
    sctx.strokeStyle = ps.sat >= 0.85 ? '#58c94e' : '#f5bf5b';
    sctx.lineWidth = 1.3;
    sctx.beginPath();
    for (let i = 0; i < 20; i++) {
      const hi = (hist.idx + 41 + i) % 60;
      const x = (i / 19) * (sw - 2) + 1;
      const y = sh - 1.5 - (hist.gen[hi] / maxP) * (sh - 3);
      if (i === 0) sctx.moveTo(x, y); else sctx.lineTo(x, y);
    }
    sctx.stroke();
  }

  // Research meter (with queue badge!)
  const tech = session.research.tech ? TECH_MAP[session.research.tech] : null;
  const qLen = session.researchQueue?.length || 0;
  const qTag = qLen > 0 ? ` +${qLen}` : '';
  if (tech) {
    $('hud-research-name').textContent = `${tech.name} (${session.research.progress}/${tech.cost})${qTag}`;
    $('hud-research-fill').style.width = `${Math.min(100, (session.research.progress / tech.cost) * 100)}%`;
  } else if (session.unlocked.size >= TECHS.length) {
    $('hud-research-name').textContent = 'All 24 Techs Complete!';
    $('hud-research-fill').style.width = '100%';
  } else {
    $('hud-research-name').textContent = `Select Tech [T] (${session.unlocked.size}/24)`;
    $('hud-research-fill').style.width = '0%';
  }

  // Raid alert banner & tool buttons
  const raidEl = $('raid-banner');
  if (raidEl) {
    raidEl.hidden = !(playing && session.enemies.length > 0);
    if (!raidEl.hidden) raidEl.textContent = `⚠ PERIMETER ALERT · ${session.enemies.length} HOSTILES ENGAGING`;
  }
  $('btn-blueprint')?.classList.toggle('active-bp', uiState.toolMode === 'blueprint');
  $('btn-deconstruct')?.classList.toggle('active-decon', uiState.toolMode === 'deconstruct');
  $('btn-grid')?.classList.toggle('active', Boolean(renderer.showGrid));
  $('btn-flow')?.classList.toggle('active', Boolean(renderer.showFlow));

  // Contextual Vehicle Board / Disembark Button
  const vBtn = $('btn-vehicle');
  if (vBtn) {
    const curV = session.player.vehicle;
    const hasNearbyV = Boolean(curV)
      || countInv(session.inv, 'rover') > 0
      || countInv(session.inv, 'spider_mech') > 0
      || session.entities.some(e => ENTITIES[e.t]?.kind === 'vehicle' && Math.hypot((e.x + 1) - session.player.x, (e.y + 1) - session.player.y) < 5);
    vBtn.hidden = !hasNearbyV;
    if (hasNearbyV) {
      vBtn.textContent = curV === 'spider_mech' ? '🕷 EXIT' : curV === 'rover' ? '🚗 EXIT' : '🚗 DRIVE';
    }
  }

  // Live 3D Camera Compass Rose & Zoom Percentage Readout
  const dial = $('compass-dial');
  if (dial) {
    const deg = Math.round((-(renderer.camYaw || 0) * 180) / Math.PI);
    dial.style.transform = `rotate(${deg}deg)`;
  }
  const zPct = $('btn-zoom-pct');
  if (zPct) {
    zPct.textContent = `${Math.round((renderer.zoom || 1) * 100)}%`;
  }

  // Contextual Placement & Building Rotation Bar (#build-bar)
  const bbar = $('build-bar');
  if (bbar) {
    const showBar = playing && !$('modal').open && Boolean(uiState.selectedItem || uiState.toolMode);
    bbar.hidden = !showBar;
    if (showBar) {
      const bIcon = $('bb-icon');
      const bName = $('bb-name');
      const bFace = $('bb-facing');
      const bRotGrp = $('bb-rot-group');
      const bBook = $('bb-book');
      if (bBook) bBook.hidden = uiState.toolMode !== 'blueprint';
      if (uiState.toolMode === 'deconstruct') {
        bIcon.textContent = '✖';
        bName.textContent = 'Deconstruct Planner';
        bFace.textContent = 'DRAG BOX TO CLEAR';
        bFace.classList.add('hint');
        bRotGrp.hidden = true;
      } else if (uiState.toolMode === 'blueprint') {
        const hasBp = Boolean(uiState.blueprint?.length);
        bIcon.textContent = '📐';
        bName.textContent = hasBp ? `Blueprint (${uiState.blueprint.length} structures)` : 'Blueprint Copy';
        bFace.textContent = hasBp ? `${DIR_LABELS[uiState.buildDir & 3]} · STAMP / DRONE GHOST` : 'DRAG BOX OR OPEN BOOK';
        bFace.classList.toggle('hint', !hasBp);
        bRotGrp.hidden = !hasBp;
      } else {
        const it = ITEMS[uiState.selectedItem];
        const def = it?.placeEntity ? ENTITIES[it.placeEntity] : null;
        const canRot = Boolean(def?.rotatable);
        const iconHtml = iconImg(uiState.selectedItem, it?.name);
        if (bIcon.dataset.item !== uiState.selectedItem) {
          bIcon.innerHTML = iconHtml;
          bIcon.dataset.item = uiState.selectedItem;
        }
        bName.textContent = `${it?.name || uiState.selectedItem} (${countInv(session.inv, uiState.selectedItem)})`;
        if (canRot) {
          bFace.textContent = DIR_LABELS[uiState.buildDir & 3];
          bFace.classList.remove('hint');
          bRotGrp.hidden = false;
        } else {
          bFace.textContent = def?.kind === 'pole' ? 'DRAG TO AUTO-WIRE' : 'CLICK TO USE';
          bFace.classList.add('hint');
          bRotGrp.hidden = true;
        }
      }
    }
  }

  // Daylight clock
  const sun = daylightFactor(session.dayTime);
  $('hud-clock').textContent = sun > 0.72 ? '☀ DAY' : sun > 0.32 ? '🌇 DUSK' : '🌙 NIGHT';

  // Vitals
  const hpPct = Math.max(0, Math.min(100, (session.player.hp / session.player.maxHp) * 100));
  $('hp-fill').style.width = `${hpPct}%`;
  $('hp-val').textContent = `${Math.round(session.player.hp)}`;
  $('ammo-val').textContent = String(countInv(session.inv, 'ammo_ap') + countInv(session.inv, 'ammo_std'));
  $('ration-val').textContent = String(countInv(session.inv, 'med_ration'));
  $('minimap-coords').textContent = `${Math.floor(session.player.x)}, ${Math.floor(session.player.y)}`;

  // Quickbar counts in-place (avoid re-creating DOM nodes every tick)
  const slots = $('quickbar').children;
  for (let i = 0; i < slots.length; i++) {
    const id = session.quickbar[i];
    if (!id) continue;
    const cnt = countInv(session.inv, id);
    const cntEl = slots[i].querySelector('.qb-count');
    if (cntEl && cntEl.textContent !== String(cnt)) cntEl.textContent = String(cnt);
    slots[i].classList.toggle('empty-count', cnt === 0);
    slots[i].classList.toggle('selected', uiState.selectedItem === id);
  }

  // Craft queue strip
  const cq = $('craft-queue');
  if (session.craftQueue.length === 0) {
    if (cq.childElementCount > 0) cq.innerHTML = '';
  } else {
    // Group consecutive identical recipes for crisp visual display
    const grouped = [];
    for (let i = 0; i < session.craftQueue.length; i++) {
      const q = session.craftQueue[i];
      if (grouped.length && grouped[grouped.length - 1].recipeId === q.recipeId && i > 0) {
        grouped[grouped.length - 1].count++;
      } else {
        grouped.push({ recipeId: q.recipeId, count: 1, index: i, pct: i === 0 ? 1 - q.timeLeft / q.totalTime : 0 });
      }
    }
    cq.innerHTML = grouped.slice(0, 8).map(g => {
      const outId = Object.keys(RECIPES[g.recipeId]?.out || {})[0] || g.recipeId;
      return `<div class="cq-slot" data-cq="${g.index}" title="Crafting ${esc(RECIPES[g.recipeId]?.name || g.recipeId)} · Right-click to cancel">${iconImg(outId)}<span class="cq-prog" style="width:${Math.round(g.pct * 100)}%"></span>${g.count > 1 ? `<span class="cq-cnt">${g.count}</span>` : ''}</div>`;
    }).join('');
    cq.querySelectorAll('.cq-slot').forEach(el => {
      el.addEventListener('contextmenu', ev => {
        ev.preventDefault();
        cancelCraftAt(session, Number(el.dataset.cq));
        updateHud();
      });
    });
  }

  // Milestone checklist
  let doneCount = 0;
  let foundNext = false;
  const listHtml = MILESTONES.map(m => {
    const ok = m.check(session);
    if (ok) doneCount++;
    const cls = ok ? 'done' : (!foundNext ? (foundNext = true, 'next') : '');
    return `<li class="${cls}">${esc(m.label)}</li>`;
  }).join('');
  $('milestone-count').textContent = `${doneCount}/${MILESTONES.length}`;
  if ($('milestone-list').dataset.hash !== listHtml) {
    $('milestone-list').innerHTML = listHtml;
    $('milestone-list').dataset.hash = listHtml;
  }
}

// ============================================================
// FLOATING TOOLTIP CONTROLLER
// ============================================================

function showTooltip(html, x, y) {
  const tip = $('hover-tip');
  tip.innerHTML = html;
  tip.hidden = false;
  const pad = 14;
  const rect = tip.getBoundingClientRect();
  let lx = x + pad;
  let ly = y + pad;
  if (lx + rect.width > window.innerWidth - 8) lx = Math.max(8, x - rect.width - pad);
  if (ly + rect.height > window.innerHeight - 8) ly = Math.max(8, y - rect.height - pad);
  tip.style.left = `${lx}px`;
  tip.style.top = `${ly}px`;
}

function hideTooltip() {
  $('hover-tip').hidden = true;
}

function bindItemTooltip(el, itemId, recipeId = '') {
  const item = ITEMS[itemId] || FLUIDS[itemId];
  const rec = recipeId ? RECIPES[recipeId] : RECIPES[itemId];
  const buildHtml = () => {
    let h = `<strong>${esc(item?.name || rec?.name || itemId)}</strong>`;
    if (item?.desc) h += `<div class="tip-sub">${esc(item.desc)}</div>`;
    if (rec && rec.in && Object.keys(rec.in).length > 0) {
      h += `<div class="tip-ing">`;
      for (const [k, v] of Object.entries(rec.in)) {
        const have = countInv(session.inv, k);
        h += `<span class="${have >= v ? 'ok' : 'bad'}">${esc(ITEMS[k]?.name || k)} ${have}/${v}</span>`;
      }
      if (rec.fluidIn) {
        for (const [fk, fv] of Object.entries(rec.fluidIn)) {
          h += `<span class="ok">${esc(FLUIDS[fk]?.name || fk)} ${fv}</span>`;
        }
      }
      h += `</div>`;
      h += `<div class="tip-sub" style="margin-top:4px">Time: ${rec.time}s · Output: ${Object.entries(rec.out || {}).map(([k, v]) => `${v}× ${ITEMS[k]?.name || k}`).join(', ') || Object.entries(rec.fluidOut || {}).map(([k, v]) => `${v} ${FLUIDS[k]?.name || k}`).join(', ')}</div>`;
    }
    return h;
  };
  el.addEventListener('pointerenter', ev => showTooltip(buildHtml(), ev.clientX, ev.clientY));
  el.addEventListener('pointermove', ev => showTooltip(buildHtml(), ev.clientX, ev.clientY));
  el.addEventListener('pointerleave', hideTooltip);
}

// ============================================================
// MODALS: CRAFTING [E], INSPECTOR, TECH [T], MAP [M], STATS [P], MENU [ESC]
// ============================================================

function openModal(kind, title) {
  lastFocus = document.activeElement;
  modalKind = kind;
  clearInput();
  hideTooltip();
  $('modal-title').textContent = title;
  const dlg = $('modal');
  if (!dlg.open) dlg.showModal();
  if (kind === 'menu') {
    checkpoint(true);
    void persist();
  }
  renderModalContent();
}

function closeModal() {
  const dlg = $('modal');
  if (dlg.open) dlg.close();
  modalKind = '';
  inspectedEntId = 0;
  uiState.inspectedId = 0;
  hideTooltip();
  if (lastFocus && typeof lastFocus.focus === 'function' && playing) {
    $('viewport').focus();
  }
}

function renderModalContent() {
  const body = $('modal-body');
  if (modalKind === 'craft') renderCraftModal(body);
  else if (modalKind === 'inspect') renderInspectorModal(body);
  else if (modalKind === 'tech') renderTechModal(body);
  else if (modalKind === 'bpbook') renderBlueprintBookModal(body);
  else if (modalKind === 'map') renderMapModal(body);
  else if (modalKind === 'stats') renderStatsModal(body);
  else if (modalKind === 'menu') renderMenuModal(body);
  else if (modalKind === 'help') renderHelpModal(body);
  else if (modalKind === 'victory') renderVictoryModal(body);
}

function loadSavedBlueprints() {
  try {
    const raw = JSON.parse(localStorage.getItem(BP_BOOK_KEY) || '[]');
    return Array.isArray(raw) ? raw.slice(0, 16) : [];
  } catch {
    return [];
  }
}

function saveUserBlueprints(list) {
  try {
    localStorage.setItem(BP_BOOK_KEY, JSON.stringify(list.slice(0, 16)));
  } catch { /* ignore */ }
}

function encodeBlueprintCode(entries, name = 'Custom Blueprint') {
  const clean = entries.slice(0, 64).map(e => ({ t: e.t, dx: e.dx | 0, dy: e.dy | 0, d: e.d & 3, r: e.r || '' }));
  return 'IW1:' + btoa(encodeURIComponent(JSON.stringify({ n: String(name).slice(0, 32), e: clean })));
}

function decodeBlueprintCode(code) {
  try {
    const trimmed = String(code || '').trim();
    const raw = trimmed.startsWith('IW1:') ? trimmed.slice(4) : trimmed;
    const parsed = JSON.parse(decodeURIComponent(atob(raw)));
    const arr = Array.isArray(parsed?.e) ? parsed.e : (Array.isArray(parsed) ? parsed : null);
    if (!arr || !arr.length) return null;
    const valid = arr
      .filter(e => e && ENTITIES[e.t] && e.t !== 'wreck_pod' && Number.isFinite(e.dx) && Number.isFinite(e.dy))
      .slice(0, 64)
      .map(e => ({ t: e.t, dx: Math.max(-24, Math.min(24, Math.round(e.dx))), dy: Math.max(-24, Math.min(24, Math.round(e.dy))), d: (e.d || 0) & 3, r: RECIPES[e.r] || ITEMS[e.r] || e.r === 'in' || e.r === 'out' ? e.r : '' }));
    return valid.length ? { name: String(parsed?.n || 'Imported Blueprint').slice(0, 32), entries: valid } : null;
  } catch {
    return null;
  }
}

function activateBlueprintEntries(entries, label = 'Blueprint') {
  uiState.selectedItem = '';
  uiState.toolMode = 'blueprint';
  uiState.blueprint = clone(entries);
  uiState.blueprintId++;
  uiState.buildDir = 0;
  closeModal();
  renderQuickbar();
  updateHud();
  showToast(`Loaded "${label}" (${entries.length} structures) — Click to build or queue Drone Ghosts!`, 2600);
}

function renderBlueprintBookModal(body) {
  const userBps = loadSavedBlueprints();
  const activeCount = uiState.blueprint?.length || 0;
  const activeCode = activeCount > 0 ? encodeBlueprintCode(uiState.blueprint, 'My Factory Block') : '';

  body.innerHTML = `
    <div class="sub-pane">
      <h3><span>STARTER &amp; MID-GAME ENGINEERING TEMPLATES</span><span>1-Click Load into 3D Hologram Stamp · Quad-Drones Auto-Build Missing Ghosts!</span></h3>
      <div class="bp-grid" id="bp-presets">
        ${BLUEPRINT_PRESETS.map(bp => `
          <div class="bp-card">
            <div class="bp-card-head">
              ${iconImg(bp.icon, bp.name)}
              <div>
                <strong style="font-size:12.5px;color:var(--amber-hi);display:block">${esc(bp.name)}</strong>
                <span style="font-size:10.5px;color:var(--muted)">${bp.entries.length} structures</span>
              </div>
            </div>
            <div style="font-size:11.5px;color:var(--muted);line-height:1.35;flex:1">${esc(bp.desc)}</div>
            <button type="button" class="btn-primary" data-preset="${bp.id}" style="padding:7px 12px;font-size:11.5px">📐 LOAD &amp; STAMP IN 3D</button>
          </div>
        `).join('')}
      </div>
    </div>
    <div class="insp-grid">
      <div class="sub-pane">
        <h3>
          <span>MY SAVED BLUEPRINTS (${userBps.length})</span>
          ${activeCount > 0 ? `<button type="button" class="mini-act" id="bp-save-cur">+ SAVE ACTIVE (${activeCount})</button>` : ''}
        </h3>
        ${userBps.length === 0
          ? '<p style="margin:2px 0;font-size:11.5px;color:var(--muted)">Press <kbd>B</kbd> and drag across any factory block to copy it, then click <strong>+ SAVE ACTIVE</strong> here.</p>'
          : `<div style="display:flex;flex-direction:column;gap:5px">${userBps.map((ub, idx) => `
              <div class="insp-row">
                <span><strong>${esc(ub.name)}</strong> <small style="color:var(--muted)">(${ub.entries.length} pcs)</small></span>
                <span style="display:flex;gap:5px">
                  <button type="button" class="mini-act" data-load-ub="${idx}">LOAD</button>
                  <button type="button" class="mini-act" data-del-ub="${idx}">✕</button>
                </span>
              </div>
            `).join('')}</div>`}
      </div>
      <div class="sub-pane">
        <h3><span>SHAREABLE BLUEPRINT STRING</span><span>Export / Import</span></h3>
        <div class="bp-share-row">
          <input id="bp-code-in" class="bp-share-input" type="text" value="${esc(activeCode)}" placeholder="Paste IW1:... blueprint string here" aria-label="Blueprint share code">
          <button type="button" class="btn-secondary" id="bp-copy-code" ${activeCount === 0 ? 'disabled' : ''}>COPY</button>
          <button type="button" class="btn-primary" id="bp-import-code">IMPORT</button>
        </div>
      </div>
    </div>
  `;

  body.querySelectorAll('[data-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = BLUEPRINT_PRESETS.find(x => x.id === btn.dataset.preset);
      if (p) activateBlueprintEntries(p.entries, p.name);
    });
  });
  body.querySelector('#bp-save-cur')?.addEventListener('click', () => {
    if (!uiState.blueprint?.length) return;
    const list = loadSavedBlueprints();
    list.unshift({ name: `Blueprint #${list.length + 1}`, entries: clone(uiState.blueprint) });
    saveUserBlueprints(list);
    sound.playSfx('ui_click');
    renderModalContent();
  });
  body.querySelectorAll('[data-load-ub]').forEach(btn => {
    btn.addEventListener('click', () => {
      const ub = userBps[Number(btn.dataset.loadUb)];
      if (ub) activateBlueprintEntries(ub.entries, ub.name);
    });
  });
  body.querySelectorAll('[data-del-ub]').forEach(btn => {
    btn.addEventListener('click', () => {
      const list = loadSavedBlueprints();
      list.splice(Number(btn.dataset.delUb), 1);
      saveUserBlueprints(list);
      renderModalContent();
    });
  });
  body.querySelector('#bp-copy-code')?.addEventListener('click', () => {
    const inp = body.querySelector('#bp-code-in');
    if (inp?.value) {
      navigator.clipboard?.writeText?.(inp.value).catch(() => {});
      inp.select();
      showToast('Copied Blueprint Share String!');
    }
  });
  body.querySelector('#bp-import-code')?.addEventListener('click', () => {
    const inp = body.querySelector('#bp-code-in');
    const decoded = decodeBlueprintCode(inp?.value || '');
    if (decoded) {
      activateBlueprintEntries(decoded.entries, decoded.name);
    } else {
      showToast('Invalid blueprint string', 1600);
    }
  });
}

function renderCraftModal(body) {
  const invEntries = Object.entries(session.inv).filter(([, c]) => c > 0).sort((a, b) => a[0].localeCompare(b[0]));
  const query = craftSearch.trim().toLowerCase();
  const recipes = Object.values(RECIPES).filter(r => {
    if (r.station !== 'craft') return false;
    if (!isRecipeUnlocked(r.id, session.unlocked)) return false;
    const outKey = Object.keys(r.out)[0];
    if (query) {
      return (r.name || '').toLowerCase().includes(query) || (ITEMS[outKey]?.name || '').toLowerCase().includes(query);
    }
    return ITEMS[outKey]?.cat === craftTab;
  });

  if (!RECIPES[selectedRecipeId] || !isRecipeUnlocked(selectedRecipeId, session.unlocked)) {
    selectedRecipeId = recipes[0]?.id || 'belt_1';
  }
  const selRec = RECIPES[selectedRecipeId];
  const selOut = selRec ? Object.keys(selRec.out)[0] : 'belt_1';
  const selMax = selRec ? maxCraftable(session, selRec.id) : 0;

  body.innerHTML = `
    <div class="craft-layout">
      <section class="sub-pane">
        <h3><span>ENGINEER INVENTORY</span><span>${invEntries.length} stacks · Click to hold · Shift+Click to Quickbar</span></h3>
        <div class="item-grid" id="inv-grid"></div>
      </section>
      <section class="sub-pane">
        <div class="craft-head-tools">
          <h3 style="flex:1"><span>HAND-CRAFTING (AUTO-QUEUES SUB-PARTS)</span></h3>
          <input id="craft-search" class="craft-search" type="search" placeholder="Search items…" value="${esc(craftSearch)}" aria-label="Search craftable items">
        </div>
        <div class="cat-tabs" id="craft-tabs">
          ${CATEGORIES.map(c => `<button type="button" class="cat-tab ${!query && c.id === craftTab ? 'active' : ''}" data-tab="${c.id}">${esc(c.name)}</button>`).join('')}
        </div>
        <div class="item-grid" id="recipe-grid"></div>
        ${selRec ? `
          <div class="recipe-detail-card" id="recipe-detail">
            <div class="rd-left">
              ${iconImg(selOut, selRec.name)}
              <div class="rd-meta">
                <strong>${esc(ITEMS[selOut]?.name || selRec.name)} ${Object.values(selRec.out)[0] > 1 ? `×${Object.values(selRec.out)[0]}` : ''}</strong>
                <span>${esc(ITEMS[selOut]?.desc || '')} · ${selRec.time}s</span>
                <div class="rd-ings">
                  ${Object.entries(selRec.in).map(([k, v]) => {
                    const have = countInv(session.inv, k);
                    return `<em class="${have >= v ? 'ok' : 'bad'}">${esc(ITEMS[k]?.name || k)} ${have}/${v}</em>`;
                  }).join('')}
                </div>
              </div>
            </div>
            <div class="rd-actions">
              <button type="button" class="btn-primary" id="rd-c1" ${selMax === 0 ? 'disabled' : ''}>+1</button>
              <button type="button" class="btn-secondary" id="rd-c5" ${selMax === 0 ? 'disabled' : ''}>+5</button>
              <button type="button" class="btn-ghost" id="rd-call" ${selMax === 0 ? 'disabled' : ''}>MAX (${selMax})</button>
            </div>
          </div>
        ` : ''}
      </section>
    </div>
  `;

  const searchEl = body.querySelector('#craft-search');
  searchEl?.addEventListener('input', ev => {
    craftSearch = ev.target.value;
    const pos = ev.target.selectionStart || craftSearch.length;
    renderModalContent();
    const nextInput = $('modal-body').querySelector('#craft-search');
    if (nextInput) { nextInput.focus(); nextInput.setSelectionRange(pos, pos); }
  });

  const invGrid = body.querySelector('#inv-grid');
  for (const [id, cnt] of invEntries) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'slot-btn' + (uiState.selectedItem === id ? ' active' : '');
    b.innerHTML = `${iconImg(id, ITEMS[id]?.name)}<b>${cnt}</b>`;
    b.addEventListener('click', ev => {
      if (ev.shiftKey) {
        const empty = session.quickbar.indexOf('');
        session.quickbar[empty >= 0 ? empty : 9] = id;
        renderQuickbar();
        showToast(`Pinned ${ITEMS[id]?.name} to Quickbar`);
      } else if (ITEMS[id]?.placeEntity || ITEMS[id]?.placeTile || id === 'repair_pack' || id === 'grenade') {
        uiState.toolMode = '';
        uiState.selectedItem = id;
        renderQuickbar();
        closeModal();
      } else if (id === 'med_ration') {
        if (useFieldRation(session)) renderModalContent();
      }
    });
    bindItemTooltip(b, id);
    invGrid.appendChild(b);
  }

  body.querySelectorAll('#craft-tabs .cat-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      craftTab = tab.dataset.tab;
      craftSearch = '';
      renderModalContent();
    });
  });

  const recGrid = body.querySelector('#recipe-grid');
  for (const r of recipes) {
    const outKey = Object.keys(r.out)[0];
    const maxC = maxCraftable(session, r.id);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'slot-btn' + (maxC === 0 ? ' cant' : '') + (selectedRecipeId === r.id ? ' active' : '');
    b.dataset.recipe = r.id;
    b.innerHTML = `${iconImg(outKey, r.name)}${maxC > 0 ? `<b>${maxC}</b>` : ''}`;
    b.addEventListener('pointerenter', () => { selectedRecipeId = r.id; });
    b.addEventListener('click', () => {
      selectedRecipeId = r.id;
      if (queueHandCraft(session, r.id, 1)) {
        updateHud();
      }
      renderModalContent();
    });
    b.addEventListener('contextmenu', ev => {
      ev.preventDefault();
      selectedRecipeId = r.id;
      if (queueHandCraft(session, r.id, Math.min(5, Math.max(1, maxC)))) {
        updateHud();
      }
      renderModalContent();
    });
    bindItemTooltip(b, outKey, r.id);
    recGrid.appendChild(b);
  }

  body.querySelector('#rd-c1')?.addEventListener('click', () => {
    if (selRec && queueHandCraft(session, selRec.id, 1)) { renderModalContent(); updateHud(); }
  });
  body.querySelector('#rd-c5')?.addEventListener('click', () => {
    if (selRec && queueHandCraft(session, selRec.id, Math.min(5, Math.max(1, selMax)))) { renderModalContent(); updateHud(); }
  });
  body.querySelector('#rd-call')?.addEventListener('click', () => {
    if (selRec && selMax > 0 && queueHandCraft(session, selRec.id, Math.min(20, selMax))) { renderModalContent(); updateHud(); }
  });
}

function renderInspectorModal(body) {
  const ent = session.entities.find(e => e.id === inspectedEntId);
  if (!ent) { closeModal(); return; }
  const def = ENTITIES[ent.t];
  $('modal-title').textContent = `${def.name.toUpperCase()} (${ent.x}, ${ent.y})`;

  const statusText = {
    working: '🟢 Operational',
    idle: '🟡 Idle / Waiting for Inputs',
    no_power: '🔴 No Electrical Power (Place Pole Nearby)',
    no_fuel: '🔴 Out of Fuel / Ammo',
    full: '🟠 Output Buffer Full',
    no_recipe: '🟡 No Recipe Selected',
    no_fluid: '🔴 Waiting for Fluid Connection',
  }[ent.status] || ent.status;

  let html = `
    <div class="insp-row">
      <span><strong>Status:</strong> ${statusText}</span>
      <span style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <span><strong>HP:</strong> ${Math.round(ent.hp)} / ${ent.maxHp} ${ent.netId >= 0 ? `· <strong>Grid:</strong> ${Math.round(ent.powerSat * 100)}%` : ''}</span>
        ${def.rotatable ? `<button type="button" class="mini-act" id="insp-rotate" title="Rotate Building 90° [R]">↻ ROTATE (${DIR_LABELS[ent.d & 3].split(' ')[0]})</button>` : ''}
      </span>
    </div>
  `;

  // Progress bar & fuel/fluid readouts
  if (def.kind === 'furnace' || def.kind === 'assembler' || def.kind === 'chem' || def.kind === 'refinery' || def.kind === 'lab' || def.kind === 'drill') {
    html += `<div class="progress-wide"><i style="width:${Math.round(Math.min(1, ent.progress) * 100)}%"></i></div>`;
  }
  if (def.burner) {
    html += `
      <div class="insp-row">
        <span><strong>Fuel Reserve:</strong> ${Math.round(ent.fuelKj)} kJ · Stored: ${['solid_fuel', 'coal', 'timber'].map(f => ent.inv[f] ? `${ITEMS[f].name}×${ent.inv[f]}` : '').filter(Boolean).join(', ') || 'None'}</span>
        <div>
          <button type="button" class="btn-secondary" id="insp-add-coal">+10 Coal</button>
          <button type="button" class="btn-ghost" id="insp-add-wood">+10 Timber</button>
        </div>
      </div>
    `;
  }
  if (def.fluidCap) {
    const f1 = ent.fluid ? `${FLUIDS[ent.fluid]?.name || ent.fluid}: ${Math.round(ent.fluidAmt)}` : 'Empty';
    const f2 = ent.fluid2 ? ` · ${FLUIDS[ent.fluid2]?.name || ent.fluid2}: ${Math.round(ent.fluidAmt2)}` : '';
    const f3 = ent.fluid3 ? ` · Output ${FLUIDS[ent.fluid3]?.name || ent.fluid3}: ${Math.round(ent.fluidAmt3)}` : '';
    html += `<div class="insp-row"><span><strong>Fluids:</strong> ${f1}${f2}${f3} (Cap ${def.fluidCap})</span></div>`;
  }

  // Overclock Module Slots (Speed, Yield & Eco Modules + Beacon Broadcast Status!)
  if (def.moduleSlots > 0) {
    const mods = slottedModulesOf(ent);
    const mb = ent.modBonuses || { speed: 0, power: 0, prod: 0, poll: 0, beaconed: false };
    const fmtSigned = v => `${v >= 0 ? '+' : ''}${Math.round(v * 100)}%`;
    const bonusSummary = `Speed ${fmtSigned(mb.speed)} · Power ${fmtSigned(mb.power)}${mb.prod > 0 ? ` · Bonus Yield +${Math.round(mb.prod * 100)}%` : ''}${mb.beaconed ? ' · ⚡ BEACON BOOSTED' : ''}`;
    const availModIds = def.kind === 'beacon' ? ['mod_speed', 'mod_eff'] : ['mod_speed', 'mod_prod', 'mod_eff'];
    html += `
      <div class="sub-pane">
        <h3><span>OVERCLOCK MODULE SLOTS (${mods.length} / ${def.moduleSlots})</span><span style="color:var(--cyan)">${bonusSummary}</span></h3>
        <div class="mod-slot-bar">
          ${mods.map(mid => `<button type="button" class="mod-chip" data-unslot-mod="${mid}" title="Click to unslot ${esc(ITEMS[mid].name)}">${iconImg(mid)}${esc(ITEMS[mid].name)} ✕</button>`).join('')}
          ${mods.length < def.moduleSlots ? availModIds.map(mid => {
            const have = countInv(session.inv, mid);
            return `<button type="button" class="btn-ghost" data-slot-mod="${mid}" style="padding:4px 9px;font-size:11px" ${have === 0 ? 'disabled' : ''}>+ ${esc(ITEMS[mid].name)} (${have})</button>`;
          }).join('') : ''}
        </div>
      </div>
    `;
  }

  // Roboport Tower Hangar Controls
  if (def.kind === 'roboport') {
    const extra = countInv(ent.inv, 'drone_bot');
    html += `
      <div class="insp-row">
        <span><strong>Drone Hangar:</strong> ${Math.min(8, 2 + extra)} / 8 Active Quad-Drones (2 built-in + ${extra} docked) · 52×52 Sector Coverage</span>
        <button type="button" class="btn-primary" id="insp-dock-drones">+ DOCK QUAD-DRONES (${countInv(session.inv, 'drone_bot')})</button>
      </div>
    `;
  }

  // Siege Artillery Shell Loader
  if (def.kind === 'turret_artillery') {
    html += `
      <div class="insp-row">
        <span><strong>Siege Magazine:</strong> ${ent.inv.artillery_shell || 0} / 10 Artillery Shells · 46-Tile Bombardment Range</span>
        <button type="button" class="btn-primary" id="insp-load-shells">+ LOAD SHELLS (${countInv(session.inv, 'artillery_shell')})</button>
      </div>
    `;
  }

  // Orbital Launch Silo Special Controls!
  if (def.kind === 'silo') {
    const pct = Math.round((ent.rocketParts / ROCKET_PARTS_REQUIRED) * 100);
    const ready = ent.rocketParts >= ROCKET_PARTS_REQUIRED && ent.rocketLaunching === 0;
    html += `
      <div class="sub-pane">
        <h3><span>ORBITAL ROCKET ASSEMBLY</span><span>${ent.rocketParts} / ${ROCKET_PARTS_REQUIRED} Stages (${pct}%)</span></h3>
        <div class="progress-wide"><i style="width:${pct}%;background:${ready ? 'var(--green)' : 'var(--amber)'}"></i></div>
        <div class="insp-row">
          <span>Parts in Silo: Aero Frame×${ent.inv.low_density || 0} · Propellant×${ent.inv.rocket_fuel || 0} · Guidance Core×${ent.inv.rocket_control || 0} · Beacon×${ent.inv.satellite || 0}</span>
          <div style="display:flex;gap:6px">
            <button type="button" class="btn-secondary" id="insp-load-silo">LOAD ROCKET PARTS</button>
            <button type="button" class="btn-primary" id="insp-launch-rocket" ${ready ? '' : 'disabled'}>🚀 LAUNCH ROCKET!</button>
          </div>
        </div>
      </div>
    `;
  }

  // Recipe Selector for Fabricators & Chemical Plants
  if (def.kind === 'assembler' || def.kind === 'chem') {
    const validRecs = Object.values(RECIPES).filter(r => {
      if (!isRecipeUnlocked(r.id, session.unlocked)) return false;
      if (def.kind === 'chem') return r.station === 'chem';
      if (r.station !== 'craft' && r.station !== 'asm') return false;
      const ingCount = Object.keys(r.in).length;
      if (ingCount > def.maxIng) return false;
      if (r.fluidIn && def.tier < 2) return false;
      return true;
    });
    html += `
      <div class="sub-pane">
        <h3><span>SELECT MACHINE RECIPE</span><span>Current: ${esc(RECIPES[ent.r]?.name || 'None')}</span></h3>
        <div class="item-grid" id="insp-recipes"></div>
      </div>
    `;
      // Input/output transfer row (exclude slotted modules from input summary)
      html += `
      <div class="insp-row">
        <span><strong>Inputs:</strong> ${Object.entries(ent.inv).filter(([k]) => !ITEMS[k]?.module).map(([k, v]) => `${ITEMS[k]?.name || k}×${v}`).join(', ') || 'Empty'} · <strong>Outputs:</strong> ${Object.entries(ent.outInv).map(([k, v]) => `${ITEMS[k]?.name || k}×${v}`).join(', ') || 'Empty'}</span>
        <div style="display:flex;gap:6px">
          <button type="button" class="btn-secondary" id="insp-load-inputs">LOAD INPUTS</button>
          <button type="button" class="btn-primary" id="insp-take-out">TAKE OUTPUTS</button>
        </div>
      </div>
    `;
    body.innerHTML = html;
    const rg = body.querySelector('#insp-recipes');
    for (const r of validRecs) {
      const outKey = Object.keys(r.out || {})[0] || Object.keys(r.fluidOut || {})[0];
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'slot-btn' + (ent.r === r.id ? ' active' : '');
      b.innerHTML = iconImg(outKey, r.name);
      b.addEventListener('click', () => {
        // Refund old unconsumed inputs while keeping slotted modules intact!
        for (const k in ent.inv) {
          if (!ITEMS[k]?.module) { addInv(session.inv, k, ent.inv[k]); delete ent.inv[k]; }
        }
        ent.r = r.id;
        ent.progress = 0;
        sound.playSfx('ui_click');
        renderModalContent();
      });
      bindItemTooltip(b, outKey, r.id);
      rg.appendChild(b);
    }
  } else if (def.kind === 'inserter' && def.filter) {
    html += `
      <div class="sub-pane">
        <h3><span>FILTER INSERTER ITEM</span><span>Active Filter: ${esc(ITEMS[ent.r]?.name || 'Any Item')}</span></h3>
        <div style="display:flex;gap:6px;margin-bottom:6px"><button type="button" class="btn-ghost" id="insp-clear-filter">CLEAR FILTER</button></div>
        <div class="item-grid" id="insp-filters"></div>
      </div>
    `;
    body.innerHTML = html;
    body.querySelector('#insp-clear-filter').addEventListener('click', () => { ent.r = ''; renderModalContent(); });
    const fg = body.querySelector('#insp-filters');
    for (const item of Object.values(ITEMS)) {
      if (item.placeEntity) continue;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'slot-btn' + (ent.r === item.id ? ' active' : '');
      b.innerHTML = iconImg(item.id, item.name);
      b.addEventListener('click', () => { ent.r = item.id; renderModalContent(); });
      bindItemTooltip(b, item.id);
      fg.appendChild(b);
    }
  } else if (def.kind === 'chest') {
    const entries = Object.entries(ent.inv).filter(([, v]) => v > 0);
    if (ent.t === 'chest_requester') {
      html += `
        <div class="sub-pane">
          <h3><span>DRONE LOGISTICS REQUEST ITEM</span><span>Requesting: ${esc(ITEMS[ent.r]?.name || 'None Selected')} (Quad-Drones auto-deliver up to 32!)</span></h3>
          <div class="item-grid" id="req-items"></div>
        </div>
      `;
    }
    html += `
      <div class="insp-grid">
        <div class="sub-pane">
          <h3><span>${ent.t === 'chest_provider' ? 'PROVIDER VAULT (FEEDS DRONES)' : 'CHEST CONTENTS'}</span><button type="button" class="mini-act" id="insp-take-all">TAKE ALL</button></h3>
          <div class="item-grid" id="chest-items"></div>
        </div>
        <div class="sub-pane">
          <h3><span>DEPOSIT FROM INVENTORY</span><span>Click to store ×25</span></h3>
          <div class="item-grid" id="chest-dep"></div>
        </div>
      </div>
    `;
    body.innerHTML = html;
    if (ent.t === 'chest_requester') {
      const rq = body.querySelector('#req-items');
      for (const item of Object.values(ITEMS)) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'slot-btn' + (ent.r === item.id ? ' active' : '');
        b.innerHTML = iconImg(item.id, item.name);
        b.addEventListener('click', () => { ent.r = ent.r === item.id ? '' : item.id; sound.playSfx('ui_click'); renderModalContent(); });
        bindItemTooltip(b, item.id);
        rq.appendChild(b);
      }
    }
    body.querySelector('#insp-take-all').addEventListener('click', () => {
      for (const k of Object.keys(ent.inv)) { addInv(session.inv, k, ent.inv[k]); delete ent.inv[k]; }
      renderModalContent();
      updateHud();
    });
    const ci = body.querySelector('#chest-items');
    for (const [k, v] of entries) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'slot-btn';
      b.innerHTML = `${iconImg(k)}<b>${v}</b>`;
      b.addEventListener('click', () => { addInv(session.inv, k, v); delete ent.inv[k]; renderModalContent(); updateHud(); });
      bindItemTooltip(b, k);
      ci.appendChild(b);
    }
    const cd = body.querySelector('#chest-dep');
    for (const [k, v] of Object.entries(session.inv)) {
      if (v <= 0) continue;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'slot-btn';
      b.innerHTML = `${iconImg(k)}<b>${v}</b>`;
      b.addEventListener('click', () => {
        const move = Math.min(25, v);
        takeInv(session.inv, k, move);
        addInv(ent.inv, k, move);
        renderModalContent();
        updateHud();
      });
      bindItemTooltip(b, k);
      cd.appendChild(b);
    }
  } else if (def.kind === 'furnace') {
    html += `
      <div class="insp-row">
        <span><strong>Smelting:</strong> ${Object.entries(ent.inv).filter(([k]) => !fuelValueKj(k)).map(([k, v]) => `${ITEMS[k]?.name}×${v}`).join(', ') || 'None'} · <strong>Output:</strong> ${Object.entries(ent.outInv).map(([k, v]) => `${ITEMS[k]?.name}×${v}`).join(', ') || 'Empty'}</span>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button type="button" class="btn-secondary" id="insp-add-ore">+20 Ore</button>
          <button type="button" class="btn-primary" id="insp-take-out">TAKE OUTPUTS</button>
        </div>
      </div>
    `;
    body.innerHTML = html;
  } else if (def.kind === 'lab') {
    html += `
      <div class="insp-row">
        <span><strong>Loaded Vials:</strong> ${Object.entries(ent.inv).map(([k, v]) => `${ITEMS[k]?.name}×${v}`).join(', ') || 'None'}</span>
        <button type="button" class="btn-primary" id="insp-load-vials">LOAD SCIENCE VIALS</button>
      </div>
    `;
    body.innerHTML = html;
  } else if (def.kind === 'turret_gun') {
    html += `
      <div class="insp-row">
        <span><strong>Loaded Magazines:</strong> Standard×${ent.inv.ammo_std || 0} · Piercing×${ent.inv.ammo_ap || 0}</span>
        <button type="button" class="btn-primary" id="insp-load-ammo">LOAD AMMO</button>
      </div>
    `;
    body.innerHTML = html;
  } else {
    body.innerHTML = html;
  }

  // Bind module slot/unslot, roboport drone dock & artillery shell buttons
  body.querySelectorAll('[data-slot-mod]').forEach(btn => {
    btn.addEventListener('click', () => {
      const res = slotModuleInEntity(session, ent, btn.dataset.slotMod);
      if (!res.ok && res.reason) showToast(res.reason, 1500);
      renderModalContent();
      updateHud();
    });
  });
  body.querySelectorAll('[data-unslot-mod]').forEach(btn => {
    btn.addEventListener('click', () => {
      unslotModuleFromEntity(session, ent, btn.dataset.unslotMod);
      renderModalContent();
      updateHud();
    });
  });
  body.querySelector('#insp-dock-drones')?.addEventListener('click', () => {
    const room = Math.max(0, 6 - countInv(ent.inv, 'drone_bot'));
    const q = Math.min(room, countInv(session.inv, 'drone_bot'));
    if (q > 0) { takeInv(session.inv, 'drone_bot', q); addInv(ent.inv, 'drone_bot', q); renderModalContent(); updateHud(); }
    else showToast(room === 0 ? 'Roboport hangar full (8/8)' : 'No Quad-Drones in inventory');
  });
  body.querySelector('#insp-load-shells')?.addEventListener('click', () => {
    const q = Math.min(10 - (ent.inv.artillery_shell || 0), countInv(session.inv, 'artillery_shell'));
    if (q > 0) { takeInv(session.inv, 'artillery_shell', q); addInv(ent.inv, 'artillery_shell', q); renderModalContent(); updateHud(); }
    else showToast('No Artillery Shells in inventory');
  });

  // Bind common action buttons inside inspector
  body.querySelector('#insp-rotate')?.addEventListener('click', () => {
    if (rotateEntityAt(session, ent.x, ent.y, false)) {
      sound.playSfx('rotate');
      renderModalContent();
    } else {
      showToast('No clearance to rotate here');
    }
  });
  body.querySelector('#insp-add-coal')?.addEventListener('click', () => {
    const q = Math.min(10, countInv(session.inv, 'coal'));
    if (q > 0) { takeInv(session.inv, 'coal', q); addInv(ent.inv, 'coal', q); renderModalContent(); }
    else showToast('No Anthracite Coal in inventory');
  });
  body.querySelector('#insp-add-wood')?.addEventListener('click', () => {
    const q = Math.min(10, countInv(session.inv, 'timber'));
    if (q > 0) { takeInv(session.inv, 'timber', q); addInv(ent.inv, 'timber', q); renderModalContent(); }
    else showToast('No Timber in inventory');
  });
  body.querySelector('#insp-add-ore')?.addEventListener('click', () => {
    for (const ore of ['iron_ore', 'copper_ore', 'stone', 'iron_plate']) {
      if (ore === 'iron_plate' && !session.unlocked.has('steel_smelting')) continue;
      const q = Math.min(20, countInv(session.inv, ore));
      if (q > 0) { takeInv(session.inv, ore, q); addInv(ent.inv, ore, q); renderModalContent(); return; }
    }
    showToast('No smeltable ore in inventory');
  });
  body.querySelector('#insp-take-out')?.addEventListener('click', () => {
    for (const k of Object.keys(ent.outInv)) { addInv(session.inv, k, ent.outInv[k]); delete ent.outInv[k]; }
    renderModalContent();
    updateHud();
  });
  body.querySelector('#insp-load-inputs')?.addEventListener('click', () => {
    const rec = RECIPES[ent.r];
    if (!rec) return;
    for (const [k, v] of Object.entries(rec.in || {})) {
      const q = Math.min(v * 5, countInv(session.inv, k));
      if (q > 0) { takeInv(session.inv, k, q); addInv(ent.inv, k, q); }
    }
    renderModalContent();
  });
  body.querySelector('#insp-load-vials')?.addEventListener('click', () => {
    for (const v of ['sci_red', 'sci_green', 'sci_gray', 'sci_blue', 'sci_gold']) {
      const q = Math.min(10, countInv(session.inv, v));
      if (q > 0) { takeInv(session.inv, v, q); addInv(ent.inv, v, q); }
    }
    renderModalContent();
  });
  body.querySelector('#insp-load-ammo')?.addEventListener('click', () => {
    for (const a of ['ammo_ap', 'ammo_std']) {
      const q = Math.min(20, countInv(session.inv, a));
      if (q > 0) { takeInv(session.inv, a, q); addInv(ent.inv, a, q); }
    }
    renderModalContent();
  });
  body.querySelector('#insp-load-silo')?.addEventListener('click', () => {
    for (const k of ['low_density', 'rocket_fuel', 'rocket_control', 'satellite']) {
      const q = Math.min(20, countInv(session.inv, k));
      if (q > 0) { takeInv(session.inv, k, q); addInv(ent.inv, k, q); }
    }
    renderModalContent();
  });
  body.querySelector('#insp-launch-rocket')?.addEventListener('click', () => {
    if (triggerRocketLaunch(session, ent)) {
      sound.setTrack('launch');
      closeModal();
      showToast('🚀 ORBITAL IGNITION SEQUENCE INITIATED!', 4500);
    }
  });
}

function renderTechModal(body) {
  const tiers = [
    { tier: 1, title: 'TIER 1 · FOUNDATIONAL AUTOMATION (RED VIALS)' },
    { tier: 2, title: 'TIER 2 · LOGISTICS, POWER & PETROCHEM (RED + GREEN VIALS)' },
    { tier: 3, title: 'TIER 3 · ADVANCED ELECTRONICS & LASER DEFENSE (RED + GREEN + BLUE)' },
    { tier: 4, title: 'TIER 4 · AEROSPACE & ORBITAL VICTORY (ALL VIALS)' },
  ];
  const qList = session.researchQueue || [];
  const activeTech = session.research.tech ? TECH_MAP[session.research.tech] : null;

  const queueHtml = `
    <div class="tech-queue-bar">
      <div><strong>RESEARCH PIPELINE:</strong> <span style="color:var(--muted)">Click any available tech to start or queue up to 5 technologies</span></div>
      <div class="tq-chips">
        ${activeTech
          ? `<span class="tq-chip">${iconImg(activeTech.unlocks[0] || 'sci_red')}▶ ${esc(activeTech.name)} (${session.research.progress}/${activeTech.cost})</span>`
          : '<span style="color:var(--muted);font-size:11px">No active research</span>'}
        ${qList.map((qid, idx) => {
          const qt = TECH_MAP[qid];
          return `<button type="button" class="tq-chip" data-unqueue="${qid}" title="Click to remove from queue">#${idx + 2} ${esc(qt?.name || qid)} ✕</button>`;
        }).join('')}
      </div>
    </div>
  `;

  body.innerHTML = queueHtml + tiers.map(tr => {
    const cards = TECHS.filter(t => t.tier === tr.tier).map(t => {
      const done = session.unlocked.has(t.id);
      const isAct = session.research.tech === t.id;
      const qIdx = qList.indexOf(t.id);
      const avail = canTechResearch(t.id, session.unlocked);
      const cls = done ? 'done' : isAct ? 'active' : qIdx >= 0 ? 'queued' : avail ? 'avail' : 'locked';
      const badge = done ? '✓ DONE' : isAct ? `${session.research.progress}/${t.cost}` : qIdx >= 0 ? `QUEUE #${qIdx + 2}` : `${t.cost}×`;
      const heroId = t.unlocks.find(u => ITEMS[u]) || t.vials[0] || 'sci_red';
      const pct = done ? 100 : isAct ? Math.round((session.research.progress / t.cost) * 100) : 0;

      const unlockChips = t.unlocks.slice(0, 3).map(u => {
        const nm = ITEMS[u]?.name || RECIPES[u]?.name || u;
        return `<span class="tech-unlock-chip">${ITEMS[u] ? iconImg(u, nm) : ''}${esc(nm)}</span>`;
      }).join('');

      return `
        <button type="button" class="tech-card ${cls}" data-tech="${t.id}">
          <div class="tech-card-top">
            <div class="tech-hero-icon">${iconImg(heroId, t.name)}</div>
            <div class="tech-head-info">
              <div class="tech-title"><span>${esc(t.name)}</span><span>${badge}</span></div>
              <div class="tech-vials">${t.vials.map(v => iconImg(v)).join('')}<span>${t.cost} cycles</span></div>
            </div>
          </div>
          ${(isAct || done) ? `<div class="tech-prog-bar"><i style="width:${pct}%"></i></div>` : ''}
          <div class="tech-desc">${esc(t.desc)}</div>
          ${t.req.length ? `<div class="tech-desc" style="font-size:10px;opacity:0.82">Requires: ${t.req.map(r => TECH_MAP[r]?.name || r).join(', ')}</div>` : ''}
          <div class="tech-unlock-row">${unlockChips}</div>
        </button>
      `;
    }).join('');
    return `<div class="tech-tier-head">${tr.title}</div><div class="tech-grid">${cards}</div>`;
  }).join('');

  body.querySelectorAll('[data-unqueue]').forEach(btn => {
    btn.addEventListener('click', ev => {
      ev.stopPropagation();
      queueResearch(session, btn.dataset.unqueue);
      updateHud();
      renderModalContent();
    });
  });

  body.querySelectorAll('.tech-card').forEach(btn => {
    btn.addEventListener('click', () => {
      const tid = btn.dataset.tech;
      if (canTechResearch(tid, session.unlocked) && (!session.research.tech || session.research.progress === 0)) {
        if (startResearch(session, tid)) {
          sound.playSfx('ui_click');
          showToast(`Research started: ${TECH_MAP[tid].name}`);
          updateHud();
          renderModalContent();
        }
        return;
      }
      const qRes = queueResearch(session, tid);
      if (qRes.ok) {
        sound.playSfx('ui_click');
        showToast(qRes.mode === 'removed' ? `Removed ${TECH_MAP[tid].name} from queue` : `Queued research: ${TECH_MAP[tid].name}`);
        updateHud();
        renderModalContent();
      } else if (qRes.reason) {
        showToast(qRes.reason, 1600);
      }
    });
  });
}

function renderMapModal(body) {
  body.innerHTML = `
    <div class="world-map-wrap">
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center">
        <button type="button" class="btn-secondary" id="map-toggle-pol">${renderer.showPollution ? 'HIDE POLLUTION CLOUD' : 'SHOW POLLUTION CLOUD'}</button>
        <button type="button" class="btn-ghost" id="map-z-in">ZOOM +</button>
        <button type="button" class="btn-ghost" id="map-z-out">ZOOM −</button>
        <button type="button" class="btn-ghost" id="map-center">CENTER ENGINEER</button>
        <span style="font-size:12px;color:var(--muted)">Seed #${session.seed} · Drag to pan, Wheel to zoom · Hives: ${session.world.hives.length}</span>
      </div>
      <canvas id="full-map" width="460" height="460" style="cursor:grab"></canvas>
      <div class="map-legend">
        <span><i style="background:#76aedb"></i>Ferrite Ore</span>
        <span><i style="background:#e87836"></i>Cuprite Ore</span>
        <span><i style="background:#26282c;border:1px solid #666"></i>Coal</span>
        <span><i style="background:#d2c6a6"></i>Limestone</span>
        <span><i style="background:#c644d2"></i>Crude Oil</span>
        <span><i style="background:#f2be38"></i>Belts</span>
        <span><i style="background:#eb9444"></i>Power Grid</span>
        <span><i style="background:#ff3d3d"></i>Spore Hive / Pollution</span>
      </div>
    </div>
  `;
  const c = body.querySelector('#full-map');
  const redraw = () => renderer.renderMapInto(c, session, {
    showPollution: renderer.showPollution, zoomCenterPlayer: false, mapZoom, panX: mapPanX, panY: mapPanY,
  });
  redraw();

  let dragging = false, lx = 0, ly = 0;
  c.addEventListener('pointerdown', ev => { dragging = true; lx = ev.clientX; ly = ev.clientY; c.setPointerCapture(ev.pointerId); });
  c.addEventListener('pointermove', ev => {
    if (!dragging) return;
    const scale = (160 / Math.max(1, mapZoom)) / c.clientWidth;
    mapPanX = Math.max(10, Math.min(150, mapPanX - (ev.clientX - lx) * scale));
    mapPanY = Math.max(10, Math.min(150, mapPanY - (ev.clientY - ly) * scale));
    lx = ev.clientX; ly = ev.clientY;
    redraw();
  });
  c.addEventListener('pointerup', () => { dragging = false; });
  c.addEventListener('wheel', ev => {
    ev.preventDefault();
    mapZoom = Math.max(1, Math.min(4.5, mapZoom * (ev.deltaY < 0 ? 1.22 : 0.82)));
    redraw();
  }, { passive: false });

  body.querySelector('#map-toggle-pol').addEventListener('click', () => {
    renderer.showPollution = !renderer.showPollution;
    $('btn-poll-toggle')?.classList.toggle('active', renderer.showPollution);
    renderModalContent();
  });
  body.querySelector('#map-z-in').addEventListener('click', () => { mapZoom = Math.min(4.5, mapZoom * 1.35); redraw(); });
  body.querySelector('#map-z-out').addEventListener('click', () => { mapZoom = Math.max(1, mapZoom / 1.35); redraw(); });
  body.querySelector('#map-center').addEventListener('click', () => { mapPanX = session.player.x; mapPanY = session.player.y; mapZoom = 2.0; redraw(); });
}

function renderStatsModal(body) {
  const ps = session.powerSummary;
  const rows = getProductionRates(session);
  body.innerHTML = `
    <div class="sub-pane">
      <h3><span>ELECTRICAL GRID TELEMETRY (60s HISTORY)</span><span>Gen: ${ps.genKw} kW · Demand: ${ps.demandKw} kW · Cap: ${ps.capKw} kW · Satisfaction: ${Math.round(ps.sat * 100)}%</span></h3>
      <canvas id="power-chart" class="stats-canvas" width="760" height="160"></canvas>
      <div class="insp-row">
        <span>Steam Capacity: <strong>${ps.steamKw} kW</strong></span>
        <span>Solar Output: <strong>${ps.solarKw} kW</strong></span>
        <span>Accumulators: <strong>${ps.accChargePct}% (${ps.accCapMj} MJ)</strong></span>
        <span>Entities Built: <strong>${session.entities.length}</strong></span>
      </div>
    </div>
    <div class="sub-pane">
      <h3><span>PRODUCTION &amp; CONSUMPTION (ITEMS / MIN)</span><span>Total Lifetime Output: ${fmt(session.stats.produced)} · Peak SPM: ${session.stats.peakSpm}</span></h3>
      ${rows.length === 0
        ? '<p style="color:var(--muted);font-size:12px;margin:4px 0">No items produced in the last 60 seconds yet.</p>'
        : `<table class="prod-table"><thead><tr><th>Item</th><th>Produced / min</th><th>Consumed / min</th><th>In Bag</th></tr></thead><tbody>
            ${rows.slice(0, 18).map(r => `<tr><td>${iconImg(r.id)}${esc(r.name)}</td><td style="color:var(--green)">+${r.prodPerMin}</td><td style="color:var(--amber)">-${r.consPerMin}</td><td>${countInv(session.inv, r.id)}</td></tr>`).join('')}
          </tbody></table>`}
    </div>
  `;

  // Draw live power demand vs generation line chart
  const chart = body.querySelector('#power-chart');
  const ctx = chart.getContext('2d');
  const W = chart.width;
  const H = chart.height;
  ctx.fillStyle = '#141210';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#292420';
  ctx.lineWidth = 1;
  for (let y = 20; y < H; y += 35) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

  const hist = session.powerHistory;
  let maxKw = 100;
  for (let i = 0; i < 60; i++) maxKw = Math.max(maxKw, hist.gen[i], hist.demand[i]);

  const plot = (arr, color) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i < 60; i++) {
      const idx = (hist.idx + 1 + i) % 60;
      const x = (i / 59) * (W - 20) + 10;
      const y = H - 14 - (arr[idx] / maxKw) * (H - 30);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  };
  plot(hist.demand, '#e39a32');
  plot(hist.gen, '#58c94e');
  ctx.font = '11px monospace';
  ctx.fillStyle = '#58c94e'; ctx.fillText('■ Generation (kW)', 12, 16);
  ctx.fillStyle = '#e39a32'; ctx.fillText('■ Demand (kW)', 155, 16);
  ctx.fillStyle = '#b0a698'; ctx.fillText(`Peak scale: ${Math.round(maxKw)} kW`, W - 155, 16);
}

function renderMenuModal(body) {
  const rec = recordsFromState(capture());
  body.innerHTML = `
    <div class="settings-grid">
      <div class="sub-pane">
        <h3><span>AUDIO &amp; DISPLAY</span></h3>
        <label class="slider-row"><span>Master Audio</span><button type="button" class="btn-secondary" id="m-mute">${sound.prefs.muted ? 'MUTED' : 'ACTIVE'}</button></label>
        <label class="slider-row"><span>Music Volume</span><input id="m-music" type="range" min="0" max="1" step="0.05" value="${sound.prefs.music}"></label>
        <label class="slider-row"><span>Effects Volume</span><input id="m-sfx" type="range" min="0" max="1" step="0.05" value="${sound.prefs.sfx}"></label>
        <label class="slider-row"><span>Alt-Mode Overlays</span><button type="button" class="btn-ghost" id="m-alt">${renderer.altMode ? 'ON' : 'OFF'}</button></label>
        <label class="slider-row"><span>Bottleneck Flow [V]</span><button type="button" class="btn-ghost" id="m-flow">${renderer.showFlow ? 'ON' : 'OFF'}</button></label>
        <label class="slider-row"><span>Tile Grid [G]</span><button type="button" class="btn-ghost" id="m-grid">${renderer.showGrid ? 'ON' : 'OFF'}</button></label>
      </div>
      <div class="sub-pane">
        <h3><span>FACTORY &amp; LEADERBOARDS</span></h3>
        <div class="insp-row"><span>Scenario: <strong>${modeLabel(session)}</strong></span><span>Best Rating: <strong>${fmt(rec.score)}</strong></span></div>
        <div class="insp-row"><span>Save Sync</span><strong id="menu-save-status">LOCAL DEVICE SAVE</strong></div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px">
          <button type="button" class="btn-primary" id="m-resume">RESUME FACTORY</button>
          <button type="button" class="btn-secondary" id="m-bpbook">BLUEPRINT BOOK</button>
          <button type="button" class="btn-secondary" id="m-ranks">LEADERBOARDS</button>
          <button type="button" class="btn-ghost" id="m-help">CONTROLS GUIDE</button>
          <button type="button" class="btn-ghost" id="m-title">TITLE SCREEN</button>
          <button type="button" class="btn-danger" id="m-reset">RESET FACTORY</button>
        </div>
      </div>
    </div>
  `;
  body.querySelector('#m-mute').addEventListener('click', () => {
    sound.setMuted(!sound.prefs.muted);
    $('btn-sound').textContent = sound.prefs.muted ? '🔇' : '♪';
    renderModalContent();
  });
  body.querySelector('#m-music').addEventListener('input', e => sound.setMusicVolume(e.target.value));
  body.querySelector('#m-sfx').addEventListener('input', e => {
    sound.setSfxVolume(e.target.value);
    sound.playSfx('ui_click');
  });
  body.querySelector('#m-alt').addEventListener('click', () => {
    renderer.altMode = !renderer.altMode;
    $('btn-alt').classList.toggle('active', renderer.altMode);
    renderModalContent();
  });
  body.querySelector('#m-flow')?.addEventListener('click', () => {
    renderer.showFlow = !renderer.showFlow;
    updateHud();
    renderModalContent();
  });
  body.querySelector('#m-grid').addEventListener('click', () => { renderer.showGrid = !renderer.showGrid; renderModalContent(); });
  body.querySelector('#m-resume').addEventListener('click', closeModal);
  body.querySelector('#m-bpbook')?.addEventListener('click', () => openModal('bpbook', 'BLUEPRINT BOOK & ENGINEERING TEMPLATES'));
  body.querySelector('#m-ranks').addEventListener('click', () => { closeModal(); rankings?.open?.('ironworks'); });
  body.querySelector('#m-help').addEventListener('click', () => openModal('help', 'CONTROLS & FACTORY ENGINEERING GUIDE'));
  body.querySelector('#m-title').addEventListener('click', () => {
    void persist();
    closeModal();
    playing = false;
    sound.setTrack('title');
    document.querySelectorAll('.ingame-only').forEach(el => { el.hidden = true; });
    $('hud-bottom').hidden = $('minimap-box').hidden = $('milestone-panel').hidden = $('craft-queue').hidden = $('touch-controls').hidden = true;
    if ($('build-bar')) $('build-bar').hidden = true;
    $('title-screen').hidden = false;
    updateTitleScreen();
  });
  body.querySelector('#m-reset').addEventListener('click', async () => {
    await resetProgress(scenarioOfState(session));
    closeModal();
  });
}

function renderHelpModal(body) {
  body.innerHTML = `
    <div class="sub-pane">
      <h3><span>QUICK CONTROLS · CAMERA, BUILDING, DRONES &amp; VEHICLES</span></h3>
      <div class="keys-list">
        <div><span>Move Engineer / Pilot Vehicle</span><kbd>W A S D / Arrows</kbd></div>
        <div><span>Board / Exit Rover or Mech</span><kbd>Enter / Click</kbd></div>
        <div><span>Orbit 3D Camera (45° or Free)</span><kbd>Z / C / MMB-Drag</kbd></div>
        <div><span>Reset Camera North &amp; Center</span><kbd>Home / Compass</kbd></div>
        <div><span>Zoom Camera (Cursor-Anchored)</span><kbd>Mouse Wheel / + −</kbd></div>
        <div><span>Build / In-Place Upgrade / Drag</span><kbd>Left Click</kbd></div>
        <div><span>Place 3D Ghost for Quad-Drones</span><kbd>Shift + Left Click</kbd></div>
        <div><span>Rotate Ghost / Blueprint / Machine</span><kbd>R / Shift+Wheel</kbd></div>
        <div><span>Blueprint Copy / Blueprint Book</span><kbd>B / Shift+B</kbd></div>
        <div><span>Bottleneck &amp; Flow Diagnostics</span><kbd>V</kbd></div>
        <div><span>Drag-Box Deconstruct &amp; Clear</span><kbd>X</kbd></div>
        <div><span>Inventory &amp; Hand-Crafting</span><kbd>E</kbd></div>
        <div><span>Technology Tree &amp; Queue</span><kbd>T</kbd></div>
        <div><span>Interactive Map &amp; Pollution</span><kbd>M</kbd></div>
        <div><span>Power &amp; Production Graphs</span><kbd>P</kbd></div>
        <div><span>Fire Weapon / Vehicle Cannons</span><kbd>Space / Click Foe</kbd></div>
      </div>
    </div>
    <div class="sub-pane">
      <h3><span>HOW TO AUTOMATE &amp; SCALE TO MEGABASE</span></h3>
      <p style="margin:0;font-size:12.5px;line-height:1.5;color:var(--muted)">
        1. <strong>Starter Smelting &amp; Blueprint Book</strong>: Follow the golden <em>Ferrite Vein</em> beacon or press <kbd>Shift+B</kbd> to load a ready-made Smelter or Steam Power template in 3D!<br>
        2. <strong>Quad-Drones &amp; Smart Logistics</strong>: Unlock <em>High-Speed Robotics</em> to craft flying <em>Quad-Drones</em>—they launch directly from your suit or <em>Roboport Towers</em> to weld Hologram Ghosts, repair walls, and fly deliveries from <em>Provider Chests</em> to <em>Requester Chests</em>.<br>
        3. <strong>Modules, Beacons, Vehicles &amp; Siege</strong>: Slot <em>Speed / Yield / Eco Modules</em> into machines &amp; <em>Transmission Beacons</em>, press <kbd>V</kbd> to spot bottlenecks instantly, pilot the 6-legged <em>Spider-Walker Mech</em> right over belt buses, and bombard distant Hives with 46-tile <em>Siege Artillery</em>!
      </p>
    </div>
  `;
}

function renderVictoryModal(body) {
  body.innerHTML = `
    <div class="sub-pane" style="text-align:center;gap:10px">
      <h3 style="justify-content:center;font-size:16px;color:var(--green)">🚀 ORBITAL SATELLITE DEPLOYED INTO LOW ORBIT!</h3>
      <p style="margin:0;color:var(--text);font-size:13.5px">Your automated industrial empire conquered the frontier. Your scores have been recorded automatically.</p>
      <div class="insp-row">
        <span>Rockets Launched: <strong>${session.stats.rockets}</strong></span>
        <span>Lifetime Items: <strong>${fmt(session.stats.produced)}</strong></span>
        <span>Peak Power: <strong>${fmt(session.stats.peakPowerKw)} kW</strong></span>
        <span>Peak SPM: <strong>${session.stats.peakSpm}/m</strong></span>
      </div>
      <div style="display:flex;justify-content:center;gap:10px;margin-top:6px">
        <button type="button" class="btn-primary" id="vic-cont">CONTINUE EXPANDING MEGABASE</button>
        <button type="button" class="btn-secondary" id="vic-ranks">VIEW LEADERBOARDS</button>
      </div>
    </div>
  `;
  body.querySelector('#vic-cont').addEventListener('click', () => {
    sound.setTrack('ambient');
    closeModal();
  });
  body.querySelector('#vic-ranks').addEventListener('click', () => {
    closeModal();
    rankings?.open?.('ironworks');
  });
}

// ============================================================
// MOUSE, KEYBOARD & TOUCH INPUT HANDLERS
// ============================================================

function updateCursorWorld(clientX, clientY) {
  const rect = $('viewport').getBoundingClientRect();
  uiState.cursorSx = clientX - rect.left;
  uiState.cursorSy = clientY - rect.top;
  const { wx, wy } = renderer.screenToWorld(uiState.cursorSx, uiState.cursorSy);
  uiState.cursorWx = wx;
  uiState.cursorWy = wy;
  uiState.cursorTx = Math.floor(wx);
  uiState.cursorTy = Math.floor(wy);
  input.cursorWx = wx;
  input.cursorWy = wy;
  input.cursorTx = uiState.cursorTx;
  input.cursorTy = uiState.cursorTy;
}

function rotOffset(dx, dy, steps = 0) {
  let rx = dx, ry = dy;
  for (let i = 0; i < (steps & 3); i++) {
    const nx = -ry, ny = rx;
    rx = nx; ry = ny;
  }
  return { rx, ry };
}

function toggleToolMode(mode) {
  sound.unlock();
  if (uiState.toolMode === mode && (mode !== 'blueprint' || !uiState.blueprint)) {
    uiState.toolMode = '';
    uiState.dragBox = null;
  } else {
    uiState.toolMode = mode;
    uiState.selectedItem = '';
    uiState.dragBox = null;
    if (mode === 'blueprint') {
      uiState.blueprint = null; // Fresh copy selection!
      uiState.buildDir = 0;
      showToast('Blueprint Mode: Drag across buildings to copy, then Click to stamp!', 2400);
    } else if (mode === 'deconstruct') {
      showToast('Deconstruct Mode: Drag across trees, rocks, or machines to clear!', 2200);
    }
  }
  renderQuickbar();
  updateHud();
}

function stampBlueprintAt(tx, ty) {
  if (!uiState.blueprint?.length) return;
  let built = 0;
  let ghosts = 0;
  for (const entry of uiState.blueprint) {
    const rot = (entry.d + uiState.buildDir) & 3;
    const { rx, ry } = rotOffset(entry.dx, entry.dy, uiState.buildDir);
    const gx = tx + rx, gy = ty + ry;
    const iid = entry.t === 'pipe_ent' ? 'pipe' : entry.t;
    const nearEngineer = Math.hypot(gx - session.player.x, gy - session.player.y) <= 16;
    if (nearEngineer && countInv(session.inv, iid) > 0) {
      const res = placeItem(session, iid, gx, gy, rot);
      if (res.ok && res.entity && entry.r && (isRecipeUnlocked(entry.r, session.unlocked) || ITEMS[entry.r])) {
        res.entity.r = entry.r;
        built++;
      } else if (res.ok) {
        built++;
      }
    } else if (placeGhost(session, iid, gx, gy, rot, entry.r || '').ok) {
      ghosts++;
    }
  }
  if (built > 0 || ghosts > 0) {
    sound.playSfx('place');
    const msg = built > 0 && ghosts > 0
      ? `Built ${built} & queued ${ghosts} Hologram Ghosts for Quad-Drones!`
      : built > 0
      ? `Stamped ${built} blueprint structure${built > 1 ? 's' : ''}!`
      : `Queued ${ghosts} Hologram Ghosts — Quad-Drones will auto-build when stocked!`;
    showToast(msg, 2400);
    updateHud();
  } else {
    showToast('Blocked terrain — move blueprint to clear ground', 1600);
  }
}

function triggerRotate(ccw = false) {
  sound.unlock();
  if (uiState.selectedItem || uiState.toolMode === 'blueprint') {
    uiState.buildDir = (uiState.buildDir + (ccw ? 3 : 1)) & 3;
    sound.playSfx('rotate');
    updateHud();
    return true;
  }
  if (rotateEntityAt(session, uiState.cursorTx, uiState.cursorTy, ccw)) {
    sound.playSfx('rotate');
    updateHud();
    return true;
  }
  // Fallback for touch: rotate closest rotatable building right beside the Engineer
  const px = Math.floor(session.player.x), py = Math.floor(session.player.y);
  for (let dy = -2; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      if (rotateEntityAt(session, px + dx, py + dy, ccw)) {
        sound.playSfx('rotate');
        updateHud();
        return true;
      }
    }
  }
  return false;
}

function clearHeldTool() {
  uiState.selectedItem = '';
  uiState.toolMode = '';
  uiState.dragBox = null;
  renderQuickbar();
  updateHud();
}

function handleWorldClick(ev) {
  if (!active()) return;
  sound.unlock();
  updateCursorWorld(ev.clientX, ev.clientY);
  const tx = uiState.cursorTx;
  const ty = uiState.cursorTy;
  const ent = entityAt(session, tx, ty);

  // Blueprint copy or stamp!
  if (uiState.toolMode === 'blueprint') {
    if (!uiState.blueprint || ev.shiftKey) {
      uiState.dragBox = { x0: tx, y0: ty, x1: tx, y1: ty, mode: 'blueprint' };
    } else {
      stampBlueprintAt(tx, ty);
    }
    return;
  }

  // Drag-box Deconstruct planner!
  if (uiState.toolMode === 'deconstruct') {
    uiState.dragBox = { x0: tx, y0: ty, x1: tx, y1: ty, mode: 'deconstruct' };
    return;
  }

  // Shift+LMB: Paste copied machine settings
  if (ev.shiftKey && ent && session.copiedSettings) {
    const def = ENTITIES[ent.t];
    if (def.kind === session.copiedSettings.kind) {
      ent.r = session.copiedSettings.recipe;
      showToast(`Pasted setting: ${RECIPES[ent.r]?.name || ITEMS[ent.r]?.name || 'Cleared'}`);
      sound.playSfx('ui_click');
      return;
    }
  }

  // Ctrl+LMB: Quick transfer / auto-fuel / collect outputs
  if (ev.ctrlKey && ent) {
    const res = quickTransfer(session, ent, uiState.selectedItem);
    if (res) {
      sound.playSfx('ui_click');
      updateHud();
    }
    return;
  }

  // Special handheld tools: Repair Kit & Frag Charge
  if (uiState.selectedItem === 'repair_pack') {
    if (repairAt(session, tx, ty)) updateHud();
    return;
  }
  if (uiState.selectedItem === 'grenade') {
    if (throwGrenade(session, uiState.cursorWx, uiState.cursorWy)) updateHud();
    return;
  }

  // Build selected item (or Shift+Click to place a 3D Hologram Ghost for Quad-Drones)!
  if (uiState.selectedItem) {
    if (ev.shiftKey && ITEMS[uiState.selectedItem]?.placeEntity) {
      const gRes = placeGhost(session, uiState.selectedItem, tx, ty, uiState.buildDir);
      if (gRes.ok) {
        sound.playSfx('ui_click');
        showToast(`Queued ${ITEMS[uiState.selectedItem].name} Ghost for Quad-Drones`, 1400);
        updateHud();
      }
      return;
    }
    const res = placeItem(session, uiState.selectedItem, tx, ty, uiState.buildDir);
    if (res.ok) {
      uiState.lastDragKey = `${tx},${ty}`;
      uiState.prevDragTx = tx;
      uiState.prevDragTy = ty;
      const pEnt = ITEMS[uiState.selectedItem]?.placeEntity;
      if (pEnt && ENTITIES[pEnt]?.kind === 'pole') {
        uiState.lastPolePos = { x: tx, y: ty };
      }
      updateHud();
    } else if (res.reason) {
      showToast(res.reason, 1300);
    }
    return;
  }

  // Empty hand: Left-clicking an alien crawler or Spore Hive fires directly at it!
  const wx = uiState.cursorWx, wy = uiState.cursorWy;
  const nearEnemy = session.enemies.some(f => f.hp > 0 && Math.hypot(f.x - wx, f.y - wy) < 1.8)
    || session.world.hives.some(h => h.hp > 0 && Math.hypot(h.x + 0.5 - wx, h.y + 0.5 - wy) < 2.2);
  if (nearEnemy) {
    firePlayerWeapon(session, wx, wy);
    mouseFireHold = true;
    input.fire = true;
    updateHud();
    return;
  }

  // Empty hand: click a parked Frontier Rover or Spider-Walker to board it!
  if (ent && ENTITIES[ent.t]?.kind === 'vehicle') {
    if (Math.hypot((ent.x + 1) - session.player.x, (ent.y + 1) - session.player.y) <= 4.5) {
      toggleBoardVehicle(session);
      updateHud();
    } else {
      showToast('Walk closer to board vehicle (or press Enter nearby)', 1500);
    }
    return;
  }

  // Empty hand: click any building to open Inspector!
  if (ent) {
    inspectedEntId = ent.id;
    uiState.inspectedId = ent.id;
    openModal('inspect', ENTITIES[ent.t].name.toUpperCase());
  }
}

const canvas = $('viewport');
const activeTouches = new Map(); // pointerId -> { x, y }
let lastPinchDist = 0;
let lastTwistAngle = 0;

canvas.addEventListener('contextmenu', ev => ev.preventDefault());

canvas.addEventListener('pointerdown', ev => {
  if (!playing || $('modal').open) return;
  sound.unlock();
  updateCursorWorld(ev.clientX, ev.clientY);

  if (ev.pointerType === 'touch') {
    activeTouches.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (activeTouches.size === 2) {
      const [a, b] = [...activeTouches.values()];
      lastPinchDist = Math.hypot(b.x - a.x, b.y - a.y);
      lastTwistAngle = Math.atan2(b.y - a.y, b.x - a.x);
      uiState.mouseDownL = false;
      return;
    }
  }

  // Middle-Mouse Drag or Alt+Left-Drag -> Smooth 3D Camera Orbit (Shift+Middle -> Pan)!
  if (ev.button === 1 || (ev.button === 0 && ev.altKey)) {
    ev.preventDefault();
    camDragMode = (ev.button === 1 && ev.shiftKey) ? 'pan' : 'orbit';
    camDragLastX = ev.clientX;
    camDragLastY = ev.clientY;
    altTapCandidate = false;
    canvas.setPointerCapture?.(ev.pointerId);
    return;
  }

  if (ev.button === 0) {
    uiState.mouseDownL = true;
    handleWorldClick(ev);
  } else if (ev.button === 2) {
    if (ev.shiftKey) {
      const ent = entityAt(session, uiState.cursorTx, uiState.cursorTy);
      if (ent && (ENTITIES[ent.t].kind === 'assembler' || ENTITIES[ent.t].kind === 'chem' || ENTITIES[ent.t].filter)) {
        session.copiedSettings = { kind: ENTITIES[ent.t].kind, recipe: ent.r };
        showToast(`Copied setting: ${RECIPES[ent.r]?.name || ITEMS[ent.r]?.name || 'None'}`);
        return;
      }
    }
    if (uiState.toolMode || uiState.selectedItem) {
      clearHeldTool();
    } else {
      uiState.mouseDownR = true;
      input.mine = true;
    }
  }
});

window.addEventListener('pointermove', ev => {
  if (!playing) return;

  if (ev.pointerType === 'touch' && activeTouches.has(ev.pointerId)) {
    activeTouches.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (activeTouches.size === 2) {
      const [a, b] = [...activeTouches.values()];
      const dist = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const ang = Math.atan2(b.y - a.y, b.x - a.x);
      if (lastPinchDist > 10) {
        const rect = canvas.getBoundingClientRect();
        const midX = (a.x + b.x) * 0.5 - rect.left;
        const midY = (a.y + b.y) * 0.5 - rect.top;
        renderer.zoomAtScreen?.(dist / lastPinchDist, midX, midY);
        let dAng = ang - lastTwistAngle;
        if (dAng > Math.PI) dAng -= Math.PI * 2;
        if (dAng < -Math.PI) dAng += Math.PI * 2;
        renderer.orbitBy?.(-dAng);
        updateHud();
      }
      lastPinchDist = dist;
      lastTwistAngle = ang;
      return;
    }
  }

  if (camDragMode) {
    const dx = ev.clientX - camDragLastX;
    const dy = ev.clientY - camDragLastY;
    camDragLastX = ev.clientX;
    camDragLastY = ev.clientY;
    if (camDragMode === 'orbit') {
      renderer.orbitBy?.(-dx * 0.0075);
      renderer.tiltBy?.(dy * 0.0032);
    } else {
      renderer.panByScreen?.(dx, dy);
    }
    updateHud();
    return;
  }

  updateCursorWorld(ev.clientX, ev.clientY);

  if (uiState.dragBox) {
    uiState.dragBox.x1 = uiState.cursorTx;
    uiState.dragBox.y1 = uiState.cursorTy;
    return;
  }

  // Smart Drag-Building: Auto-Corner Conveyor Belts & Auto-Spaced Power Poles!
  if (uiState.mouseDownL && active() && uiState.selectedItem && !uiState.toolMode && !ev.ctrlKey && !ev.shiftKey) {
    const tx = uiState.cursorTx, ty = uiState.cursorTy;
    const key = `${tx},${ty}`;
    if (key !== uiState.lastDragKey) {
      const pEnt = ITEMS[uiState.selectedItem]?.placeEntity;
      const kd = pEnt ? ENTITIES[pEnt]?.kind : '';

      // Smart Pole Spacing: only drop next pole near max wire span!
      if (kd === 'pole' && uiState.lastPolePos) {
        const span = Math.max(4, (ENTITIES[pEnt].wireR || 7.5) - 0.8);
        if (Math.hypot(tx - uiState.lastPolePos.x, ty - uiState.lastPolePos.y) < span) return;
      }

      // Smart Belt Auto-Cornering along drag vector!
      if (kd === 'belt' && uiState.prevDragTx >= 0) {
        const dx = tx - uiState.prevDragTx;
        const dy = ty - uiState.prevDragTy;
        if (Math.abs(dx) + Math.abs(dy) === 1) {
          const moveDir = dy < 0 ? 0 : dx > 0 ? 1 : dy > 0 ? 2 : 3;
          if (moveDir !== uiState.buildDir) {
            uiState.buildDir = moveDir;
            const prevBelt = entityAt(session, uiState.prevDragTx, uiState.prevDragTy);
            if (prevBelt && ENTITIES[prevBelt.t]?.kind === 'belt') {
              prevBelt.d = moveDir;
            }
          }
        }
      }

      const res = placeItem(session, uiState.selectedItem, tx, ty, uiState.buildDir);
      if (res.ok) {
        uiState.lastDragKey = key;
        uiState.prevDragTx = tx;
        uiState.prevDragTy = ty;
        if (kd === 'pole') uiState.lastPolePos = { x: tx, y: ty };
        updateHud();
      }
    }
  }

  // World entity/ore hover tooltip when no modal is open & cursor over canvas
  if (!$('modal').open && ev.target === canvas && !uiState.selectedItem && !uiState.toolMode) {
    const ent = entityAt(session, uiState.cursorTx, uiState.cursorTy);
    if (ent) {
      const def = ENTITIES[ent.t];
      const rec = ent.r ? (RECIPES[ent.r]?.name || ITEMS[ent.r]?.name || ent.r) : '';
      showTooltip(
        `<strong>${esc(def.name)}</strong>
         <div class="tip-sub">Status: ${esc(ent.status)}${rec ? ` · ${esc(rec)}` : ''} · HP ${Math.round(ent.hp)}/${ent.maxHp}</div>
         <div class="tip-sub">LMB Inspect · Ctrl+LMB Transfer · R Rotate · Hold RMB Pick Up</div>`,
        ev.clientX, ev.clientY
      );
    } else if (inBounds(uiState.cursorTx, uiState.cursorTy)) {
      const idx = tileIdx(uiState.cursorTx, uiState.cursorTy);
      const ot = session.world.oreType[idx];
      if (ot && session.world.oreAmount[idx] > 0) {
        const iid = ORE_TO_ITEM[ot];
        const nm = ITEMS[iid]?.name || FLUIDS[iid]?.name || iid;
        const amt = ot === 5 ? `${Math.round(session.world.oreAmount[idx] / 1000)}% yield` : `${fmt(session.world.oreAmount[idx])} remaining`;
        showTooltip(`<strong>${esc(nm)} Deposit</strong><div class="tip-sub">${amt} · Hold RMB to mine or place Drill</div>`, ev.clientX, ev.clientY);
      } else {
        hideTooltip();
      }
    }
  }
});

window.addEventListener('pointerup', ev => {
  if (ev.pointerType === 'touch') {
    activeTouches.delete(ev.pointerId);
    if (activeTouches.size < 2) lastPinchDist = 0;
  }
  if (camDragMode && (ev.button === 1 || ev.button === 0)) {
    camDragMode = '';
  }
  if (ev.button === 0) {
    if (mouseFireHold) {
      mouseFireHold = false;
      input.fire = false;
    }
    if (uiState.dragBox) {
      const { x0, y0, x1, y1, mode } = uiState.dragBox;
      uiState.dragBox = null;
      if (mode === 'deconstruct') {
        const cleared = batchDeconstructArea(session, x0, y0, x1, y1);
        if (cleared > 0) updateHud();
      } else if (mode === 'blueprint') {
        const minX = Math.min(x0, x1), maxX = Math.max(x0, x1);
        const minY = Math.min(y0, y1), maxY = Math.max(y0, y1);
        const picked = [];
        const seen = new Set();
        for (let y = minY; y <= maxY; y++) {
          for (let x = minX; x <= maxX; x++) {
            const e = entityAt(session, x, y);
            if (e && e.t !== 'wreck_pod' && !seen.has(e.id) && picked.length < 48) {
              seen.add(e.id);
              picked.push(e);
            }
          }
        }
        if (picked.length > 0) {
          const cx = Math.round(picked.reduce((s, e) => s + e.x, 0) / picked.length);
          const cy = Math.round(picked.reduce((s, e) => s + e.y, 0) / picked.length);
          uiState.blueprint = picked.map(e => ({ t: e.t, dx: e.x - cx, dy: e.y - cy, d: e.d, r: e.r || '' }));
          uiState.blueprintId++;
          uiState.buildDir = 0;
          sound.playSfx('ui_click');
          showToast(`Copied ${picked.length} structures to 3D Blueprint! Click to stamp, R to rotate`, 2600);
          updateHud();
        } else {
          showToast('No buildings inside selection box', 1400);
        }
      }
    }
    uiState.mouseDownL = false;
    uiState.lastDragKey = '';
    uiState.prevDragTx = -1;
    uiState.prevDragTy = -1;
    uiState.lastPolePos = null;
  }
  if (ev.button === 2) { uiState.mouseDownR = false; input.mine = false; }
});

window.addEventListener('pointercancel', ev => {
  activeTouches.delete(ev.pointerId);
  camDragMode = '';
});

canvas.addEventListener('wheel', ev => {
  if (!playing || $('modal').open) return;
  ev.preventDefault();
  updateCursorWorld(ev.clientX, ev.clientY);
  // Shift + Mouse Wheel rotates held building ghost or hovered building!
  if (ev.shiftKey) {
    triggerRotate(ev.deltaY < 0);
    return;
  }
  const factor = ev.deltaY > 0 ? 0.88 : 1.14;
  if (renderer.zoomAtScreen) {
    renderer.zoomAtScreen(factor, uiState.cursorSx, uiState.cursorSy);
  } else {
    renderer.targetZoom = Math.max(0.45, Math.min(2.4, renderer.targetZoom * factor));
  }
  updateHud();
}, { passive: false });

window.addEventListener('keydown', ev => {
  if (!playing) {
    if (ev.code === 'Enter' && !$('title-screen').hidden) enterWorld();
    return;
  }
  const dlg = $('modal');
  if (ev.code === 'Escape') {
    ev.preventDefault();
    if (dlg.open) closeModal();
    else if (uiState.toolMode || uiState.selectedItem) {
      clearHeldTool();
    } else openModal('menu', 'IRONWORKS COMMAND MENU');
    return;
  }

  // Toggle modals directly with E / T / M / P
  if (ev.code === 'KeyE') {
    ev.preventDefault();
    if (dlg.open && modalKind === 'craft') closeModal();
    else openModal('craft', 'INVENTORY & HAND-CRAFTING');
    return;
  }
  if (ev.code === 'KeyT') {
    ev.preventDefault();
    if (dlg.open && modalKind === 'tech') closeModal();
    else openModal('tech', 'TECHNOLOGY RESEARCH TREE');
    return;
  }
  if (ev.code === 'KeyM') {
    ev.preventDefault();
    if (dlg.open && modalKind === 'map') closeModal();
    else openModal('map', 'TACTICAL SECTOR MAP');
    return;
  }
  if (ev.code === 'KeyP') {
    ev.preventDefault();
    if (dlg.open && modalKind === 'stats') closeModal();
    else openModal('stats', 'PRODUCTION & ELECTRICAL GRID');
    return;
  }

  if (dlg.open) return;

  if (ev.key === 'Alt') {
    ev.preventDefault();
    if (!ev.repeat) altTapCandidate = true;
    return;
  }
  if (ev.code === 'KeyG') { renderer.showGrid = !renderer.showGrid; updateHud(); return; }
  if (ev.code === 'KeyV') {
    ev.preventDefault();
    renderer.showFlow = !renderer.showFlow;
    showToast(renderer.showFlow ? '🔍 Bottleneck & Flow Diagnostics ON' : 'Bottleneck & Flow Diagnostics OFF', 1500);
    updateHud();
    return;
  }
  if (ev.code === 'Enter') {
    ev.preventDefault();
    const vRes = toggleBoardVehicle(session);
    if (!vRes.ok && vRes.reason) showToast(vRes.reason, 1500);
    updateHud();
    return;
  }
  if (ev.code === 'KeyB' && ev.shiftKey) {
    ev.preventDefault();
    openModal('bpbook', 'BLUEPRINT BOOK & ENGINEERING TEMPLATES');
    return;
  }
  if (ev.code === 'KeyB' || (ev.ctrlKey && ev.code === 'KeyC')) {
    ev.preventDefault();
    toggleToolMode('blueprint');
    return;
  }
  if (ev.code === 'KeyX') {
    ev.preventDefault();
    toggleToolMode('deconstruct');
    return;
  }

  // Intuitive 3D Camera Orbit [Z / C / [ / ]] & Reset North [Home]
  if ((ev.code === 'KeyZ' && !ev.ctrlKey && !ev.metaKey) || ev.code === 'BracketLeft') {
    ev.preventDefault();
    renderer.snapOrbitStep?.(-1);
    updateHud();
    return;
  }
  if ((ev.code === 'KeyC' && !ev.ctrlKey && !ev.metaKey) || ev.code === 'BracketRight') {
    ev.preventDefault();
    renderer.snapOrbitStep?.(1);
    updateHud();
    return;
  }
  if (ev.code === 'Home') {
    ev.preventDefault();
    renderer.resetCamera?.();
    updateHud();
    showToast('Camera reset to North', 1200);
    return;
  }

  if (ev.code === 'KeyW' || ev.code === 'ArrowUp') input.up = true;
  if (ev.code === 'KeyS' || ev.code === 'ArrowDown') input.down = true;
  if (ev.code === 'KeyA' || ev.code === 'ArrowLeft') input.left = true;
  if (ev.code === 'KeyD' || ev.code === 'ArrowRight') input.right = true;
  if (ev.code === 'KeyF') input.pickup = true;
  if (ev.code === 'Space') { ev.preventDefault(); input.fire = true; }
  if (ev.code === 'KeyH') { if (useFieldRation(session)) updateHud(); }

  if (ev.code === 'KeyR') {
    ev.preventDefault();
    triggerRotate(ev.shiftKey);
    return;
  }

  if (ev.code === 'KeyQ') {
    ev.preventDefault();
    if (uiState.selectedItem || uiState.toolMode) {
      clearHeldTool();
    } else {
      const ent = entityAt(session, uiState.cursorTx, uiState.cursorTy);
      if (ent && ent.t !== 'wreck_pod') {
        const iid = ent.t === 'pipe_ent' ? 'pipe' : ent.t;
        uiState.selectedItem = iid;
        uiState.buildDir = ent.d;
        sound.playSfx('ui_click');
        renderQuickbar();
        updateHud();
      }
    }
    return;
  }

  if ((ev.ctrlKey || ev.metaKey) && ev.code === 'KeyZ') {
    ev.preventDefault();
    if (undoLastBuild(session)) {
      showToast('Undid last build');
      updateHud();
    }
    return;
  }

  if (ev.key >= '1' && ev.key <= '9') {
    selectQuickbarSlot(Number(ev.key) - 1);
  } else if (ev.key === '0') {
    selectQuickbarSlot(9);
  } else if (ev.key === '+' || ev.key === '=') {
    renderer.zoomAtScreen ? renderer.zoomAtScreen(1.18) : (renderer.targetZoom = Math.min(2.4, renderer.targetZoom * 1.18));
    updateHud();
  } else if (ev.key === '-') {
    renderer.zoomAtScreen ? renderer.zoomAtScreen(0.84) : (renderer.targetZoom = Math.max(0.45, renderer.targetZoom * 0.84));
    updateHud();
  }
});

window.addEventListener('keyup', ev => {
  if (ev.key === 'Alt') {
    if (altTapCandidate && playing && !$('modal').open) {
      renderer.altMode = !renderer.altMode;
      $('btn-alt').classList.toggle('active', renderer.altMode);
    }
    altTapCandidate = false;
  }
  if (ev.code === 'KeyW' || ev.code === 'ArrowUp') input.up = false;
  if (ev.code === 'KeyS' || ev.code === 'ArrowDown') input.down = false;
  if (ev.code === 'KeyA' || ev.code === 'ArrowLeft') input.left = false;
  if (ev.code === 'KeyD' || ev.code === 'ArrowRight') input.right = false;
  if (ev.code === 'KeyF') input.pickup = false;
  if (ev.code === 'Space') input.fire = false;
});

// Touch Joystick & Mobile Action Buttons
const touchPad = $('touch-pad');
const touchKnob = $('touch-knob');
let touchId = null;
touchPad.addEventListener('pointerdown', ev => {
  touchId = ev.pointerId;
  touchPad.setPointerCapture(ev.pointerId);
  updateTouchJoy(ev);
});
touchPad.addEventListener('pointermove', ev => { if (ev.pointerId === touchId) updateTouchJoy(ev); });
touchPad.addEventListener('pointerup', ev => {
  if (ev.pointerId === touchId) {
    touchId = null;
    input.joyX = input.joyY = 0;
    touchKnob.style.transform = '';
  }
});
function updateTouchJoy(ev) {
  const r = touchPad.getBoundingClientRect();
  const dx = ev.clientX - (r.left + r.width / 2);
  const dy = ev.clientY - (r.top + r.height / 2);
  const max = r.width * 0.36;
  const dist = Math.hypot(dx, dy) || 1;
  const clamp = Math.min(max, dist);
  input.joyX = (dx / dist) * (clamp / max);
  input.joyY = (dy / dist) * (clamp / max);
  touchKnob.style.transform = `translate(${input.joyX * max}px, ${input.joyY * max}px)`;
}

$('touch-mine').addEventListener('pointerdown', () => { input.mine = true; });
$('touch-mine').addEventListener('pointerup', () => { input.mine = false; });
$('touch-fire').addEventListener('pointerdown', () => { input.fire = true; });
$('touch-fire').addEventListener('pointerup', () => { input.fire = false; });
$('touch-rot').addEventListener('click', () => triggerRotate(false));

// ============================================================
// WIRE BUTTONS & WINDOW LIFECYCLE
// ============================================================

document.querySelectorAll('.mode-card').forEach(btn => {
  btn.addEventListener('click', () => {
    selectedMode = btn.dataset.mode;
    updateTitleScreen();
  });
});

$('btn-play').addEventListener('click', () => {
  // If starting completely fresh (tick === 0 and no user-built structures), honor selected scenario!
  if (session.tick === 0 && scenarioOfState(session) !== selectedMode) {
    const { mode: realMode, seed: nextSeed } = seedAndModeForScenario(selectedMode);
    progress = emptyState(realMode, nextSeed);
    session = createSession(progress);
  }
  enterWorld();
});

$('btn-new-world').addEventListener('click', async () => {
  await resetProgress(selectedMode);
  enterWorld();
});

$('btn-title-help').addEventListener('click', () => openModal('help', 'CONTROLS & FACTORY ENGINEERING GUIDE'));
$('modal-close').addEventListener('click', closeModal);
$('modal').addEventListener('cancel', ev => { ev.preventDefault(); closeModal(); });

$('btn-inv').addEventListener('click', () => openModal('craft', 'INVENTORY & HAND-CRAFTING'));
$('btn-tech').addEventListener('click', () => openModal('tech', 'TECHNOLOGY RESEARCH TREE'));
$('hud-research').addEventListener('click', () => openModal('tech', 'TECHNOLOGY RESEARCH TREE'));
$('btn-bpbook')?.addEventListener('click', () => openModal('bpbook', 'BLUEPRINT BOOK & ENGINEERING TEMPLATES'));
$('bb-book')?.addEventListener('click', () => openModal('bpbook', 'BLUEPRINT BOOK & ENGINEERING TEMPLATES'));
$('btn-map').addEventListener('click', () => openModal('map', 'TACTICAL SECTOR MAP'));
$('minimap').addEventListener('click', () => openModal('map', 'TACTICAL SECTOR MAP'));
$('btn-stats').addEventListener('click', () => openModal('stats', 'PRODUCTION & ELECTRICAL GRID'));
$('hud-power').addEventListener('click', () => openModal('stats', 'PRODUCTION & ELECTRICAL GRID'));
$('btn-flow')?.addEventListener('click', () => {
  renderer.showFlow = !renderer.showFlow;
  showToast(renderer.showFlow ? '🔍 Bottleneck & Flow Diagnostics ON' : 'Bottleneck & Flow Diagnostics OFF', 1500);
  updateHud();
});
$('btn-vehicle')?.addEventListener('click', () => {
  toggleBoardVehicle(session);
  updateHud();
});
$('btn-menu').addEventListener('click', () => openModal('menu', 'IRONWORKS COMMAND MENU'));

$('btn-alt').addEventListener('click', () => {
  renderer.altMode = !renderer.altMode;
  $('btn-alt').classList.toggle('active', renderer.altMode);
});
$('btn-sound').addEventListener('click', () => {
  sound.unlock();
  sound.setMuted(!sound.prefs.muted);
  $('btn-sound').textContent = sound.prefs.muted ? '🔇' : '♪';
});
$('btn-fullscreen').addEventListener('click', () => {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
  else document.exitFullscreen?.().catch(() => {});
});
$('btn-toggle-milestones').addEventListener('click', () => $('milestone-panel').classList.toggle('collapsed'));
$('btn-poll-toggle').addEventListener('click', () => {
  renderer.showPollution = !renderer.showPollution;
  $('btn-poll-toggle').classList.toggle('active', renderer.showPollution);
});

// 3D Camera Compass, Orbit & Zoom Pod Buttons
$('btn-orbit-l')?.addEventListener('click', () => { renderer.snapOrbitStep?.(-1); updateHud(); });
$('btn-orbit-r')?.addEventListener('click', () => { renderer.snapOrbitStep?.(1); updateHud(); });
$('btn-cam-reset')?.addEventListener('click', () => { renderer.resetCamera?.(); updateHud(); });
$('btn-zoom-pct')?.addEventListener('click', () => { renderer.targetZoom = 1.0; updateHud(); });
$('btn-zoom-in').addEventListener('click', () => {
  renderer.zoomAtScreen ? renderer.zoomAtScreen(1.2) : (renderer.targetZoom = Math.min(2.4, renderer.targetZoom * 1.2));
  updateHud();
});
$('btn-zoom-out').addEventListener('click', () => {
  renderer.zoomAtScreen ? renderer.zoomAtScreen(0.82) : (renderer.targetZoom = Math.max(0.45, renderer.targetZoom * 0.82));
  updateHud();
});

// Contextual Build & Rotation Bar Buttons
$('bb-rot-ccw')?.addEventListener('click', () => triggerRotate(true));
$('bb-rot-cw')?.addEventListener('click', () => triggerRotate(false));
$('bb-cancel')?.addEventListener('click', () => clearHeldTool());

$('btn-heal').addEventListener('click', () => { if (useFieldRation(session)) updateHud(); });
$('btn-rotate').addEventListener('click', () => triggerRotate(false));
$('btn-pipette').addEventListener('click', () => clearHeldTool());
$('btn-blueprint')?.addEventListener('click', () => toggleToolMode('blueprint'));
$('btn-deconstruct')?.addEventListener('click', () => toggleToolMode('deconstruct'));
$('btn-undo').addEventListener('click', () => { if (undoLastBuild(session)) updateHud(); });
$('btn-grid').addEventListener('click', () => { renderer.showGrid = !renderer.showGrid; updateHud(); });

window.addEventListener('resize', () => renderer.resize());
document.addEventListener('visibilitychange', () => {
  const ok = active();
  if (!ok) {
    clearInput();
    if (playing) { checkpoint(false); void persist(); }
  }
  sound.update(ok);
});
window.addEventListener('blur', () => {
  windowFocused = false;
  clearInput();
  sound.update(false);
  if (playing) { checkpoint(false); void persist(); }
});
window.addEventListener('focus', () => {
  windowFocused = true;
  sound.update(active());
});

window.addEventListener('arcade:privacy-open', () => { privacyPaused = true; clearInput(); sound.update(false); });
window.addEventListener('arcade:privacy-close', () => { privacyPaused = false; sound.update(active()); });

// ============================================================
// MAIN 60 FPS GAME LOOP & EVENT DISPATCH
// ============================================================

function drainEvents() {
  if (!session.events.length) return;
  for (const ev of session.events) {
    sound.playSfx(ev.kind);
    if (ev.kind === 'research_done') {
      showToast(`🔬 Research Complete: ${ev.name}!`, 4000);
      analytics.track('ironworks_milestone', { mode: session.mode, action: 'research_complete', tier: Math.min(24, ev.count) });
      checkpoint(true);
      void persist();
    } else if (ev.kind === 'raid_alert') {
      showToast('⚠ ALIEN SKITTERER RAID DETECTED!', 3500);
      sound.setTrack('alert');
    } else if (ev.kind === 'rocket_launched') {
      analytics.track('ironworks_milestone', { mode: session.mode, action: 'rocket_launch', tier: Math.min(24, ev.rockets) });
      checkpoint(true);
      void persist();
      openModal('victory', 'ORBITAL LAUNCH SUCCESS');
    }
  }
  session.events.length = 0;

  // Detect Power Online & Oil Online milestones once per factory
  if (!powerOnlineLogged && session.powerSummary.capKw > 0) {
    powerOnlineLogged = true;
    analytics.track('ironworks_milestone', { mode: session.mode, action: 'power_online', tier: Math.min(24, session.unlocked.size) });
    checkpoint(true);
  }
  if (!oilOnlineLogged && session.entities.some(e => e.t === 'refinery')) {
    oilOnlineLogged = true;
    analytics.track('ironworks_milestone', { mode: session.mode, action: 'oil_online', tier: Math.min(24, session.unlocked.size) });
    checkpoint(true);
  }
  if (session.enemies.length === 0 && sound.track === 'alert') {
    sound.setTrack('ambient');
  }
}

let lastFrame = performance.now();
let accum = 0;

function frame(now) {
  const dt = Math.min(0.08, Math.max(0, (now - lastFrame) / 1000));
  lastFrame = now;

  if (active()) {
    input.camYaw = renderer.camYaw || 0;
    accum += dt;
    let steps = 0;
    while (accum >= FIXED_DT && steps < 4) {
      stepSession(session, input, FIXED_DT);
      accum -= FIXED_DT;
      steps++;
    }
    drainEvents();

    // Periodic autosave every 25s
    if (now - lastAutosaveAt > 25_000) {
      lastAutosaveAt = now;
      checkpoint(false);
      void persist();
    }
  }

  // Live 3D Megabase Attract-Mode Diorama behind #title-screen OR active gameplay 3D render!
  if (!document.hidden && windowFocused && !platformPaused) {
    if (playing) {
      renderer.render(session, uiState, dt);
    } else {
      // Step miniature 3D Megabase and gently orbit camera above title console!
      stepSession(titleDiorama, { up: false, down: false, left: false, right: false, mine: false, pickup: false, fire: false, joyX: 0, joyY: 0, cursorTx: 80, cursorTy: 77, cursorWx: 80, cursorWy: 77 }, FIXED_DT);
      titleDiorama.events.length = 0;
      if (titleDiorama.tick % 90 === 0) {
        // Keep Requester -> Provider loop cycling so Quad-Drones continuously fly across the diorama!
        const prov = titleDiorama.entities.find(e => e.t === 'chest_provider');
        const req = titleDiorama.entities.find(e => e.t === 'chest_requester');
        if (prov && req && (req.inv.blue_circuit || 0) >= 16) {
          prov.inv.blue_circuit = (prov.inv.blue_circuit || 0) + 16;
          req.inv.blue_circuit -= 16;
        }
      }
      renderer.panOffX = 0;
      renderer.panOffY = 4.4;
      renderer.targetZoom = 0.88;
      renderer.targetCamYaw = (renderer.targetCamYaw || -0.24) + dt * 0.12;
      renderer.render(titleDiorama, { isTitleDiorama: true, cursorTx: -1, cursorTy: -1 }, dt);
    }
  }

  hudTickCounter++;
  if (playing && hudTickCounter % 2 === 0) {
    updateHud();
    if (!$('minimap-box').hidden && hudTickCounter % 6 === 0) {
      renderer.renderMapInto($('minimap'), session, { showPollution: true, zoomCenterPlayer: true });
    }
    if ($('modal').open && (modalKind === 'inspect' || modalKind === 'stats')) {
      if (hudTickCounter % 30 === 0) renderModalContent();
    }
  }

  requestAnimationFrame(frame);
}

// Public inspection & test hooks (used by Playwright browser & cloud QA suites)
export { saves, scores };
export function getSession() { return session; }
export function inspect() {
  return {
    playing,
    active: active(),
    identityLoading,
    mode: session?.mode || (MODES.includes(selectedMode) ? selectedMode : 'standard'),
    scenario: scenarioOfState(session),
    vehicle: session?.player?.vehicle || '',
    droneCount: session?.drones?.length || 0,
    ghostCount: session?.ghosts?.length || 0,
    tick: session?.tick || 0,
    entityCount: session?.entities?.length || 0,
    unlockedCount: session?.unlocked?.size || 0,
    powerKw: session?.powerSummary?.capKw || 0,
    altMode: renderer.altMode,
    showFlow: Boolean(renderer.showFlow),
    camYaw: renderer.camYaw || 0,
    targetCamYaw: renderer.targetCamYaw || 0,
    zoom: renderer.zoom || 1,
    buildDir: uiState.buildDir,
    selectedItem: uiState.selectedItem,
    modalKind,
    saveState: saves?.state?.kind || 'guest',
    scoreState: scores?.state?.kind || 'guest',
    audio: sound.inspect(),
    progress: capture(),
  };
}

// Bootstrap
renderer.camX = 80.5;
renderer.camY = 81.6;
renderer.zoom = renderer.targetZoom = 0.88;
renderer.camYaw = renderer.targetCamYaw = -0.24;
$('btn-sound').textContent = sound.prefs.muted ? '🔇' : '♪';
updateTitleScreen();
analytics.loaded();
connectPlatform();
requestAnimationFrame(frame);
