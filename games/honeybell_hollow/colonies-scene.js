import * as T from './vendor/three/three.js';
import {COLONY_SITES,colonyGarden} from './colonies.js';
// Fixed mesh pools. Growing homes and warned raids are driven only by saved rules.
export class FrontierColoniesScene{
 constructor(scene,{orb,cylinder,line,bake,makeBee}){
  this.root=new T.Group();scene.add(this.root);
  this.sites=COLONY_SITES.map((site,i)=>{
   const g=new T.Group();g.position.set(site.x,0,site.z);this.root.add(g);
   cylinder(g,0x91ae76,0,.12,0,5,5,.15,32);
   const clearing=new T.Group();g.add(clearing);cylinder(clearing,0xad8759,0,1,0,.09,.09,2);orb(clearing,site.color,.5,1.8,0,.65,.35,.08);bake(clearing);
   const hive=new T.Group();g.add(hive);for(let j=0;j<5;j++)orb(hive,j%2?0xe4ad5e:0xf3c679,0,.5+j*.48,0,1.8-j*.19,.5,1.5-j*.16);orb(hive,0x79563f,0,.7,1.34,.43,.55,.1);orb(hive,site.color,0,2.9,0,1.1,.28,.9);line(hive,[[-1,.3,1.6],[0,.28,2],[1,.3,1.6]],0xcbaa73,.15);bake(hive);
   const garden=new T.Group();g.add(garden);const bed=colonyGarden(i);garden.position.set(bed.x-site.x,0,bed.z-site.z);for(let n=0;n<6;n++){const x=Math.cos(n)*1.3,z=Math.sin(n)*1.3;cylinder(garden,0x6c9259,x,.5,z,.04,.04,1);for(let k=0;k<5;k++)orb(garden,site.color,x+Math.cos(k*1.26)*.25,1,z+Math.sin(k*1.26)*.25,.22,.08,.2);orb(garden,0xffde80,x,1.07,z,.15);}bake(garden);
   const ring=new T.Mesh(new T.TorusGeometry(4.5,.09,6,40),new T.MeshBasicMaterial({color:0x73beaa,transparent:true,opacity:.7}));ring.rotation.x=-Math.PI/2;ring.position.y=.2;g.add(ring);
   const bees=Array.from({length:6},(_,k)=>{const b=makeBee(k%3===0?'scout':'worker');b.scale.setScalar(.6);g.add(b);return b;});
   const wasps=Array.from({length:3},()=>{const b=makeBee('fighter',true);b.scale.setScalar(.8);g.add(b);return b;});
   const c=document.createElement('canvas');c.width=512;c.height=96;const ctx=c.getContext('2d');ctx.fillStyle='#fff7df';ctx.beginPath();ctx.roundRect(0,0,512,96,30);ctx.fill();ctx.fillStyle='#42675e';ctx.font='bold 31px sans-serif';ctx.textAlign='center';ctx.fillText('♥ '+site.name,256,60);const label=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false,depthWrite:false,fog:false,toneMapped:false}));label.position.y=5;label.scale.set(7,1.3,1);g.add(label);
   return {g,hive,clearing,garden,ring,bees,wasps};
  });
 }
 render(s,{home,time,reducedMotion}){this.root.visible=!home&&!!s.run;if(!this.root.visible)return;this.sites.forEach((v,i)=>{const p=s.colonies.sites[i],site=COLONY_SITES[i],occupied=['settling','established'].includes(p.phase);v.g.visible=Math.hypot(s.run.x-site.x,s.run.z-site.z)<62;if(!v.g.visible)return;v.hive.visible=occupied;v.hive.scale.setScalar(p.phase==='established'?1.3:.65+p.age/site.seconds*.4);v.clearing.visible=!occupied;v.garden.visible=occupied;v.garden.scale.y=p.forage?.55:1;const raid=p.phase==='settling'&&p.raid<=25;v.ring.material.color.setHex(raid?0xe97568:0x73beaa);v.ring.material.opacity=reducedMotion?.7:.5+Math.sin(time*3)*.2;v.bees.forEach((b,k)=>{b.visible=occupied&&k<(p.phase==='established'?6:2+p.deliveries);const a=(reducedMotion?0:time*.5)+k*1.05;b.position.set(Math.cos(a)*(2+k*.3),1.5+Math.sin(a*2)*.25,Math.sin(a)*(2+k*.3));b.rotation.y=-a;b.userData.wings.forEach((w,j)=>w.rotation.z=(j?1:-1)*(.4+(reducedMotion?0:Math.sin(time*30)*.3)));});v.wasps.forEach((b,k)=>{b.visible=raid;const a=time*.8+k*2.1;b.position.set(Math.cos(a)*5.7,2.6,Math.sin(a)*5.7);b.rotation.y=-a;});});}
 inspect(){return this.sites.map(v=>({visible:this.root.visible&&v.g.visible,hive:v.hive.visible,bees:v.bees.filter(b=>b.visible).length,raiders:v.wasps.filter(b=>b.visible).length}));}
}
