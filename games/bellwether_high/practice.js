import {rect,ellipse,path,line,text,gradient,shadow,pot} from './paint.js';
// All challenge clocks use foreground delta time, never wall time.
export class Practice {
 constructor(kind,{gear=false,level=1,day=1}={}){Object.assign(this,{kind,gear,level,day,time:0,done:false,quality:0,hits:0,misses:0,flash:0,feedback:'Ready when you are.',pulse:-1});
  if(kind==='cafe')this.orders=Array.from({length:6},(_,i)=>({item:(day+i*7)%3,at:i*3.5,served:false,expired:false}));
  if(kind==='band')this.notes=Array.from({length:16},(_,i)=>({lane:(i*7+Math.floor(i/3)+day)%3,at:2+i*.65,hit:false,miss:false}));
  if(kind==='basket'){this.shot=0;this.phase='aim';this.aim=.5;this.power=.5;this.hoop=.5;this.anim=0;}
  if(kind==='lab'){this.round=0;this.prepare();}
 }
 prepare(){this.recipe=Array.from({length:3+Math.floor(this.round/2)},(_,i)=>(this.day+i*2+this.round)%3);this.phase='watch';this.phaseTime=0;this.entered=0;this.pulse=-1;}
 finish(quality){this.done=true;this.quality=Math.round(Math.max(0,Math.min(100,quality)));}
 update(dt){if(this.done)return;this.time+=dt;this.flash=Math.max(0,this.flash-dt);if(this.kind==='cafe'){for(const o of this.orders)if(!o.served&&!o.expired&&this.time>o.at+(this.gear?10:8))o.expired=true;if(this.orders.every(o=>o.served||o.expired))this.finish((this.hits-this.misses*.25)/6*100);}
  if(this.kind==='band'){for(const n of this.notes)if(!n.hit&&!n.miss&&this.time>n.at+(this.gear?.32:.24))n.miss=true;if(this.time>this.notes.at(-1).at+.5)this.finish((this.hits-this.misses*.25)/16*100);}
  if(this.kind==='basket'){if(this.phase==='flight'){this.anim+=dt;if(this.anim>1.1){this.shot++;if(this.shot===5)this.finish(this.hits*20);else{this.phase='aim';this.anim=0;}}}else{this.hoop=.5+Math.sin(this.time*1.1)*.21;if(this.phase==='aim')this.aim=.5+Math.sin(this.time*2.3)*.45;else this.power=.5+Math.sin(this.time*3.5)*.48;}}
  if(this.kind==='lab'){this.phaseTime+=dt;if(this.phase==='watch'){const beat=this.gear?.95:.75;this.pulse=this.phaseTime<.6?-1:this.recipe[Math.floor((this.phaseTime-.6)/beat)]??-1;if(this.phaseTime>.6+this.recipe.length*beat){this.phase='repeat';this.phaseTime=0;this.pulse=-1;this.feedback='Your turn: repeat the recipe.';}}else if(this.phase==='repeat'&&this.phaseTime>15){this.nextExperiment(false);}else if(this.phase==='feedback'&&this.phaseTime>1){this.round++;if(this.round===4)this.finish(this.hits*25);else this.prepare();}}
  if(this.time>=65&&!this.done)this.finish(this.kind==='basket'?this.hits*20:this.kind==='lab'?this.hits*25:0);
 }
 nextExperiment(hit){if(hit)this.hits++;this.phase='feedback';this.phaseTime=0;this.pulse=-1;this.feedback=hit?'A successful experiment. The ceiling remains intact.':'An interesting result. The next experiment is a fresh start.';}
 input(lane=0){if(this.done)return false;this.flash=.25;
  if(this.kind==='cafe'){const o=this.orders.find(o=>!o.served&&!o.expired&&o.at<=this.time&&o.item===lane);if(o){o.served=true;this.hits++;this.feedback='Order served. A tiny crisis averted.';return true;}this.misses++;this.feedback='Nobody ordered that yet. Check the order tickets.';return false;}
  if(this.kind==='band'){const n=this.notes.find(n=>!n.hit&&!n.miss&&n.lane===lane&&Math.abs(n.at-this.time)<(this.gear?.32:.24));if(n){n.hit=true;this.hits++;this.feedback='On the beat!';return true;}this.misses++;this.feedback='Keep listening. The next beat is yours.';return false;}
  if(this.kind==='basket'){if(this.phase==='flight')return false;if(this.phase==='aim'){this.phase='power';this.feedback='Aim locked. Release in the green power zone.';return true;}this.success=Math.abs(this.aim-this.hoop)<(this.gear?.17:.12)&&Math.abs(this.power-.65)<(this.gear?.22:.16);if(this.success)this.hits++;this.target=this.hoop;this.phase='flight';this.anim=0;this.feedback=this.success?'Swish! Nothing but net.':'Off the rim. Adjust your aim and power.';return this.success;}
  if(this.kind==='lab'){if(this.phase!=='repeat')return false;this.pulse=lane;if(this.recipe[this.entered]!==lane){this.nextExperiment(false);return false;}this.entered++;this.feedback=`${this.entered} / ${this.recipe.length} ingredients added.`;if(this.entered===this.recipe.length)this.nextExperiment(true);return true;}
 }
}
export function practiceMarkup(kind){const buttons=kind==='basket'?['Lock aim / release']:kind==='cafe'?['1 · Peach tea','2 · Cookie','3 · Noodles']:kind==='band'?['D · Bass','F · Chord','J · Melody']:['1 · Rose flask','2 · Mint flask','3 · Blue flask'];return `<div class="practice-game"><canvas id="practice-canvas" width="1200" height="600" aria-label="${kind} activity"></canvas><p id="practice-feedback" role="status">Ready when you are.</p><div class="practice-controls">${buttons.map((label,i)=>`<button class="action" data-action="practice-input" data-id="${i}">${label}</button>`).join('')}</div><small>Escape leaves early. Time and energy are spent when you begin.</small></div>`;}
const colors=['#db9a9f','#8ebcaa','#9cafd4'];
export function drawPractice(canvas,g){if(!canvas)return;const c=canvas.getContext('2d');c.setTransform(canvas.width/600,0,0,canvas.height/300,0,0);c.clearRect(0,0,600,300);rect(c,0,0,600,300,gradient(c,0,0,600,300,'#36545b','#233e48'));const compact=canvas.clientWidth<420,label=(t,x,y,col='#f8ecd3',size=16)=>text(c,t,x,y,compact?Math.max(24,size):size,col);
 label(g.kind==='cafe'?'ORDER UP':g.kind==='band'?'PENDING APPROVAL':g.kind==='basket'?`SHOT ${g.shot+1} OF 5`:`EXPERIMENT ${g.round+1} OF 4`,300,24,'#eed4a1',17);
 if(g.kind==='cafe'){
  rect(c,0,252,600,48,gradient(c,0,252,0,48,'#b29877','#907c65'));line(c,[[0,253],[600,253]],'#d3bb96',2);for(let x=0;x<600;x+=80)line(c,[[x,257],[x,300]],'#776d5b55',.6);pot(c,569,273,1.6);
  label(`Served ${g.hits} / 6 · ${Math.max(0,Math.ceil(28-g.time))}s`,300,53);let slot=0;
  for(const o of g.orders){if(o.at>g.time||o.served||o.expired)continue;const x=38+slot++*180,cx=x+82;shadow(c,cx+4,243,84,10,.25);rect(c,x,82,164,158,'#f5e9cf',8,'#d7c4a0',1);rect(c,x+8,89,148,5,colors[o.item],2);rect(c,cx-13,77,26,12,'#bbc4ae',4,'#7d978b',.7);label(['PEACH TEA','COOKIE','NOODLES'][o.item],cx,122,'#4c665b',14);
   if(o.item===1){shadow(c,cx+1,197,26,5);ellipse(c,cx,174,23,23,gradient(c,cx-20,152,30,42,'#e5bd82','#b98d5e'),'#a48259',1);for(const[dx,dy]of [[-9,-7],[8,-10],[3,8],[-12,8],[15,4]]){path(c,`M${cx+dx} ${174+dy} l4 -1 l1 5 l-5 0 Z`,'#7e5b48');}for(let i=0;i<13;i++)ellipse(c,cx+Math.cos(i*2.2)*17,174+Math.sin(i*2.2)*17,.8,.8,'#a17c52');}
   else if(o.item===0){ellipse(c,cx,198,28,6,'#d6c4a1');ellipse(c,cx,197,23,4,'#f3dfbc');path(c,`M${cx+15} 163 C${cx+35} 154 ${cx+35} 187 ${cx+16} 183`,null,'#98b7a5',5);path(c,`M${cx-20} 155 L${cx+20} 155 L${cx+16} 190 Q${cx} 201 ${cx-16} 190 Z`,gradient(c,cx-20,155,40,40,'#adcab5','#769e91'),'#698f82',.8);ellipse(c,cx,156,20,6,'#d2ddbf');ellipse(c,cx,156,16,4,'#aa805b');path(c,`M${cx-7} 143 Q${cx-15} 136 ${cx-6} 129 M${cx+5} 145 Q${cx+13} 137 ${cx+6} 131`,null,'#eadbc16b',1.5);}
   else {ellipse(c,cx,197,23,4,'#bba786');path(c,`M${cx-27} 168 Q${cx-24} 198 ${cx} 197 Q${cx+24} 198 ${cx+27} 168 Z`,gradient(c,cx-27,168,54,25,'#c2a0b2','#9c7f93'),'#947a81',.8);ellipse(c,cx,168,27,8,'#dfc6a1');ellipse(c,cx,168,24,6,'#bf9b6b');for(let j=0;j<5;j++)path(c,`M${cx-18+j*8} 165 q5 -7 7 0 q-2 5 -5 3`,null,'#f0d59a',1.7);for(const dx of [-12,9])ellipse(c,cx+dx,168,3,1.7,'#7eaa7c');line(c,[[cx+14,155],[cx+31,138]],'#c0a276',2);line(c,[[cx+19,157],[cx+36,140]],'#c0a276',2);}
   const life=1-(g.time-o.at)/(g.gear?10:8);rect(c,x+10,217,144,7,'#ded2b6',3);rect(c,x+10,217,Math.max(0,144*life),7,life<.3?'#c78575':'#81a58d',3);
  }if(!slot)label('The next customer is on their way…',300,165);
 }
 if(g.kind==='band'){
  for(let lane=0;lane<3;lane++){const x=70+lane*160;rect(c,x,48,140,220,gradient(c,x,48,0,220,'#39565f','#4a6573'),9,'#79939a44',1);for(let y=70;y<240;y+=30)line(c,[[x+10,y],[x+130,y]],'#a1b3b21a',.6);rect(c,x+36,253,68,36,'#304952',9,'#8aa3a0',1);label(['D','F','J'][lane],x+70,273);}
  line(c,[[77,240],[523,240]],'#efcf91',2);for(const n of g.notes){if(n.hit||n.miss)continue;const y=242-(n.at-g.time)*115;if(y<55||y>270)continue;const x=85+n.lane*160;rect(c,x,y-8,110,16,gradient(c,x,y-8,0,16,'#f3e0bd',colors[n.lane]),7);ellipse(c,x+55,y,3,3,'#ffffff66');}
  label(`${g.hits} / 16`,550,24,'#f8ecd3',13);
 }
 if(g.kind==='basket'){
  rect(c,55,55,490,135,gradient(c,55,55,0,135,'#b39572','#92775c'),6);for(let x=60;x<545;x+=20)line(c,[[x,55],[x,190]],'#dfc39c26',.7);line(c,[[55,183],[545,183]],'#e6cfa7',1.5);ellipse(c,300,182,65,13,null,'#e6cfa755',1);
  const hoopX=75+(g.phase==='flight'?g.target:g.hoop)*450;rect(c,hoopX-25,61,50,34,'#d7dfcd',3,'#96b0a4',1);rect(c,hoopX-12,74,24,18,null,1,'#ad8b74',1.3);ellipse(c,hoopX,103,20,6,null,'#e0a174',2.2);for(let i=-3;i<=3;i++)path(c,`M${hoopX+i*6} 105 l${-i*2} 18`,null,'#f0e5c9',.8);ellipse(c,hoopX,121,12,3,null,'#f0e5c9',.7);
  const t=Math.min(1,g.anim/1.1),ballX=g.phase==='flight'?300+(75+g.aim*450-300)*t:300,ballY=g.phase==='flight'?172+(-69+(.65-g.power)*140)*t-(70+g.power*40)*Math.sin(t*Math.PI):172;
  shadow(c,ballX,183,11,3,.3);ellipse(c,ballX,ballY,10,10,gradient(c,ballX-8,ballY-8,17,17,'#f1c184','#cf895a'),'#aa744f',.7);path(c,`M${ballX-9} ${ballY-3} q8 6 18 4 M${ballX-4} ${ballY-9} q8 8 7 18`,null,'#986747',.9);
  label(g.phase==='aim'?(compact?'AIM · line up with the hoop':'AIM · align the light marker with the hoop'):g.phase==='power'?'POWER · release inside green':'Nice follow-through.',300,212,'#fff0ce',14);rect(c,75,233,450,16,'#587774',7);
  if(g.phase==='aim'){rect(c,75+g.hoop*450-20,230,40,22,'#91bfa5',6);rect(c,75+g.aim*450-3,228,6,26,'#fff4d2',3);}else{rect(c,75+.49*450,230,.32*450,22,'#91bfa5',6);rect(c,75+g.power*450-3,228,6,26,'#fff4d2',3);}label(`${g.hits} baskets`,300,279);
 }
 if(g.kind==='lab'){
  label(g.phase==='watch'?'WATCH THE RECIPE':g.phase==='repeat'?`YOUR TURN · ${g.entered}/${g.recipe.length}`:'RESULT',300,62);rect(c,55,231,490,12,'#91a69e',4);rect(c,55,242,490,8,'#6e8983',2);
  for(let i=0;i<3;i++){const x=140+i*160,lit=g.pulse===i;shadow(c,x,230,39,6,.3);const flask=new Path2D(`M${x-12} 107 L${x+12} 107 L${x+12} 139 Q${x+12} 148 ${x+34} 185 Q${x+54} 229 ${x} 231 Q${x-54} 229 ${x-34} 185 Q${x-12} 148 ${x-12} 139 Z`);
   if(lit){const gl=c.createRadialGradient(x,180,0,x,180,62);gl.addColorStop(0,'#ffeabf66');gl.addColorStop(1,'#ffeabf00');ellipse(c,x,180,62,62,gl);}
   c.fillStyle='#c6ddd229';c.fill(flask);c.save();c.clip(flask);rect(c,x-42,174,84,65,gradient(c,x-42,174,0,65,lit?'#ffe8b4':colors[i],lit?'#d9bd83':colors[i]+'b5'));ellipse(c,x,174,31,4,lit?'#fff2cb':'#e4ecd955');for(let k=0;k<6;k++){const y=225-(g.time*14+k*13)%49;ellipse(c,x+Math.sin(k*8)*21,y,1.4+k%2,1.4+k%2,'#f6f0d58a');}c.restore();c.strokeStyle=lit?'#fbe9b9':'#bfd7c9';c.lineWidth=1.5;c.stroke(flask);rect(c,x-15,102,30,6,'#b3cdc0',2);path(c,`M${x-7} 113 l0 26 q-2 17 -20 49`,null,'#f2f3dc85',2);for(let k=0;k<3;k++)line(c,[[x+20,192+k*8],[x+29,192+k*8]],'#e3e9d38a',.8);label(String(i+1),x,268);if(lit)label('✦',x,85,'#ffe8a5',22);
  }if(!compact)label(`${g.hits} successful`,500,24,'#fff0ce',12);
 }
 const f=document.getElementById('practice-feedback');if(f&&f.textContent!==g.feedback)f.textContent=g.feedback;
}
