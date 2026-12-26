// Persistent discoveries are separate from the transient entities in a wave.
import { FRAMES, MAX_SCORE } from './progress.js';
import { AUGMENTS } from './data.js';

export const VESSELS = [
  null,
  ['Thorn', 0, '#7eff9d', 0, 'Living ship. Spits homing spores and feeds on kills.'],
  ['Bastion', 1, '#ffb653', 160, 'Pocket capital. Slow, heavy, with broadside batteries.'],
  ['Needle', 2, '#e8a3ff', 170, 'Fast interceptor. Fragile hull and a piercing lance.'],
  ['Halo', 3, '#ff8259', 190, 'Solar sail. Emits rings of burning plasma.'],
  ['Vesper', 0, '#74deff', 130, 'Drone tender. Two escorts fire independently.'],
  ['Mirage', 2, '#ff84d1', 240, 'Phase skiff. Chrono fires a rear guard of seekers.'],
  ['Anvil', 1, '#a6afff', 260, 'Siege ship. Slow shotgun volleys and armored hull.'],
  ['Polaris', 3, '#fff590', 320, 'Binary star. Alternating helices and charged bursts.'],
];
export const POWERS = [
  ['Black Hole Cannon', [3, 9], 'Every fourth volley seeds a singularity.', '#d18aff', 'rift_open'],
  ['Chain Supernova', [0, 5], 'Exploding enemies ignite their neighbours.', '#ff8d57', 'starburst'],
  ['Temporal Army', [16, 14], 'Five copies join each skill activation.', '#58ffdb', 'reverse'],
  ['Planet Splitter', [11, 12], 'Charge a cutting beam in eight volleys.', '#fff07e', 'orbital'],
  ['Reality Collapse', [8, 20], 'Skills fold space and crush the entire field.', '#ff80bd', 'pursuit'],
];
export const MUTATIONS = ['Standard', 'Chitin · +35 hull', 'Prismatic blood · +12% critical chance', 'Quicksilver · faster flight and reload'];
export const ALTERNATES = ['Ion cyclone', 'Fortress repair', 'Time prison', 'Solar storm'];
export const MISSIONS = ['Standard', 'Weekly expedition', 'Prestige trial', 'The Origin'];
export const ENDINGS = [
  ['Restore time', 'The broken worlds remember their oceans. All five systems return intact.'],
  ['Escape', 'A last transmission reaches home. Your station receives 250 shards.'],
  ['Ascend', 'You become the constellation above the survivors. All five worlds gain orbital guards.'],
  ['Big Bang', 'Space begins again. New asteroid belts and two dark sectors appear.'],
];
export const WEEKLY_RULES = [
  'Solar wind · +25% flight speed, faster enemies',
  'Glass stars · +45% weapon power, half shields',
  'Chrono storm · half flux drain, armored enemies',
  'Crossfire · +40% fire rate, fast enemy shots',
];
export const LEGENDS = ['Escape three horrors in one breach', 'Rescue a lost timeline', 'Recover a lost upgrade',
  'Protect a planet', 'Steal a fleet reactor', 'Find all five blueprints', 'Conquer a weekly expedition', 'Witness all four endings'];
export const weekForDay = day => Math.floor((day + 3) / 7);
export const fixedKit = w => w.mode === 'daily' || w.history.mission === 1;
export const missionLength = h => [20, 8, 4, 4][h.mission];
export const learned = (bits, i) => !!(bits & (1 << i));

export function configureFlight(h, mission, mode, day, runs) {
  Object.assign(h, { mission, received: 0, recovered: 0, pact: 0, tech: 0,
    week: weekForDay(day), sortie: Math.min(1e6, runs), activeVessel: h.vessel });
  const fixed = mode === 'daily' || mission === 1;
  if (fixed) h.activeVessel = 0;
  h.mutation = !fixed && runs % 5 === 0 ? (runs / 5) % 3 + 1 : 0;
  if (h.mutation) h.mutations |= 1 << (h.mutation - 1);
}

export function finishFlight(w, won) {
  const h = w.history;
  if (h.mission === 1) {
    h.weeklyBest = Math.min(MAX_SCORE, Math.max(h.bestWeek === h.week ? h.weeklyBest : 0, Math.floor(w.score)));
    h.bestWeek = h.week;
    if (won) {
      h.weeklyWins = Math.min(1e6, h.weeklyWins + 1);
      h.legends |= 64;
    }
  }
  if (won && h.mission === 3) h.future=1;
  if (won && h.mission === 2) {
    const bit = 1 << FRAMES.indexOf(w.frame);
    h.prestige |= bit;
    h.alternate |= bit;
  }
  if (!won && !fixedKit(w)) {
    h.oldest = h.older;
    h.older = h.last;
    h.last = { frame: w.frame, vessel: h.activeVessel, wave: w.wave, augments: [...w.augments] };
  }
}

export function chooseEnding(progress, index) {
  const h = progress.history;
  h.future=0;
  h.endings |= 1 << index;
  if (index === 0) h.systems.fill(0);
  if (index === 1) progress.shards = Math.min(1e7, progress.shards + 250);
  if (index === 2) h.systems.fill(3);
  if (index === 3) h.systems = [1, 2, 1, 2, 1];
  if (h.endings === 15) h.legends |= 128;
}

export function tuneStats(stats, h, mode) {
  if (mode === 'daily') return stats;
  if (h.mission === 1) {
    switch (h.week % 4) {
      case 0: stats.speed *= 1.25; break;
      case 1: stats.maxShield = Math.max(20, Math.round(stats.maxShield / 2)); stats.dmgMult *= 1.45; break;
      case 2: stats.chronoDrain *= 0.5; break;
      case 3: stats.fireRateMult *= 1.4; break;
    }
    return stats;
  }
  stats.maxHull += h.station[0] * 12;
  stats.fluxRegenMult += h.station[1] * 0.1;
  if (h.mutation === 1) stats.maxHull += 35;
  if (h.mutation === 2) stats.critChance += 0.12;
  if (h.mutation === 3) { stats.speed *= 1.15; stats.fireRateMult *= 1.12; }
  if ([2,7].includes(h.activeVessel)) { stats.speed *= 0.8; stats.maxHull += 60; }
  if (h.activeVessel === 3) { stats.speed *= 1.27; stats.maxHull = Math.max(50, stats.maxHull - 25); }
  if (h.mission === 2) { stats.maxShield = 20; stats.shieldRegen = 0; }
  return stats;
}

export function updatePowers(w) {
  const before = w.powers ?? 0;
  w.powers = 0;
  POWERS.forEach(([name, pair, , color, kind], i) => {
    if (!pair.every(id => w.augments.includes(id))) return;
    w.powers |= 1 << i;
    w.history.artifacts |= 1 << i;
    if (!learned(before, i)) {
      w.pendingEvents.push({ type: 'discovery', text: name + ' online', color }, { type: 'sfx', kind });
    }
  });
  if (w.history.artifacts === 31) w.history.legends |= 32;
}

export function powerHint(w, id) {
  const i = POWERS.findIndex(([, pair], i) => !learned(w.powers, i) && pair.includes(id));
  if (i < 0) return '';
  const [name, pair] = POWERS[i];
  const other = pair.find(k => k !== id);
  return w.augments.includes(other) ? '✦ FORMS ' + name : '✧ Pair with ' + AUGMENTS[other].name;
}

const aim = (a,b) => Math.atan2(b.y-a.y,b.x-a.x);
const distance = (a,b) => Math.hypot(b.y-a.y,b.x-a.x);
const point = (x, y, a, r) => ({ x: x + Math.cos(a)*r, y: y + Math.sin(a)*r });
const tau = Math.PI * 2;

export function fireVessel(w, fx, dmg) {
  const id = w.history.activeVessel;
  const p = w.player;
  const shot = (angle, factor, options) => fx.shot(p.x,p.y,p.aimAngle+angle, {
    color: VESSELS[id][2], dmg: Math.round(dmg*factor), ...options,
  });
  const burst = w.primaryBursts;
  if (id === 1) {
    for (const turn of [-0.22,0.22]) shot(turn, 1.05, { homing:true, speed:720, r:6 });
  } else if (id === 2) {
    for (const side of [-1,1]) for (let i=0;i<3;i++) shot(side*(i*0.17), 0.62, { speed:740, r:6, bounces:1 });
    p.fireCd *= 1.24;
  } else if (id === 3) shot(0,2.3,{speed:1230,r:5,pierce:5});
  else if (id === 4) {
    shot(0,1.65,{speed:870,r:8});
    if (!(burst%3)) for (let i=0;i<12;i++) shot(tau*i/12,0.88,{speed:640,r:6});
  } else if (id === 5) shot(0,1.25,{speed:860,pierce:1});
  else if (id === 6) {
    shot(0,1.8,{speed:950,pierce:1});
    if (w.chronoActive) for (const side of [-1,1]) shot(side*2.25,1,{homing:true});
  } else if (id === 7) {
    for (let i=-4;i<=4;i++) shot(i*0.1,1.6,{speed:980,life:0.47,r:7,pierce:1});
    p.fireCd *= 1.85;
  } else if (id === 8) {
    for (const side of [-1,1]) shot(side*Math.sin(burst*0.75)*0.19, 1,{homing:true});
    if (!(burst%4)) shot(0,2.5,{speed:1000,r:11,pierce:3});
  }
  if (id) fx.emit('sfx',{kind:['','pulse','orbital','rail','solar','rail','chakram','solar','pulse'][id], pitch:0.85+id/18});
  if ((w.powers & 1) && burst%4 === 0) {
    fx.shot(p.x,p.y,p.aimAngle,{color:'#c682ff',dmg:dmg*2, r:11, gravity:true, homing:true});
    fx.emit('sfx',{kind:'rift_open',pitch:1.4});
  }
  if (w.powers & 8) {
    w.charge = (w.charge + 1) % 8;
    if (!w.charge) {
      const a = p.aimAngle;
      w.cutter = { x:p.x, y:p.y, end:point(p.x,p.y,a,1700), life:0.28 };
      fx.emit('sfx',{kind:'orbital',pitch:1.35});
      for (const e of [...w.enemies]) {
        const x=e.x-p.x, y=e.y-p.y;
        if (x*Math.cos(a)+y*Math.sin(a)>0 && Math.abs(x*Math.sin(a)-y*Math.cos(a))<32+e.r)
          fx.damageEnemy(e,dmg*12,'#fff4a0');
      }
    }
  }
  return !!id;
}

export function enhancedSkill(w, fx) {
  const p=w.player;
  if (w.powers & 4) {
    w.army = 4.5;
    fx.emit('sfx',{kind:'reverse'});
  }
  if (w.powers & 16) {
    fx.impulse(p.x,p.y,1450,-2300);
    fx.addShockwave(p.x,p.y,1250,'#ff80bd',0.7,12);
    fx.emit('sfx',{kind:'pursuit'});
    w.enemyBullets.length=0;
    for (const e of [...w.enemies]) {
      if (!e.isBoss && !e.isPart) { e.x *= 0.55; e.y *= 0.55; }
      fx.damageEnemy(e,Math.round(125*w.stats.dmgMult),'#ff80bd');
    }
  }
  const index = FRAMES.indexOf(w.frame);
  if (fixedKit(w) || !learned(w.history.alternate,index)) return false;
  if (index===0) {
    for (let i=0;i<24;i++) fx.shot(p.x,p.y,tau*i/24,{dmg:44,homing:true,color:'#bcfffc'});
  } else if (index===1) {
    p.shield=p.maxShield;
    p.hull=Math.min(p.maxHull,p.hull+25);
    p.invuln=1.5;
  } else if (index===2) {
    for (const e of w.enemies) if (!e.isBoss) e.stun=3;
    w.enemyBullets.length=0;
    w.slowmo=2;
  } else {
    for (const e of [...w.enemies]) fx.damageEnemy(e,Math.round(145*w.stats.skillPower),'#ffab39');
  }
  fx.addShockwave(p.x,p.y,540,'#7affea',0.48,7);
  fx.addCallout(p.x,p.y-45,ALTERNATES[index].toUpperCase(),'#7affea');
  fx.emit('sfx',{kind:'orbital',pitch:1.5});
  return true;
}

export function frontierKill(w, e) {
  if (w.history.activeVessel===1 && e.type!=='mini_shard') w.player.hull=Math.min(w.player.maxHull,w.player.hull+2);
  // Propagate one generation per tick, without recursive damage calls.
  if ((w.powers & 2) && w.novas.length<24) w.novas.push({x:e.x,y:e.y});
}

export function setupFrontier(w) {
  const h=w.history;
  Object.assign(w, { novas:[], army:0, wing:[], ghosts:[], cutter:null, charge:0, volley:0, silence:false,
    rocks:[], cache:null, turret:null, war:null, encounter:null, ghostAction:0, ghostTime:0, system:0 });
  if (fixedKit(w)) return;
  w.system = h.systems[w.sector-1];
  if (w.system===1) {
    for (let i=0;i<13;i++) w.rocks.push(point(0,0,i*2.4+w.wave,280+(i%5)*108));
  }
  if (w.system===2) w.cache = point(0,0,0.83*w.wave,245);
  if (w.system===3 || h.station[2]) w.turret = {x:-196,y:106,cooldown:0.5};
  if (w.wave===1 && !h.mission && h.last && !h.recovered) {
    w.ghosts=[h.last,h.older,h.oldest].filter(Boolean).map((build,i)=>({
      ...build,...point(0,0,-Math.PI/2+i*2.1,305),hp:125+build.augments.length*8, fire:0.9+i*0.25,
    }));
  }
}

export function chooseGhost(w, choice, fx) {
  if (!w.ghosts.length || w.ghostTime<1 || w.ghostAction) return false;
  w.ghostAction=choice;
  if (choice===1) {
    w.wing.push({...w.ghosts[0],life:12});
    w.history.legends|=2;
    fx.addCallout(w.player.x,w.player.y-44,'WINGMAN LINKED','#7affea');
    w.ghosts.shift();
  }
  w.history.recovered=1;
  return true;
}

function ghostVolley(w, g, angle, fx, friendly) {
  const aug=g.augments;
  const frame=FRAMES.indexOf(g.frame);
  const count=(frame===0?2:1)+(aug.includes(1)?2:0)+(g.vessel===2?2:0);
  const seeking=aug.includes(7)||g.vessel===1;
  for (let i=0;i<count;i++) {
    const a=angle+(i-(count-1)/2)*0.13;
    const color=friendly?'#7affea':'#ff779f';
    if (friendly) fx.shot(g.x,g.y,a,{color, dmg:Math.round((frame===0?13:22)*(1+aug.length*0.06)),
      bounces:frame===1||aug.includes(4)?2:0, pierce:aug.includes(11)?2:0,homing:seeking});
    else fx.spawnEnemyBullet(g.x,g.y,a,aug.includes(9)?305:230,color,frame===3?8:5,9);
  }
}

function stepGhosts(w,dt,fx) {
  w.ghostTime+=dt;
  if (!w.ghostAction && w.ghostTime>=6) chooseGhost(w,2,fx);
  for (const [i,g] of w.ghosts.entries()) {
    if (g.hp<=0) continue;
    const target=w.ghosts.find(o=>o!==g && o.hp>0);
    g.angle=aim(g,target||w.player);
    g.fire-=dt;
    if (g.fire<=0) {
      g.fire=g.augments.includes(9)?0.78:1.15;
      if (target) {
        target.hp=Math.max(1,target.hp-32);
        g.ray={x:target.x,y:target.y,life:0.14};
      } else if (w.ghostAction) ghostVolley(w,g,g.angle,fx,false);
    }
    if (g.ray) g.ray.life-=dt;
    if (w.ghostAction===2 && i===0) {
      // Selecting "Break" diverts a beam to the echo without stealing auto-aim.
      g.hp-=dt*200;
      if (g.hp<=0) {
        const upgrade=g.augments.findLast(id=>!w.augments.includes(id)) ?? g.augments.at(-1);
        if (upgrade!==undefined && fx.upgrade(upgrade)) {
          fx.emit('discovery',{text:'Recovered '+AUGMENTS[upgrade].name});
          w.history.legends|=4;
        } else w.shardsEarned+=15;
        fx.addShockwave(g.x,g.y,145,'#ff8794',0.5,6);
      }
    }
  }
  if (w.ghostAction && (!w.ghosts.length || w.ghosts[0].hp<=0 || w.ghostTime>10)) w.ghosts=[];
}

export function stepFrontier(w, dt, fx) {
  const p=w.player, h=w.history;
  if (w.cutter) w.cutter.life-=dt;
  if (w.ghosts.length) stepGhosts(w,dt,fx);
  if (w.novas.length) {
    fx.emit('sfx',{kind:'starburst',pitch:1.55});
    for (const blast of w.novas.splice(0,6)) {
      fx.addShockwave(blast.x,blast.y,208,'#ff8d57',0.48,5);
      for (const e of [...w.enemies]) if (distance(e,blast)<208) fx.damageEnemy(e,Math.round(95*w.stats.dmgMult),'#ff8d57');
    }
  }
  for (const rock of w.rocks) {
    for (const b of w.enemyBullets) if (distance(rock,b)<24) b.life=0;
    for (const e of w.enemies) {
      if (e.isBoss || e.isPart || e.lastRock===rock || distance(rock,e)>=26) continue;
      e.lastRock=rock;
      e.stun=Math.max(e.stun,0.38);
    }
  }
  if (w.cache && distance(w.cache,p)<60) {
    w.cache=null;
    w.shardsEarned+=22;
    p.skillCd=0;
    fx.emit('discovery',{text:'Wreck recovered · 22 shards + skill recharge'});
    fx.emit('sfx',{kind:'rift_open'});
  }
  if (w.turret && (w.turret.cooldown-=dt)<=0 && w.target) {
    w.turret.cooldown=1.2-0.16*h.station[2];
    fx.shot(w.turret.x,w.turret.y,aim(w.turret,w.target),{homing:true,dmg:w.system===3?76:38,color:'#8effc9',r:7});
  }
  w.army=Math.max(0,w.army-dt);
  w.volley-=dt;
  const launch=w.volley<=0 && w.target;
  if (launch) w.volley=0.44;
  const count=(w.army>0?5:0)+(h.activeVessel===5?2:0);
  w.wing=w.wing.filter(g=>!g.drone && (g.life-=dt)>0);
  for (let i=0;i<count;i++) w.wing.push({drone:true,frame:w.frame,augments:[],vessel:0});
  w.wing.forEach((g,i)=>{
    Object.assign(g,point(p.x,p.y,w.time*1.8+i*tau/w.wing.length,78));
    g.angle=w.target?aim(g,w.target):p.aimAngle;
    if (launch) ghostVolley(w,g,g.angle,fx,true);
  });
}

export function clearFrontier(w) {
  const h=w.history;
  if (w.wave%4===0 && w.mode==='campaign' && !h.mission && !h.received && h.signals<3) {
    h.received=1;
    h.signals++;
    w.pendingEvents.push({ type:'discovery', text:'Origin signal '+h.signals+'/3 · Station → Signal' });
  }
  w.silence=false;
  w.war=null;
  h.pact=0;
}
