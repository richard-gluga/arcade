// Presentation derived from settled facts. No save writes, rewards or callbacks.
import {matches,validateCondition} from './dialogue.js';
const sounds=['power','clinic_restore','voice','memory'];
export function validateStory(story,rules){
  const errors=[];
  for(const type of ['events','encounters'])for(const [id,entry]of Object.entries(story[type]??{})){
    if(!Object.hasOwn(rules[type],id))errors.push('Unknown '+type+' reference: '+id);
    if(Object.hasOwn(entry,'cue'))errors.push('Use sound instead of cue for story audio: '+id);
    if(entry.sound&&!sounds.includes(entry.sound))errors.push('Unknown story sound: '+id);
    if(entry.sounds){const key=rules.events[id]?.choice;for(const [answer,sound]of Object.entries(entry.sounds))if(!rules.choices[key]?.includes(answer)||sound!==null&&!sounds.includes(sound))errors.push('Unknown answer/sound: '+id);}
  }
  for(const [id,answers]of Object.entries(story.choices??{}))if(!Object.hasOwn(rules.choices,id)||Object.keys(answers).length!==rules.choices[id].length||!rules.choices[id].every(answer=>typeof answers[answer]==='string'))errors.push('Incomplete or unknown choice recap: '+id);
  for(const [kind,groups]of [['world',story.world],['quest',story.quests]])for(const [id,definition]of Object.entries(groups??{})){
    const branches=definition.branches??[];
    if(!branches.length||branches.at(-1).when)errors.push(kind+' '+id+' needs a fallback.');
    branches.forEach((branch,i)=>{
      errors.push(...validateCondition(branch.when,rules,kind+' '+id+'.'+i));
      if(!branch.when&&i!==branches.length-1)errors.push(kind+' '+id+' has an early unconditional branch.');
      if(kind==='world'&&!definition.values.includes(branch.value))errors.push('Unknown world state: '+id);
      if(kind==='quest'&&(!['unavailable','available','active','deferred','resolved','closed'].includes(branch.status)||typeof branch.text!=='string'))errors.push('Invalid quest stage: '+id);
    });
  }
  return errors;
}
export function worldState(profile,story){
  return Object.fromEntries(Object.entries(story.world).map(([id,definition])=>[id,definition.branches.find(branch=>matches(profile,branch.when)).value]));
}
export function storyJournal(profile,story){
  const events=new Set([...(profile.campaign?.events??[]),...(profile.journey?.events??[])]),encounters=new Set([...(profile.campaign?.encounters??[]),...(profile.journey?.encounters??[])]),answers={...profile.campaign?.choices,...profile.journey?.choices},clues=[],recaps=[],choices=[];
  for(const [id,entry]of Object.entries(story.events)){if(events.has(id)){if(entry.clue)clues.push(entry.clue);if(entry.recap)recaps.push(entry.recap);}}
  for(const [id,entry]of Object.entries(story.encounters)){if(encounters.has(id)){if(entry.clue)clues.push(entry.clue);if(entry.recap)recaps.push(entry.recap);}}
  for(const [id,values]of Object.entries(story.choices))if(Object.hasOwn(answers,id)&&Object.hasOwn(values,answers[id]))choices.push(values[answers[id]]);
  const quests=Object.entries(story.quests).map(([id,definition])=>({id,title:definition.title,...definition.branches.find(branch=>matches(profile,branch.when))}));
  return {clues,recaps,choices,quests};
}
export function commitCue(command,story){
  if(command.type==='power')return 'power';
  if(command.type!=='event')return null;
  const entry=story.events[command.id];return entry?.sound??entry?.sounds?.[command.choice]??null;
}
