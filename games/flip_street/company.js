import { house } from './home.js';
import * as E from './economy.js';
import * as C from './city.js';
import * as L from './landmarks.js';
import { btn, ic, tile, portrait, art, slide, row, bar, chip } from './ui.js';
import { cash, pair } from './views.js';
const { money, count, listing } = E;
const line = (action, img, name, caption, i = '', off = false) =>
  btn(
    action,
    img + '<div class="grow">' + name + '<small>' + caption + '</small></div>' + ic('arrow'),
    'line',
    i,
    off,
  );
export function forecast(s) {
  const h = listing(s),
    [name, rate, tip] = C.cycles[h.cycle];
  return `<div class="weatherStrip"><div><b>${name} · ${rate > 0 ? '+' : ''}${rate}%</b><small>${tip}${rate ? ' · +5%' : ''}</small></div>${btn('city', 'City ' + ic('arrow'), 'soft', s.district)}</div>`;
}
export function office(s) {
  const c = s.city;
  const priority = c.projects.findIndex((p) => p.stage > 0 && p.stage !== 25);
  return [
    'Your company',
    forecast(s) +
      `<div class="officeTiles">` +
      [
        ['Projects', 'sites', art(2), count(c.sites.length + Number(!!s.project), 'active site')],
        [
          'Landmarks',
          'landmarks',
          L.icon(priority < 0 ? 0 : priority),
          c.projects.filter((p) => p.stage === 25).length + '/6 complete',
        ],
        [
          'Rentals',
          'portfolio',
          tile(13),
          money(s.rentals.reduce((a, r, k) => a + C.rent(s, k), 0)) + ' due',
        ],
        ['Staff', 'staff', portrait(7), C.staff.filter((_, i) => c.staff & (1 << i)).length + ' of 3 hired'],
        ['People', 'contacts', portrait(3), 'Relationships'],
        ['My city', 'city', art(0), count(c.archive.length, 'saved design')],
      ]
        .map(([name, action, img, help]) =>
          btn(
            action,
            img + '<div>' + name + '<small>' + help + '</small></div>',
            'officeTile',
            action === 'city' ? s.district : '',
          ),
        )
        .join('') +
      '</div>' +
      row('Landmark revenue', money(c.revenue)) +
      row('Commercial income per sale', money(C.commerce(s)), 'good') +
      cash(s),
    pair(btn('finds', 'Collection', 'soft'), btn('career', 'Career', 'primary')),
  ];
}
export function sites(s) {
  const p = s.project,
    c = s.city,
    h = listing(s);
  return [
    'Building sites',
    `${cash(s)}<p>Manage up to ${C.capacity(s)} sites. Put a home on hold to go shopping. Buyer deadlines keep running on every site.</p>` +
      (p
        ? `<div class="note">${line('project', slide(h), h.address, 'Working now · ' + E.condition(h, p) + '% condition')}
 <div class="actions">${btn('park', 'Put on hold', 'soft')}${btn(c.staff & 1 ? 'delegate' : 'staff', c.staff & 1 ? 'Send crew' : 'Hire a team', 'primary')}</div></div>`
        : '') +
      c.sites
        .map(({ district, site, p, due, job, quality }, i) => {
          const lot = listing({ district, week: site.week }, p.lot);
          return line(
            'resumeSite',
            slide(lot),
            lot.address,
            !quality
              ? 'On hold · ' + E.districts[district]
              : E.jobs[job][0] +
                  ' · ' +
                  (due <= s.day ? 'Ready' : 'Wait ' + count(due - s.day, 'day') + ' & open'),
            i,
          );
        })
        .join('') +
      (!p && !c.sites.length
        ? '<div class="auctionSign">' + art(2) + '<p>Buy a home to open your first site.</p></div>'
        : '') +
      (c.sites.some((v) => v.quality)
        ? '<p>Crew orders are prepaid. Opening a busy site advances time until the crew finishes.</p>'
        : ''),
    pair(
      btn('office', 'Company', 'soft'),
      p ? btn('project', 'Back to site', 'primary') : btn('list', 'Find a home', 'primary', '', C.full(s)),
    ),
  ];
}
export function delegate(s, q) {
  const p = s.project;
  const choices = E.jobs
    .map(([name], i) => {
      if (E.blocked(p, i)) return '';
      const o = E.quote(s, i, q);
      return line(
        'assign',
        tile(i, 'tools4'),
        name,
        `${money(o.cost)} · ${count(o.days, 'day')}`,
        i,
        o.cost > s.cash,
      );
    })
    .join('');
  return [
    'Assign the crew',
    cash(s) +
      `<p>Prepay one job. The team works while you shop or renovate elsewhere. They keep the current paint color.</p>
 <div class="tabs">${['Basic', 'Classic', 'Luxury'].map((n, i) => btn('crewGrade', n, q === i + 1 ? 'on' : '', i + 1)).join('')}</div>` +
      (choices || '<p>All jobs complete.</p>'),
  ];
}
export function staff(s) {
  return [
    'Permanent staff',
    cash(s) +
      C.staff
        .map(([name, price, info], i) => {
          const hired = s.city.staff & (1 << i);
          return `<div class="note"><div class="line">${portrait([7, 1, 4][i])}<div>${name}</div></div><p>${info}</p>${btn('recruit', hired ? 'On staff' : 'Hire for ' + money(price), hired ? 'soft full' : 'primary full', i, hired || s.cash < price)}</div>`;
        })
        .join(''),
    btn('office', 'Company', 'soft full'),
  ];
}
export function contacts(s) {
  return [
    'People',
    `<p>Each new market brings a request. Keeping promises builds trust. Breaking one can affect future deals.</p>` +
      C.people
        .map(([name, face, job, tip], i) => {
          const trust = s.city.bonds[i];
          return `<div class="line">${portrait(face)}<div class="grow">${name} · ${trust}/10<small>${job} · ${count(s.city.chapters[i], 'decision')}</small>${bar(trust * 10)}<small>${tip}</small></div></div>`;
        })
        .join(''),
    s.project ? btn('story', 'Current request', 'primary full') : btn('office', 'Company', 'soft full'),
  ];
}
export function story(s) {
  const id = C.storyId(s),
    [name, face, role, tip] = C.people[id],
    [title, text, goal] = C.storyAt(s),
    c = s.city,
    v = c.live,
    h = listing(s);
  const trust = c.bonds[id];
  return [
    title,
    `<div class="line">${portrait(face)}<div class="grow">${name} · ${trust}/10<small>${role} · Chapter ${v.chapter + 1}</small></div></div>
 <div class="speech">${v.chapter ? (trust >= 5 ? 'You kept your word. I remember that. ' : trust < 3 ? 'Last time didn’t go well. Let’s try again. ' : 'We meet again. ') : ''}${text}</div>
 <div class="note">${goal}<small>${C.met(s) ? 'Goal met so far' : 'Still to do'}</small></div><p>${tip}</p>` +
      (v.story
        ? '<div class="note">' +
          [
            '',
            'Promise made · ' + E.signed(C.promiseBonus(s)) + ' to bidding value right now',
            'Contribution sent · +1 trust on completion',
            'Request declined · −1 trust on completion',
          ][v.story] +
          '</div>'
        : `<p>Keep your promise for +2 trust and 8.6% extra bidding value. Miss it for −2 trust and 2.5% less. The goal is judged at auction or lease signing. Only auctions get a bid bonus.</p>` +
          btn('commitStory', 'Make the promise', 'primary full', 1) +
          btn(
            'commitStory',
            'Contribute ' + money(Math.round((h.base * 0.012) / 50) * 50) + ' instead · +1 trust',
            'soft full',
            2,
            s.cash < Math.round((h.base * 0.012) / 50) * 50,
          ) +
          btn('commitStory', 'Decline · −1 trust', 'soft full', 3)),
    btn('contacts', 'People', 'soft full'),
  ];
}
export function tenant(s, i) {
  const r = s.rentals[i],
    t = s.city.tenants[i],
    h = listing(r, r.lot);
  return [
    h.address,
    `<div class="line">${portrait((i + 2) % 5)}<div class="grow">${C.tenantStates[t.status]}<small>${['The tenants are settled in.', 'Find a new tenant to resume payments.', 'A leaking sink reduced the rent.', 'Neighbors are asking for a quiet-hours agreement.'][t.status]}</small></div></div>` +
      row('Next payment', money(C.rent(s, i))) +
      `<p>Change rent anytime. Affordable leases earn 90% and face a problem every seven terms. Standard leases face one every four. Premium pays 123% with a risk every two terms.</p>
 <div class="tabs">${C.rentPlans.map((n, k) => btn('rate', n, t.rent === k ? 'on' : '', k)).join('')}</div>` +
      (t.status
        ? `<p>${t.status === 1 ? 'A vacancy pays nothing.' : 'This issue cuts rent by 55%.'} Handle it yourself for one protected term or pay a specialist for five.</p>` +
          pair(
            btn('fixLease', 'DIY · 4 days', 'soft', 0),
            btn('fixLease', money(r.income), 'primary', 1, r.income > s.cash),
          )
        : `<p>${s.city.staff & 4 ? 'Your manager covers future incidents.' : count(t.care, 'protected term') + '. Hire a property manager to prevent incidents.'}</p>`),
    btn('buyout', 'Review lease & buyout', 'soft full', i),
  ];
}
function miniHouse(a, n, d) {
  const wall = a?.jobs[3] ? E.colors[a.paint] : n ? '#ffdca6' : '#ae9e84',
    roof = a?.jobs[1] ? ['', '#556c86', '#c55335', '#42405f'][a.jobs[1]] : n ? '#9a5245' : '#706769';
  const snow = d === 4,
    grass = snow ? '#f2fdff' : n ? '#a5d75e' : '#b1ae6c';
  return `<svg viewBox="0 0 176 139" aria-hidden="true"><path d="M4 83L91 49L172 82V93L88 132L4 93Z" fill="#b7805d"/>
 <path d="M4 83L91 49L172 82L88 122Z" fill="${grass}"/>
 <ellipse cx="90" cy="84" rx="58" ry="17" fill="#38543740"/>
 <path d="M41 40L108 50V98L41 86Z" fill="${wall}"/><path d="M108 50L141 38V81L108 98Z" fill="#bc8859"/>
 <path d="M30 43L63 13L127 24L150 46L105 62Z" fill="${roof}"/>
 <path d="M105 62L127 24L148 46Z" fill="${wall}"/>
 <path d="M31 44L105 62L127 24L149 46" stroke="#fff1d6" fill="none" stroke-width="4"/>
 <path d="M63 90L63 64L79 67L79 93" fill="${a ? E.colors[a.door] : '#763c2c'}"/>
 ${[46, 86, 116].map((x, i) => `<rect x="${x}" y="${57 + i * 5}" width="12" height="14" rx="1" stroke="white" stroke-width="2" fill="${n ? '#75c2d7' : '#544c47'}"/>`).join('')}
 ${
   n
     ? `<path d="M23 86V50M150 88V53" stroke="#8b4a33" stroke-width="5"/><ellipse cx="23" cy="49" rx="17" ry="23" fill="${snow ? 'white' : '#488848'}"/><ellipse cx="150" cy="58" rx="14" ry="20" fill="${snow ? 'white' : '#78ae36'}"/><path d="M43 103L65 92L78 94L59 110Z" fill="#ffefcc"/>
 <g fill="#f67566"><circle cx="32" cy="86" r="6"/><circle cx="122" cy="92" r="6"/></g>`
     : '<path d="M42 60L61 71M85 66L100 75" stroke="#a46c38" stroke-width="4"/>'
 }
 ${a?.site.annex ? '<path fill="#ffd46a" d="M127 94V80L142 69L160 77V96Z"/>' : ''}</svg>`;
}
export function cityMap(s, d) {
  const c = s.city,
    records = c.archive.map((a, i) => ({ ...a, index: i })).filter((a) => a.district === d);
  const blocks = c.blocks.slice(d * 7, d * 7 + 7);
  const total = blocks.reduce((a, b) => a + b, 0);
  const values = blocks.map((_, i) => C.localBoost(c, d, i)),
    low = Math.min(...values),
    high = Math.max(...values);
  const range = low === high ? '+' + low + '%' : '+' + low + '–' + high + '%';
  return [
    'My city',
    `<div class="citySwitcher">${E.districts.map((name, i) => btn('city', name, d === i ? 'active' : '', i)).join('')}</div>
 <div class="skyline season${d}" style="--sky:url(art/map${d}.webp)">
 <div class="road"></div>${blocks
   .map((n, i) => {
     const mem = records.find((a) => a.lot === i);
     const icon = miniHouse(mem, n, d);
     return btn(
       'visit',
       icon + '<small>' + (n ? n + ' improved' : mem ? 'Visit' : 'Original') + '</small>',
       'little',
       mem?.index ?? -1,
       !mem,
     );
   })
   .join(
     '',
   )}<div class="civics">${['🌳', '🚋', '🏫'].map((pic, i) => (c.councils[d] & (1 << i) ? pic : '')).join('')}</div></div>
 <div class="numbers">${chip('Improvements', total)}${chip('Value lift', range)}${chip('Council', c.councils[d].toString(2).replaceAll('0', '').length + '/3')}</div>
 <p>Visit a house to see your work. Improved blocks get a 1% bonus. Every two improvements add 1% across the district, up to 10% including the block bonus.</p>
 <h3>Town council</h3><p>Each public project adds 2% to local appraisals and earns two stars in three days.</p>` +
      C.councilNames
        .map((name, i) => {
          const o = C.council(s, d, i);
          return line(
            'civic',
            art([0, 7, 2][i]),
            name,
            o.built ? 'Completed' : `${money(o.price)} · ${o.needed} improvements required`,
            i,
            o.built || o.houses < o.needed || s.cash < o.price,
          );
        })
        .join('') +
      `<h3>Property album</h3><p>Your latest 144 designs across all districts. Block improvements are permanent.</p>` +
      records
        .map((a) => {
          const h = listing({ week: a.site.week, district: a.district }, a.lot);
          return line(
            'visit',
            slide(h),
            h.address,
            (a.price ? money(a.price) : 'Leased') + ' · ' + a.grade + '% condition',
            a.index,
          );
        })
        .join(''),
    pair(btn('office', 'Company', 'soft'), btn('landmarks', 'Landmarks', 'primary')),
  ];
}
export function visit(s, i, tab, before) {
  const a = s.city.archive[i],
    h = listing({ district: a.district, week: a.site.week }, a.lot);
  return [
    h.address,
    `<div class="stage memory"><div class="cover" inert>${tab === 3 ? slide(h) : house(C.recall(s, a), tab === 1, before)}</div></div><div class="tabs">${['Exterior', 'Rooms', 'Garden'].map((label, n) => btn('visitTab', label, [0, 1, 3][n] === tab ? 'on' : '', [0, 1, 3][n])).join('')}</div>` +
      row('Condition', h.grade + '% → ' + a.grade + '%') +
      row('Result', a.price ? money(a.price) : 'Leased') +
      row('Renovations', a.jobs.filter(Boolean).length + '/16') +
      row('Furniture', count(a.site.items.length, 'piece')),
    pair(
      btn('city', 'City', 'soft', a.district),
      btn('visitBefore', before ? 'Show changes' : 'Before', 'primary'),
    ),
  ];
}
export function finds(s) {
  return [
    'Curiosity cabinet',
    `<p>Search three rooms on foot to uncover secret passages. Keep valuables here or sell them to offset the cost of work.</p><div class="cabinet">${C.exhibits.map((n, i) => `<div class="${s.city.finds & (1 << i) ? 'found' : ''}">${s.city.finds & (1 << i) ? ['🧭', '🚂', '🔭', '📼', '📿', '💠', '🎼', '⛵', '🔭', '⌚', '📕', '🎻'][i] : ic('lock')}<small>${n}</small></div>`).join('')}</div>`,
    btn('office', 'Company', 'soft full'),
  ];
}
