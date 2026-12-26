import test from 'node:test';
import assert from 'node:assert/strict';
import {SpeechPlayer} from '../speech.js';
function fixture(t){
 const previous=globalThis.document;globalThis.document={hidden:false,hasFocus:()=>true};t.after(()=>{globalThis.document=previous;});
 const buffers=[],sources=[],audio={muted:false,voiceVolume:.8,voiceBus:{},mix(){},context:{state:'running',currentTime:1,createBuffer(channels,size,rate){const data=new Float32Array(size),buffer={duration:size/rate,getChannelData:()=>data};buffers.push(buffer);return buffer;},createBufferSource(){const source={connect(){},disconnect(){},start(at){this.at=at;},stop(){this.stopped=true;}};sources.push(source);return source;}}};
 let stopped=0;const player=new SpeechPlayer(audio,{onStop:()=>stopped++});player.begin();player.reply({operationId:'turn',lines:[{}]});t.after(()=>player.clear());
 const send=(type,extra={})=>player.chunk({type,operationId:'turn',part:'npc0',...extra});
 return {player,audio,buffers,sources,send,stopped:()=>stopped};
}
test('PCM chunks preserve sample boundaries and schedule a continuous voice; replay uses cached samples',t=>{
 const f=fixture(t);f.send('voice-start',{sampleRate:24000});
 f.send('voice-audio',{sequence:0,pcm:Buffer.from([0,64,0]).toString('base64')});
 f.send('voice-audio',{sequence:1,pcm:Buffer.from([192,0,32]).toString('base64')});f.send('voice-end');
 assert.deepEqual([...f.buffers[0].getChannelData(0)],[.5]);assert.deepEqual([...f.buffers[1].getChannelData(0)],[-.5,.25]);
 assert.equal(f.sources[1].at,f.sources[0].at+f.buffers[0].duration);assert.equal(f.player.status('turn').replay,false);assert.equal(f.audio.speaking,true);
 for(const source of f.sources)source.onended?.();f.send('voice-complete');assert.equal(f.player.blocking,false);assert.equal(f.player.status('turn').replay,true);
 const bytes=f.player.bytes;f.player.replay('turn');assert.equal(f.player.bytes,bytes);assert.equal(f.sources.length,4);
 f.player.stop();assert.equal(f.player.sources.size,0);assert.equal(f.audio.speaking,false);assert.ok(f.sources.slice(2).every(s=>s.stopped));
});
test('mute discards late audio, focus loss stays silent, and identity clear drops the cache',t=>{
 const f=fixture(t);f.send('voice-start',{sampleRate:24000});f.send('voice-audio',{sequence:0,pcm:Buffer.alloc(100,1).toString('base64')});
 f.audio.muted=true;f.send('voice-audio',{sequence:1,pcm:Buffer.alloc(100,1).toString('base64')});assert.equal(f.player.sources.size,0);
 f.audio.muted=false;f.send('voice-start',{sampleRate:24000});assert.equal(f.player.sources.size,0);
 f.player.begin();globalThis.document.hidden=true;f.send('voice-start',{sampleRate:24000});assert.equal(f.player.suspended,true);assert.equal(f.player.sources.size,0);
 f.player.clear();assert.equal(f.player.bytes,0);assert.equal(f.player.cache.size,0);
});
test('out-of-order chunks cannot schedule sound; incomplete clips cannot replay',t=>{
 const f=fixture(t);f.send('voice-start',{sampleRate:24000});f.send('voice-audio',{sequence:2,pcm:'AAA='});assert.equal(f.sources.length,0);assert.equal(f.player.accepting,false);assert.equal(f.player.status('turn').replay,false);
});

test('player, customer and companion wait for actual playback; the whole stream can arrive early',t=>{
 const f=fixture(t);f.player.begin({player:true});f.player.reply({operationId:'turn',lines:[{},{}]});
 const clip=part=>{f.send('voice-start',{part,sampleRate:24000});f.send('voice-audio',{part,sequence:0,pcm:'AEA='});f.send('voice-end',{part});};
 clip('player');clip('npc0');clip('npc1');f.send('voice-complete');
 assert.equal(f.sources.length,1);assert.equal(f.player.visible('npc0'),false);assert.equal(f.player.blocking,true);
 f.sources[0].onended();assert.equal(f.sources.length,2);assert.equal(f.player.visible('npc0'),true);assert.equal(f.player.visible('npc1'),false);
 f.sources[1].onended();assert.equal(f.sources.length,3);assert.equal(f.player.visible('npc1'),true);assert.equal(f.player.blocking,true);
 f.sources[2].onended();assert.equal(f.player.blocking,false);
});
test('skip advances only the current message without cancelling later speech or playing late skipped chunks',t=>{
 const f=fixture(t);f.player.begin({player:true});f.player.reply({operationId:'turn',lines:[{}]});const stopped=f.stopped();
 f.send('voice-start',{part:'player',sampleRate:24000});f.send('voice-audio',{part:'player',sequence:0,pcm:'AEA='});
 f.player.skip();assert.equal(f.sources[0].stopped,true);assert.equal(f.stopped(),stopped);assert.equal(f.player.visible('npc0'),true);
 f.send('voice-audio',{part:'player',sequence:1,pcm:'AEA='});f.send('voice-end',{part:'player'});assert.equal(f.sources.length,1);
 f.send('voice-start',{sampleRate:24000});f.send('voice-audio',{sequence:0,pcm:'AEA='});assert.equal(f.sources.length,2);assert.equal(f.player.blocking,true);
 f.player.skip();assert.equal(f.player.blocking,false);f.send('voice-end');f.send('voice-complete');assert.equal(f.sources.length,2);
});
test('missing and unavailable audio release each message; mute and restoration never wait for speech',t=>{
 const f=fixture(t);f.player.begin({player:true});f.player.reply({operationId:'turn',lines:[{},{}]});
 f.send('voice-unavailable',{part:'player',reason:'limit'});assert.equal(f.player.visible('npc0'),true);assert.equal(f.player.visible('npc1'),false);
 f.send('voice-complete');assert.equal(f.player.blocking,false);assert.equal(f.player.visible('npc1'),true);
 f.audio.muted=true;f.player.begin({player:true});f.player.reply({operationId:'turn',lines:[{},{}]});assert.equal(f.player.blocking,false);assert.equal(f.player.visible('npc1'),true);
 f.audio.muted=false;f.player.begin();f.player.stop();f.player.reply({operationId:'turn',lines:[{}]});assert.equal(f.player.blocking,false);
});
test('a late completion from a previous turn cannot unlock or play the current turn',t=>{
 const f=fixture(t);f.send('voice-complete',{operationId:'old'});assert.equal(f.player.blocking,true);
 f.send('voice-start',{sampleRate:24000});f.send('voice-audio',{sequence:0,pcm:'AEA='});f.send('voice-end');f.send('voice-complete');
 assert.equal(f.player.blocking,true);f.sources[0].onended();assert.equal(f.player.blocking,false);
});

test('pause holds the visible message while incoming audio buffers; resume plays it before revealing the next',t=>{
 const f=fixture(t);f.player.reply({operationId:'turn',lines:[{},{}]});
 f.send('voice-start',{sampleRate:24000});f.send('voice-audio',{sequence:0,pcm:'AEA='});
 f.player.suspend();assert.equal(f.sources[0].stopped,true);assert.equal(f.player.blocking,true);assert.equal(f.player.visible('npc1'),false);
 f.send('voice-end');f.send('voice-start',{part:'npc1',sampleRate:24000});f.send('voice-audio',{part:'npc1',sequence:0,pcm:'AEA='});f.send('voice-end',{part:'npc1'});f.send('voice-complete');
 assert.equal(f.sources.length,1);assert.equal(f.player.visible('npc1'),false);
 f.player.resume();assert.equal(f.sources.length,2);f.sources[1].onended();assert.equal(f.player.visible('npc1'),true);assert.equal(f.sources.length,3);f.sources[2].onended();assert.equal(f.player.blocking,false);
});

test('a missing voice times out without trapping choices or starting another request',t=>{
 t.mock.timers.enable({apis:['setTimeout']});const f=fixture(t);
 assert.equal(f.player.blocking,true);t.mock.timers.tick(12001);
 assert.equal(f.player.blocking,false);assert.equal(f.player.status('turn').state,'unavailable');assert.equal(f.sources.length,0);
});
