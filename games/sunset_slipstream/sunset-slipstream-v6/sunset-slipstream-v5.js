import * as v4 from './sunset-slipstream-v4.js';
import {validSetups} from './sunset-slipstream-setups.js';
export const {validRun,legacyUpgrades,recordsFromState,mergeAllTime}=v4;
export function emptyState(){const s=v4.emptyState();s.version=5;s.career.setups=[];return s;}
function previous(s){const {setups,...career}=s.career;return {...s,version:4,career};}
export function validCareer(c){if(!c||!validSetups(c))return false;const {setups,...old}=c;return v4.validCareer(old);}
export function validState(s){return s?.version===5?!!s.career&&validSetups(s.career)&&v4.validState(previous(s)):v4.validState(s);}
export const canReplace=(a,b)=>validState(b)&&(!a||a.version<=b.version);
export function migrateState(s){if(!validState(s))throw Error('Unsupported race log.');if(s.version===5)return {...structuredClone(s),records:recordsFromState(s)};const next=v4.migrateState(s);next.version=5;next.career.setups=[];return next;}
export function mergeRecords(chosen,other){const a=migrateState(chosen),b=migrateState(other),merged=v4.mergeRecords(previous(a),previous(b));return {...merged,version:5,career:{...merged.career,setups:a.career.setups}};}
