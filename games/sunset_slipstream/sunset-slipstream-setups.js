import {CARS,selectedBuild,validBuild,buildLocked} from './sunset-slipstream-garage.js';
const exact=(v,keys)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
export const cleanSetupName=value=>String(value).normalize('NFKC').replace(/[^\p{L}\p{N} ._'-]/gu,'').trim().slice(0,24).trim();
export function validSetups(c){return Array.isArray(c.setups)&&c.setups.length<=CARS.length*3&&new Set(c.setups.map(s=>s?.car+':'+s?.slot)).size===c.setups.length&&c.setups.every(s=>exact(s,['car','slot','name','fitted','tune'])&&Number.isInteger(s.car)&&s.car>=0&&s.car<CARS.length&&Number.isInteger(s.slot)&&s.slot>=0&&s.slot<3&&typeof s.name==='string'&&s.name.length>0&&cleanSetupName(s.name)===s.name&&!!c.garage?.cars[s.car]&&validBuild({...c.garage.cars[s.car],fitted:s.fitted,tune:s.tune}));}
export function saveSetup(c,slot,name,tune=selectedBuild(c).tune){
 if(buildLocked(c)||!Number.isInteger(slot)||slot<0||slot>2)return false;
 const b=selectedBuild(c),label=cleanSetupName(name);if(!label||!validBuild({...b,tune}))return false;
 const entry={car:b.car,slot,name:label,fitted:{...b.fitted},tune:{...tune}},i=c.setups.findIndex(s=>s.car===b.car&&s.slot===slot);
 if(i>=0&&JSON.stringify(c.setups[i])===JSON.stringify(entry))return false;
 if(i<0)c.setups.push(entry);else c.setups[i]=entry;return true;
}
export function loadSetup(c,slot){if(buildLocked(c))return false;const b=selectedBuild(c),s=c.setups.find(s=>s.car===b.car&&s.slot===slot);if(!s||!validBuild({...b,fitted:s.fitted,tune:s.tune})||JSON.stringify([b.fitted,b.tune])===JSON.stringify([s.fitted,s.tune]))return false;b.fitted={...s.fitted};b.tune={...s.tune};return true;}
export function deleteSetup(c,slot){if(buildLocked(c))return false;const i=c.setups.findIndex(s=>s.car===c.garage.selected&&s.slot===slot);if(i<0)return false;c.setups.splice(i,1);return true;}
