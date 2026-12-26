import * as T from './vendor/three/three.js';
import {HIVE_ROOMS,HIVE_RESIDENTS,hivePopulation,clampHivePoint} from './hive-interior.js';

function label(text,color='#fff2c4',size=3){
  const canvas=document.createElement('canvas');canvas.width=Math.max(130,Math.min(512,text.length*19+48));canvas.height=96;
  const c=canvas.getContext('2d');c.fillStyle='rgba(78,47,32,.82)';c.beginPath();c.roundRect(6,6,canvas.width-12,84,36);c.fill();c.fillStyle=color;c.font='600 31px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText(text,canvas.width/2,49);
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  const s=new T.Sprite(new T.SpriteMaterial({map,depthTest:false,depthWrite:false}));s.scale.set(size,size*96/canvas.width,1);s.renderOrder=4;return s;
}

export class HiveScene {
  constructor({orb,cylinder,line,bake,material,makeBee}){
    this.scene=new T.Scene();this.scene.background=new T.Color(0x51392e);this.scene.fog=new T.Fog(0x51392e,48,95);
    this.camera=new T.OrthographicCamera(-18,18,12,-12,.1,100);this.look=new T.Vector3();this.ray=new T.Raycaster();this.plane=new T.Plane(new T.Vector3(0,1,0),-1.2);
    this.scene.add(new T.HemisphereLight(0xffe7ae,0x795444,2.5));const sun=new T.DirectionalLight(0xffe7b8,2.7);sun.position.set(-8,20,12);this.scene.add(sun);
    const shell=new T.Group();this.scene.add(shell);
    cylinder(shell,0x9d6435,0,-.6,0,17,17.4,1.2,6);cylinder(shell,0xe9b95e,0,-.05,0,16.6,16.6,.25,6);
    const tileGeo=new T.CylinderGeometry(.69,.69,.12,6),tileMat=material(0xf2cc83),tiles=[];
    for(let row=-13;row<=13;row++)for(let col=-12;col<=12;col++){const x=col*1.23+(row%2)*.615,z=row*1.065;if(Math.abs(z)<13&&Math.abs(x)<14-Math.max(0,Math.abs(z)-6)*.6)tiles.push([x,z]);}
    const floor=new T.InstancedMesh(tileGeo,tileMat,tiles.length),dummy=new T.Object3D();tiles.forEach(([x,z],i)=>{dummy.position.set(x,.12,z);dummy.updateMatrix();floor.setMatrixAt(i,dummy.matrix);floor.setColorAt(i,new T.Color(i%5===0?0xe9b865:i%3===0?0xffdfa2:0xf2cc83));});shell.add(floor);
    // A dollhouse cutaway: tall honeycomb behind the rooms, low wax rim in front.
    for(let i=0;i<34;i++){const a=Math.PI+i/33*Math.PI,x=Math.cos(a)*15.2,z=Math.sin(a)*12.7;
      cylinder(shell,0xb77b3c,x,1.25,z,.7,.85,2.5,6);
      const cell=new T.Mesh(new T.TorusGeometry(.65,.14,6,6),material(0xffd47e));cell.position.set(x,2.8,z);cell.rotation.y=-a-Math.PI/2;shell.add(cell);
      if(i%3===0)orb(shell,0xffe5a6,x,3.7,z,.24,.35,.24);
    }
    for(const room of HIVE_ROOMS){cylinder(shell,room.color,room.x,.27,room.z,3.15,3.3,.22,6);cylinder(shell,0xffe6a9,room.x,.4,room.z,2.95,3,.08,6);const sign=label(room.name,'#fff2c4',4.6);sign.position.set(room.x,3.6,room.z-2.3);this.scene.add(sign);}
    // Broad leaf mattress, pollen pillow, and a honey cup.
    const bed=orb(shell,0x84a67e,-8,.65,2,1.9,.32,1.3);bed.rotation.y=-.35;
    orb(shell,0xc6d9ab,-8.7,.93,1.7,.65,.19,.55);orb(shell,0xe3bd76,-6.1,.7,2.5,.3,.4,.3);
    line(shell,[[-9.5,.92,2.3],[-8,.98,2],[-6.5,.92,1.7]],0xd3e2b4,.035);
    // Queen's flower throne, kitchen shelves and scout's map table.
    cylinder(shell,0xc58d49,0,.65,-8,1.1,1.3,.45,6);for(let j=0;j<7;j++){const a=j/7*Math.PI*2;orb(shell,0xf1a99e,Math.cos(a)*.8,.94,-8+Math.sin(a)*.8,.6,.15,.5);}
    cylinder(shell,0xa87942,7,.85,-7.4,1.9,1.8,1,6);
    for(let j=0;j<5;j++){cylinder(shell,0xd79731,5.6+j*.7,1.6,-7.5,.23,.3,.6,8);cylinder(shell,0xffdc93,5.6+j*.7,1.94,-7.5,.26,.26,.1,8);}
    cylinder(shell,0xa77c51,9,.65,1.2,1.2,1.3,.65,6);cylinder(shell,0x9bb8a4,9,1,1.2,1.15,1.15,.08,6);
    line(shell,[[8.2,1.06,1],[8.8,1.06,.8],[9.2,1.06,1.5],[9.7,1.06,1.4]],0xffe1a4,.055);
    // Sunlit threshold and a trail of stepping stones through the hall.
    for(let i=0;i<4;i++)cylinder(shell,0xe8a957,0,.29,3+i*1.5,.55,.6,.12,6);
    for(const x of [-2,2])cylinder(shell,0x9a6537,x,1.3,10,.45,.55,2.6,6);
    line(shell,[[-2,2.5,10],[-1,3.4,10],[0,3.7,10],[1,3.4,10],[2,2.5,10]],0xe1aa55,.3);
    const door=new T.Mesh(new T.CircleGeometry(1.6,32),new T.MeshBasicMaterial({color:0xe7f3b1,transparent:true,opacity:.45,side:T.DoubleSide}));door.position.set(0,1.6,10.25);this.scene.add(door);
    this.rooms={};for(const key of ['nursery','kitchen','tunnels']){const g=new T.Group();shell.add(g);this.rooms[key]=g;}
    this.babies=[];for(let i=0;i<6;i++){const x=-9+(i%3)*1.6,z=-7.8+Math.floor(i/3)*1.7;const g=new T.Group();this.scene.add(g);cylinder(g,0xe5a98b,x,.65,z,.6,.7,.55,6);orb(g,0xffe3a3,x,.95,z,.42,.25,.4);orb(g,0x665044,x-.12,1.06,z+.32,.035);orb(g,0x665044,x+.12,1.06,z+.32,.035);bake(g);this.babies.push(g);}
    for(let i=0;i<4;i++){orb(this.rooms.kitchen,0xc48a42,5.5+i,.65,-4,.3,.18,.3);orb(this.rooms.kitchen,0xffce66,5.5+i,.83,-4,.27,.08,.27);}
    cylinder(this.rooms.tunnels,0x745440,-11,.5,-1,1.2,1.4,.5,6);cylinder(this.rooms.tunnels,0xe0b865,-11,.8,-1,.8,1,.15,6);
    this.garden=new T.Group();shell.add(this.garden);for(let i=0;i<12;i++){const a=i/12*Math.PI*2,x=Math.cos(a)*3.1,z=Math.sin(a)*2.5-1;cylinder(this.garden,0x759263,x,.55,z,.05,.06,.7);orb(this.garden,i%2?0xf0b0a5:0xffeeb6,x,.98,z,.23,.15,.23);}
    bake(shell,[...Object.values(this.rooms),this.garden]);
    for(const g of [...Object.values(this.rooms),this.garden])bake(g);
    this.residents=HIVE_RESIDENTS.map(spec=>{const b=makeBee(spec.role);b.scale.setScalar(.72);this.scene.add(b);const tag=label('♥ '+spec.name,'#d5f1cf',2.5);tag.position.set(spec.x,2.65,spec.z);this.scene.add(tag);return {b,tag,spec};});
    this.neighbours=Array.from({length:27},(_,i)=>{const b=makeBee(i%4===0?'scout':'worker');b.scale.setScalar(.4);this.scene.add(b);return b;});
    this.player=makeBee('worker',false,true);this.scene.add(this.player);this.role='worker';
    this.you=label('YOU','#d5faff',1.65);this.scene.add(this.you);
    this.ring=new T.Mesh(new T.RingGeometry(.9,1.02,48),new T.MeshBasicMaterial({color:0x65d7ed,side:T.DoubleSide}));this.ring.rotation.x=-Math.PI/2;this.scene.add(this.ring);
    this.zzz=label('z  Z  z','#fff0c3',2);this.scene.add(this.zzz);
    this.marker=new T.Mesh(new T.RingGeometry(.32,.4,32),new T.MeshBasicMaterial({color:0x699d83,side:T.DoubleSide}));this.marker.rotation.x=-Math.PI/2;this.scene.add(this.marker);
    this.makeBee=makeBee;this.frames=0;
  }
  point(canvas,clientX,clientY){const rect=canvas.getBoundingClientRect();this.ray.setFromCamera(new T.Vector2((clientX-rect.left)/rect.width*2-1,-(clientY-rect.top)/rect.height*2+1),this.camera);const p=new T.Vector3();return this.ray.ray.intersectPlane(this.plane,p)?clampHivePoint(p):null;}
  render(renderer,s,v,{width,height,dt,time,reducedMotion,target,celebration}){
    if(this.role!==s.run.role){this.scene.remove(this.player);this.player=this.makeBee(s.run.role,false,true);this.scene.add(this.player);this.role=s.run.role;}
    const aspect=width/height,view=aspect<.8?11:10.5;Object.assign(this.camera,{left:-view*aspect,right:view*aspect,top:view,bottom:-view});this.camera.updateProjectionMatrix();
    const desired=new T.Vector3(v.x*.8,0,v.z*.8+1);if(!this.frames)this.look.copy(desired);else this.look.lerp(desired,1-Math.exp(-dt*5));this.camera.position.set(this.look.x,26,this.look.z+22);this.camera.lookAt(this.look);
    this.player.position.set(v.x,v.resting?1.15:1.6+(reducedMotion?0:Math.sin(time*7)*.08),v.z);this.player.rotation.z=v.resting?-.23:0;
    if(this.previous&&!v.resting&&Math.hypot(v.x-this.previous.x,v.z-this.previous.z)>.001)this.player.rotation.y=Math.atan2(v.x-this.previous.x,v.z-this.previous.z);if(v.resting)this.player.rotation.y=-.6;
    if(celebration&&!reducedMotion){this.player.position.y+=Math.abs(Math.sin(time*7))*.5;this.player.rotation.y=Math.sin(time*7);}
    this.previous={x:v.x,z:v.z};this.you.position.set(v.x,2.95,v.z);this.ring.position.set(v.x,.55,v.z);this.zzz.visible=v.resting;this.zzz.position.set(v.x+1,3.7+(reducedMotion?0:Math.sin(time)*.15),v.z);
    const population=hivePopulation(s);this.population=population.bees;
    for(const [key,g]of Object.entries(this.rooms))g.visible=s.life.buildings[key];this.garden.visible=population.bees>=12;
    this.babies.forEach((b,i)=>b.visible=i<(s.life.buildings.nursery?6:population.bees>=8?3:1));
    // Dynamic furnishings are separate from the baked shell.
    this.residents.forEach(({b,spec},i)=>{b.position.set(spec.x,1.4+(reducedMotion?0:Math.sin(time*2+i)*.1),spec.z);b.rotation.y=Math.atan2(v.x-spec.x,v.z-spec.z);});
    this.neighbours.forEach((b,i)=>{b.visible=i<population.bees-5;const a=(reducedMotion?0:time*.15)+i*2.4;b.position.set(Math.cos(a)*(2+i%4*1.5),1.3+Math.sin(i)*.25,Math.sin(a)*(1.6+i%4)-1);b.rotation.y=-a;});
    for(const b of [this.player,...this.residents.map(r=>r.b),...this.neighbours])if(b.visible)b.userData.wings.forEach((w,i)=>w.rotation.z=(i?1:-1)*(.2+(reducedMotion||b===this.player&&v.resting?0:Math.sin(time*55)*.4)));
    this.marker.visible=!!target;if(target)this.marker.position.set(target.x,.55,target.z);
    renderer.render(this.scene,this.camera);this.frames++;
  }
  inspect(){return {population:this.population||5,residents:this.residents.length,neighbours:this.neighbours.filter(b=>b.visible).length,cradles:this.babies.filter(b=>b.visible).length,buildings:Object.fromEntries(Object.entries(this.rooms).map(([k,g])=>[k,g.visible])),rooms:HIVE_ROOMS.length};}
}
