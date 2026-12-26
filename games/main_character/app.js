// Main Character — Kawaii Edition Controller: Chibi Customizer, Aura Streaks, Era Quests,
// Blind-Box Gacha Capsules, Live Group-Chat DMs, Chibi Runway Judges & Platform SDKs

import {
  MODES,
  TURNS_PER_YEAR,
  garmentBit,
  emptyState,
  validState,
  normalizeState,
  mergeRecords,
  recordsFromState,
} from './progress.js';
import {
  AVATAR_STYLES,
  HAIR_STYLES,
  NPCS,
  NPC_BY_KEY,
  WARDROBE,
  DRESS_OCCASIONS,
  TRENDS,
  FEED_SUBJECTS,
  FEED_FILTERS,
  FEED_TONES,
  CAREERS,
  HOUSING_TIERS,
  ARCHETYPES,
  stageForAge,
} from './data.js';
import {
  CAPSULE_CASH_PRICE,
  createLifeRun,
  streakMultiplier,
  influencerBadge,
  relationshipTier,
  evaluateOutfit,
  isNpcMet,
  unlockedMinigames,
  availableActionsForRun,
  activeQuestsForRun,
  pullWardrobeCapsule,
  sendPeaceBoba,
  rollIncomingDm,
  replyToDm,
  performLifeAction,
  getDilemmaById,
  resolveDilemma,
  eligibleCareers,
  chooseCareer,
  upgradeHousing,
  settleCompletedLife,
} from './engine.js';
import {
  publishSocialPost,
  interactWithTopComment,
  occasionsForAge,
  draftCheckoutCost,
  previewJudgeReactions,
  stepOutInOutfit,
  createFocusSession,
  stepFocusSession,
  catchFocusOrb,
  handleFocusPing,
  settleFocusSession,
} from './minigames.js';
import { LifeRenderer } from './renderer.js';
import {
  drawFourPointStar,
  drawChibiCharacter,
  renderNpcPortrait,
  renderGarmentThumbnail,
  renderGachaMachine,
  renderFeedPostPreview,
  renderFocusHighway,
} from './render-flat.js';
import { LifeAudio } from './audio.js';
import { createGameAnalytics } from './arcade-sdk.js';

const $ = id => document.getElementById(id);
const clone = structuredClone;
const GUEST_KEY = 'main-character:guest:v1';
const fmt = n => Math.floor(Number(n) || 0).toLocaleString('en');
const signed = n => (n >= 0 ? `+${n}` : `${n}`);

const worldCanvas = $('world-canvas');
const renderer = new LifeRenderer(worldCanvas, $('fx-canvas'));
const sound = new LifeAudio();

// ============================================================================
// PERSISTENT STATE & SHARED PLATFORM SDKS
// ============================================================================

let progress = emptyState('standard');
let guestSeed = emptyState('standard');
let selectedAvatarStyle = 2; // Sakura Milk default kawaii look!
let selectedHairStyle = 0;   // Fluffy Wolf-Cut
let titleOutfitIdx = 0;
const TITLE_PREVIEW_OUTFITS = [
  { head: 2, top: 1, bottom: 2, shoes: 3 },
  { head: 5, top: 5, bottom: 4, shoes: 4 },
  { head: 3, top: 4, bottom: 3, shoes: 3 },
  { head: 1, top: 3, bottom: 2, shoes: 2 },
  { head: 5, top: 6, bottom: 5, shoes: 5 },
];

try {
  const raw = localStorage.getItem(GUEST_KEY);
  if (raw) {
    const parsed = JSON.parse(raw);
    if (validState(parsed)) {
      progress = normalizeState(clone(parsed));
      guestSeed = clone(progress);
      if (progress.run) {
        selectedAvatarStyle = progress.run.avatarStyle;
        selectedHairStyle = progress.run.hairStyle;
      }
    }
  }
} catch {
  // Ignore malformed local storage
}

let playing = false;
let runLifecycleOpen = false;
let resultsModalOpen = false;
let platformPaused = false;
let privacyPaused = false;
let windowFocused = typeof document !== 'undefined' ? document.hasFocus() : true;
let identityLoading = true;
let resetting = false;
let lastFocus = null;
let toastTimer = null;
let bgTime = 0;
let activeDm = null;

// Embedded Mini-Game Live States
let feedDraft = {
  subjectId: 'fitcheck',
  filterId: 'golden',
  toneId: 'minimal',
  cursorPos: 0.5,
  cursorDir: 1,
  settled: false,
  commentBonusUsed: false,
};

let dressState = {
  slot: 'top',
  occasionId: 1,
  draftOutfit: { head: 0, top: 0, bottom: 0, shoes: 0 },
  draftHairStyle: 0,
  liveJudges: [],
  settled: false,
};

let focusSession = null;

export let saves = null;
let scores = null;
let rankings = null;

export function active() {
  return Boolean(
    playing &&
    progress.run &&
    $('title-screen').hidden &&
    !$('modal').open &&
    !resultsModalOpen &&
    !platformPaused &&
    !privacyPaused &&
    !identityLoading &&
    !resetting &&
    windowFocused &&
    !document.hidden &&
    document.hasFocus()
  );
}

const analytics = createGameAnalytics({
  gameId: 'main-character',
  isPlaying: active,
  mode: () => progress.run?.mode || progress.mode,
});

function shouldPlayAudio() {
  return windowFocused && !document.hidden && true && !platformPaused && !privacyPaused && !identityLoading;
}

function updateAudioState() {
  if (!playing || !progress.run) {
    sound.setTrack('youth');
  } else {
    const st = stageForAge(progress.run.age);
    sound.setTrack(st.track);
  }
  const ducked = $('modal').open || !$('title-screen').hidden;
  sound.setDucked(ducked);
  sound.update(shouldPlayAudio());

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
  }, 3400);
}

function hasGuestProgress(st) {
  if (!st) return false;
  return Boolean(st.run !== null || st.stats?.livesPlayed > 0 || st.archetypes > 0);
}

function syncProgressSnapshot() {
  progress = normalizeState(progress);
  return clone(progress);
}

async function persist() {
  if (resetting || identityLoading) return;
  const snap = syncProgressSnapshot();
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

function closeAllMinigameOverlays() {
  $('feed-overlay').hidden = true;
  $('dress-overlay').hidden = true;
  $('focus-overlay').hidden = true;
  focusSession = null;
  if (playing && progress.run && $('title-screen').hidden && !resultsModalOpen) {
    $('life-dock').hidden = false;
  }
}

function applyProgress(snapshot) {
  if (!snapshot || !validState(snapshot)) {
    progress = emptyState('standard');
  } else {
    progress = normalizeState(clone(snapshot));
  }
  if (progress.run) {
    selectedAvatarStyle = progress.run.avatarStyle;
    selectedHairStyle = progress.run.hairStyle;
  }
  if (!playing) {
    updateTitleUI();
    updateHud();
  }
}

async function resetProgress() {
  checkpointScores(true);
  resetting = true;
  try {
    if (runLifecycleOpen) {
      analytics.end('quit', progress.run?.score || 0);
      runLifecycleOpen = false;
    }
    playing = false;
    activeDm = null;
    $('dm-popup').hidden = true;
    closeAllMinigameOverlays();
    $('life-dock').hidden = true;
    if ($('modal').open) $('modal').close();
    resultsModalOpen = false;

    const fresh = emptyState('standard');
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
    updateTitleUI();
    updateHud();
    updateAudioState();
    analytics.track('feature_used', { feature: 'progress_reset' });
    showToast('Main Character progress reset. Signed-in leaderboard bests & audio settings retained.');
  } finally {
    resetting = false;
  }
}

async function connectPlatform() {
  try {
    const sdk = await import('./arcade-sdk.js');
    saves = sdk.createGameSaves({
      gameId: 'main-character',
      schemaVersion: 1,
      validate: validState,
      merge: mergeRecords,
      onApply: applyProgress,
      onStatus: saveStatus,
      onIdentity: state => {
        identityLoading = state.loading;
        if (state.loading) {
          playing = false;
          runLifecycleOpen = false;
          activeDm = null;
          $('dm-popup').hidden = true;
          closeAllMinigameOverlays();
          $('life-dock').hidden = true;
          $('title-screen').hidden = false;
          updateAudioState();
        } else {
          if (saves.uid || !playing || !progress.run) {
            applyProgress(state.snapshot);
          }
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
      updateAudioState();
      if (open && playing) {
        checkpointScores(true);
        void persist();
      }
    };

    sdk.mountGameMenu({
      gameId: 'main-character',
      title: 'Main Character',
      accountApi: saves.auth,
      container: $('account-menu'),
      saves,
      progress: { reset: () => resetProgress() },
      saveHint: 'Your active chibi life, mutuals, Aura streak, gacha wardrobe, and archetypes sync together.',
      saveSummary: s => {
        const r = recordsFromState(s);
        const ageTxt = s?.run ? `Active Age ${s.run.age}` : 'At Title';
        return `${ageTxt} · Best ${fmt(r.score)} pts · ${fmt(r.followers)} followers`;
      },
      formatAllTime: r =>
        `${fmt(r.score || 0)} pts · ${fmt(r.followers || 0)} followers · $${fmt(r.earned || 0)} earned · ${r.years || 0} yrs`,
      saveDetails: 'Active life progress, unlocked kawaii wardrobe pieces, and archetypes sync privately to your arcade account. Signed-in leaderboard bests survive resets.',
      resetDescription: 'Erase your active life, unlocked wardrobe garments, and discovered archetypes to start fresh. Signed-in leaderboard bests remain.',
      resetScope: () => (saves.uid ? 'Main Character progress in my account' : 'Main Character guest progress on this device'),
      resetContext: () => 'Audio preferences, account bests, and other arcade games remain untouched.',
      hasActiveRun: () => playing && Boolean(progress.run),
      beforeNavigate: async () => {
        checkpointScores(true);
        await persist();
        await saves.flush();
      },
      onOpenChange: onOverlayOpenChange,
    });
    $('account-fallback')?.remove();
    rankings = sdk.mountLeaderboards({
      games: [{ id: 'main-character', title: 'Main Character', hostingPath: '/main-character/' }],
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

// ============================================================================
// TITLE CHIBI BUILDER, HUD, LIVE GROUP-CHAT DMS & LIFE TURN DOCK
// ============================================================================

function countBits(mask) {
  let c = 0;
  let n = mask >>> 0;
  while (n) {
    c += n & 1;
    n >>>= 1;
  }
  return c;
}

function buildTitleCustomizers() {
  const swHost = $('avatar-swatches');
  swHost.innerHTML = '';
  for (const st of AVATAR_STYLES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'swatch-btn';
    btn.style.background = `radial-gradient(circle at 50% 50%, ${st.eyes} 0 24%, transparent 26%), linear-gradient(135deg, ${st.skin} 52%, ${st.hair} 52%)`;
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-label', st.name);
    btn.setAttribute('aria-checked', String(selectedAvatarStyle === st.id));
    btn.title = st.name;
    btn.addEventListener('click', () => {
      sound.unlockFromGesture();
      selectedAvatarStyle = st.id;
      sound.playSfx('equip', 1 + st.id * 0.05);
      buildTitleCustomizers();
    });
    swHost.append(btn);
  }

  const hairHost = $('hair-picker');
  hairHost.innerHTML = '';
  for (const h of HAIR_STYLES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hair-chip';
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', String(selectedHairStyle === h.id));
    btn.textContent = `${h.icon} ${h.name}`;
    btn.addEventListener('click', () => {
      sound.unlockFromGesture();
      selectedHairStyle = h.id;
      sound.playSfx('equip', 1.05 + h.id * 0.05);
      buildTitleCustomizers();
    });
    hairHost.append(btn);
  }
}

function renderTitleChibiPreview(t) {
  const cv = $('title-chibi-canvas');
  if (!cv || $('title-screen').hidden) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = 196;
  const h = 206;
  if (cv.width !== w * dpr || cv.height !== h * dpr) {
    cv.width = w * dpr;
    cv.height = h * dpr;
    cv.style.width = `${w}px`;
    cv.style.height = `${h}px`;
  }
  const ctx = cv.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  // Starlight podium disc & twinkling sparkles behind your customizable Chibi!
  ctx.fillStyle = 'rgba(255, 110, 168, 0.22)';
  ctx.strokeStyle = 'rgba(254, 240, 138, 0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.89, 58, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  drawFourPointStar(ctx, 26, 36, 7, '#fef08a', 0.65 + 0.3 * Math.sin(t * 3));
  drawFourPointStar(ctx, w - 26, 44, 6, '#f9a8d4', 0.65 + 0.3 * Math.cos(t * 2.6));

  const previewFit = progress.run?.outfit || TITLE_PREVIEW_OUTFITS[titleOutfitIdx % TITLE_PREVIEW_OUTFITS.length];
  drawChibiCharacter(ctx, w * 0.5, h * 0.9, 0.8, {
    age: 16,
    avatarStyle: selectedAvatarStyle,
    hairStyle: selectedHairStyle,
    outfit: previewFit,
    happiness: 90,
    streak: 3,
    pose: 'peace',
    time: t,
  });
}

function updateTitleUI() {
  const rec = recordsFromState(progress);
  $('ts-score').textContent = fmt(rec.score);
  $('ts-followers').textContent = fmt(rec.followers);
  $('ts-earned').textContent = `$${fmt(rec.earned)}`;
  $('ts-archetypes').textContent = `${countBits(progress.archetypes)} / ${ARCHETYPES.length}`;

  document.querySelectorAll('input[name="life-mode"]').forEach(el => {
    el.checked = el.value === progress.mode;
  });

  if (progress.run) {
    $('btn-play').textContent = `✨ CONTINUE LIFE (AGE ${progress.run.age})`;
    $('btn-fresh-life').hidden = false;
  } else {
    $('btn-play').textContent = '✨ BEGIN NEW LIFE (AGE 0)';
    $('btn-fresh-life').hidden = true;
  }
  buildTitleCustomizers();
}

function formatCompact(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

function updateHud() {
  const run = progress.run;
  const age = run ? run.age : 0;
  const stage = stageForAge(age);
  const badge = influencerBadge(run?.followers || 0);

  $('hud-age').textContent = `AGE ${age}`;
  $('hud-turn').textContent = run ? `TURN ${run.turn + 1}/${TURNS_PER_YEAR}` : 'READY';
  $('hud-stage').textContent = stage.name;
  $('hud-money').textContent = `$${fmt(run?.money || 0)}`;
  $('hud-followers').textContent = `${badge.icon} @you · ${formatCompact(run?.followers || 0)}`;
  $('hud-streak').textContent = `🔥 ×${streakMultiplier(run)} AURA`;
  $('hud-score').textContent = `✦ ${fmt(run?.score || recordsFromState(progress).score)}`;

  const s = run?.stats || { happiness: 80, health: 86, intelligence: 24, looks: 54, socials: 56, conformity: 42 };
  for (const k of ['happiness', 'health', 'intelligence', 'looks', 'socials']) {
    $(`bar-${k}`).style.width = `${s[k]}%`;
    $(`val-${k}`).textContent = String(s[k]);
  }
  $('bar-conformity').style.width = `${s.conformity}%`;
  $('val-conformity').textContent = `${s.conformity}%`;
  $('lbl-conformity').textContent = s.conformity <= 38 ? '🌿 Authentic' : s.conformity >= 74 ? '🎭 Conform' : '⚖️ Conform';

  const mg = unlockedMinigames(run);
  $('btn-gacha').hidden = !playing || !run;
  $('lbl-tickets').textContent = `🎟️ ${run?.tickets ?? 0}`;
  $('btn-dress-hud').hidden = !playing || !mg.dress;
  $('btn-feed-hud').hidden = !playing || !mg.feed;
}

function spawnStatPopupsFromDeltas(deltas = {}, moneyDelta = 0) {
  const icons = {
    happiness: ['😊 Happy', '#fde047'],
    health: ['❤️ Health', '#6ee7b7'],
    intelligence: ['🧠 Intel', '#7dd3fc'],
    looks: ['✨ Looks', '#f9a8d4'],
    socials: ['🤝 Social', '#d8b4fe'],
  };
  let shown = 0;
  for (const [k, [label, col]] of Object.entries(icons)) {
    const v = deltas[k];
    if (!v || shown >= 2) continue;
    renderer.spawnFloatingText(`${signed(v)} ${label}!`, v > 0 ? col : '#fda4af');
    shown++;
  }
  if (moneyDelta > 0) {
    renderer.spawnFloatingText(`+$${fmt(moneyDelta)} 💵`, '#6ee7b7');
  }
}

function maybeTriggerDmPopup() {
  const run = progress.run;
  if (!run || activeDm || !$('feed-overlay').hidden || !$('dress-overlay').hidden || !$('focus-overlay').hidden) return;
  const dm = rollIncomingDm(run);
  if (!dm) return;
  activeDm = dm;
  const npc = NPC_BY_KEY[dm.npcKey];
  renderNpcPortrait($('dm-portrait-canvas'), dm.npcKey, true);
  $('dm-sender').textContent = `${npc?.name || 'Mutual'} sent a DM!`;
  $('dm-bubble').textContent = dm.bubble;
  const host = $('dm-replies');
  host.innerHTML = '';
  dm.replies.forEach((rep, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dm-reply-btn';
    btn.textContent = rep.label;
    btn.addEventListener('click', () => {
      sound.unlockFromGesture();
      const res = replyToDm(run, dm.id, idx);
      activeDm = null;
      $('dm-popup').hidden = true;
      if (res.ok) {
        sound.playSfx('like', 1.15);
        renderer.triggerPose('peace', 0.9);
        renderer.spawnFloatingText(`${res.emote} DM Replied!`, '#f9a8d4');
        if (res.quests?.length) {
          sound.playSfx('gacha');
          showToast(`🎁 Quest Cleared: ${res.quests[0].title} (+${res.quests[0].rewardTickets} 🎟️)!`);
        }
        updateHud();
        renderLifeDock(res.message);
        void persist();
      }
    });
    host.append(btn);
  });
  $('dm-popup').hidden = false;
  sound.playSfx('dm');
}

function renderLifeDock(receiptText) {
  const run = progress.run;
  if (!run) return;

  const stage = stageForAge(run.age);
  const trend = TRENDS[run.trend] || TRENDS[0];
  $('trend-chip').textContent = trend.badge;

  const careerName = run.age >= 18 ? `${CAREERS[run.careerTrack]?.name || 'Career'} (Lv ${run.careerLevel})` : `${stage.name} · Academic ${run.academic}`;
  const houseName = run.age >= 18 ? HOUSING_TIERS[run.housingTier]?.name : stage.roomLabel;
  $('career-chip').textContent = `${careerName} · ${houseName}`;
  $('burnout-chip').hidden = run.burnout === 0;

  // Render Live Bite-Sized Era Quests!
  const qStrip = $('quest-strip');
  const quests = activeQuestsForRun(run);
  qStrip.innerHTML = quests
    .map(q => `<span class="quest-chip" title="Clear for +${q.rewardTickets} Blind-Box Capsule Ticket!">🎁 ${q.icon} ${q.title} (+${q.rewardTickets}🎟️)</span>`)
    .join('');

  if (receiptText) {
    $('turn-receipt').textContent = receiptText;
  }

  if (run.dilemma > 0) {
    const d = getDilemmaById(run.dilemma);
    if (d) {
      $('dilemma-box').hidden = false;
      $('action-grid').hidden = true;
      $('dilemma-title').textContent = d.age > 0 ? `Age ${run.age}: ${d.title}` : d.title;
      $('dilemma-prompt').textContent = d.prompt;
      $('dl-left-title').textContent = d.left.label;
      $('dl-left-desc').textContent = d.left.desc;
      $('dl-right-title').textContent = d.right.label;
      $('dl-right-desc').textContent = d.right.desc;
      return;
    }
  }

  $('dilemma-box').hidden = true;
  $('action-grid').hidden = false;

  const host = $('action-grid');
  host.innerHTML = '';

  const actions = availableActionsForRun(run);
  actions.forEach((act, idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'action-card';
    card.dataset.actionId = act.id;

    let cost = act.moneyDelta || 0;
    if (act.id === 'ya_uni_grind' && run.academic >= 160) cost = 0;

    const blockedByBurnout = act.requiresNoBurnout && run.burnout === 1 && run.mode !== 'sandbox';
    const blockedByCash = cost < 0 && run.money + cost < 0 && run.mode !== 'sandbox';
    card.disabled = blockedByBurnout || blockedByCash;

    const chips = [];
    const labelMap = {
      happiness: 'Happy',
      health: 'Health',
      intelligence: 'Intel',
      looks: 'Looks',
      socials: 'Friends',
      conformity: 'Conform',
    };
    for (const [k, v] of Object.entries(act.deltas)) {
      if (!v) continue;
      const cls = k === 'conformity' ? 'delta-neutral' : v > 0 ? 'delta-pos' : 'delta-neg';
      chips.push(`<span class="delta-tag ${cls}">${signed(v)} ${labelMap[k]}</span>`);
    }
    if (cost !== 0) {
      chips.push(`<span class="delta-tag ${cost > 0 ? 'delta-pos' : 'delta-neg'}">${cost > 0 ? `+$${cost}` : `-$${Math.abs(cost)}`}</span>`);
    } else if (act.id === 'ya_uni_grind' && run.academic >= 160) {
      chips.push(`<span class="delta-tag delta-pos">🎓 Scholarship $0</span>`);
    }

    card.innerHTML = `
      <div class="act-top">
        <span class="act-title"><span aria-hidden="true">${act.icon}</span> ${act.title}</span>
        <span class="key-hint">${idx + 1}</span>
      </div>
      <div class="act-deltas">${chips.join('')}</div>
      <span class="act-long">${blockedByBurnout ? '😵‍💫 Recover from Burnout first' : blockedByCash ? `Needs $${Math.abs(cost)}` : act.longTag}</span>
    `;
    card.addEventListener('click', () => handleActionClick(act.id));
    host.append(card);
  });

  const mg = unlockedMinigames(run);
  if (mg.dress) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'action-card minigame-card';
    btn.id = 'card-open-dress';
    btn.innerHTML = `
      <div class="act-top">
        <span class="act-title"><span aria-hidden="true">👕</span> Mirror Check: Dress-Up</span>
        <span class="key-hint">D</span>
      </div>
      <div class="act-deltas">
        <span class="delta-tag delta-pos">Chibi Clique Judges</span>
        <span class="delta-tag delta-neutral">Comfort vs. Drip</span>
      </div>
      <span class="act-long">✨ Watch Chloe &amp; Maya react live as you swap Harajuku fits!</span>
    `;
    btn.addEventListener('click', () => openDressStudio());
    host.append(btn);
  }

  if (mg.feed) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'action-card minigame-card';
    btn.id = 'card-open-feed';
    btn.innerHTML = `
      <div class="act-top">
        <span class="act-title"><span aria-hidden="true">📱</span> FeedCraft: Social Post</span>
        <span class="key-hint">F</span>
      </div>
      <div class="act-deltas">
        <span class="delta-tag delta-pos">Clout &amp; ✓ Verified</span>
        <span class="delta-tag delta-neutral">Comment Clapbacks</span>
      </div>
      <span class="act-long">🔥 Time the FYP wave &amp; ratio haters for free Capsule Tickets!</span>
    `;
    btn.addEventListener('click', () => openFeedStudio());
    host.append(btn);
  }

  if (mg.focus) {
    const focusBlocked = run.burnout === 1 && run.mode !== 'sandbox';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'action-card minigame-card';
    btn.id = 'card-open-focus';
    btn.disabled = focusBlocked;
    btn.innerHTML = `
      <div class="act-top">
        <span class="act-title"><span aria-hidden="true">🎯</span> Notification Storm</span>
        <span class="key-hint">G</span>
      </div>
      <div class="act-deltas">
        <span class="delta-tag delta-pos">🌈 Fever &amp; 🧋 Boba</span>
        <span class="delta-tag delta-neg">Dodge 💀 Skulls</span>
      </div>
      <span class="act-long">${focusBlocked ? '😵‍💫 Recover from Burnout first' : '⚡ Catch Star Insights &amp; Matcha Boba while group chats blow up!'}</span>
    `;
    btn.addEventListener('click', () => openFocusMinigame());
    host.append(btn);
  }
}

// ============================================================================
// RUN LIFECYCLE, GACHA UNBOXING & TURN HANDLERS
// ============================================================================

function startNewLife() {
  sound.unlockFromGesture();
  if (progress.run) {
    checkpointScores(true);
    if (runLifecycleOpen) {
      analytics.end('quit', progress.run.score);
      runLifecycleOpen = false;
    }
  }

  const chosenEl = document.querySelector('input[name="life-mode"]:checked');
  if (chosenEl && MODES.includes(chosenEl.value)) {
    progress.mode = chosenEl.value;
  }

  progress.run = createLifeRun({
    mode: progress.mode,
    avatarStyle: selectedAvatarStyle,
    hairStyle: selectedHairStyle,
  });
  progress.run.ownedClothes |= progress.wardrobeUnlocks;
  progress.stats.livesPlayed += 1;

  playing = true;
  resultsModalOpen = false;
  runLifecycleOpen = true;
  activeDm = null;
  $('dm-popup').hidden = true;
  analytics.start(progress.run.mode);

  closeAllMinigameOverlays();
  $('title-screen').hidden = true;
  $('life-dock').hidden = false;

  sound.playSfx('birthday');
  renderer.spawnBurst('celebrate');
  updateHud();
  renderLifeDock('👶 Born into the algorithm era! You have 1 Free 🎟️ Blind-Box Capsule Ticket in the top bar!');
  updateAudioState();
  void persist();
}

function resumeSavedLife() {
  if (!progress.run) {
    startNewLife();
    return;
  }
  sound.unlockFromGesture();
  playing = true;
  resultsModalOpen = false;
  closeAllMinigameOverlays();
  $('title-screen').hidden = true;
  $('life-dock').hidden = false;
  sound.playSfx('action');
  updateHud();
  renderLifeDock(`Resumed life at Age ${progress.run.age} (Turn ${progress.run.turn + 1}/${TURNS_PER_YEAR}).`);
  updateAudioState();
}

function openGachaCapsuleModal() {
  const run = progress.run;
  if (!run) return;
  sound.unlockFromGesture();

  const wrap = document.createElement('div');
  const renderGachaBody = (pullResult = null) => {
    const canTicket = run.tickets > 0;
    const canCash = run.money >= CAPSULE_CASH_PRICE || run.mode === 'sandbox';

    wrap.innerHTML = `
      <div class="viral-banner gacha-showcase-banner">
        <canvas id="gacha-machine-canvas" width="300" height="156" aria-label="Kawaii Blind-Box Gachapon Machine"></canvas>
        <strong>${pullResult ? pullResult.message : 'Kawaii Blind-Box Fashion Capsule!'}</strong>
        <span>${
          pullResult && pullResult.item
            ? `☁️ Comfort ${pullResult.item.comfort} · 🔥 Fashion ${pullResult.item.fashion} · #${pullResult.item.tag} ${pullResult.autoEquipped ? '· Equipped on your Chibi!' : `(Unlocks to wear at Age ${pullResult.item.minAge}+)`}`
            : 'Crack open rare Harajuku & Streetwear drops! Earn free 🎟️ Tickets from Era Quests, Birthdays & Viral Posts.'
        }</span>
      </div>
      <div class="stats-summary-grid">
        <div class="info-card"><span>🎟️ Free Capsule Tickets</span><strong>${run.tickets} Available</strong></div>
        <div class="info-card"><span>💵 Wallet Balance</span><strong>$${fmt(run.money)}</strong></div>
        <div class="info-card"><span>👗 Closet Collection</span><strong>${countBits(run.ownedClothes)} / 25 Pieces</strong></div>
      </div>
      <button type="button" id="btn-do-pull" class="btn-primary-lg full-w" ${!canTicket && !canCash ? 'disabled' : ''}>
        ${
          canTicket
            ? `🎁 CRACK CAPSULE (Use 1 🎟️ Free Ticket)`
            : canCash
              ? `🎁 CRACK CAPSULE ($${run.mode === 'sandbox' ? 0 : CAPSULE_CASH_PRICE})`
              : `Need 1 🎟️ Ticket or $${CAPSULE_CASH_PRICE}`
        }
      </button>
    `;
    renderGachaMachine(wrap.querySelector('#gacha-machine-canvas'), pullResult?.item || null);

    wrap.querySelector('#btn-do-pull')?.addEventListener('click', () => {
      const res = pullWardrobeCapsule(run);
      if (!res.ok) {
        sound.playSfx('negative');
        showToast(res.message);
        return;
      }
      progress.wardrobeUnlocks |= run.ownedClothes;
      sound.playSfx('gacha');
      renderer.spawnBurst('gacha');
      renderer.spawnFloatingText(`🎁 ${res.item?.name || 'Jackpot'}!`, '#fde047');
      if (!$('dress-overlay').hidden) {
        dressState.draftOutfit = clone(run.outfit);
        renderDressStudio();
      }
      updateHud();
      void persist();
      renderGachaBody(res);
    });
  };

  renderGachaBody();
  openModal('🎁 Kawaii Blind-Box Capsule Machine', wrap, [
    { label: 'Awesome!', primary: true, onClick: () => closeModal() },
  ]);
}

function processTurnOutcome(outcome, headline) {
  const run = progress.run;
  if (!run) return;

  let msg = headline;
  if (outcome.events?.length) {
    msg = `${headline} · ${outcome.events[0].text}`;
  }

  if (outcome.questsCompleted?.length) {
    sound.playSfx('gacha');
    renderer.spawnFloatingText(`🎁 +${outcome.questsCompleted[0].rewardTickets} 🎟️ Ticket!`, '#fde047');
    showToast(`🎁 Quest Complete: ${outcome.questsCompleted[0].title}!`);
  }

  if (outcome.birthday) {
    sound.playSfx('birthday');
    renderer.spawnBurst('celebrate');
    renderer.spawnFloatingText(`🎂 AGE ${run.age}!`, '#f9a8d4');
    checkpointScores(true);
    if (outcome.stageChanged) {
      analytics.track('life_action', {
        mode: run.mode,
        action: 'stage_reach',
        choice: outcome.stageChanged.id,
        age: run.age,
      });
      showToast(`✨ Entered ${outcome.stageChanged.name} (+1 Free 🎟️ Capsule Ticket)!`);
    }
    if (run.dilemma > 0) {
      sound.playSfx('dilemma');
    }
  } else {
    renderer.triggerPose('peace', 0.65);
  }

  updateHud();
  updateAudioState();

  if (outcome.lifeEnded) {
    const arch = settleCompletedLife(progress);
    checkpointScores(true);
    if (runLifecycleOpen) {
      analytics.end('completed', run.score);
      runLifecycleOpen = false;
    }
    const finalSnap = clone(run);
    progress.run = null;
    void persist();
    openLifeFinaleModal(finalSnap, outcome.endReason, arch);
    return;
  }

  renderLifeDock(msg);
  maybeTriggerDmPopup();
  void persist();
}

function handleActionClick(actionId) {
  const run = progress.run;
  if (!run) return;
  sound.unlockFromGesture();
  const res = performLifeAction(run, actionId);
  if (!res.ok) {
    sound.playSfx('negative');
    showToast(res.message);
    return;
  }
  spawnStatPopupsFromDeltas(res.deltas, res.moneyDelta);
  if (!res.birthday) {
    sound.playSfx(res.moneyDelta > 0 ? 'money' : 'action');
  }
  processTurnOutcome(res, res.note);
}

function handleDilemmaChoice(side) {
  const run = progress.run;
  if (!run || !run.dilemma) return;
  sound.unlockFromGesture();
  const res = resolveDilemma(run, side);
  if (!res.ok) return;
  sound.playSfx('action', side === 'right' ? 1.12 : 0.96);
  renderer.triggerPose('peace', 0.85);
  analytics.track('life_action', {
    mode: run.mode,
    action: 'dilemma_resolve',
    choice: res.dilemmaId,
    age: run.age,
  });
  checkpointScores(true);
  updateHud();
  renderLifeDock(`⚡ ${res.message}`);
  void persist();
}

// ============================================================================
// MINI-GAME 1: FEEDCRAFT — SOCIAL MEDIA STUDIO & COMMENT CLAPBACK UI
// ============================================================================

function openFeedStudio() {
  const run = progress.run;
  if (!run || run.age < 11) {
    showToast('Your personal Social Feed unlocks at Age 11!');
    return;
  }
  if (run.dilemma > 0) {
    showToast('Resolve your current life dilemma first!');
    return;
  }
  sound.unlockFromGesture();
  sound.playSfx('ping');
  closeAllMinigameOverlays();

  feedDraft.settled = false;
  feedDraft.commentBonusUsed = false;
  $('feed-composer-view').hidden = false;
  $('feed-results-view').hidden = true;
  $('life-dock').hidden = true;
  $('feed-overlay').hidden = false;

  const trend = TRENDS[run.trend] || TRENDS[0];
  const badge = influencerBadge(run.followers);
  $('feed-trend-banner').textContent = `${trend.badge} — ${trend.desc}`;
  $('feed-handle-badge').textContent = `${badge.icon} @you.main (${badge.label})`;
  $('feed-cur-followers').textContent = `${fmt(run.followers)} followers`;

  renderFeedControls();
}

function renderFeedControls() {
  const run = progress.run;
  const subHost = $('feed-subjects');
  subHost.innerHTML = '';
  for (const s of FEED_SUBJECTS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'opt-chip';
    b.dataset.subject = s.id;
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', String(feedDraft.subjectId === s.id));
    b.innerHTML = `<strong>${s.icon} ${s.label}</strong><br><small style="color:#e9d5ff">${s.desc}</small>`;
    b.addEventListener('click', () => {
      feedDraft.subjectId = s.id;
      sound.playSfx('action', 1.08);
      renderFeedControls();
    });
    subHost.append(b);
  }

  const filHost = $('feed-filters');
  filHost.innerHTML = '';
  for (const f of FEED_FILTERS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'opt-chip';
    b.dataset.filter = f.id;
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', String(feedDraft.filterId === f.id));
    b.textContent = f.label;
    b.addEventListener('click', () => {
      feedDraft.filterId = f.id;
      sound.playSfx('equip', 1.1);
      renderFeedControls();
    });
    filHost.append(b);
  }

  const toneHost = $('feed-tones');
  toneHost.innerHTML = '';
  for (const t of FEED_TONES) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'opt-chip';
    b.dataset.tone = t.id;
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', String(feedDraft.toneId === t.id));
    b.textContent = t.label;
    b.addEventListener('click', () => {
      feedDraft.toneId = t.id;
      sound.playSfx('action', 0.98);
      renderFeedControls();
    });
    toneHost.append(b);
  }

  const toneObj = FEED_TONES.find(t => t.id === feedDraft.toneId) || FEED_TONES[0];
  $('feed-caption-preview').textContent = `${toneObj.label} #${feedDraft.subjectId}`;
  renderFeedPostPreview($('feed-preview-canvas'), run, {
    subjectId: feedDraft.subjectId,
    filterId: feedDraft.filterId,
    time: bgTime,
  });
}

function executePublishPost() {
  const run = progress.run;
  if (!run || feedDraft.settled) return;
  sound.unlockFromGesture();

  const res = publishSocialPost(run, {
    subjectId: feedDraft.subjectId,
    filterId: feedDraft.filterId,
    toneId: feedDraft.toneId,
    timingPos: feedDraft.cursorPos,
  });
  if (!res.ok) {
    showToast(res.message);
    return;
  }

  feedDraft.settled = true;
  progress.stats.totalPosts += 1;
  if (res.verdict === 'viral') progress.stats.viralHits += 1;

  analytics.track('life_action', {
    mode: run.mode,
    action: 'post_publish',
    choice: res.subject.index,
    age: run.age,
  });
  checkpointScores(true);

  if (res.verdict === 'viral') {
    sound.playSfx('viral');
    renderer.spawnBurst('viral');
  } else if (res.verdict === 'flop') {
    sound.playSfx('negative');
  } else {
    sound.playSfx('like', 1.2);
  }

  $('feed-composer-view').hidden = true;
  $('feed-results-view').hidden = false;
  $('comment-duel-box').hidden = false;
  $('comment-duel-receipt').hidden = true;

  const titles = {
    viral: '🔥 VIRAL FYP TAKEOVER! (+1 Free 🎟️ Capsule Ticket!)',
    solid: '✨ POPPED OFF ON MUTUALS FEED!',
    mid: '😐 MID ENGAGEMENT',
    flop: '💀 FLOPPED & RATIO’D',
  };
  $('feed-verdict-title').textContent = `${titles[res.verdict]} · ${res.timing.grade}`;
  $('feed-verdict-sub').textContent = [
    ...res.reasons,
    res.sponsorCash > 0 ? `+$${fmt(res.sponsorCash)} Creator Payout!` : '',
  ]
    .filter(Boolean)
    .join(' · ') || 'Live on your profile.';

  $('res-likes').textContent = fmt(res.likes);
  $('res-comments').textContent = fmt(res.commentsCount);
  $('res-followers').textContent = signed(res.followerDelta);
  $('res-impact').textContent = `${signed(res.happyDelta)} Happy · ${signed(res.socialsDelta)} Social`;

  const stream = $('feed-comment-stream');
  stream.innerHTML = '';
  for (const c of res.comments) {
    const div = document.createElement('div');
    div.className = 'comment-bubble';
    div.innerHTML = `<strong style="color:${c.color}">${c.handle}</strong><span>${c.text}</span>`;
    stream.append(div);
  }

  feedDraft.pendingOutcome = res;
  updateHud();
  void persist();
}

// ============================================================================
// MINI-GAME 2: MIRROR CHECK — CHIBI CLIQUE RUNWAY JUDGES & CLOSET UI
// ============================================================================

function openDressStudio() {
  const run = progress.run;
  if (!run || run.age < 5) {
    showToast('Mirror Check Dress-Up unlocks at Age 5!');
    return;
  }
  if (run.dilemma > 0) {
    showToast('Resolve your current life dilemma first!');
    return;
  }
  sound.unlockFromGesture();
  sound.playSfx('equip');
  closeAllMinigameOverlays();

  const occs = occasionsForAge(run.age);
  dressState.occasionId = occs[0].id;
  dressState.draftOutfit = clone(run.outfit);
  dressState.draftHairStyle = run.hairStyle;
  dressState.slot = 'top';
  dressState.settled = false;

  const sel = $('dress-occasion-select');
  sel.innerHTML = '';
  for (const o of occs) {
    const opt = document.createElement('option');
    opt.value = String(o.id);
    opt.textContent = o.title;
    sel.append(opt);
  }
  sel.value = String(dressState.occasionId);

  const hairSel = $('dress-hair-select');
  hairSel.innerHTML = '';
  for (const h of HAIR_STYLES) {
    const opt = document.createElement('option');
    opt.value = String(h.id);
    opt.textContent = `${h.icon} ${h.name}`;
    hairSel.append(opt);
  }
  hairSel.value = String(dressState.draftHairStyle);

  $('dress-editor-view').hidden = false;
  $('dress-reaction-view').hidden = true;
  $('life-dock').hidden = true;
  $('dress-overlay').hidden = false;

  renderDressStudio();
}

function renderDressStudio() {
  const run = progress.run;
  if (!run) return;

  const occ = DRESS_OCCASIONS.find(o => o.id === dressState.occasionId) || occasionsForAge(run.age)[0];
  $('dress-heading').textContent = occ.title;
  $('dress-occasion-sub').textContent = occ.subtitle;
  $('dress-wallet').textContent = `$${fmt(run.money)} · 🎟️ ${run.tickets}`;

  // Compute live chibi judge reactions for BOTH the runway chibi companions AND the pills!
  dressState.liveJudges = previewJudgeReactions(run, occ.id, dressState.draftOutfit);

  const attHost = $('dress-attendees');
  attHost.innerHTML = '';
  for (const j of dressState.liveJudges) {
    const pill = document.createElement('span');
    pill.className = 'attendee-pill';
    pill.style.borderColor = j.color;
    pill.textContent = `${j.emoji} ${j.name} (${signed(j.delta)}♥)`;
    attHost.append(pill);
  }

  document.querySelectorAll('.slot-tab').forEach(btn => {
    const activeTab = btn.dataset.slot === dressState.slot;
    btn.classList.toggle('active', activeTab);
    btn.setAttribute('aria-selected', String(activeTab));
  });

  const fit = evaluateOutfit(dressState.draftOutfit);
  $('bar-fit-comfort').style.width = `${fit.comfort}%`;
  $('val-fit-comfort').textContent = String(fit.comfort);
  $('bar-fit-fashion').style.width = `${fit.fashion}%`;
  $('val-fit-fashion').textContent = String(fit.fashion);
  $('bar-fit-smart').style.width = `${fit.smart}%`;
  $('val-fit-smart').textContent = String(fit.smart);

  $('fit-synergy-tag').textContent = fit.synergy
    ? `✦ ${fit.dominantTag.toUpperCase()} SET BONUS (+8 Fashion, +5 Polish!)`
    : `Goal: Fashion ${occ.targetFashion}+ · Comfort ${occ.targetComfort}+`;

  const listHost = $('garment-list');
  listHost.innerHTML = '';
  const items = WARDROBE[dressState.slot] || [];
  for (const item of items) {
    const ageLocked = run.age < item.minAge;
    const owned = (run.ownedClothes & garmentBit(item.slot, item.index)) !== 0;
    const selected = dressState.draftOutfit[item.slot] === item.index;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `garment-card rarity-${item.rarity || 1}`;
    btn.dataset.garmentIndex = String(item.index);
    btn.disabled = ageLocked;
    btn.setAttribute('role', 'option');
    btn.setAttribute('aria-selected', String(selected));

    const stars = '★'.repeat(item.rarity || 1);
    const priceLabel = ageLocked
      ? `Age ${item.minAge}+`
      : owned || run.mode === 'sandbox'
        ? 'Owned'
        : `$${item.price}`;

    btn.innerHTML = `
      <canvas class="garment-thumb" width="52" height="52" aria-hidden="true"></canvas>
      <span class="garment-info">
        <strong><span class="rarity-stars">${stars}</span> ${item.name}</strong>
        <small>☁️ Comfort ${item.comfort} · 🔥 Fashion ${item.fashion} · #${item.tag}</small>
        <small>${item.desc}</small>
      </span>
      <span class="garment-price ${owned || run.mode === 'sandbox' ? 'owned' : ''}">${priceLabel}</span>
    `;
    renderGarmentThumbnail(btn.querySelector('.garment-thumb'), item, 50);

    btn.addEventListener('click', () => {
      dressState.draftOutfit[item.slot] = item.index;
      sound.playSfx('equip', 0.95 + item.index * 0.06);
      renderer.triggerPose('peace', 0.55);
      renderDressStudio();
    });
    listHost.append(btn);
  }

  const checkout = draftCheckoutCost(run, dressState.draftOutfit);
  const cost = run.mode === 'sandbox' ? 0 : checkout.cost;
  const stepBtn = $('btn-step-out');
  stepBtn.disabled = cost > run.money;
  stepBtn.textContent =
    cost > 0
      ? cost > run.money
        ? `Need $${cost} (Have $${fmt(run.money)})`
        : `✨ BUY ($${cost}) & STEP OUT (1 Turn)`
      : '✨ WEAR & STEP OUT (1 Turn)';
}

function executeStepOut() {
  const run = progress.run;
  if (!run || dressState.settled) return;
  sound.unlockFromGesture();

  const res = stepOutInOutfit(run, dressState.occasionId, dressState.draftOutfit, dressState.draftHairStyle);
  if (!res.ok) {
    sound.playSfx('negative');
    showToast(res.message);
    return;
  }

  dressState.settled = true;
  progress.stats.totalOutfits += 1;
  progress.wardrobeUnlocks |= run.ownedClothes;

  analytics.track('life_action', {
    mode: run.mode,
    action: 'outfit_step_out',
    choice: res.occasion.id,
    age: run.age,
  });
  checkpointScores(true);

  const anyBroken = res.reactions.some(r => r.delta <= -10);
  if (res.sweetSpot || !anyBroken) {
    sound.playSfx('fashion_win');
    renderer.spawnBurst('fashion');
  } else {
    sound.playSfx('fashion_fail');
  }

  $('dress-editor-view').hidden = true;
  $('dress-reaction-view').hidden = false;

  $('dress-outcome-banner').innerHTML = `
    <strong>${res.sweetSpot ? '✦ ICONIC COMFORT + DRIP SWEET SPOT!' : anyBroken ? '💀 CLIQUE DRESS-CODE DISASTER!' : '✨ STEPPED OUT IN NEW KAWAII FIT!'}</strong>
    <span>☁️ Comfort ${res.fit.comfort} (${signed(res.healthDelta)} Health, ${signed(res.happyDelta)} Happy) · 🔥 Fashion ${res.fit.fashion} (${signed(res.looksDelta)} Looks, ${signed(res.socialsDelta)} Social)</span>
  `;

  const rHost = $('dress-reactions-list');
  rHost.innerHTML = '';
  for (const r of res.reactions) {
    const card = document.createElement('div');
    card.className = 'comment-bubble';
    card.innerHTML = `
      <strong style="color:${r.color}">${r.emoji} ${r.name} (${r.role}) · ${signed(r.delta)}♥ ${r.broken ? '💔 GHOSTED!' : ''}</strong>
      <span>${r.line}</span>
    `;
    rHost.append(card);
  }
  if (res.reactions.length === 0) {
    rHost.innerHTML = `<div class="comment-bubble"><strong>Mirror Check Complete</strong><span>Stepped out feeling ${res.fit.comfort >= 70 ? 'cloud-cozy' : 'runway-sharp'}!</span></div>`;
  }

  dressState.pendingOutcome = res;
  updateHud();
  void persist();
}

// ============================================================================
// MINI-GAME 3: NOTIFICATION STORM — KAWAII FEVER, BOBA & SKULLS UI
// ============================================================================

function openFocusMinigame() {
  const run = progress.run;
  if (!run || run.age < 8) {
    showToast('Deep Focus sessions unlock at Age 8!');
    return;
  }
  if (run.dilemma > 0) {
    showToast('Resolve your life dilemma first!');
    return;
  }
  if (run.burnout === 1 && run.mode !== 'sandbox') {
    showToast('Recover from Burnout before starting an intense Focus session!');
    return;
  }
  sound.unlockFromGesture();
  sound.playSfx('focus');
  closeAllMinigameOverlays();

  focusSession = createFocusSession(run);
  $('life-dock').hidden = true;
  $('focus-overlay').hidden = false;
  renderFocusArena();
}

function renderFocusArena() {
  if (!focusSession) return;
  const left = Math.max(0, focusSession.duration - focusSession.elapsed);
  $('focus-timer').textContent = `${left.toFixed(1)}s`;
  $('focus-combo').textContent = focusSession.fever ? `🌈 ×${focusSession.combo} FEVER!` : `×${focusSession.combo} FLOW`;
  $('focus-caught').textContent = `${focusSession.orbsCaught} Stars`;
  $('focus-arena').classList.toggle('fever-active', Boolean(focusSession.fever));
  $('focus-fever-pill').textContent = focusSession.fever
    ? '🌈 KAWAII FEVER ACTIVE — 2× INSIGHT POINTS!'
    : '🎯 DEEP FLOW VS. GROUP-CHAT FOMO';

  const layer = $('focus-orbs-layer');
  layer.innerHTML = '';
  for (const orb of focusSession.orbs) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `focus-orb ${orb.kind === 'boba' ? 'orb-boba' : orb.kind === 'skull' ? 'orb-skull' : ''}`;
    btn.style.left = `${(orb.lane + 0.5) * 33.333}%`;
    btn.style.top = `${orb.y * 88}%`;
    btn.textContent = `${orb.icon} ${orb.label}`;
    btn.addEventListener('pointerdown', e => {
      e.preventDefault();
      e.stopPropagation();
      const hit = catchFocusOrb(focusSession, orb.id);
      if (hit === 'skull') {
        sound.playSfx('negative');
      } else if (hit) {
        sound.playSfx(hit === 'boba' ? 'gacha' : 'focus', 0.95 + focusSession.combo * 0.08);
      }
      renderFocusArena();
    });
    layer.append(btn);
  }

  const popup = $('focus-ping-popup');
  if (focusSession.activePing) {
    popup.hidden = false;
    $('ping-sender').textContent = `📱 ${focusSession.activePing.sender}`;
    $('ping-text').textContent = focusSession.activePing.text;
  } else {
    popup.hidden = true;
  }
}

function finishFocusMinigame() {
  if (!focusSession || !progress.run) return;
  const session = focusSession;
  closeAllMinigameOverlays();

  const res = settleFocusSession(progress.run, session);
  progress.stats.focusSessions += 1;

  analytics.track('life_action', {
    mode: progress.run.mode,
    action: 'focus_complete',
    choice: Math.min(39, res.orbsCaught),
    age: progress.run.age,
  });
  checkpointScores(true);
  sound.playSfx('birthday');
  renderer.spawnFloatingText(`+${res.intelGain} 🧠 INTEL!`, '#7dd3fc');

  const cashTxt = res.cashEarned > 0 ? ` · +$${fmt(res.cashEarned)}` : '';
  const summary = `🎯 Flow Complete: +${res.intelGain} Intel, +${res.academicGain} Academic${cashTxt} (${signed(res.socialsDelta)} Social)`;
  processTurnOutcome(res, summary);
}

// ============================================================================
// BOUNDED MODALS: INNER CIRCLE (+ PEACE BOBA!), SETTINGS/PAUSE, HELP, FINALE
// ============================================================================

function openModal(title, bodyEl, footerActions = []) {
  lastFocus = document.activeElement;
  $('modal-title').textContent = title;
  const body = $('modal-body');
  body.innerHTML = '';
  body.append(bodyEl);

  const footer = $('modal-footer');
  footer.innerHTML = '';
  for (const act of footerActions) {
    const btn = document.createElement('button');
    btn.type = 'button';
    if (act.id) btn.id = act.id;
    btn.className = act.primary ? 'btn-primary-lg' : 'btn-secondary-lg';
    btn.textContent = act.label;
    btn.addEventListener('click', act.onClick);
    footer.append(btn);
  }

  const dlg = $('modal');
  if (!dlg.open) dlg.showModal();
  updateAudioState();
}

function closeModal() {
  const dlg = $('modal');
  if (dlg.open) dlg.close();
  resultsModalOpen = false;
  updateAudioState();
  if (lastFocus && typeof lastFocus.focus === 'function') {
    lastFocus.focus();
  }
}

function openInnerCircleModal() {
  sound.unlockFromGesture();
  const run = progress.run;
  const wrap = document.createElement('div');

  if (!run) {
    wrap.innerHTML = `<p>Start a life to meet mutuals, send Peace Boba, unlock careers, and upgrade your home!</p>`;
    openModal('Inner Circle & Career', wrap, [{ label: 'Close', primary: true, onClick: () => closeModal() }]);
    return;
  }

  let html = `<div><span class="group-label">INNER CIRCLE MUTUALS &amp; CRUSHES (WALLET: $${fmt(run.money)})</span><div class="npc-grid" style="margin-top:6px">`;
  for (const npc of NPCS) {
    const met = isNpcMet(run, npc.key);
    const bond = run.npcs[npc.key] || 0;
    const tier = relationshipTier(bond);
    html += `
      <div class="info-card npc-card" style="border-color:${met ? npc.avatarColor : 'rgba(244,180,224,0.2)'}">
        <div class="npc-card-head">
          <canvas class="npc-portrait-canvas" data-portrait-npc="${npc.key}" data-portrait-met="${met ? '1' : '0'}" width="56" height="56" aria-hidden="true"></canvas>
          <div class="npc-head-copy">
            <strong>${met ? npc.name : `🔒 Meets at Age ${npc.unlockAge}`}</strong>
            <span class="npc-tier-pill" style="color:${tier.color}">${met ? `${bond}♥ · ${tier.label}` : 'Locked'}</span>
            <small style="color:#bae6fd">${npc.role}</small>
          </div>
        </div>
        <small style="color:#f9a8d4">${npc.vibe}</small>
        <small style="color:#e9d5ff">${npc.bio}</small>
        ${
          met && bond < 95
            ? `<button type="button" class="btn-secondary-lg" data-boba-npc="${npc.key}" style="padding:5px 9px;margin-top:4px;font-size:0.74rem" ${run.money < 35 && run.mode !== 'sandbox' ? 'disabled' : ''}>🧋 Gift Peace Boba ($35 · +16♥)</button>`
            : ''
        }
      </div>
    `;
  }
  html += `</div></div>`;

  if (run.age >= 18) {
    html += `<div style="margin-top:8px"><span class="group-label">CAREER TRACKS (SCHOOL GRIND PAYS OFF HERE!)</span><div class="career-list" style="margin-top:6px">`;
    for (const entry of eligibleCareers(run)) {
      const c = entry.career;
      const current = run.careerTrack === c.id;
      html += `
        <div class="info-card">
          <strong>${c.name} ${current ? `· ACTIVE (Lv ${run.careerLevel})` : ''}</strong>
          <small>Base ~$${fmt(c.basePay)}/yr · ${c.desc}</small>
          ${
            current
              ? `<small style="color:#6ee7b7">Currently employed here</small>`
              : entry.eligible || run.mode === 'sandbox'
                ? `<button type="button" class="btn-secondary-lg" data-join-career="${c.id}" style="padding:6px 10px;margin-top:4px">Switch Career</button>`
                : `<small style="color:#fecdd3">Needs: ${entry.missing}</small>`
          }
        </div>
      `;
    }
    html += `</div></div>`;

    html += `<div style="margin-top:8px"><span class="group-label">KAWAII RESIDENCE TIER</span><div class="career-list" style="margin-top:6px">`;
    for (const h of HOUSING_TIERS.slice(1)) {
      const current = run.housingTier === h.tier;
      html += `
        <div class="info-card">
          <strong>${h.name} ${current ? '· HOME' : ''}</strong>
          <small>Move-in $${fmt(h.upgradeCost)} · Rent $${fmt(h.upkeep)}/yr (+${h.happyBonus} Happy)</small>
          ${
            current
              ? `<small style="color:#6ee7b7">Current Home</small>`
              : `<button type="button" class="btn-secondary-lg" data-move-house="${h.tier}" style="padding:6px 10px;margin-top:4px" ${run.money < h.upgradeCost && h.tier > run.housingTier ? 'disabled' : ''}>Move Here ($${fmt(h.upgradeCost)})</button>`
          }
        </div>
      `;
    }
    html += `</div></div>`;
  } else {
    html += `<p style="color:#f9a8d4;margin:4px 0 0">💡 Studying hard before Age 18 builds <strong>Academic (${run.academic}/160 for Merit Scholarship + 2 Free 🎟️ Tickets!)</strong> and unlocks top-paying Research &amp; Finance careers!</p>`;
  }

  wrap.innerHTML = html;
  wrap.querySelectorAll('[data-portrait-npc]').forEach(cv => {
    renderNpcPortrait(cv, cv.dataset.portraitNpc, cv.dataset.portraitMet === '1');
  });

  wrap.querySelectorAll('[data-boba-npc]').forEach(btn => {
    btn.addEventListener('click', () => {
      const res = sendPeaceBoba(run, btn.dataset.bobaNpc);
      if (res.ok) {
        sound.playSfx('like', 1.25);
        renderer.spawnFloatingText(`🧋 +16♥ ${res.npc.name}!`, '#f9a8d4');
        showToast(res.message);
        updateHud();
        void persist();
        openInnerCircleModal();
      } else {
        showToast(res.message);
      }
    });
  });

  wrap.querySelectorAll('[data-join-career]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.joinCareer);
      const res = chooseCareer(run, id);
      if (res.ok) {
        sound.playSfx('money');
        analytics.track('life_action', {
          mode: run.mode,
          action: 'career_join',
          choice: id,
          age: run.age,
        });
        showToast(res.message);
        updateHud();
        renderLifeDock(res.message);
        void persist();
        openInnerCircleModal();
      } else {
        showToast(res.message);
      }
    });
  });

  wrap.querySelectorAll('[data-move-house]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tier = Number(btn.dataset.moveHouse);
      const res = upgradeHousing(run, tier);
      if (res.ok) {
        sound.playSfx('birthday');
        renderer.spawnBurst('celebrate');
        showToast(res.message);
        updateHud();
        renderLifeDock(res.message);
        void persist();
        openInnerCircleModal();
      } else {
        showToast(res.message);
      }
    });
  });

  openModal('👥 Inner Circle, Peace Boba & Career', wrap, [
    { label: 'Back to Life', primary: true, onClick: () => closeModal() },
  ]);
}

function openSettingsModal() {
  sound.unlockFromGesture();
  analytics.track('feature_used', { feature: 'settings' });

  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <label class="setting-row">
      <span>Master Audio Mute</span>
      <input type="checkbox" id="opt-mute" ${sound.prefs.muted ? 'checked' : ''}>
    </label>
    <label class="setting-row">
      <span>Music Volume (<strong id="lbl-music-vol">${Math.round(sound.prefs.music * 100)}%</strong>)</span>
      <input type="range" id="opt-music" min="0" max="100" value="${Math.round(sound.prefs.music * 100)}">
    </label>
    <label class="setting-row">
      <span>Sound Effects Volume (<strong id="lbl-sfx-vol">${Math.round(sound.prefs.sfx * 100)}%</strong>)</span>
      <input type="range" id="opt-sfx" min="0" max="100" value="${Math.round(sound.prefs.sfx * 100)}">
    </label>
    <label class="setting-row">
      <span>Kawaii Sparkles &amp; Heart Bursts</span>
      <input type="checkbox" id="opt-particles" ${progress.options.particles ? 'checked' : ''}>
    </label>
    <label class="setting-row">
      <span>Chibi Bounce &amp; Hair Sway</span>
      <input type="checkbox" id="opt-motion" ${progress.options.cameraMotion ? 'checked' : ''}>
    </label>
  `;

  wrap.querySelector('#opt-mute').addEventListener('change', e => {
    sound.setMuted(e.target.checked);
    updateAudioState();
  });
  wrap.querySelector('#opt-music').addEventListener('input', e => {
    const v = Number(e.target.value);
    wrap.querySelector('#lbl-music-vol').textContent = `${v}%`;
    sound.setMusicVolume(v / 100);
    updateAudioState();
  });
  wrap.querySelector('#opt-sfx').addEventListener('input', e => {
    const v = Number(e.target.value);
    wrap.querySelector('#lbl-sfx-vol').textContent = `${v}%`;
    sound.setSfxVolume(v / 100);
    sound.playSfx('action');
  });
  wrap.querySelector('#opt-particles').addEventListener('change', e => {
    progress.options.particles = e.target.checked;
    void persist();
  });
  wrap.querySelector('#opt-motion').addEventListener('change', e => {
    progress.options.cameraMotion = e.target.checked;
    void persist();
  });

  const actions = [
    { label: playing ? 'Resume Life' : 'Close', primary: true, onClick: () => closeModal() },
  ];
  if (playing) {
    actions.push({
      label: 'Title Screen',
      onClick: () => {
        closeModal();
        checkpointScores(true);
        void persist();
        playing = false;
        activeDm = null;
        $('dm-popup').hidden = true;
        closeAllMinigameOverlays();
        $('life-dock').hidden = true;
        $('title-screen').hidden = false;
        updateTitleUI();
        updateHud();
        updateAudioState();
      },
    });
  }

  openModal(playing ? 'Paused & Settings' : 'Settings', wrap, actions);
}

function openHelpModal() {
  sound.unlockFromGesture();
  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div class="info-card">
      <strong>👶 Growing Up, Aura Streaks &amp; Era Quests (3 Turns = 1 Year)</strong>
      <small>Keep Happiness healthy to build a <strong>🔥 ×2.5 Aura Streak</strong>! Clear <strong>🎁 Era Quests</strong> in the status strip to earn free <strong>🎟️ Blind-Box Capsule Tickets</strong> for rare Harajuku fashion. Studying hard sacrifices short-term cash &amp; parties now—but unlocks scholarships &amp; 2.5× career paychecks at 18+!</small>
    </div>
    <div class="info-card">
      <strong>👕 Mirror Check · 📱 FeedCraft · 🎯 Notification Storm · 💬 Live DMs</strong>
      <small>Watch chibi <strong>Chloe</strong> &amp; <strong>Maya</strong> react live as you balance Comfort vs. Drip! Time the FYP wave &amp; clap back in comments for <strong>✓ Verified</strong> status (watch out—spicy posts build a Digital Footprint that can resurface!). Catch ⭐ Stars &amp; 🧋 Boba while dodging 💀 Doomscroll Skulls!</small>
    </div>
    <div class="info-card">
      <strong>⌨️ Quick Keys</strong>
      <small><code>1</code>–<code>5</code> Turn Actions · <code>D</code> Dress-Up · <code>F</code> Social Feed · <code>G</code> Focus Game · <code>K</code> Gacha Capsule · <code>C</code> Inner Circle · <code>M</code> Mute · <code>Esc</code> Pause.</small>
    </div>
  `;
  openModal('How to Play — Main Character', wrap, [
    { label: 'Let’s Glow!', primary: true, onClick: () => closeModal() },
  ]);
}

function openLifeFinaleModal(finalRun, reason, arch) {
  resultsModalOpen = true;
  activeDm = null;
  $('dm-popup').hidden = true;
  closeAllMinigameOverlays();
  $('life-dock').hidden = true;

  const rec = recordsFromState(progress);
  const wrap = document.createElement('div');
  const badgeHtml = arch.earned.length
    ? arch.earned.map(a => `<span class="trend-chip">✦ ${a.name}</span>`).join(' ')
    : `<span class="trend-chip">✦ ${arch.headline}</span>`;

  wrap.innerHTML = `
    <div class="viral-banner">
      <strong>🎬 LIFE WRAPPED — ${arch.headline.toUpperCase()}</strong>
      <span>${reason}</span>
      <div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:5px">${badgeHtml}</div>
    </div>
    <div class="stats-summary-grid">
      <div class="info-card"><span>Final Aura Score</span><strong style="font-size:1.15rem;color:#fde047">${fmt(finalRun.score)} pts</strong></div>
      <div class="info-card"><span>Years Lived</span><strong>${finalRun.age} Years</strong></div>
      <div class="info-card"><span>Peak Social Feed</span><strong>${fmt(finalRun.peakFollowers)} Followers</strong></div>
      <div class="info-card"><span>Lifetime Earnings</span><strong>$${fmt(finalRun.lifetimeEarned)}</strong></div>
      <div class="info-card"><span>Final Vibe</span><strong>${finalRun.stats.conformity}% (${finalRun.stats.conformity <= 40 ? 'Authentic Icon' : 'Trend Insider'})</strong></div>
      <div class="info-card"><span>All-Time Best</span><strong>${fmt(rec.score)} pts</strong></div>
    </div>
  `;

  openModal('Main Character — Life Wrapped', wrap, [
    {
      label: 'Title Screen',
      onClick: () => {
        closeModal();
        playing = false;
        $('title-screen').hidden = false;
        updateTitleUI();
        updateHud();
        updateAudioState();
      },
    },
    {
      id: 'btn-reincarnate',
      label: '✨ Live Another Life (Age 0)',
      primary: true,
      onClick: () => {
        closeModal();
        startNewLife();
      },
    },
  ]);
}

function openLeaderboards() {
  sound.unlockFromGesture();
  if (rankings) {
    analytics.track('feature_used', { feature: 'leaderboard' });
    rankings.open('main-character');
  } else {
    showToast('Leaderboards connect automatically on the More AI Slop arcade.');
  }
}

// ============================================================================
// EVENT LISTENERS & KEYBOARD SHORTCUTS
// ============================================================================

$('btn-play').addEventListener('click', () => {
  if (progress.run) resumeSavedLife();
  else startNewLife();
});
$('btn-fresh-life').addEventListener('click', () => startNewLife());
$('btn-title-ranks').addEventListener('click', () => openLeaderboards());
$('btn-title-help').addEventListener('click', () => openHelpModal());
$('btn-title-fit')?.addEventListener('click', () => {
  sound.unlockFromGesture();
  titleOutfitIdx = (titleOutfitIdx + 1) % TITLE_PREVIEW_OUTFITS.length;
  sound.playSfx('equip', 1.05 + (titleOutfitIdx % 4) * 0.05);
});

document.querySelectorAll('input[name="life-mode"]').forEach(el => {
  el.addEventListener('change', () => {
    if (MODES.includes(el.value)) {
      sound.unlockFromGesture();
      progress.mode = el.value;
      void persist();
    }
  });
});

$('btn-gacha').addEventListener('click', () => openGachaCapsuleModal());
$('btn-circle').addEventListener('click', () => openInnerCircleModal());
$('btn-dress-hud').addEventListener('click', () => openDressStudio());
$('btn-feed-hud').addEventListener('click', () => openFeedStudio());
$('btn-ranks').addEventListener('click', () => openLeaderboards());
$('btn-help').addEventListener('click', () => openHelpModal());
$('btn-pause').addEventListener('click', () => openSettingsModal());

$('btn-dm-dismiss').addEventListener('click', () => {
  activeDm = null;
  $('dm-popup').hidden = true;
});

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

$('btn-dilemma-left').addEventListener('click', () => handleDilemmaChoice('left'));
$('btn-dilemma-right').addEventListener('click', () => handleDilemmaChoice('right'));

// FeedCraft & Interactive Comment Section Bonus
$('btn-feed-close').addEventListener('click', () => closeAllMinigameOverlays());
$('btn-publish-post').addEventListener('click', () => executePublishPost());
document.querySelectorAll('[data-comment-tactic]').forEach(btn => {
  btn.addEventListener('click', () => {
    if (!progress.run || feedDraft.commentBonusUsed) return;
    feedDraft.commentBonusUsed = true;
    const res = interactWithTopComment(progress.run, btn.dataset.commentTactic);
    $('comment-duel-box').hidden = true;
    if (res.ok) {
      sound.playSfx('viral');
      $('comment-duel-receipt').textContent = res.note;
      $('comment-duel-receipt').hidden = false;
      updateHud();
      void persist();
    }
  });
});
$('btn-feed-done').addEventListener('click', () => {
  closeAllMinigameOverlays();
  if (feedDraft.pendingOutcome) {
    const out = feedDraft.pendingOutcome;
    feedDraft.pendingOutcome = null;
    processTurnOutcome(out, `📱 Posted ${out.subject.label}: ${fmt(out.likes)} likes (${signed(out.followerDelta)} followers)`);
  }
});

// Mirror Check Dress-Up & Salon controls
$('btn-dress-close').addEventListener('click', () => closeAllMinigameOverlays());
$('dress-occasion-select').addEventListener('change', e => {
  dressState.occasionId = Number(e.target.value);
  renderDressStudio();
});
$('dress-hair-select').addEventListener('change', e => {
  dressState.draftHairStyle = Number(e.target.value);
  sound.playSfx('equip', 1.15);
  renderer.triggerPose('peace', 0.6);
});
document.querySelectorAll('.slot-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    dressState.slot = tab.dataset.slot;
    sound.playSfx('action', 1.05);
    renderDressStudio();
  });
});
$('btn-spin-left').addEventListener('click', () => {
  sound.playSfx('like', 1.2);
  renderer.spawnBurst('celebrate');
});
$('btn-dress-gacha').addEventListener('click', () => openGachaCapsuleModal());
$('btn-step-out').addEventListener('click', () => executeStepOut());
$('btn-dress-done').addEventListener('click', () => {
  closeAllMinigameOverlays();
  if (dressState.pendingOutcome) {
    const out = dressState.pendingOutcome;
    dressState.pendingOutcome = null;
    processTurnOutcome(out, `👕 Stepped out for ${out.occasion.title} (Comfort ${out.fit.comfort} · Drip ${out.fit.fashion})`);
  }
});

// Notification Storm Focus controls
$('btn-focus-close').addEventListener('click', () => closeAllMinigameOverlays());
document.querySelectorAll('[data-tap-lane]').forEach(btn => {
  btn.addEventListener('click', () => {
    if (!focusSession) return;
    const lane = Number(btn.dataset.tapLane);
    const hit = catchFocusOrb(focusSession, lane);
    if (hit) {
      sound.playSfx(hit === 'boba' ? 'gacha' : 'focus', 0.92 + focusSession.combo * 0.1);
      renderFocusArena();
    }
  });
});
$('btn-ping-reply').addEventListener('click', () => {
  if (handleFocusPing(focusSession, 'reply')) {
    sound.playSfx('like', 1.1);
    renderFocusArena();
  }
});
$('btn-ping-mute').addEventListener('click', () => {
  if (handleFocusPing(focusSession, 'mute')) {
    sound.playSfx('action', 0.85);
    renderFocusArena();
  }
});

$('modal-close').addEventListener('click', () => closeModal());
$('modal').addEventListener('cancel', e => {
  e.preventDefault();
  closeModal();
});

worldCanvas.addEventListener('pointerdown', () => {
  sound.unlockFromGesture();
  renderer.triggerPose('peace', 0.75);
});

window.addEventListener('keydown', e => {
  if (platformPaused || privacyPaused) return;
  if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || e.target instanceof HTMLTextAreaElement) {
    return;
  }

  if ($('modal').open) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
    }
    return;
  }

  if (e.key.toLowerCase() === 'm' && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    sound.unlockFromGesture();
    sound.toggleMute();
    updateAudioState();
    return;
  }

  if (!$('focus-overlay').hidden && focusSession) {
    if (['1', '2', '3'].includes(e.key)) {
      e.preventDefault();
      const hit = catchFocusOrb(focusSession, Number(e.key) - 1);
      if (hit) {
        sound.playSfx(hit === 'boba' ? 'gacha' : 'focus', 0.92 + focusSession.combo * 0.1);
        renderFocusArena();
      }
    } else if (e.key.toLowerCase() === 'r') {
      e.preventDefault();
      if (handleFocusPing(focusSession, 'reply')) {
        sound.playSfx('like', 1.1);
        renderFocusArena();
      }
    } else if (e.key.toLowerCase() === 'd') {
      e.preventDefault();
      if (handleFocusPing(focusSession, 'mute')) {
        sound.playSfx('action', 0.85);
        renderFocusArena();
      }
    }
    return;
  }

  if (!$('feed-overlay').hidden) {
    if (e.key === 'Escape' && !feedDraft.settled) {
      e.preventDefault();
      closeAllMinigameOverlays();
    } else if (e.key === ' ' && !feedDraft.settled) {
      e.preventDefault();
      executePublishPost();
    }
    return;
  }

  if (!$('dress-overlay').hidden) {
    if (e.key === 'Escape' && !dressState.settled) {
      e.preventDefault();
      closeAllMinigameOverlays();
    }
    return;
  }

  if (!playing || !progress.run || !$('title-screen').hidden) return;

  if (e.key === 'Escape' || e.key.toLowerCase() === 'p') {
    e.preventDefault();
    openSettingsModal();
    return;
  }

  if (progress.run.dilemma > 0) {
    if (e.key === '1') {
      e.preventDefault();
      handleDilemmaChoice('left');
    } else if (e.key === '2') {
      e.preventDefault();
      handleDilemmaChoice('right');
    }
    return;
  }

  if (['1', '2', '3', '4', '5'].includes(e.key)) {
    const cards = $('action-grid').querySelectorAll('.action-card:not(.minigame-card)');
    const target = cards[Number(e.key) - 1];
    if (target && !target.disabled) {
      e.preventDefault();
      target.click();
    }
  } else if (e.key.toLowerCase() === 'd') {
    e.preventDefault();
    openDressStudio();
  } else if (e.key.toLowerCase() === 'f') {
    e.preventDefault();
    openFeedStudio();
  } else if (e.key.toLowerCase() === 'g') {
    e.preventDefault();
    openFocusMinigame();
  } else if (e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openGachaCapsuleModal();
  } else if (e.key.toLowerCase() === 'c') {
    e.preventDefault();
    openInnerCircleModal();
  } else if (e.key.toLowerCase() === 'h') {
    e.preventDefault();
    openHelpModal();
  }
});

// Focus / Blur / Visibility & Shared Privacy Panel Silence
const handleFocusChange = () => {
  if (document.hidden) windowFocused = false;
  updateAudioState();
  if ((document.hidden || !windowFocused) && playing) {
    checkpointScores(false);
    void persist();
  }
};
document.addEventListener('visibilitychange', handleFocusChange);
window.addEventListener('blur', () => {
  windowFocused = false;
  handleFocusChange();
});
window.addEventListener('focus', () => {
  windowFocused = true;
  updateAudioState();
});
window.addEventListener('pagehide', () => checkpointScores(false));

const privacyPoll = setInterval(() => {
  const host = document.querySelector('[data-arcade-analytics]');
  const panel = host?.shadowRoot?.querySelector('.consent-panel');
  const next = Boolean(panel && (panel.classList.contains('open') || getComputedStyle(panel).display !== 'none') && !panel.hidden);
  if (next !== privacyPaused) {
    privacyPaused = next;
    updateAudioState();
  }
}, 220);
window.addEventListener('beforeunload', () => clearInterval(privacyPoll));

function resizeStage() {
  const rect = $('app-shell').getBoundingClientRect();
  renderer.resize(rect.width || window.innerWidth, rect.height || window.innerHeight);
}
new ResizeObserver(() => resizeStage()).observe($('app-shell'));
window.addEventListener('resize', resizeStage);

// ============================================================================
// MAIN 60FPS ANIMATION LOOP
// ============================================================================

let lastTime = performance.now();
let focusUiAccum = 0;

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;
  bgTime += dt;

  if (!$('title-screen').hidden) {
    renderTitleChibiPreview(bgTime);
  }

  if (!$('feed-overlay').hidden && !feedDraft.settled && active()) {
    feedDraft.cursorPos += feedDraft.cursorDir * dt * 0.88;
    if (feedDraft.cursorPos >= 0.96) {
      feedDraft.cursorPos = 0.96;
      feedDraft.cursorDir = -1;
    } else if (feedDraft.cursorPos <= 0.04) {
      feedDraft.cursorPos = 0.04;
      feedDraft.cursorDir = 1;
    }
    $('timing-cursor').style.left = `${feedDraft.cursorPos * 100}%`;
    renderFeedPostPreview($('feed-preview-canvas'), progress.run, {
      subjectId: feedDraft.subjectId,
      filterId: feedDraft.filterId,
      time: bgTime,
    });
  }

  if (!$('focus-overlay').hidden && focusSession) {
    renderFocusHighway($('focus-bg-canvas'), focusSession, bgTime);
    if (active()) {
      stepFocusSession(focusSession, dt);
      focusUiAccum += dt;
      if (focusSession.finished) {
        finishFocusMinigame();
      } else if (focusUiAccum >= 0.05) {
        focusUiAccum = 0;
        renderFocusArena();
      }
    }
  }

  const inDress = !$('dress-overlay').hidden;
  const cameraMode = inDress ? 'dress' : !$('feed-overlay').hidden ? 'feed' : 'room';

  renderer.render(progress, {
    time: progress.options.cameraMotion ? bgTime : 0,
    cameraMode,
    draftOutfit: inDress ? dressState.draftOutfit : null,
    draftHairStyle: inDress ? dressState.draftHairStyle : null,
    previewStyle: selectedAvatarStyle,
    previewHair: selectedHairStyle,
    judges: inDress ? dressState.liveJudges : [],
    particles: progress.options.particles,
  });
}

// ============================================================================
// QA & DIAGNOSTIC HOOKS
// ============================================================================

export function inspect() {
  const run = progress.run;
  return {
    renderer: renderer.kind,
    playing,
    active: active(),
    identityLoading,
    mode: run?.mode || progress.mode,
    age: run?.age ?? null,
    turn: run?.turn ?? null,
    stage: run ? stageForAge(run.age).key : 'title',
    hairStyle: run?.hairStyle ?? selectedHairStyle,
    streak: run?.streak ?? 0,
    tickets: run?.tickets ?? 0,
    questsClaimed: run?.questsClaimed ?? 0,
    footprint: run?.footprint ?? 0,
    stats: run ? { ...run.stats } : null,
    money: run?.money ?? 0,
    lifetimeEarned: run?.lifetimeEarned ?? 0,
    followers: run?.followers ?? 0,
    peakFollowers: run?.peakFollowers ?? 0,
    academic: run?.academic ?? 0,
    careerTrack: run?.careerTrack ?? 0,
    careerLevel: run?.careerLevel ?? 0,
    housingTier: run?.housingTier ?? 0,
    outfit: run ? { ...run.outfit } : null,
    npcs: run ? { ...run.npcs } : null,
    dilemma: run?.dilemma ?? 0,
    score: run?.score ?? 0,
    records: recordsFromState(progress),
    saveState: saves?.state?.kind || 'guest',
    overlays: {
      title: !$('title-screen').hidden,
      feed: !$('feed-overlay').hidden,
      dress: !$('dress-overlay').hidden,
      focus: !$('focus-overlay').hidden,
      modal: $('modal').open,
    },
    audio: {
      unlocked: sound.unlocked,
      muted: sound.prefs.muted,
      music: sound.prefs.music,
      sfx: sound.prefs.sfx,
      track: sound.track,
      loopRunning: Boolean(sound.loopTimer),
      activeVoices: sound.activeVoices,
    },
  };
}

export function renderAudioDiagnostic() {
  return sound.renderDiagnosticSample(2.0);
}

export function advanceToAgeForQA(targetAge = 15, grantCash = 300) {
  if (!progress.run) startNewLife();
  let guard = 0;
  while (progress.run && progress.run.age < targetAge && guard < 600) {
    guard++;
    if (progress.run.dilemma > 0) {
      resolveDilemma(progress.run, 'right');
    }
    const acts = availableActionsForRun(progress.run);
    const chosen =
      progress.run.burnout === 1 || progress.run.stats.happiness < 55
        ? acts.find(a => a.clearsBurnout && (a.moneyDelta || 0) >= 0) || acts.find(a => a.clearsBurnout) || acts[0]
        : acts.find(a => (a.moneyDelta || 0) >= 0) || acts[0];
    performLifeAction(progress.run, chosen.id);
  }
  if (progress.run) {
    progress.run.burnout = 0;
    progress.run.stats.happiness = Math.max(74, progress.run.stats.happiness);
    if (grantCash > 0) {
      progress.run.money += grantCash;
      progress.run.lifetimeEarned += grantCash;
    }
  }
  if (progress.run?.dilemma > 0) {
    resolveDilemma(progress.run, 'right');
  }
  updateHud();
  renderLifeDock(`Advanced to Age ${progress.run?.age} for QA.`);
  updateAudioState();
  void persist();
  return inspect();
}

// Bootstrap
resizeStage();
updateTitleUI();
updateHud();
updateAudioState();
analytics.loaded();
void connectPlatform();
requestAnimationFrame(frame);
