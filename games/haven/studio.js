import { householdUI } from './household.js';
import { householdLimit } from './contract.js';
import { items, activityLabel, styles, wall, floor, roof } from './catalogue.js';
import { settle, drawSnap, grade, foundationHeight, followTerrain } from './snapping.js';
import { forms, linear, shapeLand, route, palette as landPalette } from './landforms.js';
import { validPlot } from './contract.js';
import {
  arrange,
  centerOn,
  groupId,
  run,
  arc,
  enclose,
  baseY,
  rise,
  length,
  brushes,
  sculpt,
  plant,
  elevation,
  interaction,
  isLight,
  footprint,
  insideLoop,
} from './design.js';
import { finishAt, setFinish, tones, families, channels, channel } from './finishes.js';
import { model } from './models.js';
import { sites, seasons } from './land.js';
import { forecastCard } from './forecast.js';
import { weatherWindow, weatherNames, speeds, clockMode, weatherMode, hour, timeLabel } from './climate.js';
import { schemes } from './collections.js';
import { library, shareFile } from './library.js';
import { cue } from './sound.js';

const $ = (id) => document.getElementById(id);
const button = (id, label, primary = false) =>
  '<button class="' + (primary ? 'primary' : 'chip') + '" data-action="' + id + '">' + label + '</button>';
const row = (...args) => '<div class="studio-row">' + args.join('') + '</div>';
const hex = (n) => '#' + n.toString(16).padStart(6, '0');
const select = (id, label, values, value) =>
  '<label>' +
  label +
  '<select id="' +
  id +
  '">' +
  values
    .map((v, j) => '<option value="' + j + '" ' + (j === value ? 'selected' : '') + '>' + v + '</option>')
    .join('') +
  '</select></label>';
const range = (id, label, value, min, max, step = 1, unit = '') =>
  '<label><span>' +
  label +
  '</span><input type="range" id="' +
  id +
  '" min="' +
  min +
  '" max="' +
  max +
  '" step="' +
  step +
  '" value="' +
  value +
  '"><output>' +
  value +
  unit +
  '</output></label>';
const names = [
  'Wall',
  'Curved wall',
  'Enclosed room',
  'Path',
  'Winding path',
  'Stream',
  'Driveway',
  'Measure',
];
const tips = [
  'Tap both ends',
  'Tap start, bend and end',
  'Tap corners, then Finish',
  'Tap both ends',
  'Tap start, bend and end',
  'Tap start, bend and end',
  'Tap start, bend and end',
  'Tap both ends',
];
export function workshop(api) {
  const {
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
    edit,
    level,
    enter,
    owner,
    replace,
    photo,
    walk,
    refreshPhoto,
    finishEdit,
  } = api;
  const modal = $('dialog');
  const household = householdUI(api);
  let mode = '',
    path = [],
    ids = [],
    payload = [],
    replaceIds = [],
    history = [],
    brush = 0,
    radius = 2,
    power = 10,
    flat = 0,
    preview,
    anchor;
  let drawType = 0,
    roofStyle = 0,
    wallStyle = 0,
    deckStyle = 0,
    pathType = 0,
    pathWidth = 100,
    hover;
  let feature = 0,
    span = 3,
    relief = 1;
  let style = -1,
    material = 1,
    part = 0,
    detail = 0,
    palette = [],
    source = null,
    pose = '',
    tour = false,
    record = null;
  let photoSize = 0,
    seconds = 24,
    lastActive = 0;
  const stash = 'haven:swatches:1';
  try {
    const a = JSON.parse(localStorage.getItem(stash));
    if (Array.isArray(a)) palette = a.filter((i) => Number.isInteger(i) && i > 0 && i <= 240);
  } catch {}
  const write = (p, action, placed = 0, id = -1, sound = 'place') => {
    if (!edit(p, placed)) {
      note('This design is full or extends beyond the plot');
      return false;
    }
    commit(action, sound, id);
    return true;
  };
  function clear() {
    if (preview) world.setPlot(plot());
    preview = anchor = hover = null;
    mode = '';
    path = [];
    ids = [];
    payload = [];
    replaceIds = [];
    source = null;
    world.markSet([]);
  }
  function reset() {
    clear();
    history = [];
    pose = '';
    world.clearMarks();
    world.resetAnimation();
    stopTour();
  }
  function begin(next, topView = false) {
    modal.close();
    cancel();
    mode = next;
    if (topView) enter(next !== 'terrain' && drawType < 3);
    tools();
    context();
  }
  function open() {
    dialog(
      'Design studio',
      '<div class="studio-grid">' +
        [
          ['blueprint', 'Draw & build', 'Walls, rooms, levels', 'plan'],
          ['terrain', 'Landscape', 'Rivers, peaks, planting', 'leaf'],
          ['collections', 'Collections', 'Ten styles · 2,000 designs', 'sofa'],
          ['materials', 'Materials', '240 finishes · Pipette', 'paint'],
          ['multi', 'Organise', 'Group, align, templates', 'layers'],
          ['household', 'Household', 'Residents and pets', 'people'],
          ['sky', 'World', 'Setting, weather, time', 'sun'],
          ['relax', 'Relax', 'Explore and interact', 'eye'],
          ['camera', 'Photography', 'Lens and video tours', 'camera'],
          ['gallery', 'My gallery', 'Versions and rooms', 'heart'],
          ['share', 'Share a home', 'Send an editable copy', 'save'],
        ]
          .map((args) => option(...args))
          .join('') +
        '</div>',
    );
  }
  function drawing() {
    const f = level();
    dialog(
      'Draw & build',
      '<p>Choose a floor, set its height, then draw in plan view. A room follows the corners you tap.</p>' +
        select('storey', 'Floor', ['Basement', 'Ground', 'Second', 'Third'], f + 1) +
        range('storeyHeight', 'Height', Math.round(rise(plot(), f) * 100), 180, 550, 5, ' cm') +
        row(button('floorApply', 'Set floor & height', true)) +
        select(
          'wallStyle',
          'Wall',
          items.slice(0, 6).map((i) => i.name),
          wallStyle,
        ) +
        select(
          'deckStyle',
          'Flooring',
          items.slice(24, 32).map((i) => i.name),
          deckStyle,
        ) +
        select('roofStyle', 'Cover', ['Flat roof', 'Glass roof', 'Ceiling only'], roofStyle) +
        row(...[0, 1, 2, 7].map((i) => button('draw:' + i, names[i], i === 2))) +
        '<hr>' +
        row(
          button('find:stairs', 'Stairs'),
          button('find:loft', 'Lofts'),
          button('find:landing', 'Split level'),
          button('find:workshop', 'Custom furniture'),
        ) +
        '<p>For a loft, place a deck or landing and set the lift on furniture to match. Combine Workshop parts, then group them in Organise.</p>',
    );
  }
  function landscaping() {
    dialog(
      'Landscape',
      landPalette() +
        select('brush', 'Brush', brushes, brush) +
        range('radius', 'Radius', radius, 1, 7, 0.5, ' m') +
        range('power', 'Strength', power, 1, 24, 1, '') +
        range('flat', 'Flatten to', flat, -4, 5, 0.25, ' m') +
        row(button('sculpt', 'Paint terrain', true)) +
        '<p>Drag to brush. Water cuts into the ground. Each stroke is one undo step.</p><hr>' +
        select(
          'paving',
          'Surface',
          items.slice(208, 220).map((i) => i.name),
          pathType,
        ) +
        range('pathWidth', 'Width', pathWidth, 25, 250, 5, '%') +
        row(...[3, 4, 5, 6].map((i) => button('draw:' + i, names[i]))) +
        row(
          button('find:bridge', 'Bridges'),
          button('find:reeds', 'Reeds'),
          button('find:waterfall', 'Waterfalls'),
          button('find:retaining', 'Retaining walls'),
          button('find:infinity', 'Pools'),
          button('find:kitchen', 'Outdoor kitchen'),
        ),
    );
  }
  function formSettings(k) {
    feature = k;
    const [name, tip, width, height] = forms[k];
    const line = linear(k);
    dialog(
      name,
      '<p>' +
        (line
          ? 'Tap the start and each bend. Choose Finish to carve the whole ' + name.toLowerCase() + '.'
          : tip + '. Tap again to add another.') +
        ' The land stays editable. Each feature is one undo step.</p>' +
        range(
          'formWidth',
          k === 0 ? 'Width' : 'Radius',
          width,
          k === 0 ? 2 : 3,
          k === 0 ? 9 : 11,
          0.5,
          ' m',
        ) +
        range(
          'formHeight',
          [0, 2, 5].includes(k) ? 'Depth' : 'Height',
          height,
          0.5,
          [0, 2, 5].includes(k) ? 2.7 : 6,
          0.1,
          ' m',
        ) +
        '<label>Protect foundations <input type="checkbox" id="protect" checked></label>' +
        row(
          button('terrain', 'Landscape'),
          button('startForm', line ? 'Draw ' + name.toLowerCase() : 'Place ' + name.toLowerCase(), true),
        ),
    );
  }
  let protect = true;
  function shape(points) {
    const land = shapeLand(plot().land, feature, points, span, relief);
    return protect ? followTerrain(plot(), land) : { ...plot(), land };
  }
  function finishForm() {
    if (path.length < 2) return note('Tap at least two points to draw the route');
    const next = shape(path);
    if (write(next, 'landscape')) {
      preview = null;
      path = [];
      hover = null;
      context();
      note(forms[feature][0] + ' created · Undo to restore');
    }
  }
  function previewPath() {
    preview = path.length > 1 ? shape(path) : null;
    world.setPlot(preview || plot());
    context();
  }
  function readDrawing() {
    if ($('storey')) {
      wallStyle = +$('wallStyle').value;
      roofStyle = +$('roofStyle').value;
      deckStyle = +$('deckStyle').value;
    }
    if ($('paving')) {
      pathType = +$('paving').value;
      pathWidth = +$('pathWidth').value;
    }
  }
  function floorApply() {
    const f = +$('storey').value - 1,
      heights = plot().rise?.slice() || [300, 300, 300, 300];
    readDrawing();
    const h = +$('storeyHeight').value;
    if (h !== heights[f + 1]) {
      heights[f + 1] = h;
      write({ ...plot(), rise: heights }, 'build');
    }
    api.floor(f);
  }
  function sky() {
    const p = plot(),
      w = world.climate,
      v = Math.floor(w.minute);
    dialog(
      'World & weather',
      forecastCard(w) +
        select('weather', 'Weather', weatherNames, weatherMode(p)) +
        range('clock', 'Time', v, 0, 1439) +
        select('pace', 'Day length', speeds, clockMode(p)) +
        select('season', 'Season', seasons, p.season || 0) +
        select('site', 'Location', sites, p.site || 0) +
        ((p.household?.length || 0) < householdLimit
          ? select('pet', 'Extra companion', ['None', 'Dog', 'Cat'], p.pet || 0)
          : '') +
        row(button('household', 'Household'), button('applyWorld', 'Apply world', true)) +
        '<p>Automatic weather changes with the season and location. Try winter for snowstorms. Hold time to keep the light just where you like it.</p>',
    );
    $('clock').nextElementSibling.textContent = timeLabel(v);
  }
  function collections() {
    dialog(
      'Design collections',
      '<p>Browse matching pieces or use a collection to restyle the selected room. Draw a room or select a group first for a smaller area.</p>' +
        row(button('style:-1', 'Show all styles'), button('find:essentials', 'Small details')) +
        styles
          .map(
            (s, j) =>
              '<div class="scheme">' +
              button(
                'style:' + j,
                '<span>' +
                  s +
                  '</span><i>' +
                  schemes[j].map((c) => '<b style="background:' + hex(c) + '"></b>').join('') +
                  '</i>',
              ) +
              button('applyStyle:' + j, 'Restyle') +
              '</div>',
          )
          .join(''),
    );
  }
  function subset() {
    if (ids.length) return ids;
    const p = api.selected(),
      obj = plot().items[p];
    if (obj?.g) return plot().items.flatMap((q, j) => (q.g === obj.g ? [j] : []));
    if (!obj)
      return plot().items.flatMap((q, j) =>
        q.f === level() && items[q.i].category !== 'Garden' && items[q.i].category !== 'Landscape' ? [j] : [],
      );
    const slab = plot().items.find(
      (q) =>
        q.f === obj.f && q.plan && floor(q.i) && insideLoop({ x: obj.x / 100, z: obj.z / 100 }, footprint(q)),
    );
    if (slab) {
      const loop = footprint(slab);
      return plot().items.flatMap((q, j) =>
        q.f === obj.f && (q === slab || insideLoop({ x: q.x / 100, z: q.z / 100 }, loop)) ? [j] : [],
      );
    }
    return [p];
  }
  function restyle(n) {
    const affected = subset();
    if (!affected.length)
      return dialog('Empty selection', '<p>Choose a furnished floor or a group to restyle first.</p>');
    const palette = schemes[n];
    dialog(
      styles[n],
      '<p>Restyle ' +
        affected.length +
        ' pieces together? Undo restores the previous design.</p>' +
        row(button('confirmStyle:' + n, 'Apply collection', true)),
    );
  }
  function applyStyle(n) {
    const affected = new Set(subset()),
      colors = schemes[n];
    const next = plot().items.map((p, id) => {
      if (!affected.has(id)) return p;
      const item = items[p.i],
        q = { ...p };
      delete q.detail;
      delete q.m;
      if (item.style != null) {
        q.i = 320 + n * 200 + item.type * 5 + item.format;
        q.c = -1;
      } else q.c = colors[wall(p.i) ? 1 : floor(p.i) || roof(p.i) ? 0 : p.i % 4];
      return q;
    });
    modal.close();
    cancel();
    write({ ...plot(), items: next }, 'paint');
  }
  function finishDialog() {
    const p = api.current();
    const parts = p ? model(p.i, p.c) : [];
    const used = new Set(parts.map((v, j) => channel(v, p, j)));
    const colorButtons = (colors) =>
      colors
        .map(
          (v) =>
            '<button data-action="finish:' +
            v +
            '" class="swatch sample' +
            Math.floor((v - 1) / 20) +
            ' ' +
            (material === v ? 'active' : '') +
            '" style="background-color:' +
            hex(tones[(v - 1) % 20]) +
            '" aria-label="' +
            families[Math.floor((v - 1) / 20)] +
            ' ' +
            v +
            '"></button>',
        )
        .join('');
    const family = Math.floor((material - 1) / 20);
    dialog(
      'Material library',
      (p ? '<div class="preview"></div>' : '') +
        select(
          'part',
          'Component',
          [
            ...channels.map((label, j) => (used.has(j) || !p ? label : label + ' · unused')),
            'Individual part',
          ],
          part,
        ) +
        (part === 6 ? range('detail', 'Part', detail + 1, 1, Math.max(1, parts.length)) : '') +
        select('finishFamily', 'Surface', families, family) +
        '<div class="colors">' +
        colorButtons(tones.map((_, i) => 1 + family * 20 + i)) +
        '</div>' +
        row(
          button('paintFinish', 'Paint by touch', true),
          button('sample', 'Eyedropper'),
          button('pin', 'Save swatch'),
        ) +
        (p
          ? row(button('applyFinish', 'Apply to piece', true), button('clearFinish', 'Restore component'))
          : '') +
        (palette.length
          ? '<hr><b>Saved swatches</b><div class="colors">' + colorButtons(palette) + '</div>'
          : '') +
        '<p>Choose Individual part and paint by touch to finish exactly the surface you tap. Use the eyedropper to copy a piece’s complete finish.</p>',
    );
    previewFinish();
  }
  function previewFinish() {
    const p = api.current();
    if (!p) return;
    detail = Math.min(detail, model(p.i, p.c).length - 1);
    finishEdit(setFinish(p, part === 6 ? 6 + detail : part, material));
  }
  function selectedSet(hit) {
    const p = plot().items[hit];
    const indices = p.g ? plot().items.flatMap((q, j) => (p.g === q.g ? [j] : [])) : [hit];
    ids = ids.includes(hit) ? ids.filter((j) => !indices.includes(j)) : [...new Set([...ids, ...indices])];
    world.markSet(ids);
    context();
  }
  function layout() {
    const list = ids.map((i) => plot().items[i]);
    const actions = [
      ['group', 'Group'],
      ['ungroup', 'Ungroup'],
      ['move', 'Move'],
      ['copy', 'Copy'],
      ['mirror', 'Mirror'],
      ['rotate', 'Rotate'],
      ['alignX', 'Align X'],
      ['alignZ', 'Align Z'],
      ['spaceX', 'Space X'],
      ['spaceZ', 'Space Z'],
      ['style', 'Restyle'],
      ['template', 'Save template'],
      ['remove', 'Delete'],
    ];
    dialog(
      'Organise · ' + list.length + ' selected',
      '<p>Tap objects in the scene to toggle them. A grouped object selects the whole set. Align and space use the world axes.</p>' +
        row(
          button('backSelect', 'Select in scene', true),
          button('allLevel', 'Select floor'),
          button('boxSelect', 'Select rectangle'),
        ) +
        (list.length ? row(...actions.map(([a, title]) => button('arrange:' + a, title))) : '') +
        row(button('gallery', 'Open templates')),
    );
  }
  function organise(action) {
    const list = ids.map((i) => plot().items[i]);
    if (action === 'style') return collections();
    if (action === 'template') return keep('template');
    if (['move', 'copy'].includes(action)) {
      payload = list;
      replaceIds = action === 'move' ? ids.slice() : [];
      modal.close();
      mode = 'stamp';
      context();
      return;
    }
    const group = groupId(plot().items);
    let points;
    if (action === 'group') points = list.map((p) => ({ ...p, g: group }));
    else if (action === 'ungroup') points = list.map(({ g, ...p }) => p);
    else points = arrange(list, action);
    const next = plot().items.slice();
    ids.forEach((id, j) => (next[id] = points[j]));
    if (action === 'remove') for (const i of [...ids].sort((a, b) => b - a)) next.splice(i, 1);
    modal.close();
    if (write({ ...plot(), items: next }, action === 'remove' ? null : 'build')) {
      if (action === 'remove') cancel();
      else world.markSet(ids);
    }
  }
  function paste(p) {
    const g = groupId(plot().items);
    const pieces = centerOn(payload, p).map((q) => (replaceIds.length ? q : { ...q, g }));
    const next = plot().items.slice();
    if (replaceIds.length) replaceIds.forEach((id, j) => (next[id] = pieces[j]));
    else next.push(...pieces);
    if (write({ ...plot(), items: next }, 'build', replaceIds.length ? 0 : 1)) cancel();
  }
  const stamp = (pieces, action) => {
    if (!pieces.length) {
      note('Draw a longer line or enclose a larger area');
      return false;
    }
    const g = groupId(plot().items);
    const construction = action === 'build' && api.assist() && !level();
    if (construction) {
      const height = foundationHeight(plot(), path, level());
      pieces = pieces.map((q) => ({ ...q, y: q.y + height }));
    }
    const next = { ...plot(), items: plot().items.concat(pieces.map((p) => ({ ...p, g }))) };
    return write(construction ? grade(next, pieces) : next, action, 1);
  };
  function finishPath() {
    let points = path.slice();
    if (drawType === 2) {
      if (stamp(enclose(points, wallStyle, level(), [35, 36, -1][roofStyle], 24 + deckStyle), 'build'))
        cancel();
      return;
    }
    if (points.length === 3) points = arc(...points);
    if (drawType === 7) {
      note(length(points[0], points[1]).toFixed(2) + ' m');
      path = [];
      return;
    }
    const pieces = [];
    for (let i = 1; i < points.length; i++) {
      const type = drawType < 2 ? wallStyle : drawType === 5 ? 233 : drawType === 6 ? 280 : 208 + pathType;
      const seq = run(
        points[i - 1],
        points[i],
        type,
        drawType < 2 ? level() : 0,
        drawType < 2 ? 100 : pathWidth,
      );
      if (type === 233)
        for (const p of seq) {
          p.r = (p.r + 90) % 360;
          const w = p.w;
          p.w = pathWidth;
          p.d = w;
        }
      pieces.push(...seq);
    }
    stamp(pieces, drawType < 2 ? 'build' : 'landscape');
    path = [];
    context();
  }
  function point(x, y) {
    const pos =
      mode === 'terrain' || mode === 'form' || (!level() && plot().land)
        ? world.terrain(x, y)
        : world.project(x, y, baseY(plot(), level()));
    if (!pos || Math.abs(pos.x) > 20 || Math.abs(pos.z) > 20) return null;
    const snap = api.grid() ? 1 : 0.05;
    const at = { x: Math.round(pos.x / snap) * snap, z: Math.round(pos.z / snap) * snap };
    if (mode === 'draw' && drawType <= 2 && api.assist())
      return drawSnap(at, path, plot(), level(), drawType === 2, innerWidth < 700 ? 0.55 : 0.38);
    return at;
  }
  function stroke(x, y, end = false) {
    const pt = point(x, y);
    if (pt && (!anchor || length(anchor, pt) > (brush >= 13 ? radius * 0.84 : 0.31))) {
      const next = preview || plot();
      if (brush >= 13) {
        const pieces = plant(pt, brush, radius);
        if (next.items.length + pieces.length <= 1200)
          preview = { ...next, items: next.items.concat(pieces) };
      } else {
        // Fill gaps between pointer events so quick strokes stay continuous.
        const steps = anchor ? Math.ceil(length(anchor, pt) / Math.min(0.67, radius * 0.5)) : 1;
        let land = next.land;
        for (let i = 1; i <= steps; i++) {
          const at = anchor
            ? { x: anchor.x + ((pt.x - anchor.x) * i) / steps, z: anchor.z + ((pt.z - anchor.z) * i) / steps }
            : pt;
          land = sculpt(land, at, brush, radius, power, flat);
        }
        preview = api.assist() ? followTerrain(plot(), land) : { ...next, land };
      }
      anchor = pt;
      if (preview) world.setPlot(preview);
    }
    if (end) {
      const p = preview;
      preview = anchor = null;
      if (p && !write(p, 'landscape', brush >= 13 ? 1 : 0)) world.setPlot(plot());
      if (!p) note('Keep your brush inside the plot');
    }
  }
  function tap(x, y) {
    if (mode === 'terrain') {
      stroke(x, y, true);
      return;
    }
    const pt = point(x, y);
    if (mode === 'form') {
      if (!pt) return note('Choose a spot inside the property');
      if (!linear(feature)) {
        if (write(shape([pt]), 'landscape')) note(forms[feature][0] + ' placed · Undo to restore');
        return;
      }
      if (path.length && length(path.at(-1), pt) < 0.25) return;
      path.push(pt);
      hover = null;
      previewPath();
      if (path.length >= 64) finishForm();
      return;
    }
    if (mode === 'draw' || mode === 'box' || mode === 'stamp') {
      if (!pt) return note('Choose a spot inside the property');
      if (mode === 'stamp') return paste(pt);
      if (path.length && length(pt, path.at(-1)) < 0.16) return;
      if (drawType === 2 && mode === 'draw' && path.length >= 3 && length(pt, path[0]) < 0.24)
        return finishPath();
      path.push(pt);
      hover = null;
      if (mode === 'box' && path.length === 2) {
        const [a, b] = path;
        ids = plot().items.flatMap((q, j) =>
          q.f === level() &&
          (q.x / 100 - a.x) * (q.x / 100 - b.x) <= 0 &&
          (q.z / 100 - a.z) * (q.z / 100 - b.z) <= 0
            ? [j]
            : [],
        );
        mode = 'multi';
        path = [];
        world.markSet(ids);
        context();
        return;
      }
      if (
        mode === 'draw' &&
        (drawType === 2 ? path.length >= 64 : path.length >= ([1, 4, 5, 6].includes(drawType) ? 3 : 2))
      )
        finishPath();
      context();
      return;
    }
    const hit = world.hit(x, y);
    if (!hit) return;
    const p = plot().items[hit.id];
    if (mode === 'multi') return selectedSet(hit.id);
    if (mode === 'sample') {
      source = p;
      mode = 'transfer';
      context();
      cue();
      return;
    }
    const next = plot().items.slice();
    if (mode === 'transfer') {
      const q = { ...p, c: source.c };
      delete q.m;
      delete q.detail;
      if (source.m) q.m = source.m;
      if (source.detail && source.i === p.i) q.detail = source.detail;
      next[hit.id] = q;
    } else if (mode === 'finish') next[hit.id] = setFinish(p, part === 6 ? 6 + hit.part : part, material);
    else return;
    write({ ...plot(), items: next }, 'paint');
  }

  async function gallery() {
    const uid = owner();
    dialog('My gallery', '<p>Reading this device…</p>');
    const node = $('heading');
    try {
      const entries = await library(uid);
      if (owner() !== uid || !node.isConnected || !modal.open) return;
      history = entries;
      dialog(
        'My gallery',
        row(button('keep', 'Save snapshot', true), button('share', 'Share home')) +
          '<p>These copies stay in this browser under the current profile, up to its storage limit. Save a file to take a design elsewhere.</p>' +
          (history.length
            ? history
                .map(
                  (v, i) =>
                    '<article class="snapshot"><img alt="" src="' +
                    esc(v.image) +
                    '"><b>' +
                    esc(v.name) +
                    '</b><small>' +
                    new Date(v.created).toLocaleString() +
                    ' · ' +
                    v.kind +
                    '</small>' +
                    row(
                      v.kind === 'template'
                        ? button('insert:' + i, 'Place set', true)
                        : button('recall:' + i, 'Restore', true) + button('compare:' + i, 'Compare'),
                      button('forget:' + i, 'Delete'),
                    ) +
                    '</article>',
                )
                .join('')
            : '<p>Save a snapshot here, or use Organise to save a reusable selection.</p>'),
      );
    } catch {
      dialog('Storage unavailable', '<p>Download a design file from My homes to keep this version.</p>');
    }
  }
  async function keep(kind) {
    const uid = owner();
    const name = $('copyName')?.value.trim() || plot().name;
    if (kind === 'template' && !ids.length) return;
    const data = kind === 'template' ? ids.map((j) => plot().items[j]) : plot();
    world.markSet([]);
    world.grid(false);
    world.select(-1);
    const image = world.capture(512, 'image/webp');
    world.grid(api.grid() && !photo());
    world.markSet(ids);
    world.select(api.selected());
    try {
      await library(uid, 'add', { kind, name, image, data });
      if (uid === owner() && modal.open) gallery();
    } catch {
      dialog('Could not save a copy', '<p>Check available space or export this design from My homes.</p>');
    }
  }
  function compare(v) {
    world.markSet([]);
    world.select(-1);
    world.grid(false);
    const after = world.capture(800, 'image/webp');
    const current = plot();
    let before;
    try {
      world.setPlot(v.data);
      before = world.capture(800, 'image/webp');
    } finally {
      world.setPlot(current);
      world.markSet(ids);
      world.select(api.selected());
      world.grid(api.grid() && !photo());
    }
    dialog(
      'Before & after',
      '<div class="comparison"><figure><img src="' +
        before +
        '"><figcaption>' +
        esc(v.name) +
        '</figcaption></figure><figure><img src="' +
        after +
        '"><figcaption>Current design</figcaption></figure></div>' +
        row(button('gallery', 'Back to gallery')),
    );
  }
  function camera() {
    const lens = world.lens;
    dialog(
      'Photography & tours',
      range('focal', 'Field of view', lens.focal, 19, 82, 1, '°') +
        range('aperture', 'Lens blur', lens.aperture, 0, 22) +
        range('focusDistance', 'Focus', lens.focus, 1, 80, 0.5, ' m') +
        range('exposure', 'Exposure', lens.exposure, 45, 170, 1, '%') +
        select('photoSize', 'PNG width', ['Screen', '1920 px', '3840 px'], photoSize) +
        row(button('applyLens', 'Use lens', true), button('resetLens', 'Reset lens')) +
        '<hr><p>Set two or more camera positions for a guided tour, or leave the path empty for an automatic orbit. You can mark views while walking.</p>' +
        range('duration', 'Duration', seconds, 8, 90, 1, ' s') +
        row(button('mark', 'Add view · ' + world.marks), button('clearMarks', 'Clear views')) +
        row(
          button('tour', 'Play tour', true),
          window.MediaRecorder && $('view').captureStream ? button('record', 'Record video') : '',
        ) +
        row(button('gallery', 'Gallery'), button('keep', 'Save snapshot')),
    );
  }
  function useLens() {
    if ($('focal')) {
      Object.assign(world.lens, {
        focal: +$('focal').value,
        aperture: +$('aperture').value,
        focus: +$('focusDistance').value,
        exposure: +$('exposure').value,
      });
      seconds = +$('duration').value;
      photoSize = +$('photoSize').value;
    }
    modal.close();
    if (!photo()) api.togglePhoto();
    world.refresh();
  }
  function startTour(video) {
    useLens();
    if (walk()) api.toggleWalk();
    if (video) {
      try {
        const stream = $('view').captureStream(30);
        const recorder = new MediaRecorder(stream, { videoBitsPerSecond: 8000000 });
        const chunks = [];
        recorder.ondataavailable = (e) => {
          if (e.data.size) chunks.push(e.data);
        };
        const uid = owner();
        recorder.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          if (uid !== owner() || !chunks.length) return;
          api.platform.track('photo');
          const url = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType }));
          api.download(url, recorder.mimeType.includes('mp4') ? 'Haven.mp4' : 'Haven.webm');
          setTimeout(() => URL.revokeObjectURL(url), 3000);
        };
        recorder.start();
        record = recorder;
      } catch {
        note('Video capture is unavailable in this browser');
        return;
      }
    }
    tour = true;
    world.setTour(seconds);
    $('photo').innerHTML = button('stopTour', video ? 'Finish recording' : 'End tour', true);
  }
  function stopTour() {
    if (!tour) return;
    tour = false;
    world.setTour(0);
    if (record && record.state !== 'inactive') record.stop();
    record = null;
    refreshPhoto();
  }
  function relax() {
    const list = plot()
      .items.flatMap((p, id) => {
        const a = interaction(p.i);
        if (!a) return [];
        const what =
          a === 'Window' || a === 'Door'
            ? (p.v & 1 ? 'Close ' : 'Open ') + a.toLowerCase()
            : a === 'Lamp' || a === 'Fire'
              ? p.l === 0
                ? 'Light'
                : 'Extinguish'
              : a === 'Stereo'
                ? p.v & 1
                  ? 'Stop music'
                  : 'Play music'
                : a;
        return [
          {
            id,
            title: a === 'TV' ? (p.v & 1 ? 'Turn off TV' : 'Turn on TV') : activityLabel(p) || what,
            detail: items[p.i].name + ' · ' + (p.f < 0 ? 'Basement' : 'Floor ' + (p.f + 1)),
            order: [
              'Sit',
              'Lie down',
              'Swim',
              'Enjoy view',
              'Watch fish',
              'Stereo',
              'Fire',
              'Door',
              'Window',
              'Lamp',
            ].indexOf(a),
          },
        ];
      })
      .sort((a, b) => a.order - b.order);
    dialog(
      'Relax mode',
      row(
        button('wander', pose ? 'Stand up' : 'Free walk', true),
        button('sky', 'World'),
        button('household', 'Household'),
      ) +
        '<p>Hold the pad or WASD to walk. Drag to look around. Tap residents, pets and furnishings or aim and press E. Choose a spot below to jump there.</p>' +
        list.map((v) => option('use:' + v.id, v.title, v.detail, 'eye')).join(''),
    );
  }
  let cabin;
  const storeyName = (f) => (f === -1 ? 'Basement' : 'Floor ' + (f + 1));
  const liftAt = (f) =>
    plot().items.findIndex((q) => q.i === 2320 && q.f === f && q.x === cabin.x && q.z === cabin.z);
  function elevator(p) {
    cabin = p;
    dialog(
      'Glass elevator',
      '<p>Choose a destination. A new stop adds a matching elevator at the same position on that floor.</p>' +
        [2, 1, 0, -1]
          .map((f) =>
            option(
              'ride:' + (f + 1),
              storeyName(f),
              f === p.f ? 'Board here' : liftAt(f) < 0 ? 'Add stop and ride' : 'Ride here',
              'layers',
              f === p.f,
            ),
          )
          .join(''),
    );
  }
  function ride(f) {
    modal.close();
    if (!plot().items.includes(cabin)) return;
    let id = liftAt(f);
    if (id === -1) {
      const loc = settle(plot(), { ...cabin, f, y: 0 }, -1, { align: false });
      if (loc.blocked || loc.p.x !== cabin.x || loc.p.z !== cabin.z)
        return note('Clear space here on ' + storeyName(f));
      id = plot().items.length;
      const next = { ...plot(), items: [...plot().items, loc.p] };
      if (!write(grade(next, [loc.p]), 'build', 1)) return;
    }
    api.floor(f);
    if (!photo()) api.togglePhoto();
    if (!walk()) api.toggleWalk();
    world.experience(id);
    cue('lift');
    pose = '';
    note(storeyName(f) + (world.player()?.cabin != null ? ' · Add a floor outside the lift to exit' : ''));
    refreshPhoto();
  }
  function use(id) {
    const p = plot().items[id];
    if (!p) return;
    const kind = interaction(p.i);
    if (!kind) return;
    if (kind === 'Ride elevator') return elevator(p);
    modal.close();
    if (
      kind === 'TV' ||
      (items[p.i].action && ['Bowl', 'Garage', 'Rotor', 'Screen', 'Disco', 'Stereo'].includes(kind))
    ) {
      const next = plot().items.slice();
      next[id] = { ...p, v: (p.v || 0) ^ 1 };
      if (
        write(
          { ...plot(), items: next },
          null,
          0,
          walk() ? -1 : id,
          kind === 'Bowl' && next[id].v & 1 ? 'bowl' : 'turn',
        )
      ) {
        world.playFixture(id);
        note(
          items[p.i].name +
            ' · ' +
            (kind === 'Bowl'
              ? next[id].v & 1
                ? 'Strike!'
                : 'Ready'
              : kind === 'Garage'
                ? next[id].v & 1
                  ? 'Open'
                  : 'Closed'
                : Boolean(next[id].v & 1) !== (kind === 'Screen')
                  ? 'On'
                  : 'Off'),
        );
      }
      return;
    }
    if (!photo()) api.togglePhoto();
    if (!walk()) api.toggleWalk();
    if (['Lamp', 'Fire', 'Door', 'Window', 'Stereo'].includes(kind)) {
      const next = plot().items.slice();
      next[id] = isLight(p.i) ? { ...p, l: p.l === 0 ? 100 : 0 } : { ...p, v: (p.v || 0) ^ 1 };
      if (!write({ ...plot(), items: next }, null, 0, -1, kind === 'Door' ? 'door' : 'turn')) return;
      note(
        items[p.i].name +
          ' · ' +
          (isLight(p.i)
            ? next[id].l
              ? 'On'
              : 'Off'
            : kind === 'Stereo'
              ? next[id].v & 1
                ? 'Playing'
                : 'Off'
              : next[id].v & 1
                ? weatherWindow(next[id], world.climate.kind) === next[id]
                  ? 'Open'
                  : 'Opens when the weather clears'
                : 'Closed'),
      );
    } else {
      world.experience(id);
      pose = kind;
      note(kind + ' · Drag to look around');
      refreshPhoto();
    }
  }
  function controls() {
    if (!mode) return '';
    if (mode === 'form') {
      const msg = linear(feature) ? (path.length ? 'Tap a bend' : 'Tap start') : forms[feature][1];
      return (
        '<b class="tool-tip">' +
        forms[feature][0] +
        ' · ' +
        msg +
        '</b>' +
        (linear(feature)
          ? (path.length >= 2 ? button('finishForm', 'Finish', true) : '') +
            (path.length ? button('backForm', 'Back') : '')
          : '') +
        button('terrain', 'Landscape')
      );
    }
    const text =
      mode === 'terrain'
        ? brushes[brush] + ' · ' + radius + ' m'
        : mode === 'multi'
          ? ids.length + ' selected'
          : mode === 'draw'
            ? tips[drawType]
            : mode === 'stamp'
              ? 'Tap to place ' + payload.length + ' pieces'
              : mode === 'box'
                ? 'Tap opposite corners'
                : mode === 'sample'
                  ? 'Tap a finish to copy'
                  : mode === 'transfer'
                    ? 'Tap to transfer finish'
                    : 'Tap to paint ' + families[Math.floor((material - 1) / 20)];
    return (
      '<b class="tool-tip">' +
      text +
      '</b>' +
      (mode === 'multi'
        ? button('layout', 'Organise', true)
        : mode === 'terrain'
          ? button('terrain', 'Brush')
          : mode === 'draw'
            ? row(drawType === 2 ? button('finishPath', 'Finish', true) : '', button('lastPoint', 'Back'))
            : mode === 'finish'
              ? button('materials', 'Finish')
              : '')
    );
  }
  function overlay(ctx) {
    if (!mode) return;
    const project = (p) =>
      world.screen(
        p.x,
        (level() ? baseY(plot(), level()) : elevation((preview || plot()).land, p.x, p.z)) + 0.14,
        p.z,
      );
    ctx.save();
    ctx.lineWidth = 2;
    ctx.fillStyle = '#fff9d9';
    ctx.strokeStyle = '#33624b';
    ctx.font = 'bold 13px Nunito';
    ctx.textAlign = 'center';
    if (mode === 'stamp' && hover) {
      for (const p of centerOn(payload, hover)) {
        const a = world.screen(p.x / 100, baseY(plot(), p.f) + 0.1, p.z / 100);
        if (!a) continue;
        ctx.beginPath();
        ctx.arc(...a, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
    if (mode === 'form') {
      const pts = hover ? [...path, hover] : path;
      if (linear(feature) && pts.length > 1) {
        const line = route(pts).map(project).filter(Boolean);
        if (line.length) {
          ctx.beginPath();
          ctx.lineJoin = ctx.lineCap = 'round';
          for (const pt of line) ctx.lineTo(...pt);
          const first = pts[0],
            w = world.screen(first.x + 1, 0, first.z),
            v = world.screen(first.x, 0, first.z);
          ctx.lineWidth =
            w && v ? Math.max(5, span * Math.hypot(w[0] - v[0], w[1] - v[1]) * (feature === 0 ? 1 : 2)) : 10;
          ctx.strokeStyle = forms[feature][4];
          ctx.globalAlpha = 0.38;
          ctx.stroke();
          ctx.globalAlpha = 1;
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 5]);
          ctx.strokeStyle = '#fff6c5';
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }
      ctx.strokeStyle = '#154839';
      ctx.lineWidth = 2;
      for (const pt of pts) {
        const pos = project(pt);
        if (!pos) continue;
        ctx.beginPath();
        ctx.arc(...pos, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
    if ((mode === 'terrain' || mode === 'form') && hover) {
      const r = mode === 'terrain' ? radius : feature === 0 ? span / 2 : span;
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const x = hover.x + Math.sin((i * Math.PI) / 24) * r,
          z = hover.z + Math.cos((i * Math.PI) / 24) * r;
        const pos = world.screen(x, elevation((preview || plot()).land, x, z), z);
        if (pos) ctx.lineTo(...pos);
      }
      ctx.stroke();
      ctx.globalAlpha = 0.19;
      ctx.fill();
    }
    if (mode === 'draw' || mode === 'box') {
      if (mode === 'draw' && drawType < 3) {
        for (const q of plot().items)
          if (q.f === level() && q.plan && floor(q.i)) {
            const outline = footprint(q);
            const area =
              Math.abs(
                outline.reduce(
                  (a, v, i) =>
                    a + v.x * outline[(i + 1) % outline.length].z - v.z * outline[(i + 1) % outline.length].x,
                  0,
                ),
              ) * 0.5;
            const center = project({ x: q.x / 100, z: q.z / 100 });
            if (center) {
              ctx.fillStyle = '#244737dc';
              ctx.fillRect(center[0] - 42, center[1] - 12, 84, 24);
              ctx.fillStyle = '#fff9d9';
              ctx.fillText(area.toFixed(1) + ' m²', center[0], center[1] + 4);
            }
          }
      }
      if (hover?.guide) {
        const pos = project(hover);
        if (pos) {
          ctx.fillStyle = '#175343';
          ctx.fillRect(pos[0] - 47, pos[1] - 40, 94, 23);
          ctx.fillStyle = '#fff5bd';
          ctx.fillText(hover.guide, pos[0], pos[1] - 24);
          ctx.beginPath();
          ctx.arc(...pos, 10, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      const pts = hover ? [...path, hover] : path.slice();
      if (mode === 'box' && pts.length === 2) {
        const [a, b] = pts;
        pts.splice(0, 2, a, { x: b.x, z: a.z }, b, { x: a.x, z: b.z }, a);
      }
      if (drawType === 2 && mode === 'draw' && pts.length > 2) pts.push(pts[0]);
      const curve = mode === 'draw' && [1, 4, 5, 6].includes(drawType) && pts.length === 3;
      const points = curve ? arc(...pts) : pts;
      ctx.beginPath();
      for (const p of points) {
        const a = project(p);
        if (a) ctx.lineTo(...a);
      }
      ctx.stroke();
      for (const [i, p] of pts.entries()) {
        const a = project(p);
        if (!a) continue;
        ctx.beginPath();
        ctx.arc(...a, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (!i) continue;
        const b = project(pts[i - 1]);
        if (!b) continue;
        const x = (a[0] + b[0]) / 2,
          y = (a[1] + b[1]) / 2 - 12;
        ctx.fillStyle = '#244737';
        ctx.fillRect(x - 33, y - 11, 66, 21);
        ctx.fillStyle = '#fff9d9';
        ctx.fillText(length(pts[i - 1], p).toFixed(2) + ' m', x, y + 4);
      }
    }
    ctx.restore();
  }

  function actions(a, n) {
    if (household.actions(a, n)) return true;
    switch (a) {
      case 'studio':
        open();
        break;
      case 'blueprint':
        drawing();
        break;
      case 'floorApply':
        floorApply();
        modal.close();
        break;
      case 'landform':
        formSettings(n);
        break;
      case 'startForm':
        span = +$('formWidth').value;
        relief = +$('formHeight').value;
        protect = $('protect').checked;
        drawType = 8;
        begin('form', true);
        break;
      case 'finishForm':
        finishForm();
        break;
      case 'backForm':
        path.pop();
        hover = null;
        previewPath();
        break;
      case 'terrain':
        landscaping();
        break;
      case 'sculpt':
        brush = +$('brush').value;
        radius = +$('radius').value;
        power = +$('power').value;
        flat = +$('flat').value;
        drawType = 3;
        begin('terrain', true);
        break;
      case 'draw':
        drawType = n;
        readDrawing();
        if ($('storey')) floorApply();
        begin('draw', true);
        break;
      case 'lastPoint':
        path.pop();
        context();
        break;
      case 'finishPath':
        finishPath();
        break;
      case 'sky':
        sky();
        break;
      case 'applyWorld': {
        const next = {
          ...plot(),
          site: +$('site').value,
          season: +$('season').value,
          weather: +$('weather').value,
          pace: +$('pace').value,
          pet: +($('pet')?.value || 0),
          clock: +$('clock').value,
        };
        next.light = hour(next.clock);
        const changed = next.site !== (plot().site || 0);
        modal.close();
        write(next, 'landscape');
        if (changed) world.horizon();
        break;
      }
      case 'collections':
        collections();
        break;
      case 'style':
        style = n;
        modal.close();
        api.browse(n);
        break;
      case 'applyStyle':
        restyle(n);
        break;
      case 'confirmStyle':
        applyStyle(n);
        break;
      case 'multi': {
        const j = api.selected();
        begin('multi');
        if (j >= 0) selectedSet(j);
        layout();
        break;
      }
      case 'layout':
        layout();
        break;
      case 'backSelect':
        modal.close();
        break;
      case 'boxSelect':
        begin('box');
        world.overhead();
        break;
      case 'allLevel':
        ids = plot().items.flatMap((p, j) => (p.f === level() ? [j] : []));
        world.markSet(ids);
        context();
        layout();
        break;
      case 'arrange':
        organise(n);
        break;
      case 'materials': {
        const p = api.current();
        if (p) {
          detail = 0;
          part = 0;
          material = finishAt(p, 0) || material;
        }
        finishDialog();
        break;
      }
      case 'finish':
        material = n;
        finishDialog();
        break;
      case 'pin':
        palette = palette.includes(material) ? palette.filter((v) => v !== material) : [material, ...palette];
        try {
          localStorage.setItem(stash, JSON.stringify(palette));
        } catch {}
        finishDialog();
        break;
      case 'sample':
        begin('sample');
        break;
      case 'paintFinish':
        begin('finish');
        break;
      case 'clearFinish':
      case 'applyFinish': {
        const p = api.current();
        if (p) {
          modal.close();
          api.alter(setFinish(p, part === 6 ? 6 + detail : part, a === 'clearFinish' ? 0 : material));
        }
        break;
      }
      case 'gallery':
        gallery();
        break;
      case 'keep':
        dialog(
          'New snapshot',
          '<p>Save a view and an editable copy in this browser.</p><div class="row"><input id="copyName" type="text" maxlength="32" aria-label="Snapshot name" value="' +
            esc(plot().name) +
            '">' +
            button('saveCopy', 'Save', true) +
            '</div>',
        );
        break;
      case 'saveCopy':
        keep('snapshot');
        break;
      case 'forget': {
        dialog(
          'Remove this copy?',
          '<p>' +
            esc(history[n].name) +
            ' will be removed from this browser. Your current design stays in place.</p>' +
            row(button('gallery', 'Cancel'), button('removeSnapshot:' + n, 'Delete copy', true)),
        );
        break;
      }
      case 'removeSnapshot': {
        const uid = owner();
        library(uid, 'remove', history[n])
          .then(() => {
            if (uid === owner() && modal.open) gallery();
          })
          .catch(() => note('Could not remove copy'));
        break;
      }
      case 'insert':
        begin('stamp');
        payload = history[n].data;
        context();
        break;
      case 'recall':
        if (validPlot(history[n]?.data)) {
          if (photo()) api.togglePhoto();
          replace(history[n].data);
        }
        break;
      case 'compare':
        compare(history[n]);
        break;
      case 'share':
        shareFile(plot())
          .then((v) => {
            modal.close();
            note(v ? 'File saved · Open it from My homes → Import plot' : 'Design shared');
          })
          .catch((e) => {
            if (e.name !== 'AbortError') note('Export your home from My homes');
          });
        break;
      case 'camera':
        camera();
        break;
      case 'applyLens':
        useLens();
        break;
      case 'resetLens':
        Object.assign(world.lens, { focal: 34, focus: 8, aperture: 0, exposure: 100 });
        camera();
        world.refresh();
        break;
      case 'mark':
        useLens();
        note('View ' + world.mark() + ' saved');
        break;
      case 'clearMarks':
        world.clearMarks();
        camera();
        break;
      case 'record':
      case 'tour':
        startTour(a === 'record');
        break;
      case 'stopTour':
        stopTour();
        break;
      case 'relax':
        relax();
        break;
      case 'wander':
        modal.close();
        if (!photo()) api.togglePhoto();
        if (!walk()) api.toggleWalk();
        else world.stand();
        pose = '';
        refreshPhoto();
        break;
      case 'ride':
        ride(n - 1);
        break;
      case 'use':
        use(n);
        break;
      default:
        return false;
    }
    return true;
  }
  function input(t) {
    if (household.input(t)) return true;
    if (t.id === 'part') {
      part = +t.value;
      finishDialog();
    } else if (t.id === 'finishFamily') {
      material = +t.value * 20 + ((material - 1) % 20) + 1;
      finishDialog();
    } else if (t.id === 'storey') {
      $('storeyHeight').value = Math.round(rise(plot(), +t.value - 1) * 100);
      $('storeyHeight').nextElementSibling.textContent = $('storeyHeight').value + ' cm';
    } else if (t.type === 'range' && !['music', 'effects', 'r', 'w', 'd', 'h', 'y', 'l'].includes(t.id)) {
      t.nextElementSibling.textContent =
        t.id === 'clock'
          ? timeLabel(+t.value)
          : t.value +
            ({
              radius: ' m',
              formWidth: ' m',
              formHeight: ' m',
              flat: ' m',
              pathWidth: '%',
              storeyHeight: ' cm',
              focal: '°',
              focusDistance: ' m',
              exposure: '%',
              duration: ' s',
            }[t.id] || '');
      if (t.id === 'detail') {
        detail = +t.value - 1;
        previewFinish();
      }
    } else return false;
    return true;
  }
  function tick(ctx, t, animate) {
    const dt = Math.min(0.45, t - (lastActive || t));
    lastActive = t;
    if (!world.animate(t, dt) && tour) stopTour();
    if (animate) world.weather(ctx, t);
    overlay(ctx);
  }
  return {
    actions,
    input,
    tap,
    clear,
    controls,
    reset,
    stroke,
    tick,
    use,
    stopTour,
    hover(x, y) {
      if (mode) hover = point(x, y);
    },
    abortStroke() {
      if (mode !== 'terrain') return;
      if (preview) world.setPlot(plot());
      preview = anchor = null;
    },
    stopPose() {
      pose = '';
    },
    get pose() {
      return pose;
    },
    get selection() {
      return ids.slice();
    },
    get mode() {
      return mode;
    },
    get style() {
      return style;
    },
    get photoWidth() {
      return [0, 1920, 3840][photoSize];
    },
  };
}
