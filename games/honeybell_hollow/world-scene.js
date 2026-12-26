import * as T from './vendor/three/three.js';
import {FrontierScene} from './frontier-scene.js';
import {Landmarks} from './landmark-scene.js';
import {EXPEDITIONS,LANDMARKS,TRAILS,environment,isBlooming} from './expeditions.js';
// Shared geometry keeps the larger countryside inexpensive on small screens.
export class Countryside {
  constructor(scene,art){
    this.scene=scene;const {orb,cylinder,line,bake,material,groundPatch,waterMaterial,waterGeometry,bloom}=art;
    const pebbleGeometry=new T.SphereGeometry(1,6,4);
    const pebble=(parent,color,x,y,z,sx,sy=sx,sz=sx)=>{const m=new T.Mesh(pebbleGeometry,material(color));m.position.set(x,y,z);m.scale.set(sx,sy,sz);parent.add(m);return m;};
    this.land=new T.Group();scene.add(this.land);this.blooms=[];this.lights=[];this.regions=[];this.landmarks=new Landmarks(scene,art);this.frontier=new FrontierScene(scene,art);
    EXPEDITIONS.forEach((p,i)=>{
      const variant=i%3;
      const land=new T.Group();land.position.set(p.x,0,p.z);this.land.add(land);this.regions.push(land);
      groundPatch(land,[0xb4bd91,0x96bab0,0x9ca4b5][variant],0,0,15,13);groundPatch(land,[0xd1c2dd,0xc1dace,0xc6c3de][variant],0,0,6,6,.045);
      for(let j=0;j<9;j++){
        const a=j/9*Math.PI*2,x=Math.cos(a)*2.5,z=Math.sin(a)*2.5,h=p.id==='lotus'?.65:p.id==='foxglove'?1.6:variant===1?2.1:1.35;
        line(land,[[x,.15,z],[x+.15,h*.65,z],[x,h,z]],0x638c79,.06);
        const leaf=orb(land,0x85ac8e,x+.25,.7,z,.42,.07,.16);leaf.rotation.z=.4;
        const top=new T.Group();top.position.set(x,h,z);land.add(top);
        bloom(top,p.id,p.color,{orb,cylinder});
        bake(top);this.blooms.push({top,i});
      }
      // Tall grasses, mushrooms and rounded stones give each destination a silhouette.
      for(let j=0;j<12;j++){
        const a=j/12*Math.PI*2,r=7+(j%3),x=Math.cos(a)*r,z=Math.sin(a)*r;
        if(variant===0){cylinder(land,0x779773,x,1,z,.1,.17,2);for(let k=0;k<3;k++)orb(land,0xb09ac6,x,1.4+k*.4,z,.4-k*.08,.35,.35);}
        if(variant===1){orb(land,0x9db3ac,x,.5,z,.8,.6,1);line(land,[[x,0,z],[x+.3,2.7,z],[x+.7,3.2,z]],0x70967c,.08);orb(land,0xbed7b0,x+.7,3.1,z,.5,.15,.25);}
        if(variant===2){cylinder(land,0xb3b8c8,x,.6,z,.17,.24,1.2);const cap=orb(land,0xb5b1d4,x,1.2,z,.8,.38,.8);cap.material=new T.MeshStandardMaterial({color:0xb5b1d4,emissive:0x7b6da3,emissiveIntensity:.1});this.lights.push(cap);}
      }
      if(variant===1){const stream=orb(land,0x91c9c7,-6,.05,0,2.2,.14,11);stream.material=waterMaterial();stream.geometry=waterGeometry;for(let j=0;j<6;j++)orb(land,0xd1d9bc,-6,.16,-8+j*3,.7,.11,.5);}
      const c=document.createElement('canvas');c.width=512;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle='#faf0d5';ctx.fillRect(0,0,512,128);ctx.textAlign='center';ctx.fillStyle='#655b64';ctx.font='30px Georgia';ctx.fillText(p.name,256,54);ctx.font='19px sans-serif';ctx.fillText(p.bloom==='night'?'NIGHT BLOOMS · 19:00–05:00':p.bloom==='day'?'DAY BLOOMS · 05:00–19:00':'BLOOMS DAY & NIGHT',256,94);
      const sign=new T.Mesh(new T.BoxGeometry(3,.75,.1),new T.MeshStandardMaterial({map:new T.CanvasTexture(c)}));sign.position.set(0,1.25,5.5);land.add(sign);cylinder(land,0x9e8b69,0,.5,5.5,.08,.1,1);
      if(i>=3){
        // Large landmarks and biome accents remain legible from the bee's height.
        if(['sunrose','strawberry','blackberry'].includes(p.id))for(let j=0;j<5;j++){const x=-8+j*4,z=-7-(j%2)*3;cylinder(land,0xa48d6e,x,1.7,z,.3,.5,3.4);orb(land,0x93b986,x,4,z,2.7,2.5,2.4);for(let k=0;k<4;k++)orb(land,0xe69a89,x+Math.sin(k*2)*1.7,3.4+Math.cos(k)*.8,z+Math.cos(k*2)*1.7,.55);}
        if(p.id==='strawberry')for(let j=0;j<5;j++){const x=-6+j*3,z=7;orb(land,0xe9888c,x,1.05,z,.95,1.2,.95);orb(land,0x79a77b,x,2.1,z,.7,.16,.7);for(let k=0;k<6;k++)orb(land,0xffe2a0,x+Math.sin(k)*.8,1.3+Math.cos(k)*.4,z+Math.cos(k)*.8,.07,.1,.04);}
        if(['lotus','marigold','firelily'].includes(p.id)){const lagoon=orb(land,0x8dc8c4,0,.04,0,11,.15,9);lagoon.material=waterMaterial();lagoon.geometry=waterGeometry;for(let j=0;j<12;j++){const a=j*2.4,x=Math.sin(a)*8,z=Math.cos(a)*7;orb(land,0x83b397,x,.3,z,1.5,.12,1.2);orb(land,0xeeb5cf,x,.5,z,.35,.25,.35);}}
        if(['frostbell','ambercup','starflower','bluepoppy','lanternbell','seathrift'].includes(p.id))for(let j=0;j<9;j++){const a=j*.7,x=Math.sin(a)*10,z=Math.cos(a)*10;orb(land,p.id==='ambercup'?0xc9b58b:0xb6bdc2,x,1,z,1.8,1.3,1.4);orb(land,0xa5b79b,x,2.1,z,1.5,.18,1.2);}
      }
      if(['hibiscus','orchid'].includes(p.id))for(const side of [-1,1]){line(land,[[side*8,0,5],[side*8,7,5],[0,10,5],[side*-8,7,5],[side*-8,0,5]],0x9ab8a3,.13);line(land,[[side*8,0,-6],[side*8,7,-6],[0,10,-6]],0x9ab8a3,.13);line(land,[[side*8,7,-6],[side*8,7,5]],0x9ab8a3,.13);}
      if(p.id==='lanternbell')for(let j=0;j<8;j++){const a=j*.8,x=Math.sin(a)*9,z=Math.cos(a)*9;cylinder(land,0x8d927c,x,1.5,z,.08,.1,3);const lamp=orb(land,0xffdf9c,x,3,z,.4,.65,.4);lamp.material=new T.MeshStandardMaterial({color:0xffdf9c,emissive:0xffc86a,emissiveIntensity:.2});this.lights.push(lamp);}
      bake(land,[...this.blooms.filter(b=>b.i===i).map(b=>b.top),...this.lights]);
    });
    // Explicit connected trails fill the space between destinations. Their
    // pebbles and small flower tufts are merged into one batch per route.
    const paths=[...EXPEDITIONS.slice(0,3).map(p=>[{x:-5,z:2},p]),...TRAILS.map(t=>[{x:-5,z:2},...t.sites.map(i=>LANDMARKS[i]),...t.flowers.map(i=>EXPEDITIONS[i])])];
    for(const route of paths)for(let i=1;i<route.length;i++){const trail=new T.Group();this.land.add(trail);const a=route[i-1],b=route[i],steps=Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/2.2);for(let j=0;j<steps;j++){const t=j/steps,x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t;pebble(trail,0xd8d7b3,x,.11,z,.23,.11,.2);if(j%4===0){pebble(trail,0x95b280,x+1,.13,z+1,.5,.12,.45);pebble(trail,0xf2d3ad,x+1,.3,z+1,.1);}}bake(trail);trail.traverse(m=>{if(m.isMesh)m.castShadow=false;});}
    // Small groves across all quadrants, kept clear of story locations.
    const places=[...EXPEDITIONS,...LANDMARKS];
    for(let j=0;j<280;j++){const a=j*2.399,r=31+Math.sqrt(j/280)*205,x=Math.cos(a)*r,z=Math.sin(a)*r;if(places.some(p=>Math.hypot(p.x-x,p.z-z)<13))continue;const grove=new T.Group();grove.position.set(x,0,z);this.land.add(grove);this.regions.push(grove);cylinder(grove,0x9b9074,0,1.5,0,.3,.45,3);for(let k=0;k<3;k++)orb(grove,[0x92b18a,0x8dab92,0xa1b997][j%3],Math.sin(k*2)*.8,3.6+k*.4,Math.cos(k*2)*.8,1.8,1.9,1.7);bake(grove);}
    this.rain=new T.InstancedMesh(new T.ConeGeometry(.025,.55,3),new T.MeshBasicMaterial({color:0xc8e4ef,transparent:true,opacity:.55}),140);this.rain.frustumCulled=false;scene.add(this.rain);
    this.motes=new T.InstancedMesh(new T.SphereGeometry(.045,5,4),new T.MeshBasicMaterial({color:0xffecb5,transparent:true,opacity:.8}),45);this.motes.frustumCulled=false;scene.add(this.motes);
    this.leaves=new T.InstancedMesh(new T.SphereGeometry(1,5,4),material(0xd0ce9d),20);this.leaves.frustumCulled=false;scene.add(this.leaves);
    this.lamp=new T.PointLight(0xffe2a8,0,14,1.5);scene.add(this.lamp);this.hiveLamp=new T.PointLight(0xffc77b,0,22,1.5);this.hiveLamp.position.set(-5,4,4);scene.add(this.hiveLamp);
    this.dummy=new T.Object3D();this.skyDay=new T.Color(0xddebd2);this.skyNight=new T.Color(0x414c79);this.skyRain=new T.Color(0x9daeb6);this.groundDay=new T.Color(0xafc98e);this.groundNight=new T.Color(0x6d8394);
  }
  render(s,{home,look,sun,hemisphere,ground,reducedMotion}){
    const env=this.environment=environment(s),light=home?1:env.daylight,weather=home?'sunshine':env.weather.id,t=s.world.elapsed,r=s.run||{x:0,z:0};
    this.regions.forEach(g=>g.visible=Math.hypot(look.x-g.position.x,look.z-g.position.z)<65);this.landmarks.render(s,{home,look,reducedMotion});this.frontier.render(s,{home,look,reducedMotion});
    const wet=['rain','storm'].includes(weather),fog=weather==='mist';
    this.scene.background.copy(this.skyNight).lerp(this.skyDay,light);if(wet)this.scene.background.lerp(this.skyRain,.45);this.scene.fog.color.copy(this.scene.background);this.scene.fog.near=fog?25:wet?32:light<.3?30:42;this.scene.fog.far=fog?50:wet?65:85;
    hemisphere.intensity=.78+light*.72;hemisphere.groundColor.set(0x667c6b);hemisphere.color.set(light<.3?0xbccdf5:0xfff4d9);sun.intensity=(.4+light*2.9)*(wet?.58:1);sun.color.set(light<.3?0xbed5ff:light<.8?0xffc69a:0xffefd2);ground.material.color.copy(this.groundNight).lerp(this.groundDay,light);
    this.lamp.position.set(r.x,3,r.z);this.lamp.intensity=home?0:(1-light)*9;this.hiveLamp.intensity=(1-light)*20;
    this.blooms.forEach(({top,i})=>{if(!top.parent.visible)return;const open=home||isBlooming(s,i);top.scale.set(open?1:.45,open?1:1.35,open?1:.45);top.rotation.z=reducedMotion?0:Math.sin(t*1.4+i)*.035;});this.lights.forEach(l=>l.material.emissiveIntensity=.1+(1-light)*.9);
    this.rain.visible=!home&&wet;this.leaves.visible=!home&&['breeze','storm'].includes(weather);this.motes.visible=!home&&light<.7;
    const d=this.dummy;
    if(this.rain.visible)for(let j=0;j<140;j++){d.position.set(look.x+Math.sin(j*127)*19,10-(t*(weather==='storm'?14:9)+j*.7)%10,look.z+Math.cos(j*93)*20);d.rotation.set(0,0,.15);d.scale.setScalar(1);d.updateMatrix();this.rain.setMatrixAt(j,d.matrix);}this.rain.instanceMatrix.needsUpdate=true;
    if(this.leaves.visible)for(let j=0;j<20;j++){d.position.set(look.x+((t*2+j*7.3)%36)-18,1.5+Math.sin(t+j)*.5,look.z+Math.sin(j*7.1)*14);d.rotation.set(0,t+j,.3);d.scale.set(.19,.025,.09);d.updateMatrix();this.leaves.setMatrixAt(j,d.matrix);}this.leaves.instanceMatrix.needsUpdate=true;
    if(this.motes.visible)for(let j=0;j<45;j++){d.position.set(look.x+Math.sin(j*17)*16+Math.sin(t+j),1+Math.sin(j*13+t*.4)*.7,look.z+Math.cos(j*7)*16);d.rotation.set(0,0,0);d.scale.setScalar(.5+Math.max(0,Math.sin(t*2+j)));d.updateMatrix();this.motes.setMatrixAt(j,d.matrix);}this.motes.instanceMatrix.needsUpdate=true;
    this.snapshot={frontier:this.frontier.inspect(),landmarks:this.landmarks.sites.filter(p=>p.g.visible).length,regions:this.regions.filter(g=>g.visible).length,night:!home&&env.night,weather,rain:this.rain.visible,fireflies:this.motes.visible,blooming:EXPEDITIONS.map((_,i)=>isBlooming(s,i)),daylight:light};
  }
  inspect(){return this.snapshot;}
}
