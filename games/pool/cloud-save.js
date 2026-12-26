import {pool} from './save-contract.js';

export const summary=s=>s?`${s.progress.profile.name} · ${s.progress.career.wins} wins · ${s.progress.career.titles} titles · $${s.progress.career.earnings.toLocaleString()} prizes${s.progress.tournament?' · tournament in progress':''}`:'A fresh Pool career';
export const formatBest=r=>r.wins||r.titles||r.earnings?`${r.wins??0} career wins · ${r.titles??0} titles · $${(r.earnings??0).toLocaleString()} career prizes`:'';

// Game adapter only: the shared SDK owns identity, queues, conflicts and reset CAS.
export function createPoolProgress({createGameSaves,legacy,onIdentity,onApply,onStatus}){
  let records={},pending=Promise.resolve(),resetting=false,unsupported=false,seed=null,legacyAvailable=true,raw;
  try{raw=legacy.getItem('baize-career-v1');}catch{legacyAvailable=false;}
  try{if(raw)seed=pool.checkpoint(JSON.parse(raw));}catch{unsupported=true;}
  const accept=snapshot=>{records=snapshot?.records??{};};
  const saves=createGameSaves({gameId:'pool',schemaVersion:1,validate:pool.validState,merge:pool.mergeRecords,
    onIdentity(state){
      if(state.loading)records={};else accept(state.snapshot);
      if(!state.loading&&!state.uid&&unsupported){
        saves.blocked=true;
        queueMicrotask(()=>{if(!saves.uid&&saves.blocked)saves.status('unsupported');});
      }
      onIdentity(state);
    },
    onApply(snapshot){accept(snapshot);onApply(snapshot);},onStatus,
  });
  return{
    saves,
    async open(){
      await saves.open(seed);
      if(unsupported&&!saves.uid){saves.blocked=true;saves.status('unsupported');}
    },
    checkpoint(progress){
      if(resetting||!saves.ready||saves.blocked)return false;
      const snapshot=pool.checkpoint(progress);snapshot.records=pool.mergeAllTime(records,snapshot.records);
      records=snapshot.records;
      // Only guest play updates the old key; each account lives in its own SDK cache.
      if(!saves.uid&&legacyAvailable){
        try{legacy.setItem('baize-career-v1',JSON.stringify(snapshot.progress));}
        catch(error){if(['SecurityError','QuotaExceededError'].includes(error.name))legacyAvailable=false;else throw error;}
      }
      pending=saves.stage(snapshot);void pending.catch(()=>{});return pending;
    },
    async flush(){await pending;await saves.flush();},
    async reset(){
      if(resetting||!saves.ready||saves.blocked)throw new Error('Finish opening your save before resetting.');
      resetting=true;const epoch=saves.epoch,uid=saves.uid;
      const check=()=>{if(epoch!==saves.epoch||uid!==saves.uid)throw new Error('Account changed during reset.');};
      await pending;check();await saves.reset();check();
      if(!uid)legacy.reset();
      // Stay suspended until the shared menu's mandatory reload, even after failure.
    },
  };
}
