/* Autonomous companions. All combat and charge timers use simulation time. */
(() => {
  'use strict';
  const types=globalThis.StrikeProgression.droneTypes;
  const distance=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2;
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  function specs(id,rank){
    const i=clamp(rank,1,3)-1;
    if(id==='wasp')return{cycle:[1,1.15,1.2][i],count:i+2,damage:[5,5.5,6][i]};
    if(id==='prism')return{cycle:[1.6,1.5,1.4][i],count:i+2,damage:[14,19,25][i]};
    if(id==='comet')return{cycle:[2,2.2,2][i],count:i?2:1,damage:[21,15,20][i]};
    return{cycle:[8,7,6][i],count:i+2,range:[110,125,140][i]};
  }
  function create(profile,ship,player){
    const id=profile.droneLoadouts[ship],type=types.find(d=>d.id===id),rank=profile.drones[id];
    if(!type||!rank)return null;
    return{id,rank,color:type.color,x:clamp(player.x+66,22,578),y:player.y-20,
      timer:id==='halo'?specs(id,rank).cycle:.6,burst:0,burstTimer:0,flash:0,links:[],activations:0};
  }
  function tick(g,dt,{shoot,sound}){
    const d=g.companion;if(!d)return;
    const p=g.player,s=specs(d.id,d.rank);
    const tx=clamp(p.x+66,22,578),ty=clamp(p.y-20,40,840);
    const follow=1-Math.exp(-dt*12);
    d.x+=(tx-d.x)*follow;d.y+=(ty-d.y)*follow;
    d.flash=Math.max(0,d.flash-dt);d.links=d.links.filter(l=>(l.life-=dt)>0);
    if(g.victoryAt||p.hp<=0)return;
    d.timer=Math.max(0,d.timer-dt);
    const shot=(angle,damage,kind='shot',width=3,extra={})=>{
      const speed=kind==='missile'?450:kind==='laser'?950:760;
      shoot(d.x,d.y-12,Math.cos(angle)*speed,Math.sin(angle)*speed,damage,kind,width,false,
        {source:'companion',color:d.color,...extra});d.flash=.18;
    };
    if(d.id==='halo'){
      if(d.timer>0)return;
      const targets=g.bullets.filter(b=>b.life>0&&distance(b,p)<s.range**2&&
        (b.x-p.x)*b.vx+(b.y-p.y)*b.vy<=0).sort((a,b)=>distance(a,p)-distance(b,p)).slice(0,s.count);
      if(!targets.length)return;
      const intercepted=new Set(targets);g.bullets=g.bullets.filter(b=>!intercepted.has(b));
      d.links=targets.map(b=>({x:b.x,y:b.y,life:.22}));d.timer=s.cycle;d.flash=.35;d.activations++;
      g.rings.push({x:d.x,y:d.y,r:5,max:45,life:.3,maxLife:.3,color:d.color});sound('drone-shield');return;
    }
    const target=g.enemies.filter(e=>!e.dead&&!e.shielded&&e.y>=100&&e.y<d.y-10&&e.x>=0&&e.x<=600)
      .sort((a,b)=>distance(a,d)-distance(b,d))[0];
    if(d.id==='wasp'){
      if(d.timer<=0&&!d.burst&&target){d.timer=s.cycle;d.burst=s.count;d.burstTimer=0;d.activations++;sound('drone-burst');}
      if(d.burst){
        d.burstTimer-=dt;
        while(d.burst&&d.burstTimer<=0){
          shot(target?Math.atan2(target.y-d.y,target.x-d.x):-Math.PI/2,s.damage);
          d.burst--;d.burstTimer+=.09;
        }
      }
    }else if(d.timer<=0&&target){
      d.timer=s.cycle;d.activations++;
      if(d.id==='prism'){shot(-Math.PI/2,s.damage,'laser',4,{maxHits:s.count});sound('drone-lance');}
      else{
        for(let i=0;i<s.count;i++)shot(-Math.PI/2+(i-(s.count-1)/2)*.38,s.damage,'missile',4,{splash:d.rank===3?36:0});
        sound('drone-seeker');
      }
    }
  }
  function impact(g,shot,enemy,kill,hitEnemy){
    if(!shot.splash)return;
    g.rings.push({x:enemy.x,y:enemy.y,r:4,max:shot.splash,life:.2,maxLife:.2,color:shot.color});
    for(const e of g.enemies)if(e!==enemy&&!e.dead&&e.y>=100&&e.y<880&&e.x>=0&&e.x<=600&&distance(e,enemy)<(shot.splash+e.r*.3)**2){
      if(hitEnemy)hitEnemy(e,shot.damage*.3);else{e.hp-=shot.damage*.3;e.hit=.06;if(e.hp<=0)kill(e);}
    }
  }
  // Original silhouettes shared by the workshop previews and the sprite atlas.
  function texture(id){
    const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
    const c=canvas.getContext('2d'),color=types.find(d=>d.id===id).color;
    c.translate(64,64);c.lineJoin='round';c.lineCap='round';
    const metal=c.createLinearGradient(-38,-48,34,40);metal.addColorStop(0,'#d2e2ea');metal.addColorStop(.35,'#536c83');metal.addColorStop(.55,'#27354f');metal.addColorStop(1,'#708c9c');
    const hull=points=>{c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=metal;c.fill();c.strokeStyle='#111f33';c.lineWidth=4;c.stroke();c.strokeStyle='#bddee780';c.lineWidth=1;c.stroke();};
    const line=(points,width=3)=>{c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width;c.stroke();};
    if(id==='wasp'){
      hull([[-6,-27],[-48,-8],[-39,27],[-17,12],[0,37],[17,12],[39,27],[48,-8],[6,-27]]);
      for(const side of[-1,1]){hull([[side*25,-30],[side*34,-30],[side*35,16],[side*23,16]]);line([[side*28,-28],[side*28,-12]],4);line([[side*20,3],[side*34,9],[side*38,21]],2);}
      hull([[0,-39],[-13,-6],[-10,22],[10,22],[13,-6]]);
    }else if(id==='prism'){
      hull([[0,-51],[-13,-10],[-39,16],[-24,34],[0,19],[24,34],[39,16],[13,-10]]);
      for(const side of[-1,1]){hull([[side*18,-22],[side*30,-9],[side*24,24],[side*14,7]]);line([[side*23,-12],[side*18,15]],3);}
      line([[0,-42],[0,-18]],4);line([[-11,22],[0,32],[11,22]],2);
    }else if(id==='comet'){
      hull([[-12,-29],[-44,-21],[-46,26],[-20,34],[0,23],[20,34],[46,26],[44,-21],[12,-29]]);
      for(const side of[-1,1])for(const y of[-17,-3,11]){hull([[side*24,y-5],[side*36,y-5],[side*36,y+5],[side*24,y+5]]);line([[side*27,y-2],[side*33,y-2]],3);}
      hull([[0,-40],[-15,-19],[-11,23],[11,23],[15,-19]]);
    }else{
      c.beginPath();c.arc(0,0,36,0,Math.PI*2);c.strokeStyle='#0d1d31';c.lineWidth=19;c.stroke();c.strokeStyle=metal;c.lineWidth=12;c.stroke();
      for(let i=0;i<4;i++){c.save();c.rotate(i*Math.PI/2);hull([[-8,-49],[8,-49],[12,-28],[0,-18],[-12,-28]]);line([[-4,-40],[4,-40]],3);c.restore();}
      hull([[0,-18],[-17,0],[0,18],[17,0]]);
      c.strokeStyle=color;c.lineWidth=2;c.beginPath();c.arc(0,0,34,.2,2.9);c.stroke();c.beginPath();c.arc(0,0,34,3.35,6.05);c.stroke();
    }
    c.shadowColor=color;c.shadowBlur=12;c.fillStyle=color;c.beginPath();c.ellipse(0,-5,id==='halo'?7:5,id==='prism'?13:9,0,0,Math.PI*2);c.fill();c.shadowBlur=0;
    c.fillStyle='#f0ffff';c.fillRect(-1,-11,2,7);
    return canvas;
  }
  function draw(r,g){
    const d=g.companion;if(!d||g.player.hp<=0)return;
    const b=r.backend,s=specs(d.id,d.rank),ready=1-d.timer/s.cycle;
    b.blend(true);r.engine(d.x,d.y+12,6,24,d.color,g.time);
    r.sprite('glow',d.x,d.y,42,42,0,d.color,.22+d.flash);
    b.blend(false);r.sprite('drone-'+d.id,d.x,d.y,43,43,g.player.bank*.45);
    // A compact local charge indicator avoids adding another screen HUD.
    r.sprite('white',d.x,d.y+25,30,2,0,'#12283b',.95);
    r.sprite('white',d.x-15+15*ready,d.y+25,30*ready,2,0,d.color,.9);
    b.blend(true);
    for(let i=0;i<d.rank;i++)r.sprite('glow',d.x+(i-(d.rank-1)/2)*7,d.y+19,5,5,0,d.color,.7);
    if(d.flash>0&&d.id!=='halo')r.sprite('spark',d.x,d.y-14,19,29,0,d.color,d.flash/.18);
    for(const l of d.links){r.line(d.x,d.y,l.x,l.y,3,d.color,l.life/.22);r.sprite('spark',l.x,l.y,20,20,0,d.color,l.life/.22);}
  }
  globalThis.StrikeDrones={specs,create,tick,impact,texture,draw};
})();
