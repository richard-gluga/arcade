/* Forecasts, hazards and their shared Canvas/WebGL presentation.
   Simulation owns all randomness, movement and damage; drawing is read-only. */
(() => {
  'use strict';
  const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),wrap=(v,n)=>(v%n+n)%n;
  const fronts={
    clear:{name:'Clear skies',short:'CLEAR',hint:'Clear air. Weather fronts approach after the opening waves.',color:'#9acbd7'},
    snow:{name:'Snow squall',short:'❄ SNOW',hint:'Crosswinds push your fighter. Steering is slightly slower in the snow.',color:'#b5eaff'},
    lightning:{name:'Electrical storm',short:'ϟ LIGHTNING',hint:'Leave the marked circles before lightning strikes. The target locks when the warning appears.',color:'#c5b5ff'},
    cyclone:{name:'Cyclone corridor',short:'◎ CYCLONES',hint:'Small cyclones pull you inward. Keep clear of the bright, damaging core.',color:'#82eddf'},
    meteor:{name:'Meteor shower',short:'☄ METEORS',hint:'Incoming meteors hit marked circles. Their blasts can also damage enemies.',color:'#ffbc70'}
  };
  function frontAt(time){
    if(time<12)return{id:'clear',start:0,end:12};
    if(time<30)return{id:'snow',start:12,end:30};
    if(time<54)return{id:'lightning',start:30,end:54};
    if(time<74)return{id:'cyclone',start:54,end:74};
    if(time<94)return{id:'meteor',start:74,end:94};
    const cycle=Math.floor((time-94)/22);return{id:['lightning','snow','cyclone','meteor'][cycle%4],start:94+cycle*22,end:116+cycle*22};
  }
  function create(seed){
    let value=(seed^0x71a9b3c5)>>>0;
    const random=()=>{value=(Math.imul(value,1664525)+1013904223)>>>0;return value/4294967296;};
    return{enabled:true,front:'clear',frontStart:0,nextAt:14,hazards:[],random,wind:0,snow:0,serial:0,spawned:0,impacts:0,hits:0};
  }
  function snowStrength(g){
    if(!g.weather?.enabled||g.victoryAt||g.player.hp<=0)return 0;
    const front=frontAt(g.time);return front.id==='snow'?clamp((g.time-front.start)/2,0,1)*clamp((front.end-g.time)/2,0,1):0;
  }
  function steering(g){return 1-snowStrength(g)*.12;}
  function settings(g){
    const mode=g.difficulty,depth=clamp((g.depth||1)-1,0,7);
    return{warning:mode==='easy'?.6:mode==='hard'?-.15:0,
      interval:(mode==='easy'?1.3:mode==='hard'?.85:1)*(1-depth*.025)*(g.boss?1.5:1),
      limit:g.boss||mode==='easy'?1:mode==='hard'?3:2,wind:mode==='easy'?17:mode==='hard'?29:23};
  }
  function spawn(g,kind,x,y){
    const w=g.weather;if(!w?.enabled||!['lightning','cyclone','meteor'].includes(kind)||w.hazards.length>=settings(g).limit)return null;
    const s=settings(g),warning=(kind==='lightning'?1.9:kind==='meteor'?2.3:2.4)+s.warning;
    const h={id:++w.serial,kind,x:clamp(x,85,515),y:clamp(y,180,770),age:0,warning,
      radius:kind==='lightning'?43:kind==='meteor'?60:82,life:warning+(kind==='cyclone'?7:.85),
      seed:w.random()*TAU,direction:w.random()<.5?-1:1,hitPlayer:false,hitEnemies:new Set()};
    w.hazards.push(h);w.spawned++;return h;
  }
  function schedule(g,sound){
    const w=g.weather,s=settings(g),kind=w.front;
    if(g.time<w.nextAt||!['lightning','cyclone','meteor'].includes(kind)||w.hazards.length>=s.limit)return;
    const rng=w.random;
    let x,y;
    for(let attempt=0;attempt<8;attempt++){
      if(kind==='cyclone'){x=rng()<.5?125:475;y=330+rng()*290;}
      else if(attempt===0&&rng()<.6){x=clamp(g.player.x,85,515);y=clamp(g.player.y,220,750);}
      else{x=90+rng()*420;y=240+rng()*480;}
      if(w.hazards.every(h=>Math.hypot(h.x-x,h.y-y)>h.radius+115))break;
      x=null;
    }
    w.nextAt=g.time+(kind==='cyclone'?10:kind==='lightning'?6.8:6)*s.interval+rng()*1.3;
    if(x!==null){spawn(g,kind,x,y);sound('weather-warn');}
  }
  function clear(g,grace=4){
    if(!g.weather)return;
    g.weather.hazards=[];g.weather.nextAt=Math.max(g.weather.nextAt,g.time+grace);
  }
  function update(g,dt,{damage,kill,sound,hitEnemy}){
    const w=g.weather;if(!w?.enabled||dt<=0)return;
    if(g.victoryAt||g.player.hp<=0){clear(g);w.wind=w.snow=0;return;}
    const p=g.player,front=frontAt(g.time);
    if(w.front!==front.id||w.frontStart!==front.start){
      w.front=front.id;w.frontStart=front.start;w.nextAt=Math.max(w.nextAt,g.time+2.5);
      if(front.id!=='clear')sound('weather-front',front.id);
    }
    w.snow=snowStrength(g);w.wind=w.snow?Math.sin(g.time*.55+(g.seed%17))*settings(g).wind*w.snow:0;
    p.x+=w.wind*dt;
    for(const h of w.hazards){
      const previous=h.age;h.age+=dt;
      if(h.age<h.warning||(h.age>h.life&&(h.kind==='cyclone'||previous>=h.warning)))continue;
      const active=h.age-h.warning;
      if(h.kind==='cyclone'){
        const moving=Math.max(0,h.age-Math.max(previous,h.warning));
        h.x=clamp(h.x+Math.sin(active*.7+h.seed)*18*moving,85,515);
        h.y=clamp(h.y+h.direction*12*moving,180,765);
        const dx=h.x-p.x,dy=h.y-p.y,d=Math.hypot(dx,dy),reach=155;
        if(d<reach&&d>1){const force=(1-d/reach)*65;const step=moving*force;p.x+=(dx/d-dy/d*.22*h.direction)*step;p.y+=(dy/d+dx/d*.22*h.direction)*step;}
        if(d<24+p.r)damage('cyclone');
      }else if(previous<h.warning){
        w.impacts++;sound(h.kind==='meteor'?'meteor-impact':'thunder');
        g.rings.push({x:h.x,y:h.y,r:5,max:h.radius,life:.6,maxLife:.6,color:fronts[h.kind].color});
        // Each strike hits once. Lingering smoke and afterglow are harmless.
        if(Math.hypot(h.x-p.x,h.y-p.y)<h.radius+p.r){h.hitPlayer=true;w.hits++;damage(h.kind);}
        if(p.hp<=0)return;
        for(const e of g.enemies)if(!e.dead&&Math.hypot(e.x-h.x,e.y-h.y)<h.radius+e.r*.6){
          const amount=e.type==='boss'?65:h.kind==='meteor'?145:90;if(hitEnemy)hitEnemy(e,amount);else{e.hp-=amount;e.hit=.12;if(e.hp<=0)kill(e);}h.hitEnemies.add(e.id);
        }
        g.bullets=g.bullets.filter(b=>Math.hypot(b.x-h.x,b.y-h.y)>h.radius);
        if(h.kind==='meteor'&&g.fx.length<95)g.fx.push({kind:'explosion',x:h.x,y:h.y,age:0,duration:.8,size:90,rotation:h.seed,color:'#ffbc70'});
      }
      if(g.victoryAt){clear(g);w.wind=w.snow=0;return;}
    }
    p.x=clamp(p.x,24,576);p.y=clamp(p.y,105,818);
    w.hazards=w.hazards.filter(h=>h.age<h.life);
    // New warnings start at zero after this frame's physics, even on slow frames.
    schedule(g,sound);
  }
  const texture=(size,paint)=>{const c=document.createElement('canvas');c.width=c.height=size;paint(c.getContext('2d'),size);return c;};
  function textures(){return{
    snowflake:texture(48,c=>{c.translate(24,24);c.strokeStyle='#fff';c.lineWidth=2;c.lineCap='round';for(let i=0;i<6;i++){c.rotate(TAU/6);c.beginPath();c.moveTo(0,0);c.lineTo(0,-19);c.moveTo(-5,-10);c.lineTo(0,-14);c.lineTo(5,-10);c.stroke();}}),
    cyclone:texture(192,(c,size)=>{
      c.translate(size/2,size/2);c.lineCap='round';
      for(let arm=0;arm<5;arm++)for(let layer=0;layer<3;layer++){
        c.beginPath();for(let i=0;i<90;i++){const u=i/89,a=arm*TAU/5+u*4.6,r=14+u*75;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}
        c.strokeStyle=layer===0?'#d6f7ff28':layer===1?'#d6f7ff55':'#f0ffffb0';c.lineWidth=[17,8,2][layer];c.stroke();
      }
      c.globalCompositeOperation='destination-in';const mask=c.createRadialGradient(0,0,8,0,0,96);mask.addColorStop(0,'#fff0');mask.addColorStop(.15,'#fff');mask.addColorStop(.65,'#fff');mask.addColorStop(1,'#fff0');c.fillStyle=mask;c.fillRect(-96,-96,192,192);
    }),
    meteor:texture(64,c=>{
      c.translate(32,32);const rock=c.createLinearGradient(-20,-20,25,25);rock.addColorStop(0,'#fad398');rock.addColorStop(.35,'#a8664c');rock.addColorStop(.65,'#492d38');rock.addColorStop(1,'#211e30');
      c.fillStyle=rock;c.strokeStyle='#ffac72';c.lineWidth=2;c.beginPath();for(let i=0;i<9;i++){const a=i*TAU/9,r=21+Math.sin(i*12.3)*5;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}c.closePath();c.fill();c.stroke();
      c.strokeStyle='#ffdcac';c.lineWidth=2;c.beginPath();c.moveTo(-14,-13);c.lineTo(0,-7);c.lineTo(-5,7);c.lineTo(11,15);c.moveTo(0,-7);c.lineTo(17,-10);c.stroke();
    })};}
  function marker(r,h){
    const color=fronts[h.kind].color,remaining=clamp(1-h.age/h.warning,0,1),size=h.radius*2;
    r.backend.blend(false);r.sprite('glow',h.x,h.y,size*1.35,size*1.35,0,'#071523',.8);
    r.backend.blend(true);r.sprite('ring',h.x,h.y,size/ .9,size/ .9,0,color,.85);
    r.sprite('ring',h.x,h.y,(size+48*remaining)/.9,(size+48*remaining)/.9,0,'#ffffff',.4);
    // Twelve segments count down without rapid blinking or color-only cues.
    for(let i=0;i<Math.ceil(remaining*12);i++){const a=i*TAU/12-Math.PI/2,rad=h.radius+7;r.line(h.x+Math.cos(a)*rad,h.y+Math.sin(a)*rad,h.x+Math.cos(a)*(rad+5),h.y+Math.sin(a)*(rad+5),2,'#ffffff',.75);}
    if(h.kind==='meteor'){r.line(h.x-8,h.y-8,h.x+8,h.y+8,3,color,.95);r.line(h.x-8,h.y+8,h.x+8,h.y-8,3,color,.95);}
    else if(h.kind==='lightning'){r.line(h.x+5,h.y-14,h.x-6,h.y,4,color,1);r.line(h.x-6,h.y,h.x+5,h.y,4,color,1);r.line(h.x+5,h.y,h.x-5,h.y+14,4,color,1);}
    else r.sprite('cyclone',h.x,h.y,52,52,r.reduced?0:h.age*.5,color,.6);
    r.label(String(Math.max(1,Math.ceil(h.warning-h.age))),h.x,h.y+h.radius+22,13,'#ffffff',.85);
  }
  function draw(r,g){
    const w=g.weather;if(!w?.enabled||g.victoryAt||g.player.hp<=0)return;
    const b=r.backend,t=r.reduced?0:g.time,snow=w.snow;
    if(snow>0){
      b.blend(false);r.sprite('white',300,440,600,880,0,'#97bddb',snow*.035);
      b.blend(true);
      const count=r.reduced?20:r.quality<.8?60:90;
      for(let i=0;i<count;i++){
        const speed=50+(i*37)%100,x=wrap(i*137+t*(18+Math.sin(i)*26)+Math.sin(t*.5+i)*18,660)-30,y=wrap(i*97+t*speed,970)-45;
        const size=3+(i%7)*1.3;r.sprite(i%3?'glow':'snowflake',x,y,size*1.6,size*1.6,t*.12+i,'#e2f4ff',snow*(.42+(i%3)*.14));
        if(i%8===0&&!r.reduced)r.line(x-30,y-9,x+30,y+9,2,'#d6efff',snow*.18);
      }
    }
    for(const h of w.hazards){
      if(h.age<h.warning){
        marker(r,h);
        if(h.kind==='meteor'){
          const remaining=1-h.age/h.warning,x=h.x-remaining*160,y=h.y-remaining*470;
          r.sprite('flame',x-18,y-52,25,120,Math.PI-.33,'#ffb779',.85);
          r.line(x-38,y-115,x,y,23,'#ff8d58',.5);r.line(x-28,y-80,x,y,7,'#ffdb9c',.85);
          r.sprite('glow',x,y,50,50,0,'#ff986c',.45);b.blend(false);r.sprite('meteor',x,y,27,27,h.seed+t*.4);b.blend(true);
        }
        continue;
      }
      const active=h.age-h.warning,fade=clamp((h.life-h.age)/.85,0,1),color=fronts[h.kind].color;
      b.blend(true);
      if(h.kind==='cyclone'){
        const growth=clamp(active/.5,0,1)*fade,rotation=r.reduced?h.seed:t*h.direction*.95;
        b.blend(false);r.sprite('smoke',h.x+8,h.y+15,175*growth,160*growth,rotation,'#345160',.35*growth);b.blend(true);
        r.sprite('glow',h.x,h.y,h.radius*2.3,h.radius*2.3,0,'#71b9cb',growth*.13);
        for(let layer=0;layer<3;layer++){const size=(162-layer*35)*growth;r.sprite('cyclone',h.x,h.y,size,size,rotation+layer*1.5,color,(.65-layer*.1)*growth);}
        r.sprite('ring',h.x,h.y,54,54,0,'#ffe1b1',.85*growth);r.sprite('glow',h.x,h.y,30,30,0,'#efffff',.6*growth);
        if(!r.reduced)for(let i=0;i<9;i++){const a=rotation*1.8+i*2.4,rad=36+(i*17)%47;r.sprite('white',h.x+Math.cos(a)*rad,h.y+Math.sin(a)*rad,3,2,a,'#c3e8e6',fade*.5);}
      }else if(h.kind==='lightning'){
        if(active<.28){
          let x=h.x-40,y=Math.max(-80,h.y-430);const alpha=r.reduced?.45:1-active/.3;
          for(let i=1;i<=9;i++){
            const nextX=i===9?h.x:h.x+Math.sin(h.seed+i*17)*24,nextY=y+(h.y-y)/(10-i);
            r.line(x,y,nextX,nextY,26,color,alpha*.4);r.line(x,y,nextX,nextY,8,'#f4f4ff',alpha);
            if(i===3||i===6){const side=i===3?-1:1;r.line(x,y,x+side*33,y+22,5,color,alpha*.75);r.line(x+side*33,y+22,x+side*23,y+42,3,color,alpha*.5);}
            x=nextX;y=nextY;
          }
        }
        r.sprite('glow',h.x,h.y,h.radius*2.3,h.radius*2.3,0,color,fade*(r.reduced?.12:.35));
      }else{
        r.sprite('fire',h.x,h.y,90,90,h.seed,'#ffcaa3',fade*.7);
        b.blend(false);r.sprite('smoke',h.x+8,h.y,100+active*65,100+active*65,h.seed,'#7d7f92',fade*.4);b.blend(true);
      }
    }
    b.blend(false);
  }
  globalThis.StrikeWeather={fronts,frontAt,create,settings,snowStrength,steering,spawn,clear,update,textures,draw};
})();
