import * as T from './vendor/three.module.min.js';
import {FILES,squarePosition} from './catalog.js';
import {themeFor} from './themes.js';
export const TILE=1.15;
function random(seed){return()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};}
function texture(paint,w=256,h=w){const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;}
function rounded(w,h,r){const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s;}
function merge(parts){const out=new T.BufferGeometry(),count=parts.reduce((n,p)=>n+p.attributes.position.count,0);for(const [key,size]of [['position',3],['normal',3],['uv',2]]){const data=new Float32Array(count*size);let offset=0;for(const p of parts){const a=p.attributes[key];if(a)data.set(a.array,offset);offset+=p.attributes.position.count*size;}out.setAttribute(key,new T.BufferAttribute(data,size));}parts.forEach(p=>p.dispose());out.computeBoundingSphere();return out;}
export function createWorld(scene,themeId='woodland'){
 const theme=themeFor(themeId),id=theme.id,rng=random(39+['woodland','frost','ember','clockwork'].indexOf(id)*97),group=new T.Group(),batches=new Map(),ambient=[],rotors=[];scene.add(group);
 const standard=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.88,...extra}),box=new T.BoxGeometry(1,1,1),rock=new T.DodecahedronGeometry(1,0),cone=new T.ConeGeometry(1,1,7),sphere=new T.SphereGeometry(1,12,8),cylinder=new T.CylinderGeometry(1,1,1,12),crystal=new T.OctahedronGeometry(1);
 const mats={earth:standard(id==='clockwork'?0x344e51:id==='ember'?0x39313b:0x655b4c),rock:standard(theme.rock,{flatShading:true}),edge:standard(theme.edge,{metalness:id==='clockwork'?.6:.12}),gold:standard(id==='frost'?0xc3d8e1:0xd2ae63,{metalness:.6,roughness:.38}),leaf:standard(0x45744f,{flatShading:true}),darkLeaf:standard(0x285841,{flatShading:true}),bark:standard(0x775334),snow:standard(0xddeaf0),glow:standard(theme.glow,{emissive:theme.glow,emissiveIntensity:id==='ember'?.8:.3,roughness:.32}),dark:standard(0x25454a,{metalness:.4})};
 function add(geometry,material,x,y,z,scale=[1,1,1],rotation=[0,0,0]){const g=geometry.index?geometry.toNonIndexed():geometry.clone();g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(...rotation)),new T.Vector3(...scale)));if(!batches.has(material))batches.set(material,[]);batches.get(material).push(g);}
 add(box,mats.earth,0,-.56,0,[10.55,.75,10.55]);add(box,mats.edge,0,-.12,0,[9.82,.18,9.82]);add(box,mats.gold,0,-.01,0,[9.48,.045,9.48]);add(box,id==='ember'?mats.glow:mats.earth,0,.035,0,[9.37,.05,9.37]);
 if(id!=='clockwork'){
  for(let i=0;i<44;i++){const side=i%4,t=(Math.floor(i/4)/10-.5)*10.7,x=side<2?t:(side===2?-5.2:5.2),z=side>=2?t:(side===0?-5.2:5.2);add(rock,i%4===0?mats.edge:mats.rock,x,-.53-rng()*.3,z,[.5+rng()*.35,.58+rng()*.45,.5+rng()*.35],[rng(),rng(),rng()]);}
  for(let i=0;i<24;i++)add(rock,mats.rock,(rng()-.5)*8,-1.28-rng()*1.1,(rng()-.5)*8,[.6+rng()*1.2,.6+rng()*1.4,.6+rng()*1.2],[rng(),rng(),rng()]);
 }else{
  add(box,mats.dark,0,-.8,0,[10.2,.16,10.2]);for(const s of [-1,1])for(let i=0;i<12;i++){const t=(i/11-.5)*9.7;add(box,mats.gold,t,-.45,s*5.34,[.30,.4,.12]);add(box,mats.gold,s*5.34,-.45,t,[.12,.4,.30]);}
  for(const x of [-4,4])for(const z of [-4,4]){add(cylinder,mats.gold,x,-1.1,z,[.3,1.5,.3]);add(cone,mats.dark,x,-2,z,[.45,.7,.45],[Math.PI,0,0]);}
 }
 const tileGeo=new T.ExtrudeGeometry(rounded(1.09,1.09,.06),{depth:.085,bevelEnabled:true,bevelSegments:2,bevelSize:.021,bevelThickness:.018,steps:1,curveSegments:3});tileGeo.rotateX(-Math.PI/2);
 const tileMaterials=theme.tiles.map((color,index)=>{
  const map=texture((c,s)=>{c.fillStyle='#'+new T.Color(color).getHexString();c.fillRect(0,0,s,s);
   for(let i=0;i<4800;i++){c.fillStyle=i%2?'#ffffff13':'#071b2520';const n=1+rng()*2;c.fillRect(rng()*s,rng()*s,n,n);}
   if(id==='clockwork'){c.strokeStyle=index?'#82602f55':'#c6ded455';c.lineWidth=2;c.strokeRect(14,14,s-28,s-28);for(const x of [19,s-19])for(const y of [19,s-19]){c.fillStyle='#c9ab71';c.beginPath();c.arc(x,y,3,0,Math.PI*2);c.fill();}}
   else if(id!=='woodland'||index){c.strokeStyle=id==='frost'?'#e9ffff68':id==='ember'?'#231d3260':'#68765a44';c.lineWidth=id==='frost'?1.5:2;for(let j=0;j<4;j++){let x=rng()*s,y=j%2?0:s;c.beginPath();c.moveTo(x,y);for(let k=0;k<4;k++){x+=(rng()-.5)*40;y+=(j%2?1:-1)*(12+rng()*23);c.lineTo(x,y);}c.stroke();}}
   else for(let i=0;i<300;i++){c.strokeStyle=i%2?'#b2d46e25':'#32552b30';const x=rng()*s,y=rng()*s;c.beginPath();c.moveTo(x,y);c.lineTo(x+1,y-4-rng()*6);c.stroke();}
  });map.wrapS=map.wrapT=T.RepeatWrapping;return new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:id==='clockwork'?.012:.025,roughness:id==='frost'?.43:id==='clockwork'?.52:.9,metalness:id==='clockwork'?.28:0});
 });
 const blades=[];
 for(let rank=1;rank<=8;rank++)for(let file=0;file<8;file++){
  const {x,z}=squarePosition(FILES[file]+rank),index=(file+rank)%2===1?0:1;add(tileGeo,tileMaterials[index],x,.08,z,[1,1,1],[0,((file+rank)%4)*Math.PI/2,0]);
  if(id==='woodland'&&!index)for(let j=0;j<7;j++){const a=rng()*Math.PI*2,r=.44+rng()*.05;blades.push({x:x+Math.sin(a)*r,z:z+Math.cos(a)*r,s:.06+rng()*.065,a});}
  if(id==='frost'&&!index&&rng()>.65)for(let j=0;j<2;j++)add(crystal,mats.glow,x+.42-j*.06,.18,z+.42,[.025,.05+j*.02,.025]);
 }
 if(blades.length){const grass=new T.InstancedMesh(new T.ConeGeometry(.018,.19,3),standard(0x4a8039),blades.length*3),dummy=new T.Object3D();blades.forEach((b,i)=>{for(let k=0;k<3;k++){dummy.position.set(b.x+(k-1)*.024,.18+b.s*.5,b.z);dummy.rotation.set(.1,b.a+k,(k-1)*.36);dummy.scale.set(1,b.s/.10,1);dummy.updateMatrix();grass.setMatrixAt(i*3+k,dummy.matrix);}});grass.receiveShadow=true;group.add(grass);}
 function tree(x,z,scale=1,snow=false){add(cylinder,mats.bark,x,.5*scale,z,[.14*scale,1.5*scale,.14*scale]);if(snow){for(let i=0;i<3;i++){add(cone,mats.darkLeaf,x,(.8+i*.45)*scale,z,[(.8-i*.15)*scale,.9*scale,(.8-i*.15)*scale]);add(cone,mats.snow,x,(.94+i*.45)*scale,z,[(.69-i*.15)*scale,.65*scale,(.69-i*.15)*scale]);}}else for(let i=0;i<7;i++){const a=i*2.4,r=i%2?.33:.53;add(rock,i%2?mats.leaf:mats.darkLeaf,x+Math.sin(a)*r*scale,(1.25+i*.13)*scale,z+Math.cos(a)*r*scale,[.72*scale,.60*scale,.69*scale],[rng(),rng(),rng()]);}}
 function crystalCluster(x,z,scale=1){for(let i=0;i<4;i++)add(crystal,i%2?mats.snow:mats.glow,x+(i-1.5)*.20,.25+i*.17,z+Math.sin(i)*.16,[.16*scale,(.60+i*.13)*scale,.18*scale],[0,i,.12*(i-1)]);}
 let waterfall;
 if(id==='woodland'){
  tree(-5.4,-4.6,1.12);tree(5.3,-4.7,.85);tree(-5.2,4.8,.5);tree(5.3,4.9,.58);
  for(let i=0;i<25;i++){const a=rng()*Math.PI*2,x=Math.sin(a)*5.16,z=Math.cos(a)*5.16;if(Math.abs(x)<4.73&&Math.abs(z)<4.73)continue;add(cylinder,mats.edge,x,.06,z,[.035,.20,.035]);add(sphere,i%2?standard(0xbd6e4f):mats.gold,x,.19,z,[.13,.07,.12]);if(i%3===0)add(rock,mats.leaf,x,-.10,z,[.4,.15,.35]);}
  const map=texture((c,w,h)=>{c.fillStyle='#78b8b1';c.fillRect(0,0,w,h);for(let i=0;i<38;i++){c.strokeStyle=i%2?'#e5f7dd70':'#559d9c70';c.lineWidth=1+rng()*4;c.beginPath();const x=rng()*w;c.moveTo(x,0);c.lineTo(x+rng()*8,h);c.stroke();}});map.wrapT=T.RepeatWrapping;
  waterfall=new T.Mesh(new T.PlaneGeometry(.72,3.0),new T.MeshStandardMaterial({map,transparent:true,opacity:.72,side:T.DoubleSide,roughness:.3}));waterfall.position.set(5.3,-1.63,1.4);waterfall.rotation.y=Math.PI/2;group.add(waterfall);
  for(let i=0;i<6;i++)add(sphere,mats.snow,5.28,-.12,1.1+i*.12,[.08,.035,.10]);
 }else if(id==='frost'){
  tree(-5.35,-4.65,1.05,true);tree(5.4,-4.9,.8,true);crystalCluster(-5.2,4.5,.6);crystalCluster(5.3,4.7,.7);
  for(const side of [-1,1])for(let i=0;i<7;i++){const z=-3.5+i*1.2;add(rock,mats.snow,side*5.1,-.09,z,[.45,.22,.54]);add(cone,mats.glow,side*5.25,-1.2-rng()*.4,z,[.11,.8+rng()*.5,.1],[Math.PI,0,0]);}
  const geo=new T.PlaneGeometry(32,3.7,36,4),position=geo.attributes.position,colors=new Float32Array(position.count*3);for(let i=0;i<position.count;i++){position.setY(i,position.getY(i)+Math.sin(position.getX(i)*.3)*.7);const col=new T.Color().setHSL(.44+(position.getY(i)+2)*.055,.6,.65);col.toArray(colors,i*3);}geo.setAttribute('color',new T.BufferAttribute(colors,3));geo.computeVertexNormals();const aurora=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.18,side:T.DoubleSide,depthWrite:false}));aurora.position.set(0,3.0,-12);group.add(aurora);ambient.push({root:aurora,kind:'aurora'});
 }else if(id==='ember'){
  for(const [x,z,s]of [[-5.4,-4.8,1],[5.3,-4.8,.75],[-5.1,4.8,.4],[5.2,4.8,.5]]){add(new T.CylinderGeometry(.35,1,1,7),mats.rock,x,.48*s,z,[s,1.7*s,s]);add(cylinder,mats.glow,x,1.32*s,z,[.33*s,.03,.33*s]);for(let i=0;i<4;i++)add(rock,mats.earth,x+(rng()-.5)*.5,.45*s,z+(rng()-.5)*.5,[.4,.7,.4],[0,rng(),.1]);}
  for(const side of [-1,1])for(let i=0;i<8;i++){const t=(i/7-.5)*9;add(box,mats.glow,side*5.26,-.36,t,[.045,.45,.055],[0,0,side*.3]);add(rock,mats.rock,t,-.04,side*5.0,[.28,.34+rng()*.3,.3]);}
  const glow=new T.PointLight(theme.glow,8,12,2);glow.position.set(0,-2,1);group.add(glow);
 }else{
  function rotor(x,y,z,r,axis){const root=new T.Group(),parts=[],matrix=new T.Matrix4();for(let i=0;i<16;i++){const a=i*Math.PI/8,g=box.clone();matrix.compose(new T.Vector3(Math.sin(a)*r,Math.cos(a)*r,0),new T.Quaternion().setFromEuler(new T.Euler(0,0,-a)),new T.Vector3(r*.21,r*.25,.14));g.applyMatrix4(matrix);parts.push(g);}const outer=new T.Mesh(merge(parts),mats.gold),circle=new T.Mesh(new T.TorusGeometry(r*.83,r*.12,6,32),mats.gold);root.add(outer,circle);root.position.set(x,y,z);if(axis==='y')root.rotation.x=Math.PI/2;group.add(root);rotors.push({root,axis,speed:(x<0?1:-1)*.14});}
  rotor(-4.1,-1.1,5.4,1.05,'z');rotor(4.4,-1.0,5.3,.78,'z');rotor(5.4,-.55,-1.9,.8,'y');rotor(-5.4,-.55,1.3,.65,'y');
  const clockMap=texture((c,s)=>{c.fillStyle='#e9d7a3';c.fillRect(0,0,s,s);c.translate(s/2,s/2);c.strokeStyle='#34585c';c.lineWidth=7;for(let i=0;i<12;i++){c.save();c.rotate(i*Math.PI/6);c.beginPath();c.moveTo(0,-s*.34);c.lineTo(0,-s*.41);c.stroke();c.restore();}c.lineWidth=9;c.beginPath();c.moveTo(-s*.20,-s*.12);c.lineTo(0,0);c.lineTo(s*.05,-s*.29);c.stroke();});
  const clockMat=new T.MeshStandardMaterial({map:clockMap,roughness:.6});
  for(const [x,z]of [[-5.2,-4.7],[5.2,-4.7]]){add(box,mats.dark,x,.60,z,[.62,1.6,.62]);add(box,mats.gold,x,1.25,z,[.85,.15,.85]);add(cone,mats.edge,x,1.65,z,[.50,.65,.5]);add(cylinder,mats.gold,x,.72,z+.36,[.37,.10,.37],[Math.PI/2,0,0]);add(new T.CircleGeometry(.31,32),clockMat,x,.72,z+.42);add(sphere,mats.glow,x,2.03,z,[.09,.14,.09]);}
  for(const side of [-1,1])for(let i=0;i<3;i++){const z=-2+i*2.7;add(cylinder,mats.gold,side*5.15,.20,z,[.065,.62,.065]);add(sphere,mats.glow,side*5.15,.58,z,[.12,.17,.12]);add(cone,mats.gold,side*5.15,.8,z,[.19,.18,.19]);}
 }
 // All 32 coordinate labels use one atlas and one draw call.
 const atlas=texture((c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle=id==='ember'?'#f1d4a1':'#304c4b';c.textAlign='center';c.textBaseline='middle';c.font='bold 90px Georgia';for(let i=0;i<16;i++)c.fillText(i<8?FILES[i]:String(i-7),(i+.5)*w/16,h/2);},2048,128),coordMat=new T.MeshBasicMaterial({map:atlas,transparent:true,depthWrite:false});
 function label(index,x,z,rotation=0){const g=new T.PlaneGeometry(.23,.23),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,(uv.getX(i)+index)/16);add(g,coordMat,x,.025,z,[1,1,1],[-Math.PI/2,0,rotation]);g.dispose();}
 for(let i=0;i<8;i++){label(i,(i-3.5)*TILE,4.77);label(i,(i-3.5)*TILE,-4.77,Math.PI);label(8+i,-4.77,(3.5-i)*TILE,-Math.PI/2);label(8+i,4.77,(3.5-i)*TILE,Math.PI/2);}
 for(const [material,parts]of batches){const m=new T.Mesh(merge(parts),material);m.castShadow=material!==coordMat;m.receiveShadow=true;group.add(m);}
 if(id!=='ember')for(let i=0;i<5;i++){const cloud=new T.Group(),material=standard(id==='frost'?0xc2d8e1:0xe9e7d2,{transparent:true,opacity:id==='clockwork'?.25:.40,depthWrite:false});for(let j=0;j<3;j++){const m=new T.Mesh(sphere,material);m.scale.set(1.4,.22,.70);m.position.set(j*.8,0,Math.sin(j)*.3);cloud.add(m);}cloud.position.set((rng()-.5)*25,-3.4-rng()*1.3,(rng()-.5)*25);group.add(cloud);ambient.push({root:cloud,x:cloud.position.x,phase:rng()*6.28,kind:'cloud'});}
 const count=id==='frost'?95:55,positions=new Float32Array(count*3),initial=[];for(let i=0;i<count;i++){const x=(rng()-.5)*13,y=.2+rng()*4,z=(rng()-.5)*13;positions.set([x,y,z],i*3);initial.push({x,y,z,phase:rng()*6.28});}
 const motes=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(positions,3)),new T.PointsMaterial({color:id==='frost'?0xe1fbff:theme.glow,size:id==='frost'?.035:.045,transparent:true,opacity:.6,depthWrite:false}));group.add(motes);
 return{group,theme:id,update(time,reduced){if(reduced)return;for(const a of ambient){if(a.kind==='cloud')a.root.position.x=a.x+Math.sin(time*.06+a.phase)*.6;else a.root.material.opacity=.16+Math.sin(time*.3)*.035;}for(const r of rotors)r.root.rotation[r.axis]=time*r.speed;if(waterfall)waterfall.material.map.offset.y=-time*.18;
   if(id==='frost'||id==='ember'){for(let i=0;i<count;i++){const p=initial[i];positions[i*3]=p.x+Math.sin(time*.25+p.phase)*.22;positions[i*3+1]=id==='frost'?4-((time*.23+p.y)%4):(time*.28+p.y)%4;}motes.geometry.attributes.position.needsUpdate=true;}else motes.rotation.y=time*.01;
  },dispose(){scene.remove(group);const geos=new Set(),materials=new Set(),textures=new Set();group.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry)geos.add(o.geometry);if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material]){materials.add(m);for(const v of Object.values(m))if(v?.isTexture)textures.add(v);}});geos.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());}
 };
}
