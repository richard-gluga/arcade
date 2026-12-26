import {TRACKS,CUPS,UPGRADES,MONEY_LIMIT,emptyCareer} from './sunset-slipstream-tracks.js';
const exact = (v, keys) => !!v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length === keys.length && keys.every(k => Object.hasOwn(v, k));
const num = (v, lo, hi) => Number.isFinite(v) && v >= lo && v <= hi;
const int = (v, hi) => Number.isSafeInteger(v) && v >= 0 && v <= hi;
const permutation=v=>Array.isArray(v)&&v.length===6&&v.every(n=>int(n,5))&&new Set(v).size===6;
const levels=u=>exact(u,['engine','gearbox','nitro'])&&Object.values(u).every(n=>int(n,3));
const recordKeys=['arcade','overtakes','earnings','titles'];
export const emptyState = () => ({version: 2, records: {arcade: 0, overtakes: 0,earnings:0,titles:0}, run: null,career:emptyCareer()});
export function validRun(r) {
  const career=r?.mode==='career',track=career&&int(r.track,8)?TRACKS[r.track]:null;
  const length=career?(track?.length||0)*2:540000;
  if(!exact(r, ['mode','distance','x','speed','time','elapsed','score','passed','checkpoint','boost','collision','status','traffic',...(career?['track','cup','round','upgrades','rivals','finish','order','settled']:[])]) || !['arcade','cruise','career'].includes(r.mode) || !num(r.distance,0,length) || !num(r.x,-1.8,1.8) || !num(r.speed,0,career?13734.00001:12600) || !num(r.time,0,82) || !num(r.elapsed,0,86400) || !num(r.score,0,9999999) || !int(r.passed,9999) || !int(r.checkpoint,career?2:3) || !num(r.boost,0,100) || !num(r.collision,0,1.2) || !['racing','won','lost'].includes(r.status) || r.status==='won'&&r.distance!==length || r.status==='lost'&&!career&&!(r.mode==='arcade'&&r.time===0) || !Array.isArray(r.traffic) || r.traffic.length!==(career?0:36))return false;
  if(!career)return r.traffic.every(c => exact(c,['z','x','speed','color','passed']) && num(c.z,0,600000000) && num(c.x,-.67,.67) && num(c.speed,3600,6100) && int(c.color,4) && typeof c.passed === 'boolean');
  if(!track||!int(r.cup,2)||!int(r.round,2)||CUPS[r.cup].tracks[r.round]!==r.track||!levels(r.upgrades)||!Array.isArray(r.rivals)||r.rivals.length!==5||typeof r.settled!=='boolean'||!num(r.elapsed,0,901)||r.speed>12600*(1+r.upgrades.gearbox*.03)+.00001)return false;
  if(!r.rivals.every((c,i)=>exact(c,['id','distance','x','speed','finish'])&&c.id===i+1&&num(c.distance,0,length)&&num(c.x,-.78,.78)&&num(c.speed,0,13000)&&(c.finish===null?c.distance<length:num(c.finish,.000001,1081)&&c.distance===length&&c.speed===0)))return false;
  if(r.status==='racing')return !r.settled&&r.finish===null&&Array.isArray(r.order)&&r.order.length===0&&r.distance<length;
  return permutation(r.order)&&r.rivals.every(c=>c.finish!==null)&&(r.status==='lost'?r.finish===null&&r.order[5]===0:num(r.finish,.000001,r.elapsed+.00001));
}
export function validCareer(c){
  if(!exact(c,['wallet','earnings','titles','unlocked','medals','upgrades','cup'])||!int(c.wallet,MONEY_LIMIT)||!int(c.earnings,MONEY_LIMIT)||!int(c.titles,9999)||!int(c.unlocked,2)||!levels(c.upgrades)||!Array.isArray(c.medals)||c.medals.length!==3||!c.medals.every(p=>int(p,6)))return false;
  const spent=Object.entries(c.upgrades).reduce((sum,[key,level])=>sum+UPGRADES[key].prices.slice(0,level).reduce((a,b)=>a+b,0),0);
  if(c.wallet!==c.earnings-spent||c.unlocked>=1&&!(c.medals[0]>=1&&c.medals[0]<=3)||c.unlocked>=2&&!(c.medals[1]>=1&&c.medals[1]<=3))return false;
  const cup=c.cup;if(cup===null)return true;
  if(!exact(cup,['id','results','run','paid'])||!int(cup.id,c.unlocked)||!Array.isArray(cup.results)||cup.results.length>3||cup.paid!==(cup.results.length===3)||!cup.results.every(r=>exact(r,['order','time','retired'])&&permutation(r.order)&&typeof r.retired==='boolean'&&(r.retired?r.time===null&&r.order[5]===0:num(r.time,.000001,901))))return false;
  const r=cup.run;if(r===null)return cup.results.length===0;
  if(!validRun(r)||r.mode!=='career'||r.cup!==cup.id)return false;
  if(!r.settled)return r.round===cup.results.length&&Object.keys(c.upgrades).every(k=>c.upgrades[k]===r.upgrades[k]);
  const result=cup.results[r.round];return cup.results.length===r.round+1&&result.time===r.finish&&result.retired===(r.status==='lost')&&result.order.every((id,i)=>id===r.order[i]);
}
export function validState(s){
  if(!s||![1,2].includes(s.version)||!exact(s,['version','records','run',...(s.version===2?['career']:[])])||!exact(s.records,s.version===1?recordKeys.slice(0,2):recordKeys)||!int(s.records.arcade,9999999)||!int(s.records.overtakes,9999)||s.run!==null&&(!validRun(s.run)||s.run.mode==='career'))return false;
  return s.version===1||int(s.records.earnings,MONEY_LIMIT)&&int(s.records.titles,9999)&&validCareer(s.career);
}
export const recordsFromState = s => ({arcade: Math.max(s?.records?.arcade || 0,s?.run?.mode === 'arcade' ? Math.floor(s.run.score) : 0), overtakes: Math.max(s?.records?.overtakes || 0,s?.run?.mode === 'arcade' ? s.run.passed : 0),earnings:Math.max(s?.records?.earnings||0,s?.career?.earnings||0),titles:Math.max(s?.records?.titles||0,s?.career?.titles||0)});
export const mergeAllTime = (a={},b={}) => Object.fromEntries(recordKeys.map(k=>[k,Math.max(a[k]||0,b[k]||0)]));
export const canReplace = (previous,candidate) => validState(candidate) && (!previous || previous.version <= candidate.version);
export function migrateState(s){if(!validState(s))throw Error('Unsupported race log.');return {...structuredClone(s),version:2,records:recordsFromState(s),career:s.version===2?structuredClone(s.career):emptyCareer()};}
export const mergeRecords = (chosen, other) => ({...migrateState(chosen), records: mergeAllTime(recordsFromState(chosen), recordsFromState(other))});
