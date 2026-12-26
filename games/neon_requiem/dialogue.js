// Declarative conversations. Opening a scene never commits its choice or reward.
const object=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const own=(value,key)=>Object.hasOwn(value,key);
export function matches(profile,condition){
  if(!condition)return true;
  const events=[...(profile.campaign?.events??[]),...(profile.journey?.events??[])],encounters=[...(profile.campaign?.encounters??[]),...(profile.journey?.encounters??[])],choices={...profile.campaign?.choices,...profile.journey?.choices};
  if(condition.event)return events.includes(condition.event);
  if(condition.encounter)return encounters.includes(condition.encounter);
  if(condition.choice)return choices[condition.choice.key]===condition.choice.value;
  if(condition.power)return profile.campaign?.power===condition.power;
  if(condition.not)return !matches(profile,condition.not);
  if(condition.all)return condition.all.every(c=>matches(profile,c));
  if(condition.any)return condition.any.some(c=>matches(profile,c));
  return false;
}
export function validateCondition(value,rules,path='condition'){
  const errors=[],fail=(path,message)=>errors.push(path+': '+message);
  const condition=(value,path)=>{
    if(value===undefined)return;
    if(!object(value)||Object.keys(value).length!==1){fail(path,'Condition must have exactly one operator.');return;}
    const [op,arg]=Object.entries(value)[0];
    if(op==='event'||op==='encounter'){if(typeof arg!=='string'||!own(op==='event'?rules.events:rules.encounters,arg))fail(path,'Unknown '+op+' reference.');}
    else if(op==='choice'){if(!object(arg)||Object.keys(arg).length!==2||!own(rules.choices,arg.key)||!rules.choices[arg.key].includes(arg.value))fail(path,'Unknown choice or answer.');}
    else if(op==='power'){if(!['off','service','lift'].includes(arg))fail(path,'Unknown power state.');}
    else if(op==='not')condition(arg,path+'.not');
    else if(op==='all'||op==='any'){
      if(!Array.isArray(arg)||!arg.length){fail(path,'Empty condition group.');return;}arg.forEach((v,i)=>condition(v,path+'.'+i));
      if(op==='all'){
        const positive=new Set(),negative=new Set(),values=new Map(),expanded=new Set();
        const collect=v=>{if(v?.all)return v.all.forEach(collect);if(v?.not)negative.add(JSON.stringify(v.not));else if(v){positive.add(JSON.stringify(v));if(v.event||v.encounter){const key=JSON.stringify(v),definition=(v.event?rules.events:rules.encounters)[v.event??v.encounter];if(definition&&!expanded.has(key)){expanded.add(key);(definition.requires??[]).forEach(id=>collect({event:id}));(definition.cleared??[]).forEach(id=>collect({encounter:id}));}}if(v.choice||v.power){const key=v.choice?.key??'power',answer=v.choice?.value??v.power;if(values.has(key)&&values.get(key)!==answer)fail(path,'Contradictory values for '+key+'.');values.set(key,answer);}}};
        arg.forEach(collect);if([...positive].some(p=>negative.has(p)))fail(path,'Contradictory condition and its negation.');
      }
    }else fail(path,'Unknown condition operator.');
  };
  condition(value,path);return errors;
}

export function validateBook(book,rules){
  const errors=[],fail=(path,message)=>errors.push(path+': '+message);
  if(!object(book)||!object(book.actors)||!object(book.scenes)||!object(book.npcs))return ['Book requires actors, scenes and NPC branches.'];
  for(const [id,actor]of Object.entries(book.actors))if(!object(actor)||typeof actor.role!=='string'||!(actor.sprite===null||Number.isSafeInteger(actor.sprite)&&actor.sprite>=0))fail('actor '+id,'Actor requires a role and a portrait index or null.');
  const condition=(value,path)=>errors.push(...validateCondition(value,rules,path));
  const kinds=['question','response','commitment','leave'];
  for(const [id,scene]of Object.entries(book.scenes)){
    const path='scene '+id;if(!object(scene)){fail(path,'Invalid scene.');continue;}
    if(!Array.isArray(scene.lines)||!scene.lines.length)fail(path,'Scene has no lines.');
    for(const [i,line]of (scene.lines??[]).entries())if(!Array.isArray(line)||line.length!==2||!own(book.actors,line[0])||typeof line[1]!=='string'||!line[1].trim())fail(path+'.line '+i,'Unknown speaker or empty line.');
    if(!Array.isArray(scene.choices)||!scene.choices.length)fail(path,'Scene has no exit or choice.');
    const labels=new Set();
    for(const [i,choice]of (scene.choices??[]).entries()){
      const at=path+'.choice '+i;if(!object(choice)){fail(at,'Invalid choice.');continue;}
      if(typeof choice.label!=='string'||!choice.label.trim()||labels.has(choice.label))fail(at,'Missing or duplicate label.');labels.add(choice.label);
      if(!kinds.includes(choice.kind))fail(at,'Choice must declare question, response, commitment or leave.');
      condition(choice.when,at+'.when');
      if(choice.next&&!own(book.scenes,choice.next))fail(at,'Unknown next scene.');
      if(choice.action&&!rules.actions?.includes(choice.action))fail(at,'Unknown presentation action.');
      if(choice.kind==='question'&&(choice.command||choice.action))fail(at,'A question cannot commit a change.');
      if(choice.kind==='leave'&&(choice.command||choice.action||choice.next))fail(at,'A leave choice cannot change the world.');
      if(choice.command){
        const command=choice.command,definition=rules.events[command.id];
        if(command.type!=='event'||!own(rules.events,command.id))fail(at,'Dialogue can commit registered story events, never encounter victories.');
        else if(definition.choice?!rules.choices[definition.choice]?.includes(command.choice):own(command,'choice'))fail(at,'Missing or invalid event answer.');
        else if(Object.keys(command).some(key=>!['type','id',...(definition.choice?['choice']:[])].includes(key)))fail(at,'Unexpected command field.');
        if(!['response','commitment'].includes(choice.kind))fail(at,'Only an explicit response or commitment may change the story.');
      }
      if(choice.kind==='response'&&!own(choice.command??{},'choice'))fail(at,'A personal response must record its explicit answer.');
    }
  }
  for(const [npc,branches]of Object.entries(book.npcs)){
    const path='npc '+npc;if(!Array.isArray(branches)||!branches.length){fail(path,'NPC has no branches.');continue;}const seen=new Set();
    branches.forEach((branch,i)=>{if(!object(branch)){fail(path,'Invalid branch.');return;}if(!own(book.scenes,branch.scene))fail(path,'Unknown branch scene.');condition(branch.when,path+'.'+i);if(!branch.when&&i!==branches.length-1)fail(path,'An unconditional branch must be last.');const key=JSON.stringify(branch.when);if(seen.has(key))fail(path,'Repeated branch condition.');seen.add(key);});
    if(branches.at(-1)?.when)fail(path,'NPC requires a final fallback conversation.');
  }
  return errors;
}

export function createDialogueRunner(book,rules,api){
  const errors=validateBook(book,rules);if(errors.length)throw new Error(errors.join('\n'));
  let active=null,serial=0;
  const cancel=()=>{active=null;serial++;};
  function play(id){
    const scene=book.scenes[id];if(!scene)throw new Error('Unknown dialogue scene: '+id);
    const ticket={id,index:0,serial:++serial,epoch:api.epoch?.()};active=ticket;
    const current=()=>active===ticket&&ticket.serial===serial&&ticket.epoch===api.epoch?.()&&(api.canAct?.()??true);
    const close=()=>{if(!current())return;cancel();api.close();};
    function show(){
      if(!current())return;const [speaker,text]=scene.lines[ticket.index],actor=book.actors[speaker],last=ticket.index===scene.lines.length-1;
      let choices;
      if(!last)choices=[['Continue',()=>{if(current()){ticket.index++;show();}}],['Skip to the next choice',()=>{if(current()){ticket.index=scene.lines.length-1;show();}}]];
      else choices=scene.choices.filter(choice=>matches(api.profile(),choice.when)).map(choice=>[choice.label,()=>{
        if(!current()||!matches(api.profile(),choice.when))return;
        if(choice.command&&!api.commit({...choice.command}))return;
        if(choice.next){play(choice.next);return;}
        if(choice.action){cancel();api.close();api.actions[choice.action]();return;}
        close();
      }]);
      if(!choices.length)choices=[['Continue',close]];
      api.say(speaker,actor.role,actor.sprite,text,choices);
    }
    show();
  }
  function interact(npc){const branches=book.npcs[npc];if(!branches)return false;const branch=branches.find(branch=>matches(api.profile(),branch.when));play(branch.scene);return true;}
  return {play,interact,cancel};
}
