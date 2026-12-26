/* Frostline Foundry: authored encounters, modular boss and shared renderer layers.
   Every attack follows simulation time. Rendering never changes encounter state. */
(() => {
  'use strict';
  const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),wrap=(v,n)=>(v%n+n)%n;
  const info=depth=>depth%2===0?{id:'foundry',name:'FROSTLINE FOUNDRY',sector:'GLACIER APPROACH',boss:'BOREALIS SIEGE ENGINE',bossAt:88,art:'assets/frostline.webp'}:{id:'coast',name:'KESTREL COAST',sector:'BREAKWATER',boss:'IRON SERAPH',bossAt:84,art:'assets/battlefield.webp'};
  function mission(rng,difficulty){
    const events=[];const add=(at,type,pattern,count=1)=>events.push({at,type,pattern,count});
    add(2,'scout','line',5);add(7,'striker','pair',2);add(12,'scout','vee',7);add(18,'cargo','center');
    add(19,'gunship','pair',2);add(23,'scout','left',6);add(27,'scout','right',6);
    add(32,'relay','center');add(36.4,'relay','center');add(40.8,'relay','center');
    add(48,'cargo','center');add(51,'striker','line',4);add(55,'gunship','pair',2);add(59,'scout','vee',7);
    add(63,'striker','pair',3);add(67,'gunship','center');add(70,'scout','line',7);add(72,'cargo','center');
    add(75,'scout','left',7);add(79,'scout','right',7);add(88,'boss','center');
    if(difficulty!=='easy'){add(57,'striker','pair',2);add(81,'gunship','center');}
    // Keep the precision corridor authored; vary the combat approach on each flight.
    if(rng()>.5)for(const e of events)if(e.pattern==='left'||e.pattern==='right')e.pattern=e.pattern==='left'?'right':'left';
    return events.sort((a,b)=>a.at-b.at);
  }
  function create(){return{gates:[],relayCount:0,precisionKills:0,partsDestroyed:0,beam:null,beamAt:0,suppressedUntil:0,briefed:false,departed:false};}
  function spawnRelay(g,api){
    const f=g.foundry,index=f.relayCount++,x=[165,435,300][index%3];
    const relay={...api.enemy('striker',x,400),type:'relay',relay:true,r:26,hp:42*g.settings.armor,maxHp:42*g.settings.armor,score:650,shielded:true,age:0,speed:0,gateId:index};
    g.enemies.push(relay);
    if(g.time>=f.suppressedUntil)f.gates.push({id:index,x,y:430,previousY:430,gap:g.difficulty==='easy'?178:g.difficulty==='hard'?132:154,age:0,warning:2,speed:g.difficulty==='hard'?165:145,hit:false});
    api.sound('shutter-warn');return relay;
  }
  function spawnBoss(g,api){
    const b=api.enemy('boss',300,-190);b.foundryBoss=true;b.shielded=true;b.r=53;b.hp=b.maxHp=Math.round(b.maxHp*.56);b.fire=1.2;b.beamAt=5;b.parts=[];
    for(const side of[-1,1])for(const kind of['pod','reactor']){
      const hp=Math.round(g.settings.boss*g.settings.armor*(kind==='pod'?.065:.055));
      const part={...api.enemy('gunship',300,-190),type:'bossPart',mounted:true,bossId:b.id,side,partKind:kind,offsetX:side*(kind==='pod'?137:78),offsetY:kind==='pod'?38:-45,r:kind==='pod'?31:25,hp,maxHp:hp,score:kind==='pod'?850:1100,fire:side<0?1.5:2.3,speed:0};
      b.parts.push(part);
    }
    // Components precede the hull so an overlapping shot hits the visible attachment first.
    g.boss=b;g.enemies.push(...b.parts,b);g.foundry.beam=null;g.foundry.beamAt=g.time+10;
    positionParts(b);api.sound('siege-arrival');return b;
  }
  function positionParts(b){for(const p of b.parts){p.x=b.x+p.offsetX;p.y=b.y+p.offsetY;}}
  function canDamage(e){return !e.shielded;}
  function destroy(g,e,api){
    const f=g.foundry;
    if(e.relay){
      f.gates=f.gates.filter(w=>w.id!==e.gateId);
      if(e.precisionHit){f.precisionKills++;api.score('precision',400);api.toast('PRECISION BREAK // +400 SCORE','#b6f4ff');api.sound('precision');}
      else api.toast('RELAY BROKEN // SHUTTER DISARMED','#b6f4ff');
      return;
    }
    f.partsDestroyed++;api.sound('component-break');
    api.toast(e.partKind==='pod'?'WEAPON POD DESTROYED // FIREPOWER REDUCED':'SHIELD REACTOR DESTROYED','#b6f4ff');
    const b=g.boss;
    if(b.shielded&&b.parts.filter(p=>p.partKind==='reactor').every(p=>p.dead)){
      b.shielded=false;b.phase=1;g.bullets=[];f.beam=null;f.beamAt=g.time+4;
      g.player.invuln=Math.max(g.player.invuln,1.2);
      api.announce('BOTH REACTORS OFFLINE','CORE EXPOSED','BREAK THE AMBER CORE. PODS CAN STILL BE DESTROYED.',2.8,true);
      api.sound('precision');
    }
  }
  function quietWeather(g){return !!g.foundry&&((g.time>=30&&g.time<47)||!!g.foundry.beam||!!g.boss?.shielded);}
  function clear(g,grace=4){if(!g.foundry)return;g.foundry.gates=[];g.foundry.beam=null;g.foundry.suppressedUntil=Math.max(g.foundry.suppressedUntil,g.time+grace);g.foundry.beamAt=Math.max(g.foundry.beamAt,g.time+grace);}
  function update(g,dt,api){
    const f=g.foundry;if(!f)return;
    if(g.victoryAt||g.player.hp<=0){clear(g);return;}
    if(g.time>=30&&g.time<47&&!f.briefed){
      f.briefed=true;g.bullets=[];
      // Retire the opening formation before the first shutter; never stack a surprise wave on it.
      for(const e of g.enemies)if(!e.relay&&e.type!=='cargo')e.dead=true;
      api.announce('CRYOLOCK ARRAY','THREAD THE GAP','HOLD SHIFT / TAP BULLET TIME. SHOOT RELAYS WHEN OPEN.',3.5);
      api.sound('shutter-warn');
    }
    for(const e of g.enemies)if(e.relay&&!e.dead)e.shielded=!(e.age%3.6>=1.15&&e.age%3.6<2.6);
    for(const w of f.gates){
      const previous=w.age;w.age+=dt;w.previousY=w.y;
      w.y+=Math.max(0,w.age-Math.max(previous,w.warning))*w.speed;
      const p=g.player,prev=api.previousPlayer||p,start=dt>0?clamp((w.warning-previous)/dt,0,1):0;
      const px=prev.x+(p.x-prev.x)*start,py=prev.y+(p.y-prev.y)*start;
      const from=py-w.previousY,to=p.y-w.y,crossed=from*to<=0||Math.abs(to)<p.r+5;
      const at=Math.abs(from-to)>.001?clamp(from/(from-to),0,1):1,contactX=px+(p.x-px)*at;
      if(w.age>=w.warning&&!w.hit&&crossed&&Math.abs(contactX-w.x)>w.gap/2-p.r){w.hit=true;api.damage('shutter');}
    }
    f.gates=f.gates.filter(w=>w.y<915);
    if(g.time>=47&&!f.departed){f.departed=true;f.gates=[];for(const e of g.enemies)if(e.relay)e.dead=true;api.toast('ARRAY CLEARED // '+f.precisionKills+' PRECISION BREAKS','#b6f4ff');}
    const b=g.boss;if(!b?.foundryBoss||b.dead)return;
    if(!b.arrived){b.y=Math.min(275,b.y+65*dt);if(b.y>=275)b.arrived=true;}
    else {b.x=300+Math.sin(b.age*.43)*(b.phase>=2?100:62);b.y=275+Math.sin(b.age*.7)*12;}
    positionParts(b);
    if(!b.arrived)return;
    for(const p of b.parts){
      if(p.dead)continue;p.fire-=dt*g.settings.fire;
      if(p.fire<=0){
        if(p.partKind==='pod'){
          const a=Math.atan2(g.player.x-p.x,g.player.y-p.y);
          for(let i=-1;i<=1;i++)api.bullet(p.x,p.y+42,a+i*.2,155,5,'#ffd17b');
          p.fire=p.side<0?1.65:2.05;
        }else{
          for(let i=0;i<4;i++)api.bullet(p.x,p.y+24,(i-1.5)*.42+p.side*.2,105,4.5,'#ff8bb5');
          p.fire=3.1;
        }
      }
    }
    if(b.shielded)return;
    if(b.hp/b.maxHp<.4&&b.phase<2){b.phase=2;api.announce('REACTOR CRITICAL','LAST LIGHT','WATCH THE LASER WARNING. FINISH THE CORE.',2.3,true);api.sound('siege-arrival');}
    b.fire-=dt*g.settings.fire;
    if(b.fire<=0){
      const gap=Math.sin(b.age*.45)*.65;
      for(let i=-5;i<=5;i++){const a=i*.19;if(Math.abs(a-gap)<.21)continue;api.bullet(b.x,b.y+58,a,b.phase===2?155:130,5,'#ff667f');}
      b.fire=b.phase===2?1.1:1.6;
    }
    if(!f.beam&&g.time>=f.beamAt&&g.time>=f.suppressedUntil){f.beam={x:clamp(g.player.x,55,545),y:b.y+70,age:0,warning:g.difficulty==='easy'?2.4:2,life:2.65};api.sound('shutter-warn');}
    if(f.beam){
      const beam=f.beam,previous=beam.age;beam.age+=dt;
      if(beam.age>=beam.warning&&previous<beam.life&&Math.abs(g.player.x-beam.x)<15+g.player.r&&g.player.y>beam.y)api.damage('siege-laser');
      if(beam.age>beam.life){f.beam=null;f.beamAt=g.time+(b.phase===2?4:5.5);}
    }
  }
  function status(g){
    if(!g.foundry)return null;const b=g.boss;
    if(b?.foundryBoss&&!b.dead){
      const reactors=b.parts.filter(p=>p.partKind==='reactor'&&!p.dead).length,pods=b.parts.filter(p=>p.partKind==='pod'&&!p.dead).length;
      return{title:b.shielded?'SHIELD LOCKED · '+reactors+' REACTORS':'CORE EXPOSED · '+pods+' PODS',hint:g.foundry.beam?'LASER MARKED — MOVE OFF THE VERTICAL LINE':b.shielded?'Destroy the two cyan reactors to expose the core.':'Hit the amber core. Destroy pods to reduce incoming fire.'};
    }
    if(g.time>=30&&g.time<47){const open=g.enemies.some(e=>e.relay&&!e.dead&&!e.shielded);return{title:open?'RELAY OPEN — TAKE THE SHOT':'CRYOLOCK ARRAY · THREAD THE GAPS',hint:'Hold Shift / tap BULLET TIME. Open relays break their shutters.'};}
    return null;
  }
  function health(b){return{hp:Math.max(0,b.hp)+b.parts.reduce((sum,p)=>sum+(p.dead?0:Math.max(0,p.hp)),0),max:b.maxHp+b.parts.reduce((sum,p)=>sum+p.maxHp,0)};}
  function ground(r,g,parallax){
    const b=r.backend,t=r.reduced?0:g.time,scroll=g.scroll%1800;b.blend(false);
    for(let tile=-2;tile<2;tile++){const top=scroll+tile*900;if(top>-930&&top<910)r.sprite('frostline',300+parallax,top+450,630,902,0,'#c9dae9',1,0,Math.abs(tile)%2===1);}
    for(let tile=-2;tile<2;tile++){
      const top=scroll+tile*900;if(top<=-930||top>=910)continue;const flip=Math.abs(tile)%2===1;
      for(let i=0;i<6;i++){
        const x=i%2?550:65,y=top+(flip?900-(i*143+60):i*143+60);
        b.blend(true);r.sprite('glow',x+parallax,y,85,42,0,i%3?'#6ddfff':'#ff9f58',.16+Math.sin(t*1.2+i)*.055);
        b.blend(false);for(let j=0;j<2;j++){const a=wrap(t*.17+j*.5+i*.1,1);r.sprite('smoke',x+a*22,y-a*48,35+a*65,28+a*65,i,'#bbd5eb',Math.sin(a*Math.PI)*.2);}
      }
    }
    b.blend(true);for(let i=0;i<16;i++){const y=wrap(i*79+g.scroll*.65,980)-50,x=200+(i*43)%210;r.sprite('seaRipple',x,y,28,6,0,'#82cfea',.1+Math.sin(t+i)*.025);}
    b.blend(false);r.sprite('white',300,440,600,880,0,'#10203b',.16);
  }
  function atmosphere(r,g){
    const t=r.reduced?0:g.time;r.backend.blend(false);
    for(let i=0;i<3;i++)r.sprite('cloud',i%2?590:10,wrap(i*379+g.scroll*.55+t*13,1200)-150,280,200,i,'#b4cde9',.12);
    if(!r.reduced){r.backend.blend(true);for(let i=0;i<(r.quality<.8?18:32);i++){const x=wrap(i*157+t*16,650)-25,y=wrap(i*97+t*48+g.scroll*.1,950)-35;r.sprite('snowflake',x,y,3+i%3,3+i%3,t*.12,'#c9e9ff',.3);}}
    r.backend.blend(false);
  }
  function drawBoss(r,g){
    const b=g.boss;if(!b?.foundryBoss||b.dead)return;const t=r.reduced?0:g.time,batch=r.backend;batch.blend(false);
    r.sprite('borealisHull',b.x+15,b.y+23,318,318,0,'#061225',.55);r.sprite('borealisHull',b.x,b.y,318,318);
    for(const p of b.parts){
      const sprite=p.partKind==='pod'?'borealisPod':'borealisReactor',size=p.partKind==='pod'?165:123;
      if(p.dead){r.sprite('smoke',p.x,p.y,76,90,0,'#28394b',.48);continue;}
      r.line(b.x,b.y,p.x,p.y,13,'#728aa1',.8);batch.blend(false);r.sprite(sprite,p.x,p.y,size,size,p.side<0?-.09:.09);
      if(p.hit>0){batch.blend(true);r.sprite(sprite,p.x,p.y,size,size,0,'#ffffff',.4);}
      batch.blend(true);if(p.partKind==='reactor'){r.sprite('ring',p.x,p.y,66,66,t*.4,'#91eaff',.7);r.line(p.x,p.y,b.x,b.y,3,'#91eaff',.4);}
      else if(p.fire<.4)r.sprite('glow',p.x,p.y+50,36,36,0,'#ffbc70',.7);
      batch.blend(false);r.sprite('white',p.x,p.y+size*.4,48,4,0,'#091321');const fraction=Math.max(0,p.hp/p.maxHp);r.sprite('white',p.x-24+24*fraction,p.y+size*.4,48*fraction,3,0,p.partKind==='reactor'?'#a1ebff':'#ffbc70');
    }
    batch.blend(false);r.sprite('borealisCore',b.x,b.y+14,b.phase>=2?133:108,b.phase>=2?133:108);
    if(b.hit>0){batch.blend(true);r.sprite('borealisCore',b.x,b.y+14,112,112,0,'#ffffff',.5);}
    batch.blend(true);
    if(b.shielded){r.sprite('ring',b.x,b.y+14,135,135,0,'#a1ebff',.85);r.sprite('glow',b.x,b.y+14,145,145,0,'#72d5ff',.25);}
    else {r.sprite('glow',b.x,b.y+14,130,130,0,'#ffb562',.22);r.sprite('ring',b.x,b.y+14,118,118,t*.3,'#ffbc70',.7);}
    for(const p of b.parts.filter(p=>!p.dead&&p.partKind==='reactor'))r.engine(p.x,p.y-55,10,40,'#91eaff',t,false);
    batch.blend(false);
  }
  function drawRelays(r,g){
    const t=r.reduced?0:g.time;
    for(const e of g.enemies)if(e.relay&&!e.dead){
      r.backend.blend(false);r.sprite('borealisReactor',e.x,e.y,98,98);
      r.backend.blend(true);r.sprite('ring',e.x,e.y,e.shielded?75:92,e.shielded?75:92,t*.4,e.shielded?'#8193ad':'#c7ffff',.9);
      if(!e.shielded){r.sprite('spark',e.x,e.y,20,20,0,'#ffffff');for(const s of[-1,1])r.line(e.x+s*49,e.y-14,e.x+s*36,e.y,3,'#d3ffff');}
      r.backend.blend(false);r.sprite('white',e.x,e.y+52,44,3,0,'#132338');r.sprite('white',e.x-22+22*e.hp/e.maxHp,e.y+52,44*e.hp/e.maxHp,3,0,'#b6eeff');
    }
  }
  function drawHazards(r,g){
    const f=g.foundry;if(!f)return;const b=r.backend;
    for(const w of f.gates){
      const warning=w.age<w.warning,color=warning?'#8dcfe9':'#ff8bb5',left=w.x-w.gap/2,right=w.x+w.gap/2;
      b.blend(false);r.sprite('white',left/2,w.y,left,warning?3:14,0,'#091321',.9);r.sprite('white',(600+right)/2,w.y,600-right,warning?3:14,0,'#091321',.9);
      b.blend(true);
      for(const [a,z]of[[0,left],[right,600]]){if(warning){for(let x=a;x<z;x+=22)r.line(x,w.y,Math.min(x+11,z),w.y,3,color,.8);}else r.line(a,w.y,z,w.y,12,color,1);}
      r.sprite('ring',left,w.y,26,26,0,'#ffffff',.85);r.sprite('ring',right,w.y,26,26,0,'#ffffff',.85);
      // The open lane is outlined by shape as well as color, including in grayscale.
      for(const x of[left+8,right-8])r.line(x,w.y-24,x,w.y+24,2,'#dcffff',.85);
      if(warning){const fraction=1-w.age/w.warning;r.line(left,w.y-15,left+(right-left)*fraction,w.y-15,3,'#ffffff',.85);}
    }
    if(f.beam){
      const beam=f.beam,active=beam.age>=beam.warning;b.blend(false);r.sprite('white',beam.x,(beam.y+880)/2,active?36:3,880-beam.y,0,'#071323',.8);b.blend(true);
      if(active)r.line(beam.x,beam.y,beam.x,890,32,'#ff8bb5');
      else {for(let y=beam.y;y<880;y+=32)r.line(beam.x,y,beam.x,y+16,4,'#ffd17b',.8);r.sprite('ring',beam.x,g.player.y,62,62,0,'#ffd17b',.8);}
    }
    b.blend(false);
  }
  globalThis.StrikeFoundry={info,mission,create,spawnRelay,spawnBoss,canDamage,destroy,quietWeather,clear,update,status,health,ground,atmosphere,drawBoss,drawRelays,drawHazards};
})();
