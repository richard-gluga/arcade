import { AREAS,recordedHelp } from './core.js';
import { DISTRIBUTION_SELECTORS,DISTRIBUTION_SETTINGS } from './spire.js';
import { spireStory } from './spire-story.js';
import { endingStory } from './ending-story.js';
import { contract } from './checkpoints.js';
import { planTravel,archiveEntrance } from './travel.js';
import { worldState,storyJournal } from './story.js';
import { openingStory } from './opening-story.js';
import { switchyardStory } from './switchyard-story.js';
import { stationStory } from './station-story.js';
import { floodworksStory } from './floodworks-story.js';
import { WATER_STATES } from './floodworks.js';
import { glassrootStory } from './glassroot-story.js';
import { observatoryStory } from './observatory-story.js';
import { memorialStory } from './memorial-story.js';
import { archiveStory } from './archive-story.js';
import { preparationStory } from './preparation-story.js';
import { preparationRecord } from './preparation.js';
import { crownwardStory } from './crownward-story.js';
import { EXHIBITS } from './crownward.js';
import { personalStory } from './personal-story.js';
import { OPTICS } from './observatory.js';
import { brinewakeStory } from './brinewake-story.js';
export const worldPresentation=profile=>({...worldState(profile,openingStory),...worldState(profile,stationStory),...worldState(profile,floodworksStory),...worldState(profile,observatoryStory),...worldState(profile,personalStory),...worldState(profile,memorialStory),...worldState(profile,crownwardStory),...worldState(profile,archiveStory),...worldState(profile,endingStory)});
const done=(p,id)=>p.campaign.events.includes(id), cleared=(p,id)=>p.campaign.encounters.includes(id);

export function worldPoints(profile) {
  const presentation=worldPresentation(profile);
  return AREAS[profile.area].points.filter(point=>{
    if(!profile.campaign)return !(point.id==='lyra'&&profile.quest>=1)&&!(point.id==='warden'&&profile.quest>=2)&&!(point.id==='cache'&&profile.chest);
    if(point.id==='lyra')return !done(profile,'lyra_joined');
    if(['intake_drone','gallery_sentinel','warden'].includes(point.id))return !cleared(profile,point.id);
    if(point.id==='city_notice')return profile.journey.events.includes('broadcast_sent');
    if(['distribution_sentry','echo_sentry','requiem_engine'].includes(point.id))return !profile.journey.encounters.includes(point.id);
    if(point.id==='approach_patrol')return !profile.journey.encounters.includes('distribution_sentry')&&!recordedHelp(profile,'checkpoint_escort');
    if(point.id==='echo_coil')return !profile.journey.encounters.includes('echo_sentry')&&!recordedHelp(profile,'dock_boats');
    if(['engine_martial','engine_arcane'].includes(point.id))return !profile.journey.encounters.includes('requiem_engine');
    if(point.id==='service_descent')return profile.journey.events.includes('choir_passage_open');
    if(point.id==='records_sentry')return !profile.journey.encounters.includes('records_sentry')&&!profile.journey.events.includes('reset_location');
    if(['adjudicator','martial_seal','arcane_seal'].includes(point.id))return !profile.journey.encounters.includes('adjudicator');
    if(point.id==='archive_sentry')return !profile.journey.encounters.includes('archive_sentry')&&!profile.journey.events.includes('archive_discrepancy');
    if(['staff_entrance','service_entrance'].includes(point.id))return profile.journey.events.includes('archive_access')&&point.id===archiveEntrance(profile);
    if(point.id==='cache')return !done(profile,'reactor_cache')&&!profile.chest;
    if(point.id==='shortcut_return')return done(profile,'shortcut_opened');
    if(['signal_sentry','platform_sentry','conductor','pump_sentry','passage_sentry','crew_sentry','dredger','root_sentry','lens_sentry','glasshart','memorial_keeper'].includes(point.id))return !profile.journey.encounters.includes(point.id);
    if(point.id==='clinic_rest')return done(profile,'heart_voice');
    if(point.id==='watch_colleague')return profile.journey.events.includes('orin_orders');
    if(point.id==='hospice_panel')return profile.journey.events.includes('regulator_proven');
    if(point.id==='hospice_rest')return profile.journey.events.includes('regulator_proven');
    if(['homes','bathhouse_repair'].includes(point.id))return profile.journey.events.includes('floodworks_restored');
    if(['dock_mechanic','pump_technician'].includes(point.id)){const safe=profile.journey.events.some(id=>['floodworks_restored','crew_rescued'].includes(id));return profile.area==='brinewake'?safe:!safe;}
    if(point.id==='tram'||point.id==='workshop_repair')return profile.journey.events.includes('tram_restored');
    return true;
  }).map(point=>{
    if(!profile.campaign)return point;
    if(profile.area==='clinic'&&presentation.familyArrangement==='listen'&&point.id==='june')return {...point,x:1120,y:595};
    if(profile.area==='market'&&point.id==='city_notice')return {...point,name:profile.journey.events.includes('ending_settled')?'Morning & reconstruction':'Coordination table',markerOffset:75,role:profile.journey.events.includes('ending_settled')?'Current care, recorded policy and the first morning':'District operation, shelter and supplies'};
    if(point.id==='voss'&&profile.journey.events.includes('voss_offer'))return {...point,name:'Retained offer',sprite:null,description:'The recorded response and enforcement order'};
    if(point.id==='voss_disposition'&&profile.journey.events.includes('voss_resolution'))return {...point,name:'Voss disposition',sprite:null,role:'Retained civilian-process record'};
    const selectorIndex=DISTRIBUTION_SELECTORS.findIndex(s=>s.id===point.id);if(selectorIndex>=0)return {...point,name:DISTRIBUTION_SELECTORS[selectorIndex].name+' · '+(profile.journey.events.includes('distribution_balanced')?'LATCHED':DISTRIBUTION_SETTINGS[profile.journey.puzzles.distribution[selectorIndex]])};
    const exhibit=EXHIBITS.find(e=>e.id===point.id);if(exhibit)return {...point,name:exhibit.name+' · '+(profile.journey.events.includes('archive_discrepancy')||profile.journey.puzzles.archive&exhibit.bit?'corrected':'review')};
    const optic=OPTICS.find(o=>o.id===point.id);if(optic)return {...point,name:optic.name+' · '+optic.settings[profile.journey.puzzles.lenses[OPTICS.indexOf(optic)]]};
    const names={passenger_case:presentation.memorialRecord==='copied'?'Passenger case · recorded':'Passenger case',memorial_reader:profile.journey.events.includes('memorial_signal')?'Reader · trace recorded':'Isolated reader',hospice_panel:presentation.hospicePanel==='accessible'?'Panel · carers’ threshold tested':'Hospice diagnostic panel',hospice_garden:presentation.garden==='food'?'Food garden · shared meals':presentation.garden==='rehab'?'Sensory garden · accessible rest':'Hospice garden',platform_log:'Service desk · watch and rescue files',root_selector:'Roots · '+profile.journey.puzzles.roots.toUpperCase(),water_panel:'Water · '+WATER_STATES[profile.journey.puzzles.water].name,grounding:'Ground · '+(profile.journey.puzzles.grounding?'CONNECTED':'DISCONNECTED'),bathhouse_repair:presentation.bathhouseShutoff==='manual'?'Manual shutoff':'Pump isolator',relief_skiff:profile.journey.events.includes('floodworks_restored')?'Crew equipment recovery':'Relief skiff',selector:'Selector · '+profile.campaign.power.toUpperCase(),bridge_latch:presentation.bridge==='latched'?'Bridge · latched':'Bridge latch',containment:presentation.containment==='independent'?'Containment · safe':'Containment panel',lift:profile.campaign.power==='lift'?'Lift · powered':'Lift · no power',shortcut:presentation.shortcut==='open'?'Door · unlocked':'Maintenance door',...(profile.journey.events.includes('tram_restored')?{timetable:'Memorial & departures',workshop_repair:presentation.workshopLamp==='live-warning'?'Relay · LIVE warning tested':'Workshop relay'}:{})};
    return names[point.id]?{...point,name:names[point.id]}:point;
  });
}

export const OBJECTIVES={
  clinic:['A lantern in the rain','Visit Mira’s clinic beside the plaza.','market','clinic'],
  parcel:['Buy the clinic time','Collect Mira’s emergency parcel from Ren’s stall.','market','ren'],
  delivery:['Keep the clinic running','Bring Ren’s parcel to Mira.','clinic','mira'],
  recruit:['Find a steady heartbeat','Speak to Lyra near the memory shrine.','market','lyra'],
  gate:['The repair route','Ask Orin to open the eastern gate.','market','sentinel'],
  chart:['Read before disconnecting','Inspect the circuit diagram in the reactor intake.','reactor','chart'],
  drone:['A hostile frequency','Clear the intake drone. Lightning breaks its ward.','reactor','intake_drone'],
  service:['Make a way back','Route power to SERVICE, cross the bridge, and latch it.','reactor','selector'],
  sentinel:['The maintenance watch','Clear the armored gallery sentinel. Fire weakens its shell.','reactor_gallery','gallery_sentinel'],
  containment:['Protect what is inside','Secure the independent containment feed at the gallery panel.','reactor_gallery','containment'],
  shortcut:['A door that stays open','Release the maintenance door from inside.','reactor_gallery','shortcut'],
  lift:['A current to the heart','Return to the intake selector and route power to LIFT.','reactor','selector'],
  warden:['A borrowed heartbeat','Take the gallery lift. Disable the Warden’s control shell.','reactor_gallery','lift'],
  return:['Bring the heart home','Return to Mira’s clinic with the regulator.','clinic','mira'],
  voice:['A voice through the wire','Listen to the newly installed clinic regulator.','clinic','heart'],
  switchyard:['The last departure','Follow the northern service road to Tamsin’s workshop at Switchyard.','switchyard','tamsin'],
  timetable:['A train that carried nobody','Compare the public timetable with Tamsin’s maintenance order.','switchyard','timetable'],
  pell:['The passenger nobody counted','Ask Pell by the canteen about the last departure.','switchyard','pell'],
  briefing:['Three accounts, one departure','Bring the timetable discrepancy and Pell’s account to Tamsin.','switchyard','tamsin'],
  station:['The signal-room watch','Enter the station and clear the signal sentry. Lightning breaks its ward.','station_signals','signal_sentry'],
  signals:['Reconstruct the last route','Read the written signal guide, set the three selectors, then confirm the route.','station_signals','signals'],
  platform:['The abandoned platform','Clear the platform sentry. Fire weakens its armor.','station_platform','platform_sentry'],
  tracks:['The train arrives','Set the platform selector to NINE and align the berth.','station_platform','track_selector'],
  evidence:['Who was on the train?','Inspect all three evidence objects, then cross-reference them in the carriage.','station_carriage','carriage_review'],
  conductor:['A sequence we can break','Disable the Conductor’s control shell. Interrupt a charge, or guard its marked target.','station_carriage','conductor'],
  tram:['Bring the names home','Bring the copied passenger record and district controller release to Tamsin.','switchyard','tamsin'],
  brinewake:['The drowned register','Ask Sela in Brinewake about the flood and the municipal archive.','brinewake','sela'],
  register:['Names the city omitted','Compare Edda’s paper register with the Authority household roll.','brinewake','edda'],
  flood_briefing:['The route below the water','Bring the vault reference to Sela and review the service route.','brinewake','sela'],
  glassroot:['An independent district','Find Iona in Glassroot and ask about the original district regulators.','glassroot','iona'],
  observatory_briefing:['A claim we can test','Ask Iona for the observatory test route and its limits.','glassroot','iona'],
  observatory:['The greenhouse watch','Enter the observatory greenhouse and clear the root sentry. Lightning breaks its ward.','observatory_greenhouse','root_sentry'],
  roots:['A living conductor','Preview REGULATOR at the root selector, confirm it, then secure the service latch.','observatory_greenhouse','root_selector'],
  lens_watch:['The optical watch','Clear the lens sentry. Fire weakens its armor.','observatory_lens','lens_sentry'],
  lenses:['Accounts and apparatus','Compare both recordings with the physical record, align CLEAR → FOCUS → SERVICE, then record the conclusion.','observatory_lens','lens_review'],
  glasshart:['What sustains the guardian','Disable the Glasshart. Choose which support to target first, and Interrupt announced restoration.','observatory_regulator','glasshart'],
  regulator_test:['A result people can check','Return to Iona and run the public load test in Glassroot.','glassroot','iona'],
  lyra_admission:['The cost of a clean reading','Sit with Lyra at the hospice bench and hear her account. Free recovery remains separate.','glassroot','hospice_rest'],
  crownward_lead:['The records above the rain','Visit Registrar Sen in Crownward to request the original routing files.','crownward','sen'],
  archive_approach:['How we enter','Choose Sen’s public hearing, Joss’s staff support or Daro’s maintenance inspection. All reach the same sources.','crownward','sen'],
  archive_watch:['The catalogue’s obsolete watch','Enter the gallery through your recorded approach. Lightning breaks the nonliving indexer’s ward.','archive_exhibits','archive_sentry'],
  archive_captions:['What the captions left out','Restore the limited consent, expiry and living-district targets beside the three retained sources.','archive_exhibits','catalogue_desk'],
  archive_review:['Compare the corrected history','Record the three corrected captions and original routing-file reference at the catalogue desk.','archive_exhibits','catalogue_desk'],
  archive_records_lead:['The original routing file','Read cabinet RC-4 for the current requisitions and independent-feed shutdown procedure.','archive_records','routing_file'],
  records_watch:['The original-file lock','Clear the nonliving records sentry. Fire weakens its armor; independent care remains open.','archive_records','records_sentry'],
  voss_response:['The requested transfer','Speak with Voss. Inspect his terms before recording an explicit response. The regulator stays at the clinic.','archive_records','voss'],
  adjudicator:['The command seals','Face the Adjudicator. Watch ACTIVE and NEXT edicts; break a support to lift its command ban.','archive_enforcement','adjudicator'],
  broadcast:['The order leaves the room','Voss advanced the reset queue. Return to Sen’s public relay in Crownward with the originals and shutdown procedure.','crownward','sen'],
  lantern_preparation:['Carry the procedure home','Return to Lantern’s coordination table. Review the district roles, supplies and optional help before committing the operation.','market','city_notice'],
  district_operation:['The district operation','The team and kit are recorded. Take the lower Spire service road when ready; town services and personal quests remain available.','market','spire'],
  morning_after:['The first ordinary morning','Return to Lantern’s reconstruction table. Share the first morning, then keep exploring the recovering city.','market','city_notice'],
  campaign_complete:['The city after the Requiem','The campaign is complete. Visit the five districts, review your recorded policy and finish suitable personal quests.','market','city_notice'],
  distribution_watch:['The local-service lock','Take Lantern’s lower Spire road and disable the distribution guardian. Lightning breaks its ward; the extra patrol, if present, is weak to fire.','spire_distribution','distribution_sentry'],
  distribution_links:['Local supply, independent care','Preview and confirm LOCAL SERVICE at all three selectors, then latch district service at the review.','spire_distribution','distribution_review'],
  echo_watch:['The inhabited galleries','Disable the nonliving echo guardian. Fire weakens it; its separate coil, if present, is weak to lightning.','spire_echoes','echo_sentry'],
  echo_bridge:['A passage without a price','Review fixed records, responsive inhabitants and unanswered care channels, then explicitly open the service bridge.','spire_echoes','echo_review'],
  voss_disposition:['Answering for the order','Settle Voss’s interim civilian disposition. The hearing is always available; supervised work requires his explicit acknowledgement.','spire_echoes','voss_disposition'],
  engine:['The city remembers','Read the crown procedure and disable the Requiem Engine. Inhabited care stays independent of its three combat phases.','spire_crown','requiem_engine'],
  policy_pending:['The reset is stopped','The forced requisitions are cancelled. Compare the two civic policies at the crown and confirm your choice. Care, travel and personal quests remain open.','spire_crown','network_policy'],
  floodworks:['The pump watch','Enter the pump galleries and clear the pump sentry. Lightning breaks its ward.','flood_pumps','pump_sentry'],
  water:['Lower the service channel','Preview SERVICE DRAIN at the pump selector, confirm it, then record the service latch.','flood_pumps','water_panel'],
  passage_watch:['The passage watch','Clear the residential passage sentry. Fire weakens its armor.','flood_passage','passage_sentry'],
  grounding:['A safe electrical return','Preview CONNECTED at the passage cabinet and confirm grounding.','flood_passage','grounding'],
  bypass:['Release the vault pressure','Return to the pump selector and confirm VAULT BYPASS.','flood_pumps','water_panel'],
  isolation:['Record the isolation','With VAULT BYPASS and grounding connected, confirm isolation at the passage cabinet.','flood_passage','grounding'],
  orders:['What the emergency became','Inspect all three original papers and cross-reference them in the municipal vault.','flood_vault','orders_review'],
  dredger:['Break the repeating cycle','Disable the Dredger. Keep bypass and grounding prepared; Interrupt its charge or Guard both heroes.','flood_vault','dredger'],
  drainage:['Bring the originals home','Return to Sela in Brinewake and confirm stable public drainage.','brinewake','sela'],
};
export function objectiveFor(profile) {
  let id=contract.campaign.openingObjective(profile.campaign);
  if(id==='switchyard'){
    const events=profile.journey?.events??[],encounters=profile.journey?.encounters??[];
    if(events.includes('epilogue_seen'))id='campaign_complete';
    else if(events.includes('ending_settled'))id='morning_after';
    else if(encounters.includes('requiem_engine'))id='policy_pending';
    else if(events.includes('voss_resolution'))id='engine';
    else if(events.includes('choir_passage_open'))id='voss_disposition';
    else if(events.includes('distribution_balanced'))id=encounters.includes('echo_sentry')?'echo_bridge':'echo_watch';
    else if(events.includes('districts_prepared'))id=encounters.includes('distribution_sentry')?'distribution_links':'distribution_watch';
    else if(events.includes('broadcast_sent'))id='lantern_preparation';
    else if(encounters.includes('adjudicator'))id='broadcast';
    else if(events.includes('voss_offer'))id='adjudicator';
    else if(events.includes('reset_location'))id='voss_response';
    else if(events.includes('archive_discrepancy'))id=encounters.includes('records_sentry')?'archive_records_lead':'records_watch';
    else if(events.includes('archive_access'))id=!encounters.includes('archive_sentry')?'archive_watch':profile.journey.puzzles.archive!==7?'archive_captions':'archive_review';
    else if(events.includes('sen_request'))id='archive_approach';
    else if(events.includes('regulator_proven'))id=events.includes('lyra_admission')?'crownward_lead':'lyra_admission';
    else if(events.includes('observatory_access'))id=!encounters.includes('root_sentry')?'observatory':!events.includes('root_conduit')?'roots':!encounters.includes('lens_sentry')?'lens_watch':!events.includes('lenses_aligned')?'lenses':!encounters.includes('glasshart')?'glasshart':'regulator_test';
    else if(events.includes('floodworks_restored'))id=!events.includes('iona_account')?'glassroot':!events.includes('observatory_access')?'observatory_briefing':'observatory';
    else if(events.includes('floodworks_access'))id=!encounters.includes('pump_sentry')?'floodworks':!events.includes('flood_lowered')?'water':!encounters.includes('passage_sentry')?'passage_watch':!events.includes('flood_isolated')?(!profile.journey.puzzles.grounding?'grounding':profile.journey.puzzles.water!==2?'bypass':'isolation'):!events.includes('emergency_orders')?'orders':!encounters.includes('dredger')?'dredger':'drainage';
    else if(events.includes('tram_restored'))id=!events.includes('sela_request')?'brinewake':!events.includes('register_reviewed')?'register':!events.includes('floodworks_access')?'flood_briefing':'floodworks';
    else if(events.includes('station_access'))id=!encounters.includes('signal_sentry')?'station':!events.includes('route_reconstructed')?'signals':!encounters.includes('platform_sentry')?'platform':!events.includes('tracks_aligned')?'tracks':!events.includes('carriage_evidence')?'evidence':!encounters.includes('conductor')?'conductor':'tram';
    else if(events.includes('tamsin_request'))id=!events.includes('timetable_read')?'timetable':!events.includes('pell_account')?'pell':'briefing';
  }
  const row=OBJECTIVES[id];
  const objective={id,title:row[0],text:row[1],area:row[2],point:row[3]};
  if(id==='switchyard'&&profile.area==='switchyard')return {...objective,text:'Speak to Tamsin at the repair workshop on the west side of the square.'};
  if(id==='clinic'&&profile.area==='clinic')return {...objective,area:'clinic',point:'mira',text:'Speak to Mira and help steady the clinic lantern.'};
  if(id==='service'&&profile.area==='reactor_gallery')return {...objective,area:profile.area,point:'bridge_latch',text:'Pull the bridge latch before diverting its power.'};
  if(id==='service'&&profile.area==='reactor'&&profile.campaign.power==='service')return {...objective,point:'service_bridge',text:'Cross the service bridge and secure its mechanical latch.'};
  if(id==='warden'&&profile.area==='reactor_heart')return {...objective,area:profile.area,point:'warden'};
  return objective;
}

export const travel=(profile,id)=>planTravel(profile,id,AREAS);

export function journalFor(profile) {
  const journal=storyJournal(profile,openingStory);
  const investigation=storyJournal(profile,switchyardStory);
  journal.clues.push(...investigation.clues);journal.recaps.push(...investigation.recaps);
  const station=storyJournal(profile,stationStory);journal.clues.push(...station.clues);journal.recaps.push(...station.recaps);
  const brinewake=storyJournal(profile,brinewakeStory);journal.clues.push(...brinewake.clues);journal.recaps.push(...brinewake.recaps);journal.choices.push(...brinewake.choices);journal.quests=journal.quests.map(quest=>brinewake.quests.find(next=>next.id===quest.id)??quest);
  const flood=storyJournal(profile,floodworksStory);journal.clues.push(...flood.clues);journal.recaps.push(...flood.recaps);journal.quests.push(...flood.quests);
  const glass=storyJournal(profile,glassrootStory);journal.clues.push(...glass.clues);journal.recaps.push(...glass.recaps);journal.quests.push(...glass.quests);
  const observatory=storyJournal(profile,observatoryStory);journal.clues.push(...observatory.clues);journal.recaps.push(...observatory.recaps);journal.choices.push(...observatory.choices);
  const personal=storyJournal(profile,personalStory);journal.clues.push(...personal.clues);journal.recaps.push(...personal.recaps);journal.choices.push(...personal.choices);
  for(const quest of personal.quests){const index=journal.quests.findIndex(old=>old.id===quest.id);if(index>=0)journal.quests[index]=quest;else journal.quests.push(quest);}
  const archive=storyJournal(profile,archiveStory);journal.clues.push(...archive.clues);journal.recaps.push(...archive.recaps);journal.choices.push(...archive.choices);
  const preparation=storyJournal(profile,preparationStory);journal.clues.push(...preparation.clues);journal.recaps.push(...preparation.recaps);
  const spire=storyJournal(profile,spireStory);journal.clues.push(...spire.clues);journal.recaps.push(...spire.recaps);journal.choices.push(...spire.choices);
  const ending=storyJournal(profile,endingStory);journal.clues.push(...ending.clues);journal.recaps.push(...ending.recaps);journal.choices.push(...ending.choices);
  if(profile.journey.events.includes('districts_prepared'))journal.recaps.push(preparationRecord(profile));
  const civic=storyJournal(profile,crownwardStory);journal.clues.push(...civic.clues);journal.recaps.push(...civic.recaps);journal.choices.push(...civic.choices);
  const memorial=storyJournal(profile,memorialStory);journal.clues.push(...memorial.clues);journal.recaps.push(...memorial.recaps);journal.quests.push(...memorial.quests);
  if(profile.campaign.legacy!==null)journal.recaps.unshift('Your prototype journey is preserved. Previously earned supplies, opened caches and victories are not awarded again.');
  return {...journal,objective:objectiveFor(profile),optional:journal.quests.map(quest=>quest.title+': '+quest.text).join(' ')};
}
