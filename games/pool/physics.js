// Deterministic, fixed-step billiards. Units are metres and seconds.
export const R = .057, W = 4, H = 2, DT = 1 / 240;
export const POCKETS = [[-2,-1],[0,-1],[2,-1],[-2,1],[0,1],[2,1]];
export const ballGroup = n => n === 8 || n === 0 ? null : n < 8 ? 'solids' : 'stripes';
export const otherGroup = group => group === 'solids' ? 'stripes' : 'solids';
export function ball(id, x, z) { return {id,x,z,vx:0,vz:0,side:0,roll:0,active:true}; }
export function rack() {
  const balls = [ball(0,-1.03,0)];
  const order = [1,9,2,3,8,10,11,4,12,5,6,13,14,7,15];
  let i = 0;
  for(let row=0;row<5;row++) for(let col=0;col<=row;col++)
    balls.push(ball(order[i++], .92+row*R*Math.sqrt(3)*1.015, (col-row/2)*R*2.03));
  return balls.sort((a,b)=>a.id-b.id);
}
export const cloneBalls = balls => balls.map(b=>({...b}));
export const moving = balls => balls.some(b=>b.active && b.vx*b.vx+b.vz*b.vz>.008*.008);
export function strike(balls, angle, power, side=0, roll=0) {
  const cue = balls.find(b=>b.id===0);
  if(!cue?.active) return;
  const speed = .65 + Math.max(0,Math.min(1,power))*5.4;
  // A small cue deflection models the off-centre hit.
  const a = angle - side*.012;
  cue.vx=Math.cos(a)*speed; cue.vz=Math.sin(a)*speed;
  cue.side=side*speed; cue.roll=roll*speed;
}
export function step(balls, dt=DT, events=[]) {
  for(const b of balls) {
    if(!b.active) continue;
    const speed=Math.hypot(b.vx,b.vz);
    if(speed<.012) { b.vx=b.vz=0; b.side*=.99; continue; }
    b.x+=b.vx*dt; b.z+=b.vz*dt;
    let pocketed=false;
    for(let p=0;p<POCKETS.length;p++){const dx=b.x-POCKETS[p][0],dz=b.z-POCKETS[p][1];if(dx*dx+dz*dz<.116*.116){pocketed=true;break;}}
    if(pocketed) {
      b.active=false; b.vx=b.vz=0; events.push({type:'pot',id:b.id}); continue;
    }
    const cushionX=2-R, cushionZ=1-R;
    if(Math.abs(b.x)>cushionX) {
      b.x=Math.sign(b.x)*cushionX;
      b.vx=-b.vx*.82;
      b.vz+=Math.sign(b.x)*b.side*.18;
      b.side*=.6; events.push({type:'rail',id:b.id});
    }
    if(Math.abs(b.z)>cushionZ) {
      b.z=Math.sign(b.z)*cushionZ;
      b.vz=-b.vz*.82;
      b.vx-=Math.sign(b.z)*b.side*.18;
      b.side*=.6; events.push({type:'rail',id:b.id});
    }
    const decel=.32, next=Math.max(0,speed-decel*dt), damping=next/speed;
    b.vx*=damping; b.vz*=damping;
    b.side*=Math.exp(-dt*.35); b.roll*=Math.exp(-dt*1.7);
  }
  for(let i=0;i<balls.length;i++) for(let j=i+1;j<balls.length;j++) {
    const a=balls[i], b=balls[j]; if(!a.active||!b.active) continue;
    const dx=b.x-a.x,dz=b.z-a.z;
    if(Math.abs(dx)>=R*2||Math.abs(dz)>=R*2)continue;
    const squared=dx*dx+dz*dz;if(squared>=R*R*4||squared<.000000000001)continue;
    const d=Math.sqrt(squared);
    const nx=dx/d,nz=dz/d,overlap=R*2-d;
    a.x-=nx*overlap*.5; a.z-=nz*overlap*.5;
    b.x+=nx*overlap*.5; b.z+=nz*overlap*.5;
    const relative=(a.vx-b.vx)*nx+(a.vz-b.vz)*nz;
    if(relative<=0) continue;
    const impulse=relative*.98;
    a.vx-=impulse*nx; a.vz-=impulse*nz;
    b.vx+=impulse*nx; b.vz+=impulse*nz;
    events.push({type:'hit',a:a.id,b:b.id,speed:relative});
    const cue=a.id===0?a:b.id===0?b:null;
    if(cue && Math.abs(cue.roll)>.01) {
      const direction=cue===a?1:-1;
      cue.vx+=nx*direction*cue.roll*.22;
      cue.vz+=nz*direction*cue.roll*.22;
      cue.roll=0;
    }
  }
  return events;
}
export function createSimulation(balls, angle, power, side=0, roll=0, maxTime=16) {
  const state=cloneBalls(balls), events=[],paths=new Map();
  for(const b of state) if(b.active) paths.set(b.id,[[b.x,b.z]]);
  strike(state,angle,power,side,roll);
  let i=0,done=false;
  return {result:{balls:state,events,paths},advance(count=Infinity){
    const end=Math.min(maxTime/DT,i+count);
    for(;i<end&&!done;i++) {
      step(state,DT,events);
      if(i%8===0)for(const b of state){
        const p=paths.get(b.id);if(!p)continue;const last=p[p.length-1],dx=b.x-last[0],dz=b.z-last[1];
        if(dx*dx+dz*dz>.022*.022)p.push([b.x,b.z]);
      }
      if(!moving(state))done=true;
    }
    done ||= i>=maxTime/DT;return done;
  }};
}
export function simulate(balls, angle, power, side=0, roll=0, maxTime=16) {
  const simulation=createSimulation(balls,angle,power,side,roll,maxTime);simulation.advance();return simulation.result;
}
export function legalTargets(balls,group) {
  const remaining=balls.filter(b=>b.active&&ballGroup(b.id)===group);
  return group ? (remaining.length?remaining:balls.filter(b=>b.id===8&&b.active)) : balls.filter(b=>b.active&&b.id!==0&&b.id!==8);
}
export function canPlace(balls,x,z) {
  return Number.isFinite(x)&&Number.isFinite(z)&&Math.abs(x)<2-R&&Math.abs(z)<1-R&&
    !POCKETS.some(p=>Math.hypot(x-p[0],z-p[1])<.16)&&
    !balls.some(b=>b.id!==0&&b.active&&Math.hypot(x-b.x,z-b.z)<R*2+.006);
}
export function placeCue(balls,x=-1.03,z=0) {
  const cue=balls.find(b=>b.id===0);
  if(!canPlace(balls,x,z)) {
    outer: for(let ix=-1.7;ix<1.8;ix+=.15) for(let iz=-.8;iz<.85;iz+=.15) {
      if(canPlace(balls,ix,iz)) { x=ix;z=iz;break outer; }
    }
  }
  Object.assign(cue,{x,z,vx:0,vz:0,side:0,roll:0,active:true});
}
export function evaluateShot({balls,events,group,targets,isBreak}) {
  const pots=events.filter(e=>e.type==='pot').map(e=>e.id);
  const first=events.find(e=>e.type==='hit'&&(e.a===0||e.b===0));
  const firstId=first?(first.a===0?first.b:first.a):null;
  const contactIndex=events.indexOf(first);
  const railAfter=contactIndex>=0&&events.slice(contactIndex+1).some(e=>e.type==='rail'||e.type==='pot');
  let foul=pots.includes(0)?'Cue ball scratched.':firstId===null?'No ball was contacted.':
    !isBreak&&!targets.includes(firstId)?'Wrong ball contacted first.':!railAfter?'No cushion or pocket after contact.':null;
  if(isBreak&&pots.includes(8)) return {rerack:true,foul:null,group,keepTurn:true};
  if(pots.includes(8)) return {winner:!foul&&group&&targets.length===1&&targets[0]===8?'shooter':'opponent',foul,group,keepTurn:false};
  let assigned=group;
  // Groups remain open after the break.
  if(!isBreak&&!foul&&!group) assigned=ballGroup(pots.find(id=>id!==0&&id!==8));
  const ownPot=pots.some(id=>id!==0&&id!==8&&(!assigned||ballGroup(id)===assigned));
  return {foul,group:assigned||null,keepTurn:!foul&&ownPot};
}
function clearLine(balls,ax,az,bx,bz,ignore) {
  const dx=bx-ax,dz=bz-az,den=dx*dx+dz*dz;
  return !balls.some(b=> {
    if(!b.active||ignore.includes(b.id)) return false;
    const t=Math.max(0,Math.min(1,((b.x-ax)*dx+(b.z-az)*dz)/den));
    return Math.hypot(b.x-ax-t*dx,b.z-az-t*dz)<R*2.08;
  });
}
export function aiShot(balls,group,difficulty=.5,random=Math.random) {
  const cue=balls.find(b=>b.id===0),targets=legalTargets(balls,group),options=[];
  for(const b of targets) for(const p of POCKETS) {
    const dx=p[0]-b.x,dz=p[1]-b.z,len=Math.hypot(dx,dz),ux=dx/len,uz=dz/len;
    const gx=b.x-ux*R*2,gz=b.z-uz*R*2,cd=Math.hypot(gx-cue.x,gz-cue.z);
    const cosine=((gx-cue.x)*ux+(gz-cue.z)*uz)/cd;
    if(cosine<.24||Math.abs(gx)>2-R||Math.abs(gz)>1-R) continue;
    if(!clearLine(balls,cue.x,cue.z,gx,gz,[0,b.id])||!clearLine(balls,b.x,b.z,p[0],p[1],[0,b.id]))continue;
    options.push({angle:Math.atan2(gz-cue.z,gx-cue.x),power:Math.min(.85,(Math.sqrt(2*.32*(cd+len/cosine))+ .3)/5.4),score:cosine*3-cd*.32-len*.27});
  }
  options.sort((a,b)=>b.score-a.score);
  const b=targets.slice().sort((a,b)=>Math.hypot(a.x-cue.x,a.z-cue.z)-Math.hypot(b.x-cue.x,b.z-cue.z))[0];
  const choice=options[0]||{angle:Math.atan2(b.z-cue.z,b.x-cue.x),power:.35};
  return {...choice,angle:choice.angle+(random()-.5)*(.034*(1-difficulty)+.002),side:0,roll:0};
}
