import * as T from './vendor/three/three.js';

export const seeded=seed=>()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
const texture=(size,paint)=>{const canvas=document.createElement('canvas');canvas.width=canvas.height=size;paint(canvas.getContext('2d'),size);const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;return t;};
let groundTexture,furTexture,fadeTexture,glowTexture,leafTexture;
export const canopyColors=new Set([0x89aa77,0x9cba81,0xa7c38d,0x92b18a,0x8dab92,0xa1b997,0x93b986]);
export function canopyTexture(){if(!leafTexture)leafTexture=texture(256,(c,n)=>{const rand=seeded(181);c.fillStyle='#edf0d9';c.fillRect(0,0,n,n);for(let j=0;j<1500;j++){const x=rand()*n,y=rand()*n;c.fillStyle=j%3?'#6e8d5817':'#ffffff50';c.beginPath();c.ellipse(x,y,2+rand()*5,1+rand()*2,rand()*6.28,0,Math.PI*2);c.fill();}});return leafTexture;}
export function meadowTexture(){
  if(groundTexture)return groundTexture;
  groundTexture=texture(512,(c,n)=>{const rand=seeded(7103);c.fillStyle='#e2e5c6';c.fillRect(0,0,n,n);
    // Large translucent washes, followed by fine painted grass marks. The
    // neighbouring copies make every stroke tile seamlessly.
    for(let i=0;i<170;i++){const x=rand()*n,y=rand()*n,r=10+rand()*55;for(const dx of [-n,0,n])for(const dy of [-n,0,n]){const g=c.createRadialGradient(x+dx,y+dy,0,x+dx,y+dy,r);g.addColorStop(0,i%2?'#73965e20':'#fff7b62a');g.addColorStop(1,'#a8bc8500');c.fillStyle=g;c.fillRect(x+dx-r,y+dy-r,r*2,r*2);}}
    for(let i=0;i<16000;i++){const x=rand()*n,y=rand()*n;c.strokeStyle=i%3?'#718a5821':'#ffffe845';c.lineWidth=.5+rand()*.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+rand()*2-1,y-1-rand()*3);c.stroke();}
  });groundTexture.wrapS=groundTexture.wrapT=T.RepeatWrapping;groundTexture.repeat.set(22,22);groundTexture.anisotropy=4;return groundTexture;
}
export function beeFuzz(){if(!furTexture)furTexture=texture(256,(c,n)=>{const rand=seeded(931);c.fillStyle='#fff8df';c.fillRect(0,0,n,n);for(let i=0;i<9000;i++){const x=rand()*n,y=rand()*n;c.strokeStyle=i%2?'#b5944b18':'#ffffff80';c.lineWidth=.5;c.beginPath();c.moveTo(x,y);c.lineTo(x+1,y+2+rand()*3);c.stroke();}});return furTexture;}
function fade(){if(!fadeTexture)fadeTexture=texture(128,(c,n)=>{const g=c.createRadialGradient(n/2,n/2,n*.1,n/2,n/2,n*.5);g.addColorStop(0,'#ffffffcf');g.addColorStop(.55,'#ffffff90');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,n,n);});return fadeTexture;}
export function glowMap(){if(!glowTexture)glowTexture=texture(64,(c,n)=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fffceeff');g.addColorStop(.12,'#fff3c9db');g.addColorStop(.35,'#ffdc7250');g.addColorStop(1,'#ffd36900');c.fillStyle=g;c.fillRect(0,0,n,n);});return glowTexture;}
const patchMaterials=new Map(),patchGeometry=new T.PlaneGeometry(2,2);
export function groundPatch(parent,color,x,z,rx,rz=rx,y=.025){if(!patchMaterials.has(color))patchMaterials.set(color,new T.MeshStandardMaterial({color,map:fade(),transparent:true,depthWrite:false,roughness:1}));const m=new T.Mesh(patchGeometry,patchMaterials.get(color));m.position.set(x,y,z);m.rotation.x=-Math.PI/2;m.scale.set(rx,rz,1);m.receiveShadow=true;parent.add(m);return m;}

// Stock lighting/fog/shadows remain in charge. These two small shader additions
// animate ripples and caustic light without a framebuffer or reflection pass.
export const gardenTime={value:0},gardenWind={value:.12};
export const waterGeometry=new T.SphereGeometry(1,48,16);
let water;
export function waterMaterial(){
  if(water)return water;
  water=new T.MeshStandardMaterial({color:0x64b5b8,roughness:.24,metalness:.22});
  water.onBeforeCompile=shader=>{shader.uniforms.uGardenTime=gardenTime;
    shader.vertexShader='varying vec3 vGardenWater;\n'+shader.vertexShader;
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGardenWater=(modelMatrix*vec4(transformed,1.0)).xyz;');
    shader.fragmentShader='uniform float uGardenTime;\nvarying vec3 vGardenWater;\n'+shader.fragmentShader;
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec2 wp=vGardenWater.xz;
      float ripple=sin(wp.x*2.1+uGardenTime*.7+sin(wp.y*1.4))*cos(wp.y*2.6-uGardenTime*.5+sin(wp.x));
      float caustic=pow(max(0.0,1.0-abs(ripple)),18.0);
      diffuseColor.rgb*=.90+.08*sin(wp.x*.45+wp.y*.7);
      diffuseColor.rgb+=vec3(.10,.16,.12)*caustic;
    `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      normal=normalize(normal+vec3(sin(vGardenWater.x*2.0+uGardenTime)*.045,cos(vGardenWater.z*2.3-uGardenTime*.8)*.045,0.0));
    `);
  };water.customProgramCacheKey=()=> 'honeybell-water-v1';return water;
}

// A tapered, gently cupped petal, shared by every flower. The small crease and
// turned-up tip catch the sun much more clearly than a flattened sphere.
const petalGeometry=(()=>{const pos=[],uv=[],idx=[],rows=7,cols=6;for(let y=0;y<=rows;y++)for(let x=0;x<=cols;x++){const t=y/rows,w=x/cols*2-1,width=Math.sin(Math.PI*(t*.88+.04))*.43;pos.push(w*width,.25*t*t+.12*w*w*Math.sin(t*Math.PI),t);uv.push(x/cols,t);if(y<rows&&x<cols){const a=y*(cols+1)+x;idx.push(a,a+1,a+cols+1,a+1,a+cols+2,a+cols+1);}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;})();
const bellGeometry=new T.LatheGeometry([new T.Vector2(.32,-.22),new T.Vector2(.36,-.18),new T.Vector2(.29,-.08),new T.Vector2(.24,.2),new T.Vector2(.13,.4),new T.Vector2(.02,.43)],16);
const bloomOrbGeometry=new T.SphereGeometry(1,10,7),pollenGeometry=new T.SphereGeometry(1,6,4);
const petalMaterials=new Map();
function petalMaterial(color){if(!petalMaterials.has(color))petalMaterials.set(color,new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.58}));return petalMaterials.get(color);}
export function bloom(top,species,color,art){
  const {cylinder}=art;
  // Flower centres are tiny on screen; keep their geometry cheaper than a bee.
  const orb=(...args)=>{const m=art.orb(...args);m.geometry=args[5]<.06?pollenGeometry:bloomOrbGeometry;return m;};
  const ring=(count,radius,length,width,y=0,offset=0,paint=color,lift=0)=>{for(let j=0;j<count;j++){const a=j/count*Math.PI*2+offset,p=new T.Mesh(petalGeometry,petalMaterial(paint));p.position.set(Math.sin(a)*radius,y,Math.cos(a)*radius);p.rotation.set(-lift,a,0);p.scale.set(width,1,length);p.castShadow=true;top.add(p);}};
  const centre=(paint=0xeab44c,size=.2)=>{orb(top,paint,0,.11,0,size,.15,size);for(let j=0;j<13;j++){const a=j*2.399,r=Math.sqrt(j/13)*size*.8;orb(top,0xffe5a0,Math.sin(a)*r,.23,Math.cos(a)*r,.025,.024,.025);}};
  if(species==='lavender'||species==='clover'||species==='snapdragon'){
    if(species==='clover'){for(let j=0;j<26;j++){const a=j*2.399,y=1-j/13,r=Math.sqrt(1-y*y)*.3;orb(top,j%3?color:0xffe4ed,Math.sin(a)*r,.25+y*.25,Math.cos(a)*r,.13,.17,.12);}}
    else for(let k=0;k<7;k++){const a=k*2.4,r=.17,scale=1-k*.07;const m=orb(top,k%3?color:0xf0c5ed,Math.sin(a)*r,k*.16,Math.cos(a)*r,.23*scale,.18,.22*scale);if(species==='snapdragon'){orb(top,0xffecce,m.position.x,k*.16-.05,m.position.z+.16,.1,.035,.09);}}
  }else if(['bluebell','glassbell','foxglove','frostbell','lanternbell'].includes(species)){
    const count=species==='foxglove'?6:3;for(let k=0;k<count;k++){const a=k*2.4,b=new T.Mesh(bellGeometry,petalMaterial(color));b.position.set(Math.sin(a)*.22,k*(count>3?.3:.15),Math.cos(a)*.22);b.rotation.z=Math.sin(a)*.25;top.add(b);orb(top,0xffdf83,b.position.x,b.position.y-.25,b.position.z,.05,.15,.05);}if(count>3)cylinder(top,0x709b75,0,.7,0,.04,.05,1.8);
  }else if(['lotus','sunrose','hibiscus','orchid'].includes(species)){
    ring(9,.04,.72,.85,0,0,color,.05);ring(7,.02,.54,.8,.08,.3,0xffd7e1,.45);ring(5,0,.33,.6,.13,.5,color,.8);centre(0xffd379,.17);
  }else if(['sunflower','ambercup','marigold'].includes(species)){
    ring(15,.14,.52,.4,0,0,color,.05);ring(12,.16,.4,.45,.06,.15,0xffe58e,.1);centre(species==='sunflower'?0x96643d:0xd89a37,.3);
  }else if(species==='poppy'||species==='bluepoppy'){
    ring(5,.01,.65,1.35,.02,0,color,.12);ring(5,.01,.43,.95,.05,.55,0xf5ad91,.2);centre(0x645667,.14);
  }else{
    const star=['moonflower','starflower','glowcap','firelily'].includes(species),n=['strawberry','blackberry'].includes(species)?5:star?6:10;
    ring(n,.08,star?.6:.48,star?.72:['strawberry','blackberry'].includes(species)?1:.52,0,0,color,star?.1:0);if(star)ring(6,.02,.32,.5,.06,.52,0xfff4e7,.1);centre(star?0xaddde0:0xf2c25d,star?.15:.2);
  }
}
