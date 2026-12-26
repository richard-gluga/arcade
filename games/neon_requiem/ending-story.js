const event=id=>({event:id}),choice=(key,value)=>({choice:{key,value}});
export const endingStory={events:{
 ending_settled:{sound:'power',clue:'The civic memory policy is recorded. The forced reset is stopped, individual care and consent remain protected, and public evidence survives. Return to Lantern’s reconstruction table for the first morning.',recap:'The party chose a future policy separately from the Engine’s shutdown and Voss’s civilian disposition. Verified handoffs, private testimony, unanswered care channels and individual farewell choices remain protected under either policy.'},
 epilogue_seen:{clue:'The first morning is recorded. The campaign is complete; the recovering city, ordinary services, practice and unfinished personal quests remain open.',recap:'EV-10 · Mira handed over a shift, Ren fed the reconstruction crew, and all five districts reported practical work ahead. Kai and Lyra chose another ordinary shift. The recorded operation stays historical; later personal work improves current care.'},
},encounters:{},choices:{memory_policy:{
 archive:'Limited voluntary archive: governed communication for consenting inhabitants, individual access/privacy limits and an exit procedure. New nonliving recordings are bounded and voluntary; no new full imprints. Staffing and verification use scarce capacity; rationing continues.',
 retire:'Network retirement: shared Choir routing and extraction close after verified handoffs. Continuing inhabitants use independent shelters; unanswered or unverified channels retain care. Central live services end, paper/nonliving evidence survives and capacity returns only gradually.',
}},quests:{},world:{
 civicPolicy:{values:['unsettled','archive','retire'],branches:[{when:choice('memory_policy','archive'),value:'archive'},{when:choice('memory_policy','retire'),value:'retire'},{value:'unsettled'}]},
 lanternMorning:{values:['waiting','morning'],branches:[{when:event('ending_settled'),value:'morning'},{value:'waiting'}]},
}};
