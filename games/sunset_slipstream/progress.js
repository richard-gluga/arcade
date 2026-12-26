import * as v6 from './sunset-slipstream-v6/progress.js';
import {TRACKS,CUPS,MONEY_LIMIT,DIFFICULTIES,raceLaps} from './sunset-slipstream-tracks.js';
import {CARS,newGarage,validGarage,validBuild,garageCost,selectedBuild,sameBuild,vehicleSpec,liveryUnlocked,expandBuild,emptyParts,stageLimit} from './sunset-slipstream-garage.js';
import {newClub,trialMedal} from './sunset-slipstream-club.js';
import {validSkill,validDynamics,validClubRun,validClub} from './sunset-slipstream-club-save.js';
import {validSetups} from './sunset-slipstream-setups.js';
const exact=(v,k)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===k.length&&k.every(x=>Object.hasOwn(v,x));
const num=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b;
const int=(v,b)=>Number.isSafeInteger(v)&&v>=0&&v<=b;
const permutation=v=>Array.isArray(v)&&v.length===6&&v.every(n=>int(n,5))&&new Set(v).size===6;
const bounds={arcade:9999999,overtakes:9999,earnings:MONEY_LIMIT,titles:9999,license:18,trial:TRACKS.length*3,events:9999};
export const legacyUpgrades=v6.legacyUpgrades;
export function emptyState(){return {version:7,records:Object.fromEntries(Object.keys(bounds).map(k=>[k,0])),run:null,career:{wallet:0,earnings:0,titles:0,unlocked:0,medals:CUPS.map(()=>0),garage:newGarage(),cup:null,club:newClub(),setups:[],difficulty:'sport'}};}
export function validRun(r){
 if(r?.season!==2)return v6.validRun(r);
 if(r.activity)return validClubRun(r);
 if(r.handling!==2||!validDynamics(r.dynamics)||!validSkill(r.skill))return false;
 const {season,handling,dynamics,skill,...base}=r;
 if(['arcade','cruise'].includes(r.mode))return v6.validRun({...base,handling,dynamics,skill});
 if(r.mode!=='career'||!validBuild(r.vehicle)||!Object.hasOwn(DIFFICULTIES,r.difficulty)||!int(r.cup,CUPS.length-1)||!int(r.round,CUPS[r.cup].tracks.length-1)||CUPS[r.cup].tracks[r.round]!==r.track)return false;
 const length=TRACKS[r.track].length*raceLaps(r),upgrades=legacyUpgrades(r.vehicle);
 if(!exact(r,['season','handling','dynamics','skill','vehicle','difficulty','mode','distance','x','speed','time','elapsed','score','passed','checkpoint','boost','collision','status','traffic','track','cup','round','upgrades','rivals','finish','order','settled'])||!exact(r.upgrades,Object.keys(upgrades))||Object.keys(upgrades).some(k=>upgrades[k]!==r.upgrades[k]))return false;
 if(!num(r.distance,0,length)||!num(r.x,-1.8,1.8)||!num(r.speed,0,vehicleSpec(r.vehicle).top*12600/9800+.00001)||!num(r.time,0,82)||!num(r.elapsed,0,901)||!num(r.score,0,9999999)||!int(r.passed,9999)||!int(r.checkpoint,raceLaps(r))||!num(r.boost,0,100)||!num(r.collision,0,1.2)||!['racing','won','lost'].includes(r.status)||!Array.isArray(r.traffic)||r.traffic.length||typeof r.settled!=='boolean')return false;
 if(!Array.isArray(r.rivals)||r.rivals.length!==5||!r.rivals.every((c,i)=>exact(c,['id','distance','x','speed','finish'])&&c.id===i+1&&num(c.distance,0,length)&&num(c.x,-.78,.78)&&num(c.speed,0,30000)&&(c.finish===null?c.distance<length:num(c.finish,.000001,1081)&&c.distance===length&&c.speed===0)))return false;
 if(r.status==='racing')return !r.settled&&r.finish===null&&Array.isArray(r.order)&&!r.order.length&&r.distance<length;
 return permutation(r.order)&&r.rivals.every(c=>c.finish!==null)&&(r.status==='lost'?r.finish===null&&r.order[5]===0:r.distance===length&&num(r.finish,.000001,r.elapsed+.00001));
}
export function validCareer(c){
 if(!exact(c,['wallet','earnings','titles','unlocked','medals','garage','cup','club','setups','difficulty'])||!int(c.wallet,MONEY_LIMIT)||!int(c.earnings,MONEY_LIMIT)||!int(c.titles,9999)||!int(c.unlocked,CUPS.length-1)||!Object.hasOwn(DIFFICULTIES,c.difficulty)||!validGarage(c.garage)||!validSetups(c)||!Array.isArray(c.medals)||c.medals.length!==CUPS.length||!c.medals.every(n=>int(n,6))||!validClub(c))return false;
 const gifts=c.club.prizeCars.reduce((sum,id)=>sum+CARS[id].price,0);
 if(c.wallet!==c.earnings-garageCost(c.garage)+gifts||c.medals.slice(0,c.unlocked).some(n=>n<1||n>3)||c.garage.cars.some(b=>b&&(!liveryUnlocked(c,b.livery)||Object.values(b.parts).some(n=>n>stageLimit(c)))))return false;
 const cup=c.cup;if(cup===null)return true;
 if(!exact(cup,['id','results','run','paid'])||!int(cup.id,c.unlocked))return false;
 const rounds=CUPS[cup.id].tracks.length;
 if(!Array.isArray(cup.results)||cup.results.length>rounds||cup.paid!==(cup.results.length===rounds)||!cup.results.every(r=>exact(r,['order','time','retired'])&&permutation(r.order)&&typeof r.retired==='boolean'&&(r.retired?r.time===null&&r.order[5]===0:num(r.time,.000001,901))))return false;
 const r=cup.run;if(r===null)return cup.results.length===0;
 if(!validRun(r)||r.mode!=='career'||r.cup!==cup.id)return false;
 if(!r.settled){const b=selectedBuild(c);return r.round===cup.results.length&&(r.vehicle?sameBuild(r.vehicle,b):b.car===0&&Object.keys(r.upgrades).every(k=>b.fitted[k]===r.upgrades[k]));}
 const result=cup.results[r.round];return !!result&&cup.results.length===r.round+1&&result.time===r.finish&&result.retired===(r.status==='lost')&&result.order.every((id,i)=>id===r.order[i]);
}
export function validState(s){return s?.version!==7?v6.validState(s):exact(s,['version','records','run','career'])&&exact(s.records,Object.keys(bounds))&&Object.entries(bounds).every(([k,max])=>int(s.records[k],max))&&(s.run===null||validRun(s.run)&&['arcade','cruise'].includes(s.run.mode))&&validCareer(s.career);}
export function recordsFromState(s){const b=s?.career?.club;return {...v6.recordsFromState({...s,career:s?.career?{...s.career,club:{...b,ghosts:[]}}:undefined}),trial:Math.max(s?.records?.trial||0,b?.ghosts.reduce((sum,g,i)=>sum+(g?trialMedal(TRACKS[i],g.time):0),0)||0)};}
export const mergeAllTime=(a={},b={})=>Object.fromEntries(Object.keys(bounds).map(k=>[k,Math.max(a[k]||0,b[k]||0)]));
export const canReplace=(a,b)=>validState(b)&&(!a||a.version<=b.version);
export function migrateState(s){
 if(!validState(s))throw Error('Unsupported race log.');
 if(s.version===7)return {...structuredClone(s),records:recordsFromState(s)};
 const next=v6.migrateState(s),c=next.career;next.version=7;
 c.garage.cars=CARS.map((_,i)=>c.garage.cars[i]?expandBuild(c.garage.cars[i]):null);
 c.medals=CUPS.map((_,i)=>c.medals[i]||0);c.club.ghosts=TRACKS.map((_,i)=>c.club.ghosts[i]||null);
 c.setups=c.setups.map(s=>({...s,fitted:{...emptyParts(),...s.fitted}}));c.difficulty='sport';
 next.records=recordsFromState(next);return next;
}
export function mergeRecords(chosen,other){const a=migrateState(chosen),b=migrateState(other);a.records=mergeAllTime(recordsFromState(a),recordsFromState(b));a.career.club.ghosts=a.career.club.ghosts.map((g,i)=>{const h=b.career.club.ghosts[i];if(!g)return h;if(!h)return g;return h.time<g.time||h.time===g.time&&JSON.stringify(h)<JSON.stringify(g)?h:g;});return a;}
