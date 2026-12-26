const tau = Math.PI*2;
const dist = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
export const HORRORS = {
  devourer: ['The Devourer', 'Fly right. The left edge is being eaten', '#ff516b', 12],
  watcher: ['The Watcher', 'Hold C or Chrono to stare it down', '#92ff8b', 12],
  silence: ['The Silence', 'Keep clear of its silent field', '#acb9fc', 12],
  serpent: ['Infinite Serpent', 'Slip between the coils', '#ff8c3f', 13],
  sun: ['False Sun', 'Flee before its eye opens', '#ffda75', 12],
  triad: ['Three impossible things', 'Survive the wall, eye and serpent. Take the breach', '#ff6485', 14],
};

export function beginHorror(w,a) {
  a.horrors=(a.kind==='triad'?['devourer','watcher','serpent']:[a.kind]).map(kind=>{
    const h={kind,x:a.x,y:a.y,color:HORRORS[kind][2],cool:0,t:0};
    if (kind==='devourer') {h.x=-880;h.y=0;}
    if (kind==='serpent') h.body=[];
    if (kind==='sun') h.radius=110;
    return h;
  });
  for (const h of a.horrors) w.history.sightings|=1<<(9+Object.keys(HORRORS).indexOf(h.kind));
}

export function watchAngle(w) {
  const eye=w.cosmos?.horrors?.find(h=>h.kind==='watcher');
  if (eye) return Math.atan2(eye.y-w.player.y,eye.x-w.player.x);
}

export function stepHorror(w,a,dt,fx) {
  const p=w.player;
  w.silence=false;
  for (const h of a.horrors) {
    h.cool-=dt;
    h.t+=dt;
    const aim=Math.atan2(p.y-h.y,p.x-h.x);
    const move=speed=>{h.x+=Math.cos(aim)*speed*dt;h.y+=Math.sin(aim)*speed*dt;};
    let hit=false;
    if (h.kind==='devourer') {
      h.x=-880+1200*a.t/a.duration;
      hit=p.x<h.x+12;
      for (const b of w.enemyBullets) if (b.x<h.x) b.life=0;
      for (const e of w.enemies) if (e.x<h.x-40 && e.hp>0) fx.damageEnemy(e,e.hp,h.color);
    } else if (h.kind==='watcher') {
      h.frozen=Math.cos(p.aimAngle-aim)<-0.71;
      if (!h.frozen && a.t>1) move(a.kind==='triad'?125:213);
      hit=!h.frozen && dist(h,p)<73;
    } else if (h.kind==='silence') {
      move(135);
      w.silence=dist(h,p)<235;
      hit=dist(h,p)<67;
    } else if (h.kind==='serpent') {
      for (let i=0;i<52;i++) {
        const x=-1080+h.t*240-i*51;
        const y=Math.sin(x*0.006+h.t*1.5)*235+Math.sin(h.t)*110;
        h.body[i]={x,y};
        if (dist(h.body[i],p)<46) hit=true;
      }
      Object.assign(h,h.body[0]);
    } else if (h.kind==='sun') {
      h.open=a.t>3.6;
      if (h.open) {
        h.radius=120+175*(0.5+0.5*Math.sin((a.t-3.6)*2.4-1.57));
        move(96);
        hit=dist(h,p)<h.radius;
      }
    }
    if (hit && h.cool<=0) {
      fx.hurtPlayer(a.kind==='triad'?13:20,h.x,h.y);
      h.cool=1.1;
    }
  }
  if (a.t>5.5 && !a.ports.length) {
    const right=a.kind==='triad' || a.kind==='devourer';
    a.ports.push(right?{x:545,y:0}:{x:p.x>0?-250:250,y:p.y>0?-165:165});
    a.hint='Take the green breach or survive the countdown';
    fx.emit('sfx',{kind:'rift_open'});
  }
}

// At the Origin the star records a position, then fires a delayed spiral there.
export function stepOrigin(w,b,dt,fx) {
  const m=b.mech;
  m.timer+=dt;
  m.status=m.mark?'Leave your recorded position':'The star remembers where you flew';
  if (!m.mark && m.timer>1.5) {
    m.mark={x:w.player.x,y:w.player.y};
    fx.emit('sfx',{kind:'telegraph'});
  }
  if (m.timer>2.95 && m.mark) {
    const {x,y}=m.mark;
    fx.addShockwave(x,y,125,'#ff90f7',0.42,6);
    if (dist(w.player,m.mark)<110) fx.hurtPlayer(20,x,y);
    for (let i=0;i<8+b.phase*2;i++) fx.spawnEnemyBullet(x,y,b.angle+tau*i/(8+b.phase*2),175,'#f595ff',6,12);
    m.mark=null;
    m.timer=0;
  }
}
