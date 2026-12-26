// A free, wave-local safety net. The quiet period uses active wall time, like
// station rotation, so pause and 2× speed never shorten the four-second wait.
export const FIELD_HITS=2, FIELD_RECHARGE=4;
export class ForceField {
 constructor(battle){this.b=battle;this.charges=FIELD_HITS;this.quiet=FIELD_RECHARGE;this.flash=0;this.transition='online';this.impact=null;this.crack=null;}
 hit(amount,hostile,point={x:360,y:656}){
  if(!(amount>0)||this.b.ended||this.b.run.hull<=0)return false;
  this.quiet=0;
  if(!hostile||!this.charges)return false;
  this.charges--;this.flash=1;this.transition=this.charges?'hit':'break';
  this.impact={x:point.x,y:point.y,angle:this.b.rotation.angle};this.crack??={...this.impact};
  this.b.events.push({name:this.charges?'field_hit':'field_break',x:point.x});
  return true;
 }
 update(dt){
  if(!(dt>0)||this.b.ended||this.b.run.hull<=0)return;
  this.flash=Math.max(0,this.flash-dt/.65);this.quiet=Math.min(FIELD_RECHARGE,this.quiet+dt);
  if(this.charges<FIELD_HITS&&this.quiet>=FIELD_RECHARGE-1e-9){
   this.quiet=FIELD_RECHARGE;this.charges=FIELD_HITS;this.flash=1;this.transition='restore';this.impact=null;this.crack=null;this.b.events.push('field_restore');
  }
 }
 inspect(){return {charges:this.charges,capacity:FIELD_HITS,online:this.charges>0,remaining:this.charges<FIELD_HITS?Math.max(0,FIELD_RECHARGE-this.quiet):0,progress:this.charges<FIELD_HITS?this.quiet/FIELD_RECHARGE:1};}
}
