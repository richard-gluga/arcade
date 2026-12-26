import {clubHTML,briefingHTML,activityName} from './club-view.js';
import {LICENSES,EVENTS,RIVALS} from './sunset-slipstream-club.js';
import {TRACKS} from './sunset-slipstream-tracks.js';
import {clubBusy,abandonEvent,loadGhostSetup} from './club.js';
export class ClubController{
 constructor(adapter){this.a=adapter;this.tab='license';}
 open(tab=this.tab){this.tab=tab;this.render();}
 render(){
  const c=this.a.career(),$=id=>document.getElementById(id);this.a.show('Motorsport Club.',clubHTML(c,this.tab),'club');
  $('club-career').onclick=this.a.careerMenu;$('club-garage').onclick=this.a.garage;
  document.querySelectorAll('[data-club-tab]').forEach(b=>b.onclick=()=>this.open(b.dataset.clubTab));
  document.querySelectorAll('[data-club-launch]').forEach(b=>b.onclick=()=>this.request(b.dataset.clubLaunch,Number(b.dataset.id)));
  document.querySelectorAll('[data-ghost-setup]').forEach(b=>b.onclick=()=>{const id=Number(b.dataset.ghostSetup);if(loadGhostSetup(c,id)){this.a.track('sunset_club',{action:'load_setup',mode:'trial',choice:id});this.a.save();this.a.notice('GHOST PARTS & TUNING LOADED');this.render();}else this.a.notice('THIS SETUP IS ALREADY FITTED');});
  if($('club-resume'))$('club-resume').onclick=()=>this.a.start(c.club.run.mode,c.club.run.activity.id,true);
  if($('club-retire'))$('club-retire').onclick=()=>this.confirmRetire(()=>this.render());
  if($('club-abandon-event'))$('club-abandon-event').onclick=()=>this.confirmAbandon(()=>this.render());
 }
 request(mode,id){
  const c=this.a.career();this.tab=mode;
  if(clubBusy(c)){this.a.show('Finish your saved run?',`<p>${activityName(c.club.run)} is waiting. Resume it, or retire it before starting another activity.</p><button id="club-resume-old" class="primary">RESUME SAVED RUN <span>→</span></button><button id="club-replace" class="text-button">RETIRE & START NEW ACTIVITY</button><button id="club-cancel" class="text-button">BACK</button>`,'club-confirm');document.getElementById('club-resume-old').onclick=()=>this.a.start(c.club.run.mode,c.club.run.activity.id,true);document.getElementById('club-replace').onclick=()=>{this.a.retire();this.request(mode,id);};document.getElementById('club-cancel').onclick=()=>this.render();return;}
  if(mode==='event'&&c.club.event&&!c.club.event.paid&&c.club.event.id!==id){this.confirmAbandon(()=>this.request(mode,id));return;}
  const title=mode==='license'?LICENSES[id].name:mode==='trial'?TRACKS[id].name:mode==='duel'?RIVALS[id].name+' is waiting.':EVENTS[id].name;
  this.a.show(title,briefingHTML(mode,id,c),'club-briefing');document.getElementById('club-go').onclick=()=>this.a.start(mode,id);document.getElementById('club-cancel').onclick=()=>this.render();
 }
 confirmRetire(next){this.a.show('Retire this activity?','<p>The unfinished run ends with no prize or new ghost. Already banked rewards stay.</p><button id="club-confirm-retire" class="primary">RETIRE RUN <span>→</span></button><button id="club-cancel" class="text-button">KEEP MY RUN</button>','club-confirm');document.getElementById('club-confirm-retire').onclick=()=>{this.a.retire();next();};document.getElementById('club-cancel').onclick=()=>this.render();}
 confirmAbandon(next){
  if(clubBusy(this.a.career())){this.confirmRetire(()=>this.confirmAbandon(next));return;}
  this.a.show('Leave this championship?','<p>Unfinished championship points will be discarded. Race prizes already banked and your garage stay.</p><button id="club-confirm-abandon" class="primary">LEAVE CHAMPIONSHIP <span>→</span></button><button id="club-cancel" class="text-button">KEEP CHAMPIONSHIP</button>','club-confirm');document.getElementById('club-confirm-abandon').onclick=()=>{const c=this.a.career(),id=c.club.event.id;if(abandonEvent(c)){this.a.track('sunset_club',{action:'abandon',mode:'event',choice:id});this.a.save();}next();};document.getElementById('club-cancel').onclick=()=>this.render();
 }
}
