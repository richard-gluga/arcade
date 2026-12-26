import * as T from './vendor/three/three.js';
import {RAMBLES,PALS,meadowEvent} from './life.js';
// Fixed pools: no texture or mesh allocation during flight. Rules own every reward.
export class ColonyLifeScene {
 constructor(scene,{orb,cylinder,line,bake,material,makeBee}){
  this.root=new T.Group();scene.add(this.root);this.buildings=[];
  const label=(parent,text,color='#354b45')=>{const c=document.createElement('canvas');c.width=512;c.height=96;const ctx=c.getContext('2d');ctx.fillStyle='#fff9e8';ctx.beginPath();ctx.roundRect(4,4,504,88,32);ctx.fill();ctx.fillStyle=color;ctx.font='bold 34px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,48);const texture=new T.CanvasTexture(c),sprite=new T.Sprite(new T.SpriteMaterial({map:texture,transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false}));sprite.scale.set(4.5,.85,1);sprite.position.y=3.3;sprite.renderOrder=12;parent.add(sprite);return sprite;};
  const ring=(parent,color,size=1.2)=>{const m=new T.Mesh(new T.TorusGeometry(size,.075,8,32),new T.MeshBasicMaterial({color,transparent:true,opacity:.8,depthWrite:false}));parent.add(m);return m;};
  for(const [i,key]of ['nursery','kitchen','tunnels'].entries()){
   const g=new T.Group();this.root.add(g);g.position.set([-9,-6,-1][i],0,[5,-3,-1][i]);this.buildings.push({key,g});
   if(i===0){for(const x of [-1,1]){const edge=cylinder(g,0xc79d66,x,.2,0,.15,.15,2.5);edge.rotation.x=Math.PI/2;}for(let j=0;j<6;j++){const x=j%3-.9,z=Math.floor(j/3)-.5;cylinder(g,0x749858,x,.5,z,.035,.035,.8);for(let k=0;k<5;k++)orb(g,[0xffd780,0xf5b8d0,0xbcb5ee][j%3],x+Math.cos(k*1.26)*.2,.95,z+Math.sin(k*1.26)*.2,.18,.07,.18);orb(g,0xe9b452,x,1,z,.1);}}
   if(i===1){orb(g,0xe9b784,0,.9,0,1,.8,.8);cylinder(g,0x778e73,0,1.65,0,.6,.75,.2);orb(g,0xf1dca6,0,1.85,0,.18);const handle=ring(g,0xc59462,.6);handle.position.set(.75,1.1,0);line(g,[[-.6,1,0],[-1.2,1.2,0],[-1.4,1.55,0]],0xeac499,.17);for(let j=0;j<3;j++)orb(g,0xffedb7,.6+j*.3,.35,1.1,.2,.1,.18);}
   if(i===2){const arch=ring(g,0xc6a0cc,1);arch.position.y=1.1;orb(g,0x626c77,0,1.1,-.1,.8,1,.12);for(let j=0;j<7;j++)orb(g,j%2?0xeccfe6:0xbcd2a6,Math.cos(j*Math.PI/6)*1.1,1.1+Math.sin(j*Math.PI/6)*1.1,.05,.25,.2,.15);}
   bake(g);label(g,['✿ NURSERY','✿ KITCHEN','↗ PETAL TUNNEL'][i]);
  }
  this.satchels=Array.from({length:4},(_,i)=>{const g=new T.Group();this.root.add(g);orb(g,i===3?0xfbd579:0xd7b480,0,1.2,0,.45,.5,.4);orb(g,0x8eab77,0,1.6,0,.45,.12,.42);line(g,[[-.25,1.6,0],[-.25,2,0],[.25,2,0],[.25,1.6,0]],0x75916e,.06);const halo=ring(g,i===3?0xffd46d:0xe6efb1);halo.rotation.x=-Math.PI/2;halo.position.y=.12;bake(g,[halo]);label(g,i===3?'✦ GOLDEN DETOUR':`✿ SATCHEL ${i+1}`);return {g,halo};});
  this.hoops=Array.from({length:6},(_,i)=>{const g=new T.Group();this.root.add(g);const hoop=ring(g,[0xf0aaab,0xf7d28b,0xe8e6a5,0xb7ddaa,0xa3d8df,0xc8b4e9][i],1.5);hoop.position.y=2;for(let j=0;j<5;j++){const b=orb(g,0xffe6a2,Math.cos(j*1.26)*1.7,2+Math.sin(j*1.26)*1.7,0,.075);b.material=new T.MeshBasicMaterial({color:0xffedaa});}return {g,hoop};});
  this.rainbow=new T.Group();this.root.add(this.rainbow);for(let j=0;j<5;j++){const arc=new T.Mesh(new T.TorusGeometry(2.8+j*.22,.12,7,36,Math.PI),new T.MeshBasicMaterial({color:[0xf3b0c3,0xe2c0ef,0xb1dbe5,0xc8e5ac,0xffdfa3][j],transparent:true,opacity:.65}));this.rainbow.add(arc);}
  this.trader=new T.Group();this.root.add(this.trader);orb(this.trader,0x728e9c,0,.7,0,.65,.55,.85);orb(this.trader,0x90b2ad,0,.75,.7,.4);for(const x of [-.17,.17]){orb(this.trader,0x353d45,x,.9,1.02,.07);line(this.trader,[[x,1,.75],[x*2,1.4,.8]],0x686e69,.025);}cylinder(this.trader,0xc7a874,0,1.24,.6,.5,.5,.09);cylinder(this.trader,0xdfc08a,0,1.38,.6,.27,.35,.27);orb(this.trader,0xcda575,0,.5,-1.4,.7,.3,.5);for(const x of [-.7,.7])for(const z of [-1.1,-1.7]){const wheel=cylinder(this.trader,0x7d6c57,x,.3,z,.2,.2,.12);wheel.rotation.z=Math.PI/2;}for(let j=0;j<4;j++)orb(this.trader,0xc6d791,(j%2-.5)*.5,.9,-1.4+Math.floor(j/2)*.2,.21,.3,.18);bake(this.trader);label(this.trader,'♥ PIP · SEED TRADER');
  this.companion=makeBee('worker');this.companion.scale.setScalar(.65);this.root.add(this.companion);this.friendLabels=PALS.map(pal=>{const badge=label(this.companion,'♥ '+pal.name.toUpperCase());badge.scale.set(3.6,.7,1);badge.position.y=2;return badge;});
 }
 render(s,{home,time,reducedMotion}){
  const l=s.life,r=s.run;this.root.visible=!home&&!!r;if(!this.root.visible)return;
  for(const b of this.buildings)b.g.visible=l.buildings[b.key];
  this.satchels.forEach(({g,halo},i)=>{g.visible=!!l.trip&&(i===3?l.trip.stops===3&&!l.trip.detour:i>=l.trip.stops);if(!g.visible)return;const q=RAMBLES[l.trip.route],p=i===3?q.detour:q.stops[i];g.position.set(p.x,reducedMotion?0:Math.sin(time*2+i)*.1,p.z);halo.material.opacity=.5+(reducedMotion?0:Math.sin(time*3)*.2);});
  const e=meadowEvent(s);this.hoops.forEach(({g,hoop},i)=>{g.visible=!!e&&!e.done&&e.kind!=='trader'&&i<e.points.length&&i>=e.step;if(g.visible){const p=e.points[i];g.position.set(p.x,0,p.z);g.rotation.y=e.kind==='fireflies'?.5:0;g.scale.setScalar(i===e.step?1:.6);hoop.material.opacity=i===e.step?.9:.45;}});
  this.rainbow.visible=e?.kind==='rainbow'&&!e.done;if(this.rainbow.visible){const p=e.points.at(-1);this.rainbow.position.set(p.x,1,p.z);}
  this.trader.visible=e?.kind==='trader'&&!e.done;if(this.trader.visible){const p=e.points[0];this.trader.position.set(p.x,reducedMotion?0:Math.sin(time*2)*.04,p.z);}
  this.friendLabels.forEach((badge,i)=>badge.visible=i===l.companion);this.companion.visible=l.companion>=0;if(this.companion.visible){const angle=time*.6;this.companion.position.set(r.x+Math.cos(angle)*1.8,2+Math.sin(time*3)*.15,r.z+Math.sin(angle)*1.4);this.companion.rotation.y=-angle;this.companion.userData.wings.forEach((w,j)=>w.rotation.z=(j?1:-1)*(.4+(reducedMotion?0:Math.sin(time*35)*.35)));}
 }
 inspect(){return {buildings:this.buildings.filter(b=>b.g.visible).map(b=>b.key),satchels:this.satchels.filter(p=>p.g.visible).length,hoops:this.hoops.filter(p=>p.g.visible).length,trader:this.trader.visible,companion:this.companion.visible};}
}
