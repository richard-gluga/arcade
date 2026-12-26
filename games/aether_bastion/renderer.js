import * as THREE from './vendor/three.module.min.js';
import {MAPS,TOWERS,towerStats} from './catalog.js';
import {routeFor,routePoint} from './core.js';
import {BattleCamera} from './camera.js';
import {SpriteArt,animateSpriteTower} from './sprite-art.js';
import {createTowerRig,turnTower,aimAtShot} from './tower-rig.js';
import {BIOME_ART,ENEMY_ART} from './art-catalog.js';
import {terrainTexture,softTexture,ISLAND_OUTLINE,cliffGeometry,waterfallTexture} from './terrain-art.js';
import {CombatArt} from './combat-art.js';
import {frontierStyle,decorateFrontier,animateFrontier} from './world-art.js';
const Y=new THREE.Vector3(0,1,0),DUMMY=new THREE.Object3D();
const colors={stone:0x72818b,dark:0x253644,metal:0x34545d,brass:0xcaa272,wood:0x51483c,magic:0xba83ff,ice:0x78d8ff,teal:0x64eacb};
export class Battlefield{
  constructor(canvas,overlay){
    this.canvas=canvas;this.overlay=overlay;this.ctx=overlay.getContext('2d');this.gl=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
    this.gl.setPixelRatio(Math.min(devicePixelRatio,1.6));this.gl.outputColorSpace=THREE.SRGBColorSpace;this.gl.toneMapping=THREE.ACESFilmicToneMapping;this.gl.toneMappingExposure=1.05;
    this.gl.shadowMap.enabled=true;this.gl.shadowMap.type=THREE.PCFSoftShadowMap;
    this.scene=new THREE.Scene();this.scene.fog=new THREE.Fog(0x172b3d,34,65);
    this.camera=new THREE.OrthographicCamera(-10,10,7,-7,.1,100);this.camera.position.set(14,17,19);this.camera.lookAt(0,-.4,0);
    this.scene.add(new THREE.HemisphereLight(0xc8e1ff,0x35483f,2.2));
    const sun=new THREE.DirectionalLight(0xffddbd,3.2);sun.position.set(-6,16,7);sun.castShadow=true;sun.shadow.mapSize.set(innerWidth<600?1024:2048,innerWidth<600?1024:2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:40});sun.shadow.bias=-.001;sun.shadow.normalBias=.035;this.scene.add(sun);this.sun=sun;
    const rim=new THREE.DirectionalLight(0x77cfee,2);rim.position.set(8,5,-9);this.scene.add(rim);this.rim=rim;
    this.art=new SpriteArt(this.gl);this.terrainTextures=new Map();this.shadowTexture=softTexture('shadow');this.sparkTexture=softTexture('spark');this.smokeTexture=softTexture('smoke');this.enemySprites=new Map();this.scenery=[];
    this.materials=new Map();this.geometries=new Map();this.effects=[];this.popups=[];this.towerModels=new Map();this.enemyMeshes=new Map();this.time=0;this.map=null;this.hover=null;this.selected=null;this.buildType=null;this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.raycaster=new THREE.Raycaster();this.pointer=new THREE.Vector2();this.plane=new THREE.Plane(Y,-.08);this.hit=new THREE.Vector3();this.projection=new THREE.Vector3();
    const glow=document.createElement('canvas');glow.width=glow.height=64;const c=glow.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#ffffff');g.addColorStop(.18,'#ffffffaa');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,64,64);this.glowTexture=new THREE.CanvasTexture(glow);
    let seed=123;const random=()=>{seed=seed*16807%2147483647;return seed/2147483647;};
    // Subtle authored surface maps hold up when the commander zooms in.
    this.surfaceTextures={};
    for(const kind of ['stone','metal']){
      const tile=document.createElement('canvas');tile.width=tile.height=128;const ctx=tile.getContext('2d');ctx.fillStyle='#eceae6';ctx.fillRect(0,0,128,128);
      for(let i=0;i<1000;i++){const x=random()*128,y=random()*128;ctx.fillStyle=`rgba(70,80,88,${random()*.14})`;ctx.fillRect(x,y,kind==='metal'?5+random()*25:1+random()*3,kind==='metal'?.5:1+random()*3);}
      if(kind==='stone')for(let i=0;i<12;i++){const x=random()*128,y=random()*128;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+8,y+3);ctx.lineTo(x+12,y+10);ctx.strokeStyle='#56687618';ctx.lineWidth=.6;ctx.stroke();}
      const texture=new THREE.CanvasTexture(tile);texture.colorSpace=THREE.SRGBColorSpace;texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.anisotropy=Math.min(4,this.gl.capabilities.getMaxAnisotropy());this.surfaceTextures[kind]=texture;
    }
    this.weatherGeometry=new THREE.BufferGeometry();this.weatherPositions=new Float32Array(180*3);this.weatherSeeds=Array.from({length:180},()=>[random()*18-9,random()*7,random()*14-7,random()]);
    this.weatherGeometry.setAttribute('position',new THREE.BufferAttribute(this.weatherPositions,3));this.weather=new THREE.Points(this.weatherGeometry,new THREE.PointsMaterial({color:0xc7ecc1,map:this.glowTexture,size:.12,transparent:true,opacity:.65,depthWrite:false,blending:THREE.AdditiveBlending}));this.weather.frustumCulled=false;this.scene.add(this.weather);

    this.rainPositions=new Float32Array(180*6);this.rainGeometry=new THREE.BufferGeometry();this.rainGeometry.setAttribute('position',new THREE.BufferAttribute(this.rainPositions,3));this.rain=new THREE.LineSegments(this.rainGeometry,new THREE.LineBasicMaterial({color:0xb9e5ed,transparent:true,opacity:.32,depthWrite:false}));this.rain.frustumCulled=false;this.scene.add(this.rain);this.weatherGeometry.setDrawRange(0,this.reduced?60:180);this.rainGeometry.setDrawRange(0,this.reduced?0:360);
    this.range=this.mesh('ring',0x83dfd2,{transparent:true,opacity:.45,side:THREE.DoubleSide,depthWrite:false,unlit:true});this.range.rotation.x=-Math.PI/2;this.range.position.y=.095;this.range.visible=false;this.scene.add(this.range);
    this.combat=new CombatArt(this);this.art.ready=Promise.all([this.art.ready,this.combat.ready]).then(()=>{if(this.combat.failed)this.art.failures.push('combat-v3.webp');});this.waterTexture=waterfallTexture();this.cliffTexture=new THREE.TextureLoader().load('./assets/cliff-v2.webp');this.cliffTexture.colorSpace=THREE.SRGBColorSpace;this.cliffTexture.wrapS=THREE.RepeatWrapping;
    this.navigation=new BattleCamera(this);this.navigation.apply();
    this.resizeObserver=new ResizeObserver(()=>this.resize());this.resizeObserver.observe(canvas.parentElement);this.resize();this.setMap('verdant');
  }
  geometry(kind){
    if((kind==='sigil'||kind==='gear')&&!this.geometries.has(kind)){
      const shape=new THREE.Shape(),count=48;
      for(let i=0;i<=count;i++){const a=i/count*Math.PI*2,r=kind==='gear'?(i%4<2?1:.79):1;i?shape.lineTo(Math.cos(a)*r,Math.sin(a)*r):shape.moveTo(r,0);}
      const hole=new THREE.Path();hole.absarc(0,0,kind==='gear'?.50:.89,0,Math.PI*2,true);shape.holes.push(hole);
      const geo=new THREE.ExtrudeGeometry(shape,{depth:.10,bevelEnabled:false,steps:1,curveSegments:24});geo.translate(0,0,-.05);this.geometries.set(kind,geo);
    }

    if(kind==='cliff'&&!this.geometries.has(kind))this.geometries.set(kind,cliffGeometry());
    if(kind==='island'&&!this.geometries.has(kind)){
      const shape=new THREE.Shape();ISLAND_OUTLINE.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();
      const g=new THREE.ExtrudeGeometry(shape,{depth:.32,bevelEnabled:true,bevelThickness:.09,bevelSize:.09,bevelSegments:2,steps:1,curveSegments:1});g.rotateX(Math.PI/2);this.geometries.set(kind,g);
    }
if(!this.geometries.has(kind)){const value=kind==='cobble'?new THREE.BoxGeometry(1,1,1):kind==='box'?new THREE.BoxGeometry(1,1,1):kind==='cylinder'?new THREE.CylinderGeometry(1,1,1,16):kind==='cone'?new THREE.ConeGeometry(1,1,10):kind==='pyramid'?new THREE.ConeGeometry(1,1,4):kind==='crystal'?new THREE.OctahedronGeometry(1):kind==='rock'?new THREE.DodecahedronGeometry(1):kind==='sphere'?new THREE.SphereGeometry(1,16,12):kind==='ring'?new THREE.RingGeometry(.975,1,80):kind==='torus'?new THREE.TorusGeometry(1,.13,7,24):new THREE.PlaneGeometry(1,1);this.geometries.set(kind,value);}return this.geometries.get(kind);}
  material(color,options={}){const key=JSON.stringify([color,options]);if(!this.materials.has(key)){const {unlit,surface,...rest}=options;const map=this.surfaceTextures?.[surface];this.materials.set(key,unlit?new THREE.MeshBasicMaterial({color,...rest}):new THREE.MeshStandardMaterial({color,roughness:.72,metalness:.12,...(map?{map,bumpMap:map,bumpScale:surface==='metal'?.012:.025}:{}),...rest}));}return this.materials.get(key);}
  mesh(kind,color,options={}){const surface=options.unlit||options.transparent?undefined:(options.metalness??0)>.4?'metal':['box','rock','cylinder'].includes(kind)?'stone':undefined;const m=new THREE.Mesh(this.geometry(kind),this.material(color,{...options,surface}));m.castShadow=!options.transparent;m.receiveShadow=true;return m;}
  part(group,kind,color,x,y,z,sx,sy,sz,options={}){const m=this.mesh(kind,color,options);m.position.set(x,y,z);m.scale.set(sx,sy,sz);group.add(m);return m;}
  sprite(group,color,x,y,z,size){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:this.glowTexture,color,transparent:true,opacity:.48,depthWrite:false,blending:THREE.AdditiveBlending}));m.position.set(x,y,z);m.scale.set(size,size,1);group.add(m);return m;}
  disposeGroup(group){if(!group)return;group.traverse(o=>{if(o.isSprite||o.userData.ownMaterial)o.material.dispose();if(o.isInstancedMesh)o.dispose();});group.removeFromParent();}
  setMap(id){
    if(id===this.map)return;this.map=id;this.navigation.reset();this.disposeGroup(this.terrain);for(const entry of this.towerModels.values())this.disposeGroup(entry.group);this.towerModels.clear();this.effects.forEach(e=>this.removeEffect(e));this.effects=[];this.popups=[];this.combat?.clear();this.banner=null;
    this.disposeGroup(this.buildPreview);this.buildPreview=null;this.canvas.parentElement.dataset.biome=id;this.scenery=[];for(const entry of this.enemySprites.values())this.disposeGroup(entry.group);this.enemySprites.clear();this.enemyMeshes.clear();this.terrain=new THREE.Group();this.scene.add(this.terrain);this.scene.fog.color.setHex(MAPS[id].sky);this.pads=[];const map=MAPS[id],style=frontierStyle[id],route=routeFor(id),batches=new Map();
    const batch=(kind,color,x,y,z,sx,sy,sz,ry=0)=>{const key=kind+':'+color;if(!batches.has(key))batches.set(key,{kind,color,items:[]});batches.get(key).items.push({x,y,z,sx,sy,sz,ry});};
    let seed=927;const random=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
    this.sun.color.setHex(id==='ember'?0xffc2a0:id==='glacier'?0xdceaff:id==='tempest'?0xb7d8e3:id==='dunes'?0xffd398:id==='hollow'?0xd2b8ea:0xffe2bc);this.rim.color.setHex(id==='ember'?0xba8bf3:id==='glacier'?0x96d7ff:id==='dunes'?0xd391b1:id==='hollow'?0xe7a3cc:0x88e6d3);
    this.weather.material.color.setHex(id==='ember'?0xffb074:id==='glacier'?0xd7f3ff:0xc9ef9b);this.weather.material.size=id==='glacier'?.075:.12;if(style){this.sun.color.setHex(style.sun);this.rim.color.setHex(style.rim);}this.baseSun=this.sun.color.clone();this.baseRim=this.rim.color.clone();
    const earth=this.part(this.terrain,'island',0xffffff,0,-.065,0,1,1,1);earth.material=this.material(0xffffff,{roughness:1}).clone();if(!this.terrainTextures.has(id))this.terrainTextures.set(id,terrainTexture(id,this.gl));earth.material.map=this.terrainTextures.get(id);earth.material.bumpMap=earth.material.map;earth.material.bumpScale=.065;earth.userData.ownMaterial=true;
    const cliff=new THREE.Mesh(this.geometry('cliff'),new THREE.MeshBasicMaterial({map:this.cliffTexture,toneMapped:false,color:({verdant:0xaab9aa,ember:0xb38c80,glacier:0xc5e1ed,tempest:0x91b8bd,dunes:0xd0b398,hollow:0xb8a2cf,coral:0xa4d4c4,clockwork:0xc4b498,astral:0x999bcc})[id],side:THREE.DoubleSide}));cliff.receiveShadow=true;cliff.castShadow=true;cliff.userData.ownMaterial=true;this.terrain.add(cliff);
    // Each route stone follows simulation space, including diagonals and bends.
    for(let travel=0;travel<=route.length;travel+=.25){
      const p=routePoint(route,travel),base=style?.paving??[0xa5ad96,0x919d89];
      for(let side=-1;side<=1;side++){
        const offset=side*.245,x=p.x+Math.cos(p.angle)*offset,z=p.z-Math.sin(p.angle)*offset;
        const tint=new THREE.Color(base[(Math.floor(travel*4)+side+3)%2]);tint.multiplyScalar(.90+Math.floor(random()*3)*.045);
        batch('cobble',tint.getHex(),x,.018+random()*.014,z,.228,.07,.225,p.angle+(random()-.5)*.055);
      }
      if(Math.floor(travel*4)%2===0)for(const side of [-1,1])batch('cobble',map.stone,p.x+Math.cos(p.angle)*side*.43,.02,p.z-Math.sin(p.angle)*side*.43,.13,.095,.43,p.angle);
    }
    const along=(x,z)=>route.segments.some(s=>{const dx=s.to.x-s.from.x,dz=s.to.z-s.from.z,t=Math.max(0,Math.min(1,((x-s.from.x)*dx+(z-s.from.z)*dz)/(s.size*s.size)));return Math.hypot(x-s.from.x-dx*t,z-s.from.z-dz*t)<.73;});
    for(let i=0;i<155;i++){
      const x=(random()-.5)*11.5,z=(random()-.5)*7.5;if(along(x,z)||map.pads.some(p=>Math.hypot(x-p[0],z-p[1])<.78))continue;
      if(i%6===0){
        if(map.pads.some(p=>Math.hypot(x-p[0],z-p[1])<1.08))continue;
        const names=BIOME_ART[id],name=names[Math.floor(random()*names.length)],height=.95+random()*.65;
        this.addScenery(name,x,z,height);
      }
      else if(i%6===1)batch('rock',map.stone,x,.1,z,.18+random()*.2,.18,.25,random()*6);
      else if(i%6===2){const color=id==='ember'?0xf4ac7a:id==='glacier'?0xd2edff:0xb7c594;batch('cylinder',map.grass,x,.16,z,.025,.3,.025);batch('sphere',color,x,.33,z,.065,.035,.065);}
      else for(let n=0;n<4;n++)batch('cone',map.grass,x+n*.09,.12,z,.035,.28,.045,random()*6);
    }
    if(id==='dunes'){
      for(const [x,z]of [[-5.7,-3.7],[5.7,-3.7]]){const ruin=this.addScenery('ruin',x,z,1.2);ruin.material.color.setHex(0xffd8a8);}
      for(let i=0;i<13;i++)batch('box',0xcaa978,-5.6+i*.86,.014,4.0,.48,.018,.06,.08);
    }
    if(id==='tempest')for(let i=0;i<3;i++){const ring=this.part(this.terrain,'torus',0x75c6d2,0,-1.7-i*.65,0,7.6+i*.6,5.3+i*.45,.075,{unlit:true,transparent:true,opacity:.12,depthWrite:false});ring.rotation.x=Math.PI/2;}
    if(id==='hollow'){
      for(const [x,z]of [[-5.5,3.7],[5.5,-3.6]]){batch('crystal',0xa38ea9,x,.65,z,.23,.85,.24,.2);batch('crystal',0x7d99aa,x+.35,.4,z,.12,.5,.16,-.3);}
    }
    this.worldArt=decorateFrontier(this,id,batch,(x,z,r)=>!along(x,z)&&!map.pads.some(p=>Math.hypot(x-p[0],z-p[1])<r));
    this.supply=new THREE.Group();this.supply.position.set(-5.35,1,-2.8);this.terrain.add(this.supply);
    this.part(this.supply,'box',0xc49b58,0,0,0,.5,.36,.36,{metalness:.55});this.part(this.supply,'box',0xf0d995,0,.05,0,.10,.4,.4);this.part(this.supply,'crystal',0x9ce8e3,0,.33,0,.09,.16,.09,{emissive:0x66cbbf,emissiveIntensity:1.1});this.sprite(this.supply,0xffd48d,0,.1,0,1.6);this.supply.visible=false;
    // Tall landmarks stay along the rear rim; low foliage leaves sites readable.
    for(const [x,z] of [[-5.5,-3.8],[.5,-4.0],[5.6,-3.65]])if(!along(x,z)&&!map.pads.some(p=>Math.hypot(x-p[0],z-p[1])<1.05))this.addScenery(BIOME_ART[id][0],x,z,1.65);
    if(['verdant','tempest','dunes'].includes(id))this.addScenery('ruin',-5.75,3.8,1.05);
    for(const {kind,color,items}of batches.values()){
      const inst=new THREE.InstancedMesh(this.geometry(kind),this.material(color),items.length);inst.castShadow=true;inst.receiveShadow=true;
      items.forEach((v,i)=>{DUMMY.position.set(v.x,v.y,v.z);DUMMY.scale.set(v.sx,v.sy,v.sz);DUMMY.rotation.set(0,v.ry,0);DUMMY.updateMatrix();inst.setMatrixAt(i,DUMMY.matrix);});this.terrain.add(inst);
    }
    map.pads.forEach(([x,z],id)=>{
      const pad=this.part(this.terrain,'cylinder',0x819392,x,.045,z,.43,.09,.43);pad.userData.pad=id;this.pads.push(pad);
      const ring=this.part(this.terrain,'torus',0xb6d0be,x,.107,z,.31,.31,.14,{emissive:0x7fbe9a,emissiveIntensity:.4,metalness:.35,roughness:.3});ring.rotation.x=Math.PI/2;
      pad.userData.markers=[ring,this.part(this.terrain,'box',0xc8ddbd,x,.114,z,.20,.014,.034),this.part(this.terrain,'box',0xc8ddbd,x,.115,z,.034,.014,.20)];
    });
    // The illustrated gateways are anchored exactly to the simulation endpoints.
    const first=map.path[0],last=map.path.at(-1);
    this.portal=this.addScenery('portal',first[0]-.18,first[1],2.2);
    this.citadel=this.addScenery('citadel',last[0]+.62,last[1]+.12,2.3);
    this.portalHalo=this.sprite(this.terrain,0xa457ed,first[0],.8,first[1],1.65);
    this.citadelHalo=this.sprite(this.terrain,0x66efd8,last[0],1.55,last[1],1.6);
    this.portalHalo.material.opacity=.20;this.citadelHalo.material.opacity=.15;
    for(const [point,color]of [[first,0xc68cff],[last,0x8cf2d9]]){
      const rune=this.part(this.terrain,'sigil',color,point[0],.09,point[1],.72,.72,.1,{unlit:true,transparent:true,opacity:.6,depthWrite:false});rune.rotation.x=-Math.PI/2;
    }

    if(!['dunes','hollow','clockwork','astral'].includes(id))for(const [x,z]of [[-4.7,4.43],[6.53,-2.9]]){
      const water=new THREE.Mesh(this.geometry('plane'),new THREE.MeshBasicMaterial({map:this.waterTexture,color:id==='ember'?0xffa04e:0xa2e6e5,transparent:true,opacity:.66,depthWrite:false,side:THREE.DoubleSide}));water.position.set(x,-1.25,z);water.scale.set(.65,2.3,1);if(x>6)water.rotation.y=Math.PI/2;water.userData.ownMaterial=true;this.terrain.add(water);
      this.sprite(this.terrain,id==='ember'?0xff965a:0x98dce6,x,-2.2,z,1.35);
    }
    for(const [x,z]of map.path.filter((_,i)=>i%2)){for(const offset of [-.58,.58]){this.part(this.terrain,'cylinder',colors.dark,x+offset,.19,z,.05,.38,.05);this.part(this.terrain,'sphere',0xf9cf8d,x+offset,.41,z,.065,.1,.065,{emissive:0xffbd64,emissiveIntensity:2});}}
    this.resize();
  }
  shadow(group,x,z,width=1,opacity=.55){
    const material=new THREE.MeshBasicMaterial({map:this.shadowTexture,transparent:true,opacity,depthWrite:false,toneMapped:false});
    const mesh=new THREE.Mesh(this.geometry('plane'),material);mesh.rotation.x=-Math.PI/2;mesh.position.set(x,.105,z);mesh.scale.set(width,width*.72,1);mesh.userData.ownMaterial=true;group.add(mesh);return mesh;
  }
  addScenery(type,x,z,height){
    this.shadow(this.terrain,x,z,height*.7,.45);const art=this.art.scenery(type,height);art.position.set(x,.18,z);this.terrain.add(art);this.scenery.push(art);return art;
  }
  towerModel(tower){
    const t=TOWERS[tower.type],g=new THREE.Group(),magic=t.track==='magic',color=new THREE.Color(t.color).getHex();
    const art=this.art.foundation(tower.type,tower.level);art.position.y=.19;g.add(art);
    const rig=createTowerRig(this,tower,art.userData.foundationTop);g.add(rig.head);
    g.traverse(o=>{o.userData.towerPad=tower.pad;});
    this.shadow(g,0,0,1.15,.7);
    const crown=this.part(g,'sigil',color,0,.14,0,.48,.48,.08,{unlit:true,transparent:true,opacity:.22+(tower.level-1)*.16,depthWrite:false});crown.rotation.x=-Math.PI/2;
    for(let i=0;i<tower.level;i++){
      const a=(i-(tower.level-1)/2)*.48+Math.PI/4;
      this.part(g,'crystal',0xffdf97,Math.cos(a)*.48,.20,Math.sin(a)*.48,.04,.07,.04,{emissive:0xeeb654,emissiveIntensity:1.1});
    }
    const glow=this.sprite(g,color,0,1.15,0,magic?1.25:.75);glow.material.opacity=.13;
    const[x,z]=MAPS[this.map].pads[tower.pad];g.position.set(x,0,z);this.scene.add(g);
    return{group:g,...rig,art,glow,crown,signature:tower.type+tower.level,flash:0,type:tower.type,magic,level:tower.level};
  }
  syncTowers(run){
    const towers=run?.towers??[];
    for(const [pad,entry]of this.towerModels)if(!towers.some(t=>t.pad===pad)){this.disposeGroup(entry.group);this.towerModels.delete(pad);}
    for(const tower of towers){const old=this.towerModels.get(tower.pad);if(old?.signature!==tower.type+tower.level){this.disposeGroup(old?.group);this.towerModels.set(tower.pad,this.towerModel(tower));}}
  }
  syncEnemies(enemies,time,frozen=false){
    const alive=new Set(enemies.map(e=>e.id));
    for(const[id,entry]of this.enemySprites)if(!alive.has(id)&&!(entry.deathDelay>0)){this.disposeGroup(entry.group);this.enemySprites.delete(id);}
    this.enemyMeshes.clear();
    for(const enemy of enemies){
      let entry=this.enemySprites.get(enemy.id);
      if(!entry){
        const group=new THREE.Group(),art=this.art.enemy(enemy.type);group.add(art);const shadow=this.shadow(group,enemy.x,enemy.z,ENEMY_ART[enemy.type].height*.75,.6);
        const aura=this.sprite(group,0xcba2fb,enemy.x,.2,enemy.z,ENEMY_ART[enemy.type].height*.85);aura.material.opacity=.12;this.scene.add(group);
        entry={group,art,shadow,aura,type:enemy.type};this.enemySprites.set(enemy.id,entry);
      }
      this.art.animateEnemy(entry.art,enemy,time,this.reduced,frozen,[this.camera.matrixWorld.elements[0],this.camera.matrixWorld.elements[2]]);
      entry.shadow.position.set(enemy.x,.105,enemy.z);entry.aura.position.set(enemy.x,.2,enemy.z);
      entry.aura.visible=frozen||enemy.poison>0||enemy.burn>0||enemy.slow>0||enemy.type==='wisp';
      entry.aura.material.color.setHex(frozen||enemy.slow>0?0x72ccff:enemy.poison>0?0x93ed6b:enemy.burn>0?0xff843c:0x72efee);
      if(!this.enemyMeshes.has(enemy.type))this.enemyMeshes.set(enemy.type,[]);this.enemyMeshes.get(enemy.type).push(entry);
    }
  }
  effect(event){
    if(event.type==='new'){this.effects.forEach(e=>this.removeEffect(e));this.effects=[];this.combat.clear();for(const entry of this.enemySprites.values())entry.deathDelay=0;this.popups=[];this.banner=null;this.hitFlash=0;}
    else if(event.type==='wave-start'){this.banner={title:event.wave%8===0?'THE COLOSSUS APPROACHES':'WAVE '+String(event.wave).padStart(2,'0'),subtitle:event.wave%8===0?'A sovereign of the rift enters the frontier.':'Hold the line, commander.',life:3.2,max:3.2,boss:event.wave%8===0};}
    else if(event.type==='wave-end'){this.banner={title:'WAVE HELD',subtitle:'+'+event.gold+' gold  ·  +'+event.insight+' insight',life:2.7,max:2.7};}
    else if(event.type==='leak'){const p=MAPS[this.map].path.at(-1);this.combat.burst({x:p[0],y:1,z:p[1]},0xff7565,24,1.2);this.hitFlash=.4;}
    else if(event.type==='overdrive'){this.combat.overdrive();}
    else if(event.type==='strike-warning'){this.pulse(event,0xb9eaff,1.5,1);}
    else if(event.type==='world-strike'){this.combat.worldStrike(event);}
    else if(event.type==='cache-collected'){this.pulse({x:-5.35,z:-2.8},0xffdd91,1.2,.8);}
    else if(event.type==='shot'){
      const entry=this.towerModels.get(event.pad);if(entry)aimAtShot(entry,event);
      this.combat.shot(event);
    }else if(['build','upgrade','research'].includes(event.type)){if(event.pad!==undefined){const[x,z]=MAPS[this.map].pads[event.pad];this.pulse({x,z},0xffdea3,.9,.8);this.combat.burst({x,z,y:.15},0xffdfa0,event.type==='upgrade'?28:18,1.1);}}else if(event.type==='stasis'){this.combat.stasis();}else if(event.type==='kill'){
      if(this.popups.length<18)this.popups.push({x:event.x,z:event.z,text:'+'+event.gold,life:1.2,max:1.2,color:'#f6d792'});
      const delay=this.combat.defeat(event);
      if(delay>0){const match=[...this.enemySprites.values()].filter(e=>!e.deathDelay).sort((a,b)=>Math.hypot(a.art.position.x-event.x,a.art.position.z-event.z)-Math.hypot(b.art.position.x-event.x,b.art.position.z-event.z))[0];
        if(match&&Math.hypot(match.art.position.x-event.x,match.art.position.z-event.z)<.3)match.deathDelay=delay;
      }
    }else if(event.type==='meteor'){
      this.combat.meteor(event);
    }
  }
  pulse(point,color,radius=1,duration=.5){if(this.effects.length>140)return;const mesh=this.mesh('ring',color,{unlit:true,transparent:true,opacity:.8,depthWrite:false,side:THREE.DoubleSide});mesh.material=mesh.material.clone();mesh.userData.ownMaterial=true;mesh.rotation.x=-Math.PI/2;mesh.position.set(point.x,.16,point.z);this.scene.add(mesh);this.effects.push({kind:'pulse',mesh,radius,life:duration,max:duration});}
  removeEffect(effect){if(effect.mesh.isSprite||effect.mesh.userData.ownMaterial)effect.mesh.material.dispose();effect.mesh.removeFromParent();}
  animateEffects(dt){
    for(const e of this.effects){e.life-=dt;const t=1-e.life/e.max;
      if(e.kind==='pulse'){e.mesh.scale.setScalar(e.radius*(.25+t*.75));e.mesh.material.opacity=.7*(1-t);}
      if(e.life<=0)this.removeEffect(e);
    }
    this.effects=this.effects.filter(e=>e.life>0);
    if(this.banner)this.banner.life-=dt;this.hitFlash=Math.max(0,(this.hitFlash??0)-dt);this.popups.forEach(p=>p.life-=dt);this.popups=this.popups.filter(p=>p.life>0);
  }
  pointerAt(clientX,clientY){const r=this.canvas.getBoundingClientRect();this.pointer.set((clientX-r.left)/r.width*2-1,1-(clientY-r.top)/r.height*2);this.raycaster.setFromCamera(this.pointer,this.camera);return this.raycaster;}
  padAt(x,y){
    const ray=this.pointerAt(x,y),point=ray.ray.intersectPlane(this.plane,this.hit);if(!point)return null;
    let closest=null,dist=.62;MAPS[this.map].pads.forEach(([x,z],id)=>{const d=Math.hypot(point.x-x,point.z-z);if(d<dist){closest=id;dist=d;}});
    if(dist<.30)return closest; // Exact foundation taps also work beneath tall art.
    const models=[...this.towerModels],hits=ray.intersectObjects(models.flatMap(([,e])=>[e.art,e.head]),true);
    for(const hit of hits)if(!hit.object.isSprite||this.art.hit(hit.object,hit.uv))return hit.object.userData.towerPad;
    return closest;
  }
  pointAt(x,y){const hit=this.pointerAt(x,y).ray.intersectPlane(this.plane,this.hit);return hit?{x:hit.x,z:hit.z}:null;}
  screenPoint(x,y,z){const p=this.projection.set(x,y,z).project(this.camera);return{x:(p.x+1)*this.width/2,y:(1-p.y)*this.height/2};}
  resize(){const r=this.canvas.parentElement.getBoundingClientRect();this.width=r.width;this.height=r.height;if(!r.width||!r.height)return;this.gl.setSize(r.width,r.height,false);const aspect=r.width/r.height;this.portrait=aspect<1;const h=this.portrait?Math.max(7.5,5.6/aspect):Math.max(6.35,8.5/aspect);Object.assign(this.camera,{left:-h*aspect,right:h*aspect,top:h,bottom:-h});this.navigation.apply();const ratio=Math.min(devicePixelRatio,1.5);this.overlay.width=Math.round(r.width*ratio);this.overlay.height=Math.round(r.height*ratio);this.ctx.setTransform(ratio,0,0,ratio,0,0);}
  resetView(){this.navigation.reset();}
  render(game,dt,{selected=null,hover=null,buildType=null,aim=null,paused=false}={}){
    this.setMap(game.run?.map??'verdant');this.syncTowers(game.run);if(!paused)this.time+=dt;const time=this.time;
    for(const tower of game.run?.towers??[]){const entry=this.towerModels.get(tower.pad);turnTower(entry,tower,game,paused?0:dt,this.reduced);animateSpriteTower(entry,time,paused?0:dt,this.reduced);}
    animateFrontier(this.worldArt,game.world,time,this.reduced);
    const weather=game.world.active.find(e=>e.kind==='weather')?.id,moon=game.world.active.some(e=>e.id==='bloodmoon'),rain=weather==='monsoon';
    this.sun.color.copy(this.baseSun);this.rim.color.copy(this.baseRim);this.sun.intensity=rain?1.9:weather==='sandstorm'?2.5:3.2;
    if(game.world.active.some(e=>e.id==='bloom'))this.rim.color.setHex(0xffb4e7);if(game.world.active.some(e=>e.id==='alignment'))this.sun.color.setHex(0xffe3a1);if(game.world.active.some(e=>e.id==='conjunction'))this.rim.color.setHex(0xbadfff);
    if(moon){this.sun.color.setHex(0xff8faa);this.rim.color.setHex(0xed74a2);}this.canvas.parentElement.classList.toggle('bloodmoon',moon);
    this.scene.fog.near=weather?23:34;this.scene.fog.far=weather?53:65;
    this.weather.material.color.setHex(weather==='sandstorm'?0xe9ca95:weather==='spores'?0xc8f1bc:frontierStyle[this.map]?.particle??(this.map==='ember'?0xffb074:this.map==='glacier'?0xd7f3ff:this.map==='hollow'?0xcbb5e8:this.map==='dunes'?0xe2c79a:0xc7ecc1));
    this.weather.material.size=weather==='spores'?.18:this.map==='glacier'?.075:.12;this.rain.visible=rain;this.weather.visible=!rain;
    this.supply.visible=game.cacheAvailable;if(this.supply.visible){this.supply.rotation.y=this.reduced?0:time*.55;this.supply.position.y=1+(this.reduced?0:Math.sin(time*2)*.12);}
    for(let i=0;i<this.weatherSeeds.length;i++){
      const[x,y,z,s]=this.weatherSeeds[i],fall=this.map==='glacier'||rain,t=this.reduced?0:time;
      const px=weather==='sandstorm'?(x+10+t*2.5)%20-10:x+Math.sin(t*.2+s*6)*.3,py=fall?7-(y+t*(rain?5:.22+s*.25))%7:(y+t*(weather==='spores'?.4:this.map==='ember'?.3:.1))%7,pz=z+Math.cos(t*.15+s*8)*.2;
      this.weatherPositions.set([px,py,pz],i*3);if(rain)this.rainPositions.set([px,py,pz,px-.08,py+.4,pz],i*6);
    }this.weather.geometry.attributes.position.needsUpdate=true;if(rain)this.rainGeometry.attributes.position.needsUpdate=true;
    if(!paused)for(const entry of this.enemySprites.values())entry.deathDelay=Math.max(0,(entry.deathDelay??0)-dt);
    this.syncEnemies(game.enemies,time,game.ability.freeze>0);if(!paused)this.animateEffects(dt);this.combat.update(paused?0:dt);this.waterTexture.offset.y=this.reduced?0:-time*.35;
    const pad=hover??selected,tower=game.run?.towers.find(t=>t.pad===pad);let range=0,position=null;
    if(aim){range=2.5;position=aim;this.range.material.color.setHex(0xffc190);}
    else if(pad!==null&&pad!==undefined&&(tower||buildType)&&game.run){range=tower?game.stats(tower).range:game.stats({type:buildType,level:1,pad}).range;const [x,z]=MAPS[this.map].pads[pad];position={x,z};this.range.material.color.set(tower?TOWERS[tower.type].color:TOWERS[buildType].color);}
    if(buildType&&pad!==null&&pad!==undefined&&!tower&&game.phase==='build'){
      if(this.buildPreview?.userData.type!==buildType){this.disposeGroup(this.buildPreview);this.buildPreview=this.art.tower(buildType);this.buildPreview.userData.type=buildType;this.buildPreview.material.opacity=.48;this.buildPreview.material.depthWrite=false;this.scene.add(this.buildPreview);}
      const[x,z]=MAPS[this.map].pads[pad];this.buildPreview.position.set(x,.2,z);this.buildPreview.visible=true;
    }else if(this.buildPreview)this.buildPreview.visible=false;
    this.range.visible=!!position;if(position){this.range.position.set(position.x,.115,position.z);this.range.scale.set(range,range,1);this.range.material.opacity=.6;}
    for(let i=0;i<this.pads.length;i++){const p=this.pads[i],occupied=game.run?.towers.some(t=>t.pad===i);p.visible=!occupied;for(const marker of p.userData.markers??[])marker.visible=!occupied;p.material=this.material(i===pad?0xbcaa78:occupied?0x657469:0x78877b,{roughness:.8});}
    // Visible connections explain support coverage without changing target selection.
    const c=this.ctx;c.clearRect(0,0,this.width,this.height);
    if(game.run)for(const relay of game.run.towers.filter(t=>t.type==='relay')){
      const [x,z]=MAPS[this.map].pads[relay.pad],range=towerStats(game.run,relay).range,from=this.screenPoint(x,1.6,z);
      for(const target of game.run.towers)if(target.type!=='relay'){const[tx,tz]=MAPS[this.map].pads[target.pad];if(Math.hypot(tx-x,tz-z)>range)continue;const to=this.screenPoint(tx,1.1,tz);c.beginPath();c.moveTo(from.x,from.y);c.lineTo(to.x,to.y);c.strokeStyle='#9deed044';c.lineWidth=1;c.setLineDash([3,5]);c.stroke();c.setLineDash([]);}
    }
    this.gl.render(this.scene,this.camera);
    for(const e of game.enemies)if(e.hp<e.maxHp||e.type==='boss'){
      const p=this.screenPoint(e.x,ENEMY_ART[e.type].height*.92+.2,e.z),w=e.type==='boss'?44:25;c.fillStyle='#09131dcc';c.fillRect(p.x-w/2-1,p.y-1,w+2,5);c.fillStyle=game.ability.freeze>0?'#c5efff':e.poison>0?'#b5e988':e.burn>0?'#ffba7e':e.slow>0?'#a1eaff':e.type==='boss'?'#eb9bd8':'#e8b5ed';c.fillRect(p.x-w/2,p.y,w*Math.max(0,e.hp/e.maxHp),3);c.fillStyle='#fff8';c.fillRect(p.x-w/2,p.y,w*Math.max(0,e.hp/e.maxHp),.8);
    }
    if(this.hitFlash&&!this.reduced){c.fillStyle=`rgba(220,72,67,${this.hitFlash*.22})`;c.fillRect(0,0,this.width,this.height);}
    if(this.banner?.life>0){const b=this.banner,fade=Math.min(1,b.life*1.5,(b.max-b.life)*3),y=65;c.globalAlpha=fade;const g=c.createLinearGradient(this.width*.16,0,this.width*.84,0);g.addColorStop(0,'#0a162000');g.addColorStop(.3,'#0a1620df');g.addColorStop(.7,'#0a1620df');g.addColorStop(1,'#0a162000');c.fillStyle=g;c.fillRect(this.width*.16,y-25,this.width*.68,66);c.textAlign='center';c.font='500 '+(this.width<500?17:24)+'px Georgia,serif';c.fillStyle=b.boss?'#ecb3d8':'#f0d8a3';c.fillText(b.title,this.width/2,y+1);c.font='10px system-ui';c.fillStyle='#c5d1c6';c.fillText(b.subtitle,this.width/2,y+23);c.globalAlpha=1;}
    c.textAlign='center';c.font='600 12px system-ui';for(const p of this.popups){const pos=this.screenPoint(p.x,.8+(1-p.life/p.max)*.7,p.z);c.globalAlpha=Math.min(1,p.life*3);c.fillStyle=p.color;c.fillText(p.text,pos.x,pos.y);}c.globalAlpha=1;
    if(game.phase==='build')MAPS[this.map].pads.forEach(([x,z],id)=>{if(game.run?.towers.some(t=>t.pad===id))return;const p=this.screenPoint(x,.17,z);const active=id===pad;c.fillStyle=active?'#d6bd87':'#172b28e0';c.beginPath();c.arc(p.x,p.y,active?10:8.5,0,Math.PI*2);c.fill();c.strokeStyle=active?'#ffe6ae':'#d6e2c977';c.lineWidth=1;c.stroke();c.fillStyle=active?'#172b28':'#e1ead9';c.font='600 9px system-ui';c.fillText(String(id+1).padStart(2,'0'),p.x,p.y+3);});
  }
}
