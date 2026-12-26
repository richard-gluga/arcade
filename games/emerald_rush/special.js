// A deterministic, self-contained bonus course. Main-world objects never tick here.
export const SPECIAL_DURATION=25, SPECIAL_GOAL=40;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export function makeSpecial(level,checkpoint){
  const index=level.CHECKPOINTS.indexOf(checkpoint),seed=Number(level.act)+index,items=[];
  for(let group=0;group<15;group++){
    const lane=[0,-1,0,1,1,0,-1,-1,0,1,0,-1,0,1,0][(group+seed)%15],at=3+group*1.35;
    for(let j=0;j<5;j++)items.push({kind:'ring',lane,at:at+j*.12,done:false});
    if(group>=3){const kind=['hurdle','arch','block'][group%3];items.push({kind,lane:kind==='block'?(lane===1?0:lane+1):lane,at:at-.35,done:false});}
  }
  return {checkpoint,index:index+1,phase:'ready',time:0,duration:SPECIAL_DURATION,goal:SPECIAL_GOAL,lane:0,height:0,vy:0,rolling:false,previousJump:false,rings:0,collected:0,hits:0,invincible:0,flash:0,items:items.sort((a,b)=>a.at-b.at),outcome:null,reward:null};
}
export function updateSpecial(game,dt,input){
  const s=game.special;if(s.phase!=='running')return;
  s.time=Math.min(s.duration,s.time+dt);s.invincible=Math.max(0,s.invincible-dt);s.flash=Math.max(0,s.flash-dt);
  const axis=clamp(input.axis||0,-1,1),jump=!!input.jump;
  s.lane=clamp(s.lane+axis*3.5*dt,-1,1);
  if(!axis)s.lane+=(Math.round(s.lane)-s.lane)*Math.min(1,dt*16);
  s.rolling=!!input.roll&&s.height===0;
  if(jump&&!s.previousJump&&s.height===0){s.vy=4.6;s.rolling=false;game.event('jump');}
  s.previousJump=jump;s.vy-=12*dt;s.height=Math.max(0,s.height+s.vy*dt);if(!s.height)s.vy=0;
  for(const item of s.items){
    if(item.done||item.at>s.time)continue;item.done=true;
    if(Math.abs(item.lane-s.lane)>.45)continue;
    if(item.kind==='ring'){item.collected=true;s.rings++;s.collected++;game.event('ring');continue;}
    if(s.invincible||item.kind==='hurdle'&&s.height>.42||item.kind==='arch'&&s.rolling)continue;
    s.rings=Math.max(0,s.rings-5);s.hits++;s.invincible=.7;s.flash=.45;game.event('special_hit');
  }
  if(s.time>=s.duration)settleSpecial(game,s.rings>=s.goal?'completed':'missed');
}
export function settleSpecial(game,outcome){
  const s=game.special;if(!s||s.phase!=='running')return false;
  s.phase='result';s.outcome=outcome;
  const rings=outcome==='quit'?0:s.rings,score=rings*100+(outcome==='completed'?2000:0);
  s.reward={rings,score};game.rings+=rings;game.collected+=outcome==='quit'?0:s.collected;game.score+=score;
  game.event('special_end',{mode:game.level.id,checkpoint:s.index,outcome,rings});return true;
}
