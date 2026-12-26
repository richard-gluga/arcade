// Private, bounded, session-only PCM. Network completion is distinct from
// playback completion: only the current message may schedule audio.
const MAX_CACHE=4_000_000,MAX_CLIP=1_920_000;
export class SpeechPlayer{
 constructor(audio,{onChange=()=>{},onStop=()=>{}}={}){Object.assign(this,{audio,onChange,onStop});this.sources=new Set();this.cache=new Map();this.bytes=0;this.accepting=false;this.state='idle';this.operationId=null;this.next=0;this.parts=[];this.cursor=0;this.replyKnown=true;this.sequence=false;this.replaying=false;}
 enabled(){return !this.audio.muted&&this.audio.voiceVolume>0&&this.audio.context?.state==='running'&&!document.hidden&&true;}
 get blocking(){return this.replaying||this.sequence&&(!this.replyKnown||this.cursor<this.parts.length);}
 visible(part){return !this.sequence||this.parts.findIndex(p=>p.part===part)<=this.cursor;}
 changed(){this.audio.speaking=this.sources.size>0;this.audio.mix();this.onChange();}
 halt(){clearTimeout(this.timer);for(const source of this.sources){source.onended=null;try{source.stop();source.disconnect();}catch{}}this.sources.clear();this.next=0;}
 stop(){this.halt();this.accepting=false;this.sequence=false;this.replaying=false;this.suspended=false;this.onStop();this.state='idle';this.changed();}
 suspend(){if(this.suspended||!this.blocking)return;this.halt();this.suspended=true;const clip=this.parts[this.cursor];if(clip){clip.played=0;clip.carry=null;}this.state='paused';this.changed();}
 resume(){if(!this.suspended||!this.enabled())return;this.suspended=false;if(this.replaying){this.replaying=false;this.replay(this.operationId);}else this.pump();}
 clear(){this.stop();this.cache.clear();this.bytes=0;this.operationId=null;this.parts=[];}
 part(part){return {part,chunks:[],bytes:0,sequence:0,complete:false,ended:false,carry:null,played:0,skipped:false};}
 begin({player=false}={}){this.stop();this.operationId=null;this.parts=[...(player?[this.part('player')]:[]),this.part('npc0')];this.cursor=0;this.replyKnown=false;this.failure=null;this.sequence=this.enabled();this.accepting=this.sequence;this.state=this.sequence?'waiting':'idle';this.changed();}
 reply(result){this.replyKnown=true;if(!this.sequence)return;this.operationId=result.operationId;const player=this.parts.find(p=>p.part==='player');this.parts=[...(player?[player]:[]),...result.lines.map((_,i)=>this.parts.find(p=>p.part==='npc'+i)||this.part('npc'+i))];this.pump();}
 prune(){for(const [id,entry]of this.cache)if(entry.at<Date.now()-600_000||this.bytes>MAX_CACHE||this.cache.size>8){this.bytes-=entry.bytes;this.cache.delete(id);}}
 status(operationId){this.prune();return {state:this.state,active:this.sources.size>0,blocking:this.blocking,part:this.parts[this.cursor]?.part,replay:!this.blocking&&!!this.cache.get(operationId)?.clips.some(c=>c.complete&&c.part.startsWith('npc'))};}
 skip(){if(!this.sequence||!this.blocking){this.stop();return;}this.halt();const clip=this.parts[this.cursor];if(clip){clip.skipped=true;this.cursor++;}this.pump();this.changed();}
 pump(){
   if(!this.sequence||this.suspended)return;
   clearTimeout(this.timer);
   let clip=this.parts[this.cursor];
   while(clip&&(clip.skipped||clip.ended&&clip.played===clip.chunks.length&&!this.sources.size)){this.cursor++;this.next=0;clip=this.parts[this.cursor];}
   if(!clip){this.state=this.failure||'idle';this.changed();return;}
   if(!this.enabled()){this.suspend();return;}
   while(clip.played<clip.chunks.length)this.playBytes(clip.chunks[clip.played++],clip);
   this.state=this.sources.size?'playing':'waiting';
   // A stalled or missing audio stream must never trap the player. Skip remains
   // available immediately; silence times out without another paid request.
   if(!this.sources.size&&(this.replyKnown||clip.part==='player'))this.timer=setTimeout(()=>{clip.skipped=true;this.failure='unavailable';this.pump();},12000);
   this.changed();
 }
 chunk(event){
   if(!this.accepting||this.operationId&&event.operationId!==this.operationId)return;
   if(this.audio.muted||this.audio.voiceVolume<=0){this.stop();return;}
   if(!this.enabled())this.suspend();
   this.operationId=event.operationId;
   const clip=this.parts.find(p=>p.part===event.part);
   if(event.type==='voice-start'){
     if(event.sampleRate!==24000||!clip||clip.started)return;
     clip.started=true;if(!this.cache.has(event.operationId))this.cache.set(event.operationId,{clips:[],bytes:0,at:Date.now()});this.cache.get(event.operationId).clips.push(clip);
   }else if(event.type==='voice-audio'){
     if(!clip?.started||clip.ended||clip.sequence!==event.sequence||typeof event.pcm!=='string'||event.pcm.length>16000){this.stop();return;}
     let bytes;try{bytes=Uint8Array.from(atob(event.pcm),c=>c.charCodeAt(0));}catch{this.stop();return;}
     if(clip.bytes+bytes.length>MAX_CLIP){this.stop();return;}
     clip.sequence++;clip.bytes+=bytes.length;clip.chunks.push(bytes);
     const entry=this.cache.get(event.operationId);if(entry){entry.bytes+=bytes.length;this.bytes+=bytes.length;}this.prune();
   }else if(event.type==='voice-end'){
     if(clip){clip.ended=true;clip.complete=clip.bytes>0&&clip.bytes%2===0;}
   }else if(event.type==='voice-unavailable'){
     this.failure=event.reason==='limit'?'limit':'unavailable';
     if(clip)clip.ended=true;else{for(const part of this.parts)part.ended=true;this.accepting=false;}
   }else if(event.type==='voice-complete'){
     this.accepting=false;for(const part of this.parts)part.ended=true;
   }
   this.pump();if(!this.blocking&&this.failure){this.state=this.failure;this.changed();}
 }
 playBytes(bytes,clip){
   if(!this.enabled())return;
   if(clip.carry!==null){const joined=new Uint8Array(bytes.length+1);joined[0]=clip.carry;joined.set(bytes,1);bytes=joined;clip.carry=null;}
   if(bytes.length%2){clip.carry=bytes.at(-1);bytes=bytes.subarray(0,-1);}if(!bytes.length)return;
   const c=this.audio.context,start=Math.max(c.currentTime+.04,this.next);
   if(start-c.currentTime>60){this.stop();return;}
   const buffer=c.createBuffer(1,bytes.length/2,24000),data=buffer.getChannelData(0),view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
   for(let i=0;i<data.length;i++)data[i]=view.getInt16(i*2,true)/32768;
   const source=c.createBufferSource();source.buffer=buffer;source.connect(this.audio.voiceBus);this.sources.add(source);
   source.onended=()=>{source.disconnect();this.sources.delete(source);if(!this.sources.size){this.replaying=false;if(this.sequence)this.pump();else this.state='idle';}this.changed();};
   source.start(start);this.next=start+buffer.duration;this.changed();
 }
 replay(operationId){
   const entry=this.cache.get(operationId);if(this.blocking||!entry||!this.enabled())return;
   this.stop();this.state='playing';this.replaying=true;this.operationId=operationId;
   for(const clip of entry.clips.filter(c=>c.complete&&c.part.startsWith('npc'))){const replay={carry:null};for(const bytes of clip.chunks)this.playBytes(bytes,replay);}if(!this.sources.size)this.replaying=false;this.changed();
 }
}
