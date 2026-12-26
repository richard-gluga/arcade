import {guided} from './tutorial.js';
import { available, command, courseReason, researchStatus } from './core.js';
import { TECHS } from './content.js';

export const PRESETS = {
  balanced: { name: 'Balanced', icon: 'balance', cells: {support:2,shields:3,engines:2,workshop:2,weapons:2,lab:2,sensors:2} },
  explore: { name: 'Explore', icon: 'compass', cells: {support:2,engines:4,sensors:3,lab:3,shields:2,workshop:2,weapons:0} },
  battle: { name: 'Battle', icon: 'target', cells: {support:2,shields:4,weapons:4,engines:2,workshop:2,sensors:2,lab:0} },
  repair: { name: 'Repair', icon: 'repair', cells: {support:2,workshop:4,shields:3,engines:2,sensors:2,lab:1,weapons:0} },
};

// Budgeted commands preserve the same resource rules as manual allocation.
// Always reserve life support and an engineer before distributing optional cells.
export function powerPlan(s,id){
  const preset=PRESETS[id];if(!preset)return null;
  const plan=Object.fromEntries(Object.keys(preset.cells).map(k=>[k,0]));let budget=available(s);
  for(const key of ['support','support','workshop','shields','engines'])if(budget>0){plan[key]++;budget--;}
  for(const [key,target] of Object.entries(preset.cells))while(plan[key]<target&&budget>0){plan[key]++;budget--;}
  return plan;
}
export function applyPreset(s,id,emit){
  if(!s||s.status!=='playing'||guided(s))return false;const plan=powerPlan(s,id);if(!plan)return false;
  for(const [key,target] of Object.entries(plan))while(s.systems[key].power>target)command(s,'power',[key,-1],emit);
  for(const [key,target] of Object.entries(plan))while(s.systems[key].power<target)if(!command(s,'power',[key,1],emit))break;
  if(id==='repair'&&!s.hullRepair)command(s,'repair',null,emit);
  return true;
}
export function currentPreset(s){return Object.keys(PRESETS).find(id=>Object.entries(powerPlan(s,id)).every(([k,v])=>s.systems[k].power===v))||'custom';}
export function nearby(s){return s.nodes.filter(n=>n.known&&n.id!==s.location&&(!courseReason(s,n.id)||courseReason(s,n.id)==='Insufficient fuel — distill fuel in Engineering'||courseReason(s,n.id)==='Hostiles excluded by standing orders'));}
export function nextTech(s){return TECHS.filter(t=>!s.tech.includes(t.id)&&(!researchStatus({...s,research:null,data:99999},t.id)||s.research?.id===t.id));}

const paths={
 ship:'M3 15 10 5l11 7-11 7-7-4Zm7-10v14m0-7h11',
 compass:'m16 8-3 5-5 3 3-5 5-3M12 2v2m0 16v2M2 12h2m16 0h2',
 balance:'M4 7h16M4 17h16M8 4v6m8 4v6',
 target:'M12 2v4m0 12v4M2 12h4m12 0h4M8 8l8 8m0-8-8 8',
 repair:'m5 3 4 4-2 2-4-4a6 6 0 0 0 7 8l7 7a2 2 0 0 0 3-3l-7-7a6 6 0 0 0-8-7Z',
 shield:'m12 2 8 4v6c0 5-8 9-8 9s-8-4-8-9V6l8-4Zm-4 9 3 3 5-6',
 spark:'m12 2 2 7 8 3-8 2-2 8-3-8-7-2 7-3 3-7Z',
 crew:'M5 20v-3a7 7 0 0 1 14 0v3M8 6a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
 atom:'M4 4c4-4 20 12 16 16S0 8 4 4Zm16 0C16 0 0 16 4 20S24 8 20 4Z',
 fuel:'m14 2-9 12h6l-1 8 9-13h-6l1-7Z',
 crate:'m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 10 9-5M3 7l9 5v10M8 5l9 5',
 gate:'M4 20V9a8 8 0 0 1 16 0v11M8 20V9a4 4 0 0 1 8 0v11M1 20h22',
 signal:'M12 14v8M8 7a6 6 0 0 0 0 8m8-8a6 6 0 0 1 0 8M4 3a12 12 0 0 0 0 16M20 3a12 12 0 0 1 0 16',
 lab:'M9 2h6m-5 0v7l-6 10c-1 2 1 3 2 3h12c1 0 3-1 2-3L14 9V2M7 15h10',
 eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Zm7 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 log:'M5 3h14v18H5V3Zm4 5h6m-6 4h6m-6 4h4',
 settings:'M5 5h14v14H5V5m3-3v3m8-3v3M8 19v3m8-3v3M2 8h3m-3 8h3m14-8h3m-3 8h3',
 close:'m6 6 12 12M6 18 18 6',
 arrow:'M4 12h16m-6-6 6 6-6 6',
};
export function icon(name,cls=''){return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]||paths.spark}"/></svg>`;}
export const nodeIcon={haven:'gate',anomaly:'atom',resource:'crate',salvage:'ship',hostile:'target',signal:'signal',gate:'gate'};
export const techIcon={engineering:'repair',propulsion:'fuel',arsenal:'target',science:'lab',defense:'shield',biotics:'atom',phase:'spark',precursor:'signal'};
