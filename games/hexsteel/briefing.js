import {FACTIONS,headquarters,nameOf} from './data.js';
import {MISSIONS} from './progress.js';
import {hazardTiles} from './warfare.js';

// Presentation derives from the settled battle. It never edits a saved order.
export const PLAY_PREFS_KEY='hexsteel:play:v1';
export function readPlayPrefs(storage){
 try {const p=JSON.parse(storage.getItem(PLAY_PREFS_KEY));return {pace:p?.pace==='swift'?'swift':'standard'};}catch{return {pace:'standard'};}
}
export function writePlayPrefs(storage,p){try{storage.setItem(PLAY_PREFS_KEY,JSON.stringify({pace:p.pace==='swift'?'swift':'standard'}));}catch{/* Private storage may be unavailable. Play continues. */}}
export function medalProgress(s){
 const mission=s.ops?.mission,par=MISSIONS[mission]?.par||14,crews=s.units.filter(u=>u.team===s.player&&['civilian','prisoner'].includes(u.kind)),escort=['convoy','rescue'].includes(mission);
 const rows=[
  {name:'Swift victory',detail:`Day ${s.day} / ${par}`,onTrack:s.day<=par},
  {name:'Bring everyone home',detail:`${s.losses[s.player]} units lost`,onTrack:s.losses[s.player]===0},
  escort?{name:'Protect the crews',detail:`${crews.filter(u=>u.hp>=50).length} / ${mission==='convoy'?1:2} crews at 50+ HP`,onTrack:crews.length===(mission==='convoy'?1:2)&&crews.every(u=>u.hp>=50)}:{name:'Measured command',detail:`${(s.ops?.spent||0).toLocaleString()} / 12,000 aether spent`,onTrack:(s.ops?.spent||0)<=12000}
 ];
 return rows.map((r,i)=>({...r,status:s.winner===null?(r.onTrack?'On track':'Missed'):s.ops?.medals&(1<<i)?'Earned':'Not earned'}));
}
export function missionTargets(s){
 const hq=headquarters(s,s.player),enemy=headquarters(s,1-s.player),mission=s.ops?.mission;
 if(mission==='convoy')return [{x:s.player?2:21,y:11,label:'Extraction beacon',detail:'Bring the caravan here by day 16.'}];
 if(mission==='rescue')return [...s.units.filter(u=>u.team===s.player&&['prisoner','civilian'].includes(u.kind)).map((u,i)=>({x:u.x,y:u.y,label:`Crew ${i+1} · ${u.kind==='prisoner'?'awaiting rescue':'freed'}`,detail:`${u.hp} HP · ${u.kind==='prisoner'?'Free with an adjacent combat unit.':'Escort beside your HQ.'}`})),{x:hq[0],y:hq[1],label:'Return to HQ',detail:'Both freed crews must arrive beside this base.'}];
 if(mission==='hold')return [{x:hq[0],y:hq[1],label:'Defend your command spire',detail:`${Math.max(0,8-s.day)} days to hold. Waves arrive on days 2, 4 and 6.`}];
 if(mission==='citadel')return [{x:s.player?3:20,y:7,label:'Enemy stronghold',detail:'Destroy the ward, then the core. The battery can be targeted separately.'}];
 return [{x:enemy[0],y:enemy[1],label:'Enemy command spire',detail:'Capture with infantry or eliminate the opposing army.'}];
}
export function fieldStatus(s){
 if(!s.ops)return null;
 const mission=s.ops.mission;
 if(mission==='convoy'){const crew=s.units.find(u=>u.team===s.player&&u.kind==='civilian');return {label:'CARAVAN',value:crew?`${crew.hp} HP · ${Math.max(0,17-s.day)} turns left`:'Caravan lost',urgent:!crew||crew.hp<40||s.day>=14};}
 if(mission==='rescue')return {label:'RESCUE',value:`${s.ops.rescued.length}/2 freed · escort both home`,urgent:s.units.some(u=>u.team===s.player&&['prisoner','civilian'].includes(u.kind)&&u.hp<40)};
 if(mission==='hold')return {label:'HOLD THE LINE',value:`${Math.max(0,8-s.day)} days to hold`,urgent:s.day>=6};
 if(mission==='citadel'){const ward=s.units.find(u=>u.kind==='boss-shield'),core=s.units.find(u=>u.kind==='boss-core');return {label:'BOSS',value:`Core ${core?.hp||0}% · ${ward?'ward active':'core exposed'}`,urgent:!ward};}
 const storm=hazardTiles(s);return storm.length?{label:'STORM WARNING',value:`Lightning at the start of day ${s.day+1}`,urgent:true}:s.ops.mode==='daily'?{label:'DAILY OPERATION',value:`${s.ops.seed} · shared conditions`,urgent:false}:null;
}
export function savedBattleLabel(b){
 if(!b)return '';
 const name=MISSIONS[b.ops?.mission]?.name||(b.ops?.mode==='daily'?'Daily operation':b.ops?.mode==='warfront'?`Warfront ${b.ops.seed}`:'Sundering Front');
 return `${name} · Day ${b.day} · ${FACTIONS[b.player].short}${b.winner!==null?' · results':b.turn===b.player?' · your orders':' · enemy turn'}`;
}
export function abilityForecast(plan,s){
 if(!plan)return '';
 const impacts=plan.impacts.map(p=>{const u=s.units.find(u=>u.id===p.id);return `<span><b>${nameOf(u)}</b><small>−${p.damage} HP${p.damage===u.hp?' · destroyed':''}</small></span>`;}).join('');
 return `<div class="order-receipt"><strong>${plan.cost.toLocaleString()} aether</strong><small>${plan.ability==='overclock'?'Unit keeps its action':'Uses this unit’s action'} · confirm to commit</small>${impacts?`<div class="impact-list">${impacts}</div>`:''}</div>`;
}
