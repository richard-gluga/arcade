import * as T from './vendor/three.module.min.js';
import {themeFor} from './themes.js';
const sphere=new T.SphereGeometry(1,16,12),box=new T.BoxGeometry(1,1,1),cone=new T.ConeGeometry(1,1,10),cylinder=new T.CylinderGeometry(1,1,1,16),gem=new T.OctahedronGeometry(1);
const materials=new Map(),finishes=new Map();
function mat(color,metalness=0,roughness=.72,glow=0){const key=[color,metalness,roughness,glow].join();if(!materials.has(key))materials.set(key,new T.MeshStandardMaterial({color,metalness,roughness,emissive:color,emissiveIntensity:glow}));return materials.get(key);}
function finish(material){if(material.emissiveIntensity)return material;const metal=material.metalness>0,key=metal?'metal':'matte';if(!finishes.has(key))finishes.set(key,new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,metalness:metal?.52:0,roughness:metal?.36:.72}));return finishes.get(key);}
function mesh(parent,geometry,color,pos,scale,rotation=null){const m=new T.Mesh(geometry,typeof color==='object'?color:mat(color));m.position.set(...pos);m.scale.set(...scale);if(rotation)m.rotation.set(...rotation);m.castShadow=m.receiveShadow=true;parent.add(m);return m;}
const orb=(p,c,x,y,z,sx,sy=sx,sz=sx)=>mesh(p,sphere,c,[x,y,z],[sx,sy,sz]);
const block=(p,c,x,y,z,sx,sy,sz,rot)=>mesh(p,box,c,[x,y,z],[sx,sy,sz],rot);
const point=(p,c,x,y,z,sx,sy,sz,rot)=>mesh(p,cone,c,[x,y,z],[sx,sy,sz],rot);
function joint(parent,x,y,z){const g=new T.Bone();g.position.set(x,y,z);parent.add(g);return g;}
function leaf(p,c,x,y,z,size,rotation=0){return mesh(p,sphere,c,[x,y,z],[size*.4,size,size*.12],[0,0,rotation]);}
function ring(p,c,x,y,z,radius,tube=.02,rotation=[Math.PI/2,0,0]){const m=new T.Mesh(new T.TorusGeometry(radius,tube,6,24),typeof c==='object'?c:mat(c,.5,.35));m.position.set(x,y,z);m.rotation.set(...rotation);p.add(m);return m;}
function eye(p,x,y,z,size=.04,glow=null){orb(p,0x16212b,x,y,z,size,size*1.15,size*.5);orb(p,glow?mat(glow,0,.2,.5):0xffffff,x-.01,y+.014,z+.017,size*.3);}
function gear(p,c,x,y,z,r=.17,rotation=[0,0,0]){const g=joint(p,x,y,z);g.rotation.set(...rotation);ring(g,c,0,0,0,r,.028,[0,0,0]);for(let i=0;i<10;i++){const a=i*Math.PI/5;block(g,c,Math.sin(a)*r,Math.cos(a)*r,0,.055,.07,.055,[0,0,-a]);}return g;}
function cross(p,c,y,size=1){block(p,c,0,y,0,.052*size,.22*size,.05*size);block(p,c,0,y+.025*size,0,.18*size,.052*size,.05*size);}
function shield(parent,p,kind){const g=joint(parent,0,-.12,.13);if(kind==='clockwork')gear(g,mat(p.gold,.6,.3),0,0,0,.145);else{orb(g,p.dark,0,0,0,.15,.19,.05);orb(g,p.gold,0,0,.025,.13,.165,.035);orb(g,p.main,0,0,.05,.105,.14,.03);block(g,p.light,0,0,.083,.035,.16,.012);}return g;}
function sword(parent,p){block(parent,p.dark,0,-.1,0,.052,.16,.055);block(parent,p.gold,0,-.012,0,.20,.045,.06);block(parent,mat(p.light,.65,.28),0,.22,0,.085,.43,.035);point(parent,mat(p.light,.65,.28),0,.48,0,.047,.12,.021);}
function face(head,p,theme,{beard=false}={}){
 if(theme==='clockwork'){
  block(head,mat(p.main,.6,.35),0,.035,0,.43,.36,.34);block(head,mat(p.skin,.45,.38),0,.02,.18,.35,.26,.035);
  for(const x of [-.13,.13]){ring(head,p.dark,x,.05,.21,.061,.018,[0,0,0]);orb(head,mat(p.glow,.15,.2,.6),x,.05,.216,.043,.043,.015);}
  for(const x of [-.17,.17])for(const y of [-.09,.15])orb(head,p.gold,x,y,.212,.02);
  block(head,p.dark,0,-.085,.205,.10,.018,.018);gear(head,p.gold,-.24,.015,0,.08,[0,Math.PI/2,0]);
  if(beard)for(let i=-1;i<=1;i++)block(head,p.gold,i*.065,-.18,.11,.048,.17,.1,[.16,0,i*.13]);
 }else{
  orb(head,p.hair,0,.05,-.045,.235,.235,.205);orb(head,p.skin,0,.015,.04,.225,.205,.185);
  for(const x of [-.22,.22])orb(head,p.skin,x,.015,.025,.052,.073,.04);
  eye(head,-.08,.04,.215);eye(head,.08,.04,.215);orb(head,p.skin,0,-.005,.238,.04,.037,.03);
  block(head,0x674344,0,-.075,.214,.047,.014,.014);
  for(const x of [-.13,.13])orb(head,0xd9958a,x,-.045,.191,.039,.021,.009);
  if(theme==='frost')for(let i=0;i<7;i++){const a=i*Math.PI/6;orb(head,p.light,Math.cos(a)*.21,Math.sin(a)*.19-.015,-.075,.075);}
  else for(let i=-2;i<=2;i++)orb(head,p.hair,i*.067,.16+Math.abs(i)*.015,.1,.07,.085,.08);
  if(theme==='ember')for(const sign of [-1,1])point(head,p.light,sign*.20,.25,-.03,.052,.23,.05,[0,0,-sign*.3]);
  if(beard){orb(head,theme==='ember'?p.dark:0xe8e0cf,0,-.13,.13,.17,.21,.14);for(const x of [-.055,.055])orb(head,p.light,x,-.043,.235,.075,.032,.025);}
 }
}
function robe(body,p,theme){
 if(theme==='clockwork'){mesh(body,cylinder,mat(p.main,.5,.38),[0,.27,0],[.24,.50,.24]);for(let i=0;i<8;i++){const a=i*Math.PI/4;block(body,p.gold,Math.sin(a)*.23,.22,Math.cos(a)*.23,.08,.35,.035,[0,a,0]);}}
 else{point(body,p.main,0,.23,0,.29,.6,.26);block(body,p.light,0,.23,.235,.085,.38,.025);if(theme==='frost')for(let i=0;i<6;i++){const a=i*Math.PI/3;mesh(body,gem,p.light,[Math.sin(a)*.23,.13,Math.cos(a)*.23],[.07,.18,.04],[0,a,0]);}}
}
function bishopHat(head,p,theme){
 // An actual gap between two peaks gives every bishop a readable mitre.
 const material=theme==='clockwork'?mat(p.gold,.6,.34):p.main;
 for(const sign of [-1,1])point(head,material,sign*.094,.38,-.015,.125,.46,.22,[0,0,-sign*.12]);
 mesh(head,cylinder,p.gold,[0,.19,0],[.245,.06,.225]);block(head,p.light,0,.33,.19,.033,.24,.022);
 if(theme==='frost')for(const sign of [-1,1])mesh(head,gem,mat(p.glow,.1,.25,.28),[sign*.11,.47,0],[.075,.16,.085]);
 if(theme==='ember'){point(head,p.light,-.12,.52,-.06,.042,.22,.05,[0,0,.18]);point(head,p.light,.12,.52,-.06,.042,.22,.05,[0,0,-.18]);}
 if(theme==='clockwork')ring(head,p.glow,0,.30,.23,.075,.016,[0,0,0]);
}
function queenCrown(head,p,theme){
 const gold=mat(p.gold,.62,.32);mesh(head,cylinder,gold,[0,.20,0],[.27,.065,.24]);
 for(let i=0;i<7;i++){const a=i*Math.PI*2/7,x=Math.sin(a),z=Math.cos(a);point(head,gold,x*.28,.36,z*.25,.045,.24,.045,[z*.25,0,-x*.25]);orb(head,mat(p.glow,.1,.3,.25),x*.315,.49,z*.28,.041);}
 if(theme==='woodland')for(let i=0;i<5;i++)leaf(head,p.light,Math.sin(i*1.257)*.09,.30,Math.cos(i*1.257)*.09,.10,i*1.257);
 if(theme==='frost')mesh(head,gem,mat(p.glow,.2,.2,.35),[0,.36,.26],[.06,.10,.035]);
 if(theme==='clockwork')gear(head,gold,0,.31,.255,.09);
}
function kingCrown(head,p,theme){
 const gold=mat(p.gold,.65,.3);mesh(head,cylinder,gold,[0,.22,0],[.24,.085,.225]);
 ring(head,gold,0,.25,0,.21,.027,[0,0,0]);ring(head,gold,0,.25,0,.21,.027,[0,Math.PI/2,0]);
 cross(head,p.light,.58,1.05);mesh(head,gem,mat(p.glow,.2,.25,.3),[0,.22,.229],[.06,.07,.025]);
 if(theme==='woodland')for(const sign of [-1,1])leaf(head,p.light,sign*.24,.30,-.08,.11,-sign*.6);
 if(theme==='frost')for(const sign of [-1,1])mesh(head,gem,p.light,[sign*.2,.30,-.09],[.06,.17,.06]);
 if(theme==='ember')for(const sign of [-1,1])point(head,p.gold,sign*.25,.33,-.10,.06,.25,.06,[0,0,-sign*.5]);
 if(theme==='clockwork')gear(head,gold,0,.25,-.16,.19);
}
function createMount(rig,p,theme,color){
 const root=joint(rig,0,.30,.01),legs=[],wings=[];root.scale.z=.76;
 const fur=theme==='frost'?(color==='w'?0xe6edf0:0x70809d):theme==='ember'?(color==='w'?0xb96336:0x776286):theme==='clockwork'?p.main:(color==='w'?0xc1803c:0x7c899c),cream=theme==='ember'?p.light:theme==='clockwork'?p.gold:0xe9d4af;
 const metal=theme==='clockwork'?mat(fur,.55,.35):fur;
 orb(root,metal,0,.15,-.06,.24,.23,.32);orb(root,p.dark,0,.33,-.1,.23,.06,.24);
 const neck=joint(root,0,.2,.24);orb(neck,metal,0,.11,0,.16,.25,.17);orb(neck,metal,0,.29,.12,.20,.20,.22);orb(neck,cream,0,.23,.30,.145,.10,.16);orb(neck,p.dark,0,.25,.44,.065,.047,.03);
 for(const sign of [-1,1]){eye(neck,sign*.13,.34,.27,.032);point(neck,metal,sign*.13,.52,.02,.07,.23,.065,[0,0,-sign*.18]);
  if(theme==='clockwork'){gear(neck,p.gold,sign*.19,.30,.1,.075,[0,Math.PI/2,0]);block(neck,p.light,sign*.16,.49,-.02,.045,.18,.055);}
 }
 for(const x of [-.18,.18])for(const z of [-.24,.18]){const leg=joint(root,x,.04,z);legs.push(leg);if(theme==='clockwork'){block(leg,mat(p.gold,.5,.35),0,-.13,0,.09,.25,.09);orb(leg,p.light,0,-.015,0,.066);}else orb(leg,fur,0,-.12,0,.065,.18,.065);orb(leg,p.dark,0,-.26,.035,.085,.055,.10);}
 const tail=joint(root,0,.20,-.36);orb(tail,fur,0,.07,-.11,.09,.11,.23);orb(tail,cream,0,.10,-.29,.075,.08,.07);tail.rotation.x=-.3;
 if(theme==='ember')for(const sign of [-1,1]){const wing=joint(root,sign*.19,.30,-.14);wings.push(wing);leaf(wing,p.main,sign*.12,.12,0,.23,-sign*.7);block(wing,p.gold,sign*.09,.1,.01,.022,.31,.025,[0,0,-sign*.7]);}
 if(theme==='woodland')for(const sign of [-1,1])leaf(neck,p.light,sign*.15,.48,-.03,.10,-sign*.5);
 if(theme==='frost')for(let i=0;i<4;i++)mesh(root,gem,p.light,[0,.35-i*.015,-.25+i*.12],[.075,.09,.06]);
 return{root,legs,wings,tail};
}
// All paint colors share two finishes. Rigid skinning batches fine details
// while retaining independently animated heads, capes, limbs and mounts.
function batch(root){
 const base=new T.Bone();root.add(base);root.updateMatrixWorld(true);const bones=[base];root.traverse(o=>{if(o.isBone&&o!==base)bones.push(o);});
 const buckets=new Map(),children=[];root.traverse(o=>{if(o.isMesh)children.push(o);});
 for(const child of children){const g=child.geometry.index?child.geometry.toNonIndexed():child.geometry.clone();g.applyMatrix4(child.matrixWorld);let bone=child.parent;while(bone&&!bone.isBone)bone=bone.parent;
  const index=bones.indexOf(bone||base),count=g.attributes.position.count,indices=new Uint16Array(count*4),weights=new Float32Array(count*4),colors=new Float32Array(count*3),material=finish(child.material),color=material.vertexColors?child.material.color:new T.Color(0xffffff);
  for(let i=0;i<count;i++){indices[i*4]=index;weights[i*4]=1;color.toArray(colors,i*3);}g.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  if(!buckets.has(material))buckets.set(material,[]);buckets.get(material).push(g);child.removeFromParent();
 }
 const skeleton=new T.Skeleton(bones);skeleton.update();
 for(const [material,parts]of buckets){const g=new T.BufferGeometry(),count=parts.reduce((n,p)=>n+p.attributes.position.count,0);
  for(const [key,size]of [['position',3],['normal',3],['uv',2],['color',3],['skinIndex',4],['skinWeight',4]]){const data=key==='skinIndex'?new Uint16Array(count*size):new Float32Array(count*size);let offset=0;for(const p of parts){const a=p.getAttribute(key);if(a)data.set(a.array,offset);offset+=p.attributes.position.count*size;}g.setAttribute(key,new T.BufferAttribute(data,size));}
  parts.forEach(p=>p.dispose());const m=new T.SkinnedMesh(g,material);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;root.add(m);m.bind(skeleton);
 }
 return skeleton;
}
export function createPiece(type,color,themeId='woodland'){
 const theme=themeFor(themeId),p=theme.palettes[color],root=new T.Group(),rig=joint(root,0,0,0);root.userData={type,color,theme:theme.id};
 const radius=type==='p'?.275:type==='r'?.38:.34;
 mesh(root,cylinder,mat(p.dark,.25,.5),[0,.055,0],[radius,.075,radius]);mesh(root,cylinder,mat(p.gold,.6,.3),[0,.097,0],[radius*.94,.022,radius*.94]);mesh(root,cylinder,p.main,[0,.116,0],[radius*.88,.016,radius*.88]);
 const body=joint(rig,0,.16,0),head=joint(body,0,.52,0),leftArm=joint(body,-.23,.34,0),rightArm=joint(body,.23,.34,0),leftLeg=joint(body,-.105,.07,0),rightLeg=joint(body,.105,.07,0),weapon=joint(rightArm,0,-.15,.09);
 let mount=null,cape=null;const machine=theme.id==='clockwork';
 for(const [arm,sign]of [[leftArm,-1],[rightArm,1]]){if(machine){block(arm,mat(p.gold,.5,.35),0,-.08,0,.10,.21,.10);orb(arm,p.light,0,0,0,.075);}else orb(arm,p.main,0,-.075,0,.075,.14,.075);orb(arm,p.skin,0,-.19,.01,.066);arm.rotation.z=sign*.1;}
 for(const leg of [leftLeg,rightLeg]){orb(leg,p.dark,0,-.015,0,.08,.10,.08);orb(leg,p.dark,0,-.07,.035,.09,.055,.12);}
 if(type==='r'){
  head.position.set(0,.53,.08);leftArm.position.set(-.36,.46,0);rightArm.position.set(.36,.46,0);
  block(body,machine?mat(p.main,.55,.4):p.main,0,.40,0,.62,.66,.55);block(body,p.dark,0,.18,.285,.44,.24,.018);
  for(const x of [-.22,0,.22])block(body,p.light,x,.83,0,.15,.20,.58);
  block(body,p.gold,0,.69,.01,.66,.06,.58);block(head,p.dark,0,0,.205,.38,.09,.03);eye(head,-.10,.012,.236,.035,p.glow);eye(head,.10,.012,.236,.035,p.glow);
  for(const arm of [leftArm,rightArm]){block(arm,p.main,0,-.13,0,.20,.26,.23);orb(arm,p.light,0,-.29,.03,.13,.12,.13);}
  if(theme.id==='woodland'){for(const x of [-.16,.15]){block(body,p.dark,x,.40,.28,.035,.43,.018,[0,0,x*.5]);leaf(body,p.light,x,.88,-.16,.13,-x*3);}for(const x of [-.21,.21])orb(body,p.dark,x,.03,.12,.11,.055,.21);}
  if(theme.id==='frost')for(const x of [-.2,0,.2])mesh(body,gem,mat(p.glow,.1,.25,.18),[x,.51,-.16],[.09,.34,.13]);
  if(theme.id==='ember')for(const x of [-.16,0,.16])block(body,mat(p.glow,0,.5,.65),x,.35,.292,.045,.22,.018);
  if(machine){gear(body,mat(p.gold,.6,.3),0,.34,.30,.14);for(const x of [-.27,.27])gear(body,p.dark,x,.05,0,.115,[0,Math.PI/2,0]);}
 }else{
  if(type==='p'){
   body.scale.setScalar(.77);head.position.y=.44;orb(body,p.main,0,.22,0,.19,.23,.15);face(head,p,theme.id);
   if(theme.id==='woodland'){orb(head,p.main,0,.22,-.02,.28,.15,.25);mesh(head,cylinder,p.dark,[0,.16,0],[.28,.025,.25]);for(const [x,z]of [[-.12,.12],[.12,.07],[0,-.14]])orb(head,p.light,x,.34,z,.047,.014,.043);leaf(head,p.light,0,.40,-.05,.10,-.4);}
   if(theme.id==='frost'){orb(head,p.main,0,.22,-.04,.26,.13,.23);for(const sign of [-1,1])orb(head,p.light,sign*.19,.25,0,.08);orb(head,p.light,0,.35,-.02,.06);}
   if(theme.id==='ember'){mesh(head,cylinder,p.gold,[0,.15,0],[.24,.055,.21]);for(const sign of [-1,1])point(head,p.light,sign*.2,.29,0,.06,.22,.06,[0,0,-sign*.4]);}
   if(machine){block(head,p.main,0,.22,0,.30,.065,.30);mesh(head,cylinder,p.gold,[0,.32,0],[.022,.17,.022]);orb(head,mat(p.glow,.1,.3,.3),0,.42,0,.055);}
   mesh(weapon,cylinder,p.dark,[0,.13,0],[.022,.56,.022]);point(weapon,mat(p.gold,.5,.3),0,.48,0,.055,.17,.03);shield(leftArm,p,theme.id);
  }else if(type==='n'){
   body.position.y=.69;body.scale.setScalar(.62);head.position.y=.47;orb(body,p.main,0,.23,0,.21,.26,.16);face(head,p,theme.id);orb(head,p.main,0,.21,-.05,.25,.16,.22);block(head,p.gold,0,.21,.17,.05,.19,.035);leaf(head,p.light,0,.46,-.06,.14,-.2);sword(weapon,p);mount=createMount(rig,p,theme.id,color);
  }else if(type==='b'){
   robe(body,p,theme.id);head.position.y=.64;face(head,p,theme.id,{beard:!machine});bishopHat(head,p,theme.id);
   mesh(weapon,cylinder,p.dark,[0,.15,0],[.025,1.06,.025]);ring(weapon,mat(p.gold,.6,.3),0,.74,0,.13,.024,[0,0,0]);mesh(weapon,gem,mat(p.glow,.2,.25,.6),[0,.74,0],[.07,.12,.06]);orb(leftArm,mat(p.glow,.1,.25,.6),0,-.22,.13,.07);
  }else if(type==='q'){
   robe(body,p,theme.id);head.position.y=.82;face(head,p,theme.id);if(!machine)orb(head,p.hair,0,-.025,-.11,.27,.31,.17);queenCrown(head,p,theme.id);
   cape=joint(body,0,.38,-.13);orb(cape,p.cape,0,-.09,-.02,.30,.36,.07);
   if(theme.id==='woodland'||theme.id==='ember')for(let i=0;i<7;i++){const a=i*Math.PI*2/7;leaf(body,i%2?p.main:p.light,Math.sin(a)*.20,.13,Math.cos(a)*.20,.17,-Math.sin(a)*.35);}
   if(theme.id==='ember')for(const sign of [-1,1])leaf(cape,p.light,sign*.22,.20,-.04,.24,-sign*.65);
   if(machine)gear(body,p.gold,0,.31,.24,.12);
   mesh(weapon,cylinder,p.gold,[0,.06,0],[.027,.44,.027]);orb(weapon,mat(p.glow,.15,.25,.45),0,.33,0,.092);ring(weapon,p.gold,0,.33,0,.12,.014,[0,0,0]);
  }else if(type==='k'){
   body.scale.set(1.05,1.06,1.04);head.position.y=.72;orb(body,p.main,0,.27,0,.235,.29,.18);block(body,p.gold,0,.23,.05,.43,.05,.29);face(head,p,theme.id,{beard:true});kingCrown(head,p,theme.id);
   cape=joint(body,0,.44,-.12);orb(cape,p.cape,0,-.19,-.07,.27,.40,.075);for(const sign of [-1,1])orb(body,p.light,sign*.21,.41,-.08,.10,.08,.10);sword(weapon,p);shield(leftArm,p,theme.id);
   if(machine)gear(body,p.gold,0,.34,.19,.10);
  }
 }
 const skeleton=batch(root);root.traverse(o=>{if(o.isMesh)o.userData.piece=root;});
 const height={p:.89,n:1.35,b:1.48,r:1.17,q:1.53,k:1.70}[type];
 return{root,skeleton,rig,body,head,leftArm,rightArm,leftLeg,rightLeg,weapon,mount:mount?.root,mountRig:mount,cape,type,color,theme:theme.id,palette:p,height,seed:Math.random()*6.28,baseY:body.position.y,baseScale:body.scale.clone()};
}
export function animatePiece(piece,time,{moving=0,attack=0,hit=0,selected=false,reduced=false,battle=null,battleTime=0}={}){
 const {rig,head,body,leftArm,rightArm,leftLeg,rightLeg,type,cape}=piece,idle=reduced?0:Math.sin(time*2+piece.seed),walk=Math.sin(time*(type==='r'?11:17));
 rig.position.y=(type==='b'||type==='q')?(reduced?0:.026+idle*.014):0;rig.rotation.z=hit*Math.sin(time*30)*.10;
 body.position.y=piece.baseY+idle*.005+(moving?Math.abs(walk)*(type==='r'?.014:.025):0);body.rotation.x=body.rotation.y=0;head.rotation.z=idle*.018;head.rotation.x=selected?-.07:idle*.009;
 leftArm.rotation.x=moving?walk*.38:idle*.035;rightArm.rotation.x=moving?-walk*.38:-idle*.035;leftArm.rotation.y=rightArm.rotation.y=0;leftArm.rotation.z=.1;rightArm.rotation.z=-.1;
 leftLeg.rotation.x=moving?walk*.5:0;rightLeg.rotation.x=moving?-walk*.5:0;piece.weapon.position.z=.09;
 if(cape){cape.rotation.x=(moving?.14:0)+idle*.025;cape.rotation.z=walk*moving*.035;}
 if(type==='b'||type==='q'){leftLeg.rotation.x=rightLeg.rotation.x=0;leftArm.rotation.x=-.15+idle*.04;rightArm.rotation.z=-.16+idle*.03;}
 if(piece.mountRig){const m=piece.mountRig;m.root.rotation.x=moving?walk*.035:idle*.008;m.legs.forEach((leg,i)=>leg.rotation.x=moving*Math.sin(time*17+i*Math.PI*.8)*.5);m.tail.rotation.y=idle*.15;m.wings.forEach((wing,i)=>wing.rotation.z=(i?1:-1)*((moving?.35:0)+idle*.08));}
 if(attack){
  if(type==='p'){rightArm.rotation.x=-attack*1.35;piece.weapon.position.z=.09+attack*.22;leftArm.rotation.x=-attack*.55;body.rotation.x=-attack*.08;}
  else if(type==='r'){leftArm.rotation.x=rightArm.rotation.x=-attack*2.1;body.position.y-=attack*.055;body.rotation.x=-attack*.10;}
  else if(type==='b'||type==='q'){rightArm.rotation.x=-attack*1.6;leftArm.rotation.x=-attack*.75;rightArm.rotation.z=-attack*.3;head.rotation.x=-attack*.10;}
  else{rightArm.rotation.x=-attack*1.55;rightArm.rotation.y=-Math.sin(attack*Math.PI)*.75;body.rotation.y=Math.sin(attack*Math.PI)*.24;if(type==='n')piece.mountRig.root.rotation.x=-attack*.12;}
 }
 if(battle&&attack&&!reduced){
  const v=attack,t=battleTime,style=battle.style,cut=Math.sin(Math.min(1,t/.6)*Math.PI);
  if(['shield','charge'].includes(style)){leftArm.rotation.x=-v*1.5;leftArm.rotation.y=-v*.6;rightArm.rotation.x=-v*.3;body.rotation.x=v*.25;}
  if(['sweep','orbit','blades'].includes(style)){rightArm.rotation.z=-v*1.4;leftArm.rotation.z=v*.8;body.rotation.y=Math.sin(t*Math.PI*2)*.5;}
  if(['vault','meteor'].includes(style)){rightArm.rotation.x=-v*2.5;leftArm.rotation.x=-v*.9;leftLeg.rotation.x=v*.8;rightLeg.rotation.x=-v*.5;}
  if(style==='hooves'&&piece.mountRig){piece.mountRig.root.rotation.x=-v*.65;piece.mountRig.legs[0].rotation.x=-v*.9;piece.mountRig.legs[1].rotation.x=-v*.9;rightArm.rotation.x=-v*2.3;}
  if(style==='lance'){rightArm.rotation.x=-v*1.4;piece.weapon.position.z=.09+v*.35;body.rotation.x=v*.18;}
  if(['runes','storm','eclipse'].includes(style)){leftArm.rotation.x=rightArm.rotation.x=-v*2.3;leftArm.rotation.z=v*.8;rightArm.rotation.z=-v*.8;head.rotation.x=-v*.3;}
  if(style==='lightning'){rightArm.rotation.x=-v*1.6;rightArm.rotation.z=-v*.8;leftArm.rotation.x=-v*.6;body.rotation.y=v*.25;}
  if(style==='fist'){rightArm.rotation.x=-cut*2.2;leftArm.rotation.x=-v*.45;body.rotation.y=-cut*.35;}
  if(style==='quake'||style==='fortress'){body.position.y-=v*.07;leftArm.rotation.x=rightArm.rotation.x=-v*2.6;leftLeg.rotation.x=v*.25;rightLeg.rotation.x=-v*.25;}
  if(style==='boulder'){leftArm.rotation.x=rightArm.rotation.x=-v*2.9;body.rotation.x=-Math.sin(t*Math.PI*2)*.2;}
  if(style==='volley'){rightArm.rotation.x=-v*1.5;leftArm.rotation.x=-v*(1+Math.sin(t*6*Math.PI)*.35);}
  if(style==='vortex'){leftArm.rotation.z=v*1.4;rightArm.rotation.z=-v*1.4;body.rotation.y=Math.sin(t*Math.PI*2)*.3;}
  if(style==='cleave'){rightArm.rotation.x=-cut*2.6;rightArm.rotation.z=-Math.sin(t*Math.PI*2)*.8;body.rotation.y=Math.sin(t*Math.PI*2)*.3;}
  if(style==='crown'){rightArm.rotation.x=-v*.8;leftArm.rotation.x=-v*.8;head.rotation.x=-v*.25;}
  if(style==='judgment'){rightArm.rotation.x=-v*3;leftArm.rotation.x=-v*1.6;head.rotation.x=-v*.25;}
 }
}
export function disposePiece(piece){piece.root.traverse(o=>{if(o.isSkinnedMesh)o.geometry.dispose();});piece.skeleton.dispose();}
