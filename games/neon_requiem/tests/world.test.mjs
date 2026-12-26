import test from 'node:test';
import assert from 'node:assert/strict';
import { contract, readCheckpoint, commitStory } from '../checkpoints.js';
import { AREAS, walkable, Combat, settleCombat } from '../core.js';
import { worldPoints, objectiveFor, journalFor, travel } from '../world.js';
const legacy=quest=>readCheckpoint({...contract.legacyEmptyState(),started:true,quest});
function step(profile,command){
  const definition=command.type==='power'?null:(command.type==='event'?contract.campaign.OPENING_EVENTS:contract.campaign.OPENING_ENCOUNTERS)[command.id];
  profile={...profile,area:definition?.at[0]??'reactor'};
  const result=commitStory(profile,command);assert(result.changed,result.reason);return result.profile;
}

test('route requirements are explicit, entry points walkable and every room retains a return route',()=>{
  const fresh=readCheckpoint(null);assert.match(travel(fresh,'gate').reason,/clinic/);
  assert.equal(travel(fresh,'clinic').area,'clinic');
  const ready=legacy(1);assert.equal(travel(ready,'gate').area,'reactor');
  assert.match(travel({...ready,area:'reactor'},'service_bridge').reason,/SERVICE/);
  const restored=legacy(2);
  for(const [area,id] of [['clinic','clinic_exit'],['reactor','exit'],['reactor_gallery','gallery_exit'],['reactor_heart','heart_exit']]){
    for(const power of ['off','service','lift']){
      const profile={...restored,area,campaign:{...restored.campaign,power}},destination=travel(profile,id);
      assert.equal(destination.reason,undefined,`${area} can leave with ${power}`);
      assert(walkable(destination.area,destination.spawn.x,destination.spawn.y));
    }
  }
  for(const area of Object.values(AREAS))assert(walkable(Object.keys(AREAS).find(id=>AREAS[id]===area),area.spawn.x,area.spawn.y));
});

test('journal directs players to the current interaction and keeps choices apart from clues',()=>{
  assert.equal(objectiveFor({...readCheckpoint(null),area:'clinic'}).point,'mira');
  let p=legacy(1);p=step(p,{type:'event',id:'intake_chart'});p=step(p,{type:'encounter',id:'intake_drone'});
  assert.equal(objectiveFor(p).point,'selector');p=step(p,{type:'power',value:'service'});
  assert.equal(objectiveFor(p).point,'service_bridge');
  assert.equal(objectiveFor({...p,area:'reactor_gallery'}).point,'bridge_latch');
  const migrated=journalFor(legacy(3));assert.match(migrated.objective.text,/Switchyard/);assert.equal(migrated.choices.length,0);assert(migrated.recaps.some(text=>text.includes('prototype')));
  assert(migrated.clues.some(text=>text.includes('Tomas')));assert.match(migrated.optional,/Elin/);
});

test('authored sentries settle combat before campaign facts and stay cleared on revisits',()=>{
  let p=step(legacy(1),{type:'event',id:'intake_chart'});
  const fight=new Combat(p,{encounterId:'intake_drone',random:()=>0});assert.equal(fight.enemies.length,1);
  while(!['won','lost'].includes(fight.phase)){if(fight.phase==='player')fight.act('spark',0);else fight.enemyStep();}
  assert.equal(fight.phase,'won');settleCombat(p,fight);assert(contract.validState(p));
  assert.equal(p.campaign.encounters.includes('intake_drone'),false,'simulation cannot advance story at a visual callback');
  p=commitStory(p,{type:'encounter',id:'intake_drone'}).profile;
  assert(!worldPoints(p).some(point=>point.id==='intake_drone'));
  const settled=structuredClone(p);assert.equal(settleCombat(p,fight),null);assert.deepEqual(p,settled);
  assert.equal(commitStory(p,{type:'encounter',id:'intake_drone'}).changed,false);
  const failed=new Combat({...p,area:'reactor_gallery'},{encounterId:'gallery_sentinel'});failed.phase='lost';settleCombat(p,failed);
  assert.equal(p.area,'market');assert(!p.campaign.encounters.includes('gallery_sentinel'));assert.equal(p.score,settled.score);
});
