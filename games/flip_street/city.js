import * as E from './economy.js';
const round = (n) => Math.round(n / 50) * 50;
const pop = (n) => n.toString(2).replaceAll('0', '').length;
const live = (s) => s.project && !s.project.sale && !s.bid;
const spend = (s, cost, days = 0, site = false) => {
  if (!Number.isSafeInteger(cost) || cost < 0 || s.cash < cost || s.project?.sale || s.bid) return false;
  s.cash -= cost;
  s.day += days;
  if (site) s.project.spent += cost;
  return true;
};
export const cycles = [
  ['Steady', 0, 'Balanced demand', -1],
  ['Family boom', 4, 'Buyers want extra bedrooms', 12],
  ['Slow market', -6, 'Buyers want lower energy bills', 14],
  ['Design boom', 7, 'Buyers want renovated kitchens', 6],
  ['Credit squeeze', -4, 'Buyers want sound foundations', 15],
  ['Garden rush', 3, 'Buyers want landscaping', 5],
];
export const councilNames = ['Pocket park', 'Streetcar stop', 'Village school'];
export const staff = [
  ['Marco · Construction team', 9000, 'Run three sites and assign construction while you work elsewhere.'],
  [
    'Ivy · Interior designer',
    15500,
    'Save 25% on individual pieces. Collections and handmade interiors are worth more.',
  ],
  [
    'Sam · Property manager',
    26000,
    'Fill vacancies automatically, settle maintenance and collect premium rents.',
  ],
];
export const people = [
  ['Leo Grant', 0, 'Rival developer', 'Leo eases off at auction when you earn his respect.'],
  ['Rosa & Ben', 3, 'Longtime residents', 'Their recommendations lift the value of restored homes.'],
  ['Marco Silva', 7, 'Contractor', 'Trust earns a discount on every construction quote.'],
  ['Jade West', 5, 'Touring singer', 'Her publicity lifts offers on designer interiors.'],
  ['Mina Park', 6, 'Local historian', 'Her research increases the value of every discovered room.'],
];
export const stories = [
  [
    [
      'The challenge',
      'I’ve got a buyer lined up. Think you can beat my ten-day remodel?',
      'Get to auction within 10 days.',
    ],
    ['A truce', 'We could share equipment. My crew needs somewhere to park.', 'Build a garage.'],
    [
      'Partners',
      'I’ll bring investors if you show us an addition that can pay its own way.',
      'Build a bedroom wing.',
    ],
  ],
  [
    [
      'One last summer',
      'Ben carved our initials in the old timber. Could you save the original details?',
      'Restore the original features.',
    ],
    [
      'The breakfast nook',
      'Our grandkids remember the smell of cinnamon in that kitchen.',
      'Install a classic or luxury kitchen.',
    ],
    [
      'A place to return',
      'We’d love to bring the family back for one last picnic.',
      'Add a pergola or outdoor kitchen.',
    ],
  ],
  [
    [
      'A fair start',
      'My apprentice needs a safe building to work on. Can we tackle the big repair first?',
      'Finish structural repair.',
    ],
    [
      'The workshop',
      'I can train another carpenter if we have a proper workspace.',
      'Build a workshop-grade garage.',
    ],
    ['The showcase', 'Let me take the team photo outside our best work.', 'Reach 100% condition.'],
  ],
  [
    [
      'The green room',
      'I need a lounge that looks like a midnight record cover.',
      'Renovate the lounge and furnish it in Art Deco.',
    ],
    [
      'Poolside premiere',
      'The music video opens with a red door and ends at the pool.',
      'Paint the door cherry and add a pool.',
    ],
    [
      'Encore',
      'My next album starts at home. I want a real piano under a reading lamp.',
      'Place a piano and a floor lamp.',
    ],
  ],
  [
    [
      'A missing page',
      'The old deed mentions a room that isn’t on the plans.',
      'Find and open the hidden room.',
    ],
    [
      'The archive',
      'An archivist will fund a reading room for the neighborhood.',
      'Keep the hidden find and place a bookcase.',
    ],
    [
      'An old soul',
      'Show the council how to preserve a home without sacrificing comfort.',
      'Restore the original details and reach 90% condition.',
    ],
  ],
];
export const exhibits = [
  'Brass compass',
  'Tin toy train',
  'Opera glasses',
  'Lost master tape',
  'Silver locket',
  'Stained glass',
  'Carved music box',
  'Ship in a bottle',
  'Brass telescope',
  'Pocket watch',
  'First edition',
  'Golden violin',
];
export const pieces = [
  ['Sofa', 550],
  ['Oak table', 350],
  ['Armchair', 290],
  ['Canopy bed', 870],
  ['Floor lamp', 180],
  ['Bookcase', 340],
  ['Monstera', 110],
  ['Woven rug', 250],
  ['Fridge', 690],
  ['Stove', 880],
  ['Radio', 145],
  ['Washer', 610],
  ['Television', 700],
  ['Aquarium', 580],
  ['Sculpture', 950],
  ['Piano', 1250],
];
export const divisions = ['Kitchen ↔ Bath', 'Lounge ↔ Bedroom', 'Kitchen ↔ Lounge', 'Bath ↔ Bedroom'];
export const decode = (n) => ({ cell: n % 48, type: Math.floor(n / 48) % 16, rotation: Math.floor(n / 768) });
export const encode = (cell, type, rotation) => cell + 48 * type + 768 * rotation;
export const encodeRoom = (cell) => Math.floor(cell / 12);
export const findId = (h) => h.seed % exhibits.length;
export const storyId = (s) => (s.city.live.week ? (s.city.live.week - 1) % 5 : 0);
export const storyAt = (s) => stories[storyId(s)][s.city.live.chapter % 3];
export function met(s) {
  const v = s.city.live,
    p = s.project,
    j = p.jobs,
    has = (t) => v.items.some((n) => decode(n).type === t);
  return !![
    [s.day - p.start <= 10, j[13], j[12]],
    [v.style === 1, j[6] >= 2, [2, 6].some((n) => p.studio.yard.includes(n))],
    [j[15], j[13] === 3, E.condition(E.listing(s), p) === 100],
    [j[9] && p.studio.decor[2] === 3, j[4] && p.door === 7 && p.studio.yard.includes(1), has(15) && has(4)],
    [v.secret, v.secret === 1 && has(5), v.style === 1 && E.condition(E.listing(s), p) >= 90],
  ][storyId(s)][v.chapter % 3];
}
export function choose(s, i) {
  const v = s.city.live;
  if (!live(s) || v.story || ![1, 2, 3].includes(i)) return false;
  if (i === 2 && !spend(s, round(E.listing(s).base * 0.012), 0, true)) return false;
  v.story = i;
  return true;
}
export function localBoost(c, d, i) {
  const street = c.blocks.slice(d * 7, d * 7 + 7);
  return (
    Math.min(10, Math.floor(street.reduce((a, b) => a + b, 0) / 2) + Number(street[i] > 0)) +
    pop(c.councils[d]) * 2
  );
}
export function marketData(s, d, i) {
  const city = s.city;
  if (!city || city.live.classic) return { cycle: 0, boost: 0, bonds: [3, 3, 3, 3, 3], staff: 0 };
  return {
    cycle: city.turn ? 1 + ((city.turn - 1) % 5) : 0,
    boost: localBoost(city, d, i),
    bonds: city.bonds,
    staff: city.staff,
  };
}
export function premium(h, p) {
  const v = h.site;
  if (!v) return 0;
  let total = (h.boost + cycles[h.cycle][1] + (p.jobs[cycles[h.cycle][3]] ? 5 : 0)) * 0.01 * h.base;
  total += pop(v.clean) * round(950 * h.scale);
  if (v.style)
    total += round(
      h.base *
        (v.style === 1
          ? (h.year < 1960 ? 0.079 : 0.046) + (h.bonds[1] - 3) * 0.004
          : h.year >= 1960
            ? 0.072
            : 0.05),
    );
  if (v.layout) total += round((pop(v.layout & 12) * 1650 + pop(v.layout & 3) * 1150) * h.scale);
  if (v.secret) total += round(h.base * (v.secret === 1 ? 0.052 : 0.024) + (h.bonds[4] - 3) * 300 * h.scale);
  if (v.annex) total += round(h.base * (v.annex === 1 ? 0.44 : 0.65));
  const ids = new Set(v.items.map((n) => decode(n).type));
  const furnished = [0, 1, 2, 3].filter(
    (k) => v.items.filter((n) => encodeRoom(n % 48) === k).length >= 3,
  ).length;
  total += round(h.scale * ([...ids].reduce((sum, i) => sum + pieces[i][1] * 1.18, 0) + 900 * furnished));
  if (h.staff & 2) total += round(h.scale * 450 * (furnished + p.studio.decor.filter(Boolean).length));
  if (p.studio.decor.some(Boolean)) total += round(h.base * (h.bonds[3] - 3) * 0.004);
  return total;
}
export function promiseBonus(s) {
  const h = E.listing(s);
  return s.city.live.story === 1 ? round(h.base * (met(s) ? 0.086 : -0.025)) : 0;
}
export const pieceCost = (h, t) => round(pieces[t][1] * h.scale * (h.staff & 2 ? 0.75 : 1));
export function place(s, t, cell, turn, from = -1) {
  if (
    !live(s) ||
    !pieces[t] ||
    ![0, 1, 2, 3].includes(turn) ||
    !Number.isInteger(cell) ||
    cell < 0 ||
    cell >= 48
  )
    return false;
  const a = s.city.live.items,
    idx = a.findIndex((n) => n % 48 === from);
  if (a.some((n) => n % 48 === cell && cell !== from)) return false;
  if (from !== -1) {
    if (idx < 0 || decode(a[idx]).type !== t) return false;
    a[idx] = encode(cell, t, turn);
  } else {
    if (a.length >= 24 || !spend(s, pieceCost(E.listing(s), t), 0, true)) return false;
    a.push(encode(cell, t, turn));
  }
  return true;
}
export function remove(s, cell) {
  const a = s.city.live.items,
    idx = a.findIndex((n) => n % 48 === cell);
  if (!live(s) || idx < 0) return false;
  a.splice(idx, 1);
  return true;
}
export const wallPrice = (h) => round(h.scale * 750);
export function remodel(s, i) {
  if (!live(s) || !divisions[i] || !spend(s, wallPrice(E.listing(s)), 1, true)) return false;
  s.city.live.layout ^= 1 << i;
  return true;
}
export function costOf(h, kind, i) {
  if (kind === 'style') return round(h.base * (i === 1 ? 0.031 : 0.042));
  if (kind === 'annex') return round(h.base * (i === 1 ? 0.29 : 0.47));
  return round((i === 1 ? 240 : 160) * h.scale);
}
export function commission(s, kind, i) {
  const v = s.city.live;
  if (
    !live(s) ||
    !['style', 'annex', 'clean'].includes(kind) ||
    ![1, 2].includes(i) ||
    (kind === 'clean' ? v.clean & i : v[kind]) ||
    (kind === 'annex' && !s.project.jobs[15])
  )
    return false;
  if (!spend(s, costOf(E.listing(s), kind, i), kind === 'clean' ? 1 : kind === 'style' ? 2 : i * 4, true))
    return false;
  v[kind] |= i;
  return true;
}
export function clue(s, i) {
  if (!live(s) || ![0, 1, 2].includes(i) || s.city.live.clues & (1 << i)) return false;
  s.city.live.clues |= 1 << i;
  return true;
}
export function reveal(s, i) {
  const v = s.city.live,
    h = E.listing(s);
  if (!live(s) || v.clues !== 7 || v.secret || ![1, 2].includes(i)) return false;
  if (i === 1) s.city.finds |= 1 << findId(h);
  else {
    const value = Math.min(s.project.spent, round(h.base * 0.026));
    s.cash += value;
    s.project.spent -= value;
  }
  v.secret = i;
  s.day++;
  return true;
}
export function council(s, d, i) {
  const mask = s.city.councils[d],
    street = s.city.blocks.slice(d * 7, d * 7 + 7),
    houses = street.reduce((n, x) => n + x, 0);
  const price = round([6000, 17000, 31000][i] * [1, 1.85, 3.9, 8.3, 15][d]),
    needed = [1, 3, 6][i];
  return { price, needed, houses, built: !!(mask & (1 << i)) };
}
export function buildCivic(s, d, i) {
  const o = council(s, d, i);
  if (!councilNames[i] || o.built || o.houses < o.needed || !spend(s, o.price, 3)) return false;
  s.city.councils[d] |= 1 << i;
  s.stars += 2;
  return true;
}
export function staffUp(s, i) {
  if (!staff[i] || s.city.staff & (1 << i) || !spend(s, staff[i][1])) return false;
  s.city.staff |= 1 << i;
  if (i === 2) for (const t of s.city.tenants) t.status = 0;
  return true;
}
export const capacity = (s) => (s.city.staff & 1 ? 3 : 2);
export const full = (s) => s.city.sites.length >= capacity(s);
export function park(s, job = -1, quality = 1) {
  const c = s.city,
    p = s.project;
  if (!live(s) || full(s)) return false;
  let due = 0;
  if (job !== -1) {
    if (!(c.staff & 1) || !E.jobs[job] || E.blocked(p, job) || ![1, 2, 3].includes(quality)) return false;
    const quote = E.quote(s, job, quality);
    if (!spend(s, quote.cost, 0, true)) return false;
    due = s.day + quote.days;
  }
  c.sites.push({
    district: s.district,
    site: c.live,
    p,
    due,
    job: Math.max(0, job),
    quality: due ? quality : 0,
  });
  s.project = null;
  c.live = E.newSite();
  advance(s);
  return true;
}
function advance(s) {
  s.week++;
  s.offers.fill(0);
  s.inspected = s.passed = 0;
}
export function resume(s, i) {
  const c = s.city,
    slot = c.sites[i];
  if (!slot || s.bid || s.project?.sale) return false;
  if (s.project && !park(s)) return false;
  c.sites.splice(i, 1);
  s.project = slot.p;
  s.district = slot.district;
  c.live = slot.site;
  if (slot.due) {
    s.day = Math.max(slot.due, s.day);
    slot.p.jobs[slot.job] = slot.quality;
  }
  advance(s);
  s.offers[slot.p.lot] = slot.site.deal;
  return true;
}
export function recall(s, a) {
  return {
    ...s,
    district: a.district,
    week: a.site.week,
    city: { ...s.city, live: a.site },
    project: { ...a, studio: { ...E.newStudio(), decor: a.decor, yard: a.yard } },
  };
}
export function finish(s, price) {
  const c = s.city,
    p = s.project,
    h = E.listing(s),
    v = c.live,
    grade = E.condition(h, p);
  const person = storyId(s);
  let shift = 0;
  if (v.story) {
    shift = v.story === 1 ? (met(s) ? 2 : -2) : v.story === 2 ? 1 : -1;
    c.bonds[person] = Math.max(0, Math.min(10, c.bonds[person] + shift));
    c.chapters[person] = Math.min(999999, c.chapters[person] + 1);
  }
  c.archive.unshift({
    district: h.d,
    lot: h.i,
    jobs: [...p.jobs],
    paint: p.paint,
    door: p.door,
    decor: [...p.studio.decor],
    yard: [...p.studio.yard],
    site: v,
    price,
    grade,
  });
  c.archive.length = Math.min(144, c.archive.length);
  if (p.jobs.some(Boolean) || v.items.length || v.style || v.clean || v.annex || v.layout || v.secret) {
    const b = h.d * 7 + h.i;
    c.blocks[b] = Math.min(999999, c.blocks[b] + 1);
    if (v.annex) {
      const k = b + neighbor(h.i) - h.i;
      c.blocks[k] = Math.min(999999, c.blocks[k] + 1);
    }
  }
  c.turn++;
  c.live = E.newSite();
  return { shift, person };
}
export const neighbor = (i) => [1, 2, 1, 4, 5, 6, 5][i];
export const tenantStates = ['Leased', 'Vacant', 'Plumbing fault', 'Noise dispute'];
export const rentPlans = ['Standard', 'Affordable', 'Premium'];
export function rent(s, i) {
  const r = s.rentals[i],
    t = s.city.tenants[i];
  return Math.round(E.rentDue(r) * [1, 0.9, 1.23][t.rent] * (t.status === 1 ? 0 : t.status ? 0.45 : 1));
}
export function processLease(s, i) {
  const r = s.rentals[i],
    t = s.city.tenants[i];
  const amount = rent(s, i);
  r.terms++;
  if (s.city.staff & 4) {
    t.status = 0;
    return amount;
  }
  if (t.care) t.care--;
  else if (!t.status && r.terms % [4, 7, 2][t.rent] === 0) t.status = 1 + ((r.week + r.terms + i) % 3);
  return amount;
}
export function changeRent(s, i, rate) {
  const t = s.city.tenants[i];
  if (!t || ![0, 1, 2].includes(rate) || t.rent === rate || s.project?.sale) return false;
  t.rent = rate;
  return true;
}
export function fixLease(s, i, choice) {
  const t = s.city.tenants[i],
    r = s.rentals[i];
  if (!t?.status || ![0, 1].includes(choice) || !spend(s, choice ? r.income : 0, choice ? 0 : 4))
    return false;
  t.status = 0;
  t.care = choice ? 5 : 1;
  return true;
}
export const payouts = [2800, 6500, 12100, 23200, 44000, 79000];
export const commerce = (s) =>
  s.city.projects.reduce(
    (n, v, i) => n + (v.stage === 25 ? payouts[i] + Math.round(v.score / 10) * 5 : 0),
    0,
  );
