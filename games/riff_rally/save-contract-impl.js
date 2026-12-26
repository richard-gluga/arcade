// Reviewed format for Riff Rally career v6 / circuit layout v3. Preferences and
// large ghost trajectories stay on the device; career records travel together.
const planets=['aurelia','nivalis','verdant','pyrax','neonova','axiom'];
const tracks=['redrock','dust-devil','rustwater','frostbite','aurora','whiteout','glowroot','serpent','thorns','crucible','furnace','obsidian','switchback','harbor','zenith','gridfall','cipher','mainframe'];
const vehicles=['hellcat','buggy','bike','tank','monster','wartruck','jet','interceptor','hover','vector'];
const champs=['sable','kelvin','bloomfang','brimstone','vesper'];
const upgrades=['engine','tires','armor','nitro','gearbox','brakes','rockets','magazine','cooling','repair'];
const object=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const exact=(v,fields)=>object(v)&&Object.keys(v).length===fields.length&&fields.every(k=>Object.hasOwn(v,k));
const int=(n,min=0,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
const time=n=>n===null||(Number.isFinite(n)&&n>0&&n<=604800);
const id=n=>n===null||(typeof n==='string'&&n.length>0&&n.length<=80);
const text=n=>typeof n==='string'&&/^[a-z0-9-]{1,40}$/.test(n);
const counts=(v,fields)=>exact(v,fields)&&fields.every(k=>int(v[k]));
const place=n=>n===null||int(n,1,4);
const map=(v,ids,validate,required=true)=>object(v)&&Object.keys(v).every(k=>ids.includes(k)&&validate(v[k]))&&(!required||ids.every(k=>Object.hasOwn(v,k)));
function meeting(m,complete){
  return m===null||(exact(m,['id','cupId','results'])&&id(m.id)&&m.id!==null&&planets.includes(m.cupId)&&Array.isArray(m.results)&&m.results.length<=(complete?3:2)&&(!complete||m.results.length===3)&&m.results.every((r,i)=>exact(r,['trackId','order','runId','time'])&&r.trackId===tracks[planets.indexOf(m.cupId)*3+i]&&Array.isArray(r.order)&&r.order.length===4&&new Set(r.order).size===4&&r.order.every(n=>int(n,0,3))&&id(r.runId)&&r.runId!==null&&r.time!==null&&time(r.time)));
}
export function validCareer(c){
  if(!exact(c,['version','driverId','introComplete','challengeStars','cosmetic','livery','champions','championship','eventRecords','style','custom','campaign','cash','wins','races','bestLap','color','ownedVehicles','selectedVehicle','upgrades'])||c.version!==6)return false;
  if(!(c.driverId===null||['roxy','kira','moss','cinder','jett'].includes(c.driverId))||typeof c.introComplete!=='boolean'||(c.introComplete&&!c.driverId)||!['cash','wins','races','challengeStars'].every(k=>int(c[k]))||!time(c.bestLap)||!int(c.color,0,4)||!text(c.cosmetic)||!text(c.livery))return false;
  if(!Array.isArray(c.ownedVehicles)||!c.ownedVehicles.length||c.ownedVehicles.length>vehicles.length||new Set(c.ownedVehicles).size!==c.ownedVehicles.length||!c.ownedVehicles.every(v=>vehicles.includes(v))||!c.ownedVehicles.includes(c.selectedVehicle)||!map(c.upgrades,upgrades,n=>int(n,0,6)))return false;
  if(!exact(c.style,['score','best','bestChain','chains','lastRun'])||!int(c.style.score)||!int(c.style.best,0,12000)||!int(c.style.bestChain,0,1000)||!int(c.style.chains)||!id(c.style.lastRun))return false;
  if(!exact(c.custom,['decal','wheels','exhaust','spoiler'])||!Object.values(c.custom).every(text))return false;
  if(!map(c.champions,champs,r=>exact(r,['attempts','wins','bestTime','lastRun'])&&int(r.attempts)&&int(r.wins,0,r.attempts)&&time(r.bestTime)&&id(r.lastRun)))return false;
  const p=c.campaign;
  if(!exact(p,['layoutVersion','previousLayoutTimes','selectedTrack','planets','tracks'])||p.layoutVersion!==3||!tracks.includes(p.selectedTrack))return false;
  if(!map(p.planets,planets,r=>counts(r,['points','races','wins'])))return false;
  if(!map(p.tracks,tracks,r=>exact(r,['races','wins','points','bestPlace','bestLap','bestTime'])&&['races','wins','points'].every(k=>int(r[k]))&&place(r.bestPlace)&&time(r.bestLap)&&time(r.bestTime)))return false;
  if(!map(p.previousLayoutTimes,tracks,r=>exact(r,['bestLap','bestTime'])&&time(r.bestLap)&&time(r.bestTime),false))return false;
  const h=c.championship;
  if(!exact(h,['active','last','records'])||!meeting(h.active,false)||!meeting(h.last,true)||!map(h.records,planets,r=>counts(r,['entries','completions','wins','bestPoints'])&&r.bestPoints<=30))return false;
  const events=tracks.flatMap(t=>['time-attack','sprint','elimination'].map(m=>m+':'+t));
  return map(c.eventRecords,events,r=>exact(r,['races','wins','bestTime','bestPlace','bestGates','medal','lastRun'])&&int(r.races)&&int(r.wins)&&time(r.bestTime)&&place(r.bestPlace)&&int(r.bestGates,0,8)&&(r.medal===null||['gold','silver','bronze'].includes(r.medal))&&id(r.lastRun),false);
}
export const validState=s=>exact(s,['version','career'])&&s.version===1&&validCareer(s.career);
export const recordsFromState=s=>({combo:s.career.style.best});
export const mergeAllTime=(a={},b={})=>({combo:Math.max(a.combo??0,b.combo??0)});
