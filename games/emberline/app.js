import {
  beginAim,
  aimKey,
  aimStep,
  tag,
  fire,
  rounds,
  payload,
  supplies,
  supplyReady,
  takeSupply,
} from './lockshot.js';
import { useSkill, power, live, carIndex, progress, onTarget, signText } from './crew.js';
import {
  trades,
  tools,
  junction,
  switchLine,
  routes,
  routeId,
  connections,
  links,
  discover,
  shunt,
  prepare,
  specs,
  pairing,
  speedName,
  bossPlan,
} from './railway.js';
import { waves, introduction } from './waves.js';
import { attackName } from './guardians.js';
import { banner, paintStation } from './stations.js';
import { createGameAnalytics } from './arcade-sdk.js';
import { migrate, emptyState, validState, mergeRecords, mergeAllTime, recordsFromState } from './progress.js';
import {
  catalog,
  engines,
  research,
  relics,
  regions,
  region,
  bosses,
  cap,
  hull,
  techPrice,
  study,
  purchase,
  canSalvage,
  refundPrice,
  repairPrice,
  upgradePrice,
  choices,
  claim,
  embark,
  departure,
  tick,
  send,
  cast,
  records,
  settle,
  carX,
  strikeSafe,
} from './train.js';
import { ready } from './art.js';
import { scene } from './scene.js';
import { preview } from './sprites.js';
import { mix, unlock, cue, updateAudio, saveMix } from './audio.js';
import { Lesson } from './lesson.js';
import { icon } from './icons.js';

const $ = (id) => document.getElementById(id),
  panel = $('panel'),
  renderer = scene($('scene'));
const fmt = (n) => n.toLocaleString('en-US');
const cinders = (n) => n + (n === 1 ? ' cinder' : ' cinders');
let s = emptyState(),
  f = null,
  lesson = null,
  practiced = false,
  artLoaded = false,
  identityLoading = true,
  resetting = false,
  platform = false,
  privacy = false;
let view = '',
  selectedSlot = -1,
  sceneTime = 0,
  nextFrame = 0,
  tab = 0,
  rankings,
  scores,
  saveState = '',
  notice = '',
  noticeUntil = 0;
let difficulty = 0,
  keys = new Set(),
  returnFocus;
export let saves;
const fallbackKey = 'emberline:offline-guest:v1';
const modes = ['crossing', 'express'];
const foreground = () =>
  !document.hidden &&
  document.hasFocus() &&
  !platform &&
  !privacy &&
  artLoaded &&
  !identityLoading &&
  !resetting;
const active = () => Boolean(f && !f.end && !view && foreground());
const analytics = createGameAnalytics({
  gameId: 'emberline',
  isPlaying: active,
  mode: () => modes[f?.r.difficulty ?? s.run?.difficulty ?? difficulty],
});
const track = (action, choice) => analytics.track('rail_action', { action, choice });
const feature = (feature) => analytics.track('feature_used', { feature });
const sample = () =>
  identityLoading || resetting ? null : mergeAllTime(recordsFromState(s), f ? records(f) : null);
function checkpoint() {
  if (!identityLoading && !resetting) void scores?.checkpoint({ immediate: true });
}
function persist() {
  if (identityLoading || resetting || !validState(s)) return;
  if (saves) return saves.stage(s).catch(() => status({ kind: 'storage-error' }));
  try {
    localStorage.setItem(fallbackKey, JSON.stringify(s));
  } catch {
    status({ kind: 'storage-error' });
  }
}
function status(state) {
  saveState = state.kind;
  $('status').textContent =
    {
      local: 'Saved on device',
      queued: 'Save queued',
      synced: 'Cloud synced',
      sending: 'Saving…',
      choice: 'Choose save in Account',
      conflict: 'Save conflict • Account',
      unsupported: 'Update required',
      unverified: 'Verify to sync',
      loading: 'Loading…',
      'session-only': 'Session only',
      'storage-error': 'Storage unavailable',
      offline: saves?.uid ? 'Offline • sync pending' : 'Offline guest',
      error: 'Sync unavailable',
    }[state.kind] || 'Sync pending';
}
function audio() {
  updateAudio(foreground(), active(), f ? region(f.r.wave) : 0, f?.tempo);
  $('mute').innerHTML = icon(mix.muted ? 'silent' : 'sound');
  $('mute').setAttribute('aria-label', mix.muted ? 'Unmute audio' : 'Mute audio');
}
function resetInput() {
  keys.clear();
  if (f) f.aim = null;
}
function overlay(open) {
  platform = open;
  resetInput();
  audio();
  if (open) checkpoint();
  else
    queueMicrotask(() => {
      if (active()) $('scene').focus({ preventScroll: true });
    });
}
function restore(snapshot) {
  resetInput();
  f = null;
  difficulty = 0;
  practiced = false;
  s = validState(snapshot) ? migrate(snapshot) : emptyState();
  home();
}
async function connect() {
  let local;
  try {
    local = JSON.parse(localStorage.getItem(fallbackKey));
  } catch {}
  try {
    const sdk = await import('./arcade-sdk.js');
    saves = sdk.createGameSaves({
      gameId: 'emberline',
      schemaVersion: 1,
      validate: validState,
      merge: mergeRecords,
      onStatus: status,
      onApply: restore,
      onIdentity: (state) => {
        identityLoading = state.loading;
        restore(state.snapshot);
      },
    });
    scores = sdk.createGameScores({ saves, sample, isPlaying: active });
    sdk.mountGameMenu({
      gameId: 'emberline',
      title: 'Emberline',
      accountApi: saves.auth,
      saves,
      onOpenChange: overlay,
      hasActiveRun: () => !!f && !f.end,
      beforeNavigate: async () => {
        checkpoint();
        await saves.serial;
        await saves.flush();
      },
      progress: {
        reset: async () => {
          checkpoint();
          resetting = true;
          audio();
          await saves.serial;
          await saves.reset(emptyState());
          if (!saves.uid)
            try {
              localStorage.removeItem(fallbackKey);
            } catch {}
          restore(null);
          feature('progress_reset');
        },
      },
      saveHint: 'Your workshop, train and wave entry travel together. Reloading starts the wave again.',
      saveSummary: (v) =>
        v
          ? 'Wave ' + (v.run?.wave || '—') + ' · ' + cinders(v.cinders) + ' · ' + fmt(v.best.score) + ' points'
          : 'No crossing',
      saveDetails: 'Station purchases and wave departures save automatically. Account records survive resets.',
      formatAllTime: (v) =>
        fmt(v.score || 0) +
        ' points · ' +
        (v.wave || 0) +
        ' waves · ' +
        (v.combo || 0) +
        ' chain · ' +
        (v.rescues || 0) +
        ' fires',
      resetDescription:
        'Clear the train, workshop, and local records. Audio settings and signed-in account bests stay.',
      resetScope: () =>
        saves.uid ? 'Emberline progress in my account' : 'Emberline guest progress on this device',
    });
    rankings = sdk.mountLeaderboards({
      games: [{ id: 'emberline', title: 'Emberline', hostingPath: '/emberline/' }],
      loadSummary: () => saves.auth.leaderboardSummary(),
      loadBoard: (id) => saves.auth.leaderboard(id),
      onOpenChange: overlay,
    });
    await saves.open(validState(local) ? local : null);
    if (validState(local) && saves.durable && validState(saves.guest?.snapshot)) {
      try {
        localStorage.removeItem(fallbackKey);
      } catch {}
    }
  } catch {
    identityLoading = false;
    saves = null;
    scores = null;
    restore(local);
    status({ kind: 'offline' });
  }
}

for (const el of document.querySelectorAll('[data-icon]'))
  el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon));

const pictures = new Map();
function picture(c, model = s.engine) {
  const id = [model, c.type, c.rank, c.path].join('-');
  if (!pictures.has(id)) pictures.set(id, preview(c, model));
  return '<img alt="" src="' + pictures.get(id) + '">';
}
function button(action, text, style = '', disabled = false, i = '', path = 0) {
  return (
    '<button data-action="' +
    action +
    '" class="' +
    style +
    '" data-i="' +
    i +
    '" data-path="' +
    path +
    '" ' +
    (disabled ? 'disabled' : '') +
    '>' +
    text +
    '</button>'
  );
}
const primary = (a, t) => button(a, t, 'primary');
function modal(name, eyebrow, title, body, footer = '', wide = false, refresh = false) {
  resetInput();
  const content = $('content'),
    scroll = refresh ? content.scrollTop : 0;
  const focus = refresh ? document.activeElement : null;
  if (!panel.open) returnFocus = document.activeElement;
  if (view !== name) sceneTime = 0;
  view = name;
  nextFrame = 0;
  panel.dataset.view = view;
  panel.classList.toggle('wide', wide);
  $('eyebrow').textContent = eyebrow;
  $('heading').textContent = title;
  content.innerHTML = body;
  $('buttons').innerHTML = footer;
  if (!panel.open) panel.showModal();
  const match =
    focus &&
    [...content.querySelectorAll('button')].find(
      (el) => el.dataset.action === focus.dataset.action && el.dataset.i === focus.dataset.i && !el.disabled,
    );
  (match || $('buttons').querySelector('.primary') || $('close')).focus({ preventScroll: true });
  content.scrollTop = scroll;
  audio();
}
function hide() {
  resetInput();
  view = '';
  if (panel.open) {
    panel.close();
    returnFocus?.focus?.({ preventScroll: true });
  }
  audio();
}
function updateTitle() {
  const first = !practiced && !s.runs && !s.run;
  $('practice').hidden = $('quickGuide').hidden = !first;
  $('manual').hidden = first;
  $('play').className = first ? 'secondary' : 'primary';
  $('play').innerHTML = icon('play') + (s.run ? 'Resume' : 'Depart');
  $('practice').disabled = $('play').disabled = !artLoaded || identityLoading || resetting;
  $('game').classList.toggle('loading', !artLoaded || identityLoading);
  $('record').innerHTML = icon('cup') + (s.best.score ? 'Best ' + fmt(s.best.score) : 'Records');
}
function home() {
  if (lesson) closePractice();
  if (f) checkpoint();
  f = null;
  resetInput();
  $('hud').hidden = $('pause').hidden = true;
  $('settings').hidden = $('title').hidden = false;
  updateTitle();
  hide();
}
function line(title, value) {
  return '<div class="line">' + title + '<strong>' + value + '</strong></div>';
}
function workshop(refresh = false) {
  const lock = !!s.run;
  let html =
    '<p class="caption">' +
    (lock
      ? 'Finish your crossing to change engines and research upgrades.'
      : 'Earn cinders by clearing waves. Research lasts across every crossing.') +
    '</p>';
  html +=
    '<div class="tabs">' +
    button('crew', icon('tools') + ' ' + trades[s.trade][0] + ' • Engineer training') +
    '</div>';
  html +=
    '<div class="grid">' +
    engines
      .map(
        ([name, desc, req], i) =>
          '<div class="tile">' +
          picture({ type: 0 }, i) +
          '<h3>' +
          name +
          '</h3><p>' +
          desc +
          '</p>' +
          button(
            'engine',
            s.best.wave < req ? 'Clear wave ' + req : s.engine === i ? 'Selected' : 'Choose',
            s.engine === i ? 'chosen' : '',
            s.best.wave < req || lock || s.engine === i,
            i,
          ) +
          '</div>',
      )
      .join('') +
    '</div>';
  html +=
    '<p class="caption">Permanent upgrades</p><div class="grid">' +
    research
      .map(([name, desc], i) => {
        const tier = s.tech[i],
          price = techPrice(tier);
        return (
          '<div class="tile"><h3>' +
          name +
          ' <span>' +
          tier +
          '/4</span></h3><p>' +
          desc +
          ' per rank</p>' +
          button(
            'research',
            tier >= 4 ? 'Max rank' : icon('gem') + cinders(price),
            '',
            lock || tier >= 4 || price > s.cinders,
            i,
          ) +
          '</div>'
        );
      })
      .join('') +
    '</div>';
  if (s.best.wave === 12 && !lock)
    html +=
      '<p>Express has fiercer swarms, 60% more points and an extra cinder per wave.</p><div class="tabs">' +
      modes
        .map((name, i) =>
          button('mode', i ? 'Express' : 'Crossing', difficulty === i ? 'chosen' : '', false, i),
        )
        .join('') +
      '</div>';
  modal(
    'workshop',
    cinders(s.cinders),
    'Workshop',
    html,
    button('back', 'Back') + primary('play', lock ? 'Resume' : 'Depart'),
    true,
    refresh,
  );
}
function guide() {
  modal(
    'guide',
    'Crew handbook',
    'Field guide',
    '<div class="stack">' +
      '<h3>Keep the train rolling</h3><p>Survive 12 waves. If the locomotive or all trailing cars go dark, your crossing ends. Cars fire automatically. Tap an enemy to focus automatic fire on it for 20% more damage.</p>' +
      '<h3>Lockshot</h3><p>Tap a drone or press <b>Q</b> to shoot from the engineer’s car. Hold and sweep across up to three drones, then release. Hold Q for automatic locks. Time slows as you aim. Tag all three for 30% more damage. Lockshot reloads in four seconds. You can still focus a drone during reload.</p>' +
      '<p>The engineer loads ammo from the car underfoot. A disabled car gives the basic push shot.</p>' +
      rounds
        .map(
          ([name, description], i) =>
            '<p><b>' + catalog[i][0] + ' · ' + name + '</b> — ' + description + '.</p>',
        )
        .join('') +
      '<h3>Field supplies</h3><p>After three kills, choose one of two supplies with a tap or <b>1 / 2</b>. The offer waits while a warning needs attention. Take scrap for the station or support through the rest of this wave. In wave one the offer follows the lightning strike.</p>' +
      '<h3>Rival trains</h3><p>In waves 5, 8 and 11, swipe across the three orange targets on the upper train or hold <b>Q</b>. Each rack you disable cancels one missile and pays 5 scrap. Get all three with one shot for 10 more. Flux Burst can block any missiles left.</p>' +
      '<h3>Drive the train</h3><p>Use the throttle or <b>W / S</b> to shift forward or back. Fast scores 20% more per foe. Slow helps your engineer work 40% faster. When the red lightning mark appears, change speed to pull the targeted car clear. Moving clear earns 6 scrap and cuts 3 seconds off Burst. Dodging lightning charges your next Lockshot for extra damage and two lightning jumps. Guarding blocks the strike without a dodge bonus.</p>' +
      '<h3>Send the engineer</h3><p>Tap any car or its portrait to walk over and work. Or walk with <b>A / D</b> or arrow keys, then hold <b>Space</b>. Douse fires first, repair damage next, then boost a healthy car. Work on the engine to recharge Burst faster.</p>' +
      '<h3>Leaks and ice</h3><p>Tap the car with a timer to seal its leak for 10 scrap. Ignoring it hits the engine. A snowflake marks a jammed car. Send your engineer there to free it. Repairs also rebuild disabled cars. A fully shielded hit cannot start a fire.</p>' +
      '<h3>Engineer kit & flux</h3><p>Press <b>E</b> for ' +
      trades[s.trade][1] +
      ' (30 flux). ' +
      trades[s.trade][3] +
      ' Select training in Workshop. <b>R</b> uses the current car’s power for 40 flux. Flux builds as you drive. Dodges and service jobs refill it.</p>' +
      '<h3>Track signals</h3><p>Choose a route at each junction. Reach the marked speed early. Hold it for the final 0.8s to earn the reward. Braking takes longer on ice. A marked boss attack can be dodged by shifting speed. Tap its glowing module to disable the extra attack.</p>' +
      '<h3>Flux discharge</h3><p>Press <b>F</b> or Flux Burst to push foes back, hurt the swarm and block strikes for 1.5 seconds. Use <b>Esc</b> to pause.</p>' +
      '<h3>Read the sky</h3><p>From wave 4, watch for a ring filling around a bomber or siphon. Focus it before it fires. Bombers start fires. Siphons drain 20 shield and delay Burst by 1.5 seconds.</p>' +
      '<h3>Build a railway</h3><p>Stops restore 18 hull per car, with at least 40% hull on departure or 60% after a guardian. Spend scrap on repairs and new cars. Rank 3 opens a choice of two specializations. Every third wave brings a boss. Pick a relic after defeating it. Cinders stay with you for permanent upgrades.</p>' +
      '<p>Your train saves at stations and departures. Reloading restarts the wave.</p></div>',
    button('back', 'Got it') + primary('practice', 'Try walkthrough'),
  );
}
function practice() {
  resetInput();
  view = 'practice';
  if (panel.open) panel.close();
  lesson = new Lesson();
  $('hud').hidden =
    $('title').hidden =
    $('quickGuide').hidden =
    $('settings').hidden =
    $('pause').hidden =
      true;
  $('lesson').hidden = false;
  audio();
  showStep();
}
function showStep() {
  const { title, text, hint, options } = lesson.page;
  const done = lesson.step === 'done';
  if (done) practiced = true;
  $('lesson').dataset.step = lesson.step;
  $('lessonProgress').textContent = done
    ? 'Practice complete'
    : 'Practice  ·  ' + (lesson.index + 1) + ' / ' + lesson.count;
  $('lessonTitle').textContent = title;
  $('instruction').textContent = text;
  $('hint').textContent = hint;
  $('lessonBar').style.width = (100 * lesson.index) / lesson.count + '%';
  $('exitLesson').hidden = done;
  $('exitLesson').textContent = f || s.run ? 'Exit practice' : 'Skip to game';
  $('practiceActions').style.removeProperty('--hold');
  $('practiceActions').innerHTML = done
    ? f
      ? primary('exitLesson', 'Back to pause')
      : button('exitLesson', 'Title') + primary('begin', s.run ? 'Resume crossing' : 'Start wave 1')
    : options
        .map(({ label, detail, key, icon: symbol }, i) =>
          button(
            'try',
            (symbol ? icon(symbol) : '') +
              '<span>' +
              label +
              (key ? ' <kbd>' + key + '</kbd>' : '') +
              (detail ? '<small>' + detail + '</small>' : '') +
              '</span>',
            ['repair', 'shield'].includes(lesson.step) ? '' : 'primary',
            false,
            i,
          ),
        )
        .join('');
  const actions = $('practiceActions');
  (actions.querySelector('.primary') || actions.firstElementChild).focus({ preventScroll: true });
}
function tryStep(i) {
  if (!foreground() || !lesson.act(i)) return;
  $('marker').hidden = true;
  $('hint').textContent = lesson.feedback;
  for (const el of $('practiceActions').children) el.disabled = true;
  cue(lesson.step === 'station' ? 'buy' : 'click');
}
function practiceFrame(dt) {
  const busy = lesson.busy;
  lesson.advance(dt);
  if (busy && !lesson.busy) showStep();
  const train = lesson.f;
  const events = train.events.splice(0);
  for (const ev of events) cue(ev.type, ev.kind);
  renderer.draw(train, 0, dt, events);
  if (lesson.busy && train.checkpoint) {
    $('practiceActions').style.setProperty('--hold', Math.min(100, 125 * train.checkpoint.steady) + '%');
  }
  if (!lesson.busy && ['focus', 'fire'].includes(lesson.step)) {
    Object.assign($('marker').style, renderer.marker(train.foes[0], 2));
    $('marker').hidden = false;
  }
}
function closePractice() {
  lesson = null;
  $('lesson').hidden = $('marker').hidden = $('exitLesson').hidden = true;
  dirtyFrame = true;
}
function leavePractice(depart = false) {
  closePractice();
  if (f) {
    $('hud').hidden = $('pause').hidden = false;
    pause();
  } else if (depart) launch();
  else {
    home();
    $('actions').querySelector('.primary').focus({ preventScroll: true });
  }
}

function settings() {
  feature('settings');
  modal(
    'settings',
    'On this device',
    'Settings',
    '<label class="line">Mute all<input type="checkbox" data-mix="muted" ' +
      (mix.muted ? 'checked' : '') +
      '></label>' +
      ['music', 'effects']
        .map(
          (k) =>
            '<label class="line">' +
            (k === 'music' ? 'Music' : 'Sound effects') +
            '<input data-mix="' +
            k +
            '" type="range" min="0" max="100" value="' +
            mix[k] +
            '"></label>',
        )
        .join('') +
      (document.fullscreenEnabled
        ? '<div class="stack">' +
          button('fullscreen', document.fullscreenElement ? 'Exit fullscreen' : 'Fullscreen') +
          '</div>'
        : ''),
    primary('back', 'Done'),
  );
}
function recordBook() {
  const b = s.best;
  modal(
    'records',
    'Personal bests',
    'Records',
    line('Crossing score', fmt(b.score)) +
      line('Waves cleared', b.wave + '/12') +
      line('Longest chain', b.combo) +
      line('Fires put out', b.rescues) +
      line('Runs', s.runs),
    button('back', 'Back') + (rankings ? primary('rank', 'Leaderboards') : ''),
  );
}
function pause() {
  if (!f || f.end) return;
  checkpoint();
  const r = f.r;
  modal(
    'pause',
    regions[region(r.wave)] + ' • Wave ' + r.wave,
    'Paused',
    '<div class="stack"><p>' +
      fmt(r.score) +
      ' points · ' +
      r.scrap +
      ' scrap · ' +
      cinders(s.cinders) +
      '</p>' +
      (r.relics.length
        ? '<p>' + r.relics.map((i) => '<b>' + relics[i][0] + '</b> ' + relics[i][1]).join('<br>') + '</p>'
        : '') +
      '<p><b>' +
      trades[s.trade][0] +
      ' · ' +
      trades[s.trade][1] +
      '</b> ' +
      trades[s.trade][3] +
      '</p>' +
      '<p><b>' +
      tools[r.cars[carIndex(f)].type][0] +
      '</b> ' +
      tools[r.cars[carIndex(f)].type][1] +
      '</p>' +
      button('guide', 'Field guide') +
      button('settings', 'Settings') +
      button('leave', 'End crossing', 'danger') +
      '<p>Returning to the title saves this wave’s starting train. ' +
      $('status').textContent +
      '</p></div>',
    button('home', 'Save & exit') + primary('back', 'Resume'),
  );
}
function draft() {
  const r = s.run;
  modal(
    'draft',
    'Boss defeated • choose one',
    'Railway relics',
    '<p class="caption">Keep this power for the rest of the crossing.</p><div class="grid relics">' +
      choices(r)
        .map(
          (i) =>
            '<div class="tile"><h3>' +
            icon(['play', 'fire', 'coin', 'shield', 'tools', 'burst', 'gem', 'star', 'sound'][i]) +
            ' ' +
            relics[i][0] +
            '</h3><p>' +
            relics[i][1] +
            '</p>' +
            button('claim', 'Take relic', '', false, i) +
            '</div>',
        )
        .join('') +
      '</div>',
    button('home', 'Save & exit'),
    true,
  );
}
function crewPanel(refresh = false) {
  const lock = !!s.run;
  const html =
    '<p class="caption">Choose a kit before departure. Each skill costs 30 flux. Training stays with you.</p><div class="grid two">' +
    trades
      .map(([job, skill, gear, text, tiers], i) => {
        const n = s.training[i],
          price = 2 + n * 3;
        return (
          '<div class="tile crew-tile"><div class="portrait hero-' +
          i +
          '" aria-hidden="true"></div><h3>' +
          job +
          ' <span>' +
          gear +
          '</span></h3><p><b>' +
          skill +
          '</b> · ' +
          text +
          '</p>' +
          '<ol class="tiers">' +
          tiers.map((name, j) => '<li class="' + (n > j ? 'learned' : '') + '">' + name + '</li>').join('') +
          '</ol>' +
          button(
            'trade',
            s.trade === i ? 'Equipped' : 'Equip',
            s.trade === i ? 'chosen' : '',
            lock || s.trade === i,
            i,
          ) +
          button(
            'learn',
            n >= 3 ? 'Fully trained' : 'Train & equip • ' + cinders(price),
            '',
            lock || n === 3 || price > s.cinders,
            i,
          ) +
          '</div>'
        );
      })
      .join('') +
    '</div>';
  modal(
    'crew',
    cinders(s.cinders),
    'Engineer',
    html,
    button('workshop', 'Workshop') + primary('play', lock ? 'Resume' : 'Depart'),
    true,
    refresh,
  );
}
const trainBar = (r, selected = -1) => {
  const active = connections(r.cars);
  return (
    '<div class="shunt">' +
    r.cars
      .map(
        (c, i) =>
          '<button class="' +
          (i === selected ? 'chosen' : '') +
          '" aria-label="' +
          (i ? 'Reorder ' : 'Fixed ') +
          catalog[c.type][0] +
          '" data-slot="' +
          i +
          '" data-action="slot" data-i="' +
          i +
          '" ' +
          (!i ? 'disabled' : '') +
          '>' +
          picture(c) +
          (active[i] >= 0 ? '<b>+</b>' : '') +
          '</button>',
      )
      .reverse()
      .join('') +
    '</div>' +
    '<p class="caption">' +
    (selected < 0
      ? 'Drag a car or select two slots to move it.'
      : 'Select a destination for ' + catalog[r.cars[selected].type][0] + '.') +
    ' Gold couplers activate pairs.</p>'
  );
};
function linkPanel(r) {
  const active = connections(r.cars);
  return (
    trainBar(r, selectedSlot) +
    '<div class="grid two">' +
    links
      .map(
        ([a, b, name, text], i) =>
          '<div class="tile"><h3>' +
          name +
          ' <span>' +
          (active.includes(i) ? 'Active' : s.discovered & (1 << i) ? 'Discovered' : 'Untried') +
          '</span></h3>' +
          '<p><b>' +
          catalog[a][0] +
          ' + ' +
          catalog[b][0] +
          '</b><br>' +
          text +
          '</p></div>',
      )
      .join('') +
    '</div>'
  );
}
function routePanel(r) {
  const d = region(r.wave),
    unlocked = junction(r.wave);
  return (
    banner('map') +
    '<p class="caption">' +
    (unlocked
      ? 'Choose a track to the next guardian. Hold the marked speed for the last 0.8s of each signal.'
      : 'Track locked until the next junction.') +
    '</p><div class="grid two">' +
    routes
      .slice(d * 2, d * 2 + 2)
      .map(([name, hazard, speed, reward, hint, col], b) => {
        const on = routeId(r) === d * 2 + b;
        return (
          '<div class="tile"><h3 style="color:' +
          col +
          '">' +
          (b ? 'Lower · ' : 'Upper · ') +
          name +
          '</h3><p><b>' +
          hazard +
          ' · ' +
          speedName(speed) +
          '</b><br>' +
          hint +
          '</p>' +
          button(
            'branch',
            (on ? 'Selected' : 'Switch') + ' • ' + reward,
            on ? 'chosen' : '',
            !unlocked || on,
            b,
          ) +
          '</div>'
        );
      })
      .join('') +
    '</div><p><b>' +
    bosses[d] +
    ' • Wave ' +
    (d * 3 + 3) +
    '</b> ' +
    bossPlan[d][3] +
    ' Break the glowing ' +
    bossPlan[d][0].toLowerCase() +
    ' to weaken this attack.</p>'
  );
}
function forecast(r) {
  const { wave } = r;
  const plan = waves[wave - 1],
    zone = region(wave);
  const title = plan.guardian ? bosses[zone] : plan.name;
  let tip = plan.guardian ? bossPlan[zone][3] : plan.hint;
  if (wave === 5 || wave === 6) {
    const guns = r.cars.filter((c) => [1, 2, 3, 6, 8].includes(c.type));
    if (guns.length === 1 && guns[0].rank === 1 && r.scrap >= upgradePrice(guns[0])) {
      tip =
        'Only one Rank 1 weapon. Upgrade ' +
        catalog[guns[0].type][0] +
        ' on the Train tab before the Queen arrives.';
    }
  }
  return '<p class="caption forecast"><b>Wave ' + wave + ' · ' + title + '</b> ' + tip + '</p>';
}
function shotDescription(type) {
  return '<br><b>Lockshot</b> · ' + rounds[type][1] + '.';
}
function station(refresh = false) {
  const r = s.run;
  const tempo = introduction(r)?.tempo ?? 1;
  if (!refresh) selectedSlot = -1;
  const names = ['Train ' + r.cars.length + '/6', 'Add car', 'Pairs', 'Map'];
  let html =
    '<div class="tabs stationTabs">' +
    ['train', 'yard', 'pairs', 'map']
      .map((name, i) => button(name, names[i], i === tab ? 'chosen' : ''))
      .join('') +
    '</div>';
  if (tab < 2) html += forecast(r);
  if (tab === 3) html += routePanel(r);
  else if (tab === 2) html += linkPanel(r);
  else if (tab === 1) {
    html +=
      banner('station') +
      '<p class="caption">' +
      (r.cars.length === 6
        ? 'Train full. Salvage a car on the Train tab to make room.'
        : 'Couple to the rear. Move cars on the Train tab to activate pairs.') +
      '</p><div class="grid">' +
      catalog
        .slice(1)
        .map(([name, price, desc], j) => {
          const type = j + 1,
            c = { type, rank: 1 };
          const link = pairing(type, r.cars.at(-1).type);
          return (
            '<div class="tile">' +
            picture(c) +
            '<h3>' +
            name +
            '</h3><small>' +
            specs(c, c.rank, tempo) +
            '</small><p>' +
            desc +
            '</p><p><b>' +
            tools[type][0] +
            '</b> · ' +
            tools[type][1] +
            shotDescription(type) +
            (link >= 0 ? '<br><b>Activates ' + links[link][2] + '</b>' : '') +
            '</p>' +
            button(
              'couple',
              icon('coin') + ' Couple • ' + price,
              '',
              r.cars.length === 6 || r.scrap < price,
              type,
            ) +
            '</div>'
          );
        })
        .join('') +
      '</div>';
  } else {
    const active = connections(r.cars);
    html +=
      trainBar(r, selectedSlot) +
      '<div class="grid">' +
      r.cars
        .map((c, i) => {
          const data = catalog[c.type],
            price = upgradePrice(c);
          const changes =
            c.rank === 5
              ? ''
              : '<p class="gain">Next · ' +
                specs(c, c.rank + 1, tempo) +
                '<br>Full repair to ' +
                hull(s, { ...c, rank: c.rank + 1 }) +
                ' hull</p>';
          const actions =
            c.rank === 5
              ? '<small>Max rank</small>'
              : (c.rank === 2 ? [1, 2] : [0])
                  .map((path) =>
                    button(
                      'upgrade',
                      path ? data[path + 2] + ' • ' + price : icon('coin') + ' Upgrade • ' + price,
                      '',
                      price > r.scrap,
                      i,
                      path,
                    ),
                  )
                  .join('');
          const pairs = [...new Set([active[i - 1], active[i]].filter((x) => x >= 0))].map((x) => links[x][2]);
          const refund = refundPrice(c);
          return (
            '<div class="tile">' +
            picture(c) +
            '<h3>' +
            data[0] +
            ' <span>Rank ' +
            c.rank +
            '</span></h3>' +
            '<small>' +
            c.hp +
            ' / ' +
            hull(s, c) +
            ' hull</small><p>' +
            specs(c, c.rank, tempo) +
            '<br>' +
            (c.path ? data[2 + c.path] : data[2]) +
            '</p>' +
            (pairs.length ? '<b>' + pairs.join(' + ') + '</b>' : '') +
            '<p><b>' +
            tools[c.type][0] +
            '</b> · ' +
            tools[c.type][1] +
            shotDescription(c.type) +
            '</p>' +
            changes +
            actions +
            (i && r.cars.length > 3 && canSalvage(r, i)
              ? button('salvage', 'Salvage +' + refund, 'danger', false, i)
              : '') +
            '</div>'
          );
        })
        .join('') +
      '</div>';
  }
  const choose = junction(r.wave) && tab !== 3;
  modal(
    'station',
    'Wave ' + (r.wave - 1) + ' clear • ' + cinders(s.cinders),
    'Station  /  ' + r.scrap + ' scrap',
    html,
    button(
      'mend',
      'Repair all • ' + repairPrice(r),
      '',
      r.scrap < repairPrice(r) || r.cars.every((c) => c.hp >= hull(s, c)),
    ) +
      primary(
        choose ? 'map' : 'next',
        choose ? 'Choose track ▶' : (r.wave % 3 ? 'Wave ' : 'Boss wave ') + r.wave + '  ▶',
      ),
    true,
    refresh,
  );
}
function dispatch(r) {
  const report = r.report;
  const pairs = links.filter((_, i) => report.links & (1 << i)).map((x) => x[2]);
  const badges = [
    report.parts >= 4 ? 'Breaker of crowns' : '',
    report.passengers ? 'Lifeline' : '',
    report.stops >= 10 ? 'Timetable ace' : '',
    r.rescues >= 8 ? 'Fire chief' : '',
    pairs.length >= 2 ? 'Master builder' : '',
    r.combo >= 20 ? 'Chain 20' : '',
  ].filter(Boolean);
  return (
    (badges.length
      ? '<div class="badges">' + badges.map((name) => '<b>' + name + '</b>').join('') + '</div>'
      : '') +
    line('Hull damage taken', fmt(report.damage)) +
    line('Hull repaired', fmt(report.repaired)) +
    line('Signals met', report.stops) +
    line('Passengers rescued', report.passengers) +
    line('Boss parts broken', report.parts) +
    '<p class="caption">Pairs used · ' +
    (pairs.join(' · ') || 'None') +
    '</p>' +
    '<p>Journey · ' +
    (r.wave < 2
      ? 'Sector 09'
      : routes
          .filter((_, i) => i === 2 * (i >> 1) + ((r.routes >> (i >> 1)) & 1) && i >> 1 <= region(r.wave))
          .map((x) => x[0])
          .join(' → ')) +
    '</p>'
  );
}
function finish() {
  checkpoint();
  settle(s, f);
  checkpoint();
  persist();
  const r = f.r,
    win = f.end === 'clear';
  if (win) track('clear', r.wave);
  cue(win ? (s.run ? 'clear' : 'victory') : 'lost');
  if (s.run) {
    tab = r.cars.length < 6 && s.run.scrap >= 55 ? 1 : 0;
    if (s.run.stage === 'draft') draft();
    else station();
    return;
  }
  analytics.end(win ? 'won' : 'lost', r.score);
  const wave = r.wave - Number(!win);
  modal(
    'result',
    win ? 'All 12 waves clear' : 'Wave ' + r.wave + ' • ' + regions[region(r.wave)],
    win ? 'Line restored!' : 'Train disabled',
    (win ? banner('win') : '') +
      '<p class="caption">' +
      (win
        ? 'Express is now available from the Workshop.'
        : 'Spend your cinders in the Workshop before the next departure.') +
      '</p>' +
      line('Score', fmt(r.score)) +
      line('Waves cleared', wave) +
      line('Best chain', r.combo) +
      line('Fires out', r.rescues) +
      line('Cinders held', s.cinders) +
      dispatch(r),
    button('home', 'Title') + button('workshop', 'Workshop') + primary('play', win ? 'Again' : 'Retry'),
  );
}
function launch() {
  resetInput();
  notice = '';
  noticeUntil = 0;
  if (f) checkpoint();
  f = null;
  const fresh = !s.run;
  if (fresh) embark(s, crypto.getRandomValues(new Uint32Array(1))[0], difficulty);
  if (s.run.stage === 'draft') {
    draft();
    return;
  }
  if (s.run.stage === 'station') {
    tab = 0;
    station();
    return;
  }
  f = departure(s);
  $('quickGuide').hidden = $('title').hidden = $('settings').hidden = true;
  $('hud').hidden = $('pause').hidden = false;
  $('cars').innerHTML = f.r.cars
    .map(
      (c, i) =>
        '<button data-car="' +
        i +
        '" aria-label="Send engineer to ' +
        catalog[c.type][0] +
        '">' +
        picture(c) +
        '<span class="flag"></span><span class="percent"></span></button>',
    )
    .reverse()
    .join('');
  $('place').textContent = (f.r.wave === 1 ? regions[0] : routes[f.branch][0]) + '  •  ' + f.r.wave + '/12';
  hide();
  if (fresh) analytics.start(modes[difficulty]);
  persist();
  cue('depart');
  hud();
}
function back() {
  if (view === 'pause') hide();
  else if (view === 'leave') pause();
  else if (view === 'crew') workshop();
  else if (view === 'salvage') station();
  else if (['guide', 'settings'].includes(view) && f && !f.end) pause();
  else home();
}
panel.addEventListener('cancel', (e) => {
  e.preventDefault();
  back();
});
function chargeButton(el, name, key, wait, cost, description, blocked) {
  const seconds = Math.ceil(wait);
  const help = seconds ? seconds + 's' : cost + ' flux';
  const title = name + ' · ' + help;
  el.disabled = !!(blocked || wait > 0 || f.steam < cost);
  if (el.dataset.label !== title) {
    el.dataset.label = title;
    el.innerHTML = '<span>' + name + ' <kbd>' + key + '</kbd></span><small>' + help + '</small>';
    el.title = description;
    el.setAttribute('aria-label', title + ' • ' + description);
  }
}
function controls() {
  const i = carIndex(f),
    c = f.r.cars[i];
  const crew = trades[f.trade],
    tool = tools[c.type];
  chargeButton($('skill'), crew[1], 'E', f.skill, 30, crew[3], f.walk);
  chargeButton(
    $('tool'),
    tool[0],
    'R',
    f.tool,
    40,
    tool[1],
    f.walk || !live(f, i) || (!f.foes.length && [1, 2, 3, 6, 8].includes(c.type)),
  );
  $('steam').textContent = 'Flux ' + Math.floor(f.steam);
  $('steam').style.setProperty('--charge', f.steam + '%');
  const effort = progress(f);
  const where = f.walk ? Math.round(f.dest) : i;
  const job = f.walk ? 'Walking to' : f.work || 'Hold Space';
  const [ammo, bonus] = rounds[payload(f)];
  const status = f.aim ? f.aim.locks.length + ' / 3' : f.reload > 0 ? Math.ceil(f.reload) + 's' : ammo;
  $('task').title = 'Lockshot • ' + bonus;
  $('task').innerHTML =
    '<span>' +
    job +
    ' · ' +
    catalog[f.r.cars[where].type][0] +
    (effort !== null ? ' ' + Math.floor(effort * 100) + '%' : '') +
    '</span><b id="round" class="' +
    (f.charged ? 'electric' : f.reload ? 'loading' : '') +
    '">' +
    icon(f.charged ? 'burst' : 'scope') +
    ' <kbd>Q</kbd> ' +
    status +
    '</b>';
  for (const el of $('cars').children) {
    const j = +el.dataset.car,
      c = f.r.cars[j],
      sys = f.systems[j],
      hp = c.hp / sys.max;
    const hot = sys.heat > 0,
      leak = f.leak?.i === j;
    const warning =
      (hot ? 'Fire ' : '') + (sys.ice ? 'Jam ' : '') + (leak ? 'Leak ' + Math.ceil(f.leak.left) + 's' : '');
    const current = Math.round(f.dest) === j;
    el.setAttribute('aria-pressed', current);
    el.className =
      (hot ? 'burn' : hp < 0.83 ? 'damaged' : '') +
      (leak ? ' leak' : '') +
      (f.walk && current ? ' walking' : '');
    el.title = catalog[c.type][0] + ' • ' + Math.ceil(c.hp) + ' hull • ' + warning + ' • ' + tools[c.type][0];
    el.setAttribute('aria-label', 'Send engineer to ' + el.title);
    el.style.setProperty('--life', hp * 100 + '%');
    el.querySelector('.percent').textContent = Math.ceil(hp * 100) + '%';
    const flag = el.querySelector('.flag');
    const badge =
      (hot ? icon('fire') : '') + (sys.ice ? '❄' : '') + (leak ? Math.ceil(f.leak.left) + 's' : '');
    if (flag.dataset.badge !== badge) {
      flag.innerHTML = badge;
      flag.dataset.badge = badge;
    }
  }
  const line = $('orders');
  let priority = '';
  if (f.leak) priority = 'Seal ' + catalog[f.r.cars[f.leak.i].type][0] + ' • ' + Math.ceil(f.leak.left) + 's';
  else if (f.systems.some((x) => x.ice)) priority = 'Tap the jammed car to free it';
  else if (f.frost) priority = 'Icy rails • brake early';
  else if (f.drone) priority = 'Drone • ' + Math.ceil(f.drone) + 's';
  else if (f.soaked) priority = 'Fireproof • ' + Math.ceil(f.soaked) + 's';
  else if (f.turbo) priority = 'Overdrive • ' + Math.ceil(f.turbo) + 's';
  else if (['rapid', 'escort', 'repair', 'stasis'].includes(f.supply))
    priority = supplies[f.supply][0] + ' active';
  line.textContent = priority;
  line.classList.toggle('urgent', !!f.leak);
}

function hud() {
  const r = f.r,
    bolt = f.bolt,
    burning = f.systems.findIndex((x) => x.heat > 0);
  const dodged = bolt && Math.abs(carX(f, bolt.i) - bolt.x) > 31;
  $('bar').style.width = (100 * (f.spawn - f.foes.filter((e) => !e.part).length)) / f.total + '%';
  const stat = (id, ic, v) => {
    if ($(id).dataset.value !== String(v)) {
      $(id).innerHTML = icon(ic) + v;
      $(id).dataset.value = v;
    }
  };
  stat('score', 'star', fmt(r.score));
  stat('scrap', 'coin', r.scrap);
  stat('guard', 'shield', Math.ceil(f.shield));
  controls();
  const burst = $('burst');
  burst.disabled = f.burst > 0;
  const b = burst.disabled ? 'Burst • ' + Math.ceil(f.burst) + 's' : 'Flux Burst';
  if (burst.dataset.label !== b) {
    burst.dataset.label = b;
    burst.innerHTML = icon('burst') + '<span>' + b + (burst.disabled ? '' : ' <kbd>[F]</kbd>') + '</span>';
  }
  const aim = f.boss?.aim;
  const safe = (bolt || aim) && strikeSafe(f, bolt || aim);
  let target = f.checkpoint?.target;
  if (bolt && !safe && f.intro) {
    // Pick a speed relative to the locked position, even while the train is shifting.
    const lock = bolt.x - (carX(f, bolt.i) - f.x);
    target = Math.abs(lock) > 31 ? 0 : lock >= 0 ? -1 : 1;
  }
  for (const btn of document.querySelectorAll('[data-gear]')) {
    btn.setAttribute('aria-pressed', Number(btn.dataset.gear) === f.gear);
    const goal = target === Number(btn.dataset.gear);
    btn.classList.toggle('target', goal);
    btn.style.setProperty(
      '--hold',
      goal && f.checkpoint ? Math.min(100, 125 * f.checkpoint.steady) + '%' : '0%',
    );
  }
  let msg = '';
  if (f.checkpoint)
    msg = (f.checkpoint.steady >= 0.8 ? 'Ready • ' : onTarget(f) ? 'Hold • ' : '') + signText(f);
  else if (bolt)
    msg = dodged
      ? 'Clear! Hold your speed.'
      : safe
        ? 'Guarded • Shift for +6 scrap'
        : f.intro
          ? 'Lightning in ' + Math.ceil(bolt.left) + 's • Switch to ' + speedName(target)
          : 'Lightning! Change throttle now';
  else if (aim) msg = attackName(f.boss) + (safe ? ' • Clear! Hold speed' : ' • Change speed!');
  else if (burning >= 0)
    msg =
      f.work === 'Dousing'
        ? 'Dousing the fire…'
        : 'Fire! Tap ' + catalog[r.cars[burning].type][0] + ' to douse it';
  else if (f.leak && r.wave === 2)
    msg = f.work === 'Sealing' ? 'Sealing the leak…' : 'Tap the timed car to seal the leak';
  else if (f.raid?.open) {
    const n = f.raid.racks.filter((e) => e.hp > 0).length;
    msg = f.aim?.locks[0]?.rack
      ? f.aim.locks.length === n
        ? 'Release to disarm'
        : 'Sweep across the racks'
      : (n === 3 ? 'Swipe 3 racks or hold Q' : n + ' left • Tap to disarm') +
        ' • ' +
        Math.ceil(f.raid.left) +
        's';
  } else if (f.aim)
    msg = f.aim.locks.length === 3 ? 'Triple lock • Release to fire' : 'Sweep across drones • Release to fire';
  else if (f.t < noticeUntil) msg = notice;
  else if (r.wave === 1 && f.intro) {
    if (f.t < 2.6) msg = 'Your train fires automatically.';
    else if (!f.shots && !f.reload && f.spawn < 5) msg = 'Tap a drone or press Q to fire Lockshot';
    else if (f.t < 5.5) msg = 'Lockshot fired • Reloading';
    else if (f.storm < Infinity) msg = f.mark ? 'Target locked • +20% damage' : 'Tap a foe for +20% damage.';
    else if (f.charged && !f.reload) msg = 'Charged shot • Tap a drone';
    else if (f.spawn <= 4) msg = 'Move the engineer to change ammo.';
    else if (!f.reload && f.bestLock < 2) msg = 'Drag across drones for a triple shot';
    else if (f.spawn >= f.total - 2 && f.foes.length && !f.burst) msg = 'Flux Burst hits every foe.';
  } else if (r.wave % 3 === 0 && f.t < 3) msg = 'Boss incoming • ' + bosses[region(r.wave)];
  else if (r.wave === 2 && f.t < 3) msg = 'Watch for a leak on a car.';
  else if (f.raid && !f.raid.exit) msg = 'Rival train incoming';
  else if (!f.raid && f.t < 3 && waves[r.wave - 1].name)
    msg = waves[r.wave - 1].name + ' • ' + waves[r.wave - 1].hint;
  else if (f.boss?.armoured) msg = 'Tap the glowing ' + bossPlan[f.boss.zone][0].toLowerCase();
  else if (f.chain >= 4 && f.streak > 0) msg = f.chain + '× chain';
  const advice = $('advice');
  if (supplyReady(f) && f.t >= noticeUntil) {
    if (!advice.classList.contains('offer')) {
      advice.innerHTML =
        '<strong>Pick one</strong>' +
        f.choices
          .map((id, i) => {
            const [title, detail, symbol, description] = supplies[id];
            return (
              '<button data-supply="' +
              i +
              '" aria-label="' +
              (i + 1) +
              ' • ' +
              title +
              ' • ' +
              description +
              '" title="' +
              description +
              '">' +
              icon(symbol) +
              '<span>' +
              title +
              '<small>' +
              detail +
              '</small></span><kbd>' +
              (i + 1) +
              '</kbd></button>'
            );
          })
          .join('');
    }
    advice.className = 'offer';
    return;
  }
  advice.classList.remove('offer');
  if (advice.textContent !== msg || advice.children.length) advice.textContent = msg;
  $('advice').classList.toggle('alert', !!(f.checkpoint ? !onTarget(f) : bolt || aim ? !safe : burning >= 0));
}
function chooseSupply(i) {
  if (!$('advice').classList.contains('offer') || !takeSupply(f, i)) return;
  notice = supplies[f.supply][3];
  noticeUntil = f.t + 1.6;
  hud();
}
function moveGear(gear) {
  f.gear = cap(gear, -1, 1);
  notice = ['Slow • work 40% faster', 'Cruising', 'Fast • +20% points'][f.gear + 1];
  noticeUntil = f.t + 1.7;
  cue('click');
  hud();
}
function visit(i) {
  send(f, i);
  cue('click');
  hud();
}
function handle(action, i, path) {
  if (!artLoaded || identityLoading || platform || privacy || resetting) return;
  if (lesson && action !== 'sound') {
    if (action === 'try') tryStep(i);
    else if (action === 'skip') leavePractice(!s.run);
    else if (action === 'exitLesson' || action === 'begin') leavePractice(action === 'begin');
    return;
  }
  const r = s.run;
  cue('click');
  switch (action) {
    case 'back':
      back();
      break;
    case 'home':
      home();
      break;
    case 'play':
      launch();
      break;
    case 'pause':
      pause();
      break;
    case 'settings':
      settings();
      break;
    case 'fullscreen':
      (document.fullscreenElement
        ? document.exitFullscreen()
        : document.documentElement.requestFullscreen()
      ).catch(() => {});
      break;
    case 'sound':
      mix.muted = !mix.muted;
      saveMix();
      audio();
      break;
    case 'practice':
      practice();
      break;
    case 'guide':
      guide();
      break;
    case 'scores':
      recordBook();
      break;
    case 'rank':
      hide();
      feature('leaderboard');
      rankings.open('emberline', $('record'));
      break;
    case 'crew':
      crewPanel();
      break;
    case 'trade':
    case 'learn':
      if (prepare(s, i, action === 'learn')) {
        if (action === 'learn') {
          cue('buy');
          track('train_crew', i);
        }
        persist();
        crewPanel(true);
      }
      break;
    case 'skill':
    case 'tool':
      if (active()) ability(action);
      break;
    case 'burst':
      if (active()) cast(f);
      break;
    case 'leave':
      modal(
        'leave',
        'End this crossing?',
        'Retire the train',
        '<p>Lose this train, its scrap and relics. Keep your earned cinders and best scores.</p>',
        button('back', 'Cancel') + button('retire', 'Retire', 'danger'),
      );
      break;
    case 'retire':
      checkpoint();
      s.best = sample();
      s.run = null;
      analytics.end('quit', f.r.score);
      persist();
      home();
      break;
    case 'workshop':
      if (f?.end && !r) home();
      workshop();
      break;
    case 'research':
      if (study(s, i)) {
        cue('buy');
        track('research', i);
        persist();
        workshop(true);
      }
      break;
    case 'engine':
      if (!r && s.best.wave >= engines[i][2]) {
        s.engine = i;
        persist();
        workshop(true);
      }
      break;
    case 'mode':
      if (!r && s.best.wave === 12) {
        difficulty = i;
        workshop(true);
      }
      break;
    case 'claim':
      if (claim(r, i)) {
        track('relic', i);
        persist();
        station();
      }
      break;
    case 'pairs':
    case 'map':
    case 'train':
    case 'yard':
      tab = ['train', 'yard', 'pairs', 'map'].indexOf(action);
      station();
      break;
    case 'branch':
      if (switchLine(r, i)) {
        persist();
        station(true);
      }
      break;
    case 'slot':
      if (selectedSlot >= 0) moveCar(selectedSlot, i);
      else {
        selectedSlot = i;
        station(true);
      }
      break;
    case 'salvage':
      modal(
        'salvage',
        'Remove carriage',
        'Salvage ' + catalog[r.cars[i].type][0] + '?',
        '<p>Get ' + refundPrice(r.cars[i]) + ' scrap back. All upgrades on this carriage will be lost.</p>',
        button('back', 'Cancel') + button('sell', 'Salvage', 'danger', false, i),
      );
      break;
    case 'mend':
    case 'couple':
    case 'upgrade':
    case 'sell':
      if (purchase(s, action === 'sell' ? 'salvage' : action, i, path)) {
        if (action === 'couple' || action === 'upgrade')
          track(action, action === 'couple' ? i : r.cars[i].type);
        cue('buy');
        persist();
        if (action === 'couple') tab = 0;
        station(action === 'upgrade');
      }
      break;
    case 'next': {
      if (!r || r.stage !== 'station') break;
      if (junction(r.wave)) track('route', routeId(r));
      const found = discover(s);
      links.forEach((_, id) => {
        if (found & (1 << id)) track('link', id);
      });
      r.stage = 'fight';
      launch();
      break;
    }
  }
}
function moveCar(a, b) {
  selectedSlot = -1;
  if (shunt(s.run, a, b)) {
    cue('buy');
    persist();
  }
  station(true);
}
let drag = null;
panel.addEventListener('pointerdown', (e) => {
  const el = e.target.closest('[data-slot]');
  if (!el || el.disabled || !e.isPrimary || e.button !== 0 || view !== 'station') return;
  drag = { from: +el.dataset.slot, el, x: e.clientX, id: e.pointerId };
});
panel.addEventListener('pointermove', (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  const dx = e.clientX - drag.x;
  if (Math.abs(dx) > 6 || drag.moving) {
    if (!drag.moving) drag.el.setPointerCapture(e.pointerId);
    drag.moving = true;
    drag.el.style.transform = 'translateX(' + dx + 'px) scale(1.08)';
    drag.el.style.zIndex = 3;
    drag.el.style.pointerEvents = 'none';
  }
});
function drop(e) {
  if (!drag || drag.id !== e.pointerId) return;
  const { from, moving, el } = drag;
  drag = null;
  if (!moving) return;
  const slot = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-slot]');
  el.removeAttribute('style');
  if (view === 'station' && e.type === 'pointerup' && slot) moveCar(from, +slot.dataset.slot);
}
panel.addEventListener('pointerup', drop);
panel.addEventListener('pointercancel', drop);

function ability(action) {
  const used = action === 'skill' ? useSkill(f) : power(f);
  if (!used) {
    notice = f.walk ? 'Wait for the engineer' : 'Check flux and cooldown';
    noticeUntil = f.t + 1;
  }
  hud();
}
document.addEventListener('click', (e) => {
  const el = e.target.closest('button');
  if (!el || el.disabled || !$('game').contains(el)) return;
  if (el.dataset.action) handle(el.dataset.action, +el.dataset.i, +el.dataset.path);
  else if (active() && el.dataset.supply !== undefined) chooseSupply(+el.dataset.supply);
  else if (active() && el.dataset.gear !== undefined) moveGear(+el.dataset.gear);
  else if (active() && el.dataset.car !== undefined) visit(+el.dataset.car);
});
$('scene').addEventListener('pointerdown', (e) => {
  if (lesson && !$('marker').hidden && foreground()) {
    const car = renderer.select(lesson.f, e.clientX, e.clientY);
    if ((lesson.step === 'focus' && lesson.f.mark) || (lesson.step === 'fire' && car === 2)) tryStep(0);
    return;
  }
  if (!active()) return;
  if (e.button !== 0 || f.aim) return;
  const hit = renderer.pick(f, e.clientX, e.clientY);
  if (typeof hit === 'number') return visit(hit);
  if (beginAim(f, hit, e.pointerId)) {
    e.currentTarget.setPointerCapture(e.pointerId);
    f.aim.point = { x: e.clientX, y: e.clientY };
    hud();
  }
});
function sweep(e) {
  if (!active() || f.aim?.input !== e.pointerId) return;
  const point = { x: e.clientX, y: e.clientY };
  if (point.x === f.aim.point.x && point.y === f.aim.point.y) return;
  for (const target of renderer.sweep(f, f.aim.point, point)) tag(f, target);
  f.aim.point = point;
}
$('scene').addEventListener('pointermove', sweep);
$('scene').addEventListener('pointerup', (e) => {
  if (!active() || f.aim?.input !== e.pointerId) return;
  sweep(e);
  fire(f);
  hud();
});
for (const event of ['pointercancel', 'lostpointercapture']) {
  $('scene').addEventListener(event, (e) => {
    if (f?.aim?.input === e.pointerId) f.aim = null;
  });
}
panel.addEventListener('input', (e) => {
  const k = e.target.dataset.mix;
  if (!k) return;
  mix[k] = k === 'muted' ? e.target.checked : Number(e.target.value);
  saveMix();
  audio();
});
document.addEventListener('fullscreenchange', () => {
  const btn = panel.querySelector('[data-action="fullscreen"]');
  if (btn) btn.textContent = document.fullscreenElement ? 'Exit fullscreen' : 'Fullscreen';
});
for (const name of ['keydown', 'pointerdown']) window.addEventListener(name, unlock, { capture: true });
window.addEventListener('keydown', (e) => {
  if (e.altKey || e.metaKey || e.ctrlKey) return;
  const k = e.code;
  if (lesson && foreground()) {
    if (e.repeat || k === 'Escape') e.preventDefault();
    if (e.repeat) return;
    if (k === 'Escape') leavePractice();
    else if (k === 'KeyM') handle('sound');
    else {
      const key = k === 'ArrowUp' ? 'KeyW' : k === 'ArrowDown' ? 'KeyS' : k;
      const i = lesson.page.options.findIndex((o) => o.key && 'Key' + o.key === key);
      if (i >= 0) tryStep(i);
    }
    return;
  }
  if (!active()) return;
  if (
    ![
      'Escape',
      'KeyP',
      'ArrowLeft',
      'ArrowRight',
      'KeyA',
      'KeyD',
      'ArrowUp',
      'ArrowDown',
      'KeyW',
      'KeyS',
      'Space',
      'KeyF',
      'KeyE',
      'KeyR',
      'KeyM',
      'KeyQ',
      'Digit1',
      'Digit2',
    ].includes(k)
  )
    return;
  e.preventDefault();
  keys.add(k);
  if (e.repeat) return;
  if (k === 'Escape' || k === 'KeyP') pause();
  if (k === 'ArrowUp' || k === 'KeyW') moveGear(f.gear + 1);
  if (k === 'ArrowDown' || k === 'KeyS') moveGear(f.gear - 1);
  if (k === 'KeyE' || k === 'KeyR') ability(k === 'KeyE' ? 'skill' : 'tool');
  if (k === 'KeyQ') aimKey(f);
  if (k === 'Digit1' || k === 'Digit2') chooseSupply(k === 'Digit1' ? 0 : 1);
  if (k === 'KeyF') cast(f);
  if (k === 'KeyM') handle('sound');
});
window.addEventListener('keyup', (e) => {
  keys.delete(e.code);
  if (e.code === 'KeyQ' && active() && f.aim?.input === 'key') fire(f);
});
function attention() {
  resetInput();
  if ((document.hidden || !document.hasFocus()) && f && !f.end && !view && !platform) pause();
  audio();
}
window.addEventListener('blur', attention);
window.addEventListener('focus', attention);
document.addEventListener('visibilitychange', attention);
let last = performance.now(),
  lastHud = 0,
  lastScene,
  lastModel,
  dirtyFrame = true;
window.addEventListener('resize', () => {
  dirtyFrame = true;
});
const reports = {
  doused: 'Fire out!',
  seal: 'Pressure restored • +10 scrap',
  break: 'Module disabled!',
  phase: 'Guardian • phase two',
  defeat: 'Guardian defeated!',
  evade: 'Attack evaded!',
  rupture: 'Leak ruptured!',
  fixed: 'Full hull!',
};
function combatNotice(ev) {
  switch (ev.type) {
    case 'heist':
    case 'skill':
    case 'stop':
      return ev.label;
    case 'lockshot':
      if (ev.hits[0].rack) return '';
      if (ev.hits.length === 3) return 'Triple lock • +30% damage';
      if (ev.charged) return 'Lightning discharged!';
      return ev.hits.length === 2 ? 'Double lock!' : '';
    case 'bolt':
      if (ev.dodged) return 'Dodge! +6 scrap • Shot charged';
      return ev.blocked ? 'Strike blocked' : '';
    case 'boss':
      return bosses[f.boss?.zone ?? region(f.r.wave)] + ' • Break the glowing part';
    default:
      return reports[ev.type];
  }
}
function frame(now) {
  let dt = cap((now - last) / 1000, 0, 0.075);
  last = now;
  if (now - lastHud > 66) {
    const panelOpen =
      document.querySelector('[data-arcade-analytics]')?.shadowRoot?.querySelector('section')?.hidden === false;
    if (privacy !== panelOpen) {
      privacy = panelOpen;
      resetInput();
      audio();
    }
    if (active()) hud();
    lastHud = now;
  }
  if (lesson) {
    if (foreground()) practiceFrame(dt);
    requestAnimationFrame(frame);
    return;
  }
  let events = [];
  const moving = active();
  if (moving) {
    dt = aimStep(f, dt);
    const dir =
      Number(keys.has('KeyA') || keys.has('ArrowLeft')) - Number(keys.has('KeyD') || keys.has('ArrowRight'));
    const steps = Math.ceil(dt * 60);
    for (let i = 0; i < steps; i++) tick(f, s, dt / steps, dir, keys.has('Space'));
    events = f.events.splice(0);
    for (const ev of events) {
      cue(ev.type, ev.kind);
      const text = combatNotice(ev);
      if (text) {
        notice = text;
        noticeUntil = f.t + (f.intro ? 2 : 1.2);
      }
    }
    if (f.end) {
      hud();
      finish();
    }
  }
  if (view === 'station' || view === 'result') {
    const canvas = $('content').querySelector('canvas');
    if (canvas && foreground() && now >= nextFrame) {
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      sceneTime += 0.084;
      paintStation(canvas, s.run || f.r, s.engine, still ? 2 : sceneTime, s.trade);
      nextFrame = still ? Infinity : now + 82;
    }
  }
  // Frozen overlays keep the last frame. Redraw once on resize or a scene change.
  const animated = moving || (!f && !view && foreground());
  if (
    !document.hidden &&
    (animated || dirtyFrame || events.length || lastScene !== f || lastModel !== s.engine)
  ) {
    renderer.draw(f, s.engine, animated ? dt : 0, events, false, s.trade);
    lastScene = f;
    lastModel = s.engine;
    dirtyFrame = false;
  }
  requestAnimationFrame(frame);
}
export function inspect() {
  return {
    identityLoading,
    saveState,
    view,
    playing: active(),
    wave: f?.r.wave,
    time: f?.t,
    score: f?.r.score,
    gear: f?.gear,
    person: f?.person,
    job: f?.work,
    burst: f?.burst,
    raidScrap: f?.raid?.paid,
    kills: f?.kills,
    shots: f?.shots,
    locks: f?.aim?.locks.length,
    bestLock: f?.bestLock,
    supply: f?.supply,
    charged: f?.charged,
    reload: f?.reload,
    state: structuredClone(s),
  };
}
home();
void connect();
ready.then(
  () => {
    artLoaded = true;
    updateTitle();
    analytics.loaded();
    requestAnimationFrame(frame);
  },
  () => {
    $('boarding').innerHTML = '<a href="./">Artwork unavailable · Reload</a>';
  },
);
