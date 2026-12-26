import {
  width as W,
  height as H,
  progress,
  modes,
  finished,
  cleared,
  waves,
  moreWaves,
  upgrade,
  ticksPerSecond,
  cutsPerBoard,
  fieldOf,
  goal as goalFor,
  world,
  challenge,
  dayNumber,
  todayScore,
  recordsFromState,
  target,
  emptyState,
} from './contract.js';
import {
  clamp,
  drift,
  step,
  aim,
  makeLevel,
  nextBoard,
  tick,
  selectMode,
  multiplier,
  bonus,
  elapse,
  forecast,
  usePower,
  efficiency,
} from './engine.js';
import {
  award,
  regions,
  enemyInfo,
  enemy,
  mission,
  medal,
  medalNames,
  par,
  powerInfo,
  dayCode,
  parseCode,
  dailyRules,
} from './adventure.js';
import { collection, dailyInfo, powerGuide } from './collection.js';
import { painter } from './paint.js';
import { soundscape } from './audio.js';
import { connect } from './account.js';

const $ = (id) => document.getElementById(id);
const canvas = $('field'),
  menu = $('menu'),
  view = painter(canvas),
  audio = soundscape();
const box = document.querySelector('.case'),
  area = document.querySelector('.field');
const held = new Set(),
  reduced = matchMedia('(prefers-reduced-motion: reduce)');
let state = emptyState(),
  run = makeLevel(),
  vertical = true,
  portrait = false;
let point = { x: W / 2, y: H / 2 },
  pointer,
  elapsed = 0,
  pending = 0,
  lastTime = 0;
let modal,
  previousMenu,
  backToMenu,
  external = false,
  messageTimer,
  celebration = 0;

let queued = null,
  aiming = false,
  prediction = null,
  forecastAt = 0,
  awards = [],
  dailyDay = dayNumber(),
  replacing = false,
  albumPage = 'medals',
  vibration = false;
const feedbackKey = 'arcade.skyslice.vibration.v1';
try {
  vibration = localStorage.getItem(feedbackKey) === 'on';
} catch {}
const buzz = (ms) => {
  if (vibration && foreground()) navigator.vibrate?.(ms);
};
const foreground = () => !document.hidden;
const active = () => !!state.run && run.phase === 'live' && foreground() && !modal && !external;
const playable = () => !external && !modal && run.phase === 'live' && foreground() && account.available();
const best = () => (run.mode === 'daily' ? todayScore(state.best.today, run.day) : state.best[fieldOf(run)]);
let startingBest = {};
const descriptions = {
  infinite: [
    'Start with 2 balls. Add 1 per stage.',
    'Capture 70% to keep going. A broken beam costs one heart. Earn 250 points per heart on each clear and recover one heart per stage, up to three. Above 64 balls, clear every wave to finish the stage.',
  ],
  daily: ['Daily challenge', 'Complete a seeded board shared by all players.'],
  ascent: [
    'Take on 12 levels with three hearts.',
    'Reach the capture goal. Each 1% earns 50 points. Chain 5% captures for up to 2×. Each third level has a Titan. A broken beam costs a heart and resets the streak. Clear a level for 250 per heart and recover one heart.',
  ],
  blitz: [
    'Race the clock for 60 seconds.',
    'Your first cut or slow time starts the clock. Capture 60% for 500 extra points and a fresh board. Chain captures across boards for up to 3×. A break costs 3 seconds and resets your streak.',
  ],
  hunt: [
    'Line up stars across 8 constellations.',
    'Collect every star. Seal a beam through a star for 600 points or capture its area for 300. Each extra star in one cut adds 200. Beat par for an efficiency bonus. Breaks cost hearts. Clear a board for 250 per heart and recover one heart.',
  ],
  precision: [
    'Clear 6 boards with 8 cuts each.',
    'Every attempt costs a cut, including a wall or a break. Double the area in one cut for four times the points. A 10% slice earns 200. Each unused cut adds 400 on clearing the board.',
  ],
};
const format = (n) => n.toLocaleString('en-US');
const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });

function hudValue(id, value, digits) {
  const node = $(id);
  const long = String(value).length > digits + 1;
  node.textContent = long ? compact.format(value) : String(value).padStart(digits, '0');
  node.title = format(value);
  node.setAttribute('aria-label', node.title);
}

export const account = connect({
  state: () => state,
  active,
  restore,
  onServicesChange: syncServices,
  status: (text) => {
    $('status').textContent = text;
  },
  overlay(open) {
    external = open;
    if (open) pauseInput();
    else if (backToMenu) {
      const old = backToMenu;
      backToMenu = null;
      show(old);
    } else if (state.run && run.phase !== 'live' && !celebration) show('result');
    syncSound();
  },
});

function resize() {
  const available = area.getBoundingClientRect();
  const maxWidth = available.width - 14;
  const maxHeight = available.height - document.querySelector('.readout').offsetHeight - 14;
  portrait = maxWidth < maxHeight;
  const ratio = portrait ? H / W : W / H;
  const w = Math.max(1, Math.min(maxWidth, maxHeight * ratio));
  $('board').style.width = w + 14 + 'px';
  box.style.height = w / ratio + 14 + 'px';
  pointer = queued = null;
  view.resize(portrait);
  render(0);
}
function render(dt) {
  const cursor = point && !modal && !external ? aim(run, point.x, point.y, vertical !== portrait) : null;
  const now = performance.now();
  if (!cursor || !aiming) prediction = null;
  else if (!prediction || now >= forecastAt) {
    prediction = forecast(run, cursor);
    forecastAt = now + 70;
  }
  view.draw(run, cursor, dt, !state.run, state.skin, prediction, queued);
}
function syncSound() {
  audio.scene(!foreground() || external, !!modal, run.mode === 'blitz' ? 12 : run.level, world(run));
}
function mixUI() {
  for (const name of ['music', 'effects']) {
    const input = $(name);
    input.value = audio.mix[name];
    input.nextElementSibling.value = input.value + '%';
  }
  const label = audio.mix.muted ? 'Unmute' : 'Mute';
  $('sound').textContent = label;
  $('mute').title = label + ' (M)';
  $('mute').setAttribute('aria-label', label);
  $('mute')
    .querySelector('use')
    .setAttribute('href', audio.mix.muted ? '#muteIcon' : '#soundIcon');
}
function mute() {
  audio.set('muted', !audio.mix.muted);
  mixUI();
  audio.cue('turn');
}
function say(text) {
  clearTimeout(messageTimer);
  $('notice').textContent = text;
  $('notice').classList.toggle('show', !!text);
  messageTimer = setTimeout(() => $('notice').classList.remove('show'), 1450);
}
function updateTime() {
  const label = run.focus === -1 ? 'Slow time' : run.focus > 0 ? run.focus.toFixed(1) + 's' : 'Used';
  const span = $('focus').querySelector('span');
  if (span.textContent !== label) span.textContent = label;
  box.classList.toggle('focus', run.focus > 0);
  $('focus').classList.toggle('lit', run.focus > 0);
  $('focus').disabled = run.focus !== -1 || run.phase !== 'live';
}
function budget() {
  const seconds = Math.ceil((run.ticks ?? 0) / ticksPerSecond);
  const blitz = run.mode === 'blitz';
  const label = blitz
    ? seconds === 60
      ? '1:00'
      : '0:' + String(seconds).padStart(2, '0')
    : run.cuts + ' / ' + (run.mode === 'daily' ? 5 : cutsPerBoard);
  if ($('budget').textContent !== label) $('budget').textContent = label;
  $('budget').classList.toggle('urgent', blitz ? seconds <= 10 : run.cuts <= 2);
}
function powersHUD() {
  const name = run.effect || run.gear,
    button = $('power');
  const timer = run.remaining ? ' ' + Math.ceil(run.remaining / 120) + 's' : '';
  const label = (name || 'Crystal') + timer;
  const span = button.querySelector('span');
  const text = mission(run);
  if ($('mission').textContent !== text) $('mission').textContent = text;
  const stamp = [label, run.gear, run.effect, run.phase].join('|');
  if (button.dataset.stamp === stamp) return;
  button.dataset.stamp = stamp;
  span.textContent = label;
  button.disabled = !!run.effect || !run.gear || run.phase !== 'live';
  button.classList.toggle('charged', !!name);
  button.style.setProperty('--power', name ? powerInfo[name][2] : '#8ba3cf');
  button.title = name
    ? name + ' · ' + powerInfo[name][1] + (run.effect && run.gear ? ' Next up · ' + run.gear : '')
    : 'Capture a crystal and press E to activate it';
  box.dataset.effect = run.effect || '';
}
function resetInput() {
  queued = pointer = prediction = null;
  aiming = false;
  awards = [];
  held.clear();
}
function hud() {
  powersHUD();
  document.body.dataset.world = world(run);
  document.body.dataset.sky = state.skin.sky;
  document.body.style.setProperty('--world', regions[world(run)]?.[2] || '#86faff');
  const { mode } = run,
    hunt = mode === 'hunt',
    blitz = mode === 'blitz';
  const title = modes[mode].title;
  $('mode').dataset.mode = mode;
  $('mode').setAttribute('aria-label', 'Game modes, ' + title);
  $('mode')
    .querySelector('use')
    .setAttribute('href', '#' + mode + 'Icon');
  $('modeName').textContent = title;
  $('stage').textContent =
    mode === 'infinite' ? 'Stage' : blitz ? 'Board' : mode === 'daily' ? 'Daily' : 'Level';
  hudValue('level', run.level, 2);
  hudValue('score', run.score, 6);
  $('combo').textContent = run.chain > 1 ? '×' + multiplier(run) : '';
  $('high').textContent = format(Math.max(best(), run.score));
  $('resource').textContent = blitz ? 'Time' : run.cuts !== undefined ? 'Cuts' : 'Lives';
  $('hearts').hidden = run.lives === null;
  $('budget').hidden = run.lives !== null;
  if (run.lives === null) budget();
  else {
    [...$('hearts').children].forEach((heart, i) => heart.classList.toggle('spent', i >= run.lives));
    $('hearts').setAttribute('aria-label', run.lives + ' lives');
  }
  const n = progress(run),
    goal = goalFor(run);
  $('percent').textContent = hunt ? n + ' ★' : n + '%';
  $('unit').textContent = hunt ? 'collected' : 'captured';
  $('goal').textContent = hunt ? goal + ' ★' : goal + '%';
  $('fill').style.width = Math.min(100, (100 * n) / goal) + '%';
  $('track').setAttribute('aria-label', hunt ? 'Stars collected' : 'Area captured');
  $('track').setAttribute('aria-valuemax', goal);
  $('track').setAttribute('aria-valuenow', Math.min(n, goal));
  updateTime();
}

function restore(snapshot, switching = false) {
  state = upgrade(snapshot);
  if (!switching) startingBest = { ...state.best };
  run = state.run || makeLevel(1, null, state.mode);
  pending = celebration = lastTime = 0;
  view.reset();
  resetInput();
  point = { x: W / 2, y: H / 2 };
  say('');
  hide();
  hud();
  if (state.run && !external && (!switching || run.phase !== 'live'))
    show(run.phase === 'live' ? 'pause' : 'result', true);
  render(0);
}
function chooseMode(mode) {
  if (!account.available()) return;
  if (state.mode === mode && finished(run)) return next(false);
  if (state.mode === mode && run.phase === 'live') {
    hide();
    canvas.focus({ preventScroll: true });
    return;
  }
  account.checkpoint();
  restore(selectMode(state, mode), true);
  account.save(true);
  audio.cue('turn');
  if (!modal) canvas.focus({ preventScroll: true });
  if (!state.run && mode !== 'ascent')
    say(
      {
        infinite: 'Capture 70% to advance',
        blitz: 'Slice to start the clock',
        hunt: 'Slice through the gold stars',
        precision: 'Eight cuts · Make each count',
      }[mode],
    );
}
function populateModes() {
  const buttons = Object.entries(modes).map(([mode, { title, field }]) => {
    const button = document.createElement('button');
    button.dataset.mode = mode;
    const current = mode === state.mode;
    const saved = current ? state.run : state.parked[mode];
    const action = mode === 'daily' ? 'Open' : saved && !finished(saved) ? 'Resume · ' + saved.level : 'Play';
    if (current) button.setAttribute('aria-current', 'true');
    button.innerHTML =
      '<svg><use href="#' +
      mode +
      'Icon"/></svg><strong>' +
      title +
      '</strong><span>' +
      (mode === 'daily'
        ? challenge(dayNumber()) +
          ' · ' +
          (state.calendar.day >= dayNumber() - 1 ? state.calendar.streak : 0) +
          ' day streak'
        : descriptions[mode][0]) +
      '</span><div><span>Best ' +
      format(
        mode === 'daily' ? todayScore(state.best.today) : state.best[saved?.legacy ? fieldOf(saved) : field],
      ) +
      '</span><b>' +
      action +
      ' ›</b></div>';
    button.onclick = () => (mode === 'daily' ? openDaily() : chooseMode(mode));
    return button;
  });
  $('choices').replaceChildren(...buttons);
}
function begin() {
  if (!state.run) {
    startingBest[fieldOf(run)] = best();
    state.run = run;
    view.reset();
    account.start();
  }
}
function save(immediate = false) {
  if (!state.run) return;
  state.best = recordsFromState(state);
  account.save(immediate);
}
function next(advance) {
  if (!account.available()) return;
  account.checkpoint();
  if (!advance && state.run && !finished(run)) account.end('quit');
  if (!advance) startingBest[fieldOf(run)] = best();
  const day = run.day;
  run = advance ? nextBoard(run) : makeLevel(1, null, state.mode, day);
  resetInput();
  state.run = !advance && ['blitz', 'daily'].includes(run.mode) ? null : run;
  pending = celebration = 0;
  point = { x: W / 2, y: H / 2 };
  view.reset();
  say('');
  hud();
  hide();
  if (!advance && state.run) account.start();
  audio.cue('turn');
  if (state.run) save(true);
  else account.save(true);
}
function onEvent(type, data) {
  view.event(type, data);
  audio.cue(type, type === 'bounce' ? data.i : run.chain);
  if (type === 'bounce' || type === 'warp') return;
  const earned = award(state, run, type, data);
  awards.push(...earned);
  if (earned.length) audio.cue('reward');
  if (type === 'shield') say('Shield saved your streak');
  if (type === 'capture') {
    buzz(data.feat ? 30 : 10);
    if (data.feat || data.close) audio.cue('combo', Math.min(5, run.chain));
    if (data.pickup) audio.cue('pickup');
  }
  if (data.stars?.length) {
    audio.cue('stars', data.stars.length);
    const effect =
      data.stars.length > 1
        ? data.stars.length + ' stars'
        : data.stars[0].direct
          ? 'Direct hit'
          : 'Star collected';
    say(effect + ' · +' + format(data.starPoints));
  }
  if (type === 'capture') {
    const parts = [
      data.feat,
      data.close ? 'Close call' : '',
      data.pickup ? data.pickup + ' ready' : '',
    ].filter(Boolean);
    if (parts.length) say(parts.join(' · '));
    else if (!data.stars.length && earned.length) say('Badge · ' + earned[0]);
  }
  if (type === 'split') say(data.twins ? 'Splitter · Two new orbs!' : 'Wall sealed · Slice either side');
  if (type === 'clear' && run.mode === 'blitz') say('Board clear · +500');
  if (type === 'break') {
    buzz([25, 35, 25]);
    say(
      run.phase !== 'live'
        ? ''
        : run.mode === 'blitz'
          ? 'Beam broken · −3s'
          : run.cuts !== undefined
            ? 'Beam broken · −1 cut'
            : 'Beam broken · −1 heart',
    );
    if (!reduced.matches)
      box.animate?.(
        [{ transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'translateX(0)' }],
        { duration: 140, iterations: 2 },
      );
  }
  // A clearing capture is immediately followed by the clear event.
  if (type === 'capture' && run.phase === 'clear') return;
  hud();
  const terminal = run.phase !== 'live';
  if (terminal) {
    queued = null;
    celebration = 0.9;
    if (finished(run))
      account.end(run.phase === 'timeout' ? 'completed' : run.phase === 'lost' ? 'lost' : 'won');
    if (run.phase === 'timeout') audio.cue('finish');
    if (run.phase === 'lost') audio.cue('lost');
  }
  save(terminal);
}
function pauseInput() {
  pointer = queued = null;
  held.clear();
  if (state.run && run.phase === 'live') save(true);
}
function hide() {
  modal = null;
  lastTime = 0;
  menu.close();
  syncSound();
}
function resultText() {
  const { mode, phase, level } = run;
  if (mode === 'infinite') {
    if (phase === 'lost') {
      const n = cleared(run);
      return [
        'Out of hearts',
        format(n) + (n === 1 ? ' stage' : ' stages') + ' cleared · ' + progress(run) + '% captured',
      ];
    }
    return [
      moreWaves(run) ? 'Wave clear' : 'Stage clear',
      progress(run) + '% captured · +' + format(bonus(run)) + ' heart bonus',
    ];
  }
  if (phase === 'timeout')
    return [
      'Time’s up',
      level - 1 + (level === 2 ? ' board' : ' boards') + ' cleared · ' + progress(run) + '% on this board',
    ];
  const amount =
    mode === 'hunt' ? progress(run) + ' / ' + target(level, mode) + ' stars' : progress(run) + '% captured';
  if (phase === 'lost') return [run.cuts !== undefined ? 'Out of cuts' : 'Out of hearts', amount];
  const title = finished(run)
    ? {
        ascent: 'Sky mastered',
        hunt: 'All stars found',
        precision: 'Perfect aim',
        blitz: 'Sky mastered',
        daily: 'Challenge won',
      }[mode]
    : 'Level clear';
  const reward = run.cuts !== undefined ? 'unused cuts' : mode === 'blitz' ? 'board bonus' : 'heart bonus';
  return [
    title,
    amount +
      ' · +' +
      format(bonus(run) - efficiency(run)) +
      ' ' +
      reward +
      (efficiency(run) ? ' · +' + efficiency(run) + ' efficiency' : ''),
  ];
}
function syncServices() {
  $('privacy').hidden = !account.settings;
  $('rank').hidden = !account.rankings;
  $('todayRank').hidden = !account.rankings;
}
function show(kind, restoring = false) {
  if (external) return;
  const picker = kind === 'modes',
    album = kind === 'album',
    daily = kind === 'daily';
  if (run.phase !== 'live' && !picker && !album && !daily) {
    kind = 'result';
    celebration = 0;
  }
  if (!modal && !restoring) pauseInput();
  modal = kind;
  const pause = kind === 'pause',
    help = kind === 'help',
    result = kind === 'result';
  const mode = modes[run.mode];
  $('options').hidden = !pause;
  $('instructions').hidden = !help;
  $('result').hidden = !result && kind !== 'restart';
  $('picker').hidden = !picker;
  $('primary').hidden = picker || album;
  $('dailyPanel').hidden = !daily;
  $('album').hidden = !album;
  menu.classList.toggle('collecting', album);
  if (album) renderAlbum();
  menu.classList.toggle('picking', picker);
  $('extra').hidden = !pause && !result;
  syncServices();
  $('restart').disabled = !state.run;
  $('close').hidden = result;
  $('eyebrow').textContent =
    picker || album || daily
      ? 'SkySlice'
      : mode.title +
        (run.mode === 'infinite'
          ? ' · Stage ' + format(run.level)
          : run.mode === 'blitz'
            ? ' · Board ' + run.level
            : ' · Level ' + run.level + ' / ' + mode.levels);
  $('objective').textContent = descriptions[run.mode][0];
  $('rules').textContent = run.mode === 'daily' ? dailyRules[challenge(run.day)] : descriptions[run.mode][1];
  const tips = run.balls.map((_, i) => enemyInfo[enemy(run, i)]).filter(Boolean);
  $('specialRules').textContent = [regions[world(run)]?.[1], ...tips].filter(Boolean).join(' ');
  $('specialRules').hidden = !$('specialRules').textContent;
  if (run.legacy)
    $('rules').textContent =
      'Your original rules and score continue until the end of this run. Restart for the new worlds and bonuses.';
  const [heading, summary] = result
    ? resultText()
    : ['', 'Restart ' + mode.title + '? Your best score stays.'];
  const advanceLabel =
    run.mode === 'infinite'
      ? moreWaves(run)
        ? 'Next wave'
        : 'Next stage'
      : run.mode === 'blitz'
        ? 'Next board'
        : 'Next level';
  const [title, action] = {
    modes: ['Game modes', ''],
    album: ['Trophy room', ''],
    infinite: [
      'Start with 2 balls. Add 1 per stage.',
      'Capture 70% to keep going. A broken beam costs one heart. Earn 250 points per heart on each clear and recover one heart per stage, up to three. Above 64 balls, clear every wave to finish the stage.',
    ],
    daily: ['Daily challenge', daily ? dailyInfo(state, dailyDay, replacing) : ''],
    pause: ['Paused', 'Resume'],
    help: ['How to play', 'Got it'],
    restart: ['Restart run?', 'Restart run'],
    result: [heading, finished(run) ? 'Play again' : advanceLabel],
  }[kind];
  $('heading').textContent = title;
  $('summary').textContent = summary;
  const grade = medal(run);
  $('spoils').textContent =
    result && grade
      ? run.mode === 'daily'
        ? run.day === dayNumber()
          ? state.calendar.streak + ' day streak'
          : 'Replay complete'
        : medalNames[grade] + ' medal · ' + run.tries + ' cuts · Par ' + par(run)
      : '';
  if (result && run.mode === 'infinite') {
    const n = run.level + 2;
    const waveCount = waves(run.level + 1);
    $('spoils').textContent = finished(run)
      ? 'Best stages cleared · ' + format(state.best.stages)
      : moreWaves(run)
        ? 'Wave ' + (run.wave + 1) + ' of ' + waves(run.level) + ' up next'
        : 'Next stage · ' +
          format(n) +
          ' balls' +
          (waveCount > 1 ? ' in ' + waveCount + ' waves' : '') +
          (run.lives < 3 ? ' · +1 heart' : '');
  }
  if (result && awards.length)
    $('spoils').textContent += ($('spoils').textContent ? ' · ' : '') + 'Unlocked ' + awards.join(', ');
  $('final').textContent = format(run.score);
  $('best').textContent = format(Math.max(best(), run.score));
  $('bestLabel').textContent =
    result && run.score > startingBest[fieldOf(run)]
      ? 'New best!'
      : run.mode === 'daily'
        ? 'Date best'
        : 'Best';
  $('primary').textContent = action;
  if (picker) populateModes();
  if (!menu.open) menu.showModal();
  menu.scrollTop = 0;
  (picker
    ? $('choices').querySelector('[aria-current]')
    : album
      ? $('album').querySelector('[aria-pressed=true]')
      : $('primary')
  ).focus({ preventScroll: true });
  syncSound();
}
function back() {
  if (modal === 'result') return;
  if (modal === 'daily') return show('modes');
  if (modal === 'restart') show('pause');
  else if (previousMenu && (modal === 'help' || modal === 'modes' || modal === 'album')) show(previousMenu);
  else if (run.phase !== 'live') show('result');
  else hide();
}
function shared(kind) {
  const modalBoard =
    modal === 'daily' || run.mode === 'daily'
      ? 'skyslice-today-v1'
      : run.mode === 'infinite'
        ? 'skyslice-infinite-v1'
        : 'skyslice-' + (run.mode === 'ascent' ? 'score' : run.mode) + (run.legacy ? '-v1' : '-v2');
  backToMenu = modal;
  hide();
  if (kind === 'rank') {
    account.feature('leaderboard');
    account.boards($('pause'), modalBoard);
  } else account.privacy();
}
$('primary').onclick = () => {
  if (modal === 'daily') return launchDaily();
  if (modal === 'result') next(!finished(run));
  else if (modal === 'restart') next(false);
  else back();
};
$('close').onclick = back;
menu.oncancel = (e) => {
  e.preventDefault();
  back();
};
$('restart').onclick = () => show('restart');
$('mode').onclick = $('switch').onclick = () => {
  previousMenu = modal;
  show('modes');
};
$('guide').onclick = $('help').onclick = () => {
  previousMenu = modal;
  show('help');
};
$('pause').onclick = () => {
  if (run.phase !== 'live') {
    celebration = 0;
    return show('result');
  }
  account.feature('settings');
  show('pause');
};
$('rank').onclick = () => shared('rank');
$('privacy').onclick = () => shared('privacy');
$('mute').onclick = $('sound').onclick = mute;
for (const k of ['music', 'effects']) {
  $(k).oninput = () => {
    audio.set(k, Number($(k).value));
    mixUI();
  };
  $(k).onchange = () => audio.cue('turn');
}
$('fullscreen').hidden = !document.fullscreenEnabled;
$('fullscreen').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    $('fullscreen').hidden = true;
  }
};
document.onfullscreenchange = () => {
  $('fullscreen').textContent = document.fullscreenElement ? 'Exit fullscreen' : 'Fullscreen';
};

function openDaily(day = dayNumber()) {
  dailyDay = day;
  const saved = state.mode === 'daily' ? state.run : state.parked.daily;
  replacing = !!(saved && saved.day !== day && saved.phase === 'live');
  $('entryCode').value = '';
  show('daily');
}
function launchDaily() {
  if (!account.available()) return;
  const saved = state.mode === 'daily' ? state.run : state.parked.daily;
  if (saved?.day === dailyDay && !finished(saved)) return chooseMode('daily');
  account.checkpoint();
  if (saved && saved.phase === 'live') account.quitDaily();
  const chosen = selectMode(state, 'daily');
  restore({ ...chosen, run: null }, true);
  run = makeLevel(1, null, 'daily', dailyDay);
  hud();
  render(0);
  account.save(true);
  say('Target · ' + goalFor(run) + '%');
  canvas.focus({ preventScroll: true });
}
$('todayRank').onclick = () => shared('rank');
$('openCode').onclick = () => {
  const day = parseCode($('entryCode').value);
  if (!day) {
    $('codeStatus').textContent = 'Use SKY-YYYYMMDD for today or an earlier date.';
    return;
  }
  openDaily(day);
};
$('copyCode').onclick = async () => {
  const code = dayCode(dailyDay);
  try {
    await navigator.clipboard.writeText(code);
    $('codeStatus').textContent = code + ' copied. Friends can enter it under Daily.';
    account.feature('challenge_shared');
  } catch {
    $('entryCode').value = code;
    $('entryCode').select();
    $('codeStatus').textContent = 'Copy the selected challenge code.';
  }
};
function renderAlbum() {
  collection(state, albumPage, (group, index) => {
    state.skin[group] = index;
    hud();
    render(0);
    account.save(true);
    audio.cue('turn');
  });
}
for (const tab of document.querySelectorAll('[data-tab]'))
  tab.onclick = () => {
    albumPage = tab.dataset.tab;
    renderAlbum();
  };
$('showAlbum').onclick = $('collection').onclick = () => {
  previousMenu = modal;
  show('album');
};
function vibrationUI() {
  $('vibrate').setAttribute('aria-pressed', vibration);
  $('vibrate').textContent = 'Vibration ' + (vibration ? 'on' : 'off');
}
$('vibrate').hidden = !navigator.vibrate;
$('vibrate').onclick = () => {
  vibration = !vibration;
  try {
    localStorage.setItem(feedbackKey, vibration ? 'on' : 'off');
  } catch {}
  vibrationUI();
  buzz(25);
};
vibrationUI();
powerGuide();
function activate() {
  if (!playable() || !usePower(run)) return;
  audio.cue('pickup');
  const earned = award(state, run, 'use', {});
  awards.push(...earned);
  say(
    run.effect === 'Shield'
      ? 'Shield · One break protected'
      : run.effect + ' · ' + Math.ceil(run.remaining / 120) + ' seconds',
  );
  buzz(15);
  powersHUD();
  save();
}
$('power').onclick = activate;

function rotate(v) {
  forecastAt = 0;
  if (!playable()) return;
  if (v !== vertical) audio.cue('turn');
  if (!point && !run.cut) {
    const a = run.rooms[0];
    point = { x: (a.left + a.right) / 2, y: (a.top + a.bottom) / 2 };
  }
  vertical = v;
  $('vertical').setAttribute('aria-pressed', vertical);
  $('horizontal').setAttribute('aria-pressed', !vertical);
}
function slow() {
  if (!playable() || run.focus !== -1) return;
  begin();
  run.focus = 4;
  audio.cue('slow');
  updateTime();
  save();
}
function fire() {
  if (!account.available()) return say($('status').textContent);
  if (!playable() || !point) return;
  if (run.cut) {
    queued = { ...point, vertical: vertical !== portrait };
    say('Next cut queued');
    return;
  }
  const cut = aim(run, point.x, point.y, vertical !== portrait);
  if (!cut) return say('Aim inside a dark section');
  begin();
  say('');
  run.cut = cut;
  audio.cue('cut');
  save();
}
$('vertical').onclick = () => rotate(true);
$('horizontal').onclick = () => rotate(false);
$('focus').onclick = slow;
function locate(e) {
  const rect = canvas.getBoundingClientRect();
  const u = (e.clientX - rect.left) / rect.width,
    v = (e.clientY - rect.top) / rect.height;
  return portrait ? { x: v * W, y: (1 - u) * H } : { x: u * W, y: v * H };
}
canvas.oncontextmenu = (e) => e.preventDefault();
canvas.onpointerdown = (e) => {
  if (!e.isPrimary || external || modal) return;
  e.preventDefault();
  window.focus();
  canvas.focus({ preventScroll: true });
  point = locate(e);
  aiming = true;
  if (e.button === 2) return rotate(!vertical);
  if (e.button !== 0) return;
  canvas.setPointerCapture(e.pointerId);
  pointer = { id: e.pointerId, x: e.clientX, y: e.clientY, at: performance.now(), swipe: false };
};
function drag(e) {
  if (e.pointerId !== pointer.id) return;
  const dx = e.clientX - pointer.x,
    dy = e.clientY - pointer.y;
  if (!pointer.swipe && (e.pointerType === 'mouse' || performance.now() - pointer.at > 240)) {
    point = locate(e);
  } else if (Math.max(Math.abs(dx), Math.abs(dy)) >= 12) {
    pointer.swipe = true;
    rotate(Math.abs(dx) < Math.abs(dy));
  }
}
canvas.onpointermove = (e) => {
  if (!e.isPrimary || modal || external) return;
  aiming = true;
  if (pointer) drag(e);
  else point = locate(e);
};
canvas.onpointerup = (e) => {
  if (pointer?.id !== e.pointerId) return;
  drag(e);
  pointer = null;
  const { x, y } = locate(e);
  if (x < 0 || y < 0 || x > W || y > H) {
    point = null;
    say('Cut cancelled');
    return;
  }
  fire();
  if (e.pointerType === 'mouse') point = locate(e);
};
canvas.onpointercancel = () => {
  pointer = null;
};
canvas.onpointerleave = () => {
  if (!pointer) point = null;
};

window.addEventListener('pointerdown', () => audio.unlock(), true);
// A previously clicked tool must not consume the next Space or Enter.
document.querySelector('main').addEventListener('click', (e) => {
  if (e.detail && e.target.closest('button') && !modal) document.activeElement.blur();
});
window.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || external || e.target.closest?.('#account')) return;
  audio.unlock();
  if (modal) {
    if (e.key === 'Enter' && e.target === $('entryCode')) {
      $('openCode').click();
      e.preventDefault();
    }
    return;
  }
  const key = e.key.toLowerCase();
  if (
    (key === 'enter' || key === ' ') &&
    e.target instanceof HTMLButtonElement &&
    e.target.matches(':focus-visible')
  )
    return;
  if (
    ![
      'arrowup',
      'arrowdown',
      'arrowleft',
      'arrowright',
      'w',
      'a',
      's',
      'd',
      'enter',
      ' ',
      'f',
      'm',
      'g',
      'e',
      't',
      'escape',
      'p',
      '?',
    ].includes(key)
  )
    return;
  e.preventDefault();
  if (e.repeat) return;
  if (key === 'escape' || key === 'p') return $('pause').click();
  if (key === 'e') return activate();
  if (key === 't') return $('collection').click();
  if (key === 'g') return $('mode').click();
  if (key === '?') return $('help').click();
  if (key === 'm') return mute();
  if (key === 'f') return slow();
  aiming = true;
  if (key === ' ') return rotate(!vertical);
  point ||= { x: W / 2, y: H / 2 };
  if (key === 'enter') return fire();
  canvas.focus({ preventScroll: true });
  held.add(key);
  move(0.025);
});
window.addEventListener('keyup', (e) => held.delete(e.key.toLowerCase()));
function move(dt, stickX = 0, stickY = 0) {
  const right = held.has('arrowright') || held.has('d');
  const left = held.has('arrowleft') || held.has('a');
  const down = held.has('arrowdown') || held.has('s');
  const up = held.has('arrowup') || held.has('w');
  const dx = ((right - left) + stickX) * dt * 385;
  const dy = ((down - up) + stickY) * dt * 385;
  point ||= { x: W / 2, y: H / 2 };
  point.x = clamp(point.x + (portrait ? dy : dx), 1, W - 1);
  point.y = clamp(point.y + (portrait ? -dx : dy), 1, H - 1);
}

const padPrev = { cut: false, rot: false, slow: false, power: false, pause: false };
function pollGamepad(dt) {
  const pad = navigator.getGamepads?.()?.find(Boolean);
  if (!pad) return;
  const cutBtn = !!(pad.buttons[0]?.pressed || pad.buttons[7]?.pressed);
  const rotBtn = !!(pad.buttons[1]?.pressed || pad.buttons[5]?.pressed);
  const slowBtn = !!(pad.buttons[4]?.pressed || pad.buttons[6]?.pressed);
  const powerBtn = !!pad.buttons[3]?.pressed;
  const pauseBtn = !!pad.buttons[9]?.pressed;

  if (pauseBtn && !padPrev.pause) {
    audio.unlock();
    if (modal) back();
    else $('pause').click();
  } else if (!modal && !external) {
    const deadzone = 0.2;
    let sx = Math.abs(pad.axes[0] || 0) > deadzone ? pad.axes[0] : 0;
    let sy = Math.abs(pad.axes[1] || 0) > deadzone ? pad.axes[1] : 0;
    if (pad.buttons[14]?.pressed) sx -= 1;
    if (pad.buttons[15]?.pressed) sx += 1;
    if (pad.buttons[12]?.pressed) sy -= 1;
    if (pad.buttons[13]?.pressed) sy += 1;
    if (sx || sy) {
      aiming = true;
      move(dt, clamp(sx, -1, 1), clamp(sy, -1, 1));
    }
    if (rotBtn && !padPrev.rot) {
      audio.unlock();
      aiming = true;
      rotate(!vertical);
    }
    if (cutBtn && !padPrev.cut) {
      audio.unlock();
      aiming = true;
      point ||= { x: W / 2, y: H / 2 };
      fire();
    }
    if (slowBtn && !padPrev.slow) {
      audio.unlock();
      slow();
    }
    if (powerBtn && !padPrev.power) {
      audio.unlock();
      activate();
    }
  }
  padPrev.cut = cutBtn;
  padPrev.rot = rotBtn;
  padPrev.slow = slowBtn;
  padPrev.power = powerBtn;
  padPrev.pause = pauseBtn;
}

function visibility() {
  if (!foreground() && !modal && !external) {
    if (state.run && run.phase === 'live') show('pause');
    else pauseInput();
  }
  lastTime = 0;
  syncSound();
}
window.addEventListener('blur', visibility);
window.addEventListener('focus', visibility);
document.addEventListener('visibilitychange', visibility);
window.addEventListener('pagehide', pauseInput);

function frame(now) {
  const elapsedFrame = lastTime ? (now - lastTime) / 1000 : 0;
  const dt = Math.min(0.075, elapsedFrame);
  lastTime = now;
  pollGamepad(dt);
  if (foreground() && !modal && !external && account.available()) {
    if (held.size) move(dt);

    if (celebration > 0) {
      celebration = Math.max(0, celebration - dt);
      if (!celebration) {
        if (run.mode === 'blitz' && !finished(run)) next(true);
        else show('result');
      }
    } else if (!state.run) {
      elapsed += dt;
      if (!reduced.matches) drift(run, elapsed);
    } else if (active()) {
      const slowing = run.focus > 0,
        seconds = Math.ceil((run.ticks ?? 0) / ticksPerSecond);
      // Bound physics work after a long frame, while charging the whole active frame to Blitz.
      if (run.mode === 'blitz' && elapsedFrame > dt)
        elapse(run, Math.round((elapsedFrame - dt) / tick), onEvent);
      pending += dt;
      while (pending >= tick) {
        step(run, onEvent);
        pending -= tick;
      }
      if (queued && run.phase === 'live' && !run.cut) {
        const { x, y, vertical } = queued;
        queued = null;
        const cut = aim(run, x, y, vertical);
        if (cut) {
          run.cut = cut;
          audio.cue('cut');
          save();
        } else say('Queued area already captured');
      }
      if (slowing) updateTime();
      if (run.clock % 12 < 9 || run.effect || box.dataset.effect) powersHUD();
      if (run.mode === 'blitz' && run.phase === 'live') {
        const left = Math.ceil(run.ticks / ticksPerSecond);
        if (seconds !== left) {
          budget();
          if (left <= 5) audio.cue('tick', left);
          if (left % 5 === 0) save();
        }
      }
    }
    render(dt);
  }
  requestAnimationFrame(frame);
}

new ResizeObserver(resize).observe(area);
window.addEventListener('resize', resize);
resize();
mixUI();
hud();
syncSound();
void account.init();
requestAnimationFrame(frame);
