import {DIFFICULTIES} from './catalog.js';
// Every request owns its worker: cancellation terminates both search and its result.
export class Opponent{
 constructor(){this.sequence=0;this.worker=null;this.cancelPending=null;}
 cancel(){this.sequence++;this.worker?.terminate();this.worker=null;clearTimeout(this.timer);this.cancelPending?.();this.cancelPending=null;}
 search(fen,difficulty='warden'){
  this.cancel();const id=this.sequence;
  return new Promise((resolve,reject)=>{
   this.cancelPending=()=>resolve(null);
   try{this.worker=new Worker(new URL('./ai-worker.js',import.meta.url),{type:'module'});}catch(error){this.cancelPending=null;reject(error);return;}
   const finish=(error,move)=>{if(id!==this.sequence)return;this.worker?.terminate();this.worker=null;clearTimeout(this.timer);this.cancelPending=null;error?reject(error):resolve(move);};
   this.worker.onmessage=({data})=>{if(data.id!==id||data.fen!==fen)return;finish(data.error?Error(data.error):null,data.move);};
   this.worker.onerror=()=>finish(Error('The woodland opponent could not finish thinking.'));
   this.timer=setTimeout(()=>finish(Error('The opponent needs another moment. Try again or lower the difficulty.')),20000);
   this.worker.postMessage({id,fen,level:DIFFICULTIES[difficulty]?.level||2});
  });
 }
}
