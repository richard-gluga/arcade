const event=id=>({event:id});
export const memorialStory={events:{
  memorial_signal:{sound:'power',recap:'The Memorial Line’s isolated local signal was traced and its manual platform latch released. Traction and extraction remain disconnected; no person’s shelter is connected to the reader.'},
  memorial_complete:{sound:'memory',clue:'The Memorial Line copies corroborate Ren’s freight route, Kai’s rescue-unit shift and Tomas’s fixed service message. The receiving manifest, actual orders and present consent remain with their original sources. A familiar tag is not recovered memory.',recap:'The passenger case was recorded. A spare service charm became available and two ether cells were supplied once; personal belongings stayed for their families. The shared charm trades 2 physical damage from each hero for 20 extra starting Resonance. Equipment and personal choices remain unchanged.'},
},encounters:{memorial_keeper:{recap:'The Memorial Keeper’s nonliving control routine was disabled. Its adaptive coils changed weakness after elemental hits; its announced sweep could be interrupted or guarded. No person’s containment was involved.'}},choices:{},quests:{
  memorial:{title:'The Memorial Line',branches:[
    {when:event('memorial_complete'),status:'resolved',text:'The corroborating records are copied. The passenger’s charm is available in shared equipment; the line and free recovery remain open.'},
    {when:{encounter:'memorial_keeper'},status:'active',text:'Inspect the passenger case on the memorial platform and decide when to record the copies and accept the optional charm.'},
    {when:event('memorial_signal'),status:'active',text:'Enter the memorial platform, read Tomas’s fixed message and prepare at its free recovery socket. Disable the nonliving keeper to open the passenger case.'},
    {when:event('tram_restored'),status:'available',text:'Pell knows the disused passage west of Switchyard’s station. Trace its isolated signal reader to open an optional platform. Main evidence and later travel do not depend on this detour.'},
    {status:'deferred',text:'Restore Switchyard’s tram to reach the old service passage. This exploration route is optional.'},
  ]},
},world:{memorialRecord:{values:['unexamined','copied'],branches:[{when:event('memorial_complete'),value:'copied'},{value:'unexamined'}]}}};
