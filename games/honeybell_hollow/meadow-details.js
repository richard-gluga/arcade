import * as T from './vendor/three/three.js';
import {EXPEDITIONS,LANDMARKS,SHELTERS} from './contract.js';
import {HIVE,PATCHES} from './core.js';
import {gardenTime,gardenWind,glowMap,seeded} from './garden-art.js';

const tileSize=12,fieldCount=49*60;
const bladeGeometry=(()=>{const pos=[],colors=[],index=[];for(let k=0;k<3;k++){const angle=k*2.4,c=Math.cos(angle),s=Math.sin(angle),base=pos.length/3;for(let j=0;j<4;j++){const t=j/3,w=(1-t)*.055;for(const side of [-1,1]){const x=side*w+t*t*.15;pos.push(x*c,t*.6,x*s);colors.push(.52+t*.4,.67+t*.32,.4+t*.38);}}for(let j=0;j<3;j++){const a=base+j*2;index.push(a,a+1,a+2,a+1,a+3,a+2);}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(index);g.computeVertexNormals();return g;})();
const cloverGeometry=(()=>{const pos=[],idx=[];for(let k=0;k<3;k++){const a=k*Math.PI*2/3,base=pos.length/3;pos.push(0,.04,0);for(let j=0;j<=8;j++){const b=j/8*Math.PI*2,r=.12*(1-.2*Math.cos(b));pos.push(Math.sin(a)*.12+Math.sin(b)*r,.06+Math.sin(b)*.025,Math.cos(a)*.12+Math.cos(b)*r);}for(let j=0;j<8;j++)idx.push(base,base+j+1,base+j+2);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g;})();
const clearings=[{...HIVE,r:4.2},...PATCHES.map(p=>({...p,r:2.3})),...EXPEDITIONS.map(p=>({...p,r:5.2})),...LANDMARKS.map(p=>({...p,r:5})),...SHELTERS.map(p=>({...p,r:1.9}))];
const waterAreas=[{x:9,z:15,rx:5.7,rz:3.8},{x:96,z:59,rx:11.5,rz:9.5},{x:57,z:34,rx:7.5,rz:5},...EXPEDITIONS.filter((_,i)=>i%3===1).map(p=>({x:p.x-6,z:p.z,rx:2.8,rz:11.5}))];
function emptyGround(x,z){return !waterAreas.some(p=>((p.x-x)/p.rx)**2+((p.z-z)/p.rz)**2<1)&&!clearings.some(p=>Math.abs(x-p.x)<p.r&&Math.abs(z-p.z)<p.r&&(x-p.x)**2+(z-p.z)**2<p.r*p.r)&&!(x>-23&&x<20&&Math.abs(z-(x<0?2:-x*.55))<1.15);}

export class MeadowDetails {
  constructor(scene){
    const grassMat=new T.MeshLambertMaterial({color:0xb2c788,vertexColors:true,side:T.DoubleSide});
    grassMat.onBeforeCompile=shader=>{shader.uniforms.uGardenTime=gardenTime;shader.uniforms.uGardenWind=gardenWind;shader.vertexShader='uniform float uGardenTime;uniform float uGardenWind;\n'+shader.vertexShader;shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      float phase=instanceMatrix[3].x*.5+instanceMatrix[3].z*.35;
      transformed.x+=sin(uGardenTime*1.7+phase)*position.y*position.y*uGardenWind;
      transformed.z+=cos(uGardenTime*1.3+phase)*position.y*position.y*uGardenWind*.5;
    `);};grassMat.customProgramCacheKey=()=> 'honeybell-grass-v1';
    this.grass=new T.InstancedMesh(bladeGeometry,grassMat,fieldCount);
    this.clover=new T.InstancedMesh(cloverGeometry,new T.MeshLambertMaterial({color:0x83a866,side:T.DoubleSide}),Math.ceil(fieldCount/3));
    this.blossoms=new T.InstancedMesh(new T.SphereGeometry(.095,7,4),new T.MeshLambertMaterial({color:0xffffff}),Math.ceil(fieldCount/5));
    for(const m of [this.grass,this.clover,this.blossoms]){m.frustumCulled=false;m.receiveShadow=true;m.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(m);}
    this.glows=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:0xffe7ae,map:glowMap(),transparent:true,depthWrite:false,blending:T.AdditiveBlending}),56);this.glows.frustumCulled=false;scene.add(this.glows);
    const wing=new T.Shape();wing.moveTo(0,0);wing.bezierCurveTo(-.1,.6,-1,.85,-.75,.25);wing.bezierCurveTo(-1,-.35,-.35,-.5,0,0);
    this.butterflies=new T.InstancedMesh(new T.ShapeGeometry(wing,8),new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide}),12);this.butterflies.frustumCulled=false;scene.add(this.butterflies);
    this.dummy=new T.Object3D();this.color=new T.Color();this.fieldKey='';this.rebuilds=0;
    for(let i=0;i<12;i++)this.butterflies.setColorAt(i,new T.Color([0xf4bda5,0xf4d98c,0xbdc4e8][Math.floor(i/2)%3]));
  }
  rebuild(x,z){
    const tx=Math.floor(x/tileSize),tz=Math.floor(z/tileSize),key=tx+':'+tz;if(this.fieldKey===key)return;this.fieldKey=key;this.rebuilds++;
    const d=this.dummy;let blades=0,clovers=0,flowers=0;
    for(let a=tx-3;a<=tx+3;a++)for(let b=tz-3;b<=tz+3;b++){const rand=seeded(((a+1000)*73856093^(b+1000)*19349663)>>>0);for(let j=0;j<60;j++){const px=(a+rand())*tileSize,pz=(b+rand())*tileSize,scale=.45+rand()*.7,angle=rand()*6.28;if(!emptyGround(px,pz))continue;
      d.position.set(px,.025,pz);d.rotation.set(0,angle,0);d.scale.setScalar(scale);d.updateMatrix();this.grass.setMatrixAt(blades,d.matrix);this.color.setHSL(.22+rand()*.035,.26+rand()*.15,.52+rand()*.12);this.grass.setColorAt(blades++,this.color);
      if(j%3===0){d.position.set(px+.3,.05,pz+.2);d.scale.setScalar(.8+rand());d.updateMatrix();this.clover.setMatrixAt(clovers++,d.matrix);}
      if(j%5===0){d.position.set(px,.2+scale*.2,pz);d.scale.set(.9,.6,.9);d.updateMatrix();this.blossoms.setMatrixAt(flowers,d.matrix);this.color.set([0xf7e8b8,0xf3bdce,0xe7e2ed,0xd9b8d5][j%4]);this.blossoms.setColorAt(flowers++,this.color);}
    }}
    for(const [mesh,n]of [[this.grass,blades],[this.clover,clovers],[this.blossoms,flowers]]){mesh.count=n;mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;}
  }
  render(s,{home,look,camera,env,reducedMotion,time}){
    const t=reducedMotion?0:home?time:s.world.elapsed;gardenTime.value=t;gardenWind.value=reducedMotion?0:['breeze','storm'].includes(env.weather.id)?.65:.18;
    this.rebuild(look.x,look.z);const night=!home&&env.night,wet=!home&&['rain','storm'].includes(env.weather.id),d=this.dummy;
    this.glows.count=night?56:18;this.glows.material.opacity=night?.72:.38;this.glows.visible=!wet;
    for(let j=0;j<this.glows.count;j++){d.position.set(look.x+Math.sin(j*17)*18+Math.sin(t*.35+j)*.4,1.3+Math.sin(j*13+t*.25)*.8,look.z+Math.cos(j*7)*17);d.quaternion.copy(camera.quaternion);d.scale.setScalar((night?.55:.24)*(1+(reducedMotion?0:Math.sin(t*1.5+j)*.25)));d.updateMatrix();this.glows.setMatrixAt(j,d.matrix);}this.glows.instanceMatrix.needsUpdate=true;
    this.butterflies.visible=!night&&!wet;const places=[...PATCHES,...EXPEDITIONS],anchor=places.reduce((best,p)=>Math.hypot(p.x-look.x,p.z-look.z)<Math.hypot(best.x-look.x,best.z-look.z)?p:best,places[0]);
    if(this.butterflies.visible)for(let j=0;j<6;j++){const a=t*.22+j*1.047,x=anchor.x+Math.sin(a)*(5+j*.45),z=anchor.z+Math.cos(a)*(4+j*.3),h=1.9+Math.sin(t*.6+j)*.35,flap=reducedMotion?.35:.3+Math.sin(t*9+j)*.65;for(let side=0;side<2;side++){d.position.set(x,h,z);d.rotation.set(-Math.PI/2,0,-a);d.rotateY(side?Math.PI-flap:flap);d.scale.setScalar(.45);d.updateMatrix();this.butterflies.setMatrixAt(j*2+side,d.matrix);}}this.butterflies.instanceMatrix.needsUpdate=true;
    this.snapshot={grass:this.grass.count,clover:this.clover.count,blossoms:this.blossoms.count,butterflies:this.butterflies.visible?6:0,glows:this.glows.visible?this.glows.count:0,animated:!reducedMotion,fieldRebuilds:this.rebuilds,waterTime:gardenTime.value};
  }
  inspect(){return this.snapshot;}
}
