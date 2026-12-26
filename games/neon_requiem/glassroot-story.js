const event=id=>({event:id});
export const glassrootStory={events:{
  iona_account:{clue:'Iona helped design the early Choir, whose voluntary recorded-memory guidance was later expanded into compulsory full-imprint retention. She withdrew while people inside could not. Her original drawings describe neglected local regulators, not an unlimited power source.',recap:'Lyra challenged the history omitted from her technical teaching. Recording Iona’s account did not forgive her or resolve Lyra’s own later admission.'},
  observatory_access:{recap:'The test route is recorded: greenhouse root conductors → lens chamber → buried regulator. Read the labelled circuits, preserve the manual return and measure a limited load. Brinewake’s cooling/tidal supply and Switchyard’s timing remain necessary. Optional seed trays have an independent reserve.'},
},encounters:{},choices:{},quests:{nemi:{title:'A Garden for Tomorrow',branches:[
  {when:event('garden_restored'),status:'resolved',text:'The garden’s initial use is recorded. Its later expansion does not repeat the Hospice seed charm or rewrite preparation history.'},
  {when:event('seeds_collected'),status:'deferred',text:'The viable batch is saved. Finish the public regulator demonstration, then choose the first planting with Nemi.'},
  {when:event('observatory_access'),status:'available',text:'Collect Nemi’s optional viable batch from the protected greenhouse seed tray. The root selector will not destroy it, and collecting it never gates the main route.'},
  {when:event('floodworks_restored'),status:'available',text:'Speak to Nemi at Glassroot’s seed exchange about the hospice garden. No planting choice is made by asking.'},
  {status:'unavailable',text:'Reopen the upper canal to reach Glassroot first.'},
]}},world:{}};
