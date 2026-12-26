import { money, flips, count } from './economy.js';
import { btn, ic, art, portrait, bar, row } from './ui.js';
import { payouts } from './city.js';
import { cue } from './audio.js';

// Each deed covers six districts or wings. Each wing has four playable work orders.
export const deeds = [
  [
    'Moonfall Manor',
    'Haunted mansion',
    1,
    18000,
    42000,
    'A conservator found a note signed by the last keeper. Find her six secret rooms before the mansion reopens as a heritage hotel.',
    ['Gatehouse', 'Portrait hall', 'Servants’ stairs', 'Winter garden', 'Bell tower', 'Keeper’s vault'],
    ['Ghost tours', 'Heritage hotel'],
    [
      'A brass key is hidden in the bell pull. The tag reads “M. Vale”.',
      'The eyes of the portraits follow the swinging lantern. Behind the last frame is a plan of the stairs.',
      'A second staircase leads behind the mirrors. The footsteps belong to a clockwork lift.',
      'The keeper grew night jasmine for a woman whose letters never came. One is still sealed in a pot.',
      'A pipe from the bellows feeds the organ. Wind has been playing the same three notes for 80 years.',
      'The final letter names the town as heir. The organ plays once more on opening night.',
    ],
  ],
  [
    'Pelican Key',
    'Private island',
    3,
    65000,
    155000,
    'Carry supplies through shifting reefs. Build a landing, utilities and overwater cabins for your first island resort.',
    ['Supply pier', 'Water plant', 'Solar field', 'Beach villas', 'Coral spa', 'Seaplane port'],
    ['Eco lodge', 'Luxury resort'],
  ],
  [
    'Cobalt Keep',
    'Historic castle',
    6,
    145000,
    360000,
    'The royal charter protects every crest. Reassemble the original stained glass before you convert each tower.',
    ['Drawbridge', 'Guard tower', 'Great hall', 'Chapel', 'Royal chambers', 'Crown gallery'],
    ['Public museum', 'Palace hotel'],
  ],
  [
    'Arcadia Plaza',
    'Abandoned mall',
    10,
    340000,
    860000,
    'Give a deserted shopping center a second life. Balance tenants across four floors of stores and apartments.',
    ['Market hall', 'Food court', 'Arcade', 'Loft apartments', 'Roof gardens', 'Central atrium'],
    ['Community shops', 'Premium lofts'],
  ],
  [
    'Meridian Tower',
    'Luxury skyscraper',
    16,
    800000,
    2120000,
    'Choose finishes for the penthouses, respect each client’s budget and sell the suites individually before opening the roof club.',
    ['Lobby suites', 'Garden duplexes', 'Glass lofts', 'Sky apartments', 'Penthouses', 'Crown suites'],
    ['City suites', 'Sky residences'],
  ],
  [
    'Briar Valley',
    'Abandoned town',
    24,
    1900000,
    5300000,
    'Restore the town district by district. Reconnect its utility network and turn abandoned streets into a functioning community.',
    ['Waterworks', 'Rail depot', 'High street', 'School', 'Hospital', 'Town square'],
    ['Garden town', 'Festival capital'],
  ],
];
export const orderNames = [
  ['Unseal the passage', 'Recover records', 'Locate the key', 'Search the vault'],
  ['Ferry building supplies', 'Deliver tools', 'Bring the fittings', 'Supply the opening'],
  ['Trace the crest', 'Restore the glass', 'Set the leadwork', 'Certify the panel'],
  ['Lease the west wing', 'Fit out the east wing', 'Open the atrium', 'Set the final leases'],
  ['Stage unit A', 'Show unit B', 'Negotiate unit C', 'Sell unit D'],
  ['Restore water', 'Run electricity', 'Connect broadband', 'Switch on the grid'],
];
const cover = (id, after = false) =>
  '<div class="estateImage ' +
  (after ? 'after' : '') +
  '" style="--estate:url(art/legacy' +
  id +
  '.webp)"></div>';
export const icon = (id) => '<i class="estateIcon" style="--estate:url(art/legacy' + id + '.webp)"></i>';
export function hall(s) {
  return [
    'Landmark district',
    `<div class="split"><b>${count(flips(s), 'profitable flip')}</b><strong class="good">${money(s.cash)}</strong></div>
 <p>Six deeds, 144 work orders. Run these long projects alongside regular flips. Completed landmarks pay you on every house sale.</p><div class="estateRack">` +
      deeds
        .map(([name, type, gate, cost], i) => {
          const p = s.city.projects[i];
          return btn(
            'deed',
            cover(i, p.stage === 25) +
              '<div><strong>' +
              name +
              '</strong><small>' +
              type +
              '</small>' +
              '<span>' +
              (p.stage === 25
                ? 'Open · Replay reveal'
                : p.stage
                  ? `${p.stage - 1} / 24 orders`
                  : gate > flips(s)
                    ? ic('lock') + ' ' + count(gate, 'flip')
                    : money(cost)) +
              '</span></div>',
            'estateCard',
            i,
          );
        })
        .join('') +
      '</div>',
    btn('office', 'Back to company', 'soft full'),
  ];
}
export function terms(s, i, premium = false) {
  const p = s.city.projects[i],
    d = deeds[i],
    n = p.stage - 1,
    wing = Math.floor(n / 4);
  const deluxe = !!(n % 4 ? p.choices & (1 << wing) : premium);
  const cost = Math.round((d[3] * (0.018 + 0.003 * wing + 0.003 * (n % 4)) * (deluxe ? 1.5 : 1)) / 50) * 50;
  const days = deluxe ? 1 : 2;
  return { n, wing, deluxe, cost, days };
}
export function deed(s, i) {
  const [name, type, needed, price, payout, text, wings, options, lore] = deeds[i],
    p = s.city.projects[i];
  const done = p.stage === 25,
    start = !p.stage,
    available = flips(s) >= needed;
  const { n, wing, cost, days, deluxe } = terms(s, i);
  const next = terms(s, i, true);
  const tip = done
    ? row('Paying per auction', money(payouts[i] + Math.round(p.score / 10) * 5), 'good') +
      row('Quality points', p.score)
    : start
      ? row('Acquire deed', money(price)) + row('Unlock', count(needed, 'profitable flip'))
      : bar(Math.round((n * 100) / 24)) +
        `<div class="note"><b>${wings[wing]} · ${1 + (n % 4)}/4</b><p>${orderNames[i][n % 4]} · ${n}/24 complete</p>${!(n % 4) ? 'Set the approach for all four orders. The premium route costs 50% more for faster work and higher lifetime income.' : options[Number(deluxe)] + ' · ' + count(days, 'day')}</div>`;
  const progress =
    p.stage > 1
      ? wings
          .map(
            (w, k) =>
              `<div class="line">${ic(k < wing ? 'check' : 'clock')}<div class="grow">${w}<small>${k < wing ? lore?.[k] || options[(p.choices >> k) & 1] + ' complete' : k === wing ? (n % 4) + '/4 orders' : 'Awaiting construction'}</small></div></div>`,
          )
          .join('')
      : '';
  return [
    name,
    cover(i, done) +
      tip +
      `<p>${text}</p>` +
      row('Available', money(s.cash)) +
      row('Total invested', money(p.spent)) +
      row('Opening payment', money(payout)) +
      progress,
    done
      ? `<div class="actions">${btn('landmarks', 'District', 'soft')}${btn('film', 'Replay reveal', 'primary', i)}</div>`
      : start
        ? `<div class="actions">${btn('landmarks', 'Back', 'soft')}${btn('acquireDeed', !available ? 'Locked' : price > s.cash ? 'Need ' + money(price - s.cash) : 'Buy deed · ' + money(price), 'primary', i, !available || s.cash < price)}</div>`
        : n % 4 === 0
          ? `<div class="actions">${btn('orderGo', options[0] + ' · ' + money(cost), 'soft', 0, s.cash < cost)}${btn('orderGo', options[1] + ' · ' + money(next.cost), 'primary', 1, s.cash < next.cost)}</div>`
          : btn('orderGo', 'Start order · ' + money(cost), 'primary full', Number(deluxe), s.cash < cost),
  ];
}
export function acquire(s, i) {
  const p = s.city.projects[i],
    d = deeds[i];
  if (!p || p.stage || s.project?.sale || s.bid || flips(s) < d[2] || s.cash < d[3]) return false;
  p.stage = 1;
  p.spent = d[3];
  s.cash -= d[3];
  s.day++;
  return true;
}
export function complete(s, i, stage, premium, score) {
  const p = s.city.projects[i];
  if (
    !p ||
    p.stage !== stage ||
    stage < 1 ||
    stage >= 25 ||
    s.bid ||
    s.project?.sale ||
    !Number.isInteger(score) ||
    score < 0 ||
    score > 100
  )
    return false;
  const { wing, n, deluxe, cost, days } = terms(s, i, premium);
  if (s.cash < cost) return false;
  if (n % 4 === 0 && deluxe) p.choices |= 1 << wing;
  s.cash -= cost;
  p.spent += cost;
  s.day += days;
  p.stage++;
  p.score += score + (deluxe ? 50 : 0);
  if (p.stage === 25) {
    s.cash = Math.min(1e12, s.cash + deeds[i][4]);
    s.stars += 10;
    s.city.revenue = Math.min(1e12, s.city.revenue + deeds[i][4]);
  } else if (p.stage % 4 === 1) s.stars++;
  return true;
}
export function film(s, i) {
  const p = s.city.projects[i],
    d = deeds[i];
  return [
    'Grand opening',
    `<div class="film" style="--estate:url(art/legacy${i}.webp)">
 <div class="oldFrame"></div><div class="newFrame"></div><div class="ribbon">${d[0]}</div>
 <div class="glint"></div></div><div class="filmText"><h3>${d[0]} is open!</h3><p>${d[8]?.[5] || 'Every wing is complete. Your team has turned this landmark into a new destination.'}</p>
 ${row('Invested', money(p.spent))}${row('Opening award', money(d[4]) + ' · 10 stars', 'good')}${row('Income per sale', money(payouts[i] + Math.round(p.score / 10) * 5), 'good')}</div>`,
    `<div class="actions">${btn('film', 'Replay', 'soft', i)}${btn('landmarks', 'Continue', 'primary')}</div>`,
  ];
}
// Each order is deterministic across reloads. A restart discards only the current board.
const dirs = [0, 1, 2, 3];
export function puzzle(id, stage) {
  let seed = (id + 4) * 77477 + stage * 761;
  const rnd = (n) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor((seed * n) / 4294967296);
  };
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const shuffle = (arr) => {
    for (let k = arr.length - 1; k; k--) {
      let i = rnd(k + 1);
      [arr[i], arr[k]] = [arr[k], arr[i]];
    }
    return arr;
  };
  const level = Math.floor((stage - 1) / 4);
  const p = { id, stage, moves: 0, complete: false };
  const width = level > 2 ? 6 : 5;
  const neighbor = (k, d, w) => [k - w, k % w === w - 1 ? -1 : k + 1, k + w, k % w === 0 ? -1 : k - 1][d];
  if (id === 0 || id === 1) {
    const sea = id === 1,
      w = sea ? width : width + 1,
      n = w * (4 + Math.floor(level / 2)),
      cells = range(n);
    let pos = 0,
      goals = [],
      walls = [],
      fog = new Set(),
      fuel = 0;
    // A spanning walk makes a connected island route. Fixed reefs never isolate a dock.
    const limits = (k) =>
      dirs.map((d) => neighbor(k, d, w)).filter((x) => x >= 0 && x < n && !walls.includes(x));
    const flood = (a) => {
      const dist = Array(n).fill(Infinity),
        queue = [a];
      dist[a] = 0;
      for (const k of queue)
        for (const j of limits(k))
          if (!Number.isFinite(dist[j])) {
            dist[j] = dist[k] + 1;
            queue.push(j);
          }
      return dist;
    };
    for (let k of shuffle(cells.slice(1, -1))) {
      walls.push(k);
      if (flood(0).filter(Number.isFinite).length !== n - walls.length) walls.pop();
      if (walls.length >= Math.floor(n * 0.24)) break;
    }
    goals = shuffle(cells.slice(1, -1).filter((k) => !walls.includes(k))).slice(0, 2 + Math.floor(level / 2));
    goals.push(n - 1);
    function distance() {
      return goals.reduce((t, k, j) => t + flood(j ? goals[j - 1] : pos)[k], 0);
    }
    let optimum = distance();
    fuel = optimum + 4;
    function light() {
      for (const k of [pos, ...limits(pos)]) fog.add(k);
    }
    light();
    p.title = sea ? 'Reef run' : 'Lantern search';
    p.help = sea
      ? 'Sail to each numbered cargo buoy in order, then dock at the anchor. Avoid reefs and watch fuel.'
      : 'Walk one square at a time. Find the numbered seals in order, then unlock the exit. A lantern reveals adjoining cells.';
    p.grid = () =>
      cells.map((k) => [
        k === pos
          ? sea
            ? '⛵'
            : '🏮'
          : k === n - 1
            ? sea
              ? '⚓'
              : '🚪'
            : goals.includes(k)
              ? String(goals.indexOf(k) + 1)
              : !sea && !fog.has(k)
                ? '·'
                : walls.includes(k)
                  ? sea
                    ? '🪨'
                    : '▦'
                  : sea
                    ? '≈'
                    : '',
        k === pos
          ? 'here'
          : k === goals[0]
            ? 'target'
            : limits(pos).includes(k)
              ? 'open'
              : walls.includes(k) && sea
                ? 'reef'
                : '',
        !limits(pos).includes(k) || (sea && !fuel),
      ]);
    p.w = w;
    p.status = () =>
      sea
        ? fuel
          ? fuel + ' fuel · ' + goals.length + ' stops'
          : 'Out of fuel · Restart the route'
        : goals.length + ' doors left';
    p.move = (k) => {
      if (!limits(pos).includes(k) || (sea && !fuel)) return;
      pos = k;
      light();
      fuel--;
      if (k === goals[0]) goals.shift();
      p.moves++;
      p.complete = !goals.length;
    };
    p.hint = () => limits(pos).sort((a, b) => flood(goals[0])[a] - flood(goals[0])[b])[0];
    p.quality = () => Math.max(25, 100 - Math.max(0, p.moves - optimum) * 3);
  } else if (id === 2) {
    const w = level < 3 ? 3 : 4,
      a = range(w * w).map((k) => (k + Math.floor(k / w) + rnd(4)) % 4),
      goal = [...a];
    function twist(k, count = 1) {
      if (k < 0 || k >= w * (w - 1) || k % w === w - 1) return;
      const ix = [k, k + 1, k + w + 1, k + w],
        old = ix.map((j) => a[j]);
      ix.forEach((j, t) => (a[j] = old[(t + 4 - count) % 4]));
    }
    const seq = range(3 + level).map(() => rnd(w - 1) * w + rnd(w - 1));
    for (const k of seq) twist(k, 3);
    if (a.join() === goal.join()) {
      twist(0, 3);
      seq.push(0);
    }
    const rune = (n) => '<b class="rune r' + n + '">' + ['◆', '✧', '✿', '☀'][n] + '</b>';
    p.title = 'Royal glass';
    p.help =
      'Match the small crest. Tap the upper left pane of a group of four to rotate that group clockwise. Restart restores the original puzzle.';
    p.legend = () => '<div class="crest" style="--cols:' + w + '">' + goal.map(rune).join('') + '</div>';
    p.grid = () =>
      a.map((v, k) => [rune(v), goal[k] === v ? 'placed' : '', k % w === w - 1 || k >= w * (w - 1)]);
    p.w = w;
    p.move = (k) => {
      twist(k);
      if (seq.at(-1) === k) seq.pop();
      else seq.push(k, k, k);
      p.moves++;
      p.complete = a.join() === goal.join();
    };
    p.status = () => a.filter((x, k) => x === goal[k]).length + '/' + a.length + ' panes matched';
    p.hint = () => seq.at(-1);
  } else if (id === 3) {
    const w = 4,
      labels = ['☕', '🏠', '🌿', '🛒'];
    const x = shuffle(range(w)),
      y = shuffle(range(w)),
      types = shuffle(range(w));
    const key = range(16).map((i) => types[(x[i % 4] + y[Math.floor(i / 4)]) % 4]);
    const fixed = shuffle(range(16)).slice(0, 10 - level);
    const a = key.map((v, k) => (fixed.includes(k) ? v : -1));
    p.title = 'Tenant mix';
    p.help =
      'Each row and column needs one café, home, garden and shop. Tap empty units to cycle tenants. Blue leases are fixed. Red means a duplicate.';
    const conflict = (k) =>
      a[k] >= 0 &&
      a.some((v, i) => i !== k && v === a[k] && (k % 4 === i % 4 || Math.floor(k / 4) === Math.floor(i / 4)));
    p.grid = () =>
      a.map((v, k) => [
        labels[v] || '+',
        conflict(k) ? 'conflict' : fixed.includes(k) ? 'fixed' : '',
        fixed.includes(k),
      ]);
    p.w = w;
    p.move = (k) => {
      if (fixed.includes(k)) return;
      a[k] = ((a[k] + 2) % 5) - 1;
      p.moves++;
      p.complete = !a.includes(-1) && !a.some((_, j) => conflict(j));
    };
    p.status = () =>
      a.filter((v) => v === -1).length + ' empty · ' + a.filter((_, k) => conflict(k)).length + ' conflicts';
    p.hint = () => a.findIndex((v, k) => v !== key[k]);
  } else if (id === 4) {
    let unit = 0,
      margin = 0;
    const features = [
      ['Terrace', 'Open plan', 'Library'],
      ['Chef kitchen', 'Music room', 'Gym'],
      ['Arctic oak', 'Art Deco', 'Zen'],
    ];
    let chosen = [0, 1, 2],
      buyers = [];
    function nextUnit() {
      const wants = [rnd(3), rnd(3), rnd(3)];
      const base = wants.reduce((n, x) => n + 2 + x, 0);
      buyers = range(3).map((k) => ({
        wants: k ? range(3).map(() => rnd(3)) : wants,
        budget: k ? 9 + rnd(4) : base,
        offer: k ? 12 + rnd(5) : base + 4 + rnd(3),
      }));
    }
    nextUnit();
    const build = () => chosen.reduce((n, x) => n + x + 2, 0);
    const fit = (b) => b.wants.filter((x, k) => chosen[k] === x).length;
    const qualified = (b) => build() <= b.budget && fit(b) >= (level >= 3 ? 3 : 2);
    p.title = 'Skyline suites';
    p.help =
      'Tap finishes to change them. Sell to a buyer with at least ' +
      (level >= 3 ? 3 : 2) +
      ' matches within their fit-out budget. Maximize the margin between the offer and build cost.';
    p.w = 3;
    p.grid = () => [
      ...chosen.map((x, k) => [
        features[k][x] + '<small>' + money((x + 2) * 1000) + '</small>',
        'finish',
        false,
      ]),
      ...buyers.map((b, k) => [
        portrait(k) +
          '<small>' +
          b.wants.map((x, j) => features[j][x]).join(' · ') +
          '</small><small>Limit ' +
          money(b.budget * 1000) +
          '</small><b>Sell ' +
          money(b.offer * 1000) +
          '</b>',
        qualified(b) ? 'placed' : '',
        !qualified(b),
      ]),
    ];
    p.move = (k) => {
      if (k < 3) chosen[k] = (chosen[k] + 1) % 3;
      else if (qualified(buyers[k - 3])) {
        margin += buyers[k - 3].offer - build();
        unit++;
        nextUnit();
      }
      p.moves++;
      p.complete = unit >= 2 + Math.floor(level / 2);
    };
    p.status = () =>
      unit +
      '/' +
      (2 + Math.floor(level / 2)) +
      ' sold · Build ' +
      money(build() * 1000) +
      ' · Margin ' +
      money(margin * 1000);
    p.hint = () => {
      const j = chosen.findIndex((n, k) => buyers[0].wants[k] !== n);
      return j === -1 ? 3 : j;
    };
    p.quality = () => Math.max(10, Math.min(100, Math.round((margin * 18) / unit)));
  } else {
    const w = level >= 3 ? 5 : 4,
      n = w * w;
    const masks = range(n).map(() => 0),
      seen = new Set([0]);
    while (seen.size < n) {
      const edges = [];
      for (let k of seen)
        for (let d of dirs) {
          const j = neighbor(k, d, w);
          if (j >= 0 && j < n && !seen.has(j)) edges.push([k, d, j]);
        }
      const [k, d, j] = edges[rnd(edges.length)];
      masks[k] |= 1 << d;
      masks[j] |= 1 << ((d + 2) % 4);
      seen.add(j);
    }
    const spin = (m) => ((m << 1) & 15) | (m >> 3);
    const a = masks.map((m) => {
      let x = m;
      for (let k = rnd(4); k > 0; k--) x = spin(x);
      return x;
    });
    function connected() {
      const on = new Set([0]);
      for (const k of on)
        for (let d of dirs) {
          const j = neighbor(k, d, w);
          if (a[k] & (1 << d) && a[j] & (1 << ((d + 2) % 4))) on.add(j);
        }
      return on;
    }
    if (connected().size === n) a[0] = spin(a[0]);
    p.title = 'Light up the valley';
    p.help =
      'Rotate the pipes to connect every building to the plant in the top left. Lit branches supply power.';
    p.w = w;
    p.grid = () => {
      const on = connected();
      return a.map((v, i) => [
        '<svg viewBox="0 0 50 50">' +
          dirs
            .map((d) =>
              v & (1 << d)
                ? '<path d="M25 25V0" stroke="currentColor" stroke-width="7" transform="rotate(' +
                  d * 90 +
                  ' 25 25)"/>'
                : '',
            )
            .join('') +
          '<circle cx="25" cy="25" r="9" fill="currentColor"/></svg>',
        on.has(i) ? 'lit' : '',
        false,
      ]);
    };
    p.move = (i) => {
      a[i] = spin(a[i]);
      p.moves++;
      p.complete = connected().size === n;
    };
    p.status = () => connected().size + '/' + n + ' buildings connected';
    p.hint = () => a.findIndex((m, k) => m !== masks[k]);
  }
  p.quality ??= () => Math.max(25, 100 - Math.max(0, p.moves - 14) * 2);
  return p;
}
export function board(p, hint = false) {
  const tip = hint ? p.hint() : -1;
  return [
    p.title,
    `<p>${p.help}</p>${p.legend?.() || ''}<div class="workGrid puzzle${p.id}" style="--cols:${p.w}">${p
      .grid()
      .map(([label, c, disabled], i) =>
        btn('playSquare', label, c + (i === tip ? ' nextSquare' : ''), i, disabled, 'Tile ' + (i + 1)),
      )
      .join('')}</div><div class="note">${p.status()}</div>`,
    `<div class="actions">${btn('puzzleBack', 'Leave', 'soft')}${btn('resetPuzzle', 'Restart', 'soft')}${btn('hint', 'Hint', 'primary')}</div>`,
  ];
}
