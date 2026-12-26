export const LOCAL_CAPACITY={available:72,essential:60,margin:12,demand:100};
export const OPTICS=[
  {id:'intake_lens',name:'Intake',settings:['CLOSED','FILTERED','CLEAR'],solution:2,preview:['No beam enters the route.','A reduced beam reaches the transfer; it cannot pass the service calibration.','The full test beam reaches the transfer prism.']},
  {id:'transfer_lens',name:'Transfer',settings:['BYPASS','FOCUS','SCATTER'],solution:1,preview:['Light bypasses the receiver through the observation return.','Light is focused into the receiver shutter.','Light disperses into the shielded calibration screen.']},
  {id:'receiver_lens',name:'Receiver',settings:['SERVICE','STORE','DUMP'],solution:0,preview:['Light reaches the regulator service circuit.','Light enters the isolated reserve store.','Light returns to the shielded discharge path.']},
];
export const opticsAligned=p=>OPTICS.every((o,i)=>p.journey.puzzles.lenses[i]===o.solution);
export const OBSERVATORY_ACCOUNTS={
  public_account:{name:'Dedication recording',lines:[['Recording','DEDICATION RECORDING · Thirty years ago, after the Silence: “Local regulation failed us. Central routing was the only workable response.”'],['Lyra','A fixed public recording. It tells us what the administration claimed, not what the equipment actually did.']]},
  worker_account:{name:'Worker’s handover',lines:[['Recording','MAINTENANCE HANDOVER · Same week, before the dedication: “Coil G-4 held its test load. Order 18 directs us to isolate it and hand routing to the central office. I have sealed the strip in the service compartment.”'],['Kai','Another dated recording, not a living witness we can question. We need the numbered order and the strip it refers to.']]},
  physical_record:{name:'Sealed test strip',lines:[['Lyra','Commissioning strip G-4: stable through the rated test. Its intact dated seal matches the handover. Order 18 follows the test and instructs a bypass; it does not record a failed coil.'],['Kai','The local equipment passed before administrators ordered isolation. That resolves the disagreement here. It does not tell us how every district was treated.'],['Lyra','Or what this neglected machine can support now. We still need a present load test in Glassroot.']]},
};
export function createObservatory(api){
  const p=()=>api.profile(),done=id=>p().journey.events.includes(id),cleared=id=>p().journey.encounters.includes(id);
  let serial=0,reviewEpoch=null,observed=new Set();
  const cancel=()=>{serial++;api.previewCapacity?.(null);};
  const actors={Kai:['RIFTBLADE',0],Lyra:['SPELL ENGINEER',2],Iona:['FORMER CHOIR ENGINEER',24],Nemi:['HOSPICE GARDENER',25],Controls:['OBSERVATORY · WRITTEN INSTRUCTIONS',null],Recording:['DATED NONLIVING RECORD',null],Meter:['GLASSROOT · PUBLIC LOAD TEST',null]};
  function say(who,text,choices=[['Continue',api.close]]){const ticket=++serial,epoch=api.epoch();api.say(who,...actors[who],text,choices.map(([label,fn])=>[label,()=>{if(ticket===serial&&epoch===api.epoch()&&api.canAct())fn();}]));}
  function scene(lines,choices,onLine){let index=0;const show=()=>{onLine?.(index);say(...lines[index],index===lines.length-1?choices:[['Continue',()=>{index++;show();}],['Skip to the next choice',()=>{index=lines.length-1;show();}]]);};show();}
  const record=(id,next=api.close,choice)=>()=>{if(api.commit({type:'event',id,...(choice?{choice}:{})}))next();};
  function roots(){const state=p().journey.puzzles.roots;say('Controls','ROOT CIRCUIT · '+state.toUpperCase()+'. The seed tray has an independent reserve. The service latch and manual return are mechanical.',[
    ...['garden','regulator'].map(value=>['Preview '+value.toUpperCase(),()=>say('Controls','PREVIEW · '+(value==='garden'?'The conductor feeds the existing garden branch.':'The conductor feeds the regulator service branch.')+' No setting changes until confirmed. The seed batch and recorded access stay safe.',[['Confirm '+value.toUpperCase(),()=>{api.commit({type:'puzzle',id:'roots',value});roots();}],['Keep the current branch',roots]])]),
    [done('root_conduit')?'Review the service latch':'Secure the service latch',()=>{
      if(done('root_conduit'))return say('Controls','The mechanical latch is recorded. The lens-room route stays open under either root setting.');
      if(!cleared('root_sentry'))return say('Lyra','Clear the root sentry before securing this latch. Lightning breaks its ward.');
      if(state!=='regulator')return say('Controls','Confirm REGULATOR, then secure the service latch. No consumable is required.');
      record('root_conduit',()=>{api.close();api.toast('Living conductor connected · Lens chamber open.');})();
    }],['Leave the selector',api.close],
  ]);}
  function lens(index){const optic=OPTICS[index],current=p().journey.puzzles.lenses[index];say('Controls',`${optic.name.toUpperCase()} · ${optic.settings[current]} (${current}). ${optic.preview[current]}`,optic.settings.map((name,value)=>['Preview '+name,()=>say('Controls','PREVIEW · '+optic.preview[value]+' Nothing has changed yet.',[['Confirm '+name,()=>{const lenses=[...p().journey.puzzles.lenses];lenses[index]=value;api.commit({type:'puzzle',id:'lenses',value:lenses});lens(index);}],['Keep this lens',()=>lens(index)]])]).concat([['Read the complete route',diagram],['Leave the controls',api.close]]));}
  function diagram(){scene([['Controls','SERVICE CALIBRATION · Intake CLEAR (2) → Transfer FOCUS (1) → Receiver SERVICE (0). The written positions are the solution; colour is not needed.'],['Controls','Clear the lens sentry. Compare the public dedication and worker’s handover with the sealed test strip, then record the evidence and alignment at the comparison station. Manual returns remain open.'],['Lyra','Current path: '+OPTICS.map((o,i)=>o.settings[p().journey.puzzles.lenses[i]]).join(' → ')+'. '+(opticsAligned(p())?'The test beam reaches the service circuit.':'The service path is not aligned yet.')]], [['Approach the intake shutter',()=>{api.close();api.approach('intake_lens');}],['Close the diagram',api.close]]);}
  function account(id){scene(OBSERVATORY_ACCOUNTS[id].lines,done('lenses_aligned')?[['Review complete',api.close]]:[['Add to the current comparison',()=>{observed.add(id);api.close();api.toast(`Unfinished comparison · ${observed.size}/3 sources. Record the alignment before leaving or reloading.`);}],['Leave this unrecorded',api.close]]);}
  function review(){
    if(done('lenses_aligned'))return say('Lyra','The dated strip and Order 18 show a passing local coil was deliberately bypassed. Both recordings remain in context. Our optical alignment and comparison are recorded; present capacity still comes from the public test.');
    if(!cleared('lens_sentry'))return say('Lyra','Clear the lens sentry before recording the service calibration. Fire weakens its armor.');
    const missing=Object.keys(OBSERVATORY_ACCOUNTS).filter(id=>!observed.has(id));
    if(missing.length)return say('Lyra','Still compare: '+missing.map(id=>OBSERVATORY_ACCOUNTS[id].name).join('; ')+'. Leaving this room or reloading clears the unfinished comparison.',missing.map(id=>['Approach '+OBSERVATORY_ACCOUNTS[id].name,()=>{api.close();api.approach(id);}]).concat([['Close',api.close]]));
    if(!opticsAligned(p()))return say('Controls','The evidence is reviewed, but the optical route is incomplete. Set CLEAR (2) → FOCUS (1) → SERVICE (0). The written diagram remains available.',[['Read the route',diagram],['Leave',api.close]]);
    scene([['Kai','The public story says the local coil failed. The dated physical record shows it passed before an order disconnected it. We can record that specific discrepancy without pretending the machine is still as strong as it was.'],['Lyra','The service beam reaches the regulator. I secure the mechanical door latch; later optical changes will not take away our return. The Glasshart protects a machine, not a person’s containment.']], [['Record the comparison and lens alignment',record('lenses_aligned')],['Keep reviewing',api.close]]);
  }
  function encounter(id){
    if(cleared(id))return say('Lyra','The control routine is disabled. This route stays clear.');
    say('Lyra',id==='glasshart'?'The Glasshart has two separate targets: Shield root reduces guardian damage by 40%; Mending root restores 30 HP after its action. Both roots are weak to fire; the guardian is weak to lightning. Choose which support to disable first. Its announced restoration can regrow one root or heal its own reserve for 80 HP. Interrupt cancels that sequence. Defeating the guardian disables both roots. Recovery is free behind us.':id==='root_sentry'?'Lightning breaks the root sentry’s ward. The seed tray is optional and stays safe under either conductor setting.':'Fire weakens the lens sentry’s armor. The manual return to free recovery remains open.',[[id==='glasshart'?'Face the Glasshart':'Face the observatory sentry',()=>{api.close();api.battle(id);}],['Prepare first',api.close]]);
  }
  function test(){scene([
    ['Iona','The guardian’s service lock is released. The apparatus now runs independently. This public meter uses Glassroot service units: 100 was this district’s pre-crisis demand, not the whole city’s. We start with a controlled load.'],
    ['Nemi','Essential care, clean water and community food draw 60 units. The feed holds. The fountain and decorative lighting stay off.'],
    ['Lyra','At 72 units the regulator reaches its safe operating ceiling. We return the working load to 60. That leaves 12 units of margin, not 40 units of spare supply.'],
    ['Kai','Enough to protect essential services, with shifts and repairs. Not enough to restore the old consumption, and not a new source of energy.'],
    ['Iona','Brinewake’s cooling and tidal feed, and Switchyard’s timing, remain necessary. Crownward holds the original routing orders and reset controls. A local machine cannot revoke the Requiem by itself.'],
    ['Lyra','I can apply this bounded distribution as Ward: 12 MP, 25% less party damage for two enemy rounds. It refreshes rather than stacks. The repair kit has four capsules and three ether cells. We record the measured limit and the restoration plan together.'],
  ],[['Record the 72-unit result and restoration plan',record('regulator_proven',()=>{api.close();api.toast('Essential services restored · Ward available · Speak with Lyra at the hospice bench.');})],['Leave the result unrecorded',api.close]],index=>api.previewCapacity?.({available:72,load:index===0?0:index===1?60:index===2?72:60}));}
  function admission(){
    if(done('lyra_admission'))return rest();
    scene([['Lyra','Iona left the original project thirty years ago. My part was later. From twenty-two to twenty-seven I signed diagnostics because the readings met the specification. I did not demand to know whose memories made those readings possible.'],['Kai','You were maintaining a system whose history your mentor had concealed.'],['Lyra','That explains some of it. It does not absolve me of the questions I stopped asking. Clean figures made it easy to treat the work as harmless.'],['Lyra','Now we have an alternative with a limit everyone can see. I want carers and workers to be able to challenge my settings, not just trust another engineer.']], [['Listen before answering',record('lyra_admission',()=>response('listen'),'listen')],['Ask what she will change',record('lyra_admission',()=>response('challenge'),'challenge')],['Leave this conversation unfinished',api.close]]);
  }
  function response(value){scene(value==='listen'?[['Kai','I am listening. That is not the same as deciding that nothing was harmed. Tell me what you will do when the next clean reading hides a difficult question.'],['Lyra','Ask who bears the cost. Keep the controls readable. Let the people using them set the limits with me.']]:[['Kai','What changes tomorrow? People need something they can check, even when you are not in the room.'],['Lyra','A labelled alarm they can set. A manual shutoff they can reach. A service record that names who agreed to the setting. I will do the repairs with them.']], [['Let the conversation rest',api.close]]);}
  function rest(){const details=[];if(done('garden_restored'))details.push(['Nemi',p().journey.choices.garden_use==='food'?'The first food beds are planted. Meals and water shifts belong on the same noticeboard.':'The first accessible rehabilitation paths are planted. Rest and supported movement need a place in the timetable too.']);if(done('lyra_glassroot'))details.push(['Lyra','The carers set the new diagnostic threshold themselves. The labelled panel stays within reach.']);
    scene([['Kai',p().journey.choices.lyra_response==='listen'?'I heard what you said. We can keep listening while we do work people can inspect.':'You named concrete changes. We can keep checking them with the people who use the equipment.'],['Lyra','Seventy-two available. Sixty for essential services. Twelve held in reserve. For once the hopeful answer includes the limit, right there on the public meter.'],...details,['Kai','Then that is what we take to Crownward: a workable plan and the evidence for it. Not a promise that shortages disappear.']],done('rest_glassroot')?[['Leave the bench',api.close]]:[['Finish the hospice rest',record('rest_glassroot')],['Leave without recording a rest',api.close]]);
  }
  function interact(point){cancel();if(reviewEpoch!==api.epoch()){observed.clear();reviewEpoch=api.epoch();}const id=point.id;
    if(p().area==='glassroot'){
      if(['iona','capacity_meter'].includes(id)&&cleared('glasshart')&&!done('regulator_proven'))test();
      else if(id==='hospice_rest'&&done('regulator_proven'))admission();else return false;
      return true;
    }
    if(!p().area.startsWith('observatory_'))return false;
    if(id==='root_selector')roots();
    else if(id==='root_diagram')say('Controls','GARDEN feeds the established beds. REGULATOR feeds the service circuit. Clear the root sentry, confirm REGULATOR and secure the mechanical latch. The protected seed tray has its own reserve, and all manual returns stay open.',[['Review the selector',roots],['Close',api.close]]);
    else if(OPTICS.some(o=>o.id===id))lens(OPTICS.findIndex(o=>o.id===id));
    else if(id==='lens_diagram')diagram();else if(OBSERVATORY_ACCOUNTS[id])account(id);else if(id==='lens_review')review();
    else if(['root_sentry','lens_sentry','glasshart'].includes(id))encounter(id);
    else if(id==='seed_tray')say('Lyra',done('seeds_collected')?'The viable batch is recorded safely with us. Nothing more is taken from this reserve.':'Nemi’s note: viable seeds, separate reserve. The root selector will not destroy this batch. Taking it is optional; the main regulator and Ward do not depend on it.',done('seeds_collected')?[['Leave the tray',api.close]]:[['Take the viable seed batch',record('seeds_collected')],['Leave it safe for later',api.close]]);
    else if(id==='observatory_recovery')say('Controls','Independent recovery socket · Free under every root and lens setting.',[['Restore HP & MP · Free',()=>{api.recover();api.close();api.toast('Party restored · HP and MP fully recovered.');}],['Leave',api.close]]);
    else if(id==='regulator_reference')say('Lyra',cleared('glasshart')?'The independent service circuit is released. Return to Iona and the public capacity meter in Glassroot to test an actual district load. The old rating is not a present result.':'Two botanical supports sustain this nonliving guardian: shielding and mending. Both can be targeted in battle. The recovery socket is free; the manual return stays open.');
    else return false;return true;
  }
  interact.cancel=cancel;interact.resetReview=()=>{observed.clear();reviewEpoch=api.epoch();cancel();};interact.review=()=>[...observed];return interact;
}
