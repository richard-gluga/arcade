import {
  count,
  money,
  listing,
  brief,
  gain,
  condition,
  worth,
  quote,
  blocked,
  defects,
  signed,
  jobs,
  districts,
  paints,
  colors,
  increment,
  interests,
  ads,
  adCost,
  saleBids,
  feeRate,
  profit,
  goals,
  flips,
  gates,
  tourResult,
  pushChance,
  credit,
  medals,
} from './economy.js';
import { btn, tile, portrait, ic, art, slide, specs, chip, row, bar, heat, conditionBar } from './ui.js';
import * as C from './city.js';
import { mix } from './audio.js';
export const mode = (h) => (h.auction ? 'auction' : 'listing');
export const names = ['Leo Grant', 'Ivy Cole', 'Ken Ito', 'Rosa Cruz', 'Sam Reid'];
const interest = ['Curb appeal', 'Interior', 'Extra space'];
export const rival = (i, caption) =>
  `<div class="face">${portrait(i)}<div>${names[i]}<small>${caption}</small></div></div>`;
export const cash = (s) => `<div class="balance">${art(5)}${money(s.cash)} available</div>`;
export const pair = (...buttons) => `<div class="actions">${buttons.join('')}</div>`;
export function view(s, h) {
  const known = s.inspected & (1 << h.i),
    poor = s.cash < h.price;
  return [
    h.address,
    `<div class="cover">${slide(h)}<span class="label">${h.auction ? 'Auction' : 'For sale'}</span><strong>${money(h.price)}</strong></div>
    ${specs(h)}${conditionBar(h.grade)}
    <small>${C.cycles[h.cycle][0]} · ${C.cycles[h.cycle][1]}% · Neighborhood +${h.boost}%</small>
    <div class="line">${portrait(h.seed % 6)}<div class="grow">${h.buyer.name} · ${heat(h)} market<small>${h.buyer.tip}</small></div></div>
    ${known ? `<div class="note">${defects[h.issue]} · ${money(gain(h, 15, 1))} value if fixed${row('As-is appraisal', money(h.value))}${h.auction ? row('Likely closing range', money(Math.round(0.8 * h.base)) + ' – ' + money(Math.round(1.13 * h.base))) : ''}</div>` : row('Built in ' + h.year, btn('inspect', 'Inspect · ' + money(h.survey), 'soft', h.i, !!s.project || s.cash < h.survey))}
    ${!s.project && !h.auction ? (s.offers[h.i] ? row('Negotiated savings', money(h.base - h.price), 'good') : btn('haggle', 'Negotiate with seller', 'soft full', h.i)) : ''}${cash(s)}`,
    s.project
      ? btn('sites', 'Manage building sites', 'primary full')
      : C.full(s)
        ? btn('sites', 'All sites full · Switch', 'primary full')
        : poor
          ? btn('money', 'Short by ' + money(h.price - s.cash) + ' · Budget', 'primary full')
          : btn(
              h.auction ? 'enter' : 'offer',
              h.auction ? art(1) + 'Join auction' : 'Buy for ' + money(h.price),
              'primary full ' + (h.auction ? 'gold' : ''),
              h.i,
            ),
  ];
}
export function bidding(s) {
  const b = s.bid,
    h = listing(s),
    step = increment(h),
    amount = b.price + (b.turn ? step : 0);
  return [
    h.address,
    `<div class="auctionSign">${portrait(8)}<small>${b.turn ? 'Highest bid' : 'Opening price'}</small><h1>${money(b.price)}</h1></div>
    ${b.turn ? rival(b.rival, 'Outbid you · Round ' + b.turn) : '<p>Leo Grant and two other bidders are in the room. If nobody counters your bid, you own the home.</p>'}
    ${row('Cash left if you win', money(s.cash - amount), amount > s.cash ? 'bad' : '')}
    ${s.inspected & (1 << h.i) ? row('As-is appraisal', money(h.value)) : ''}
    <p>Allow for repairs and the ${Math.round(feeRate(s) * 100)}% sales fee. Leaving forfeits this listing.</p>`,
    pair(
      btn('bid', 'Pass', 'soft', 0),
      btn('bid', 'Bid ' + money(amount), 'primary', 1, s.cash < amount),
      btn('bid', 'Jump to ' + money(amount + step * 3), 'primary gold', 4, s.cash < amount + step * 3),
    ),
  ];
}
export function ledger(s) {
  const p = s.project,
    h = listing(s),
    v = worth(h, p),
    net = v - p.paid - p.spent - Math.round(v * feeRate(s));
  return (
    `<div class="note">${h.buyer.name} · ${heat(h)} market<p>${h.buyer.tip}</p></div>` +
    row('Purchase', money(p.paid)) +
    (p.studio.loan ? row('Loan repayment at sale', money(credit(h, p.studio.loan).repay)) : '') +
    row('Work, holding & fees', money(p.spent)) +
    row('Appraisal', money(v)) +
    row('Sales fee at appraisal', money(Math.round(v * feeRate(s)))) +
    row('Projected profit', signed(net), net >= 0 ? 'good' : 'bad') +
    '<p>Final bids may be above or below the appraisal. Restore all damage for a 6% bonus on the original market value. Five luxury jobs add another 3.5%.</p>' +
    cash(s)
  );
}
export function work(s, i, q, color) {
  const h = listing(s),
    p = s.project,
    b = blocked(p, i),
    paint = i === 3 || i === 4;
  if (b)
    return [
      jobs[i][0],
      '<p>' + b + '. Choose the highlighted task first.</p>',
      btn(
        'job',
        i === 5 ? 'Clear the lot' : i === 14 && p.jobs[15] ? 'Repair roof' : defects[h.issue],
        'primary full',
        i === 5 ? 0 : i === 14 && p.jobs[15] ? 1 : 15,
      ),
    ];
  const item = jobs[i],
    t = quote(s, i, q),
    diy = quote(s, i, q, true),
    poor = diy.cost > s.cash;
  return [
    i === 15 ? defects[h.issue] : item[0],
    `<div class="workTitle">${tile(i, 'tools4')}<div class="grow">${jobs[i][q + 3]}<small>${h.address}</small></div>${btn('sample', ic('eye') + 'Preview', 'soft', -1)}</div><div class="qualities">${[
      1, 2, 3,
    ]
      .map((k) =>
        btn(
          'quality',
          `<small>${['Basic', 'Classic', 'Luxury'][k - 1]}</small>${item[3 + k]}<strong>${money(quote(s, i, k).cost)}</strong>`,
          q === k ? 'chosen' : '',
          k,
        ),
      )
      .join('')}</div>
    ${paint ? `<div class="swatches">${colors.map((c, k) => btn('color', `<i style="background:${c}">${k === color ? ic('check') : ''}</i>`, 'swatch', k, false, paints[k])).join('')}</div>` : ''}
    ${h.buyer.wants.includes(i) ? '<div class="good note">Buyer favorite · ' + h.buyer.name + '</div>' : ''}
    ${row('Materials & labor', money(t.bill))}${row('Holding costs · ' + count(t.days, 'day'), money(t.hold))}
    ${row('Appraisal change', signed(t.gain), 'good')}${conditionBar(t.grade)}
    ${cash(s)}
    <p>DIY saves 24% on the job bill and adds one day of holding costs.</p>`,
    poor
      ? btn('money', 'Review budget', 'primary full')
      : pair(
          btn('diy', 'DIY · ' + money(diy.cost), 'soft', i),
          btn('hire', 'Hire · ' + money(t.cost), 'primary', i, t.cost > s.cash),
        ),
  ];
}
export function prepare(s, ad, pitch) {
  const p = s.project,
    h = listing(s),
    v = worth(h, p);
  const challenge = brief(s, ad);
  const net = v - p.paid - p.spent - adCost(h, ad) - Math.round(v * feeRate(s));
  return [
    'Sell at auction',
    `<div class="numbers">${chip('Invested', money(p.paid + p.spent))}${chip('Appraisal', money(v))}</div>
    ${btn('tour', portrait(5) + '<div class="grow">Private tour<small>' + (p.studio.tour.some(Boolean) ? signed(tourResult(s).bonus) + ' bidding bonus' : 'Match guests to features · Up to +6.5%') + '</small></div>' + ic('arrow'), 'line studio')}
    ${s.city.live.story === 1 ? row('Promise at current date', signed(C.promiseBonus(s))) : ''}
    <h3>Marketing</h3><div class="qualities">${ads
      .map((name, i) =>
        btn(
          'ad',
          `<small>${i + 3} bidders</small>${name}<strong>${money(adCost(h, i))}</strong>`,
          ad === i ? 'chosen' : '',
          i,
          adCost(h, i) > s.cash,
        ),
      )
      .join('')}</div>
    <h3>What will you highlight?</h3><div class="qualities">${interest
      .map((name, i) => {
        const n = interests[i].filter((k) => p.jobs[k]).length;
        return btn(
          'pitch',
          name + '<small>' + count(n, 'upgrade') + '</small>',
          pitch === i + 1 ? 'chosen' : '',
          i + 1,
          !n,
        );
      })
      .join('')}</div>
    <div class="note ${challenge.earned ? 'good' : ''}">${challenge.earned ? 'Buyer brief met · +' + money(challenge.bonus) + ' bidding value' : challenge.left < 0 ? 'Outside the buyer’s deadline' : 'Buyer brief · ' + challenge.done + '/3 finished'} · ${count(1 + ad, 'marketing day')}</div>
    <p>Highlight upgrades to attract higher bids. ${['You can decline two offers.', 'You can decline one more offer.', 'This sale will be final.'][p.tries]} Marketing is paid upfront.</p>
    ${row('Sales fee', Math.round(feeRate(s) * 100) + '%')}${row('Profit at appraisal', signed(net), net < 0 ? 'bad' : 'good')}${cash(s)}`,
    btn('startSale', art(1) + 'Start auction', 'primary gold full'),
  ];
}
export function sale(s) {
  const h = listing(s),
    p = s.project,
    list = saleBids(s),
    n = Math.min(list.length, p.sale.step),
    last = list[n - 1],
    done = n === list.length;
  const net = last ? last.price - p.paid - p.spent - Math.round(last.price * feeRate(s)) : 0;
  return [
    done ? 'Final offer' : 'Live auction',
    `<div class="auctionSign">${portrait(8)}<small>${h.address}</small>
    <h1 aria-live="polite">${last ? money(last.price) : 'Opening…'}</h1></div>
    ${bar(Math.round((100 * n) / list.length))}
    <div class="offers">${list
      .slice(Math.max(0, n - 3), n)
      .reverse()
      .map(({ k, price }) => `<div class="split">${rival(k, interest[k % 3])}<b>${money(price)}</b></div>`)
      .join('')}</div>
    ${done ? (p.studio.push ? '<div class="note">' + (p.studio.push === 2 ? 'Buyer raised the offer by 5.5%!' : 'Bidder walked away. The backup offer is 5.5% lower.') + '</div>' : btn('counter', 'Ask for 5.5% more · ' + pushChance(s) + '% chance', 'soft full') + '<small>If refused, the offer falls by 5.5%.</small>') : ''}
    ${last ? row('Net after all costs', signed(net), net < 0 ? 'bad' : 'good') : ''}`,
    done
      ? pair(
          p.tries < 2 ? btn('relist', 'Decline · 3 days', 'soft') : '',
          btn('accept', 'Accept ' + money(last.price), 'primary'),
        )
      : btn('skip', 'Skip bidding', 'soft full'),
  ];
}
export function receipt(s, { r, unlocked, win, rent, debt, income, contact, medals: earned }) {
  const h = listing(r, r.lot),
    net = profit(r);
  const area = gates.findIndex((n) => n === flips(s) && win);
  return [
    win ? 'Sold for a profit!' : 'Sale complete',
    `<div class="auctionSign">${art(win ? 4 : 2)}<small>${h.address} · ${count(r.days, 'day')}</small><h1 class="${win ? 'good' : 'bad'}">${signed(net)}</h1></div>` +
      row('Winning bid', money(r.price)) +
      row('Purchase', '−' + money(r.paid)) +
      row('Project costs', '−' + money(r.spent)) +
      row('Commission', '−' + money(r.fee)) +
      (debt ? row('Loan repaid · fee included in costs', money(debt)) : '') +
      (rent ? row('Rental income', signed(rent), 'good') : '') +
      (income ? row('Commercial income', money(income), 'good') : '') +
      (contact.shift
        ? row(C.people[contact.person][0] + ' · Trust', (contact.shift > 0 ? '+' : '') + contact.shift)
        : '') +
      row('Balance', money(s.cash)) +
      btn('visit', 'Revisit this home', 'soft full', 0) +
      (win
        ? `<div class="line">${art(6)}${count(r.stars, 'reputation star')} earned</div>`
        : '<p>Try a lower bid or focus on buyer favorites. Side jobs are available if you run low on cash.</p>') +
      (area > 0 ? `<div class="note good">${districts[area]} unlocked!</div>` : '') +
      medals.map(([a], i) => (earned & (1 << i) ? '<div class="good">★ ' + a + '</div>' : '')).join('') +
      goals
        .map(([a], i) => (unlocked & (1 << i) ? `<div class="good">${ic('check')} ${a}</div>` : ''))
        .join(''),
    btn('map', 'Find another home ' + ic('arrow'), 'primary full'),
  ];
}
export function help() {
  return `<h3>1 · Find a deal</h3><p>Pick a price on the map or open Listings. Green tags let you negotiate or pay the asking price. An inspection strengthens your offer. Purple gavels start a bidding contest. Inspect before buying to see hidden damage and the as-is appraisal.</p>
    <h3>2 · Renovate</h3><p>Start with buyer favorites. Each quote includes daily holding costs. DIY costs less and takes an extra day. Open the buyer brief for a timed bonus. Fix the structure to add extensions. Higher-end finishes pay better in expensive districts. Drag the home to rotate and tap a feature to work on it. Explore the garden plots and style your finished rooms in the Design studio. Watch for crew updates after 3, 7 and 11 jobs.</p>
    <h3>3 · Sell at auction</h3><p>Try a private tour. Match one unique feature to each guest, then choose a campaign and highlight your best work. A counteroffer can raise or lower the final bid. Watch the net profit after commission. You can turn down two offers before the final sale.</p>
    <h3>4 · Grow the business</h3><p>Unlock neighborhoods at 2, 6, 12 and 20 profitable flips. Spend stars on crew perks and complete 26 milestones. Open Manage to finance construction or let an unfinanced home at 70% condition. Rentals pay out after each auction sale.</p>
    <h3>5 · Work by hand</h3><p>Use Walk to explore and search for a hidden room. Drag to look around. Use the arrows, WASD or room tabs to move. Open Tools to clean, change walls, place furniture and buy neighboring land. Story decisions can change future auctions, prices and construction costs.</p>
    <h3>6 · Run the company</h3><p>Office lets you put projects on hold, assign a construction team, manage tenants and tackle six landmark campaigns. The first opens after one profitable flip. Every completed landmark pays you on house sales. In City you can revisit your designs and fund council projects.</p>
    <p>Tap cash to review your budget or find side work when funds are low. Tap the calendar for past sales. Progress saves automatically.</p>
    <p>Drag the map on phones. Use Tab and Enter to select, Escape to close or pause, and M to mute.</p>`;
}
export function settings(status) {
  return (
    `<div class="split"><h3>Audio</h3>${btn('mute', ic(mix.muted ? 'mute' : 'sound') + (mix.muted ? 'Muted' : 'Sound on'), 'soft')}</div>` +
    ['music', 'effects']
      .map(
        (k, i) =>
          `<label>${i ? 'Sound effects' : 'Music'}<input type="range" min="0" max="100" value="${mix[k]}" data-volume="${k}"><output>${mix[k]}%</output></label>`,
      )
      .join('') +
    (document.fullscreenEnabled
      ? btn(
          'fullscreen',
          ic('zoom') + (document.fullscreenElement ? 'Exit fullscreen' : 'Fullscreen'),
          'soft full',
        )
      : '') +
    `<div class="note" id="sync">${status}</div><p>Use Account & friends in the top right for cloud saves, login and resetting progress.</p>` +
    pair(btn('help', 'How to play', 'soft'), btn('privacy', 'Privacy', 'soft'))
  );
}
export function briefView(s) {
  const h = listing(s),
    p = s.project,
    b = brief(s);
  const text = b.left < 1 ? 'Deadline passed' : count(b.left, 'day') + ' left';
  return [
    'Buyer brief',
    `<div class="auctionSign">${portrait(h.seed % 6)}<h2>${h.buyer.name}</h2><p>${h.buyer.tip}</p></div>
    <div class="note">${row('Bonus bidding value', money(b.bonus), 'good')}${row('Move-in deadline', text)}</div>
    <p>Complete these jobs and get to auction by the deadline. Marketing takes one to three days.</p>
    ${b.wants.map((i) => btn('briefJob', ic(p.jobs[i] ? 'check' : 'hammer') + '<span class="grow">' + jobs[i][0] + '</span>' + (p.jobs[i] ? 'Done' : ic('arrow')), 'line', i, !!p.jobs[i])).join('')}`,
    btn('close', 'Back to work', 'primary full'),
  ];
}
