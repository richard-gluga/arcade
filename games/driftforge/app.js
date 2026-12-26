import { upgradeState, load, capacity, missions, unlockedMission } from './progress.js';
import { Belt } from './belt.js?belt=1';
import {
  proceeds,
  worlds,
  parts,
  contract,
  sell,
  jump,
  changeShip,
  upgrade,
  cost,
  ores,
  station,
  docked,
} from './flight.js?belt=1';
import { Battle } from './battle.js';
import {
  launch,
  mission,
  refit,
  equip,
  objectives,
  fork,
  withdraw,
  resolveStage,
} from './campaign.js?belt=1';
import { Scene, loadArt, thumbnail } from './scene.js?belt=1';
import { icon } from './icons.js?belt=1';
import { panel, fmt, money } from './panels.js?belt=1';
import { mix, unlock, settings, sound, soundState } from './audio.js?belt=1';
import { checkpoint, connect, ready, persist, leaders, saves } from './platform.js';
import { createGameAnalytics } from './arcade-sdk.js';

export { saves };
const $ = (id) => document.getElementById(id);
const dialog = $('panel'),
  space = $('space'),
  keys = new Set();
const scene = new Scene(space, $('radar'));
let battle = null,
  selected = 0,
  crossing = null,
  nextLaunch = null;
let f,
  shared = false,
  loaded = false,
  view = '',
  notice = 0,
  dirty = true,
  idle = 0,
  privacy = false;
const foreground = () => loaded && ready() && !document.hidden && true && !shared && !privacy;
const flying = () => foreground() && !view;
const active = () => flying() && !crossing && f.s.active && idle < 40;
const analytics = createGameAnalytics({
  gameId: 'driftforge',
  mode: () => (battle && !battle.raid ? 'campaign' : 'mining'),
  isPlaying: active,
});
const feature = (feature) => analytics.track('feature_used', { feature });
const track = (action, choice) => analytics.track('mining_action', { action, choice });
const audio = () =>
  soundState(
    foreground(),
    !!view,
    !!f?.work && !f.jam,
    battle?.info.world ?? f?.s.world ?? 0,
    !!battle || !!f?.raid,
  );
const touch = matchMedia('(pointer:coarse)');
const compact = (n) =>
  n < 1000000
    ? fmt(n)
    : new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
const text = (el, t) => {
  if (el.textContent !== t) el.textContent = t;
};
function toast(message) {
  notice = 3.3;
  $('toast').textContent = message;
  $('toast').hidden = false;
}
function setMute(next) {
  settings({ muted: next });
  feature('settings');
  muteIcon();
}
function muteIcon() {
  $('mute').innerHTML = icon(mix.muted ? 'muted' : 'sound');
  $('mute').setAttribute('aria-label', mix.muted ? 'Unmute audio' : 'Mute audio');
}
function refresh() {
  if (!f) return;
  const s = f.s,
    c = contract(s);
  const next = Math.min(missions - 1, unlockedMission(s.front));
  if (s.active || load(s)) nextLaunch = null;
  text($('campaignTitle'), nextLaunch !== null ? 'Launch next' : 'Campaign');
  const id = nextLaunch ?? next;
  text($('chapter'), id + 1 + ' · ' + mission(id).name);
  if (loaded) thumbnail($('emblem'), mission(id).sprite, false);
  $('money').textContent = compact(s.credits);
  $('weight').textContent = load(s) + ' / ' + capacity(s) + ' t';
  $('sector-number').textContent = 'Sector 0' + (1 + s.world);
  $('location').textContent = worlds[s.world].name;
  $('count').textContent = s.progress + ' / ' + c.goal;
  $('goal').textContent = c.label;
  $('bar').style.width = (s.progress / c.goal) * 100 + '%';
  $('reward').innerHTML = money(c.reward);
  $('game').classList.toggle('pursuit', !!f.raid);
  text($('contractTitle'), f.raid ? 'Corsairs' : 'Active contract');
  text($('rewardLabel'), f.raid ? 'Win' : 'Reward');
  $('contract').title = f.raid ? 'Fly to safety at the trade station' : 'Contracts';
  text($('market').querySelector('span'), load(s) ? 'Sell ' + compact(proceeds(s)) : 'Market');
  $('market').title = load(s) ? 'Sell cargo now (R)' : 'Ore market (M)';
  text($('market').querySelector('kbd'), load(s) ? 'R' : 'M');
  $('market').classList.toggle('ready', !!load(s));
  $('shipyard').classList.toggle(
    'ready',
    parts.some((_, i) => s.parts[i] < 5 && s.credits >= cost(s, i)),
  );
  hud();
  dirty = true;
}
function hud() {
  if (crossing) {
    if (crossing.time > 0) {
      text($('repair'), 'Repair · ' + Math.ceil(crossing.time) + 's');
      $('timer').style.width = (100 * crossing.time) / 5 + '%';
    }
    return;
  }
  if (battle) {
    combatHud();
    return;
  }
  const narrow = innerWidth < 700 || innerHeight < 500 || touch.matches;
  const { full, working, hot, work, chain, scanLeft, waypoint } = f;
  $('rush').hidden = !f.rush;
  if (f.rush) text($('rush'), 'Ore rush · ×2 · ' + Math.ceil(f.rush) + 's');
  const mine = $('mine'),
    scan = $('scan'),
    marker = $('signal');
  text(
    mine.querySelector('span'),
    full
      ? f.raid
        ? 'Full'
        : 'Sell'
      : f.jam
        ? 'Reset'
        : working && hot
          ? 'Cut!'
          : working
            ? work
              ? 'Mining'
              : 'Flying'
            : 'Mine',
  );
  mine.classList.toggle('hot', hot);
  mine.disabled = !!(f.raid && full);
  if (f.raid) {
    const n = f.raiders.length;
    text($('count'), '×' + n);
    text($('goal'), 'Hull ' + f.integrity + ' / ' + f.maxHp);
    $('bar').style.width = (100 * f.integrity) / f.maxHp + '%';
    text($('reward'), '+60% ore · 1 core');
    text($('engage').querySelector('span'), f.firing ? 'Firing' : 'Fight');
    $('engage').classList.toggle('live', f.firing);
    $('engage').setAttribute('aria-pressed', String(f.firing));
    $('boost').disabled = f.drive > 0;
    text($('boost').querySelector('span'), f.drive ? Math.ceil(f.drive) + 's' : 'Boost');
  }
  scan.disabled = f.cooldown > 0;
  text(scan.querySelector('span'), scan.disabled ? Math.ceil(f.cooldown) + 's' : 'Scan');
  marker.hidden = !scanLeft || f.discovered;
  if (!marker.hidden) {
    const p = scene.project(f, f.signal);
    const clamp = (n, a, b) => Math.max(a, Math.min(n, b));
    // A signal can lie off-screen in any direction. Keep its whole touch area
    // clear of the radar and controls, including when they change corners.
    const x = clamp(p.x, 88, innerWidth - 88);
    const upper = $('contract').getBoundingClientRect().bottom;
    const lower = $('hint').getBoundingClientRect().top;
    const y = clamp(p.y, upper + 28, lower - 28);
    marker.style.left = x + 'px';
    marker.style.top = y + 'px';
    text(marker.querySelector('span'), 'Signal · ' + Math.round(p.d) + ' m');
  }
  let hint = '';
  if (f.jam) hint = 'Too early · Laser cooling';
  else if (f.vent) hint = 'Vent! Finish your cut or fly clear';
  else if (waypoint === station) hint = 'Flying to station · Auto-sell on arrival';
  else if (f.raid && f.escape) hint = 'Breaking contact · ' + (1.2 - f.escape).toFixed(1) + 's';
  else if (f.raid && !working)
    hint = f.firing ? 'Dodge red sights · Tap ore to switch' : 'Fight for +60% or boost to escape';
  else if (working && f.contested)
    hint = hot ? 'Cut now · Win the race!' : 'Beat the rival for +25% · Aim for gold';
  else if (f.raid && working && !hot) hint = 'Under fire · Cut, fight or boost away';
  else if (full) hint = 'Hold full · Sell now or tap cargo to dock';
  else if (working)
    hint = work
      ? hot
        ? f.s.front.ratings[53]
          ? 'Cut now for +75%'
          : 'Cut now for +50%'
        : work > f.zone + f.windowSize
          ? 'Finishing cut…'
          : 'Tap Mine in the gold zone for +50%'
      : 'Approaching asteroid…';
  else if (waypoint) hint = 'Autopilot engaged';
  else if (scanLeft)
    hint = f.discovered
      ? 'Scan active · Marked ore pays double'
      : 'Tap the signal to investigate · ×2 ore marked';
  else if (f.threat && load(f.s)) hint = 'Pirates nearby · Sell now or risk another cut';
  else if (chain)
    hint =
      `Chain +${chain * 10}% · ${Math.ceil(f.chainTime)}s` + (f.streak ? ` · Perfect ${f.streak}/3` : '');
  else if (f.s.best.tons && !f.discovered) hint = 'Scan for a hidden signal';
  else
    hint = narrow
      ? 'Tap an asteroid to mine · Tap empty space to fly'
      : '<kbd>WASD</kbd> Fly <i></i>' + icon('mouse') + ' Click an asteroid to mine';
  if ($('hint').dataset.hint !== hint) {
    $('hint').dataset.hint = hint;
    $('hint').innerHTML = hint;
  }
}
function pauseInputs() {
  keys.clear();
  scene.hover = null;
  audio();
  if (f?.s.active) persist(f);
  checkpoint();
}
function overlay(open) {
  shared = open;
  pauseInputs();
  if (!open)
    queueMicrotask(() => {
      if (flying()) space.focus({ preventScroll: true });
    });
}
function show(name, receipt = '', focusAction = '') {
  const previous = view;
  view = name;
  pauseInputs();
  const content = $('content'),
    scroll = previous === name ? content.scrollTop : 0;
  panel(name, f.s, receipt, selected);
  $('close').hidden = false;
  if (!dialog.open) dialog.showModal();
  if (name === 'pause' && previous !== 'pause') feature('settings');
  content.scrollTop = scroll;
  const target = focusAction && content.querySelector('[data-do="' + focusAction + '"]:enabled');
  (target || ($('close').hidden ? content.querySelector('button:enabled') : $('close'))).focus({
    preventScroll: true,
  });
}
function hide() {
  view = '';
  keys.clear();
  if (dialog.open) {
    dialog.close();
    if (flying()) space.focus({ preventScroll: true });
  }
  audio();
}
function restore(state) {
  hide();
  battle = null;
  resetCrossing();
  nextLaunch = null;
  $('game').classList.remove('combat');
  scene.resize();
  scene.clear();
  keys.clear();
  f = new Belt(upgradeState(state), onFlight);
  selected = Math.min(missions - 1, unlockedMission(f.s.front));
  notice = idle = 0;
  $('toast').hidden = true;
  $('game').classList.toggle('loading', !loaded || !ready());
  refresh();
  if (loaded && ready()) resumeJob();
  audio();
}
function resumeJob() {
  const j = f.s.front.job;
  if (!j || f.raid) return;
  if (j.phase === 'flight') enterStage(true);
  else {
    battle = new Battle(f.s, onBattle);
    $('game').classList.add('combat');
    transition({ result: j.phase });
  }
}
function complete(c) {
  if (!c) return '';
  track('contract', c.type);
  checkpoint();
  return 'Contract complete · +' + fmt(c.reward) + ' credits';
}
function onFlight(event, data) {
  idle = 0;
  switch (event) {
    case 'start':
      analytics.start('mining');
      if (nextLaunch !== null) refresh();
      persist(f);
      break;
    case 'dock':
      if (f.raid) f.finish('escaped');
      if (load(f.s)) trade();
      else toast('Trade station · Safe zone');
      break;
    case 'attack':
      sound('warning');
      track('raid', 0);
      checkpoint();
      toast('Corsairs incoming · Trade link jammed');
      persist(f);
      refresh();
      break;
    case 'secured':
      persist(f);
      refresh();
      break;
    case 'armed':
      sound('lock');
      break;
    case 'boost':
      sound('dash');
      break;
    case 'jam':
    case 'gun':
    case 'shot':
      sound(event);
      break;
    case 'hurt':
      sound('hurt');
      persist(f);
      break;
    case 'kill':
      scene.burst(f, data, '#ff6145', '');
      sound('blast');
      break;
    case 'blocked':
      scene.spark(data);
      break;
    case 'claimed':
      if (scene.project(f, data.r).d < 780) scene.spark(data.r);
      if (data.stolen) {
        persist(f);
        sound('jam');
        toast(data.name + ' beat you to the seam');
      }
      break;
    case 'settled': {
      const { result, delta } = data;
      track('raid', { won: 1, lost: 2, escaped: 3 }[result]);
      sound(result === 'lost' ? 'blast' : 'signal');
      checkpoint();
      persist(f);
      refresh();
      toast(
        result === 'won'
          ? 'Patrol down · +' + fmt(delta) + ' cr in ore · +1 core'
          : result === 'lost'
            ? 'Hull breached · Lost ' + fmt(-delta) + ' cr in ore'
            : 'Escaped · Cargo safe',
      );
      break;
    }
    case 'rush':
      sound('signal');
      break;
    case 'scan':
      sound('scan');
      break;
    case 'warning':
      sound('warning');
      break;
    case 'blast':
      sound('blast');
      scene.burst(f, data, '#ff724d', data.hit ? 'Scanner jammed' : '');
      break;
    case 'break': {
      const { r, tons, completed, perfect } = data;
      scene.burst(
        f,
        r,
        ores[r.kind].color,
        (perfect ? 'Perfect!  ' : '') + '+' + tons + ' t ' + ores[r.kind].name,
      );
      sound(perfect ? 'perfect' : 'ore');
      if (completed) toast(complete(completed));
      else if (data.contested) toast('Claim won · +25% ore value');
      else if (f.full && !f.raid) toast('Cargo full · Sell now or dock for more');
      break;
    }
    case 'signal':
      sound('signal');
      track('discovery', f.s.world);
      checkpoint();
      persist(f);
      scene.burst(f, f.signal, '#63eaff', '+' + fmt(data.bonus) + ' cr');
      toast(
        worlds[f.s.world].relic +
          ' · ' +
          ['Longer laser range', 'Vent protection', '+8 t cargo', 'Jump gate online'][f.s.world],
      );
      refresh();
      break;
  }
}
function trade() {
  if (f.s.front.job || !load(f.s)) return;
  checkpoint();
  // Docking can happen between periodic position checkpoints.
  f.syncPosition();
  const sale = sell(f.s);
  const bonus = complete(sale.completed);
  checkpoint();
  analytics.end('completed');
  f.stop();
  f.chain = f.chainTime = f.exposure = 0;
  sound('sell');
  persist(f);
  refresh();
  toast(
    'Sold ' +
      sale.tons +
      ' t · +' +
      fmt(sale.amount) +
      ' cr' +
      (bonus ? ' · +' + fmt(sale.completed.reward) + ' contract' : ''),
  );
}
function mine(r) {
  if (f.full) {
    if (!r && !f.raid) trade();
    else toast(f.raid ? 'Hold full · Fight or flee' : 'Hold full · Tap Sell to trade');
    return;
  }
  if (!r && !f.working && f.target) {
    const p = scene.project(f, f.target);
    if (p.x < 0 || p.x > innerWidth || p.y < 0 || p.y > innerHeight) r = f.nearest();
  }
  const before = f.working;
  if (f.mine(r) && !before) sound('lock');
  hud();
}
function combatHud() {
  const b = battle;
  if (!b) return;
  const j = b.job;
  text($('hp'), Math.ceil(b.hull));
  text($('sp'), Math.ceil(b.shield));
  $('hullBar').style.width = (100 * b.hull) / b.maxHull + '%';
  $('shieldBar').style.width = (100 * b.shield) / b.maxShield + '%';
  $('vitals').classList.toggle('critical', b.hull < b.maxHull * 0.3);
  text($('task'), b.name);
  text(
    $('stage'),
    b.raid
      ? 'Pirate ambush'
      : 'Mission ' + (j.id + 1) + ' · ' + (j.leg + 1) + '/' + b.info.route.length + (j.risk ? ' · ×2' : ''),
  );
  $('objectiveBar').style.width = 100 * b.ratio + '%';
  const stats = b.boss
    ? Math.ceil(100 * (1 - b.ratio)) + '% hull'
    : Math.floor(b.progress) +
      ' / ' +
      b.goal +
      (b.ally ? ' s · Ally ' + Math.ceil((b.ally.hp / b.ally.max) * 100) + '%' : '');
  text($('objectiveCount'), stats + (b.boost ? ' · Boost ' + Math.ceil(b.boost) + 's' : ''));
  for (const [name, title] of [
    ['dash', 'Dash'],
    ['pulse', 'Pulse'],
  ]) {
    const el = $(name);
    el.disabled = b[name] > 0;
    text(el.querySelector('span'), el.disabled ? Math.ceil(b[name]) + 's' : title);
  }
  $('guide').classList.toggle('ready', !!b.guiding);
  delete $('hint').dataset.hint;
  text($('hint'), b.hint);
}
function onBattle(event, pos) {
  if (event === 'gun' || event === 'hurt' || event === 'dash' || event === 'pulse') {
    sound(event);
    return;
  }
  if (event === 'bonus') {
    sound('perfect');
    toast('Perfect pulse · +100 cr');
    return;
  }
  if (event === 'rage') {
    sound('warning');
    toast(battle.info.boss + ' · Weapons overloading');
    return;
  }
  const recovery = event === 'pickup' || event === 'cache';
  sound(recovery ? 'ore' : 'blast');
  const note =
    event === 'cache' ? 'Cache · damage boost' : pos.repair ? 'Hull repaired' : pos.ttl ? 'Damage boost' : '';
  scene.burst(battle, pos, recovery ? '#58ffdc' : '#ff7137', note);
}
function enterStage(resume = false) {
  resetCrossing();
  battle = new Battle(f.s, onBattle);
  $('game').classList.add('combat');
  $('toast').hidden = true;
  notice = idle = 0;
  scene.clear();
  scene.warp = resume ? 0 : 0.68;
  dirty = true;
  hide();
  combatHud();
  audio();
  if (!resume) {
    sound('warp');
    persist(f);
  } else show('orders');
}
function freeFlight() {
  resetCrossing();
  hide();
  battle = null;
  $('game').classList.remove('combat');
  scene.clear();
  scene.resize();
  f.stop();
  f.vx = f.vy = 0;
  f.preview = false;
  $('toast').hidden = true;
  notice = idle = 0;
  persist(f);
  refresh();
  audio();
}
function resetCrossing() {
  crossing = null;
  $('handoff').hidden = true;
  $('routes').replaceChildren();
  $('game').classList.remove('crossing');
}
function transition(receipt) {
  const j = f.s.front.job,
    next = objectives[mission(j.id).route[j.leg]][0];
  const retry = j.phase === 'retry';
  crossing = { time: retry ? 0 : 5 };
  keys.clear();
  $('game').classList.add('crossing');
  $('handoff').hidden = false;
  $('toast').hidden = true;
  $('timer').style.width = retry ? '0' : '100%';
  text(
    $('summary'),
    (retry ? (receipt.reason || 'Stage failed') + ' · ' : 'Next · ' + next + ' · ') +
      fmt(j.pot) +
      ' cr at stake',
  );
  $('routes').innerHTML =
    (retry
      ? '<button class="gold" data-do="retry">Retry stage</button>'
      : '<button class="gold" id="repair" data-do="patch">Repair · 5s</button><button class="secondary gamble" data-do="risk">×2 bounty</button>') +
    '<button class="secondary" data-view="evac">Cash out</button>';
  text(
    $('hint'),
    retry
      ? 'Lost 35% of the pot · Retry at full hull'
      : 'Auto-repair in flight · Double for extra enemies and no repair',
  );
  delete $('hint').dataset.hint;
  text($('task'), objectives[mission(j.id).route[j.leg]][1]);
  text($('stage'), (retry ? 'Retry' : 'Up next') + ' · Stage ' + (j.leg + 1));
  text($('objectiveCount'), 'Hull ' + j.hp + ' / ' + battle.maxHull);
  $('objectiveBar').style.width = (100 * j.hp) / battle.maxHull + '%';
  audio();
}
function finishStage() {
  const b = battle,
    j = b.job;
  checkpoint();
  const receipt = resolveStage(f.s, b);
  if (!receipt) return;
  checkpoint();
  persist(f);
  if (receipt.result === 'won') {
    track('clear', j.id);
    analytics.end('won');
    nextLaunch = j.id + 1 < missions ? j.id + 1 : null;
    freeFlight();
    sound('signal');
    if (j.id % 6 === 5) show('debrief', receipt);
    else
      toast('★'.repeat(receipt.rating) + ' · +' + fmt(receipt.payout) + ' cr · +' + receipt.cores + ' cores');
  } else {
    if (receipt.result === 'retry') {
      sound('warning');
      receipt.reason = b.hull <= 0 ? 'Hull breached' : b.ally?.hp <= 0 ? 'Ally lost' : 'Time expired';
    } else sound('buy');
    transition(receipt);
  }
}
function handleCampaign(name, i, code) {
  const s = f.s,
    j = s.front.job;
  switch (name) {
    case 'select':
      if (!j && i >= 0 && i < missions && i <= unlockedMission(s.front)) {
        selected = i;
        show('campaign');
      }
      break;
    case 'gear':
    case 'gun':
      if (name === 'gear' ? refit(s, i) : equip(s, i)) {
        track(name === 'gear' ? 'refit' : 'weapon', i);
        persist(f);
        sound('buy');
        refresh();
        show('refit', '', code);
      }
      break;
    case 'depart':
    case 'launch': {
      if (j || i < 0 || i >= missions || !Number.isInteger(i) || i > unlockedMission(s.front)) break;
      if (name === 'depart' && load(s)) trade();
      if (load(s)) break;
      const active = s.active;
      checkpoint();
      if (!launch(s, i)) break;
      if (active) analytics.end('completed');
      f.stop();
      f.preview = false;
      nextLaunch = null;
      analytics.start('campaign');
      track('sortie', i);
      enterStage();
      break;
    }
    case 'patch':
    case 'risk':
    case 'retry':
      if (fork(s, name)) {
        if (name !== 'retry') track('reroute', Number(name === 'risk'));
        enterStage();
        toast(
          (name === 'risk' ? '×2 bounty · ' : name === 'retry' ? 'Retry · ' : 'Repaired · ') + battle.name,
        );
      }
      break;
    case 'leave':
      if (!j || f.raid) break;
      checkpoint();
      analytics.end('quit');
      const receipt = withdraw(s);
      track('retreat', receipt.id);
      checkpoint();
      freeFlight();
      toast('Extracted · +' + fmt(receipt.payout) + ' cr');
      break;
    default:
      return false;
  }
  return true;
}

async function action(code) {
  const [name, n] = code.split('-'),
    i = Number(n),
    s = f.s;
  if (handleCampaign(name, i, code)) return;
  if (name === 'back') {
    hide();
    return;
  }
  if (s.front.job && ['dock', 'sell', 'upgrade', 'ship', 'jump'].includes(name)) return;
  if (name === 'dock') {
    hide();
    f.steer(station);
    sound('lock');
  }
  if (name === 'sell' && load(s)) {
    hide();
    trade();
  }
  if (name === 'upgrade' && upgrade(s, i)) {
    sound('buy');
    track('upgrade', i);
    persist(f);
    refresh();
    show('shipyard', '', code);
  }
  if (name === 'ship' && changeShip(s, i)) {
    sound('buy');
    track('ship', i);
    persist(f);
    refresh();
    show('fleet');
  }
  if (name === 'jump') {
    checkpoint();
    if (!jump(s, i)) return;
    if (s.active) {
      analytics.end('completed');
      s.active = false;
    }
    track(i === 4 ? 'cycle' : 'travel', i === 4 ? 0 : i);
    hide();
    f = new Belt(s, onFlight);
    f.launch();
    scene.clear();
    scene.warp = 1;
    persist(f);
    sound('warp');
    refresh();
    toast('Entering ' + worlds[s.world].name);
  }
  if (name === 'records') {
    hide();
    feature('leaderboard');
    leaders($('pause'));
    if (!saves) toast('Rankings unavailable offline');
  }
  if (name === 'privacy') {
    const client = await analytics.ready;
    if (!client) {
      show('pause');
      $('status').textContent = 'Analytics unavailable';
      return;
    }
    hide();
    privacy = true;
    pauseInputs();
    client.showSettings();
  }
  if (name === 'screen') {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
      show('pause');
    } catch {
      $('status').textContent = 'Fullscreen unavailable';
    }
  }
}
for (const node of document.querySelectorAll('[data-icon]'))
  node.insertAdjacentHTML('afterbegin', icon(node.dataset.icon));
muteIcon();
dialog.addEventListener('cancel', (e) => {
  e.preventDefault();
  hide();
});
dialog.addEventListener('click', (e) => {
  const r = dialog.getBoundingClientRect();
  if (
    e.target === dialog &&
    (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
  )
    hide();
});
dialog.addEventListener('input', (e) => {
  const el = e.target;
  if (el.id === 'silent') setMute(el.checked);
  if (el.type === 'range') {
    settings({ [el.id]: Number(el.value) });
    el.nextElementSibling.textContent = el.value + '%';
  }
});
dialog.addEventListener('change', (e) => {
  if (e.target.type === 'range') {
    feature('settings');
    sound('ui');
  }
});
document.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn || !foreground() || btn.disabled) return;
  idle = 0;
  if (btn.dataset.view) {
    if (f.raid && !['pause', 'help'].includes(btn.dataset.view)) {
      if (btn.id === 'contract' || btn.id === 'cargo') {
        f.steer(station);
        sound('lock');
        toast('Station route · Dodge or boost to safety');
      } else toast('Trade link jammed · Fight or flee');
      return;
    }
    if (btn.id === 'campaign' && nextLaunch !== null) {
      void action('launch-' + nextLaunch);
      return;
    }
    if (btn.dataset.view === 'campaign' && btn.id === 'campaign')
      selected = Math.min(missions - 1, unlockedMission(f.s.front));
    if (f.s.front.job && !['pause', 'orders', 'evac', 'help'].includes(btn.dataset.view)) return;
    sound('ui');
    show(btn.dataset.view);
    return;
  }
  if (btn.dataset.do) {
    void action(btn.dataset.do);
    return;
  }
  if (battle && ['pulse', 'dash', 'guide'].includes(btn.id)) {
    if (btn.id === 'pulse') battle.repel();
    if (btn.id === 'dash') battle.evade();
    if (btn.id === 'guide') battle.guide();
    space.focus({ preventScroll: true });
    return;
  }
  switch (btn.id) {
    case 'close':
      hide();
      break;
    case 'mute':
      setMute(!mix.muted);
      break;
    case 'market':
      if (load(f.s)) trade();
      else show('market');
      break;
    case 'boost':
      f.run(0, 0);
      space.focus({ preventScroll: true });
      break;
    case 'engage':
      f.fight();
      space.focus({ preventScroll: true });
      break;
    case 'scan':
      f.scan();
      break;
    case 'mine':
      mine();
      break;
    case 'signal':
      f.steer(f.signal);
      break;
  }
});
space.addEventListener('pointermove', (e) => {
  if (battle || !flying() || e.pointerType === 'touch') return;
  scene.hover = scene.pick(f, e.clientX, e.clientY);
  space.style.cursor = scene.hover ? 'pointer' : 'crosshair';
});
space.addEventListener('pointerleave', () => (scene.hover = null));
space.addEventListener('pointerdown', (e) => {
  if (!flying() || !e.isPrimary || e.button !== 0) return;
  idle = 0;
  space.focus({ preventScroll: true });
  if (crossing) return;
  if (battle) {
    const enemy = battle.foes.find((o) => {
      const point = scene.project(battle, o);
      return (
        Math.hypot(e.clientX - point.x, e.clientY - point.y) < Math.max(22, o.radius * scene.zoom * 1.65)
      );
    });
    if (enemy) battle.select(enemy);
    else battle.steer(scene.point(battle, e.clientX, e.clientY));
    return;
  }
  const foe = f.raiders.find((o) => {
    const p = scene.project(f, o);
    return Math.hypot(e.clientX - p.x, e.clientY - p.y) < Math.max(25, 56 * scene.zoom);
  });
  if (foe) {
    f.fight(foe);
    return;
  }
  const port = scene.project(f, station);
  if (Math.hypot(e.clientX - port.x, e.clientY - port.y) < 115 * scene.zoom) {
    if (docked(f) && !f.raid) {
      if (load(f.s)) trade();
      else show('market');
    } else f.steer(station);
    return;
  }
  const r = scene.pick(f, e.clientX, e.clientY);
  if (r) mine(r);
  else f.steer(scene.point(f, e.clientX, e.clientY));
});
window.addEventListener('pointerdown', unlock, true);
window.addEventListener('keydown', (e) => {
  unlock();
  if (!flying() || e.altKey || e.metaKey || e.ctrlKey || e.target.closest('[data-arcade-menu]')) return;
  if (e.code === 'Space' && e.target.matches('button:focus-visible') && e.target.id !== 'mine') return;
  if (crossing && !['Escape', 'KeyP', 'KeyH'].includes(e.code)) {
    const choice = { Space: crossing.time ? 'patch' : 'retry', KeyR: 'risk' }[e.code];
    if (choice && !e.repeat) {
      e.preventDefault();
      void action(choice);
    }
    return;
  }
  if (
    f.raid &&
    ['KeyF', 'ShiftLeft', 'ShiftRight', 'KeyC', 'KeyU', 'KeyM', 'KeyG', 'KeyQ', 'KeyR'].includes(e.code)
  ) {
    e.preventDefault();
    if (e.repeat) return;
    idle = 0;
    if (e.code === 'KeyF') f.fight();
    else if (e.code.startsWith('Shift'))
      f.run(
        held('KeyD', 'ArrowRight') - held('KeyA', 'ArrowLeft'),
        held('KeyS', 'ArrowDown') - held('KeyW', 'ArrowUp'),
      );
    else if (e.code === 'KeyM') f.steer(station);
    else toast('Trade link jammed · Fight or flee');
    return;
  }
  if (!battle && e.code === 'KeyR' && !e.repeat) {
    trade();
    return;
  }
  if (!battle && e.code === 'KeyC' && nextLaunch !== null && !e.repeat) {
    void action('launch-' + nextLaunch);
    return;
  }
  if (battle && ['Space', 'KeyE', 'ShiftLeft', 'ShiftRight'].includes(e.code)) {
    e.preventDefault();
    if (!e.repeat) {
      idle = 0;
      if (e.code === 'Space') battle.repel();
      else if (e.code === 'KeyE') battle.guide();
      else
        battle.evade(
          held('KeyD', 'ArrowRight') - held('KeyA', 'ArrowLeft'),
          held('KeyS', 'ArrowDown') - held('KeyW', 'ArrowUp'),
        );
    }
    return;
  }
  if (battle && ['KeyC', 'KeyG', 'KeyU', 'KeyM', 'KeyQ'].includes(e.code)) return;
  const name = {
    KeyC: 'campaign',
    KeyG: 'galaxy',
    KeyU: 'shipyard',
    KeyM: 'market',
    Escape: 'pause',
    KeyP: 'pause',
    KeyH: 'help',
  }[e.code];
  if (name) {
    e.preventDefault();
    if (!e.repeat) {
      if (name === 'campaign') selected = Math.min(missions - 1, unlockedMission(f.s.front));
      show(name);
    }
    return;
  }
  if (
    ![
      'KeyW',
      'KeyS',
      'KeyA',
      'KeyD',
      'ArrowUp',
      'ArrowLeft',
      'ArrowRight',
      'ArrowDown',
      'Space',
      'KeyQ',
    ].includes(e.code)
  )
    return;
  e.preventDefault();
  if (e.repeat) return;
  keys.add(e.code);
  idle = 0;
  if (e.code === 'Space') mine();
  if (e.code === 'KeyQ') f.scan();
});
window.addEventListener('keyup', (e) => keys.delete(e.code));
function attention() {
  if (!foreground()) pauseInputs();
  audio();
}
window.addEventListener('blur', attention);
window.addEventListener('focus', attention);
document.addEventListener('visibilitychange', attention);
window.addEventListener('pagehide', pauseInputs);
window.addEventListener('resize', () => {
  scene.resize();
  dirty = true;
});
const held = (a, b) => Number(keys.has(a) || keys.has(b));
let last = performance.now(),
  lastHud = 0,
  lastSave = 0;
function frame(now) {
  const dt = Math.min(0.075, (now - last) / 1000);
  last = now;
  if (
    privacy &&
    document.querySelector('[data-arcade-analytics]')?.shadowRoot?.querySelector('section')?.hidden
  ) {
    privacy = false;
    show('pause');
  }
  if (flying()) {
    if (crossing) {
      if (crossing.time > 0) {
        crossing.time = Math.max(0, crossing.time - dt);
        if (!crossing.time) void action('patch');
      }
      hud();
      if (battle) scene.battle(battle, dt);
      requestAnimationFrame(frame);
      return;
    }
    idle = keys.size || f.waypoint || f.working || f.raid || battle ? 0 : idle + dt;
    (battle || f).step(
      dt,
      held('KeyD', 'ArrowRight') - held('KeyA', 'ArrowLeft'),
      held('KeyS', 'ArrowDown') - held('KeyW', 'ArrowUp'),
    );
    if (battle?.over) finishStage();
    if (notice > 0) {
      notice -= dt;
      if (notice <= 0) $('toast').hidden = true;
    }
    if (now - lastHud > 45) {
      hud();
      audio();
      lastHud = now;
    }
    if (active() && now - lastSave > 6000) {
      persist(f);
      lastSave = now;
    }
    if (battle) scene.battle(battle, dt);
    else scene.draw(f, dt);
    dirty = false;
  } else if (dirty) {
    if (battle) scene.battle(battle, 0);
    else scene.draw(f, 0);
    dirty = false;
  }
  requestAnimationFrame(frame);
}
export function inspect() {
  return {
    state: structuredClone(f.s),
    view,
    active: active(),
    crossing: crossing?.time,
    rivals: f.rivals.map((o) => ({ ...scene.project(f, o), claim: o.target?.id, cut: o.cut })),
    raid: f.raid && {
      hp: f.integrity,
      firing: f.firing,
      boost: f.boost,
      escape: f.escape,
      foes: f.raiders.map((o) => ({ ...scene.project(f, o), hp: o.hp })),
      shots: f.shots.length,
    },
    combat: battle && {
      type: battle.type,
      hp: battle.hull,
      shield: battle.shield,
      elapsed: battle.time,
      foes: battle.foes.length,
      progress: battle.progress,
      pulse: battle.pulse,
      dash: battle.dash,
    },
    saveState: saves?.state?.kind,
    working: f.working,
    work: f.work,
    hot: f.hot,
    target: f.target && scene.project(f, f.target),
    signal: f.discovered,
    rocks: f.rocks.filter((r) => !r.clock).map((r) => ({ ...scene.project(f, r), kind: r.kind, id: r.id })),
  };
}
try {
  await Promise.all([
    loadArt(),
    connect({ get: () => f, restore, overlay, active, feature }),
    document.fonts.ready,
  ]);
  loaded = true;
  $('game').classList.remove('loading');
  refresh();
  audio();
  resumeJob();
  analytics.loaded();
  requestAnimationFrame(frame);
} catch (e) {
  $('loading').textContent = 'Flight instruments unavailable. Reload to try again.';
  console.error(e);
}
