import {hash} from './terrain.js';
import {canonicalItem,isDoor,blockBoxes} from './building-parts.js';
import {chartDiscovery} from './frontier.js';
const key=at=>at.join(','),distance=(a,b)=>Math.hypot(...a.map((n,i)=>n-b[i]));
const roof=id=>blockBoxes(id).some(b=>b[0]===0&&b[2]===0&&b[3]===1&&b[5]===1);
const full=id=>blockBoxes(id).some(b=>b.join()==='0,0,0,1,1,1');
const wall=(world,x,y,z)=>{const lower=world.get(x,y,z);return [49,51,53,55].includes(lower)&&world.get(x,y+1,z)===lower+1||full(lower)&&full(world.get(x,y+1,z));};
const ROLES={74:'carpenter',75:'weaver',76:'merchant',77:'explorer'};
export const ROLE_NAMES={settler:'Neighbour',carpenter:'Carpenter',weaver:'Weaver',merchant:'Merchant',explorer:'Explorer'};
export const residentName=(world,r)=>['Rowan','Mira','Alder','Wren','Juniper','Orin','Hazel','Finch','Clover','Fern','Ash','Lark'][(r.id+world.state.seed)%12];
export function inspectHome(world,at){
 const result={at:[...at],valid:false,reason:'Place a bed in a furnished room.',cells:[],furniture:new Set(),role:'settler'};
 if(world.get(...at)!==58)return result;
 const queue=[[at[0],at[2]]],seen=new Set();let doors=0;
 while(queue.length){const [x,z]=queue.shift(),k=`${x},${z}`;if(seen.has(k))continue;seen.add(k);
  if(seen.size>81||Math.abs(x-at[0])>9||Math.abs(z-at[2])>9){result.reason='Close the room with walls and a two-block door (up to 81 floor spaces).';return result;}
  if(!roof(world.get(x,at[1]-1,z))){result.reason='Finish the floor beneath the room.';return result;}
  let ceiling=0;for(let y=at[1]+2;y<=Math.min(95,at[1]+5);y++)if(roof(world.get(x,y,z))){ceiling=y;break;}
  if(!ceiling){result.reason='Cover the whole room with a roof, two to five blocks above the floor.';return result;}
  result.cells.push([x,at[1],z]);for(let y=at[1];y<=ceiling;y++)result.furniture.add(canonicalItem(world.get(x,y,z)));
  for(const [dx,dz]of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,nz=z+dz;if(wall(world,nx,at[1],nz)){if(isDoor(world.get(nx,at[1],nz)))doors++;continue;}queue.push([nx,nz]);}
 }
 if(!doors){result.reason='Add a working two-block door to the room.';return result;}
 if(result.cells.length<3){result.reason='Give the resident at least three interior floor spaces.';return result;}
 if(!result.furniture.has(11)&&!result.furniture.has(42)){result.reason='Place a lantern or campfire inside.';return result;}
 if(!result.furniture.has(63)&&!result.furniture.has(59)){result.reason='Add a chair or dining table to furnish the room.';return result;}
 for(const [id,role]of Object.entries(ROLES))if(result.furniture.has(Number(id)))result.role=role;
 result.valid=true;result.reason='A welcoming home.';return result;
}
export function villageHomes(world){if(!world.colonyCache)world.colonyCache=world.state.homestead.homes.map(home=>inspectHome(world,home.at));return world.colonyCache;}
export function foundVillage(world,at){const h=world.state.homestead;if(world.get(...at)!==72)return 'Place a village noticeboard first.';if(h.center&&distance(at,h.center)>1&&h.homes.length)return 'Your village already has homes. Keep its noticeboard near the original centre.';h.center=[...at];world.dirty=true;return null;}
export function registerHome(world,at){const h=world.state.homestead;if(!h.center)return 'Use a village noticeboard to found a village first.';if(distance(at,h.center)>40)return 'Build this home within 40 blocks of your village noticeboard.';const info=inspectHome(world,at);if(!info.valid)return info.reason;
 const old=h.homes.find(home=>key(home.at)===key(at));if(old){old.role=info.role;return null;}if(h.homes.length>=12)return 'This village already has twelve registered homes.';
 if(villageHomes(world).some(home=>home.valid&&home.cells.some(cell=>info.cells.some(other=>key(cell)===key(other)))))return 'This room already has a registered bed. Give each resident a separate room.';
 h.homes.push({at:[...at],role:info.role});world.colonyCache=null;world.dirty=true;return null;
}
export function unregisterHome(world,at){const h=world.state.homestead;if(h.residents.some(r=>key(r.home)===key(at)))return 'A resident lives here. Repair or refurnish their home to change its role.';h.homes=h.homes.filter(home=>key(home.at)!==key(at));world.colonyCache=null;world.dirty=true;return null;}
function freeSpots(world,home){return home.spots??=home.cells.map(c=>[c[0]+.5,c[1],c[2]+.5]).filter(p=>!world.collides(p));}
export function updateVillage(world,dt){const s=world.state,h=s.homestead;
 for(const garden of h.gardens){let water=false;for(const [dx,dz]of [[-1,0],[1,0],[0,-1],[0,1]])if(world.get(garden.at[0]+dx,garden.at[1],garden.at[2]+dz)===5)water=true;garden.growth=Math.min(180,garden.growth+dt*(s.adventure.weather.kind==='rain'?1.6:water?1.4:1));}
 if(!h.center)return;
 h.scan=Math.max(0,h.scan-dt);if(h.scan===0){world.colonyCache=null;h.scan=2;const homes=villageHomes(world);for(const home of h.homes){const checked=homes.find(v=>key(v.at)===key(home.at));if(checked?.valid)home.role=checked.role;}}
 const homes=villageHomes(world),vacant=homes.find(home=>home.valid&&!h.residents.some(r=>key(r.home)===key(home.at))&&(home.role!=='explorer'||h.rescued)&&freeSpots(world,home).length);
 if(vacant&&h.nextResident<1000000&&h.residents.length<12){h.arrival=Math.min(30,h.arrival+dt);if(h.arrival>=30){h.arrival=0;const position=freeSpots(world,vacant)[0],r={id:h.nextResident++,home:[...vacant.at],role:vacant.role,position,heading:0,phase:0,timer:2,task:0,target:[...position]};h.residents.push(r);world.events.push({type:'village',event:'wildwood_village',params:{action:'arrival',role:r.role},message:`${residentName(world,r)}, your ${ROLE_NAMES[r.role].toLowerCase()}, has moved in!`});}}
 else h.arrival=0;
 for(const r of h.residents){const home=homes.find(home=>key(home.at)===key(r.home));r.phase=(r.phase+dt)%1000000;r.timer=Math.max(0,r.timer-dt);
  if(home?.valid){r.role=home.role==='explorer'&&!h.rescued?'settler':home.role;if(r.timer===0){const spots=freeSpots(world,home);if(spots.length)r.target=[...spots[Math.floor(hash(r.id,Math.floor(r.phase),s.seed)*spots.length)]];r.task=(r.task+1)%3;r.timer=4+hash(r.id,Math.floor(r.phase)+1,s.seed)*8;}}
  const dx=r.target[0]-r.position[0],dz=r.target[2]-r.position[2],d=Math.hypot(dx,dz);if(d>.12){r.heading=Math.atan2(dx,dz);const p=[r.position[0]+dx/d*Math.min(d,dt*1.2),r.position[1],r.position[2]+dz/d*Math.min(d,dt*1.2)];if(!world.collides(p))r.position=p;else r.timer=Math.min(r.timer,.3);}
  // Falling support is simulated and saved; residents are never regenerated by a chunk load.
  if(!world.collides([r.position[0],r.position[1]-.08,r.position[2]]))r.position[1]=Math.max(1,r.position[1]-dt*5);
 }
}
export function harvestGarden(world,at){const s=world.state,h=s.homestead,g=h.gardens.find(g=>key(g.at)===key(at));if(!g)return 'Look at a planted kitchen garden.';if(g.growth<180)return `Growing: ${Math.floor(g.growth/1.8)}%. Rain or nearby water helps.`;if(s.inventory[28]>99996||s.inventory[84]>99997||s.inventory[83]>=99999)return 'Make room for berries, herbs and a seed pouch.';s.inventory[28]+=3;s.inventory[84]+=2;s.inventory[83]++;g.growth=0;g.cycles=Math.min(10000000,g.cycles+1);h.harvests=Math.min(10000000,h.harvests+1);world.dirty=true;return null;}
export const TRADES={
 settler:[{name:'A warm meal',cost:[[28,4]],give:[[85,1]]}],
 carpenter:[{name:'Timber for coins',cost:[[6,8]],give:[[37,3]]},{name:'Carved furniture kit',cost:[[37,5]],give:[[59,2],[63,1],[64,1]]}],
 weaver:[{name:'Valley banner blueprint',cost:[[37,8],[38,2]],blueprint:2},{name:'Garden colours',cost:[[37,4]],give:[[66,12],[68,12]]}],
 merchant:[{name:'Garden produce for coins',cost:[[84,4]],give:[[37,5]]},{name:'Seed pouches',cost:[[37,2]],give:[[83,4]]},{name:'Glazed roof blueprint',cost:[[37,18]],blueprint:4}],
 explorer:[{name:'Chart a new discovery',cost:[[37,3]],map:true},{name:'Expedition supplies',cost:[[37,4]],give:[[11,3],[39,2]]}]
};
export function trade(world,resident,index){const s=world.state,h=s.homestead,r=h.residents.find(r=>r.id===resident),offer=TRADES[r?.role]?.[index];if(!r||!offer||distance(s.player.position,r.position)>8)return 'Move closer to your neighbour to trade.';if(!inspectHome(world,r.home).valid)return 'Repair and furnish this resident’s home before trading.';if(offer.blueprint!==undefined&&h.blueprints[offer.blueprint])return 'You already know this blueprint.';if(offer.cost.some(([id,n])=>s.inventory[id]<n))return 'Gather the requested supplies first.';if(offer.give?.some(([id,n])=>s.inventory[id]+n>99999))return 'Make room in your bag first.';if(offer.map){const error=chartDiscovery(world);if(error)return error;}for(const [id,n]of offer.cost)s.inventory[id]-=n;for(const [id,n]of offer.give||[])s.inventory[id]+=n;if(offer.blueprint!==undefined)h.blueprints[offer.blueprint]=true;h.trades=Math.min(10000000,h.trades+1);world.dirty=true;return null;}
export const PROJECTS=[
 {id:'cabin',chain:'A home of your own',name:'A woodland cabin',description:'Register one enclosed, lit and furnished home at your village.',previous:-1,blueprint:0,reward:[[86,1],[37,5]]},
 {id:'comfort',chain:'A home of your own',name:'The finishing touches',description:'Furnish a valid home with a chair, dining table and bookshelf.',previous:0,reward:[[66,24],[67,24]]},
 {id:'craftsmanship',chain:'A home of your own',name:'A carpenter’s signature',description:'Use 20 shaped building blocks and welcome a carpenter.',previous:1,blueprint:4,reward:[[94,24],[37,8]]},
 {id:'hall',chain:'A home of your own',name:'A hall for everyone',description:'Maintain three furnished homes and use six different new decorative materials.',previous:2,reward:[[81,1],[82,4]]},
 {id:'neighbour',chain:'A living village',name:'A new neighbour',description:'Welcome the first resident to a registered home.',previous:-1,blueprint:2,reward:[[83,4],[37,5]]},
 {id:'workshop',chain:'A living village',name:'Open for business',description:'Welcome a craftsperson or merchant and complete two trades.',previous:4,reward:[[76,1],[75,1]]},
 {id:'kitchen',chain:'A living village',name:'From garden to table',description:'Harvest three kitchen gardens and cook a bowl of garden soup.',previous:5,reward:[[73,4],[37,8]]},
 {id:'village',chain:'A living village',name:'A flourishing village',description:'Welcome four residents with three different professions and complete five trades.',previous:6,blueprint:5,reward:[[95,32],[37,12]]},
 {id:'paths',chain:'Beyond the old roads',name:'Follow your curiosity',description:'Discover two different kinds of frontier landmark.',previous:-1,reward:[[11,6],[38,3]]},
 {id:'rescue',chain:'Beyond the old roads',name:'Bring the explorer home',description:'Restore an abandoned mine, rescue its explorer and welcome an explorer resident.',previous:8,blueprint:3,reward:[[33,1],[37,10]]},
 {id:'stars',chain:'Beyond the old roads',name:'Restore the starwatch',description:'Repair and restore a broken observatory.',previous:9,blueprint:1,reward:[[81,1],[94,24]]},
 {id:'wonders',chain:'Beyond the old roads',name:'Keeper of new wonders',description:'Restore a mine, hidden garden, crystal cave and observatory.',previous:10,blueprint:5,reward:[[95,32],[37,20]]}
];
export function projectProgress(world,index){const h=world.state.homestead,homes=villageHomes(world).filter(home=>home.valid),kinds=new Set(h.landmarks.filter(r=>r.seen).map(r=>r.kind)),restored=new Set(h.landmarks.filter(r=>r.opened).map(r=>r.kind)),roles=new Set(h.residents.map(r=>r.role)),parts=[...world.edits.values()].map(canonicalItem),shaped=parts.filter(id=>[44,45,49,57,58,59,63,64,65,89,90].includes(id)).length,decor=new Set(parts.filter(id=>id>=44&&id<96));
 const conditions=[homes.length>=1,homes.some(home=>[59,63,64].every(id=>home.furniture.has(id))),shaped>=20&&roles.has('carpenter'),homes.length>=3&&decor.size>=6,h.residents.length>=1,h.residents.some(r=>r.role!=='settler')&&h.trades>=2,h.harvests>=3&&h.soups>=1,h.residents.length>=4&&roles.size>=3&&h.trades>=5,kinds.size>=2,h.rescued&&roles.has('explorer'),restored.has(3),restored.size===4];
 const details=[`${homes.length}/1 welcoming homes`,'Chair, table and bookshelf in one home',`${shaped}/20 shaped blocks · ${roles.has('carpenter')?'carpenter welcomed':'carpenter needed'}`,`${homes.length}/3 homes · ${decor.size}/6 decorative materials`,`${h.residents.length}/1 residents`,`${h.trades}/2 trades · ${h.residents.some(r=>r.role!=='settler')?'profession ready':'workstation needed'}`,`${h.harvests}/3 harvests · ${h.soups?'soup cooked':'cook garden soup'}`,`${h.residents.length}/4 residents · ${roles.size}/3 professions · ${h.trades}/5 trades`,`${kinds.size}/2 discovery types`,`${h.rescued?'explorer rescued':'rescue the explorer'} · ${roles.has('explorer')?'home ready':'explorer desk needed'}`,restored.has(3)?'The starwatch is restored':'Repair the floor and align the lens',`${restored.size}/4 landmark types restored`];
 const p=PROJECTS[index];return {ready:!!conditions[index],detail:details[index],available:!!p&&(p.previous<0||h.projects[p.previous]),claimed:!!h.projects[index]};
}
export function claimProject(world,index){const p=PROJECTS[index],h=world.state.homestead;if(!p)return 'Choose a project.';const status=projectProgress(world,index);if(status.claimed)return 'This project reward is already claimed.';if(!status.available)return 'Complete the preceding project in this chain first.';if(!status.ready)return 'Finish the project requirements first.';if(p.reward.some(([id,n])=>world.state.inventory[id]+n>99999))return 'Make room for the project rewards.';for(const [id,n]of p.reward)world.state.inventory[id]+=n;if(p.blueprint!==undefined)h.blueprints[p.blueprint]=true;h.projects[index]=true;if(h.pinned===index)h.pinned=-1;world.dirty=true;return null;}
