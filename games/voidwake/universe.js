import { paintScene } from './art.js';
import { fieldState } from './cosmos.js';
import { travelSpeed, maxHull } from './core.js';
import { ENEMIES } from './content.js';
const TAU=Math.PI*2,mod=(v,n)=>(v%n+n)%n;
function glow(c,x,y,r,color,alpha=.25){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color+'00');c.save();c.globalAlpha=alpha;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore();}
function ring(c,x,y,rx,ry,angle,color,width=1,start=0,end=TAU){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.ellipse(x,y,rx,ry,angle,start,end);c.stroke();}

// Transient presentation only. Never mutates simulation state or its RNG.
export class UniverseScene {
  constructor(){this.time=0;this.last=null;this.speed=0;this.distance=0;this.fx=[];this.previousEncounter=null;this.stars=Array.from({length:300},(_,i)=>({x:(i*7919%1009)/1009,y:(i*3571%997)/997,z:.2+(i%13)/8,phase:i*1.731}));}
  update(s,now,running,reduced,rate=1){
    const dt=this.last===null?0:Math.min(.05,Math.max(0,now-this.last));this.last=now;
    const moving=s.travel&&!s.encounter&&!s.director.crisis&&s.status==='playing';
    const target=moving?Math.min(5,travelSpeed(s)*Math.sqrt(rate)):0;
    if(running){this.time+=dt;this.speed+=(target-this.speed)*(1-Math.exp(-dt*2.8));this.distance+=dt*(4+this.speed*165);}
    if(reduced)this.speed=0;
    this.fx=this.fx.filter(f=>this.time-f.start<2.4);
    if(s.encounter)this.previousEncounter=s.encounter.kind;
    this.field=fieldState(s);this.reduced=reduced;
  }
  queue(type,data={}){if(['laser','hit','missile','victory','arrival','escape','ability','sector'].includes(type)){this.fx.push({type,data,start:this.time,enemy:type==='hit'?(data.enemy??null):this.previousEncounter});this.fx=this.fx.slice(-40);}}
  background(c,w,h,s){
    const t=this.reduced?0:this.time,f=this.field,portrait=w<600,short=h<340;
    const approach=this.reduced?1:s.travel?.progress??1;
    const x=w*((portrait?.75:.80)+(1-approach)*.13),y=h*(portrait?.23:short?.25:.29),r=Math.min(portrait?w*.49:w*.28,h*(short?.78:.62))*(.5+approach*.5);
    const size=r*2;
    c.save();
    glow(c,x,y,r*1.8,f.color,.13);
    // A secondary world and distant galaxy establish scale behind the main body.
    c.globalAlpha=.36;paintScene(c,'cosmos:galaxy',w*.14,h*.23,Math.min(w*.32,320));
    c.globalAlpha=.52;paintScene(c,'cosmos:'+(['moon','gasgiant','binary','shattered'][(s.seed+s.sector)%4]),w*.66,h*.68,Math.min(w*.18,165));c.globalAlpha=1;
    // Composite artwork has a soft radial mask, so its edge dissolves into space.
    c.save();c.translate(x,y);c.rotate(f.id==='blackhole'?-Math.PI*.06:f.id==='nebula'?Math.sin(t*.025)*.07:0);
    c.globalAlpha=f.id==='sanctuary'?.92:.95;paintScene(c,'cosmos:'+f.art,0,0,size);c.restore();
    c.save();c.globalCompositeOperation='screen';
    if(f.id==='blackhole'){
      for(let i=0;i<6;i++){const a=t*(.16+i*.018)+i*.83;ring(c,x,y,r*(.25+i*.044),r*(.075+i*.016),-.12,`rgba(255,${150+i*12},90,${.28-i*.028})`,1.5,a,a+1.7);}
      for(let i=0;i<40;i++){const a=i*2.399+t*(.22+(i%5)*.04),rx=r*(.28+(i%9)*.023);c.fillStyle=i%3?'#ffbf78':'#fff0d0';c.globalAlpha=.18+(i%5)*.08;c.beginPath();c.arc(x+Math.cos(a)*rx,y+Math.sin(a)*rx*.32,1+(i%3)*.6,0,TAU);c.fill();}c.globalAlpha=1;
      ring(c,x,y,r*.17,r*.17,0,'#fff0c54d',1.2);if(f.burst)ring(c,x,y,r*.48,r*.16,-.12,'#ffb76f60',3);
    }else if(f.id==='pulsar'){
      const a=this.reduced?-.9:-.9+Math.sin(t*.19)*.65;
      c.save();c.translate(x,y);c.rotate(a);const g=c.createLinearGradient(0,0,0,-h*1.3);g.addColorStop(0,'#e1fbff99');g.addColorStop(.4,'#7ddfff22');g.addColorStop(1,'#7ddfff00');c.fillStyle=g;
      for(const sign of [1,-1]){c.save();c.scale(1,sign);c.beginPath();c.moveTo(-r*.018,0);c.lineTo(-r*.27,-h*1.3);c.lineTo(r*.27,-h*1.3);c.lineTo(r*.018,0);c.fill();c.restore();}c.restore();
      glow(c,x,y,r*.24,'#9de8ff',.25+Math.sin(t*2)*.08);
    }else if(f.id==='solar'){
      for(let i=0;i<9;i++){const a=i*.8+t*.035,rr=r*(.27+Math.sin(t*.4+i)*.012),px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;ring(c,px,py,r*.09,r*.035,a,'#ffba6c50',2,i*.4,i*.4+4.3);}
      glow(c,x,y,r*.48,'#ff9b48',.12+Math.sin(t*.6)*.04);
    }else if(f.id==='nebula'||f.id==='nursery'){
      for(let i=0;i<18;i++){const a=i*2.399+t*.018,rr=r*(.12+(i%6)*.07),px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr*.7;glow(c,px,py,r*.075,f.color,.12+.06*Math.sin(t+i));}
      if(f.burst&&f.id==='nebula'){c.strokeStyle='#d8bcff66';c.lineWidth=1;c.beginPath();for(let i=0;i<13;i++){const px=x-r*.4+i*r*.065,py=y+Math.sin(i*8+Math.floor(t*2))*r*.10;i?c.lineTo(px,py):c.moveTo(px,py);}c.stroke();}
    }else if(f.id==='supernova'){
      for(let i=0;i<3;i++){const p=mod(t*.035+i/3,1);c.globalAlpha=(1-p)*.3;ring(c,x,y,r*(.22+p*.5),r*(.2+p*.44),-.2,'#ffb9a6',1.5);}c.globalAlpha=1;
    }else{
      ring(c,x,y,r*.46,r*.16,-.4,'#b7ddff28',1);
      c.globalAlpha=.85;paintScene(c,'cosmos:moon',x+Math.cos(t*.045)*r*.55,y+Math.sin(t*.045)*r*.21,r*.28);c.globalAlpha=1;
    }
    if(f.burst&&f.pressure>0){
      const p=(f.phase-(f.period-f.duration))/f.duration,front=this.reduced?.5:p;
      c.globalAlpha=.18;ring(c,x,y,r*(.4+front*2.2),r*(.35+front*1.9),-.18,f.color,12);c.globalAlpha=.35;ring(c,x,y,r*(.42+front*2.2),r*(.37+front*1.9),-.18,f.color,1.5);
    }
    c.restore();
    // Separate star depths travel at different speeds. Motion integrates velocity,
    // avoiding position jumps when engines stop, boost, or leave hyperspace.
    for(const st of this.stars){const drift=this.reduced?0:this.distance*st.z,px=mod(st.x*(w+180)-drift,w+180)-90,py=st.y*h;const len=this.reduced?0:this.speed*this.speed*st.z*13;
      c.globalAlpha=.22+st.z*.23;c.strokeStyle=st.z>1.35?'#d7f5ff':'#7db2d0';c.lineWidth=st.z>1.3?1.6:.7;c.beginPath();c.moveTo(px,py);c.lineTo(px+Math.max(1,len),py);c.stroke();
    }c.globalAlpha=1;
    if(this.speed>.45&&!this.reduced){
      c.save();c.globalCompositeOperation='screen';for(let i=0;i<7;i++){const p=mod(this.distance*.001+i/7,1),yy=h*(.12+i*.128);const g=c.createLinearGradient(w*(1-p)-140,yy,w*(1-p)+140,yy);g.addColorStop(0,'#7fdcff00');g.addColorStop(.7,'#a9eaff22');g.addColorStop(1,'#d9faff00');c.fillStyle=g;c.fillRect(w*(1-p)-140,yy,280,1);}c.restore();
    }
    // Civilian traffic, comet flybys, and drifting salvage continue even at rest.
    for(let i=0;i<3;i++){const p=mod(t*(.009+i*.003)+(this.reduced?0:this.distance*.00012)+i*.31+(s.seed%31)/31,1),px=w*(1.15-p*1.3),py=h*(.18+i*.18)+Math.sin(t*.08+i)*h*.025;const traffic=f.id==='sanctuary';
      c.save();c.globalAlpha=traffic?.68:.42;c.globalCompositeOperation='screen';c.translate(px,py);c.rotate(traffic?Math.PI:-.25);paintScene(c,traffic?'cosmos:'+(i%2?'scout':'freighter'):'cosmos:'+(i===0?'comet':'asteroids'),0,0,traffic?58+i*18:42+i*22);c.restore();
    }
    c.restore();
  }
  foreground(c,w,h,s,player,enemy,scale){
    const t=this.reduced?0:this.time,f=this.field;
    c.save();
    if(s.encounter){
      this.enemyPosition={...enemy};
      const spec=ENEMIES[s.encounter.kind],e=s.encounter;
      const charge=e.phase==='combat'?Math.max(0,1-e.enemyClock/spec.interval):0;
      c.globalAlpha=.55;c.setLineDash([8,12]);ring(c,enemy.x,enemy.y,Math.min(w*.13,112),Math.min(w*.13,112),t*.1,spec.color,1.2);c.setLineDash([]);c.globalAlpha=1;
      if(charge>.4){glow(c,enemy.x,enemy.y,22+charge*35,spec.color,charge*.5);ring(c,enemy.x,enemy.y,16+charge*28,16+charge*28,0,spec.color,2,-Math.PI/2,-Math.PI/2+TAU*charge);}
    }
    if(f.exposed&&f.burst){
      const protectedShip=s.shield>0||s.ops.brace>0;
      for(let i=0;i<3;i++){const a=(this.reduced?0:t*.35)+i*1.7;ring(c,player.x,player.y,300*scale,190*scale,0,protectedShip?'#a6e7ff66':'#ff9c7966',2,a,a+.55);}
    }
    const crisis=s.director.crisis;
    if(crisis){const urgency=1-crisis.remaining/crisis.total;ring(c,player.x,player.y,Math.max(45,270*scale),Math.max(40,180*scale),0,'#ffbc8270',2,-Math.PI/2,-Math.PI/2+TAU*urgency);}
    for(const fx of this.fx){
      const age=this.time-fx.start,p=this.reduced?.3:age/2.4;
      const foe=ENEMIES[fx.enemy]?.color||'#ffb27c';
      if(fx.type==='laser'||fx.type==='hit'||fx.type==='missile'){
        const life=fx.type==='missile'?.8:.48;if(age>life)continue;
        const incoming=fx.type==='hit',a=incoming?enemy:{x:player.x+210*scale,y:player.y-84*scale},b=incoming?player:enemy,color=incoming?foe:fx.type==='missile'?'#ffcf8b':'#adf1ff';
        if(incoming&&!fx.enemy){glow(c,player.x,player.y,55,foe,.3*(1-age/life));continue;}
        c.globalAlpha=1-age/life;c.strokeStyle=color;c.fillStyle=color;c.lineWidth=fx.type==='missile'?4:2;c.shadowColor=color;c.shadowBlur=12;
        const count=incoming&&fx.enemy==='swarm'?5:incoming&&fx.enemy==='raider'?3:1;
        for(let i=0;i<count;i++){const off=(i-(count-1)/2)*9;
          c.beginPath();c.moveTo(a.x,a.y+off);
          if(incoming&&fx.enemy==='leech')c.bezierCurveTo(a.x-80,a.y+80+off,b.x+100,b.y-55,b.x,b.y);
          else if(fx.type==='missile'){const q=this.reduced?1:Math.min(1,age/.35),mx=a.x+(b.x-a.x)*q,my=a.y+(b.y-a.y)*q-Math.sin(q*Math.PI)*55;c.moveTo(mx-20,my);c.lineTo(mx,my);}
          else c.lineTo(b.x,b.y+off);c.stroke();
        }
        c.shadowBlur=0;
        if(age>.08){glow(c,b.x,b.y,25+age*45,color,.6*(1-age/life));if(incoming&&s.shield>0)ring(c,player.x,player.y,300*scale,190*scale,0,'#b5f1ffcc',3,-1.1,1.1);}
      }else if(fx.type==='victory'){
        const px=this.enemyPosition?.x??enemy.x,py=this.enemyPosition?.y??enemy.y;glow(c,px,py,30+p*170,'#ffb778',(1-p)*.65);ring(c,px,py,15+p*180,15+p*130,0,`rgba(255,204,151,${(1-p)*.8})`,2);
        if(!this.reduced)for(let i=0;i<28;i++){const a=i*2.399;c.globalAlpha=1-p;c.fillStyle=i%3?'#ffc98b':'#c1e8ff';c.fillRect(px+Math.cos(a)*p*210,py+Math.sin(a)*p*160,3+2*(1-p),2);}c.globalAlpha=1;
      }else if(['arrival','escape','sector'].includes(fx.type)&&!this.reduced){c.globalAlpha=(1-p)*.5;ring(c,player.x,player.y,20+p*320,20+p*170,0,'#9feaff',2);c.globalAlpha=1;}
    }
    c.shadowBlur=0;c.globalAlpha=1;
    const danger=s.encounter||crisis||s.hull<maxHull(s)*.35||f.exposed&&f.burst;
    if(danger){const color=s.encounter||s.hull<maxHull(s)*.35?'#ff6854':f.color;const g=c.createRadialGradient(w*.5,h*.45,h*.12,w*.5,h*.45,Math.max(w,h)*.63);g.addColorStop(0,color+'00');g.addColorStop(.55,color+'00');g.addColorStop(1,color+'65');c.fillStyle=g;c.fillRect(0,0,w,h);}
    c.restore();
  }
}
