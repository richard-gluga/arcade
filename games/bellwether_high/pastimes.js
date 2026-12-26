// Transient challenges: only entry costs and settled results enter a save.
export class Pastime{
 constructor(kind,{day=1,subject='clock'}={}){this.kind=kind;this.subject=subject;this.time=0;this.done=false;this.quality=0;this.feedback=kind==='photo'?'Move the frame, then take three pictures.':'Find six pairs of lost belongings.';
  if(kind==='photo'){this.frame={x:300,y:150};this.subjectAt={x:300,y:150};this.shots=[];this.cooldown=0;}
  else{this.cards=[0,1,2,3,4,5,0,1,2,3,4,5];let seed=day*31+17;for(let i=11;i>0;i--){seed=(seed*1664525+1013904223)>>>0;const j=seed%(i+1);[this.cards[i],this.cards[j]]=[this.cards[j],this.cards[i]];}this.matched=[];this.turn=[];this.reveal=0;this.moves=0;}
 }
 finish(){this.done=true;this.quality=this.kind==='photo'?Math.round(this.shots.reduce((a,b)=>a+b,0)/3):Math.round(this.matched.length/12*100);}
 update(dt){if(this.done||!Number.isFinite(dt)||dt<=0)return;dt=Math.min(.25,dt);this.time+=dt;
  if(this.kind==='photo'){this.cooldown=Math.max(0,this.cooldown-dt);this.subjectAt={x:300+Math.sin(this.time*1.1)*130,y:150+Math.sin(this.time*.73+1)*44};if(this.time>=30)this.finish();}
  else{if(this.turn.length===2){this.reveal+=dt;if(this.reveal>=.7){this.turn=[];this.reveal=0;if(this.moves>=18)this.finish();}}if(this.time>=45)this.finish();}
 }
 input(action){if(this.done)return null;if(this.kind==='photo'){
   const delta={left:[-18,0],right:[18,0],up:[0,-18],down:[0,18]}[action];if(delta){this.frame.x=Math.max(65,Math.min(535,this.frame.x+delta[0]));this.frame.y=Math.max(75,Math.min(220,this.frame.y+delta[1]));return null;}
   if(action!=='shutter'||this.cooldown>0)return null;const d=Math.hypot(this.frame.x-this.subjectAt.x,this.frame.y-this.subjectAt.y),q=Math.max(0,Math.round(100-d*.95));this.shots.push(q);this.cooldown=.9;this.feedback=`Picture ${this.shots.length}/3 · ${q}% composition. ${q>=55?'A lovely little moment.':'Bring the subject closer to the middle.'}`;if(this.shots.length===3)this.finish();return q>=55;
  }
  const index=Number(action);if(!Number.isInteger(index)||index<0||index>=12||this.turn.length===2||this.turn.includes(index)||this.matched.includes(index))return null;this.turn.push(index);if(this.turn.length<2){this.feedback='Find the matching belonging.';return null;}this.moves++;const hit=this.cards[this.turn[0]]===this.cards[this.turn[1]];if(hit){this.matched.push(...this.turn);this.feedback=`${this.matched.length/2}/6 pairs reunited. That sock has been waiting a week.`;if(this.matched.length===12)this.finish();}else this.feedback='A promising theory. Try another pair.';return hit;
 }
}
