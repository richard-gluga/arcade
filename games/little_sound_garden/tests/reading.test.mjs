import test from 'node:test';
import assert from 'node:assert/strict';
import {setImmediate as tick} from 'node:timers/promises';
import {GardenAudio,readPreferences} from '../audio.js';
import {fillFourChoices,newRound} from '../game.js';
import {emptyState,validState,LETTERS,item,matchesSound} from '../contract.js';

function preferences(saved){
  const previous=Object.getOwnPropertyDescriptor(globalThis,'localStorage');
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:()=>JSON.stringify(saved)}});
  try{return readPreferences();}finally{if(previous)Object.defineProperty(globalThis,'localStorage',previous);else delete globalThis.localStorage;}
}
test('four pictures replace the old adaptive default without changing sound settings or explicit gentler choices',()=>{
  assert.equal(preferences({}).mode,'four');
  const saved={mode:'auto',muted:true,music:.2,effects:.6,voice:.8,practice:'x',echo:true,outside:false,automatic:false,voiceName:'British voice'};
  const upgraded=preferences(saved);assert.equal(upgraded.mode,'four');assert.equal(upgraded.pictureChoicesVersion,2);
  for(const key of Object.keys(saved).filter(key=>key!=='mode'))assert.equal(upgraded[key],saved[key],key);
  for(const mode of ['two','four'])assert.equal(preferences({mode}).mode,mode);
  assert.equal(preferences({mode:'auto',pictureChoicesVersion:2}).mode,'auto');
  assert.equal(preferences(upgraded).mode,'four');
});

test('resuming with four pictures fills the empty directions without moving the saved pictures, losing misses or awarding progress',()=>{
  for(const letter of LETTERS)for(let n=0;n<30;n++){
    const state=emptyState();state.round=newRound(null,'two',Math.random,letter);state.round.misses=[state.round.target===1?3:1];
    const before=structuredClone(state);assert.equal(fillFourChoices(state.round),true);assert.ok(validState(state));
    assert.equal(state.round.mode,'four');assert.equal(state.round.target,before.round.target);
    for(const direction of [1,3])assert.equal(state.round.options[direction],before.round.options[direction]);
    assert.deepEqual(state.round.misses,before.round.misses);assert.equal(state.round.complete,false);
    assert.deepEqual({...state,round:before.round},before);
    assert.equal(new Set(state.round.options).size,4);
    assert.equal(state.round.options.filter(id=>matchesSound(item(id),letter)).length,1);
    const expanded=structuredClone(state.round);assert.equal(fillFourChoices(state.round),false);assert.deepEqual(state.round,expanded);
  }
  const complete={mode:'two',options:[null,'sun',null,'cat'],target:1,misses:[],complete:true},before=structuredClone(complete);
  assert.equal(fillFourChoices(complete),false);assert.deepEqual(complete,before);assert.equal(fillFourChoices(null),false);
});

function audio(){const sound=new GardenAudio();sound.allowed=true;sound.preferences.muted=false;sound.preferences.voice=1;return sound;}
test('a clue speaks once then plays three distinct phonemes with quiet gaps, never overlapping them',async()=>{
  const sound=audio(),heard=[];let playing=false;
  sound.say=async text=>heard.push({text,at:performance.now()});
  sound.clip=async letter=>{assert.equal(playing,false);playing=true;heard.push({letter,at:performance.now()});await tick();playing=false;};
  await sound.sequence(['I spy something beginning with',{sound:'s',repeat:3}]);
  assert.deepEqual(heard.map(part=>part.text||part.letter),['I spy something beginning with','s','s','s']);
  assert.ok(heard[2].at-heard[1].at>=400);assert.ok(heard[3].at-heard[2].at>=400);assert.equal(sound.speaking,false);
});
test('pause, mute and a replacement clue cancel the gaps and cannot leave old sound repetitions queued',async()=>{
  for(const cancel of [sound=>sound.cancel(),sound=>sound.sync(false),sound=>{sound.preferences.muted=true;sound.sync(true);}]){
    const sound=audio(),heard=[];sound.clip=async letter=>heard.push(letter);
    const pending=sound.sequence([{sound:'s',repeat:3}]);await tick();assert.equal(typeof sound.finishGap,'function');cancel(sound);await pending;
    assert.deepEqual(heard,['s']);assert.equal(sound.finishGap,null);assert.equal(sound.speaking,false);
  }
  const sound=audio(),heard=[];sound.clip=async letter=>heard.push(letter);
  const old=sound.sequence([{sound:'s',repeat:3}]);await tick();const replacement=sound.sequence([{sound:'m'}]);await Promise.all([old,replacement]);assert.deepEqual(heard,['s','m']);
  sound.preferences.voice=0;await sound.sequence([{sound:'x',repeat:3}]);assert.deepEqual(heard,['s','m']);
});
