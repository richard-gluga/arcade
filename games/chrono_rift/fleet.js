// Fighters duel in pairs. The number of survivors determines how much hull
// damage the next orbital strike inflicts. No all-pairs collision pass.
const colors = ['#ffc36b', '#cd92ff'];
const tau = 2*Math.PI;
const dist = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);

export function createWar(w) {
  const fighters = [];
  for (let i=0;i<112;i++) {
    for (const side of [-1,1]) {
      const seed = (i*73+19*w.wave+side*5)%113;
      const lane = Math.sin(i*7.31+w.wave)*180;
      const spread = Math.cos(i*11.2+side)*110;
      fighters.push({side,x:side*(365+spread),y:lane+seed*5-280,angle:seed*0.37,
        speed:125+((i*29)%100), hp:3+seed%4,fire:0.5+seed*0.027, color:colors[+(side>0)]});
    }
  }
  w.war={ fighters, t:0, strength:[112,112], fire:4, moon:{x:0,y:-285}, beam:null, meltdown:false,
    exit:{x:0,y:405}, ally:null, departed:false };
  if (w.history.pact) align(w,w.history.pact);
  if (w.history.pact===4) w.war.t=7;
}

function align(w,choice) {
  if (choice>2) return;
  const side=choice===1?-1:1;
  const ship=w.enemies.find(e=>e.type==='colossus' && e.side===side && e.hp>0);
  if (!ship) return;
  // The allied hull leaves the hostile collision/target list entirely.
  w.war.ally=ship;
  w.enemies.splice(w.enemies.indexOf(ship),1);
  ship.lance=null;
  w.target=null;
}

export function chooseWar(w,choice,fx) {
  const war=w.war;
  if (!war || war.meltdown || w.history.pact || choice<1 || choice>4) return false;
  if (choice<3 && !w.enemies.some(e=>e.type==='colossus' && e.side===(choice===1?-1:1) && e.hp>0)) return false;
  align(w,choice);
  w.history.pact=choice;
  if (choice===4) {
    w.history.tech=1;
    w.history.legends|=16;
    war.t=Math.max(war.t,7);
    fx.emit('discovery',{text:'Stolen reactor · overdrive for the rest of this run'});
  }
  fx.emit('sfx',{kind:'route'});
  return true;
}

export function stepWar(w,dt,fx) {
  const a=w.war;
  a.t+=dt;
  a.fire-=dt;
  const p=w.player;
  a.moon.x=340*Math.sin(a.t*0.5);
  a.moon.y=-285*Math.cos(a.t*0.5);
  if (a.beam) a.beam.life-=dt;
  for (let i=0;i<a.fighters.length;i++) {
    const f=a.fighters[i];
    if (f.hp<=0) continue;
    const rival=a.fighters[i^1];
    if (f.ray) f.ray.life-=dt;
    const target=rival.hp>0?rival:a.moon;
    f.angle=Math.atan2(target.y-f.y,target.x-f.x)+f.side*(dist(target,f)<155?1.85:0.35);
    f.x+=Math.cos(f.angle)*dt*f.speed;
    f.y+=Math.sin(f.angle)*dt*f.speed;
    if ((f.fire-=dt)<=0 && rival.hp>0 && dist(f,rival)<295) {
      f.fire=0.9+(i%7)*0.17;
      f.ray={x:rival.x,y:rival.y,life:0.10};
      if (--rival.hp<=0) a.strength[+(rival.side>0)]--;
    }
  }
  if (a.fire<=0) {
    const side=a.ally?.side || (a.strength[0] >= a.strength[1]?-1:1);
    const e=w.enemies.find(e=>e.type==='colossus' && e.side!==side && e.hp>0) || w.enemies.find(e=>e.hp>0);
    if (e) {
      a.beam={x:e.x,y:e.y,life:0.37,color:colors[+(side>0)]};
      fx.damageEnemy(e,Math.ceil(e.maxHp*(0.04+a.strength[+(side>0)]/1200)),a.beam.color);
      fx.emit('sfx',{kind:'orbital'});
    }
    a.fire=3;
  }
  if (a.ally && (a.ally.fireCd-=dt)<=0 && w.target) {
    const s=a.ally;
    s.fireCd=0.6;
    s.facing=Math.atan2(w.target.y-s.y,w.target.x-s.x);
    fx.shot(s.x,s.y,s.facing,{homing:true,dmg:80,color:s.color,r:9});
  }
  if (a.t>=9 && !a.meltdown) {
    a.meltdown=true;
    fx.emit('sfx',{kind:'telegraph'});
    fx.emit('discovery',{text:'Moon destabilizing · reach the green exit'});
  }
  if (a.meltdown && !a.departed) {
    const escaped=dist(a.exit,p)<65;
    if (escaped || a.t>=15) {
      a.departed=true;
      fx.addShockwave(a.moon.x,a.moon.y,1450,'#ffab56',1,16);
      if (escaped) {
        w.enemies.length=0;
        w.spawnQueue.length=0;
        w.enemyBullets.length=0;
        fx.emit('sfx',{kind:'blink'});
      } else {
        fx.hurtPlayer(24,a.moon.x,a.moon.y);
        for (const e of [...w.enemies]) fx.damageEnemy(e,Math.ceil(e.maxHp*0.45),'#ffab56');
        fx.emit('sfx',{kind:'starburst'});
      }
    }
  }
}
