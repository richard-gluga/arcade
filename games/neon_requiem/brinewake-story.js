import {openingStory} from './opening-story.js';
const event=id=>({event:id});
export const brinewakeStory={events:{
  sela_request:{recap:'Sela explained the repeated emergency pump cycle, the bathhouse refuge and the unsafe ferry current. The raised road and tram remain safe.'},
  register_reviewed:{clue:'Edda’s dated signatures and relief receipts preserve the Marr and Vale households omitted by the Authority roll. The carriage transfer points to annex nine in the municipal vault; the original authorization and renewals remain there.'},
  floodworks_access:{recap:'Sela marked the maintenance route: pump galleries → residential service passage → municipal vault. Preview water changes and isolate the electrical feed before opening the vault circuit. Free recovery remains at the bathhouse.'},
  mira_records:{recap:'Edda copied administrative transfer dates for Elin and June. The copy contains no memory recording and grants no publication permission.'},
},encounters:{},choices:{mira_consent:{public:'Elin agreed to share only her chosen testimony; her memories are not public property.',private:'The family kept its testimony private. The investigation retains independent administrative evidence.'}},quests:{mira:{title:openingStory.quests.mira.title,branches:[
  {when:event('mira_resolution'),status:'resolved',text:'The family’s recorded publication choice remains respected. Mira’s clinic keeps the administrative copy.'},
  {when:event('mira_records'),status:'active',text:'Return to Mira’s clinic with the administrative copy and ask Elin and June what may be shared. Taking the copy did not authorize testimony.'},
  {when:{all:[event('mira_local'),event('register_reviewed')]},status:'active',text:'Ask Edda at Brinewake’s archive stall to compare the family’s voluntary clinic dates.'},
  {when:{all:[event('mira_local'),event('tram_restored')]},status:'active',text:'Compare Edda’s public register in Brinewake, then ask about the family’s administrative dates.'},
  ...openingStory.quests.mira.branches,
]}},world:{}};
