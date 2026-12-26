import test from 'node:test';
import assert from 'node:assert/strict';
import {SOUNDTRACKS,musicEvents,songForRun,degreeNote,stepSeconds} from '../music-scores.js';
import {TRACKS,CUPS} from '../sunset-slipstream-tracks.js';
import {newRun,newCareerRun} from '../core.js';
test('every circuit has a distinct original score and classic stages select matching environments',()=>{
 assert.equal(SOUNDTRACKS.length,TRACKS.length);assert.equal(new Set(SOUNDTRACKS.map(s=>s.title)).size,18);assert.equal(new Set(SOUNDTRACKS.map(s=>JSON.stringify([s.a,s.b,s.roots,s.bass,s.kick]))).size,18);
 for(const track of TRACKS){assert.equal(SOUNDTRACKS[track.id].id,track.id);assert.equal(songForRun(newCareerRun(CUPS.find(c=>c.tracks.includes(track.id)).id,CUPS.find(c=>c.tracks.includes(track.id)).tracks.indexOf(track.id))),track.id);}
 const r=newRun();assert.equal(songForRun(r),0);r.distance=180000;assert.equal(songForRun(r),1);r.distance=360000;assert.equal(songForRun(r),5);r.distance=540000;assert.equal(songForRun(r),5);assert.equal(songForRun(null),0);
});
test('authored melodies, harmonies and percussion stay within playable ranges for every complete loop',()=>{
 for(const s of SOUNDTRACKS){assert(s.bpm>=110&&s.bpm<=160);assert.equal(s.roots.length,8);assert.equal(s.bass.length,16);
  for(const motif of [...s.a,...s.b])for(const n of motif){assert(Number.isInteger(n.at)&&n.at>=0&&n.at<16);assert(n.len>0&&n.at+n.len<=16);assert(degreeNote(s,n.degree)>=48&&degreeNote(s,n.degree)<=90);}
  let pitched=0,drums=0;for(let step=0;step<512;step++)for(const e of musicEvents(s,step,true)){assert(Number.isFinite(e.duration)&&e.duration>0&&e.duration<3);assert(e.volume>0&&e.volume<=.4);assert(Math.abs(e.pan)<=1);if(e.midi){pitched++;assert(e.midi>=24&&e.midi<=100);}else drums++;}
  assert(pitched>700);assert(drums>250);assert(stepSeconds(s)*512>48&&stepSeconds(s)*512<66);
 }
});
test('scores loop deterministically, vary their arrangement, and add a final-lap part without changing tempo',()=>{
 for(const s of SOUNDTRACKS){for(let i=0;i<512;i++)assert.deepEqual(musicEvents(s,i),musicEvents(s,i+512));assert.notDeepEqual(musicEvents(s,0),musicEvents(s,192));assert(musicEvents(s,7,true).length>musicEvents(s,7,false).length);
  const density=start=>Array.from({length:64},(_,i)=>musicEvents(s,start+i).length).reduce((a,b)=>a+b,0);assert(density(320)<density(192),s.title+' has a lighter breakdown');
 }
});
