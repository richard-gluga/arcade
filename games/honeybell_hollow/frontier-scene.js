import * as T from './vendor/three/three.js';
import {FROGS,THORNS,GUSTS,frogPhase,gustPhase} from './frontier.js';
export class FrontierScene {
 constructor(scene,{orb,cylinder,line,bake,material,groundPatch,waterMaterial,waterGeometry}){
  this.frogs=FROGS.map(p=>{const g=new T.Group();g.position.set(p.x,0,p.z);g.rotation.y=p.angle;scene.add(g);
   const pond=orb(g,0x8cc6bb,0,.035,-1,5,.1,4);pond.material=waterMaterial();pond.geometry=waterGeometry;
   for(let j=0;j<5;j++)orb(g,0x8ab28e,Math.sin(j*2)*3,.2,Math.cos(j*2)*2-1,1,.08,.8);
   const body=new T.Group();g.add(body);orb(body,0x87aa75,0,.8,0,1.5,.8,1.6);orb(body,0xdde4b2,0,.68,1,.95,.4,.6);
   for(const x of [-1,1]){orb(body,0x709765,x*1.3,.3,0,.85,.35,1);orb(body,0xb6cf8c,x*.65,1.48,.65,.48,.5,.48);orb(body,0xfff4da,x*.65,1.57,1,.3);orb(body,0x384d40,x*.65,1.57,1.25,.14,.2,.06);orb(body,0xffffff,x*.62,1.65,1.3,.045);orb(body,0xe8b2a1,x*.94,1.06,1.1,.22,.1,.06);}
   line(body,[[-.65,.8,1.5],[0,.73,1.63],[.65,.8,1.5]],0x47694d,.045);bake(body);
   const tongue=orb(g,0xed9aaa,0,.95,5.4,.38,.12,4.4);tongue.visible=false;
   const lane=new T.Group();g.add(lane);const paint=new T.MeshBasicMaterial({color:0xf7b75e,transparent:true,opacity:.6,side:T.DoubleSide,depthWrite:false});
   const plane=new T.Mesh(new T.PlaneGeometry(2.4,9),paint);plane.rotation.x=-Math.PI/2;plane.position.set(0,.18,5.5);lane.add(plane);
   for(let i=0;i<9;i++){const stripe=new T.Mesh(new T.PlaneGeometry(2.4,.14),new T.MeshBasicMaterial({color:0x804d55,transparent:true,opacity:.8,side:T.DoubleSide,depthWrite:false}));stripe.rotation.x=-Math.PI/2;stripe.rotation.z=.2;stripe.position.set(0,.19,1.5+i);lane.add(stripe);}
   bake(g,[body,tongue,lane]);return {g,body,tongue,lane,paint,p};
  });
  this.thorns=THORNS.map(p=>{const g=new T.Group();g.position.set(p.x,0,p.z);scene.add(g);groundPatch(g,0x9b779f,0,0,p.r+1,p.r+1);
   for(let j=0;j<7;j++){const a=j*2.4,r=p.r*.65,x=Math.sin(a)*r,z=Math.cos(a)*r;line(g,[[x-1,.25,z],[x,1.3,z+.3],[x+1,.5,z+.8]],0x785770,.16);for(let k=0;k<3;k++){const thorn=new T.Mesh(new T.ConeGeometry(.17,.65,5),material(0xe4acc0));thorn.position.set(x+(k-1)*.55,1.1,z+.3);thorn.rotation.z=(k-1)*.6;g.add(thorn);}orb(g,0xb98cbd,x,.5,z,.55,.35,.45);}
   bake(g);return {g,p};
  });
  this.gusts=GUSTS.map(p=>{const g=new T.Group();g.position.set(p.x,0,p.z);scene.add(g);const ribbons=[];
   for(const side of [-1,1]){cylinder(g,0xa69372,side*(p.r+1),1.6,0,.1,.15,3.2);for(let k=0;k<3;k++){const ribbon=orb(g,[0xa9d9dc,0xffd991,0xeab6cf][k],side*(p.r+1)+.6,3-k*.22,0,.9,.07,.12);ribbons.push(ribbon);}}
   const ring=new T.Mesh(new T.RingGeometry(p.r-.13,p.r,64),new T.MeshBasicMaterial({color:0xffdc99,side:T.DoubleSide,transparent:true,opacity:.7}));ring.rotation.x=-Math.PI/2;ring.position.y=.2;g.add(ring);
   const wind=new T.Group();g.add(wind);for(let j=0;j<4;j++)line(wind,Array.from({length:16},(_,i)=>{const a=i/15*5;return [Math.sin(a)*(2+j*.6),.7+j*.45,Math.cos(a)*(2+j*.6)];}),0xe7f5ce,.04);
   bake(g,[ring,wind,...ribbons]);return {g,p,ring,wind,ribbons};
  });
 }
 render(s,{home,look,reducedMotion}){
  const near=p=>!home&&Math.hypot(p.x-look.x,p.z-look.z)<62;
  for(const f of this.frogs){f.g.visible=near(f.p);if(!f.g.visible)continue;const phase=frogPhase(s,f.p);f.lane.visible=phase!=='rest';f.tongue.visible=phase==='strike';f.paint.color.set(phase==='strike'?0xeb768b:0xf7b75e);f.paint.opacity=reducedMotion?.65:.5+Math.sin(s.world.elapsed*8)*.15;f.body.scale.y=phase==='warning'?.87:1;}
  for(const t of this.thorns)t.g.visible=near(t.p);
  for(const w of this.gusts){w.g.visible=near(w.p);if(!w.g.visible)continue;const phase=gustPhase(s,w.p);w.ring.visible=phase!=='rest';w.wind.visible=phase==='gust';w.wind.rotation.y=reducedMotion?0:s.world.elapsed*2;w.ribbons.forEach((r,i)=>r.rotation.y=w.p.angle+(reducedMotion?0:Math.sin(s.world.elapsed*(phase==='gust'?9:2)+i)*.25));}
 }
 inspect(){return {frogs:this.frogs.filter(f=>f.g.visible).length,tongues:this.frogs.filter(f=>f.g.visible&&f.tongue.visible).length,thorns:this.thorns.filter(f=>f.g.visible).length,gusts:this.gusts.filter(f=>f.g.visible).length};}
}
