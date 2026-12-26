import { skyPanel } from './development-ui.js';
import { blueprints, destinations, dist, amounts, grid, field, meteorCount, STORM } from './simulation.js';
import { specialties, programs, rigParts } from './contract.js';
import {
  techNames,
  bonuses,
  vehicles,
  goodsNames,
  hulls,
  drives,
  modules,
  treasures,
  policies,
  alienTech,
  missions,
  rigs,
  hazards,
} from './catalogue.js';
import { signal, coordinates, marks, district } from './terrain.js';
import { craters, remaining } from './surface.js';
import {
  creative,
  canPay,
  assigned,
  crewName,
  skill,
  wish,
  friendOf,
  rivalOf,
  maxBattery,
  hold,
  trainCost,
  techCost,
  alienCost,
  rigCost,
  lines,
  contracts,
  offers,
  requiredFacility,
  facilities,
  waterReserve,
  rescued,
  prize,
  stages,
  shipCost,
  fuelCost,
  capacity,
  flightReason,
  projectCosts,
  forecast,
  raceScore,
  awards,
} from './frontier.js';
export const panels = {
  frontier: 'Frontier',
  sky: 'First Light',
  crew: 'Residents',
  factory: 'Industry',
  garage: 'Garage',
  expedition: 'Expedition',
  market: 'Earth exchange',
  academy: 'Research programmes',
  mystery: 'The silent atlas',
  fleet: 'Spaceflight',
  safety: 'Safety',
  legacy: 'Space race',
  newgame: 'New colony',
  replace: 'Replace colony?',
};
const detail = (name, text, controls = '') =>
  `<section class="item"><h3>${name}</h3><p>${text}</p><div class="actions">${controls}</div></section>`;
const summary = (a, b) => `<div class="row"><span>${a}</span><b>${b}</b></div>`;
const btn = (key, label, disabled = false, primary = false) =>
  `<button data-a="${key}" class="${primary ? 'primary' : ''}" ${disabled ? 'disabled' : ''}>${label}</button>`;
const nav = (id, title = panels[id]) => btn('page:' + id, title);
const all = (values, fn) => values.map(fn).join('');
const cost = (c) => amounts(c);
const deck = (...items) => `<div class="actions">${items.join('')}</div>`;
const art = (name) => `<i style="background-image:url(art/${name}.webp)"></i>`;
const chip = (name, text) => `<span>${name}<b>${text}</b></span>`;
function inventory(x) {
  return `<div class="stockroom">${all(Object.entries(x.goods), ([k, v]) => chip(goodsNames[k], v))}</div>`;
}
export function journey(s) {
  const w = s.x.worlds;
  return !s.x.ship.built
    ? 'Assemble a spacecraft'
    : !w[4].pop
      ? 'Build an orbital station'
      : !w.slice(0, 3).some((v) => v.pop)
        ? 'Establish an asteroid colony'
        : !w[3].pop
          ? 'Colonise Mars'
          : !w.some((v) => v.fleet)
            ? 'Start a trade fleet'
            : 'Free play · space race';
}
export function panel(s, id, param = '0') {
  const g = grid(s),
    { n } = g,
    x = s.x,
    a = s.stock,
    h = x.ship,
    w = x.worlds[s.site - 1],
    r = s.rover;
  const buy = (key, label, c = {}, disabled = false) =>
    btn('act:' + key, label + (cost(c) ? ' · ' + cost(c) : ''), disabled || !canPay(s, c), true);
  const build = (k) =>
    s.site || r.driving
      ? ''
      : btn(
          'category:' + k,
          {
            city: 'City buildings',
            industry: 'Factories',
            space: 'Space buildings',
            safety: 'Safety buildings',
          }[k],
        );
  const back = nav('frontier', '‹ Frontier');
  const bar = `<div class="row subhead">${back}<b>${x.goods.credits} cr · ${a.science} science</b></div>`;
  const jump = (v, label) => btn('way:' + v.id, label + ' · ' + coordinates(v));
  const route = (k) => jump(signal(s, k), marks[k]);
  const planet = s.site ? destinations[s.site] : district(r.x, r.y);
  const residents = (p = 0) =>
    Array.from({ length: Math.max(0, Math.min(10, a.crew - p * 10)) }, (_, i) => p * 10 + i);
  const pages = (p) =>
    deck(
      ...(p > 0 ? [nav('crew:' + (p - 1), '‹ Previous')] : []),
      ...(a.crew > 10 * p + 10 ? [nav('crew:' + (p + 1), 'Next ›')] : []),
    );
  switch (id) {
    case 'sky':
      return skyPanel(s, g);
    case 'frontier': {
      const entries = [
        [r.driving ? 'expedition' : 'garage', 'rover2', r.driving ? planet : vehicles[x.vehicle][0]],
        ['crew', 'apartment', g.morale + '% morale'],
        ['factory', 'smelter', lines.filter(([k]) => n[k]).length + ' / 5 lines'],
        ['market', 'satellite', x.goods.credits + ' credits'],
        [
          'sky',
          'beacon',
          x.sky.remaining ? x.sky.remaining + 's remaining' : Math.min(6, x.sky.completed) + ' / 6 signals',
        ],
        ['academy', 'university', x.ranks.reduce((a, b) => a + b, 0) + ' / 100 advances'],
        ['mystery', 'relic', x.policy ? policies[x.policy] : x.path + ' / 4 signals'],
        ['safety', 'shelter', hazards[x.hazard] || x.power + ' stored power'],
        ['fleet', 'rocket', x.worlds.filter((w) => w.pop).length + ' / 5 settled'],
        ['legacy', 'elevator', x.badges.length + ' / ' + awards.length + ' awards'],
        ['newgame', 'arcology', x.mode + ' · ' + x.seed],
      ];
      return `<div class="chart"><span>${s.chapter === 6 ? 'OPEN FRONTIER' : 'LONG-TERM GOAL'}</span><strong>${journey(s)}</strong><small>${x.fog.length} / 1600 sectors mapped · ${x.colonies} towns founded</small></div><div class="routes">${all(entries, ([k, img, sub]) => `<button class="card" data-a="page:${k}">${art(img)}<strong>${panels[k]}</strong><small>${sub}</small></button>`)}</div>`;
    }
    case 'crew': {
      const p = +param;
      return (
        bar +
        summary('Happiness', g.morale + '%') +
        summary('Beds · meals · residents', g.beds + ' · ' + g.food + ' · ' + a.crew) +
        `<p>Keep spare beds and meals. Add recreation, health care or luxury homes. Give friends the same work and rivals different jobs. At 80% morale labs and workshops gain a bonus. At 85% apartments and domes attract residents every 30s.</p>` +
        deck(build('city'), nav('market', 'Hire specialists')) +
        `<p>Scientists boost labs, engineers lower repair costs, pilots improve samples, geologists boost extractors and medics lift morale. Tap a profession to rotate roles.</p>` +
        pages(p) +
        all(residents(p), (i) =>
          detail(
            crewName(s, i) + ' · ' + specialties[assigned(s, i)] + ' ' + skill(s, i),
            `Friend · ${crewName(s, friendOf(s, i))}<br>Rival · ${crewName(s, rivalOf(s, i))}<br>Dream · ${n[wish(i)] ? '✓ ' : ''}${blueprints[wish(i)][0]}`,
            btn('act:job:' + i, 'Change job') +
              buy(
                'train:' + i,
                skill(s, i) === 5 ? 'Expert' : 'Train',
                skill(s, i) === 5 ? {} : trainCost(s, i),
                skill(s, i) === 5,
              ) +
              btn('act:ship:captain:' + i, h.captain === i ? 'Captain' : 'Make captain', h.captain === i),
          ),
        ) +
        pages(p)
      );
    }
    case 'factory':
      return (
        bar +
        inventory(x) +
        deck(build('industry'), nav('market')) +
        (n.splitter ? summary('Ice held for residents', waterReserve(s)) : '') +
        `<p>Online factories run every 10s if supplied. Smelters collect 2 regolith every 10s and foundries collect 1 silicon every 20s. Survey the highlands for rare minerals and the poles for helium. Belts add a batch within 10 m.</p>` +
        all(lines, ([k, c, y], i) =>
          detail(
            blueprints[k][0] + ' × ' + n[k],
            cost(c) +
              ' → ' +
              cost(Object.fromEntries(Object.entries(y).map(([k, v]) => [k, v + x.ranks[7]]))),
            btn('act:line:' + i, x.pauseLines.includes(i) ? 'Resume' : 'Pause') +
              (k === 'splitter' && n[k] && !creative(s) && a.ice < waterReserve(s) + c.ice
                ? '<span class="warn">Holding drinking water</span>'
                : n[k] && !canPay(s, c)
                  ? '<span class="warn">Waiting for inputs</span>'
                  : ''),
          ),
        ) +
        detail(
          'Solar kits · ' + x.recruits,
          'Use a foundry to fabricate a solar array. Each kit covers one placement.',
          buy('solar', 'Fabricate', { chips: 4 }, !n.foundry || x.recruits === 5),
        ) +
        detail(
          'Remote delivery',
          n.outpost +
            ' frontier stations · ' +
            (n.rail || n.drone
              ? 4 * n.outpost + ' alloy delivered per cycle'
              : 'Build rail or cargo drones to move alloy to the hub.'),
          nav('expedition'),
        )
      );
    case 'garage':
      return (
        bar +
        summary('Vehicle', vehicles[x.vehicle][0]) +
        summary('Range · samples', maxBattery(s) + ' m · ' + hold(s)) +
        `<p>${r.driving ? 'Return to base to refit your vehicle.' : 'Select a chassis or upgrade your equipment. Refits apply to the whole fleet.'}</p>` +
        deck(
          nav('expedition'),
          nav('factory'),
          !r.driving ? btn('depart', 'Drive vehicle', false, true) : '',
        ) +
        all(vehicles, ([name, c, text, speed, range], i) =>
          detail(
            name,
            text + ' · ' + speed + ' m/s · ' + range + ' m',
            buy(
              'rigSelect:' + i,
              x.vehicle === i ? 'Equipped' : x.vehicles.includes(i) ? 'Select' : 'Build',
              x.vehicles.includes(i) ? {} : c,
              r.driving || x.vehicle === i,
            ),
          ),
        ) +
        all(rigParts, (name, i) =>
          detail(
            name + ' ' + x.rig[i] + ' / 4',
            rigs[i],
            buy('rig:' + i, 'Upgrade', rigCost(s, i), r.driving || x.rig[i] === 4),
          ),
        )
      );
    case 'expedition': {
      const accessible = s.buildings.filter((b) => dist(r, b) <= 4 && !b.broken);
      const sites = remaining(s);
      const v = signal(s, 'tube');
      return (
        bar +
        summary(planet, coordinates(r)) +
        summary('Charge · samples', x.battery + ' m · ' + x.haul + ' / ' + hold(s)) +
        deck(
          nav('garage'),
          nav('mystery'),
          btn('radar', 'Map'),
          s.site && w ? nav('fleet', 'Settlement') : '',
          !s.site && n.observatory ? buy('survey', 'Orbital survey', { science: 30 }) : '',
        ) +
        (!s.site
          ? detail(
              'Crater surveys · ' + (craters(s).length - sites.length) + ' / ' + craters(s).length,
              sites.length
                ? 'Survey a gold marker on foot for minerals and science. Each completed site gets a flag. Choose a crater to plot a route.'
                : 'All crater cores recovered. Your geological atlas is complete.',
              all(sites.slice(0, 3), (site) =>
                btn(
                  'crater:' + site.id,
                  site.name + ' · ' + Math.ceil(dist(site, r)) + ' m · ' + goodsNames[site.mineral],
                ),
              ),
            )
          : '') +
        (!s.site
          ? detail(
              'Lunar traverse',
              'Travel to a beacon or select a spot on the sector map. Return to base for a free pickup and recharge. Mining crews can extract a seam even after you collect a sample.',
              route('wreck') +
                route('station') +
                route('lake') +
                route('tube') +
                route('rare') +
                route('silicon') +
                route('helium'),
            )
          : '') +
        (s.site === 6
          ? detail(
              'Under the regolith',
              'Collect the installation data before reaching the gateway.',
              all(field(s).slice(0, 2), (p) => jump(p, marks[p.kind])),
            )
          : '') +
        (r.driving && x.vehicle !== 4
          ? detail(
              x.walking ? 'On foot' : 'Surface operations',
              x.walking
                ? 'Tap a module to go inside. The first visit to each type earns 8 science and 10 credits. Collect a mineral by hand for 3 extra science. Vehicle at ' +
                    coordinates(x.parked)
                : 'Walk around your town or travel at least 24 m from the hub to found a second settlement.',
              buy(
                'park',
                x.walking ? 'Board vehicle' : 'Walk outside',
                {},
                x.walking && dist(r, x.parked) > 3,
              ) +
                (x.walking ? btn('way:parked', 'Find vehicle') : '') +
                (x.walking && !s.site
                  ? all(accessible, (b) =>
                      buy('visit:' + s.buildings.indexOf(b), 'Enter ' + blueprints[b.kind][0]),
                    )
                  : '') +
                (!s.site && !x.walking
                  ? buy('outpost', 'Found town', { alloy: 60, gas: 6 }, dist(r, s.buildings[0]) < 24)
                  : '') +
                (!s.site && dist(r, v) < 5 ? buy('cave', 'Enter lava tube') : ''),
            )
          : '') +
        (!s.site
          ? all(
              s.buildings.filter((b) => b.kind === 'outpost'),
              (b) =>
                detail(
                  'Town · ' + coordinates(b),
                  'Dock your vehicle before building here.',
                  btn('town:' + s.buildings.indexOf(b), 'Manage town', r.driving),
                ),
            )
          : '')
      );
    }
    case 'market': {
      const brief = [
        cost(contracts[0]),
        cost(contracts[1]),
        'Lab · ' + cost(contracts[2]),
        'Villa and theatre · ' + x.tour + ' / 30s',
        'Launch pad · ' + cost(contracts[4]),
        (x.rescue ? 'Pilot waiting' : 'Recover the pilot at the wreck') + ' · 1 free place',
      ];
      const ready = [true, true, n.lab, x.tour >= 30, n.rocket, x.rescue && a.crew < g.capacity];
      return (
        bar +
        inventory(x) +
        summary('Contracts fulfilled', x.done) +
        `<p>Accept one contract and deliver while the colony is online. Complete it within 90s for 15 bonus credits.</p>` +
        all(missions, (name, i) =>
          i === 5 && rescued(s) && x.contract !== 6
            ? detail('Pilot rescued', 'The pilot has joined your crew.')
            : x.contract && x.contract !== i + 1
              ? ''
              : detail(
                  name + ' · ' + prize(s, i) + ' cr',
                  brief[i],
                  (x.contract
                    ? buy('fulfil', 'Deliver', {}, !g.online || !canPay(s, contracts[i]) || !ready[i])
                    : '') +
                    btn('act:contract:' + i, x.contract ? 'Cancel' : 'Accept') +
                    (i === 5 && !s.site ? route('wreck') : ''),
                ),
        ) +
        detail(
          'Earth market',
          'Express delivery costs credits. Mine or manufacture goods locally for export.',
          all(offers, ({ goods, credits }, i) => buy('order:' + i, cost(goods), { credits })),
        ) +
        detail(
          'Recruit specialists',
          'Level 3 · 60 credits each · ' + (g.capacity - a.crew) + ' free places',
          all(specialties, (k, i) =>
            buy('hire:' + i, k, {}, g.capacity <= a.crew || !canPay(s, { credits: 60 })),
          ),
        ) +
        detail(
          'Supply ship',
          'Stop regular deliveries to earn 8 credits every 10s from local production.',
          buy('slots', 'Extra bay', { credits: 120 }, x.slots === 3) +
            btn('act:aid', x.independent ? 'Restore Earth drops' : 'Declare independence'),
        )
      );
    }
    case 'academy':
      return (
        bar +
        deck(nav('mystery', 'Alien research'), btn('research', 'Core technologies')) +
        `<p>Start any discipline in a powered lab. Levels 4–7 and 8–10 need specialist facilities. Upgrades keep working after installation.</p>` +
        all(programs, (name, i) =>
          detail(
            name + ' · ' + x.ranks[i] + ' / 10',
            bonuses[i] +
              ' per level<br>' +
              '4–7 · ' +
              blueprints[facilities[i][0]][0] +
              ' / 8–10 · ' +
              blueprints[facilities[i][1]][0] +
              '<br>' +
              all(
                techNames[i],
                (t, j) =>
                  `<span class="${j < x.ranks[i] ? 'ok' : j === x.ranks[i] ? 'warn' : ''}">${t}</span>${j < 9 ? ' → ' : ''}`,
              ),
            x.ranks[i] === 10
              ? 'Complete'
              : requiredFacility(s, i)
                ? '<span class="warn">Needs a working ' +
                  blueprints[requiredFacility(s, i)][0].toLowerCase() +
                  '</span>'
                : buy(
                    'rank:' + i,
                    techNames[i][x.ranks[i]],
                    techCost(s, i),
                    !creative(s) && (!n.lab || !g.online),
                  ),
          ),
        )
      );
    case 'mystery': {
      const text = [
        'Three monoliths hold pieces of the same frequency. Scan the mare for gold signals.',
        'A voice in the static repeats the coordinates of an abandoned station.',
        '“We left the sky behind.” The recording points to a lava tube. Approach within 5 m and enter via Expedition.',
        'The vault opens. An atlas traces a route through the rock. Follow it to the gate.',
        'Light spills from the arch. Something is waiting for your answer.',
      ];
      return (
        bar +
        detail(
          x.policy ? 'Gate · ' + policies[x.policy] : stages[x.path],
          text[x.path],
          nav('expedition') +
            (!s.site && x.path === 1 ? route('station') : !s.site && x.path >= 2 ? route('tube') : ''),
        ) +
        (x.path === 4
          ? detail(
              'One permanent decision',
              'Investigate for 20 science per cycle, exploit for 3 rare minerals per cycle or contain the gate to suppress environmental disasters.',
              x.policy
                ? 'Selected · ' + policies[x.policy]
                : param === '0'
                  ? all(policies.slice(1), (k, i) => nav('mystery:' + (i + 1), k))
                  : nav('mystery', 'Cancel') + buy('policy:' + param, 'Confirm · ' + policies[+param]),
            )
          : '') +
        `<p>Each signal opens one node. Deciding the fate of the gate opens the final two. Study both branches in sequence.</p>` +
        all(alienTech, ([name, desc], i) =>
          detail(
            name,
            desc,
            x.alien.includes(i)
              ? 'Decoded'
              : buy(
                  'decode:' + i,
                  'Decode',
                  alienCost(i),
                  i >= x.path + (x.policy ? 2 : 0) || (i >= 2 && !x.alien.includes(i - 2)),
                ),
          ),
        ) +
        deck(btn('archive', 'Artefacts'), nav('legacy', 'Collection'))
      );
    }

    case 'fleet': {
      const worlds = [5, 1, 2, 3, 4];
      if (w) {
        return (
          bar +
          inventory(x) +
          detail(
            destinations[s.site] + ' · ' + w.pop + ' settlers',
            w.pop
              ? 'Colonists manage their own food and energy. More housing increases industrial and research output. Each trade route consumes 1 fusion fuel every 30s per world.'
              : 'Construct the first habitat to establish a permanent settlement. Start in orbit and settle an asteroid before Mars.',
            w.pop
              ? ''
              : buy(
                  'project:settle',
                  'Establish settlement',
                  projectCosts.settle,
                  !h.built || (s.site !== 5 && !x.worlds[4].pop),
                ),
          ) +
          (w.pop
            ? all(['homes', 'industry', 'lab', 'fleet'], (k, i) =>
                detail(
                  ['Housing', 'Industry', 'Research', 'Trade fleet'][i] + ' · ' + w[k] + ' / 10',
                  [
                    '8 settlers',
                    'Produce ' + ['rare minerals', 'helium', 'silicon', 'ice', 'ship parts'][s.site - 1],
                    'Generate science',
                    'Exchange fuel for credits and parts',
                  ][i],
                  buy('project:' + k, 'Expand', projectCosts[k], w[k] === 10),
                ),
              )
            : '') +
          deck(btn('recall', 'Return to the Moon'))
        );
      }
      return (
        bar +
        summary('Next objective', journey(s)) +
        shipPlan(h) +
        inventory(x) +
        detail(
          'Ship assembly',
          (!n.yard ? 'Build a ship assembly and a launch pad. ' : '') +
            'Freighters carry more settlers. Arks carry the most and use more fuel. Cargo bays double fleet yield, labs earn 22 science per flight and habitats add six settlers. Changing the design requires rebuilding.',
          all(['hull', 'drive', 'module'], (k, i) =>
            btn('act:ship:' + k, [hulls, drives, modules][i][h[k]] + ' ↻'),
          ) +
            buy('assemble', h.built ? 'Assembled' : 'Assemble', shipCost(s), h.built || !n.yard) +
            build('space'),
        ) +
        detail(
          'Captain · ' + crewName(s, h.captain),
          'Choose a pilot from Residents to save propellant. Ion and fusion drives reduce burn. Loaded ' +
            h.propellant +
            ' / ' +
            capacity(s),
          nav('crew') +
            buy(
              'refuel',
              'Load 10',
              h.drive === 2 ? { fuel: 2 } : { hydrogen: 6, oxygen: 2 },
              !h.built || h.propellant === capacity(s),
            ),
        ) +
        all(worlds, (site) =>
          detail(
            destinations[site] + ' · ' + x.worlds[site - 1].pop + ' settlers',
            flightReason(s, site, g) || 'Flight cleared. Landing kits need 60 alloy, 5 oxygen and 3 parts.',
            buy('fly:' + site, 'Fly · ' + fuelCost(s, site) + ' fuel', {}, !!flightReason(s, site, g)),
          ),
        )
      );
    }
    case 'safety': {
      const f = forecast(s);
      const explain = {
        radiation: 'Production stops without a hospital or shelter.',
        quake: 'Inspect shafts and rail for collapse. Storm shelters reinforce the network.',
        fire: 'Check exposed modules for damage.',
        leak: 'Losing 2 oxygen or ice every 5s.',
        night: 'No solar power. Batteries discharge automatically.',
        delay: 'Supply ship delayed by 40 seconds.',
        damage: 'The next supply ship will lose its last bay unless you intervene.',
      };
      return (
        bar +
        summary('Battery reserve', x.power + ' / ' + g.storage) +
        summary(
          'Next shower',
          meteorCount(s) ? meteorCount(s) + ' incoming in ' + (STORM - (s.time % STORM)) + 's' : 'Clear',
        ) +
        summary('Shots ready', g.shots + ' battery · ' + g.lasers + ' laser') +
        summary('Interceptors', a.ammo) +
        detail(
          x.hazard ? hazards[x.hazard] + ' · ' + (x.until - s.time) + 's' : 'Early warning',
          creative(s) || x.policy === 3
            ? 'Environmental events suppressed.'
            : x.hazard
              ? explain[x.hazard]
              : n.satellite
                ? hazards[f.kind] + ' in ' + f.in + 's. ' + explain[f.kind]
                : 'Deploy a watch satellite for detailed forecasts.',
          x.hazard ? buy('respond', 'Emergency response', { alloy: 12, oxygen: 2 }) : build('safety'),
        ) +
        detail(
          'Preparedness',
          'Grid batteries store 300 power each. Each powered defence battery stops two meteors per shower with one interceptor per shot. Lasers fire first. Shelters and tunnels protect nearby modules.',
          btn('colony', 'Inspect colony'),
        ) +
        all(Object.entries(explain), ([k, v]) => summary(hazards[k], v))
      );
    }
    case 'legacy':
      return (
        bar +
        summary('Space race', creative(s) ? 'Exhibition' : 600 - (s.time % 600) + 's remaining') +
        detail(
          'Lunaris · ' + raceScore(s),
          'Selene Research · ' +
            x.rivals[0] +
            ' points<br>Zenith Engineering · ' +
            x.rivals[1] +
            ' points<br>Gain 3 per building or programme advance, 5 per core technology, 1 per resident, 15 per contract and 50 per off-world settlement. First place earns 150 credits.',
          creative(s) ? 'Creative mode · races and awards disabled' : x.races + ' races won',
        ) +
        detail(
          'Field collection · ' + x.museums.length + ' / 12',
          'Discover relics, rare deposits, frozen lakes, wrecks and the gateway.',
          all(
            treasures,
            (k, i) =>
              `<span class="${x.museums.includes(i) ? 'ok' : 'muted'}">${x.museums.includes(i) ? '✓ ' : ''}${k}</span>`,
          ),
        ) +
        `<p>First-time achievements grant 25 credits.</p>` +
        all(awards, ([name, desc], i) => summary((x.badges.includes(i) ? '✓ ' : '') + name, desc))
      );
    case 'newgame':
      return (
        bar +
        summary('Current world', x.mode + ' · ' + x.seed) +
        `<p>Start with a new terrain seed. Your original landing area remains familiar.</p>` +
        all(['survival', 'creative', 'hardcore'], (k, i) =>
          detail(
            ['Survival', 'Creative', 'Hardcore'][i],
            [
              'Standard resources, events and competition.',
              'Infinite resources, core research unlocked and uninterrupted production. Competitive records remain unchanged.',
              'Scarce supplies, earlier disasters and extra meteor impacts.',
            ][i],
            nav('replace:' + k, 'Choose ' + k),
          ),
        )
      );
    case 'replace':
      return detail(
        'Start ' + param + '?',
        'This replaces the current colony, including all towns, discoveries and settlements. Account bests stay.',
        nav('newgame', 'Cancel') + btn('restart:' + param, 'Replace colony', false, true),
      );
  }
}

// Cross-section of the current hull. Each segment follows the choice in Ship assembly.
function shipPlan(h) {
  const color = ['#ff9b49', '#66e8ff', '#cd9eff'][h.drive];
  const pods = ['#ffb555', '#87dcf6', '#8affc6'][h.module];
  const sides = h.hull + 1;
  const cylinder = (y, w) =>
    `<g transform="translate(0,${y})"><path fill="${color}" d="M98 -6L${65 - h.drive * 12} 0 98 6Z"/><path fill="#657489" d="M89 -7L109 -5V5L89 7Z"/><rect x="101" y="-10" width="${w}" height="20" rx="9" fill="url(#skin)"/><rect x="115" y="-10" width="7" height="20" fill="#526279"/><rect x="103" y="-7" width="6" height="14" fill="${color}"/></g>`;
  return `<div class="plan"><svg viewBox="0 0 400 128" aria-label="${hulls[h.hull]} spacecraft"><defs><linearGradient id="skin" x2="0" y2="1"><stop stop-color="#9cb2cd"/><stop offset=".24" stop-color="#f9fcff"/><stop offset=".63" stop-color="#cdd7ec"/><stop offset="1" stop-color="#70829b"/></linearGradient></defs>
 <path stroke="#82a8c766" stroke-dasharray="3 4" d="M20 64H380M200 5V123"/>
 <g transform="translate(0 64)"><path fill="#566c86" d="M122 -8L145 -46H181L257 -8V8L181 46H145L122 8Z"/>
 ${cylinder(0, 171)}${sides >= 2 ? cylinder(-25, 113) + cylinder(25, 113) : ''}${sides === 3 ? cylinder(-46, 81) + cylinder(46, 81) : ''}
 <rect x="130" y="-17" width="151" height="34" rx="9" fill="url(#skin)"/>
 ${Array.from({ length: 3 + h.hull }, (_, i) => `<rect x="${142 + i * 23}" y="-14" width="19" height="28" fill="${pods}" rx="${h.module * 3}"/><path d="M${142 + i * 23} -6h19m-19 13h19" stroke="#29375366" stroke-width="2"/>`).join('')}
 <path fill="url(#skin)" d="M269 -20H298L339 -4V4L298 20H269Z"/><path fill="#234a74" d="M293 -14L318 -6V6L293 14Z"/><path stroke="#55edff" d="M303 -9V9"/><path stroke="#fa993f" stroke-width="6" d="M275 -20V20"/></g></svg>
 <small>${h.built ? 'FLIGHT READY' : 'DESIGN'} · ${hulls[h.hull]} · ${drives[h.drive]} · ${modules[h.module]}</small></div>`;
}
