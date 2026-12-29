import { board, finish, tick, turns, threshold, acts, showTick } from './visit.js';
import {
  timeText,
  weather,
  dayCount,
  feature,
  fresh,
  loadVisit,
  tomorrow,
  cost,
  spin,
  canRide,
  condition,
  rest,
  flavors,
  goods,
  equip,
  errand,
} from './day.js';
import { places, distance, route, move, castle, friends } from './promenade.js';
import { pin, people, light, season } from './daylight.js';
import { render, fireworks } from './scenes.js';
import { unlock, fx, silence, rush } from './audio.js';
import { createProgressStorage } from '../../sdk/arcade-sdk.js';
import { rides, clamp, icon, symbol, medal, plaza, animatePark, count } from './park.js';

const $ = (s) => document.querySelector(s);
const main = $('main'),
  canvas = $('#scene'),
  c = canvas.getContext('2d');
const storage = createProgressStorage({ gameId: 'parc_lumiere', keys: ['visit'] });
let state = fresh();
try {
  const saved = JSON.parse(storage.getItem('visit'));
  state = loadVisit(saved);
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
  $('#journal').ariaLabel =
    'Park journal, day ' + state.day + ', ' + timeText(state) + ', ' + state.tickets + ' tickets';
  $('#journal').innerHTML = 'Day ' + state.day + ' · ' + timeText(state) + ' ' + pin(7) + state.tickets;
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
let hintUntil = 0,
  walking = false,
  zoom = 0,
  start = null,
  moving = false,
  target = null;
function layout() {
  const sky = $('#stats').getBoundingClientRect().bottom - main.getBoundingClientRect().top + 6;
  const base = clamp(w / 1530, (h - sky) / 992, (h - sky) / 840);
  scale = base + (Math.max(h / 465, w / 948) - base) * zoom;
  sx = Math.max(w / 1586, scale);
  top = sky + zoom * (clamp(h * 0.56 - pos[1] * scale, h - 992 * scale, 0) - sky);
  left = clamp(w / 2 - (pan * (1 - zoom) + pos[0] * zoom) * sx, w - 1586 * sx, 0);
  $('#park').style.cssText =
    'width:' +
    1586 * sx +
    'px;height:' +
    992 * scale +
    'px;transform:translate(' +
    left +
    'px,' +
    top +
    'px)';
  if (!walking)
    signs.forEach((b, i) => {
      const [x, y] = rides[i].sign,
        X = left + x * sx;
      const yLimit = h - Math.max(72, Math.min(h * 0.146, 160));
      b.style.left = X + 'px';
      b.style.top = (i >= 4 && w / h > 1.2 ? Math.min(yLimit, top + y * scale) : top + y * scale) + 'px';
      b.tabIndex = X < 0 || X > w ? -1 : 0;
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
  layout();
  if (ride && back) {
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    render(c, ride, w, h);
  }
}
new ResizeObserver(resize).observe(main);
function stop() {
  path = [];
  going = null;
  moving = false;
  start = null;
}
function explore(on) {
  stop();
  walking = on;
  hintUntil = on ? clock + 4.2 : 0;
  main.classList.toggle('walking', on);
  $('#explore').innerHTML = (on ? 'Park map' : 'Explore on foot') + symbol('next');
  panGoal = on ? pos[0] : 793;
  if (!on) target = null;
  if (!on) $('#near').hidden = true;
}
function visit(i) {
  if (ride || show !== null) return;
  close();
  if (i >= 6 && !walking) explore(true);
  fx(430, 690);
  going = i;
  panGoal = places[i][0];
  path = route(pos, places[i]);
  if (!path.length) arrive();
}
function nearby() {
  let best = 80,
    index = null;
  places.forEach((p, i) => {
    const d = distance(pos, p);
    if (d < best) {
      best = d;
      index = i;
    }
  });
  if (index !== target || $('#near').hidden) {
    target = index;
    $('#near').hidden = index === null;
    if (index !== null)
      $('#near').innerHTML =
        index < 6
          ? 'Ride ' + rides[index].name
          : index === 10
            ? 'Château'
            : pin(index - 6) + (index === 9 ? 'Souvenir shop' : 'Talk to ' + friends[index - 6].name);
  }
}
function walk(dt) {
  const x = Number(keys.has('r')) - Number(keys.has('l')),
    y = Number(keys.has('d')) - Number(keys.has('u'));
  moving = !!path.length || !!(x || y);
  if (x || y) {
    if (!walking) explore(true);
    stop();
    moving = true;
    const speed = (dt * 242) / Math.hypot(x, y);
    if (x) face = x;
    pos = move(pos, x * speed, y * speed);
  } else if (path.length) {
    const p = path[0],
      d = distance(p, pos),
      speed = dt * (walking ? 337 : 610);
    if (Math.abs(p[0] - pos[0]) > 1) face = Math.sign(p[0] - pos[0]);
    if (speed >= d) {
      pos = [...path.shift()];
      if (!path.length && going !== null) arrive();
    } else pos = pos.map((v, i) => v + ((p[i] - v) * speed) / d);
  }
  const hideHint = !walking || clock >= hintUntil || distance(pos, plaza) > 52;
  if ($('#hint').hidden !== hideHint) $('#hint').hidden = hideHint;
  if (!walking) return;
  nearby();
  if (!back)
    state.errands.forEach((stage, i) => {
      if (stage === 1 && distance(pos, friends[i].item) < 49) {
        errand(state, i, 1);
        stop();
        save();
        fx(620, 1520, 0.45);
        dialog(
          pin(i + 4) +
            title('Found it!', friends[i].what) +
            '<p>Bring the news to ' +
            friends[i].name +
            ' for 3 tickets and 8 courage.</p>',
          [
            ['Walk to ' + friends[i].name, () => visit(i + 6)],
            ['Keep exploring', close, 'paper'],
          ],
        );
      }
    });
}
function at(e) {
  return [(e.offsetX - left) / sx, (e.offsetY - top) / scale];
}
canvas.onpointerdown = (e) => {
  if (ride || show !== null) {
    latch = true;
    touches.set(e.pointerId, 'go');
    canvas.setPointerCapture(e.pointerId);
    return;
  }
  start = [e.clientX, e.clientY, pan];
  canvas.setPointerCapture(e.pointerId);
};
canvas.onpointermove = (e) => {
  if (start && !walking && Math.abs(e.clientX - start[0]) > 5)
    pan = panGoal = clamp(start[2] + (start[0] - e.clientX) / sx, 0, 1586);
  if (start && walking && Math.hypot(start[0] - e.clientX, start[1] - e.clientY) > 9) {
    going = null;
    path = route(pos, at(e));
  }
};
canvas.onpointerup = (e) => {
  if (!start) return;
  const moved = Math.hypot(start[0] - e.clientX, start[1] - e.clientY);
  start = null;
  if (moved > 9) return;
  const [x, y] = at(e);
  const item = friends.findIndex((f, i) => state.errands[i] === 1 && distance([x, y + 16], f.item) < 49);
  if (item >= 0) {
    if (!walking) explore(true);
    going = null;
    path = route(pos, friends[item].item);
    return;
  }
  const friend = friends.findIndex((f) => distance([x, y + 30], f.pos) < Math.max(42, 18 / sx));
  if (friend >= 0) return visit(6 + friend);
  if (distance([x, y], castle) < 45 || (!walking && x > 600 && x < 980 && y < 330)) return visit(10);
  const i = rides.findIndex(
    ({ area: [a, b, d, f], gate }) => distance([x, y], gate) < 37 || (x > a && y > b && x < d && y < f),
  );
  if (i >= 0) return visit(i);
  if (!walking) explore(true);
  going = null;
  path = route(pos, [x, y]);
};
canvas.onlostpointercapture = (e) => {
  start = null;
  touches.delete(e.pointerId);
};
$('#explore').onclick = () => explore(!walking);
$('#near').onclick = () => {
  if (target !== null) visit(target);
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
let latch = false;
const actions = ['Duck', '', 'Fire', 'Hold to spin', 'Snap photo', 'Jump'];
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
    b.disabled = !fn;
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
const tickets = () => pin(7) + ' ' + state.tickets;
function refresh() {
  save();
  hud();
  fx(550, 980, 0.29);
}
function arrive() {
  const i = going;
  stop();
  if (i === 10) return pass();
  if (i === 9) return shop();
  if (i >= 6) return talk(i - 6);
  here = i;
  preview();
}
function talk(i) {
  const f = friends[i],
    step = state.errands[i];
  const prize = step === 2;
  if (step === 0 || prize) {
    errand(state, i, step);
    refresh();
  }
  const done = state.errands[i] === 3;
  dialog(
    pin(i) +
      title(f.role, f.name) +
      '<p>' +
      (done ? f.thanks : f.hint) +
      '</p>' +
      (done
        ? '<p class="earned">' + (prize ? '+3 tickets · +8 courage' : 'Errand complete') + '</p>'
        : '<p>' + pin(4 + i) + ' Find the ' + f.what + ' on foot</p>'),
    [
      [done ? 'Keep exploring' : 'I’ll look for it', close],
      ['Park journal', journal, 'paper'],
    ],
  );
}
function shop() {
  dialog(
    pin(3) +
      title('Rémi’s stall · ' + state.tickets + ' tickets', 'Souvenir shop') +
      '<p>Earn tickets on rides and errands. Carry one charm at a time.</p>',
    goods
      .map((g, i) => [
        pin(8 + i) +
          '<span>' +
          g.name +
          ' · ' +
          (state.charm === i ? 'Put away' : state.owned[i] ? 'Equip' : g.price + ' tickets') +
          '<small>' +
          g.detail +
          '</small></span>',
        state.owned[i] || state.tickets >= g.price
          ? () => {
              equip(state, i);
              refresh();
              shop();
            }
          : null,
        state.charm === i ? 'primary' : 'paper',
      ])
      .concat([['Park journal', journal, 'paper']]),
  );
}
function journal() {
  const goal = feature(state);
  const jobs = friends
    .slice(0, 3)
    .map((f, i) => [
      pin(i) +
        '<span>' +
        f.name +
        '<small>' +
        ['Meet the ' + f.role.toLowerCase(), 'Find the ' + f.what, 'Return for 3 tickets', 'Completed ✓'][
          state.errands[i]
        ] +
        '</small></span>',
      () => visit(i + 6),
      'paper',
    ]);
  dialog(
    title('Day ' + state.day + ' · ' + timeText(state) + ' · ' + weather(state), 'Park journal') +
      '<p class="earn">' +
      tickets() +
      ' tickets · ' +
      state.owned.filter(Boolean).length +
      '/4 souvenirs</p>' +
      '<p class="letter">' +
      (state.featured
        ? 'Featured ride complete ✓'
        : 'Earn 2 stars on ' + rides[goal].name + ' for 4 extra tickets.') +
      '<br>' +
      dayCount(state) +
      '/6 stamps today · ' +
      (state.today === 63 ? 'Day challenge complete ✓' : 'Collect all six today for 6 extra tickets.') +
      '</p>' +
      '<p class="compact">Best streak ' +
      state.record +
      ' · Perfect days ' +
      state.festival +
      (state.showBest ? ' · Fireworks ' + state.showBest + '/10' : '') +
      '</p>',
    [
      [
        state.time > 21 ? 'Start a new day' : 'Visit ' + rides[goal].name,
        () => (state.time > 21 ? newDay() : visit(goal)),
      ],
      [pin(3) + ' Souvenir shop', () => visit(9), 'paper'],
      ...jobs,
      ['Visit the café', () => cafe(), 'paper'],
    ],
  );
}
function preview() {
  const r = rides[here],
    padMode = oldPad.size > 0,
    touch = navigator.maxTouchPoints > 0;
  const steer = padMode ? 'Stick' : touch ? 'Arrows' : '← → or A / D';
  const action = padMode ? 'Lower button' : touch ? 'Tap the screen' : 'Space';
  const cue = here === 0 ? steer + ' + ' + action : here === 1 ? steer : action;
  const detail =
    '<p>' +
    r.how +
    '</p><p class="cue">' +
    cue +
    ' · 8 of 14 for a stamp</p><div class="cost">' +
    icon(8) +
    ' −' +
    cost(state, here) +
    ' ' +
    icon(10) +
    ' +' +
    spin(state, here) +
    ' · 90 min</div><p>' +
    condition(state, here) +
    '</p>';
  dialog(
    medal(here) +
      title(r.kind + (here === feature(state) && !state.featured ? ' · Featured' : ''), r.name) +
      detail,
    [
      canRide(state, here)
        ? ['Board ride ' + symbol('next'), launch]
        : state.time > 21
          ? ['Start a new day', () => newDay(true)]
          : [icon(7) + ' Take a break', () => cafe(true)],
    ],
  );
}
function pass() {
  const grid = rides
    .map((r, i) => '<button class="paper">' + medal(i) + r.name + stars(state.best[i]) + '</button>')
    .join('');
  const done = count(state),
    total = state.best.reduce((x, y) => x + y, 0);
  dialog(
    title(done + '/6 stamps · ' + total + '/18 stars', 'Ride Pass') +
      '<div class="grid">' +
      grid +
      '</div>' +
      (done < 6
        ? '<p>Score 8, 11 or 13 hits for 1, 2 or 3 stars. Collect six stamps to launch the château fireworks.</p>'
        : ''),
    [
      ...(done === 6 ? [[icon(11) + ' Château fireworks', encore]] : []),
      ['Park journal', journal, 'paper'],
    ],
  );
  document.querySelectorAll('.grid button').forEach((b, i) => (b.onclick = () => visit(i)));
}
function newDay(retry = false) {
  dialog(
    icon(11) +
      title('Day ' + state.day + ' · ' + dayCount(state) + '/6 today', 'Come back tomorrow?') +
      '<p>Start at 09:00 with full stamina and no dizziness. The daily challenge resets. Keep your pass, errands, tickets and souvenirs.</p>',
    [
      [
        'Start day ' + (state.day + 1),
        () => {
          tomorrow(state);
          refresh();
          if (retry) preview();
          else journal();
        },
      ],
      ['Stay today', close, 'paper'],
    ],
  );
}
function cafe(retry = false) {
  const options = flavors.map((f, i) => [
    '<span>' + f.title + ' · ' + f.time * 30 + ' min<small>' + f.effect + '</small></span>',
    state.time + f.time <= 24
      ? () => {
          rest(state, i);
          refresh();
          if (retry) preview();
          else close();
        }
      : null,
    'paper',
  ]);
  dialog(
    icon(7) +
      title('Day ' + state.day + ' · ' + timeText(state), 'Café du Parc') +
      '<p>Last boarding at 19:30. Exploring on foot takes no park time.</p>',
    [...options, ['Start a new day', () => newDay(retry)]],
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
    : show
      ? 'Launch when the circles meet.'
      : 'Tap a path or walk with arrows, WASD or a stick. Press Space to interact. M opens your pass, J your journal and C the café.';
  const info =
    ride || show
      ? ''
      : '<p>Find guests with a gold ! and earn tickets. Courage widens timing windows. Fatigue slows you down and dizziness adds sway.</p>';
  const actions = [['Resume', pause]];
  if (ride || show)
    actions.push([
      'Return to park',
      () => {
        pause();
        toMap();
      },
      'paper',
    ]);
  else
    actions.push(
      [
        'Ride Pass',
        () => {
          pause();
          pass();
        },
        'paper',
      ],
      [
        'Park journal',
        () => {
          pause();
          journal();
        },
        'paper',
      ],
    );
  dialog(title('Parc Lumière', 'Paused') + '<p>' + help + '</p>' + info, actions, pause);
}
const arrowButton = (key, name) =>
  '<button class="round enamel" data-key="' +
  key +
  '" aria-label="' +
  name +
  '">' +
  symbol('next') +
  '</button>';
function controls(label, arrows) {
  control.hidden = false;
  control.innerHTML =
    (arrows ? arrowButton('l', 'Left') : '') +
    (label ? '<button class="primary" data-key="go">' + label + '</button>' : '') +
    (arrows ? arrowButton('r', 'Right') : '');
  for (const b of control.querySelectorAll('button')) {
    b.onpointerdown = (e) => {
      b.setPointerCapture(e.pointerId);
      touches.set(e.pointerId, b.dataset.key);
      if (b.dataset.key === 'go') latch = true;
    };
    b.onlostpointercapture = (e) => touches.delete(e.pointerId);
  }
}
function launch() {
  if (!canRide(state, here)) return;
  close();
  stop();
  ride = board(state, here);
  main.classList.add('riding');
  score.innerHTML =
    '<b>' +
    rides[here].name +
    '</b><div class="stage">' +
    acts[here][0] +
    '</div><div>' +
    icon(11) +
    ' <span>0 / ' +
    turns +
    '</span></div><div class="progress"></div>';
  controls(actions[here], here < 2);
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
  const out = finish(state, ride),
    total = count(state);
  save();
  hud();
  rush(null);
  fx(out.stars ? 620 : 340, out.stars ? 1270 : 190, 0.44);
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
  if (total === 6 && first) buttons.unshift(['Château fireworks', encore]);
  const tip = out.stars
    ? ['', 'Stamp earned!', 'Great ride!', 'Spectacular!'][out.stars]
    : threshold + ' hits needed for a stamp';
  dialog(
    title(total === 6 && first ? 'Ride pass complete!' : total + ' / 6 stamps', rides[here].name) +
      stars(out.stars) +
      '<p>' +
      ride.hits +
      ' / ' +
      turns +
      ' hits · ' +
      tip +
      '</p>' +
      '<p class="earn">' +
      pin(7) +
      ' +' +
      out.tickets +
      ' tickets · Best streak ' +
      ride.chain +
      '</p>' +
      (out.bonus || out.sweep
        ? '<p class="earned">' +
          (out.bonus ? 'Featured ride +4 ' : '') +
          (out.sweep ? 'Perfect day +6' : '') +
          '</p>'
        : '') +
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
function encore() {
  dialog(
    icon(11) +
      title('Six stamps · Bonus attraction', 'Château fireworks') +
      '<p>Tap or press Space as the shrinking ring meets the gold circle. Launch seven fireworks to earn 3 tickets. Best show ' +
      state.showBest +
      '/10.</p>',
    [['Light the sky', finale]],
    toMap,
  );
}
function finale() {
  toMap();
  explore(false);
  zoom = 0;
  panGoal = pan = 793;
  layout();
  main.classList.add('finale');
  show = { t: 0, step: 0, hits: 0, bursts: [], locked: false, held: false };
  controls('Launch', false);
}

function clearInput() {
  latch = false;
  keys.clear();
  touches.clear();
  start = null;
  if (focused) focused.classList.remove('selected');
  focused = null;
}
function choose(key) {
  const options = [...$('#card').querySelectorAll('button:enabled')];
  const index = options.indexOf(focused || document.activeElement);
  if (key === 'go') {
    (options[index] || options[0])?.click();
    return;
  }
  const row = $('.grid') ? getComputedStyle($('.grid')).gridTemplateColumns.split(' ').length : 1;
  const delta = { l: -1, r: 1, u: -row, d: row }[key];
  focused?.classList.remove('selected');
  focused = options[index < 0 ? 0 : (index + delta + options.length) % options.length];
  focused.classList.add('selected');
  focused.scrollIntoView({ block: 'nearest' });
}
function press(key) {
  if (key === 'pause') return pause();
  if (!back && !ride && show === null) {
    if (key === 'journal') return journal();
    if (key === 'pass') return pass();
    if (key === 'explore') return explore(!walking);
    if (key === 'cafe') return cafe();
    if (key === 'go') return walking ? (target !== null ? visit(target) : journal()) : pass();
  }
  if (!['l', 'r', 'u', 'd', 'go'].includes(key)) return;
  if (back) return choose(key);
  keys.add(key);
  if (key === 'go' || key === 'u') latch = true;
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
  KeyJ: 'journal',
  KeyE: 'explore',
  KeyC: 'cafe',
};
let tabbed = false;
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    tabbed = true;
    clearInput();
    return;
  }
  const k = bindings[e.code];
  if (!k || e.metaKey || e.altKey || e.ctrlKey) return;
  if (
    k === 'go' &&
    tabbed &&
    !focused &&
    !control.contains(document.activeElement) &&
    document.activeElement?.matches('button:focus-visible') &&
    document.activeElement.offsetWidth &&
    !document.activeElement.closest('[inert]')
  ) {
    if (!e.repeat) document.activeElement.click();
    e.preventDefault();
    return;
  }
  e.preventDefault();
  tabbed = false;
  activate();
  if (!e.repeat) press(k);
});
document.addEventListener('keyup', (e) => keys.delete(bindings[e.code]));
document.addEventListener(
  'pointerdown',
  () => {
    tabbed = false;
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
  if (down(2)) now.add('explore');
  if (down(4)) now.add('journal');
  if (down(8)) now.add('cafe');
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
$('#journal').onclick = journal;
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
  if ((ride || show !== null) && !back) pause();
});
function inputs() {
  const down = (k) => keys.has(k) || [...touches.values()].includes(k);
  const go = down('go') || down('u') || latch;
  latch = false;
  for (const b of control.children)
    b.classList.toggle('held', b.dataset.key === 'go' ? go : down(b.dataset.key));
  return [Number(down('r')) - Number(down('l')), go];
}
function driving(dt) {
  const [dir, go] = inputs();
  const start = ride.step,
    act = ride.act;
  if (!ride.held && go && ride.id === 4 && !ride.locked) fx(1200, 80, 0.11, 0.12, 'triangle');
  if (!ride.held && go && ride.id === 5 && ride.y === 0) fx(240, 880, 0.23);
  if (!ride.held && go && ride.id === 2 && !ride.shot) fx(160, 40, 0.37, 0.42, 'triangle');
  let ended = false;
  while (dt > 0) {
    const step = Math.min(1 / 120, dt);
    ended = tick(ride, step, dir, go);
    dt -= step;
  }
  if (ride.step !== start) {
    if (ride.good) fx(670 + 35 * ride.combo, 1280 + 40 * ride.combo, 0.25);
    else fx(173, 91, 0.28, 0.12, 'triangle');
    score.querySelector('span').textContent = ride.hits + ' / ' + turns;
  }
  if (act !== ride.act) score.querySelector('.stage').textContent = acts[ride.id][ride.act];
  rush(ride);
  score.querySelector('.progress').style.transform = 'scaleX(' + clamp(ride.t / ride.duration) + ')';
  render(c, ride, w, h);
  if (ended) result();
}
function fireworksRound(dt) {
  const hits = show.hits,
    ended = showTick(show, dt, inputs()[1]);
  fireworks(c, show, w, h);
  if (hits !== show.hits) fx(155, 38, 0.58, 0.45, 'triangle');
  if (
    show.t >= 17.65 &&
    show.t < 17.65 + show.hits * 0.13 &&
    Math.floor((show.t - 17.65) / 0.26) !== Math.floor((show.t - dt - 17.65) / 0.26)
  )
    fx(173, 35, 0.55, 0.35, 'triangle');
  if (!ended) return;
  state.showBest = Math.max(show.hits, state.showBest);
  if (show.hits >= 7) state.tickets += 3;
  save();
  hud();
  dialog(
    icon(11) +
      title('Six stamps · ' + state.best.reduce((x, y) => x + y, 0) + '/18 stars', 'Merci, Paris!') +
      '<p>' +
      show.hits +
      '/10 launches · ' +
      (show.hits >= 7 ? '+3 tickets' : 'Launch 7 to earn 3 tickets') +
      '</p>',
    [
      ['Keep exploring', toMap],
      ['Play again', finale, 'paper'],
    ],
    toMap,
  );
}
let last = 0;
function frame(stamp) {
  const dt = clamp((stamp - last) / 1000, 0, 0.08);
  last = stamp;
  pad();
  if (!back && w && h && !document.hidden) {
    clock += dt;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (ride) driving(dt);
    else {
      if (!show) walk(dt);
      const delta = Number(walking) - zoom;
      if (Math.abs(panGoal - pan) > 0.1 || start || delta || (moving && walking)) {
        pan += (panGoal - pan) * Math.min(1, dt * 8);
        zoom = Math.abs(delta) < 0.001 ? Number(walking) : zoom + delta * Math.min(1, dt * 9);
        layout();
      }
      c.clearRect(0, 0, w, h);
      c.save();
      c.translate(left, top);
      c.scale(sx, scale);
      animatePark(c, clock);
      light(c, state, clock);
      people(c, state, pos, clock, moving, face, path, zoom, scale / sx);
      c.restore();
      if (show) fireworksRound(dt);
      else season(c, state, clock, w, h);
    }
  }
  requestAnimationFrame(frame);
}

explore(false);
hud();
resize();
requestAnimationFrame(frame);
