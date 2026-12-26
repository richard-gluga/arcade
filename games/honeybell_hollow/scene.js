import {FrontierColoniesScene} from './colonies-scene.js';
import {ColonyLifeScene} from './life-scene.js';
import {HiveScene} from './hive-scene.js';
import {makeHostileInsect,BeeIdentity} from './bee-identity.js';
import {meadowTexture,beeFuzz,canopyTexture,canopyColors,groundPatch,waterMaterial,waterGeometry,bloom} from './garden-art.js';
import {MeadowDetails} from './meadow-details.js';
import * as T from './vendor/three/three.js';
import {Countryside} from './world-scene.js';
import {WORLD_EDGE} from './expeditions.js';
import {PredatorScene} from './predator-scene.js';
import {hidden} from './adversaries.js';
import {mergeGeometries} from './vendor/three/utils.js';
import {HIVE,PATCHES,FLOWERS,FRIENDS,WEBS,CLOUDS,WIND,weatherPhase,colonyInfo} from './core.js';
const mats=new Map();
const material=(color,extra={})=>{const key=String(color)+Object.entries(extra).map(([k,v])=>k+'='+(v?.isTexture?v.uuid:JSON.stringify(v))).join('|');if(!mats.has(key))mats.set(key,new T.MeshStandardMaterial({color,roughness:.78,...canopyColors.has(color)?{map:canopyTexture()}: {},...extra}));return mats.get(key);};
const sphere=new T.SphereGeometry(1,16,12), smallSphere=new T.SphereGeometry(1,10,7);
const heartShape=new T.Shape();heartShape.moveTo(0,-.22);heartShape.bezierCurveTo(-.65,.18,-.28,.62,0,.3);heartShape.bezierCurveTo(.28,.62,.65,.18,0,-.22);const heartGeometry=new T.ShapeGeometry(heartShape,8);
// Bake static pieces by material; wings, flowers and ripples stay independently animated.
function bake(group,excluded=[]){group.updateMatrixWorld(true);const inverse=group.matrixWorld.clone().invert(),batches=new Map(),original=[];group.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||excluded.some(g=>{let p=m;while(p){if(p===g)return true;p=p.parent;}return false;}))return;const geom=m.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,m.matrixWorld));if(!geom.index){const index=Array.from({length:geom.attributes.position.count},(_,i)=>i);geom.setIndex(index);}if(!batches.has(m.material))batches.set(m.material,[]);batches.get(m.material).push(geom);original.push(m);});for(const m of original)m.removeFromParent();for(const[mat,parts]of batches){const geometry=mergeGeometries(parts,false);parts.forEach(g=>g.dispose());const mesh=new T.Mesh(geometry,mat);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);}}
function orb(parent,color,x,y,z,sx,sy=sx,sz=sx){const mesh=new T.Mesh(sphere,material(color));mesh.position.set(x,y,z);mesh.scale.set(sx,sy,sz);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;}
function cylinder(parent,color,x,y,z,rt,rb,h,segments=12){const m=new T.Mesh(new T.CylinderGeometry(rt,rb,h,segments),material(color));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function line(parent,points,color,width=.035){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));const m=new T.Mesh(new T.TubeGeometry(curve,12,width,6,false),material(color));parent.add(m);return m;}
function shadow(parent,x,z,size=1){const canvas=document.createElement('canvas');canvas.width=canvas.height=64;const c=canvas.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(43,66,35,.24)');g.addColorStop(1,'rgba(43,66,35,0)');c.fillStyle=g;c.fillRect(0,0,64,64);const m=new T.Mesh(new T.PlaneGeometry(size*3,size*3),new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,.055,z);parent.add(m);return m;}
export function makeBee(role='worker',hornet=false,expressive=false){
  if(hornet)return makeHostileInsect({orb,line,bake,material},true);
  const g=new T.Group(),gold=0xffcd56,dark=0x665044;
  const velvet=material(gold,{map:beeFuzz(),roughness:.62});orb(g,gold,0,0,0,.53,.48,.78).material=velvet;
  for(const z of [-.33,.08]){const m=new T.Mesh(new T.TorusGeometry(.47,.105,8,24),material(dark));m.position.z=z;m.scale.set(1,.91,1);g.add(m);}
  orb(g,gold,0,.05,.66,.45,.43,.42).material=velvet;const eyes=[];
  for(const x of [-.19,.19]){const eye=new T.Group();eye.position.set(x,.14,1.025);g.add(eye);orb(eye,0x382f2b,0,0,0,.078,.097,.044).material=material(0x302b32,{roughness:.1,metalness:.12});orb(eye,0xfffaf2,-.018,.028,.035,.025);orb(eye,0xfffaf2,.021,-.025,.034,.01);eyes.push(eye);orb(g,0xf49a87,x*1.55,-.025,.96,.095,.045,.035);line(g,[[x,.37,.71],[x*1.3,.65,.74],[x*1.65,.73,.81]],dark,.026);orb(g,dark,x*1.65,.73,.81,.055);}

  line(g,[[-.07,-.02,1.075],[0,-.055,1.09],[.07,-.02,1.075]],dark,.017);
  const wings=[];for(const side of [-1,1]){const pivot=new T.Group();pivot.position.set(side*.25,.33,-.12);g.add(pivot);for(const z of [-.27,.2]){const w=orb(pivot,0xf5ffff,side*.5,.1,z,.64,.055,.29);w.material=material(0xf1fcff,{transparent:true,opacity:.73,metalness:.12,roughness:.18});w.rotation.y=side*.35;w.castShadow=false;if(expressive){for(let vein=0;vein<3;vein++)line(pivot,[[side*.12,.16,z],[side*.48,.17,z+(vein-1)*.07],[side*.94,.14,z+(vein-1)*.12]],0xd2e9e8,.009);}}bake(pivot);wings.push(pivot);line(g,[[side*.25,-.27,.3],[side*.38,-.55,.45]],dark,.035);}
  if(role==='worker'&&!hornet){for(const x of [-.55,.55]){orb(g,0xc78b49,x,-.2,-.15,.23,.25,.3);orb(g,0xffc446,x,-.02,-.15,.18,.07,.24);for(let k=0;k<4;k++)orb(g,0xffd975,x+Math.sin(k*2)*.1,.03+k%2*.04,-.15+Math.cos(k*2)*.13,.06);}orb(g,0x799c69,0,.43,.68,.29,.05,.27);orb(g,0x85ac73,0,.51,.68,.2,.1,.2);}
  if(role==='scout'&&!hornet){orb(g,0x6a9479,0,.18,-.7,.34,.36,.2);for(const x of [-.19,.19]){const m=new T.Mesh(new T.TorusGeometry(.13,.034,6,20),material(0xc58f52));m.position.set(x,.14,1.055);g.add(m);}const scarf=orb(g,0x77bba2,0,-.19,.5,.42,.09,.24);scarf.rotation.z=.1;if(!expressive)orb(g,0x77bba2,-.45,-.19,.23,.34,.06,.13);}
  if(role==='fighter'&&!hornet){orb(g,0xa0a7c7,0,.35,.61,.49,.19,.43);orb(g,0xd8b27e,0,.52,.58,.07,.16,.12);const shield=orb(g,0x779d89,-.64,-.03,.2,.12,.42,.32);shield.rotation.z=-.12;orb(g,0xfce0a6,-.765,.02,.25,.02,.12,.12);}
  if(expressive){orb(g,0x45bed9,0,-.17,.51,.43,.1,.25);const ribbon=orb(g,0x45bed9,.44,-.17,.12,.38,.07,.16);ribbon.rotation.y=.45;}
  g.userData.identity=expressive?'player':'friend';g.userData.wings=wings;g.userData.eyes=expressive?eyes:[];bake(g,[...wings,...expressive?eyes:[]]);g.traverse(m=>{if(m.isMesh)m.castShadow=false;});return g;
}
function makeFlower(f,large=false){const g=new T.Group(),h=large?1.7:1.05+(f.id%3)*.18;g.position.set(f.x,0,f.z);
  line(g,[[0,0,0],[.05,h*.5,.02],[0,h,0]],0x638857,.055);
  const leaf=orb(g,0x83a86b,.23,h*.4,0,.35,.07,.14);leaf.rotation.z=.5;
  const top=new T.Group();top.position.y=h;g.add(top);
  bloom(top,['daisy','bluebell','poppy','sunflower','clover'][f.patch]||'daisy',f.color,{orb,cylinder});
  bake(top);g.userData.top=top;g.userData.height=h;return g;
}
export class Meadow {
  constructor(canvas){
    this.canvas=canvas;this.scene=new T.Scene();this.scene.background=new T.Color(0xddebd2);this.scene.fog=new T.Fog(0xddebd2,42,85);
    this.renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=T.PCFSoftShadowMap;this.renderer.outputColorSpace=T.SRGBColorSpace;this.renderer.toneMapping=T.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.04;
    this.camera=new T.OrthographicCamera(-20,20,14,-14,.1,140);this.look=new T.Vector3(0,0,0);this.ray=new T.Raycaster();this.groundPlane=new T.Plane(new T.Vector3(0,1,0),-1.7);
    this.hemisphere=new T.HemisphereLight(0xfff4d9,0x6f925b,1.9);this.scene.add(this.hemisphere);const sun=this.sun=new T.DirectionalLight(0xffedca,2.5);sun.position.set(-18,30,15);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:1,far:85});sun.shadow.bias=-.001;sun.shadow.normalBias=.025;this.scene.add(sun);
    const ground=this.ground=new T.Mesh(new T.PlaneGeometry(WORLD_EDGE*2+100,WORLD_EDGE*2+100),material(0xa8c486,{map:meadowTexture()}).clone());ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;this.scene.add(ground);
    this.world=new T.Group();this.scene.add(this.world);this.flowers=[];this.puffs=[];this.npcs=[];this.particles=[];this.rings=[];
    this.buildWorld();this.buildAdventures();this.countryside=new Countryside(this.scene,{orb,cylinder,line,bake,material,groundPatch,waterMaterial,waterGeometry,bloom});this.details=new MeadowDetails(this.scene);this.predators=new PredatorScene(this.scene,{orb,cylinder,line,bake,material,shadow});this.player=makeBee('worker',false,true);this.scene.add(this.player);this.playerShadow=shadow(this.scene,0,0,.8);
    this.shieldBubble=new T.Mesh(new T.SphereGeometry(1.25,24,16),new T.MeshBasicMaterial({color:0xffdc85,transparent:true,opacity:.24,depthWrite:false,depthTest:false}));this.shieldBubble.renderOrder=5;this.scene.add(this.shieldBubble);this.shieldRim=new T.Mesh(new T.TorusGeometry(1.25,.035,6,48),new T.MeshBasicMaterial({color:0xffefae,transparent:true,opacity:.9,depthWrite:false,depthTest:false}));this.shieldRim.renderOrder=6;this.scene.add(this.shieldRim);this.tailwindRings=Array.from({length:3},()=>{const m=new T.Mesh(new T.TorusGeometry(.7,.035,5,32),new T.MeshBasicMaterial({color:0xb2f1d3,transparent:true,opacity:.7,depthWrite:false}));this.scene.add(m);return m;});
    this.hero=makeBee('worker',false,true);this.scene.add(this.hero);this.hero.scale.setScalar(3.7);
    this.hornets=Array.from({length:6},()=>{const b=makeBee('fighter',true);b.scale.setScalar(.8);this.scene.add(b);return b;});
    this.frontierColonies=new FrontierColoniesScene(this.scene,{orb,cylinder,line,bake,makeBee});
    this.lifeScene=new ColonyLifeScene(this.scene,{orb,cylinder,line,bake,material,makeBee});
    this.identity=new BeeIdentity(this.scene,{npcs:this.npcs,friends:this.friends,hornets:this.hornets,wasps:this.predators.wasps});
    this.marker=new T.Mesh(new T.RingGeometry(.35,.42,32),new T.MeshBasicMaterial({color:0xfff7ce,side:T.DoubleSide,transparent:true,opacity:.9}));this.marker.rotation.x=-Math.PI/2;this.marker.visible=false;this.scene.add(this.marker);
    this.renderer.shadowMap.autoUpdate=false;this.renderer.shadowMap.needsUpdate=true;
    this.resize();this.observer=new ResizeObserver(()=>this.resize());this.observer.observe(canvas);this.role='worker';
  }
  buildWorld(){
    let seed=7129;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
    for(const p of PATCHES)groundPatch(this.world,0xc1d397,p.x,p.z,5.2,5.2);
    // A soft sandy footpath curls between the hive and the little pond.
    const curve=new T.CatmullRomCurve3([new T.Vector3(-22,.027,4),new T.Vector3(-7,.027,3),new T.Vector3(0,.027,1),new T.Vector3(8,.027,-1),new T.Vector3(20,.027,-13)]);
    for(const p of curve.getPoints(70)){const step=new T.Mesh(new T.CircleGeometry(1.1,16),material(0xcbd3a0));step.rotation.x=-Math.PI/2;step.position.copy(p);this.world.add(step);}
    const pond=orb(this.world,0x86c9c0,9,.025,15,5.4,.13,3.5);pond.material=waterMaterial();pond.geometry=waterGeometry;
    const rim=orb(this.world,0xcbd5a6,9,-.04,15,5.7,.15,3.8);rim.receiveShadow=true;
    for(let n=0;n<6;n++){const m=new T.Mesh(new T.RingGeometry(.55+n*.6,.57+n*.6,64),new T.MeshBasicMaterial({color:0xd8f0d9,transparent:true,opacity:.25,side:T.DoubleSide}));m.rotation.x=-Math.PI/2;m.scale.y=.65;m.position.set(9,.17,15);this.world.add(m);this.rings.push(m);}
    for(const [x,z] of [[6,14],[11,16],[10,13]]){const leaf=new T.Mesh(new T.CircleGeometry(.55,20,0,Math.PI*1.85),material(0x77aa83));leaf.rotation.x=-Math.PI/2;leaf.position.set(x,.2,z);this.world.add(leaf);orb(this.world,0xf4bbc3,x,.34,z,.21,.15,.2);}
    this.hive=new T.Group();this.hive.position.set(HIVE.x,0,HIVE.z);this.world.add(this.hive);
    cylinder(this.hive,0xc69458,0,.25,0,2.5,2.8,.5,48);
    for(let j=0;j<6;j++){const radius=2.1-j*.24;orb(this.hive,j%2?0xe6ad55:0xf1bb61,0,.85+j*.53,0,radius,.5,radius*.84);}
    orb(this.hive,0x8b613c,0,1.07,1.7,.57,.68,.1);orb(this.hive,0x544638,0,1.02,1.77,.42,.53,.07);
    const porch=new T.Mesh(new T.BoxGeometry(1.3,.15,.7),material(0x996c42));porch.position.set(0,.55,1.9);porch.castShadow=true;this.hive.add(porch);
    orb(this.hive,0x87a56e,0,4.04,0,.52,.09,.22);const leaf=orb(this.hive,0x729463,.32,4.1,0,.4,.06,.17);leaf.rotation.z=.5;
    line(this.hive,[[0,3.9,0],[0,4.5,0],[.25,4.75,0]],0x94714b,.06);
    const awning=new T.Group();this.hive.add(awning);for(let j=0;j<7;j++)orb(awning,j%2?0xe9bf70:0xffe5a0,-.9+j*.3,1.95,1.82,.23,.1,.55);
    for(const x of [-.87,.87]){cylinder(this.hive,0xb68750,x,.9,2.1,.055,.07,1.8);const glass=new T.Mesh(new T.CircleGeometry(.24,6),material(0xffe6a3,{emissive:0xf1ae44,emissiveIntensity:.12,roughness:.3}));glass.position.set(x,2.25,1.45);this.hive.add(glass);const frame=new T.Mesh(new T.TorusGeometry(.28,.045,6,6),material(0xb98745));frame.position.copy(glass.position);this.hive.add(frame);}
    for(let j=0;j<5;j++){const x=-1.6+j*.26;cylinder(this.hive,0xb68952,x,.35,1.6,.16,.13,.35);orb(this.hive,j%2?0xe4a5b7:0xf3d891,x,.62,1.6,.16,.15,.16);}
    for(let j=0;j<3;j++){const x=1.4+j*.3;cylinder(this.hive,0xc79748,x,.4,1.4,.13,.18,.4);orb(this.hive,0xffdfa3,x,.62,1.4,.15,.04,.15);}
    shadow(this.world,HIVE.x,HIVE.z,2.3);
    for(const f of FLOWERS){const m=makeFlower(f,f.patch===3);this.world.add(m);this.flowers.push(m);}
    const trees=[[-23,-12],[-18,-20],[-8,-23],[3,-25],[17,-15],[25,-12],[21,0],[24,15],[19,25],[-5,27],[-24,24],[-27,7],[-27,-1]];
    for(const [x,z] of trees){const g=new T.Group();g.position.set(x,0,z);this.world.add(g);const size=1+rand()*.65;cylinder(g,0x9e8960,0,2,0,.3,.55,4);for(let j=0;j<5;j++)orb(g,[0x89aa77,0x9cba81,0xa7c38d][j%3],Math.cos(j*2.4)*1.25,4.5+Math.sin(j*1.9)*.8,Math.sin(j*2.4)*1.25,2*size,1.9*size,1.8*size);shadow(this.world,x,z,2);}
    for(let i=0;i<24;i++){const a=rand()*Math.PI*2,r=6+rand()*21,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.hypot(x-9,z-15)<6||Math.hypot(x+5,z-2)<4)continue;const s=.35+rand()*.4;orb(this.world,0x8caa74,x,s*.55,z,s,s*.6,s*.8);if(i%3===0){cylinder(this.world,0xf2e3c4,x,.5,z,.12,.18,.9);orb(this.world,i%2?0xde9586:0xd9af7d,x,.94,z,.65,.3,.65);for(let k=0;k<4;k++)orb(this.world,0xffebd2,x+Math.cos(k*1.57)*.3,1.2,z+Math.sin(k*1.57)*.3,.09,.025,.09);}}
    for(let i=0;i<5;i++){const b=makeBee(i%2?'scout':'worker');b.scale.setScalar(.57);this.world.add(b);this.npcs.push(b);}
    // Fence and a friendly welcome sign establish the hive as home.
    for(let i=0;i<6;i++){const x=-11+i*1.2;cylinder(this.world,0xd6c39a,x,.6,7,.09,.11,1.2);orb(this.world,0xe3d1ac,x,1.25,7,.13);}
    for(const y of [.45,.9]){const rail=new T.Mesh(new T.BoxGeometry(6.1,.12,.1),material(0xe3d1ac));rail.position.set(-8,y,7);this.world.add(rail);}
    const signCanvas=document.createElement('canvas');signCanvas.width=256;signCanvas.height=100;const c=signCanvas.getContext('2d');c.fillStyle='#f8e8c5';c.fillRect(0,0,256,100);c.fillStyle='#745b3e';c.font='bold 29px Georgia';c.textAlign='center';c.fillText('HOME, SWEET',128,42);c.fillText('HIVE',128,78);const sign=new T.Mesh(new T.BoxGeometry(1.9,.72,.13),material(0xf8e8c5));sign.material=new T.MeshStandardMaterial({map:new T.CanvasTexture(signCanvas),roughness:1});sign.position.set(-1.7,1.1,5);this.world.add(sign);cylinder(this.world,0xa48a5c,-1.7,.4,5,.08,.1,.8);
    for(let i=0;i<18;i++){const p=orb(this.world,0xfff5be,rand()*45-22,1+rand()*6,rand()*45-22,.035);p.material=new T.MeshBasicMaterial({color:0xfff3b8,transparent:true,opacity:.65});this.puffs.push({mesh:p,phase:rand()*6.28});}
    bake(this.world,[...this.flowers,...this.npcs,...this.rings,...this.puffs.map(p=>p.mesh)]);
  }
  setRole(role){if(this.role===role)return;for(const name of ['player','hero']){const previous=this[name];this.scene.remove(previous);previous.traverse(o=>{if(o.isMesh&&o.geometry!==sphere)o.geometry.dispose();});this[name]=makeBee(role,false,true);this.scene.add(this[name]);}this.hero.scale.setScalar(3.7);this.role=role;}
  buildAdventures(){
    const groundRing=(x,z,r,color)=>{const m=new T.Mesh(new T.RingGeometry(r-.07,r,48),new T.MeshBasicMaterial({color,transparent:true,opacity:.7,side:T.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,.12,z);this.scene.add(m);return m;};
    this.webs=WEBS.map(w=>{const g=new T.Group();g.position.set(w.x,.8,w.z);for(let j=1;j<=3;j++){const ring=new T.Mesh(new T.TorusGeometry(j*.5,.024,4,8),material(0xf5f6eb));ring.rotation.x=-Math.PI/2;g.add(ring);}for(let i=0;i<8;i++){const a=i*Math.PI/4;line(g,[[0,0,0],[Math.cos(a)*1.5,.05,Math.sin(a)*1.5]],0xeaf5ed,.024);}for(const side of [-1,1])cylinder(g,0xaa956d,side*1.5,-.35,0,.06,.08,1);bake(g);this.scene.add(g);return {g,ring:groundRing(w.x,w.z,1.8,0xf4e9da)};});
    this.clouds=CLOUDS.map(c=>{const g=new T.Group();g.position.set(c.x,5.4,c.z);for(let j=0;j<5;j++)orb(g,0xc8d5df,(j-2)*.68,Math.sin(j*1.5)*.35,Math.cos(j*2)*.35,1.15,.65,.8);bake(g);g.traverse(m=>{if(m.isMesh)m.castShadow=false;});this.scene.add(g);const drops=new T.InstancedMesh(new T.ConeGeometry(.045,.32,4),material(0x87b8cc),20);this.scene.add(drops);return {g,drops,ring:groundRing(c.x,c.z,c.radius,0x8ab9c6)};});
    this.wind=new T.Group();this.wind.position.set(WIND.x,0,WIND.z);for(let j=0;j<3;j++){const points=Array.from({length:24},(_,i)=>{const a=i/23*Math.PI*1.8;return [Math.cos(a)*(1+j*.5),.8+j*.7,Math.sin(a)*(1+j*.5)];});line(this.wind,points,0xeaf5d4,.035);}this.scene.add(this.wind);this.windRing=groundRing(WIND.x,WIND.z,WIND.radius,0xcfe5ac);
    this.friends=FRIENDS.map(f=>{const bee=makeBee('worker');bee.scale.setScalar(.55);this.scene.add(bee);const leaf=orb(this.scene,0x88a678,f.x,.35,f.z,.85,.16,.6);leaf.rotation.z=.1;return {bee,ring:groundRing(f.x,f.z,1,0xffdb72)};});
    this.colonyParts=[];
    const addition=(level)=>{const g=new T.Group();g.userData.level=level;this.scene.add(g);this.colonyParts.push(g);return g;};
    const cottage=(g,x,z,color,scale=1)=>{const house=new T.Group();house.position.set(x,0,z);house.scale.setScalar(scale);g.add(house);cylinder(house,0xbe955b,0,.25,0,1.45,1.65,.5,32);for(let i=0;i<4;i++)orb(house,color,0,.75+i*.48,0,1.4-i*.22,.42,1.2-i*.18);orb(house,0x705a43,0,.9,1.05,.33,.4,.07);orb(house,0xf8df92,-.65,1.2,.85,.2,.24,.07);orb(house,0x8dad76,0,2.8,0,.34,.07,.2);};
    const nursery=addition(1);cottage(nursery,HIVE.x-4.2,HIVE.z-2.7,0xe8be8e,.8);for(let j=0;j<3;j++)orb(nursery,0xf6dca5,HIVE.x-4.6+j*.35,.4,HIVE.z-1.3,.12,.17,.1);bake(nursery);
    const garden=addition(2);for(let j=0;j<8;j++){const a=j/8*Math.PI*2,f=makeFlower({id:j,x:HIVE.x+Math.cos(a)*3,z:HIVE.z+Math.sin(a)*3.4,color:j%2?0xf5adc1:0xffe3a0});f.scale.setScalar(.65);garden.add(f);}bake(garden);
    const loft=addition(3);cottage(loft,HIVE.x+4.4,HIVE.z-3.6,0xf1c65f,.95);bake(loft);
    const lanterns=addition(4);line(lanterns,[[HIVE.x-6,3,HIVE.z-1],[HIVE.x,4,HIVE.z-5],[HIVE.x+6,3,HIVE.z-1]],0x8f8a5e,.035);for(let j=0;j<9;j++){const a=j/8*Math.PI;orb(lanterns,j%2?0xf2b89b:0xffe8a1,HIVE.x-6+j*1.5,2.8+Math.sin(a),HIVE.z-1-Math.sin(a)*4,.15,.23,.15);}bake(lanterns);
    const cottage2=addition(5);cottage(cottage2,HIVE.x-5.5,HIVE.z+2,0xe8bb73,.8);bake(cottage2);
    for(let i=0;i<4;i++){const b=makeBee(i%2?'scout':'worker');b.scale.setScalar(.48);b.userData.colonyLevel=i+1;this.scene.add(b);this.npcs.push(b);}
    this.colonyLevel=-1;
  }
  resize(){const w=this.canvas.clientWidth,h=this.canvas.clientHeight;this.renderer.setSize(w,h,false);this.width=w;this.height=h;}
  worldPoint(clientX,clientY){if(this.inside)return this.interior.point(this.canvas,clientX,clientY);const rect=this.canvas.getBoundingClientRect();this.ray.setFromCamera(new T.Vector2((clientX-rect.left)/rect.width*2-1,-(clientY-rect.top)/rect.height*2+1),this.camera);const p=new T.Vector3();return this.ray.ray.intersectPlane(this.groundPlane,p)?{x:Math.max(-WORLD_EDGE,Math.min(WORLD_EDGE,p.x)),z:Math.max(-WORLD_EDGE,Math.min(WORLD_EDGE,p.z))}:null;}
  project(x,y,z){const p=new T.Vector3(x,y,z).project(this.camera);return {x:(p.x+1)*this.width/2,y:(1-p.y)*this.height/2,visible:p.z<1};}
  emit(x,z,color=0xffd56d,count=12){for(let i=0;i<count;i++){const m=new T.Mesh(smallSphere,material(color));m.scale.setScalar(.045+Math.random()*.04);m.position.set(x,1.6,z);this.scene.add(m);this.particles.push({m,life:1,vx:(Math.random()-.5)*3,vy:1+Math.random()*2,vz:(Math.random()-.5)*3});}}
  burst(x,z){const m=new T.Mesh(new T.TorusGeometry(1,.04,6,48),new T.MeshBasicMaterial({color:0xfff4c8,transparent:true,opacity:1}));m.rotation.x=-Math.PI/2;m.position.set(x,1.6,z);this.scene.add(m);this.particles.push({m,life:.5,ring:true});}
  power(state,event){this.emit(state.run.x,state.run.z,event.color,24);this.burst(state.run.x,state.run.z);}
  celebrate(x,z){if(Math.hypot(x-HIVE.x,z-HIVE.z)<4){x=HIVE.x;z=HIVE.z+4.3;}this.emit(x,z,0xffd774,25);for(let i=0;i<9;i++){const m=new T.Mesh(heartGeometry,material(i%2?0xf2a1ad:0xffdf79,{side:T.DoubleSide}));m.scale.setScalar(.4);m.position.set(x+(Math.random()-.5)*3,1.6,z+(Math.random()-.5)*2);this.scene.add(m);this.particles.push({m,life:3.2,vx:(Math.random()-.5)*.3,vy:.8+Math.random()*.6,vz:0,heart:true});}}
  impact(){this.impactTime=.24;}
  inspect(){return {inside:!!this.inside,interior:this.interior?.inspect()||null,camera:{zoom:this.flightZoom||1,look:{x:this.look.x,z:this.look.z}},life:this.lifeScene.inspect(),colonies:this.frontierColonies.inspect(),identity:this.identity.inspect(),graphics:{...this.details.inspect(),waterSurfaces:true,flowerSpecies:25,beeEyes:this.player.userData.eyes.length,drawCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,geometries:this.renderer.info.memory.geometries,textures:this.renderer.info.memory.textures},ability:{shield:this.shieldBubble.visible,tailwind:this.tailwindRings.some(m=>m.visible)},environment:this.countryside.inspect(),adversaries:this.predators.inspect(),colonyLevel:this.colonyLevel,colonyBuildings:this.colonyParts.filter(p=>p.visible).length,webs:this.webs.filter(w=>w.g.visible).length,helpers:this.friends.filter(f=>f.bee.visible).length,dancing:!!this.dancing,dancePosition:this.dancing?{x:this.player.position.x,y:this.player.position.y,z:this.player.position.z}:null};}
  render(state,{home=false,role='worker',dt=.016,time=0,target=null,celebration=null,reducedMotion=false,boosting=false,shake=true,hive=null}={}){
    this.inside=!!hive&&!home;if(this.inside){if(!this.interior)this.interior=new HiveScene({orb,cylinder,line,bake,material,makeBee});this.interior.render(this.renderer,state,hive,{width:this.width,height:this.height,dt,time,reducedMotion,target,celebration});this.wasInside=true;return;}if(this.wasInside){this.wasHome=null;this.previous=null;this.look.set(state.run?.x||0,0,state.run?.z||0);this.renderer.shadowMap.needsUpdate=true;this.wasInside=false;}
    this.setRole(home?role:state.run?.role||role);const r=state.run,aspect=this.width/this.height;this.flightZoom=(this.flightZoom||1)+((boosting&&!reducedMotion?1.07:1)-(this.flightZoom||1))*(1-Math.exp(-dt*3));const view=(home?(aspect<.8?15:13):(aspect<.8?14:12))*this.flightZoom;
    Object.assign(this.camera,{left:-view*aspect,right:view*aspect,top:view,bottom:-view});this.camera.updateProjectionMatrix();
    const desired=home?new T.Vector3(-.7,0,0):new T.Vector3(r?.x||0,0,r?.z||0);
    const dx=r&&this.previous?r.x-this.previous.x:0,dz=r&&this.previous?r.z-this.previous.z:0,moved=Math.hypot(dx,dz);
    if(!home&&!reducedMotion&&moved>.001&&moved<2){desired.x+=dx/Math.max(.016,dt)*.12;desired.z+=dz/Math.max(.016,dt)*.12;}
    if(this.wasHome!==home||this.look.distanceTo(desired)>18)this.look.copy(desired);else this.look.lerp(desired,1-Math.exp(-dt*5));this.wasHome=home;
    this.impactTime=Math.max(0,(this.impactTime||0)-dt);const kick=!reducedMotion&&shake?Math.sin(this.impactTime*75)*this.impactTime*.4:0;
    this.camera.position.set(this.look.x+kick,this.look.y+28,this.look.z+26);this.camera.lookAt(this.look);
    this.player.visible=!home&&!!r;this.playerShadow.visible=this.player.visible;this.hero.visible=home;
    if(home){const phone=aspect<.8,short=this.height<700;this.hero.scale.setScalar(phone?(short?1.8:2.3):3.7);this.hero.position.set(phone?.5:8,(phone&&!short?4.8:5.6)+(reducedMotion?0:Math.sin(time*1.7)*.24),phone?(short?-7:-5):2);this.hero.rotation.y=-.35+(reducedMotion?0:Math.sin(time*.5)*.12);this.hero.rotation.z=reducedMotion?0:Math.sin(time)*.05;}
    if(r){this.player.position.set(r.x,hidden(state)?.65:1.7+(reducedMotion?0:Math.sin(time*7)*.09),r.z);this.playerShadow.position.set(r.x,.055,r.z);this.player.rotation.z*=Math.exp(-dt*5);if(this.previous){const dx=r.x-this.previous.x,dz=r.z-this.previous.z;if(Math.hypot(dx,dz)>.001){const angle=Math.atan2(dx,dz);let diff=angle-this.player.rotation.y;diff=Math.atan2(Math.sin(diff),Math.cos(diff));this.player.rotation.y+=diff*Math.min(1,dt*12);this.player.rotation.z=reducedMotion?0:-Math.sin(diff)*.22;}}this.previous={x:r.x,z:r.z};this.player.visible=this.player.visible&&(!r.hurt||Math.floor(r.hurt*10)%2===0);}
    this.dancing=!!celebration&&!home;
    if(this.dancing){const dance=celebration.duration-celebration.remaining;this.player.visible=true;if(Math.hypot(r.x-HIVE.x,r.z-HIVE.z)<4)this.player.position.set(HIVE.x,2.2,HIVE.z+4.3);if(!reducedMotion){this.player.position.x+=Math.sin(dance*5)*.8;this.player.position.z+=Math.sin(dance*10)*.3;this.player.position.y+=Math.abs(Math.sin(dance*7))*.65;this.player.rotation.y=Math.sin(dance*12)*.6+Math.sin(dance*2)*Math.PI;this.player.rotation.z=Math.sin(dance*12)*.24;this.playerShadow.position.set(this.player.position.x,.055,this.player.position.z);}}
    for(const b of [this.player,this.hero,...this.npcs,...this.hornets]){b.userData.wings?.forEach((w,i)=>w.rotation.z=(i?1:-1)*(.2+(reducedMotion?0:Math.sin(time*65)*.48)));const blink=reducedMotion?1:Math.min(1,Math.abs((time+(b===this.hero?0:1.7))%6-5.65)/.1);b.userData.eyes?.forEach(e=>e.scale.y=.08+blink*.92);}
    const colony=colonyInfo(state);if(this.colonyLevel!==colony.level){this.colonyLevel=colony.level;this.colonyParts.forEach(p=>p.visible=p.userData.level<=colony.level);this.renderer.shadowMap.needsUpdate=true;}
    this.npcs.forEach((b,i)=>{b.visible=!b.userData.colonyLevel||b.userData.colonyLevel<=colony.level;const a=time*.22+i*1.25;b.position.set(HIVE.x+Math.cos(a)*(3+i%5),1.8+Math.sin(time*2+i)*.3,HIVE.z+Math.sin(a)*(2+i%5));b.rotation.y=-a+(this.dancing&&!reducedMotion?Math.sin(time*12+i)*.7:0);b.rotation.z=this.dancing&&!reducedMotion?Math.sin(time*12+i)*.25:0;});
    this.flowers.forEach((f,i)=>{const cool=r?.flowers[i]||0;f.userData.top.scale.setScalar(cool?.62:1);f.rotation.z=reducedMotion?0:Math.sin(state.world.elapsed*1.4+i)*.035;});
    this.hornets.forEach((b,i)=>{const e=r?.enemies[i];b.visible=!home&&e?.hp>0;if(b.visible){b.position.set(e.x,1.7+Math.sin(time*8+i)*.12,e.z);b.rotation.y=Math.atan2(r.x-e.x,r.z-e.z);b.scale.setScalar(e.hit?.9:.8);}});
    this.webs.forEach((w,i)=>{w.g.visible=w.ring.visible=!home&&!!r&&!r.cleared.includes(i);});
    const dummy=new T.Object3D();this.clouds.forEach((c,i)=>{const spec=CLOUDS[i],phase=r?weatherPhase(r,spec):'rest';c.g.visible=!home;c.g.position.y=5.4+Math.sin(time+i)*.1;c.ring.visible=!home&&!!r&&phase!=='rest';c.ring.material.opacity=phase==='warning'?.25+Math.sin(time*5)*.2:.65;c.drops.visible=!home&&phase==='rain';if(c.drops.visible)for(let j=0;j<20;j++){dummy.position.set(spec.x+Math.sin(j*17)*2.5,5-((r.elapsed*8+j*.3)%4.8),spec.z+Math.cos(j*23)*2.3);dummy.updateMatrix();c.drops.setMatrixAt(j,dummy.matrix);}c.drops.instanceMatrix.needsUpdate=true;});
    this.wind.visible=this.windRing.visible=!home&&!!r&&(r.elapsed%12)<7;this.wind.rotation.y=reducedMotion?0:time*1.6;
    this.friends.forEach((f,i)=>{const p=FRIENDS[i];f.bee.visible=f.ring.visible=!home&&!!r&&!r.helped.includes(i);f.bee.position.set(p.x,.9+Math.sin(time*2+i)*.08,p.z);f.bee.rotation.set(.12,Math.sin(time)*.15,.2);f.bee.userData.wings.forEach((w,j)=>w.rotation.z=(j?1:-1)*(.2+Math.sin(time*10)*.1));f.ring.material.opacity=.55+Math.sin(time*3+i)*.15;});
    this.rings.forEach((m,i)=>m.material.opacity=.12+Math.sin(time*1.4-i)*.07);this.puffs.forEach(({mesh,phase})=>{mesh.position.y+=Math.sin(time+phase)*dt*.15;mesh.position.x+=Math.sin(time*.2+phase)*dt*.1;});
    for(let i=this.particles.length-1;i>=0;i--){const p=this.particles[i];p.life-=dt;if(p.life<=0){this.scene.remove(p.m);if(p.ring){p.m.geometry.dispose();p.m.material.dispose();}this.particles.splice(i,1);continue;}if(p.ring){p.m.scale.setScalar(1+(1-p.life/.5)*3);p.m.material.opacity=p.life*2;}else{p.m.position.x+=p.vx*dt;p.m.position.z+=p.vz*dt;p.m.position.y+=p.vy*dt;if(p.heart){p.m.quaternion.copy(this.camera.quaternion);p.m.scale.setScalar(Math.min(.45,p.life*.3));}else{p.vy-=dt*3;p.m.scale.multiplyScalar(1-dt);}}}
    this.marker.visible=!!target&&!home;if(target){this.marker.position.set(target.x,.19,target.z);this.marker.scale.setScalar(1+Math.sin(time*5)*.15);}
    this.shieldBubble.visible=!home&&!!r?.ability.shield&&r.ability.remaining>0;if(this.shieldBubble.visible){this.shieldBubble.position.copy(this.player.position);this.shieldBubble.material.opacity=.24+(reducedMotion?0:Math.sin(time*4)*.035);}
    this.shieldRim.visible=this.shieldBubble.visible;if(this.shieldRim.visible){this.shieldRim.position.copy(this.player.position);this.shieldRim.quaternion.copy(this.camera.quaternion);}
    this.tailwindRings.forEach((m,i)=>{m.visible=!home&&r?.role==='scout'&&r.ability.remaining>0;if(m.visible){const behind=.5+i*.5;m.position.set(r.x-Math.sin(this.player.rotation.y)*behind,1.7,r.z-Math.cos(this.player.rotation.y)*behind);m.rotation.y=this.player.rotation.y;m.scale.setScalar(.6+i*.15);m.material.opacity=.65-i*.16;}});
    this.predators.render(state,{home,time,dt,reducedMotion});
    this.countryside.render(state,{home,look:this.look,sun:this.sun,hemisphere:this.hemisphere,ground:this.ground,reducedMotion});
    this.details.render(state,{home,look:this.look,camera:this.camera,env:this.countryside.environment,reducedMotion,time});
    if(!this.shadowCenter||this.look.distanceTo(this.shadowCenter)>8){this.shadowCenter=this.look.clone();this.sun.position.set(this.look.x-18,30,this.look.z+15);this.sun.target.position.copy(this.look);if(!this.sun.target.parent)this.scene.add(this.sun.target);this.renderer.shadowMap.needsUpdate=true;}
    this.lifeScene.render(state,{home,time,reducedMotion});
    this.frontierColonies.render(state,{home,time,reducedMotion});
    this.identity.render(this.player,{home,camera:this.camera,height:this.height});
    this.renderer.render(this.scene,this.camera);
  }
}
