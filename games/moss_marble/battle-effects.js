import * as T from './vendor/three.module.min.js';
const clamp=n=>Math.max(0,Math.min(1,n)),tau=Math.PI*2,UP=new T.Vector3(0,1,0);
// Every battle owns one bounded group. No animation-frame allocations or timers.
export class BattleEffects{
 constructor(scene,attack,palette){
  this.scene=scene;this.attack=attack;this.group=new T.Group();this.nodes=[];this.color=palette.glow;this.gold=palette.gold;scene.add(this.group);this.segment=new T.Object3D();this.start=new T.Vector3();this.end=new T.Vector3();this.direction=new T.Vector3();
  const add=(kind,count=1)=>{for(let i=0;i<count;i++)this.make(kind,i,count);};
  switch(attack.style){
   case 'jab':add('thrust');add('spark',3);break;
   case 'shield':case 'charge':add('shield');add('ring',2);if(attack.style==='charge')add('spark',5);break;
   case 'sweep':add('sweep');add('spark',4);break;
   case 'vault':add('spear');add('ring',3);add('ray',6);break;
   case 'lance':add('thrust');add('speed',5);break;
   case 'hooves':add('hoof',2);add('ring',2);break;
   case 'orbit':add('sweep',2);add('speed',5);break;
   case 'meteor':add('meteor');add('speed',7);add('ring',3);break;
   case 'bolt':add('orb');add('halo');break;
   case 'runes':add('pillar',6);add('rune',2);break;
   case 'lightning':add('lightning',2);break;
   case 'storm':add('storm',3);add('rune',2);add('cloud',3);break;
   case 'fist':add('fist');add('spark',4);break;
   case 'quake':add('ring',4);add('rock',8);break;
   case 'boulder':add('boulder');add('rock',5);break;
   case 'fortress':add('tower');add('battlement',3);add('ring',4);add('rock',8);break;
   case 'volley':add('orb',3);add('halo',3);break;
   case 'blades':add('blade',3);add('sweep',2);break;
   case 'vortex':add('petal',14);add('rune');break;
   case 'eclipse':add('sun');add('moon');add('halo',3);add('ray',10);add('petal',10);break;
   case 'cleave':add('cleave');add('spark',4);break;
   case 'crown':add('crown',7);add('ring',2);break;
   case 'judgment':add('sword');add('cross');add('column');add('crown',7);add('ring',3);break;
  }
 }
 make(kind,index,count){
  let geo;const ring=['ring','rune','halo','sweep','cleave'].includes(kind),line=['lightning','storm'].includes(kind);
  if(line)geo=new T.CylinderGeometry(.022,.022,1,5);
  else if(ring)geo=new T.TorusGeometry(kind==='cleave'?.7:.55,kind==='rune'?.018:.035,5,40,kind==='sweep'||kind==='cleave'?Math.PI*1.35:tau);
  else if(['spear','thrust','ray','crown','blade','sword'].includes(kind))geo=new T.ConeGeometry(.09,1,5);
  else if(['fist','tower','battlement','cross','column','speed','hoof'].includes(kind))geo=new T.BoxGeometry(1,1,1);
  else if(kind==='shield')geo=new T.CylinderGeometry(.38,.3,.09,8);
  else if(kind==='cloud'||kind==='sun'||kind==='moon')geo=new T.SphereGeometry(kind==='sun'?.55:kind==='moon'?.43:.4,16,10);
  else geo=new T.IcosahedronGeometry(kind==='boulder'?.42:kind==='meteor'?.34:.12,kind==='boulder'?1:0);
  const color=kind==='moon'?0x172c38:['boulder','rock','tower','battlement','cloud'].includes(kind)?0x758d92:['spear','thrust','crown','sword','cross','ray','shield'].includes(kind)?this.gold:this.color;
  const material=new T.MeshBasicMaterial({color,transparent:true,opacity:.9,side:T.DoubleSide,depthWrite:false});
  const mesh=line?new T.InstancedMesh(geo,material,9):new T.Mesh(geo,material);mesh.frustumCulled=false;mesh.userData={kind,index,count};this.group.add(mesh);this.nodes.push(mesh);
 }
 update(t,origin,target){
  const p=clamp(t),hit=clamp((p-.4)/.6),swell=Math.sin(p*Math.PI),dx=target.x-origin.x,dz=target.z-origin.z,yaw=Math.atan2(dx,dz),impact=Math.exp(-Math.pow((p-.55)*5,2));
  for(const mesh of this.nodes){
   const {kind,index:i,count}=mesh.userData,a=i/count*tau,pulse=clamp((p-i*.07)/.68),arc=Math.sin(pulse*Math.PI);
   mesh.position.set(target.x,.2,target.z);mesh.rotation.set(0,0,0);mesh.scale.setScalar(1);mesh.material.opacity=Math.min(1,swell*1.7);
   if(kind==='ring'||kind==='rune'){const size=kind==='rune'?.8+swell*.45:.2+clamp((p-.3-i*.045)*2.4)*(1.8+i*.25);mesh.rotation.set(Math.PI/2,0,p*(i%2?-2:2));mesh.scale.setScalar(size);mesh.position.y=.23+i*.025;mesh.material.opacity=kind==='rune'?swell*.9:Math.sin(clamp((p-.3-i*.045)*2)*Math.PI)*.85;}
   else if(kind==='thrust'){mesh.position.set(origin.x+dx*clamp(p*1.85),.85,origin.z+dz*clamp(p*1.85));mesh.rotation.set(Math.PI/2,yaw,0,'YXZ');mesh.scale.set(.8,1.1,.8);mesh.material.opacity=impact;}
   else if(kind==='shield'){mesh.position.set(origin.x+dx*impact*.65,.85,origin.z+dz*impact*.65);mesh.rotation.set(Math.PI/2,yaw,0,'YXZ');mesh.scale.setScalar(1+swell*.25);}
   else if(kind==='sweep'||kind==='cleave'){mesh.position.y=kind==='cleave'?.95:.65+i*.25;mesh.rotation.set(kind==='cleave'?.3:Math.PI/2,yaw,kind==='cleave'?-p*Math.PI*1.4:p*tau+i*Math.PI);mesh.scale.setScalar(.8+swell*.5);mesh.material.opacity=impact*.9;}
   else if(kind==='orb'||kind==='boulder'){const flight=clamp((p-i*.13)*2.1);mesh.position.set(origin.x+dx*flight,.85+Math.sin(flight*Math.PI)*(kind==='boulder'?1.5:.35)+i*.11,origin.z+dz*flight);mesh.rotation.set(p*7,p*9,p*5);mesh.scale.setScalar(kind==='orb'?.8+swell*.6:1);mesh.material.opacity=Math.sin(flight*Math.PI)*.6+.35;}
   else if(kind==='halo'){mesh.position.set(this.attack.style==='eclipse'?target.x:origin.x,.95+(this.attack.style==='eclipse'?1.1:0)+i*.18,this.attack.style==='eclipse'?target.z:origin.z);mesh.rotation.set(p*2+i,.5+i,p*3);mesh.scale.setScalar(this.attack.super?1.3+swell:.4+swell*.6);}
   else if(kind==='lightning'||kind==='storm'){
    for(let j=0;j<10;j++){
     const f=j/9,envelope=Math.sin(f*Math.PI),jitter=Math.sin(j*14+i*8+Math.floor(p*14))*envelope*.16;
     this.end.set(kind==='storm'?target.x+Math.cos(a)*(.65*(1-f))+jitter:origin.x+dx*f+jitter,kind==='storm'?3.5*(1-f)+.3:.95+Math.sin(j*7+i)*envelope*.13,target.z+(kind==='storm'?Math.sin(a)*.65*(1-f):(-dz)*(1-f))+jitter);
     if(j){this.direction.subVectors(this.end,this.start);this.segment.position.copy(this.start).add(this.end).multiplyScalar(.5);this.segment.scale.set(1,this.direction.length(),1);this.segment.quaternion.setFromUnitVectors(UP,this.direction.normalize());this.segment.updateMatrix();mesh.setMatrixAt(j-1,this.segment.matrix);}
     this.start.copy(this.end);
    }
    mesh.instanceMatrix.needsUpdate=true;mesh.position.set(0,0,0);mesh.material.opacity=p>.12&&p<.9?.85:0;
   }
   else if(kind==='pillar'){mesh.position.set(target.x+Math.cos(a)*.6,.3+swell*.6,target.z+Math.sin(a)*.6);mesh.scale.set(.5,2+swell*3,.5);mesh.rotation.y=p+i;}
   else if(kind==='petal'){const radius=(this.attack.super?1.2:.7)*(1-.65*hit),angle=a+p*tau*2;mesh.position.set(target.x+Math.cos(angle)*radius,.3+(i%4)*.3+Math.sin(p*Math.PI)*.5,target.z+Math.sin(angle)*radius);mesh.scale.set(.6,1.5,.2);mesh.rotation.set(a,p*8,angle);}
   else if(kind==='sun'||kind==='moon'){mesh.position.y=2.1;mesh.scale.setScalar(.3+swell*.9);if(kind==='sun'){mesh.material.color.set(p>.55?this.gold:this.color);mesh.material.opacity=swell*.32;}}
   else if(kind==='ray'){const angle=a+p*.4;mesh.position.set(target.x+Math.cos(angle)*(.65+swell*.4),this.attack.style==='eclipse'?2.1:.5,target.z+Math.sin(angle)*(.65+swell*.4));mesh.rotation.set(Math.PI/2,-angle,0,'YXZ');mesh.scale.set(.5,.7+swell,.5);}
   else if(kind==='crown'){mesh.position.set(target.x+Math.cos(a)*.5,1.5+swell*.5,target.z+Math.sin(a)*.5);mesh.scale.set(1,i%2?.35:.55,1);mesh.rotation.y=a;}
   else if(kind==='fist'){mesh.position.set(origin.x+dx*impact*.9,.65,origin.z+dz*impact*.9);mesh.scale.set(.5,.45,.65);mesh.rotation.y=yaw;}
   else if(kind==='hoof'){mesh.position.set(target.x+Math.cos(yaw)*(i?-.2:.2),.4+(1-hit)*.8,target.z-Math.sin(yaw)*(i?-.2:.2));mesh.scale.set(.23,.22,.3);mesh.rotation.y=yaw;}
   else if(kind==='meteor'||kind==='spear'){mesh.position.set(target.x,(1-clamp(p*1.9))*3.7+.6,target.z);mesh.rotation.set(p*6,0,kind==='spear'?Math.PI:0);mesh.scale.setScalar(kind==='meteor'?1+swell*.8:1.4);}
   else if(kind==='tower'||kind==='battlement'){mesh.position.set(target.x+(kind==='battlement'?(i-1)*.36:0),.65+(1-clamp(p*1.85))*3+(kind==='battlement'?.62:0),target.z);mesh.scale.set(kind==='tower'?1:.25,kind==='tower'?1:.3,kind==='tower'?.8:.8);mesh.material.opacity=swell*.75;}
   else if(kind==='sword'||kind==='cross'||kind==='column'){const y=(1-clamp(p*1.85))*3;mesh.position.y=kind==='column'?1.8:1+y;mesh.rotation.z=kind==='sword'?Math.PI:0;if(kind==='sword')mesh.scale.set(2,1.9,1);if(kind==='cross'){mesh.position.y+=.7;mesh.scale.set(.8,.11,.12);}if(kind==='column'){mesh.scale.set(.25+swell*.6,3.2,.25+swell*.6);mesh.material.opacity=impact*.25;}}
   else if(kind==='blade'){mesh.position.set(target.x+Math.cos(a+p*tau)*.65,.7+i*.15,target.z+Math.sin(a+p*tau)*.65);mesh.rotation.set(0,a+p*tau,.8);mesh.scale.set(.6,.8,.6);}
   else if(kind==='cloud'){mesh.position.set(target.x+Math.cos(a)*.65,3.3,target.z+Math.sin(a)*.65);mesh.scale.set(1.4,.5,1);mesh.material.opacity=swell*.5;}
   else if(kind==='speed'){mesh.position.set(origin.x+dx*p+Math.cos(a)*.3,.5+i*.1+(this.attack.super?(1-p)*2:0),origin.z+dz*p+Math.sin(a)*.3);mesh.rotation.y=yaw;mesh.scale.set(.025,.025,.5+swell*.8);mesh.material.opacity=impact*.6;}
   else{const radius=hit*(kind==='rock'?1.3:.8);mesh.position.set(target.x+Math.cos(a)*radius,.4+Math.sin(hit*Math.PI)*(.6+(i%3)*.2),target.z+Math.sin(a)*radius);mesh.rotation.set(p*9,a,p*6);mesh.scale.setScalar(kind==='rock'?1.1:.5);mesh.material.opacity=Math.sin(hit*Math.PI);}
  }
 }
 dispose(){this.scene.remove(this.group);for(const mesh of this.nodes){if(mesh.isInstancedMesh)mesh.dispose();mesh.geometry.dispose();mesh.material.dispose();}this.nodes=[];}
}
