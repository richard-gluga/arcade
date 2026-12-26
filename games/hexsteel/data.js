import {FRONTIER_ROWS,RIFT_ROWS,OP_PROPERTIES,operationRows,operationDeposits} from './progress.js';
export const FACTIONS = [
  {name:'Verdant Covenant',short:'Covenant',commander:'Archmage Elowen',color:'#a6edb0',dark:'#285846',accent:'#f4d28b',power:'Verdant resurgence',description:'Restore 20 HP to every unit. Ground forces gain +1 movement and all attacks gain 20% power for this turn.'},
  {name:'Chrome Dominion',short:'Dominion',commander:'Marshal VEX-9',color:'#f89b83',dark:'#72463f',accent:'#b9ecff',power:'System overclock',description:'Resupply every unit. All forces gain +2 movement and attacks gain 30% power for this turn.'},
];
// Original faction names share a readable tactical role. Damage is explicit by target armor.
const unit=(names,role,price,move,mobility,armor,range,damage,extra={})=>({names,role,price,move,mobility,armor,range,damage,ammo:8,fuel:70,vision:3,...extra});
export const UNITS = {
  adept:unit(['Runekeeper','Wire trooper'],'Infantry',1000,3,'foot','soft',[1,1],{soft:55,light:20,heavy:8,rotor:8},{capture:true,ammo:99,fuel:99}),
  mage:unit(['Hexbreaker','Rail lancer'],'Anti-armor infantry',3000,2,'foot','soft',[1,1],{soft:65,light:70,heavy:55,rotor:10},{capture:true,ammo:3,fuel:70}),
  scout:unit(['Moon stag','Pulse runner'],'Recon',4000,8,'wheel','light',[1,1],{soft:75,light:35,heavy:8,rotor:10},{vision:5,ammo:99,fuel:80}),
  guardian:unit(['Rune golem','Chrome walker'],'Battle tank',7000,6,'track','heavy',[1,1],{soft:75,light:85,heavy:55,rotor:10},{ammo:9}),
  titan:unit(['Elder colossus','Siegebreaker'],'Heavy tank',16000,4,'track','heavy',[1,1],{soft:95,light:100,heavy:85,rotor:15},{ammo:8,fuel:50}),
  mortar:unit(['Starcaller','Arc mortar'],'Artillery',6000,5,'track','light',[2,3],{soft:90,light:80,heavy:65,ship:50,sub:40},{indirect:true,ammo:6}),
  siege:unit(['Celestial prism','Helix battery'],'Rocket artillery',15000,5,'wheel','light',[3,5],{soft:95,light:95,heavy:85,ship:75,sub:60},{indirect:true,ammo:5,fuel:60}),
  sentinel:unit(['Storm warden','Flak strider'],'Anti-air',8000,6,'track','heavy',[1,1],{soft:95,light:55,heavy:20,rotor:110,air:85},{ammo:9}),
  aegis:unit(['Sky oracle','Skylock array'],'Air-defense missiles',12000,4,'wheel','light',[3,5],{rotor:120,air:110},{indirect:true,ammo:6,vision:5}),
  supply:unit(['Root caravan','Relay crawler'],'Logistics / harvester',5000,6,'track','light',[0,0],{},{capacity:1,carries:['soft'],supply:true,harvester:true,builder:true,ammo:0}),
  gunship:unit(['Ember drake','Wasp gunship'],'Attack flyer',9000,6,'air','rotor',[1,1],{soft:75,light:75,heavy:55,rotor:65,ship:25},{fuel:90,ammo:6,upkeep:2}),
  lifter:unit(['Cloud manta','Lift drone'],'Air transport',5000,6,'air','rotor',[0,0],{},{capacity:1,carries:['soft'],ammo:0,fuel:90,upkeep:2}),
  fighter:unit(['Thunder phoenix','Spectre interceptor'],'Air superiority',20000,9,'air','air',[1,1],{rotor:120,air:65},{ammo:9,fuel:99,upkeep:5}),
  bomber:unit(['Eclipse wyrm','Null bomber'],'Ground-attack bomber',22000,7,'air','air',[1,1],{soft:110,light:105,heavy:95,ship:85,sub:60},{ammo:9,fuel:99,upkeep:5}),
  frigate:unit(['Tide sentinel','Aegis cruiser'],'Anti-air / anti-sub ship',18000,6,'sea','ship',[1,1],{rotor:110,air:90,sub:100,ship:35},{capacity:2,carries:['rotor'],ammo:9,fuel:99,upkeep:1,detect:true}),
  dreadnought:unit(['Astral ark','Rail dreadnought'],'Naval artillery',28000,5,'sea','ship',[2,6],{soft:95,light:95,heavy:80,ship:60,sub:55},{indirect:true,ammo:9,fuel:99,upkeep:1}),
  submarine:unit(['Abyss serpent','Ghost submarine'],'Stealth sea hunter',20000,5,'sea','sub',[1,1],{ship:95,sub:60},{dive:true,ammo:6,fuel:70,upkeep:1}),
  barge:unit(['Reef turtle','Landing skiff'],'Landing transport',12000,6,'landing','ship',[0,0],{},{capacity:2,carries:['soft','light','heavy'],ammo:0,fuel:99,upkeep:1}),
};
export const TERRAIN = {
 ice:{name:'Frozen crossing',defense:0,color:'#86d9e7'},fire:{name:'Burning grove',defense:0,color:'#b06939'},rubble:{name:'Shattered ground',defense:1,color:'#7c7770'},barricade:{name:'Fortified cover',defense:3,color:'#567888'},
  refinery:{name:'Crystal refinery',defense:3,color:'#658d97'},
  plain:{name:'Meadow',defense:1,color:'#4a6853'},forest:{name:'Ancient grove',defense:2,color:'#2e5144'},mountain:{name:'Crystal ridge',defense:4,color:'#637273'},road:{name:'Causeway',defense:0,color:'#79776c'},water:{name:'Riftwater',defense:0,color:'#254b61'},shoal:{name:'Shallows',defense:0,color:'#65908b'},bridge:{name:'Bridge',defense:0,color:'#928777'},city:{name:'Aether well',defense:3,color:'#7c8171'},factory:{name:'Foundry',defense:3,color:'#77827b'},airport:{name:'Sky gate',defense:3,color:'#7f8381'},port:{name:'Harbor',defense:3,color:'#718b8b'},hq:{name:'Command spire',defense:4,color:'#7e8876'},
};
export const WIDTH=18, HEIGHT=12;
// Two shores, two river crossings, a navigable estuary and beachheads.
const rows=RIFT_ROWS;
const chars={'.':'plain',f:'forest',m:'mountain',r:'road',w:'water',s:'shoal',b:'bridge'};
export const PROPERTIES=[
 [1,4,'hq',0],[3,4,'factory',0],[2,2,'city',0],[3,7,'airport',0],[5,10,'port',0],[6,4,'city',-1],[5,8,'factory',-1],[6,7,'city',-1],
 [16,4,'hq',1],[14,4,'factory',1],[15,2,'city',1],[14,7,'airport',1],[12,10,'port',1],[11,4,'city',-1],[12,8,'factory',-1],[11,7,'city',-1],
 [8,2,'city',-1],[9,2,'city',-1],
];
export const MAP=rows.map(r=>[...r].map(c=>chars[c]));
for(const [x,y,t] of PROPERTIES)MAP[y][x]=t;
export const nameOf=u=>u.kind==='boss-core'?(u.team?'Citadel reactor':'Tempest heart'):u.kind==='boss-gun'?(u.team?'Siege battery':'Stormwing'):u.kind==='boss-shield'?(u.team?'Aegis generator':'Sky ward'):u.kind==='turret'?'Sentry turret':u.kind==='shield'?'Shield pylon':u.kind==='prisoner'?'Imprisoned crew':u.kind==='civilian'?'Crystal caravan':UNITS[u.type].names[u.team];
export const callsign=u=>`${['Ash','Moss','Ember','Gale','Rune','Flint','Nova','Iron'][((u.tag||1)-1)%8]} ${String(u.tag||1).padStart(2,'0')}`;
export const key=(x,y)=>`${x},${y}`;
export const distance=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
export const inside=(x,y,s)=>{const m=mapFor(s);return Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<m.width&&y<m.height;};
export const production=terrain=>Object.keys(UNITS).filter(k=>terrain==='factory'?['foot','wheel','track'].includes(UNITS[k].mobility):terrain==='airport'?UNITS[k].mobility==='air':terrain==='port'?['sea','landing'].includes(UNITS[k].mobility):false);

// The original crossing stays available to saved battles; new operations use the wider frontier.
const frontierRows=FRONTIER_ROWS;
const frontierProperties=[[2,6,"hq",0],[4,6,"factory",0],[3,3,"city",0],[4,12,"airport",0],[6,18,"port",0],[8,6,"city",-1],[8,12,"city",-1],[7,13,"factory",-1],[11,4,"city",-1],[11,14,"factory",-1],[12,9,"city",-1],[10,17,"port",-1],[27,6,"hq",1],[25,6,"factory",1],[26,3,"city",1],[25,12,"airport",1],[23,18,"port",1],[21,6,"city",-1],[21,12,"city",-1],[22,13,"factory",-1],[18,4,"city",-1],[18,14,"factory",-1],[17,9,"city",-1],[19,17,"port",-1],[13,2,"city",-1],[16,2,"city",-1]];
const frontierTiles=frontierRows.map(r=>[...r].map(c=>chars[c]));
for(const [x,y,t]of frontierProperties)frontierTiles[y][x]=t;
export const MAPS={
 rift:{id:'rift',name:'The Sundering Crossing',width:18,height:12,tiles:MAP,properties:PROPERTIES,spawns:[['adept',4,4],['adept',5,7],['mage',3,5],['scout',5,3],['guardian',5,5],['mortar',3,6],['supply',2,7],['gunship',4,8],['frigate',6,11],['barge',4,11]]},
 frontier:{id:'frontier',name:'The Sundering Front',width:30,height:20,tiles:frontierTiles,properties:frontierProperties,spawns:[['adept',6,6],['adept',7,12],['mage',5,7],['scout',7,5],['guardian',7,7],['mortar',5,8],['supply',4,11],['gunship',6,13],['frigate',8,19],['barge',6,19]]},
};
const operationCache=new Map();
export function mapFor(s){
 if(s?.map!=='expedition')return MAPS[typeof s==='string'?s:s?.map||'rift'];
 const seed=s.ops?.seed||1;if(!operationCache.has(seed)){
  const tiles=operationRows(seed).map(r=>[...r].map(c=>chars[c]));for(const [x,y,t]of OP_PROPERTIES)tiles[y][x]=t;
  operationCache.set(seed,{id:'expedition',name:['The Glass Marches','Ashen Reach','Mistwater Vale'][seed%3],width:24,height:16,tiles,properties:OP_PROPERTIES,spawns:[['adept',5,7],['adept',6,7],['mage',4,8],['scout',6,6],['guardian',5,9],['supply',4,10],['sentinel',6,10],['gunship',6,12]]});
  if(operationCache.size>8)operationCache.delete(operationCache.keys().next().value);
 }return operationCache.get(seed);
}
export const industryDeposits=s=>s.map==='expedition'?operationDeposits(s.ops.seed):null;
export const fixedPropertyCount=s=>mapFor(s).properties.length+(s.industry&&s.map==='frontier'?2:0);
export const headquarters=(s,team)=>mapFor(s).properties.find(p=>p[2]==='hq'&&p[3]===team);
