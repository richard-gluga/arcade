import {
  count,
  brief,
  money,
  districts,
  gates,
  listing,
  opened,
  flips,
  condition,
  jobs,
  worth,
  blocked,
  quote,
  defects,
  buyers,
  profit,
  signed,
  goals,
  trades,
  pending,
  yards,
  taste,
  medals,
} from './economy.js';
import { people, storyId } from './city.js';
import { house } from './home.js';
export const tile = (i, source = 'garden') =>
  '<i aria-hidden="true" class="picture ' +
  source +
  '" style="background-position:' +
  ((i % 4) * 100) / 3 +
  '% ' +
  (Math.floor(i / 4) * 100) / 3 +
  '%"></i>';
export const portrait = (i) =>
  '<i aria-hidden="true" class="portrait" style="background-position:' +
  (i % 3) * 50 +
  '% ' +
  Math.floor(i / 3) * 50 +
  '%"></i>';
const paths = {
  arrow: 'M9 5l7 7-7 7',
  back: 'M15 5l-7 7 7 7',
  close: 'M6 6l12 12M6 18L18 6',
  help: 'M9 9a3.3 3.3 0 1 1 5 3c-1.5 1-2 1-2 2M12 17h.01 M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
  settings:
    'M9 5l1-3h4l1 3 2 1 3-.3 2 3.7-2 2v2l2 2-2 3.5-3-.6-2 1-1 2.7h-4l-1-2.7-2-1-3 .6L2 15l2-2v-2L2 9l2-3.5L7 6z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
  sound: 'M3 9h4l5-5v16l-5-5H3z M16 9q3 3 0 6M19 5q7 7 0 14',
  mute: 'M3 9h4l5-5v16l-5-5H3z M16 9l6 6M16 15l6-6',
  reload: 'M21 11A9 9 0 0 0 5 6L3 9 M3 3v6h6 M3 13a9 9 0 0 0 16 5l2-3 M21 21v-6h-6',
  pin: 'M12 22S4 15 4 10a8 8 0 1 1 16 0c0 5-8 12-8 12M15 10a3 3 0 1 0-6 0 3 3 0 0 0 6 0',
  down: 'M5 9l7 7 7-7',
  lock: 'M5 10h14v11H5z M8 10V6a4 4 0 0 1 8 0v4',
  star: 'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
  check: 'M4 12l5 5L20 6',
  tag: 'M3 3l9 .3 10 9-10 10-9-10z M9.5 8A1.5 1.5 0 1 1 6.5 8a1.5 1.5 0 1 1 3 0',
  home: 'M2 11l10-8 10 8M5 10v11h14V10M10 20v-6h4v6',
  hammer: 'M4 19L15 8l2 2L6 21zM9 5l4-3 9 9-3 3-7-7z',
  bed: 'M2 5v15M2 15h20v5M8 15V9h11q3 0 3 3v3M6 11a1 1 0 1 0-2 0 1 1 0 0 0 2 0',
  bath: 'M2 11h20M4 11v3a5 5 0 0 0 5 5h6a5 5 0 0 0 5-5v-3M6 11V5q1-4 5-1l1 1M7 20l-1 1m11-1 1 1',
  size: 'M4 4h16v16H4z M8 4v4M12 4v2M16 4v4M4 12h3M4 16h4',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  list: 'M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1',
  zoom: 'M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6',
  eye: 'M2 12q10-16 20 0-10 16-20 0 M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
};
export const ic = (k) =>
  `<svg class="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.6"><path d="${paths[k]}"/></svg>`;
export const art = (i, c = '') =>
  `<i aria-hidden="true" class="art ${c}" style="background-position:${(i % 3) * 50}% ${Math.floor(i / 3) * 50}%"></i>`;
export const btn = (a, label, c = '', i = '', off = false, title = '') =>
  `<button data-do="${a}" data-i="${i}" class="${c}" ${off ? 'disabled' : ''} ${title ? 'aria-label="' + title + '" title="' + title + '"' : ''}>${label}</button>`;
export const circle = (a, icon, label) => btn(a, ic(icon), 'raised circle', '', false, label);
export const row = (label, value, c = '') =>
  `<div class="row ${c}"><span>${label}</span><b>${value}</b></div>`;
export const chip = (label, v) => `<div class="chip"><small>${label}</small><strong>${v}</strong></div>`;
export const bar = (v) =>
  `<div class="bar"><i style="width:${v}%;background:${v < 40 ? '#ef755b' : v < 70 ? '#fabc41' : '#45c788'}"></i></div>`;
export const conditionBar = (v) => row('Condition', v + '%') + bar(v);
export const fmt = (n) => (n >= 1e7 ? '$' + (n / 1e6).toFixed(1) + 'M' : money(n));
export const specs = (h, p) =>
  `<div class="specs"><span>${ic('bed')}${h.beds + Number(!!p?.jobs[12])} bed</span><span>${ic('bath')}${h.baths} bath</span><span>${ic('size')}${(h.area + (p?.jobs[12] ? 180 + 55 * p.jobs[12] : 0)).toLocaleString('en-US')} ft²</span></div>`;
export const heat = (h) => ['Cool', 'Steady', 'Hot'][h.heat];
export const slide = (h) =>
  `<div class="photo" style="background-image:url(art/map${h.d}.webp);background-position:${[
    [15, 13],
    [49, 13],
    [82, 13],
    [10, 70],
    [38, 70],
    [68, 70],
    [98, 70],
  ][h.i]
    .map((x) => x + '%')
    .join(' ')}"></div>`;
export const pos = [
  [21, 16],
  [49.7, 18],
  [74.8, 17],
  [18.5, 49],
  [41, 52.8],
  [63.3, 49.3],
  [85, 54.3],
];
const compact = (n) => (n >= 10000 ? Math.floor(n / 1000) + 'k' : n);
const label = (h) => (h.auction ? 'Auction' : 'For sale');
export function pins(s) {
  return (
    s.district === 4
      ? [
          [23, 15],
          [48, 16],
          [74, 16],
          [16, 49],
          [39, 49],
          [59, 50],
          [82, 50],
        ]
      : pos
  )
    .map(([x, y], i) => {
      const h = listing(s, i),
        gone = s.passed & (1 << i),
        own = s.project?.lot === i;
      const type = own ? 'Your home' : gone ? 'Sold' : label(h);
      return `<button style="left:${x}%;top:${y}%;--delay:-${i * 1.38}s" data-do="${own ? 'project' : 'view'}" data-i="${i}" aria-label="${h.address}, ${type} ${money(h.price)}" class="plot ${gone ? 'gone' : own ? 'own' : h.auction ? 'auction' : ''}" ${gone ? 'disabled' : ''}><span class="pin"><span class="flag">${own ? ic('home') : h.auction ? art(1) : ic('tag')}</span>${gone || own ? type : money(h.price)}${s.city.blocks[s.district * 7 + i] ? '<b class="upgraded">★ ' + s.city.blocks[s.district * 7 + i] + '</b>' : ''}${h.auction && !gone && !own ? '<small>Auction</small>' : ''}</span></button>`;
    })
    .join('');
}
export function hud(s, mute) {
  return `<div class="logo" aria-label="Flip Street"><img src="art/wordmark.webp" alt="Flip Street"></div>
  <div class="wallet">
  ${btn('money', art(5) + fmt(s.cash), 'stat raised cash', '', false, 'Budget · ' + money(s.cash))}
  ${btn('history', art(7) + 'Day ' + compact(s.day), 'stat raised date', '', false, 'Day ' + s.day + ' · Sales history')}
  ${btn('crew', art(6) + compact(s.stars), 'stat raised stars', '', false, count(s.stars, 'reputation star'))}
  </div><div class="utilities">${circle('help', 'help', 'How to play')}${circle('mute', mute ? 'mute' : 'sound', mute ? 'Unmute' : 'Mute')}${circle('settings', 'settings', 'Settings')}</div>`;
}
export function dock(s) {
  const nav = [
    ['City', 'city', 0],
    ['Auctions', 'auctions', 1],
    ['Home', 'project', 2],
    ['Office', 'office', 3],
    ['Crew', 'crew', 8],
    ['Career', 'career', 4],
  ];
  return `${btn('districts', `<span class="location">${ic('pin')}</span>${districts[s.district]}${ic('down')}`, 'raised district')}
  <nav class="raised">${nav.map(([label, a, i]) => btn(a, (a === 'office' ? tile(13) : art(i)) + label + ((a === 'project' && (s.project || s.city.sites.length)) || (a === 'crew' && s.perks.some((n) => n < 3 && s.stars >= 2 * (n + 1))) ? '<i class="dot"></i>' : ''), a === 'project' && s.project ? 'selected' : '', a === 'city' ? s.district : '')).join('')}</nav>
  ${btn('list', ic('list') + 'Listings', 'raised browse')}`;
}
export const listCard = (h, s) => {
  const gone = !!(s.passed & (1 << h.i));
  return btn(
    'view',
    slide(h) +
      `<div class="grow"><b>${h.address}</b><small>${gone ? 'Sold' : label(h)} · ${h.grade}% condition</small></div><strong>${money(h.price)}</strong>${ic('arrow')}`,
    'line card',
    h.i,
    gone,
  );
};
export function listings(s, auction) {
  return (
    `<div class="split">${btn('districts', ic('pin') + districts[s.district] + ic('down'), 'soft')}${btn('refresh', ic('reload') + 'New listings', 'soft', '', !!s.project)}</div>
  <p>${s.project ? 'Put your current site on hold in Office to buy another home.' : auction ? 'Starting bids shown. Bid in rounds and walk away anytime.' : 'Compare prices and condition, or skip ahead a week.'}</p>` +
    pos
      .map((_, i) => listing(s, i))
      .filter((h) => !auction || h.auction)
      .map((h) => listCard(h, s))
      .join('')
  );
}
export function neighborhoods(s) {
  return (
    `<p>Complete profitable flips to unlock bigger homes. Moving takes a week and replaces all listings.</p>` +
    districts
      .map((d, i) =>
        btn(
          'move',
          `<div class="photo" style="background-image:url(art/map${i}.webp);background-position:center;background-size:cover"></div>` +
            `<div class="grow"><b>${d}</b><small>${!opened(s, i) ? flips(s) + ' / ' + gates[i] + ' profitable flips' : i === s.district ? 'Current market' : count(s.wins[i], 'profitable flip')}</small></div>` +
            ic(!opened(s, i) ? 'lock' : s.district === i ? 'check' : 'arrow'),
          'card line',
          i,
          !opened(s, i) || !!s.project || i === s.district,
        ),
      )
      .join('')
  );
}
export function project(s, tab, before) {
  const p = s.project,
    h = listing(s),
    grade = condition(h, p),
    value = worth(h, p);
  const plan = brief(s);
  const items = [[0, 1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11], [15, 12, 13, 14], []][tab];
  return `<div class="scene">
    <div class="sceneTop">${btn('map', ic('back') + 'Map', 'soft')}${btn('brief', ic('clock') + (plan.left < 1 ? 'Brief ended' : plan.earned ? 'Bonus ready' : 'Brief ' + plan.done + '/3'), 'soft briefBtn')}${btn('compare', ic('eye') + (before ? 'Show changes' : 'Before'), 'soft')}</div>
    <div class="model">${house(s, tab === 1, before)}
      <div class="camera">${[
        ['night', '☾', 'Day or night'],
        ['plus', '+', 'Zoom in'],
        ['minus', '−', 'Zoom out'],
        ['orbit', '↻', 'Rotate view'],
        ['resetCam', '⌂', 'Center camera'],
      ]
        .map(([a, icon, label]) => btn(a, icon, 'soft', '', false, label))
        .join('')}</div>
      <span class="orbitHint">Drag to rotate · Tap to renovate</span>
    </div>
    <div class="readout raised">${chip('Invested', money(p.paid + p.spent))}${chip('Appraisal', money(value))}${chip('Days', s.day - p.start)}</div>
  </div><aside class="raised">
    <div class="heading"><div class="split"><h2>${h.address}</h2>${btn('ledger', ic('list'), 'soft', 0, false, 'Project ledger')}</div>
    ${specs(h, p)}${conditionBar(grade)}</div>
    <div class="tabs">${['Exterior', 'Interior', 'Build', 'Garden'].map((name, i) => btn('tab', name, i === tab ? 'on' : '', i)).join('')}</div>
    <div class="quickTools">${btn('walk', ic('eye') + 'Walk')}${btn('hands', ic('hammer') + 'Tools')}${btn('story', portrait(people[storyId(s)][1]) + 'Story' + (s.city.live.story ? '' : '<i class="dot"></i>'))}${btn('office', 'Office')}</div>
    <div class="workList">
    ${pending(p) >= 0 ? btn('decision', portrait(7) + '<div class="grow">Crew update<small>A decision is waiting</small></div>' + ic('arrow'), 'line opportunity') : ''}
    ${tab === 3 ? gardenRows(h, p) : tab === 1 ? styleRows(h, p) : ''}
    ${items
      .map((i) => {
        const q = p.jobs[i],
          sub = q ? jobs[i][q + 3] : blocked(p, i),
          match = h.buyer.wants.includes(i),
          target = plan.left >= 1 && plan.wants.includes(i);
        return btn(
          'job',
          `<span class="jobIcon ${q ? 'green' : ''}">${tile(i, 'tools4')}${q ? ic('check') : ''}</span><div class="grow">${i === 15 ? defects[h.issue] : jobs[i][0]}${!q && match ? '<small>' + (target ? 'Buyer brief' : 'Buyer favorite') + '</small>' : ''}</div><span class="cost">${sub || money(quote(s, i, 1).cost)}</span>${q ? '' : ic('arrow')}`,
          'line job',
          i,
          !!q,
        );
      })
      .join('')}</div>
    <div class="end">${btn('finance', ic('list') + 'Manage', 'soft')}${btn('sell', art(1) + 'Sell at auction', 'primary gold full')}</div>
  </aside>`;
}
function gardenRows(h, p) {
  return (
    '<p>Choose three garden features. The buyer loves ' +
    taste(h)
      .gardens.map((i) => yards[i][0].toLowerCase())
      .join(' and ') +
    '.</p>' +
    p.studio.yard
      .map((n, i) =>
        btn(
          'parcel',
          (n ? tile(n - 1) : '<b class="emptySlot">+</b>') +
            '<div class="grow">' +
            (n ? yards[n - 1][0] : 'Choose a feature') +
            '<small>Plot ' +
            (i + 1) +
            (n ? ' · Replace' : ' · Available') +
            '</small></div>' +
            ic('arrow'),
          'line',
          i,
        ),
      )
      .join('')
  );
}
function styleRows(h, p) {
  return btn(
    'decor',
    tile(8 + taste(h).style) +
      '<div class="grow">Design studio<small>Furnish renovated rooms · ' +
      p.studio.decor.filter(Boolean).length +
      '/4</small></div>' +
      ic('arrow'),
    'line studio',
  );
}
export function career(s, log) {
  const b = s.best;
  return (
    `<div class="numbers">${chip('Best profit', fmt(b.profit))}${chip('Flips', flips(s))}${chip('Best sale', fmt(b.sale))}</div>
  <div class="tabs">${btn('career', 'Milestones', !log ? 'on' : '')}${btn('history', 'Sales log', log ? 'on' : '')}${btn('scores', 'Rankings')}</div>` +
    (log
      ? s.history.length
        ? s.history
            .map(
              (h) =>
                `<div class="line">${slide(listing(h, h.lot))}<div class="grow">${listing(h, h.lot).address}<small>${money(h.price)} · ${count(h.days, 'day')}</small></div><strong class="${profit(h) >= 0 ? 'good' : 'bad'}">${signed(profit(h))}</strong></div>`,
            )
            .join('')
        : '<p>Each sale adds a receipt here with the net profit after fees and repairs.</p>'
      : `<p>${goals.filter((_, i) => s.feats & (1 << i)).length + medals.filter((_, i) => s.medals & (1 << i)).length} of ${goals.length + medals.length} earned · Complete the Empire challenge.</p>` +
        [...goals, ...medals]
          .map(
            ([a, b], i) =>
              `<div class="line ${(i < 16 ? s.feats : s.medals) & (1 << (i % 16)) ? 'good' : ''}">${(i < 16 ? s.feats : s.medals) & (1 << (i % 16)) ? art(6) : ic('lock')}<div class="grow">${a}<small>${b}</small></div></div>`,
          )
          .join(''))
  );
}
export function crew(s) {
  return (
    `<div class="line">${art(6)}<div>${count(s.stars, 'star')} available<small>Each profitable sale earns 1 to 5 stars.</small></div></div>` +
    btn('staff', 'Hire permanent staff', 'primary full') +
    trades
      .map(([name, text], i) => {
        const n = s.perks[i],
          cost = (n + 1) * 2;
        return `<div class="line">${portrait([4, 7, 8, 6][i])}<div class="grow">${name} · ${n}/3<small>${text}</small></div>${btn('train', n === 3 ? 'Max' : ic('star') + cost, 'soft', i, n >= 3 || cost > s.stars)}</div>`;
      })
      .join('')
  );
}
