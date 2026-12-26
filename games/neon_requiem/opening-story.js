const event=id=>({event:id}),choice=(key,value)=>({choice:{key,value}});
export const openingStory={
  events:{
    clinic_blackout:{clue:'The clinic loses power when the street’s memory fails. Mira does not yet know the cause.'},
    clinic_stable:{recap:'Ren’s parcel stabilized the clinic. Mira supplied capsules and an ether cell for the repair journey.'},
    lyra_joined:{clue:'The reactor heart is a portable regulator of existing power. It is not a generator.'},
    gate_opened:{clue:'Orin: when the Warden charges, guard both heroes on the following round.'},
    intake_chart:{clue:'SERVICE powers the bridge. Latch it before switching to LIFT. Containment needs its independent feed.'},
    service_latched:{sound:'power'},containment_safe:{sound:'power'},shortcut_opened:{sound:'power'},
    heart_installed:{sound:'clinic_restore'},
    heart_voice:{sound:'voice',clue:'Tomas spoke through the heart: Switchyard, Platform Nine, the last departure. Tell Tamsin he kept the seat.',recap:'The clinic has steady power. A passenger’s voice opened a new investigation; the regulator stays with Mira.'},
    maintenance_log:{clue:'Maintenance log: “Public supply disconnected. Internal occupancy: retained.”'},
    mira_local:{sounds:{listen:'memory',label:null}},
  },
  encounters:{warden:{recap:'The Warden’s control shell is disabled. The independent feed keeps containment alive. The regulator was safely recovered.'}},
  choices:{heart_question:{people:'Kai first asked who was still on the train.',place:'Kai first asked where the voice could be reached.'},mira_approach:{listen:'Elin and June chose to sit and share the unfinished song.',label:'Elin and June labelled the keepsakes together, leaving room for tomorrow.'}},
  quests:{mira:{title:'A Name to Keep',branches:[
    {when:event('mira_local'),status:'deferred',text:'Lantern stage resolved. Ask Edda when Brinewake becomes available; no public testimony has been authorized.'},
    {when:{all:[event('elin_spool'),event('elin_music_box')]},status:'active',text:'Bring both keepsakes to Elin.'},
    {when:event('elin_spool'),status:'active',text:'Spool found; inspect the shrine bench for Elin’s music box.'},
    {when:event('elin_music_box'),status:'active',text:'Music box found; ask Ren for Elin’s embroidered spool.'},
    {when:event('mira_keepsakes'),status:'active',text:'Ask Ren for Elin’s spool and inspect the shrine bench for her music box.'},
    {when:event('clinic_stable'),status:'available',text:'Ask Elin whether a familiar object would help.'},
    {status:'unavailable',text:'Help stabilize Mira’s clinic first.'},
  ]}},
  world:{
    clinicLight:{values:['dim','emergency','steady'],branches:[{when:event('heart_installed'),value:'steady'},{when:event('clinic_blackout'),value:'emergency'},{value:'dim'}]},
    marketLight:{values:['dim','steady'],branches:[{when:event('heart_installed'),value:'steady'},{value:'dim'}]},
    familyArrangement:{values:['none','listen','label'],branches:[{when:choice('mira_approach','listen'),value:'listen'},{when:choice('mira_approach','label'),value:'label'},{value:'none'}]},
    containment:{values:['unknown','independent'],branches:[{when:event('containment_safe'),value:'independent'},{value:'unknown'}]},
    bridge:{values:['unlatched','latched'],branches:[{when:event('service_latched'),value:'latched'},{value:'unlatched'}]},
    shortcut:{values:['locked','open'],branches:[{when:event('shortcut_opened'),value:'open'},{value:'locked'}]},
  },
};
