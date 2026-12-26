import { seekCover, startMinute } from './climate.js';
import { members, isPet } from './residents.js';
import { random } from './kit.js';
import { activities, actionText, favourites, petFavourites, angleTo } from './activities.js';
import { walkmap, distance, local } from './walkmap.js';
import { items, roofPlant } from './catalogue.js';

const lerp = (a, b, t) => a + (b - a) * t;
const turn = (a, b, t) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t;
const smooth = (t) => t * t * (3 - 2 * t);
const coords = ({ x, y, z, f }) => ({ x, y, z, f });
const title = (q) => (q.f === -1 ? 'Basement' : 'Floor ' + (q.f + 1));
function interpolate(a, from, to, t) {
  for (const k of ['x', 'y', 'z']) a[k] = lerp(from[k], to[k], t);
  a.f = (t < 0.5 ? from : to).f;
}
const pace = (m) => [1.28, 1.46, 1.4, 1.04, 1.72, 1.85, 1.42, 1.52, 1.48, 1.32, 1.25, 1.28][m.kind];
const available = (a) =>
  !a.visitor &&
  (a.phase === 'idle' || (a.phase === 'doing' && ['walk', 'rest', 'groom'].includes(a.job.kind)));
const duration = {
  swim: 15,
  run: 11,
  sleep: 19,
  nap: 16,
  tv: 16,
  film: 17,
  chat: 7,
  cuddle: 6,
  read: 12,
  dance: 9,
  walk: 1,
  rest: 2,
};
const baseScore = {
  tv: 10,
  swim: 10,
  film: 9,
  run: 8,
  pet: 7,
  cuddle: 8,
  dance: 8,
  sleep: 3,
  read: 5,
  sit: 4,
  nap: 6,
  sniff: 6,
};
export function activityName(a) {
  const job = a.job;
  if (!job) return 'Looking around';
  if (a.phase === 'going') {
    if (a.route[a.next]?.lift) return 'Riding the elevator';
    if (a.route[a.next]?.stairs) return 'Using the stairs';
    if (job.kind === 'follow') return 'Following ' + a.friend.person.name;
    if (job.kind === 'shelter') return 'Heading indoors';
    if (job.kind === 'sleep' || job.kind === 'doze') return 'Getting ready for bed';
    if (job.kind === 'tv') return 'Going to watch TV';
    if (job.id != null) return 'Heading to ' + items[a.item].name.split(' · ')[0].toLowerCase();
    if (a.friend) return 'Going to see ' + a.friend.person.name;
    return a.pet ? 'Roaming' : 'Taking a walk';
  }
  if (a.phase === 'waiting') return 'Waiting for ' + a.friend.person.name;
  return actionText[job.kind] + (a.friend ? ' ' + a.friend.person.name : '');
}
export function createLife(initial) {
  const rng = random(8721);
  let plot,
    map,
    jobs,
    now = 0,
    actors = [],
    peopleKey,
    layout,
    minute,
    wet;
  const underCover = (q) => !!map.indoor[map.toCell(q)];
  const bedtime = (a) =>
    minute < (a.person.kind === 1 ? 430 : 360) + (a.id % 4) * 6 ||
    minute >= (a.pet ? 1270 : [1310, 1350, 1200, 1240][a.person.kind]) + (a.id % 4) * 7;
  const asleep = (kind) => ['sleep', 'nap', 'doze'].includes(kind);
  function idle(a, delay = 0) {
    Object.assign(a, {
      phase: 'idle',
      job: null,
      friend: null,
      route: [],
      next: 0,
      time: 0,
      wait: delay,
      blend: 0,
      speed: 0,
      stuck: 0,
    });
  }
  function reset(next) {
    const list = members(next);
    const key = JSON.stringify(list);
    const changed = peopleKey !== key;
    peopleKey = key;
    if (!list.length) {
      actors = [];
      plot = next;
      layout = null;
      map = null;
      return changed;
    }
    const geometry =
      next.items === plot?.items && next.land === plot.land && next.rise === plot.rise
        ? layout
        : JSON.stringify([
            next.land,
            next.rise,
            next.items.map((p) => [
              p.i,
              p.f,
              p.x,
              p.y,
              p.z,
              p.w,
              p.h,
              p.d,
              p.r,
              p.v & 2,
              roofPlant(p) || ([2325, 2335].includes(p.i) && !!(p.v & 1)),
              p.plan,
            ]),
          ]);
    const moved = geometry !== layout || !map;
    plot = next;
    if (moved) {
      layout = geometry;
      map = walkmap(plot);
      jobs = activities(plot, map);
    }
    // Switching a light, door or TV must not restart everyone's routines.
    if (!moved) for (const door of map.doors) door.p = plot.items[door.id];
    if (!changed && !moved) return false;
    const old = actors;
    actors = [];
    const centre = { x: 0, y: 0, z: 3.5, f: 0 };
    const spawn =
      map.starts.filter((q) => q.f === 0).sort((a, b) => distance(a, centre) - distance(b, centre))[0] ||
      jobs.find((q) => q.point.f === 0)?.point ||
      centre;
    for (const [id, person] of list.entries()) {
      const prev = old[id]?.person.name === person.name ? old[id] : null;
      let cell = prev ? map.nearby(prev, 1.32) : -1;
      for (let j = 0; cell < 0 && j < 24; j++) {
        const theta = (id + j) * 2.39996,
          d = 1.42 + 0.18 * j;
        const q = { ...spawn, x: spawn.x + Math.sin(theta) * d, z: spawn.z + 0.95 + Math.cos(theta) * d };
        const k = map.nearby(q, 0.8);
        if (k >= 0 && !actors.some((a) => distance(a, map.get(k)) < 0.63)) cell = k;
      }
      if (cell < 0) cell = map.nearby(centre, 25);
      const a = {
        id,
        person,
        pet: isPet(person),
        ...(cell >= 0 ? map.get(cell) : centre),
        hidden: cell < 0,
        yaw: prev?.yaw ?? 0.5 - id * 0.67,
        phase: 'idle',
        history: [],
        cycle: 0,
        gait: 0,
        socialAt: now + 1 + id * 0.55,
        age: 0,
      };
      idle(a, id * 0.38);
      actors.push(a);
    }
    return changed;
  }
  function begin(a, job, point, route) {
    a.atBedtime = false;
    a.wasWet = false;
    a.item = plot.items[job.id]?.i;
    a.job = job;
    a.phase = 'going';
    a.route = route;
    a.next = 0;
    a.goal = point;
    a.time = a.stuck = 0;
    a.blend = 0;
  }
  function start(a, seconds) {
    a.phase = 'doing';
    a.time = 0;
    a.until = seconds ?? (duration[a.job.kind] || 7) * (0.84 + rng() * 0.34);
    a.blend = 1;
    a.history.unshift(a.job.kind);
    a.history.length = Math.min(3, a.history.length);
    if (a.job.kind === 'cuddle' || a.job.kind === 'treat') a.meals = (a.meals || 0) + 1;
    a.cycle++;
  }
  function social(a) {
    if (now < a.socialAt || a.hidden || bedtime(a) || (wet && !underCover(a))) return false;
    const wantsCompany = a.pet ? a.person.trait !== 4 : [6, 8].includes(a.person.trait);
    if (a.cycle > 0 && !(a.invite > now) && rng() > (wantsCompany ? 0.85 : 0.5)) return false;
    const others = actors.filter(
      (b) =>
        a !== b &&
        !b.friend &&
        available(b) &&
        !bedtime(b) &&
        (!wet || underCover(b)) &&
        !b.hidden &&
        b.socialAt <= now &&
        b.f === a.f &&
        distance(a, b) < 10,
    );
    others.sort(
      (b, c) =>
        distance(a, b) - distance(a, c) + (a.person.trait === 8 ? 4 * (Number(c.pet) - Number(b.pet)) : 0),
    );
    for (const b of others) {
      const mixed = b.pet !== a.pet,
        spacing = mixed ? 0.74 : a.pet ? 0.86 : 1.08;
      for (let j = 0; j < 8; j++) {
        const theta = angleTo(b, a) + (j * Math.PI) / 4;
        const anchor = { x: b.x + spacing * Math.sin(theta), z: b.z + spacing * Math.cos(theta), f: b.f };
        const k = map.nearby(anchor, 0.26, true);
        if (k < 0 || (wet && !map.indoor[k]) || map.steps[k] > 42 || !map.clear(map.get(k), b)) continue;
        const point = map.get(k);
        if (actors.some((c) => c !== a && c !== b && c.f === point.f && distance(c, point) < 0.52)) continue;
        const feed = mixed && ((a.pet ? a : b).meals || 0) % 2 === 1;
        const greet = a.pet && rng() < 0.5 ? 'chase' : 'greet';
        const act = (q) =>
          mixed ? (feed ? (q.pet ? 'treat' : 'feed') : q.pet ? 'cuddle' : 'pet') : a.pet ? greet : 'chat';
        b.friend = a;
        a.friend = b;
        begin(a, { kind: act(a), yaw: angleTo(point, b) }, point, map.path(k));
        begin(b, { kind: act(b), yaw: angleTo(b, point) }, coords(b), []);
        b.phase = 'waiting';
        b.speed = 0;
        a.socialAt = b.socialAt = now + 19 + rng() * 9;
        return true;
      }
    }
    return false;
  }
  function choose(a) {
    const count = map.search(a);
    if (!count) {
      idle(a, 2);
      return;
    }
    if (social(a)) {
      a.invite = 0;
      return;
    }
    if (!wet && !bedtime(a) && a.invite > now) {
      a.wait = 0.64;
      return;
    }
    const night = bedtime(a),
      meal = [465, 750, 1125].some((t) => Math.abs(minute - t) < 75);
    const likes = (a.pet ? petFavourites : favourites)[a.person.trait];
    const slots = new Set(actors.filter((b) => b !== a && b.job).map((b) => b.job.slot));
    let best = a.pet ? 4.8 : 3.7,
      selected,
      end;
    for (const job of jobs) {
      if ((!job.both && !!job.animal !== a.pet) || slots.has(job.slot)) continue;
      const { kind } = job;
      if (wet && (job.outside || kind === 'swim')) continue;
      if (!night && kind === 'sleep') continue;
      if (night && !asleep(kind) && kind !== 'sit') continue;
      let score = (baseScore[kind] || 6) + rng() * 4;
      if (likes.includes(kind)) score += 7;
      if (kind === 'tv' && job.sit) score += 5;
      if (night) score += asleep(kind) ? 70 : 38;
      if (wet && ['read', 'coffee', 'tv', 'film', 'nap'].includes(kind)) score += 4;
      if (minute > 1110 && kind === 'stargaze') score += 10;
      if (meal && ['wash', 'snack', 'coffee', 'cook'].includes(kind)) score += 6;
      if (minute >= 360 && minute < 555 && ['coffee', 'stretch', 'cook', 'wash'].includes(kind)) score += 5;
      const recent = a.history.indexOf(kind);
      if (recent !== -1) score -= [19, 9, 5][recent];
      if (score <= best) continue;
      const k = map.nearby(job.point, job.range ?? 0.59, true);
      if (k < 0 || (wet && !map.indoor[k] && !asleep(kind))) continue;
      const spot = map.get(k);
      if (!map.clear(spot, job.point) || Math.abs(spot.y - (job.target?.y ?? spot.y)) > 1.28) continue;
      if (kind === 'tv' && !job.sit && !map.clear(spot, local(plot.items[job.screen]))) continue;
      if (
        actors.some((b) => b !== a && b.goal && b.job && b.goal.f === spot.f && distance(spot, b.goal) < 0.47)
      )
        continue;
      score -= Math.min(4, map.steps[k] * 0.061);
      if (score > best) {
        best = score;
        selected = night && kind === 'sit' ? { ...job, kind: 'doze' } : job;
        end = k;
      }
    }
    if (!wet && !night && a.pet && (!selected || (a.cycle > 0 && rng() < 0.34)) && a.person.trait !== 4) {
      const friend = actors.find((b) => !b.pet && !b.hidden && distance(a, b) > 1.6 && distance(a, b) < 11);
      if (friend) {
        const k = map.nearby(
          { x: friend.x - Math.sin(friend.yaw), z: friend.z - Math.cos(friend.yaw), f: friend.f },
          0.64,
          true,
        );
        if (k > 0 && map.steps[k] < 57) {
          a.friend = friend;
          begin(a, { kind: 'follow', yaw: friend.yaw }, map.get(k), map.path(k));
          return;
        }
      }
    }
    if (!selected && (wet || night)) {
      // Search the entire connected floor plan, including accessible upper floors.
      // Leave doorways free for other animals and people heading inside.
      let best = Infinity;
      for (let j = 0; j < count; j++) {
        const k = map.queue[j];
        if (!map.indoor[k] || map.steps[k] > best + 8) continue;
        const q = map.get(k);
        const free = !actors.some(
          (b) => b !== a && [b, b.job && b.goal].some((c) => c && c.f === q.f && distance(c, q) < 0.78),
        );
        if (!free || map.starts.some((b) => b.f === q.f && distance(q, b) < 1.28)) continue;
        const score = map.steps[k] + rng() * 3;
        if (score < best) {
          best = score;
          end = k;
        }
      }
      if (end != null) selected = { kind: night ? (a.pet ? 'nap' : 'doze') : 'shelter', yaw: a.yaw };
    }
    if (!selected) {
      const target = 1.8 + rng() * 3.7;
      let closest = Infinity;
      for (let j = 0; j < Math.min(count, 1000); j += 2) {
        const k = map.queue[j],
          q = map.get(k);
        if (actors.some((b) => b !== a && q.f === b.f && distance(q, b) < 0.58)) continue;
        const score =
          Math.abs(distance(a, q) - target) +
          rng() +
          0.04 * distance(q, { x: 0, z: 2 }) +
          (wet && !map.indoor[k] ? 2 : 0);
        if (score < closest) {
          end = k;
          closest = score;
        }
      }
      if (end == null) {
        idle(a, 1);
        return;
      }
      selected = {
        kind: night
          ? a.pet
            ? 'nap'
            : 'doze'
          : a.pet
            ? ['play', 'groom', 'rest', 'walk'][Math.floor(rng() * 4)]
            : 'walk',
        yaw: angleTo(a, map.get(end)),
      };
    }
    begin(a, selected, map.get(end), map.path(end));
    a.atBedtime = night;
    a.wasWet = wet;
  }
  function stop(a) {
    if (a.friend?.friend === a) idle(a.friend, 0.47);
    idle(a, 0.17);
    if (actors.length > 1 && now >= a.socialAt && a.cycle > 0 && a.history[0] !== 'follow') {
      // Leave a short window for friends finishing their current activity.
      a.invite = now + (a.person.trait === 6 || a.person.trait === 8 ? 6 : 2.4);
    }
  }
  function travel(a, dt) {
    let left = dt * pace(a.person) * (wet && !underCover(a) ? 1.34 : 1);
    while (left > 0 && a.next < a.route.length) {
      const target = a.route[a.next],
        len = Math.hypot(target.x - a.x, target.y - a.y, target.z - a.z);
      if (len < 0.0001) {
        a.next++;
        continue;
      }
      if (
        !target.lift &&
        actors.some(
          (b) =>
            b !== a &&
            b !== a.friend &&
            b.f === a.f &&
            !b.hidden &&
            distance(target, b) < 0.385 &&
            distance(a, b) > distance(target, b) &&
            (b.phase !== 'going' || b.id < a.id),
        )
      ) {
        a.stuck += dt;
        a.speed = 0;
        if (a.stuck > 1.65) stop(a);
        return;
      }
      a.stuck = 0;
      const frac = Math.min(1, left / len);
      if (distance(a, target) > 0.001) a.yaw = turn(a.yaw, angleTo(a, target), Math.min(1, dt * 8));
      interpolate(a, a, target, frac);
      a.speed = target.lift ? 0 : pace(a.person);
      if (!target.lift) a.gait += Math.min(left, len) * (a.pet ? 9 : 5.8);
      left -= len;
      if (frac >= 1) a.next++;
    }
    if (a.next < a.route.length) return;
    a.speed = 0;
    if (a.friend?.friend === a && a.friend.phase === 'waiting') {
      const b = a.friend;
      a.job.yaw = angleTo(a, b);
      b.job.yaw = angleTo(b, a);
      start(a, 6);
      start(b, 6);
      return;
    }
    if (a.job.target) {
      a.phase = 'enter';
      a.time = 0;
    } else start(a);
  }
  function update(a, dt) {
    if (a.hidden) return;
    a.age += dt;
    if (a.visitor) {
      const v = a.visitor;
      a.yaw = turn(a.yaw, v.yaw, Math.min(1, dt * 7));
      v.time -= dt;
      if (v.time <= 0) a.visitor = null;
      return;
    }
    a.time += dt;
    if (a.phase === 'idle') {
      a.wait -= dt;
      if (a.wait <= 0) choose(a);
      return;
    }
    // Leave furniture via the access point before finding shelter or a bed.
    const kindNow = a.job.kind,
      night = bedtime(a);
    const interrupt =
      (night && !asleep(kindNow)) ||
      (!night && a.atBedtime && asleep(kindNow)) ||
      (wet && !a.wasWet && (kindNow === 'swim' || a.job.outside || !underCover(a.goal))) ||
      (!wet && kindNow === 'shelter');
    if (
      interrupt &&
      a.phase !== 'leave' &&
      a.phase !== 'enter' &&
      !a.route[a.next]?.stairs &&
      !a.route[a.next]?.lift
    ) {
      if (a.phase === 'doing' && a.job.target) {
        if (kindNow === 'swim' && distance(a, a.job.target) > 0.05) {
          const d = distance(a, a.job.target);
          a.yaw = turn(a.yaw, angleTo(a, a.job.target), Math.min(1, dt * 5));
          interpolate(a, a, a.job.target, Math.min(1, (dt * 1.68) / d));
          return;
        }
        a.phase = 'leave';
        a.time = 0;
      } else {
        stop(a);
        return;
      }
    }
    if (a.phase === 'going') {
      if (
        a.job.kind === 'follow' &&
        a.time > 1.25 &&
        !a.route[a.next]?.stairs &&
        !a.route[a.next]?.lift &&
        distance(a.friend, a.goal) > 1.95
      ) {
        // Reacquire a moving companion through walkable space, never straight through a wall.
        const b = a.friend;
        map.search(a);
        const k = map.nearby({ x: b.x - Math.sin(b.yaw), z: b.z - Math.cos(b.yaw), f: b.f }, 0.64, true);
        if (k > 0 && map.steps[k] < 57) {
          a.goal = map.get(k);
          a.route = map.path(k);
          a.next = 0;
        }
        a.time = 0;
      }
      return travel(a, dt);
    }
    if (a.job.kind === 'follow' && a.friend) a.job.yaw = angleTo(a, a.friend);
    if (a.phase !== 'doing' || a.job.kind !== 'swim') a.yaw = turn(a.yaw, a.job.yaw, Math.min(1, dt * 6));
    if (a.phase === 'waiting') {
      if (a.time > 15) stop(a);
      return;
    }
    const { target, far, kind } = a.job;
    if (a.phase === 'enter' || a.phase === 'leave') {
      const u = Math.min(1, a.time / (far ? 1.27 : 0.81));
      a.blend = smooth(a.phase === 'enter' ? u : 1 - u);
      interpolate(a, a.goal, target, a.blend);
      if (u === 1) {
        if (a.phase === 'enter') start(a);
        else stop(a);
      }
      return;
    }
    if (night && asleep(kind)) return;
    if (kind === 'swim') {
      const phase = (a.time / a.until) * Math.PI * 2;
      interpolate(a, target, far, (1 - Math.cos(phase)) / 2);
      a.yaw = turn(a.yaw, a.job.yaw + (phase > Math.PI ? Math.PI : 0), Math.min(1, dt * 5));
    }
    if (a.time >= a.until) {
      if (target) {
        a.phase = 'leave';
        a.time = 0;
      } else stop(a);
    }
  }
  reset(initial);
  return {
    reset,
    get map() {
      return map;
    },
    get actors() {
      return actors;
    },
    greet(id, point, kind) {
      const a = actors[id];
      if (!a || a.hidden || a.f !== point.f || distance(a, point) > 3.3 || !map.clear(a, point)) return false;
      if (a.phase === 'doing' && asleep(a.job.kind)) return 'sleep';
      if (a.route[a.next]?.stairs || a.route[a.next]?.lift || ['enter', 'leave'].includes(a.phase))
        return 'busy';
      // Keep the route and booking. Residents turn back to their own plans
      // after the greeting, even if the visitor has already walked away.
      a.visitor = { kind, yaw: angleTo(a, point), time: 4 };
      return true;
    },
    tick(dt, clock, conditions) {
      minute = clock ?? startMinute(plot);
      wet = seekCover(conditions ?? plot.weather ?? 0);
      while (dt > 0.00001) {
        const delta = Math.min(dt, 0.1);
        now += delta;
        for (const a of actors) update(a, delta);
        dt -= delta;
      }
    },
    status: () =>
      actors.map((a) => ({
        ...coords(a),
        key: a.job?.kind,
        phase: a.phase,
        greeting: a.visitor?.kind,
        object: a.job?.id,
        partner: a.friend?.id,
        label: a.hidden ? 'Needs space' : activityName(a),
        level: title(a),
        sheltered: underCover(a),
      })),
  };
}
