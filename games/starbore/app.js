import {
  MINERALS,
  cargoCapacity,
  fuelCapacity,
  hullCapacity,
  maxCharges,
} from './contract.js';
import {
  MINERAL_DATA,
  STATION_DATA,
  BODY_DATA,
  ALL_BODIES,
  ALL_STATIONS,
  ALL_ARTIFACTS,
  ALL_SECRETS,
  ALL_WORMHOLES,
  ALL_UPGRADES,
  TUTORIAL_INTRO_SLIDES,
  QUEST_CHAIN,
  PROSPECTOR_TIPS,
  nextUpgradeCost,
  stationPrices,
  refineryBonusPct,
  scoopRate,
} from './data.js';
import { SURFACE_ROW } from './asteroid.js';
import { StarboreEngine } from './engine.js';
import { renderSpace, screenToWorld as screenToWorld2D } from './render-space.js';
import { renderDig, screenToTile as screenToTile2D } from './render-dig.js';
import { StarboreRenderer3D, gfx, setGraphicsQuality } from './renderer3d.js';
import { mix, preference, unlock, soundState, cue } from './audio.js';
import { connect } from './account.js';

// ---------- DOM References ----------
const $ = (id) => document.getElementById(id);
const homeEl = $('home');
const playEl = $('play');
const stage = $('stage');
const markers = $('markers');
const transitionVeil = $('transitionVeil');
const guideCard = $('guideCard');
const introOverlay = $('introOverlay');
const buffPill = $('buffPill');
const hudStats = $('hudStats');
const hudCredits = $('hudCredits');
const hudFuelLabel = $('hudFuelLabel');
const hudFuelBar = $('hudFuelBar');
const hudFuelText = $('hudFuelText');
const hudCargoBar = $('hudCargoBar');
const hudCargoText = $('hudCargoText');
const hudPackWrap = $('hudPackWrap');
const hudPackBar = $('hudPackBar');
const hudPackText = $('hudPackText');
const hudLoc = $('hudLoc');
const saveStatusEl = $('saveStatus');
const homeSummary = $('homeSummary');
const playBtn = $('playBtn');
const resumeBtn = $('resumeBtn');
const tutorialBtn = $('tutorialBtn');
const howBtn = $('howBtn');
const mapBtn = $('mapBtn');
const codexBtn = $('codexBtn');
const rankBtn = $('rankBtn');
const helpBtn = $('helpBtn');
const muteBtn = $('muteBtn');
const settingsBtn = $('settingsBtn');
const pauseBtn = $('pauseBtn');
const primaryAction = $('primaryAction');
const secondaryAction = $('secondaryAction');
const scanBtn = $('scanBtn');
const breachBtn = $('breachBtn');
const boostBtn = $('boostBtn');
const towBtn = $('towBtn');
const contractBanner = $('contractBanner');
const noticeEl = $('notice');
const panel = $('panel');
const dialogEyebrow = $('dialogEyebrow');
const dialogTitle = $('dialogTitle');
const dialogBody = $('dialogBody');
const closeBtn = $('closeBtn');

let renderer3d = null;
let ctx2d = null;
try {
  renderer3d = new StarboreRenderer3D(stage, markers);
} catch {
  ctx2d = stage.getContext('2d');
}
export { renderer3d };

// ---------- App State ----------
let screen = 'home'; // 'home' | 'play'
let paused = false;
let modal = null; // null | 'station' | 'map' | 'codex' | 'help' | 'settings' | 'pause' | 'graduation'
let returnModal = null;
let stationTab = 'market';
let codexTab = 'quests'; // 'quests' | 'secrets' | 'relics' | 'tips'
let mapFilter = 'all'; // 'all' | 'bases' | 'inner' | 'mid' | 'outer'
let guideCollapsed = window.innerWidth <= 1020 || window.innerHeight <= 460;
let guideUserPref = null; // null = auto by viewport, boolean = explicit toggle
let introOpen = false;
let introSlide = 0;
let pendingGraduation = false;
let tutorialSandboxSnapshot = null; // Stashed real expedition when replaying Tutorial Intro from an existing save!
let sharedOverlayOpen = false;
let windowFocused = document.hasFocus();
let docActive = !document.hidden && windowFocused;
let focusBeforeModal = null;
let sessionStarted = false;
let hasSavedProgress = false;
let noticeTimer = 0;
let veilTimer = 0;
let lastFrame = performance.now();
let viewW = window.innerWidth;
let viewH = window.innerHeight;
let dpr = Math.min(2, window.devicePixelRatio || 1);
let pointerDown = false;
let lastHudKey = '';
let lastGuideKey = '';

function triggerTransitionFlash() {
  transitionVeil.classList.add('flash');
  clearTimeout(veilTimer);
  veilTimer = setTimeout(() => transitionVeil.classList.remove('flash'), 210);
}

function showNotice(text, ms = 3800) {
  noticeEl.textContent = text;
  noticeEl.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    noticeEl.hidden = true;
  }, ms);
}

const engine = new StarboreEngine({
  onSound: (kind, lv) => cue(kind, lv),
  onSave: (immediate) => {
    if (!tutorialSandboxSnapshot) account.save(immediate);
  },
  onCheckpoint: () => {
    if (!tutorialSandboxSnapshot) account.checkpoint();
  },
  onTrack: (action, tier) => {
    if (!tutorialSandboxSnapshot) account.track(action, tier);
  },
  onNotice: (text) => showNotice(text),
  onEvent: (kind) => {
    if (kind === 'tutorialGraduated' && screen === 'play') {
      if (modal === 'station') {
        pendingGraduation = true;
      } else {
        openModal('graduation');
      }
    } else if (kind === 'dock' && screen === 'play') {
      stationTab = engine.state.tutorialStep === 6 ? 'shipyard' : 'market';
      openModal('station');
    } else if (kind === 'undock' || kind === 'land' || kind === 'launch' || kind === 'warp') {
      if (kind === 'land' || kind === 'launch' || kind === 'warp') triggerTransitionFlash();
      if (modal === 'station' || modal === 'map') closeModal(false);
    } else if (kind === 'guide' && modal === 'station') {
      renderModalContent();
    }
    syncUI(true);
  },
});

const isActiveGameplay = () =>
  screen === 'play' && !paused && !modal && !introOpen && !sharedOverlayOpen && docActive;

function updateAudioState() {
  const audible = docActive && !sharedOverlayOpen;
  const theme =
    screen === 'home'
      ? 'space'
      : engine.state.docked || modal === 'station'
        ? 'station'
        : engine.mode === 'dig'
          ? 'dig'
          : 'space';
  const duck = screen === 'home' || paused || !!modal || introOpen;
  soundState(audible, theme, duck);
}

function syncMuteButton() {
  muteBtn.textContent = mix.muted ? 'Muted' : 'Sound';
  muteBtn.title = mix.muted ? 'Unmute' : 'Mute';
  muteBtn.setAttribute('aria-label', mix.muted ? 'Unmute' : 'Mute');
  muteBtn.setAttribute('aria-pressed', String(mix.muted));
}

export const account = connect({
  state: () => engine.exportState(),
  hasProgress: () =>
    hasSavedProgress ||
    engine.state.lifetimeEarned > 0 ||
    engine.state.mineralsMined > 0 ||
    engine.state.tripsCompleted > 0 ||
    engine.state.tutorialStep > 0 ||
    !engine.state.docked ||
    engine.state.landed !== null,
  restore: (snapshot, { reset = false } = {}) => {
    hasSavedProgress = !!snapshot;
    tutorialSandboxSnapshot = null;
    engine.stopTutorialIntro();
    closeIntroBriefing(false);
    engine.loadState(snapshot);
    if (reset) {
      sessionStarted = false;
      paused = false;
      closeModal(false);
      setScreen('home');
    } else if (screen === 'play') {
      if (engine.state.docked && !modal) openModal('station');
    }
    updateHomeSummary();
    syncUI(true);
  },
  active: isActiveGameplay,
  overlay: (open) => {
    sharedOverlayOpen = open;
    if (open) engine.clearInput();
    updateAudioState();
  },
  status: (text) => {
    saveStatusEl.textContent = text;
  },
});

export { engine };

function hasMeaningfulExpedition() {
  const st = engine.state;
  return (
    hasSavedProgress ||
    st.lifetimeEarned > 0 ||
    st.mineralsMined > 0 ||
    st.tutorialStep > 0 ||
    !st.docked ||
    st.landed !== null
  );
}

function updateHomeSummary() {
  const st = engine.state;
  const meaningful = hasMeaningfulExpedition();
  playBtn.hidden = meaningful;
  resumeBtn.hidden = !meaningful;
  tutorialBtn.textContent = meaningful ? 'Tutorial Mode' : 'Tutorial Intro';
  if (meaningful) {
    const rank = engine.rankInfo().current;
    const loc = st.landed
      ? `Landed on ${BODY_DATA[st.landed.bodyId]?.name || 'Asteroid'}`
      : st.docked
        ? `Docked at ${STATION_DATA[st.station]?.name || 'Outpost Solis'}`
        : 'In space flight';
    homeSummary.textContent = `${rank.title} · ${loc} · ${st.credits.toLocaleString()} cr · Drill Lv ${st.upgrades.drill} · ${st.artifacts.length}/12 relics`;
    homeSummary.hidden = false;
  } else {
    homeSummary.hidden = true;
  }
}

function setScreen(next) {
  screen = next;
  homeEl.hidden = next !== 'home';
  playEl.hidden = next !== 'play';
  hudStats.hidden = next !== 'play';
  mapBtn.hidden = next !== 'play';
  codexBtn.hidden = next !== 'play';
  pauseBtn.hidden = next !== 'play';
  if (next === 'home') {
    closeIntroBriefing(false);
    engine.clearInput();
    paused = false;
    updateHomeSummary();
  } else {
    resizeCanvas();
  }
  updateAudioState();
  syncUI(true);
}

function openIntroBriefing(slideIdx = 0) {
  introSlide = Math.max(0, Math.min(TUTORIAL_INTRO_SLIDES.length - 1, slideIdx));
  introOpen = true;
  engine.clearInput();
  renderIntroOverlay();
  introOverlay.hidden = false;
  const primary = introOverlay.querySelector('[data-action="intro-next"], [data-action="begin-tutorial-play"]');
  primary?.focus();
  updateAudioState();
}

function closeIntroBriefing(focusStage = true) {
  if (!introOpen && introOverlay.hidden) return;
  introOpen = false;
  introOverlay.hidden = true;
  updateAudioState();
  syncUI(true);
  if (focusStage && screen === 'play' && !modal) {
    stage.focus();
  }
}

function renderIntroOverlay() {
  const slide = TUTORIAL_INTRO_SLIDES[introSlide] || TUTORIAL_INTRO_SLIDES[0];
  const isLast = introSlide >= TUTORIAL_INTRO_SLIDES.length - 1;
  introOverlay.replaceChildren();

  const tabs = el(
    'div',
    { class: 'intro-tabs', role: 'tablist', 'aria-label': 'Tutorial briefing sections' },
    ...TUTORIAL_INTRO_SLIDES.map((s, idx) =>
      el('button', {
        type: 'button',
        role: 'tab',
        'aria-selected': String(idx === introSlide),
        class: 'intro-tab' + (idx === introSlide ? ' active' : ''),
        'data-intro-tab': s.id,
        text: `${idx + 1}. ${idx === 0 ? 'Core Loop' : idx === 1 ? 'Mechanics & Gear' : 'Goals & Secrets'}`,
        onclick: () => {
          cue('ui');
          introSlide = idx;
          renderIntroOverlay();
        },
      }),
    ),
  );

  const grid = el(
    'div',
    { class: 'intro-grid' },
    ...slide.cards.map((c) =>
      el(
        'div',
        { class: 'intro-pillar' },
        el('span', { class: 'intro-pillar-badge', text: c.badge }),
        el('h4', { text: c.title }),
        el('p', { text: c.desc }),
      ),
    ),
  );

  const card = el(
    'div',
    { class: 'intro-card' },
    el(
      'div',
      { class: 'intro-top' },
      el('span', { class: 'intro-eyebrow', text: `PROSPECTOR ACADEMY · ${slide.stepLabel}` }),
      tutorialSandboxSnapshot
        ? el('span', { class: 'sandbox-pill', text: 'SAFE SANDBOX · SAVED GAME PROTECTED' })
        : el('span', { class: 'sandbox-pill', text: 'GUIDED EXPEDITION MODE' }),
    ),
    tabs,
    el(
      'div',
      { class: 'intro-scroll' },
      el('h2', { id: 'introTitle', class: 'intro-title', text: slide.title }),
      el('p', { class: 'intro-lead', text: slide.lead }),
      grid,
    ),
    el(
      'div',
      { class: 'intro-footer' },
      el(
        'div',
        { style: 'display:flex;gap:8px;flex-wrap:wrap;' },
        el('button', {
          type: 'button',
          class: 'btn-muted',
          'data-action': 'skip-intro-briefing',
          text: 'Skip Briefing → Hands-On',
          onclick: () => {
            cue('ui');
            closeIntroBriefing(true);
            showNotice('Hands-On Training active! Follow the highlighted target beacon to Pebble Reach.');
          },
        }),
        tutorialSandboxSnapshot
          ? el('button', {
              type: 'button',
              class: 'btn-muted',
              'data-action': 'exit-sandbox',
              text: 'Exit Tutorial Sandbox',
              onclick: () => {
                cue('ui');
                exitTutorialSandbox({ toHome: true });
              },
            })
          : null,
      ),
      el(
        'div',
        { class: 'intro-footer-right' },
        introSlide > 0
          ? el('button', {
              type: 'button',
              class: 'btn-muted',
              'data-action': 'intro-prev',
              text: '← Back',
              onclick: () => {
                cue('ui');
                introSlide = Math.max(0, introSlide - 1);
                renderIntroOverlay();
              },
            })
          : null,
        isLast
          ? el('button', {
              type: 'button',
              class: 'btn-teal',
              'data-action': 'begin-tutorial-play',
              text: 'Begin Hands-On Training →',
              onclick: () => {
                cue('launch');
                closeIntroBriefing(true);
                showNotice('Stage 1/7: Steer toward Pebble Reach (or click Autopilot → Pebble Reach)!');
              },
            })
          : el('button', {
              type: 'button',
              class: 'btn-teal',
              'data-action': 'intro-next',
              text: 'Next →',
              onclick: () => {
                cue('ui');
                introSlide = Math.min(TUTORIAL_INTRO_SLIDES.length - 1, introSlide + 1);
                renderIntroOverlay();
              },
            }),
      ),
    ),
  );

  introOverlay.append(card);
}

function startTutorialMode() {
  unlock();
  cue('discover');
  closeModal(false);

  // Protect any existing expedition progress inside an isolated Tutorial Sandbox!
  if (!tutorialSandboxSnapshot && hasMeaningfulExpedition()) {
    tutorialSandboxSnapshot = engine.exportState();
  } else if (!tutorialSandboxSnapshot && !sessionStarted) {
    sessionStarted = true;
    account.start();
  }

  paused = false;
  engine.startTutorialIntro({ resetState: true });
  // Expand the Tutorial Coach HUD automatically where screen height allows
  if (window.innerHeight > 460) {
    guideCollapsed = false;
    guideUserPref = false;
  }
  setScreen('play');
  openIntroBriefing(0);
}

function exitTutorialSandbox({ toHome = false } = {}) {
  pendingGraduation = false;
  closeIntroBriefing(false);
  closeModal(false);
  engine.stopTutorialIntro();
  if (tutorialSandboxSnapshot) {
    const snap = tutorialSandboxSnapshot;
    tutorialSandboxSnapshot = null;
    engine.loadState(snap);
    showNotice('Exited Tutorial Sandbox — your saved expedition has been restored!');
  }
  if (toHome) {
    setScreen('home');
  } else {
    if (engine.state.docked) openModal('station');
    syncUI(true);
    stage.focus();
  }
}

function startExpedition({ fresh = false } = {}) {
  unlock();
  cue('launch');
  if (tutorialSandboxSnapshot) {
    const snap = tutorialSandboxSnapshot;
    tutorialSandboxSnapshot = null;
    engine.stopTutorialIntro();
    engine.loadState(snap);
  }
  if (fresh && !sessionStarted) {
    sessionStarted = true;
    account.start();
  }
  paused = false;
  closeIntroBriefing(false);
  setScreen('play');
  if (engine.state.docked) {
    if (engine.cargoUsed() > 0 || engine.state.credits >= 120 || engine.state.tutorialStep >= 5) {
      stationTab = engine.state.tutorialStep === 6 ? 'shipyard' : 'market';
      openModal('station');
    } else {
      engine.undock();
      showNotice('Welcome to Starbore! Follow the Flight Guide to Pebble Reach to start mining!');
    }
  }
  stage.focus();
}

// ---------- Helper for Clean DOM Creation ----------
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
    else if (k === 'disabled' && v === true) node.disabled = true;
    else node.setAttribute(k, String(v));
  }
  for (const child of children) {
    if (child === null || child === undefined || child === false) continue;
    node.append(typeof child === 'string' ? document.createTextNode(child) : child);
  }
  return node;
}

// ---------- Mission Director (Getting Started Tutorial & Frontier Quests HUD) ----------
function renderGuideHUD(force = false) {
  if (screen !== 'play') {
    guideCard.hidden = true;
    return;
  }
  const st = engine.state;
  const g = engine.activeGuide();
  const rank = engine.rankInfo();
  const key = [
    g.kind, g.index, g.title, guideCollapsed, engine.mode, st.docked,
    st.mineralsMined, engine.cargoUsed(), st.contract?.progress || 0, st.contract?.target || 0,
    rank.current.level, rank.pct, engine.tutorialIntro, engine.tutorialSonarUsed, !!tutorialSandboxSnapshot,
  ].join('|');
  if (!force && key === lastGuideKey) return;
  lastGuideKey = key;

  guideCard.hidden = false;
  guideCard.className =
    'guide-card' +
    (g.kind !== 'tutorial' ? ' quest-mode' : '') +
    (engine.tutorialIntro ? ' intro-active' : '') +
    (guideCollapsed ? ' collapsed' : '');
  guideCard.replaceChildren();

  const label =
    g.kind === 'tutorial'
      ? `${engine.tutorialIntro ? 'Tutorial Mode · ' : ''}Getting Started · ${g.index + 1}/${g.total}`
      : g.kind === 'quest'
        ? `Quest ${g.index + 1}/${g.total} · +${g.reward.toLocaleString()} cr`
        : 'Frontier Mastery';

  const topRow = el(
    'div',
    { class: 'guide-top' },
    el('span', { class: 'guide-badge', text: guideCollapsed ? `★ ${g.title}` : label }),
    el(
      'div',
      { class: 'guide-controls' },
      !guideCollapsed && g.kind === 'tutorial'
        ? el('button', {
            type: 'button',
            class: 'guide-mini-btn',
            'data-action': 'open-briefing',
            title: 'Open Loop, Mechanics & Goals Briefing',
            text: 'Briefing',
            onclick: () => {
              cue('ui');
              openIntroBriefing(0);
            },
          })
        : null,
      !guideCollapsed && tutorialSandboxSnapshot
        ? el('button', {
            type: 'button',
            class: 'guide-mini-btn',
            'data-action': 'exit-sandbox',
            text: 'Exit',
            onclick: () => {
              cue('ui');
              exitTutorialSandbox({ toHome: false });
            },
          })
        : !guideCollapsed && g.kind === 'tutorial'
          ? el('button', {
              type: 'button',
              class: 'guide-mini-btn',
              'data-action': 'skip-tutorial',
              text: 'Skip',
              onclick: () => {
                cue('ui');
                engine.skipTutorial();
                renderGuideHUD(true);
              },
            })
          : null,
      el('button', {
        type: 'button',
        class: 'guide-mini-btn',
        'data-action': 'toggle-guide',
        'aria-label': guideCollapsed ? 'Expand mission guide' : 'Collapse mission guide',
        text: guideCollapsed ? '▾' : '−',
        onclick: () => {
          cue('ui');
          guideCollapsed = !guideCollapsed;
          guideUserPref = guideCollapsed;
          renderGuideHUD(true);
        },
      }),
    ),
  );
  guideCard.append(topRow);
  if (guideCollapsed) return;

  if (g.kind === 'tutorial') {
    const pips = el('div', { class: 'guide-step-pips', 'aria-hidden': 'true' });
    for (let i = 0; i < g.total; i++) {
      pips.append(
        el('span', {
          class: 'guide-step-pip' + (i < g.index ? ' done' : i === g.index ? ' current' : ''),
        }),
      );
    }
    guideCard.append(pips);
    if (g.mechanicTag) {
      guideCard.append(el('span', { class: 'guide-mechanic-tag', text: g.mechanicTag }));
    }
  }

  guideCard.append(
    el('div', { class: 'guide-title', text: g.title }),
    el('p', { class: 'guide-detail', text: g.detail }),
  );
  if (g.tip) {
    guideCard.append(el('p', { class: 'guide-tip', text: `Tip: ${g.tip}` }));
  }
  if (g.kind === 'tutorial' && engine.tutorialIntro && g.goalNote) {
    guideCard.append(el('p', { class: 'guide-goal-note', text: g.goalNote }));
  }

  // Contextual one-click Autopilot or Training Sonar demo button!
  if (engine.mode === 'space' && !st.docked && g.targetId && (g.targetKind === 'body' || g.targetKind === 'station')) {
    const dest = g.targetKind === 'station' ? STATION_DATA[g.targetId] : BODY_DATA[g.targetId];
    if (dest) {
      guideCard.append(
        el(
          'div',
          { class: 'guide-actions' },
          el('button', {
            type: 'button',
            class: 'guide-go-btn',
            'data-action': 'guide-autopilot',
            text: `Autopilot → ${dest.name}`,
            onclick: () => {
              unlock();
              cue('ui');
              engine.setAutopilot(dest.x, dest.y, dest.id, g.targetKind);
              showNotice(`Autopilot locked onto ${dest.name}!`);
            },
          }),
        ),
      );
    }
  } else if (engine.mode === 'dig' && g.trainingSonar && !g.tutorialSonarUsed) {
    guideCard.append(
      el(
        'div',
        { class: 'guide-actions' },
        el('button', {
          type: 'button',
          class: 'guide-go-btn',
          'data-action': 'guide-training-sonar',
          text: 'Ping Training Sonar [Q]',
          onclick: () => {
            unlock();
            engine.triggerScan();
            renderGuideHUD(true);
          },
        }),
      ),
    );
  }

  // Compact Rank + Active Contract footer
  const contractTxt = st.contract
    ? `Contract: ${st.contract.progress}/${st.contract.target} ${MINERAL_DATA[st.contract.mineral].short} → ${STATION_DATA[st.contract.station].name}`
    : '';
  guideCard.append(
    el(
      'div',
      { class: 'guide-footer' },
      el('span', { text: `Rank ${rank.current.level}: ${rank.current.title}` }),
      el('span', { text: contractTxt }),
    ),
    el('div', { class: 'guide-rank-bar' }, el('div', { class: 'guide-rank-fill', style: `width:${rank.pct}%` })),
  );
}

// ---------- Modal System ----------

function openModal(kind, { trigger = document.activeElement, fromPause = false } = {}) {
  unlock();
  if (!fromPause && modal !== 'pause') returnModal = null;
  if (fromPause) returnModal = 'pause';
  if (!panel.open) {
    focusBeforeModal = trigger && trigger instanceof HTMLElement ? trigger : stage;
  }
  modal = kind;
  engine.clearInput();
  if (kind === 'pause') {
    paused = true;
    account.checkpoint();
  } else if (kind === 'settings') {
    account.feature('settings');
  }
  renderModalContent();
  dialogBody.scrollTop = 0;
  if (!panel.open) panel.showModal();
  closeBtn.focus();
  updateAudioState();
}

function closeModal(restoreFocus = true) {
  const prev = modal;
  modal = null;
  if (prev === 'pause') paused = false;
  if (prev === 'station' && pendingGraduation) {
    pendingGraduation = false;
    openModal('graduation');
    return;
  }
  if (returnModal && prev !== 'pause') {
    const next = returnModal;
    returnModal = null;
    openModal(next);
    return;
  }
  returnModal = null;
  if (panel.open) panel.close();
  if (restoreFocus && focusBeforeModal && document.contains(focusBeforeModal)) {
    focusBeforeModal.focus();
  }
  updateAudioState();
  syncUI(true);
}

closeBtn.addEventListener('click', () => {
  cue('ui');
  closeModal(true);
});

panel.addEventListener('cancel', (e) => {
  e.preventDefault();
  cue('ui');
  closeModal(true);
});

panel.addEventListener('click', (e) => {
  const rect = panel.getBoundingClientRect();
  if (
    e.target === panel &&
    (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)
  ) {
    closeModal(true);
  }
});

function renderModalContent() {
  dialogBody.replaceChildren();
  dialogBody.scrollTop = 0;
  if (modal === 'station') renderStationModal();
  else if (modal === 'map') renderMapModal();
  else if (modal === 'codex') renderCodexModal();
  else if (modal === 'help') renderHelpModal();
  else if (modal === 'settings') renderSettingsModal();
  else if (modal === 'pause') renderPauseModal();
  else if (modal === 'graduation') renderGraduationModal();
}

function renderStationModal() {
  const st = engine.state;
  const station = STATION_DATA[st.station] || STATION_DATA.solis;
  const refPct = refineryBonusPct(st.upgrades.refinery);
  const mastery = engine.mastery();
  const surge = engine.space.marketSurge;
  dialogEyebrow.textContent = station.tag;
  dialogTitle.textContent = station.name;

  // Tutorial contextual callout inside Station modal!
  if (pendingGraduation) {
    dialogBody.append(
      el(
        'div',
        {
          class: 'station-banner',
          style: 'border-color: rgba(110, 255, 232, 0.72); background: rgba(46, 196, 178, 0.14); margin-bottom: 12px;',
        },
        el(
          'div',
          {},
          el('strong', { text: '🎓 Prospector Academy Complete!' }),
          el('div', {
            class: 'card-desc',
            text: 'You completed all 7 stages! Finish any extra Shipyard purchases, or open your Frontier Campaign Briefing.',
          }),
        ),
        el('button', {
          type: 'button',
          class: 'btn-teal',
          'data-action': 'open-graduation',
          text: 'Campaign Briefing →',
          onclick: () => {
            cue('ui');
            pendingGraduation = false;
            openModal('graduation');
          },
        }),
      ),
    );
  } else if (!st.tutorialDone && (st.tutorialStep === 5 || st.tutorialStep === 6)) {
    const g = engine.activeGuide();
    dialogBody.append(
      el('div', {
        class: 'station-guide-callout',
        text: `Getting Started (${g.index + 1}/7) — ${g.title}: ${g.detail}`,
      }),
    );
  }

  const tabs = el(
    'div',
    { class: 'tab-bar', role: 'tablist' },
    el('button', {
      type: 'button',
      class: 'tab-btn' + (stationTab === 'market' ? ' active' : ''),
      'data-station-tab': 'market',
      text: `Mineral Market (${engine.cargoUsed()}/${engine.cargoMax()})`,
      onclick: () => {
        cue('ui');
        stationTab = 'market';
        renderModalContent();
      },
    }),
    el('button', {
      type: 'button',
      class: 'tab-btn' + (stationTab === 'shipyard' ? ' active' : ''),
      'data-station-tab': 'shipyard',
      text: `Shipyard & Gear (${st.credits.toLocaleString()} cr)`,
      onclick: () => {
        cue('ui');
        stationTab = 'shipyard';
        renderModalContent();
      },
    }),
  );
  dialogBody.append(tabs);

  const maxF = fuelCapacity(st.upgrades.fuel);
  const maxH = hullCapacity(st.upgrades.shield);
  const missF = Math.max(0, maxF - st.fuel);
  const missH = Math.max(0, maxH - st.hull);
  const serviceCost = Math.ceil(missF * station.fuelPrice + missH * station.repairPrice);
  const needsService = missF >= 0.5 || missH >= 0.5;
  const freeRescue = st.credits < 10 && st.fuel < 45;

  const banner = el(
    'div',
    { class: 'station-banner' },
    el(
      'div',
      {},
      el('div', { text: `Credits: ${st.credits.toLocaleString()} cr · Fuel: ${Math.round(st.fuel)}/${maxF} · Shield: ${Math.round(st.hull)}/${maxH}` }),
      el('div', {
        class: 'card-desc',
        text:
          station.desc +
          (refPct > 0 ? ` · Refinery: +${refPct}%` : '') +
          (mastery.relicSalePct > 0 ? ` · Relics Mastery: +${mastery.relicSalePct}%` : ''),
      }),
    ),
    el(
      'div',
      { class: 'station-actions' },
      el('button', {
        type: 'button',
        class: 'btn-muted',
        'data-action': 'refuel',
        disabled: !needsService,
        text: !needsService
          ? 'Fuel & Shield Full'
          : freeRescue
            ? 'Emergency Refuel (Free)'
            : `Refuel & Repair (${Math.min(st.credits, serviceCost)} cr)`,
        onclick: () => {
          const res = engine.refuelAndRepair();
          if (res.fueled > 0 || res.repaired > 0) {
            showNotice(`Serviced ship (+${res.fueled} fuel, +${res.repaired} shield).`);
          }
          renderModalContent();
          syncUI(true);
        },
      }),
      el('button', {
        type: 'button',
        class: 'btn-teal',
        'data-action': 'undock',
        text: 'Undock & Launch',
        onclick: () => {
          engine.undock();
        },
      }),
    ),
  );
  dialogBody.append(banner);

  if (stationTab === 'market') {
    const { featuredId, prices } = stationPrices(st.station, st.marketSeed, st.upgrades.refinery, mastery.relicSalePct, surge?.mineral || null);
    const estValue = engine.cargoEstimatedValue(st.station);
    const cargoCount = engine.cargoUsed();

    if (surge) {
      dialogBody.append(
        el('div', {
          class: 'station-guide-callout',
          style: 'border-color: rgba(255, 210, 102, 0.7); background: rgba(255, 190, 64, 0.14); color: #fff0c2;',
          text: `⚡ SOLAR MARKET SURGE ACTIVE: ${MINERAL_DATA[surge.mineral].name} paying +80% bonus across ALL stations (${Math.ceil(surge.remaining)}s left)!`,
        }),
      );
    }

    const sellBar = el(
      'div',
      { class: 'station-banner' },
      el(
        'div',
        {},
        el('strong', { text: `Featured Demand: ${MINERAL_DATA[featuredId].name} (+32% bonus)` }),
        el('div', {
          class: 'card-desc',
          text: cargoCount > 0
            ? `${cargoCount} mineral units in Rocket Cargo Hold worth ${estValue.toLocaleString()} cr here.`
            : 'Cargo hold is empty. Launch into space, land on an asteroid or meteorite, and mine minerals!',
        }),
      ),
      el('button', {
        type: 'button',
        class: 'btn-accent',
        'data-action': 'sell-all',
        disabled: cargoCount === 0,
        text: cargoCount > 0 ? `Sell All Cargo (+${estValue.toLocaleString()} cr)` : 'No Cargo to Sell',
        onclick: () => {
          const res = engine.sellCargo('all');
          if (res.sold > 0) {
            showNotice(
              res.contractBonus > 0
                ? `Sold ${res.sold} ore for ${res.payout.toLocaleString()} cr + ${res.contractBonus.toLocaleString()} cr Contract Bonus!`
                : `Sold ${res.sold} ore for +${res.payout.toLocaleString()} cr!`,
            );
          }
          renderModalContent();
          syncUI(true);
        },
      }),
    );
    dialogBody.append(sellBar);

    if (st.contract) {
      const cm = MINERAL_DATA[st.contract.mineral];
      const cs = STATION_DATA[st.contract.station];
      dialogBody.append(
        el(
          'div',
          { class: 'card featured', style: 'margin-bottom: 12px;' },
          el(
            'div',
            { class: 'card-head' },
            el('span', { class: 'card-title', text: `Active Contract: Deliver ${st.contract.target} ${cm.name} to ${cs.name}` }),
            el('span', { class: 'tag gold', text: `+${st.contract.reward.toLocaleString()} cr bonus` }),
          ),
          el('p', {
            class: 'card-desc',
            text: `Progress: ${st.contract.progress}/${st.contract.target} delivered${st.station === st.contract.station ? ' · Selling here counts!' : ` · Fly to ${cs.name} to turn in.`}`,
          }),
        ),
      );
    }

    const table = el('table', { class: 'market-table' });
    table.append(
      el(
        'thead',
        {},
        el(
          'tr',
          {},
          el('th', { text: 'Mineral (Ring)' }),
          el('th', { class: 'num', text: 'Price' }),
          el('th', { class: 'num', text: 'In Hold' }),
          el('th', { class: 'num', text: 'Action' }),
        ),
      ),
    );
    const tbody = el('tbody');
    for (const id of MINERALS) {
      const m = MINERAL_DATA[id];
      const p = prices[id];
      const qty = st.cargo[id] || 0;
      const badge = p.surge ? 'SURGE +80%' : p.featured ? 'HOT +32%' : p.specialty ? '+Bonus' : '';
      tbody.append(
        el(
          'tr',
          {},
          el(
            'td',
            {},
            el('span', { class: 'ore-dot', style: `background:${m.color}` }),
            el('strong', { text: m.name }),
            el('span', { style: 'color:var(--muted);font-size:11px;margin-left:5px', text: `R${m.zone}` }),
            badge ? el('span', { class: 'tag gold', style: 'margin-left:6px', text: badge }) : null,
          ),
          el('td', { class: 'num', text: `${p.unit.toLocaleString()} cr` }),
          el('td', { class: 'num', text: String(qty) }),
          el(
            'td',
            { class: 'num' },
            el('button', {
              type: 'button',
              class: 'btn-muted',
              style: 'padding:5px 10px;font-size:12px;',
              'data-sell': id,
              disabled: qty === 0,
              text: qty > 0 ? `Sell (+${(qty * p.unit).toLocaleString()})` : '—',
              onclick: () => {
                const res = engine.sellCargo(id);
                if (res.sold > 0) showNotice(`Sold ${res.sold} ${m.name} for +${res.totalGain.toLocaleString()} cr!`);
                renderModalContent();
                syncUI(true);
              },
            }),
          ),
        ),
      );
    }
    table.append(tbody);
    dialogBody.append(table);
  } else {
    const shipUpgrades = ALL_UPGRADES.filter((u) => u.category === 'ship');
    const gearUpgrades = ALL_UPGRADES.filter((u) => u.category === 'equipment');

    const renderGroup = (heading, list) => {
      dialogBody.append(el('h3', { class: 'section-heading', text: heading }));
      const grid = el('div', { class: 'grid-cards' });
      for (const u of list) {
        const lv = st.upgrades[u.id];
        const cost = nextUpgradeCost(u.id, lv);
        const maxed = cost === null;
        const canAfford = !maxed && st.credits >= cost;
        const pips = el('div', { class: 'pips' });
        for (let i = 1; i <= u.max; i++) {
          pips.append(el('span', { class: 'pip' + (i <= lv ? ' on' : '') }));
        }
        grid.append(
          el(
            'div',
            { class: 'card' + (canAfford ? ' featured' : '') },
            el(
              'div',
              { class: 'card-head' },
              el('span', { class: 'card-title', text: u.name }),
              el('span', { class: 'tag', text: `Lv ${lv}/${u.max}` }),
            ),
            pips,
            el('div', { style: 'font-size:12px;font-weight:700;color:#ffe29c;', text: `${u.tierNames[lv]} · ${u.stat(lv)}` }),
            el('p', { class: 'card-desc', text: u.desc }),
            el('button', {
              type: 'button',
              class: maxed ? 'btn-muted' : canAfford ? 'btn-accent' : 'btn-muted',
              'data-upgrade': u.id,
              disabled: maxed || !canAfford,
              text: maxed
                ? 'Maxed Out'
                : `Upgrade → ${u.tierNames[lv + 1]} (${cost.toLocaleString()} cr)`,
              onclick: () => {
                const res = engine.buyUpgrade(u.id);
                if (res.ok) {
                  showNotice(`Upgraded ${u.name} to ${u.tierNames[res.level]}!`);
                  renderModalContent();
                  syncUI(true);
                }
              },
            }),
          ),
        );
      }
      dialogBody.append(grid);
    };

    renderGroup('Rocket Ship Systems & Tech (7)', shipUpgrades);
    renderGroup('Digging, Mining & Secret-Access Gear (7)', gearUpgrades);
  }
}

function renderMapModal() {
  const st = engine.state;
  const guide = engine.activeGuide();
  dialogEyebrow.textContent = '6-RING SECTOR NAVIGATION CHART';
  dialogTitle.textContent = `Star Map · ${st.discovered.length}/${ALL_BODIES.length} Worlds Charted`;

  const wrap = el('div', { class: 'map-wrap' });
  const canvas = el('canvas', { id: 'starMapCanvas', width: 680, height: 360 });
  const hint = el('p', {
    class: 'card-desc',
    text: st.landed
      ? 'You are currently landed on an asteroid. Launch back into space to plot autopilot or warp courses.'
      : 'Click any Base or World on the chart (or list below) to Autopilot—or install Subspace Warp Drive for instant jumps!',
  });

  // Ring filter bar
  const filters = el(
    'div',
    { class: 'tab-bar' },
    ...[
      ['all', 'All Charted'],
      ['bases', '5 Market Bases'],
      ['inner', 'Rings 1–2'],
      ['mid', 'Rings 3–4'],
      ['outer', 'Rings 5–6'],
    ].map(([id, label]) =>
      el('button', {
        type: 'button',
        class: 'tab-btn' + (mapFilter === id ? ' active' : ''),
        text: label,
        onclick: () => {
          cue('ui');
          mapFilter = id;
          renderModalContent();
        },
      }),
    ),
  );
  wrap.append(canvas, hint, filters);

  const destGrid = el('div', { class: 'grid-cards' });
  const addDest = (id, name, kind, x, y, sub, isGoal = false) => {
    const dist = Math.round(Math.hypot(x - st.ship.x, y - st.ship.y));
    const warpCheck = engine.canWarpTo(kind, id);
    const actions = el(
      'div',
      { class: 'dest-actions' },
      el('button', {
        type: 'button',
        class: 'btn-teal',
        disabled: !!st.landed,
        text: st.docked ? 'Undock & Fly' : 'Autopilot',
        onclick: () => {
          if (st.docked) engine.undock();
          engine.setAutopilot(x, y, id, kind);
          closeModal(true);
          showNotice(`Autopilot engaged toward ${name}.`);
        },
      }),
    );
    if (st.upgrades.warp > 0 && !st.landed) {
      actions.append(
        el('button', {
          type: 'button',
          class: warpCheck.ok ? 'btn-accent' : 'btn-muted',
          'data-warp': `${kind}:${id}`,
          disabled: !warpCheck.ok,
          title: warpCheck.reason || `Instant Subspace Warp (-${warpCheck.cost} fuel)`,
          text: warpCheck.ok ? `Warp (-${warpCheck.cost}f)` : 'Warp Locked',
          onclick: () => {
            if (engine.warpTo(kind, id)) {
              if (kind !== 'station') closeModal(true);
            }
          },
        }),
      );
    }

    destGrid.append(
      el(
        'div',
        { class: 'card' + (isGoal ? ' featured' : '') },
        el(
          'div',
          { class: 'card-head' },
          el('span', { class: 'card-title', text: (isGoal ? '★ ' : '') + name }),
          el('span', { class: 'tag', text: `${dist.toLocaleString()}m` }),
        ),
        el('p', { class: 'card-desc', text: sub }),
        actions,
      ),
    );
  };

  if (mapFilter === 'all' || mapFilter === 'bases') {
    for (const s of ALL_STATIONS) {
      const visited = st.discoveredStations.includes(s.id);
      addDest(
        s.id,
        s.name,
        'station',
        s.x,
        s.y,
        `Ring ${s.ring} · ${s.tag}${visited ? ' · Charted' : ' · Unvisited'}`,
        guide.targetKind === 'station' && guide.targetId === s.id,
      );
    }
  }
  if (mapFilter !== 'bases') {
    for (const b of ALL_BODIES) {
      if (mapFilter === 'inner' && b.zone > 2) continue;
      if (mapFilter === 'mid' && (b.zone < 3 || b.zone > 4)) continue;
      if (mapFilter === 'outer' && b.zone < 5) continue;
      const known = st.discovered.includes(b.id) || b.hiddenScanner <= st.upgrades.scanner;
      if (!known) continue;
      const oreList = b.minerals.slice(0, 3).map(([m]) => MINERAL_DATA[m].short).join('/');
      const flags = [
        `Ring ${b.zone} ${b.kind}`,
        oreList,
        b.hasVault ? (st.openedVaults.includes(b.id) ? 'Vault Open' : 'Sealed Vault') : null,
        b.artifactId && !st.artifacts.includes(b.artifactId) ? 'Relic' : null,
        b.hazard !== 'none' ? `${b.hazard.toUpperCase()} S${b.hazardShield}` : null,
      ].filter(Boolean).join(' · ');
      addDest(
        b.id,
        st.discovered.includes(b.id) ? b.name : `Signal (${b.kind})`,
        'body',
        b.x,
        b.y,
        flags,
        guide.targetKind === 'body' && guide.targetId === b.id,
      );
    }
  }

  wrap.append(destGrid);
  dialogBody.append(wrap);

  // Draw live 6-ring tactical Star Map canvas
  const mctx = canvas.getContext('2d');
  const cw = canvas.width;
  const ch = canvas.height;
  const scale = (Math.min(cw, ch) * 0.45) / 8900;
  const cx = cw / 2;
  const cy = ch / 2 + 12;
  const toMap = (x, y) => [cx + x * scale, cy + y * scale];

  mctx.fillStyle = '#070b18';
  mctx.fillRect(0, 0, cw, ch);

  mctx.strokeStyle = 'rgba(130, 178, 224, 0.2)';
  mctx.lineWidth = 1;
  for (const r of [900, 2050, 3350, 4850, 6700, 8800]) {
    mctx.beginPath();
    mctx.arc(cx, cy, r * scale, 0, Math.PI * 2);
    mctx.stroke();
  }

  const [sx, sy] = toMap(st.ship.x, st.ship.y);
  const estRange = st.fuel * (38 + (st.upgrades.thrusters - 1) * 14);
  mctx.strokeStyle = 'rgba(94, 242, 218, 0.45)';
  mctx.setLineDash([5, 5]);
  mctx.beginPath();
  mctx.arc(sx, sy, Math.min(8800, estRange) * scale, 0, Math.PI * 2);
  mctx.stroke();
  mctx.setLineDash([]);

  const mapTargets = [];
  for (const b of ALL_BODIES) {
    if (!st.discovered.includes(b.id) && b.hiddenScanner > st.upgrades.scanner) continue;
    const [bx, by] = toMap(b.x, b.y);
    mapTargets.push({ x: bx, y: by, wx: b.x, wy: b.y, id: b.id, kind: 'body', name: b.name });
    mctx.fillStyle = b.accent;
    mctx.beginPath();
    mctx.arc(bx, by, b.kind === 'meteorite' ? 4.8 : 3.5, 0, Math.PI * 2);
    mctx.fill();
    if (b.artifactId && !st.artifacts.includes(b.artifactId)) {
      mctx.strokeStyle = '#ffe878';
      mctx.lineWidth = 1.4;
      mctx.beginPath();
      mctx.arc(bx, by, 7, 0, Math.PI * 2);
      mctx.stroke();
    }
    if (guide.targetKind === 'body' && guide.targetId === b.id) {
      mctx.strokeStyle = '#6effe8';
      mctx.lineWidth = 2;
      mctx.beginPath();
      mctx.arc(bx, by, 10, 0, Math.PI * 2);
      mctx.stroke();
    }
  }
  for (const s of ALL_STATIONS) {
    const [bx, by] = toMap(s.x, s.y);
    mapTargets.push({ x: bx, y: by, wx: s.x, wy: s.y, id: s.id, kind: 'station', name: s.name });
    mctx.fillStyle = '#ffd26b';
    mctx.fillRect(bx - 4.5, by - 4.5, 9, 9);
    mctx.font = '700 10.5px system-ui, sans-serif';
    mctx.textAlign = 'center';
    const labelY = s.id === 'solis' ? by + 18 : by - 10;
    const tw = mctx.measureText(s.name).width;
    mctx.fillStyle = 'rgba(7, 11, 24, 0.82)';
    mctx.fillRect(bx - tw / 2 - 4, labelY - 10, tw + 8, 13);
    mctx.fillStyle = '#fff5df';
    mctx.fillText(s.name, bx, labelY);
  }
  // Draw Wormhole Gates (awakened or nearby!) and Active Golden Comet on Star Map!
  for (const gate of ALL_WORMHOLES) {
    const awake = st.wormholes.includes(gate.id);
    if (!awake && Math.hypot(gate.x - st.ship.x, gate.y - st.ship.y) > 1500 && st.upgrades.scanner < 2) continue;
    const [gx, gy] = toMap(gate.x, gate.y);
    mapTargets.push({ x: gx, y: gy, wx: gate.x, wy: gate.y, id: gate.id, kind: 'point', name: gate.name });
    mctx.save();
    mctx.translate(gx, gy);
    mctx.rotate(Math.PI / 4);
    mctx.strokeStyle = awake ? '#6effea' : '#ffd26b';
    mctx.lineWidth = 2;
    mctx.strokeRect(-4.5, -4.5, 9, 9);
    mctx.restore();
  }
  if (engine.space.comet) {
    const [cxp, cyp] = toMap(engine.space.comet.x, engine.space.comet.y);
    mctx.fillStyle = '#ffe866';
    mctx.beginPath();
    mctx.arc(cxp, cyp, 5.2, 0, Math.PI * 2);
    mctx.fill();
  }

  mctx.fillStyle = '#5ef2da';
  mctx.beginPath();
  mctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
  mctx.fill();
  mctx.strokeStyle = '#ffffff';
  mctx.lineWidth = 1.5;
  mctx.stroke();

  mctx.font = '600 11px system-ui, sans-serif';
  mctx.textAlign = 'left';
  mctx.fillStyle = '#a6b4cf';
  mctx.fillText('■ 5 Bases   ● 34 Worlds   ◇ Wormholes   ◎ Relic Vault   ○ You   --- Fuel Reach', 14, 20);

  canvas.addEventListener('click', (ev) => {
    if (st.landed) return;
    const rect = canvas.getBoundingClientRect();
    const px = ((ev.clientX - rect.left) / rect.width) * cw;
    const py = ((ev.clientY - rect.top) / rect.height) * ch;
    let best = null;
    let bestD = 26;
    for (const t of mapTargets) {
      const d = Math.hypot(t.x - px, t.y - py);
      if (d < bestD) {
        bestD = d;
        best = t;
      }
    }
    if (best) {
      if (st.docked) engine.undock();
      engine.setAutopilot(best.wx, best.wy, best.id, best.kind);
      closeModal(true);
      showNotice(`Autopilot set for ${best.name}.`);
    }
  });
}

function renderCodexModal() {
  const st = engine.state;
  const rank = engine.rankInfo();
  dialogEyebrow.textContent = 'EXPEDITION CODEX & PROGRESSION';
  dialogTitle.textContent = `${rank.current.title} · Secret Relics (${st.artifacts.length}/12)`;

  const tabs = el(
    'div',
    { class: 'tab-bar' },
    ...[
      ['quests', `Quests & Rank (${st.questIndex}/${QUEST_CHAIN.length})`],
      ['secrets', `Secrets & Perks (${st.secrets.length}/${ALL_SECRETS.length})`],
      ['relics', `Relics (${st.artifacts.length}/12)`],
      ['tips', 'Tips & Ore Guide'],
    ].map(([id, label]) =>
      el('button', {
        type: 'button',
        class: 'tab-btn' + (codexTab === id ? ' active' : ''),
        'data-codex-tab': id,
        text: label,
        onclick: () => {
          cue('ui');
          codexTab = id;
          renderModalContent();
        },
      }),
    ),
  );
  dialogBody.append(tabs);

  if (codexTab === 'quests') {
    const rankBox = el(
      'div',
      { class: 'station-banner' },
      el(
        'div',
        { style: 'flex:1' },
        el('strong', { text: `Rank ${rank.current.level}/10 — ${rank.current.title}` }),
        el('div', {
          class: 'card-desc',
          text: rank.next
            ? `Next rank: ${rank.next.title} at ${rank.next.earned.toLocaleString()} cr lifetime earned (${st.lifetimeEarned.toLocaleString()} cr · ${rank.pct}%)`
            : 'Maximum Sovereign Rank achieved!',
        }),
        el('div', { class: 'guide-rank-bar', style: 'margin-top:6px;height:6px;' }, el('div', { class: 'guide-rank-fill', style: `width:${rank.pct}%` })),
      ),
      el('button', {
        type: 'button',
        class: 'btn-muted',
        text: st.tutorialDone ? 'Replay Tutorial' : 'Skip Tutorial',
        onclick: () => {
          cue('ui');
          if (st.tutorialDone) engine.restartTutorial();
          else engine.skipTutorial();
          renderModalContent();
          renderGuideHUD(true);
        },
      }),
    );
    dialogBody.append(rankBox);

    dialogBody.append(
      el(
        'div',
        { class: 'station-banner' },
        el('div', {
          text: `Lifetime Earned: ${st.lifetimeEarned.toLocaleString()} cr · Best Haul: ${st.bestHaul.toLocaleString()} cr · Mined: ${st.mineralsMined.toLocaleString()} ores · Deepest: ${st.deepestDepth * 4}m · Vaults: ${st.vaultsOpened} · Worlds: ${st.discovered.length}/${ALL_BODIES.length}`,
        }),
      ),
    );

    dialogBody.append(el('h3', { class: 'section-heading', text: 'Frontier Campaign Quests (14 Chapters)' }));
    for (let i = 0; i < QUEST_CHAIN.length; i++) {
      const q = QUEST_CHAIN[i];
      const done = i < st.questIndex;
      const active = st.tutorialDone && i === st.questIndex;
      dialogBody.append(
        el(
          'div',
          { class: 'quest-item' + (done ? ' done' : active ? ' active' : '') },
          el(
            'div',
            {},
            el('div', { class: 'card-title', text: `${done ? '✓ ' : active ? '▶ ' : ''}${i + 1}. ${q.title}` }),
            el('p', { class: 'card-desc', text: q.detail }),
            active ? el('p', { class: 'guide-tip', style: 'margin-top:4px', text: `Tip: ${q.tip}` }) : null,
          ),
          el('span', { class: done ? 'tag' : 'tag gold', text: done ? 'Done' : `+${q.reward.toLocaleString()} cr` }),
        ),
      );
    }
  } else if (codexTab === 'secrets') {
    const m = engine.mastery();
    dialogBody.append(
      el(
        'div',
        { class: 'station-banner' },
        el(
          'div',
          {},
          el('strong', { text: `Permanent Mastery Perks — +${Math.round((m.drillSpeedMult - 1) * 100)}% Drill & Sale (Relics) · +${Math.round(m.secretOreChance * 100)}% Bonus Ore & Speed (Secrets)` }),
          el('div', {
            class: 'card-desc',
            text: `Comets Caught: ${st.cometsCaught} · Salvage Pods: ${st.podsOpened} · Best Vein Fever: ×${st.bestFever} · Slipstream Gates: ${st.wormholes.length}/${ALL_WORMHOLES.length}`,
          }),
        ),
      ),
      el(
        'div',
        { class: 'perk-strip' },
        el('div', { class: 'perk-badge' + (m.resonanceMagnet ? ' active' : '') },
          el('strong', { text: `${m.resonanceMagnet ? '✓ ' : '🔒 '}3 Secrets: Resonance Magnet` }),
          el('div', { class: 'card-desc', text: '+1.2m extra ore pickup range & unmasks The Phantom Geode!' }),
        ),
        el('div', { class: 'perk-badge' + (m.hyperFever ? ' active' : '') },
          el('strong', { text: `${m.hyperFever ? '✓ ' : '🔒 '}6 Secrets: Hyper-Fever Core` }),
          el('div', { class: 'card-desc', text: 'Vein Fever lasts 5.5s with boosted extra crystal drops!' }),
        ),
        el('div', { class: 'perk-badge' + (m.crownAura ? ' active' : '') },
          el('strong', { text: `${m.crownAura ? '✓ ' : '🔒 '}10 Secrets: Starbore Crown` }),
          el('div', { class: 'card-desc', text: '+25% bonus payouts on Comets, Salvage Pods & Black-Boxes!' }),
        ),
      ),
      el('h3', { class: 'section-heading', text: `Secret Cosmic Discoveries (${st.secrets.length}/${ALL_SECRETS.length})` }),
    );
    const grid = el('div', { class: 'grid-cards' });
    for (const sec of ALL_SECRETS) {
      const found = st.secrets.includes(sec.id);
      grid.append(
        el(
          'div',
          { class: 'card' + (found ? ' featured' : '') },
          el(
            'div',
            { class: 'card-head' },
            el('span', { class: 'card-title', text: found ? `★ ${sec.name}` : 'Mystery Discovery' }),
            el('span', { class: found ? 'tag gold' : 'tag', text: found ? 'Unlocked' : `Ring ${sec.ring}+` }),
          ),
          el('p', {
            class: 'card-desc',
            text: found ? `${sec.desc} (+${sec.reward.toLocaleString()} cr)` : `Hint: ${sec.hint}`,
          }),
        ),
      );
    }
    dialogBody.append(grid);
  } else if (codexTab === 'relics') {
    dialogBody.append(el('h3', { class: 'section-heading', text: 'Precursor Relics (12 Hidden inside Sealed Vaults)' }));
    const grid = el('div', { class: 'grid-cards' });
    const orderedArtifacts = [...ALL_ARTIFACTS].sort(
      (a, b) => (BODY_DATA[a.bodyId]?.zone || 0) - (BODY_DATA[b.bodyId]?.zone || 0),
    );
    for (const art of orderedArtifacts) {
      const found = st.artifacts.includes(art.id);
      const body = BODY_DATA[art.bodyId];
      grid.append(
        el(
          'div',
          { class: 'card' + (found ? ' featured' : '') },
          el(
            'div',
            { class: 'card-head' },
            el('span', { class: 'card-title', text: found ? art.name : 'Uncharted Relic' }),
            el('span', { class: found ? 'tag gold' : 'tag', text: found ? 'Recovered' : `Ring ${body.zone}` }),
          ),
          el('p', {
            class: 'card-desc',
            text: found
              ? `${art.desc} (Found on ${body.name} · +${art.value.toLocaleString()} cr grant)`
              : `Sealed deep inside ${st.discovered.includes(body.id) ? body.name : 'a Ring ' + body.zone + ' world'}. Bring Deep Sonar [Q] & Seismic Charges [F].`,
          }),
        ),
      );
    }
    dialogBody.append(grid);
  } else {
    dialogBody.append(el('h3', { class: 'section-heading', text: 'Prospector Strategy Tips' }));
    const list = el('ul', { class: 'help-list', style: 'margin-bottom:14px;' });
    for (const tip of PROSPECTOR_TIPS) list.append(el('li', { text: tip }));
    dialogBody.append(list);

    dialogBody.append(el('h3', { class: 'section-heading', text: 'Mineral Value & Drill Requirements' }));
    const table = el('table', { class: 'market-table' });
    table.append(
      el('thead', {}, el('tr', {}, el('th', { text: 'Mineral' }), el('th', { text: 'Ring' }), el('th', { text: 'Min Drill' }), el('th', { class: 'num', text: 'Base Price' }))),
    );
    const tbody = el('tbody');
    for (const id of MINERALS) {
      const m = MINERAL_DATA[id];
      tbody.append(
        el(
          'tr',
          {},
          el('td', {}, el('span', { class: 'ore-dot', style: `background:${m.color}` }), el('strong', { text: m.name })),
          el('td', { text: `Ring ${m.zone}` }),
          el('td', { text: `Lv ${m.minDrill}` }),
          el('td', { class: 'num', text: `${m.price.toLocaleString()} cr` }),
        ),
      );
    }
    table.append(tbody);
    dialogBody.append(table);
  }
}

function renderHelpModal() {
  dialogEyebrow.textContent = 'PROSPECTOR FIELD GUIDE';
  dialogTitle.textContent = 'How to Play Starbore';
  dialogBody.append(
    el(
      'div',
      { class: 'station-banner', style: 'margin-bottom: 12px;' },
      el(
        'div',
        {},
        el('strong', { text: 'Interactive Tutorial Introduction Mode' }),
        el('div', {
          class: 'card-desc',
          text: 'Walk through the 3-card Loop, Mechanics & Goals briefing and hands-on guided flight, mining, sonar & market training (existing saves are protected in Sandbox mode!).',
        }),
      ),
      el('button', {
        type: 'button',
        class: 'btn-teal',
        'data-action': 'launch-tutorial-mode',
        text: 'Play Tutorial Intro',
        onclick: () => startTutorialMode(),
      }),
    ),
    el(
      'ul',
      { class: 'help-list' },
      el('li', { text: 'Follow the Getting Started Guide: Your Flight Guide in the top-left walks you through flying, landing, digging, hauling back to your rocket, selling, and installing your first upgrade, then unlocks 14 Frontier Quests!' }),
      el('li', { text: 'Fly your 3D Rocket in Space: Use WASD / Arrow keys, touch pad, or click/tap any asteroid or station (or Star Map [M]) to autopilot. Hold Shift for Boost. Solar Fuel Scoop recharges fuel while coasting!' }),
      el('li', { text: 'Dig & Haul Back to Your Rocket: Land with E, walk with A/D, boost with Space/W, and drill into rock with S/Down or clicking nearby blocks. Return to the glowing Rocket Hatch to unload your Suit Pack, then press E to Board & Launch!' }),
      el('li', { text: 'Sell at 5 Orbital Markets: Outpost Solis (Inner), Foundry Vesta (+18% Metals), Aether Exchange (+22% Gems), Bastion Kronos (+28% Metals), and Voidwatch Spire (+35% Exotics). Onboard Ore Refinery boosts ALL prices up to +70%!' }),
      el('li', { text: 'Unlock Secret Vaults & Outer Meteorites: Upgrade Drill up to Lv 10 for Starsteel/Quantum/Diamondite crusts, Deep Sonar [Q] to scan hidden motherlodes & rogue meteorites, Seismic Breacher [F] to crack Precursor Vaults, Hazard Shielding for molten/cryo/radiation pockets, and Subspace Warp Drive for instant jumps!' }),
    ),
  );
}

function renderSettingsModal() {
  dialogEyebrow.textContent = 'AUDIO, 3D GRAPHICS & PREFERENCES';
  dialogTitle.textContent = 'Settings';

  const musicRange = el('input', {
    type: 'range',
    min: 0,
    max: 100,
    value: mix.music,
    'data-volume': 'music',
    'aria-label': 'Music volume',
    oninput: (e) => {
      unlock();
      preference('music', Number(e.target.value));
      musicVal.textContent = `${mix.music}%`;
    },
  });
  const musicVal = el('strong', { text: `${mix.music}%` });

  const fxRange = el('input', {
    type: 'range',
    min: 0,
    max: 100,
    value: mix.effects,
    'data-volume': 'effects',
    'aria-label': 'Sound effects volume',
    oninput: (e) => {
      unlock();
      preference('effects', Number(e.target.value));
      fxVal.textContent = `${mix.effects}%`;
      cue('pickup', 2);
    },
  });
  const fxVal = el('strong', { text: `${mix.effects}%` });

  dialogBody.append(
    el(
      'div',
      { class: 'setting-row' },
      el('span', { text: 'Master Sound' }),
      el('button', {
        type: 'button',
        class: 'btn-muted',
        'data-action': 'toggle-mute',
        text: mix.muted ? 'Muted (Click to Unmute)' : 'Sound On (Click to Mute)',
        onclick: () => {
          unlock();
          preference('muted', !mix.muted);
          syncMuteButton();
          renderModalContent();
        },
      }),
    ),
    el('div', { class: 'setting-row' }, el('span', { text: 'Music Volume' }), el('div', { style: 'display:flex;align-items:center;gap:8px' }, musicRange, musicVal)),
    el('div', { class: 'setting-row' }, el('span', { text: 'Effects Volume' }), el('div', { style: 'display:flex;align-items:center;gap:8px' }, fxRange, fxVal)),
    el(
      'div',
      { class: 'setting-row' },
      el('span', { text: '3D Graphics Quality' }),
      el(
        'div',
        { class: 'gfx-group', role: 'group', 'aria-label': '3D Graphics Quality' },
        ...['auto', 'high', 'ultra'].map((q) =>
          el('button', {
            type: 'button',
            class: 'gfx-btn' + (gfx.quality === q ? ' chosen' : ''),
            'data-action': 'graphics-' + q,
            text: q[0].toUpperCase() + q.slice(1),
            onclick: () => {
              cue('ui');
              setGraphicsQuality(q);
              renderer3d?.applyQuality();
              renderModalContent();
            },
          }),
        ),
      ),
    ),
  );

  if (document.documentElement.requestFullscreen) {
    dialogBody.append(
      el(
        'div',
        { class: 'setting-row' },
        el('span', { text: 'Fullscreen Display' }),
        el('button', {
          type: 'button',
          class: 'btn-muted',
          'data-action': 'fullscreen',
          text: document.fullscreenElement ? 'Exit Fullscreen' : 'Enter Fullscreen',
          onclick: async () => {
            try {
              if (document.fullscreenElement) await document.exitFullscreen();
              else await document.documentElement.requestFullscreen();
            } catch {}
            renderModalContent();
          },
        }),
      ),
    );
  }

  if (account.settings) {
    dialogBody.append(
      el(
        'div',
        { class: 'setting-row' },
        el('span', { text: 'Usage Analytics Privacy' }),
        el('button', {
          type: 'button',
          class: 'btn-muted',
          'data-action': 'privacy',
          text: 'Privacy Settings',
          onclick: () => {
            closeModal(false);
            account.privacy();
          },
        }),
      ),
    );
  }
}

function renderPauseModal() {
  dialogEyebrow.textContent = tutorialSandboxSnapshot ? 'TUTORIAL SANDBOX PAUSED' : 'EXPEDITION PAUSED';
  dialogTitle.textContent = 'Paused';
  dialogBody.append(
    el('p', {
      class: 'card-desc',
      text: tutorialSandboxSnapshot
        ? 'You are currently in Tutorial Sandbox Mode. Your real saved expedition is safely preserved and can be restored anytime.'
        : 'Your 3D rocket, 14 upgrade tracks, quests, relics, cargo, and excavated tunnels are saved automatically.',
    }),
    el(
      'div',
      { class: 'pause-actions' },
      el('button', {
        type: 'button',
        class: 'btn-teal',
        'data-action': 'resume',
        text: tutorialSandboxSnapshot ? 'Resume Tutorial' : 'Resume Expedition',
        onclick: () => {
          cue('ui');
          closeModal(true);
        },
      }),
      tutorialSandboxSnapshot
        ? el('button', {
            type: 'button',
            class: 'btn-accent',
            'data-action': 'exit-sandbox',
            text: 'Exit Tutorial → Restore Saved Expedition',
            onclick: () => {
              cue('ui');
              exitTutorialSandbox({ toHome: false });
            },
          })
        : el('button', {
            type: 'button',
            class: 'btn-muted',
            'data-action': 'launch-tutorial-mode',
            text: 'Tutorial Intro Mode',
            onclick: () => {
              startTutorialMode();
            },
          }),
      el('button', {
        type: 'button',
        class: 'btn-muted',
        'data-action': 'open-settings',
        text: 'Audio & Settings',
        onclick: () => {
          cue('ui');
          openModal('settings', { fromPause: true });
        },
      }),
      el('button', {
        type: 'button',
        class: 'btn-muted',
        'data-action': 'open-help',
        text: 'Field Guide',
        onclick: () => {
          cue('ui');
          openModal('help', { fromPause: true });
        },
      }),
      el('button', {
        type: 'button',
        class: 'btn-muted',
        'data-action': 'home',
        text: 'Title Screen',
        onclick: () => {
          cue('ui');
          if (tutorialSandboxSnapshot) {
            exitTutorialSandbox({ toHome: true });
            return;
          }
          account.checkpoint();
          account.save(true);
          closeModal(false);
          setScreen('home');
        },
      }),
    ),
  );
}

function renderGraduationModal() {
  dialogEyebrow.textContent = 'PROSPECTOR ACADEMY COMPLETE';
  dialogTitle.textContent = 'Licensed Frontier Prospector!';
  dialogBody.append(
    el('p', {
      class: 'card-desc',
      style: 'font-size: 13.5px; margin-bottom: 12px;',
      text: 'You mastered the complete Starbore loop: Space Navigation → Asteroid Landing → 3D Subterranean Drilling → Jetpack Hatch Hauling → Market Trading → Shipyard Upgrading!',
    }),
    el(
      'div',
      { class: 'grid-cards', style: 'margin-bottom: 14px;' },
      el(
        'div',
        { class: 'card featured' },
        el('div', { class: 'card-head' }, el('span', { class: 'card-title', text: '14 Frontier Campaign Quests' }), el('span', { class: 'tag gold', text: 'Unlocked' })),
        el('p', { class: 'card-desc', text: 'Follow your top-left Mission Guide from Ring 1 out to Foundry Vesta, Aether Exchange, Bastion Kronos & Voidwatch Spire!' }),
      ),
      el(
        'div',
        { class: 'card' },
        el('div', { class: 'card-head' }, el('span', { class: 'card-title', text: 'Star Map [M] & Fuel Reach' }), el('span', { class: 'tag', text: '34 Worlds' })),
        el('p', { class: 'card-desc', text: 'Press [M] anytime to view your expanding green Fuel Reach ring, engage one-click Autopilot, or trigger Subspace Warps.' }),
      ),
      el(
        'div',
        { class: 'card' },
        el('div', { class: 'card-head' }, el('span', { class: 'card-title', text: '12 Relics & 10 Belt Secrets' }), el('span', { class: 'tag', text: 'Codex [C]' })),
        el('p', { class: 'card-desc', text: 'Buy Deep Sonar [Q] & Seismic Breachers [F] to blast Precursor Vaults, discover Living Geodes, and link zero-fuel Wormhole Gates!' }),
      ),
    ),
    el(
      'div',
      { class: 'station-actions', style: 'justify-content: flex-end;' },
      tutorialSandboxSnapshot
        ? el('button', {
            type: 'button',
            class: 'btn-teal',
            'data-action': 'graduate-restore',
            text: 'Return to My Saved Expedition →',
            onclick: () => {
              cue('launch');
              exitTutorialSandbox({ toHome: false });
            },
          })
        : el('button', {
            type: 'button',
            class: 'btn-teal',
            'data-action': 'graduate-continue',
            text: 'Begin Frontier Campaign (Quest 1/14) →',
            onclick: () => {
              cue('launch');
              closeModal(false);
              if (engine.state.docked) engine.undock();
              stage.focus();
            },
          }),
    ),
  );
}

// ---------- HUD Sync ----------

function syncUI(force = false) {
  const st = engine.state;
  const maxF = fuelCapacity(st.upgrades.fuel);
  const cargoUsed = engine.cargoUsed();
  const cargoMax = engine.cargoMax();
  const packUsed = engine.packUsed();
  const packMax = engine.packMax();

  const key = [
    screen,
    engine.mode,
    st.docked,
    st.credits,
    Math.round(st.fuel),
    maxF,
    cargoUsed,
    cargoMax,
    packUsed,
    packMax,
    Math.round(engine.dig.jetFuel),
    engine.space.nearbyBody?.id || '',
    engine.space.nearbyStation?.id || '',
    engine.space.nearbyWormhole?.id || '',
    st.wormholes.length,
    engine.dig.nearRocket,
    engine.dig.fever,
    Math.ceil(engine.dig.overdriveTimer),
    engine.space.comet ? 1 : 0,
    engine.space.marketSurge ? `${engine.space.marketSurge.mineral}:${Math.ceil(engine.space.marketSurge.remaining)}` : '',
    st.landed?.charges || 0,
    st.upgrades.scanner,
    st.upgrades.breacher,
    st.upgrades.scoop,
    engine.hasTrainingSonar(),
    st.landed ? Math.max(0, Math.round((st.landed.py - SURFACE_ROW) * 4)) : 0,
  ].join('|');

  renderGuideHUD(force);

  if (!force && key === lastHudKey) return;
  lastHudKey = key;

  hudCredits.textContent = st.credits.toLocaleString();
  hudCargoText.textContent = `${cargoUsed}/${cargoMax}`;
  hudCargoBar.style.width = `${Math.min(100, (cargoUsed / Math.max(1, cargoMax)) * 100)}%`;

  // Live Cosmic Event / Vein Fever / Overdrive Buff Pill!
  if (screen !== 'play') {
    buffPill.hidden = true;
  } else if (engine.mode === 'dig' && engine.dig.overdriveTimer > 0) {
    buffPill.hidden = false;
    buffPill.className = 'buff-pill overdrive';
    buffPill.textContent = `⚡ OVERDRIVE · 2× DRILL · ${Math.ceil(engine.dig.overdriveTimer)}s`;
  } else if (engine.mode === 'dig' && engine.dig.fever >= 2) {
    buffPill.hidden = false;
    buffPill.className = 'buff-pill fever';
    buffPill.textContent = `🔥 VEIN FEVER ×${engine.dig.fever} · BONUS ORE!`;
  } else if (engine.mode === 'space' && engine.space.comet) {
    buffPill.hidden = false;
    buffPill.className = 'buff-pill';
    buffPill.textContent = `☄ GOLDEN COMET · ${Math.ceil(engine.space.comet.life)}s`;
  } else if (engine.space.marketSurge) {
    buffPill.hidden = false;
    buffPill.className = 'buff-pill';
    buffPill.textContent = `⚡ SURGE: ${MINERAL_DATA[engine.space.marketSurge.mineral].short} +80% (${Math.ceil(engine.space.marketSurge.remaining)}s)`;
  } else {
    buffPill.hidden = true;
  }

  // Contract now lives cleanly inside the unified Mission Guide card footer!
  contractBanner.hidden = true;

  if (engine.mode === 'dig' && st.landed) {
    const depthM = Math.max(0, Math.round((st.landed.py - SURFACE_ROW) * 4));
    const body = BODY_DATA[st.landed.bodyId];
    const jetMax = 100 + (st.upgrades.jetpack - 1) * 44;
    hudFuelLabel.textContent = 'JET';
    hudFuelText.textContent = `${Math.round((engine.dig.jetFuel / jetMax) * 100)}%`;
    hudFuelBar.style.width = `${Math.min(100, (engine.dig.jetFuel / jetMax) * 100)}%`;
    hudPackWrap.hidden = false;
    hudPackText.textContent = `${packUsed}/${packMax}`;
    hudPackBar.style.width = `${Math.min(100, (packUsed / Math.max(1, packMax)) * 100)}%`;
    hudLoc.textContent = `${body?.name || 'Asteroid'} · ${depthM}m`;

    if (engine.dig.nearRocket) {
      primaryAction.hidden = false;
      primaryAction.textContent = 'Board & Launch [E]';
      primaryAction.dataset.ctx = 'launch';
      secondaryAction.hidden = true;
    } else {
      primaryAction.hidden = true;
      secondaryAction.hidden = false;
      secondaryAction.textContent = 'Tether to Rocket';
      secondaryAction.dataset.ctx = 'recall';
    }

    breachBtn.hidden = false;
    breachBtn.disabled = st.upgrades.breacher < 1 || st.landed.charges <= 0;
    breachBtn.textContent =
      st.upgrades.breacher < 1
        ? 'Breach (Locked)'
        : `Breach [F] (${st.landed.charges}/${maxCharges(st.upgrades.breacher)})`;
    boostBtn.textContent = 'Jetpack';
    towBtn.hidden = true;
  } else {
    hudFuelLabel.textContent = st.upgrades.scoop > 0 ? 'FUEL+' : 'FUEL';
    hudFuelText.textContent = `${Math.round(st.fuel)}/${maxF}`;
    hudFuelBar.style.width = `${Math.min(100, (st.fuel / Math.max(1, maxF)) * 100)}%`;
    hudPackWrap.hidden = true;

    if (st.docked) {
      const station = STATION_DATA[st.station] || STATION_DATA.solis;
      hudLoc.textContent = station.name;
      primaryAction.hidden = false;
      primaryAction.textContent = `Open ${station.name} [E]`;
      primaryAction.dataset.ctx = 'open-station';
      secondaryAction.hidden = false;
      secondaryAction.textContent = 'Undock & Launch';
      secondaryAction.dataset.ctx = 'undock';
    } else {
      const r = Math.hypot(st.ship.x, st.ship.y);
      hudLoc.textContent =
        r < 900 ? 'Inner Belt' :
        r < 2050 ? 'Mid Belt' :
        r < 3350 ? 'Deep Belt' :
        r < 4850 ? 'Meteorite Drift' :
        r < 6700 ? 'Mythic Frontier' :
        'Abyssal Rim';

      if (engine.space.nearbyStation) {
        primaryAction.hidden = false;
        primaryAction.textContent = `Dock at ${engine.space.nearbyStation.name} [E]`;
        primaryAction.dataset.ctx = 'dock';
        secondaryAction.hidden = true;
      } else if (engine.space.nearbyWormhole) {
        const g = engine.space.nearbyWormhole;
        const awake = st.wormholes.includes(g.id);
        primaryAction.hidden = false;
        primaryAction.textContent = awake ? `Slipstream Jump (0 Fuel) [E]` : `Awaken ${g.name} [E]`;
        primaryAction.dataset.ctx = 'wormhole';
        secondaryAction.hidden = true;
      } else if (engine.space.nearbyBody) {
        primaryAction.hidden = false;
        primaryAction.textContent = `Land on ${engine.space.nearbyBody.name} [E]`;
        primaryAction.dataset.ctx = 'land';
        secondaryAction.hidden = false;
        secondaryAction.textContent = 'New Drill Site';
        secondaryAction.dataset.ctx = 'land-fresh';
      } else {
        primaryAction.hidden = true;
        secondaryAction.hidden = true;
      }
    }

    breachBtn.hidden = true;
    boostBtn.textContent = 'Boost';
    towBtn.hidden = st.docked || st.fuel > 12 || scoopRate(st.upgrades.scoop) > 0;
  }

  const trainingSonar = engine.hasTrainingSonar();
  scanBtn.disabled = st.upgrades.scanner < 1 && !trainingSonar;
  scanBtn.textContent =
    st.upgrades.scanner >= 1
      ? 'Sonar [Q]'
      : trainingSonar
        ? 'Training Sonar [Q]'
        : 'Sonar (Locked)';
}

function triggerPrimaryContextAction() {
  const ctxAct = primaryAction.dataset.ctx;
  if (ctxAct === 'launch') engine.launchFromAsteroid();
  else if (ctxAct === 'dock') engine.dockAt();
  else if (ctxAct === 'wormhole') engine.interactWormhole();
  else if (ctxAct === 'land') engine.landOnBody();
  else if (ctxAct === 'open-station') {
    stationTab = engine.state.tutorialStep === 6 ? 'shipyard' : 'market';
    openModal('station');
  }
}

// ---------- Event Listeners ----------

playBtn.addEventListener('click', () => startExpedition({ fresh: true }));
resumeBtn.addEventListener('click', () => startExpedition({ fresh: false }));
tutorialBtn.addEventListener('click', () => startTutorialMode());
howBtn.addEventListener('click', () => {
  cue('ui');
  openModal('help', { trigger: howBtn });
});
mapBtn.addEventListener('click', () => {
  cue('ui');
  openModal('map', { trigger: mapBtn });
});
codexBtn.addEventListener('click', () => {
  cue('ui');
  openModal('codex', { trigger: codexBtn });
});
rankBtn.addEventListener('click', () => {
  unlock();
  cue('ui');
  account.feature('leaderboard');
  account.boards(rankBtn);
});
helpBtn.addEventListener('click', () => {
  cue('ui');
  openModal('help', { trigger: helpBtn });
});
muteBtn.addEventListener('click', () => {
  unlock();
  preference('muted', !mix.muted);
  syncMuteButton();
});
settingsBtn.addEventListener('click', () => {
  cue('ui');
  openModal('settings', { trigger: settingsBtn });
});
pauseBtn.addEventListener('click', () => {
  cue('ui');
  openModal('pause', { trigger: pauseBtn });
});
primaryAction.addEventListener('click', () => {
  unlock();
  triggerPrimaryContextAction();
  if (!modal) stage.focus();
});
secondaryAction.addEventListener('click', () => {
  unlock();
  const ctxAct = secondaryAction.dataset.ctx;
  if (ctxAct === 'recall') engine.recallToRocket();
  else if (ctxAct === 'undock') engine.undock();
  else if (ctxAct === 'land-fresh') engine.landOnBody(null, { freshSite: true });
  if (!modal) stage.focus();
});
scanBtn.addEventListener('click', () => {
  unlock();
  engine.triggerScan();
  if (!modal) stage.focus();
});
breachBtn.addEventListener('click', () => {
  unlock();
  engine.deployBreacher();
  if (!modal) stage.focus();
});
towBtn.addEventListener('click', () => {
  unlock();
  engine.emergencyTow();
});

const setBoostHeld = (held) => {
  boostBtn.classList.toggle('active', held);
  if (engine.mode === 'dig') engine.input.jet = held;
  else engine.input.boost = held;
};
boostBtn.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  unlock();
  setBoostHeld(true);
});
for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) {
  boostBtn.addEventListener(ev, () => setBoostHeld(false));
}

for (const btn of document.querySelectorAll('.pad-btn')) {
  const dir = btn.dataset.dir;
  const setDir = (on) => {
    btn.classList.toggle('active', on);
    if (dir === 'left') engine.input.left = on;
    if (dir === 'right') engine.input.right = on;
    if (dir === 'up') {
      engine.input.up = on;
      if (engine.mode === 'dig') engine.input.jet = on;
    }
    if (dir === 'down') engine.input.down = on;
  };
  btn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    unlock();
    setDir(true);
  });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) {
    btn.addEventListener(ev, () => setDir(false));
  }
}

function handleCanvasPointer(e, isStart) {
  if (!isActiveGameplay()) return;
  const rect = stage.getBoundingClientRect();
  const sx = e.clientX - rect.left;
  const sy = e.clientY - rect.top;

  if (engine.mode === 'space' && !engine.state.docked) {
    const w = renderer3d
      ? renderer3d.screenToWorld(sx, sy)
      : screenToWorld2D(sx, sy, engine, viewW, viewH);
    if (isStart) {
      for (const st of ALL_STATIONS) {
        if (Math.hypot(w.x - st.x, w.y - st.y) <= st.dockRadius) {
          if (engine.space.nearbyStation?.id === st.id) {
            engine.dockAt(st.id);
            return;
          }
          engine.setAutopilot(st.x, st.y, st.id, 'station');
          return;
        }
      }
      for (const body of ALL_BODIES) {
        if (Math.hypot(w.x - body.x, w.y - body.y) <= body.radius + 45) {
          if (engine.space.nearbyBody?.id === body.id) {
            engine.landOnBody(body.id);
            return;
          }
          engine.setAutopilot(body.x, body.y, body.id, 'body');
          return;
        }
      }
    }
    engine.setAutopilot(w.x, w.y);
  } else if (engine.mode === 'dig') {
    const t = renderer3d
      ? renderer3d.screenToTile(sx, sy)
      : screenToTile2D(sx, sy, engine, viewW, viewH);
    engine.dig.pointerTarget = t;
  }
}

stage.addEventListener('pointerdown', (e) => {
  unlock();
  pointerDown = true;
  handleCanvasPointer(e, true);
});
stage.addEventListener('pointermove', (e) => {
  if (pointerDown) handleCanvasPointer(e, false);
});
for (const ev of ['pointerup', 'pointercancel']) {
  window.addEventListener(ev, () => {
    pointerDown = false;
    engine.dig.pointerTarget = null;
  });
}

window.addEventListener('keydown', (e) => {
  if (sharedOverlayOpen) return;
  unlock();
  if (introOpen) {
    if (e.code === 'Escape') {
      e.preventDefault();
      cue('ui');
      closeIntroBriefing(true);
    } else if (e.code === 'ArrowRight' || e.code === 'Enter' || e.code === 'Space') {
      if (document.activeElement?.tagName === 'BUTTON' && (e.code === 'Enter' || e.code === 'Space')) return;
      e.preventDefault();
      if (introSlide < TUTORIAL_INTRO_SLIDES.length - 1) {
        cue('ui');
        introSlide++;
        renderIntroOverlay();
      } else {
        cue('launch');
        closeIntroBriefing(true);
      }
    } else if (e.code === 'ArrowLeft') {
      e.preventDefault();
      if (introSlide > 0) {
        cue('ui');
        introSlide--;
        renderIntroOverlay();
      }
    }
    return;
  }
  if (modal) return;
  if (screen !== 'play') return;

  const code = e.code;
  if (code === 'Escape') {
    e.preventDefault();
    openModal('pause', { trigger: pauseBtn });
    return;
  }
  if (code === 'KeyM') {
    e.preventDefault();
    openModal('map', { trigger: mapBtn });
    return;
  }
  if (code === 'KeyC') {
    e.preventDefault();
    openModal('codex', { trigger: codexBtn });
    return;
  }
  if (code === 'KeyE' || code === 'Enter') {
    if (!primaryAction.hidden) {
      e.preventDefault();
      triggerPrimaryContextAction();
    }
    return;
  }
  if (code === 'KeyQ') {
    e.preventDefault();
    engine.triggerScan();
    return;
  }
  if (code === 'KeyF') {
    e.preventDefault();
    engine.deployBreacher();
    return;
  }

  if (['ArrowLeft', 'KeyA'].includes(code)) { e.preventDefault(); engine.input.left = true; }
  if (['ArrowRight', 'KeyD'].includes(code)) { e.preventDefault(); engine.input.right = true; }
  if (['ArrowUp', 'KeyW'].includes(code)) { e.preventDefault(); engine.input.up = true; }
  if (['ArrowDown', 'KeyS'].includes(code)) { e.preventDefault(); engine.input.down = true; }
  if (code === 'Space') {
    e.preventDefault();
    if (engine.mode === 'dig') engine.input.jet = true;
    else if (engine.state.docked) engine.undock();
    else engine.input.boost = true;
  }
  if (code === 'ShiftLeft' || code === 'ShiftRight') {
    engine.input.boost = true;
  }
});

window.addEventListener('keyup', (e) => {
  const code = e.code;
  if (['ArrowLeft', 'KeyA'].includes(code)) engine.input.left = false;
  if (['ArrowRight', 'KeyD'].includes(code)) engine.input.right = false;
  if (['ArrowUp', 'KeyW'].includes(code)) engine.input.up = false;
  if (['ArrowDown', 'KeyS'].includes(code)) engine.input.down = false;
  if (code === 'Space') {
    engine.input.jet = false;
    engine.input.boost = false;
  }
  if (code === 'ShiftLeft' || code === 'ShiftRight') engine.input.boost = false;
});

function handleFocusChange(e) {
  if (e?.type === 'blur') windowFocused = false;
  else if (e?.type === 'focus') windowFocused = true;
  docActive = !document.hidden && windowFocused;
  if (!docActive) engine.clearInput();
  updateAudioState();
}

window.addEventListener('blur', handleFocusChange);
window.addEventListener('focus', handleFocusChange);
document.addEventListener('visibilitychange', handleFocusChange);
document.addEventListener('fullscreenchange', () => {
  resizeCanvas();
  if (modal === 'settings') renderModalContent();
});

function resizeCanvas() {
  viewW = Math.max(240, window.innerWidth);
  viewH = Math.max(240, window.innerHeight);
  dpr = Math.min(2, window.devicePixelRatio || 1);
  if (renderer3d) {
    renderer3d.resize(viewW, viewH);
  } else {
    stage.width = Math.round(viewW * dpr);
    stage.height = Math.round(viewH * dpr);
  }
  // Automatically collapse Mission Guide on compact screens & restore on desktop unless manually toggled
  const compact = viewW <= 1020 || viewH <= 460;
  const nextCollapsed = compact ? true : (guideUserPref ?? false);
  if (nextCollapsed !== guideCollapsed) {
    guideCollapsed = nextCollapsed;
    renderGuideHUD(true);
  }
}

window.addEventListener('resize', resizeCanvas);

function loop(now) {
  const dt = Math.min(0.05, Math.max(0, (now - lastFrame) / 1000));
  lastFrame = now;

  if (screen === 'play') {
    if (isActiveGameplay() && dt > 0) {
      // Sub-step physics at >= 120Hz for silky-smooth zero-jitter movement, jetpack & flight across all refresh rates
      const steps = Math.min(6, Math.max(1, Math.ceil(dt / (1 / 120))));
      const subDt = dt / steps;
      for (let i = 0; i < steps; i++) {
        engine.step(subDt);
      }
    }
    if (renderer3d) {
      renderer3d.render(engine, dt);
    } else if (ctx2d) {
      ctx2d.save();
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (engine.mode === 'dig') renderDig(ctx2d, viewW, viewH, engine);
      else renderSpace(ctx2d, viewW, viewH, engine);
      ctx2d.restore();
    }
    syncUI(false);
  }

  requestAnimationFrame(loop);
}

resizeCanvas();
syncMuteButton();
updateAudioState();
await account.init();
updateHomeSummary();
requestAnimationFrame(loop);
