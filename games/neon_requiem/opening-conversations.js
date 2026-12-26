// Explicit questions, personal responses and commitments for the opening's
// family arc and voice scene. Later chapters use the same authoring format.
const event=id=>({event:id}),not=id=>({not:event(id)}),choice=(key,value)=>({choice:{key,value}});
const leave=(label='Continue')=>({label,kind:'leave'});
const commit=(label,id,next)=>({label,kind:'commitment',command:{type:'event',id},...(next?{next}:{})});
const response=(label,id,value,next)=>({label,kind:'response',command:{type:'event',id,choice:value},next});
export const openingConversations={
  actors:{Kai:{role:'RIFTBLADE',sprite:0},Lyra:{role:'SPELL ENGINEER',sprite:2},Mira:{role:'STREET MEDIC',sprite:3},Elin:{role:'PATIENT · FORMER SEAMSTRESS',sprite:8},June:{role:'ELIN’S DAUGHTER',sprite:9},Tomas:{role:'VOICE THROUGH THE REGULATOR',sprite:null}},
  npcs:{
    elin:[
      {when:choice('mira_approach','listen'),scene:'family_after_listen'},
      {when:choice('mira_approach','label'),scene:'family_after_label'},
      {when:not('clinic_stable'),scene:'family_quiet'},
      {when:not('mira_keepsakes'),scene:'family_permission'},
      {when:{all:[event('elin_spool'),event('elin_music_box')]},scene:'family_decision'},
      {when:event('elin_spool'),scene:'family_need_music'},
      {when:event('elin_music_box'),scene:'family_need_spool'},
      {scene:'family_need_both'},
    ],
    june:[{when:event('mira_local'),scene:'june_after'},{scene:'june_before'}],
    heart:[{when:not('heart_installed'),scene:'heart_empty'},{when:event('heart_voice'),scene:'heart_recap'},{scene:'heart_voice'}],
  },
  scenes:{
    family_quiet:{lines:[['Elin','I know I made this coat. I don’t want to guess whose it is again. A quiet moment would be kind.']],choices:[leave()]},
    family_permission:{lines:[['Kai','Would a familiar object help, or would you prefer quiet?'],['Elin','We could look. If it turns into a test, we stop.'],['June','Her embroidered spool is at Ren’s. And the music box—the one beside the shrine. We can bring them here without asking her to remember everything.']],choices:[commit('Look for the keepsakes with her permission','mira_keepsakes'),leave('Give her some quiet.')]},
    family_need_both:{lines:[['June','We can take our time. Ren has the embroidered spool. The music box is on the shrine bench.']],choices:[leave()]},
    family_need_music:{lines:[['June','We can take our time. We have the spool. The music box is on the shrine bench.']],choices:[leave()]},
    family_need_spool:{lines:[['June','We can take our time. Ren has the embroidered spool. The music box is here.']],choices:[leave()]},
    family_decision:{lines:[['Elin','The spool feels right in my hand. And I like that little tune. We can sit with it, or make cards for the objects. I would like either.']],choices:[response('Sit and listen together','mira_local','listen','family_listen'),response('Label the objects with Elin','mira_local','label','family_label'),leave('Come back later.')]},
    family_listen:{lines:[['Elin','I can’t find the whole song. We could make up the rest.'],['June','We don’t have to finish remembering tonight.'],['Mira','Edda keeps old household records in Brinewake. If you travel there, ask what survived. For now, this was enough.']],choices:[leave('Let them have this evening')]},
    family_label:{lines:[['Elin','Write that I made the coat. Leave room for what I remember tomorrow.'],['June','We don’t have to finish remembering tonight.'],['Mira','Edda keeps old household records in Brinewake. If you travel there, ask what survived. For now, this was enough.']],choices:[leave('Let them have this evening')]},
    family_after_listen:{lines:[['Elin','June and I made up the part of the song I couldn’t find. It sounds different. I like it.']],choices:[leave()]},
    family_after_label:{lines:[['Elin','Write that I made the coat. Leave room on the card for what I remember tomorrow.']],choices:[leave()]},
    june_before:{lines:[['June','I keep asking if she remembers. It makes every visit an examination. I should ask what she wants instead.']],choices:[leave()]},
    june_after:{lines:[['June','We don’t have to finish remembering tonight. Thank you for hearing her.']],choices:[leave()]},
    heart_empty:{lines:[['Mira','This is the clinic’s isolated emergency loop. Bring the regulator to me before connecting anything.']],choices:[leave()]},
    heart_recap:{lines:[['Lyra','Tomas. Switchyard, Platform Nine, the last departure. The regulator carries his voice through the network, but it stays here to support the clinic.']],choices:[leave()]},
    heart_voice:{lines:[['Tomas','Platform Nine. Tell Tamsin… I kept the seat.'],['Kai','That isn’t a warning tone.'],['Lyra','No. The regulator is carrying a voice from the network. Someone is still answering.']],choices:[response('Who is still on that train?','heart_voice','people','heart_people'),response('Where can we reach you?','heart_voice','place','heart_place')]},
    heart_people:{lines:[['Tomas','Tomas. Others. The doors never opened. Switchyard. Nine. Follow the last departure.'],['Mira','A person needs us there. And people need this regulator here.'],['Lyra','It stays. We trace the signal from Switchyard.']],choices:[{label:'Remember the last departure',kind:'commitment',action:'chapter_recap'}]},
    heart_place:{lines:[['Tomas','Switchyard. Nine. Follow the last departure. Tomas. Others. The doors never opened.'],['Mira','A person needs us there. And people need this regulator here.'],['Lyra','It stays. We trace the signal from Switchyard.']],choices:[{label:'Remember the last departure',kind:'commitment',action:'chapter_recap'}]},
  },
};
