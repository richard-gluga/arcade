// Encounters run on the combat clock. The sequence is derived from checkpoint
// fields, independent of loot rolls and of how many frames a renderer draws.
import { HORRORS, beginHorror, stepHorror } from './horrors.js';
import { createWar } from './fleet.js';
import { fixedKit } from './frontier.js';

const TAU = Math.PI * 2;
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const sound = (fx, kind, pitch = 1) => fx.emit('sfx', { kind, pitch });
const teal = '#48ffe3';

const events = {
  ...HORRORS,
  wormhole: ['Twin wormholes', 'Fly through a spiral for overdrive', teal, 4.6],
  planet: ['Planet fracture', 'Use your skill near the planet to save it', '#ffbc60', 5.4],
  hunger: ['The Unwritten', 'Invincible! Flee its red charge', '#ff527e', 12],
  maw: ['The Missing Hour', 'Invincible! Dodge its next jump', '#de88ff', 13],
  hole: ['Black hole', 'Fight the pull. Lure ships into the core', '#ff965e', 8],
  pulsar: ['Neutron star', 'Slip between the rotating jets', '#76caff', 8],
  nova: ['Supernova', 'Outrun the ring or use your skill', '#ff7648', 6],
  rewind: ['Time runs backwards', 'Enemy shots return to their senders', '#72ffde', 3.5],
  duel: ['Colossus crossfire', 'Pick a side or fight both fleets', '#ffc861', 6],
};

// Each sector has a different opening. Later disturbances vary with route,
// Heat and daily seed. Sector Titans keep their own attack choreography.
const openings = [
  ['wormhole', 'planet'], ['hunger', 'hole'], ['duel', 'nova'], ['pulsar'],
  ['pulsar', 'rewind'], ['hole', 'planet'], ['maw', 'nova'], ['planet'],
  ['nova', 'wormhole'], ['duel', 'pulsar'], ['hunger', 'rewind'], ['hole'],
  ['planet', 'hole'], ['maw', 'pulsar'], ['duel', 'rewind'], ['nova'],
  ['hunger', 'planet'], ['duel', 'hole'], ['maw', 'nova'], ['rewind'],
];
const cycle = ['pulsar', 'wormhole', 'hole', 'rewind', 'planet', 'nova'];

function position(x, y, radius = 665) {
  const k = Math.min(1, radius / (Math.hypot(x, y) || 1));
  return { x: x * k, y: y * k };
}

export function setupCosmos(world, bossWave, scale) {
  world.cosmos = null;
  world.sky = null;
  if (bossWave) return;
  const intro = [...openings[(world.wave - 1) % openings.length]];
  const h = world.history;
  // New routes after the first two sectors. Later sorties rotate the threats.
  const slot = [10, 11, 13, 14, 17].indexOf(world.wave % 20);
  if (slot >= 0) intro[0] = Object.keys(HORRORS)[(slot + (fixedKit(world) ? 0 : h.sortie)) % 5];
  if (world.wave % 20 === 19 || (h.mission === 3 && world.wave === 3)) intro[0] = 'triad';
  if (!fixedKit(world) && h.sortie > 1 && world.wave===7) intro[0] = Object.keys(HORRORS)[h.sortie%5];
  if (world.system === 2 && !HORRORS[intro[0]]) {
    // Consumed sectors are ruins. Replace their local events and patrolling ships.
    intro.splice(0,2,'hole','rewind');
    world.spawnQueue.length = Math.ceil(world.spawnQueue.length*0.75);
  }
  if (world.system===1 || world.system===3) {
    for (let i=0;i<intro.length;i++) if (intro[i]==='planet') intro[i]='rewind';
  }
  const seed = (world.daily?.seed ?? world.heat * 19) + world.wave * 7 + world.node * 5 + world.nodeMod;
  world.sky = { intro, seed, index: 0, wait: world.wave === 1 ? 0.8 : world.node ? 2.6 : 0.45 };
  if (HORRORS[intro[0]] || intro[0] === 'hunger' || intro[0] === 'maw') {
    // Thin the first few squads to make room to run.
    for (let i = Math.min(15, world.spawnQueue.length - 1); i >= 0; i--) {
      if (i % 4 === 1) world.spawnQueue.splice(i, 1);
    }
  }
  if (intro[0] !== 'duel') return;

  // Replace some ordinary squads. The two capitals exchange real fire and
  // turn their guns on the pilot when the opposing hull is gone.
  world.spawnQueue.length = Math.ceil(world.spawnQueue.length * 0.62);
  const hp = Math.round(1050 * scale);
  for (const side of [-1, 1]) {
    const { x, y } = position(world.player.x * 0.6 + side * 335, world.player.y * 0.55 - 65 + side * 50);
    world.enemies.push({
      type: 'colossus', id: 'colossus-' + side, side, x, y, vx: 0, vy: 0, r: 83,
      hp, maxHp: hp, color: side < 0 ? '#ffab39' : '#be79ff', elite: true, stun: 0,
      score: 2200, shards: 44, facing: side < 0 ? 0 : Math.PI,
      fireCd: side < 0 ? 1.3 : 2.1, lance: null, armored: true,
    });
  }
  createWar(world);
}

function startEvent(world, fx) {
  const sky = world.sky;
  const i = sky.index++;
  const kind = sky.intro[i] || cycle[(sky.seed + i * 5) % cycle.length];
  const [name, hint, color, duration] = events[kind];
  const p = world.player;
  const side = (sky.seed + i) % 2 ? 1 : -1;
  const hunter = !!HORRORS[kind] || kind === 'hunger' || kind === 'maw';
  const pos = position(p.x * 0.62 + (hunter ? 0 : side * 148), p.y * 0.55 - (hunter ? 340 : 125));
  const a = world.cosmos = {
    kind, name, hint, color, duration, hunter, ...pos, t: 0, angle: 0, cooldown: 0,
    cycle: 2.1, attack: null, ports: [], burst: false, radius: 0,
  };
  if (kind === 'rewind') {
    a.trace = [];
    a.sampleAt = 0;
    a.lastBurst = world.primaryBursts;
  }
  if (kind === 'wormhole') {
    a.ports = [position(p.x * 0.63 + side * 186, p.y - 95), position(p.x * 0.4 - side * 263, p.y - 185)];
  }
  if (kind === 'pulsar') a.angle = Math.atan2(p.y - a.y, p.x - a.x) + 0.52;
  if (hunter) {
    // Arrive from inside the arena, even if the pilot is hugging the rim.
    if (distance(a, p) < 335) Object.assign(a, position(p.x * 0.5, p.y + 400));
    a.angle = Math.atan2(p.y - a.y, p.x - a.x);
  }
  if (HORRORS[kind]) beginHorror(world,a);
  const entry = ['wormhole','planet','hunger','maw','hole','pulsar','nova','rewind','duel'].indexOf(kind);
  if (entry>=0) world.history.sightings |= 1 << entry;
  if (kind !== 'duel') {
    const origin = a.ports[0] || a;
    fx.impulse(origin.x, origin.y, 315, -620);
    fx.addShockwave(origin.x, origin.y, 185, color, 0.5, 3);
  }
  sound(fx, hunter ? 'pursuit' : kind === 'duel' ? 'orbital' : 'rift_open', kind === 'hole' ? 0.65 : 1);
}

function enterPortal(world, a, fx) {
  const p = world.player;
  const entry = a.ports.find(port => distance(port, p) < 54);
  if (!entry || p.warpGateCd > 0) return;
  const exit = a.ports.find(port => port !== entry);
  if (exit) {
    // Preserve velocity. Eject beyond the throat to prevent an idle loop.
    const angle = Math.atan2(-exit.y, -exit.x);
    p.x = exit.x + Math.cos(angle) * 72;
    p.y = exit.y + Math.sin(angle) * 72;
  } else {
    // The single green breach ejects a pursuing entity from this timeline.
    if (a.kind==='triad') {
      world.history.legends |= 1;
      fx.emit('discovery',{text:'Legend · escaped three horrors at once'});
    }
    a.t = a.duration;
    p.shield = Math.min(p.maxShield, p.shield + 24);
    p.skillCd = 0;
    fx.addShockwave(a.x, a.y, 340, a.color, 0.52, 6);
  }
  p.warpBuff = 3;
  p.invuln = Math.max(p.invuln, 1);
  p.warpGateCd = 1.5;
  fx.addShockwave(entry.x, entry.y, 160, teal, 0.42, 4);
  fx.addShockwave(p.x, p.y, 230, teal, 0.48, 4);
  fx.addCallout(p.x, p.y - 40, exit ? 'RIFT OVERDRIVE' : 'ESCAPED  + SHIELD', teal);
  sound(fx, 'blink');
}

function hunt(world, a, dt, fx) {
  // These beings have no HP and never enter the kill list, target selection
  // or a boss leaderboard. Chrono buys distance while the exit clock runs.
  const p = world.player;
  const jump = a.kind === 'maw';
  if (a.t > 5.5 && !a.ports.length) {
    const away = Math.atan2(p.y - a.y, p.x - a.x);
    let gate = position(p.x + Math.cos(away) * 290, p.y + Math.sin(away) * 290, 735);
    if (distance(gate, p) < 150) gate = position(p.x * 0.5 - Math.sin(away) * 160, p.y * 0.5 + Math.cos(away) * 160);
    a.ports.push(gate);
    a.hint = 'Flee into the green breach or outlast it';
    sound(fx, 'rift_open', 1.4);
  }
  enterPortal(world, a, fx);
  if (a.t >= a.duration) return;
  a.cycle -= dt;
  if (a.attack) {
    const strike = a.attack;
    strike.left -= dt;
    if (strike.left <= 0) {
      if (jump) {
        a.x = strike.x;
        a.y = strike.y;
        fx.impulse(a.x, a.y, 260, 840);
        fx.addShockwave(a.x, a.y, 160, a.color, 0.4, 5);
      } else {
        const speed = Math.min(950 * dt, distance(a, strike));
        a.x += Math.cos(a.angle) * speed;
        a.y += Math.sin(a.angle) * speed;
      }
      if (jump || distance(a, strike) < 2) a.attack = null;
    }
  } else {
    a.angle = Math.atan2(p.y - a.y, p.x - a.x);
    if (a.cycle <= 0) {
      const target = jump
        ? position(p.x + p.vx * 0.42, p.y + p.vy * 0.42, 795)
        : position(p.x + Math.cos(a.angle) * 160, p.y + Math.sin(a.angle) * 160, 800);
      a.angle = Math.atan2(target.y - a.y, target.x - a.x);
      a.attack = { ...target, left: jump ? 1.2 : 0.95 };
      a.cycle = 3.45;
      sound(fx, 'telegraph', 0.7);
    } else if (a.t > 1) {
      const step = Math.min(distance(p, a), dt * (jump ? 148 : 202));
      a.x += Math.cos(a.angle) * step;
      a.y += Math.sin(a.angle) * step;
    }
  }
  if (a.t > 1 && distance(a, p) < 94 && a.cooldown <= 0) {
    fx.hurtPlayer(25, a.x, a.y);
    a.cooldown = 1.45;
  }
  // A hunter eats stray fire, creating a dangerous moving pocket of shelter.
  for (const b of world.enemyBullets) if (distance(a, b) < 87) b.life = 0;
}

function stepHole(world, a, dt, fx) {
  const pull = (obj, strength) => {
    const d = distance(obj, a);
    if (d > 385) return d;
    const force = strength * (1 - d / 385) * dt / Math.max(1, d);
    obj.x += (a.x - obj.x) * force;
    obj.y += (a.y - obj.y) * force;
    return d;
  };
  if (a.t < 1) return;
  if (a.t >= 4 && !a.consumed && !fixedKit(world)) {
    a.consumed=true;
    const next=world.sector%5;
    if (world.history.systems[next] < 2) {
      world.history.systems[next]=2;
      fx.emit('discovery',{text:'Sector 0'+(next+1)+' consumed · search its ruins'});
    }
  }
  const hit = pull(world.player, 174) < 55;
  if (hit && a.cooldown <= 0) {
    fx.hurtPlayer(17, a.x, a.y);
    a.cooldown = 1;
  }
  fx.impulse(a.x, a.y, 295, -1050 * dt);
  for (const e of world.enemies) {
    if (e.hp <= 0 || e.type === 'colossus') continue;
    if (pull(e, 330) < 52) fx.damageEnemy(e, e.hp, a.color);
  }
  for (const b of world.enemyBullets) {
    const d = distance(b, a);
    if (d < 52) b.life = 0;
    else if (d < 400) {
      const k = (1 - d / 400) * 1120 * dt / d;
      b.vx += (a.x - b.x) * k;
      b.vy += (a.y - b.y) * k;
    }
  }
}

function stepPulsar(world, a, dt, fx) {
  if (a.t < 1.5) return;
  a.angle += dt * 0.88;
  const inJet = obj => {
    const dx = obj.x - a.x, dy = obj.y - a.y;
    return Math.abs(dx * Math.sin(a.angle) - dy * Math.cos(a.angle)) < 22 && Math.hypot(dx, dy) < 535;
  };
  if (inJet(world.player) && a.cooldown <= 0) {
    fx.hurtPlayer(14, a.x, a.y);
    a.cooldown = 1.25;
  }
  if (a.t >= a.cycle) {
    a.cycle = a.t + 0.28;
    sound(fx, 'pulse');
    for (const e of world.enemies) {
      if (e.hp > 0 && inJet(e)) fx.damageEnemy(e, Math.ceil(e.maxHp * 0.12), a.color);
    }
  }
}

function detonate(world, a, fx) {
  const planet = a.kind === 'planet';
  a.burst = true;
  a.hint = planet ? 'Shards released. Nearby shots erased' : 'Cross the blast with your skill';
  fx.impulse(a.x, a.y, 580, 1420);
  fx.addShockwave(a.x, a.y, 425, a.color, 0.8, 7);
  world.shake = Math.max(world.shake, 9);
  world.flash = Math.max(world.flash, 0.2);
  sound(fx, 'starburst', planet ? 0.8 : 1.2);
  if (planet) {
    if (!fixedKit(world) && world.history.systems[world.sector-1]===0) world.history.systems[world.sector-1]=1;
    for (let i = 0; i < 7; i++) {
      const angle = i * TAU / 7;
      world.shards.push({ x: a.x, y: a.y, vx: Math.cos(angle) * 690, vy: Math.sin(angle) * 690, val: 1, life: 12 });
    }
  }
}

function blast(world, a, fx) {
  if (a.saved || a.t < 3.4) return;
  if (!a.burst) detonate(world, a, fx);
  const previous = a.radius;
  a.radius = (a.t - 3.4) * 295;
  const crossed = obj => {
    const d = distance(obj, a);
    return d >= previous - 18 && d < a.radius + 18;
  };
  if (a.kind === 'nova' && !a.frontPassed && crossed(world.player)) {
    a.frontPassed = true;
    fx.hurtPlayer(18, a.x, a.y);
  }
  for (const b of world.enemyBullets) if (crossed(b)) b.life = 0;
  for (const e of world.enemies) {
    if (e.hp <= 0 || e.lastBlast === a || !crossed(e)) continue;
    e.lastBlast = a;
    fx.damageEnemy(e, Math.ceil(e.maxHp * (a.kind === 'nova' ? 0.55 : 0.28)), a.color);
  }
}

// Rewind only the echo. The pilot keeps continuous control of the real ship.
function rewind(world, a, fx) {
  const p = world.player;
  if (a.t < 1.3) {
    if (a.t >= a.sampleAt) {
      a.trace.push({ x: p.x, y: p.y, angle: p.aimAngle, fired: world.primaryBursts > a.lastBurst });
      a.lastBurst = world.primaryBursts;
      a.sampleAt += 0.1;
    }
    return;
  }
  if (!a.burst) {
    a.burst = true;
    a.sampleAt = a.t;
    a.hint = 'Second pilot detected · same signature';
    fx.addShockwave(p.x, p.y, 800, teal, 0.8, 6);
    world.slowmo = Math.max(world.slowmo, 0.8);
    sound(fx, 'reverse');
    for (const b of world.enemyBullets.splice(0, 48)) fx.reverse(b);
  }
  if (a.trace.length && a.t >= a.sampleAt) {
    const ghost = a.trace.pop();
    p.afterimages.push({ ...ghost, color: teal, life: 0.48, maxLife: 0.48 });
    if (ghost.fired) fx.echoShot(ghost);
    a.sampleAt += 0.14;
  }
}

export function stepCosmos(world, simDt, dt, fx) {
  if (!world.sky) return;
  if (!world.cosmos) {
    world.sky.wait -= dt;
    if (world.sky.wait > 0) return;
    startEvent(world, fx);
  }
  const a = world.cosmos;
  a.t += a.hunter ? simDt : dt;
  a.cooldown -= dt;
  if (a.horrors) {
    stepHorror(world,a,dt,fx);
    enterPortal(world,a,fx);
  } else if (a.hunter) hunt(world, a, dt, fx);
  else if (a.kind === 'wormhole') enterPortal(world, a, fx);
  else if (a.kind === 'hole') stepHole(world, a, dt, fx);
  else if (a.kind === 'pulsar') stepPulsar(world, a, dt, fx);
  else if (a.kind === 'planet' || a.kind === 'nova') blast(world, a, fx);
  else if (a.kind === 'rewind') rewind(world, a, fx);
  if (a.t >= a.duration) {
    world.silence=false;
    world.cosmos = null;
    world.sky.wait = world.wave === 1 && world.sky.index === 1 ? 0.15 : 1.65;
  }
}

// Lock the lane for a full second. Rendering and collision both use the same
// endpoints, even when the target escapes before the capacitors discharge.
export function stepColossus(world, e, dt, fx) {
  const rival = world.enemies.find(o => o !== e && o.type === 'colossus' && o.hp > 0);
  const target = rival || world.player;
  const p = world.player;
  if (distance(e, p) < e.r + 13) fx.hurtPlayer(21, e.x, e.y);
  if (e.lance) {
    const line = e.lance;
    line.left -= dt;
    if (line.left <= 0 && !line.fired) {
      line.fired = true;
      e.armored = false;
      sound(fx, 'orbital', 0.8);
      fx.addShockwave(line.x, line.y, 116, e.color, 0.46, 4);
      const dx = line.x - e.x, dy = line.y - e.y;
      const hit = obj => {
        const f = Math.max(0, Math.min(1, ((obj.x - e.x) * dx + (obj.y - e.y) * dy) / (dx * dx + dy * dy || 1)));
        return Math.hypot(obj.x - e.x - dx * f, obj.y - e.y - dy * f) < 22 + (obj.r || 12);
      };
      if (hit(p)) fx.hurtPlayer(23, e.x, e.y);
      for (const victim of world.enemies) {
        if (victim !== e && victim.hp > 0 && hit(victim)) fx.damageEnemy(victim, Math.ceil(victim.maxHp * 0.3), e.color);
      }
    }
    if (line.left < -0.32) e.lance = null;
    return;
  }
  e.facing = Math.atan2(target.y - e.y, target.x - e.x);
  if (!rival && distance(e, p) > 360) {
    const speed = 90 * dt;
    e.x += Math.cos(e.facing) * speed;
    e.y += Math.sin(e.facing) * speed;
  }
  e.fireCd -= dt;
  if (e.fireCd <= 0) {
    e.lance = { x: target.x, y: target.y, left: 1.15, fired: false };
    e.fireCd = 2.6;
    sound(fx, 'telegraph');
    const aim = Math.atan2(p.y - e.y, p.x - e.x);
    for (const dir of [-1, 0, 1]) fx.spawnEnemyBullet(e.x, e.y, aim + dir * 0.32, 225, e.color, 7, 12);
  }
}
