import {ITEM_COUNT,WORLD_LIMIT,newHomestead} from './contract.js';
import {hash,terrain,SEA,sitesNear,siteAt,glyphs,treasurePosition,SITE_KINDS,clamp} from './terrain.js';
export {SITE_KINDS,glyphs,treasurePosition};
export const RELICS=[
 {id:1,item:34,name:'Moon lens',icon:'◈',color:'#a9d6f0',effect:'Illuminates the dark with a soft blue light.',source:1},
 {id:2,item:35,name:'Verdant heart',icon:'❧',color:'#acdc94',effect:'Halves hunger loss and doubles healthy regeneration.',source:0},
 {id:3,item:36,name:'Sunstone',icon:'☀',color:'#f3ca7f',effect:'Walk 20% faster. Press R to return safely to camp (30s recharge).',source:2}
];
export const newAdventure=()=>({weather:{kind:'clear',previous:'clear',remaining:100,blend:1,cycle:0},sites:[],relics:[false,false,false],equipped:0,creatures:[],nextCreature:0,milestones:[false,false,false],cooldown:0,campTimer:0});
export function upgradeWorld(state){const s=structuredClone(state);if(s.version===1){s.version=2;s.inventory.push(...Array(44-32).fill(0));for(const c of s.chests)c.items.push(...Array(44-32).fill(0));s.inventory[32]=1;s.adventure=newAdventure();}if(s.version===2){s.version=3;s.inventory.push(...Array(ITEM_COUNT-44).fill(0));for(const c of s.chests)c.items.push(...Array(ITEM_COUNT-44).fill(0));s.homestead=newHomestead();}return s;}
export function nearestRuin(world){const s=world.state,p=s.player.position;return sitesNear(p[0],p[2],s.seed,2).filter(site=>!s.adventure.sites.find(v=>v.id===site.id)?.opened).sort((a,b)=>Math.hypot(a.x-p[0],a.z-p[2])-Math.hypot(b.x-p[0],b.z-p[2]))[0]||null;}
export function surface(world,x,z){x=Math.floor(x);z=Math.floor(z);for(let y=95;y>=0;y--)if(world.solid(x,y,z)&&![7,43].includes(world.get(x,y,z)))return y+1;return 1;}
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
const wrap=a=>((a+Math.PI*3)%(Math.PI*2))-Math.PI;
function remember(world,site){let row=world.state.adventure.sites.find(s=>s.id===site.id);if(!row&&world.state.adventure.sites.length<256){row={id:site.id,seals:0,opened:false};world.state.adventure.sites.push(row);world.events.push({type:'discovery',kind:site.kind,message:`Discovered ${SITE_KINDS[site.kind].name}. Read its inscription in your journal [J].`});}return row;}
export function updateAdventure(world,dt){const s=world.state,a=s.adventure,p=s.player.position,w=a.weather;a.cooldown=Math.max(0,a.cooldown-dt);w.remaining=Math.max(0,w.remaining-dt);w.blend=Math.min(1,w.blend+dt/8);
 if(w.remaining===0){w.previous=w.kind;w.cycle=Math.min(1e7,w.cycle+1);const sequence=['mist','clear','rain','clear'];w.kind=sequence[(w.cycle-1)%4];w.remaining=100+hash(w.cycle,0,s.seed+401)*160;w.blend=0;world.events.push({type:'weather',kind:w.kind,message:{clear:'The clouds part. Sunlight returns to the valley.',mist:'A soft mist rolls between the trees.',rain:'Rain begins to patter through the leaves.'}[w.kind]});}
 for(const site of sitesNear(p[0],p[2],s.seed,0))if(Math.hypot(site.x-p[0],site.z-p[2])<16)remember(world,site);
 // Nearby wild animals are saved exactly. Distant untamed animals leave the simulation;
 // the one befriended companion is never discarded or regenerated.
 a.creatures=a.creatures.filter(c=>c.tamed||distance(c.position,p)<90);
 if(a.creatures.length<10&&a.nextCreature<1e9){const n=a.nextCreature,angle=hash(n,1,s.seed+811)*Math.PI*2,r=8+hash(n,2,s.seed+811)*32,x=Math.floor(p[0]+Math.cos(angle)*r)+.5,z=Math.floor(p[2]+Math.sin(angle)*r)+.5;
  if(Math.abs(x)<WORLD_LIMIT-1&&Math.abs(z)<WORLD_LIMIT-1){const y=surface(world,x,z);if(y>SEA&&y<60&&[1,4,13].includes(world.get(Math.floor(x),y-1,Math.floor(z)))&&!world.solid(Math.floor(x),y,Math.floor(z))){a.creatures.push({id:n,kind:n%3===0?0:1,position:[x,y,z],heading:wrap(angle),phase:0,timer:2+hash(n,3,s.seed)*7,tamed:false,following:false});}}
  // A bounded spawn clock advances even when a candidate lies in water.
  a.nextCreature=Math.min(1e9,a.nextCreature+1);
 }
 for(const c of a.creatures){c.phase=(c.phase+dt)%1e6;c.timer=Math.max(0,c.timer-dt);const d=distance(c.position,p),afraid=!c.tamed&&d<4&&s.player.velocity.some(v=>Math.abs(v)>5),follow=c.following&&d>3;
  if(c.timer===0){c.timer=3+hash(c.id,Math.floor(c.phase),s.seed)*6;c.heading=wrap(c.heading+(hash(c.id,Math.floor(c.phase)+1,s.seed)-.5)*2.5);}
  if(follow||afraid)c.heading=Math.atan2(p[0]-c.position[0],p[2]-c.position[2])+(afraid?Math.PI:0);c.heading=wrap(c.heading);
  const moving=follow||afraid||!c.tamed&&c.timer<4,speed=follow?3.6:afraid?4:c.kind===0?1.15:.7;
  if(moving){const nx=clamp(c.position[0]+Math.sin(c.heading)*speed*dt,-WORLD_LIMIT+.5,WORLD_LIMIT-.5),nz=clamp(c.position[2]+Math.cos(c.heading)*speed*dt,-WORLD_LIMIT+.5,WORLD_LIMIT-.5),y=c.position[1];let floor=surfaceNear(world,nx,nz,y);
   if(floor!==null&&world.get(Math.floor(nx),Math.floor(floor),Math.floor(nz))!==5&&!world.solid(Math.floor(nx),Math.floor(floor+1),Math.floor(nz))){c.position=[nx,floor,nz];}else{c.heading=wrap(c.heading+dt*3);}}
  const below=surfaceNear(world,...[c.position[0],c.position[2],c.position[1]]);if(below!==null)c.position[1]=below;else c.position[1]=Math.max(1,c.position[1]-dt*8);
  if(c.following&&d>55){const safe=surface(world,p[0]+2,p[2]+2);if(safe<96&&Math.abs(p[0]+2)<WORLD_LIMIT&&Math.abs(p[2]+2)<WORLD_LIMIT)c.position=[p[0]+2,safe,p[2]+2];}
 }
 if(s.mode==='survival'&&s.player.health<100){a.campTimer=Math.min(1,a.campTimer+dt);if(a.campTimer>=1){a.campTimer=0;if(world.nearby(42))s.player.health=Math.min(100,s.player.health+2);}}
}
function surfaceNear(w,x,z,y){const bx=Math.floor(x),bz=Math.floor(z);for(let h=Math.min(94,Math.floor(y));h>=Math.max(0,Math.floor(y)-3);h--)if(w.solid(bx,h,bz)&&!w.solid(bx,h+1,bz))return h+1;return null;}
export function focusAdventure(world,origin,direction){const s=world.state,candidates=[];
 const add=(position,data,radius=.8)=>{const v=position.map((n,i)=>n-origin[i]),t=v.reduce((n,x,i)=>n+x*direction[i],0);if(t<0||t>6)return;const miss=Math.hypot(...v.map((n,i)=>n-direction[i]*t));if(miss<radius)candidates.push({...data,position,distance:t});};
 for(const site of sitesNear(origin[0],origin[2],s.seed,0)){if(Math.hypot(site.x-origin[0],site.z-origin[2])>13)continue;const record=s.adventure.sites.find(r=>r.id===site.id);if(record?.opened)continue;
  glyphs(site,s.generator,s.seed).forEach(g=>add(g.position,{type:'glyph',site,index:g.index,label:['Sun sigil','Tide sigil','Leaf sigil'][g.index]+' · F to awaken'},.75));
  add(treasurePosition(site,s.generator,s.seed),{type:'treasure',site,label:record?.seals===3?'Ancient treasure · F to open':'Sealed treasure · J to read inscription'},.9);
 }
 for(const creature of s.adventure.creatures)add([creature.position[0],creature.position[1]+.7,creature.position[2]],{type:'creature',creature,label:creature.tamed?`${creature.kind?'Deer':'Fox'} companion · F to ${creature.following?'stay':'follow'}`:`${creature.kind?'Meadow deer':'Red fox'} · F to befriend (3 berries)`},.75);
 const hit=world.ray(origin,direction,6);return candidates.sort((a,b)=>a.distance-b.distance).find(c=>!hit||c.distance<hit.distance+.7)||null;
}
export function interactAdventure(world,focus){const s=world.state,a=s.adventure;if(!focus)return{error:'Look at an ancient sigil, treasure or animal.'};
 if(focus.type==='creature'){const c=focus.creature;if(!a.creatures.includes(c)||distance(s.player.position,c.position)>7)return{error:'Move closer to the animal.'};if(c.tamed){c.following=!c.following;return{message:c.following?'Your companion will follow you.':'Your companion will wait here.'};}
  if(a.creatures.some(c=>c.tamed))return{error:'You already have a companion. Your journal can release it back into the wild.'};if(s.inventory[28]<3)return{error:'Gather three berries from leaves to earn its trust.'};s.inventory[28]-=3;c.tamed=true;c.following=true;world.dirty=true;return{event:'wildwood_companion',params:{animal:c.kind?'deer':'fox'},message:'A new friend! It will follow you, and wait when you ask.'};}
 const site=focus.site;if(!site||Math.hypot(s.player.position[0]-site.x,s.player.position[2]-site.z)>13)return{error:'Move closer to the ruin.'};let record=remember(world,site);if(!record)return{error:'This world remembers 256 ruins. All earlier discoveries are safe; continue exploring in another slot.'};if(record.opened)return{error:'This treasure has already been claimed.'};
 if(focus.type==='glyph'){const order=SITE_KINDS[site.kind].order;if(record.seals===3)return{message:'All three sigils are awake. The treasure is ready.'};if(order[record.seals]===focus.index){record.seals++;world.dirty=true;return{message:record.seals===3?'The seal dissolves. Open the treasure at the centre!':`Sigil awakened · ${record.seals} / 3`};}record.seals=0;world.dirty=true;return{message:'The sigils fall quiet. Read the order in your journal [J] and try again.'};}
 if(focus.type==='treasure'){if(record.seals!==3)return{error:'Awaken the three sigils in the order written in your journal [J].'};const relic=RELICS.find(r=>r.source===site.kind),fresh=!a.relics[relic.id-1],loot=[[37,3+Math.floor(hash(site.gx,site.gz,s.seed+51)*5)],[30,2],[38,2],[28,6],[11,2]];if(fresh)loot.push([relic.item,1]);if(loot.some(([id,n])=>s.inventory[id]+n>99999))return{error:'Make room in your bag before opening this treasure.'};for(const [id,n]of loot)s.inventory[id]+=n;record.opened=true;if(fresh){a.relics[relic.id-1]=true;a.equipped=relic.id;}world.dirty=true;return{event:'wildwood_treasure',params:{ruin:['sanctuary','observatory','archive'][site.kind]},loot,relic:fresh?relic:null,message:fresh?`${relic.name} discovered and attuned! ${relic.effect}`:'Treasure found: coins, feathers, crystals, berries and lanterns.'};}
 return{error:'This discovery is not ready.'};
}

export const MILESTONES=[
 {name:'A place to call home',description:'Build 20 blocks and craft 5 items.',reward:[[30,4],[38,1]],ready:s=>s.records.built>=20&&s.records.crafted>=5},
 {name:'Following the old roads',description:'Open three ancient treasures.',reward:[[38,3],[37,8]],ready:s=>s.adventure.sites.filter(v=>v.opened).length>=3},
 {name:'Keeper of the valley',description:'Discover all three different artefacts.',reward:[[40,64],[41,32]],ready:s=>s.adventure.relics.every(Boolean)}
];
export function claimMilestone(world,index){const m=MILESTONES[index],s=world.state;if(!m||s.adventure.milestones[index]||!m.ready(s))return false;if(m.reward.some(([id,n])=>s.inventory[id]+n>99999))return false;for(const [id,n]of m.reward)s.inventory[id]+=n;s.adventure.milestones[index]=true;world.dirty=true;return true;}
export function useRelic(world){const s=world.state,a=s.adventure;if(!world.relic(3))return 'Attune the Sunstone in your journal to return to camp.';if(a.cooldown>0)return `The Sunstone needs ${Math.ceil(a.cooldown)} more seconds to recharge.`;if(world.collides(s.player.spawn))return 'Your camp is blocked. Clear a safe space or set a new camp.';s.player.position=[...s.player.spawn];s.player.velocity=[0,0,0];s.player.fallStart=s.player.spawn[1];s.player.breath=12;a.cooldown=30;world.dirty=true;return null;}
