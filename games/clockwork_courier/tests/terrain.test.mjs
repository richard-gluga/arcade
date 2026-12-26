import test from 'node:test';
import assert from 'node:assert/strict';
import {Terrain} from '../terrain.js';
import {newRun,addTrack} from '../core.js';
test('cached landscape changes when an alternate saved railway reuses track IDs',()=>{
 const terrain=new Terrain(),s=newRun('calm',42);assert(addTrack(s,0,1).ok);let paints=0;terrain.paint=()=>({paint:++paints});const context={drawImage(){}},view={scale:1,x:0,y:0};const draw=run=>terrain.draw(context,run,view,512,512,()=>{});
 draw(s);const initial=paints;draw(s);assert.equal(paints,initial,'unchanged frames reuse their tiles');const alternate=structuredClone(s);alternate.tracks[0].points=[s.towns[0],{x:250,y:90},s.towns[1]];draw(alternate);assert(paints>initial,'resuming an alternate run redraws even when IDs match');const previous=paints;alternate.tracks=structuredClone(s.tracks);draw(alternate);assert(paints>previous,'a committed replacement snapshot invalidates track scenery');
});
