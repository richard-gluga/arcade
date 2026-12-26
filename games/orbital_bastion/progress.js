import {CAMPAIGN_WAVES,MAX_WAVE,MAX_SCORE,MAX_KILLS} from './orbital-endless.js';
import {MAX_SECTIONS,MAX_COORD,MAX_HULL,MAX_HULL_COST,HULL_TYPES,hullType,hullCapacity,connectedHull} from './orbital-hull.js';
import {TECH,TECHNOLOGIES,ADVANCED_IDS,THERMAL_IDS,SUPPORT_IDS,COLOSSAL_IDS,unlockedWeapons,researchFromLegacy} from './orbital-research.js';
import {validFootprints} from './orbital-footprints.js';
const exact=(v,keys)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const int=(v,max,min=0)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
const legacyTypes=['pulse','flak','rail','cryo','missile','beam'];
const types=['pulse','flak',...TECHNOLOGIES.filter(t=>t.weapon).map(t=>t.weapon)];
export function validResearch(r){
 if(!exact(r,['completed','active'])||!Array.isArray(r.completed)||r.completed.length>TECHNOLOGIES.length||new Set(r.completed).size!==r.completed.length||!r.completed.every(id=>typeof id==='string'&&Object.hasOwn(TECH,id)&&TECH[id].requires.every(p=>r.completed.includes(p))))return false;
 const j=r.active;return j===null||(exact(j,['id','remaining'])&&typeof j.id==='string'&&Object.hasOwn(TECH,j.id)&&!r.completed.includes(j.id)&&TECH[j.id].requires.every(p=>r.completed.includes(p))&&int(j.remaining,TECH[j.id].duration,1));
}
export {CAMPAIGN_WAVES};
export const emptyState=()=>({version:11,records:{score:0,waves:0},run:null});
export function validRun(r,version=11){
 if(!exact(r,['seed','wave','cleared','credits','score','kills','hull','planet','unlocked','modules','status',...(version>=2?['research']:[]),...(version>=6?['support']:[]),...(version>=9?['mode']:[]),...(version>=11?['difficulty']:[])])||!int(r.seed,4294967295,1)||!int(r.wave,version>=9?MAX_WAVE:99,1)||!int(r.cleared,version>=9?MAX_WAVE:99)||!int(r.credits,999999)||!int(r.score,version>=9?MAX_SCORE:10000000)||!int(r.kills,version>=9?MAX_KILLS:999999)||!int(r.hull,version>=10?MAX_HULL:version>=8?240+MAX_SECTIONS*32:1040)||!int(r.planet,100)||!['dock','won','lost'].includes(r.status))return false;
 if(version>=9&&!['campaign','endless'].includes(r.mode))return false;
 if(version>=11&&!['easy','normal','hard'].includes(r.difficulty))return false;
 if(!Array.isArray(r.unlocked)||r.unlocked.length>(version===1?6:types.length)||!r.unlocked.includes('pulse')||!r.unlocked.includes('flak')||!r.unlocked.every(t=>(version===1?legacyTypes:types).includes(t))||new Set(r.unlocked).size!==r.unlocked.length)return false;
 if(version>=2&&(!validResearch(r.research)||unlockedWeapons(r.research).length!==r.unlocked.length||!unlockedWeapons(r.research).every(t=>r.unlocked.includes(t))))return false;
 if(version===2&&(r.research.completed.some(id=>ADVANCED_IDS.includes(id))||ADVANCED_IDS.includes(r.research.active?.id)))return false;
 if(version<4&&(r.research?.completed.some(id=>THERMAL_IDS.includes(id))||THERMAL_IDS.includes(r.research?.active?.id)||r.unlocked.includes('cooler')))return false;
 if(version<6&&(r.research?.completed.some(id=>SUPPORT_IDS.includes(id))||SUPPORT_IDS.includes(r.research?.active?.id)))return false;
 if(version<7&&(r.research?.completed.some(id=>COLOSSAL_IDS.includes(id))||COLOSSAL_IDS.includes(r.research?.active?.id)))return false;
 if(version>=6&&(!exact(r.support,['wing','repair','shield'])||!int(r.support.wing,110000)||!int(r.support.repair,105000)||!int(r.support.shield,90000)||Object.keys(r.support).some(id=>r.support[id]>0&&!r.research.completed.includes(id+'_dispatch'))))return false;
 if(!Array.isArray(r.modules)||r.modules.length<5||r.modules.length>(version>=8?MAX_SECTIONS:25)||!r.modules.every(m=>exact(m,['x','y','type','level','aim',...(version>=10&&m&&Object.hasOwn(m,'hullType')?['hullType']:[]),...(version>=10&&m&&Object.hasOwn(m,'hullCost')?['hullCost']:[])])&&(!Object.hasOwn(m,'hullType')||typeof m.hullType==='string'&&Object.hasOwn(HULL_TYPES,m.hullType))&&(!Object.hasOwn(m,'hullCost')||int(m.hullCost,MAX_HULL_COST))&&(m.type!=='core'||hullType(m)==='deck')&&int(m.x,version>=8?MAX_COORD:4,version>=8?-MAX_COORD:-4)&&int(m.y,version>=8?MAX_COORD:2,version>=8?-MAX_COORD:-2)&&['first','strong','weak'].includes(m.aim)&&(m.type===null?m.level===0:m.type==='core'?m.level===1&&m.x===0&&m.y===0:r.unlocked.includes(m.type)&&int(m.level,3,1))))return false;
 if(new Set(r.modules.map(m=>m.x+','+m.y)).size!==r.modules.length||r.modules.filter(m=>m.type==='core').length!==1||r.hull>hullCapacity(r))return false;
 if(!validFootprints(r))return false;
 if(!connectedHull(r.modules))return false;
 const previous=r.cleared===r.wave-1||(version>=9&&r.wave===MAX_WAVE&&r.cleared===MAX_WAVE);
 if(r.status==='dock'&&(!previous||r.hull===0||r.planet===0))return false;
 if(r.status==='won'&&(!(version>=9?[CAMPAIGN_WAVES]:version<5?[20,99]:[CAMPAIGN_WAVES,99]).includes(r.wave)||(version>=9&&r.mode!=='campaign')||r.cleared!==r.wave||r.hull===0||r.planet===0))return false;
 return r.status!=='lost'||(previous&&(r.hull===0||r.planet===0));
}
export const validState=s=>exact(s,['version','records','run'])&&[1,2,3,4,5,6,7,8,9,10,11].includes(s.version)&&exact(s.records,['score','waves'])&&int(s.records.score,s.version>=9?MAX_SCORE:10000000)&&int(s.records.waves,s.version>=9?MAX_WAVE:99)&&(s.run===null||validRun(s.run,s.version));
export function migrateState(s){if(!validState(s))throw Error('Unsupported Orbital Bastion save.');const next=structuredClone(s);if(next.version===1){if(next.run){next.run.research=researchFromLegacy(next.run.unlocked);next.run.unlocked=unlockedWeapons(next.run.research);}}if(next.version<5&&next.run?.status==='won'&&next.run.wave===20){next.run.status='dock';next.run.wave=21;}if(next.version<6&&next.run)next.run.support={wing:0,repair:0,shield:0};if(next.version<9&&next.run){next.run.mode='campaign';if(next.run.status==='won'&&next.run.wave===99){next.run.status='dock';next.run.wave=100;}}if(next.version<11&&next.run)next.run.difficulty='normal';next.version=11;return next;}
export const canReplace=(a,b)=>validState(b)&&(!a||a.version<=b.version);
export const recordsFromState=s=>({score:Math.max(s?.records.score||0,s?.run?.score||0),waves:Math.max(s?.records.waves||0,s?.run?.cleared||0)});
export const mergeAllTime=(a={},b={})=>({score:Math.max(a.score||0,b.score||0),waves:Math.max(a.waves||0,b.waves||0)});
export function mergeRecords(chosen,other){if(!validState(chosen)||!validState(other))throw Error('Unsupported Orbital Bastion save.');return {...migrateState(chosen),records:mergeAllTime(recordsFromState(chosen),recordsFromState(other))};}
