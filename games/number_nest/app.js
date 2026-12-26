import { audio } from './audio.js?v=3';
import { connect } from './account.js';
import { fresh, NEST_SIZE } from './contract.js';
import { begin, colour, mode, question, solve } from './game.js?v=2';

const $ = id => document.getElementById(id);
const choices = [$('left'), $('right')];
const colours = ['#ffcf2f', '#47caff', '#ff88a2', '#68dea6', '#b096ff', '#ff9946'];
const artwork = './assets/cover.svg#';
const holds = new Set();
let state = fresh(), round, runMode, scene = 'title', elapsed = 0, lastFrame;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let flight = [];
const reminder = 4500;
let count = -1, nextCount = 0, nextHint = reminder, countOrder = [];
const focused = () => !document.hidden && true;
const awake = () => !holds.size && focused() && !$('play').disabled;
const active = () => awake() && scene === 'question';
const tint = index => colours[index % colours.length];

function sync() {
  document.body.classList.toggle('frozen', !awake());
  $('game').inert = holds.size > 0;
  audio.active(awake() && scene !== 'title');
  lastFrame = performance.now();
}

function overlay(key, open) {
  if (open) holds.add(key);
  else {
    holds.delete(key);
    if (holds.has('settings') && holds.size === 1 && !$('panel').open) {
      $('panel').showModal();
      $(key)?.focus();
    }
  }
  sync();
}

function sharedButton(key, open) {
  $(key).hidden = false;
  $(key).onclick = () => {
    overlay(key, true);
    $('panel').close();
    open();
  };
}

function change(next) {
  $('game').dataset.scene = scene = next;
  $('prompt').disabled = next !== 'question';
  elapsed = 0;
  count = -1;
  countOrder = [];
  lastFrame = performance.now();
}

function bird(x, y, scale, i, angle = 0, style = '') {
  return '<g class="' + style + '" transform="' + pose(x, y, scale, angle) +
    '" style="--delay:-' + (x % 23) / 7 + 's" color="' + tint(i) +
    '"><use href="' + artwork + 'chick"/></g>';
}

function pose(x, y, size, angle) {
  return 'translate(' + x + ' ' + y + ') rotate(' + angle + ') scale(' + size + ')';
}

// Show small sets side by side. Larger sets have one row per colour.
function perch(j, n, y = n >= 4 ? 344 : 365, size = Math.min(1.36, 3.02 / n)) {
  const offset = j - (n - 1) / 2;
  return [360 + offset * Math.min(182 * size, 542 / n), y, size, offset * 3];
}

function showChicks() {
  const { kind, left, right, total } = round;
  const stay = kind === 'subtract' ? total : left;
  const all = stay + right;
  const i = colour(state.stars);
  flight = Array.from({length:all}, (_, j) => {
    const moving = j >= stay;
    const full = all <= 3 || !right ? perch(j, all) :
      moving ? perch(j - stay, right, 230, Math.min(.71, 3.06 / right)) :
        perch(j, stay, 353, Math.min(.79, 3.12 / stay));
    const apart = moving ? [full[0] + 520, full[1] - 55, .4, 18] : perch(j, stay);
    return { moving, full, apart };
  });
  $('birds').innerHTML = flight.map(({moving, full:[x,y,size,angle]}) =>
    bird(x, y, size, moving ? i+1 : i, angle, moving ? 'moving' : '')).join('');
  // A stable hit area also catches taps between the moving wings and head.
  for (const chick of $('birds').children) {
    const target = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    target.setAttribute('x', '-92');
    target.setAttribute('y', '-200');
    target.setAttribute('width', '184');
    target.setAttribute('height', '194');
    target.classList.add('chick-target');
    chick.append(target);
  }
  if (right) arrange(0);
}

// Both directions share one path. The foreground clock freezes it on pause.
function arrange(ms) {
  const birds = $('birds').children;
  const t = Math.max(0, Math.min(1, (ms - 480) / 870));
  const progress = reducedMotion.matches ? Number(t >= .5) : t*t*(3-2*t);
  const together = round.kind === 'add' ? progress : 1 - progress;
  for (const [j, {moving, full, apart}] of flight.entries()) {
    const coords = full.map((v, k) => apart[k] + (v - apart[k]) * together);
    if (moving) {
      coords[1] -= 80 * Math.sin(Math.PI * together);
      birds[j].style.opacity = Math.min(1, together * 2.5);
    }
    birds[j].setAttribute('transform', pose(...coords));
  }
}

function sparkles(big) {
  $('sparkles').innerHTML = [[83,142], [596,91], [64,214], [645,204], [202,83], [523,152]]
    .slice(0, big ? 6 : 4).map(([x,y], i) =>
      '<g transform="translate(' + x + ' ' + y + ') rotate(' + (i % 2 ? 13 : -16) + ') scale(' +
      (i < 2 ? 1 : .52) + ')"><use style="--delay:-' + i * .4 + 's" href="' +
      artwork + (i < 2 && big ? 'star" stroke="#ff9830" color="#ffde39' : 'spark" color="#fffef0') + '"/></g>').join('');
}

function stars(n, earned = false) {
  $('stars').setAttribute('aria-label', n + ' of 5 stars');
  $('stars').innerHTML = Array.from({length:NEST_SIZE}, (_, i) =>
    '<svg viewBox="-41 -38 82 82" class="' + (i < n ? 'earned' : '') +
    (earned && i === n-1 ? ' new' : '') + '"><use href="' + artwork + 'star"/></svg>').join('');
}

function celebrate() {
  $('party').replaceChildren();
  for (let i = 0; i < 36; i++) {
    const fleck = document.createElement('i');
    fleck.style.background = tint(i);
    fleck.style.setProperty('--x', ((i % 2 ? 1 : -1) * (9 + Math.random() * 40)) + 'vw');
    fleck.style.setProperty('--y', (Math.random() * 62 - 45) + 'vh');
    fleck.style.animationDelay = (i % 7) * .035 + 's';
    $('party').append(fleck);
  }
}

function restore(snapshot, ready) {
  state = snapshot || fresh();
  change('title');
  flight = [];
  audio.quiet();
  $('play').disabled = !ready;
  $('answers').hidden = $('prompt').hidden = $('stars').hidden = true;
  $('birds').innerHTML = bird(180, 347, 1, 1, -10) + bird(539, 346, .98, 2, 10) + bird(360, 377, 1.41, 0);
  $('party').replaceChildren();
  $('description').textContent = '';
  sparkles(true);
  sync();
}

const account = connect({
  state: () => state, mode: () => runMode, active, restore, overlay, ready: sharedButton,
});
export { account };

function ask() {
  const starting = !state.seed;
  state = begin(state);
  round = question(state);
  runMode = mode(state.step);
  const { kind, left, right } = round;
  const sign = kind === 'add' ? '+' : '−';
  change(right ? 'flight' : 'question');
  nextHint = reminder;
  const i = colour(state.stars);
  $('party').replaceChildren();
  $('answers').hidden = !!right;
  $('prompt').hidden = $('stars').hidden = false;
  stars(state.step % NEST_SIZE);
  const term = (n, colour) => '<span class="term" style="--tint:' + tint(colour) + '">' + n + '</span>';
  $('question').innerHTML = right ? term(left, i) + ' ' + sign + ' ' + term(right, i+1) + ' = ?' : 'How many chicks?';
  const spoken = right ? left + (kind === 'add' ? ' plus ' : ' minus ') + right + '?' : 'How many chicks?';
  $('prompt').setAttribute('aria-label', spoken + ' Count along');
  showChicks();
  sparkles(false);
  for (const [index, button] of choices.entries()) {
    const n = round.choices[index];
    button.querySelector('span').textContent = n;
    button.querySelector('.dots').innerHTML = '<b></b>'.repeat(n);
    button.setAttribute('aria-label', n + (index ? ', right' : ', left'));
    button.className = 'answer';
  }
  $('description').textContent = spoken;
  sync();
  if (starting) {
    account.analytics.start(runMode);
    account.save();
  }
  audio.say(right ? left + (kind === 'add' ? '+' : '-') + right : 'count');
}

function finishFlight() {
  if (round.kind === 'subtract') {
    for (const chick of $('birds').querySelectorAll('.moving')) chick.remove();
  }
  change('question');
  $('answers').hidden = false;
  audio.say(round.kind);
}

function start() {
  if (!awake() || scene !== 'title') return;
  audio.unlock();
  $('play').blur();
  ask();
}

function showMatch() {
  for (const [i, choice] of choices.entries()) {
    choice.classList.add(round.choices[i] === round.total ? 'hint' : 'other');
  }
}

function hint(first = null) {
  // Repeated taps or arrow presses must never restart the count mid-word.
  if (!active() || count >= 0) return;
  countOrder = [...$('birds').children];
  if (first) {
    countOrder.splice(countOrder.indexOf(first), 1);
    countOrder.unshift(first);
  }
  count = 0;
  nextHint = Infinity;
  for (const chick of countOrder) {
    chick.classList.remove('jump');
    chick.querySelector('text')?.remove();
  }
  if (first) countNext();
  else {
    nextCount = elapsed + 970;
    audio.say('help');
  }
}

function countNext() {
  if (count) countOrder[count - 1].classList.remove('jump');
  if (count === countOrder.length) {
    count = -1;
    showMatch();
    nextHint = elapsed + 16000;
    audio.say('pick');
    return;
  }
  const chick = countOrder[count++];
  chick.classList.add('jump');
  const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  label.setAttribute('y', '-129');
  label.textContent = count;
  chick.append(label);
  $('description').textContent = count;
  audio.say(count);
  audio.chirp(count);
  nextCount = elapsed + 820;
}

function choose(n) {
  if (!active()) return;
  const next = solve(state, n);
  if (next === state) {
    showMatch();
    if (count >= 0) return;
    hint();
    choices[round.choices.indexOf(n)]?.classList.add('try');
    audio.tryAgain();
    return;
  }
  change('reward');
  state = next;
  const complete = !state.seed;
  account.save(complete);
  if (complete) account.analytics.end('completed');
  stars(complete ? NEST_SIZE : state.step % NEST_SIZE, true);
  for (const [i, button] of choices.entries()) {
    button.className = 'answer ' + (round.choices[i] === n ? 'correct' : 'dim');
  }
  for (const bird of $('birds').children) {
    bird.querySelector('text')?.remove();
    bird.classList.add('jump');
  }
  $('question').textContent = round.right ? $('question').textContent.replace('?', n) : n + (n === 1 ? ' chick!' : ' chicks!');
  $('prompt').setAttribute('aria-label', $('question').textContent);
  audio.say(n);
  audio.reward(false);
  celebrate();
}

function hatch() {
  change('egg');
  $('answers').hidden = true;
  $('birds').innerHTML = '<g transform="translate(360 360) scale(1.18)" class="egg"><use href="' + artwork + 'egg"/></g>';
  $('question').textContent = 'Five stars!';
  audio.say(colour(state.stars) % 2 ? 'great' : 'yes');
}

function frame(now) {
  const delta = Math.max(0, Math.min(100, now - lastFrame));
  lastFrame = now;
  if (awake() && scene !== 'title') {
    elapsed += delta;
    const finished = ms => elapsed >= ms && (!audio.speaking() || elapsed > ms + 1250);
    if (scene === 'flight') {
      arrange(elapsed);
      if (finished(1500)) finishFlight();
    } else if (scene === 'question') {
      if (elapsed >= nextHint) hint();
      if (count >= 0 && elapsed >= nextCount) countNext();
    } else if (scene === 'reward' && finished(1250)) {
      if (!state.seed) hatch();
      else ask();
    } else if (scene === 'egg' && finished(1200)) {
      change('friend');
      $('birds').innerHTML = bird(360, 377, 1.53, colour(state.stars), 0, 'hatch');
      $('question').textContent = 'A new friend!';
      sparkles(true);
      celebrate();
      audio.say('friend');
      audio.reward(true);
    } else if (scene === 'friend' && finished(1580)) ask();
  }
  requestAnimationFrame(frame);
}

function settings() {
  if (!awake()) return;
  account.checkpoint();
  overlay('settings', true);
  account.analytics.track('feature_used', {feature:'settings'});
  const hatched = Math.floor(state.stars / NEST_SIZE);
  $('friends').innerHTML = colours.map((_, i) => '<svg viewBox="-112 -241 224 241" fill="none">' +
    (i < hatched ? bird(0, 0, 1, i+1) : '<use href="' + artwork + 'egg"/>') + '</svg>').join('');
  $('record').textContent = state.stars.toLocaleString() + (state.stars === 1 ? ' star' : ' stars') + ' · ' +
    hatched.toLocaleString() + (hatched === 1 ? ' hatch' : ' hatches');
  $('panel').showModal();
}

function closePanel() {
  $('panel').close();
  overlay('settings', false);
  $('settings').focus({preventScroll:true});
}

function showAudio() {
  const { muted, music, effects } = audio.prefs;
  $('mute').setAttribute('aria-pressed', muted);
  $('mute').setAttribute('aria-label', muted ? 'Unmute' : 'Mute');
  $('silent').checked = muted;
  $('music').value = music;
  $('effects').value = effects;
}

$('play').onclick = start;
$('prompt').onclick = () => hint();
$('birds').onclick = event => {
  if (event.target.classList.contains('chick-target')) hint(event.target.parentElement);
};
$('settings').onclick = settings;
$('resume').onclick = closePanel;
$('panel').oncancel = e => { e.preventDefault(); closePanel(); };
$('mute').onclick = $('silent').onchange = () => {
  audio.unlock();
  audio.set('muted', !audio.prefs.muted);
  showAudio();
};
for (const name of ['music', 'effects']) $(name).oninput = () => audio.set(name, Number($(name).value));
choices.forEach((button, i) => {
  const dots = document.createElement('i');
  dots.className = 'dots';
  dots.setAttribute('aria-hidden', 'true');
  button.append(dots);
  button.onclick = () => choose(round.choices[i]);
});

window.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || !awake()) return;
  // With Num Lock off, browsers send navigation names for keypad digits.
  const key = /^Numpad[0-9]$/.test(event.code) ? event.code.slice(-1) : event.key;
  if (key === 'Escape' && !event.repeat) {
    event.preventDefault();
    return settings();
  }
  if (!/^([0-9]|Arrow(Left|Right|Up|Down))$/.test(key)) {
    if (scene === 'title' && event.target === document.body && (key === ' ' || key === 'Enter')) start();
    return;
  }
  event.preventDefault();
  if (event.repeat) return;
  if (scene === 'title') return start();
  if (!active()) return;
  if (key === 'ArrowUp' || key === 'ArrowDown') return hint();
  choose(key === 'ArrowLeft' ? round.choices[0] : key === 'ArrowRight' ? round.choices[1] : Number(key));
});
window.addEventListener('blur', () => overlay('blur', true));
window.addEventListener('focus', () => overlay('blur', false));
window.addEventListener('pagehide', () => overlay('away', true));
window.addEventListener('pageshow', () => overlay('away', false));
document.addEventListener('visibilitychange', sync);

showAudio();
restore(null, false);
requestAnimationFrame(frame);
void account.init();
