import {bastion} from './save-contract.js';
import {MAPS} from './catalog.js';
export const summary=s=>s?.run?`${MAPS[s.run.map]?.name??'Expedition'} · ${s.run.wave}/16 waves · ${s.run.towers.length} towers · ${s.run.research.length} discoveries`:'A fresh expedition';
export const formatBest=r=>Object.entries(MAPS).filter(([id])=>r[id]>0).map(([id,m])=>`${m.name}: ${r[id].toLocaleString()}`).join(' · ');
export function createProgress({createGameSaves,onIdentity,onApply,onStatus}){
  let records={},pending=Promise.resolve(),resetting=false;
  const saves=createGameSaves({gameId:'aether-bastion',schemaVersion:1,validate:bastion.validState,merge:bastion.mergeRecords,
    onIdentity(state){records=state.loading?{}:state.snapshot?.records??{};onIdentity(state);},
    onApply(snapshot){records=snapshot?.records??{};onApply(snapshot);},onStatus});
  return {saves,open:()=>saves.open(null),
    checkpoint(value){if(resetting||!saves.ready||saves.blocked)return false;const state=bastion.checkpoint(value,records);records=state.records;pending=saves.stage(state);void pending.catch(()=>{});return pending;},
    async flush(){await pending;await saves.flush();},
    async reset(){if(resetting||!saves.ready||saves.blocked)throw Error('Finish opening your save first.');resetting=true;const epoch=saves.epoch,uid=saves.uid;await pending;if(epoch!==saves.epoch||uid!==saves.uid)throw Error('Account changed during reset.');await saves.reset();},
  };
}
