import { fieldWork, workTitle, blocked, group } from './work.js';
// Derive the next lesson from the colony itself. No tutorial cursor belongs in a save.
import {
  blueprints,
  chapters,
  townSize,
  lunarCount,
  mappedCore,
  rewardText,
  dist,
  field,
  grid,
  scanRange,
  has,
  placement,
  reason,
  requirement,
  upgrades,
} from './simulation.js';
import { pairs } from './districts.js';
import { engCost, hold } from './frontier.js';

export const missions = [
  'A lab turns discoveries into new tools. A reserve of water will keep the next crew alive.',
  'Gas will fuel your first flight. An artefact could teach the lab how to get there.',
  'Start an extractor, then mine two ore deposits for the alloy to build your defences. Earlier finds count.',
  'Stock three interceptors. Each powered battery can stop two meteors per shower.',
  'Survey a crater on foot and shelter ' + townSize + ' residents with a tunnel network.',
  'Study three lunar artefacts to unlock orbital flight. An asteroid sample opens the path to fusion.',
];
const nearest = (points, origin) =>
  points.reduce((best, p) => (!best || dist(p, origin) < dist(best, origin) ? p : best), null);
const seams = ['ice', 'gas', 'ore', 'silicon', 'regolith', 'helium', 'rare'];
const validSeams = (s) =>
  field(s, 0).filter(
    (v) => s.seen.includes(v.id) && seams.includes(v.kind) && !s.buildings.some((b) => dist(v, b) < 4.15),
  );

// Use the same placement rules as a manual tap. A hint never reserves a tile or spends alloy.
export function suggestedSite(s, kind) {
  if (s.site || s.rover.driving || reason(s, kind)) return null;
  if (kind === 'mine')
    return nearest(
      validSeams(s).filter((v) => !placement(s, kind, v)),
      s.buildings[0],
    );
  // If every surveyed seam is out of reach, use the array to extend the grid
  // toward one, leaving enough room for the extractor itself.
  const extension =
    kind === 'solar' && s.chapter === 2 && has(s, 'drilling') ? nearest(validSeams(s), s.buildings[0]) : null;
  let best = null;
  const partner = pairs[kind]?.[0];
  const anchors = partner
    ? [...s.buildings.filter((b) => b.kind === partner), ...s.buildings.filter((b) => b.kind !== partner)]
    : s.buildings;
  for (const b of anchors) {
    if (b.broken) continue;
    for (const radius of [6.3, 7.9, 5]) {
      for (let i = 0; i < 16; i++) {
        const angle = (i * Math.PI) / 8;
        const p = { x: b.x + Math.sin(angle) * radius, y: b.y + Math.cos(angle) * radius };
        if (placement(s, kind, p)) continue;
        if (!extension) return p;
        const distance = dist(extension, p);
        if (distance < 4.15) continue;
        if (distance <= 8) return p;
        if (!best || distance < dist(extension, best)) best = p;
      }
    }
  }
  return best;
}

const step = (title, text, action, label, extra = {}) => ({ title, text, action, label, ...extra });
const recall = (text = 'Choose Base to drive home on autopilot, unload your samples and recharge.') =>
  step('Return to the outpost', text, 'home', 'Base');
function find(s, kind) {
  const [name, reason] = {
    ice: ['ice', 'Scan to reveal nearby deposits. Look for blue crystals to melt into drinking water.'],
    ore: [
      'ore',
      s.chapter === 2
        ? 'Mine the orange deposits for alloy. Each lunar vein counts once toward your industrial mission.'
        : 'Mine orange ore for the alloy you need. You can also order alloy from Earth.',
    ],
    gas: ['gas', 'Gas fuels rockets and helps build meteor defences. Look for a purple deposit.'],
    relic: [
      'an artefact',
      s.chapter >= 2
        ? 'Each artefact funds research. Recover three on the Moon to unlock orbital flight.'
        : 'Gold artefacts provide science and unlock permanent colony bonuses.',
    ],
    seam: ['a seam', 'Scan near your buildings. A vein stays mineable even after you collect its sample.'],
    sample: [
      'a sample',
      'Scan, stop beside a deposit and let the drill finish. Bring a sample back for fusion research.',
    ],
  }[kind];

  const driving = s.rover.driving;
  if (s.x.vehicle === 4)
    return driving
      ? recall()
      : step(
          'Equip a buggy',
          'Switch from the survey drone to a crewed vehicle to collect samples.',
          'page:garage',
          'Garage',
        );
  const candidates = field(s).filter(
    (v) =>
      !s.taken.includes(v.id) &&
      (kind === 'sample' || (kind === 'seam' ? seams.includes(v.kind) : v.kind === kind)),
  );
  // Favour a scan the player just made over an unknown deposit slightly closer by.
  const visible = nearest(
    candidates.filter((v) => s.seen.includes(v.id)),
    s.rover,
  );
  const signal = visible && dist(visible, s.rover) <= scanRange(s) ? visible : nearest(candidates, s.rover);
  if (!driving)
    return step(
      kind === 'ice' ? 'Your lab is online' : 'Take the buggy out',
      kind === 'ice'
        ? 'Your lab earns science every 10 seconds. Now find frozen water for the crew.'
        : reason,
      'drive',
      'Drive buggy',
    );
  if (!signal) return recall('No fresh deposits nearby. Return to base to plan another trip.');
  const seen = s.seen.includes(signal.id);
  const range = scanRange(s);
  if (!seen && dist(signal, s.rover) <= range) return step('Scan for ' + name, reason, 'scan', 'Scan');
  const resource = kind === 'relic' ? 'artefact' : kind;
  const label = !seen ? 'Signal' : resource[0].toUpperCase() + resource.slice(1);
  return step(
    seen ? 'Collect ' + name : 'Approach the signal',
    !seen
      ? 'Choose Follow signal to drive toward the hidden deposit. Scan when you get close.'
      : kind === 'ice'
        ? 'Tap the ice or steer with WASD or arrows. Stop by the blue crystals and let the drill finish.'
        : kind === 'sample'
          ? 'Let the buggy drill the marked deposit. You only need one sample to unlock fusion research.'
          : reason,
    'course',
    seen ? 'Drive to ' + resource : 'Follow signal',
    { target: signal, marker: label },
  );
}

export function nextStep(s, { tool, point, paused, speed = 1 } = {}, g = grid(s)) {
  const { n } = g,
    a = s.stock;
  if (s.chapter >= chapters.length) return null;
  function supplies(text) {
    return s.x.independent
      ? step(
          'Find local supplies',
          'Regular shipments are off. Trade on the Earth exchange or restore Earth drops there.',
          'page:market',
          'Earth exchange',
        )
      : step('Plan the next delivery', text, 'cargo', 'Supplies');
  }
  if (tool) {
    const issue = placement(s, tool, point);
    if (!point || issue)
      return step(
        'Choose a clear site',
        (point ? issue + '. ' : '') +
          (tool === 'mine'
            ? 'Tap a surveyed seam within reach of a building.'
            : 'Tap clear ground within 8 m of a connected building.'),
        'suggest',
        'Suggest site',
      );
    return step(
      'Place the ' + blueprints[tool][0].toLowerCase(),
      tool === 'mine'
        ? 'This surveyed vein will supply your base every 10 seconds. Confirm with Place.'
        : 'Tap to pin the outline. Rotate to turn the building. Snap lines it up with nearby diamonds. Choose Place to build.',
      'place',
      'Place',
    );
  }
  if (paused)
    return step(
      'Colony paused',
      'Take your time. Production, arrivals and hazards will wait for you.',
      'pause',
      'Resume',
    );
  const job =
    fieldWork(s) ||
    (!s.rover.driving &&
      s.work.find((j) => ['site', 'lab', 'module'].includes(group(j)) && !blocked(s, j, g)));
  if (job) {
    const advice =
      {
        home: 'Autopilot is taking you home. Steer to take control. The crew unloads your samples when you arrive.',
        extract: 'Stay still to finish collecting. Steering interrupts the drill.',
        build:
          'Watch the crew lay the foundation and assemble the hull. The module comes online when testing is complete.',
        learn: 'The lab is running experiments. You can keep exploring while research continues.',
      }[job.op] || 'Work continues while you play. Watch the timer to see when it’s ready.';
    return step(
      job.op === 'home' ? workTitle(s, job) : workTitle(s, job) + ' · In progress',
      advice,
      speed < 4 ? 'speed' : 'work',
      speed < 4 ? 'Speed up to ' + speed * 2 + '×' : 'View work',
    );
  }
  if (s.work.some((j) => j.op === 'scan'))
    return step(
      'Scanning nearby terrain',
      'The radar pulse reveals reachable deposits.',
      'work',
      'View work',
    );
  if (s.site) {
    if (s.site <= 3 && s.chapter === 5) {
      if (s.taken.some((id) => id >= 120 && id < 138))
        return step(
          'Bring the sample home',
          'Your cargo holds the key to fusion power. Return to the Moon to finish the mission.',
          'home',
          'Return',
        );
      if (!s.x.battery && !s.x.walking)
        return step('Recharge on the Moon', 'Return to base and try another flight.', 'home', 'Return');
      return find(s, 'sample');
    }
    return step(
      'Away from the Moon',
      'Explore at your own pace. Return to resume your lunar mission.',
      'home',
      'Return',
    );
  }
  if (s.rover.driving && (!s.x.battery || s.x.haul >= hold(s) || s.x.vehicle === 4 || s.x.walking)) {
    if (s.x.vehicle === 4)
      return step(
        'Switch to a collecting vehicle',
        'The survey drone can scan but cannot pick up samples. Return to base and equip the buggy in the Garage.',
        'home',
        'Base',
      );
    return recall();
  }
  function construct(kind, text) {
    if (s.rover.driving)
      return recall(
        kind === 'works'
          ? 'You have gas and an artefact. Return with your samples to start producing your own materials.'
          : undefined,
      );
    if (s.buildings.length >= 512)
      return step(
        'Make space',
        'Inspect a spare building and recycle it to free a site.',
        'colony',
        'Colony',
      );
    const why = reason(s, kind);
    if (why)
      return supplies(
        why +
          '. Choose a bay, load the missing cargo and confirm the order. Earth repeats it every two minutes.',
      );
    if (blueprints[kind][3] > g.power && kind !== 'solar')
      return construct(
        'solar',
        'Your next building needs more power. Solar arrays keep the grid positive and production running.',
      );
    return step(
      'Build ' +
        (kind === 'turret'
          ? 'meteor defence'
          : (kind === 'works' || kind === 'mine' ? 'an ' : 'a ') + blueprints[kind][0].toLowerCase()),
      text,
      'build',
      'Build',
      { building: kind },
    );
  }
  function learn(k) {
    if (s.rover.driving)
      return recall('Bring your discoveries home. The lab can use the science to unlock new equipment.');
    const why = requirement(s, k);
    if (why && g.online && a.science < upgrades[k][1] && !s.work.some((j) => group(j) === 'lab')) {
      if (speed === 4)
        return step(
          'Research funding',
          why + '. Keep the map open. Your lab is producing science.',
          null,
          null,
        );

      return step(
        'Save up for ' + upgrades[k][0],
        why + '. Your lab produces science every ten seconds. Keep menus closed to let time pass.',
        'speed',
        'Speed up to ' + speed * 2 + '×',
        { tech: k },
      );
    }
    return step(
      'Research ' + upgrades[k][0],
      why ? why + '. Labs earn science every 10 seconds. Close menus to let time pass.' : upgrades[k][2],
      'research',
      'Research',
      { tech: k },
    );
  }
  const damaged = s.buildings.find((b) => b.broken);
  if (damaged) {
    if (s.rover.driving) return recall('A meteor hit your base. Recall the buggy to organise repairs.');
    if (a.alloy < engCost(s))
      return supplies(
        'Order alloy to repair damaged buildings. The command hub also recovers alloy over time.',
      );
    return step(
      'Repair the ' + blueprints[damaged.kind][0].toLowerCase(),
      'Damaged buildings stop working. Repair this one for ' + engCost(s) + ' alloy.',
      'inspect-' + s.buildings.indexOf(damaged),
      'Inspect damage',
    );
  }
  if (s.x.hazard === 'radiation' && !g.online)
    return step(
      'Protect the crew',
      'Radiation has stopped production. Check the forecast and emergency options.',
      'page:safety',
      'Safety',
    );
  if (g.power < 0)
    return s.x.hazard === 'night'
      ? step(
          'Ride out the blackout',
          'Solar panels cannot supply power during this event. Check the forecast and emergency options.',
          'page:safety',
          'Safety',
        )
      : construct('solar', 'A negative grid pauses production. Add solar power to restart the lab.');
  if (!a.ice)
    return s.rover.driving
      ? find(s, 'ice')
      : supplies('Life support needs water. Load ice into a cargo bay and confirm the order.');
  if (a.crew > g.capacity)
    return construct(
      g.food <= g.beds ? 'dome' : 'hab',
      'Your crew needs both food and beds to keep production running.',
    );
  if (!n.lab)
    return construct(
      'lab',
      'Spend ' +
        blueprints.lab[1] +
        ' alloy to build your lab. It uses ' +
        blueprints.lab[3] +
        ' power to produce science for research.',
    );
  if (s.x.vehicle === 4 && (s.chapter < 2 || s.chapter >= 4))
    return step(
      'Equip a buggy',
      'Survey drones cannot carry samples. Choose the moon buggy in the Garage.',
      'page:garage',
      'Garage',
    );
  if (s.chapter === 0) return find(s, 'ice');
  if (s.chapter === 1) return find(s, s.finds.includes('gas') ? 'relic' : 'gas');

  if (s.chapter === 2) {
    if (
      (n.mine || a.alloy < (n.works ? blueprints.mine[1] : blueprints.works[1])) &&
      lunarCount(s, 'ore') < 2
    )
      return find(s, 'ore');
    if (!n.works)
      return construct(
        'works',
        'Make alloy between deliveries. Your engineers will also help dig tunnels later.',
      );
    if (!has(s, 'drilling')) return learn('drilling');
    if (!validSeams(s).length) return find(s, 'seam');
    if (!s.rover.driving && !reason(s, 'mine') && !suggestedSite(s, 'mine'))
      return construct(
        'solar',
        'Extend the base toward a surveyed vein. An extractor needs a working building within 8 m.',
      );
    return construct(
      'mine',
      'Turn a surveyed vein into a steady supply. Even a deposit you picked up earlier will work.',
    );
  }
  const study =
    s.chapter === 3 ? 'ballistics' : !has(s, 'burrowing') ? 'burrowing' : s.chapter === 5 ? 'flight' : null;
  if (
    study &&
    !has(s, study) &&
    a.science + g.lab * n.lab * 2 < upgrades[study][1] &&
    field(s).some((v) => v.kind === 'relic' && !s.taken.includes(v.id))
  )
    return find(s, 'relic');
  // Use time before the next flight for fieldwork once enough seats are booked.
  const bays = s.cargo.slice(0, s.cargo.length - (s.x.disabled ? 1 : 0));
  const booked = bays.filter((k) => k === 'crew').length;
  const needed = Math.ceil((townSize - a.crew) / 2);
  const crewReady = booked >= Math.min(needed, bays.length);
  const waiting =
    s.chapter === 4 && n.tunnel && g.capacity >= townSize && mappedCore(s) && crewReady && !s.x.independent;
  if (s.chapter === 5 || waiting) {
    if (!has(s, 'flight') && !s.x.path && !s.finds.includes('sample')) return find(s, 'relic');
    if (has(s, 'flight')) {
      const [, alloy, gas] = blueprints.rocket;
      const material = !n.rocket && a.alloy < alloy ? 'ore' : a.gas < (n.rocket ? 8 : gas + 8) ? 'gas' : null;
      if (material && field(s).some((v) => v.kind === material && !s.taken.includes(v.id)))
        return find(s, material);
    }
  }
  if (s.rover.driving) return recall();
  if (s.chapter === 3) {
    if (!has(s, 'ballistics')) return learn('ballistics');
    if (!n.arms) return construct('arms', 'The plant turns two alloy into an interceptor every 20 seconds.');
    if (!n.turret)
      return construct(
        'turret',
        'A powered battery spends an interceptor to stop an incoming meteor anywhere on the Moon.',
      );
    if (a.ammo < 3 && a.alloy >= 2) {
      const seconds = 20 - (s.time % 20) + 20 * (Math.ceil((3 - a.ammo) / n.arms) - 1);
      return step(
        'Build a reserve · ' + a.ammo + ' / 3',
        'The plant is making interceptors. Explore or let production run for about ' + seconds + 's.',
        speed < 4 ? 'speed' : null,
        speed < 4 ? 'Speed up to ' + speed * 2 + '×' : null,
      );
    }
    return supplies('Load interceptors or alloy on the next flight. The plant needs two alloy per shot.');
  }
  if (!has(s, 'burrowing')) {
    if (!has(s, 'drilling')) return learn('drilling');
    if (!n.works) return construct('works', 'Your engineers need a workshop before they can design tunnels.');
    return learn('burrowing');
  }
  if (s.chapter === 4) {
    if (!n.tunnel)
      return construct(
        'tunnel',
        'A tunnel protects structures within 6 m and lets you build up to 14 m away.',
      );
    if (g.capacity < townSize)
      return construct(
        g.beds <= g.food ? 'hab' : 'dome',
        'Make room for ' + townSize + ' residents before inviting more crew.',
      );
    if (!mappedCore(s))
      return step(
        'Survey a crater',
        'Walk to a gold marker for a core sample. Choose Base after the survey to bring the buggy home.',
        'surveyCore',
        'Walk to a crater',
      );
    if (s.x.independent)
      return step(
        'Invite new residents',
        'Your town is independent. Hire specialists from Earth to reach ' + townSize + ' settlers.',
        'page:market',
        'Earth exchange',
      );
    if (waiting && !requirement(s, 'flight')) return learn('flight');
    if (waiting && has(s, 'flight') && !n.rocket && !reason(s, 'rocket'))
      return construct(
        'rocket',
        'The crew are on their way. Start the launch pad and reserve 8 gas for lift-off.',
      );
    const progress = a.crew + ' of ' + townSize + ' settlers here. ';
    if (crewReady)
      return step(
        'Welcome the next crew',
        progress +
          (needed > booked
            ? 'All bays are booked. Keep this order for the following flight.'
            : 'Crew are booked. Explore or leave menus closed while you wait.'),
        speed < 4 ? 'speed' : null,
        speed < 4 ? 'Speed up to ' + speed * 2 + '×' : null,
        { arrival: s.x.arrival },
      );
    const extra = Math.min(needed, bays.length) - booked;
    return supplies(
      progress +
        'Load Crew in ' +
        extra +
        (booked ? ' more' : '') +
        (extra === 1 ? ' bay' : ' bays') +
        ' and confirm the order. Each bay seats two.',
    );
  }
  if (!has(s, 'flight')) return learn('flight');
  if (!n.rocket)
    return construct(
      'rocket',
      'A launch pad sends the buggy to nearby asteroids. Keep 8 gas for the first flight.',
    );
  if (a.gas < 8) return supplies('Reserve 8 gas for lift-off. Load a bay with gas and confirm the order.');
  return step(
    'Fly to an asteroid',
    'Choose an asteroid, scan for a deposit and bring a sample home to unlock fusion power.',
    'launch',
    'Launch',
  );
}

// Presentation preference only. Progress, goals and rewards always come from the active colony.
const key = 'lunaris:guidance:v1';
export function preference() {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
export function remember(value) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}
export function briefing(first) {
  return `<div class="transmission">
 <div class="landing-art" aria-hidden="true">
 <div class="sky"></div><img class="globe" src="art/earth.webp" alt="">
 <div class="horizon"></div><img class="lander" src="art/hub.webp" alt="">
 <img class="scout" src="art/rover2.webp" alt="">
 </div>
 <div class="dispatch">
 <div class="callsign"><span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>Mission control</div>
 <h2 id="title">A home on <br>the <em>Moon</em></h2>
 <p>Four settlers depend on supplies from Earth. Can you turn their lunar outpost into a town that launches its own rockets?</p>
 <p>Build a lab, take the buggy out for ice and turn your discoveries into new technology.</p>
 <div class="choices">
 <button class="primary" autofocus data-a="guide:on">${first ? 'Start guided landing' : 'Guide my next step'} <span aria-hidden="true">→</span></button>
 <button data-a="${first ? 'guide:off' : 'close'}">${first ? 'Skip guide' : 'Back'}</button>
 </div></div></div>`;
}
export function debrief() {
  return `<section class="debrief">
 <div class="earned"><img src="art/ice.webp" alt=""><div><b>First foothold complete</b><span>${rewardText(0)}</span></div></div>
 <p>Your crew has drinking water. The lab now earns science every ten seconds for research.</p>
 <h3>Next up · Fuel and discoveries</h3><p>Find gas for rocket fuel and a golden artefact for the lab. Then turn surveyed deposits into mines.</p>
 <button data-a="close" class="primary">Continue exploring</button>
 </section>`;
}
