import { clamp } from './core.js';
import { actionPose, easeOut, interval, smooth } from './animation.js';
const TAU=Math.PI*2, mix=(a,b,t)=>a+(b-a)*t;
const palette={restore:'#9fffd0',interrupt:'#84e9f2',anchor:'#f3cea1',ward:'#a0e5ff',duet:'#d2b7ff',stagger:'#84e9f2',attack:'#caffdf',spark:'#a5dfff',fire:'#ffb16b',heal:'#9fffd0',potion:'#a8ffd5',ether:'#c9afff',guard:'#c4ead6',burst:'#ffe3a3',charge:'#f0c884',overload:'#ffbd72',flee:'#b1d7cf'};
const noise=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);};

export class BattleVisuals {
  constructor(renderer){this.r=renderer;}
  get c(){return this.r.ctx;}
  point(side,index,combat){return this.r.unitPosition(side,index,combat.boss,side==='enemy'?combat.enemies[index]:null);}
  glow(x,y,r,color,alpha=.35){
    if(r<=0||alpha<=0)return;const c=this.c;c.save();c.globalAlpha*=alpha;
    const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(.22,color+'90');g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore();
  }
  line(points,color,width=2,alpha=1){const c=this.c;c.save();c.globalAlpha*=alpha;c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.beginPath();points.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.stroke();c.restore();}
  ring(x,y,r,color,alpha=1,rotation=0,squash=.33){
    const c=this.c;c.save();c.translate(x,y);c.scale(1,squash);c.rotate(rotation);c.strokeStyle=color;c.globalAlpha*=alpha;c.lineWidth=1.3;
    for(const size of [r,r*.82]){c.beginPath();c.arc(0,0,size,0,TAU);c.stroke();}
    c.beginPath();for(let i=0;i<=6;i++){const a=i*TAU/6;i?c.lineTo(Math.cos(a)*r*.69,Math.sin(a)*r*.69):c.moveTo(r*.69,0);}c.stroke();
    for(let i=0;i<8;i++){const a=i*TAU/8;c.beginPath();c.moveTo(Math.cos(a)*r*.90,Math.sin(a)*r*.90);c.lineTo(Math.cos(a)*r*.98,Math.sin(a)*r*.98);c.stroke();}
    c.restore();
  }
  draw(combat){
    const r=this.r,c=this.c,w=r.width,h=r.height,clip=r.action;
    const hit=r.effects.find(e=>e.type==='hit'&&e.age<.24),kick=hit&&!r.reduced?(hit.action==='burst'||hit.action==='overload'?5:hit.guarded?1:2.5)*(1-hit.age/.24):0;
    const focus=clip&&!r.reduced&&['burst','overload'].includes(clip.action)?Math.sin(Math.PI*clamp(clip.elapsed/clip.duration,0,1))*.018:0;
    c.save();c.translate(w/2+Math.sin((hit?.age||0)*90)*kick,h/2+Math.sin((hit?.age||0)*71)*kick*.45);c.scale(1+focus,1+focus);c.translate(-w/2,-h/2);
    const img=r.images[({distribution_sentry:'spire-distribution',echo_sentry:'spire-echoes',requiem_engine:'spire-crown'})[combat.encounterId]]??r.images.battle,s=Math.max(w/img.width,h/img.height);c.drawImage(img,(w-img.width*s)/2,(h-img.height*s)/2,img.width*s,img.height*s);
    if(clip&&['burst','overload'].includes(clip.action)){c.fillStyle=`rgba(4,13,22,${.13*Math.sin(Math.PI*clip.elapsed/clip.duration)})`;c.fillRect(0,0,w,h);}
    this.ground(combat,clip);
    const units=[...combat.heroes.map((unit,i)=>({side:'hero',i,unit})),...combat.enemies.map((unit,i)=>({side:'enemy',i,unit}))];
    const poses=units.map(u=>({...u,...this.pose(u,combat,clip)})).sort((a,b)=>a.y-b.y);
    // A short, fading silhouette trail follows the dash; the actual sprite is drawn last.
    for(const u of poses){
      if(u.active&&clip&&!r.reduced&&['attack','interrupt'].includes(clip.action)&&clip.sourceSide==='hero'&&u.drive>.35&&clip.elapsed<clip.impact){
        for(let i=3;i>0;i--)r.sprite(u.unit.sprite,u.x-i*u.height*.065,u.y+i*1.5,u.height,{...u.options,opacity:.035*(4-i),shadow:false});
      }
      r.sprite(u.unit.sprite,u.x,u.y,u.height,u.options);
      if((u.unit.guard||u.unit.wardRounds||u.unit.shield||u.unit.anchorSource!==null&&u.unit.anchorSource!==undefined)&&u.unit.hp>0)this.shield(u.x,u.y,u.height,.34, r.time);
      if(u.unit.charging&&u.unit.hp>0){this.glow(u.x,u.y-u.height*.57,u.height*.38,'#ffbf76',.28+.035*Math.sin(r.time*3));this.ring(u.x,u.y+3,u.height*.34,'#f3c188',.45,r.time*.35);}
    }
    if(clip)this.choreography(combat,clip,poses);
    for(const effect of r.effects)this.impact(effect,combat);
    c.restore();
  }
  pose({unit,side,i},combat,clip){
    const r=this.r,p=this.point(side,i,combat),partyAction=clip?.sourceSide==='hero'&&['burst','flee','duet'].includes(clip.action)&&side==='hero'&&unit.hp>0,active=clip&&(partyAction||clip.sourceSide===side&&clip.source===i);
    const hit=r.effects.find(e=>e.type==='hit'&&e.side===side&&e.target===i&&e.age<1.1);
    const heal=r.effects.find(e=>e.type==='heal'&&e.side===side&&e.target===i&&e.age<.7);
    let x=p.x,y=p.y,angle=0,opacity=1,frame=null,drive=0,scaleY=1;
    if(active){
      const pose=actionPose(clip);drive=pose.drive;angle=pose.lean*(side==='hero'?1:-1);
      if(side==='hero'){
        const row=i*2+(pose.cast?1:0);
        frame=r.combatHeroes?.[row*4+pose.frame];
        if(['attack','interrupt'].includes(clip.action)){
          const target=this.point('enemy',clip.target,combat),space=Math.min(p.height*(i===0?.90:.62),r.width*.27);
          x+=Math.max(0,target.x-p.x-space)*drive;y+=(target.y-p.y)*drive-p.height*pose.lift;
        }else if(clip.action==='flee'){frame=r.walkSprites[(i===0?4:12)+Math.floor(clip.elapsed*9)%4];x-=clip.reduced?0:easeOut(clip.elapsed/clip.duration)*p.height*.6;opacity=1-clamp(clip.elapsed/clip.duration,0,1)*.7;}
        else y-=p.height*pose.lift;
      }else{
        const kind=unit.pose??unit.kind,row=kind==='drone'?0:kind==='sentinel'?1:2;
        const frameIndex=kind==='adjudicator'?(clip.action==='stagger'?3:pose.t<1?2:pose.after<.4?1:0):['warden','conductor','dredger','glasshart','memorial_keeper','requiem_engine'].includes(kind)?(clip.action==='stagger'?3:['charge','overload','restore'].includes(clip.action)?2:pose.t<.75?0:pose.after<.4?1:0):pose.frame;
        frame=kind==='requiem_engine'?r.engineSprites?.[frameIndex]:kind==='adjudicator'?r.adjudicatorSprites?.[frameIndex]:kind==='memorial_keeper'?r.keeperSprites?.[frameIndex]:kind==='glasshart'?r.glasshartSprites?.[frameIndex]:kind==='dredger'?r.dredgerSprites?.[['charge','overload'].includes(clip.action)&&unit.braced?0:frameIndex]:kind==='conductor'?r.conductorSprites?.[frameIndex]:r.combatEnemies?.[row*4+frameIndex];
        if(['warden','conductor','dredger','glasshart','memorial_keeper'].includes(unit.kind)&&['attack','interrupt'].includes(clip.action))x-=p.height*.34*drive;
        else if(unit.kind==='drone'&&!r.reduced){x-=p.height*.09*drive;y-=Math.sin(pose.t*Math.PI)*p.height*.035;}
      }
    }
    if(!active&&side==='enemy'&&unit.charging)frame=unit.kind==='requiem_engine'?r.engineSprites?.[2]:unit.kind==='echo_watch'?r.combatEnemies?.[6]:unit.kind==='memorial_keeper'?r.keeperSprites?.[2]:unit.kind==='glasshart'?r.glasshartSprites?.[2]:unit.kind==='dredger'?r.dredgerSprites?.[unit.braced?0:2]:unit.kind==='conductor'?r.conductorSprites?.[2]:r.combatEnemies?.[10];
    if(!active&&side==='enemy'&&unit.interrupted)frame=unit.support?r.sprites[unit.sprite]:unit.kind==='requiem_engine'?r.engineSprites?.[3]:unit.kind==='adjudicator'?r.adjudicatorSprites?.[3]:unit.kind==='memorial_keeper'?r.keeperSprites?.[3]:unit.kind==='glasshart'?r.glasshartSprites?.[3]:unit.kind==='dredger'?r.dredgerSprites?.[3]:unit.kind==='conductor'?r.conductorSprites?.[3]:frame;
    if(hit){
      const t=hit.age,force=hit.guarded?.25:1,decay=Math.max(0,1-t/.44),direction=side==='hero'?-1:1;
      if(!r.reduced){x+=direction*Math.sin(Math.min(t/.34,1)*Math.PI)*p.height*.08*force;angle+=direction*Math.sin(t*24)*.06*decay*force;scaleY-=Math.sin(t*30)*.025*decay;}
      if(side==='enemy'&&t<.28&&!unit.charging)frame=unit.support?r.sprites[unit.sprite]:unit.kind==='requiem_engine'?r.engineSprites?.[3]:unit.kind==='adjudicator'?r.adjudicatorSprites?.[3]:unit.kind==='memorial_keeper'?r.keeperSprites?.[3]:unit.kind==='glasshart'?r.glasshartSprites?.[3]:unit.kind==='dredger'?r.dredgerSprites?.[3]:unit.kind==='conductor'?r.conductorSprites?.[3]:r.combatEnemies?.[((unit.pose??unit.kind)==='drone'?0:(unit.pose??unit.kind)==='sentinel'?1:2)*4+3];
      if(unit.hp<=0){const fall=smooth(interval(t,.16,.84));opacity=side==='enemy'?1-fall:1-fall*.57;if(!r.reduced){y+=fall*p.height*.17;angle+=direction*fall*(side==='enemy'?.28:.66);}}
    }else if(unit.hp<=0){opacity=side==='enemy'?0:.4;angle=side==='hero'?-.66:0;y+=side==='hero'?p.height*.17:0;}
    const float=unit.sprite===6&&!r.reduced?Math.sin(r.time*2.7+i)*p.height*.015:0;
    return {x,y:y+float,height:p.height,active,drive,unit,options:{frame,flip:side==='enemy'&&unit.sprite===5&&!frame,glow:side==='hero'&&unit.hp>0&&!clip&&combat.actor===i&&combat.phase==='player',opacity,angle,scaleY,phase:i*2.3,flash:hit&&hit.age<.16?(1-hit.age/.16)*.68:heal?.18:0,flashColor:heal?'#9affcf':'#fff3ce'}};
  }
  shield(x,y,h,alpha=1,time=0){
    const c=this.c;c.save();c.translate(x,y-h*.45);c.scale(.68,1);c.strokeStyle='#c1ecd9';c.lineWidth=1.5;c.globalAlpha*=alpha;
    c.beginPath();for(let i=0;i<=6;i++){const a=-Math.PI/2+i*TAU/6;i?c.lineTo(Math.cos(a)*h*.42,Math.sin(a)*h*.42):c.moveTo(0,-h*.42);}c.stroke();
    c.globalAlpha*=.25;c.fillStyle='#aee9d6';c.fill();c.restore();
  }
  ground(combat,clip){
    const r=this.r;
    if(!clip)return;const p=this.point(clip.sourceSide,clip.source,combat),pose=actionPose(clip),color=palette[clip.action]||palette.attack;
    if(pose.cast||clip.action==='guard'){
      const size=p.height*(clip.action==='burst'||clip.action==='overload'?.52:.33);
      this.ring(p.x,p.y+3,size*(.72+pose.charge*.28),color,.18+pose.charge*.35,r.reduced?0:r.time*.5);
      this.glow(p.x,p.y-p.height*.07,size,color,.11*pose.charge);
    }
    if(clip.action==='overload'&&!clip.contact){
      for(let i=0;i<combat.heroes.length;i++){
        if((combat.enemies[clip.source]?.kind==='conductor'||combat.enemies[clip.source]?.kind==='requiem_engine'&&combat.enemies[clip.source]?.queuedMode==='marked')&&i!==clip.target)continue;
        const target=this.point('hero',i,combat),t=clip.elapsed/clip.impact;
        this.ring(target.x,target.y+5,target.height*(.48-.16*t),'#ffbf83',.18+t*.30,-r.time*.7);
      }
    }
    if(clip.action==='burst'&&!r.reduced){
      const a=this.point('hero',0,combat),b=this.point('hero',1,combat);this.line([{x:a.x,y:a.y-6},{x:b.x,y:b.y-6}],color,1,pose.charge*.35);
      const ally=this.point('hero',clip.source===0?1:0,combat);this.ring(ally.x,ally.y+3,ally.height*.35,color,pose.charge*.4,-r.time*.5);
    }
  }
  choreography(combat,clip,poses){
    const r=this.r,c=this.c,pose=actionPose(clip),actor=poses.find(p=>p.side===clip.sourceSide&&p.i===clip.source),base=this.point(clip.sourceSide,clip.source,combat),color=palette[clip.action]||palette.attack;
    if(!actor)return;const dir=clip.sourceSide==='hero'?1:-1,raised=pose.cast&&pose.frame===1&&clip.sourceSide==='hero';
    const hand={x:actor.x+dir*actor.height*(raised?.03:pose.frame===2?.36:.20),y:actor.y-actor.height*(raised?.94:.58)},targetSide=clip.action==='restore'?'enemy':clip.sourceSide==='hero'?'enemy':'hero',target=this.point(targetSide,clip.target,combat),end={x:target.x,y:target.y-target.height*.48};
    if(pose.cast&&!clip.contact){
      this.glow(hand.x,hand.y,actor.height*(.10+pose.charge*.18),color,.35*pose.charge);
      if(!r.reduced){
        for(let i=0;i<7;i++){const a=r.time*(1.4+i%2)+i*TAU/7,rad=actor.height*(.25-.12*pose.charge),x=hand.x+Math.cos(a)*rad,y=hand.y+Math.sin(a)*rad*.7;r.circle(x,y,1.1+i%2,1.1+i%2,color);}
        this.ring(hand.x,hand.y,actor.height*.11*pose.charge,color,pose.charge*.7,-r.time,.8);
      }
    }
    if(r.reduced)return;
    if(clip.action==='restore'&&clip.elapsed<clip.impact){const t=clip.elapsed/clip.impact;this.line([hand,end],color,2,t*.7);this.ring(target.x,target.y,target.height*.28,color,t*.7,-r.time);}
    if(clip.action==='fire'||clip.ranged||clip.action==='potion'||clip.action==='ether'){
      const flight=interval(clip.elapsed,clip.impact*.55,clip.impact);
      if(flight>0&&flight<1){
        const ally=clip.action==='potion'||clip.action==='ether',to=ally?this.point('hero',clip.target,combat):target;
        const destination={x:to.x,y:to.y-to.height*.48},lift=ally?actor.height*.38:actor.height*.12,launch={x:base.x+dir*base.height*.25,y:base.y-base.height*.58};
        const point=t=>({x:mix(launch.x,destination.x,t),y:mix(launch.y,destination.y,t)-Math.sin(t*Math.PI)*lift});
        const p=point(flight),h=actor.height;
        for(let j=7;j>0;j--){const q=point(Math.max(0,flight-j*.023));this.glow(q.x,q.y,h*(.015+(8-j)*.004),color,(8-j)*.05);}
        this.glow(p.x,p.y,h*.11,color,.70);r.circle(p.x,p.y,h*.023,h*.023,'#fff5d4');
        if(!ally)this.line([point(Math.max(0,flight-.15)),p],color,clip.ranged?2:4,.8);
      }
    }
    if(clip.action==='spark'&&clip.elapsed>clip.impact*.63&&clip.elapsed<clip.impact){
      const t=interval(clip.elapsed,clip.impact*.63,clip.impact),to={x:mix(hand.x,end.x,t),y:mix(hand.y,end.y,t)};
      this.bolt(hand,to,color,1.2,.55,clip.elapsed*5);
    }
    if(clip.action==='burst'&&clip.elapsed<clip.impact){
      const t=clip.elapsed/clip.impact,center={x:r.width*.50,y:r.height*.43};
      for(let j=0;j<2;j++){
        const h=this.point('hero',j,combat),points=[];
        for(let k=0;k<24;k++){const f=k/23*t;points.push({x:mix(h.x,center.x,f),y:mix(h.y-h.height*.6,center.y,f)+Math.sin(f*TAU*2+j*Math.PI)*h.height*.10*Math.sin(f*Math.PI)});}
        this.line(points,j?'#a8eaff':'#e4edc1',2.2,t*.75);
      }
      this.glow(center.x,center.y,base.height*(.1+t*.30),color,t*.45);this.ring(center.x,center.y,base.height*.24*t,color,t*.7,-r.time,1);
    }
    if(['attack','interrupt'].includes(clip.action)&&clip.sourceSide==='hero'&&pose.drive>.1&&clip.elapsed<clip.impact){
      this.line([{x:actor.x-dir*actor.height*.40,y:actor.y-actor.height*.22},{x:actor.x-dir*actor.height*.15,y:actor.y-actor.height*.38}],color,1.5,.3*pose.drive);
    }
  }
  bolt(from,to,color,width=2,alpha=1,seed=0){
    const points=[],dx=to.x-from.x,dy=to.y-from.y,length=Math.hypot(dx,dy)||1;
    for(let i=0;i<=9;i++){const t=i/9,offset=i&&i<9?(noise(i+Math.floor(seed)*19)-.5)*25:0;points.push({x:mix(from.x,to.x,t)-dy/length*offset,y:mix(from.y,to.y,t)+dx/length*offset});}
    this.line(points,color,width*3,alpha*.15);this.line(points,color,width,alpha);this.line(points,'#f3fcff',width*.4,alpha*.9);
    return points;
  }
  impact(e,combat){
    const r=this.r,c=this.c,p=this.point(e.side,e.target,combat),t=e.age,life=1.25;
    if(t>=life)return;
    const color=palette[e.action]||'#e8f7e9',cx=p.x,cy=p.y-p.height*.48,u=p.height/240,hit=e.type==='hit';
    c.save();
    if(!r.reduced){
      if(hit&&t<.64){
        const fade=1-interval(t,.14,.64);this.glow(cx,cy,(e.action==='burst'?105:68)*u*easeOut(t/.09),color,.36*fade);
        if(['attack','interrupt'].includes(e.action)){
          c.save();c.translate(cx,cy);c.rotate(e.sourceSide==='hero'?-.65:.55);
          const progress=easeOut(t/.22),width=(e.guarded?30:74)*u,alpha=(1-interval(t,.10,.48));
          for(let j=0;j<3;j++){
            c.globalAlpha=alpha*(1-j*.3);c.strokeStyle=j?'#efffeb':color;c.lineWidth=(j?2:11)*u*(1-t/.8);c.beginPath();c.moveTo(-width,25*u+j*8*u);c.quadraticCurveTo(0,-24*u,width*(2*progress-1),-32*u-j*6*u);c.stroke();
          }
          c.restore();
        }else if(e.action==='spark'){
          const top={x:cx+35*u,y:cy-p.height*.69};this.bolt(top,{x:cx,y:cy+35*u},color,3*u,fade,t*18);
          for(let j=0;j<3;j++)this.bolt({x:cx,y:cy-j*12*u},{x:cx+(j%2?1:-1)*(25+j*12)*u,y:cy+(25+j*9)*u},color,1.1*u,fade*.6,j+t*12);
        }else if(e.action==='fire'){
          for(let i=0;i<8;i++){const angle=i*2.399,rad=(14+t*65)*u,px=cx+Math.cos(angle)*rad,py=cy+Math.sin(angle)*rad*.7-t*40*u;this.glow(px,py,(19-t*17)*u,i%2?'#ff754e':'#ffcf84',fade*.36);}
        }else if(e.action==='burst'||e.action==='overload'){
          const rad=(12+easeOut(t/.55)*125)*u;
          this.ring(cx,cy,rad,color,fade*.7,t*.5,.8);
          for(let j=0;j<6;j++){const a=j*TAU/6+Math.PI/6;this.line([{x:cx+Math.cos(a)*rad*.3,y:cy+Math.sin(a)*rad*.3},{x:cx+Math.cos(a)*rad,y:cy+Math.sin(a)*rad}],color,2*u,fade*.6);}
        }
        for(let i=0;i<(e.action==='burst'?28:16);i++){
          const angle=noise(i+e.target*10)*TAU,speed=(40+noise(i+51)*135)*u,dist=easeOut(t/.8)*speed;
          const x=cx+Math.cos(angle)*dist,y=cy+Math.sin(angle)*dist*.62+t*t*55*u;
          this.line([{x,y},{x:x-Math.cos(angle)*(5+noise(i+9)*13)*u,y:y-Math.sin(angle)*5*u}],i%3?color:'#fff8e1',i%3?1:2,fade*.8);
        }
        if(e.guarded)this.shield(cx,p.y,p.height,.75*fade,t);
      }
      if(e.type==='heal'||e.type==='mana'){
        const fade=1-interval(t,.45,1.15);this.ring(cx,p.y,42*u*(.7+easeOut(t/.7)*.7),color,fade*.60,t,.32);
        this.glow(cx,cy,90*u,color,.22*fade);
        for(let i=0;i<12;i++){const phase=t+i*.081,a=i*2.4+t*2.1,rad=(28+Math.sin(phase*3)*12)*u,x=cx+Math.cos(a)*rad,y=p.y-(phase%1.1)*p.height*.83;c.save();c.globalAlpha=fade*.7;c.strokeStyle=color;c.lineWidth=1.6;c.beginPath();c.moveTo(x-3*u,y);c.lineTo(x+3*u,y);c.moveTo(x,y-3*u);c.lineTo(x,y+3*u);c.stroke();c.restore();}
      }
      if(['guard','ward','anchor','shield'].includes(e.type))this.shield(cx,p.y,p.height,1-interval(t,.25,.9),t);
      if(e.type==='charge'){this.ring(cx,p.y,65*u,color,1-interval(t,.3,1.1),-t);this.glow(cx,cy,100*u,color,.24*(1-t/life));}
    }
    const alpha=1-interval(t,.7,life),pop=r.reduced?1:1+Math.sin(Math.min(t/.19,1)*Math.PI)*.22;
    const rise=r.reduced?0:26*easeOut(t/.35)+t*12;
    c.globalAlpha=alpha;c.translate(cx,cy-24-rise);c.scale(pop,pop);c.textAlign='center';c.textBaseline='middle';c.shadowColor='#04121d';c.shadowBlur=6;c.lineJoin='round';c.lineWidth=4;c.strokeStyle='#10222de8';
    const text=hit?String(e.amount):e.type==='heal'||e.type==='mana'?'+'+e.amount:({district:e.district==='cooling'?'COOLING · ARMOR RELEASED':'GLASSROOT · FINITE RESERVE',edict:e.active==='martial'?'WEAPONS SEALED':e.active==='arcane'?'SPELLS SEALED':'SEALS OPEN',guard:'GUARD',ward:'WARD',anchor:'ANCHORED',shield:`SHIELD ${e.amount}`,interrupt:'INTERRUPTED',charge:'CHARGING'})[e.type]??'';
    c.font=`600 ${hit?(e.weak?30:26):e.amount?25:13}px DM, sans-serif`;c.strokeText(text,0,0);c.fillStyle=e.weak?'#ffe2a0':color;c.fillText(text,0,0);
    if(e.weak||e.guarded||e.absorbed||e.anchored){c.font='600 9px DM, sans-serif';c.letterSpacing='1px';c.fillText(e.weak?'WEAKNESS':e.absorbed?`SHIELD −${e.absorbed}`:e.anchored?'SHARED HIT':'BLOCKED',0,-26);}
    c.restore();
  }
}
