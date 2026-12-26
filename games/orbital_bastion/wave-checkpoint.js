import {TECH} from './orbital-research.js';
// Active and completed projects have the same paid value. Completion therefore
// never charges twice, and canceling a mid-wave purchase reverses its exact cost.
const researchInvestment=run=>run.research.completed.reduce((sum,id)=>sum+TECH[id].cost,0)+(run.research.active?TECH[run.research.active.id].cost:0);

// Retain research and its net cost while rolling back unspent combat salvage.
// Clamp only the final snapshot: temporarily spending more than launch credits
// must not turn a later cancel/refund into newly manufactured checkpoint money.
export function hasWaveCheckpoint(run,entry){
 return !!run&&!!entry&&['battle','lost'].includes(run.status)&&entry.status==='dock'&&entry.hull>0&&entry.planet>0&&
  ['seed','wave','cleared','mode','difficulty'].every(key=>run[key]===entry[key]);
}
export function waveCheckpoint(run,entry){
 if(!hasWaveCheckpoint(run,entry))return null;
 // A refund can hit the credit ceiling. Never restore more than the actual
 // balance after a replacement purchase has spent those capped credits.
 const credits=Math.max(0,Math.min(run.credits,999999,entry.credits+researchInvestment(entry)-researchInvestment(run)));
 return structuredClone({...entry,credits,research:run.research,unlocked:run.unlocked});
}
