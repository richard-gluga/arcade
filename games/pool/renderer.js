import * as THREE from './vendor/three.module.min.js';
import {R,POCKETS} from './physics.js';
import {viewports,paneAt,normalizedPoint,overheadFrame} from './views.js';
export const COLORS=['#f5f0df','#edb821','#215bd3','#c52c30','#793cad','#eb7226','#16825c','#8f243b','#101218','#edb821','#215bd3','#c52c30','#793cad','#eb7226','#16825c','#8f243b'];
const UP=new THREE.Vector3(0,1,0), MAX_PATH=2048;

function canvasTexture(width,height,paint){
  const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;paint(canvas.getContext('2d'),width,height);
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;return texture;
}
function roundedShape(w,h,r){
  const x=-w/2,y=-h/2,s=new THREE.Shape();
  s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);
  s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
  s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);
  s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s;
}
// Static pieces sharing a finish become one draw call, regardless of their count.
function mergeGeometry(parts){
  const total=parts.reduce((n,p)=>n+p.attributes.position.count,0),result=new THREE.BufferGeometry();
  for(const [key,size] of [['position',3],['normal',3],['uv',2]]){
    const data=new Float32Array(total*size);let offset=0;
    for(const part of parts){const attr=part.getAttribute(key);if(attr)data.set(attr.array,offset);offset+=part.attributes.position.count*size;}
    result.setAttribute(key,new THREE.BufferAttribute(data,size));
  }
  for(const part of parts)part.dispose();result.computeBoundingSphere();return result;
}

export class PoolRenderer {
  constructor(canvas){
    this.canvas=canvas;this.renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
    this.maxPixelRatio=Math.min(devicePixelRatio,1.5);this.pixelRatio=this.maxPixelRatio;
    this.renderer.setPixelRatio(this.pixelRatio);this.renderer.setClearColor(0x101a16);
    this.renderer.info.autoReset=false;
    this.renderer.outputColorSpace=THREE.SRGBColorSpace;
    this.scene=new THREE.Scene();this.scene.background=new THREE.Color(0x101a16);
    this.scene.fog=new THREE.Fog(0x101a16,4.8,13);
    this.scene.add(new THREE.HemisphereLight(0xe3f1ed,0x18221a,1.55));
    const key=new THREE.DirectionalLight(0xffefcf,2.1);key.position.set(-1.8,4,1.6);this.scene.add(key);
    const fill=new THREE.DirectionalLight(0xb5d9e0,.8);fill.position.set(2,2,-2);this.scene.add(fill);
    this.top=new THREE.OrthographicCamera(-3,3,2,-2,.1,30);this.top.position.set(0,8,0);this.top.up.set(0,0,-1);this.top.lookAt(0,0,0);
    this.first=new THREE.PerspectiveCamera(59,1,.018,25);this.first.layers.enable(1);
    this.camera=this.top;this.view='top';this.batch=new Map();this.ballRotations=[];this.lastX=new Float64Array(16).fill(NaN);this.lastZ=new Float64Array(16).fill(NaN);
    this.temp=new THREE.Object3D();this.axis=new THREE.Vector3();
    this.makeTable();this.makeRoom();this.flushStatic();this.makeBalls();this.makeCue();this.makePaths();
    this.raycaster=new THREE.Raycaster();this.pointer=new THREE.Vector2();this.hit=new THREE.Vector3();this.plane=new THREE.Plane(UP,0);
    this.slowFrames=0;this.fastFrames=0;this.lastDrawTime=0;
    this.resizeObserver=new ResizeObserver(()=>{this.resize();this.onInvalidate?.();});this.resizeObserver.observe(canvas.parentElement);this.resize();
  }
  staticMesh(geometry,material,{x=0,y=0,z=0,rx=0,ry=0,rz=0,layer=0}={}){
    const matrix=new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(1,1,1));
    let geo=geometry.index?geometry.toNonIndexed():geometry;if(geo!==geometry)geometry.dispose();geo.applyMatrix4(matrix);
    const key=material.uuid+':'+layer;if(!this.batch.has(key))this.batch.set(key,{material,parts:[],layer});this.batch.get(key).parts.push(geo);
  }
  box(w,h,d,x,y,z,material,layer=0){this.staticMesh(new THREE.BoxGeometry(w,h,d),material,{x,y,z,layer});}
  flushStatic(){for(const {material,parts,layer} of this.batch.values()){const mesh=new THREE.Mesh(mergeGeometry(parts),material);mesh.layers.set(layer);mesh.matrixAutoUpdate=false;mesh.updateMatrix();this.scene.add(mesh);}this.batch.clear();}
  extrude(shape,depth,material,y,bevel=.012){this.staticMesh(new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2,steps:1,curveSegments:10}),material,{y,rx:-Math.PI/2});}
  makeTable(){
    const wood=canvasTexture(512,128,(ctx,w,h)=>{ctx.fillStyle='#291811';ctx.fillRect(0,0,w,h);for(let y=0;y<h;y++){ctx.strokeStyle=`rgba(${y%3?'103,59,31':'6,4,2'},${.13+(y%7)*.018})`;ctx.beginPath();for(let x=0;x<=w;x+=8){const yy=y+Math.sin(x*.026+y*.8)*1.2; if(!x)ctx.moveTo(x,yy);else ctx.lineTo(x,yy);}ctx.stroke();}});wood.wrapS=wood.wrapT=THREE.RepeatWrapping;wood.repeat.set(1.6,1.6);
    const woodFinish=new THREE.MeshPhongMaterial({map:wood,color:0xd5b18d,shininess:55,specular:0x685642});
    const darkWood=new THREE.MeshPhongMaterial({color:0x171310,shininess:24,specular:0x433629});
    const brass=new THREE.MeshPhongMaterial({color:0x96703f,shininess:85,specular:0xbfa571});
    const leather=new THREE.MeshPhongMaterial({color:0x101311,shininess:16,specular:0x24251e});
    const pocketBlack=new THREE.MeshBasicMaterial({color:0x010403});
    const cushion=new THREE.MeshPhongMaterial({color:0x064e3e,shininess:7,specular:0x0b2820});
    const cushionTop=new THREE.MeshBasicMaterial({color:0x12624f});
    const frame=roundedShape(4.7,2.7,.17);frame.holes.push(roundedShape(4.08,2.08,.12));
    this.extrude(roundedShape(4.66,2.66,.17),.17,darkWood,-.25,.025);
    this.extrude(frame,.12,woodFinish,-.087,.022);
    const trim=roundedShape(4.715,2.715,.18);trim.holes.push(roundedShape(4.685,2.685,.17));this.extrude(trim,.016,brass,-.077,.003);
    const apron=roundedShape(4.62,2.62,.15);apron.holes.push(roundedShape(4.57,2.57,.14));this.extrude(apron,.022,brass,-.25,.002);
    const clothTexture=canvasTexture(1024,512,(ctx,w,h)=>{
      ctx.fillStyle='#07533f';ctx.fillRect(0,0,w,h);const glow=ctx.createRadialGradient(w*.47,h*.43,20,w*.5,h*.5,w*.62);glow.addColorStop(0,'#168b6b');glow.addColorStop(.65,'#087456');glow.addColorStop(1,'#054834');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
      let seed=27;for(let i=0;i<55000;i++){seed=(seed*16807)%2147483647;const x=seed%w;seed=(seed*16807)%2147483647;ctx.fillStyle=i%2?'#e7ffeb0a':'#002c2119';ctx.fillRect(x,seed%h,1,1);}
      for(let edge=0;edge<4;edge++){ctx.save();ctx.translate(w/2,h/2);ctx.rotate(edge*Math.PI/2);const horizontal=edge%2===0,ew=horizontal?w:h,eh=horizontal?h:w;const shade=ctx.createLinearGradient(0,-eh/2,0,-eh/2+18);shade.addColorStop(0,'#001a13a0');shade.addColorStop(1,'#001a1300');ctx.fillStyle=shade;ctx.fillRect(-ew/2,-eh/2,ew,18);ctx.restore();}
      ctx.fillStyle='#d2f5df35';for(const x of [256,748]){ctx.beginPath();ctx.arc(x,256,2,0,Math.PI*2);ctx.fill();}
      ctx.strokeStyle='#d5efdb14';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(256,0);ctx.lineTo(256,512);ctx.stroke();
      ctx.fillStyle='#d0f0d710';ctx.textAlign='center';ctx.font='28px Georgia';ctx.fillText('B A I Z E',512,274);
    });clothTexture.anisotropy=4;
    const s=new THREE.Shape(),p=.135;s.moveTo(-2+p,-1);s.lineTo(-p,-1);s.absarc(0,-1,p,Math.PI,0,true);s.lineTo(2-p,-1);s.absarc(2,-1,p,Math.PI,Math.PI/2,true);s.lineTo(2,1-p);s.absarc(2,1,p,-Math.PI/2,-Math.PI,true);s.lineTo(p,1);s.absarc(0,1,p,0,-Math.PI,true);s.lineTo(-2+p,1);s.absarc(-2,1,p,0,-Math.PI/2,true);s.lineTo(-2,-1+p);s.absarc(-2,-1,p,Math.PI/2,0,true);s.closePath();
    const cloth=new THREE.ShapeGeometry(s,24),uv=cloth.getAttribute('uv'),pos=cloth.getAttribute('position');for(let i=0;i<uv.count;i++)uv.setXY(i,(pos.getX(i)+2)/4,(pos.getY(i)+1)/2);
    this.staticMesh(cloth,new THREE.MeshBasicMaterial({map:clothTexture,fog:false}),{y:.002,rx:-Math.PI/2});
    for(const z of [-1,1])for(const x of [-1,1]){
      const cs=new THREE.Shape();cs.moveTo(x*.145,-z*1);cs.lineTo(x*1.86,-z*1);cs.lineTo(x*1.96,-z*1.115);cs.lineTo(x*.22,-z*1.115);cs.closePath();this.extrude(cs,.053,cushion,.002,.006);
      this.box(1.59,.003,.016,x*1.02,.059,z*1.078,cushionTop);
    }
    for(const x of [-1,1]){const cs=new THREE.Shape();cs.moveTo(x*2,-.86);cs.lineTo(x*2,.86);cs.lineTo(x*2.115,.96);cs.lineTo(x*2.115,-.96);cs.closePath();this.extrude(cs,.053,cushion,.002,.006);}
    for(const [x,z] of POCKETS){
      this.staticMesh(new THREE.TorusGeometry(.137,.016,8,32),leather,{x,y:.066,z,rx:Math.PI/2});
      this.staticMesh(new THREE.CylinderGeometry(.126,.1,.18,32,1,true),leather,{x,y:-.06,z});
      this.staticMesh(new THREE.CircleGeometry(.13,32),pocketBlack,{x,y:.063,z,rx:-Math.PI/2});
    }
    const inlay=new THREE.MeshBasicMaterial({color:0xcab87a});
    for(const z of [-1.23,1.23])for(const x of [-1.5,-1,-.5,.5,1,1.5])this.staticMesh(new THREE.BoxGeometry(.019,.003,.031),inlay,{x,y:.058,z,ry:Math.PI/4});
    for(const x of [-2.23,2.23])for(const z of [-.5,0,.5])this.staticMesh(new THREE.BoxGeometry(.019,.003,.031),inlay,{x,y:.058,z,ry:Math.PI/4});
    for(const x of [-1.7,1.7])for(const z of [-.85,.85]){this.box(.2,.6,.2,x,-.55,z,darkWood);this.box(.205,.045,.205,x,-.82,z,brass);}
    this.box(.31,.003,.07,0,.057,1.235,brass);
    const plate=canvasTexture(256,64,(ctx,w,h)=>{ctx.fillStyle='#1a201a';ctx.fillRect(0,0,w,h);ctx.fillStyle='#d3bb7d';ctx.font='bold 29px Georgia';ctx.textAlign='center';ctx.fillText('B A I Z E',w/2,42);});
    this.staticMesh(new THREE.PlaneGeometry(.285,.055),new THREE.MeshBasicMaterial({map:plate}),{x:0,y:.06,z:1.235,rx:-Math.PI/2});
  }
  makeRoom(){
    const floorTex=canvasTexture(512,512,(ctx,w,h)=>{ctx.fillStyle='#17231b';ctx.fillRect(0,0,w,h);ctx.strokeStyle='#33433050';for(let i=0;i<w;i+=64){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,h);ctx.stroke();}ctx.strokeStyle='#0b120f';for(let i=0;i<w;i+=64){const y=i%128?190:350;ctx.beginPath();ctx.moveTo(i,y);ctx.lineTo(i+64,y);ctx.stroke();}});floorTex.wrapS=floorTex.wrapT=THREE.RepeatWrapping;floorTex.repeat.set(7,7);
    this.staticMesh(new THREE.PlaneGeometry(18,18),new THREE.MeshBasicMaterial({map:floorTex,color:0x7b8978}),{y:-.86,rx:-Math.PI/2});
    const wall=new THREE.MeshBasicMaterial({color:0x15271f}),panels=new THREE.MeshBasicMaterial({color:0x223129}),trim=new THREE.MeshBasicMaterial({color:0x686044});
    for(const z of [-5,5]){this.box(12,4,.15,0,1.1,z,wall,1);this.box(12,.65,.18,0,-.45,z,panels,1);this.box(12,.015,.2,0,-.1,z,trim,1);}
    for(const x of [-6,6]){this.box(.15,4,10,x,1.1,0,wall,1);this.box(.18,.65,10,x,-.45,0,panels,1);this.box(.2,.015,10,x,-.1,0,trim,1);}
    const light=new THREE.MeshBasicMaterial({color:0xffe4ad}),fixture=new THREE.MeshBasicMaterial({color:0x292b22});
    for(const z of [-4.88,4.88])for(const x of [-3,0,3]){this.box(.09,.52,.06,x,1.2,z,fixture,1);this.box(.035,.42,.07,x,1.2,z,light,1);}
    for(const x of [-5.88,5.88])for(const z of [-3,0,3]){this.box(.06,.52,.09,x,1.2,z,fixture,1);this.box(.07,.42,.035,x,1.2,z,light,1);}
    const halo=canvasTexture(64,64,ctx=>{const g=ctx.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#efd39222');g.addColorStop(1,'#efd39200');ctx.fillStyle=g;ctx.fillRect(0,0,64,64);});
    const glow=new THREE.MeshBasicMaterial({map:halo,transparent:true,depthWrite:false,side:THREE.DoubleSide});
    for(const z of [-4.85,4.85])for(const x of [-3,0,3])this.staticMesh(new THREE.PlaneGeometry(1.4,2),glow,{x,y:1.2,z,layer:1});
    for(const x of [-5.85,5.85])for(const z of [-3,0,3])this.staticMesh(new THREE.PlaneGeometry(1.4,2),glow,{x,y:1.2,z,ry:Math.PI/2,layer:1});
  }
  makeBalls(){
    const atlas=canvasTexture(2048,1024,(ctx)=>{for(let n=0;n<16;n++){
      const x=(n%4)*512,y=Math.floor(n/4)*256;ctx.save();ctx.translate(x,y);ctx.fillStyle=n>8?'#f4eee1':COLORS[n];ctx.fillRect(0,0,512,256);
      if(n>8){ctx.fillStyle=COLORS[n];ctx.fillRect(0,68,512,120);}
      if(n)for(const cx of [128,384]){ctx.fillStyle='#fffaed';ctx.beginPath();ctx.arc(cx,128,33,0,Math.PI*2);ctx.fill();ctx.fillStyle='#101a19';ctx.font='bold 45px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(n),cx,131);}
      else for(const cx of [64,192,320,448]){ctx.fillStyle='#b14132';ctx.beginPath();ctx.arc(cx,128,2.5,0,Math.PI*2);ctx.fill();}ctx.restore();
    }});atlas.anisotropy=4;
    const faces=[];for(let i=0;i<6;i++){const c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d');ctx.fillStyle=i===2?'#78827b':'#172a25';ctx.fillRect(0,0,128,128);if(i!==3){ctx.fillStyle='#fff3d5';ctx.fillRect(20,12,82,15);ctx.fillStyle='#9ac2bd';ctx.fillRect(5,48,11,50);}faces.push(c);}
    const env=new THREE.CubeTexture(faces);env.colorSpace=THREE.SRGBColorSpace;env.needsUpdate=true;
    const material=new THREE.MeshPhongMaterial({map:atlas,color:0xffffff,specular:0xffffff,shininess:110,envMap:env,reflectivity:.23,combine:THREE.MixOperation});
    material.onBeforeCompile=shader=>{shader.vertexShader='attribute vec2 ballTile;\n'+shader.vertexShader;shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nvMapUv = (clamp(vMapUv, vec2(0.002), vec2(0.998)) + ballTile) * 0.25;');};
    material.customProgramCacheKey=()=> 'baize-ball-atlas-v1';
    const geometry=new THREE.SphereGeometry(R,32,20),tiles=new Float32Array(32);for(let n=0;n<16;n++){tiles[n*2]=n%4;tiles[n*2+1]=3-Math.floor(n/4);this.ballRotations.push(new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI/2,0,n*.3)));}
    geometry.setAttribute('ballTile',new THREE.InstancedBufferAttribute(tiles,2));this.ballsMesh=new THREE.InstancedMesh(geometry,material,16);this.ballsMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);this.ballsMesh.frustumCulled=false;this.scene.add(this.ballsMesh);
    const shadowTexture=canvasTexture(64,64,ctx=>{const g=ctx.createRadialGradient(32,32,9,32,32,32);g.addColorStop(0,'#000000b0');g.addColorStop(.55,'#00000050');g.addColorStop(1,'#00000000');ctx.fillStyle=g;ctx.fillRect(0,0,64,64);});
    this.shadows=new THREE.InstancedMesh(new THREE.PlaneGeometry(R*3.3,R*3.3),new THREE.MeshBasicMaterial({map:shadowTexture,transparent:true,depthWrite:false}),16);this.shadows.instanceMatrix.setUsage(THREE.DynamicDrawUsage);this.shadows.frustumCulled=false;this.shadows.renderOrder=1;this.scene.add(this.shadows);
  }
  makeCue(){
    this.cue=new THREE.Group();const make=(length,top,bottom,center,material)=>{const mesh=new THREE.Mesh(new THREE.CylinderGeometry(top,bottom,length,16),material);mesh.rotation.z=-Math.PI/2;mesh.position.x=center;this.cue.add(mesh);};
    const maple=canvasTexture(256,64,(ctx,w,h)=>{ctx.fillStyle='#c59d63';ctx.fillRect(0,0,w,h);for(let y=0;y<h;y+=3){ctx.strokeStyle='#69452620';ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(60,y+2,180,y-2,w,y);ctx.stroke();}});
    make(.96,.009,.016,-.61,new THREE.MeshPhongMaterial({map:maple,shininess:45,specular:0x77684f}));
    make(.48,.016,.021,-1.32,new THREE.MeshPhongMaterial({color:0x172723,shininess:70,specular:0x8f805f}));
    const brass=new THREE.MeshPhongMaterial({color:0xbc9f63,shininess:90});for(const x of [-1.08,-1.12,-1.53])make(.012,.018,.018,x,brass);
    make(.036,.009,.009,-.112,new THREE.MeshPhongMaterial({color:0xe9e6d7,shininess:65}));make(.012,.0095,.0095,-.088,new THREE.MeshPhongMaterial({color:0x51a6a6,shininess:8}));
    this.scene.add(this.cue);
  }
  makePaths(){
    this.paths=new THREE.Group();this.pathLines=[];this.pathEnds=[];
    for(const color of [0xffedc2,0x71e3c5]){
      const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(MAX_PATH*3),3).setUsage(THREE.DynamicDrawUsage));geometry.setAttribute('lineDistance',new THREE.BufferAttribute(new Float32Array(MAX_PATH),1).setUsage(THREE.DynamicDrawUsage));geometry.setDrawRange(0,0);
      const line=new THREE.Line(geometry,new THREE.LineDashedMaterial({color,transparent:true,opacity:.82,dashSize:.044,gapSize:.028,depthTest:false}));line.frustumCulled=false;line.renderOrder=3;this.pathLines.push(line);this.paths.add(line);
      const end=new THREE.Mesh(new THREE.RingGeometry(R*.82,R*.9,32),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.75,side:THREE.DoubleSide,depthTest:false}));end.rotation.x=-Math.PI/2;end.renderOrder=4;this.pathEnds.push(end);this.paths.add(end);
    }
    this.paths.visible=false;this.scene.add(this.paths);
  }
  resize(){
    this.needsRender=true;const w=this.canvas.parentElement.clientWidth,h=this.canvas.parentElement.clientHeight;if(!w||!h)return;
    this.width=w;this.height=h;this.renderer.setSize(w,h,false);
    const style=getComputedStyle(this.canvas.parentElement),insets=Object.fromEntries(['top','bottom','left','right'].map(side=>[side,parseFloat(style.getPropertyValue('--arena-'+side))||0]));
    if(this.view==='split'){
      this.panes=viewports(this.view,Math.max(1,w-insets.left-insets.right),Math.max(1,h-insets.top-insets.bottom));
      for(const pane of this.panes){pane.x+=insets.left;pane.y+=insets.top;}
    }else this.panes=viewports(this.view,w,h);
    for(const pane of this.panes){
      if(pane.view==='top'){
        const {portrait,...bounds}=overheadFrame(pane.width,pane.height,this.view==='top'?insets:{});
        this.top.up.set(portrait?-1:0,0,portrait?0:-1);this.top.lookAt(0,0,0);
        Object.assign(this.top,bounds);this.top.updateProjectionMatrix();
      }else{this.first.aspect=pane.width/pane.height;this.first.updateProjectionMatrix();}
    }
    this.onLayout?.(this.panes);
  }
  setView(view){this.view=view;this.camera=view==='cue'?this.first:this.top;this.cameraSnap=true;this.resize();}
  paneAt(clientX,clientY){const rect=this.canvas.getBoundingClientRect();return paneAt(this.panes,clientX-rect.left,clientY-rect.top);}
  tablePoint(clientX,clientY){
    const rect=this.canvas.getBoundingClientRect(),pane=this.paneAt(clientX,clientY);if(!pane)return null;
    const point=normalizedPoint(pane,clientX-rect.left,clientY-rect.top);this.pointer.set(point.x,point.y);
    this.raycaster.setFromCamera(this.pointer,pane.view==='top'?this.top:this.first);return this.raycaster.ray.intersectPlane(this.plane,this.hit);
  }
  setPaths(prediction,visible){
    this.needsRender=true;this.paths.visible=!!visible&&!!prediction;if(!this.paths.visible)return;
    const first=prediction.events.find(e=>e.type==='hit'&&(e.a===0||e.b===0)),ids=[0,first?(first.a===0?first.b:first.a):-1];
    for(let index=0;index<2;index++){
      const path=prediction.paths.get(ids[index]),line=this.pathLines[index],end=this.pathEnds[index];line.visible=end.visible=!!path&&path.length>1;if(!line.visible)continue;
      const position=line.geometry.attributes.position,distance=line.geometry.attributes.lineDistance,count=Math.min(path.length,MAX_PATH);let length=0;
      for(let i=0;i<count;i++){const [x,z]=path[i];position.setXYZ(i,x,.07,z);if(i)length+=Math.hypot(x-path[i-1][0],z-path[i-1][1]);distance.setX(i,length);}
      position.needsUpdate=distance.needsUpdate=true;line.geometry.setDrawRange(0,count);const last=path[count-1];end.position.set(last[0],.073,last[1]);
    }
  }
  render(balls,{angle,power,side,roll,ready,moving,placement,now=performance.now()}){
    if(!moving&&!this.needsRender)return false;
    clearTimeout(this.refineTimer);this.needsRender=false;
    const since=now-this.lastDrawTime;this.lastDrawTime=now;
    for(const b of balls){
      const n=b.id,rotation=this.ballRotations[n],dx=b.x-this.lastX[n],dz=b.z-this.lastZ[n],d=Math.hypot(dx,dz);
      if(b.active&&d>.000001&&d<.3){this.axis.set(dz,0,-dx).normalize();this.temp.quaternion.setFromAxisAngle(this.axis,d/R);rotation.premultiply(this.temp.quaternion);}
      this.lastX[n]=b.x;this.lastZ[n]=b.z;this.temp.position.set(b.x,R+.004,b.z);this.temp.quaternion.copy(rotation);this.temp.scale.setScalar(b.active?1:0);this.temp.updateMatrix();this.ballsMesh.setMatrixAt(n,this.temp.matrix);
      this.temp.position.set(b.x+.008,.003,b.z-.008);this.temp.quaternion.setFromAxisAngle(this.axis.set(1,0,0),-Math.PI/2);this.temp.updateMatrix();this.shadows.setMatrixAt(n,this.temp.matrix);
    }
    this.ballsMesh.instanceMatrix.needsUpdate=this.shadows.instanceMatrix.needsUpdate=true;
    const cue=balls[0],ux=Math.cos(angle),uz=Math.sin(angle);this.cue.visible=ready&&!placement&&cue.active;
    this.cue.position.set(cue.x-ux*power*.1-uz*side*.025,R+roll*.025,cue.z-uz*power*.1+ux*side*.025);this.cue.rotation.y=-angle;
    if(this.view!=='top'&&(!moving||this.cameraSnap)){this.cameraSnap=false;this.first.position.set(cue.x-ux*.76,.31,cue.z-uz*.76);this.first.lookAt(cue.x+ux*1.6,.035,cue.z+uz*1.6);}
    const begin=performance.now();this.renderer.info.reset();
    this.renderer.setScissorTest(false);this.renderer.setViewport(0,0,this.width,this.height);this.renderer.clear();
    this.renderer.setScissorTest(true);
    for(const pane of this.panes){
      this.renderer.setViewport(pane.x,this.height-pane.y-pane.height,pane.width,pane.height);
      this.renderer.setScissor(pane.x,this.height-pane.y-pane.height,pane.width,pane.height);
      this.scene.fog.near=pane.view==='top'?12:4.8;this.scene.fog.far=pane.view==='top'?30:13;
      this.renderer.render(this.scene,pane.view==='top'?this.top:this.first);
    }
    this.renderer.setScissorTest(false);this.renderer.setViewport(0,0,this.width,this.height);
    const cost=performance.now()-begin;
    // Reduce just the canvas resolution if a device cannot sustain interactive rendering.
    if(since<350&&since>0&&(cost>22||since>42)){this.slowFrames++;this.fastFrames=0;}else if(since<22&&cost<10){this.fastFrames++;this.slowFrames=Math.max(0,this.slowFrames-1);}
    let ratio=this.pixelRatio;if(this.slowFrames>=16){ratio=Math.max(.7,this.pixelRatio*.85);this.slowFrames=0;}else if(this.fastFrames>=180){ratio=Math.min(this.maxPixelRatio,this.pixelRatio*1.1);this.fastFrames=0;}
    if(Math.abs(ratio-this.pixelRatio)>.01){this.pixelRatio=ratio;this.renderer.setPixelRatio(ratio);this.resize();this.onInvalidate?.();}
    if(!moving&&this.pixelRatio<this.maxPixelRatio)this.refineTimer=setTimeout(()=>{this.pixelRatio=this.maxPixelRatio;this.slowFrames=0;this.renderer.setPixelRatio(this.pixelRatio);this.resize();this.onInvalidate?.();},650);
    return true;
  }
}
