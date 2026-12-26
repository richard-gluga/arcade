import * as C from './city.js';
import * as E from './economy.js';
import { btn, ic, art, tile, portrait, row, slide, heat } from './ui.js';
import { cash, pair, names } from './views.js';
const { money, signed, count, listing } = E;
const line = (action, icon, name, caption, i = '', disabled = false) =>
  btn(
    action,
    icon + '<div class="grow">' + name + '<small>' + caption + '</small></div>' + ic('arrow'),
    'line',
    i,
    disabled,
  );
export function negotiation(s, h) {
  const known = s.inspected & (1 << h.i);
  return [
    'Negotiate',
    `<div class="line">${portrait(3)}<div>${h.address}<small>Asking ${money(h.base)} · ${heat(h)} market</small></div></div>
 <p>You get one offer. The seller can accept, counter, or withdraw the property. A successful price stays locked for this market. Negotiating takes a day.</p>
 <div class="note">${known ? 'Inspection report in hand · stronger bargaining position.' : 'Inspect before negotiating to improve your chances.'}</div>` +
      [1, 2, 3]
        .map((i) => {
          const n = E.bargain(s, h, i).price;
          return line(
            'negotiate',
            art(5),
            'Offer ' + money(n),
            ['', 'Cautious', 'Firm', 'Aggressive'][i] +
              ' · ' +
              E.discounts[i] +
              '% off' +
              (n > s.cash ? ' · Over budget' : ''),
            i,
          );
        })
        .join('') +
      cash(s),
    btn('view', 'Back to property', 'soft full', h.i),
  ];
}
export function result(s, h, deal, i) {
  const { answer, final } = deal;
  return [
    !answer ? 'Seller walked away' : answer === i ? 'Offer accepted!' : 'Counteroffer',
    `<div class="auctionSign">${portrait(3)}<h2>${answer ? money(final) : h.address}</h2></div>` +
      (answer
        ? row('Asking price', money(h.base)) +
          row('Your discount', money(h.base - final), 'good') +
          '<p>The seller will hold this price until you buy another home or refresh the market.</p>'
        : '<p>The seller took the home off the market. You can still explore the other properties.</p>') +
      cash(s),
    answer ? btn('view', 'Review deal', 'primary full', h.i) : btn('map', 'Back to map', 'primary full'),
  ];
}
export function decisions(s) {
  const p = s.project,
    i = E.pending(p);
  const e = E.incident(listing(s), i);
  return [
    e.title,
    `<div class="line">${portrait(7)}<div>Marco · Site foreman<small>Site visit ${i + 1} of 3</small></div></div><p>${e.desc}</p>` +
      row('Change to cash', signed(-Math.max(-p.spent, e.cost))) +
      row('Appraisal change', signed(e.value)) +
      row('Schedule', (e.days > 0 ? '+' : '') + count(e.days, 'day')) +
      cash(s),
    pair(btn('decide', 'Pass', 'soft', 2), btn('decide', e.label, 'primary', 1, e.cost > s.cash)),
  ];
}
export function studio(s) {
  const p = s.project,
    h = listing(s),
    style = E.taste(h).style;
  return [
    'Design studio',
    `<div class="line">${portrait(5)}<div>${h.buyer.name}<small>Preferred collection · ${E.furniture[style]}</small></div></div><p>Renovate a room to furnish it. Give all four rooms the same style for a ${money(Math.round((h.base * 0.024) / 50) * 50)} appraisal bonus.</p>` +
      E.rooms
        .map((id, k) => {
          const f = p.studio.decor[k],
            done = p.jobs[id];
          return line(
            done ? 'furnish' : 'briefJob',
            f ? tile(f + 7) : tile(id, 'tools4'),
            E.jobs[id][0],
            f ? E.furniture[f - 1] + ' · Restyle' : done ? 'Choose a collection' : 'Renovate first',
            done ? k : id,
          );
        })
        .join(''),
    btn('close', 'Back to home', 'soft full'),
  ];
}
export function chooser(s, kind, slot) {
  const h = listing(s),
    p = s.project,
    yard = kind === 'yard',
    current = p.studio[kind][slot];
  if (yard && !p.jobs[0])
    return [
      'Prepare the garden',
      '<p>Clear the debris from the lot to unlock three outdoor building plots.</p>',
      btn('briefJob', 'Clear the lot', 'primary full', 0),
    ];
  return [
    yard ? 'Garden · Plot ' + (slot + 1) : E.jobs[E.rooms[slot]][0] + ' collection',
    cash(s) +
      (current
        ? '<p>Replacing this feature removes its value. No refunds.</p>'
        : '<p>Choose a design to review the price and appraisal before ordering.</p>') +
      '<div class="catalog">' +
      (yard ? E.yards : E.furniture)
        .map((item, i) => {
          const { price, fav } = E.packageDeal(h, kind, i);
          const used = yard ? p.studio.yard.includes(i + 1) : current === i + 1;
          return btn(
            'preview',
            tile(i + (yard ? 0 : 8)) +
              '<b>' +
              (yard ? item[0] : item) +
              '</b><small>' +
              (used ? 'Installed' : (fav ? '★ ' : '') + money(price)) +
              '</small>',
            fav ? 'favorite' : '',
            i,
            used,
          );
        })
        .join('') +
      '</div><p>★ Buyer favorite · Higher appraisal</p>',
  ];
}
export function preview(s, kind, slot, i) {
  const p = s.project,
    h = listing(s),
    yard = kind === 'yard',
    copy = structuredClone(p);
  const { price, days, fav } = E.packageDeal(h, kind, i);
  copy.studio[kind][slot] = i + 1;
  const value = E.worth(h, copy) - E.worth(h, p);
  return [
    yard ? E.yards[i][0] : E.furniture[i],
    `<div class="auctionSign">${tile(i + (yard ? 0 : 8))}${fav ? '<div class="good">Buyer favorite</div>' : ''}</div>` +
      btn('sample', ic('eye') + 'Preview on property', 'soft full', i) +
      row('Installed · ' + count(days, 'day'), money(price)) +
      row('Appraisal change', signed(value), value > 0 ? 'good' : 'bad') +
      cash(s),
    pair(
      btn(yard ? 'parcel' : 'furnish', 'Back', 'soft', slot),
      btn('order', s.cash < price ? 'Over budget' : 'Order · ' + money(price), 'primary', i, s.cash < price),
    ),
  ];
}
export function management(s) {
  const level = s.project.studio.loan;
  return [
    'Manage project',
    cash(s) +
      line('office', art(0), 'Company office', 'Sites, city, staff and landmarks') +
      line('ledger', tile(15), 'Project ledger', 'Budget, appraisal and commission') +
      line(
        'financeOptions',
        tile(12),
        level ? 'Construction loan' : 'Finance construction',
        level ? money(E.credit(listing(s), level).repay) + ' due at sale' : 'Borrow cash against this home',
      ) +
      line('leaseInfo', tile(13), 'Keep as a rental', 'Get paid after each future sale') +
      line('portfolio', art(0), 'Rental portfolio', s.rentals.length + ' of 3 homes') +
      line(
        'tour',
        portrait(5),
        'Private tour',
        s.project.studio.tour.some(Boolean)
          ? 'View visitor feedback'
          : 'Show buyers your best work before selling',
      ) +
      (s.cash < 65000 ? line('side', art(8), 'Side job', 'Repair a fence · +$4,000 in 5 days') : ''),
  ];
}
export function finance(s) {
  const p = s.project,
    h = listing(s),
    level = p.studio.loan;
  return [
    'Construction loan',
    cash(s) +
      `<div class="line">${portrait(0)}<div>Project finance<small>One loan per property</small></div></div>
 <p>Borrow for renovations now. The principal and fixed fee come out of the sale proceeds. The fee counts toward your costs. Financed homes cannot become rentals.</p>` +
      (level ? [level] : [1, 2])
        .map((i) => {
          const c = E.credit(h, i);
          return (
            '<div class="note">' +
            row('Principal', money(c.amount)) +
            row('Loan fee', money(c.fee)) +
            row('Due on sale', money(c.repay)) +
            (level ? '' : btn('borrow', 'Borrow ' + money(c.amount), 'primary full', i)) +
            '</div>'
          );
        })
        .join(''),
  ];
}
export function rental(s) {
  const p = s.project,
    r = E.leaseQuote(s);
  const reason = p.studio.loan
    ? 'A financed home must go to auction.'
    : p.tries
      ? 'Already listed for auction.'
      : E.condition(listing(s), p) < 70
        ? 'Reach 70% condition to let this home.'
        : s.rentals.length >= 3
          ? 'Your portfolio is full.'
          : '';
  return [
    'Keep as a rental',
    `<div class="cover">${slide(listing(s))}</div>
 <p>Finish this project without auctioning. The home pays rent every time you sell another property. Maintenance takes half every fourth payment. Reach 90% condition, add a bedroom or furnish all rooms for higher rent.</p>` +
      row('Invested', money(r.cost)) +
      row('Rent per sale', money(r.income), 'good') +
      row('Cash if sold to investor', money(r.value)) +
      '<p>Rental income and investor buyouts are separate from auction records and stars. The buyout price stays fixed. You can sell to an investor anytime from Rentals.</p>' +
      (reason ? '<div class="note bad">' + reason + '</div>' : cash(s)),
    reason
      ? btn('close', 'Back to work', 'soft full')
      : btn('lease', 'Sign lease & finish project', 'primary full'),
  ];
}
export function portfolio(s) {
  return [
    'Rentals · ' + s.rentals.length + '/3',
    cash(s) +
      (s.rentals.length
        ? row('Rent after next auction', money(s.rentals.reduce((n, r, i) => n + C.rent(s, i), 0)), 'good') +
          s.rentals
            .map((r, i) =>
              line(
                'buyout',
                slide(listing(r, r.lot)),
                listing(r, r.lot).address,
                money(C.rent(s, i)) + ' next · ' + C.tenantStates[s.city.tenants[i].status],
                i,
              ),
            )
            .join('') +
          '<p>Tap a home to review the lease or sell it to an investor. Every fourth payment is halved for maintenance.</p>'
        : `<div class="auctionSign">${tile(13)}<h3>Earn income between flips</h3></div>
 <p>After renovating a home to 70% condition, open Manage to sign a lease. Keep up to three homes and collect rent at every future sale. Keep enough cash to buy your next home.</p>`),
    btn(s.project ? 'project' : 'list', s.project ? 'My Home' : 'Find a home', 'primary full'),
  ];
}
export function buyout(s, i) {
  const r = s.rentals[i],
    h = listing(r, r.lot);
  return [
    h.address,
    `<div class="cover">${slide(h)}</div>` +
      row('Invested', money(r.cost)) +
      row('Base rent', money(r.income)) +
      row('Payments collected', r.terms) +
      btn('tenant', 'Manage tenants · ' + C.tenantStates[s.city.tenants[i].status], 'primary full', i) +
      '<p>Sell now at the fixed price and stop collecting rent. This permanently removes the home from your portfolio.</p>',
    pair(btn('portfolio', 'Keep', 'soft'), btn('liquidate', 'Sell for ' + money(r.value), 'primary', i)),
  ];
}
export function tour(s, choices, cursor) {
  const p = s.project,
    h = listing(s),
    done = p.studio.tour.some(Boolean);
  const v = done ? p.studio.tour : choices;
  const r = E.tourResult(s, v),
    available = E.features(p);
  return [
    'Private tour',
    `<p>${done ? 'Your guests have left. The bonus applies to every auction for this home.' : 'Select a guest and a stop that suits their interests. Each stop can be shown once. Host one tour per home for up to 6.5% extra bidding value.'}</p>` +
      E.audience(h)
        .map(([interest, likes], k) =>
          btn(
            'visitor',
            portrait(k) +
              '<div class="grow">' +
              names[k] +
              '<small>I want ' +
              interest +
              '.</small></div><b>' +
              (v[k] ? E.highlights[v[k] - 1][0] : 'Choose') +
              '</b>' +
              (done ? ic(r.matches[k] ? 'check' : 'close') : ''),
            'line guest ' + (!done && cursor === k ? 'focus' : ''),
            k,
            done,
          ),
        )
        .join('') +
      (done
        ? row('Matched interests', r.total + '/3') + row('Bidding bonus', signed(r.bonus), 'good')
        : !available.some(Boolean)
          ? '<div class="note">Complete more renovations to unlock tour stops.</div>'
          : '<div class="stops">' +
            E.highlights
              .map(([label], i) =>
                available[i]
                  ? btn(
                      'stop',
                      label,
                      v[cursor] === i + 1 ? 'on' : '',
                      i + 1,
                      v.includes(i + 1) && v[cursor] !== i + 1,
                    )
                  : '',
              )
              .join('') +
            '</div>'),
    done
      ? btn('sell', 'Plan auction', 'primary full')
      : pair(
          btn('close', 'Later', 'soft'),
          btn('host', 'Host tour · 1 day', 'primary', '', !v.some(Boolean)),
        ),
  ];
}
