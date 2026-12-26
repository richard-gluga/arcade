import { missions, stageCount, maxHull, newJob, unlockedMission, load, limits } from './progress.js';
import { credit, value } from './flight.js?belt=1';

// Each route is a sequence of playable objectives. The sixth route confronts a commander.
export const objectives = {
  H: ['Hunt', 'Destroy the patrol', 'Circle the patrol and focus fire on repair drones.'],
  M: [
    'Prospect',
    'Extract crystal veins',
    'Stay inside a gold ring to drill. Every vein recharges your pulse.',
  ],
  R: ['Rescue', 'Recover escape pods', 'Fly over the green pods before their oxygen runs out.'],
  T: ['Uplink', 'Hack the relays', 'Hold the blue zone until the link completes. Stay mobile inside it.'],
  E: ['Convoy', 'Escort the freighter', 'Protect the freighter. It moves while you are within 430 m.'],
  D: ['Holdout', 'Defend the refinery', 'Intercept shots headed for the station. Pulse shields it too.'],
  S: ['Siege', 'Demolish gun towers', 'Close in on the towers and focus fire. Watch for crossfire.'],
  G: ['Slingshot', 'Race through gates', 'Dash through the gates in order before the clock runs out.'],
  B: ['Flagship', 'Destroy the flagship', 'Dodge the tracking sights. Save a pulse for the second phase.'],
};
export const chapters = [
  [
    'The broken convoy',
    'Red Talon',
    0,
    5,
    'Aurelia’s ore ships have stopped answering. A single distress call repeats under the hiss of the rings.',
    'The raiders were paid with a map of Pyre. The signature belongs to your own mining guild.',
    [
      'First contact|HM',
      'Cold survivors|RHMT',
      'Thin ice|MTDH',
      'Yellow lanterns|EMHRS',
      'Stolen manifest|TGRSH',
      'Talon’s toll|RDSHB',
    ],
  ],
  [
    'Ash and iron',
    'The Crucible',
    1,
    6,
    'The guild melted its records in a solar furnace. A salvage pilot called Vale knows where the slag is going.',
    'A strip of cooled metal contains a live seed. Vale recognises the forests of Eden.',
    [
      'Furnace door|MHSTG',
      'Slag runners|GEMRH',
      'Burn line|DTHSM',
      'Pressure seals|RSDEH',
      'One last smelter|ESGTM',
      'Heart of the kiln|MDTHB',
    ],
  ],
  [
    'A forest of mirrors',
    'Glasswing',
    2,
    7,
    'The forests are growing mirror ships. Bring back a living sample and escort the botanists out.',
    'The sample sings in the same key as Aurelia’s rings. Something is calling it through the black hole.',
    [
      'First bloom|TRMDH',
      'Canopy run|GTESR',
      'Sap collectors|MRHTS',
      'Poacher patrol|HSDGE',
      'Sapling ark|EDMTR',
      'Cut glass|SREHB',
    ],
  ],
  [
    'The silent choir',
    'Hush',
    3,
    8,
    'Every ship we lost is transmitting from the other side. Hush is jamming the words between their notes.',
    'The missing crews are alive. Someone has put them to work mining their own histories.',
    [
      'Event horizon|GTMRSH',
      'Missing voices|RDETHM',
      'Falling clocks|MEGSTD',
      'Quiet corridor|TEHGSR',
      'The second bell|SRMHDG',
      'Dead air|GDTERB',
    ],
  ],
  [
    'The false dawn',
    'Captain Rook',
    0,
    5,
    'You emerge above a second Aurelia. Captain Rook sells protection to people who have already paid.',
    'The colonists offer their last fuel for a chance to break the blockade. Vale plots a route under the sun.',
    [
      'Borrowed skies|EDRHMG',
      'Decoy beacon|TRSHGE',
      'Gold tax|MHETDS',
      'False colours|RGHTSE',
      'The salt road|GDSEMR',
      'Checkmate|HETMSB',
    ],
  ],
  [
    'Sunbreak',
    'Corona',
    1,
    6,
    'Solar currents cut across the refugee route. Crack the collectors before the colony ships make their run.',
    'The last collector releases a buried navigation core. It points into a hospital ship.',
    [
      'Redshift|GHEMSD',
      'Light thieves|SMHTRG',
      'Radiant wake|ETDHRM',
      'Molten banks|MDTSGH',
      'Ferry crossing|REGDTH',
      'Total eclipse|STGEMB',
    ],
  ],
  [
    'The floating cities',
    'Mother of Pearl',
    2,
    7,
    'An abandoned hospital is tending a thousand sleeping miners. Rescue their memory cores before the cities sink.',
    'Every patient remembers building a single ship together. They call it the Hollow Fleet.',
    [
      'Lifeboat drill|RHTGME',
      'Open water|GEHMTD',
      'Low tide|SDERTH',
      'Coral banks|MTRSHG',
      'Rising tide|DRGEMS',
      'Floodplain|ERDTMB',
    ],
  ],
  [
    'Ghost frequency',
    'Nightjar',
    3,
    8,
    'A phantom steers the fleet by copying your orders. Break its listening stations and steal back the command codes.',
    'A recording plays. Your voice tells the fleet to seal the gate and leave the miners behind.',
    [
      'Carrier wave|TGHSDM',
      'Out of phase|HMRETS',
      'Blind approach|GSRDTE',
      'Black box|MESTRH',
      'Relay zero|STRGHM',
      'Radio silence|DGHSRB',
    ],
  ],
  [
    'The mutiny',
    'Old Cinder',
    1,
    5,
    'Vale has found the real guild flagship in the slag fields. Its engineers are ready to defect if you can get them out.',
    'The engineers reveal the fleet’s purpose. It consumes one galaxy to keep the next one alive.',
    [
      'Signal fire|RSETDG',
      'The walkout|EDHTGM',
      'Hazard pay|MSHTER',
      'Boarding action|SHMGRD',
      'Break ranks|TGEMHS',
      'No masters|HRDMGB',
    ],
  ],
  [
    'The seed vault',
    'Daystar',
    2,
    6,
    'The botanists can power the gate without a harvest. Keep their seed vault safe until a replacement reactor is ready.',
    'The new heart beats. It needs a pilot on both sides of the divide.',
    [
      'Groundwork|MHTSDG',
      'Cuttings|ERTGMH',
      'Wildfire|DRGSHE',
      'Cross pollination|GTDHMS',
      'The last graft|TRSEMD',
      'Green sun|MSTDEB',
    ],
  ],
  [
    'Homeward',
    'Northwind',
    0,
    7,
    'Aurelia has minutes left before the harvest. Run the reactor through the blockade and bring the miners home.',
    'Vale takes the far seat. For the first time the voices in your radio are singing in harmony.',
    [
      'Open channel|TERHMS',
      'North passage|GSHMDR',
      'Old debts|HDEGST',
      'Rings of gold|MRSTGE',
      'Long way home|ERHDGT',
      'The headwind|RSGTDB',
    ],
  ],
  [
    'The hollow fleet',
    'The Devourer',
    3,
    8,
    'The gate is open. Cross the horizon, cut the harvest engines loose and give both galaxies a tomorrow.',
    'The gate steadies. Morning arrives in two galaxies at once. From the first returning freighter comes a familiar voice. “Still buying Cryonite?”',
    [
      'Threshold|GRTSEM',
      'Broken teeth|SHGMDR',
      'Soul cargo|MRDETH',
      'Echo chamber|THGRSE',
      'The far seat|EGMSDT',
      'Twin sunrise|SRTEHB',
    ],
  ],
].map(([title, boss, world, sprite, intro, outro, routes]) => ({
  title,
  boss,
  world,
  sprite,
  intro,
  outro,
  routes: routes.map((row) => row.split('|')),
}));
export const weapons = [
  ['Twin rail', 'Accurate, long-range kinetic rounds.', 0],
  ['Scattergun', 'Five pellets. Devastating at close range.', 2],
  ['Arc coil', 'Lightning jumps to two nearby targets.', 6],
];
export const gear = [
  ['Gunnery', '+11% weapon damage'],
  ['Plating', '+12 hull points'],
  ['Capacitors', '+6 shield and faster recharge'],
  ['Pulse drive', 'Stronger pulse with a shorter cooldown'],
];
export function refitCost(s, i) {
  const rank = s.front.gear[i];
  return { credits: Math.round(490 * (1 + rank) ** 1.86), cores: 1 + Math.floor(rank / 2) };
}
export function refit(s, i) {
  const p = s.front;
  if (p.job || !gear[i] || p.gear[i] >= 10) return false;
  const cost = refitCost(s, i);
  if (p.cores < cost.cores || s.credits < cost.credits) return false;
  p.cores -= cost.cores;
  s.credits -= cost.credits;
  p.gear[i]++;
  return true;
}
export function equip(s, i) {
  const p = s.front;
  if (p.job || !weapons[i] || p.weapon === i || weapons[i][2] > unlockedMission(p)) return false;
  p.weapon = i;
  return true;
}
export const mission = (id) => {
  const chapter = Math.floor(id / 6),
    book = chapters[chapter],
    [name, route] = book.routes[id % 6];
  return { ...book, chapter, name, route, id, pay: 260 + 80 * chapter + 30 * (id % 6) };
};
export function launch(s, id) {
  if (
    s.front.job ||
    load(s) ||
    !Number.isInteger(id) ||
    id < 0 ||
    id >= missions ||
    id > unlockedMission(s.front)
  )
    return false;
  s.front.job = newJob(id, maxHull(s));
  s.active = true;
  return true;
}
export function patrolDue(s, approaching = false) {
  const threshold = (s.best.tons <= 60 ? 2 : 3) - Math.floor(s.world / 2) + Number(!!s.front.ratings[29]);
  return s.front.heat + Number(approaching) >= threshold;
}
export function intercept(s, approaching = false) {
  const p = s.front;
  if (p.job || !load(s)) return false;
  if (!approaching) p.heat++;
  if (!patrolDue(s, approaching)) return false;
  p.heat = 0;
  p.job = newJob(missions, maxHull(s));
  return true;
}
export function settleRaid(s, result, kills = 0) {
  const p = s.front,
    j = p.job;
  if (
    j?.id !== missions ||
    !(j.phase === 'hail' ? result === 'toll' : ['lost', 'won', 'escaped'].includes(result))
  )
    return null;
  const before = value(s);
  const rate = result === 'toll' ? 0.8 : result === 'lost' ? 0.5 : result === 'escaped' ? 1 : 1.6;
  s.value = s.value.map((x) => (x ? Math.min(limits.haul, Math.max(1, Math.round(x * rate))) : 0));
  p.kills = Math.min(9999999, p.kills + kills);
  if (result === 'won') p.cores = Math.min(99999, p.cores + 1);
  p.job = null;
  return { result, delta: value(s) - before };
}
export function fork(s, choice) {
  const j = s.front.job;
  if (!j || j.id === missions) return false;
  if (j.phase === 'retry' && choice === 'retry') {
    j.hp = maxHull(s);
    j.risk = false;
  } else if (j.phase === 'choice' && ['patch', 'risk'].includes(choice)) {
    j.risk = choice === 'risk';
    if (!j.risk) j.hp = Math.min(maxHull(s), j.hp + Math.ceil(maxHull(s) * 0.42));
  } else return false;
  j.phase = 'flight';
  return true;
}
export function withdraw(s) {
  const j = s.front.job;
  if (!j || j.id === missions) return null;
  const payout = Math.floor(j.pot * 0.65);
  credit(s, payout);
  s.front.job = null;
  s.active = false;
  return { payout, id: j.id };
}
export function resolveStage(s, b) {
  const p = s.front,
    j = p.job;
  if (
    !j ||
    j.id === missions ||
    j.phase !== 'flight' ||
    !b.over ||
    b.job !== j ||
    b.leg !== j.leg ||
    b.settled
  )
    return null;
  b.settled = true;
  if (b.over === 'lost') {
    j.phase = 'retry';
    j.retries = Math.min(9999, j.retries + 1);
    const fee = Math.ceil(j.pot * 0.35);
    j.pot -= fee;
    return { result: 'retry', fee };
  }
  const { pay } = mission(j.id);
  const bonus = Math.floor((pay + b.loot + (b.type === 'B' ? pay * 3 : 0)) * (j.risk ? 2 : 1));
  j.pot = Math.min(10000000, j.pot + bonus);
  j.hp = Math.max(1, Math.ceil(b.hull));
  if (j.risk) j.risks++;
  p.kills = Math.min(9999999, p.kills + b.kills);
  s.best.tons = Math.min(limits.tons, s.best.tons + b.tons);
  j.leg++;
  if (j.leg < stageCount(j.id)) {
    j.phase = 'choice';
    j.risk = false;
    return { result: 'choice', bonus };
  }
  const rating = 1 + Number(!j.retries) + Number(j.risks >= Math.floor(j.leg / 2));
  const previous = p.ratings[j.id];
  const cores = (previous ? 1 : 2) + (j.id % 6 === 5 ? 3 : 0) + Number(rating === 3);
  p.ratings[j.id] = Math.max(previous, rating);
  p.cores = Math.min(99999, p.cores + cores);
  p.job = null;
  s.active = false;
  credit(s, j.pot);
  return { result: 'won', rating, cores, payout: j.pot, id: j.id, first: !previous };
}

// Recovered technology travels with the fleet through every galaxy.
export const trophies = [
  ['Ion wake', 'Dash through ships to deal 40 impact damage.'],
  ['Solar still', 'Station buyers pay 35% above market instead of 25%.'],
  ['Living steel', 'Repair pickups restore 44 hull instead of 28.'],
  ['Gravity net', 'Collect floating pickups and caches from 170 m away.'],
  ['Stolen seal', 'Pirates wait for one more cut before they intercept.'],
  ['Radiant field', 'Pulse repairs 24 integrity on a nearby ally.'],
  ['Pearl compass', 'Rescuing a pod restores 8 hull.'],
  ['Echo drive', 'Each kill cuts your pulse cooldown by half a second.'],
  ['Forge key', 'Perfect cuts in free flight earn 75% extra.'],
  ['Light sail', 'Dashing recharges 12 shield.'],
  ['Wind catcher', 'Gates and relays grant a short weapon boost.'],
  ['Twin suns', 'Free flight ore sells for 50% more across every galaxy.'],
];
