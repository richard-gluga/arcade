/* Fighter catalogue and pure weapon geometry. No storage, rendering or network. */
(() => {
  'use strict';
  const ships=[
    {id:'kestrel',name:'KESTREL',code:'VX–01',role:'INTERCEPTOR',brief:'Fast. Precise. Relentless.',specialty:'FAST ATTACK / WIDE SPREAD',weapon:'FAN SHOT',color:'#6ee7d5',speed:360,hull:5,rate:.12,upgrades:['TWIN SHOT','TRIPLE SHOT','FIVE-WAY FAN','OVERDRIVE FAN','SEVEN-WAY BARRAGE']},
    {id:'phantom',name:'PHANTOM',code:'VX–02',role:'PULSE FIGHTER',brief:'Cut straight through chaos.',specialty:'PRECISION / PIERCING PULSES',weapon:'PULSE LANCE',color:'#b69bff',speed:305,hull:4,rate:.105,upgrades:['PULSE LASER','CHARGED LANCE','TWIN LANCE','ION LANCE','TRIPLE LANCE']},
    {id:'titan',name:'TITAN',code:'VX–03',role:'HEAVY GUNSHIP',brief:'Close in. Earn your reach.',specialty:'HEAVY ARMOR / SEEKER SWARM',weapon:'SEEKER SWARM',color:'#ffbc70',speed:265,hull:7,rate:.42,upgrades:['DUAL SEEKERS','TRIPLE SEEKERS','QUAD SWARM','HEAVY SWARM','MISSILE STORM']},
    {id:'helios',name:'HELIOS',code:'VX–04',role:'SOLAR LANCER',brief:'One line. Devastating focus.',specialty:'HIGH DAMAGE / NARROW GUIDED BEAM',weapon:'SOLAR NEEDLE',color:'#ffe3a0',speed:325,hull:4,rate:.16,upgrades:['NEEDLE BEAM','FOCUSED RAY','GUIDED RAY','SOLAR LANCE','CORONA BEAM']},
    {id:'tempest',name:'TEMPEST',code:'VX–05',role:'STORM FIGHTER',brief:'Turn a formation into a circuit.',specialty:'CHAIN LIGHTNING / FORMATION BREAKER',weapon:'CHAIN LIGHTNING',color:'#7fcaff',speed:300,hull:5,rate:.34,upgrades:['SINGLE HOP','DOUBLE LINK','STORM CIRCUIT','THUNDER WEB','PERFECT STORM']},
    {id:'mantis',name:'MANTIS',code:'VX–06',role:'BLADE DANCER',brief:'Strike out. Carve your way back.',specialty:'RETURNING BLADES / TWO-PASS DAMAGE',weapon:'RETURN BLADES',color:'#ff91c9',speed:350,hull:5,rate:.52,upgrades:['SOLO SCYTHE','TWIN TALONS','HEAVY TALONS','TRIPLE REAPERS','BLADE TEMPEST']},
  ].map(s=>Object.freeze({...s,upgrades:Object.freeze(s.upgrades)}));
  const tier=n=>Math.max(0,Math.min(4,Math.floor(n)-1));
  const rank=n=>Math.max(0,Math.min(3,Math.floor(n)||0));
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  const visible=e=>!e.dead&&e.y>=100&&e.y<880&&e.x>=0&&e.x<=600;
  function laser(level,signature=0){const i=tier(level),r=rank(signature);return{damage:[24,29,34,40,46][i]*(1+r*.1),width:[2.5,4,5.5,7.5,10][i],guide:[0,0,.04,.07,.1][i],range:640,pierce:[1,1,2,2,3][i]+r};}
  function lightning(level,signature=0){const i=tier(level),r=rank(signature);return{damage:[34,39,44,49,55][i],hops:i+1,retention:Math.min(.96,[.55,.65,.73,.81,.88][i]+r*.025),range:[135,150,165,180,195][i]+r*12};}
  function blade(level,signature=0){const i=tier(level),r=rank(signature);return{damage:[30,22,28,25,24][i],count:[1,2,2,3,4][i],radius:[10,11,14,15,18][i]+r*2,reach:[270,300,335,360,390][i],spread:[28,40,52,64,74][i],turnTime:.72+i*.04,returnSpeed:480+i*25,returnFactor:Math.min(1,[.65,.7,.75,.8,.85][i]+r*.05)};}
  // Distance to a swept segment handles fast beams and sideways returning blades.
  function segmentDistance(e,a,b){const dx=b.x-a.x,dy=b.y-a.y,length=dx*dx+dy*dy,u=length?Math.max(0,Math.min(1,((e.x-a.x)*dx+(e.y-a.y)*dy)/length)):0;return Math.hypot(e.x-a.x-u*dx,e.y-a.y-u*dy);}
  function beamPath(origin,spec,enemies,eligible=visible){
    const end=Math.max(100,origin.y-spec.range),candidates=enemies.filter(e=>eligible(e)&&e.y<origin.y&&e.y>=end&&Math.abs(e.x-origin.x)<=spec.width+e.r+(origin.y-e.y)*spec.guide);
    candidates.sort((a,b)=>distance(a,origin)-distance(b,origin)||a.id-b.id);
    const target=spec.guide?candidates[0]:null,path=[{...origin}];let x=origin.x,slope=0;
    for(let y=origin.y;y>end;){const next=Math.max(end,y-20),desired=target&&target.y<y?Math.max(-spec.guide,Math.min(spec.guide,(target.x-x)/Math.max(30,y-target.y))):slope;slope+=(desired-slope)*.3;x+=slope*(y-next);y=next;path.push({x,y});}
    return path;
  }
  // Each jump starts at the previous enemy, never at the original impact.
  function chain(source,enemies,spec,eligible=visible){
    const seen=new Set([source.id]),links=[];let previous=source,damage=spec.damage;
    for(let i=0;i<spec.hops;i++){
      const next=enemies.filter(e=>eligible(e)&&!seen.has(e.id)&&distance(e,previous)<=spec.range).sort((a,b)=>distance(a,previous)-distance(b,previous)||a.id-b.id)[0];
      if(!next)break;damage*=spec.retention;links.push({from:previous,to:next,damage});seen.add(next.id);previous=next;
    }
    return links;
  }
  function createBlade(origin,lane,spec){return{kind:'blade',x:origin.x,y:origin.y,origin:{...origin},lane,spec,phase:0,age:0,rotation:0,life:4.5,r:spec.radius,damage:spec.damage,trail:[],outHits:new Set(),returnHits:new Set()};}
  function advanceBlade(s,player,dt){
    const segments=[];let remaining=Math.min(5,Math.max(0,dt));
    while(remaining>1e-8&&s.life>0){
      const step=Math.min(.04,remaining,s.phase===0?s.spec.turnTime-s.age:remaining),from={x:s.x,y:s.y},phase=s.phase;
      s.age+=step;s.rotation+=step*14*(s.lane<0?-1:1);s.life-=step;remaining-=step;
      if(phase===0){const u=Math.min(1,s.age/s.spec.turnTime),reach=Math.min(s.spec.reach,Math.max(0,s.origin.y-96));s.y=s.origin.y-reach*Math.sin(u*Math.PI/2);s.x=s.origin.x+s.lane*s.spec.spread*Math.sin(u*Math.PI/2)+Math.sin(u*Math.PI)*(s.lane||1)*24;}
      else{const d=distance(s,player),move=Math.min(d,s.spec.returnSpeed*step);if(d){s.x+=(player.x-s.x)*move/d;s.y+=(player.y-s.y)*move/d;}if(d-move<=18)s.life=0;}
      segments.push({from,to:{x:s.x,y:s.y},phase});
      if(phase===0&&s.age>=s.spec.turnTime-1e-8){s.phase=1;s.age=0;}
    }
    s.trail.unshift({x:s.x,y:s.y});if(s.trail.length>12)s.trail.pop();return segments;
  }
  globalThis.StrikeFighters={ships:Object.freeze(ships),laser,lightning,blade,visible,segmentDistance,beamPath,chain,createBlade,advanceBlade};
})();
