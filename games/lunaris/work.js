// Player orders reserve their inputs once. Only finished work changes the
// working colony. The game loop supplies foreground simulation seconds.
import { workGroups, rigParts, specialties } from './contract.js';
import {
  blueprints,
  upgrades,
  grid,
  build,
  commission,
  materialCost,
  research,
  collectible,
  collect,
  launch,
  manage,
  home,
  dist,
  move,
  artefact,
  relics,
  destinations,
  resources,
  amounts,
  field,
  scan,
} from './simulation.js';
import {
  command,
  actions,
  finishOrder,
  service,
  embark,
  add,
  creative,
  pay,
  engCost,
  prize,
  offers,
} from './frontier.js';
import { goodsNames, techNames, alienTech, vehicles } from './catalogue.js';
import { airlock, craters, survey, walkRoute } from './surface.js';

import { quote, fitting } from './development.js';

export const group = (j) => workGroups[j.op];
export const current = (s, team) => s.work.find((j) => group(j) === team);
export const fieldWork = (s) => current(s, 'field');
export const moduleIndex = (j) => (j.op === 'refit' ? j.key.index : j.key);
export const atModule = (s, b) =>
  s.work.find((j) => group(j) === 'module' && s.buildings[moduleIndex(j)] === b);
export const manual = (j) => j && ['extract', 'core', 'home'].includes(j.op);
export const cancellable = (j) => manual(j) || j.op === 'learn' || j.op === 'build';
export const percent = (j) => Math.max(0, 1 - j.left / j.total);
export function workTime(s, op, k) {
  switch (op) {
    case 'build':
      return Math.max(3, Math.min(36, 3 + Math.ceil(blueprints[k][1] / 14)) - Math.min(5, s.x.ranks[3]));
    case 'learn':
      return Math.max(5, Math.min(60, 6 + Math.ceil(upgrades[k][1] / 6)) - Math.min(5, s.x.ranks[6]));
    case 'refit':
      return Math.abs(k.fit) === 2 ? 10 : 5;
    case 'rank':
      return 6 + 2 * s.x.ranks[k];
    case 'train':
      return 4 + 2 * (s.x.training[k] || 0);
    case 'decode':
      return 10 + 3 * k;
    case 'flight':
    case 'fly':
      return k === 4 ? 16 : k === 5 ? 6 : 9;
    case 'extract':
      return (
        (['vault', 'gate', 'wreck', 'station', 'tube', 'relic'].includes(k.kind) ? 3 : 2) +
        (s.x.walking ? 1 : 0) -
        (s.x.walking ? 0 : Math.min(1, Number(s.x.vehicle === 1) + Number(s.x.rig[5] >= 2)))
      );
    case 'home':
      return s.site ? 4 : 2;
    case 'rigSelect':
      return s.x.vehicles.includes(k) ? 2 : 8;
    case 'travel':
      return 2 + Math.ceil(dist(s.rover, s.buildings[k]) / 14);
    default:
      return {
        scan: 1,
        respond: 2,
        fulfil: 5,
        repair: 4,
        scrap: 4,
        core: 4,
        rig: 5,
        hire: 8,
        assemble: 14,
        refuel: 3,
        project: 12,
        solar: 6,
        order: 8,
        slots: 8,
        survey: 9,
        cave: 3,
        outpost: 8,
      }[op];
  }
}
const label = (k) =>
  ({
    ore: 'Alloy',
    relic: 'Artefact',
    station: 'Station',
    wreck: 'Wreck',
    tube: 'Lava tube',
    vault: 'Vault',
    gate: 'Gate',
    lake: 'Frozen lake',
  })[k] ||
  resources[k] ||
  goodsNames[k] ||
  'Sample';
export const pointFor = (s, j) => {
  if (j.op === 'build') return j.key;
  if (group(j) === 'module') return s.buildings[moduleIndex(j)];
  if (j.op === 'core') return craters(s).find((v) => v.id === j.key);
  if (j.op === 'extract') return field(s).find((v) => v.id === j.key);
  if (['learn', 'rank', 'decode'].includes(j.op))
    return s.buildings.find((b) => b.kind === 'lab' && !b.broken);
  if (['flight', 'fly'].includes(j.op)) return s.buildings.find((b) => b.kind === 'rocket' && !b.broken);
  if (['assemble', 'refuel'].includes(j.op)) return s.buildings.find((b) => b.kind === 'yard' && !b.broken);
};
export function workTitle(s, j) {
  const { op, key: k } = j;
  switch (op) {
    case 'build':
      return blueprints[k.kind][0];
    case 'learn':
      return upgrades[k][0];
    case 'rank':
      return techNames[k][s.x.ranks[k]];
    case 'decode':
      return alienTech[k][0];
    case 'refit':
      return (
        fitting({ kind: s.buildings[k.index].kind, fit: k.fit }).name +
        ' ' +
        (Math.abs(k.fit) === 1 ? 'I' : 'II')
      );
    case 'repair':
    case 'scrap':
      return (op === 'repair' ? 'Repair' : 'Salvage') + ' · ' + blueprints[s.buildings[k].kind][0];
    case 'extract':
      return label(pointFor(s, j)?.kind);
    case 'core':
      return pointFor(s, j)?.name || 'Crater core';
    case 'home':
      return s.x.walking
        ? 'Walk to vehicle'
        : j.left < j.total
          ? s.site
            ? 'Return flight'
            : 'Unload & recharge'
          : s.site
            ? 'Back to lander'
            : s.x.battery
              ? 'Autopilot · Base'
              : 'Reserve drive · Base';
    case 'flight':
    case 'fly':
      return destinations[k];
    case 'rig':
      return rigParts[k] + ' upgrade';
    case 'rigSelect':
      return vehicles[k][0];
    case 'hire':
      return specialties[k] + ' arrival';
    case 'project':
      return (
        { settle: 'Settlement', homes: 'Housing', industry: 'Industry', lab: 'Lab', fleet: 'Trade fleet' }[
          k
        ] +
        ' · ' +
        destinations[s.site]
      );
    case 'order':
      return 'Earth delivery · ' + label(Object.keys(offers[k].goods)[0]);
    default:
      return {
        scan: 'Radar sweep',
        respond: 'Emergency response',
        fulfil: 'Contract delivery',
        travel: 'Tunnel transit',
        train: 'Crew training',
        assemble: 'Ship assembly',
        refuel: 'Load propellant',
        solar: 'Solar kit',
        slots: 'Cargo bay',
        survey: 'Orbital survey',
        cave: 'Lava tube descent',
      }[op];
  }
}
export function stageName(s, j) {
  const f = percent(j);
  switch (j.op) {
    case 'build':
      return f < 0.22 ? 'Foundation' : f < 0.62 ? 'Assembly' : f < 0.9 ? 'Fitting hull' : 'Testing';
    case 'scan':
      return 'Scanning';
    case 'fulfil':
      return 'Outbound';
    case 'core':
      return 'Surveying';
    case 'extract':
      return ['relic', 'station', 'gate', 'vault', 'wreck', 'tube'].includes(pointFor(s, j)?.kind)
        ? 'Recovering'
        : s.x.walking
          ? 'Sampling'
          : 'Drilling';
    case 'learn':
    case 'rank':
      return f < 0.8 ? 'Research' : 'Validating';
    case 'decode':
      return 'Decoding';
    case 'home':
      return s.x.walking ? 'Boarding' : f > 0 ? 'Docking' : 'Returning';
    case 'fly':
    case 'flight':
      return f < 0.3 ? 'Launch' : f < 0.8 ? 'In transit' : 'Landing';
    case 'refit':
    case 'rig':
      return 'Installing';
    case 'order':
    case 'hire':
      return 'Inbound';
    default:
      return 'In progress';
  }
}
export function blocked(s, j, g) {
  if (['learn', 'rank'].includes(j.op) && !creative(s)) {
    if (!g.n.lab) return 'Repair or build a lab';
    if (!g.online) return 'Restore power and life support';
  }
  return '';
}

export function conflict(s, op, key) {
  const team = workGroups[op],
    road = fieldWork(s);
  if (op === 'scan' && road) return 'Wait for the current surface operation';
  if (['fly', 'flight', 'cave', 'travel'].includes(op) && current(s, 'sensor'))
    return 'Wait for the radar sweep';
  if (op === 'travel' && atModule(s, s.buildings[key])) return 'Module being serviced';
  if (team === 'module' && road?.op === 'travel' && road.key === key) return 'Tunnel in use';
  if (team === 'module') {
    if (atModule(s, s.buildings[key])) return 'Module already being serviced';
    if (s.work.filter((j) => group(j) === 'module').length >= 3) return 'All service crews busy';
  }
  if (team && !['site', 'module'].includes(team) && current(s, team))
    return workTitle(s, current(s, team)) + ' in progress';
  if (['drive', 'park', 'travel', 'flight', 'fly', 'cave'].includes(op) && current(s, 'garage'))
    return 'Wait for the garage to finish';
  if (['project', 'ship', 'fly', 'flight'].includes(op) && current(s, 'yard')) return 'Shipyard busy';
  if (['home', 'fly', 'flight'].includes(op) && s.work.some((j) => j.op === 'project'))
    return 'Finish the settlement project before departure';
  if (
    road &&
    [
      'park',
      'drive',
      'outpost',
      'ship',
      'project',
      'rig',
      'rigSelect',
      'assemble',
      'refuel',
      'travel',
    ].includes(op)
  )
    return workTitle(s, road) + ' in progress';
  if (op === 'travel' && s.rover.driving) return 'Dock first to use the tunnel';

  return '';
}

// The same purchase checks are used by the simulation and by the order UI.
export function beginWork(s, op, key = 0, extra) {
  const error = conflict(s, op, key);
  if (error) return error;
  const queue = (kind, k, duration = workTime(s, kind, k)) => {
    s.work.push({ op: kind, key: k, total: duration, left: duration });
  };
  const fail = 'Requirements unmet';
  switch (op) {
    case 'scan': {
      if (!s.rover.driving) return fail;
      queue('scan', { x: s.rover.x, y: s.rover.y, site: s.site });
      break;
    }
    case 'build':
      if (!build(s, key, extra.point, extra.rotation, (b) => queue('build', b, workTime(s, 'build', key))))
        return 'Site unavailable';
      break;
    case 'learn':
      if (!research(s, key, (k) => queue('learn', k))) return fail;
      break;
    case 'repair':
    case 'scrap':
    case 'refit': {
      const b = s.buildings[key];
      if (!b) return fail;
      if (op === 'refit') {
        const plan = quote(s, b, extra);
        if (!plan || plan.why || !pay(s, plan.cost)) return plan?.why || fail;
        queue(op, { index: key, fit: extra * plan.tier });
      } else {
        if (b.kind === 'hub' || (op === 'repair' && (!b.broken || !pay(s, { alloy: engCost(s) }))))
          return fail;
        queue(op, key);
      }
      break;
    }
    case 'extract': {
      const v = collectible(s, key);
      if (!s.rover.driving || !v) return fail;
      queue(op, v.id, workTime(s, op, v));
      break;
    }
    case 'core':
      if (!s.x.walking || !craters(s).includes(key) || s.taken.includes(key.id) || dist(s.rover, key) > 3)
        return fail;
      queue(op, key.id);
      break;
    case 'home':
      if (!s.rover.driving) return fail;
      queue(op, 0);
      break;
    case 'flight':
      if (!launch(s, key, (k) => queue(op, k))) return fail;
      break;
    case 'travel':
      if (
        s.site ||
        !grid(s).online ||
        !['hub', 'outpost', 'rail', 'tunnel'].includes(s.buildings[key]?.kind) ||
        s.buildings[key].broken
      )
        return fail;
      queue(op, key);
      break;
    default:
      return command(s, grid(s), op, key, extra, (kind, k) =>
        queue(kind, k, kind === 'build' ? workTime(s, 'build', k.kind) : workTime(s, kind, k)),
      );
  }
  return '';
}
export function cancelWork(s, j) {
  const i = s.work.indexOf(j);
  if (i < 0 || !cancellable(j)) return false;
  if (j.op === 'learn') add(s, 'science', upgrades[j.key][1]);
  if (j.op === 'build' && !creative(s)) {
    if (j.key.kit) s.x.recruits = Math.min(5, s.x.recruits + 1);
    else for (const [k, v] of Object.entries(materialCost(j.key.kind))) add(s, k, v);
  }
  s.work.splice(i, 1);
  return true;
}

// Rebuild navigation after load or a change to the footprint of the base.
// Keep the route ephemeral so saves never contain generated path data.
const routes = new WeakMap();
export const returnPath = (j) => routes.get(j)?.points;
function navigate(s, j, dt) {
  const r = s.rover,
    walk = s.x.walking;
  const goal = walk ? s.x.parked : s.site ? { x: 0, y: 0 } : s.buildings[0];
  const reach = walk ? 2.5 : s.site ? 1.3 : 5.1;
  if (dist(r, goal) <= reach) {
    if (!walk) return true;
    if (command(s, grid(s), 'park')) return null;
    routes.delete(j);
    return false;
  }
  let nav = routes.get(j);
  if (!nav || nav.count !== s.buildings.length || !nav.points.length || nav.stuck > 0.55) {
    if (nav?.stuck > 0.55 && nav.replanned) return null;
    const points = walkRoute(s, goal, reach, !walk);
    if (!points?.length) return null;
    nav = { points, count: s.buildings.length, stuck: 0, replanned: nav?.stuck > 0.55 };
    routes.set(j, nav);
  }
  const next = nav.points[0],
    before = dist(r, next);
  move(s, next.x - r.x, next.y - r.y, dt, 'home');
  const after = dist(r, next);
  if (after < 0.08) nav.points.shift();
  nav.stuck = after >= before - 0.00001 ? nav.stuck + dt : 0;
  return false;
}

export function routeDistance(s) {
  const points = returnPath(fieldWork(s)) || [];
  let a = s.rover,
    length = 0;
  for (const p of points) {
    length += dist(a, p);
    a = p;
  }
  return length;
}
function complete(s, j) {
  const title = workTitle(s, j),
    { op, key: k } = j,
    target = pointFor(s, j);
  const done = (action, message, point, transition) => ({ action, message, point, transition, op });
  switch (op) {
    case 'scan': {
      const count = scan({ ...s, rover: k }, true);
      return done(
        '',
        count
          ? count + ' new signals · ' + (s.x.walking ? 'tap to collect' : 'stop nearby to drill')
          : 'No new signals in range',
      );
    }
    case 'fulfil': {
      const credits = prize(s, k);
      finishOrder(s, op, k);
      return done('trade', 'Contract fulfilled · +' + credits + ' credits');
    }
    case 'respond':
      return finishOrder(s, op, k)
        ? done('response', 'Emergency resolved')
        : done('', 'Hazard passed · supplies returned');
    case 'build':
      commission(s, k);
      return done(k.kind === 'outpost' ? 'settle' : 'build', title + ' complete', k);
    case 'learn':
      s.tech.push(k);
      return done('research', title + ' ready · research complete', target);
    case 'repair':
      target.broken = false;
      return done('', 'Repairs complete · ' + blueprints[target.kind][0], target);
    case 'scrap': {
      const alloy = Math.floor(blueprints[target.kind][1] * 0.6);
      manage(s, target, false);
      for (const t of s.work) {
        if (t.op === 'refit' && t.key.index > k) t.key.index--;
        else if (['repair', 'scrap', 'travel'].includes(t.op) && t.key > k) t.key--;
      }
      return done('', 'Salvaged · +' + alloy + ' alloy', target);
    }
    case 'refit':
      target.fit = k.fit;
      return done('build', title + ' installed', target);
    case 'extract': {
      const path = s.x.path;
      const result = target && collect(s, target);
      if (!result) return done('', 'Sampling interrupted');
      const { v, qty, k, analysis } = result;
      const name = v.kind === 'relic' ? (s.site ? 'Space fragment' : relics[artefact(v)][0]) : '';
      return done(
        'discover',
        (name ? name + ' · ' : '') +
          '+' +
          qty +
          ' ' +
          label(k) +
          (analysis ? ' · +3 science' : '') +
          (path !== s.x.path ? ' · New transmission' : ''),
        v,
      );
    }
    case 'core': {
      const r = target && survey(s, target);
      if (!r) return done('', 'Survey interrupted');
      return done(
        'discover',
        title + ' · +' + r.qty + ' ' + goodsNames[target.mineral] + ' · +' + r.science + ' science',
        target,
      );
    }
    case 'home': {
      const trip = s.site,
        sample = trip && trip <= 3 && s.taken.some((i) => i >= 120 && i < 138);
      if (trip) home(s);
      else {
        service(s);
        s.rover.driving = false;
      }
      return done(
        trip ? 'return' : '',
        sample ? 'Asteroid sample delivered' : 'Docked · cargo unloaded and battery full',
        null,
        'dock',
      );
    }
    case 'travel': {
      const b = s.buildings[k];
      const exit = !b.broken && airlock(s, b, true);
      if (!exit) return done('', 'Transit suspended · no clear exit');
      service(s);
      s.rover = { ...exit, heading: 2, driving: true };
      return done('drive', 'Tunnel transit complete', null, 'arrive');
    }
    case 'flight':
      embark(s, k);
      return done('launch', 'Landed on ' + title + ' · scan for samples', null, 'arrive');
    default: {
      const success = finishOrder(s, op, k);
      if (!success) return done('', 'No berth available · credits refunded');
      const land = op === 'fly' || op === 'cave';
      const message =
        op === 'order'
          ? amounts(offers[k].goods, '+') + ' delivered'
          : land
            ? 'Arrived · ' + destinations[s.site]
            : title + ' ready';
      return done(
        op === 'project' && k === 'fleet' ? 'fleet' : actions[op],
        message,
        target,
        land ? 'arrive' : null,
      );
    }
  }
}
export function advanceWork(s, seconds, g) {
  const events = [];
  for (let i = 0; i < s.work.length;) {
    const j = s.work[i];
    if (blocked(s, j, g)) {
      i++;
      continue;
    }
    if (j.op === 'home' && j.left === j.total) {
      const arrived = navigate(s, j, seconds);
      if (arrived === null) {
        s.work.splice(i, 1);
        events.push({
          op: 'home',
          action: '',
          message: 'Route blocked · move to open ground and try Base again',
        });
        continue;
      }
      if (!arrived) {
        i++;
        continue;
      }
      routes.delete(j);
    }
    j.left -= seconds;
    if (j.left > 1e-6) {
      i++;
      continue;
    }
    s.work.splice(i, 1);
    events.push(complete(s, j));
  }
  return events;
}
