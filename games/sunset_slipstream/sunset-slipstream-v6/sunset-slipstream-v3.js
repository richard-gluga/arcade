import * as legacy from './sunset-slipstream-legacy.js';
import {MONEY_LIMIT,emptyCareer} from './sunset-slipstream-tracks.js';
import {newGarage,validGarage,validBuild,garageCost,selectedBuild,sameBuild,vehicleSpec} from './sunset-slipstream-garage-v3.js';
const exact=(v,keys)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const num=(v,lo,hi)=>Number.isFinite(v)&&v>=lo&&v<=hi;
const int=(v,hi)=>Number.isSafeInteger(v)&&v>=0&&v<=hi;
const permutation=v=>Array.isArray(v)&&v.length===6&&v.every(n=>int(n,5))&&new Set(v).size===6;
const keys=['arcade','overtakes','earnings','titles'];
export const legacyUpgrades=b=>Object.fromEntries(['engine','gearbox','nitro'].map(k=>[k,b.fitted[k]]));
export function emptyState(){const c=emptyCareer();delete c.upgrades;c.garage=newGarage();return{version:3,records:{arcade:0,overtakes:0,earnings:0,titles:0},run:null,career:c};}
export function validRun(r){
 if(!r?.vehicle)return legacy.validRun(r);
 if(r.mode!=='career'||!validBuild(r.vehicle)||!exact(r.dynamics,['steer','lateral','yaw','spool','slip','spin','lock']))return false;
 const d=r.dynamics;if(!num(d.steer,-1,1)||!num(d.lateral,-8,8)||!num(d.yaw,-2,2)||!['spool','slip','spin','lock'].every(k=>num(d[k],0,1)))return false;
 const {vehicle,dynamics,...base}=r,upgrades=legacyUpgrades(vehicle);
 if(!exact(r.upgrades,Object.keys(upgrades))||Object.keys(upgrades).some(k=>upgrades[k]!==r.upgrades[k])||!num(r.speed,0,vehicleSpec(vehicle).top*12600/9800+.00001))return false;
 base.speed=Math.min(base.speed,12600*(1+base.upgrades.gearbox*.03));
 return legacy.validRun(base);
}
export function validCareer(c){
 if(!exact(c,['wallet','earnings','titles','unlocked','medals','garage','cup'])||!int(c.wallet,MONEY_LIMIT)||!int(c.earnings,MONEY_LIMIT)||!int(c.titles,9999)||!int(c.unlocked,2)||!validGarage(c.garage)||!Array.isArray(c.medals)||c.medals.length!==3||!c.medals.every(n=>int(n,6)))return false;
 if(c.wallet!==c.earnings-garageCost(c.garage)||c.unlocked>=1&&!(c.medals[0]>=1&&c.medals[0]<=3)||c.unlocked>=2&&!(c.medals[1]>=1&&c.medals[1]<=3))return false;
 const cup=c.cup;if(cup===null)return true;
 if(!exact(cup,['id','results','run','paid'])||!int(cup.id,c.unlocked)||!Array.isArray(cup.results)||cup.results.length>3||cup.paid!==(cup.results.length===3)||!cup.results.every(r=>exact(r,['order','time','retired'])&&permutation(r.order)&&typeof r.retired==='boolean'&&(r.retired?r.time===null&&r.order[5]===0:num(r.time,.000001,901))))return false;
 const r=cup.run;if(r===null)return cup.results.length===0;
 if(!validRun(r)||r.mode!=='career'||r.cup!==cup.id)return false;
 if(!r.settled){const build=selectedBuild(c);return r.round===cup.results.length&&(r.vehicle?sameBuild(r.vehicle,build):build.car===0&&Object.keys(r.upgrades).every(k=>build.fitted[k]===r.upgrades[k]));}
 const result=cup.results[r.round];return cup.results.length===r.round+1&&result.time===r.finish&&result.retired===(r.status==='lost')&&result.order.every((id,i)=>id===r.order[i]);
}
export function validState(s){
 if(s?.version!==3)return legacy.validState(s);
 return exact(s,['version','records','run','career'])&&exact(s.records,keys)&&int(s.records.arcade,9999999)&&int(s.records.overtakes,9999)&&int(s.records.earnings,MONEY_LIMIT)&&int(s.records.titles,9999)&&(s.run===null||legacy.validRun(s.run)&&s.run.mode!=='career')&&validCareer(s.career);
}
export const recordsFromState=legacy.recordsFromState;
export const mergeAllTime=legacy.mergeAllTime;
export const canReplace=(previous,candidate)=>validState(candidate)&&(!previous||previous.version<=candidate.version);
export function migrateState(s){
 if(!validState(s))throw Error('Unsupported race log.');
 const next=structuredClone(s);next.records=recordsFromState(s);
 if(s.version===1)next.career=emptyState().career;
 else if(s.version===2){const old=next.career.upgrades;delete next.career.upgrades;next.career.garage=newGarage();const starter=next.career.garage.cars[0];for(const k of Object.keys(old))starter.parts[k]=starter.fitted[k]=old[k];}
 next.version=3;return next;
}
export const mergeRecords=(chosen,other)=>({...migrateState(chosen),records:mergeAllTime(recordsFromState(chosen),recordsFromState(other))});
