// Versions 1–3: lossless seeded worlds. Published terrain and old snapshots stay readable.
export const MAX_EDITS = 48000;
export const WORLD_LIMIT = 30000;
export const WORLD_HEIGHT = 96;
export const ITEM_COUNT = 96;
export const MAX_HISTORY_CELLS = 512;
export const isBlock = id => Number.isInteger(id) && (id>=0&&id<=23 || id>=40&&id<=82 || id>=88&&id<ITEM_COUNT);
const object = v => !!v && typeof v === 'object' && !Array.isArray(v);
const keys = (v, names) => object(v) && Object.keys(v).sort().join() === names.split(' ').sort().join();
const integer = (v, min, max) => Number.isSafeInteger(v) && v >= min && v <= max;
const number = (v, min, max) => Number.isFinite(v) && v >= min && v <= max;
const vector = (v, min, max) => Array.isArray(v) && v.length === 3 && v.every(x=>number(x,min,max));
export const validInventory = (v,count=ITEM_COUNT) => Array.isArray(v) && v.length === count && v.every(n=>integer(n,0,99999)) && v[0] === 0;
const validRecords = v => keys(v,'built mined crafted') && Object.values(v).every(x=>integer(x,0,10000000));
export const emptyRecords = () => ({built:0,mined:0,crafted:0});
export const validProgress = v => keys(v,'version activeSlot records') && v.version===1 && integer(v.activeSlot,1,5) && validRecords(v.records);
export const recordsFromState = v => ({...v.records});
export const mergeAllTime = (a={},b={}) => Object.fromEntries(['built','mined','crafted'].map(k=>[k,Math.max(a[k]||0,b[k]||0)]));
export const mergeProgress = (a,b) => ({...a,records:mergeAllTime(a.records,b.records)});
// Each edit is exactly six bytes: signed x, unsigned y, signed z, block ID.
// Base64 is canonical, padding-free because six divides three. No lossy floats.
export function decodeEdits(encoded) {
  if(typeof encoded!=='string'||encoded.length>MAX_EDITS*8||encoded.length%8||!/^[A-Za-z0-9+/]*$/.test(encoded))throw Error('Invalid world edit encoding.');
  const raw=atob(encoded), edits=[], seen=new Set();
  for(let i=0;i<raw.length;i+=6){
    let x=raw.charCodeAt(i)*256+raw.charCodeAt(i+1),z=raw.charCodeAt(i+3)*256+raw.charCodeAt(i+4);
    if(x>32767)x-=65536;if(z>32767)z-=65536;
    const y=raw.charCodeAt(i+2),id=raw.charCodeAt(i+5),key=`${x},${y},${z}`;
    if(Math.abs(x)>WORLD_LIMIT||Math.abs(z)>WORLD_LIMIT||y<1||y>=WORLD_HEIGHT||!isBlock(id)||seen.has(key))throw Error('Invalid or duplicate world edit.');
    seen.add(key);edits.push([x,y,z,id]);
  }
  return edits;
}
export function encodeEdits(edits) {
  if(edits.length>MAX_EDITS)throw Error('This world has reached its saved block limit.');
  let raw='';for(const [x,y,z,id] of edits)raw+=String.fromCharCode((x>>8)&255,x&255,y,(z>>8)&255,z&255,id);
  return btoa(raw);
}
export function validWorld(v){
  const legacy=v?.version===1, expanded=v?.version===3, count=legacy?32:expanded?ITEM_COUNT:44;
  if(!keys(v,'version generator name seed mode time playTime player inventory hotbar selected edits chests records'+(legacy?'':' adventure')+(expanded?' homestead':''))||![1,2,3].includes(v.version)||!(legacy?v.generator===1:expanded?[1,2,3].includes(v.generator):[1,2].includes(v.generator))||typeof v.name!=='string'||v.name.trim().length<1||v.name.length>40||!integer(v.seed,0,4294967295)||!['creative','survival'].includes(v.mode)||!number(v.time,0,1e9)||!number(v.playTime,0,1e9)||!validInventory(v.inventory,count)||!validRecords(v.records)||!integer(v.selected,0,8)||!Array.isArray(v.hotbar)||v.hotbar.length!==9||!v.hotbar.every(n=>integer(n,1,count-1)))return false;
  const p=v.player;
  if(!keys(p,'position velocity yaw pitch health hunger grounded flying spawn fallStart breath')||!vector(p.position,-WORLD_LIMIT,WORLD_LIMIT)||p.position[1]<0||p.position[1]>WORLD_HEIGHT+30||!vector(p.velocity,-60,60)||!number(p.yaw,-Math.PI,Math.PI)||!number(p.pitch,-1.55,1.55)||!number(p.health,0,100)||!number(p.hunger,0,100)||!number(p.breath,0,12)||typeof p.grounded!=='boolean'||typeof p.flying!=='boolean'||v.mode==='survival'&&p.flying||!vector(p.spawn,-WORLD_LIMIT,WORLD_LIMIT)||p.spawn[1]<1||p.spawn[1]>WORLD_HEIGHT||!number(p.fallStart,0,WORLD_HEIGHT+30))return false;
  try{
    const edits=decodeEdits(v.edits);if(edits.some(e=>e[3]>=(legacy?24:count)))return false;const map=new Map(edits.map(e=>[e.slice(0,3).join(','),e[3]]));
    if(!Array.isArray(v.chests)||v.chests.length>128)return false;
    const seen=new Set();
    for(const chest of v.chests){if(!keys(chest,'at items')||!vector(chest.at,-WORLD_LIMIT,WORLD_LIMIT)||!chest.at.every(Number.isInteger)||!validInventory(chest.items,count))return false;const k=chest.at.join(',');if(map.get(k)!==18||seen.has(k))return false;seen.add(k);}
    // A placed chest cannot exist without its contents record (even if empty).
    if(edits.some(e=>e[3]===18&&!seen.has(e.slice(0,3).join(','))))return false;
    if(expanded&&!validHomestead(v.homestead,map))return false;
  }catch{return false;}
  return legacy || validAdventure(v.adventure);
}

export const newHomestead=()=>({blueprints:Array(6).fill(false),projects:Array(12).fill(false),pinned:-1,center:null,homes:[],residents:[],nextResident:0,arrival:0,scan:0,gardens:[],harvests:0,soups:0,trades:0,landmarks:[],rescued:false,coats:[true,false,false],coat:0,markers:[],nextMarker:0,waypoint:null,history:{undo:[],redo:[]}});
const position=v=>vector(v,-WORLD_LIMIT,WORLD_LIMIT)&&number(v[1],0,WORLD_HEIGHT+30);
const cell=v=>position(v)&&v.every(Number.isInteger)&&v[1]>=1&&v[1]<WORLD_HEIGHT;
const bits=(v,n)=>Array.isArray(v)&&v.length===n&&v.every(x=>typeof x==='boolean');
const unique=(v,limit,id)=>Array.isArray(v)&&v.length<=limit&&new Set(v.map(id)).size===v.length;
const role=v=>['settler','carpenter','weaver','merchant','explorer'].includes(v);
const label=v=>typeof v==='string'&&v.trim().length>0&&v.length<=40;
const siteKey=v=>typeof v==='string'&&/^-?\d{1,3},-?\d{1,3}$/.test(v)&&v.split(',').every(n=>integer(Number(n),-156,155))&&v===v.split(',').map(Number).join(',');
function validHistory(h){
 if(!keys(h,'undo redo')||!Array.isArray(h.undo)||!Array.isArray(h.redo)||h.undo.length+h.redo.length>24)return false;
 let cells=0,gardenCount=0;
 for(const a of [...h.undo,...h.redo]){
  if(!keys(a,'before after inventory gardensBefore gardensAfter')||!unique(a.inventory,2,v=>v?.id)||!a.inventory.every(v=>keys(v,'id delta')&&integer(v.id,1,ITEM_COUNT-1)&&integer(v.delta,-256,256)&&v.delta!==0))return false;
  let before,after;try{before=decodeEdits(a.before);after=decodeEdits(a.after);}catch{return false;}
  if(!before.length||before.length>256||before.length!==after.length||before.some((v,i)=>v.slice(0,3).join()!==after[i].slice(0,3).join()||v[3]===after[i][3]))return false;
  cells+=before.length;if(a.inventory.reduce((n,v)=>n+Math.abs(v.delta),0)>before.length*2)return false;
  for(const [index,rows]of [a.gardensBefore,a.gardensAfter].entries()){const blocks=index?after:before;if(!unique(rows,32,v=>v?.at?.join())||!rows.every(v=>keys(v,'at growth cycles')&&cell(v.at)&&number(v.growth,0,180)&&integer(v.cycles,0,10000000)&&blocks.some(b=>b[3]===73&&b.slice(0,3).join()===v.at.join()))||blocks.some(b=>b[3]===73&&!rows.some(v=>v.at.join()===b.slice(0,3).join())))return false;}
  gardenCount+=a.gardensBefore.length+a.gardensAfter.length;
 }
 return cells<=MAX_HISTORY_CELLS&&gardenCount<=64;
}
export function validHomestead(h,edits){
 if(!keys(h,'blueprints projects pinned center homes residents nextResident arrival scan gardens harvests soups trades landmarks rescued coats coat markers nextMarker waypoint history')||!bits(h.blueprints,6)||!bits(h.projects,12)||!integer(h.pinned,-1,11)||h.center!==null&&!cell(h.center)||!integer(h.nextResident,0,1000000)||!number(h.arrival,0,30)||!number(h.scan,0,2)||!integer(h.harvests,0,10000000)||!integer(h.soups,0,10000000)||!integer(h.trades,0,10000000)||typeof h.rescued!=='boolean'||!bits(h.coats,3)||!h.coats[0]||!integer(h.coat,0,2)||!h.coats[h.coat]||!integer(h.nextMarker,0,1000000)||!validHistory(h.history))return false;
 if(!unique(h.homes,12,v=>v?.at?.join())||!h.homes.every(v=>keys(v,'at role')&&cell(v.at)&&role(v.role)))return false;
 if(!unique(h.residents,12,v=>v?.id)||new Set(h.residents.map(r=>r?.home?.join())).size!==h.residents.length||!h.residents.every(v=>keys(v,'id home role position heading phase timer task target')&&integer(v.id,0,h.nextResident-1)&&cell(v.home)&&h.homes.some(home=>home.at.join()===v.home.join())&&role(v.role)&&position(v.position)&&position(v.target)&&number(v.heading,-Math.PI,Math.PI)&&number(v.phase,0,1000000)&&number(v.timer,0,60)&&integer(v.task,0,2)))return false;
 if(!unique(h.gardens,32,v=>v?.at?.join())||!h.gardens.every(v=>keys(v,'at growth cycles')&&cell(v.at)&&number(v.growth,0,180)&&integer(v.cycles,0,10000000)&&edits?.get(v.at.join())===73))return false;
 if(edits&&[...edits].some(([at,id])=>id===73&&!h.gardens.some(g=>g.at.join()===at)))return false;
 if(!unique(h.landmarks,128,v=>v?.id)||!h.landmarks.every(v=>keys(v,'id kind seen dials opened rescued')&&siteKey(v.id)&&integer(v.kind,0,3)&&typeof v.seen==='boolean'&&Array.isArray(v.dials)&&v.dials.length===3&&v.dials.every(n=>integer(n,0,3))&&typeof v.opened==='boolean'&&typeof v.rescued==='boolean'&&(!v.rescued||v.kind===0&&v.opened)))return false;
 if(!unique(h.markers,32,v=>v?.id)||!h.markers.every(v=>keys(v,'id at label icon')&&integer(v.id,0,h.nextMarker-1)&&cell(v.at)&&label(v.label)&&integer(v.icon,0,3)))return false;
 return h.waypoint===null||keys(h.waypoint,'at label')&&cell(h.waypoint.at)&&label(h.waypoint.label);
}
export const canReplaceWorld = (old,next) => !old || old.version<=next.version&&old.generator===next.generator;

const validSiteId = id => typeof id==='string' && /^-?\d{1,3},-?\d{1,3}$/.test(id) && id.split(',').every(n=>integer(Number(n),-313,312)) && id===id.split(',').map(Number).join(',');
export function validAdventure(a){
 if(!keys(a,'weather sites relics equipped creatures nextCreature milestones cooldown campTimer') || !keys(a.weather,'kind previous remaining blend cycle') || !['clear','mist','rain'].includes(a.weather.kind) || !['clear','mist','rain'].includes(a.weather.previous) || !number(a.weather.remaining,0,600) || !number(a.weather.blend,0,1) || !integer(a.weather.cycle,0,10000000) || !integer(a.equipped,0,3) || !integer(a.nextCreature,0,1000000000) || !number(a.cooldown,0,30)||!number(a.campTimer,0,1))return false;
 if(!Array.isArray(a.relics)||a.relics.length!==3||!a.relics.every(v=>typeof v==='boolean')||a.equipped>0&&!a.relics[a.equipped-1])return false;
 if(!Array.isArray(a.milestones)||a.milestones.length!==3||!a.milestones.every(v=>typeof v==='boolean'))return false;
 if(!Array.isArray(a.sites)||a.sites.length>256||new Set(a.sites.map(s=>s?.id)).size!==a.sites.length||!a.sites.every(s=>keys(s,'id seals opened')&&validSiteId(s.id)&&integer(s.seals,0,3)&&typeof s.opened==='boolean'&&(!s.opened||s.seals===3)))return false;
 if(!Array.isArray(a.creatures)||a.creatures.length>16||new Set(a.creatures.map(c=>c?.id)).size!==a.creatures.length||a.creatures.filter(c=>c?.tamed).length>1)return false;
 return a.creatures.every(c=>keys(c,'id kind position heading phase timer tamed following')&&integer(c.id,0,1000000000)&&c.id<a.nextCreature&&integer(c.kind,0,1)&&vector(c.position,-WORLD_LIMIT,WORLD_LIMIT)&&number(c.position[1],0,WORLD_HEIGHT+30)&&number(c.heading,-Math.PI,Math.PI)&&number(c.phase,0,1000000)&&number(c.timer,0,60)&&typeof c.tamed==='boolean'&&typeof c.following==='boolean'&&(!c.following||c.tamed));
}
