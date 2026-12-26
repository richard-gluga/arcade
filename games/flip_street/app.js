import * as C from './city.js';
import * as D from './company.js';
import * as H from './hands.js';
import * as L from './landmarks.js';
import * as S from './studio.js';
import { task } from './diy.js';
import * as E from './economy.js';
import {
  ic,
  art,
  btn,
  chip,
  row,
  project,
  hud,
  dock,
  pins,
  crew,
  career,
  neighborhoods,
  listings,
  slide,
} from './ui.js';
import * as V from './views.js';
import { scoreScene, mix, unlock, update, cue, saveMix } from './audio.js';
import { createGameAnalytics } from './arcade-sdk.js';
const { listing, money } = E;
const $ = (id) => document.getElementById(id),
  modal = $('modal');
const fallback = 'flip-street:guest-recovery:v1';
let s = E.emptyState(),
  loading = true,
  resetting = false,
  external = false,
  privacy = false,
  activeMap = false;
let workshop = false,
  tab = 0,
  before = false,
  panel = '',
  status = 'Loading…',
  returnFocus;
let scores,
  rankings,
  timer,
  toastTimer,
  lot = 0,
  job = 0,
  q = 1,
  color = 0,
  ad = 0,
  pitch = 0,
  workGame = null;
export let saves;
export const inspect = () => ({ state: structuredClone(s), status, panel, loading });
const ready = () => !loading && !external && !privacy && !resetting;
const live = () => ready() && true && !document.hidden;
const playing = () =>
  live() &&
  ([
    'view',
    'offer',
    'bidding',
    'job',
    'diy',
    'sale',
    'sell',
    'ledger',
    'brief',
    'tour',
    'finance',
    'financeOptions',
    'haggle',
    'deal',
    'portfolio',
    'buyout',
    'leaseInfo',
    'decision',
    'decor',
    'parcel',
    'furnish',
    'preview',
    'sample',
    'hands',
    'walk',
    'wash',
    'design',
    'walls',
    'styleHome',
    'annex',
    'story',
    'sites',
    'office',
    'delegate',
    'tenant',
    'city',
    'deed',
    'landmarks',
    'puzzle',
    'vault',
    'visit',
  ].includes(panel) ||
    (!panel && (workshop || activeMap)));
const mode = () => V.mode(listing(s, s.project?.lot ?? s.bid?.lot ?? lot));
const analytics = createGameAnalytics({ gameId: 'flip-street', mode, isPlaying: playing });
const track = (action) => analytics.track('flip_action', { action });
const feature = (feature) => analytics.track('feature_used', { feature });
const checkpoint = () => {
  if (!loading && !resetting) void scores?.checkpoint({ immediate: true });
};
function audio() {
  scoreScene(s.district, workshop);
  update(live(), !!panel && !playing(), ['sale', 'bidding'].includes(panel));
}
function note(text) {
  clearTimeout(toastTimer);
  $('toast').textContent = text;
  toastTimer = setTimeout(() => ($('toast').textContent = ''), 3000);
}
function statusChange(state) {
  status =
    {
      local: 'Saved on device',
      queued: 'Save queued',
      synced: 'Cloud synced',
      sending: 'Saving…',
      conflict: 'Save conflict · Open Account',
      choice: 'Choose save in Account',
      unsupported: 'Update required',
      unverified: 'Verify email to sync',
      loading: 'Loading…',
      'session-only': 'Session only',
      'storage-error': 'Storage unavailable',
      offline: saves?.uid ? 'Offline · sync pending' : 'Offline guest',
      error: 'Sync unavailable',
    }[state.kind] || 'Sync pending';
  if ($('sync')) $('sync').textContent = status;
  if (['choice', 'conflict', 'unsupported', 'storage-error', 'error'].includes(state.kind)) note(status);
}
function save(action) {
  if (!ready() || !E.validState(s)) return;
  if (action) track(action);
  if (saves) void saves.stage(s).catch(() => statusChange({ kind: 'storage-error' }));
  else
    try {
      localStorage.setItem(fallback, JSON.stringify(s));
    } catch {
      statusChange({ kind: 'storage-error' });
    }
}
let diorama,
  flat = false;
function mountModel() {
  const root = document.querySelector('.model');
  if (!root || flat) return;
  (diorama ??= import('./diorama.js'))
    .then((m) =>
      m.display(root, s, tab, before, (id) => {
        if (!ready() || modal.open || !workshop) return;
        unlock();
        cue('tap');
        if (id >= 60) {
          openDesign(id - 60);
          return;
        }
        if (id >= 20) act('parcel', id - 20);
        else if (s.project.jobs[id] && E.rooms.includes(id)) act('furnish', E.rooms.indexOf(id));
        else act('briefJob', id);
      }),
    )
    .catch((e) => {
      flat = true;
      root.classList.remove('rendered');
      console.warn('Illustrated view', e.message);
    });
}
function draw() {
  $('hud').innerHTML = hud(s, mix.muted);
  $('game').classList.toggle('working', workshop);
  $('map').hidden = workshop;
  $('dock').hidden = workshop;
  $('workshop').hidden = !workshop;
  if (workshop) {
    const scroll = document.querySelector('.workList')?.scrollTop || 0;
    $('workshop').innerHTML = project(s, tab, before);
    mountModel();
    document.querySelector('.workList').scrollTop = scroll;
  } else {
    $('workshop').innerHTML = '';
    $('world').style.backgroundImage = 'url(art/map' + s.district + '.webp)';
    $('pins').innerHTML = pins(s);
    $('world').dataset.season = s.district;
    $('dock').innerHTML = dock(s);
  }
  audio();
}
function dispose() {
  stopStride();
  if (['walk', 'visit'].includes(panel) && workshop) mountModel();
  clearTimeout(timer);
  panel = '';
  workGame = null;
  if (modal.open) modal.close();
  audio();
}
function leave() {
  if (panel === 'sample') return act('review');
  if (panel === 'bidding') {
    act('bid', 0);
    return;
  }
  if (panel === 'sale') return;
  dispose();
  if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
  else
    (document.querySelector('.working .sceneTop button') || document.querySelector('nav button'))?.focus({
      preventScroll: true,
    });
}
function show(id, title, content, foot = '') {
  if (['walk', 'visit'].includes(panel) && panel !== id && workshop) mountModel();
  const same = panel === id,
    scroll = same ? modal.querySelector('article')?.scrollTop : 0;
  if (!modal.open) returnFocus = document.activeElement;
  panel = id;
  const focus = same ? document.activeElement.dataset : null;
  modal.className = id;
  const close =
    id === 'sale'
      ? ''
      : btn('close', ic('close'), 'exit', '', false, id === 'bidding' ? 'Leave auction' : 'Close');
  modal.innerHTML = `<div class="panelHead"><h2 id="title">${title}</h2>${close}</div><article>${content}</article>${foot ? `<div class="panelFoot">${foot}</div>` : ''}`;
  if (!modal.open) modal.showModal();
  const target = focus?.do && modal.querySelector('[data-do="' + focus.do + '"][data-i="' + focus.i + '"]');
  (target || modal.querySelector('.exit') || modal.querySelector('button'))?.focus({ preventScroll: true });
  modal.querySelector('article').scrollTop = scroll || 0;
  audio();
}
function openHome() {
  workshop = true;
  tab = 0;
  before = false;
  dispose();
  draw();
  if (s.project.sale) runSale();
}
function purchased() {
  room = 2;
  from = -1;
  analytics.start(mode());
  save();
  checkpoint();
  openHome();
  cue('buy');
  note('Keys received · ' + listing(s).address);
}
function runSale() {
  clearTimeout(timer);
  const sale = s.project.sale,
    bids = E.saleBids(s);
  show('sale', ...V.sale(s));
  if (sale.step < bids.length) {
    timer = setTimeout(function tick() {
      if (s.project?.sale !== sale || panel !== 'sale') return;
      if (!live()) {
        timer = setTimeout(tick, 200);
        return;
      }
      sale.step++;
      cue('bid');
      if (sale.step === bids.length) save();
      runSale();
    }, 850);
  }
}
function workView() {
  show('job', ...V.work(s, job, q, color));
}
function install(diy) {
  if (!E.install(s, job, q, color, diy)) return;
  before = false;
  save(
    job >= 12 && job < 15
      ? 'extend'
      : job === 3 || job === 4
        ? 'decorate'
        : job >= 6 && job < 11
          ? 'renovate'
          : 'repair',
  );
  checkpoint();
  dispose();
  draw();
  cue('work');
  $('workshop').classList.add('built');
  setTimeout(() => $('workshop').classList.remove('built'), 650);
  if (E.pending(s.project) >= 0) {
    document.querySelector('.workList').scrollTop = 0;
    note('Crew update · New decision available');
  } else note(E.jobs[job][q + 3] + ' · Work complete');
}
function budget() {
  const poor = s.cash < 65000;
  show(
    'money',
    'Budget',
    s.project
      ? V.ledger(s) + btn('finance', 'Loans, rentals & private tours', 'soft full')
      : V.cash(s) +
          '<p>Keep enough money for the purchase, repairs, daily holding costs and marketing. Commission comes out of the sale price.</p>' +
          row('Sales commission', Math.round(E.feeRate(s) * 100) + '%') +
          row('Profitable flips', E.flips(s)),
    poor
      ? btn('side', art(8) + 'Side job · Earn $4,000', 'primary full')
      : btn('close', 'Got it', 'primary full'),
  );
}
function prep() {
  show('sell', ...V.prepare(s, ad, pitch));
}
let slot, kind, tour, guest, example;
function sample(i) {
  const mock = structuredClone(s),
    p = mock.project;
  const isJob = i === -1;
  const target = isJob ? (job < 6 ? 0 : job < 12 ? 1 : 2) : kind === 'yard' ? 3 : 1;
  if (isJob) {
    p.jobs[job] = q;
    if (job === 3) p.paint = color;
    if (job === 4) p.door = color;
  } else p.studio[kind][slot] = i + 1;
  const item = isJob ? E.jobs[job][q + 3] : kind === 'yard' ? E.yards[i][0] : E.furniture[i];
  const palette =
    isJob && (job === 3 || job === 4)
      ? '<div class="swatches">' +
        E.colors
          .map((c, k) =>
            btn(
              'tryColor',
              '<i style="background:' + c + '">' + (color === k ? ic('check') : '') + '</i>',
              'swatch',
              k,
              false,
              E.paints[k],
            ),
          )
          .join('') +
        '</div>'
      : '';
  const variants = isJob
    ? '<div class="tabs">' +
      [1, 2, 3].map((k) => btn('tryGrade', E.jobs[job][k + 3], q === k ? 'on' : '', k)).join('') +
      '</div>'
    : '';
  const amount = isJob ? E.quote(s, job, q).cost : E.packageDeal(E.listing(s), kind, i).price;
  example = i;
  show(
    'sample',
    'Preview · ' + item,
    '<div class="stage"></div>' + palette + variants,
    btn('review', 'Review quote · ' + money(amount), 'primary full'),
  );
  const stage = modal.querySelector('.stage');
  diorama.then((m) => m.display(stage, mock, target, false, () => {}));
}
function finished(action, message, sound = 'work') {
  before = false;
  save(action);
  checkpoint();
  dispose();
  draw();
  cue(sound);
  note(message);
}
let cityDistrict = 0,
  record = 0,
  memoryTab = 0,
  prior = false,
  crewQ = 1,
  estate = 0,
  challenge = null,
  premium = false;
let selected = 0,
  rotation = 0,
  from = -1,
  room = 2;
function openDesign(cell) {
  if (cell !== undefined) {
    const item = s.city.live.items.find((n) => n % 48 === cell);
    if (item === undefined) return;
    const data = C.decode(item);
    selected = data.type;
    rotation = data.rotation;
    from = cell;
    room = C.encodeRoom(cell);
  }
  show('design', ...H.design(s, selected, rotation, from, room));
}
function walkingInfo(k) {
  if (panel !== 'walk') return;
  room = k;
  $('roomName').textContent = H.roomNames[k];
  const illustration = modal.querySelector('.noWalk');
  const level = k === 4 ? 3 : s.project.jobs[[6, 7, 9, 10][k]];
  illustration.style.backgroundPosition = ((k === 4 ? 2 : k) * 100) / 3 + '% ' + (level * 100) / 3 + '%';
  $('searchText').innerHTML = H.searchInfo(s, k);
  modal.querySelectorAll('.roomTabs button').forEach((b, j) => b.classList.toggle('on', k === j));
}
function walk(k) {
  show('walk', ...H.walk(s));
  walkingInfo(k);
  if (flat) return;
  const stage = modal.querySelector('.walkStage');
  (diorama ??= import('./diorama.js'))
    .then((m) => {
      if (!stage.isConnected) return;
      m.walkTo(k);
      m.display(stage, s, 4, false, (id) => {
        if (id >= 100) walkingInfo(id - 100);
        else if (id >= 60 && panel === 'walk' && ready()) openDesign(id - 60);
      });
    })
    .catch(() => {
      stage.classList.remove('rendered');
    });
}
function visit() {
  const a = s.city.archive[record];
  if (!a) return;
  show('visit', ...D.visit(s, record, memoryTab, prior));
  const stage = modal.querySelector('.memory');
  if (!flat)
    (diorama ??= import('./diorama.js'))
      .then((m) => m.display(stage, C.recall(s, a), memoryTab, prior, () => {}))
      .catch(() => stage.classList.remove('rendered'));
}
function moveWalk(i, scale = 1) {
  if (panel !== 'walk' || !live() || flat) return;
  const d = [
    [0, 1, 0],
    [0, -1, 0],
    [-1, 0, 0],
    [1, 0, 0],
    [0, 0, 1],
    [0, 0, -1],
  ][i];
  diorama?.then((m) => m.stepWalk(d[0] * 0.18 * scale, d[1] * 0.18 * scale, d[2] * 0.12 * scale));
}
function saved(action, fx = 'coin') {
  save(action);
  checkpoint();
  draw();
  cue(fx);
}
function openPuzzle() {
  const p = s.city.projects[estate];
  if (p.stage < 1 || p.stage >= 25 || s.cash < L.terms(s, estate, premium).cost) return;
  challenge = L.puzzle(estate, p.stage);
  show('puzzle', ...L.board(challenge));
}
function act(a, i) {
  if (!ready()) return;
  activeMap = true;
  const h = listing(s, lot);
  switch (a) {
    case 'office':
      return show(a, ...D.office(s));
    case 'sites':
      return show(a, ...D.sites(s));
    case 'staff':
      return show(a, ...D.staff(s));
    case 'contacts':
      return show(a, ...D.contacts(s));
    case 'recruit':
      if (C.staffUp(s, i)) {
        saved('staff', 'star');
        return act('staff');
      }
      break;
    case 'park':
    case 'assign':
      checkpoint();
      if (C.park(s, a === 'park' ? -1 : i, crewQ)) {
        analytics.end('quit');
        dispose();
        workshop = false;
        saved(a === 'park' ? 'switch' : 'delegate');
        centerMap();
        return act('sites');
      }
      break;
    case 'delegate':
      crewQ = 1;
      return show(a, ...D.delegate(s, crewQ));
    case 'crewGrade':
      crewQ = i;
      return show('delegate', ...D.delegate(s, crewQ));
    case 'resumeSite': {
      const switching = !!s.project;
      checkpoint();
      if (C.resume(s, i)) {
        if (switching) analytics.end('quit');
        lot = s.project.lot;
        from = -1;
        room = 2;
        analytics.start(mode());
        save('switch');
        openHome();
        cue('buy');
      }
      break;
    }
    case 'city':
      cityDistrict = i;
      return show('city', ...D.cityMap(s, i));
    case 'civic':
      if (C.buildCivic(s, cityDistrict, i)) {
        saved('council', 'star');
        return act('city', cityDistrict);
      }
      break;
    case 'visit':
      record = i;
      memoryTab = 0;
      prior = false;
      return visit();
    case 'visitBefore':
      prior = !prior;
      return visit();
    case 'visitTab':
      memoryTab = i;
      return visit();
    case 'tenant':
      slot = i;
      return show(a, ...D.tenant(s, i));
    case 'rate':
      if (C.changeRent(s, slot, i)) {
        saved('tenant');
        return act('tenant', slot);
      }
      break;
    case 'fixLease':
      if (C.fixLease(s, slot, i)) {
        saved('tenant');
        return act('tenant', slot);
      }
      break;
    case 'hands':
      return show(a, ...H.hands(s));
    case 'styleHome':
    case 'annex':
      return show(a, ...H.architecture(s, a === 'annex' ? 'annex' : 'style'));
    case 'joinLots':
    case 'restyle':
      if (C.commission(s, a === 'joinLots' ? 'annex' : 'style', i)) {
        tab = 0;
        finished(
          a === 'joinLots' ? 'combine' : 'restore',
          a === 'joinLots' ? 'Adjacent lot acquired' : 'Facade complete',
        );
      }
      break;
    case 'story':
      return show(a, ...D.story(s));
    case 'commitStory':
      if (C.choose(s, i)) {
        saved('story');
        return act('story');
      }
      break;
    case 'finds':
      return show(a, ...D.finds(s));
    case 'walk':
      return walk(room);
    case 'jumpRoom':
      if (flat || !modal.querySelector('.walkStage.rendered')) walkingInfo(i);
      else diorama.then((m) => m.walkTo(i));
      break;
    case 'stride':
      return moveWalk(i);
    case 'search':
      if (H.clueRooms[i] === room && C.clue(s, i)) {
        save('discover');
        cue('coin');
        walkingInfo(room);
      }
      break;
    case 'vault':
      return show(a, ...H.vault(s));
    case 'discover':
      if (C.reveal(s, i)) {
        saved('discover', 'star');
        walk(4);
      }
      break;
    case 'design':
      from = -1;
      rotation = 0;
      if (room === 4) room = 3;
      return openDesign();
    case 'editRoom':
      room = i;
      return openDesign();
    case 'piece':
      selected = i;
      rotation = 0;
      from = -1;
      openDesign();
      modal.querySelector('article').scrollTop = 0;
      return;
    case 'cell': {
      const item = s.city.live.items.find((n) => n % 48 === i);
      if (item !== undefined) return openDesign(i);
      if (C.place(s, selected, i, rotation, from)) {
        saved('furnish', 'furnishing');
        from = -1;
        return openDesign();
      }
      break;
    }
    case 'spin':
      rotation = (rotation + 1) % 4;
      if (from >= 0 && C.place(s, selected, from, rotation, from)) saved('furnish', 'tap');
      return openDesign();
    case 'discard':
      if (C.remove(s, from)) {
        saved('furnish', 'tap');
        from = -1;
        return openDesign();
      }
      break;
    case 'showInside':
      dispose();
      return act('tab', 1);
    case 'walls':
      return show(a, ...H.walls(s));
    case 'partition':
      if (C.remodel(s, i)) {
        tab = 1;
        before = false;
        saved('plan', 'hammer');
        return act('walls');
      }
      break;
    case 'wash':
      show(a, ...H.wash(s, i));
      return H.scrub(modal, live, i);
    case 'washFinish':
      if (C.commission(s, 'clean', i)) {
        tab = i === 1 ? 0 : 1;
        finished('wash', 'Clean and sparkling', 'star');
      }
      break;
    case 'landmarks':
      return show(a, ...L.hall(s));
    case 'deed':
      estate = i;
      return show(a, ...L.deed(s, i));
    case 'acquireDeed':
      if (L.acquire(s, i)) {
        saved('landmark', 'buy');
        return act('deed', i);
      }
      break;
    case 'orderGo':
      premium = !!i;
      return openPuzzle();
    case 'resetPuzzle':
      return openPuzzle();
    case 'puzzleBack':
      return act('deed', estate);
    case 'hint':
      return show('puzzle', ...L.board(challenge, true));
    case 'playSquare': {
      if (!challenge || panel !== 'puzzle' || challenge.complete) return;
      challenge.move(i);
      if (!challenge.complete) return show('puzzle', ...L.board(challenge));
      const score = challenge.quality();
      if (!L.complete(s, estate, challenge.stage, premium, score)) return act('deed', estate);
      saved('commission', 'star');
      const progress = s.city.projects[estate],
        n = progress.stage - 1,
        d = L.deeds[estate];
      if (n === 24) return act('film', estate);
      const wing = Math.floor((n - 1) / 4);
      return show(
        'workDone',
        n % 4 ? 'Order complete' : 'Wing complete',
        '<div class="auctionSign">' +
          L.icon(estate) +
          '<h3>' +
          d[6][wing] +
          '</h3></div>' +
          row('Quality', score + ' / 100') +
          row('Completed', n + ' / 24') +
          (n % 4
            ? ''
            : '<div class="note good">★ One star earned</div><p>' +
              (d[8]?.[wing] || 'The next construction phase is open.') +
              '</p>'),
        btn('deed', 'Continue', 'primary full', estate),
      );
    }
    case 'film':
      if (s.city.projects[i]?.stage === 25) {
        cue('sold');
        return show(a, ...L.film(s, i));
      }
      break;

    case 'close':
      return leave();
    case 'map':
      dispose();
      workshop = false;
      draw();
      break;
    case 'project':
      if (s.project) return openHome();
      if (s.city.sites.length) return act('sites');
      return show(
        'empty',
        'My Home',
        `<div class="auctionSign">${art(2)}<h3>Find your first fixer-upper</h3></div><p>Buy a listing or win an auction to start your renovation. Use the company office to manage multiple projects.</p>`,
        btn('list', 'Explore listings', 'primary full'),
      );
    case 'districts':
      return show('districts', 'Neighborhoods', neighborhoods(s));
    case 'move':
      if (E.travel(s, i)) {
        dispose();
        draw();
        save();
        centerMap();
        cue('coin');
      }
      break;
    case 'refresh':
      return show(
        'refresh',
        'New listings',
        '<p>Skip ahead seven days to replace all listings. Any inspection fees already paid will be lost.</p>',
        btn('next', 'Skip one week', 'primary full'),
      );
    case 'next':
      if (E.nextWeek(s)) {
        dispose();
        draw();
        save();
        note('New listings in ' + E.districts[s.district]);
      }
      break;
    case 'list':
    case 'auctions':
      return show(a, a === 'list' ? 'Listings' : 'Auctions', listings(s, a === 'auctions'));
    case 'view':
      lot = i;
      return show('view', ...V.view(s, listing(s, i)));
    case 'inspect':
      if (E.inspect(s, h)) {
        save('inspect');
        draw();
        cue('coin');
        return act('view', lot);
      }
      break;

    case 'haggle':
      return show(a, ...S.negotiation(s, h));
    case 'negotiate': {
      const result = E.negotiate(s, h, i);
      if (result) {
        save('negotiate');
        draw();
        cue(result.answer ? 'coin' : 'loss');
        return show('deal', ...S.result(s, h, result, i));
      }
      break;
    }
    case 'decision':
      if (E.pending(s.project) >= 0) return show(a, ...S.decisions(s));
      break;
    case 'decide':
      if (E.decide(s, i)) finished('decision', i === 1 ? 'Crew notified' : 'Opportunity passed');
      break;
    case 'decor':
      return show(a, ...S.studio(s));
    case 'parcel':
    case 'furnish':
      slot = i;
      kind = a === 'parcel' ? 'yard' : 'decor';
      return show(a, ...S.chooser(s, kind, slot));
    case 'preview':
      return show(a, ...S.preview(s, kind, slot, i));
    case 'sample':
      return sample(i);
    case 'tryColor':
      color = i;
      return sample(-1);
    case 'tryGrade':
      q = i;
      return sample(-1);
    case 'review':
      mountModel();
      return example === -1 ? workView() : act('preview', example);
    case 'order':
      if (E.buyPackage(s, kind, slot, i)) {
        tab = kind === 'yard' ? 3 : 1;
        finished(
          kind === 'yard' ? 'yard' : 'style',
          kind === 'yard' ? E.yards[i][0] + ' installed' : E.furniture[i] + ' collection installed',
          kind === 'yard' ? 'garden' : 'furnishing',
        );
      }
      break;
    case 'finance':
      return show(a, ...S.management(s));
    case 'financeOptions':
      return show(a, ...S.finance(s));
    case 'borrow':
      if (E.borrow(s, i))
        finished('finance', 'Loan funded · ' + money(E.credit(listing(s), i).amount), 'coin');
      break;
    case 'portfolio':
      return show(a, ...S.portfolio(s));
    case 'leaseInfo':
      return show(a, ...S.rental(s));
    case 'lease':
      checkpoint();
      if (E.lease(s)) {
        analytics.end('completed');
        workshop = false;
        activeMap = false;
        finished('lease', 'Lease signed', 'star');
        return act('portfolio');
      }
      break;
    case 'buyout':
      return show(a, ...S.buyout(s, i));
    case 'liquidate':
      if (E.liquidate(s, i)) {
        finished('liquidate', 'Investor payment received', 'coin');
        return act('portfolio');
      }
      break;
    case 'tour':
      tour = [0, 0, 0];
      guest = 0;
      return show('tour', ...S.tour(s, tour, guest));
    case 'visitor':
      guest = i;
      return show('tour', ...S.tour(s, tour, guest));
    case 'stop':
      tour[guest] = tour[guest] === i ? 0 : i;
      if (tour[guest] && tour.includes(0)) guest = tour.indexOf(0);
      return show('tour', ...S.tour(s, tour, guest));
    case 'host':
      if (E.host(s, tour)) {
        save('tour');
        draw();
        cue(E.tourResult(s).bonus ? 'star' : 'tap');
        return show('feedback', ...S.tour(s, tour, guest));
      }
      break;
    case 'counter':
      if (E.counter(s)) {
        save('counter');
        cue(s.project.studio.push === 2 ? 'star' : 'loss');
        return runSale();
      }
      break;

    case 'offer':
      return show(
        'offer',
        'Confirm purchase',
        `<div class="cover">${slide(h)}</div>` +
          row(h.address, money(h.price)) +
          row('Budget after purchase', money(s.cash - h.price)) +
          '<p>Buying commits you to this property until you sell at auction.</p>',
        V.pair(btn('view', 'Back', 'soft', lot), btn('buy', 'Buy home', 'primary')),
      );
    case 'buy':
      if (E.acquire(s, h)) purchased();
      break;
    case 'enter':
      if (E.enter(s, h)) {
        save();
        show('bidding', ...V.bidding(s));
      }
      break;
    case 'bid': {
      const result = E.bid(s, i);
      if (result === 'won') {
        track('bid');
        return purchased();
      }
      if (result === 'lost') {
        save();
        dispose();
        draw();
        note('Listing passed · No charge');
        return;
      }
      if (result) {
        save('bid');
        cue('bid');
        show('bidding', ...V.bidding(s));
      }
      break;
    }
    case 'night':
    case 'plus':
    case 'minus':
    case 'resetCam':
    case 'orbit':
      return diorama?.then((m) => m.control(a));
    case 'compare':
      before = !before;
      draw();
      break;
    case 'tab':
      tab = i;
      before = false;
      draw();
      document.querySelector('.workList').scrollTop = 0;
      break;
    case 'ledger':
      return show('ledger', 'Project ledger', V.ledger(s), btn('money', 'Budget & side jobs', 'soft full'));
    case 'brief':
      return show('brief', ...V.briefView(s));
    case 'briefJob':
      tab = i < 6 ? 0 : i < 12 ? 1 : 2;
      before = false;
      draw();
      return act('job', i);
    case 'room':
    case 'job':
      if (s.project.jobs[i]) return note('Already installed · ' + E.jobs[i][s.project.jobs[i] + 3]);
      job = i;
      q = 1;
      color = job === 4 ? s.project.door : s.project.paint;
      return workView();
    case 'quality':
      q = i;
      return workView();
    case 'color':
      color = i;
      return workView();
    case 'hire':
      return install(false);
    case 'diy':
      return playWork();
    case 'side':
      if (s.cash < 65000) playWork(true);
      break;
    case 'nail':
      return strike(i);
    case 'sell':
      pitch = ad = 0;
      return prep();
    case 'ad':
      ad = i;
      return prep();
    case 'pitch':
      pitch = pitch === i ? 0 : i;
      return prep();
    case 'startSale':
      if (E.market(s, ad)) {
        s.project.sale.pitch = pitch;
        save('market');
        if (pitch) track('pitch');
        draw();
        runSale();
      }
      break;
    case 'skip':
      s.project.sale.step = E.saleBids(s).length;
      save();
      cue('hammer');
      return runSale();
    case 'relist':
      if (E.relist(s)) {
        dispose();
        draw();
        save('relist');
        note('Offer declined · 3 days passed');
      }
      break;
    case 'accept': {
      checkpoint();
      const done = E.settle(s);
      if (!done) return;
      analytics.end(done.win ? 'won' : 'lost');
      save();
      checkpoint();
      workshop = false;
      activeMap = false;
      draw();
      cue(done.win ? 'sold' : 'loss');
      show('receipt', ...V.receipt(s, done));
      if (done.win) {
        for (let i = 0; i < 44; i++) {
          const piece = document.createElement('i');
          piece.className = 'spark';
          piece.style.left = ((i * 31) % 100) + '%';
          piece.style.animationDelay = (i % 7) * 0.09 + 's';
          piece.style.background = E.colors[i % 8];
          modal.append(piece);
        }
      }
      break;
    }
    case 'crew':
      return show('crew', 'Your crew', crew(s));
    case 'train':
      if (E.train(s, i)) {
        save('hire');
        draw();
        cue('star');
        act('crew');
      }
      break;
    case 'money':
      return budget();
    case 'career':
    case 'history':
      return show(a, 'Career', career(s, a === 'history'));
    case 'scores':
      if (!rankings) return show('scores', 'Rankings', '<p>Account services unavailable.</p>');
      dispose();
      feature('leaderboard');
      return rankings.open(
        'flip-street',
        document.querySelector('[data-do=career]') || $('hud').querySelector('button'),
      );
    case 'settings':
      checkpoint();
      feature('settings');
      return show('settings', 'Settings', V.settings(status), btn('close', 'Resume', 'primary full'));
    case 'fullscreen':
      (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen())
        .then(() => show('settings', 'Settings', V.settings(status), btn('close', 'Resume', 'primary full')))
        .catch(() => note('Fullscreen unavailable'));
      break;
    case 'help':
      return show('help', 'How to play', V.help(), btn('close', 'Got it', 'primary full'));
    case 'privacy':
      dispose();
      analytics.ready.then((c) => (c ? c.showSettings() : note('Analytics unavailable')));
      break;
    case 'mute':
      mix.muted = !mix.muted;
      saveMix();
      draw();
      if (panel === 'settings')
        show('settings', 'Settings', V.settings(status), btn('close', 'Resume', 'primary full'));
      break;
  }
  audio();
}
// A final paint stroke can remove the dialog before a phone synthesizes its click.
let pressedOnPanel = false;
document.addEventListener(
  'pointerdown',
  (e) => {
    pressedOnPanel = modal.contains(e.target);
  },
  true,
);
document.addEventListener('click', (e) => {
  if (e.detail && pressedOnPanel && !modal.contains(e.target)) return;
  const b = e.target.closest('button[data-do]');
  if (!b || b.disabled || !ready() || (modal.open && !modal.contains(b))) return;
  unlock();
  const a = b.dataset.do;
  if (a !== 'nail') cue('tap');
  act(a, +b.dataset.i);
});
modal.addEventListener('cancel', (e) => {
  e.preventDefault();
  if (ready()) leave();
});
modal.addEventListener('click', (e) => {
  if (e.target === modal && panel !== 'bidding' && ready()) {
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) leave();
  }
});
modal.addEventListener('input', (e) => {
  const k = e.target.dataset.volume;
  if (!k) return;
  mix[k] = +e.target.value;
  e.target.nextElementSibling.textContent = mix[k] + '%';
  saveMix();
});
modal.addEventListener('change', (e) => {
  if (e.target.dataset.volume === 'effects') cue('coin');
});
const roll = (e) => {
  if (!ready() || !workGame?.paint || !(e.buttons & 1)) return;
  const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('.plank');
  if (el) strike(+el.dataset.i);
};
modal.addEventListener('pointerdown', roll);
modal.addEventListener('pointermove', roll);
window.addEventListener('keydown', (e) => {
  if (
    e.repeat ||
    e.defaultPrevented ||
    !ready() ||
    e.ctrlKey ||
    e.altKey ||
    e.metaKey ||
    e.target.getRootNode() !== document
  )
    return;
  unlock();
  if (e.key.toLowerCase() === 'm') act('mute');
  if (e.key === 'Escape' && !panel) {
    e.preventDefault();
    act('settings');
  }
});
const arrows = { w: 0, s: 1, a: 2, d: 3, arrowup: 0, arrowdown: 1, arrowleft: 4, arrowright: 5 };
window.addEventListener('keydown', (e) => {
  if (panel !== 'walk' || e.ctrlKey || e.metaKey || e.altKey) return;
  const dir = arrows[e.key.toLowerCase()];
  if (dir !== undefined) {
    e.preventDefault();
    moveWalk(dir);
  }
});
let walking;
function stopStride() {
  clearInterval(walking);
}
modal.addEventListener('pointerdown', (e) => {
  const b = e.target.closest('[data-do=stride]');
  if (!b || !live()) return;
  stopStride();
  walking = setInterval(() => moveWalk(+b.dataset.i), 48);
});
for (const name of ['pointerup', 'pointercancel', 'blur']) window.addEventListener(name, stopStride, true);
function centerMap() {
  $('map').scrollLeft = ($('world').clientWidth - $('map').clientWidth) / 2;
}
function overlay(open) {
  external = open;
  if (open) checkpoint();
  audio();
}
function restore(value) {
  dispose();
  s = E.validState(value) ? E.migrate(value) : E.emptyState();
  room = 2;
  challenge = null;
  selected = rotation = 0;
  from = -1;
  lot = s.bid?.lot ?? s.project?.lot ?? 0;
  activeMap = false;
  workshop = false;
  tab = 0;
  before = false;
  if (s.project) openHome();
  else {
    draw();
    centerMap();
    if (s.bid) show('bidding', ...V.bidding(s));
  }
}
async function connect() {
  let local;
  try {
    local = JSON.parse(localStorage.getItem(fallback));
  } catch {}
  try {
    const sdk = await import('./arcade-sdk.js');
    saves = sdk.createGameSaves({
      gameId: 'flip-street',
      schemaVersion: 1,
      validate: E.validState,
      merge: E.mergeRecords,
      onApply: restore,
      onStatus: statusChange,
      onIdentity: (event) => {
        loading = event.loading;
        restore(event.snapshot);
      },
    });
    scores = sdk.createGameScores({
      saves,
      isPlaying: playing,
      sample: () => (loading || resetting ? null : E.recordsFromState(s)),
    });
    sdk.mountGameMenu({
      gameId: 'flip-street',
      title: 'Flip Street',
      accountApi: saves.auth,
      saves,
      onOpenChange: overlay,
      hasActiveRun: () => !!(s.project || s.bid),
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
          const uid = saves.uid;
          await saves.serial;
          if (uid !== saves.uid) throw Error('Account changed');
          await saves.reset(E.emptyState());
          if (!uid)
            try {
              localStorage.removeItem(fallback);
            } catch {}
          restore(null);
          feature('progress_reset');
        },
      },
      resetDescription:
        'Clear your project, money, crew and local records. Keep audio settings and account bests.',
      resetScope: () =>
        saves.uid ? 'Flip Street progress in my account' : 'Flip Street guest progress on this device',
      saveHint: 'Construction, bids and transactions save automatically.',
      saveSummary: (v) =>
        v
          ? 'Day ' + v.day + ' · ' + money(v.cash) + ' · ' + E.count(E.flips(v), 'profitable flip')
          : 'New career',
      saveDetails: 'Choose one whole career. Account bests survive resets.',
      formatAllTime: (v) =>
        money(v.profit || 0) + ' best profit · ' + E.count(v.flips || 0, 'profitable flip'),
    });
    rankings = sdk.mountLeaderboards({
      games: [{ id: 'flip-street', title: 'Flip Street', hostingPath: '/flip-street/' }],
      loadSummary: () => saves.auth.leaderboardSummary(),
      loadBoard: (id) => saves.auth.leaderboard(id),
      onOpenChange: overlay,
    });
    await saves.open(E.validState(local) ? local : null);
    if (E.validState(local) && saves.durable && E.validState(saves.guest?.snapshot))
      try {
        localStorage.removeItem(fallback);
      } catch {}
  } catch {
    loading = false;
    saves = scores = null;
    restore(local);
    statusChange({ kind: 'offline' });
  }
}
document.addEventListener('visibilitychange', audio);
window.addEventListener('focus', audio);
window.addEventListener('blur', audio);
analytics.ready.then(() => {
  const consent = document.querySelector('[data-arcade-analytics]')?.shadowRoot?.querySelector('section');
  if (consent) {
    // Settings owns the launcher. The consent dialog and its controls remain shared.
    const syncPrivacy = () => {
      privacy = !consent.hidden;
      consent.getRootNode().host.hidden = !privacy;
      $('game').inert = privacy;
      audio();
    };
    syncPrivacy();
    new MutationObserver(syncPrivacy).observe(consent, { attributes: true, attributeFilter: ['hidden'] });
  }
});
$('weather').innerHTML =
  Array.from(
    { length: 30 },
    (_, i) =>
      '<i style="left:' +
      ((i * 37) % 100) +
      '%;animation-delay:-' +
      ((i * 193) % 155) / 10 +
      's;animation-duration:' +
      (10 + (i % 9)) +
      's"></i>',
  ).join('') + '<div class="flock"><b></b><b></b><b></b></div>';
draw();
centerMap();
connect().then(() => analytics.loaded());
function playWork(side = false) {
  workGame = task(job, color, side, show, () => {
    if (!side) return install(true);
    s.cash += 4000;
    s.day += 5;
    dispose();
    draw();
    save();
    note('Fence repaired · +$4,000');
    cue('coin');
  });
}
function strike(i) {
  const b = modal.querySelector('[data-do="nail"][data-i="' + i + '"]');
  if (b && !b.classList.contains('hit')) workGame?.strike(i, b);
}
