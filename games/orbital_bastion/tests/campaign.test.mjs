import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun,clone,Battle} from '../core.js';
import {emptyState,migrateState,validState} from '../progress.js';
import {LEVELS,levelForWave,levelState,campaignProgress,interludeAfterWave} from '../campaign.js';

test('existing and legacy checkpoints recover campaign position without altering economy or research',()=>{
 for(const wave of [1,5,6,10,11,15,16,20,21,25,26,30,31,35,36,40,41,99]){
  const run=newRun(53);run.wave=wave;run.cleared=wave-1;run.credits=523;
  const state={...emptyState(),run};assert(validState(state));
  const original=clone(state),position=campaignProgress(run);
  assert.equal(position.completed,Math.min(8,Math.floor((wave-1)/5)));
  assert.equal(position.endless,wave>40);
  assert.equal(LEVELS.filter(l=>levelState(l,run)==='locked').length,Math.max(0,7-position.completed));
  for(const level of LEVELS)levelState(level,run);
  assert.deepEqual(state,original,'viewing campaign data never writes progression');
  state.version=1;delete state.run.research;delete state.run.support;delete state.run.mode;delete state.run.difficulty;
  const migrated=migrateState(state);assert(validState(migrated));assert.deepEqual(campaignProgress(migrated.run),position);
 }
});

test('failed boss fights and endless victories do not unlock or repeat campaign interludes',()=>{
 for(const level of LEVELS){
  const run=newRun(8);run.wave=level.last;run.cleared=run.wave-1;run.hull=0;run.status='lost';
  assert.equal(interludeAfterWave(run),null);assert.equal(levelState(level,run),'current');
  const next=LEVELS[level.number];if(next)assert.equal(levelState(next,run),'locked');
 }
 for(const wave of [41,46,51,56,99]){
  const run=newRun(8);run.wave=wave;run.cleared=wave===99?99:wave-1;run.status=wave===99?'won':'dock';
  assert.equal(levelForWave(wave),null);assert.equal(interludeAfterWave(run),null);
 }
});

test('chapter boundary settlement is saved before reading and cannot pay twice',()=>{
 for(const wave of [5,10,15,20,25,30,35,40]){
  const run=newRun(8);run.wave=wave;run.cleared=wave-1;
  const battle=new Battle(run);battle.plan=[];battle.update(.05);
  const checkpoint={...emptyState(),run:clone(run)};assert(validState(checkpoint));
  assert(interludeAfterWave(run));
  for(let i=0;i<20;i++){interludeAfterWave(run);campaignProgress(run);battle.update(.05);}
  assert.deepEqual(run,checkpoint.run,'story reads cannot repeat wave rewards');
  assert.deepEqual(interludeAfterWave(migrateState(checkpoint).run),interludeAfterWave(run));
 }
});
