// Run-owned moving surfaces. Never mutate the shared authored level definition.
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export function makePlatforming(level){
 return {time:0,pads:{},platforms:(level.MOVING_PLATFORMS||[]).map(p=>{const deck={...p,homeX:p.x,homeY:p.y,px:p.x,py:p.y,age:0,inactive:false,fall:0};if(p.motion!=='crumble')Object.assign(deck,platformPosition(deck,0));deck.px=deck.x;deck.py=deck.y;return deck;})};
}
export function platformPosition(p,time){
 const t=(time+(p.phase||0))/(p.period||6)*Math.PI*2;
 if(p.motion==='orbit')return {x:p.homeX+Math.sin(t)*(p.dx||0),y:p.homeY+Math.cos(t)*(p.dy||0)};
 const amount=(1-Math.cos(t))/2;
 return {x:p.homeX+(p.dx||0)*amount,y:p.homeY+(p.dy||0)*amount};
}
export function resetPlatforming(game){game.platforming=makePlatforming(game.level);}
export function advancePlatforming(game,dt){
 const state=game.platforming,p=game.player;state.time+=dt;
 for(const key of Object.keys(state.pads))state.pads[key]=Math.max(0,state.pads[key]-dt);
 for(const deck of state.platforms){
  deck.px=deck.x;deck.py=deck.y;const rider=p.grounded&&p.support===deck;
  if(deck.motion==='crumble'){
   if(rider&&!deck.age)deck.age=dt;
   if(deck.age)deck.age+=dt;
   if(deck.age>=(deck.delay||.7)){deck.inactive=true;deck.fall+=dt;deck.y=deck.homeY+Math.min(180,deck.fall*deck.fall*500);}
   if(deck.age>(deck.delay||.7)+3){deck.age=deck.fall=0;deck.inactive=false;deck.y=deck.homeY;}
  }else Object.assign(deck,platformPosition(deck,state.time));
  if(rider){
   if(deck.inactive){p.grounded=false;p.support=null;p.coyote=.08;}
   else{p.x+=deck.x-deck.px;p.y+=deck.y-deck.py;}
  }
 }
}
export const platformsFor=game=>[...game.level.PLATFORMS,...game.platforming.platforms.filter(p=>!p.inactive)];
export function supportFor(game,x,bottom){
 const l=game.level;
 return game.platforming.platforms.find(p=>!p.inactive&&l.covers(p,x)&&Math.abs(bottom-l.surfaceY(p,x))<8)||l.supportAt(x,bottom);
}
export function platformingField(game,field){
 const p=game.player,l=game.level;if(p.x>=l.BOSS.left)return field;
 if(p.grounded&&p.support?.material==='ice'){field.traction=Math.min(field.traction,.44);field.drag=Math.min(field.drag,.16);}
 for(const zone of l.FIELDS||[]){
  if(p.x<zone.x||p.x>zone.x+zone.w||p.y<zone.top||p.y>zone.bottom)continue;
  if(zone.kind==='gravity')field.gravity=Math.min(field.gravity,zone.gravity||700);
  if(zone.kind==='wind'&&!p.grounded){field.gravity=Math.min(field.gravity,zone.gravity||1100);field.wind=(field.wind||0)+(zone.force||180)*(zone.gust?.5+.5*Math.sin(game.platforming.time*.85):1);}
 }
 return field;
}
export function usePlatformPads(game){
 const p=game.player,l=game.level,state=game.platforming;
 for(const pad of l.PADS||[]){
  if(state.pads[pad.id]||p.loop||game.respawnTimer)continue;
  const y=l.objectY(pad),crossed=Math.min(p.px,p.x)-18<=pad.x&&Math.max(p.px,p.x)+18>=pad.x;
  if(!crossed||p.y+25<y-30||p.y>y+3||p.vy<0)continue;
  if(pad.kind==='ramp'&&(!p.grounded||p.vx<(pad.minSpeed||500)))continue;
  state.pads[pad.id]=.8;p.vy=-(pad.power||900);
  if(pad.kind==='ramp')p.vy=-clamp(Math.abs(p.vx)*.6,470,720);
  if(pad.kind==='sling'){p.vx=pad.speed||720;p.facing=1;}
  p.grounded=false;p.support=null;p.jumpCut=false;p.coyote=0;p.buffer=0;p.rolling=true;
  game.burst(pad.x,y-20,pad.kind==='bounce'?'#c4b5ff':pad.kind==='sling'?'#ffc1f3':'#fff0af',12,130);
  game.event('spring');
 }
}
