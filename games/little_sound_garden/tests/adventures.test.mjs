import test from 'node:test';
import assert from 'node:assert/strict';
import {emptyState,validState,upgradeState,canReplace,LETTERS,LEARNING_ORDER,item,matchesSound,ADVENTURE_GOALS,mergeRecords,recordsFromState} from '../contract.js';
import {beginRound,answer,familiarLetters,finishAdventure,anotherAdventure,changeScene,adventureDone,newRound} from '../game.js';
import {outsidePrompt,ADVENTURES} from '../adventures.js';
import {motionFor,PICTURE_IDS} from '../art.js';
const auto={mode:'auto',practice:'all'};
const correct=s=>answer(s,s.round.target);
const wrong=s=>answer(s,s.round.options.findIndex((x,i)=>x&&i!==s.round.target));
test('three short adventures settle once, preserve exact progress and never award on scene choices',()=>{
 const s=emptyState();let matches=0;for(let kind=0;kind<3;kind++){
  assert.equal(s.adventure.kind,kind);assert.equal(ADVENTURES.length,3);
  for(let i=0;i<ADVENTURE_GOALS[kind];i++){assert.ok(beginRound(s,auto));assert.equal(correct(s),'correct');matches++;assert.equal(correct(s),'ignored');assert.equal(s.matches,matches);assert.equal(s.adventure.found,i+1);assert.ok(validState(s));}
  const frozen=JSON.stringify(s);assert.equal(beginRound(s,auto),false);assert.equal(JSON.stringify(s),frozen);assert.equal(anotherAdventure(s),false);assert.ok(finishAdventure(s));assert.equal(finishAdventure(s),false);
  for(const phase of ['outside','rest','finished']){assert.ok(changeScene(s,phase));assert.ok(validState(s));assert.equal(correct(s),'ignored');assert.equal(s.matches,matches);assert.deepEqual(upgradeState(JSON.parse(JSON.stringify(s))),s);}
  assert.ok(anotherAdventure(s));assert.ok(validState(s));assert.equal(s.adventure.found,0);assert.equal(s.round,null);assert.equal(s.matches,matches);
 }
 assert.equal(s.adventure.kind,0);assert.equal(s.matches,12);
});
test('adaptive pictures grow after three unassisted matches and become gentler after a miss',()=>{
 const s=emptyState();assert.equal(familiarLetters(s.learning).length,6);
 for(let i=0;i<3;i++){beginRound(s,auto);assert.equal(s.round.mode,'two');correct(s);}
 assert.equal(s.learning.choices,4);finishAdventure(s);anotherAdventure(s);beginRound(s,auto);assert.equal(s.round.mode,'four');const letter=item(s.round.options[s.round.target]).letter,index=LETTERS.indexOf(letter);
 assert.equal(wrong(s),'try');assert.equal(s.learning.choices,2);assert.equal(s.learning.streak,0);assert.equal(s.learning.review[index],3);const afterMiss=structuredClone(s);assert.equal(answer(s,s.round.misses[0]),'ignored');assert.deepEqual(s,afterMiss);
 correct(s);assert.equal(s.learning.comfortable[index],afterMiss.learning.comfortable[index]);beginRound(s,auto);assert.equal(s.round.mode,'two');
 // Familiar sounds expand in small steps; full alphabet and fixed choices remain available.
 for(const l of LEARNING_ORDER.slice(0,6))s.learning.comfortable[LETTERS.indexOf(l)]=1;
 assert.equal(familiarLetters(s.learning).length,8);
 for(const l of LETTERS)s.learning.comfortable[LETTERS.indexOf(l)]=1;
 assert.equal(familiarLetters(s.learning).length,26);
 beginRound(s,{mode:'four',practice:'x'});assert.equal(s.round.mode,'four');assert.equal(item(s.round.options[s.round.target]).letter,'x');
});
test('adaptive rounds stay unambiguous and space review away from the previous sound',()=>{
 const s=emptyState();for(let i=0;i<4000;i++){
  if(adventureDone(s)){finishAdventure(s);anotherAdventure(s);}const previous=s.round;beginRound(s,auto);
  const letter=item(s.round.options[s.round.target]).letter;assert.equal(s.round.options.filter(id=>id&&matchesSound(item(id),letter)).length,1);
  if(previous)assert.notEqual(letter,item(previous.options[previous.target]).letter);
  if(i%7===0)wrong(s);correct(s);assert.ok(validState(s));
 }
 const review=emptyState();review.learning.comfortable.fill(1);review.learning.review[LETTERS.indexOf('s')]=3;review.matches=2;review.round=newRound(null,'four',Math.random,'m');beginRound(review,auto);assert.equal(item(review.round.options[review.round.target]).letter,'s');
});
test('old saves upgrade without imagined learning or adventure rewards; downgrade stays blocked',()=>{
 for(const version of [1,2]){const legacy={version,matches:9,round:{mode:'two',options:[null,'sun',null,'cat'],target:1,misses:[3],complete:true}},s=upgradeState(legacy);assert.ok(validState(legacy));assert.ok(validState(s));assert.equal(s.version,3);assert.deepEqual(s.round,legacy.round);assert.equal(s.matches,9);assert.equal(s.adventure.found,0);assert.ok(s.learning.comfortable.every(x=>x===0));assert.ok(s.learning.review.every(x=>x===0));assert.equal(canReplace(s,legacy),false);assert.ok(canReplace(legacy,s));assert.deepEqual(recordsFromState(s),{matches:9});}
 const a=emptyState(),b=emptyState();beginRound(a,auto);correct(a);a.matches=20;beginRound(b,auto);wrong(b);const merged=mergeRecords(a,b);assert.equal(merged.matches,20);assert.deepEqual(merged.learning,b.learning);assert.deepEqual(merged.adventure,b.adventure);
});
test('malformed learning, impossible adventure phases and extra fields are rejected',()=>{
 const s=emptyState();for(const bad of [
 {...s,learning:{...s.learning,streak:4}}, {...s,learning:{...s.learning,choices:3}}, {...s,learning:{...s.learning,comfortable:[1]}}, {...s,learning:{...s.learning,review:Array(26).fill(-1)}}, {...s,learning:{...s.learning,name:'private'}},
 {...s,adventure:{kind:3,found:0,phase:'playing'}}, {...s,adventure:{kind:0,found:4,phase:'playing'}}, {...s,adventure:{kind:0,found:0,phase:'finished'}}, {...s,adventure:{kind:0,found:3,phase:'outside'}}, {...s,adventure:{kind:0,found:0,phase:'unknown'}}])assert.equal(validState(bad),false);
 assert.equal(changeScene(s,'outside'),false);assert.equal(finishAdventure(s),false);
});
test('real-world invitations preserve x endings and qu; every picture has a discovery motion',()=>{
 for(const letter of ['q','x','s']){const s=emptyState();beginRound(s,{mode:'two',practice:letter});const p=outsidePrompt(s);assert.equal(p.letter,letter);assert.match(p.speech,letter==='x'?/ending/:/beginning/);assert.equal(p.label,letter==='q'?'qu':letter);}
 for(const id of PICTURE_IDS)assert.ok(['fan','flutter','swim','roll','drive','hop','wiggle','pop'].includes(motionFor(id)));assert.equal(motionFor('dog'),'wiggle');assert.equal(motionFor('fan'),'fan');
});
