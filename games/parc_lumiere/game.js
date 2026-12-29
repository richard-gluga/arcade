import { board, canRide, condition, duration, finish, flavors, rest, tick } from './visit.js';
import { render, fireworks } from './scenes.js';
import { unlock, fx, silence, rush } from './audio.js';
import { createProgressStorage } from '../../sdk/arcade-sdk.js';
import {
  rides,
  clamp,
  fresh,
  valid,
  icon,
  symbol,
  medal,
  plaza,
  route,
  visitor,
  animatePark,
  count,
} from './park.js';

const $ = (s) => document.querySelector(s);
const main = $('main'),
  canvas = $('#scene'),
  c = canvas.getContext('2d');
const storage = createProgressStorage({ gameId: 'parc_lumiere', keys: ['visit'] });
let state = fresh();
try {
  const saved = JSON.parse(storage.getItem('visit'));
  if (valid(saved)) state = saved;
} catch {}
function save() {
  storage.setItem('visit', JSON.stringify(state));
}

const gauges = ['stamina', 'courage', 'dizzy'];
$('#stats').innerHTML = gauges
  .map(
    (name, i) =>
      '<div class="stat">' +
      icon(i + 8) +
      '<b>' +
      ['Stamina', 'Courage', 'Dizzy'][i] +
      '<small></small></b><div class="track"><div style="--bar:' +
      ['#28e483', '#ff4a63', '#bf79fa'][i] +
      '"></div></div></div>',
  )
  .join('');
const signs = rides.map((r, i) => {
  const b = document.createElement('button');
  b.className = 'sign';
  b.onclick = () => visit(i);
  $('#signs').append(b);
  return b;
});
function hud() {
  document.querySelectorAll('.stat').forEach((el, i) => {
    const v = state[gauges[i]];
    el.querySelector('small').textContent = v;
    el.querySelector('.track div').style.width = v + '%';
  });
  $('#pass span').textContent = count(state) + '/6';
  signs.forEach((b, i) => {
    const done = state.best[i] > 0;
    b.classList.toggle('done', done);
    b.innerHTML = medal(i) + rides[i].name + symbol(done ? 'check' : 'next');
  });
  $('#sound').innerHTML = symbol(state.mute ? 'muted' : 'speaker');
  $('#sound').ariaLabel = state.mute ? 'Enable sound' : 'Mute sound';
}
let w,
  h,
  dpr,
  scale,
  sx,
  left,
  top,
  pan = 793,
  panGoal = 793;
let pos = [...plaza],
  path = [],
  here = null,
  going = null,
  face = 1,
  clock = 0;
function layout() {
  left = clamp(w / 2 - pan * sx, w - 1586 * sx, 0);
  $('#choose').hidden = !!path.length || Math.abs(pan - 793) > 60;
  $('#park').style.transform = 'translate(' + left + 'px,' + top + 'px)';
  signs.forEach((b, i) => {
    const [x, y] = rides[i].sign;
    const onScreen = left + x * sx;
    b.style.left = onScreen + 'px';
    b.style.top = top + y * scale + 'px';
    b.tabIndex = onScreen < 0 || onScreen > w ? -1 : 0;
  });
}
function resize() {
  w = main.clientWidth;
  h = main.clientHeight;
  dpr = Math.min(2, devicePixelRatio || 1);
  if (!w || !h) return;
  const width = Math.round(w * dpr),
    height = Math.round(h * dpr);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';
  const sky = $('#stats').getBoundingClientRect().bottom - main.getBoundingClientRect().top + 6;
  top = sky;
  scale = clamp(w / 1530, (h - top) / 992, (h - top) / 840);

  sx = Math.max(w / 1586, scale);
  scale = Math.max(scale, (h - top) / 992);
  $('#park').style.width = 1586 * sx + 'px';
  $('#park').style.height = 992 * scale + 'px';
  layout();
  if (ride && back) {
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    render(c, ride, w, h);
  }
}
new ResizeObserver(resize).observe(main);
function visit(i) {
  if (going !== null || ride || show !== null) return;
  close();
  fx(430, 690);
  going = i;
  panGoal = rides[i].gate[0];
  path = route(here, i);
  if (!path.length) arrive();
}
function walk(dt) {
  if (!path.length) return;
  const [x, y] = path[0],
    dx = x - pos[0],
    dy = y - pos[1],
    d = Math.hypot(dx, dy);
  if (Math.abs(dx) > 1) face = Math.sign(dx);
  const speed = dt * 618;
  if (speed >= d) {
    pos = [...path.shift()];
    if (!path.length) arrive();
  } else {
    pos[0] += (dx / d) * speed;
    pos[1] += (dy / d) * speed;
  }
}
let start;
canvas.onpointerdown = (e) => {
  if (!ride && show === null) start = [e.clientX, e.clientY, pan];
};
canvas.onpointermove = (e) => {
  if (start && Math.abs(e.clientX - start[0]) > 5)
    pan = panGoal = clamp(start[2] + (start[0] - e.clientX) / scale, 0, 1586);
};
canvas.onpointerup = (e) => {
  if (!start) return;
  const moved = Math.abs(start[0] - e.clientX);
  start = null;
  if (moved > 8) return;
  const x = (e.offsetX - left) / sx,
    y = (e.offsetY - top) / scale;
  const i = rides.findIndex(({ area: [a, b, d, f] }) => x > a && y > b && x < d && y < f);
  if (i >= 0) visit(i);
  else if (x > 600 && x < 980 && y < 480) pass();
};
canvas.onpointercancel = () => {
  start = null;
};
$('#west').onclick = () => (panGoal = clamp(pan - 445, 320, 1266));
$('#east').onclick = () => (panGoal = clamp(pan + 445, 320, 1266));

let ride = null,
  show = null,
  paused = false,
  back = null,
  played = false,
  focused = null;
const keys = new Set(),
  touches = new Map();
const actions = ['Lean', 'Steer', 'Steer', 'Hold to spin', 'Snap photo', 'Jump'];
const control = $('#controls'),
  score = $('#rideName');
const title = (sub, name) => '<div class="eyebrow">' + sub + '</div><h1 id="title">' + name + '</h1>';
const stars = (n) =>
  '<span class="stars">' +
  [0, 1, 2].map((j) => (j < n ? icon(11) : '<span class="empty">' + icon(11) + '</span>')).join('') +
  '</span>';
function dialog(body, buttons, exit = close) {
  clearInput();
  $('#card').innerHTML = body;
  for (const [name, fn, style = 'primary'] of buttons) {
    const b = document.createElement('button');
    b.className = style;
    b.innerHTML = name;
    b.onclick = fn;
    $('#card').append(b);
  }
  const x = document.createElement('button');
  x.ariaLabel = 'Back';
  x.className = 'round close enamel';
  x.innerHTML = symbol('close');
  x.onclick = exit;
  $('#card').append(x);
  $('#card').scrollTop = 0;
  $('#shade').hidden = false;
  for (const el of [$('#world'), $('header'), $('footer'), control]) el.inert = true;
  back = exit;
}
function close() {
  $('#shade').hidden = true;
  for (const el of [$('#world'), $('header'), $('footer'), control]) el.inert = false;
  clearInput();
  back = null;
}
function arrive() {
  here = going;
  going = null;
  preview();
}
function preview() {
  const r = rides[here];
  const input = oldPad.size ? 'Gamepad' : navigator.maxTouchPoints ? 'Touch' : 'Keyboard';
  const cue =
    here < 3
      ? ['D-pad or stick', 'Hold an arrow', '← → or A / D']
      : ['Lower face button', 'Tap the ride button', 'Space or Enter'];
  const detail =
    '<p>' +
    r.how +
    '</p><p class="cue">' +
    cue[['Gamepad', 'Touch', 'Keyboard'].indexOf(input)] +
    '</p><div class="cost">' +
    icon(8) +
    ' −' +
    r.cost +
    ' ' +
    icon(10) +
    ' +' +
    r.spin +
    '</div><p>' +
    condition(state, here) +
    '</p>';
  dialog(medal(here) + title(r.kind, r.name) + detail, [
    canRide(state, here)
      ? ['Board ride ' + symbol('next'), launch]
      : [icon(7) + ' Take a break', () => cafe(true)],
  ]);
}
function pass() {
  if (going !== null) return;
  const grid = rides
    .map((r, i) => '<button class="paper">' + medal(i) + r.name + stars(state.best[i]) + '</button>')
    .join('');
  const done = count(state);
  dialog(
    title('Paris · ' + done + ' of 6 stamps', 'Ride Pass') +
      '<div class="grid">' +
      grid +
      '</div>' +
      (done < 6 ? '<p>Ride all six attractions to light up the château with fireworks.</p>' : ''),
    done === 6 ? [[icon(11) + ' Watch fireworks', finale]] : [],
  );
  document.querySelectorAll('.grid button').forEach((b, i) => {
    b.onclick = () => visit(i);
  });
}
function cafe(retry = false) {
  dialog(
    icon(7) + title('Café du Parc', 'Take a Break'),
    flavors.map((f, i) => [
      '<span>' + f.title + '<small>' + f.effect + '</small></span>',
      () => {
        rest(state, i);
        save();
        hud();
        fx(550, 980, 0.32);
        if (retry) preview();
        else
          dialog(
            icon(7) +
              title('Café du Parc', 'Refreshed!') +
              '<div class="cost">' +
              icon(8) +
              state.stamina +
              icon(9) +
              state.courage +
              icon(10) +
              state.dizzy +
              '</div>',
            [['Back to the park', close]],
          );
      },
      'paper',
    ]),
  );
}
function pause() {
  if (paused) {
    close();
    paused = false;
    silence(false);
    return;
  }
  if (back) {
    back();
    return;
  }
  paused = true;
  silence(true);
  save();
  const help = ride
    ? rides[ride.id].how
    : 'Pick a ride or use the arrows and Enter. Collect six stamps for fireworks and aim for three stars on each ride.';
  const info = ride
    ? ''
    : '<p>Stamina affects reaction speed. Courage widens your timing window. Dizziness makes aiming harder. Take a break to recover.</p>';
  const actions = [['Resume', pause]];
  if (ride || show !== null)
    actions.push([
      'Return to park',
      () => {
        pause();
        toMap();
      },
      'paper',
    ]);
  else
    actions.push([
      'Ride Pass',
      () => {
        pause();
        pass();
      },
      'paper',
    ]);
  dialog(title('Parc Lumière', 'Paused') + '<p>' + help + '</p>' + info, actions, pause);
}
function launch() {
  if (!canRide(state, here)) return;
  close();
  ride = board(state, here);
  main.classList.add('riding');
  control.hidden = false;
  score.innerHTML =
    '<b>' +
    rides[here].name +
    '</b><div>' +
    icon(11) +
    ' <span>0 / 10</span></div><div class="progress"></div>';
  control.innerHTML =
    here < 3
      ? '<button class="round enamel" data-key="l" aria-label="Left">' +
        symbol('next') +
        '</button><button class="round enamel" data-key="r" aria-label="Right">' +
        symbol('next') +
        '</button>'
      : '<button class="primary" data-key="go">' + actions[here] + '</button>';
  for (const b of control.querySelectorAll('button')) {
    b.onpointerdown = (e) => {
      b.setPointerCapture(e.pointerId);
      touches.set(e.pointerId, b.dataset.key);
    };
    b.onlostpointercapture = (e) => touches.delete(e.pointerId);
  }
  fx(180, 710, 0.44, 0.19, 'triangle');
  resize();
}
function toMap() {
  close();
  show = null;
  ride = null;
  rush(null);
  main.classList.remove('riding', 'finale');
  control.hidden = true;
  score.innerHTML = '';
  resize();
}
function result() {
  const first = count(state) < 6;
  const n = finish(state, ride);
  const total = count(state);
  save();
  hud();
  rush(null);
  fx(620, 1270, 0.44);
  const next = (here + 1) % 6;
  const buttons = [
    ['Back to the park', toMap],
    [
      'Ride again',
      () => {
        toMap();
        preview();
      },
      'paper',
    ],
  ];
  if (total === 6) buttons.unshift(['Watch fireworks', finale]);
  else if (!canRide(state, next))
    buttons.splice(1, 0, [
      icon(7) + ' Take a break',
      () => {
        toMap();
        cafe();
      },
      'paper',
    ]);
  dialog(
    title(total === 6 && first ? 'Ride pass complete!' : total + ' / 6 stamps', rides[here].name) +
      stars(n) +
      '<p>' +
      ride.hits +
      ' / 10 hits · ' +
      ['', 'Nice ride!', 'Great ride!', 'Spectacular!'][n] +
      '</p>' +
      '<div class="cost">' +
      icon(8) +
      state.stamina +
      icon(9) +
      state.courage +
      icon(10) +
      state.dizzy +
      '</div>',
    buttons,
    toMap,
  );
}
function finale() {
  toMap();
  panGoal = pan = 793;
  layout();
  main.classList.add('finale');
  show = 0;
}
function clearInput() {
  keys.clear();
  touches.clear();
  start = null;
  if (focused) focused.classList.remove('selected');
  focused = null;
}
function choose(key) {
  const options = back
    ? [...$('#card').querySelectorAll('button')]
    : [...signs, $('#pass'), $('#cafe'), $('#sound'), $('#menu')];
  const active = options.indexOf(focused || document.activeElement);
  if (key === 'go') {
    (options[active] || options[0])?.click();
    return;
  }
  const row =
    (back && $('.grid') && getComputedStyle($('.grid')).gridTemplateColumns.split(' ').length) || 2;
  const delta = { l: -1, r: 1, u: -row, d: row }[key];
  let index = active < 0 ? 0 : active + delta;
  if (back && !$('.grid')) index = active < 0 ? 0 : active + Math.sign(delta);
  if (focused) focused.classList.remove('selected');
  focused = options[(index + options.length) % options.length];
  focused.classList.add('selected');
  if (!back && signs.includes(focused)) panGoal = rides[signs.indexOf(focused)].sign[0];
  if (back) focused.scrollIntoView({ block: 'nearest' });
}
function press(key) {
  if (key === 'pause') {
    pause();
    return;
  }
  if (key === 'pass' && !back && !ride && show === null) {
    pass();
    return;
  }
  if (!['l', 'r', 'u', 'd', 'go'].includes(key)) return;
  if (ride && !back) {
    keys.add(key);
    return;
  }
  if ((going === null && show === null) || back) choose(key);
}
function activate() {
  if (!played) {
    unlock(state.mute);
    played = true;
  }
}
const bindings = {
  ArrowLeft: 'l',
  ArrowRight: 'r',
  ArrowUp: 'u',
  ArrowDown: 'd',
  KeyA: 'l',
  KeyD: 'r',
  KeyW: 'u',
  KeyS: 'd',
  Space: 'go',
  Enter: 'go',
  KeyP: 'pause',
  Escape: 'pause',
  KeyM: 'pass',
};
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    clearInput();
    return;
  }
  const k = bindings[e.code];
  if (!k || e.metaKey || e.altKey || e.ctrlKey) return;
  if (k === 'go' && !focused && document.activeElement?.matches('.tools button:focus-visible')) {
    if (!e.repeat) document.activeElement.click();
    e.preventDefault();
    return;
  }
  e.preventDefault();
  activate();
  if (!e.repeat) press(k);
});
document.addEventListener('keyup', (e) => keys.delete(bindings[e.code]));
document.addEventListener(
  'pointerdown',
  () => {
    activate();
    if (focused) focused.classList.remove('selected');
    focused = null;
  },
  true,
);
let oldPad = new Set();
function pad() {
  let gamepad;
  try {
    gamepad = Array.from(navigator.getGamepads?.() || []).find(Boolean);
  } catch {
    return;
  }
  if (!gamepad && !oldPad.size) return;
  const down = (i) => gamepad?.buttons[i]?.pressed;
  const axis = (i) => gamepad?.axes[i] || 0;
  const now = new Set();
  if (axis(0) < -0.24 || down(14)) now.add('l');
  if (axis(0) > 0.24 || down(15)) now.add('r');
  if (axis(1) < -0.24 || down(12)) now.add('u');
  if (axis(1) > 0.24 || down(13)) now.add('d');
  if (down(0) || down(5)) now.add('go');
  if (down(9) || down(1)) now.add('pause');
  if (down(3)) now.add('pass');
  for (const k of oldPad) if (!now.has(k)) keys.delete(k);
  for (const k of now)
    if (!oldPad.has(k)) {
      activate();
      press(k);
    }
  oldPad = now;
}
$('#menu').onclick = pause;
$('#sound').onclick = () => {
  state.mute = !state.mute;
  unlock(state.mute);
  save();
  hud();
};
$('#pass').onclick = pass;
$('#choose').onclick = pass;
$('#cafe').onclick = () => cafe();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (!back && (ride || show !== null || path.length)) pause();
    clearInput();
    save();
    silence(true);
  } else if (!paused) silence(false);
});
window.addEventListener('blur', () => {
  clearInput();
  if (ride && !back) pause();
});
function driving(dt) {
  const controlKeys = [...touches.values()];
  const down = (k) => keys.has(k) || controlKeys.includes(k);
  const go = down('go') || down('u');
  const dir = Number(down('r')) - Number(down('l'));
  for (const b of control.children)
    b.classList.toggle('held', b.dataset.key === 'go' ? go : down(b.dataset.key));
  const start = ride.step;
  if (!ride.held && go && ride.id === 4 && !ride.flash) fx(1200, 80, 0.11, 0.12, 'triangle');
  if (!ride.held && go && ride.id === 5 && ride.y === 0) fx(240, 880, 0.23);
  let ended = false;
  while (dt > 0) {
    const step = Math.min(1 / 120, dt);
    ended = tick(ride, step, dir, go);
    dt -= step;
  }
  if (ride.step !== start) {
    if (ride.good) fx(740, 1280, 0.25);
    else fx(173, 91, 0.28, 0.12, 'triangle');
    score.querySelector('span').textContent = ride.hits + ' / 10';
  }
  rush(ride);
  score.querySelector('.progress').style.transform = 'scaleX(' + clamp(ride.t / duration) + ')';
  render(c, ride, w, h);
  if (ended) result();
}

let last = 0;
function frame(stamp) {
  const dt = Math.min(0.065, (stamp - last) / 1000);
  last = stamp;
  pad();
  if (!back && w && h && !document.hidden) {
    clock += dt;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (ride) driving(dt);
    else {
      walk(dt);
      if (Math.abs(panGoal - pan) > 0.1 || start) {
        pan += (panGoal - pan) * Math.min(1, dt * 7);
        layout();
      }
      c.clearRect(0, 0, w, h);
      c.save();
      c.translate(left, top);
      c.scale(sx, scale);
      animatePark(c, clock);
      c.translate(...pos);
      c.scale(scale / sx, 1);
      visitor(c, 0, 0, clock, !!path.length, face);
      c.restore();
      if (show !== null) {
        const prev = show;
        show += dt;
        fireworks(c, show, w, h);
        if (show < 9.8 && Math.floor((show - 0.5) / 0.59) > Math.floor((prev - 0.5) / 0.59))
          fx(120, 40, 0.52, 0.34, 'triangle');
        if (show > 11.35) {
          const total = state.best.reduce((x, y) => x + y, 0);
          dialog(
            icon(11) +
              title('Six stamps · ' + total + ' / 18 stars', 'Merci, Paris!') +
              '<p>' +
              (total === 18
                ? 'Every ride has three stars!'
                : 'Your pass is full. Ride again to improve your stars.') +
              '</p>',
            [
              ['Keep exploring', toMap],
              ['Watch again', finale, 'paper'],
            ],
            toMap,
          );
        }
      }
    }
  }
  requestAnimationFrame(frame);
}
hud();
resize();
requestAnimationFrame(frame);
