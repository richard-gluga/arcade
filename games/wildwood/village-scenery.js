import * as THREE from './vendor/three/three.js';
import {landmarksNear,sockets,repairCells,landmarkSolved} from './frontier.js';
import {terrain} from './terrain.js';

const box=new THREE.BoxGeometry(1,1,1),edges=new THREE.EdgesGeometry(box),materials=new Map();
function material(color,glow=false){const key=color+glow;if(!materials.has(key))materials.set(key,new THREE.MeshStandardMaterial({color,roughness:.85,emissive:glow?color:0,emissiveIntensity:glow?.5:0}));return materials.get(key);}
function cube(g,color,at,size,glow=false){const m=new THREE.Mesh(box,material(color,glow));m.position.set(...at);m.scale.set(...size);m.castShadow=!glow;m.receiveShadow=true;g.add(m);return m;}
function outline(g,at,size,color='#e6d8a2'){const m=new THREE.LineSegments(edges,new THREE.LineBasicMaterial({color,transparent:true,opacity:.7}));m.position.set(...at);m.scale.set(...size);g.add(m);return m;}
const outfits={settler:'#97ac7b',carpenter:'#ba9769',weaver:'#b58db5',merchant:'#749fa8',explorer:'#ca9d59'};
function person(role,id=0){const g=new THREE.Group(),shirt=outfits[role];cube(g,shirt,[0,1.02,0],[.46,.55,.28]);cube(g,id%2?'#c6a583':'#e3c19b',[0,1.49,0],[.36,.38,.34]);cube(g,'#65554a',[0,1.7,-.02],[.39,.12,.36]);cube(g,'#403f36',[0,1.49,.177],[.22,.035,.015]);
 if(role==='explorer'||role==='merchant'){cube(g,role==='explorer'?'#8d7954':'#497477',[0,1.72,0],[.58,.08,.5]);cube(g,role==='explorer'?'#a48d5f':'#5e8a8c',[0,1.81,0],[.36,.15,.32]);}
 if(role==='carpenter')cube(g,'#73664b',[0,.95,.15],[.34,.4,.04]);if(role==='weaver')cube(g,'#e2b7bd',[0,1.25,.16],[.4,.09,.05]);
 g.userData.limbs=[];for(const x of [-.13,.13]){const leg=new THREE.Group();leg.position.set(x,.76,0);cube(leg,'#59645c',[0,-.33,0],[.16,.66,.18]);cube(leg,'#4b4840',[0,-.69,.05],[.18,.09,.28]);g.add(leg);g.userData.limbs.push(leg);}
 for(const x of [-.3,.3]){const arm=new THREE.Group();arm.position.set(x,1.24,0);cube(arm,shirt,[0,-.2,0],[.15,.4,.18]);cube(arm,'#d3b18c',[0,-.46,0],[.14,.14,.17]);g.add(arm);g.userData.limbs.push(arm);}g.userData.role=role;return g;
}
function disposeGroup(root,g){root.remove(g);g.traverse(m=>{if(m.isLineSegments)m.material.dispose();});}

export class VillageScenery{
 constructor(scene){this.root=new THREE.Group();scene.add(this.root);this.people=new Map();this.gardens=new Map();this.landmarks=new Map();this.world=null;}
 reset(world){for(const map of [this.people,this.gardens,this.landmarks]){for(const g of map.values())disposeGroup(this.root,g);map.clear();}this.world=world;}
 landmark(site,world){const g=new THREE.Group();g.userData.dials=[];g.userData.gaps=[];g.userData.plinths=[];const y=site.y;
  // Legacy worlds retain every terrain voxel. Their discoveries use visible
  // above-ground apparatus; only deliberate player building edits that ground.
  if(world.state.generator<3){for(const dx of [-5,5])for(const dz of [-5,5]){const floor=terrain(site.x+dx,site.z+dz,world.state.seed)+1;cube(g,site.kind===2?'#817b9e':'#9d9175',[site.x+dx+.5,(floor+y+3)/2,site.z+dz+.5],[.45,y+3-floor,.45]);}cube(g,'#c5b484',[site.x+.5,y+3,site.z-4.5],[10.5,.3,.4]);}
  const cache=new THREE.Group();cache.position.set(site.x+.5,y+.4,site.z-3.5);cube(cache,'#78624b',[0,0,0],[1,.6,.7]);const lid=cube(cache,'#d4b56c',[0,.38,0],[1.07,.16,.77]);cube(cache,'#c2e2bb',[0,.05,.37],[.14,.18,.04],true);g.add(cache);g.userData.lid=lid;
  g.userData.beacon=cube(g,['#eec486','#9cdbbe','#b6aae0','#c4d2ed'][site.kind],[site.x+.5,y+2.5,site.z-3.5],[.25,.7,.25],true);
  for(const [i,at]of sockets(site).entries()){
   if(site.kind===0){const edge=outline(g,[at[0]+.5,y+.5,at[2]+.5],[1.02,1.02,1.02]);g.userData.plinths.push(edge);cube(g,'#d0b57c',[at[0]+.5,y+.015,at[2]+.5],[.9,.03,.9]);}
   if(site.kind===1||site.kind===2||site.kind===3&&i===1){const d=new THREE.Group();d.position.set(at[0]+.5,y+1.1,at[2]+.5);cube(d,site.kind===2?'#a499bf':'#819b92',[0,-.65,0],[.38,.85,.38]);const pointer=new THREE.Group();cube(pointer,['#d8be75','#91caca','#b7c99b'][i],[0,0,0],[.48,.25,.48],true);cube(pointer,'#fbf1cf',[0,.2,.27],[.09,.12,.35],true);d.add(pointer);d.userData.pointer=pointer;d.userData.index=site.kind===3?0:i;g.userData.dials.push(d);g.add(d);
    // Distinct carved marks identify left-to-right order, even without colour.
    for(let mark=0;mark<=i;mark++)cube(d,'#e6e2c5',[(mark-i/2)*.14,-.4,.21],[.055,.11,.025]);}
  }
  if(site.kind===0){g.userData.explorer=person('explorer');g.userData.explorer.position.set(site.x+2.5,y,site.z-5.5);g.add(g.userData.explorer);}
  if(site.kind===1){g.userData.water=[];for(let i=0;i<3;i++)g.userData.water.push(cube(g,'#82c4cc',[site.x-2.5+i*3,y+.025,site.z+.5],[2.9,.045,.5],true));for(const dx of [-4,4])for(const dz of [-3,4]){cube(g,'#5b9668',[site.x+dx+.5,y+.4,site.z+dz+.5],[.06,.8,.06]);cube(g,'#d6adbd',[site.x+dx+.5,y+.78,site.z+dz+.5],[.42,.1,.42]);}}
  if(site.kind===2){for(const [dx,dz]of [[-4,-2],[4,-2],[-4,3],[4,3]]){const c=cube(g,'#aab6df',[site.x+dx+.5,y+.7,site.z+dz+.5],[.3,1.4,.3],true);c.rotation.z=dx*.07;}g.userData.beams=sockets(site).map(at=>cube(g,'#baaee7',[at[0]+.5,y+1.15,site.z+.2],[.035,.035,4.2],true));}
  if(site.kind===3)for(const at of repairCells(site))g.userData.gaps.push(outline(g,at.map(n=>n+.5),[1.015,1.015,1.015]));
  return g;
 }
 update(world,camera){if(world!==this.world)this.reset(world);const s=world.state,h=s.homestead,p=camera.position;
  const visible=new Set();for(const r of h.residents){visible.add(r.id);let g=this.people.get(r.id);if(g&&g.userData.role!==r.role){disposeGroup(this.root,g);this.people.delete(r.id);g=null;}if(!g){g=person(r.role,r.id);this.people.set(r.id,g);this.root.add(g);}g.position.set(...r.position);g.rotation.y=r.heading;g.visible=Math.hypot(p.x-r.position[0],p.z-r.position[2])<85;const walking=Math.hypot(r.target[0]-r.position[0],r.target[2]-r.position[2])>.15;g.userData.limbs.forEach((limb,i)=>limb.rotation.x=walking?Math.sin(r.phase*7+i*Math.PI)*.45:i>=2&&r.task===1?Math.sin(r.phase*2)*.15:0);}
  for(const [id,g]of this.people)if(!visible.has(id)){disposeGroup(this.root,g);this.people.delete(id);}
  const gardens=new Set();for(const plot of h.gardens){const key=plot.at.join();gardens.add(key);let g=this.gardens.get(key);if(!g){g=new THREE.Group();g.position.set(plot.at[0]+.5,plot.at[1]+.2,plot.at[2]+.5);for(const x of [-.23,.23])for(const z of [-.23,.23]){cube(g,'#6c9d5b',[x,.3,z],[.06,.6,.06]);cube(g,'#86b36d',[x,.25,z],[.31,.09,.17]);cube(g,'#e7ac87',[x,.53,z],[.17,.15,.17]);}this.gardens.set(key,g);this.root.add(g);}g.scale.y=.15+plot.growth/180*.85;g.children.forEach((m,i)=>{if(i%3===2)m.visible=plot.growth>140;});g.visible=Math.hypot(p.x-plot.at[0],p.z-plot.at[2])<80;}
  for(const [key,g]of this.gardens)if(!gardens.has(key)){disposeGroup(this.root,g);this.gardens.delete(key);}
  const sites=new Set();for(const site of landmarksNear(p.x,p.z,s.seed)){if(Math.hypot(p.x-site.x,p.z-site.z)>85)continue;sites.add(site.id);let g=this.landmarks.get(site.id);if(!g){g=this.landmark(site,world);this.landmarks.set(site.id,g);this.root.add(g);}const row=h.landmarks.find(r=>r.id===site.id),solved=landmarkSolved(world,site,row);g.userData.lid.rotation.x=row?.opened?-.65:0;g.userData.beacon.visible=!row?.opened;g.userData.beacon.rotation.y=s.time*.8;g.userData.beacon.position.y=site.y+2.5+Math.sin(s.time)*.12;
   g.userData.dials.forEach(d=>{d.userData.pointer.rotation.y=(row?.dials[d.userData.index]||0)*Math.PI/2;d.scale.setScalar(solved?1.1:1);});g.userData.gaps.forEach((m,i)=>m.visible=world.get(...repairCells(site)[i])===0);g.userData.plinths.forEach((m,i)=>m.visible=world.get(...sockets(site)[i])!==11);if(g.userData.explorer)g.userData.explorer.visible=!row?.rescued;if(g.userData.water)g.userData.water.forEach((m,i)=>{m.visible=(row?.dials[i]||0)===i+1;});if(g.userData.beams)g.userData.beams.forEach((m,i)=>{m.visible=(row?.dials[i]||0)===[2,0,1][i];});
  }
  for(const [id,g]of this.landmarks)if(!sites.has(id)){disposeGroup(this.root,g);this.landmarks.delete(id);}
 }
}
