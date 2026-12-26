import test from 'node:test';
import assert from 'node:assert/strict';
import {validateBook,createDialogueRunner,matches} from '../dialogue.js';
import {openingConversations as book} from '../opening-conversations.js';
import {contract,readCheckpoint,commitStory} from '../checkpoints.js';
const rules={events:contract.campaign.OPENING_EVENTS,encounters:contract.campaign.OPENING_ENCOUNTERS,choices:contract.campaign.OPENING_CHOICES,actions:['chapter_recap']};
function player(quest=3){return {...readCheckpoint({...contract.legacyEmptyState(),started:true,quest}),area:'clinic'};}
function harness(profile){
  let current=profile,epoch=1,spoken,closed=0,recaps=0;
  const runner=createDialogueRunner(book,rules,{profile:()=>current,epoch:()=>epoch,say:(speaker,role,sprite,text,choices)=>spoken={speaker,text,choices},close:()=>closed++,commit:command=>{const result=commitStory(current,command);current=result.profile;return result.changed;},actions:{chapter_recap:()=>recaps++}});
  return {runner,state:()=>current,spoken:()=>spoken,closed:()=>closed,recaps:()=>recaps,choose:label=>{const choice=spoken.choices.find(c=>c[0]===label);assert(choice,'Missing '+label);choice[1]();},switchIdentity:()=>epoch++};
}

test('opening conversations validate their actors, branches, references and commitment types',()=>{
  assert.deepEqual(validateBook(book,rules),[]);
  const broken=structuredClone(book);broken.scenes.family_quiet.lines[0][0]='Unknown';broken.scenes.family_decision.choices[0].command.choice='erase';broken.scenes.heart_voice.choices[0].next='missing';broken.npcs.elin.unshift({when:{event:'unregistered'},scene:'family_quiet'});
  const errors=validateBook(broken,rules);assert(errors.some(e=>e.includes('speaker')));assert(errors.some(e=>e.includes('answer')));assert(errors.some(e=>e.includes('next scene')));assert(errors.some(e=>e.includes('reference')));
  const question=structuredClone(book);question.scenes.family_permission.choices[0].kind='question';assert(validateBook(question,rules).some(e=>e.includes('question cannot commit')));
});

test('contradictory branches, prerequisite contradictions and missing fallbacks are rejected',()=>{
  for(const when of [{all:[{event:'mira_local'},{not:{event:'mira_local'}}]},{all:[{event:'heart_voice'},{not:{event:'heart_installed'}}]},{all:[{choice:{key:'mira_approach',value:'listen'}},{choice:{key:'mira_approach',value:'label'}}]}]){
    const broken=structuredClone(book);broken.npcs.elin[0].when=when;assert(validateBook(broken,rules).some(e=>e.includes('Contradictory')));
  }
  const broken=structuredClone(book);broken.npcs.heart.pop();assert(validateBook(broken,rules).some(e=>e.includes('fallback')));
});

test('skip reaches a choice without making it, close cancels callbacks, and re-entry keeps rewards singular',()=>{
  const h=harness(player());h.runner.interact('elin');h.choose('Skip to the next choice');assert(!h.state().campaign.events.includes('mira_keepsakes'));
  const stale=h.spoken().choices[0][1];h.runner.cancel();stale();assert(!h.state().campaign.events.includes('mira_keepsakes'));
  h.runner.interact('elin');h.choose('Skip to the next choice');const before=structuredClone(h.state());h.choose('Look for the keepsakes with her permission');assert(h.state().campaign.events.includes('mira_keepsakes'));assert.equal(h.state().potions,before.potions);
  h.runner.interact('elin');assert.match(h.spoken().text,/Ren has/);assert(!h.spoken().choices.some(c=>c[0].includes('permission')));
});

test('both personal responses persist, affect subsequent dialogue and never alter score or credits',()=>{
  for(const answer of ['listen','label']){
    let profile=player();for(const id of ['mira_keepsakes','elin_spool','elin_music_box']){profile.area=rules.events[id].at[0];profile=commitStory(profile,{type:'event',id}).profile;}profile.area='clinic';
    const h=harness(profile);h.runner.interact('elin');const stale=h.spoken().choices[answer==='listen'?0:1][1];h.choose(answer==='listen'?'Sit and listen together':'Label the objects with Elin');stale();
    assert.equal(h.state().campaign.choices.mira_approach,answer);assert.equal(h.state().score,profile.score);assert.equal(h.state().credits,profile.credits);assert.equal(h.state().campaign.events.filter(id=>id==='mira_local').length,1);
    h.choose('Skip to the next choice');h.choose('Let them have this evening');h.runner.interact('elin');assert.match(h.spoken().text,answer==='listen'?/made up/:/Leave room/);
  }
});

test('scene callbacks cannot commit after identity changes, while historical voices use a recap',()=>{
  const h=harness(player(2));h.runner.interact('elin');h.choose('Skip to the next choice');h.switchIdentity();h.choose('Look for the keepsakes with her permission');assert(!h.state().campaign.events.includes('mira_keepsakes'));
  const old=harness(player(3));old.runner.interact('heart');assert.match(old.spoken().text,/Tomas/);assert.equal(old.spoken().choices.length,1);assert.deepEqual(old.state().campaign.choices,{});assert.equal(old.recaps(),0);
});

test('questions and fallback conditions remain read-only',()=>{
  const p=player();assert(matches(p,{all:[{event:'heart_voice'},{not:{event:'mira_local'}}]}));assert(!matches(p,{choice:{key:'mira_approach',value:'listen'}}));
  const custom=structuredClone(book);custom.scenes.family_quiet.choices=[{label:'Tell me more',kind:'question',next:'family_need_both'}];const original=structuredClone(p);let spoken;
  const runner=createDialogueRunner(custom,rules,{profile:()=>p,say:(...args)=>spoken=args,close(){},commit(){throw Error('Questions cannot commit.');},actions:{chapter_recap(){}}});runner.play('family_quiet');spoken[4][0][1]();assert.match(spoken[3],/Ren has/);assert.deepEqual(p,original);
});
