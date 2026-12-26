import {validWorld,validProgress,mergeProgress,mergeAllTime,emptyRecords} from './contract.js';
export const AUTOSAVE_MS=60000;
export const statusLabel=s=>({loading:'Checking saves…',local:'Saved on this device',synced:'Cloud saved',queued:'Saved locally · cloud pending',sending:'Saving to cloud…',offline:'Saved locally · offline',unverified:'Saved locally · verify email for cloud',choice:'Choose a save to continue',conflict:'Save conflict · choose a version',unsupported:'Newer save · update required',error:'Cloud unavailable · check account','storage-error':'Device storage failed · keep this tab open','session-only':'Session only · keep this tab open'}[s?.kind]||'Not saved yet');
export class WorldSaves{
 constructor(sdk,{onChange=()=>{},onIdentity=()=>{},isPlaying=()=>false,sample=()=>null}={}){
  this.sdk=sdk;this.onChange=onChange;this.onIdentity=onIdentity;this.isPlaying=isPlaying;this.progress={version:1,activeSlot:1,records:emptyRecords()};this.worlds=Array(5).fill(null);this.clients=[];this.opened=false;this.busy=false;this.removing=null;this.writes=new Set();this.requests=Promise.resolve();
  const make=(index)=>sdk.createGameSaves({gameId:'wildwood',slotId:index<0?'progress':`world-${index+1}`,schemaVersion:1,validate:index<0?validProgress:validWorld,merge:index<0?mergeProgress:(chosen)=>chosen,
    onIdentity:s=>{if(s.loading){this.opened=false;if(index<0)this.progress={version:1,activeSlot:1,records:emptyRecords()};else this.worlds[index]=null;this.onIdentity(s);}else this.apply(index,s.snapshot);this.notify();},
    onApply:s=>{this.apply(index,s);this.onChange({applied:index});},onStatus:s=>{this.notify();}
  });
  this.meta=make(-1);for(let n=0;n<5;n++)this.clients.push(make(n));
  // Six slots share the account quota document. Serialize their SDK transports
  // to avoid a burst of competing transactions on sign-in or reconnect.
  for(const client of [this.meta,...this.clients]){const transport=client.transport;client.transport=(...args)=>{const request=this.requests.catch(()=>{}).then(()=>transport(...args));this.requests=request;return request;};}
  this.scores=sdk.createGameScores({saves:this.meta,isPlaying:()=>this.ready&&isPlaying(),sample:()=>this.ready?sample():null});
 }
 get ready(){const all=[this.meta,...this.clients],uid=this.meta.auth.currentUser()?.uid||null;return this.opened&&all.every(c=>c.ready&&c.uid===uid);}
 get selected(){return this.progress.activeSlot-1;}
 get current(){return this.clients[this.selected];}
 apply(index,s){if(index<0)this.progress=s?structuredClone(s):{version:1,activeSlot:1,records:emptyRecords()};else this.worlds[index]=s?structuredClone(s):null;}
 deleting(slot){return !!this.clients[slot]?.row.flight?.reset;}
 clearWorld(slot){if(this.worlds[slot]!==null){this.worlds[slot]=null;this.onChange({applied:slot});}}
 notify(){if(this.meta&&this.clients.length===5&&[this.meta,...this.clients].every(c=>c.ready&&c.uid===(this.meta.auth.currentUser()?.uid||null))){this.opened=true;this.clients.forEach((c,i)=>{if(c.row.snapshot===null&&(this.deleting(i)||c.row.baseline?.deleted))this.clearWorld(i);});}this.onChange({});}
 async open(){await Promise.all([this.meta,...this.clients].map(c=>c.open()));this.opened=true;this.notify();}
 checkpoint(world,options={}){
  if(this.removing!==null||this.deleting(this.selected))return Promise.reject(Error('Wait for world deletion to finish before saving.'));
  const work=this.writeCheckpoint(world,options);this.writes.add(work);return work.finally(()=>this.writes.delete(work));
 }
 async writeCheckpoint(world,{immediate=false}={}){
  if(!world)return false;if(!this.ready)throw Error('Your account is changing. Wait before saving.');
  const slot=this.selected,client=this.clients[slot],epoch=client.epoch,uid=client.uid,snapshot=world.snapshot();
  await this.scores.checkpoint({immediate});
  if(!await client.stage(snapshot,{immediate}))throw Error('This save is protected. Resolve its save status before continuing.');
  if(client.epoch!==epoch||client.uid!==uid||this.meta.uid!==uid||(this.meta.auth.currentUser()?.uid||null)!==uid)throw Error('Your account changed while saving.');
  // A selection response may arrive while IndexedDB finishes. The checkpoint
  // still belongs to the captured slot; retain it even if another slot is selected.
  this.worlds[slot]=snapshot;world.dirty=false;
  this.progress={...this.progress,records:mergeAllTime(this.progress.records,snapshot.records)};
  if(!this.meta.blocked&&!this.meta.row.conflict)await this.meta.stage(this.progress,{immediate});
  this.notify();return true;
 }
 async switchTo(slot,world,newState=null){
  if(this.busy)throw Error('A world is already being saved.');if(!Number.isInteger(slot)||slot<0||slot>4)throw Error('Choose one of five world slots.');
  if(!this.ready)throw Error('Please wait for your saves to load.');
  const target=this.clients[slot];if(this.deleting(slot))throw Error('This world’s deletion is still pending. Reconnect before reusing its slot.');if(target.blocked||target.row.conflict)throw Error('Resolve this slot’s save choice first.');if(this.meta.blocked||this.meta.row.conflict)throw Error('Resolve the world selection save first.');
  if(newState&&this.worlds[slot])throw Error('This slot is occupied. Choose an empty slot.');
  this.busy=true;const epoch=this.meta.epoch,uid=this.meta.uid;
  try{if(world)await this.checkpoint(world,{immediate:true});if(epoch!==this.meta.epoch||uid!==this.meta.uid)throw Error('Account changed.');if(newState){if(!await target.stage(newState,{immediate:true}))throw Error('Could not save the new world.');if(epoch!==this.meta.epoch)throw Error('Account changed.');this.worlds[slot]=structuredClone(newState);}
   if(!this.worlds[slot])throw Error('Create a world in this slot first.');
   const progress={...this.progress,activeSlot:slot+1};if(!await this.meta.stage(progress,{immediate:true}))throw Error('Could not save your selected world.');if(epoch!==this.meta.epoch)throw Error('Account changed.');this.progress=progress;return structuredClone(this.worlds[slot]);
  }finally{this.busy=false;this.notify();}
 }
 async resolve(index,choice){const client=index<0?this.meta:this.clients[index];if(this.isPlaying())throw Error('Pause before choosing a save.');await client.resolve(choice);this.notify();}
 removalContext(slot){
  if(!Number.isInteger(slot)||slot<0||slot>4)throw Error('Choose one of five world slots.');
  if(!this.ready||this.busy)throw Error('Please wait for your saves to finish loading or saving.');
  const c=this.clients[slot];if(c.blocked||c.row.conflict||this.meta.blocked||this.meta.row.conflict)throw Error('Resolve pending save choices before deleting a world.');
  if(this.deleting(slot))throw Error('Deletion is still pending. Reconnect to finish it.');
  return {slot,selected:this.selected,uid:this.meta.uid,epoch:this.meta.epoch,slotEpoch:c.epoch,generation:c.row.generation};
 }
 checkRemoval(context){
  const c=this.clients[context.slot];
  if(!this.ready||this.meta.uid!==context.uid||this.meta.epoch!==context.epoch||c?.uid!==context.uid||c?.epoch!==context.slotEpoch||this.selected!==context.selected)throw Error('Your account or selected world changed. Review the deletion again.');
  if(c.row.generation!==context.generation||c.blocked||c.row.conflict||this.meta.blocked||this.meta.row.conflict)throw Error('This world changed. Review its latest save before deleting it.');
 }
 async removeSlot(context){
  if(this.busy||this.removing!==null)throw Error('A world is already being saved or deleted.');
  this.checkRemoval(context);this.busy=true;this.removing=context.slot;const c=this.clients[context.slot];
  try{
   // Drain checkpoints begun before confirmation so none can recreate the
   // world after its tombstone. New writes and switches are blocked above.
   await Promise.all([...this.writes]);this.checkRemoval(context);
   await this.scores.checkpoint({immediate:true});this.checkRemoval(context);
   await this.scores.prepareReset();this.checkRemoval(context);
   await c.reset();
   if(c.epoch!==context.slotEpoch||c.uid!==context.uid||this.meta.epoch!==context.epoch)throw Error('Account changed.');
   this.clearWorld(context.slot);
  }finally{
   // A lost acknowledgement may leave an immutable reset queued. Retire the
   // running copy immediately and let the SDK finish that same operation.
   if(c.epoch===context.slotEpoch&&c.uid===context.uid&&this.meta.epoch===context.epoch&&c.row.snapshot===null&&(!c.uid||this.deleting(context.slot)||c.row.baseline?.deleted))this.clearWorld(context.slot);
   this.removing=null;this.busy=false;this.notify();
  }
 }
 async removeSelected(){return this.removeSlot(this.removalContext(this.selected));}
 async flush(){await this.current.flush();await this.meta.flush();}
 dispose(){this.scores.dispose();for(const c of [this.meta,...this.clients])c.dispose();}
}
