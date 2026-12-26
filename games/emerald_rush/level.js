import {encounterLayout,spawnEnemy,spawnObstacles} from './encounters.js';
import {BOSS_TYPES} from './bosses.js';
import {STAGE_SPECS} from './stage-layouts.js';
import {emeraldPockets} from './emeralds.js';
// Each game owns a level instance. Selecting a stage never changes another simulation.
export function createLevel(spec){
const {LEVEL_END,FALL_LIMIT,TIME_BONUS_LIMIT,LOOP,GAPS,hills,ROUTES,SPRINGS,BOOSTS,SPIKES,CHECKPOINTS,SIGNS,enemyPlacements}=spec;
const PLATFORMS=spec.PLATFORMS.map(p=>({...p}));
function groundY(x) {
  if(spec.GROUND_PROFILE){const points=spec.GROUND_PROFILE;for(let i=1;i<points.length;i++)if(x<=points[i][0]){const [a,ay]=points[i-1],[b,by]=points[i],t=Math.max(0,Math.min(1,(x-a)/(b-a)));return ay+(by-ay)*(1-Math.cos(t*Math.PI))/2;}return points.at(-1)[1];}
  let y=540;
  for(const [a,b,height] of hills)if(x>a&&x<b)y+=height*Math.sin((x-a)/(b-a)*Math.PI)**2;
  return y;
}
const isGap=x=>GAPS.some(([a,b])=>x>a&&x<b);
const GROUND={id:'coast'};
const platformById=new Map(PLATFORMS.map(p=>[p.id,p]));
function surfaceY(surface,x){
  if(!surface||surface===GROUND)return groundY(x);
  if(!surface.profile)return surface.y;
  const dx=Math.max(0,Math.min(surface.w,x-surface.x)),points=surface.profile;
  for(let i=1;i<points.length;i++)if(dx<=points[i][0]){
    const [a,ay]=points[i-1],[b,by]=points[i],t=(1-Math.cos((dx-a)/(b-a)*Math.PI))/2;
    return ay+(by-ay)*t;
  }
  return points.at(-1)[1];
}
const slopeAt=(x,surface=GROUND)=>(surfaceY(surface,x+2)-surfaceY(surface,x-2))/4;
const covers=(surface,x)=>surface===GROUND?!isGap(x):x+14>surface.x&&x-14<surface.x+surface.w;
function supportAt(x,bottom){
  return PLATFORMS.find(p=>covers(p,x)&&Math.abs(bottom-surfaceY(p,x))<8)||
    (covers(GROUND,x)&&Math.abs(bottom-groundY(x))<8?GROUND:null);
}
function floorBelow(x,bottom){
  let y=!isGap(x)&&groundY(x)>=bottom-6?groundY(x):Infinity;
  for(const p of PLATFORMS)if(covers(p,x)&&surfaceY(p,x)>=bottom-6)y=Math.min(y,surfaceY(p,x));
  return y;
}
const objectSurface=o=>platformById.get(o.surface)||GROUND;
const objectY=(o,x=o.x)=>surfaceY(objectSurface(o),x);
const EMERALDS=emeraldPockets(spec,surfaceY);
for(const e of EMERALDS){PLATFORMS.push(e.ledge);platformById.set(e.ledge.id,e.ledge);}
function makeRings(){
  const rings=[];
  const line=(x,y,n=6,step=42,surface=false)=>{for(let i=0;i<n;i++){const xx=x+i*step;if(surface||!isGap(xx)&&xx<LEVEL_END-350)rings.push({x:xx,y:typeof y==='function'?y(xx):y,taken:false});}};
  for(let x=470;x<LEVEL_END-150;x+=580)line(x,v=>groundY(v)-56);
  for(const p of PLATFORMS.filter(p=>!p.secret)){
    for(let offset=30;offset<p.w-30;offset+=380)line(p.x+offset,v=>surfaceY(p,v)-48,Math.min(6,Math.floor((p.w-offset)/42)),42,true);
  }
  for(const [a,b]of GAPS)if(b-a<700)for(let i=0;i<9;i++){const t=i/8,x=a-65+(b-a+130)*t;rings.push({x,y:groundY(x)-65-Math.sin(t*Math.PI)*115,taken:false});}
  // Ring arcs make the upper-route jumps readable at speed.
  for(const r of ROUTES){const a=platformById.get(r.id+'-a'),b=platformById.get(r.id+'-b');if(!a||!b)continue;for(let i=0;i<7;i++){const t=i/6;rings.push({x:a.x+a.w-75+(b.x-a.x-a.w+150)*t,y:surfaceY(a,a.x+a.w)-55-Math.sin(t*Math.PI)*90,taken:false});}}
  if(LOOP)for(let i=0;i<12;i++){const a=i/12*Math.PI*2;rings.push({x:LOOP.x+Math.sin(a)*LOOP.radius,y:LOOP.y+Math.cos(a)*LOOP.radius-22,taken:false});}
  for(const lift of spec.MOVING_PLATFORMS||[])if(lift.motion==='lift')for(let y=lift.y-55;y>lift.y+lift.dy-55;y-=45)rings.push({x:lift.x+lift.w/2,y,taken:false});
  return rings;
}
const encounters=encounterLayout(spec,objectY);
function makeEnemies(){return encounters.enemies.map((e,i)=>spawnEnemy(e,{objectY},i));}
const makeObstacles=()=>spawnObstacles(encounters.obstacles);
// Append a flat arena after the authored routes, keeping every route and object intact.
const BOSS=Object.freeze({...BOSS_TYPES[spec.theme],left:LEVEL_END+40,right:LEVEL_END+940,floor:540});
return Object.freeze({...spec,PLATFORMS,EMERALDS,LEVEL_END:LEVEL_END+1120,CHECKPOINTS:[...CHECKPOINTS,LEVEL_END-100],
  SIGNS:[...SIGNS,{x:LEVEL_END-240,text:'BOSS AHEAD',subtext:'CHECKPOINT →'}],BOSS,
  OBSTACLES:encounters.obstacles,FIELD_GUIDE:encounters.guide,makeObstacles,
  GROUND,groundY,isGap,slopeAt,surfaceY,covers,supportAt,floorBelow,objectSurface,objectY,makeRings,makeEnemies});
}

function makeCoast(){
// Palm Coast keeps its original expanded layout.
const LEVEL_END = 22400;
const FALL_LIMIT = 1540;
const TIME_BONUS_LIMIT = 180;
const LOOP = {x:3570,y:394,radius:146,entry:3500};
const GAPS = [[2180,2420],[5790,6040],[10080,10320],[15120,15370],[19420,19670]];
const hills = [
  [560,1510,135],[2510,3140,-95],
  [4500,7450,300],[8600,11880,330],
  [13300,14500,200],[14600,16400,310],[18000,21100,330],[21400,22000,70],
];
// Jump onto the low entry shelf for the spring route; running underneath stays coastal.
// Each upper route lasts several screens and rejoins before the next checkpoint.
const ROUTES=[
  {id:'canopy',name:'Palm Canopy',entry:4140,end:7560,launch:4580},
  {id:'falls',name:'Waterfall Heights',entry:8270,end:11880,launch:8730},
  {id:'ruins',name:'Sunstone Ruins',entry:12740,end:16480,launch:13200},
  {id:'ridge',name:'Emerald Ridge',entry:17440,end:21340,launch:17900},
];
const PLATFORMS=[
  {id:'intro-1',x:1650,y:402,w:190},{id:'intro-2',x:1930,y:340,w:170},
  {id:'intro-3',x:2210,y:330,w:150},{id:'intro-4',x:2500,y:285,w:210},
  {id:'canopy-entry',route:'canopy',x:4140,y:435,w:640},
  {id:'canopy-a',route:'canopy',x:4930,y:205,w:1180,profile:[[0,205],[500,125],[1180,205]]},
  {id:'canopy-b',route:'canopy',x:6280,y:200,w:1280,profile:[[0,200],[520,265],[1280,540]]},
  {id:'falls-entry',route:'falls',x:8270,y:435,w:640},
  {id:'falls-a',route:'falls',x:9100,y:195,w:1220,profile:[[0,195],[550,95],[1220,180]]},
  {id:'falls-b',route:'falls',x:10500,y:180,w:1380,profile:[[0,180],[600,230],[1380,540]]},
  {id:'ruins-entry',route:'ruins',x:12740,y:435,w:640},
  {id:'ruins-a',route:'ruins',x:13570,y:160,w:1130,profile:[[0,160],[550,60],[1130,140]]},
  {id:'ruins-b',route:'ruins',x:14880,y:140,w:1600,profile:[[0,140],[600,100],[1600,540]]},
  {id:'ridge-entry',route:'ridge',x:17440,y:435,w:640},
  {id:'ridge-a',route:'ridge',x:18260,y:190,w:1290,profile:[[0,190],[600,85],[1290,180]]},
  {id:'ridge-b',route:'ridge',x:19720,y:180,w:1620,profile:[[0,180],[650,250],[1620,540]]},
  // Optional stepping stones and ring pockets on the lower routes.
  {id:'cove-rock',x:5500,y:680,w:200},{id:'falls-rock',x:9900,y:720,w:190},
  {id:'ruins-rock',x:15390,y:710,w:210},{id:'lagoon-rock',x:19800,y:720,w:200},
];
const SPRINGS=[{x:1580,power:1050},...ROUTES.map(r=>({x:r.launch,surface:r.id+'-entry',power:r.id==='ruins'?1180:1130}))];
const BOOSTS=[1140,3200,5280,8000,9480,12280,14140,16940,18980,21750].map(x=>({x}));
BOOSTS.push({x:5550,surface:'canopy-a'},{x:9710,surface:'falls-a'},{x:14210,surface:'ruins-a'},{x:18950,surface:'ridge-a'});
const SPIKES=[{x:2880,w:88},{x:6660,w:100},{x:10860,w:88},{x:14180,w:88},{x:15850,w:88},{x:20420,w:100},{x:20960,w:88}];
const CHECKPOINTS=[3060,7740,12120,16800,21500];
const SIGNS=[{x:360,text:'RUN →'},{x:1730,text:'JUMP THE WATER →'},{x:3250,text:'KEEP YOUR SPEED!'},
  ...ROUTES.flatMap(r=>[{x:r.entry-190,text:'JUMP ↗ UPPER PATH',subtext:'RUN → LOWER COAST'},
    {x:r.entry+80,surface:r.id+'-entry',text:'SPRING TO THE SKY →'},
    {x:r.end-450,surface:r.id+'-b',text:'PATHS REJOIN →'}]),
  {x:21680,text:'THE HOME STRETCH →'}];
const enemyPlacements=[... [1860,2740,3980,5420,6860,7950,9600,11570,12450,13800,16200,17180,18730,20700,22060].map(x=>({x})),{x:5640,surface:'canopy-a'},{x:9920,surface:'falls-a'},{x:14250,surface:'ruins-a'},{x:19280,surface:'ridge-a'}];
return createLevel({id:'palm-coast',name:'Palm Coast',act:'01',theme:'coast',tagline:'Momentum ramps · Log bridges · Branching speedways',finish:'COAST CLEAR!',result:'Coast clear!',lowerName:'COAST',LEVEL_END,FALL_LIMIT,TIME_BONUS_LIMIT,LOOP,GAPS,hills,ROUTES,PLATFORMS,SPRINGS,BOOSTS,SPIKES,CHECKPOINTS,SIGNS,enemyPlacements,
 mechanics:[['Momentum ramps','Keep your speed through the upper route to launch from curved ramps.'],['Log bridges','Sprint across the temporary log decks before they collapse.'],['Branching speedways','The long upper route rewards speed; the coastal path catches missed jumps.']],
 PADS:[{id:'canopy-ramp',kind:'ramp',x:6040,surface:'canopy-a'},{id:'ridge-ramp',kind:'ramp',x:19470,surface:'ridge-a'}],
 MOVING_PLATFORMS:[{id:'coast-log-1',motion:'crumble',material:'wood',x:2200,y:540,w:220,delay:.7},{id:'coast-log-2',motion:'crumble',material:'wood',x:5810,y:835,w:210,delay:.65}]});
}

export const PALM_COAST=makeCoast();

export const [CRYSTAL_HOLLOW,SUNSET_CITADEL,AURORA_SUMMIT,CINDER_FOUNDRY,ORBIT_GARDENS]=STAGE_SPECS.map(createLevel);
export const LEVELS=Object.freeze([PALM_COAST,CRYSTAL_HOLLOW,SUNSET_CITADEL,AURORA_SUMMIT,CINDER_FOUNDRY,ORBIT_GARDENS]);
// Existing integrations that target Palm Coast can continue to import its layout.
export const {LEVEL_END,FALL_LIMIT,TIME_BONUS_LIMIT,LOOP,GAPS,GROUND,ROUTES,PLATFORMS,SPRINGS,BOOSTS,SPIKES,CHECKPOINTS,SIGNS,groundY,isGap,slopeAt,surfaceY,covers,supportAt,floorBelow,objectSurface,objectY,makeRings,makeEnemies}=PALM_COAST;
