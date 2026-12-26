import * as C from './city.js';
import { flipStreet as contract } from './save-contract.js';
export const {
  emptyState,
  newSite,
  newTenant,
  newStudio,
  migrate,
  validState,
  mergeRecords,
  recordsFromState,
} = contract;
export const districts = ['Maplewood', 'Pine Ridge', 'Coral Bay', 'Crown Heights', 'Aspen Falls'];
export const gates = [0, 2, 6, 12, 20];
export const colors = [
  '#fff0c5',
  '#86c4b1',
  '#8fb8de',
  '#ffcf62',
  '#ef9075',
  '#a59cd0',
  '#475e77',
  '#c94b44',
];
export const paints = [
  'Buttermilk',
  'Sea glass',
  'Sky blue',
  'Honey',
  'Coral',
  'Lilac',
  'Midnight',
  'Cherry',
];
const streets = [
  ['Oak Lane', 'Birch Way', 'Maple St', 'Willow Dr', 'Clover Rd', 'Orchard Ave', 'Mill Lane'],
  ['Pine Trail', 'Cedar Rd', 'Fox Lane', 'Summit Dr', 'Forest Rd', 'Lodge Way', 'Ridge View'],
  ['Palm St', 'Surf Lane', 'Pier Rd', 'Beach Dr', 'Sunset Ave', 'Bay St', 'Ocean Way'],
  ['Regent St', 'King St', 'Pearl St', 'Prince Rd', 'Castle Dr', 'Rose Lane', 'Park Ave'],
  ['Alpine Pass', 'Ski Run', 'Silver Trail', 'Elk Way', 'Frost Dr', 'Summit Lane', 'Ice Lake'],
];
export const buyers = [
  {
    name: 'Young families',
    wants: [6, 7, 12, 10],
    tip: 'An extra bedroom and a practical kitchen go a long way.',
  },
  {
    name: 'Garden lovers',
    wants: [3, 4, 5, 0],
    tip: 'A welcoming front door, fresh paint and a blooming garden.',
  },
  {
    name: 'Design fans',
    wants: [8, 9, 6, 10],
    tip: 'They look for a polished interior with quality finishes.',
  },
  {
    name: 'Eco buyers',
    wants: [1, 2, 11, 14],
    tip: 'Efficient windows and solar power are top of the list.',
  },
  { name: 'Commuters', wants: [13, 7, 11, 4], tip: 'A secure garage and modern essentials sell this home.' },
];
export const defects = [
  'Cracked foundation',
  'Termite damage',
  'Leaking drain',
  'Attic mold',
  'Blocked gutters',
  'Damp basement',
];
// Base construction bill, appraisal gain, working days and material packages.
export const jobs = [
  ['Clear the lot', 900, 2100, 1, 'Skip hire', 'Junk removal', 'Salvage crew'],
  ['Repair roof', 4100, 6500, 4, 'Asphalt', 'Terracotta', 'Slate'],
  ['Replace windows', 2100, 3700, 2, 'Single pane', 'Double glazing', 'Oak frames'],
  ['Paint siding', 1600, 3350, 2, 'Matte', 'Satin', 'Weatherproof'],
  ['Front door', 750, 1420, 1, 'Panel', 'Glass insert', 'Craftsman'],
  ['Landscape', 1800, 2900, 2, 'Shrubs', 'Wildflowers', 'Rose garden'],
  ['Kitchen', 5200, 7800, 5, 'Laminate', 'Butcher block', 'Marble'],
  ['Bathroom', 3500, 5400, 3, 'Porcelain', 'Mosaic', 'Spa suite'],
  ['New flooring', 2300, 3650, 3, 'Vinyl', 'Oak', 'Walnut'],
  ['Living room', 2000, 3150, 2, 'Cozy', 'Retro', 'Designer'],
  ['Bedroom', 1700, 2750, 2, 'Cottage', 'Scandi', 'Boutique'],
  ['Rewire house', 2650, 4200, 3, 'Fuse box', 'Full rewire', 'Smart home'],
  ['Bedroom wing', 12500, 16400, 10, 'Guest room', 'Suite', 'Studio'],
  ['Build garage', 7600, 9900, 6, 'Carport', 'Single', 'Workshop'],
  ['Solar panels', 5600, 6900, 4, '3 kW', '5 kW', '8 kW'],
  ['Structural repair', 2800, 5800, 3, 'Stabilize', 'Restore', 'Rebuild'],
];
export const trades = [
  ['Supply deals', '5% off all materials per level.'],
  ['Fast crew', '10% less construction time per level.'],
  ['Sales agent', 'Reduce the selling fee by 1 point per level.'],
  ['Surveyor', 'Cut inspection costs by 30% per level.'],
];
export const goals = [
  ['First keys', 'Turn a profit on a home.'],
  ['Under the hammer', 'Win and profit on an auction buy.'],
  ['Curb appeal', 'Sell after all six exterior jobs.'],
  ['Inside out', 'Complete all six interior jobs.'],
  ['Room to grow', 'Add all three extensions.'],
  ['Fast flip', 'Profit in 10 days or less.'],
  ['Grand design', 'Sell a home in perfect condition.'],
  ['Double down', 'Earn $50,000 on one sale.'],
  ['The hills', 'Flip a Pine Ridge property.'],
  ['Sea change', 'Flip a Coral Bay property.'],
  ['High society', 'Flip a Crown Heights property.'],
  ['Seven figures', 'Sell a home for $1 million.'],
  ['Master builder', 'Sell a home with every job done.'],
  ['Dream team', 'Fully upgrade a crew skill.'],
  ['House proud', 'Earn five stars on a sale.'],
  ['Flip Street legend', '20 profitable flips, including a $1M sale and a win in every district.'],
];
export const ads = ['Local listing', 'Open house', 'Media tour'];
const round = (n) => Math.round(n / 50) * 50;
const unit = (seed, n) => {
  let a = (Math.imul(seed, 1597334677) + Math.imul(n, 3812015801)) | 0;
  a = Math.imul(a ^ (a >>> 16), 0x7feb352d);
  a = Math.imul(a ^ (a >>> 15), 0x846ca68b);
  return ((a ^ (a >>> 16)) >>> 0) / 4294967296;
};
export const count = (n, label) => n + ' ' + label + (n === 1 ? '' : 's');
export const money = (n) => (n < 0 ? '−' : '') + '$' + Math.abs(n).toLocaleString('en-US');
export const signed = (n) => (n > 0 ? '+' : '') + money(n);
export const flips = (s) => s.wins.reduce((a, b) => a + b, 0);
export const opened = (s, i) => flips(s) >= gates[i];
export function listing(s, i = s.project?.lot ?? s.bid?.lot ?? 0) {
  const d = s.district,
    site = s.project ? s.city?.live : null,
    marketWeek = site?.week || s.week,
    seed = marketWeek * 67 + d * 7 + i,
    r = (n) => unit(seed, n);
  const size = [1, 1.85, 3.9, 8.3, 15][d],
    first = marketWeek === 1 && d === 0;
  const auction = (i + marketWeek) % 3 === 2;
  const grade = first ? [43, 38, 65, 59, 24, 54, 45][i] : 20 + Math.floor(51 * r(1));
  const base = first
    ? [88500, 96000, 138000, 114500, 62500, 106000, 79500][i]
    : Math.round((size * (43500 + grade * 650 + 48000 * r(2))) / 500) * 500;
  const price = auction ? Math.round((base * (0.65 + 0.12 * r(3))) / 500) * 500 : base;
  const beds = 2 + Math.floor(r(6) * 2) + d,
    baths = 1 + Math.floor(r(7) * 1.65) + Math.floor(d / 2);
  const area = 650 + beds * 210 + Math.floor(42 * r(4)) * 10;
  const num = first ? [12, 48, 6, 23, 17, 34, 9][i] : 1 + Math.floor(188 * r(5));
  const issue = Math.floor(r(8) * 6),
    risk = grade < 35 ? 1.35 : grade < 55 ? 1 : 0.7;
  const value = round(base * (0.89 + r(9) * 0.13));
  const scale = Math.pow(size, 0.92) * (0.85 + area / 10500);
  const heat = Math.floor(r(11) * 3);
  return {
    i,
    d,
    seed,
    site,
    ...C.marketData(s, d, i),
    auction,
    grade,
    base,
    price: s.offers?.[i] ? negotiated(base, s.offers[i]) : price,
    beds,
    baths,
    area,
    issue,
    risk,
    heat,
    value,
    size,
    scale,
    address: num + ' ' + streets[d][i],
    buyer: buyers[Math.floor(r(10) * buyers.length)],
    year: 1912 + Math.floor(83 * r(12)),
    survey: Math.ceil(350 * size * (1 - 0.3 * (s.perks?.[3] || 0))),
    paint: [0, 1, 3, 2, 0, 6, 0][i],
    door: [4, 0, 7, 1, 3, 1, 7][i],
  };
}
export function inspect(s, h) {
  if (s.project || s.bid || s.cash < h.survey || s.inspected & (1 << h.i)) return false;
  s.cash -= h.survey;
  s.inspected |= 1 << h.i;
  s.day++;
  return true;
}
export function acquire(s, h, paid = h.price) {
  if (C.full(s) || s.project || paid > s.cash || s.passed & (1 << h.i) || h.auction !== !!s.bid) return false;
  s.bid = null;
  s.cash -= paid;
  s.city.live = { ...newSite(s.week), deal: s.offers[h.i], chapter: s.city.chapters[(s.week - 1) % 5] };
  s.day++;
  s.project = {
    lot: h.i,
    paid,
    spent: s.inspected & (1 << h.i) ? h.survey : 0,
    start: s.day,
    jobs: Array(16).fill(0),
    paint: h.paint,
    door: h.door,
    sale: null,
    tries: 0,
    studio: newStudio(),
  };
  return true;
}
export function enter(s, h) {
  if (C.full(s) || s.bid || s.project || !h.auction || h.price > s.cash || s.passed & (1 << h.i))
    return false;
  s.bid = { lot: h.i, price: h.price, turn: 0, rival: 0 };
  return true;
}
export const increment = (h) => Math.round(h.base / 60000) * 500 + 500;
export const rivalCap = (h, k) =>
  round(
    h.base * (0.78 + unit(h.seed, k + 14) * 0.28 + 0.025 * h.heat + (k === 0 ? (3 - h.bonds[0]) * 0.035 : 0)),
  );
export function bid(s, n) {
  const b = s.bid,
    h = listing(s);
  if (!b) return false;
  if (!n) {
    s.passed |= 1 << h.i;
    s.bid = null;
    s.day++;
    return 'lost';
  }
  if (![1, 4].includes(n)) return false;
  const tick = increment(h);
  const price = b.price + tick * (n - Number(!b.turn));
  if (s.cash < price) return false;
  const rivals = [0, 1, 2].filter((i) => rivalCap(h, i) >= price + tick);
  if (!rivals.length || b.turn >= 99) {
    acquire(s, h, price);
    return 'won';
  }
  const rival = rivals[Math.floor(unit(h.seed, b.turn + 30) * rivals.length)];
  b.rival = rival;
  b.price = Math.min(price + tick * (unit(h.seed, b.turn + 120) > 0.8 ? 2 : 1), rivalCap(h, rival));
  b.turn++;
  return 'outbid';
}
export const condition = (h, p) => {
  const weights = [8, 12, 8, 7, 4, 4, 7, 7, 6, 4, 4, 10, 0, 0, 0, 19];
  const total = p.jobs.reduce((a, q, i) => a + (q ? weights[i] : 0), 0);
  return Math.round(h.grade + ((100 - h.grade) * total) / 100);
};
export function gain(h, i, q) {
  const structural = i === 15,
    fav = h.buyer.wants.includes(i);
  const multiplier = structural ? h.risk : i >= 12 ? 1 : 1.14 - h.grade * 0.003;
  const quality = [0, 1, 1.36 + 0.06 * h.d, 1.62 + 0.18 * h.d][q];
  return round(jobs[i][2] * h.scale * quality * multiplier * (fav ? 1.34 : 1));
}
export function worth(h, p) {
  const extra = p.jobs.reduce((a, q, i) => a + gain(h, i, q), 0);
  const complete = condition(h, p) === 100;
  const bonus = complete ? h.base * 0.06 : 0;
  const premium = p.jobs.filter((q) => q === 3).length;
  return round(
    h.value + C.premium(h, p) + extra + bonus + additions(h, p) + (premium >= 5 ? h.base * 0.035 : 0),
  );
}
export const feeRate = (s) => 0.05 - 0.01 * s.perks[2];
export function quote(s, i, q, diy = false) {
  const p = s.project,
    h = listing(s),
    job = jobs[i];
  const days = Math.max(1, Math.ceil((job[3] + q - 1) * (1 - s.perks[1] * 0.1))) + (diy ? 1 : 0);
  const bill = round(
    job[1] *
      h.scale *
      (i === 15 ? h.risk : 1) *
      [0, 1, 1.55, 2.27][q] *
      (1 - s.perks[0] * 0.05 - (h.bonds[2] - 3) * 0.012) *
      (diy ? 0.76 : 1),
  );
  const hold = Math.ceil(days * h.size * 70);
  const after = structuredClone(p);
  after.jobs[i] = q;
  return {
    bill,
    days,
    hold,
    cost: bill + hold,
    gain: worth(h, after) - worth(h, p),
    grade: condition(h, after),
  };
}
export function blocked(p, i) {
  if (p.jobs[i]) return 'Done';
  if (i > 11 && i < 15 && !p.jobs[15]) return 'Fix structure first';
  if (i === 14 && !p.jobs[1]) return 'Repair roof first';
  if (i === 5 && !p.jobs[0]) return 'Clear the lot first';
  return '';
}
export function install(s, i, q, color, diy = false) {
  const p = s.project;
  if (!p || p.sale || blocked(p, i) || !jobs[i] || ![1, 2, 3].includes(q) || !colors[color]) return false;
  const offer = quote(s, i, q, diy);
  if (s.cash < offer.cost) return false;
  s.cash -= offer.cost;
  s.day += offer.days;
  p.spent += offer.cost;
  p.jobs[i] = q;
  if (i === 3) p.paint = color;
  if (i === 4) p.door = color;
  return true;
}
export const adCost = (h, i) => round(h.base * [0, 0.018, 0.045][i]);
export function market(s, ad) {
  const p = s.project,
    h = listing(s),
    cost = adCost(h, ad);
  if (!p || p.sale || s.cash < cost || ![0, 1, 2].includes(ad)) return false;
  s.cash -= cost;
  p.spent += cost;
  s.day += 1 + ad;
  p.sale = { ad, pitch: 0, step: 0 };
  return true;
}
// Buyers each value different features. The last two keep bidding until one reaches their limit.
export const interests = [
  [0, 1, 2, 3, 4, 5],
  [6, 7, 8, 9, 10, 11],
  [12, 13, 14, 15],
];
export function saleBids(s) {
  const h = listing(s),
    p = s.project,
    { ad, pitch } = p.sale;
  const challenge = brief(s);
  const v = worth(h, p) + C.promiseBonus(s) + tourResult(s).bonus + (challenge.earned ? challenge.bonus : 0),
    count = 3 + ad;
  const caps = Array.from({ length: count }, (_, k) => {
    const preferred = interests[k % 3],
      hit = preferred.filter((i) => p.jobs[i]).length;
    const bonus = pitch && pitch - 1 === k % 3 ? 0.012 * hit : 0;
    const mood = unit(h.seed, 250 + p.tries * 10 + k);
    return {
      k,
      amount: round(v * (0.865 + h.heat * 0.029 + ad * 0.032 + 0.129 * mood + hit * 0.006 + bonus)),
    };
  });
  // Replay the same sequence after reload. Give the player time to read each bid.
  const bids = [];
  let price = round(v * 0.72);
  for (let t = 0; t < 18; t++) {
    const left = caps.filter((c) => c.amount > price && c.k !== bids.at(-1)?.k);
    if (!left.length) break;
    const c = left[Math.floor(unit(h.seed, t + 620) * left.length)];
    price = Math.min(c.amount, price + round(v * (0.025 + 0.04 * unit(h.seed, t + 650))));
    bids.push({ k: c.k, price });
  }
  if (p.studio.push) {
    const last = bids.at(-1);
    if (p.studio.push === 2) last.price = round(last.price * 1.055);
    else {
      last.price = round(last.price * 0.945);
      last.k = bids.at(-2)?.k ?? 0;
    }
  }
  return bids;
}
export function relist(s) {
  const p = s.project;
  if (!p?.sale || p.tries >= 2) return false;
  p.sale = null;
  p.studio.push = 0;
  p.tries++;
  s.day += 3;
  return true;
}
export function profit(h) {
  return h.price - h.paid - h.spent - h.fee;
}
export function settle(s) {
  const p = s.project;
  if (!p?.sale) return false;
  const bids = saleBids(s);
  if (p.sale.step < bids.length) return false;
  const h = listing(s),
    price = bids.at(-1).price,
    fee = Math.round(price * feeRate(s));
  const r = {
    week: s.city.live.week,
    district: h.d,
    lot: h.i,
    paid: p.paid,
    spent: p.spent,
    price,
    fee,
    days: s.day - p.start,
    grade: condition(h, p),
    stars: 0,
  };
  const net = profit(r),
    win = net > 0,
    b = s.best;
  r.stars = win
    ? 1 +
      Number(r.grade >= 70) +
      Number(r.grade >= 90) +
      Number(net > h.base * 0.1) +
      Number(net > h.base * 0.2)
    : 0;
  const income = C.commerce(s);
  s.city.revenue = Math.min(1e12, s.city.revenue + income);
  const rent = collect(s),
    debt = credit(h, p.studio.loan).repay;
  s.cash = Math.min(1e12, s.cash + price - fee - debt + rent + income);
  s.stars += r.stars;
  if (win) s.wins[h.d] = Math.min(999999, s.wins[h.d] + 1);
  s.best = {
    profit: Math.max(b.profit, net),
    sale: Math.max(price, b.sale),
    flips: Math.max(b.flips, Math.min(999999, flips(s))),
    earned: Math.min(1e9, b.earned + Math.max(0, net)),
  };
  const j = p.jobs,
    prev = s.feats;
  [
    win,
    win && h.auction,
    j.slice(0, 6).every(Boolean),
    j.slice(6, 12).every(Boolean),
    j.slice(12, 15).every(Boolean),
    win && r.days <= 10,
    r.grade === 100,
    net >= 50000,
    win && h.d === 1,
    win && h.d === 2,
    win && h.d === 3,
    price >= 1e6,
    j.every(Boolean),
    s.perks.includes(3),
    r.stars === 5,
    flips(s) >= 20 && s.best.sale >= 1e6 && s.wins.slice(0, 4).every(Boolean),
  ].forEach((won, i) => {
    if (won) s.feats |= 1 << i;
  });
  const medals = award(s, win, h, p, price);
  const contact = C.finish(s, price);
  s.history = [r, ...s.history].slice(0, 30);
  s.project = null;
  nextWeek(s);
  return { r, contact, income, rent, debt, medals, unlocked: s.feats ^ prev, win };
}
export function nextWeek(s) {
  if (s.project || s.bid) return false;
  s.offers.fill(0);
  s.week++;
  s.day += 7;
  s.inspected = s.passed = 0;
  return true;
}
export function travel(s, i) {
  if (!opened(s, i) || s.project || s.bid || i === s.district) return false;
  s.district = i;
  nextWeek(s);
  return true;
}
export function train(s, i) {
  const cost = (s.perks[i] + 1) * 2;
  if (!trades[i] || s.perks[i] >= 3 || s.stars < cost || s.project?.sale) return false;
  s.stars -= cost;
  if (++s.perks[i] === 3) s.feats |= 1 << 13;
  return true;
}

// Buyers with a move-in deadline will bid higher on three specific completed jobs.
export function brief(s, ad = null) {
  const p = s.project,
    h = listing(s);
  const wants = h.buyer.wants.filter((_, i) => i !== h.seed % 4);
  const budget = 10 + wants.reduce((n, i) => n + jobs[i][3], 0) + (wants.some((i) => i >= 12) ? 4 : 0);
  const done = wants.filter((i) => p.jobs[i]).length;
  const left = budget - (s.day - p.start) - (ad === null ? 0 : 1 + ad);
  const earned = left >= 0 && done === 3;
  const bonus = round(h.base * 0.08);
  return { left, wants, bonus, done, earned };
}
// The seller may counter an ambitious offer or walk away. A deal is locked to its lot.
export const discounts = [0, 4, 9, 15];
const negotiated = (base, i) => round(base * (1 - discounts[i] / 100));
export function bargain(s, h, level) {
  const surveyed = !!(s.inspected & (1 << h.i));
  const pressure = unit(h.seed, 407) * 0.53 + 0.24 - 0.095 * h.heat + (surveyed ? 0.16 : 0);
  const ask = [0, 0.11, 0.39, 0.63][level];
  const answer = pressure >= ask ? level : pressure >= ask - 0.2 ? level - 1 : 0;
  return { price: negotiated(h.base, level), answer, final: negotiated(h.base, answer) };
}
export function negotiate(s, h, level) {
  if (s.bid || s.project || h.auction || s.offers[h.i] || s.passed & (1 << h.i) || ![1, 2, 3].includes(level))
    return false;
  const deal = bargain(s, h, level);
  s.day++;
  if (deal.answer) s.offers[h.i] = deal.answer;
  else s.passed |= 1 << h.i;
  return deal;
}
export function credit(h, level) {
  const amount = round(h.base * [0, 0.12, 0.29][level]);
  const fee = round(amount * (level === 1 ? 0.06 : 0.11));
  return { amount, fee, repay: amount + fee };
}
export function borrow(s, level) {
  const p = s.project;
  if (!p || p.sale || p.studio.loan || ![1, 2].includes(level)) return false;
  const { amount, fee } = credit(listing(s), level);
  if (s.cash + amount > 1e12) return false;
  p.studio.loan = level;
  s.cash += amount;
  p.spent += fee;
  return true;
}
export const furniture = ['Wildflower', 'Nordic', 'Art Deco', 'Pop art'];
export const rooms = [6, 7, 9, 10];
export const yards = [
  ['Swimming pool', 6400, 5],
  ['Pergola', 2100, 2],
  ['Greenhouse', 1650, 2],
  ['Adventure playset', 1300, 1],
  ['Fire pit', 950, 1],
  ['Outdoor kitchen', 3200, 3],
  ['Hot tub', 2600, 2],
  ['Garden studio', 4300, 4],
];
// Each buyer type wants two garden features and one interior design collection.
const tastes = [
  [3, 0, 1],
  [2, 1, 0],
  [6, 5, 2],
  [2, 4, 1],
  [7, 5, 3],
];
export function taste(h) {
  const [first, second, style] = tastes[buyers.indexOf(h.buyer)];
  return { gardens: [first, second], style };
}
export function packageDeal(h, kind, i) {
  const yard = kind === 'yard';
  const fav = yard ? taste(h).gardens.includes(i) : taste(h).style === i;
  const base = yard ? yards[i][1] : [650, 800, 1100, 900][i];
  const days = yard ? yards[i][2] : 1;
  const price = round(base * h.scale) + Math.ceil(days * 70 * h.size);
  const value = round(base * h.scale * (fav ? 1.71 : 1.04));
  return { price, value, fav, days };
}
export function buyPackage(s, kind, slot, i) {
  const p = s.project;
  if (!p || p.sale || !['yard', 'decor'].includes(kind)) return false;
  const yard = kind === 'yard',
    slots = p.studio[kind];
  if (!Number.isInteger(slot) || slot < 0 || slot >= slots.length || !(yard ? yards : furniture)[i])
    return false;
  if (yard ? !p.jobs[0] || slots.includes(i + 1) : !p.jobs[rooms[slot]] || slots[slot] === i + 1)
    return false;
  const { price, days } = packageDeal(listing(s), kind, i);
  if (s.cash < price) return false;
  slots[slot] = i + 1;
  s.cash -= price;
  s.day += days;
  p.spent += price;
  return true;
}
export const news = [
  [
    'Original oak',
    'There’s solid oak under the carpet. Restoring it could charm vintage buyers.',
    'Restore the oak',
    1150,
    2800,
    3,
  ],
  [
    'Film location',
    'A film crew wants to shoot a garden scene. They’ll pay you for four days on site.',
    'Host the shoot',
    -1250,
    0,
    4,
  ],
  [
    'Roof space',
    'The architect spotted a chance to add skylights above the stairwell.',
    'Order skylights',
    1850,
    3100,
    2,
  ],
  [
    'Native habitat',
    'The garden club will supply native plants if you put in the labor.',
    'Volunteer',
    0,
    1800,
    3,
  ],
  [
    'Canopy orchard',
    'A nearby orchard is selling mature fruit trees for transplanting.',
    'Plant fruit trees',
    1100,
    2400,
    2,
  ],
  [
    'Vintage finds',
    'A collector wants the original light fittings. Losing the vintage touch may put buyers off.',
    'Sell fittings',
    -2350,
    -1300,
    1,
  ],
  [
    'Craft showcase',
    'The local design guild will publish a feature on your renovation if you host a workshop.',
    'Host workshop',
    600,
    2500,
    4,
  ],
  [
    'Fast delivery',
    'A supplier has a rush slot. Pay to finish your next shipment two days early.',
    'Pay for express',
    900,
    0,
    -2,
  ],
];
export function incident(h, i) {
  const [title, desc, label, cost, value, days] = news[(h.seed + i * 3) % news.length];
  return { title, desc, label, cost: round(cost * h.scale), value: round(value * h.scale), days };
}
export function pending(p) {
  return p.studio.events.findIndex((e, i) => !e && p.jobs.filter(Boolean).length >= 3 + i * 4);
}
export function decide(s, choice) {
  const p = s.project;
  if (!p || p.sale || ![1, 2].includes(choice)) return false;
  const i = pending(p);
  if (i < 0) return false;
  const { cost, days } = incident(listing(s), i);
  if (choice === 1) {
    if (cost > s.cash || s.cash - cost > 1e12 || s.day + days < p.start) return false;
    // Payments are project credits, capped at existing expenditure.
    const bill = Math.max(-p.spent, cost);
    s.cash -= bill;
    p.spent += bill;
    s.day += days;
  }
  p.studio.events[i] = choice;
  return true;
}
export function additions(h, p) {
  const t = p.studio;
  let extra = 0;
  for (const kind of ['yard', 'decor'])
    for (const id of t[kind]) if (id) extra += packageDeal(h, kind, id - 1).value;
  if (t.decor.every(Boolean) && new Set(t.decor).size === 1) extra += round(h.base * 0.024);
  t.events.forEach((e, i) => {
    if (e === 1) extra += incident(h, i).value;
  });
  return extra;
}

// The three visitors share some interests. Each stop can be assigned once per property.
export const highlights = [
  ['Garden', [5]],
  ['Street view', [3, 4]],
  ['Insulation', [1, 2]],
  ['Kitchen', [6]],
  ['Bathroom', [7]],
  ['Lounge', [9]],
  ['Bedroom', [10]],
  ['Guest wing', [12]],
  ['Garage', [13]],
  ['Solar', [14]],
  ['Garden feature', []],
  ['Styled room', []],
];
const visitors = [
  ['a place to cook or entertain', [3, 5, 10]],
  ['a quiet retreat', [4, 6, 7]],
  ['a lower power bill', [2, 9]],
  ['a striking first impression', [0, 1, 11]],
  ['space for a growing family', [7, 8, 6]],
  ['an outdoor escape', [0, 10]],
  ['a polished interior', [11, 4, 5]],
  ['a practical home base', [8, 3, 2]],
];
export function audience(h) {
  return [0, 1, 2].map((i) => visitors[(h.seed + i * 3) % visitors.length]);
}
export function features(p) {
  return highlights.map(([, ids], i) =>
    i === 10
      ? p.studio.yard.some(Boolean)
      : i === 11
        ? p.studio.decor.some(Boolean)
        : ids.some((k) => p.jobs[k]),
  );
}
export function tourResult(s, choices = s.project.studio.tour) {
  const h = listing(s),
    guests = audience(h);
  const matches = choices.map((v, i) => guests[i][1].includes(v - 1));
  const total = matches.filter(Boolean).length;
  return { matches, total, bonus: round(h.base * [0, 0.012, 0.032, 0.065][total]) };
}
export function host(s, choices) {
  const p = s.project;
  if (!p || p.sale || p.studio.tour.some(Boolean) || choices.length !== 3 || !choices.some(Boolean))
    return false;
  const open = features(p),
    used = choices.filter(Boolean);
  if (used.some((i) => !open[i - 1]) || used.length !== new Set(used).size) return false;
  p.studio.tour = [...choices];
  s.day++;
  return true;
}
export function pushChance(s) {
  return 35 + listing(s).heat * 12 + tourResult(s).total * 8;
}
export function counter(s) {
  const p = s.project;
  if (!p?.sale || p.studio.push || p.sale.step < saleBids(s).length) return false;
  p.studio.push = 100 * unit(listing(s).seed, 285 + p.tries) < pushChance(s) ? 2 : 1;
  return true;
}
export function leaseQuote(s) {
  const p = s.project,
    h = listing(s),
    grade = condition(h, p);
  const value = round(worth(h, p) * 0.9);
  const income = round(
    value *
      (0.012 +
        (grade >= 90 ? 0.005 : 0) +
        (p.jobs[12] ? 0.004 : 0) +
        (p.studio.decor.every(Boolean) ? 0.003 : 0)),
  );
  return { week: s.city.live.week, lot: h.i, district: h.d, value, income, terms: 0, cost: p.paid + p.spent };
}
export function lease(s) {
  const p = s.project;
  if (!p || p.sale || s.rentals.length >= 3 || p.studio.loan || p.tries || condition(listing(s), p) < 70)
    return false;
  s.rentals.push(leaseQuote(s));
  s.city.tenants.push(newTenant());
  C.finish(s, 0);
  s.project = null;
  nextWeek(s);
  return true;
}
export const rentDue = (r) => (r.terms % 4 === 3 ? Math.round(r.income / 2) : r.income);
function collect(s) {
  return s.rentals.reduce((n, r, i) => n + C.processLease(s, i), 0);
}
export function liquidate(s, i) {
  const r = s.rentals[i];
  if (!r || s.bid || s.project?.sale) return false;
  s.cash = Math.min(1e12, s.cash + r.value);
  s.rentals.splice(i, 1);
  s.city.tenants.splice(i, 1);
  return true;
}
export const medals = [
  ['Sharp negotiator', 'Get at least 9% off the asking price.'],
  ['Curator', 'Furnish all four rooms in a single style.'],
  ['Green thumb', 'Build both of the buyer’s favorite garden features.'],
  ['Perfect host', 'Match every visitor on a private tour.'],
  ['Poker face', 'Win a higher final offer at auction.'],
  ['Leveraged', 'Turn a profit after financing construction.'],
  ['Landlord', 'Collect rent from three properties at once.'],
  ['Snow business', 'Flip your first home in Aspen Falls.'],
  ['Top of the world', 'Sell for $3 million or more.'],
  ['Empire', 'Reach 40 profitable sales with wins in all five districts.'],
];
function award(s, win, h, p, price) {
  const before = s.medals,
    t = p.studio;
  if (win)
    [
      s.city.live.deal >= 2,
      t.decor.every(Boolean) && new Set(t.decor).size === 1,
      taste(h).gardens.every((k) => t.yard.includes(k + 1)),
      tourResult(s).total === 3,
      t.push === 2,
      !!t.loan,
      s.rentals.length === 3,
      h.d === 4,
      price >= 3e6,
      flips(s) >= 40 && s.wins.every(Boolean),
    ].forEach((got, i) => {
      if (got) s.medals |= 1 << i;
    });
  return s.medals ^ before;
}
