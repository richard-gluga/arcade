import test from 'node:test';
import assert from 'node:assert/strict';
import {PoolAudio,BPM,harmonyAt,stepDuration} from '../audio.js';

function fixture(){
  const audio=new PoolAudio(),notes=[];
  audio.context={currentTime:0,state:'running'};audio.active=true;audio.nextNote=.04;
  audio.sequence=(step,time)=>notes.push({step,time});
  return{audio,notes};
}
test('lo-fi swing preserves 76 BPM, varied jazz harmony and continuous bounded scheduling',()=>{
  const {audio,notes}=fixture();audio.schedule(30);
  assert(stepDuration(0)>stepDuration(1));assert.equal(stepDuration(0)+stepDuration(1),60/BPM);
  for(let i=1;i<notes.length;i++){assert.equal(notes[i].step,notes[i-1].step+1);assert(Math.abs(notes[i].time-notes[i-1].time-stepDuration(notes[i-1].step))<1e-10);}
  assert.notDeepEqual(harmonyAt(0),harmonyAt(32));assert.deepEqual(harmonyAt(0),harmonyAt(64));
});
test('paused and music-muted clocks cannot advance; background stalls do not emit overdue notes',()=>{
  const {audio,notes}=fixture();audio.active=false;audio.schedule(20);assert.equal(notes.length,0);
  audio.active=true;audio.musicEnabled=false;audio.schedule(20);assert.equal(notes.length,0);
  audio.musicEnabled=true;audio.context.currentTime=90;audio.schedule();assert(notes.length<=1);assert(notes[0].time>=90);assert.equal(notes[0].step%8,0);
});
test('cue, collision, cushion and pocket foley are distinct, bounded and respect independent mute',()=>{
  const {audio}=fixture(),voices=[];
  audio.musicEnabled=false;
  audio.tone=(note,time,duration,gain,options)=>voices.push({kind:'tone',note,time,duration,gain,options});
  audio.noise=(time,duration,gain,cutoff,options)=>voices.push({kind:'noise',time,duration,gain,cutoff,options});
  const signatures=[];
  for(const type of ['cue','hit','rail','pot']){
    audio.context.currentTime+=1;voices.length=0;audio.effect(type,100,100);
    assert(voices.length>0);assert(voices.every(v=>v.gain<=.13&&v.options.music===false&&v.options.pan<=.8));
    signatures.push(JSON.stringify(voices.map(v=>[v.kind,v.note,v.cutoff,v.duration])));
  }
  assert.equal(new Set(signatures).size,4);
  const count=voices.length;audio.sfxEnabled=false;audio.effect('cue');assert.equal(voices.length,count);
  audio.sfxEnabled=true;audio.active=false;audio.effect('cue');assert.equal(voices.length,count);
});
test('dense collision events are rate-limited without suppressing pockets',()=>{
  const {audio}=fixture();let voices=0;audio.tone=audio.noise=()=>voices++;
  audio.effect('hit');const count=voices;for(let i=0;i<50;i++)audio.effect('hit');assert.equal(voices,count);
  audio.effect('pot');assert(voices>count);audio.context.currentTime=.03;const before=voices;audio.effect('hit');assert(voices>before);
});
