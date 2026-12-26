import * as E from './economy.js';
import * as C from './city.js';
import { btn, ic, tile, portrait, art, row, bar } from './ui.js';
import { cash, pair } from './views.js';
import { cue } from './audio.js';
const { money, listing } = E;
export const roomNames = ['Kitchen', 'Bathroom', 'Lounge', 'Bedroom', 'Secret room'];
export function hands(s) {
  const v = s.city.live,
    h = listing(s);
  return [
    'Renovation tools',
    `<div class="toolsMenu">
 ${[
   ['walk', tile(9), 'Walk through', 'Search the house for three clues'],
   ['design', tile(11), 'Place furniture', '16 pieces · Move and rotate'],
   ['walls', tile(12, 'tools4'), 'Floor plan', 'Open rooms or rebuild walls'],
   [
     'styleHome',
     tile(3, 'tools4'),
     'Architectural style',
     v.style ? ['', 'Preservation', 'Modern'][v.style] : 'Restore or modernize',
   ],
   [
     'wash',
     tile(0, 'tools4'),
     'Wash driveway',
     v.clean & 1 ? 'Clean' : money(C.costOf(h, 'clean', 1)) + ' · 1 day',
     1,
   ],
   [
     'wash',
     tile(6, 'tools4'),
     'Scrub kitchen',
     v.clean & 2 ? 'Clean' : money(C.costOf(h, 'clean', 2)) + ' · 1 day',
     2,
   ],
   ['annex', art(0), 'Combine lots', v.annex ? 'Combined' : 'Buy adjacent land'],
   ['story', portrait(C.people[C.storyId(s)][1]), 'Client story', C.storyAt(s)[0]],
 ]
   .map(([a, img, title, info, i]) =>
     btn(
       a,
       img + '<b>' + title + '</b><small>' + info + '</small>',
       '',
       i ?? '',
       a === 'wash' && (v.clean & i || C.costOf(h, 'clean', i) > s.cash),
     ),
   )
   .join('')}
 </div>${cash(s)}`,
    pair(btn('office', 'Company', 'soft'), btn('close', 'Back to work', 'primary')),
  ];
}
export function architecture(s, kind) {
  const h = listing(s),
    site = s.city.live,
    land = kind === 'annex',
    fixed = site[kind];
  const other = listing(s, C.neighbor(h.i));
  return [
    land ? 'Combine lots' : 'Architectural style',
    cash(s) +
      (land
        ? `<p>The adjoining parcel at ${other.address} is available. Buy the land for an orchard or include the house to create a two-home property. This project improves both blocks.</p>`
        : `<p>Built in ${h.year}. Preserving pre-1960 details tends to earn more, while recent homes suit modern finishes. The choice is permanent.</p>`) +
      (land && !s.project.jobs[15]
        ? btn('briefJob', 'Repair structure first', 'primary full', 15)
        : [1, 2]
            .map((i) => {
              const price = C.costOf(h, kind, i),
                value =
                  C.premium({ ...h, site: { ...site, [kind]: i } }, s.project) - C.premium(h, s.project);
              return btn(
                land ? 'joinLots' : 'restyle',
                tile(land ? (i === 1 ? 2 : 7) : i === 1 ? 8 : 9) +
                  '<div class="grow">' +
                  (land
                    ? i === 1
                      ? 'Orchard lot'
                      : 'Neighboring cottage'
                    : i === 1
                      ? 'Restore original details'
                      : 'Modern facade') +
                  '<small>+' +
                  money(value) +
                  ' appraisal · ' +
                  (land ? 4 * i : 2) +
                  ' days</small></div><strong>' +
                  (fixed === i ? 'Chosen' : money(price)) +
                  '</strong>',
                'line',
                i,
                !!fixed || price > s.cash,
              );
            })
            .join('')),
    btn('hands', 'Tools', 'soft full'),
  ];
}
export function walls(s) {
  const h = listing(s),
    v = s.city.live,
    price = C.wallPrice(h);
  return [
    'Floor plan',
    `<div class="bluePlan">${roomNames
      .slice(0, 4)
      .map(
        (r, k) =>
          '<div style="border-right:' +
          (k % 2 === 0 && !(v.layout & (k === 0 ? 1 : 2)) ? '5px solid white' : 'none') +
          ';border-bottom:' +
          (k < 2 && !(v.layout & (1 << (2 + k))) ? '5px solid white' : 'none') +
          '">' +
          r +
          '</div>',
      )
      .join('')}</div>` +
      `<p>Remove a partition to open up the rooms or rebuild it for privacy. Each change costs ${money(price)} and takes a day. Changes appear in the walkthrough and cutaway.</p>` +
      C.divisions
        .map((name, i) =>
          btn(
            'partition',
            tile(15, 'tools4') +
              '<div class="grow">' +
              name +
              '<small>' +
              (v.layout & (1 << i) ? 'Open · Rebuild wall' : 'Partitioned · Demolish') +
              '</small></div>' +
              ic('arrow'),
            'line',
            i,
            s.cash < price,
          ),
        )
        .join('') +
      cash(s),
    pair(btn('hands', 'Tools', 'soft'), btn('walk', 'Walk through', 'primary')),
  ];
}
export function design(s, t, turn, from, room) {
  const h = listing(s),
    a = s.city.live.items,
    price = from < 0 ? C.pieceCost(h, t) : 0;
  const action = from < 0 ? 'Place ' + C.pieces[t][0] + ' · ' + money(price) : 'Move ' + C.pieces[t][0];
  return [
    'Interior planner',
    `<div class="split"><strong>${action}</strong><b class="good">${money(s.cash)}</b></div>
 <div class="tabs">${roomNames
   .slice(0, 4)
   .map((name, k) => btn('editRoom', name, room === k ? 'on' : '', k))
   .join('')}</div>
 <div class="floorGrid">${Array.from({ length: 12 }, (_, k) => {
   const cell = k + room * 12,
     n = a.find((n) => n % 48 === cell),
     piece = n == null ? null : C.decode(n);
   return btn(
     'cell',
     piece ? tile(piece.type, 'furniture') + '<b>' + ['↓', '→', '↑', '←'][piece.rotation] + '</b>' : '+',
     cell === from ? 'focus' : '',
     cell,
     !piece && (price > s.cash || (from < 0 && a.length >= 24)),
     piece ? C.pieces[piece.type][0] : 'Place at ' + (k + 1),
   );
 }).join('')}</div>
 <div class="actions">${btn('spin', 'Rotate ' + ['↓', '→', '↑', '←'][turn], 'soft')}${from < 0 ? '' : btn('discard', 'Remove', 'soft')}${btn('walk', 'Walk in', 'primary')}</div>
 <p>Choose an item and tap a floor square. Tap an item to move, rotate or remove it. Your first piece replaces the room’s staged furniture. No refunds.</p>
 <div class="piecePicker">${C.pieces.map(([name], i) => btn('piece', tile(i, 'furniture') + '<small>' + name + '<br>' + money(C.pieceCost(h, i)) + '</small>', t === i && from < 0 ? 'focus' : '', i)).join('')}</div>` +
      row('Placed · ' + a.length + '/24', 'Three per room earns a bonus'),
    btn('showInside', 'See cutaway', 'primary full'),
  ];
}
export function walk(s) {
  const v = s.city.live;
  return [
    'Walk through',
    `<div class="walkStage"><div class="noWalk"></div>
 <div class="compass"><strong id="roomName">Lounge</strong><small>Drag to look · Arrows or WASD</small><small class="guide2d">Choose a room below</small></div>
 <div class="pad">${[
   ['↶', 4],
   ['▲', 0],
   ['↷', 5],
   ['◀', 2],
   ['▼', 1],
   ['▶', 3],
 ]
   .map(([arrow, i]) =>
     btn(
       'stride',
       arrow,
       'soft',
       i,
       false,
       ['Forward', 'Backward', 'Left', 'Right', 'Turn left', 'Turn right'][i],
     ),
   )
   .join('')}</div>
 </div><div class="tabs roomTabs">${roomNames.map((name, k) => (k === 4 && !v.secret ? '' : btn('jumpRoom', k === 4 ? 'Vault' : name, '', k))).join('')}</div><div id="searchText"></div>`,
    pair(btn('design', 'Furnish', 'soft'), btn('walls', 'Walls', 'soft'), btn('hands', 'Tools', 'primary')),
  ];
}
export const clueRooms = [0, 2, 3];
export function searchInfo(s, room) {
  const v = s.city.live,
    i = clueRooms.indexOf(room);
  const found = !!(v.clues & (1 << i));
  return (
    `<div class="split"><div><b>${v.secret ? 'Hidden room unlocked' : v.clues.toString(2).replaceAll('0', '').length + '/3 clues'}</b><small>` +
    (v.secret
      ? C.exhibits[C.findId(listing(s))] + (v.secret === 1 ? ' kept' : ' sold')
      : v.clues === 7
        ? 'A key fits behind the bookcase.'
        : i === -1
          ? 'Try the lounge, bedroom and kitchen.'
          : found
            ? ['A sketch of a bookshelf.', 'A key from the armchair.', 'A map of an east wing.'][i]
            : ['Look behind the cabinets.', 'Check the upholstery.', 'Inspect the bedside table.'][i]) +
    '</small></div>' +
    (v.secret
      ? btn('jumpRoom', 'Vault', 'soft', 4)
      : v.clues === 7
        ? btn('vault', 'Open', 'primary')
        : btn('search', 'Search', 'primary', i, i < 0 || found)) +
    '</div>'
  );
}
export function vault(s) {
  const h = listing(s),
    moneyBack = Math.min(s.project.spent, Math.round((h.base * 0.026) / 50) * 50);
  return [
    'Behind the bookcase',
    `<div class="auctionSign">${tile(13)}<h3>${C.exhibits[C.findId(h)]}</h3></div>
 <p>The original plans concealed a music room. Restoring the room takes one day. Keep your discovery in the collection to increase the appraisal, or trade it against work already paid for.</p>`,
    pair(
      btn('discover', 'Keep it', 'primary', 1),
      btn('discover', 'Trade · ' + money(moneyBack), 'soft', 2, !moneyBack),
    ),
  ];
}
export function wash(s, i) {
  return [
    i === 1 ? 'Pressure wash' : 'Kitchen cleanup',
    `<p>Drag over the dirt to remove it. Clean at least 90% to finish. Supplies cost ${money(C.costOf(listing(s), 'clean', i))} and take one day.</p><div class="scrub scrub${i}"><canvas width="680" height="340" aria-label="Drag over the dirt"></canvas></div><div id="washMeter">${bar(0)}</div>`,
    btn('washFinish', 'Cleaned 0%', 'primary full', i, true),
  ];
}
export function scrub(root, allowed, i) {
  const canvas = root.querySelector('.scrub canvas'),
    ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = i === 1 ? '#4d5236dc' : '#754824d5';
  ctx.fillRect(0, 0, 680, 340);
  for (let k = 0; k < 1450; k++) {
    ctx.fillStyle = ['#67452899', '#34212f58', '#95944970', '#a9743699'][k % 4];
    ctx.beginPath();
    ctx.ellipse(
      Math.random() * 680,
      Math.random() * 340,
      Math.random() * 24,
      Math.random() * 9,
      Math.random(),
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }
  ctx.globalCompositeOperation = 'destination-out';
  ctx.lineWidth = i === 1 ? 93 : 79;
  ctx.lineCap = 'round';
  let old,
    stamp = 0;
  function clean(e) {
    if (!allowed() || !canvas.hasPointerCapture(e.pointerId)) return;
    const r = canvas.getBoundingClientRect(),
      x = ((e.clientX - r.left) * 680) / r.width,
      y = ((e.clientY - r.top) * 340) / r.height;
    ctx.beginPath();
    ctx.moveTo(old?.x ?? x - 0.1, old?.y ?? y);
    ctx.lineTo(x, y);
    ctx.stroke();
    old = { x, y };
    if (performance.now() > stamp + 110) {
      stamp = performance.now();
      cue('tap');
      measure();
    }
  }
  function measure() {
    const pixels = ctx.getImageData(0, 0, 680, 340).data;
    let clear = 0;
    for (let y = 0; y < 340; y += 4)
      for (let x = 0; x < 680; x += 4) if (pixels[(y * 680 + x) * 4 + 3] < 40) clear++;
    const pct = Math.round((clear * 100) / (170 * 85)),
      done = root.querySelector('[data-do=washFinish]');
    root.querySelector('#washMeter').innerHTML = bar(pct);
    done.disabled = pct < 90;
    done.textContent = pct < 90 ? 'Cleaned ' + pct + '%' : 'Finish job · ' + pct + '%';
  }
  canvas.onpointerdown = (e) => {
    old = null;
    canvas.setPointerCapture(e.pointerId);
    clean(e);
  };
  canvas.onpointermove = clean;
  canvas.onpointerup = () => {
    old = null;
    measure();
  };
}
