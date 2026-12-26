import test from 'node:test';
import assert from 'node:assert/strict';
import {validateStory,worldState,storyJournal,commitCue} from '../story.js';
import {openingStory} from '../opening-story.js';
import {archiveStory} from '../archive-story.js';
import {preparationStory} from '../preparation-story.js';
import {contract,readCheckpoint,commitStory} from '../checkpoints.js';
const rules={events:contract.campaign.OPENING_EVENTS,encounters:contract.campaign.OPENING_ENCOUNTERS,choices:contract.campaign.OPENING_CHOICES};
const legacy=quest=>readCheckpoint({...contract.legacyEmptyState(),started:true,quest});
function apply(p,id,choice){p={...p,area:rules.events[id].at[0]};return commitStory(p,{type:'event',id,...(choice?{choice}:{})}).profile;}

test('story metadata rejects unregistered facts, missing recaps and contradictory world conditions',()=>{
  assert.deepEqual(validateStory(openingStory,rules),[]);
  const invalid=structuredClone(openingStory);invalid.events.unregistered={recap:'A premature ending.'};delete invalid.choices.mira_approach.label;invalid.world.clinicLight.branches[0].when={all:[{event:'heart_installed'},{not:{event:'shortcut_opened'}}]};
  const errors=validateStory(invalid,rules);assert(errors.some(e=>e.includes('Unknown events')));assert(errors.some(e=>e.includes('choice recap')));assert(errors.some(e=>e.includes('Contradictory')));
});

test('reloaded story facts derive consistent world changes, clues and deferred quest stages',()=>{
  for(const response of ['listen','label']){
    let p=legacy(2);p=apply(p,'heart_installed');p=apply(p,'heart_voice','place');for(const id of ['mira_keepsakes','elin_spool','elin_music_box'])p=apply(p,id);p=apply(p,'mira_local',response);
    const restored=readCheckpoint(JSON.parse(JSON.stringify(p))),world=worldState(restored,openingStory),journal=storyJournal(restored,openingStory);
    assert.equal(world.clinicLight,'steady');assert.equal(world.marketLight,'steady');assert.equal(world.familyArrangement,response);assert.equal(world.containment,'independent');assert.equal(world.shortcut,'open');
    assert.equal(journal.choices.length,2);assert.equal(journal.quests[0].status,'deferred');assert.match(journal.quests[0].text,/no public testimony/);assert(journal.clues.some(c=>c.includes('Tomas')));
    assert.deepEqual(world,worldState(p,openingStory));assert.deepEqual(journal,storyJournal(p,openingStory));
    const before=structuredClone(p);for(let i=0;i<5;i++){worldState(p,openingStory);storyJournal(p,openingStory);}assert.deepEqual(p,before,'rendering/revisiting cannot award or mutate progress');
  }
});

test('legacy completed journeys have a lead without fabricated responses or optional completion',()=>{
  const p=legacy(3),journal=storyJournal(p,openingStory);assert.equal(journal.choices.length,0);assert.equal(journal.quests[0].status,'available');assert.equal(worldState(p,openingStory).familyArrangement,'none');assert(journal.clues.some(c=>c.includes('Platform Nine')));
});

test('only an accepted event boundary can request its optional cue',()=>{
  let p={...legacy(2),area:'clinic'},command={type:'event',id:'heart_installed'},result=commitStory(p,command);
  assert(result.changed);assert.equal(commitCue(command,openingStory),'clinic_restore');p=result.profile;
  result=commitStory(p,command);assert.equal(result.changed,false);assert.equal(result.reason,'already_committed');
  assert.equal(commitCue({type:'event',id:'mira_local',choice:'label'},openingStory),null);assert.equal(commitCue({type:'event',id:'mira_local',choice:'listen'},openingStory),'memory');assert.equal(commitCue({type:'encounter',id:'warden'},openingStory),null);
});

test('story validation rejects silent misspelled cue metadata',()=>{
  const invalid=structuredClone(openingStory);
  invalid.events.heart_installed={cue:'clinic_restore'};
  assert(validateStory(invalid,rules).some(error=>error.includes('Use sound instead of cue')));
  for(const [id,story]of [['reset_location',archiveStory],['broadcast_sent',archiveStory],['districts_prepared',preparationStory]])assert.equal(commitCue({type:'event',id},story),'power');
});
