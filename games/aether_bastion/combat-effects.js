import * as THREE from './vendor/three.module.min.js';
import {CombatBatch} from './combat-batch.js';
import {muzzlePoint} from './tower-rig.js';

const TAU = Math.PI * 2;
const add = (a,b) => a.map((n,i)=>n+b[i]);
const sub = (a,b) => a.map((n,i)=>n-b[i]);
const mul = (a,s) => a.map(n=>n*s);
const mix = (a,b,t) => a.map((n,i)=>n+(b[i]-n)*t);
const length = a => Math.hypot(...a);
const unit = a => mul(a,1/(length(a)||1));
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const point = (p,y=.38) => [p.x,p.y??y,p.z];
const clamp = n => Math.max(0,Math.min(1,n));
const ease = n => 1-(1-clamp(n))**3;
const hash = (seed,n) => {const x=Math.sin(seed*12.9898+n*78.233)*43758.5453;return x-Math.floor(x);};
const WHITE = 0xfff5db;
// Coordinates on the illustrated tower, measured from its bottom-center.
const MUZZLES = {sentry:[.24,.66],ember:[0,.82],frost:[0,.83],mortar:[.03,.79],storm:[0,.55],rail:[.24,.63],venom:[0,.72],void:[0,.64],flame:[.18,.60]};
export const COMBAT_LIMITS = Object.freeze({effects:72,verticesPerLayer:36000});
export const ATTACK_STYLES = Object.freeze({
  sentry:{flight:.18,linger:.28,color:0xffcf75},
  ember:{flight:.32,linger:.65,color:0xbb7bff},
  frost:{flight:.30,linger:.70,color:0x80e8ff},
  mortar:{flight:.50,linger:1.05,color:0xffb953},
  storm:{flight:0,linger:.36,color:0xb399ff},
  rail:{flight:0,linger:.43,color:0x72ffdc},
  venom:{flight:.34,linger:.80,color:0xbcf35e},
  void:{flight:0,linger:1.0,color:0xdf83ff},
  flame:{flight:0,linger:.46,color:0xffac4d},
});

// Visual sequences only: every hit is still resolved immediately by core.js.
// Shapes are evaluated from age and a local seed, so pause, low frame rates and
// reduced motion never alter simulation, impact positions or random gameplay.
export class WeaponEffects {
  constructor(view) {
    this.view=view;this.effects=[];this.serial=0;
    const loader=new THREE.TextureLoader();
    this.ready=new Promise(resolve=>{
      this.texture=loader.load('./assets/combat-v3.webp',()=>resolve(),undefined,()=>{this.failed=true;resolve();});
    });
    this.texture.colorSpace=THREE.SRGBColorSpace;
    this.texture.minFilter=THREE.LinearFilter;this.texture.magFilter=THREE.LinearFilter;
    this.texture.generateMipmaps=false;
    this.ink=new CombatBatch(view.scene,this.texture,false,COMBAT_LIMITS.verticesPerLayer);
    this.light=new CombatBatch(view.scene,this.texture,true,COMBAT_LIMITS.verticesPerLayer);
    this.right=[1,0,0];this.up=[0,1,0];this.normal=[0,0,1];
  }
  addEffect(kind,from,to,{level=1,hits=[],duration,flight,seed,delay=0}={}) {
    if(this.effects.length>=COMBAT_LIMITS.effects)return false;
    const style=ATTACK_STYLES[kind];
    this.effects.push({kind,from:point(from,1.25),to:point(to),hits:hits.map(p=>point(p)),level,
      age:-delay,duration:duration??(style.flight+style.linger),flight:flight??style?.flight??0,
      color:style?.color??WHITE,seed:seed??++this.serial});
    return true;
  }
  shot(event) {
    if(!ATTACK_STYLES[event.tower])return;
    // A rail's hit list follows enemy order, not distance along the shot.
    const to=event.tower==='rail'?[event.to,...event.hits].sort((a,b)=>Math.hypot(b.x-event.from.x,b.z-event.from.z)-Math.hypot(a.x-event.from.x,a.z-event.from.z))[0]:event.to;
    const entry=this.view.towerModels.get(event.pad);
    let from=event.from;
    if(entry?.muzzle){from=muzzlePoint(entry);}
    else if(entry){
      const [x,y]=MUZZLES[event.tower],art=entry.art,m=this.view.camera.matrixWorld.elements;
      const right=[m[0],m[1],m[2]],up=[m[4],m[5],m[6]],flip=art.material.map.repeat.x<0?-1:1;
      const p=add(add(point(entry.group.position,0),point(art.position,0)),add(mul(right,x*art.scale.x*flip),mul(up,(y-art.center.y)*art.scale.y)));
      from={x:p[0],y:p[1],z:p[2]};
    }
    this.addEffect(event.tower,from,to,{...event,level:event.level??entry?.level??1});
  }
  meteor(event) {this.addEffect('meteor',{x:event.x-1.4,y:7,z:event.z-.8},event,{duration:1.65,flight:.30,level:3});}
  defeat(event) {
    // Keep the defeated illustration until its incoming projectile arrives.
    // This delay is cosmetic: rewards, score and targeting already settled.
    const arrivals=this.effects.filter(e=>e.flight>e.age&&[e.to,...e.hits].some(p=>Math.hypot(p[0]-event.x,p[2]-event.z)<.04)).map(e=>e.flight-e.age);
    const delay=arrivals.length?Math.min(.5,...arrivals):0;
    this.addEffect('defeat',event,event,{duration:event.boss?1.05:.5,level:event.boss?3:1,delay:this.view.reduced?0:delay});
    return this.view.reduced?0:delay;
  }
  overdrive() {for(const entry of this.view.towerModels.values())this.addEffect('overdrive',entry.group.position,entry.group.position,{duration:.9,level:entry.level});}
  stasis() {this.addEffect('stasis',{x:0,z:0},{x:0,z:0},{duration:1.15});}
  worldStrike(event) {this.addEffect('storm',{...event,y:7},event,{hits:[event],duration:.4});}
  clearWeapons() {this.effects=[];this.ink.clear();this.light.clear();}
  updateWeapons(dt) {
    this.view.camera.updateMatrixWorld();const m=this.view.camera.matrixWorld.elements;
    this.right=[m[0],m[1],m[2]];this.up=[m[4],m[5],m[6]];this.normal=[m[8],m[9],m[10]];
    this.ink.begin();this.light.begin();
    this.effects=this.effects.filter(e=>{e.age+=dt;return e.age<e.duration;});
    for(const e of this.effects) {
      if(e.age<0)continue;
      if(this.view.reduced)this.reducedEffect(e);
      else if(ATTACK_STYLES[e.kind])this[e.kind](e);
      else if(e.kind==='meteor')this.meteorEffect(e);
      else if(e.kind==='defeat')this.defeatEffect(e);
      else if(e.kind==='overdrive')this.overdriveEffect(e);
      else if(e.kind==='stasis')this.stasisEffect(e);
    }
    this.ink.end();this.light.end();
  }
  // Tapered camera-facing ribbons, faceted shards and world-space annuli share
  // the same two buffers. Dark body facets survive on bright snow and sand.
  line(a,b,width,color,alpha=1,endWidth=width,batch=this.light) {
    const side=unit(cross(sub(b,a),this.normal));
    batch.quad(add(a,mul(side,width/2)),sub(a,mul(side,width/2)),sub(b,mul(side,endWidth/2)),add(b,mul(side,endWidth/2)),color,alpha);
  }
  shard(p,direction,size,color,alpha=1) {
    const d=unit(direction),s=unit(cross(d,this.normal));
    const tip=add(p,mul(d,size*.65)),tail=sub(p,mul(d,size*.5)),left=add(p,mul(s,size*.21)),right=sub(p,mul(s,size*.21));
    this.ink.triangle(tip,left,tail,0x253751,alpha);
    this.ink.triangle(tip,tail,right,color,alpha);
    this.light.triangle(tip,p,right,WHITE,alpha*.7);
    this.line(tail,tip,size*.035,color,alpha);
  }
  shell(p,direction) {
    const d=unit(direction),side=unit(cross(d,this.normal)),at=(x,y)=>add(p,add(mul(d,x),mul(side,y)));
    this.ink.quad(at(-.17,.085),at(-.17,-.085),at(.10,-.085),at(.10,.085),0x554d43);
    this.ink.quad(at(-.15,0),at(-.15,-.075),at(.10,-.075),at(.10,0),0xaf9a71);
    this.ink.triangle(at(.10,.085),at(.10,-.085),at(.24,0),0xe5bd75);
    this.line(at(-.04,.09),at(-.04,-.09),.045,0xffdc95,.9,.045,this.ink);
    for(const sign of [-1,1])this.ink.triangle(at(-.15,sign*.06),at(-.24,sign*.15),at(-.24,sign*.02),0xb69462);
    this.line(at(-.13,.05),at(.10,.05),.017,0xffe3a8,.7);
  }
  circle(p,radius,width,color,alpha=1,{start=0,arc=TAU,plane=false,batch=this.light,segments=32}={}) {
    const x=plane?this.right:[1,0,0],y=plane?this.up:[0,0,1];
    const at=(a,r)=>add(p,add(mul(x,Math.cos(a)*r),mul(y,Math.sin(a)*r)));
    for(let i=0;i<segments;i++){
      const a=start+arc*i/segments,b=start+arc*(i+1)/segments;
      batch.quad(at(a,radius),at(a,Math.max(0,radius-width)),at(b,Math.max(0,radius-width)),at(b,radius),color,alpha);
    }
  }
  glyph(p,radius,color,alpha,rotation=0) {
    this.circle(p,radius,.022,color,alpha,{start:rotation,arc:TAU*.88,segments:32});
    for(let i=0;i<8;i++){
      const a=rotation+i*TAU/8,at=(r,angle=a)=>add(p,[Math.cos(angle)*r,0,Math.sin(angle)*r]);
      this.line(at(radius*.78,a-.065),at(radius*.91),.026,color,alpha);
      this.line(at(radius*.91),at(radius*.78,a+.065),.026,color,alpha);
    }
  }
  stamp(cell,p,width,height,alpha=1,rotation=0,ground=false,axis=null) {
    const baseX=axis?unit(axis):ground?[1,0,0]:this.right;
    const baseY=axis?unit(cross(this.normal,baseX)):ground?[0,0,-1]:this.up;
    const x=mul(add(mul(baseX,Math.cos(rotation)),mul(baseY,Math.sin(rotation))),width/2);
    const y=mul(add(mul(baseX,-Math.sin(rotation)),mul(baseY,Math.cos(rotation))),height/2);
    // Half-texel inset keeps neighbouring atlas cells out of every quad.
    const u=(cell%3)/3,v=1-Math.floor(cell/3)/2,du=.5/1536,dv=.5/1024;
    this.ink.quad(sub(sub(p,x),y),add(sub(p,y),x),add(add(p,x),y),add(sub(p,x),y),0xffffff,alpha,
      [[u+du,v-.5+dv],[u+1/3-du,v-.5+dv],[u+1/3-du,v-dv],[u+du,v-dv]]);
  }
  plantedStamp(cell,p,width,height,alpha=1,rotation=0) {
    this.stamp(cell,add([p[0],.14,p[2]],mul(this.up,height*.42)),width,height,alpha,rotation);
  }
  flightPoint(e,t,arc=0,offset=0) {
    const p=mix(e.from,e.to,clamp(t));p[1]+=Math.sin(clamp(t)*Math.PI)*arc;
    const side=unit(cross(sub(e.to,e.from),[0,1,0]));
    return add(p,mul(side,Math.sin(clamp(t)*Math.PI)*offset));
  }
  ribbonTrail(e,t,color,width,arc=0,offset=0,twist=0) {
    let prev=this.flightPoint(e,t,arc,offset);
    for(let i=1;i<=9;i++){
      const q=Math.max(0,t-i*.024),p=this.flightPoint(e,q,arc,offset);
      if(twist){p[0]+=Math.sin(q*32+e.seed)*twist*(i/9);p[1]+=Math.cos(q*32+e.seed)*twist*(i/9);}
      this.line(prev,p,width*(1-i/10),color,(1-i/10)*.8,width*(1-i/10)*.7);prev=p;
    }
  }
  muzzle(e,color=e.color,mechanical=false) {
    const t=e.age/.16;if(t>=1)return;
    const d=unit(sub(e.to,e.from)),s=unit(cross(d,this.normal)),p=add(e.from,mul(d,.18));
    const a=(1-t)*.85;
    for(let i=0;i<4;i++){
      const angle=i*TAU/4,b=add(p,add(mul(s,Math.cos(angle)*.19),mul(this.up,Math.sin(angle)*.15)));
      this.light.triangle(p,b,add(p,mul(d,mechanical?.6:.34)),color,a);
    }
    this.line(e.from,add(e.from,mul(d,.48)),.07,WHITE,a,.008);
    if(!mechanical)this.circle(e.from,.18+t*.22,.025,color,a,{plane:true,start:t*2,arc:TAU*.8,segments:18});
  }
  fragments(e,p,t,color,count=12,power=1,inward=false) {
    const fade=(1-clamp(t))**1.5;
    for(let i=0;i<count;i++){
      const a=hash(e.seed,i)*TAU,speed=.45+hash(e.seed,i+30)*.8;
      const radius=power*speed*(inward?1-ease(t):ease(t));
      const height=inward?.15+Math.sin(a)*.08:Math.max(.025,Math.sin(t*Math.PI)*(.3+hash(e.seed,i+70)*power));
      const pos=add(p,[Math.cos(a)*radius,height,Math.sin(a)*radius]);
      const dir=inward?sub(p,pos):[Math.cos(a),.3-t,Math.sin(a)];
      this.shard(pos,dir,(.08+hash(e.seed,i+90)*.15)*power,color,fade);
      if(i%3===0)this.line(sub(pos,mul(unit(dir),.22*power)),pos,.022,color,fade);
    }
  }
  impactStar(p,color,t,size=.5,rays=6) {
    const f=1-clamp(t),s=size*(.2+ease(t));
    for(let i=0;i<rays;i++){
      const a=i*TAU/rays,d=add(mul(this.right,Math.cos(a)),mul(this.up,Math.sin(a)));
      this.line(p,add(p,mul(d,s*(i%2?.6:1))),.07*f,color,f,.002);
    }
  }
  sentry(e) {
    this.muzzle(e,e.color,true);
    if(e.age<e.flight){
      const t=e.age/e.flight,p=this.flightPoint(e,t),d=sub(e.to,e.from);
      this.ribbonTrail(e,t,e.color,.045);this.line(sub(p,mul(unit(d),.36)),p,.065,0x735126,1,.03,this.ink);
      this.shard(p,d,.29,e.color);this.line(sub(p,mul(unit(d),.36)),p,.018,WHITE);
    }else{
      const t=(e.age-e.flight)/.28;this.impactStar(e.to,e.color,t,.4,5);
      this.fragments(e,e.to,t,0xffd493,6,.6);
    }
    const t=clamp(e.age/.4),side=unit(cross(sub(e.to,e.from),[0,1,0]));
    const casing=add(e.from,add(mul(side,.15+t*.45),[0,Math.sin(t*Math.PI)*.32-t*.65,0]));
    this.shard(casing,[Math.cos(t*10),1,Math.sin(t*10)],.11,0xc3a06a,1-t);
  }
  ember(e) {
    this.muzzle(e);
    if(e.age<e.flight){
      const t=e.age/e.flight,p=this.flightPoint(e,t,.24);
      this.ribbonTrail(e,t,0x9250f4,.20,.24,0,.045);this.ribbonTrail(e,t,0xe0b2ff,.045,.24);
      this.stamp(1,p,.58,.70,.9,-.2+t*.4);this.shard(p,sub(e.to,e.from),.27,0xe2c0ff);
      for(let i=0;i<3;i++){const a=t*11+i*TAU/3;this.shard(add(p,[Math.cos(a)*.18,Math.sin(a)*.17,0]),[Math.sin(a),1,Math.cos(a)],.11,e.color);}
    }else{
      const t=(e.age-e.flight)/.65,f=1-t,p=add(e.to,[0,.2,0]);
      this.plantedStamp(1,p,1.25*ease(t*5),1.45*(.6+ease(t)*.5),f*.95,t*.35);
      this.glyph([p[0],.14,p[2]],.45+ease(t)*.4,e.color,f*.75,-t*.6);
      this.circle(p,.15+ease(t)*.55,.035,0xe5bdff,f*.6,{plane:true,start:t*2,arc:TAU*.72});
      this.fragments(e,e.to,t,e.color,9,.8);
    }
  }
  frost(e) {
    this.muzzle(e);
    if(e.age<e.flight){
      const t=e.age/e.flight;
      for(let i=-1;i<=1;i++){
        const p=this.flightPoint(e,t,.2,i*.18),d=sub(this.flightPoint(e,Math.min(1,t+.04),.2,i*.18),p);
        this.ribbonTrail(e,t,e.color,i===0?.07:.035,.2,i*.18);
        this.shard(p,length(d)>.001?d:sub(e.to,e.from),i===0?.48:.25,e.color);
      }
    }else{
      const t=(e.age-e.flight)/.7,f=1-t,p=[e.to[0],.15,e.to[2]],r=.2+ease(t)*.63;
      this.plantedStamp(2,e.to,.9+ease(t)*.5,1.15,f*.65);
      for(let i=0;i<6;i++){
        const a=i*TAU/6,tip=add(p,[Math.cos(a)*r,0,Math.sin(a)*r]);
        this.line(p,tip,.025,0xc5f7ff,f);
        for(const sign of [-1,1])this.line(mix(p,tip,.66),add(mix(p,tip,.4),[Math.cos(a+sign*.7)*r*.4,0,Math.sin(a+sign*.7)*r*.4]),.018,e.color,f);
        this.shard(add(p,[Math.cos(a)*r*.55,.18+Math.sin(t*Math.PI)*.2,Math.sin(a)*r*.55]),[Math.cos(a)*.4,1,Math.sin(a)*.4],.3*f+.1,e.color,f);
      }
      this.fragments(e,e.to,t,0x8deaff,8,.75);
    }
  }
  mortar(e) {
    this.muzzle(e,0xffcd7b,true);
    if(e.age<e.flight){
      const t=e.age/e.flight,p=this.flightPoint(e,t,1.7),d=sub(this.flightPoint(e,Math.min(.999,t+.025),1.7),p);
      this.ribbonTrail(e,t,0xa29a8c,.11,1.7);this.ribbonTrail(e,t,0xffaa44,.028,1.7);
      this.shell(p,d);
      const fuse=add(p,[0,.13,0]);this.impactStar(fuse,0xffdc9d,(e.age*6)%1,.16,4);
    }else this.explosion(e,(e.age-e.flight)/1.05,1.05+(e.level-1)*.10);
  }
  explosion(e,t,power) {
    const p=e.to,ground=[p[0],.13,p[2]],fade=(1-t)**1.3,blast=ease(t*4);
    // Scorched core, torn pressure front, rising flame crown and heavy debris
    // have different lifetimes; no single expanding luminous ball.
    this.circle(ground,power*(.35+blast*.45),power,0x261f2c,fade*.42,{batch:this.ink,segments:20});
    const height=power*(.4+blast*1.6);
    this.plantedStamp(0,p,power*(.55+blast*1.25),height,fade);
    if(t<.4)this.impactStar(add(p,[0,.1,0]),WHITE,t/.4,power*.85,9);
    for(let i=0;i<3;i++){
      const r=power*(.2+ease(t)*1.08+i*.1);
      this.circle(ground,r,(.07-i*.018)*power, i?0xd1ab79:0xffd9a1,fade*(i?.3:.75),{start:i*2.1+t*.3,arc:TAU*.29,segments:14});
    }
    this.fragments(e,p,t,0xe5aa66,14,power*1.2);
    for(let i=0;i<8;i++){
      const a=i*TAU/8+hash(e.seed,i)*.2,d=[Math.cos(a),.05,Math.sin(a)],start=add(ground,mul(d,power*(.3+ease(t)*.5)));
      this.line(start,add(start,mul(d,power*(.2+ease(t)*.4))),.055*fade,0xe6be83,fade*.6,.005);
    }
  }
  lightningPath(e,a,b,index,alpha) {
    const direction=sub(b,a),side=unit(cross(direction,this.normal)),segments=9;
    let prev=a;
    const flicker=Math.floor(e.age/.065),seed=e.seed+index*83+flicker*13;
    for(let i=1;i<=segments;i++){
      const t=i/segments,offset=i===segments?0:(hash(seed,i)-.5)*.48;
      const p=add(mix(a,b,t),mul(side,offset));
      this.line(prev,p,.14,e.color,alpha*.16);this.line(prev,p,.052,e.color,alpha*.7);
      this.line(prev,p,.017,0xf5edff,alpha);
      if(i===3||i===6){
        const fork=add(p,add(mul(side,(hash(seed,i+10)>.5?1:-1)*.35),mul(unit(direction),.32)));
        this.line(p,fork,.022,e.color,alpha*.65,.008);
        this.line(fork,add(fork,mul(unit(direction),.2)),.009,0xe5d6ff,alpha*.5,.001);
      }
      prev=p;
    }
  }
  storm(e) {
    this.muzzle(e);
    let prev=e.from;const targets=e.hits.length?e.hits:[e.to],t=e.age/e.duration;
    for(const [i,p] of targets.entries()){
      this.lightningPath(e,prev,p,i,(1-t)**.7);
      this.impactStar(p,0xe8d7ff,t,.35,5);
      this.circle([p[0],.14,p[2]],.16+ease(t)*.28,.025,e.color,1-t,{start:t*3,arc:TAU*.7,segments:16});
      prev=p;
    }
  }
  rail(e) {
    const t=e.age/e.duration,f=(1-t)**1.4,d=unit(sub(e.to,e.from)),side=unit(cross(d,this.normal)),dist=length(sub(e.to,e.from));
    const end=add(e.to,mul(d,.3));
    this.line(e.from,end,.24*(1-t),0x24bdb1,f*.18,.09);
    this.line(e.from,end,.085,0x6cf9d9,f*.85,.038);
    this.line(e.from,end,.024,0xe9fff1,f,.005);
    this.shard(end,d,.42*(1-t),0xafffe6,f);
    // Two counter-wound wake ribbons reveal the length of the piercing shot.
    for(const sign of [-1,1]){
      let prev=e.from;
      for(let i=1;i<=30;i++){
        const u=i/30,a=u*TAU*2.3-t*8,p=add(mix(e.from,e.to,u),add(mul(side,Math.cos(a)*.12*sign),mul(this.up,Math.sin(a)*.10*sign)));
        this.line(prev,p,.017,0x8cfbdf,f*.6);prev=p;
      }
    }
    for(let i=0;i<3;i++){
      const p=add(e.from,mul(d,dist*(.14+i*.28))),r=.1+t*.33;
      this.circle(p,r,.025,0xb1ffe5,f*.7,{plane:true,start:i+t*2,arc:TAU*.68,segments:18});
    }
    this.impactStar(e.from,WHITE,t,.4,4);
    for(const p of e.hits.length?e.hits:[e.to])this.impactStar(p,0x93ffe4,t,.4,4);
  }
  venom(e) {
    this.muzzle(e);
    if(e.age<e.flight){
      const t=e.age/e.flight;
      for(let i=-1;i<=1;i++){
        const p=this.flightPoint(e,t,.45,i*.22),d=sub(e.to,e.from);
        this.ribbonTrail(e,t,i===0?0xd4ff86:0x83b841,.055,.45,i*.22,.035);
        this.shard(p,d,i===0?.30:.20,e.color);
      }
    }else{
      const t=(e.age-e.flight)/.8,f=1-t,p=[e.to[0],.145,e.to[2]];
      for(let i=0;i<7;i++){
        const a=i*TAU/7,r=.33+hash(e.seed,i)*.15,q=add(p,[Math.cos(a)*r,0,Math.sin(a)*r]);
        this.circle(q,(.15+ease(t)*.13),.4,0x3c7028,f*.4,{batch:this.ink,segments:10});
        this.circle(q,(.15+ease(t)*.13),.014,0xb8f56a,f*.6,{start:a,arc:Math.PI,segments:8});
      }
      this.plantedStamp(3,e.to,1.25,1.1,f*.9,-t*.15);
      this.fragments(e,e.to,t,0xc9ed66,10,.8);
    }
  }
  void(e) {
    const t=e.age/e.duration,f=Math.sin(Math.PI*clamp(t))**.5,p=[e.to[0],.20,e.to[2]],r=.32+Math.sin(t*Math.PI)*.5;
    if(t<.25){this.line(e.from,e.to,.022,e.color,(1-t*4)*.5);this.muzzle(e);}
    this.circle(p,r*.58,r,0x160f29,f*.95,{batch:this.ink,segments:40});
    this.stamp(5,add(p,[0,.025,0]),r*2.9,r*2.9,f*.92,t*1.7,true);
    this.circle(add(p,[0,.03,0]),r*.6,.025,0xf0b1ff,f,{start:t*2,arc:TAU*.92});
    this.glyph([p[0],.14,p[2]],1.0-t*.32,0xbf71e9,f*.7,-t*.75);
    for(let arm=0;arm<3;arm++){
      let prev=null;
      for(let j=0;j<=20;j++){
        const u=j/20,a=arm*TAU/3+u*3.5-t*4,rad=.13+u*.8*(1-t*.3),q=add(p,[Math.cos(a)*rad,.08*(1-u),Math.sin(a)*rad]);
        if(prev)this.line(prev,q,.012+u*.025,e.color,f*(1-u*.6));prev=q;
      }
    }
    this.fragments(e,p,t,0xd0a0ec,11,1.1,true);
  }
  flame(e) {
    const t=e.age/e.duration,f=Math.sin(Math.PI*clamp(t))**.55,d=sub(e.to,e.from),side=unit(cross(d,[0,1,0]));
    const reach=.65+ease(t*3)*.35,end=add(e.from,mul(d,reach));
    for(let i=0;i<3;i++){
      const start=add(e.from,mul(side,(i-1)*.04)),tip=add(end,mul(side,(i-1)*(.15+t*.15))),axis=sub(tip,start);
      const center=mix(start,tip,.5);
      this.stamp(4,center,length(axis)*1.22,(.52+i*.12)*(1+t*.25),f*(i===1?.85:.45),Math.sin(t*9+i)*.045,false,axis);
    }
    this.line(e.from,mix(e.from,end,.55),.065,0xffecb0,f*.9,.003);
    for(let i=0;i<11;i++){
      const u=(t*1.7+hash(e.seed,i))%1,p=add(mix(e.from,end,u),add(mul(side,(hash(e.seed,i+30)-.5)*u*.6),[0,Math.sin(u*Math.PI)*.25,0]));
      this.line(sub(p,mul(unit(d),.10)),p,.022,0xffd480,f*(1-u),.003);
    }
    this.plantedStamp(0,end,.7,.85,f*.5,t*.2);
  }
  meteorEffect(e) {
    if(e.age<e.flight){
      const t=e.age/e.flight,p=mix(e.from,e.to,t),d=unit(sub(e.to,e.from));
      const tail=sub(p,mul(d,1.4));this.stamp(4,mix(tail,p,.5),1.9,.7,1,Math.PI,false,d);
      this.shard(p,d,.65,0xffe6b1);this.ribbonTrail(e,t,0xffab56,.14);
    }else this.explosion(e,(e.age-e.flight)/(e.duration-e.flight),2.25);
  }
  defeatEffect(e) {
    const t=e.age/e.duration,p=add(e.to,[0,.12,0]),power=e.level===3?1.7:.6;
    this.fragments(e,p,t,e.level===3?0xffd792:0xb5a3d1,e.level===3?22:8,power);
    this.circle([p[0],.14,p[2]],.1+ease(t)*power*.65,.027,0xb5a5cf,(1-t)*.45,{start:t,arc:TAU*.75,segments:18});
  }
  overdriveEffect(e) {
    const t=e.age/e.duration,f=1-t,p=[e.to[0],.15+t*.9,e.to[2]];
    this.glyph(p,.5+t*.1,0xffda91,f,t);
    for(let i=0;i<4;i++){
      const a=i*TAU/4+t,position=add(p,[Math.cos(a)*.42,.2,Math.sin(a)*.42]);
      this.shard(position,[0,1,0],.22,0xffdf9a,f);
    }
  }
  stasisEffect(e) {
    const t=e.age/e.duration,r=ease(t)*8,f=1-t;
    this.glyph([0,.14,0],r,0xa9e8ff,f*.4,0);
    for(const entry of this.view.enemySprites.values()){
      const p=point(entry.art.position,.35);
      this.circle(p,.35,.017,0xb2efff,f*.65,{plane:true,segments:6});
      for(let i=0;i<3;i++)this.shard(add(p,[Math.cos(i*TAU/3)*.2,.15,Math.sin(i*TAU/3)*.2]),[0,1,0],.18,0xa0e7ff,f);
    }
  }
  reducedEffect(e) {
    const alpha=.42*(1-e.age/e.duration),p=[e.to[0],.16,e.to[2]];
    if(e.kind==='defeat')return;
    if(e.kind==='stasis'){this.circle(p,5,.02,0xa9e8ff,alpha,{segments:32});return;}
    if(e.kind==='overdrive'){this.glyph(p,.55,0xffd590,alpha);return;}
    const cells={ember:1,frost:2,mortar:0,meteor:0,venom:3,void:5,flame:4};
    if(e.kind in cells)this.stamp(cells[e.kind],e.to,e.kind==='meteor'?1.7:.8,e.kind==='meteor'?1.7:.8,alpha,0,e.kind==='void');
    if(e.kind==='storm'){let from=e.from;for(const target of e.hits.length?e.hits:[e.to]){this.line(from,target,.025,e.color,alpha);from=target;}}
    else if(e.kind!=='meteor')this.line(e.from,e.to,.025,e.color,alpha);
    this.shard(e.to,sub(e.to,e.from),.18,e.color,alpha);
  }
}
