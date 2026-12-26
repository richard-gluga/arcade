import {validRun as validOldRun} from './sunset-slipstream-v6/progress.js';
import {validBuild as validOldBuild} from './sunset-slipstream-v6/sunset-slipstream-garage.js';
import {TRACKS} from './sunset-slipstream-tracks.js';
import {validBuild,sameBuild,selectedBuild,vehicleSpec} from './sunset-slipstream-garage.js';
import {LICENSES,EVENTS,RIVALS,GHOST_STEPS,loanerBuild,entryReason,licenseReward,licenseMedal,trialMedal,duelPassed} from './sunset-slipstream-club.js';
const exact=(v,k)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===k.length&&k.every(x=>Object.hasOwn(v,x));
const num=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b;
const int=(v,a,b)=>Number.isSafeInteger(v)&&v>=a&&v<=b;
const array=(v,n,fn)=>Array.isArray(v)&&v.length===n&&v.every(fn);
const ids=(v,expected)=>array(v,expected.length,n=>expected.includes(n))&&new Set(v).size===v.length;
export function validSkill(s){
 return exact(s,['charge','burst','target','chain','chainTime','bestChain','cleanPasses','slings','hits','offroad','drift','gates','gatesHit'])&&num(s.charge,0,1)&&num(s.burst,0,2.2)&&int(s.target,-1,35)&&int(s.chain,0,5)&&num(s.chainTime,0,7)&&int(s.bestChain,s.chain,5)&&['cleanPasses','slings','hits'].every(k=>int(s[k],0,9999))&&['offroad','drift'].every(k=>num(s[k],0,86400))&&int(s.gates,0,5)&&int(s.gatesHit,0,s.gates);
}
export function validDynamics(d){return exact(d,['steer','lateral','yaw','spool','slip','spin','lock'])&&num(d.steer,-1,1)&&num(d.lateral,-8,8)&&num(d.yaw,-2,2)&&['spool','slip','spin','lock'].every(k=>num(d[k],0,1));}
function validSamples(samples,count,time){return array(samples,count,(p,i)=>exact(p,['t','x'])&&int(p.t,0,900001)&&int(p.x,-1800,1800)&&(i===0?p.t===0&&p.x===0:p.t>samples[i-1].t)&&p.t<=time+1);}
export function validGhost(g){return exact(g,['time','build','samples','splits'])&&int(g.time,1,900001)&&(validBuild(g.build)||validOldBuild(g.build))&&validSamples(g.samples,GHOST_STEPS+1,g.time)&&g.samples.at(-1).t===g.time&&array(g.splits,2,n=>int(n,1,g.time))&&g.splits[1]>g.splits[0];}
export function validClubRun(r){
 if(r?.season!==2)return !!r?.activity&&validOldRun(r);
 if(r.handling!==2)return false;
 const {season,handling,...base}=r;r=base;
 if(!r||!['license','trial','event','duel'].includes(r.mode)||!exact(r,['mode','distance','x','speed','time','elapsed','score','passed','checkpoint','boost','collision','status','traffic','skill','track','vehicle','dynamics','activity','finish','order',...(['event','duel'].includes(r.mode)?['rivals']:[])]))return false;
 const a=r.activity;if(!exact(a,['id','round','length','laps','settled','medal','payout','capture','splits'])||!int(a.id,0,{license:5,trial:TRACKS.length-1,event:3,duel:4}[r.mode])||!int(a.round,0,r.mode==='event'?2:0)||typeof a.settled!=='boolean'||!int(a.medal,0,3)||!int(a.payout,0,100000))return false;
 const track=r.mode==='license'?LICENSES[a.id].track:r.mode==='event'?EVENTS[a.id].tracks[a.round]:r.mode==='duel'?RIVALS[a.id].track:a.id,laps=r.mode==='event'?EVENTS[a.id].laps:r.mode==='duel'?2:1,length=r.mode==='license'?LICENSES[a.id].length:TRACKS[track].length*laps;
 if(r.track!==track||a.laps!==laps||a.length!==length||!validBuild(r.vehicle)||!validDynamics(r.dynamics)||!validSkill(r.skill))return false;
 if(!num(r.distance,0,length)||!num(r.x,-1.8,1.8)||!num(r.speed,0,vehicleSpec(r.vehicle).top*12600/9800+.00001)||!num(r.elapsed,0,901)||!num(r.time,0,82)||!num(r.score,0,9999999)||!int(r.passed,0,9999)||!int(r.checkpoint,0,laps)||!num(r.boost,0,100)||!num(r.collision,0,1.2)||!['racing','won','lost'].includes(r.status))return false;
 if(r.status==='racing'&&(a.settled||a.medal||a.payout||r.finish!==null||!array(r.order,0,()=>true)||r.distance>=length))return false;
 if(r.status==='won'&&(!num(r.finish,.000001,r.elapsed+.001)||r.distance!==length&&!(r.mode==='license'&&a.id===0&&r.distance>=56000&&r.speed<=200)))return false;
 if(r.status==='lost'&&r.finish!==null&&!num(r.finish,.000001,r.elapsed+.001))return false;
 if(!a.settled&&(a.medal||a.payout))return false;
 if(r.mode==='license'&&!sameBuild(r.vehicle,loanerBuild(a.id)))return false;
 if(r.mode==='event'&&entryReason(a.id,r.vehicle))return false;
 const traffic=r.mode==='license'&&[3,5].includes(a.id)?4:0;
 if(!array(r.traffic,traffic,(c,i)=>exact(c,['z','x','speed','color','passed'])&&num(c.z,0,600000000)&&num(c.x,-.67,.67)&&c.speed===(a.id===5?6500:4300+i*100)&&c.color===i&&typeof c.passed==='boolean'))return false;
 if(r.rivals){
  const expected=r.mode==='duel'?[a.id+1]:[1,2,3,4,5];
  if(!array(r.rivals,expected.length,(c,i)=>exact(c,['id','distance','x','speed','finish'])&&c.id===expected[i]&&num(c.distance,0,length)&&num(c.x,-.78,.78)&&num(c.speed,0,20000)&&(c.finish===null?c.distance<length:num(c.finish,.000001,1081)&&c.distance===length&&c.speed===0)))return false;
  if(r.status!=='racing'&&(!ids(r.order,[0,...expected])||r.rivals.some(c=>c.finish===null)||r.status==='lost'&&(r.finish!==null||r.order.at(-1)!==0)))return false;
 }else if(!array(r.order,0,()=>true))return false;
 if(r.mode==='trial'){
  const count=Math.min(GHOST_STEPS+1,1+Math.floor(r.distance/length*GHOST_STEPS+1e-9));
  if(!validSamples(a.capture,count,r.elapsed*1000)||!Array.isArray(a.splits)||a.splits.length!==[1/3,2/3].filter(f=>r.distance>=length*f).length||!a.splits.every((n,i)=>int(n,1,Math.ceil(r.elapsed*1000))&&(!i||n>a.splits[i-1])))return false;
  if(r.status==='won'&&(a.capture.at(-1).t!==Math.round(r.finish*1000)||a.capture.length!==GHOST_STEPS+1))return false;
 }else if(!array(a.capture,0,()=>true)||!array(a.splits,0,()=>true))return false;
 if(a.settled&&r.mode==='license'&&a.medal!==licenseMedal(a.id,r))return false;
 if(a.settled&&r.mode==='duel'&&(a.medal!==(duelPassed(r)?3:0)||a.payout>(a.medal?RIVALS[a.id].prize:0)))return false;
 if(a.settled&&r.mode==='trial'&&a.medal!==(r.status==='won'?trialMedal(TRACKS[r.track],Math.round(r.finish*1000)):0))return false;
 return true;
}
export function validClub(c){
 const b=c.club;if(!exact(b,['licenses','ghosts','rivals','eventBests','eventTitles','event','run','prizeCars']))return false;
 if(!array(b.licenses,6,(l,i)=>exact(l,['medal','best'])&&int(l.medal,0,3)&&(l.medal?num(l.best,0,1000)&&(i>=4?l.best>=LICENSES[i].targets[l.medal-1]:l.best<=LICENSES[i].targets[l.medal-1]):l.best===null)))return false;
 if(!array(b.ghosts,TRACKS.length,g=>g===null||validGhost(g))||!array(b.rivals,5,r=>exact(r,['wins','losses','streak','best'])&&int(r.wins,0,9999)&&int(r.losses,0,9999)&&int(r.streak,0,Math.min(99,r.wins))&&int(r.best,r.streak,Math.min(99,r.wins))))return false;
 if(!array(b.eventBests,4,n=>int(n,0,6))||!int(b.eventTitles,0,9999)||!Array.isArray(b.prizeCars)||b.prizeCars.length>2||new Set(b.prizeCars).size!==b.prizeCars.length||!b.prizeCars.every(id=>[2,7].includes(id)&&!!c.garage.cars[id]&&b.licenses.every(l=>l.medal>=(id===2?1:3))))return false;
 // Medal rewards and prize cars settle together; loading never grants an omitted reward.
 if(b.licenses.every(l=>l.medal>=1)!==b.prizeCars.includes(2)||b.licenses.every(l=>l.medal===3)!==b.prizeCars.includes(7))return false;
 if(c.earnings<b.licenses.reduce((sum,l)=>sum+licenseReward(l.medal),0))return false;
 if(b.run!==null&&(!validClubRun(b.run)||!b.run.activity.settled&&b.run.mode!=='license'&&!sameBuild(b.run.vehicle,selectedBuild(c))))return false;
 if(b.event!==null){const e=b.event;if(!exact(e,['id','results','paid'])||!int(e.id,0,3)||!Array.isArray(e.results)||e.results.length>3||e.paid!==(e.results.length===3)||!e.results.every(r=>exact(r,['order','time','retired'])&&ids(r.order,[0,1,2,3,4,5])&&typeof r.retired==='boolean'&&(r.retired?r.time===null&&r.order[5]===0:num(r.time,.000001,901))))return false;}
 if(b.run?.mode==='event'){
  const e=b.event,a=b.run.activity;if(!e||e.id!==a.id)return false;
  if(!a.settled){if(e.paid||e.results.length!==a.round)return false;}
  else{const result=e.results[a.round];if(!result||result.time!==b.run.finish||result.retired!==(b.run.status==='lost')||result.order.some((n,i)=>n!==b.run.order[i]))return false;}
 }
 return true;
}
