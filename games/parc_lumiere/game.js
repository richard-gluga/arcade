import {
  intensities,
  advance,
  queue,
  shortcut,
  plan,
  booking,
  achievements,
  unlocked,
  discoveries,
  venues,
  visitorMood,
  atm,
  timeAt,
  nextOpen,
  bits,
  dinner,
  ending,
  finales,
  gainSeal,
  adventureDone,
} from './campaign.js';
import { performer, surprise, makeHunt, trailFrame, trailPrize, findHidden } from './outings.js';
import { landscape } from './trail.js';
import { attend, games } from './festival.js';
import { chooseTrack } from './visit.js';
import { festivalUI } from './extras.js';
import { field, renderGame, token } from './fair.js';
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
  const evt = plan(state).find((e) => !booking(state, e));
  $('#headline').textContent =
    atm(state) +
    (evt ? ' · ' + (state.time < evt.at ? timeAt(evt.at) : 'Now') + ' ' + evt.name : ' · Festival guide');
  $('#headline').onclick = evt ? fair.agenda : fair.festival;
  signs.forEach((b, i) => {
    const done = state.best[i] > 0;
    b.classList.toggle('done', done);
    const wait = queue(state, i);
    b.innerHTML =
      medal(i) +
      rides[i].name +
      symbol(done ? 'check' : 'next') +
      (wait ? '<small class="wait">' + (wait < 0 ? 'Rain break' : wait * 30 + ' min') + '</small>' : '');
  });
  $('#sound').innerHTML = symbol(state.mute ? 'muted' : 'speaker');
  $('#sound').ariaLabel = state.mute ? 'Enable sound' : 'Mute sound';
}
let hunt = null,
  cheer = 0;
function inviteHunt() {
  const e = plan(state).find((e) => e.id === 6);
  const no = booking(state, e);
  dialog(
    token(15) +
      title('42 seconds · 7 tickets', 'Treasure dash') +
      '<p>Follow the compass to collect four crowns on foot. Tap a path, drag to steer or use the arrows. Pause anytime.</p><p>' +
      (no || 'Starts at ' + timeAt(Math.max(e.at, state.time)) + ' · 30 park minutes') +
      '</p>',
    [
      no
        ? ['Plan tomorrow', () => newDay()]
        : [
            state.time < e.at ? 'Skip to ' + timeAt(e.at) + ' & start' : 'Start hunt',
            () => {
              if (!attend(state, 6)) return;
              refresh();
              close();
              explore(true);
              hunt = makeHunt(state);
              main.classList.add('hunting');
              hintUntil = 0;
            },
          ],
      ['Show times', fair.agenda, 'paper'],
    ],
    fair.agenda,
  );
}
function endHunt(abandon = false) {
  const got = hunt.index,
    win = !abandon && trailPrize(state, hunt);
  hunt = null;
  main.classList.remove('hunting');
  $('#chase').hidden = true;
  stop();
  if (abandon) return;
  cheer = win ? 1.5 : 0;
  refresh();
  dialog(
    token(15) +
      title('Treasure dash', win ? 'All four crowns!' : 'Time’s up') +
      '<p>' +
      got +
      ' / 4 crowns · ' +
      (win ? '+7 tickets' : 'Try another route') +
      '</p>',
    [
      [win ? 'Keep exploring' : 'Try again', win ? close : inviteHunt],
      ['Festival guide', fair.festival, 'paper'],
    ],
  );
}
function huntStep(dt) {
  const previous = hunt.index;
  if (trailFrame(hunt, dt, pos)) return endHunt();
  if (previous !== hunt.index) fx(730, 1190, 0.29);
  const d = hunt.targets[hunt.index],
    angle = Math.atan2(d.point[1] - pos[1], d.point[0] - pos[0]);
  const box = $('#chase');
  box.hidden = false;
  box.querySelector('span').textContent =
    Math.ceil(hunt.left) + 's · ' + (hunt.index + 1) + '/4 · ' + d.clue;
  box.querySelector('svg').style.rotate = angle + 'rad';
}
function passport() {
  const a = achievements(state);
  const rewards = a.filter((b) => b.goal === b.n).length;
  const tabs = a.map((b, i) => [
    token(b.badge) +
      '<span>' +
      b.title +
      ' · ' +
      b.n +
      '/' +
      b.goal +
      '<small>' +
      (b.n === b.goal ? b.reward + ' ✓' : b.task) +
      '</small></span>',
    () => badge(i),
    'paper',
  ]);
  dialog(
    title('Festival of Stars · ' + rewards + '/4 badges', 'Park Passport') +
      '<p class="letter">The château clock has stopped. Collect the badges, ride Aurora Run, win Cloud Regatta, mend the clock and launch seven fireworks.</p>',
    [...tabs, [token(11) + ' Finale album', album, 'paper'], ['Ride Pass', pass]],
  );
}
function badge(i) {
  const b = achievements(state)[i],
    won = b.n === b.goal;
  const onGold = () => {
    state.gold = !state.gold;
    refresh();
    badge(2);
  };
  const action = [
    won ? ['Ride Canyon Express', () => visit(0)] : ['Choose a ride', pass],
    won ? ['Board Cloud Regatta', () => fair.invite(4)] : ['Find sun seals', seals],
    won ? [state.gold ? 'Wear red again' : 'Wear the golden outfit', onGold] : ['Collect stars', pass],
    won ? ['The Midnight Clock', () => fair.invite(5)] : ['Meet the guests', journal],
  ][i];
  let detail = [
    won
      ? 'Pick Aurora Run at the fork after four turns.'
      : rides
          .filter((r, j) => !(state.thrills & (1 << j)))
          .map((r) => r.name)
          .join(' · '),
    won ? 'The hidden dock is beside the observatory.' : 'Gold seals appear when you walk near them.',
    won ? 'Choose a look for your visit.' : 'Earn 13 hits on each ride.',
    won ? 'At 19:00 the belfry doors open.' : 'Return each lost treasure to its owner.',
  ][i];
  dialog(
    token(b.badge) +
      title(b.n + ' of ' + b.goal, b.title) +
      '<p>' +
      b.task +
      '</p><p class="letter">' +
      b.reward +
      '</p><p>' +
      detail +
      '</p>',
    [action, ['Passport', passport, 'paper']],
    passport,
  );
}
function seals() {
  const card = discoveries
    .map((d, i) => '<p class="letter">' + (state.secrets & (1 << i) ? '✓ ' + d.name : d.hint) + '</p>')
    .join('');
  dialog(
    token(12) + title(bits(state.secrets) + ' of 5 seals', 'Hidden places') + card,
    [
      [
        'Explore on foot',
        () => {
          close();
          explore(true);
        },
      ],
      ['Passport', passport, 'paper'],
    ],
    passport,
  );
}
function album() {
  const list = finales
    .map(
      (f, i) =>
        '<p class="letter">' +
        (state.endings & (1 << i)
          ? '✓ ' + f.name
          : [
              'Launch before visiting a show or stamping four rides today.',
              'Win the parade or the magic show.',
              'Stamp four rides today or win the balloon race.',
              'Restore the clock tonight.',
            ][i]) +
        '</p>',
    )
    .join('');
  dialog(
    title('Festival of Stars · ' + bits(state.endings) + '/4', 'Finale album') +
      '<p>Launch seven fireworks to save tonight’s show. Tonight · ' +
      finales[ending(state)].name +
      '</p>' +
      list +
      '<p class="compact">Aurora Run ' +
      (state.tracks & 4 ? '✓' : '–') +
      ' · Balloon ' +
      state.scores[4] +
      '/12 · Clock ' +
      state.scores[5] +
      '/4 · Fireworks ' +
      state.showBest +
      '/10</p>',
    [
      ...(adventureDone(state) ? [['See your coronation', coronation]] : []),
      count(state) === 6 ? ['Tonight’s show', encore] : ['Collect six stamps', pass],
      ['Passport', passport, 'paper'],
    ],
    passport,
  );
}
function coronation() {
  dialog(
    token(15) +
      title('Festival of Stars · complete', 'Keeper of the Stars') +
      '<p>At the twelfth chime, Lucie opens the balcony. Marcel brings a cake crowned with sugar stars. Zoé takes the picture just as the sky fills with light.</p><p class="letter">You brought the festival back to Paris.</p><p>' +
      state.attempts +
      ' rides · ' +
      state.shows +
      ' festival games · ' +
      bits(state.endings) +
      '/4 finales</p>',
    [
      [
        'Keep exploring',
        () => {
          toMap();
          cheer = 2;
        },
      ],
      [
        'Finale album',
        () => {
          toMap();
          album();
        },
        'paper',
      ],
    ],
    toMap,
  );
  $('#shade').dataset.venue = 5;
}
function discovery(i) {
  if (!gainSeal(state, i)) return;
  stop();
  refresh();
  cheer = 1.6;
  const d = discoveries[i],
    win = unlocked(state, 1);
  dialog(
    token(win ? 8 : 12) +
      title(bits(state.secrets) + '/5 seals · +2 tickets', d.name) +
      '<p>' +
      d.story +
      '</p>' +
      (win ? '<p class="earned">Cloud Regatta unlocked!</p>' : ''),
    [
      win ? ['Board Cloud Regatta', () => fair.invite(4)] : ['Keep exploring', close],
      ['Park Passport', passport, 'paper'],
    ],
  );
}
function meet() {
  const p = performer(state, clock);
  if (!p.available) return;
  stop();
  const gift = surprise(state, clock);
  refresh();
  dialog(token(p.i) + title('Street performance', p.name) + '<p>' + gift + '</p>', [
    ['Keep walking', close],
    ['See the programme', fair.agenda, 'paper'],
  ]);
}
function venue(i) {
  if (i === 4) return meet();
  return [() => cafe(), fair.arcade, () => fair.invite(2), () => fair.invite(4)][i]();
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
  if (!walking) {
    const edges = signs.map((b) => b.offsetWidth / 2 + 9);
    signs.forEach((b, i) => {
      const [x, y] = rides[i].sign,
        X = left + x * sx;
      const yLimit = h - Math.max(b.querySelector('.wait') ? 84 : 72, Math.min(h * 0.146, 160));
      const edge = edges[i];
      b.style.visibility = X < -14 || X > w + 14 ? 'hidden' : '';
      b.style.left = clamp(X, edge, w - edge) + 'px';
      b.style.top = (i >= 4 && w / h > 1.2 ? Math.min(yLimit, top + y * scale) : top + y * scale) + 'px';
      b.tabIndex = b.style.visibility ? -1 : 0;
    });
  }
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
    if (ride.fair) renderGame(c, ride, w, h);
    else render(c, ride, w, h);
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
  if (ride || show !== null || hunt) return;
  close();
  if (i >= 6 && !walking) explore(true);
  fx(430, 690);
  going = i;
  const goal = places[i] || venues[i - 11]?.point || performer(state, clock).point;
  panGoal = goal[0];
  path = route(pos, goal);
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
  const street = performer(state, clock);
  const additions = [...venues.map((v) => v.point), street.point];
  additions.forEach((p, i) => {
    const d = distance(pos, p);
    if (d < best && !(i === 3 && !unlocked(state, 1)) && !(i === 4 && !street.available)) {
      best = d;
      index = i + 11;
    }
  });
  if (index !== target || $('#near').hidden) {
    target = index;
    $('#near').hidden = index === null;
    if (index !== null)
      $('#near').innerHTML =
        index < 6
          ? 'Ride ' + rides[index].name
          : index >= 11
            ? index === 15
              ? 'Meet performer'
              : venues[index - 11].name
            : index === 10
              ? 'Château'
              : pin(index - 6) + (index === 9 ? 'Souvenir shop' : 'Talk to ' + friends[index - 6].name);
  }
}
function drawStick() {
  if (!walking || !start?.stick) return;
  const [dx, dy] = start.stick;
  const r = Math.min(42, w * 0.1),
    ratio = r / Math.max(40, Math.hypot(dx, dy));
  c.save();
  c.translate(start[0], start[1]);
  c.lineWidth = 2;
  c.strokeStyle = '#ffecab';
  for (const [x, y, radius, color] of [
    [0, 0, r, '#18387580'],
    [dx * ratio, dy * ratio, r * 0.48, '#256dceef'],
  ]) {
    c.beginPath();
    c.arc(x, y, radius, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
    c.stroke();
  }
  c.restore();
}
function walk(dt) {
  const [dx, dy] = start?.stick || [0, 0];
  const dragging = walking && Math.hypot(dx, dy) > 9;
  const x = dragging ? dx : Number(keys.has('r')) - Number(keys.has('l')),
    y = dragging ? dy : Number(keys.has('d')) - Number(keys.has('u'));
  moving = !!path.length || !!(x || y);
  if (x || y) {
    if (!walking) explore(true);
    if (!dragging) stop();
    moving = true;
    const speed = (dt * 242) / Math.hypot(x, y);
    if (x) face = Math.sign(x);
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
  if (hunt) return huntStep(dt);
  nearby();
  const hidden = going === null ? findHidden(state, pos) : -1;
  if (hidden >= 0 && !back) return discovery(hidden);
  if (!back)
    state.errands.forEach((stage, i) => {
      if (going === null && stage === 1 && distance(pos, friends[i].item) < 49) {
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
function pointGame(e) {
  if (!ride?.fair) return;
  const x = ((e.offsetX - w / 2) * 900) / h / field((w * 450) / h);
  if (ride.id === 3) ride.goalX = clamp(x, -0.85, 0.85);
  else if ([0, 2, 5].includes(ride.id)) ride.tap = x;
}
canvas.onpointerdown = (e) => {
  if (ride || show !== null) {
    pointGame(e);
    latch = true;
    touches.set(e.pointerId, 'go');
    canvas.setPointerCapture(e.pointerId);
    return;
  }
  start = [e.clientX, e.clientY, pan];
  canvas.setPointerCapture(e.pointerId);
};
canvas.onpointermove = (e) => {
  if (ride?.fair && ride.id === 3 && touches.has(e.pointerId)) pointGame(e);
  if (start && !walking && Math.abs(e.clientX - start[0]) > 5)
    pan = panGoal = clamp(start[2] + (start[0] - e.clientX) / sx, 0, 1586);
  if (start && walking && (start.stick || Math.hypot(start[0] - e.clientX, start[1] - e.clientY) > 9)) {
    going = null;
    path = [];
    start.stick = [e.clientX - start[0], e.clientY - start[1]];
  }
};
canvas.onpointerup = (e) => {
  if (!start) return;
  if (start.stick) {
    start = null;
    return;
  }
  const moved = Math.hypot(start[0] - e.clientX, start[1] - e.clientY);
  start = null;
  if (moved > 9) return;
  const [x, y] = at(e);
  if (hunt) {
    const aim = hunt.targets[hunt.index].point;
    path = route(pos, distance([x, y + 18], aim) < 55 ? aim : [x, y]);
    return;
  }
  if (walking) {
    const found = discoveries.findIndex(
      (d, i) =>
        !(state.secrets & (1 << i)) &&
        distance(pos, d.point) < 205 &&
        distance([x, y + 15], d.point) < 37,
    );
    if (found !== -1) {
      stop();
      path = route(pos, discoveries[found].point);
      return;
    }
    const building = venues.findIndex(
      (v, i) => (i !== 3 || unlocked(state, 1)) && distance([x, y + 31], v.point) < 32,
    );
    if (building !== -1) return visit(11 + building);
  }
  const f = performer(state, clock);
  if (f.available && distance([x, y + 34], f.point) < 36) {
    if (!walking) explore(true);
    return meet();
  }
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
    ({ area: [a, b, d, f], gate }) =>
      distance([x, y], gate) < 37 || (!walking && x > a && y > b && x < d && y < f),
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
  delete $('#shade').dataset.venue;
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
  if (i >= 11) return venue(i - 11);
  if (i === 10) return passport();
  if (i === 9) return shop();
  if (i >= 6) return talk(i - 6);
  here = i;
  skip = false;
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
  const ready = unlocked(state, 3);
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
      ...(ready ? [[token(13) + ' The Midnight Clock', () => fair.invite(5)]] : []),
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
  $('#shade').dataset.venue = 3;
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
        state.time > 22 ? 'Start a new day' : 'Visit ' + rides[goal].name,
        () => (state.time > 22 ? newDay() : visit(goal)),
      ],
      [token(2) + ' Festival guide', fair.festival, 'paper'],
      [pin(3) + ' Souvenir shop', () => visit(9), 'paper'],
      ...jobs,
      ['Visit the café', () => cafe(), 'paper'],
    ],
  );
}
let level = 1,
  skip = false;
function preview() {
  const r = rides[here],
    padMode = oldPad.size > 0,
    touch = navigator.maxTouchPoints > 0;
  const steer = padMode ? 'Stick' : touch ? 'Arrows' : 'Left / right',
    action = padMode ? 'Lower button' : touch ? 'Action button' : 'Space';
  const cue =
    here === 0
      ? steer + ' · ' + action + ' · ' + (padMode ? 'RT' : touch ? 'Brake' : 'Down brakes')
      : here === 1
        ? steer
        : action;
  const q = queue(state, here);
  if (q <= 0 || state.tickets < 2) skip = false;
  const trip = shortcut(state, here, skip);
  const detail =
    '<p>' +
    r.how +
    '</p><p class="cue">' +
    cue +
    ' · 8 hits for a stamp</p>' +
    '<div id="speeds">' +
    intensities
      .map(
        (p, i) =>
          '<button class="paper" aria-pressed="' +
          (level === i) +
          '">' +
          p.name +
          '<small>' +
          (p.bonus ? '+' + p.bonus + ' tickets' : 'More time') +
          '</small></button>',
      )
      .join('') +
    '</div>' +
    '<div class="cost">' +
    icon(8) +
    ' −' +
    cost(state, here, level) +
    ' ' +
    icon(10) +
    ' +' +
    spin(state, here, level) +
    (q < 0 ? '' : ' · ' + (skip || !q ? 'No' : q * 30 + ' min') + ' queue') +
    '</div>' +
    '<p class="compact">' +
    condition(state, here, level, skip) +
    ' · Practice ' +
    state.practice[here] +
    '/5</p>';
  const canWait = q < 0 && nextOpen(state, here) <= 22;
  const buttons = [
    canRide(state, here, level, skip)
      ? ['Board ride · ' + timeAt(state.time + trip.wait + 2) + ' finish', launch]
      : canWait
        ? [
            'Wait until ' + timeAt(nextOpen(state, here)),
            () => {
              advance(state, nextOpen(state, here) - state.time);
              refresh();
              preview();
            },
          ]
        : !trip
          ? ['Start a new day', () => newDay(true)]
          : [icon(7) + ' Take a break', () => cafe(true)],
  ];
  if (q > 0 && state.tickets >= 2 && state.time <= 22)
    buttons.push([
      skip ? 'Use the normal queue' : 'Skip queue · 2 tickets',
      () => {
        skip = !skip;
        preview();
      },
      'paper',
    ]);
  dialog(
    medal(here) +
      title(r.kind + (here === feature(state) && !state.featured ? ' · Featured' : ''), r.name) +
      detail,
    buttons,
  );
  const options = $('#speeds').querySelectorAll('button');
  options.forEach(
    (el, i) =>
      (el.onclick = () => {
        level = i;
        preview();
        focused = $('#card>.primary');
        focused?.classList.add('selected');
      }),
  );
}
function fork() {
  const tracks = [
    ['Rose canyon', 'Wide curves · steady pace'],
    ['Devil’s drop', 'Steep descent · +1 ticket'],
    ['Aurora Run', 'Moonlit skyway · +3 tickets'],
  ];
  const options = tracks.map(([name, detail], i) => [
    token([12, 10, 11][i]) +
      '<span>' +
      name +
      '<small>' +
      (i === 2 && !unlocked(state, 0) ? 'Stamp three different thrill rides' : detail) +
      '</small></span>',
    i === 2 && !unlocked(state, 0) ? null : () => select(i),
    'paper',
  ]);
  function select(i) {
    chooseTrack(ride, i);
    close();
    score.querySelector('.stage').textContent = tracks[i][0];
    fx(290, 910, 0.23);
  }
  dialog(
    title('Canyon Express · track switch', 'Choose a track') + '<p>Which way should the train go?</p>',
    options,
    () => select(0),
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
      [token(12) + ' Park Passport', passport, 'paper'],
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
  options.push([
    '<span>Chef’s special · 3 tickets<small>+55 stamina · −40 dizzy · 30 min</small></span>',
    state.tickets >= 3 && state.time < 24
      ? () => {
          if (dinner(state)) {
            refresh();
            retry ? preview() : close();
          }
        }
      : null,
    'paper',
  ]);
  dialog(
    icon(7) +
      title('Day ' + state.day + ' · ' + timeText(state), 'Café du Parc') +
      '<p>Rides take an hour plus the queue. Walking takes no park time.</p>',
    [...options, ['Start a new day', () => newDay(retry)]],
  );
  $('#shade').dataset.venue = 2;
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
  const help = hunt
    ? 'Follow the compass to the next crown. Tap a path or steer with the stick or arrows.'
    : ride
      ? ride.fair
        ? games[ride.id].how
        : rides[ride.id].how
      : show
        ? 'Launch when the circles meet.'
        : 'Tap a path, drag to steer on foot, or walk with arrows, WASD or a stick. Press Space to interact. M opens your pass, J the journal, F the festival and C the café.';
  const info =
    ride || show
      ? ''
      : '<p>Find guests with a gold ! and earn tickets. Courage widens timing windows. Fatigue slows you down and dizziness adds sway.</p>';
  const actions = [['Resume', pause]];
  if (ride || show || hunt)
    actions.push([
      'Return to park',
      () => {
        pause();
        if (hunt) endHunt(true);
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
    (label === 'Duck' ? '<button class="primary brake" data-key="d">Brake · 7s</button>' : '') +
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
  if (!canRide(state, here, level, skip)) return;
  close();
  stop();
  ride = board(state, here, level, skip);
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
  const before = achievements(state);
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
  if (out.stars) cheer = 2;
  const won = achievements(state).filter((b, i) => b.n === b.goal && before[i].n < b.goal);
  if (won.length)
    buttons.push([
      'View passport',
      () => {
        toMap();
        passport();
      },
      'paper',
    ]);
  const tip = out.stars
    ? ['', 'Stamp earned!', 'Great ride!', 'Spectacular!'][out.stars]
    : threshold + ' hits needed for a stamp';
  dialog(
    title(total === 6 && first ? 'Ride pass complete!' : total + ' / 6 stamps', rides[here].name) +
      stars(out.stars) +
      won.map((b) => '<p class="earned">Unlocked · ' + b.reward + '</p>').join('') +
      (ride.secret ? '<p class="earned">Hidden gallery · key ghost captured</p>' : '') +
      (state.adrenaline
        ? '<p class="cue">Adrenaline · +15 courage · ' + state.adrenaline * 30 + ' min</p>'
        : '') +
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
      ' tickets' +
      (ride.price ? ' (−2 for express)' : '') +
      ' · Best streak ' +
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
      title('Château fireworks', finales[ending(state)].name) +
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
  show = { ending: ending(state), t: 0, step: 0, hits: 0, bursts: [], locked: false, held: false };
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
    (options[index] || ($('#speeds') && $('#card>.primary')) || options[0])?.click();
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
  if (hunt && !back && !['l', 'r', 'u', 'd'].includes(key)) return;
  if (!back && !ride && show === null) {
    if (key === 'festival') return fair.festival();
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
  KeyF: 'festival',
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
  if (down(7)) now.add(ride ? 'd' : 'festival');
  if (down(3)) now.add('pass');
  for (const k of oldPad) if (!now.has(k)) keys.delete(k);
  for (const k of now)
    if (!oldPad.has(k)) {
      activate();
      press(k);
    }
  oldPad = now;
}
const fair = festivalUI({
  state,
  dialog,
  close,
  title,
  refresh,
  controls,
  leave: toMap,
  walk: visit,
  passport: () => passport(),
  openHunt: () => inviteHunt(),
  backToDay: () => newDay(),
  start: (g) => {
    close();
    stop();
    ride = g;
    main.classList.add('riding');
    resize();
  },
});
$('#festival').onclick = fair.festival;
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
    if (!back && (ride || show !== null || hunt || path.length)) pause();
    clearInput();
    save();
    silence(true);
  } else if (!paused) silence(false);
});
window.addEventListener('blur', () => {
  clearInput();
  if ((ride || show !== null || hunt) && !back) pause();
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
  if (ride.fair) {
    fair.play(c, ride, w, h, dt, dir, go);
    return;
  }
  const start = ride.step,
    act = ride.act;
  if (!ride.held && go && ride.id === 4 && !ride.locked) fx(1200, 80, 0.11, 0.12, 'triangle');
  if (!ride.held && go && ride.id === 5 && ride.y === 0) fx(240, 880, 0.23);
  if (!ride.held && go && ride.id === 2 && !ride.shot) fx(160, 40, 0.37, 0.42, 'triangle');
  const brakeHeld = keys.has('d') || [...touches.values()].includes('d');
  if (ride.id === 0 && brakeHeld && !ride.braking && ride.brakes > 0)
    fx(930, 130, 0.55, 0.09, 'triangle');
  let ended = false;
  while (dt > 0) {
    const step = Math.min(1 / 120, dt);
    ended = tick(ride, step, dir, go, brakeHeld);
    dt -= step;
  }
  if (ride.step !== start) {
    if (ride.good) fx(670 + 35 * ride.combo, 1280 + 40 * ride.combo, 0.25);
    else fx(173, 91, 0.28, 0.12, 'triangle');
    score.querySelector('span').textContent = ride.hits + ' / ' + turns;
  }
  if (act !== ride.act || ride.secret) {
    const title = ride.secret ? 'Hidden gallery' : acts[ride.id][ride.act];
    if (score.querySelector('.stage').textContent !== title)
      score.querySelector('.stage').textContent = title;
  }
  if (ride.id === 0) {
    const brake = $('.brake'),
      msg = 'Brake · ' + Math.ceil(ride.brakes) + 's';
    if (brake.textContent !== msg) brake.textContent = msg;
    if (ride.step === 4 && ride.path === -1) fork();
  }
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
  if (show.hits >= 7) {
    state.tickets += 3;
    state.endings |= 1 << show.ending;
  }
  if (show.hits >= 7 && adventureDone(state) && !state.celebrated) {
    state.celebrated = true;
    refresh();
    coronation();
    return;
  }
  save();
  hud();
  dialog(
    icon(11) +
      title(
        'Six stamps · ' + state.best.reduce((x, y) => x + y, 0) + '/18 stars',
        finales[show.ending].name,
      ) +
      '<p>' +
      finales[show.ending].description +
      '</p>' +
      '<p>' +
      show.hits +
      '/10 launches · ' +
      (show.hits >= 7 ? '+3 tickets' : 'Launch 7 to earn 3 tickets') +
      '</p>',
    [
      ['Keep exploring', toMap],
      [
        'Finale album',
        () => {
          toMap();
          album();
        },
        'paper',
      ],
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
      landscape(c, state, pos, clock, zoom, hunt);
      cheer = Math.max(0, cheer - dt);
      people(
        c,
        state,
        pos,
        clock,
        moving,
        face,
        path,
        zoom,
        scale / sx,
        visitorMood(
          state,
          going !== null && going < 6 ? going : rides.findIndex((r) => distance(pos, r.gate) < 72),
        ),
        cheer,
      );
      c.restore();
      if (show) fireworksRound(dt);
      else {
        season(c, state, clock, w, h);
        drawStick();
      }
    }
  }
  requestAnimationFrame(frame);
}

explore(false);
hud();
resize();
requestAnimationFrame(frame);
