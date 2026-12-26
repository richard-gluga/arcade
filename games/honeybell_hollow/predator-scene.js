import {makeHostileInsect} from './bee-identity.js';
import * as T from './vendor/three/three.js';
import {SHELTERS,BIRD_ROOSTS,WASP_NESTS,hidden} from './adversaries.js';
// Animated silhouettes and warning shapes. The pure encounter module owns every hit.
export class PredatorScene {
  constructor(scene,art){
    Object.assign(this,{scene,art});const {orb,cylinder,line,bake,shadow}=art;
    this.shelters=SHELTERS.map((p,i)=>{const g=new T.Group();g.position.set(p.x,0,p.z);scene.add(g);cylinder(g,0x759461,0,1.1,0,.09,.15,2.2);for(const side of [-1,1]){const leaf=orb(g,i%2?0x82b293:0x99ba78,side*.7,2.25,0,1.45,.16,1.05);leaf.rotation.z=-side*.16;line(g,[[side*.05,2.35,0],[side*.9,2.4,0],[side*1.8,2.15,0]],0xd2ddb1,.025);}bake(g);const ring=this.ring(1.7,1.7,0xeaf3b9);ring.position.set(p.x,.12,p.z);scene.add(ring);return {g,ring};});
    this.wasps=Array.from({length:WASP_NESTS.length},()=>{const g=makeHostileInsect(art),wings=g.userData.wings;scene.add(g);const trail=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3()]),new T.LineBasicMaterial({color:0xd56857}));scene.add(trail);const ring=this.ring(.95,.95,0xd56857);scene.add(ring);return {g,wings,trail,ring,shadow:shadow(scene,0,0,.65)};});
    this.birds=BIRD_ROOSTS.map(()=>{const g=new T.Group();orb(g,0x91abbe,0,0,0,.8,.65,1.15);orb(g,0xe7c7a1,0,-.2,.5,.65,.48,.65);orb(g,0x9ab4c9,0,.45,.8,.57,.54,.58);orb(g,0xe4b169,0,.3,1.4,.18,.12,.33);for(const side of [-1,1]){orb(g,0x354d58,side*.3,.57,1.19,.08);orb(g,0xffffff,side*.31,.6,1.24,.025);orb(g,0xd5a49b,side*.4,.36,1.14,.12,.06,.04);}orb(g,0x8197ae,0,.1,-1.05,.35,.15,.7);const wings=[];for(const side of [-1,1]){const w=new T.Group();w.position.set(side*.55,.1,-.05);g.add(w);orb(w,0x7c99af,side*.75,.02,-.14,1.1,.12,.5);for(let j=0;j<3;j++)orb(w,0xa8bed0,side*(1.2+j*.15),-.02,-.45+j*.18,.45,.09,.12);bake(w);wings.push(w);}bake(g,wings);g.traverse(m=>{if(m.isMesh)m.castShadow=false;});scene.add(g);const ring=this.ring(2.2,2.2,0x9b83ae);scene.add(ring);return {g,wings,ring,shadow:shadow(scene,0,0,1.5)};});
  }
  ring(x,z,color){const m=new T.Mesh(new T.RingGeometry(.94,1,48),new T.MeshBasicMaterial({color,transparent:true,opacity:.7,depthWrite:false,side:T.DoubleSide}));m.rotation.x=-Math.PI/2;m.scale.set(x,z,1);m.position.y=.15;return m;}
  render(state,{home,time,reducedMotion=false}){
    const r=state.run,t=r?.threats,on=!home&&!!t;this.shelters.forEach(({g,ring},i)=>{g.visible=ring.visible=on;ring.material.color.setHex(t?.hidden===i?0xffedaa:0xd9ecb8);});
    this.wasps.forEach((w,i)=>{const a=t?.wasps[i];w.g.visible=w.shadow.visible=on&&a.hp>0;w.trail.visible=w.ring.visible=on&&a.hp>0&&['warn','lunge'].includes(a.phase);if(!a)return;w.g.position.set(a.x,1.8+Math.sin(time*12)*.08,a.z);w.g.rotation.y=Math.atan2((a.phase==='warn'?a.tx:r.x)-a.x,(a.phase==='warn'?a.tz:r.z)-a.z);w.wings.forEach((p,j)=>p.rotation.z=(j?1:-1)*(reducedMotion?.15:Math.sin(time*80)*.55));w.shadow.position.set(a.x,.07,a.z);w.ring.position.set(a.tx,.16,a.tz);const points=w.trail.geometry.attributes.position;points.setXYZ(0,a.x,.3,a.z);points.setXYZ(1,a.tx,.3,a.tz);points.needsUpdate=true;w.trail.geometry.computeBoundingSphere();});
    this.birds.forEach((b,i)=>{const a=t?.birds[i];b.g.visible=on;b.ring.visible=b.shadow.visible=on&&['watch','dive'].includes(a.phase);if(!a)return;const height=a.phase==='dive'?1.6+Math.min(1,a.timer/.7)*7:a.phase==='perch'?7.5:8.6;b.g.position.set(a.x,height,a.z);b.g.rotation.y=Math.atan2(a.tx-a.x,a.tz-a.z);b.g.rotation.x=a.phase==='dive'?.35:0;b.wings.forEach((w,j)=>w.rotation.z=(j?1:-1)*(a.phase==='perch'?.6:Math.sin(time*12)*.55));b.ring.position.set(a.tx,.17,a.tz);b.ring.material.opacity=reducedMotion?.65:.45+Math.sin(time*6)*.2;b.shadow.position.set(a.x,.08,a.z);});
    this.hidden=on&&hidden(state);this.visible=on;
  }
  inspect(){return {visible:this.visible,hidden:this.hidden,wasps:this.wasps.filter(w=>w.g.visible).length,birds:this.birds.filter(b=>b.g.visible).length};}
}
