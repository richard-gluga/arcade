import {newClubRun,retireRace} from './core.js';
import {CARS,expandBuild,newBuild,selectedBuild,buildLocked} from './sunset-slipstream-garage.js';
import {TRACKS,standings,MONEY_LIMIT} from './sunset-slipstream-tracks.js';
import {LICENSES,EVENTS,RIVALS,GHOST_STEPS,licenseMedal,licenseValue,licenseReward,trialMedal,duelPassed,entryReason} from './sunset-slipstream-club.js';
const credit=(c,n)=>{const amount=Math.max(0,Math.min(MONEY_LIMIT-c.earnings,Math.round(n)));c.earnings+=amount;c.wallet+=amount;return amount;};
export const clubBusy=c=>!!c.club.run&&!c.club.run.activity.settled;
export function launchClub(c,mode,id){
 if(clubBusy(c)||!['license','trial','event','duel'].includes(mode)||!Number.isInteger(id)||id<0||id>=({license:6,trial:TRACKS.length,event:4,duel:5}[mode]))return null;
 let round=0;
 if(mode==='event'){
  if(entryReason(id,selectedBuild(c)))return null;
  if(c.club.event&&!c.club.event.paid&&c.club.event.id!==id)return null;
  if(!c.club.event||c.club.event.paid)c.club.event={id,results:[],paid:false};
  round=c.club.event.results.length;
 }
 c.club.run=newClubRun(mode,id,selectedBuild(c),round);return c.club.run;
}
export function retireClub(c){const r=c.club.run;if(!r||r.status!=='racing'||r.activity.settled)return false;if(r.rivals)retireRace(r);else{r.status='lost';r.finish=null;}return true;}
export function recordRivals(club,r){
 if(!club||!r.order?.length)return;
 const place=r.order.indexOf(0);
 for(const car of r.rivals){const record=club.rivals[car.id-1],win=r.status==='won'&&place<r.order.indexOf(car.id);record[win?'wins':'losses']=Math.min(9999,record[win?'wins':'losses']+1);record.streak=win?Math.min(99,record.streak+1):0;record.best=Math.max(record.best,record.streak);}
}
export function settleClub(c){
 const club=c.club,r=club.run,a=r?.activity;if(!r||r.status==='racing'||a.settled)return null;
 let payout=0,newGhost=false,prizeCars=[],sectorDeltas=null;a.settled=true;
 if(r.mode==='license'){
  a.medal=licenseMedal(a.id,r);const record=club.licenses[a.id],value=licenseValue(a.id,r);
  if(a.medal){record.best=record.best===null?value:a.id>=4?Math.max(value,record.best):Math.min(value,record.best);if(a.medal>record.medal){payout+=credit(c,licenseReward(a.medal)-licenseReward(record.medal));record.medal=a.medal;}}
  for(const [medal,car]of [[1,2],[3,7]])if(club.licenses.every(l=>l.medal>=medal)&&!club.prizeCars.includes(car)){
   if(c.garage.cars[car])c.wallet+=CARS[car].price;else c.garage.cars[car]=newBuild(car);
   club.prizeCars.push(car);prizeCars.push(car);
  }
 }else if(r.mode==='trial'&&r.status==='won'){
  const ghost={time:Math.round(r.finish*1000),build:structuredClone(r.vehicle),samples:structuredClone(a.capture),splits:[...a.splits]};
  const previous=club.ghosts[r.track];if(previous){const old=[...previous.splits,previous.time],now=[...ghost.splits,ghost.time];sectorDeltas=now.map((n,i)=>(n-(i?now[i-1]:0))-(old[i]-(i?old[i-1]:0)));}
  a.medal=trialMedal(TRACKS[r.track],ghost.time);if(!club.ghosts[r.track]||ghost.time<club.ghosts[r.track].time){club.ghosts[r.track]=ghost;newGhost=true;}
 }else if(r.mode==='duel'){
  recordRivals(club,r);if(duelPassed(r)){a.medal=3;payout+=credit(c,RIVALS[a.id].prize);}
 }else if(r.mode==='event'){
  const e=club.event,def=EVENTS[a.id];if(!e||e.id!==a.id||e.results.length!==a.round)throw Error('Championship round mismatch.');
  recordRivals(club,r);const place=r.order.indexOf(0)+1;a.medal=r.status==='won'&&place<=3?4-place:0;
  if(a.medal)payout+=credit(c,def.prize*[1,.6,.3][place-1]);
  e.results.push({order:[...r.order],time:r.finish,retired:r.status==='lost'});
  if(e.results.length===3){e.paid=true;const overall=standings(e.results).findIndex(d=>d.id===0)+1;club.eventBests[e.id]=club.eventBests[e.id]?Math.min(club.eventBests[e.id],overall):overall;if(overall===1)club.eventTitles=Math.min(9999,club.eventTitles+1);if(overall<=3)payout+=credit(c,def.bonus*[1,.6,.3][overall-1]);}
 }
 a.payout=payout;return{payout,medal:a.medal,newGhost,prizeCars,sectorDeltas};
}
export function abandonEvent(c){if(!c.club.event||c.club.event.paid||clubBusy(c))return false;c.club.event=null;if(c.club.run?.mode==='event')c.club.run=null;return true;}
export function ghostAt(ghost,time,track){
 if(!ghost)return null;const ms=time*1000,s=ghost.samples;if(ms>s.at(-1).t)return null;
 let lo=0,hi=s.length-1;while(hi-lo>1){const mid=(lo+hi)>>1;if(s[mid].t<=ms)lo=mid;else hi=mid;}
 const f=Math.max(0,Math.min(1,(ms-s[lo].t)/Math.max(1,s[hi].t-s[lo].t)));
 return{distance:(lo+f)*TRACKS[track].length/GHOST_STEPS,x:(s[lo].x+(s[hi].x-s[lo].x)*f)/1000};
}
export function ghostTimeAt(ghost,distance,track){if(!ghost)return null;const n=Math.max(0,Math.min(GHOST_STEPS,distance/TRACKS[track].length*GHOST_STEPS)),i=Math.min(GHOST_STEPS-1,Math.floor(n)),f=n-i;return (ghost.samples[i].t+(ghost.samples[i+1].t-ghost.samples[i].t)*f)/1000;}
export function ghostSetupReason(c,id){const g=c.club.ghosts[id],b=g&&c.garage.cars[g.build.car];return buildLocked(c)?'Finish or retire your saved races first':!g?'Set a lap first':!b?'Buy this ghost’s car in the dealership':Object.keys(g.build.fitted).some(k=>g.build.fitted[k]>b.parts[k])?'Buy the parts fitted to this ghost':'';}
export function loadGhostSetup(c,id){if(ghostSetupReason(c,id))return false;const g=c.club.ghosts[id],b=c.garage.cars[g.build.car];if(c.garage.selected===g.build.car&&['fitted','tune'].every(key=>Object.keys(b[key]).every(k=>(b[key][k]??0)===(g.build[key][k]??0))))return false;c.garage.selected=g.build.car;b.fitted={...expandBuild(g.build).fitted};b.tune={...g.build.tune};return true;}
