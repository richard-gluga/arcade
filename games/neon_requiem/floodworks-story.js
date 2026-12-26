const event=id=>({event:id});
export const floodworksStory={events:{
  flood_lowered:{sound:'power',recap:'The service channel was drained and its mechanical latch recorded. Raised return routes remain open under every later water setting.'},
  flood_isolated:{sound:'power',recap:'The vault circuit was isolated with VAULT BYPASS and connected grounding. The recorded latch stays open; the Dredger’s charging intake still depends on the current external settings.'},
  emergency_orders:{clue:'The original seventy-two-hour emergency authority was renewed across thirty years. The six-month passenger transfer used its continuation. The current Requiem schedule targets living residents, corroborated by present permits and relief records. The reset controls belong to the Civic Archive.',recap:'The party copied the three original orders and preserved the paper sources. No private family testimony was required.'},
  floodworks_restored:{sound:'power',recap:'Sela confirmed stable drainage. Homes reopened, the passenger ferry resumed, and Brinewake supplied four capsules, three ether cells and recovery once. Kai learned Anchor; Grounding blade and Tidal lens are available. Iona’s independent regulator work in Glassroot is the next lead.'},
  crew_rescued:{recap:'The relief crew’s skiff and equipment were released. Two capsules and the Dock crew badge were granted once. Assistance recorded before district preparation can provide boats; later work supports continuing relief without rewriting that snapshot.'},
  rest_brinewake:{recap:'At the bathhouse after the flood, warm water returned in rationed shifts. Kai considered the people behind the paperwork while Lyra listened to a worker’s account of the inaccessible isolator.'},
  lyra_brinewake:{recap:'Lyra and the bathhouse workers fitted and tested an accessible manual shutoff, with a raised stop marker and written OPEN/CLOSED indication. The next service docket leads to Glassroot’s hospice.'},
},encounters:{dredger:{recap:'The nonliving Dredger’s repeating pump loop was disabled. No person’s containment was disconnected; Lantern’s clinic regulator stayed installed.'}},choices:{},quests:{
  crew:{title:'The Relief Skiff',branches:[
    {when:event('crew_rescued'),status:'resolved',text:'The crew and equipment are safe. The Dock crew badge and two capsules were granted once.'},
    {when:event('floodworks_restored'),status:'available',text:'The workers are safe at Brinewake’s dock. Recover their skiff and tools from the optional mooring sentry in the service passage.'},
    {when:event('flood_lowered'),status:'available',text:'Speak to the crew at the passage relief alcove. Clear the optional mooring sentry, then explicitly release the crew and skiff.'},
    {when:event('floodworks_access'),status:'deferred',text:'The service passage has a raised relief alcove. Lower the service water to reach it; this task is optional.'},
    {status:'unavailable',text:'Reach Brinewake’s floodworks investigation first.'},
  ]},
  lyra:{title:'The Cost of Knowing',branches:[
    {when:event('lyra_repaired'),status:'resolved',text:'The workers’ repairs and paired-ward practice are recorded. Shared ward is available.'},
    {when:event('lyra_brinewake'),status:'deferred',text:'The warning lamp and bathhouse manual shutoff are tested. The next service docket leads to Glassroot’s hospice. Consult the carers at its diagnostic panel after the public regulator demonstration.'},
    {when:{all:[event('lyra_switchyard'),event('floodworks_restored')]},status:'active',text:'Ask workers at Brinewake’s bathhouse isolator about its inaccessible shutoff.'},
    {when:event('lyra_switchyard'),status:'deferred',text:'The workshop LIVE warning is tested. Restore Brinewake’s public drainage before inspecting the bathhouse isolator.'},
    {when:event('tram_restored'),status:'available',text:'Ask about Lyra’s approval mark at Switchyard’s workshop relay. The operators kept fault notes.'},
    {status:'unavailable',text:'Restore the Switchyard district connection first.'},
  ]},
},world:{
  drainage:{values:['emergency','restored'],branches:[{when:event('floodworks_restored'),value:'restored'},{value:'emergency'}]},
  bathhouseShutoff:{values:['inaccessible','manual'],branches:[{when:event('lyra_brinewake'),value:'manual'},{value:'inaccessible'}]},
}};
