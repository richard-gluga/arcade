// One original drawing per friend, shared by the picker, portraits and live maze.
export const CHARACTERS = Object.freeze({
  fox:{name:'Pip',animal:'fox',description:'A curious little fox',color:'#f4dfbe'},
  bunny:{name:'Clover',animal:'bunny',description:'A bright-eyed bunny',color:'#e8edd2'},
  puppy:{name:'Biscuit',animal:'puppy',description:'A playful little puppy',color:'#f6e5c9'},
  kitten:{name:'Mochi',animal:'kitten',description:'A kitten full of curiosity',color:'#e9e3f1'},
  panda:{name:'Poppy',animal:'panda',description:'A happy little panda',color:'#f1dfe0'},
});
export const characterInfo = id => Object.hasOwn(CHARACTERS,id) ? CHARACTERS[id] : CHARACTERS.fox;
function oval(c,x,y,rx,ry,fill,rotation=0){c.beginPath();c.ellipse(x,y,rx,ry,rotation,0,Math.PI*2);c.fillStyle=fill;c.fill();}
function round(c,x,y,w,h,r,fill){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();}
function shape(c,points,fill){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();}
function coat(c,x,y,rx,ry,base,light,shade,rotation=0){
  c.save();c.translate(x,y);c.rotate(rotation);
  const fill=c.createRadialGradient(-rx*.32,-ry*.42,rx*.08,rx*.12,ry*.15,Math.max(rx,ry)*1.15);fill.addColorStop(0,light);fill.addColorStop(.48,base);fill.addColorStop(1,shade);
  oval(c,0,0,rx,ry,fill);c.strokeStyle='#4e412328';c.lineWidth=.012;c.stroke();c.restore();
}
function shine(c,x,y,rx,ry){oval(c,x,y,rx,ry,'#ffffff38',-.25);}
export function fox(c,x,y,s,t=0) {
  c.save();c.translate(x,y);c.scale(s,s);
  oval(c,0,.34,.38,.12,'#35523720');
  c.save();c.rotate(-.35+Math.sin(t*.002)*.07);
  c.beginPath();c.moveTo(.13,.22);c.bezierCurveTo(.9,.4,.8,-.3,.49,-.29);c.bezierCurveTo(.58,.05,.22,-.02,.13,.22);c.fillStyle='#d98249';c.fill();
  c.beginPath();c.moveTo(.49,-.29);c.bezierCurveTo(.8,-.3,.85,.02,.67,.18);c.lineTo(.58,.03);c.closePath();c.fillStyle='#fff1d9';c.fill();c.restore();
  oval(c,-.14,.31,.085,.1,'#6d4c36');oval(c,.14,.31,.085,.1,'#6d4c36');
  coat(c,0,.11,.27,.3,'#e49a59','#ffd29a','#bf703b');coat(c,0,.16,.17,.19,'#fae3c2','#fff6e0','#e6c49b');
  c.beginPath();c.moveTo(-.31,-.17);c.lineTo(-.32,-.54);c.quadraticCurveTo(-.07,-.44,-.05,-.28);c.lineTo(.05,-.28);c.quadraticCurveTo(.08,-.44,.32,-.54);c.lineTo(.31,-.17);c.closePath();c.fillStyle='#d57c43';c.fill();
  c.beginPath();c.moveTo(-.27,-.44);c.lineTo(-.24,-.19);c.lineTo(-.1,-.27);c.closePath();c.fillStyle='#75533d';c.fill();
  c.beginPath();c.moveTo(.27,-.44);c.lineTo(.24,-.19);c.lineTo(.1,-.27);c.closePath();c.fill();
  coat(c,0,-.11,.36,.29,'#eaa15f','#ffd49a','#ce7c43');shine(c,-.16,-.28,.1,.035);
  c.beginPath();c.moveTo(-.34,-.12);c.quadraticCurveTo(-.05,-.16,0,.06);c.quadraticCurveTo(.05,-.16,.34,-.12);c.quadraticCurveTo(.31,.18,0,.19);c.quadraticCurveTo(-.31,.18,-.34,-.12);const muzzle=c.createLinearGradient(0,-.1,0,.19);muzzle.addColorStop(0,'#fff9e8');muzzle.addColorStop(1,'#f4dcb5');c.fillStyle=muzzle;c.fill();
  oval(c,-.14,-.1,.033,.043,'#423d32');oval(c,.14,-.1,.033,.043,'#423d32');
  oval(c,-.13,-.115,.009,.013,'#fff');oval(c,.15,-.115,.009,.013,'#fff');
  oval(c,0,.06,.044,.032,'#423d32');oval(c,-.23,.015,.045,.023,'#eeac83');oval(c,.23,.015,.045,.023,'#eeac83');
  c.strokeStyle='#6c5741';c.lineWidth=.016;c.beginPath();c.arc(0,.08,.055,.25,Math.PI-.25);c.stroke();
  scarf(c,'#648b78');c.restore();
}
function face(c,{panda=false,puppy=false,bunny=false,kitten=false}={}){
  if(panda){oval(c,-.14,-.1,.087,.105,'#51575a',.35);oval(c,.14,-.1,.087,.105,'#51575a',-.35);}
  if(puppy)oval(c,-.15,-.16,.11,.13,'#b77c52',-.25);
  if(!panda){oval(c,-.09,.02,.115,.082,'#fff4df');oval(c,.09,.02,.115,.082,'#fff4df');}
  for(const x of [-.14,.14]){oval(c,x,-.105,.031,.043,panda?'#fff8e6':'#403e3b');if(panda)oval(c,x,-.102,.021,.031,'#343b3b');oval(c,x+.008,-.12,.009,.013,'#fff');}
  oval(c,0,.025,bunny?.028:.04,bunny?.025:.03,bunny||kitten?'#c98584':'#46423b');
  c.strokeStyle='#6a5a4d';c.lineWidth=.015;c.lineCap='round';c.beginPath();c.moveTo(0,.049);c.lineTo(0,.078);c.quadraticCurveTo(-.032,.108,-.055,.08);c.moveTo(0,.078);c.quadraticCurveTo(.032,.108,.055,.08);c.stroke();
  if(bunny){round(c,-.026,.082,.052,.046,.006,'#fffdf4');}
  for(const x of [-.23,.23])oval(c,x,.012,.047,.025,'#e9aa9b');
  if(kitten){c.strokeStyle='#858298';c.lineWidth=.013;for(const side of [-1,1])for(const offset of [-.03,.03]){c.beginPath();c.moveTo(side*.22,.05+offset*.3);c.lineTo(side*.36,.05+offset);c.stroke();}}
}
function scarf(c,color){round(c,-.23,.17,.46,.075,.025,color);shape(c,[[.12,.21],[.3,.3],[.13,.34]],color);round(c,-.19,.176,.36,.017,.008,'#ffffff35');oval(c,.15,.215,.055,.05,color);}
export function drawCharacter(c,id,x,y,s,time=0){
  if(!Object.hasOwn(CHARACTERS,id)||id==='fox'){fox(c,x,y,s,time);return;}
  const bunny=id==='bunny',puppy=id==='puppy',kitten=id==='kitten',panda=id==='panda';
  c.save();c.translate(x,y);c.scale(s*(bunny?.94:1),s*(bunny?.94:1));
  const wiggle=Math.sin(time*.003)*.045,fur=bunny?'#eee1c9':puppy?'#e2b16f':kitten?'#b6b3cd':'#f6f0de',paws=panda?'#51575a':puppy?'#ad7852':bunny?'#d3bea3':'#9390ae';
  oval(c,0,.35,.37,.11,'#35523720');
  const light=bunny?'#fffdf0':puppy?'#ffe0a2':kitten?'#e3def5':'#fffef5',shade=bunny?'#c9b79b':puppy?'#be884e':kitten?'#9291b5':'#d2cdbd';
  if(bunny)coat(c,.27,.2,.13,.12,'#fff8e6','#ffffff','#d6c8af');
  if(puppy||kitten){c.save();c.translate(.19,.2);c.rotate(wiggle*(puppy?3:1));c.strokeStyle=puppy?'#b37d51':'#9792b7';c.lineWidth=puppy?.13:.115;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.bezierCurveTo(.4,.08,.43,-.14,.29,-.23);c.stroke();c.restore();}
  coat(c,0,.12,.265,.29,fur,light,shade);coat(c,0,.16,.17,.18,panda?'#fff8e9':'#fff0d6','#fffbed',panda?'#d6d1c1':'#e5cfac');
  oval(c,-.145,.34,.105,.08,paws);oval(c,.145,.34,.105,.08,paws);
  if(panda){oval(c,-.235,.09,.083,.17,'#51575a',-.3);oval(c,.235,.09,.083,.17,'#51575a',.3);}
  if(bunny){for(const side of [-1,1]){const a=side*(.12+wiggle);coat(c,side*.155,-.41,.085,.26,fur,light,shade,a);oval(c,side*.155,-.43,.039,.18,'#dda99b',a);}}
  if(kitten){shape(c,[[-.3,-.15],[-.32,-.52],[-.06,-.29]],fur);shape(c,[[.3,-.15],[.32,-.52],[.06,-.29]],fur);shape(c,[[-.26,-.34],[-.27,-.44],[-.14,-.32]],'#d5a6ba');shape(c,[[.26,-.34],[.27,-.44],[.14,-.32]],'#d5a6ba');}
  if(panda){oval(c,-.27,-.32,.14,.145,'#51575a',-.3);oval(c,.27,-.32,.14,.145,'#51575a',.3);oval(c,-.27,-.34,.065,.07,'#8a8b87');oval(c,.27,-.34,.065,.07,'#8a8b87');}
  coat(c,0,-.115,.335,.285,fur,light,shade);shine(c,-.13,-.285,.09,.027);
  if(puppy){coat(c,-.3,-.14,.12,.235,'#a77652','#c49a6c','#80543b',-.2-wiggle);coat(c,.3,-.14,.12,.235,'#a77652','#c49a6c','#80543b',.2+wiggle);oval(c,0,-.29,.07,.1,'#f7dba9',-.35);}
  if(kitten){shape(c,[[-.09,-.37],[-.055,-.22],[-.015,-.37]],'#8b87a7');shape(c,[[.035,-.37],[.075,-.25],[.11,-.35]],'#8b87a7');}
  face(c,{panda,puppy,bunny,kitten});scarf(c,bunny?'#86a16a':puppy?'#6399a3':kitten?'#d5a24e':'#c78691');c.restore();
}
export function paintPortrait(canvas,id){
  const c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height);
  const glow=c.createRadialGradient(canvas.width*.48,canvas.height*.5,0,canvas.width*.48,canvas.height*.5,canvas.width*.42);glow.addColorStop(0,'#fffdf0cc');glow.addColorStop(1,'#fffdf000');oval(c,canvas.width*.48,canvas.height*.53,canvas.width*.43,canvas.height*.43,glow);
  drawCharacter(c,id,canvas.width*.47,canvas.height*.59,Math.min(canvas.width*.73,canvas.height*.87));
}
