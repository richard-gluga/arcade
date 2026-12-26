import * as v3 from './sunset-slipstream-v3.js';
import {MONEY_LIMIT,emptyCareer} from './sunset-slipstream-tracks.js';
import {CARS,newGarage,validGarage,validBuild,garageCost,selectedBuild,sameBuild,vehicleSpec,liveryUnlocked} from './sunset-slipstream-garage.js';
import {newClub,trialMedal} from './sunset-slipstream-club.js';
import {validSkill,validClubRun,validClub} from './sunset-slipstream-club-save.js';
import {TRACKS} from './sunset-slipstream-tracks.js';
const exact=(v,keys)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const num=(v,lo,hi)=>Number.isFinite(v)&&v>=lo&&v<=hi;
const int=(v,hi)=>Number.isSafeInteger(v)&&v>=0&&v<=hi;
const permutation=v=>Array.isArray(v)&&v.length===6&&v.every(n=>int(n,5))&&new Set(v).size===6;
const bounds={arcade:9999999,overtakes:9999,earnings:MONEY_LIMIT,titles:9999,license:18,trial:27,events:9999};
export const legacyUpgrades=v3.legacyUpgrades;
export function emptyState(){const c=emptyCareer();delete c.upgrades;c.garage=newGarage();c.club=newClub();return{version:4,records:Object.fromEntries(Object.keys(bounds).map(k=>[k,0])),run:null,career:c};}
export function validRun(r){
 if(r?.activity)return validClubRun(r);
 if(!r||Object.hasOwn(r,'skill')&&!validSkill(r.skill))return false;
 const {skill,...base}=r;
 if(r.vehicle){if(!validBuild(r.vehicle))return false;base.vehicle={...r.vehicle,livery:Math.min(3,r.vehicle.livery)};}
 return v3.validRun(base);
}
export function validCareer(c){
 if(!exact(c,['wallet','earnings','titles','unlocked','medals','garage','cup','club'])||!int(c.wallet,MONEY_LIMIT)||!int(c.earnings,MONEY_LIMIT)||!int(c.titles,9999)||!int(c.unlocked,2)||!validGarage(c.garage)||!Array.isArray(c.medals)||c.medals.length!==3||!c.medals.every(n=>int(n,6))||!validClub(c))return false;
 const gifts=c.club.prizeCars.reduce((sum,id)=>sum+CARS[id].price,0);
 if(c.wallet!==c.earnings-garageCost(c.garage)+gifts||c.unlocked>=1&&!(c.medals[0]>=1&&c.medals[0]<=3)||c.unlocked>=2&&!(c.medals[1]>=1&&c.medals[1]<=3)||c.garage.cars.some(b=>b&&!liveryUnlocked(c,b.livery)))return false;
 const cup=c.cup;if(cup===null)return true;
 if(!exact(cup,['id','results','run','paid'])||!int(cup.id,c.unlocked)||!Array.isArray(cup.results)||cup.results.length>3||cup.paid!==(cup.results.length===3)||!cup.results.every(r=>exact(r,['order','time','retired'])&&permutation(r.order)&&typeof r.retired==='boolean'&&(r.retired?r.time===null&&r.order[5]===0:num(r.time,.000001,901))))return false;
 const r=cup.run;if(r===null)return cup.results.length===0;
 if(!validRun(r)||r.mode!=='career'||r.cup!==cup.id)return false;
 if(!r.settled){const build=selectedBuild(c);return r.round===cup.results.length&&(r.vehicle?sameBuild(r.vehicle,build):build.car===0&&Object.keys(r.upgrades).every(k=>build.fitted[k]===r.upgrades[k]));}
 const result=cup.results[r.round];return cup.results.length===r.round+1&&result.time===r.finish&&result.retired===(r.status==='lost')&&result.order.every((id,i)=>id===r.order[i]);
}
export function validState(s){
 if(s?.version!==4)return v3.validState(s);
 return exact(s,['version','records','run','career'])&&exact(s.records,Object.keys(bounds))&&Object.entries(bounds).every(([k,max])=>int(s.records[k],max))&&(s.run===null||validRun(s.run)&&['arcade','cruise'].includes(s.run.mode))&&validCareer(s.career);
}
export function recordsFromState(s){const c=s?.career,b=c?.club;return{...v3.recordsFromState(s),license:Math.max(s?.records?.license||0,b?.licenses.reduce((sum,l)=>sum+l.medal,0)||0),trial:Math.max(s?.records?.trial||0,b?.ghosts.reduce((sum,g,i)=>sum+(g?trialMedal(TRACKS[i],g.time):0),0)||0),events:Math.max(s?.records?.events||0,b?.eventTitles||0)};}
export const mergeAllTime=(a={},b={})=>Object.fromEntries(Object.keys(bounds).map(k=>[k,Math.max(a[k]||0,b[k]||0)]));
export const canReplace=(previous,candidate)=>validState(candidate)&&(!previous||previous.version<=candidate.version);
export function migrateState(s){
 if(!validState(s))throw Error('Unsupported race log.');
 if(s.version===4)return {...structuredClone(s),records:recordsFromState(s)};
 const next=v3.migrateState(s);next.version=4;next.career.club=newClub();next.records=recordsFromState(next);return next;
}
export function mergeRecords(chosen,other){
 const a=migrateState(chosen),b=migrateState(other);a.records=mergeAllTime(recordsFromState(a),recordsFromState(b));
 a.career.club.ghosts=a.career.club.ghosts.map((g,i)=>{const h=b.career.club.ghosts[i];if(!g)return h;if(!h)return g;return h.time<g.time||h.time===g.time&&JSON.stringify(h)<JSON.stringify(g)?h:g;});
 return a;
}
