import test from 'node:test';
import assert from 'node:assert/strict';
import {emptyState,validState,validRound,beatCount,LESSONS,ACTIVITY_TYPES,WORLDS,item,matchesSound,emptyLearning} from '../contract.js';
import {answer,tapBeat,beginRound,finishAdventure,anotherAdventure,fillFourChoices} from '../game.js';
import {prompt,gardenArt,beatModel,reward} from '../activities.js';

test('mixed and individual activities have one match, replayable clues, legal restores and exactly one reward',()=>{
  const lessons=new Set();
  for(const activity of ACTIVITY_TYPES)for(const mode of ['two','four']){
    const state=emptyState();
    for(let i=0;i<128;i++){
      if(finishAdventure(state))anotherAdventure(state);
      assert.ok(beginRound(state,{practice:'all',activity,mode}));
      const r=state.round,id=r.options[r.target];
      assert.ok(validState(state));
      if(r.lesson){
        lessons.add(r.lesson);
        assert.ok(prompt(r,false).speech.length);
        assert.ok(prompt(r,true).art.includes('<svg'));
        assert.equal(validRound({...r,lesson:'constructor'}),false);
        assert.equal(validRound(r,2),false);
      }
      const expanded=structuredClone(r);
      if(mode==='two')assert.ok(fillFourChoices(expanded));
      assert.ok(validRound(expanded));
      assert.equal(expanded.options.map(item).filter(x=>matchesSound(x,item(id).letter)).length,1);
      const wrong=r.options.findIndex((x,j)=>x&&j!==r.target);
      assert.equal(answer(state,wrong),'try');
      assert.equal(answer(state,wrong),'ignored');
      assert.equal(state.matches,i);
      if(r.lesson==='clap'){
        assert.equal(tapBeat(state),'ignored');
        assert.equal(answer(state,r.target),'drum');
        assert.equal(answer(state,r.target),'ignored');
        assert.equal(validRound({...r,beats:beatCount(id)}),false);
        assert.equal(beatModel(id,()=>{}).length,beatCount(id)+2);
        for(let n=1;n<=beatCount(id);n++){
          assert.equal(state.matches,i);
          assert.ok(validState(structuredClone(state)));
          assert.equal(tapBeat(state),n===beatCount(id)?'correct':'beat');
        }
      }else assert.equal(answer(state,r.target),'correct');
      assert.equal(answer(state,r.target),'ignored');
      assert.equal(tapBeat(state),'ignored');
      assert.equal(state.matches,i+1);
      assert.ok(validState(state));
      if(r.lesson==='rhyme')assert.ok(reward(r,id).every(p=>p.note>0));
    }
    if(!['letters','mix'].includes(activity))assert.deepEqual(state.learning,emptyLearning());
  }
  assert.deepEqual([...lessons].sort(),Object.keys(LESSONS).sort());
  assert.equal(WORLDS.length,6);
});
test('the garden retains earned visitors and single sounds stay in focus',()=>{
  for(const [n,id] of [[1,'flower'],[3,'fish'],[7,'butterfly'],[12,'rabbit'],[16,'frog'],[20,'duck']]){
    assert.ok(!gardenArt(n-1).includes('data-friend="'+id+'"'));
    assert.ok(gardenArt(n).includes('data-friend="'+id+'"'));
    assert.ok(gardenArt(200).includes('data-friend="'+id+'"'));
  }
  const state=emptyState();state.matches=5;
  beginRound(state,{practice:'x',mode:'four',activity:'mix'});
  assert.equal(item(state.round.options[state.round.target]).letter,'x');
  assert.equal(state.round.lesson,undefined);
});
