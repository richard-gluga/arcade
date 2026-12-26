const exact=(v,keys)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const integer=(v,max)=>Number.isSafeInteger(v)&&v>=0&&v<=max;
const time=v=>v===null||integer(v,3_600_000)&&v>0;
// Envelope schema 1 stays stable; profile 5 adds seven resettable discoveries.
const stages=[['best','rings','bestTimeMs'],['crystalBest','crystalRings','crystalTimeMs'],['citadelBest','citadelRings','citadelTimeMs'],['auroraBest','auroraRings','auroraTimeMs'],['cinderBest','cinderRings','cinderTimeMs'],['orbitBest','orbitRings','orbitTimeMs']];
export const emptyState=()=>({version:5,emeralds:0,records:Object.fromEntries(stages.flatMap(([best,rings])=>[[best,0],[rings,0]])),...Object.fromEntries(stages.map(([, ,t])=>[t,null]))});
export function validState(s){
 if(!s||![1,2,3,4,5].includes(s.version))return false;
 const fields=stages.slice(0,s.version>=4?6:s.version);
 return exact(s,['version','records',...fields.map(f=>f[2]),...(s.version===5?['emeralds']:[])])&&(s.version!==5||integer(s.emeralds,127))&&exact(s.records,fields.flatMap(f=>f.slice(0,2)))&&fields.every(([best,rings,t])=>integer(s.records[best],1_000_000)&&integer(s.records[rings],10_000)&&time(s[t]));
}
export function normalize(s){if(!validState(s))throw Error('Unsupported Emerald Rush records.');return{...emptyState(),...s,version:5,records:{...emptyState().records,...s.records}};}
export const recordsFromState=s=>({...normalize(s).records});
export const mergeAllTime=(a={},b={})=>Object.fromEntries(Object.keys(emptyState().records).map(k=>[k,Math.max(a[k]??0,b[k]??0)]));
export const canReplace=(previous,next)=>!previous||previous.version<=next.version;
const fastest=(a,b)=>a&&b?Math.min(a,b):a||b;
export function mergeRecords(a,b){a=normalize(a);b=normalize(b);return{version:5,emeralds:a.emeralds|b.emeralds,records:mergeAllTime(a.records,b.records),...Object.fromEntries(stages.map(([, ,t])=>[t,fastest(a[t],b[t])]))};}
