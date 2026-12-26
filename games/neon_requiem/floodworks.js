// Only explicit confirmations cross a settled save boundary. Unfinished paper
// comparisons belong to this scene/identity and never grant durable evidence.
export const WATER_STATES=[
  {name:'HOLD',preview:'Emergency circulation stays on. Service-channel water is HIGH; the vault feed stays connected. Raised manual catwalks remain dry.'},
  {name:'SERVICE DRAIN',preview:'Service water drops below the inspection threshold. The vault feed remains connected. Clear the pump sentry, then record the service latch. Raised manual returns remain dry.'},
  {name:'VAULT BYPASS',preview:'The vault branch loses external pump pressure. Connect grounding in the residential passage before confirming isolation there. Recorded latches and raised manual returns stay open.'},
];
export const VAULT_PAPERS={
  emergency_order:{name:'Original authorization',lines:[['Kai','Emergency authority, issued during the Silence thirty years ago. Permission to retain full human imprints for seventy-two hours.'],['Lyra','The people who had voluntarily recorded memories before the disaster were not agreeing to this. The order treats the expanded retention as a temporary emergency measure.'],['Kai','There is an expiry date. We need the pages that followed it.']]},
  renewal_folios:{name:'Renewal folios',lines:[['Lyra','Successive administrations renewed the emergency authority. The deadline was extended, then the review became a formality. The last renewal is dated this year.'],['Kai','Here is annex nine. The same authorization chain appears on our train’s transfer sleeve, six months ago.'],['Lyra','Thirty years of renewals; a recent occupied transfer. Related decisions at different times. We should preserve that distinction in the copy.']]},
  requiem_schedule:{name:'Current Requiem schedule',lines:[['Lyra','REQUIEM: district stabilization through expanded memory withdrawal. The schedule lists present households, not just retained imprints.'],['Kai','Sela’s ferry permit number is here. Issued this month. And Edda’s current relief register lists these residents collecting meals.'],['Lyra','They are alive. The failing network is already taking memories; this schedule expands it across whole districts. These papers establish the targets. The actual reset controls are recorded at the Civic Archive.']]},
};
export function createFloodworks(api){
  const p=()=>api.profile(),done=id=>p().journey.events.includes(id),cleared=id=>p().journey.encounters.includes(id);
  let serial=0,reviewEpoch=null,observed=new Set();
  const resetReview=()=>{observed.clear();reviewEpoch=api.epoch();};const cancel=()=>serial++;
  const actors={Kai:['RIFTBLADE',0],Lyra:['SPELL ENGINEER',2],Controls:['FLOODWORKS · WRITTEN INSTRUCTIONS',null],'Dock mechanic':['RELIEF CREW',22],'Pump technician':['RELIEF CREW',23]};
  function say(who,text,choices=[['Continue',api.close]]){const ticket=++serial,epoch=api.epoch();api.say(who,...actors[who],text,choices.map(([label,fn])=>[label,()=>{if(ticket===serial&&epoch===api.epoch()&&api.canAct())fn();}]));}
  function scene(lines,choices){let index=0;const show=()=>say(...lines[index],index===lines.length-1?choices:[['Continue',()=>{index++;show();}],['Skip to the next choice',()=>{index=lines.length-1;show();}]]);show();}
  const record=(id,next=api.close)=>()=>{if(api.commit({type:'event',id}))next();};
  function diagram(){scene([
    ['Controls','SERVICE ROUTE · 1. Clear the pump sentry. 2. Select SERVICE DRAIN and record the service latch here. 3. In the passage, clear its sentry and CONNECT grounding.'],
    ['Controls','VAULT ROUTE · 4. Return here and select VAULT BYPASS. 5. Confirm isolation at the passage cabinet. These recorded latches keep the raised manual routes open under every later setting.'],
    ['Lyra','Keep VAULT BYPASS and grounding CONNECTED for the Dredger. When it charges, that combination removes its hull armor for our next round. Interrupt cancels the discharge; otherwise both of us should Guard. The recovery sockets are free.'],
  ],[['Review the water selector',water],['Close the diagram',api.close]]);}
  function water(){say('Controls','WATER GAUGE · '+WATER_STATES[p().journey.puzzles.water].name+'. '+WATER_STATES[p().journey.puzzles.water].preview,[
    ...WATER_STATES.map((state,value)=>['Preview '+state.name,()=>say('Controls','PREVIEW · '+state.preview+' No setting has changed yet.',[['Confirm '+state.name,()=>{api.commit({type:'puzzle',id:'water',value});water();}],['Keep the current setting',water]])]),
    [done('flood_lowered')?'Review the recorded service latch':'Record the service latch',()=>{
      if(done('flood_lowered'))return say('Controls','The service latch is recorded and mechanically secured. The residential passage stays accessible under every water setting.');
      if(!cleared('pump_sentry'))return say('Lyra','Clear the pump sentry before recording this latch. Lightning breaks its ward.');
      if(p().journey.puzzles.water!==1)return say('Controls','Select SERVICE DRAIN, then record the latch. No resource was spent; every setting can be previewed first.');
      record('flood_lowered',()=>{api.close();api.toast('Service latch secured · Residential passage open.');})();
    }],['Read the full route diagram',diagram],['Leave the controls',api.close],
  ]);}
  function grounding(){const connected=p().journey.puzzles.grounding;say('Controls','GROUNDING · '+(connected?'CONNECTED':'DISCONNECTED')+'. Water setting at the pumps: '+WATER_STATES[p().journey.puzzles.water].name+'. The raised return to the pump selector remains open.',[
    ...[true,false].map(value=>['Preview '+(value?'CONNECTED':'DISCONNECTED'),()=>say('Controls','PREVIEW · '+(value?'The cabinet bonds the vault branch to a safe ground.':'The cabinet disconnects that bond; a charging Dredger will keep its hull braced.')+' Recorded manual routes stay open. This preview changes nothing.',[['Confirm '+(value?'CONNECTED':'DISCONNECTED'),()=>{api.commit({type:'puzzle',id:'grounding',value});grounding();}],['Keep the current setting',grounding]])]),
    [done('flood_isolated')?'Review recorded isolation':'Confirm vault isolation',()=>{
      if(done('flood_isolated'))return say('Controls','The vault isolation latch is recorded. Later comparisons do not revoke access. The Dredger’s charging intake still depends on the current bypass and grounding settings.');
      if(!cleared('passage_sentry'))return say('Lyra','Clear the passage sentry before confirming isolation. Fire weakens its armor.');
      if(!p().journey.puzzles.grounding)return say('Controls','Connect grounding here before confirming isolation.');
      if(p().journey.puzzles.water!==2)return say('Controls','Return to the pump galleries and select VAULT BYPASS. Then confirm isolation here. The raised return is always open.');
      record('flood_isolated',()=>{api.close();api.toast('Vault isolation recorded · Municipal records accessible.');})();
    }],['Leave the cabinet',api.close],
  ]);}
  function paper(id){scene(VAULT_PAPERS[id].lines,done('emergency_orders')?[['Review complete',api.close]]:[['Add to the current paper comparison',()=>{observed.add(id);api.close();api.toast(`Unfinished comparison · ${observed.size}/3 papers read. Cross-reference before leaving or reloading.`);}],['Leave the comparison unfinished',api.close]]);}
  function review(){
    if(done('emergency_orders'))return say('Lyra','The seventy-two-hour order was repeatedly renewed. The six-month passenger transfer used that authority, and the current Requiem schedule targets living residents. Our copied sources are recorded; the originals remain intact.');
    const missing=Object.keys(VAULT_PAPERS).filter(id=>!observed.has(id));
    if(missing.length)return say('Lyra','Unfinished comparison. Still inspect: '+missing.map(id=>VAULT_PAPERS[id].name).join('; ')+'. Leaving the vault or reloading clears this unrecorded review.',missing.map(id=>['Approach '+VAULT_PAPERS[id].name,()=>{api.close();api.approach(id);}]).concat([['Close the comparison',api.close]]));
    scene([['Kai','The original order expired after seventy-two hours. The renewals kept it alive for thirty years, including the transfer we traced from the station.'],['Lyra','Now Requiem will take memories from living residents across whole districts. These are dated orders, supported by current permits and relief receipts. We do not need anybody’s private testimony to establish that.'],['Kai','We copy the sources and preserve the originals for Edda. Then release the public drainage controller.'],['Lyra','The Dredger is a nonliving pump machine. Disabling its repeating emergency loop does not touch the independent containment of people’s imprints. The clinic regulator stays installed at Lantern.']], [['Record the original orders',record('emergency_orders')],['Keep reviewing',api.close]]);
  }
  function crew(){const safe=done('floodworks_restored');
    if(done('crew_rescued'))return say('Dock mechanic','The skiff and equipment are back with the relief team. Thank you. Our badge helps you get more from a med capsule; it trades a little attack and spell power for that support.');
    if(p().area==='brinewake')return say('Pump technician','The public drainage repair got us safely home. Our skiff and tool cases are still held by the passage mooring sentry. Recovering them would help the relief team, whenever you have time. The passenger ferry is already safe.');
    if(!cleared('crew_sentry'))return say('Lyra',safe?'The crew are safe in Brinewake. Their equipment and relief skiff remain behind the mooring sentry. This optional recovery never gates ferry service.':'The crew can wait on this raised alcove, but their relief skiff is held by the mooring sentry. Disable it if we can help now. Restoring public drainage also opens their way out.',[['Face the optional mooring sentry',()=>{api.close();api.battle('crew_sentry');}],['Come back later',api.close]]);
    scene(safe?[['Lyra','The mooring control is free. We send the skiff and sealed tools back to the crew in town.'],['Kai','The relief team left two capsules and a Dock crew badge in the return box.']]:[['Dock mechanic','The mooring is free. We can take the skiff along the service channel now. We’ll bring blankets and the pump tools back to the refuge.'],['Pump technician','Take these two capsules and our Dock crew badge. Keep the vault feed bypassed and grounded when the Dredger charges; its intake opens against the pressure drop.']],[[safe?'Return the crew’s equipment':'Release the crew and relief skiff',record('crew_rescued')],['Leave this unfinished',api.close]]);
  }
  function encounter(id){
    if(cleared(id))return say('Lyra','The machine’s control routine is disabled. This route stays clear.');
    if(id==='crew_sentry')return crew();
    if(id==='dredger'){
      if(!done('emergency_orders'))return say('Lyra','Cross-reference all three original papers before touching this controller. We need a clear record of what this emergency system is doing.');
      const prepared=p().journey.puzzles.water===2&&p().journey.puzzles.grounding;
      return say('Lyra','BRACED HULL reduces all our damage by 45%. Lightning is its weakness. '+(prepared?'The feed is bypassed and grounded: its intake will open during each charge, removing that reduction.':'The feed is NOT prepared: its charging intake will stay braced. Return to the pump selector for VAULT BYPASS and the passage cabinet for CONNECTED grounding.')+' Kai can Interrupt an announced charge for 6 MP, exposing it and cancelling the discharge. Otherwise Guard BOTH heroes. The vault recovery socket is free.',[['Disable the Dredger',()=>{api.close();api.battle(id);}],['Prepare first',api.close]]);
    }
    say('Lyra',id==='pump_sentry'?'Lightning breaks the pump sentry’s ward. The free recovery socket is behind us.':'Fire weakens the passage sentry’s armor. The raised route back to recovery remains open.',[['Face the floodworks sentry',()=>{api.close();api.battle(id);}],['Prepare first',api.close]]);
  }
  function interact(point){cancel();if(reviewEpoch!==api.epoch())resetReview();const id=point.id;
    if(id==='water_panel')water();else if(id==='water_diagram')diagram();else if(id==='grounding')grounding();else if(VAULT_PAPERS[id])paper(id);else if(id==='orders_review')review();
    else if(['pump_sentry','passage_sentry','crew_sentry','dredger'].includes(id))encounter(id);
    else if(['dock_mechanic','pump_technician','relief_skiff'].includes(id))crew();
    else if(id==='flood_recovery')say('Controls','Independent recovery socket · Restore the party freely without changing the water route.',[['Restore HP & MP · Free',()=>{api.recover();api.close();api.toast('Party restored · HP and MP fully recovered.');}],['Leave',api.close]]);
    else if(id==='dispatch_desk')say('Kai','Rescue-service dispatch ledgers. Some signatures use my old unit number. Record the original emergency orders, then compare my roster from the station platform service desk.');
    else return false;return true;
  }
  interact.cancel=cancel;interact.resetReview=resetReview;interact.review=()=>[...observed];return interact;
}
