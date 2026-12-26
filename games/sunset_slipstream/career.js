import {recordRivals} from './club.js';
import {selectedBuild,buyPart} from './sunset-slipstream-garage.js';
import {newCareerRun} from './core.js';
import {CUPS,TRACKS,UPGRADES,MONEY_LIMIT,racePrize,cupPrize,standings,careerPrize,DIFFICULTIES} from './sunset-slipstream-tracks.js';
export {CUPS,TRACKS,UPGRADES,racePrize,cupPrize,standings,careerPrize,DIFFICULTIES};
export function enterCup(career,id){
  if(!Number.isInteger(id)||!CUPS[id]||id>career.unlocked||career.cup&&!career.cup.paid)return false;
  career.cup={id,results:[],run:null,paid:false};return true;
}
export function launchRound(career){
  const cup=career.cup;
  if(!cup||cup.paid||cup.results.length>=CUPS[cup.id].tracks.length||cup.run&&!cup.run.settled)return null;
  cup.run=newCareerRun(cup.id,cup.results.length,selectedBuild(career),career.difficulty);return cup.run;
}
export const buyUpgrade=(career,key)=>buyPart(career,key);
function credit(career,amount){const award=Math.min(amount,MONEY_LIMIT-career.earnings);career.earnings+=award;career.wallet=Math.min(MONEY_LIMIT,career.wallet+award);return award;}
export function settleRace(career){
  const cup=career.cup,r=cup?.run;
  if(!r||r.status==='racing'||r.settled||r.round!==cup.results.length||r.order.length!==6)return null;
  recordRivals(career.club,r);
  const place=r.order.indexOf(0)+1,prize=r.status==='won'?careerPrize(r,place):0;
  cup.results.push({order:[...r.order],time:r.finish,retired:r.status==='lost'});r.settled=true;
  const receipt={place,race:credit(career,prize),bonus:0,overall:null,unlocked:false};
  if(cup.results.length===CUPS[cup.id].tracks.length&&!cup.paid){
    const overall=standings(cup.results).findIndex(d=>d.id===0)+1;receipt.overall=overall;
    receipt.bonus=credit(career,cupPrize(cup.id,overall));cup.paid=true;
    career.medals[cup.id]=career.medals[cup.id]?Math.min(career.medals[cup.id],overall):overall;
    if(overall===1)career.titles=Math.min(9999,career.titles+1);
    if(overall<=3&&cup.id<CUPS.length-1&&career.unlocked<cup.id+1){career.unlocked=cup.id+1;receipt.unlocked=true;}
  }
  return receipt;
}

export function setDifficulty(c,id){if(!Object.hasOwn(DIFFICULTIES,id)||c.difficulty===id)return false;c.difficulty=id;return true;}

// New championships honor podiums already earned in an older catalogue.
// This changes only access: it never settles a race or grants another reward.
export function restoreCareerUnlocks(c){const first=c.medals.findIndex(p=>p<1||p>3),earned=Math.min(CUPS.length-1,first<0?c.medals.length:first);if(earned<=c.unlocked)return false;c.unlocked=earned;return true;}
