// Four-sided, instanced architecture: articulated podiums, facades and roof gardens.
import * as T from './vendor/three-0.180.0.js';
import {box,round,cylinder,group,label,ground,tree,bench,cafeTable,flowerbed,mat} from './models.js';
import {urbanBlock} from './urban-plan.js';

const cream='#dfd9c2',metal='#577678',dark='#294b58',glass='#679cac';
function init(world){
 if(world.skyline)return;
 world.skyline={buildings:[],materials:new Map(),focus:{value:new T.Vector3()},direction:{value:new T.Vector3()},radius:{value:0}};
}
function material(world,source,facade=false){
 const s=world.skyline,key=source.uuid+facade;if(s.materials.has(key))return s.materials.get(key);
 const m=source.clone();m.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{urbanFocus:s.focus,urbanDirection:s.direction,urbanRadius:s.radius});
  shader.vertexShader='varying vec3 vUrbanWorld;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
   vec4 urbanPosition=vec4(transformed,1.0);
   #ifdef USE_INSTANCING
    urbanPosition=instanceMatrix*urbanPosition;
   #endif
   vUrbanWorld=(modelMatrix*urbanPosition).xyz;`);
  shader.fragmentShader=`varying vec3 vUrbanWorld;
   uniform vec3 urbanFocus;uniform vec3 urbanDirection;uniform float urbanRadius;
   `+shader.fragmentShader;
  shader.fragmentShader=shader.fragmentShader.replace('#include <alphatest_fragment>',`#include <alphatest_fragment>
   vec3 delta=vUrbanWorld-urbanFocus;
   float toward=dot(delta,urbanDirection);
   float across=length(delta-urbanDirection*toward);
   // A soft screen-door opening reveals the chef and the whole queue from any angle.
   // It only affects foreground architecture, never the city behind the chef.
   if(urbanRadius>0.0&&toward>30.0&&vUrbanWorld.y>24.0){
    float coverage=smoothstep(urbanRadius*.72,urbanRadius,across);
    float dither=fract(dot(floor(gl_FragCoord.xy),vec2(.75487766,.56984029)));
    if(coverage<dither)discard;
   }
   ${facade?`// World-space glazing repeats without extra window meshes or texture downloads.
   vec3 face=abs(normalize(cross(dFdx(vUrbanWorld),dFdy(vUrbanWorld))));
   float axis=face.x>face.z?vUrbanWorld.z:vUrbanWorld.x;
   vec2 pane=fract(vec2(axis/26.0,(vUrbanWorld.y-58.0)/34.0));
   float edge=step(${facade==='home'?'.23':'.08'},pane.x)*step(pane.x,${facade==='home'?'.77':'.92'})*step(.18,pane.y)*step(pane.y,.86);
   float office=fract(sin(dot(floor(vec2(axis/26.0,vUrbanWorld.y/34.0)),vec2(12.98,78.23)))*43758.54);
   vec3 sky=mix(vec3(.15,.30,.37),vec3(.48,.73,.77),clamp(vUrbanWorld.y/900.0,0.0,1.0));
   sky=mix(sky,vec3(.73,.66,.43),step(.87,office)*.55);
   float reflection=.92+.08*sin(axis*.018+vUrbanWorld.y*.008);
   if(face.y<.5)diffuseColor.rgb=mix(diffuseColor.rgb,sky*reflection,edge*.86);
   `:''}`);
 };
 m.customProgramCacheKey=()=>`chef-urban-v1-${facade||'solid'}`;
 s.materials.set(key,m);return m;
}
function facade(world,p,x,y,z,w,h,d,col,kind='office'){const m=box(p,x,y,z,w,h,d,material(world,mat(col),kind));m.userData.preserveMaterial=true;return m;}
function trim(p,w,d,y,col=cream){box(p,0,y,0,w+7,5,d+7,col);}
function roof(p,w,d,y,seed){
 box(p,0,y,0,w,4,d,'#667d79');
 for(const sign of [-1,1]){box(p,sign*w/2,y+9,0,3,18,d,cream);box(p,0,y+9,sign*d/2,w,18,3,cream);}
 for(let i=0;i<2;i++){box(p,-w*.23+i*w*.3,y+10,-d*.18,28,18,23,'#a5b4ae');for(let j=0;j<4;j++)box(p,-w*.23+i*w*.3,y+20,-d*.18-8+j*5,22,1,2,metal);}
 box(p,w*.23,y+7,d*.21,w*.26,8,d*.26,'#446878');for(let i=0;i<3;i++)box(p,w*.12+i*w*.1,y+12,d*.21,1,1,d*.26,'#94bac0');
 if(seed%2===0){const terrace=group(p,0,y+3,d*.23);flowerbed(terrace,-w*.22,0,w*.24,17,seed);round(terrace,0,5,0,26,9,16,'#c4a67b');}
}
function podium(world,p,b,name){
 const {w,d}=b;box(p,0,5,0,w+16,10,d+16,'#b0b9ad');box(p,0,32,0,w,54,d,cream);
 // Full-height shop windows, canopy and revolving-door-sized entrances on both streets.
 for(const sign of [-1,1]){for(let x=-w/2+19;x<w/2-9;x+=33){box(p,x,29,sign*(d/2+1),26,39,2,dark);box(p,x,32,sign*(d/2+3),21,28,1,'#7da5aa');box(p,x,29,sign*(d/2+4),2,39,2,cream);}box(p,0,53,sign*(d/2+10),w+8,5,25,metal);}
 for(const sign of [-1,1]){box(p,sign*(w/2+1),29,0,2,39,d-20,dark);for(let z=-d/2+17;z<d/2;z+=30)box(p,sign*(w/2+3),30,z,2,40,3,cream);}
 label(p,name,0,55,d/2+24,Math.min(155,w-14),17,{bg:'#244e58',fg:'#f2ddae'});
 trim(p,w+5,d+5,60);
}
function tower(world,b){
 const p=group(world.static,b.x,0,b.z),{w,d,height:h,seed,style}=b;
 const names=['MORROW & CO.','NORTHLINE','SKY GARDENS','BAY RESIDENCES','THE DAILY','CENTRAL HOUSE','ATELIER','CORNER COFFEE'];
 podium(world,p,b,b.name||names[seed%names.length]);
 if(style==='glass'||style==='crown'){
  const bw=w-20,bd=d-18,top=h-(style==='crown'?68:34);
  facade(world,p,0,(60+top)/2,0,bw,top-60,bd,style==='glass'?glass:'#91aaa6');
  // Narrow vertical fins and deep setbacks give the silhouette a real skyline rhythm.
  for(const sign of [-1,1]){for(const x of [-bw/2,0,bw/2])box(p,x,(60+top)/2,sign*(bd/2+2),3,top-60,4,style==='glass'?metal:cream);for(const z of [-bd/2,bd/2])box(p,sign*(bw/2+2),(60+top)/2,z,4,top-60,3,cream);}
  for(let y=128;y<top;y+=68)trim(p,bw,bd,y,style==='glass'?metal:cream);
  trim(p,bw,bd,top);facade(world,p,0,(top+h)/2,0,bw-35,h-top,bd-28,glass);roof(p,bw-35,bd-28,h,seed);
  if(style==='crown'){for(const sign of [-1,1])box(p,sign*(bw-35)/2,h+17,0,4,35,bd-22,cream);cylinder(p,0,h+43,0,2,78,metal);box(p,0,h+83,0,5,5,5,'#d69b65');}
 }else{
  const col=style==='brick'?['#a7745e','#b89373','#8b7970'][seed%3]:'#d1c6a8';
  facade(world,p,0,(60+h)/2,0,w-8,h-60,d-8,col,'home');
  for(let y=94;y<h;y+=34){
   trim(p,w-7,d-7,y,style==='brick'?'#c6b89c':cream);
   // Bay windows and balconies continue around all four elevations.
   for(const sign of [-1,1]){for(const x of [-w*.29,w*.29]){box(p,x,y-9,sign*(d/2+4),w*.26,4,17,cream);box(p,x,y-3,sign*(d/2+12),w*.26,9,2,metal);}
    box(p,sign*(w/2+5),y-9,0,17,4,d*.42,cream);box(p,sign*(w/2+13),y-3,0,2,9,d*.42,metal);
   }
  }
  for(const sign of [-1,1])for(const x of [-w/2+4,w/2-4])box(p,x,(60+h)/2,sign*(d/2-2),7,h-60,7,col);
  roof(p,w,d,h,seed);
  if(style==='terrace'){const upper=group(p,0,0,-d*.13);facade(world,upper,0,h+20,0,w*.58,38,d*.47,col,'home');roof(upper,w*.58,d*.47,h+40,seed+1);}
 }
 // Preserve custom shaders through both the close and city-wide instance batches.
 p.traverse(n=>{if(n.isMesh&&!n.userData.preserveMaterial){n.material=material(world,n.material);n.userData.preserveMaterial=true;}});
 world.skyline.buildings.push(b);
}
export function makeUrbanBlock(world,col,row,x,z){
 const plan=urbanBlock(col,row);if(!plan)return false;init(world);
 for(const b of plan.buildings)tower(world,b);
 if(col===1&&row===0)return true; // Copper Room's courtyard occupies the southern half.
 ground(world.static,x+280,z+240,64,470,'stone',1.2);
 for(let i=0;i<4;i++)tree(world.static,x+50+i*145,z+225,.95,false,col+row+i);
 bench(world.static,x+180,z+245);cafeTable(world.static,x+365,z+232,true,'#3f7d85');flowerbed(world.static,x+454,z+233,100,24,col+row*10);
 return true;
}
export function updateSkyline(world,s,service){
 const city=world.skyline;if(!city)return;
 city.focus.value.set(s.x+(service?70:0),32,s.y+15);
 city.direction.value.set(Math.sin(world.rig.displayYaw)*Math.hypot(170,780),920,Math.cos(world.rig.displayYaw)*Math.hypot(170,780)).normalize();
 city.radius.value=world.rig.zoom>.52?(service?205:150):0;
}
export function inspectSkyline(world){const s=world.skyline;return s?{buildings:s.buildings.length,towers:s.buildings.filter(b=>b.floors>=12).length,maxFloors:Math.max(...s.buildings.map(b=>b.floors)),maxHeight:Math.max(...s.buildings.map(b=>b.height)),cutawayRadius:s.radius.value,styles:[...new Set(s.buildings.map(b=>b.style))]}:null;}
