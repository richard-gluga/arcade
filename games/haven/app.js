import { visit } from './visit.js';
import { plantSupport, surfaceName, bedTypes, gardenLayout } from './planting.js';
import { symbol, forecastCard } from './forecast.js';
import { hour } from './climate.js';
import { members } from './residents.js';
import { portrait } from './household.js';
import { workshop } from './studio.js';
import { drawGuide, settle, grade, foundationHeight, portable, stand } from './snapping.js';
import { baseY, isLight } from './design.js';
import { environment, weatherSound } from './sound.js';
import { styles, activityLabel } from './catalogue.js';
import { saves } from './account.js';
import { createSwatch } from './swatch.js';
import { createWorld, moodsNames } from './world.js';
import {
  items,
  categories,
  favourites,
  categoryEvent,
  roof,
  wall,
  planting,
  gardenBase,
  pitched,
  green,
} from './catalogue.js';
import { initial, starter, room } from './plots.js';
import { slots, openSlot, namedHome, drawHome } from './homes.js';
import { sites } from './land.js';
import { originalSlots, validPlot } from './contract.js';
import { Studio, angle, clamp, newPiece, locate } from './editor.js';
import { icon, illustration, mark } from './icons.js';
import { mix, saveMix, unlock, sync, cue } from './sound.js';
import { account } from './account.js';
export { saves } from './account.js';
const $ = (id) => document.getElementById(id),
  canvas = $('view'),
  modal = $('dialog');
const esc = (str) =>
  String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const sep = '<div class="sep"></div>';
const button = (action, name, title, active = false, extra = '') =>
  `<button data-action="${action}" aria-label="${title}" title="${title}" class="${active ? 'active' : ''}" ${extra}>${icon(name)}</button>`;
const thumb = (id) =>
  `<i class="thumb" style="background-image:url(./atlas${Math.floor(id / 256) || ''}.webp);background-position:${((id % 16) * 100) / 15}% ${(Math.floor((id % 256) / 16) * 100) / 15}%"></i>`;
let world;
try {
  world = createWorld(canvas);
} catch (e) {
  $('game').innerHTML =
    '<dialog open><h2>Haven needs WebGL 2</h2><p>Enable hardware acceleration in your browser, then reload to open this 3D garden.</p></dialog>';
  throw e;
}
let stroll,
  extra,
  guide,
  cursor,
  keepLift = false,
  smart = true,
  altFree = false;
try {
  smart = localStorage.getItem('haven:snap') !== 'off';
} catch {}
const assist = () => smart && !altFree;
function clearGhost() {
  guide = cursor = null;
  world.preview(null);
}
function previewAtCursor() {
  if (cursor && draft) position(cursor.x, cursor.y, true);
}
let studio = new Studio(initial());
const plot = () => studio.plot;
let observing = -1;
let walking = false,
  inside = false,
  level = 0,
  cut = 0,
  photo = false,
  external = false,
  grid = false,
  category = 'Garden',
  filter = 'All',
  searching = false,
  query = '',
  closed = false;
let tool = 'select',
  selected = -1,
  draft = null,
  moving = -1,
  paint = 0x72a68b,
  editing = null,
  roomStyle = -1;
let saved = 'Loading…',
  noteTimer,
  hasFocus = document.hasFocus(),
  lastActive = 0;
const pointers = new Map();
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ready = () => platform.ready && !external && !modal.open;
const live = () => !document.hidden && hasFocus && !external && platform.ready;
const audio = () => sync(live(), modal.open);
const platform = account({
  active: () => live() && !modal.open && performance.now() - lastActive < 120000,
  state: () => studio.state,
  restore,
  updateHome,
  status: (message) => {
    saved = message;
    project();
    if ($('home-status')) $('home-status').textContent = saved;
    if (modal.open && $('home-list') && $('home-list').dataset.busy !== busyHomes()) refreshHomes();
    if (saved === 'Review My homes') note('Open My homes to review slot changes');
    else if (['Save conflict', 'Choose save', 'Update needed', 'Storage error'].includes(saved))
      note(saved + ' · Open Account');
  },
  overlay: (open) => {
    external = open;
    if (open) release();
    for (const node of $('game').children) if (node.id !== 'top') node.inert = open;
    audio();
  },
  container: setupAccount(),
});
function setupAccount() {
  $('tools').innerHTML =
    button('photo', 'camera', 'Photo mode and walkthrough') +
    button('settings', 'settings', 'Settings and help') +
    sep +
    '<div id="account"></div>';
  return $('account');
}
export const inspect = () => ({
  state: structuredClone(studio.state),
  selected,
  smart,
  preview: guide,
  tool,
  inside,
  level,
  saved,
  ready: ready(),
  mix: { ...mix },
  triangles: world.stats.triangles,
  workshop: extra?.mode,
  selection: extra?.selection,
  walking,
  firstPerson: world.player(),
  photo,
  touring: world.touring,
  household: world.household,
  observing,
  climate: world.climate,
  illumination: world.illumination,
});
function activity() {
  lastActive = performance.now();
  platform.begin();
}
function restore(snapshot) {
  extra?.reset();
  if (modal.open) modal.close();
  if (photo) togglePhoto();
  studio = new Studio(snapshot);
  inside = false;
  level = 0;
  cut = 0;
  release();
  cancel();
  project();
  world.setPlot(plot());
  environment(plot(), walking);
  mode();
  lighting();
  audio();
}
function note(message) {
  $('notice').textContent = message;
  $('notice').classList.add('show');
  clearTimeout(noteTimer);
  noteTimer = setTimeout(() => $('notice').classList.remove('show'), 2400);
}
function project() {
  $('project').title = 'My homes · Slot ' + (studio.state.active + 1);
  $('project').innerHTML =
    mark +
    '<strong>Haven<span>My homes</span></strong>' +
    sep +
    '<div class="name"><em>' +
    esc(plot().name) +
    '</em><small>' +
    icon('cloud', 15) +
    esc(saved) +
    '</small></div>' +
    icon('down', 15);
}
let skyLabel = '';
function lighting() {
  const w = world.climate;
  if (!w) return;
  const glyph = symbol(w),
    name = w.kind ? w.name : w.period;
  const label = w.clock + ' · ' + name;
  if (label === skyLabel) return;
  skyLabel = label;
  const light = $('light');
  if (light.dataset.sky !== glyph || light.querySelector('small')?.textContent !== name) {
    light.dataset.sky = glyph;
    light.innerHTML =
      icon(glyph, 23) + '<span>' + w.clock + '<small>' + name + '</small></span>' + icon('down', 15);
  } else light.querySelector('span').firstChild.nodeValue = w.clock;
  light.setAttribute('aria-label', 'Light & sky · ' + label);
  light.title = label;
}
function fit() {
  const b = photo ? 0 : $('dock').offsetHeight,
    t = photo
      ? 0
      : $('top').offsetHeight + (innerWidth <= 700 && innerHeight > 550 ? 54 : 0) + (inside ? 32 : 0);
  $('game').style.setProperty('--dock', b + 'px');
  $('air').width = innerWidth;
  $('air').height = innerHeight;
  world.resize(photo ? 0 : b + 16, t);
}
function mode(reset = true) {
  $('modes').innerHTML =
    ['Exterior', 'Interior']
      .map(
        (s, j) =>
          `<button data-action="mode:${j}" aria-label="${s}" aria-pressed="${inside === !!j}" class="${inside === !!j ? 'active' : ''}">${icon(j ? 'sofa' : 'house', 19)}<span>${s}</span></button>`,
      )
      .join('') +
    '<button class="studio-btn" title="Design studio" data-action="studio" aria-label="Design studio">' +
    icon('layers', 19) +
    '<span>Studio</span></button>' +
    '<button title="First person (F)" data-action="explore" aria-label="Walk in first person">' +
    icon('eye', 19) +
    '<span>Walk</span></button>';
  $('floors').hidden = !inside;
  $('floors').innerHTML =
    button('lower', 'minus', 'Floor down', false, level === -1 ? 'disabled' : '') +
    (level < 0 ? 'Basement' : 'Floor ' + (level + 1)) +
    button('higher', 'plus', 'Floor up', false, level === 2 ? 'disabled' : '') +
    sep +
    '<button data-action="cut">' +
    icon('layers', 17) +
    ['Cutaway', 'Full walls', 'Low walls'][cut] +
    '</button>';
  fit();
  world.setView(inside, inside ? level : 0, cut, reset);
}
function tools() {
  const disabled = (n) => (n ? '' : 'disabled');
  $('left').innerHTML =
    '<div class="panel">' +
    button('select', 'select', 'Select and orbit', tool === 'select') +
    button('pan', 'pan', 'Pan view', tool === 'pan') +
    button('paint', 'paint', 'Paint pieces', tool === 'paint') +
    button('erase', 'erase', 'Erase pieces', tool === 'erase') +
    '</div><div class="panel">' +
    button('household', 'people', 'Household · Residents and pets', observing >= 0) +
    button('undo', 'undo', 'Undo', false, disabled(studio.past.length)) +
    button('redo', 'redo', 'Redo', false, disabled(studio.future.length)) +
    '</div>';
  $('right').innerHTML =
    '<div class="panel">' +
    button('in', 'plus', 'Zoom in') +
    button('out', 'minus', 'Zoom out') +
    sep +
    button('center', 'focus', 'Reset view') +
    '</div><div class="panel">' +
    button('plan', 'plan', 'Overhead view') +
    button('grid', 'grid', 'Grid (G)', grid) +
    button(
      'smart',
      'magnet',
      'Smart snap (M) · Hold Alt for free placement',
      smart,
      'aria-pressed="' + smart + '"',
    ) +
    '</div>';
}
let liked = [];
try {
  const l = JSON.parse(localStorage.getItem('haven:likes'));
  if (Array.isArray(l)) liked = l.filter((n) => Number.isInteger(n) && items[n]);
} catch {}
function tabs() {
  $('tabs').innerHTML = searching
    ? icon('search') +
      '<input id="query" type="search" placeholder="Search all ' +
      items.length.toLocaleString('en-US') +
      ' pieces"  autocomplete="off" aria-label="Search catalogue" value="' +
      esc(query) +
      '">' +
      button('exitSearch', 'close', 'Close search')
    : categories
        .map(
          (c, j) =>
            `<button class="cat ${c === category ? 'active' : ''}" data-action="cat:${j}" aria-pressed="${c === category}">${illustration(c)}${c}</button>`,
        )
        .join('') +
      sep +
      button('liked', 'heart', 'Favourites', category === 'Favourites') +
      button('search', 'search', 'Search all pieces') +
      sep +
      button('collapse', closed ? 'up' : 'down', closed ? 'Expand catalogue' : 'Hide catalogue');
  $('shelf').hidden = closed;
  $('dock').classList.toggle('closed', closed);
  if (!closed) cards();
  fit();
}
function cards(keep = false) {
  const list = $('cards'),
    old = keep ? list.scrollLeft : 0;
  const all = items.filter((item) =>
    searching
      ? [item.name, item.category, item.group].some((s) =>
          s.toLowerCase().includes(query.trim().toLowerCase()),
        )
      : category === 'Favourites'
        ? liked.includes(item.id)
        : item.category === category &&
          (extra.style === -1 || item.style === extra.style || category === 'Build' || category === 'Luxury'),
  );
  if (!searching && category === 'Garden')
    all.sort((a, b) => (favourites.indexOf(a.id) + 1 || 999) - (favourites.indexOf(b.id) + 1 || 999));
  const subset = filter === 'All' ? all : all.filter((i) => i.group === filter);
  const groups = ['All', ...new Set(all.map((i) => i.group))];
  const last = $('filters').scrollLeft;
  $('filters').innerHTML =
    (!searching && category !== 'Luxury'
      ? '<button class="feature" data-action="collections">' +
        (extra.style < 0 ? 'Styles' : styles[extra.style]) +
        '</button>'
      : '') +
    (!searching && category === 'Build'
      ? '<button class="feature" data-action="blueprint">Draw</button>'
      : '') +
    (!searching && category === 'Garden'
      ? '<button class="feature" data-action="gardenPick">' + icon('leaf', 15) + ' Plant a garden</button>'
      : '') +
    (!searching && ['Garden', 'Landscape'].includes(category)
      ? '<button class="feature" data-action="terrain">Sculpt</button>'
      : '') +
    (category === 'Build' && !searching ? '<button data-action="rooms">+ Room</button>' : '') +
    (searching
      ? ''
      : groups
          .map(
            (g) => `<button class="${g === filter ? 'active' : ''}" data-action="group:${g}">${g}</button>`,
          )
          .join('')) +
    '<small>' +
    subset.length +
    ' piece' +
    (subset.length === 1 ? '' : 's') +
    '</small>';
  $('filters').scrollLeft = last;
  list.innerHTML =
    subset
      .map(
        ({ name, id }) =>
          `<div class="card"><button data-action="item:${id}" title="${name}" class="${draft?.i === id ? 'chosen' : ''}" aria-label="${name}">${thumb(id)}<span>${name.split(' · ')[0]}</span></button><button class="star ${liked.includes(id) ? 'liked' : ''}" data-action="like:${id}" title="Favourite ${name}" aria-label="Favourite ${name}" aria-pressed="${liked.includes(id)}">${icon('heart', 14)}</button></div>`,
      )
      .join('') ||
    '<p>' +
      (searching ? 'No matches. Try “bed” or “oak”.' : 'Tap the heart on a piece to save it here.') +
      '</p>';
  list.scrollLeft = old;
  arrows();
}
function arrows() {
  const l = $('cards');
  $('tray').firstElementChild.disabled = l.scrollLeft < 3;
  $('tray').lastElementChild.disabled = l.scrollLeft + l.clientWidth >= l.scrollWidth - 3;
}
$('tray').firstElementChild.innerHTML = icon('left', 19);
$('tray').lastElementChild.innerHTML = icon('right', 19);
$('cards').onscroll = arrows;
for (const el of [$('filters'), $('cards')])
  el.onwheel = (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) el.scrollLeft += e.deltaY;
  };
const palette = [
  0xfff1d3, 0xe7b97d, 0xc26244, 0x915634, 0x74a68b, 0x386658, 0x597991, 0x42444b, 0xf8faf5, 0xceb99b,
  0x91526f, 0xe6979c, 0xdf9b30, 0x9caa5e, 0x97cbd6, 0x304260, 0x232427, 0x866b94,
];
const hex = (n) => '#' + n.toString(16).padStart(6, '0');
const swatches = (c, n = 18) =>
  palette
    .slice(0, n)
    .map(
      (color) =>
        `<button class="swatch ${c === color ? 'active' : ''}" style="background-color:${hex(color)}" data-action="swatch:${color}" aria-label="Paint ${hex(color)}"></button>`,
    )
    .join('') +
  '<input aria-label="Custom colour" id="custom" type="color" value="' +
  hex(c < 0 ? palette[0] : c) +
  '">';
const current = () => draft || plot().items[selected];
function context() {
  let html = '';
  const p = current();
  if (observing >= 0 && !members(plot())[observing]) observing = -1;
  if (observing >= 0) {
    const m = members(plot())[observing];
    html =
      '<button class="observed" data-action="household">' +
      portrait(m) +
      '<span><b>' +
      esc(m.name) +
      '</b><small id="nowDoing"></small></span></button>';
  } else if (extra?.mode) html = extra.controls();
  else if (tool === 'gardenPick')
    html = '<strong>Plant a garden</strong><span>Tap a roof, balcony, deck or floor</span>';
  else if (tool === 'paint') {
    html =
      '<strong>Paint</strong>' +
      button('materials', 'layers', 'Material library and eyedropper') +
      swatches(paint, 8) +
      button('original', 'undo', 'Use original finish', paint === -1);
  } else if (tool === 'erase') html = '<strong>Erase</strong><div>Tap a piece to remove it</div>';
  else if (p) {
    html = thumb(p.i) + '<strong>' + (roomStyle >= 0 ? '4 × 6 m room' : items[p.i].name) + '</strong>';
    if (draft) html += '<span>' + (smart ? 'Snap on' : 'Free') + ' · Tap to place</span>';
    if (!draft && (gardenBase(p.i) || pitched(p.i)))
      html += '<button class="primary" data-action="beds">' + icon('leaf', 16) + ' Garden</button>';
    if (!draft && items[p.i].action)
      html += '<button class="primary" data-action="use:' + selected + '">' + activityLabel(p) + '</button>';
    if (roomStyle < 0) {
      html +=
        sep +
        button('turn', 'rotate', 'Rotate 90° (R)') +
        button('edit', 'adjust', 'Colour, size and height') +
        button('materials', 'paint', 'Material library');
      if (!draft)
        html +=
          button('multi', 'layers', 'Select and organise') +
          button('move', 'pan', 'Move piece') +
          button('drop', 'drop', 'Set on surface (End)') +
          button('copy', 'copy', 'Duplicate') +
          button('focus', 'focus', 'Focus on piece') +
          button('delete', 'bin', 'Delete piece');
    }
  }
  $('context').hidden = !html;
  $('context').innerHTML = html ? html + sep + button('cancel', 'close', 'Finish editing') : '';
  canvas.classList.toggle('building', !!draft || tool === 'paint' || tool === 'erase');
  tools();
  document.querySelectorAll('.card .chosen').forEach((n) => n.classList.remove('chosen'));
  if (draft) document.querySelector('[data-action="item:' + draft.i + '"]')?.classList.add('chosen');
}
function cancel(next = 'select') {
  observing = -1;
  guide = cursor = null;
  keepLift = false;
  // Discard the previous preview even when rendering is throttled on a phone.
  $('air').width = innerWidth;
  $('air').hidden = reducedMotion;
  extra?.clear();
  selected = moving = roomStyle = -1;
  draft = null;
  tool = next;
  world.select(-1);
  world.preview(null);
  world.omit(-1);
  context();
}
function commit(action, sound = 'place', id = -1) {
  activity();
  platform.save(action);
  environment(plot(), walking);
  cue(sound);
  world.setPlot(plot());
  selected = id;
  world.select(id);
  context();
  lighting();
  project();
}
function choose(id) {
  cancel();
  const item = items[id];
  if (
    ((item.category === 'Luxury' &&
      !item.outside &&
      item.group !== 'Motor club' &&
      ![2352, 2367].includes(id)) ||
      (item.category === 'Decor' && !planting(id)) ||
      item.category === 'Furnish' ||
      item.group === 'Floors') &&
    !inside
  ) {
    inside = true;
    mode();
  }
  if ((item.outside || (item.category === 'Landscape' && !gardenBase(id)) || roof(id)) && inside) {
    inside = false;
    if (!roof(id)) level = 0;
    mode();
  }
  draft = newPiece(id, inside || roof(id) ? level : 0);
  if (item.suite) {
    note(item.name + ' · ' + item.suite.join(' × ') + ' m');
    world.frameSuite(draft);
  }
  tool = 'place';
  context();
  cue();
  if (innerHeight <= 550 || innerWidth < 540) {
    closed = true;
    searching = false;
    tabs();
  }
  if (roof(id) && level > 0) note('Roof for floor ' + (level + 1));
  if (planting(id) && assist())
    note(inside ? 'Tap a floor, balcony or deck' : 'Tap the ground, a balcony or a flat roof');
  if (id === 2335) note('Empty showroom · Add cars from Motor club');
  if (wall(id) && id >= 7) note('Tap a wall to replace it, or place a new section');
}
function position(x, y, ghost = false) {
  if (!draft) return;
  const smart = assist();
  const p =
    smart && !draft.f && plot().land ? world.terrain(x, y) : world.project(x, y, baseY(plot(), draft.f));
  const needsHit =
    smart &&
    roomStyle < 0 &&
    (planting(draft.i) ||
      portable(draft.i) ||
      draft.i === 93 ||
      draft.i === 94 ||
      (draft.i < 32 && draft.i >= 7) ||
      (draft.i >= 112 && draft.i < 160) ||
      (draft.i >= 192 && draft.i <= 194) ||
      (draft.i >= 208 && draft.i < 220) ||
      draft.i >= 288);
  const accept = planting(draft.i)
    ? (q) =>
        plantSupport(q.i) ||
        pitched(q.i) ||
        (portable(draft.i) && stand(q.i)) ||
        ([192, 193, 194].includes(draft.i) && wall(q.i))
    : undefined;
  const h = needsHit ? world.hit(x, y, moving, accept) : null;
  const pos = locate(
    draft,
    p,
    h,
    plot(),
    (grid || roomStyle >= 0) && !altFree,
    moving,
    smart && roomStyle < 0,
    keepLift,
  );
  if (pos && smart && roomStyle >= 0)
    pos.p.y = 300 + foundationHeight(plot(), [{ x: pos.p.x / 100, z: pos.p.z / 100 }], pos.p.f);
  if (ghost) {
    cursor = { x, y };
    guide = smart && pos ? { ...pos, guide: pos.replace != null ? 'Replace' : pos.guide } : null;
    if (pos) world.preview(pos.p, roomStyle);
    else world.preview(null);
  }
  return pos;
}
function place(x, y) {
  const loc = position(x, y);
  if (!loc) {
    if (moving >= 0) cancel();
    note('Place inside the 40 × 40 m garden');
    return;
  }
  const { p, replace } = loc;
  if (loc.blocked) {
    if (moving >= 0) cancel();
    note(loc.reason || 'No room here · Move away or switch off the magnet');
    return;
  }
  let ok = false,
    index = -1;
  if (roomStyle >= 0) {
    const set = room(p.x / 100, p.z / 100, roomStyle).map((q) => ({ ...q, f: p.f, y: q.y + p.y - 300 }));
    if (set.some((q) => Math.abs(q.x) > 2000 || Math.abs(q.z) > 2000))
      return note('Move the room closer to the middle');
    const next = { ...plot(), items: [...plot().items, ...set] };
    ok = studio.edit(assist() ? grade(next, set) : next, 1);
  } else {
    index = moving >= 0 ? moving : (replace ?? plot().items.length);
    ok = studio.place(index, p, moving >= 0 ? 0 : 1, assist());
  }
  if (!ok) return note('This plot is full. Open My homes for another plot.');
  const action = categoryEvent[items[p.i].category];
  const multi = moving === -1 && roomStyle < 0 && items[p.i].category !== 'Luxury';
  if (!multi) cancel();
  else clearGhost();
  if (loc.guide && (loc.at || loc.guide.startsWith('On '))) note(loc.guide);
  commit(action, 'place', multi ? -1 : index);
}
function remove(id) {
  if (id < 0) return;
  if (!studio.place(id, null, 0, assist())) return note('Move the pieces on top first');
  commit(null, 'remove');
}
function tap(x, y) {
  activity();
  if (photo) {
    if (walking) stroll.interact(x, y);
    return;
  }
  if (observing >= 0) cancel();
  if (extra.mode) return extra.tap(x, y);
  if (tool === 'gardenPick') {
    const target = world.hit(x, y, -1, (q) => gardenBase(q.i) || pitched(q.i));
    if (!target) return note('Tap a roof, balcony, deck or floor');
    cancel();
    selected = target.id;
    world.select(selected);
    context();
    return gardenMenu();
  }
  if (draft) return place(x, y);
  const hit = world.hit(x, y);
  if (tool === 'erase') return hit && remove(hit.id);
  if (tool === 'paint') {
    if (hit && (plot().items[hit.id].c !== paint || plot().items[hit.id].m || plot().items[hit.id].detail)) {
      const { m, detail, ...untreated } = plot().items[hit.id];
      if (!studio.change(hit.id, { ...untreated, c: paint })) return note('This plot is full');
      commit('paint', 'paint');
    }
    return;
  }
  if (tool === 'pan') return;
  selected = hit?.id ?? -1;
  world.select(selected);
  context();
  if (hit) cue();
}
function alter(updated) {
  if (draft) {
    draft = updated;
    world.preview(null);
    previewAtCursor();
    context();
    cue('turn');
  } else if (selected >= 0) {
    if (!studio.place(selected, updated, 0, assist()))
      return note('Too many changes for this plot · Save a snapshot first');
    commit('paint', 'turn', selected);
  }
}
function updateHome(index, p, resume) {
  const s = studio.state;
  const open = s.active === index;
  studio.histories.delete(index);
  s.plots[index] = p;
  if (open) studio.clear();
  if (open || resume) {
    if (!p) {
      studio.switchHome(0);
      studio.histories.delete(index);
    }
    if (resume) studio.switchHome(index);
    showHome();
  } else if (modal.open && $('home-list')) refreshHomes();
}
function refreshHomes() {
  const name = $('name').value;
  const scroll = modal.scrollTop;
  const editingName = document.activeElement === $('name');
  plots();
  $('name').value = name;
  if (editingName) $('name').focus();
  modal.scrollTop = scroll;
}
function busyHomes() {
  return slots.filter((i) => i >= originalSlots && platform.unavailable(i)).join(',');
}
function travelPlot(index, newPlot) {
  if (!newPlot && index === studio.state.active) {
    modal.close();
    return;
  }
  platform.end();
  if (!studio.switchHome(index, newPlot)) return plots();
  showHome();
  platform.save();
  note(plot().name + ' · Slot ' + (index + 1));
}
function showHome() {
  extra.reset();
  cancel();
  inside = false;
  level = 0;
  cut = 0;
  modal.close();
  world.setPlot(plot());
  environment(plot(), walking);
  project();
  mode();
  lighting();
  tools();
}
function dialog(title, html) {
  $('dialog').innerHTML =
    '<div class="head"><h2 id="heading">' +
    title +
    '</h2>' +
    button('close', 'close', 'Close') +
    '</div>' +
    html;
  if (!modal.open) {
    release();
    platform.checkpoint();
    modal.showModal();
    audio();
  }
  modal.scrollTop = 0;
}
modal.onclose = () => {
  editing = null;
  audio();
};
const option = (action, title, sub = '', glyph = 'right', active = false) =>
  `<button data-action="${action}" class="option ${active ? 'active' : ''}">${icon(glyph)}<span>${esc(title)}${sub ? '<small>' + esc(sub) + '</small>' : ''}</span>${active ? icon('check') : ''}</button>`;
function gardenMenu() {
  const p = current();
  if (!p || draft || (!gardenBase(p.i) && !pitched(p.i))) return;
  const convert = pitched(p.i) || p.i === 36;
  const covered = green(p);
  dialog(
    surfaceName(p.i) + ' garden',
    '<p class="garden-intro">' +
      (convert
        ? 'Planting here replaces this roof with a flat green roof. Undo restores the original roof.'
        : 'Choose grass alone or add a border of individual plants. Move, resize or remove each plant afterwards.') +
      '</p>' +
      '<div class="garden-layouts">' +
      bedTypes
        .map(
          ([name, desc, ids], j) =>
            '<button class="bed-style" data-action="bed:' +
            (j + 1) +
            '"><span>' +
            ids.slice(0, 3).map(thumb).join('') +
            '</span><b>' +
            name +
            '</b><small>' +
            desc +
            '</small></button>',
        )
        .join('') +
      '</div>' +
      (covered
        ? option('bed:-1', 'Remove grass', 'Keep the plants in place', 'leaf')
        : option('bed:0', 'Grass only', 'Cover this surface with a lawn', 'leaf')) +
      (!convert
        ? option('browseGarden', 'Choose individual plants', 'Tap a plant, then tap this surface', 'plus')
        : ''),
  );
}
function settings() {
  platform.feature('settings');
  dialog(
    'Studio settings',
    '<label>Mute all sounds <input id="mute" type="checkbox" ' +
      (mix.mute ? 'checked' : '') +
      '></label>' +
      slider('music', 'Music', mix.music, 0, 100, '%') +
      slider('effects', 'Effects', mix.effects, 0, 100, '%') +
      '<hr>' +
      option('help', 'How to build', 'Camera, tools and shortcuts', 'help') +
      option('screen', document.fullscreenElement ? 'Leave fullscreen' : 'Fullscreen', '', 'focus') +
      (platform.privacy ? option('privacy', 'Analytics privacy', '', 'adjust') : '') +
      (platform.boards ? option('records', 'Arcade records', 'Pieces placed', 'layers') : '') +
      '<p>Account and save choices are available from the profile icon.</p>',
  );
}
function slider(id, label, value, min, max, unit, step = 1) {
  return `<label><span>${label}</span><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${value}"><output>${value}${unit}</output></label>`;
}
let swatch;
function previewEdit() {
  if (!editing) return;
  swatch ??= createSwatch();
  if (!swatch.canvas.isConnected) modal.querySelector('.preview').append(swatch.canvas);
  swatch.update(editing);
}
function openEditor() {
  editing = { ...current() };
  const p = editing;
  dialog(
    items[p.i].name,
    '<div class="preview"></div><div class="colors">' +
      swatches(p.c) +
      button('original', 'undo', 'Original finish', p.c === -1) +
      '</div>' +
      (isLight(p.i) ? slider('l', 'Brightness', p.l ?? 100, 0, 200, '%') : '') +
      slider('r', 'Rotation', p.r, 0, 359, '°') +
      slider('y', 'Lift', p.y, -300, 1500, ' cm') +
      slider('w', 'Width', p.w, 10, 600, '%') +
      slider('d', 'Depth', p.d, 10, 600, '%') +
      slider('h', 'Height', p.h, 10, 600, '%') +
      '<label>Floor<select id="f">' +
      [-1, 0, 1, 2]
        .map(
          (j) =>
            '<option value="' +
            j +
            '" ' +
            (p.f === j ? 'selected' : '') +
            '>' +
            (j < 0 ? 'Basement' : 'Floor ' + (j + 1)) +
            '</option>',
        )
        .join('') +
      '</select></label>' +
      '<div class="row"><button data-action="resetEdit">Reset size</button><button data-action="applyEdit" class="primary">' +
      icon('check') +
      'Apply</button></div>',
  );
  previewEdit();
}
function plots() {
  const { plots: list, active } = studio.state;
  const free = openSlot(studio.state, platform.unavailable);
  const cards = slots
    .map((i) => {
      const p = list[i],
        current = i === active;
      const pending = i >= originalSlots && platform.unavailable(i);
      const info = p
        ? p.items.length
          ? p.items.length + ' piece' + (p.items.length === 1 ? '' : 's')
          : 'Empty plot'
        : 'New home';
      return (
        '<button class="home-card ' +
        (current ? 'current' : p ? '' : 'vacant') +
        '" data-action="plot:' +
        i +
        '" ' +
        (current ? 'aria-current="true"' : '') +
        '>' +
        (p
          ? '<canvas width="170" height="170" aria-hidden="true"></canvas>'
          : '<i>' + icon(pending ? 'cloud' : 'plus', 18) + '</i>') +
        '<span><small>Slot ' +
        (i + 1) +
        (current ? ' · Open' : '') +
        '</small><b>' +
        esc(p ? p.name : platform.checking(i) ? 'Checking slot' : pending ? 'Review save' : 'New home') +
        '</b>' +
        '<small>' +
        esc(pending ? platform.slotLabel(i) : p ? info : 'Empty slot') +
        '</small></span></button>'
      );
    })
    .join('');
  dialog(
    'My homes',
    '<div class="homes-top"><span>' +
      icon('cloud', 18) +
      '<span id="home-status">' +
      esc(saved) +
      '</span></span>' +
      (free != null
        ? '<button class="primary" data-action="newHome:' +
          free +
          '">' +
          icon('plus', 17) +
          ' New home</button>'
        : slots.some(platform.checking)
          ? '<span>Checking slots…</span>'
          : '<span>All slots in use</span>') +
      '</div>' +
      '<div id="home-list" data-busy="' +
      busyHomes() +
      '">' +
      cards +
      '</div>' +
      '<p class="home-hint">Every edit autosaves. Select a slot to switch homes.</p>' +
      '<hr><h3>Slot ' +
      (active + 1) +
      ' · ' +
      esc(sites[plot().site || 0]) +
      '</h3>' +
      '<div class="row"><input id="name" aria-label="Plot name" type="text" maxlength="32" value="' +
      esc(plot().name) +
      '"><button data-action="rename" class="primary">Rename</button></div>' +
      (free != null
        ? option(
            'duplicateHome:' + free,
            'Duplicate home',
            'Open a separate copy in slot ' + (free + 1),
            'copy',
          )
        : '') +
      option('gallery', 'My gallery', 'Save snapshots, compare and restore', 'heart') +
      option('share', 'Share a home', 'Send an editable design file', 'save') +
      option(
        'replace',
        'Start over on this plot',
        'Replace only slot ' + (active + 1) + ' with a starter home or an empty meadow',
        'leaf',
      ) +
      (active >= originalSlots
        ? option(
            'deleteHome:' + active,
            'Delete this home',
            'Free slot ' + (active + 1) + ' for a new design',
            'bin',
          )
        : '') +
      '<div class="row"><button data-action="export">' +
      icon('save') +
      'Export plot</button><button data-action="import">' +
      icon('copy') +
      'Import plot</button></div><input id="file" hidden type="file" accept=".json">',
  );
  for (const c of $('home-list').querySelectorAll('canvas')) {
    const index = Number(c.parentElement.dataset.action.split(':')[1]);
    drawHome(c, list[index]);
  }
}
function newHome(i, duplicate = false) {
  if (!slots.includes(i) || i < originalSlots || studio.state.plots[i] || platform.unavailable(i))
    return plots();
  const name = duplicate ? plot().name.slice(0, 25) + ' (copy)' : 'Home ' + (i + 1);
  dialog(
    duplicate ? 'Duplicate home' : 'New home',
    '<p>Slot ' +
      (i + 1) +
      ' · ' +
      (duplicate
        ? 'Changes to the copy will leave the original intact.'
        : 'Choose a starting point for your new design.') +
      '</p>' +
      '<label>Home name<input id="new-name" type="text" maxlength="32" autocomplete="off" value="' +
      esc(name) +
      '"></label>' +
      (duplicate
        ? ''
        : '<label>Start with<select id="start-home"><option value="2">Empty meadow</option><option value="0">Rosehill Cottage</option><option value="1">Lake House</option></select></label>') +
      '<p id="home-error" role="alert"></p>' +
      '<div class="row"><button data-action="plots">Back</button><button class="primary" data-action="' +
      (duplicate ? 'makeCopy' : 'makeHome') +
      ':' +
      i +
      '">' +
      icon(duplicate ? 'copy' : 'plus', 17) +
      (duplicate ? 'Create copy' : 'Create home') +
      '</button></div>',
  );
  $('new-name').onkeydown = (e) => {
    if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault();
      act((duplicate ? 'makeCopy' : 'makeHome') + ':' + i);
    }
  };
}
function chooseHome(i) {
  if (platform.checking(i)) return;
  if (i >= originalSlots && platform.unavailable(i)) {
    const conflict = platform.pending(i);
    const choose = (choice, label, data) =>
      option(
        'resolveHome:' + i + '-' + choice,
        label,
        data ? data.plot.name + ' · ' + data.plot.items.length + ' pieces' : 'Empty slot',
        'house',
      );
    dialog(
      'Review slot ' + (i + 1),
      (conflict
        ? '<p>Select the version to keep in this slot. Other homes are unaffected.</p>' +
          choose(
            'cloud',
            conflict.type === 'tab' ? 'Other tab' : 'Use cloud',
            conflict.cloud?.state || conflict.remote,
          ) +
          (conflict.local ? choose('local', 'Keep this device', conflict.local) : '') +
          (conflict.guest ? choose('guest', 'Import guest home', conflict.guest) : '')
        : '<p>' + esc(platform.slotLabel(i)) + ' · Open Account to check sync.</p>') +
        option('plots', 'Back to My homes', '', 'left'),
    );
    return;
  }
  if (!studio.state.plots[i]) return newHome(i);
  travelPlot(i);
}
function download(href, name) {
  const a = document.createElement('a');
  a.href = href;
  a.download = name;
  a.click();
}
function replacePlot(p) {
  platform.end();
  extra.reset();
  cancel();
  studio.edit(p);
  modal.close();
  world.setPlot(plot());
  level = 0;
  inside = false;
  mode();
  commit();
  note('Plot replaced · Undo restores the previous design');
}
function history(forward = false) {
  if (!studio.rewind(forward)) return;
  cancel();
  commit(null, 'undo');
}
function photoTools() {
  $('photo').innerHTML =
    button('light', 'sun', 'Change lighting') +
    button('camera', 'adjust', 'Lens and tours') +
    button('relax', 'sofa', 'Relax mode') +
    button('walk', 'eye', 'Walk through', walking) +
    (walking
      ? extra?.pose
        ? '<button data-action="wander">Stand up</button>'
        : ''
      : button('out', 'minus', 'Zoom out') + button('in', 'plus', 'Zoom in')) +
    '<button class="primary" aria-label="Save photo" data-action="capture">' +
    icon('camera') +
    'Save photo</button>' +
    (walking
      ? '<button data-action="photo" title="Return to building (Esc)" class="exitWalk">' +
        icon('close', 17) +
        '<span>Build</span></button>'
      : button('photo', 'close', 'Exit photo mode'));
  stroll.show(walking);
}
function togglePhoto() {
  extra.stopTour();
  extra.stopPose();
  if (walking) world.walk((walking = false));
  cancel();
  photo = !photo;
  environment(plot(), walking);
  for (const id of ['top', 'left', 'right', 'dock', 'floors'])
    $(id).hidden = photo || (id === 'floors' && !inside);
  $('photo').hidden = !photo;
  photoTools();
  world.grid(!photo && grid);
  fit();
}
function act(action) {
  const [a, arg] = action.split(':'),
    n = Number(arg);
  if (!platform.ready || external) return;
  if (!modal.open && !['settings', 'plots', 'light', 'help'].includes(a)) activity();
  if (a === 'find') {
    modal.close();
    cancel();
    searching = true;
    query = arg;
    closed = false;
    filter = 'All';
    tabs();
    return;
  }
  if (extra.actions(a, a === 'arrange' ? arg : n)) return;
  switch (a) {
    case 'mode':
      cancel();
      inside = !!n;
      if (!inside) level = 0;
      mode();
      category = inside ? 'Furnish' : 'Garden';
      closed = searching = false;
      filter = 'All';
      tabs();
      cue();
      break;
    case 'lower':
    case 'higher':
      cancel();
      level = clamp(level + (a === 'lower' ? -1 : 1), -1, 2);
      mode();
      break;
    case 'cut':
      cut = (cut + 1) % 3;
      cancel();
      mode(false);
      break;
    case 'plots':
      plots();
      break;
    case 'plot':
      chooseHome(n);
      break;
    case 'newHome':
    case 'duplicateHome':
      newHome(n, a === 'duplicateHome');
      break;
    case 'makeHome':
    case 'makeCopy': {
      if (!slots.includes(n) || n < originalSlots || platform.unavailable(n) || studio.state.plots[n])
        return plots();
      const home = namedHome(
        a === 'makeCopy' ? plot() : starter(Number($('start-home').value)),
        $('new-name').value,
      );
      if (!home) {
        $('home-error').textContent = 'Enter a home name that fits this save.';
        return $('new-name').focus();
      }
      travelPlot(n, home);
      break;
    }
    case 'deleteHome': {
      if (n !== studio.state.active || n < originalSlots) return;
      dialog(
        'Delete ' + esc(plot().name) + '?',
        '<p>Slot ' +
          (n + 1) +
          ' will be emptied, including this home’s landscaping and household. You can’t undo deletion. Your other homes are safe.</p>' +
          '<div class="row"><button data-action="plots">Cancel</button><button class="danger" data-action="confirmDelete:' +
          n +
          '">' +
          icon('bin', 17) +
          'Delete home</button></div>',
      );
      break;
    }
    case 'confirmDelete': {
      if (n !== studio.state.active || n < originalSlots) return;
      const source = studio;
      dialog('Deleting home', '<p>Checking this slot…</p>');
      platform
        .removeHome(n)
        .then(() => {
          if (source === studio) note('Slot ' + (n + 1) + ' is available');
        })
        .catch(() => {
          if (source !== studio) return;
          if (studio.state.plots[n])
            dialog(
              'Home kept',
              '<p>Check your connection and resolve any pending save choices before deleting this home.</p>' +
                option('plots', 'Back to My homes'),
            );
          else note('Deletion pending · Reconnect to finish');
        });
      break;
    }
    case 'resolveHome': {
      const [id, choice] = arg.split('-');
      const source = studio;
      dialog('Opening save', '<p>Checking this slot…</p>');
      platform
        .resolveHome(Number(id), choice)
        .then(() => {
          if (modal.open && source === studio) plots();
        })
        .catch(() => {
          if (modal.open && source === studio) dialog('Save changed', option('plots', 'Review My homes'));
        });
      break;
    }
    case 'rename': {
      const name = $('name').value.trim();
      if (!name || /[\u0000-\u001f]/.test(name)) return $('name').focus();
      if (!studio.edit({ ...plot(), name })) return note('Choose a shorter name');
      modal.close();
      commit();
      break;
    }
    case 'replace':
      dialog(
        'Replace ' + esc(plot().name) + '?',
        '<p>Choose a new design for this plot. Your other homes will stay as they are. You can undo this until you reload.</p>' +
          ['Rosehill Cottage', 'Lake House', 'Empty meadow']
            .map((name, j) => option('starter:' + j, name, '', j === 2 ? 'leaf' : 'house'))
            .join(''),
      );
      break;
    case 'starter':
      replacePlot(starter(n));
      break;
    case 'export': {
      const url = URL.createObjectURL(
        new Blob([JSON.stringify({ version: 1, plot: plot() })], { type: 'application/json' }),
      );
      download(url, 'Haven.json');
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      break;
    }
    case 'import':
      $('file').click();
      break;
    case 'settings':
      settings();
      break;
    case 'help':
      dialog(
        'How to build',
        '<p><b>Look around.</b> Drag the scene to orbit, scroll or pinch to zoom, and use the pan tool or two fingers to pan. Shift-drag and the arrow keys pan too.</p>' +
          '<p><b>Build.</b> Pick a piece and tap to place as many as you like. Use the grid for even spacing. Build → + Room places a complete room. Tap an existing wall with a door or window to swap it in.</p>' +
          '<p><b>Smart snap.</b> The magnet joins ends, aligns corners and fits furniture against walls. A gold ring marks the joint. Use M to toggle, or hold Alt for a free placement. Use End to settle a selected piece, Shift and an arrow to nudge it 5 cm. Touch and drag a new piece to preview it.</p>' +
          '<p><b>Landscapes.</b> In Sculpt, tap a feature to shape mountains or draw rivers. Tap successive bends then Finish. Each feature takes one undo step.</p>' +
          '<p><b>Go inside.</b> Interior hides the roof and nearby walls. Switch floors, or tap Cutaway to cycle wall visibility. Place small decorations on tables and wall art directly on walls.</p>' +
          '<p><b>Make it yours.</b> Select a piece, then drag it or use Move. Use the sliders to rotate, recolour, lift or stretch it. Try the paint roller for a whole row of pieces.</p>' +
          '<p><b>Shortcuts</b> · R rotates, G toggles the grid, Delete removes, Esc finishes, Ctrl/⌘ Z undoes and Shift Z with the same modifier redoes.</p>' +
          '<p><b>Design studio.</b> Open the layers button beside Interior. Draw a floor plan by tapping each corner. Use Landscape for brush strokes and World to move your home or change the weather.</p>' +
          '<p><b>Collections and materials.</b> Choose a style for coordinated furniture. Tap Styles → Show all styles to return. The materials tool works on a whole piece or one component.</p>' +
          '<p><b>Plant a garden.</b> Keep the magnet on to place plants on balconies, tables, decks and flat roofs. Use Interior to garden on a particular floor. Choose Garden → Plant a garden for a lawn or planted border.</p>' +
          '<p><b>Household.</b> Use the people button to move in residents and pets. They choose activities based on interests, time and reachable furniture. Use the eye to watch and the cross to return to building.</p>' +
          '<p><b>Luxury.</b> Place a Signature room or choose separate machines, cars and fittings. Select a room to use it, or open Relax. The elevator lets you add stops on other floors. Use Focus to frame a large room.</p>' +
          '<p><b>Organise.</b> Tap several pieces or select a rectangle by tapping two opposite corners. Save them as a reusable template or a gallery snapshot. These copies stay in this browser.</p>' +
          '<p>Select Walk or press F for first person. Hold WASD, the arrow keys or the movement pad to walk. Shift moves faster. Drag or use IJKL to look around. Tap a nearby person, pet or object, or aim and press E. Use Esc to return to building.</p><p> Open My homes at the top left to switch, create or duplicate homes in eight save slots. There’s no budget or deadline.</p>',
      );
      break;
    case 'screen':
      modal.close();
      (document.fullscreenElement
        ? document.exitFullscreen()
        : document.documentElement.requestFullscreen?.()
      )?.catch(() => note('Fullscreen is unavailable'));
      break;
    case 'privacy':
      modal.close();
      platform.privacy.showSettings();
      break;
    case 'records':
      modal.close();
      platform.feature('leaderboard');
      platform.boards.open('haven', $('tools').querySelector('[data-action=settings]'));
      break;
    case 'light':
      dialog(
        'Light & sky',
        forecastCard(world.climate) +
          option('sky', 'World & weather', 'Weather, day length, season and location', 'leaf') +
          option(
            'cycle',
            world.climate.pace ? 'Pause clock' : 'Start clock',
            world.climate.pace ? 'Hold the current time' : 'An eight-minute day',
            world.climate.pace ? 'pause' : 'play',
          ) +
          moodsNames
            .map((name, j) =>
              option(
                'time:' + j,
                name,
                ['Peach mist', 'Warm sunshine', 'Golden hour', 'Lantern glow'][j],
                j === 3 ? 'moon' : 'sun',
                !world.climate.pace && j === plot().light,
              ),
            )
            .join(''),
      );
      break;
    case 'cycle':
    case 'time': {
      modal.close();
      const clock = Math.floor(world.climate.minute);
      const next =
        a === 'time'
          ? { ...plot(), light: n, pace: 0 }
          : { ...plot(), clock, light: hour(clock), pace: world.climate.pace ? 0 : 2 };
      if (a === 'time') delete next.clock;
      if (!studio.edit(next)) return note('This design is full');
      commit(null, 'paint', selected);
      if (moving >= 0) world.omit(moving);
      break;
    }
    case 'explore':
      if (!photo) togglePhoto();
      if (!walking) act('walk');
      break;
    case 'photo':
      togglePhoto();
      break;
    case 'walk':
      extra.stopPose();
      if (!world.walk(!walking)) return note('Leave some clear ground or add a floor to walk on');
      walking = !walking;
      environment(plot(), walking);
      photoTools();
      if (walking) canvas.focus({ preventScroll: true });
      break;
    case 'step':
      if (!walking) break;
      if (extra.pose && extra.pose !== 'Swim') {
        extra.stopPose();
        photoTools();
      }
      world.stride([0, -0.52, 0, 0.52][n], [0.52, 0, -0.52, 0][n]);
      break;
    case 'capture':
      download(world.capture(extra.photoWidth), 'Haven.png');
      platform.track('photo');
      cue('photo');
      note('Photo saved');
      break;
    case 'close':
      modal.close();
      break;
    case 'pan':
    case 'paint':
    case 'erase':
    case 'select':
      cancel(tool === a ? 'select' : a);
      break;
    case 'undo':
      history();
      break;
    case 'redo':
      history(true);
      break;
    case 'in':
      world.zoom(1.22);
      break;
    case 'out':
      world.zoom(1 / 1.22);
      break;
    case 'center':
      world.center();
      break;
    case 'plan':
      world.overhead();
      break;
    case 'smart':
      smart = !smart;
      try {
        localStorage.setItem('haven:snap', smart ? 'on' : 'off');
      } catch {}
      context();
      previewAtCursor();
      note(smart ? 'Smart snap on · Hold Alt to release' : 'Smart snap off');
      break;
    case 'drop': {
      if (selected < 0 || draft) break;
      const loc = settle(plot(), { ...current() }, selected, { align: false });
      if (!loc.guide && !wall(loc.p.i)) loc.p.y = newPiece(current().i, current().f).y;
      if (studio.place(selected, loc.p)) {
        commit(null, 'place', selected);
        note(loc.guide || 'Set on surface');
      }
      break;
    }
    case 'grid':
      world.grid((grid = !grid));
      tools();
      previewAtCursor();
      note(grid ? 'Grid snap on' : 'Grid off');
      break;
    case 'cat':
    case 'liked':
      cancel();
      filter = 'All';
      category = a === 'liked' ? 'Favourites' : categories[n];
      closed = false;
      searching = false;
      tabs();
      $('filters').scrollLeft = 0;
      cue();
      break;
    case 'search':
      searching = true;
      filter = 'All';
      closed = false;
      query = '';
      tabs();
      $('query').focus();
      break;
    case 'exitSearch':
      searching = false;
      tabs();
      break;
    case 'collapse':
      closed = !closed;
      tabs();
      break;
    case 'group':
      filter = arg;
      cards();
      break;
    case 'like':
      liked = liked.includes(n) ? liked.filter((id) => id !== n) : [...liked, n];
      try {
        localStorage.setItem('haven:likes', JSON.stringify(liked));
      } catch {}
      cards(true);
      break;
    case 'prev':
    case 'next':
      $('cards').scrollBy({
        left: (a === 'prev' ? -1 : 1) * $('cards').clientWidth * 0.89,
        behavior: 'smooth',
      });
      break;
    case 'gardenPick':
      cancel('gardenPick');
      closed = true;
      tabs();
      break;
    case 'beds':
      gardenMenu();
      break;
    case 'browseGarden':
      modal.close();
      cancel();
      category = 'Garden';
      searching = closed = false;
      filter = 'All';
      tabs();
      break;
    case 'bed': {
      const result = gardenLayout(plot(), selected, n);
      if (!result) break;
      modal.close();
      if (n > 0 && !result.count && green(current())) return note('No open spaces along this border');
      if (!studio.edit(result.next, result.count))
        return note('This garden needs more room in the plot save');
      commit('garden', 'place', selected);
      note(
        n < 0
          ? 'Grass removed'
          : result.count
            ? result.count + (result.count === 1 ? ' plant' : ' plants') + ' added · Undo together'
            : n > 0
              ? 'Lawn added · No open spaces along this border'
              : 'Lawn added',
      );
      break;
    }
    case 'rooms':
      dialog(
        'Add a room',
        '<p>Place a 4 × 6 m room with a roof and floor. You can then edit every piece separately.</p>' +
          ['Clay & oak', 'Slate & walnut', 'Cedar & pine', 'Flat roof & marble']
            .map((s, j) => option('room:' + j, s, '', 'house'))
            .join(''),
      );
      break;
    case 'room':
      modal.close();
      cancel();
      roomStyle = n;
      draft = newPiece(32 + n, inside ? level : 0);
      draft.y = 300;
      tool = 'place';
      context();
      note('Tap to place a room on floor ' + (draft.f + 1));
      break;
    case 'item':
      if (draft?.i === n && moving < 0) cancel();
      else choose(n);
      break;
    case 'cancel':
      cancel();
      break;
    case 'swatch':
    case 'original': {
      const c = a === 'swatch' ? n : -1;
      if (editing) {
        editing.c = c;
        modal.querySelector('.colors').innerHTML =
          swatches(c) + button('original', 'undo', 'Original finish', c === -1);
        previewEdit();
      } else {
        paint = c;
        context();
      }
      break;
    }
    case 'turn':
      if (current() && roomStyle < 0) alter({ ...current(), r: angle(current().r + 90) });
      break;
    case 'edit':
      openEditor();
      break;
    case 'resetEdit':
      for (const k of ['w', 'd', 'h', 'y', 'r']) {
        $(k).value = newPiece(editing.i, editing.f)[k];
        $(k).dispatchEvent(new Event('input', { bubbles: true }));
      }
      break;
    case 'applyEdit': {
      const result = editing;
      if (draft && result.y !== draft.y) keepLift = true;
      modal.close();
      if (inside && level !== result.f) {
        level = result.f;
        mode();
      }
      alter(result);
      break;
    }
    case 'move':
    case 'copy':
      draft = { ...current() };
      moving = a === 'move' ? selected : -1;
      selected = -1;
      tool = 'place';
      world.select(-1);
      world.omit(moving);
      context();
      break;
    case 'focus':
      world.focus(current());
      break;
    case 'delete':
      if (!draft) remove(selected);
      break;
  }
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-action]');
  if (!b || (modal.open && !modal.contains(b)) || b.disabled) return;
  act(b.dataset.action);
});
document.addEventListener('input', (e) => {
  const t = e.target,
    k = t.id;
  if (extra.input(t)) return;
  if (k === 'query') {
    query = t.value;
    cards();
    return;
  }
  if (k === 'custom') {
    if (editing) editing.c = parseInt(t.value.slice(1), 16);
    else paint = parseInt(t.value.slice(1), 16);
    previewEdit();
    return;
  }
  if (k === 'mute') {
    mix.mute = t.checked;
    saveMix();
    return;
  }
  if (k === 'f' && editing) editing.f = +t.value;
  if (t.type !== 'range') return;
  if (k === 'music' || k === 'effects') {
    mix[k] = +t.value;
    saveMix();
    if (k === 'effects') cue();
  } else if (editing) {
    editing[k] = +t.value;
    previewEdit();
  }
  t.nextElementSibling.textContent = t.value + (k === 'r' ? '°' : k === 'y' ? ' cm' : '%');
});
document.addEventListener('change', async (e) => {
  const t = e.target;
  if (t.id !== 'file' || !t.files.length) return;
  const file = t.files[0];
  try {
    if (file.size > 190000) throw Error();
    const data = JSON.parse(await file.text());
    if (!modal.open || !t.isConnected) return;
    if (data.version !== 1 || !validPlot(data.plot)) throw Error();
    dialog(
      'Replace this plot?',
      '<p>Import ' +
        esc(data.plot.name) +
        ' with ' +
        data.plot.items.length +
        ' pieces in place of ' +
        esc(plot().name) +
        '?</p><button class="primary" id="confirmImport">Import plot</button>',
    );
    $('confirmImport').onclick = () => replacePlot(data.plot);
  } catch {
    if (t.isConnected)
      dialog('Could not import', '<p>Choose a valid Haven plot file. Your current design is unchanged.</p>');
  }
});
function release() {
  stroll?.reset();
  pointers.clear();
  extra?.abortStroke();
  clearGhost();
  if (moving >= 0) {
    moving = -1;
    draft = null;
    tool = 'select';
    world.omit(-1);
    context();
  }
}
canvas.oncontextmenu = (e) => e.preventDefault();
// Wait for the click before opening a dialog. Touch browsers can
// otherwise send a synthetic click to the newly opened layout underneath.
let deferredTap = false;
canvas.onclick = (e) => {
  if (deferredTap && (walking || tool === 'gardenPick') && ready()) tap(e.clientX, e.clientY);
  deferredTap = false;
};
canvas.onpointerdown = (e) => {
  deferredTap = false;
  if (!ready()) return;
  activity();
  canvas.setPointerCapture(e.pointerId);
  const p = {
    x: e.clientX,
    y: e.clientY,
    x0: e.clientX,
    y0: e.clientY,
    pan: !walking && (e.button !== 0 || e.shiftKey || tool === 'pan'),
    drag: false,
  };
  if (selected >= 0 && !draft && !p.pan && !photo) {
    p.piece = world.hit(p.x, p.y)?.id === selected;
  }
  if (draft && !p.pan && e.pointerType !== 'mouse') {
    p.moving = true;
    position(p.x, p.y, true);
  }
  pointers.set(e.pointerId, p);
  if (pointers.size > 1) {
    extra.abortStroke();
    clearGhost();
  }
  if (pointers.size > 1) for (const v of pointers.values()) v.drag = v.multi = true;
};
canvas.onpointermove = (e) => {
  if (!ready()) return;
  const p = pointers.get(e.pointerId);
  extra.hover(e.clientX, e.clientY);
  if (!p) {
    if (draft && e.pointerType === 'mouse') position(e.clientX, e.clientY, true);
    return;
  }
  const x = e.clientX,
    y = e.clientY,
    dx = x - p.x,
    dy = y - p.y;
  if (pointers.size > 1) {
    if (walking) return;
    const q = Array.from(pointers.values()).find((v) => v !== p);
    const dist = Math.hypot(q.x - p.x, q.y - p.y),
      next = Math.hypot(q.x - x, q.y - y);
    if (dist > 12 && next > 12) world.zoom(next / dist);
    world.pan(dx / 2, dy / 2);
  } else if (!p.multi) {
    if (!p.drag && Math.hypot(x - p.x0, y - p.y0) < 5) return;
    if (!p.drag && p.piece && selected >= 0) {
      act('move');
      p.moving = true;
    }
    if (!p.drag && extra.mode === 'terrain' && !p.pan) extra.stroke(p.x0, p.y0);
    p.drag = true;
    if (extra.mode === 'terrain' && !p.pan) extra.stroke(x, y);
    else if (p.moving) position(x, y, true);
    else {
      clearGhost();
      if (p.pan) world.pan(dx, dy);
      else world.orbit(dx, dy);
    }
  }
  p.x = x;
  p.y = y;
};
canvas.onpointerup = (e) => {
  const p = pointers.get(e.pointerId);
  pointers.delete(e.pointerId);
  if (!p || !ready() || p.multi) return;
  if (extra.mode === 'terrain' && !p.pan) extra.stroke(e.clientX, e.clientY, true);
  else if (p.moving) place(e.clientX, e.clientY);
  else if (!p.drag && e.button === 0) {
    if (walking || tool === 'gardenPick') deferredTap = true;
    else tap(e.clientX, e.clientY);
  }
};
canvas.onpointercancel = release;
canvas.onpointerleave = () => {
  if (!pointers.size) clearGhost();
};
canvas.onwheel = (e) => {
  if (ready()) {
    e.preventDefault();
    activity();
    world.zoom(Math.exp(clamp(-e.deltaY * 0.0013, -0.48, 0.48)));
  }
};
function gesture(e) {
  if (e.isTrusted && !external) {
    hasFocus = true;
    unlock();
    audio();
  }
}
document.addEventListener('pointerdown', gesture, true);
document.addEventListener('keydown', gesture, true);
document.addEventListener('keydown', (e) => {
  if (!ready() || e.defaultPrevented || e.target.getRootNode() !== document) return;
  if (e.target.matches('input,select')) {
    if (e.key === 'Escape' && searching) act('exitSearch');
    return;
  }
  const key = e.key.toLowerCase();
  if (key === 'alt' && !e.repeat) {
    altFree = true;
    previewAtCursor();
    return;
  }
  if (e.shiftKey && key.startsWith('arrow') && selected >= 0 && !draft && !extra.mode) {
    e.preventDefault();
    const p = current();
    const dx = (key === 'arrowright') - (key === 'arrowleft'),
      dz = (key === 'arrowdown') - (key === 'arrowup');
    if (studio.place(selected, { ...p, x: p.x + dx * 5, z: p.z + dz * 5 }, 0, assist()))
      commit(null, 'turn', selected);
    return;
  }
  if (key === 'escape') {
    if (photo) togglePhoto();
    else if (searching) act('exitSearch');
    else if (draft || selected >= 0 || tool !== 'select' || extra.mode) cancel();
    else settings();
    return;
  }
  if (key === 'f' && !e.metaKey && !e.ctrlKey && !e.altKey) {
    e.preventDefault();
    if (!e.repeat) act(walking ? 'photo' : 'explore');
    return;
  }
  if (photo) {
    if (walking) stroll.key(e);
    return;
  }
  const shortcut = e.ctrlKey || e.metaKey;
  const action = shortcut
    ? key === 'z'
      ? e.shiftKey
        ? 'redo'
        : 'undo'
      : key === 'y'
        ? 'redo'
        : null
    : {
        delete: 'delete',
        backspace: 'delete',
        r: 'turn',
        g: 'grid',
        m: 'smart',
        end: 'drop',
        '+': 'in',
        '=': 'in',
        '-': 'out',
        home: 'center',
        '?': 'help',
      }[key];
  if (action) {
    e.preventDefault();
    act(action);
    return;
  }
  if (shortcut || e.altKey) return;
  const movement = {
    arrowright: [-30, 0],
    arrowleft: [30, 0],
    arrowdown: [0, -30],
    arrowup: [0, 30],
    a: [30, 0],
    d: [-30, 0],
    w: [0, 30],
    s: [0, -30],
  }[key];
  if (movement) {
    e.preventDefault();
    activity();
    world.pan(...movement);
  }
});
window.addEventListener('keyup', (e) => {
  stroll.up(e.key);
  if (e.key === 'Alt') {
    altFree = false;
    previewAtCursor();
  }
});
window.addEventListener('resize', () => {
  fit();
  arrows();
});
window.addEventListener('focus', () => {
  hasFocus = true;
  audio();
});
window.addEventListener('blur', () => {
  hasFocus = false;
  altFree = false;
  release();
  audio();
});
window.addEventListener('pageshow', audio);
window.addEventListener('pagehide', () => platform.end());
document.addEventListener('visibilitychange', () => {
  if (document.hidden) release();
  audio();
});
$('steps').innerHTML = ['up', 'left', 'down', 'right']
  .map((ic, i) => button('step:' + i, ic, ['Forward', 'Step left', 'Back', 'Step right'][i]))
  .join('');
stroll = visit({
  world,
  plot,
  ready,
  activity,
  note,
  use: (id) => extra.use(id),
  stand: () => {
    extra.stopPose();
    world.stand();
    photoTools();
  },
});
extra = workshop({
  plot,
  dialog,
  world,
  option,
  esc,
  note,
  commit,
  cancel,
  tools,
  context,
  platform,
  alter,
  current,
  download,
  togglePhoto,
  selected: () => selected,
  edit: (p, n) => studio.edit(p, n),
  level: () => level,
  owner: () => (saves?.uid ? 'account/' + saves.uid : 'guest'),
  grid: () => grid && !altFree,
  assist,
  photo: () => photo,
  walk: () => walking,
  replace: replacePlot,
  refreshPhoto: photoTools,
  observe(n) {
    cancel();
    const a = world.household[n];
    if (!a || a.label === 'Needs space') return note('Leave a little open space to move around');
    observing = n;
    inside = true;
    level = a.f;
    closed = true;
    searching = false;
    tabs();
    mode();
    context();
    world.watch(n, true);
    $('nowDoing').textContent = a.label;
  },
  toggleWalk: () => act('walk'),
  floor: (f) => {
    cancel();
    inside = true;
    level = f;
    mode();
    if (photo) $('floors').hidden = true;
  },
  enter: (interior) => {
    closed = true;
    searching = false;
    inside = interior;
    if (!inside) level = 0;
    tabs();
    mode();
    world.overhead();
  },
  browse: (s) => {
    cancel();
    category = 'Furnish';
    filter = 'All';
    closed = searching = false;
    tabs();
    $('filters').scrollLeft = 0;
  },
  finishEdit: (p) => {
    swatch ??= createSwatch();
    modal.querySelector('.preview').append(swatch.canvas);
    swatch.update(p);
  },
});
project();
tools();
tabs();
world.setPlot(plot());
lighting();
mode();
void platform.connect();

const air = $('air').getContext('2d');

const animate = !reducedMotion;
let lastFrame = 0;
function frame(now) {
  requestAnimationFrame(frame);
  if (
    !live() ||
    modal.open ||
    now - lastFrame <
      (walking
        ? world.fallback
          ? stroll.moving
            ? 48
            : reducedMotion
              ? 300
              : 128
          : 16
        : world.touring
          ? 32
          : world.fallback && !draft && !extra.mode
            ? world.population && !reducedMotion
              ? 130
              : 420
            : 52)
  )
    return;
  if (walking) stroll.tick(now, Math.min(world.fallback ? 0.32 : 0.115, (now - lastFrame) / 1000));
  lastFrame = now;
  if (reducedMotion) air.canvas.hidden = !(guide || extra.mode || world.touring);
  air.clearRect(0, 0, innerWidth, innerHeight);
  if (animate && !photo) world.motes(air, now * 0.001);
  extra.tick(air, now * 0.001, animate);
  lighting();
  weatherSound(world.climate, world.indoors);
  if (observing >= 0) {
    const a = world.household[observing];
    if (!a) return cancel();
    if (a.f !== level) {
      level = a.f;
      mode(false);
    }
    const label = $('nowDoing');
    if (label && label.textContent !== a.label) label.textContent = a.label;
    world.watch(observing, false);
  }
  if (draft && !photo && guide) drawGuide(air, world, plot(), guide);
}
requestAnimationFrame(frame);
