import * as THREE from './vendor/three.module.min.js';
import {MAPS} from './catalog.js';

const GOLD=0xb08a46,EDGE=0xead29a,IRON=0x243b40,COPPER=0xa9693c,DARK=0x101e28;
const METAL={metalness:.38,roughness:.48};
const crystal=color=>({metalness:.22,roughness:.21,emissive:color,emissiveIntensity:.18,flatShading:true});
const cache=new WeakMap();
const tip=new THREE.Vector3();

// Bake decorative pieces by material, keeping a handful of draw calls per rig.
// Cached geometry is shared by every instance of a tower/level, including revisits.
function rigMaterials(view){
 if(view.rigMaterials)return view.rigMaterials;
 const room=new THREE.Scene();room.background=new THREE.Color(0xa4b8be);
 const roomGeometry=new THREE.BoxGeometry(10,10,10),roomMaterials=[0xd7e3dd,0x698581,0xfff5d6,0x254044,0x9ca99b,0x638ca5].map(color=>new THREE.MeshBasicMaterial({color,side:THREE.BackSide}));room.add(new THREE.Mesh(roomGeometry,roomMaterials));
 const pmrem=new THREE.PMREMGenerator(view.gl);view.rigEnvironment=pmrem.fromScene(room,.15);pmrem.dispose();roomGeometry.dispose();for(const m of roomMaterials)m.dispose();
 view.rigMaterials=new Map();return view.rigMaterials;
}
function materialFor(view,color,options){
 const materials=rigMaterials(view),key=JSON.stringify([color,options]);
 if(!materials.has(key)){
  const spec=view.art.sources.rigMaterials,kind=color===GOLD||color===EDGE?0:color===IRON?1:color===COPPER?2:options.emissive?3:null;
  let map;if(spec&&kind!==null)map=view.art.region('rigMaterials',[(kind%2)*627+1,Math.floor(kind/2)*627+1,625,625]);
  const m=new THREE.MeshStandardMaterial({color:map&&kind<3?(color===EDGE?0xffedc2:0xffffff):color,...options,envMap:view.rigEnvironment.texture,envMapIntensity:.70,...(map?{map,bumpMap:map,bumpScale:.016}:{})});
  if(map&&kind===3){m.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',THREE.ShaderChunk.map_fragment.replace('diffuseColor *= sampledDiffuseColor;', 'sampledDiffuseColor.rgb = vec3(dot(sampledDiffuseColor.rgb, vec3(0.299, 0.587, 0.114)) * 1.5); diffuseColor *= sampledDiffuseColor;'));};m.customProgramCacheKey=()=> 'bastion-crystal-luma';}
  materials.set(key,m);
 }
 return materials.get(key);
}
function bake(view,type,level){
 const root=new THREE.Group(),parts=[];
 const part=(kind,color,x,y,z,sx,sy,sz,options=METAL,rotation=[0,0,0])=>{
  const mesh=view.part(root,kind,color,x,y,z,sx,sy,sz,options);mesh.material=materialFor(view,color,options);
  if(kind==='box'){if(!view.geometries.has('rig-box')){const shape=new THREE.Shape();shape.moveTo(-.45,-.45);shape.lineTo(.45,-.45);shape.lineTo(.45,.45);shape.lineTo(-.45,.45);shape.closePath();const g=new THREE.ExtrudeGeometry(shape,{depth:.9,bevelEnabled:true,bevelThickness:.05,bevelSize:.05,bevelSegments:2,steps:1});g.translate(0,0,-.45);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++){uv.setXY(i,Math.max(0,Math.min(1,uv.getX(i)+.5)),Math.max(0,Math.min(1,uv.getY(i)+.5)));}view.geometries.set('rig-box',g);}mesh.geometry=view.geometries.get('rig-box');}
  mesh.rotation.set(...rotation);parts.push(mesh);return mesh;
 };
 const band=(x,y,z,r,depth,color=GOLD,rx=Math.PI/2)=>part('torus',color,x,y,z,r,r,depth,METAL,[rx,0,0]);
 const barrel=(x,y,z,r,length,color=IRON)=>{
  part('cylinder',color,x,y,z,r,length,r,METAL,[Math.PI/2,0,0]);
  for(const offset of [-.43,-.20,.26,.48])band(x,y,z+length*offset,r*1.08,r*.8,GOLD,0);
  part('cylinder',DARK,x,y,z+length*.51,r*.74,.015,r*.74,METAL,[Math.PI/2,0,0]);
 };
 const gem=(x,y,z,s,color,rz=0)=>part('crystal',color,x,y,z,s*.48,s,s*.48,crystal(color),[-.22,0,rz]);
 // Mechanical bearing and inset rivets sit over the illustrated plinth.
 part('cylinder',IRON,0,.01,0,.34,.12,.34);band(0,.08,0,.34,.4);
 for(let i=0;i<8;i++){const a=i*Math.PI/4;part('sphere',EDGE,Math.sin(a)*.29,.10,Math.cos(a)*.29,.025,.022,.025);}
 let muzzle=[0,.55,.20];
 if(type==='sentry'){
  part('box',IRON,0,.27,-.09,.52,.26,.43);part('box',GOLD,0,.42,-.1,.43,.06,.30);for(const x of [-.18,.18])for(const z of [-.21,0])part('sphere',EDGE,x,.46,z,.022,.023,.022);
  for(const x of [-.17,.17]){barrel(x,.29,.28,.078,.82);part('box',EDGE,x,.4,.2,.04,.045,.6);}
  for(const x of [-.32,.32]){part('cylinder',GOLD,x,.27,-.19,.17,.15,.17,METAL,[0,0,Math.PI/2]);part('gear',IRON,x*1.06,.27,-.19,.15,.15,.8,METAL,[0,Math.PI/2,0]);}
  if(level===3)for(const x of [-.17,.17])barrel(x,.49,.26,.067,.80);
  gem(0,.46,-.24,.10,0x6fe3d9);muzzle=[.17,level===3?.49:.29,.70];
 }else if(type==='mortar'){
  for(const x of [-.25,.25]){part('box',GOLD,x,.27,0,.1,.35,.34);part('cylinder',IRON,x,.38,0,.13,.16,.13,METAL,[0,0,Math.PI/2]);}
  const tube=new THREE.Group();root.add(tube);tube.position.set(0,.40,.02);tube.rotation.x=.65;
  const start=parts.length;barrel(0,0,.20,.235,.7);
  for(const mesh of parts.slice(start)){root.remove(mesh);tube.add(mesh);}
  for(const x of [-.29,.29])for(const z of [-.26,-.06])part('sphere',DARK,x,.14,z,.095,.095,.095);
  if(level===3){part('pyramid',EDGE,0,.56,-.24,.16,.22,.13, METAL,[0,0,Math.PI]);band(0,.12,0,.40,.6);}
  muzzle=[0,.40-Math.sin(.65)*.56,.02+Math.cos(.65)*.56];
  // Raise the muzzle: local +Z points up, as a real mortar does.
  tube.rotation.x=-.65;muzzle[1]=.40+Math.sin(.65)*.56;
 }else if(type==='rail'){
  part('box',IRON,0,.29,.13,.43,.28,.99);part('box',GOLD,0,.43,.16,.45,.05,1.03);
  for(const z of [-.22,0,.22,.44,.66])for(const x of [-.215,.215]){part('sphere',EDGE,x,.43,z,.027,.022,.027);part('box',IRON,x,.29,z,.022,.15,.075);}
  for(const x of [-.19,.19]){part('box',GOLD,x,.3,.35,.075,.26,1.16);part('box',0x66ead8,x*.64,.32,.35,.04,.045,1.20,crystal(0x66ead8));}
  for(const z of [-.28,-.06,.16]){band(0,.31,z,.23,.45,GOLD,0);part('sphere',0x70f5df,0,.32,z,.105,.10,.10,crystal(0x70f5df));}
  part('box',IRON,0,.27,.91,.37,.27,.12);part('box',0x70f5df,0,.27,.978,.22,.055,.015,crystal(0x70f5df));
  if(level===3)for(const x of [-.27,.27])part('box',EDGE,x,.41,.35,.07,.06,1.2);
  muzzle=[0,.28,1.0];
 }else if(type==='flame'){
  for(const x of [-.2,.2]){part('sphere',COPPER,x,.35,-.17,.20,.27,.25);band(x,.35,-.17,.21,.55,EDGE,0);barrel(x,.32,.25,.105,.64,COPPER);part('sphere',0xff8b30,x,.32,.585,.074,.074,.027,crystal(0xff7a24));part('cylinder',GOLD,x,.63,-.17,.07,.10,.07);for(let i=0;i<5;i++){const angle=i*Math.PI*2/5;part('sphere',EDGE,x+Math.sin(angle)*.17,.35+Math.cos(angle)*.19,-.37,.024,.024,.025);}}
  if(level===3){barrel(0,.61,.26,.09,.65,COPPER);gem(0,.48,-.25,.12,0xff9a42);}
  muzzle=[.2,.32,.60];
 }else if(type==='ember'||type==='frost'){
  const ice=type==='frost',color=ice?0x258dbd:0x8042c9;
  gem(0,.47,.08,ice?.43:.46,color);
  for(const x of [-.24,.24]){gem(x,.29,-.04,ice?.32:.22,color,-x);part('cone',GOLD,x,.25,.08,.06,.42,.065,METAL,[0,0,-x*1.3]);}
  band(0,.17,0,.34,.5,ice?0xb5cfd4:GOLD);
  if(level===3)for(const x of [-.31,.31])gem(x,.57,.06,.28,color,-x);
  // The tilted focus and forward gold sight make the firing direction legible.
  part('cone',EDGE,0,.29,.38,.075,.26,.075,METAL,[Math.PI/2,0,0]);muzzle=[0,.63,.27];
 }else if(type==='storm'){
  part('sphere',0xc39fff,0,.45,.10,.22,.22,.22,crystal(0xaf84f4));
  for(const [x,z]of [[-.26,-.12],[.26,-.12],[0,.32]]){part('cylinder',IRON,x,.32,z,.065,.48,.065);for(let n=0;n<5;n++)band(x,.18+n*.072,z,.093,.20);gem(x,.65,z,.12,0xdcb8fa);}
  band(0,.45,.10,.26,.35,EDGE,0);if(level===3){band(0,.45,.10,.33,.4,GOLD);gem(0,.8,.10,.2,0xbc97ff);}muzzle=[0,.45,.34];
 }else if(type==='venom'){
  part('cylinder',0x536f38,0,.27,0,.09,.40,.09,{roughness:.8});
  for(let i=0;i<7;i++){const a=i*Math.PI*2/7;const m=part('sphere',i%2?0x46733c:0x729641,Math.sin(a)*.22,.35,Math.cos(a)*.22,.12,.29,.065,{roughness:.57});m.rotation.set(.5*Math.cos(a),a,-.5*Math.sin(a));}
  part('sphere',0x649b28,0,.44,.14,.19,.20,.21,crystal(0x496e20));gem(0,.63,.23,.20,0xd3ef73);for(const x of [-.16,.16])gem(x,.47,.28,.12,0xb8eb63);
  if(level===3)for(const x of [-.31,.31])gem(x,.49,0,.22,0x91d84f);muzzle=[0,.6,.31];
 }else if(type==='void'){
  part('sphere',0x1d1035,0,.48,.07,.24,.24,.10,{roughness:.18,metalness:.38});
  for(const r of [.25,.32])band(0,.48,.07,r,.42,r<.3?0xd86dcb:GOLD,0);
  for(const x of [-.31,.31]){part('cone',GOLD,x,.48,0,.07,.78,.065,METAL,[0,0,-x*.2]);gem(x,.76,0,.14,0xe694e9);}
  gem(0,.87,.04,.20,0xd18aeb);if(level===3){band(0,.48,.07,.39,.45,EDGE,0);gem(0,.19,.24,.12,0xe695ee);}muzzle=[0,.48,.21];
 }else if(type==='relay'){
  gem(0,.44,0,.36,0x70e6e0);
  for(const [rx,rz]of [[Math.PI/2,.45],[.5,-.5],[0,.4]])part('torus',GOLD,0,.45,0,.44,.44,.42,METAL,[rx,0,rz]);
  for(let i=0;i<4;i++){const a=i*Math.PI/2;gem(Math.sin(a)*.41,.42,Math.cos(a)*.41,.11,0x91f2eb);}
  if(level===3)gem(0,.96,0,.18,0xb1ffeb);muzzle=[0,.75,0];
 }
 root.updateMatrixWorld(true);
 const groups=new Map();
 for(const mesh of parts){const geo=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry.clone();geo.applyMatrix4(mesh.matrixWorld);if(!groups.has(mesh.material))groups.set(mesh.material,[]);groups.get(mesh.material).push(geo);}
 const baked=[];
 for(const [material,list]of groups){const geo=new THREE.BufferGeometry();for(const attr of ['position','normal','uv']){const size=attr==='uv'?2:3,count=list.reduce((n,g)=>n+g.attributes.position.count,0),values=new Float32Array(count*size);let offset=0;for(const g of list){const array=g.attributes[attr]?.array;if(array)values.set(array,offset);offset+=g.attributes.position.count*size;}geo.setAttribute(attr,new THREE.BufferAttribute(values,size));}geo.computeBoundingSphere();baked.push({geometry:geo,material});}
 for(const list of groups.values())for(const geo of list)geo.dispose();
 return{baked,muzzle};
}
export function createTowerRig(view,tower,foundationTop){
 if(!cache.has(view))cache.set(view,new Map());const models=cache.get(view),key=tower.type+tower.level;
 if(!models.has(key))models.set(key,bake(view,tower.type,tower.level));const spec=models.get(key);
 const head=new THREE.Group(),recoil=new THREE.Group(),muzzle=new THREE.Object3D();head.add(recoil);head.position.y=foundationTop-.06;
 const scale=1+(tower.level-1)*.09;head.scale.setScalar(scale);
 for(const item of spec.baked){const mesh=new THREE.Mesh(item.geometry,item.material);mesh.castShadow=true;mesh.receiveShadow=true;recoil.add(mesh);}
 muzzle.position.fromArray(spec.muzzle);recoil.add(muzzle);head.rotation.y=.78;
 return{head,recoil,muzzle,aimYaw:.78,aimHold:0};
}
export function aimAtShot(entry,event){
 const dx=event.to.x-event.from.x,dz=event.to.z-event.from.z;if(Math.hypot(dx,dz)<1e-6)return;
 entry.aimYaw=Math.atan2(dx,dz);entry.head.rotation.y=entry.aimYaw;entry.aimHold=.16;entry.flash=.22;
 entry.group.updateMatrixWorld(true);
}
export function turnTower(entry,tower,game,dt,reduced=false){
 if(dt<=0)return;entry.aimHold=Math.max(0,entry.aimHold-dt);
 if(tower.type==='relay'){if(!reduced)entry.head.rotation.y+=dt*.3;return;}
 if(!entry.aimHold){
  const [x,z]=MAPS[game.run.map].pads[tower.pad],range=game.stats(tower).range+.35;
  let target=null;for(const enemy of game.enemies)if(!enemy.dead&&Math.hypot(enemy.x-x,enemy.z-z)<=range&&(!target||enemy.travel>target.travel))target=enemy;
  if(target)entry.aimYaw=Math.atan2(target.x-x,target.z-z);
 }
 const delta=Math.atan2(Math.sin(entry.aimYaw-entry.head.rotation.y),Math.cos(entry.aimYaw-entry.head.rotation.y));
 entry.head.rotation.y+=reduced?delta:Math.sign(delta)*Math.min(Math.abs(delta),dt*6);
}
export function muzzlePoint(entry){entry.group.updateMatrixWorld(true);entry.muzzle.getWorldPosition(tip);return{x:tip.x,y:tip.y,z:tip.z};}
