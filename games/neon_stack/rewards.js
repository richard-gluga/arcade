import {BOOST_DURATION} from './game.js';

const names = {1:'LINE CLEAR',2:'DOUBLE CLEAR',3:'TRIPLE CLEAR',4:'NEON SURGE'};

// Presentation follows active game time; it cannot award points or alter a save.
export class ClearRewards {
  constructor({layer,frame,hud,label,timer,meter,score}) {
    Object.assign(this,{layer,frame,hud,label,timer,meter,score});
    this.reset();
  }
  reset(score = 0) {
    this.layer.replaceChildren();this.popups=[];this.surgeMs=0;this.shownScore=score;
    this.frame.classList.remove('neon-surge');this.hud.hidden=true;
    this.score.textContent=String(score).padStart(6,'0');
  }
  clear(event,{motion,effects}) {
    const popup=document.createElement('div');popup.className='score-reward';
    popup.dataset.tier=event.count;popup.classList.toggle('still',!motion||!effects);
    // Stay near the cleared rows, leaving room to rise inside the board.
    popup.style.top=`${Math.max(32,Math.min(78,(Math.min(...event.rows)+.5)*5))}%`;
    const title=document.createElement('span'),points=document.createElement('strong'),detail=document.createElement('small');
    title.textContent=names[event.count];points.textContent=`+${event.points.toLocaleString()}`;
    detail.textContent=[event.multiplier>1?`${event.basePoints.toLocaleString()} × ${event.multiplier}`:'',event.backToBack?'BACK-TO-BACK':event.combo>0?`${event.combo+1} CLEAR COMBO`:''].filter(Boolean).join(' · ');
    popup.append(title,points,detail);
    if(event.boostEarned){const earned=document.createElement('em');earned.textContent=`${event.boost.multiplier}× NEXT CLEARS · ${event.boost.remainingMs/1000}s`;popup.append(earned);}
    // Replace the previous reward on rapid clears so text cannot overlap.
    while(this.popups.length>=1)this.popups.shift().element.remove();
    this.layer.append(popup);this.popups.push({element:popup,remainingMs:event.count===4?2600:1900});
    if(event.count===4)this.surgeMs=6000;
  }
  tick(dt,game,{motion,effects}) {
    const paused=game.status==='paused',advance=game.status==='playing'||['won','over'].includes(game.status);
    for(const popup of this.popups){
      popup.element.style.animationPlayState=paused?'paused':'running';
      popup.element.classList.toggle('still',!motion||!effects);
      if(advance)popup.remainingMs-=dt;
      if(popup.remainingMs<=0)popup.element.remove();
    }
    this.popups=this.popups.filter(p=>p.remainingMs>0);
    if(advance)this.surgeMs=Math.max(0,this.surgeMs-dt);
    // One slow glow, no strobe. Reduced motion and effects-off keep score text.
    this.frame.classList.toggle('neon-surge',effects&&motion&&this.surgeMs>0);
    this.frame.style.setProperty('--surge',String(this.surgeMs/6000));
    const {multiplier,remainingMs}=game.boost,active=multiplier>1&&['playing','paused'].includes(game.status);
    this.hud.hidden=!active;this.hud.dataset.tier=multiplier;
    if(active){
      this.label.textContent=`${multiplier}× SCORE`;
      this.timer.textContent=`${paused?'PAUSED · ':''}${Math.ceil(remainingMs/1000)}s`;
      this.meter.style.transform=`scaleX(${remainingMs/BOOST_DURATION[multiplier]})`;
      this.hud.setAttribute('aria-label',`${multiplier} times line-clear score, ${Math.ceil(remainingMs/1000)} seconds${paused?', paused':''}`);
    }
    if(!motion||!effects||!advance||game.score<this.shownScore)this.shownScore=game.score;
    else this.shownScore=Math.min(game.score,this.shownScore+Math.max(1,(game.score-this.shownScore)*(1-Math.exp(-dt/100))));
    this.score.textContent=String(Math.round(this.shownScore)).padStart(6,'0');
  }
}
