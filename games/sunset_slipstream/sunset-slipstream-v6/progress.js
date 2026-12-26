import * as v5 from './sunset-slipstream-v5.js';
import {validDynamics} from './sunset-slipstream-club-save.js';
export const {legacyUpgrades,recordsFromState,mergeAllTime}=v5;
export function emptyState(){return {...v5.emptyState(),version:6};}
// Strip only explicitly validated handling fields for the frozen contract.
// Historical runs remain byte-for-byte intact on migration.
function previousRun(r){
 if(r?.handling!==2)return r;
 const {handling,dynamics,...base}=r;
 return ['arcade','cruise'].includes(r.mode)?base:{...base,dynamics};
}
export function validRun(r){
 if(r&&Object.hasOwn(r,'handling')&&(r.handling!==2||!validDynamics(r.dynamics)))return false;
 return v5.validRun(previousRun(r));
}
function previousCareer(c){return {...c,cup:c.cup?{...c.cup,run:previousRun(c.cup.run)}:c.cup,club:{...c.club,run:previousRun(c.club.run)}};}
function previous(s){return {...s,version:5,run:previousRun(s.run),career:previousCareer(s.career)};}
export function validCareer(c){return !!c?.club&&[c.cup?.run??null,c.club.run].every(r=>r===null||validRun(r))&&v5.validCareer(previousCareer(c));}
export function validState(s){return s?.version===6?!!s.career?.club&&(s.run===null||validRun(s.run))&&validCareer(s.career)&&v5.validState(previous(s)):v5.validState(s);}
export const canReplace=(a,b)=>validState(b)&&(!a||a.version<=b.version);
export function migrateState(s){if(!validState(s))throw Error('Unsupported race log.');return s.version===6?{...structuredClone(s),records:recordsFromState(s)}:{...v5.migrateState(s),version:6};}
export function mergeRecords(chosen,other){
 const a=migrateState(chosen),b=migrateState(other),merged=v5.mergeRecords(previous(a),previous(b));
 return {...merged,version:6,run:a.run,career:{...merged.career,cup:a.career.cup,club:{...merged.career.club,run:a.career.club.run}}};
}
