import {garment,clothing} from './clothing-content.js';
import {rect,ellipse,path,line,gradient,mix,shadow,surface} from './paint.js';
const INK='#403e46',OUTFITS=['#d3a35b','#6a9f9b','#c98092','#7596be','#a6945c','#9684b0'];
const identity=n=>({id:n.id||'student',skin:n.skin||['#e8b794','#b57c5b','#8d604b'][Math.floor((n.look||0)/2)%3],color:n.color||(n.wardrobe?garment(n).color:OUTFITS[n.look||0]),hair:n.hair||['#594039','#3a353a','#634b3e'][Math.floor((n.look||0)/2)%3]});
function head(c,n,dir='down',blink=false){const {id,skin,hair}=identity(n),back=dir==='up',side=dir==='left'?-1:dir==='right'?1:0;
 // Hair silhouettes differ before facial details: curls, bob, fringe, ponytail, beanie.
 if(id==='maya'){ellipse(c,7,-5,4,6,hair);path(c,'M7 -5 Q14 -3 11 10 Q6 11 8 4',hair);}
 if(['bea','ash'].includes(id))path(c,'M-10 -5 Q-10 -15 0 -15 Q12 -14 11 3 L9 12 L-10 10 Z',mix(hair,'#282c34',.1),INK,.5);
 ellipse(c,-8,0,2.4,3.2,skin);ellipse(c,8,0,2.4,3.2,skin);
 path(c,'M-8 -6 Q-8 -13 0 -13 Q9 -12 8 -4 L7 5 Q4 10 0 10 Q-5 9 -7 4 Z',gradient(c,-6,-8,15,18,mix(skin,'#fff0d2',.14),skin),mix(skin,'#483c3a',.4),.55);
 if(!back){const shift=side*2.3;ellipse(c,-4+shift,3,2,1.2,mix(skin,'#dd797d',.3));ellipse(c,4+shift,3,2,1.2,mix(skin,'#dd797d',.3));
  for(const x of side?[-2+shift,3+shift]:[-3.4,3.4]){if(blink)line(c,[[x-1,0],[x+1,0]],INK,.7);else{ellipse(c,x,0,1.25,1.65,'#fff6e3');ellipse(c,x+side*.3,.1,.8,1.25,'#414447');ellipse(c,x+.3,-.4,.3,.4,'#fff');}path(c,`M${x-1.5} -3 Q${x} -3.8 ${x+1.5} -3`,null,hair,.75);}
  path(c,`M${shift} 1 L${shift+.8} 3 L${shift-.2} 3.5`,null,mix(skin,'#80574b',.4),.5);path(c,`M${shift-2} 6 Q${shift} 7.3 ${shift+2} 5.8`,null,'#a4645d',.65);
 }
 if(['imani','omar'].includes(id)){for(let i=0;i<10;i++){const a=Math.PI+i*Math.PI/9;ellipse(c,Math.cos(a)*8,Math.sin(a)*6-7,3.4,3.5,i%3?hair:mix(hair,'#af8565',.2));}if(id==='imani'){ellipse(c,-8,3,3.6,6,hair);ellipse(c,8,3,3.6,6,hair);path(c,'M-8 -8 Q0 -14 8 -8',null,'#dcb25e',2.4);ellipse(c,8,-9,2,2,'#f3d99d');}}
 else if(id==='leo')path(c,'M-8 -2 L-9 -8 Q-7 -15 2 -14 Q10 -13 9 -5 L7 -2 L6 -9 Q-2 -7 -7 -9 Z',hair,INK,.5);
 else if(id==='jun')path(c,'M-9 2 L-10 -8 L-6 -13 L-3 -12 L1 -16 L6 -12 Q11 -12 10 -4 L7 1 L6 -7 L2 -4 L2 -9 L-3 -4 L-5 -7 L-7 2 Z',hair,INK,.5);
 else if(id==='ash')path(c,'M-10 3 Q-12 -11 -3 -14 Q8 -17 11 -7 Q8 -1 2 0 L3 -5 Q-1 -1 -5 0 L-6 -6 L-7 5 Z',gradient(c,0,-14,8,12,mix(hair,'#f5bf84',.17),hair),INK,.5);
 else if(id==='bea')path(c,'M-10 6 Q-12 -12 -1 -15 Q10 -15 10 -2 L8 8 L6 5 L6 -8 Q0 -5 -7 -7 L-7 6 Z',hair,INK,.5);
 else path(c,'M-9 1 Q-11 -12 -2 -14 Q9 -16 10 -6 L8 1 L6 -6 Q-2 -2 -6 -7 L-7 2 Z',gradient(c,-5,-13,10,13,mix(hair,'#b28f75',.18),hair),INK,.5);
 if(back){ellipse(c,0,-2,8.4,9,hair);path(c,'M-5 -9 Q-2 -4 -3 4 M3 -10 Q5 -3 4 5',null,mix(hair,'#ddbc94',.15),.7);}
 if(['jun','bea'].includes(id)&&!back){for(const x of [-3.7,3.7])ellipse(c,x+side*1.4,0,3,2.6,'#d7e6e91c','#55525d',.8);line(c,[[-.6,0],[.6,0]],'#55525d',.7);}
 if(id==='pip'){path(c,'M-10 -4 Q-11 -16 0 -17 Q11 -15 10 -4 Z','#a993bc',INK,.5);rect(c,-10,-7,20,4,'#b9a4cb',2);for(let x=-7;x<9;x+=3)line(c,[[x,-6],[x,-3]],'#877598',.5);ellipse(c,0,-18,3,2.5,'#c5b3d2');}
 if(!back&&['maya','imani','bea'].includes(id)){ellipse(c,-8.5,3,1,1,'#ebcc82');ellipse(c,8.5,3,1,1,'#ebcc82');}
 const hat=clothing(n.wardrobe?.head),face=clothing(n.wardrobe?.face);
 if(hat?.id==='beanie'){path(c,'M-11 -5 Q-12 -19 0 -20 Q12 -18 11 -5 Z',hat.color,INK,.6);rect(c,-11,-8,22,5,mix(hat.color,'#ffe8cf',.25),2);for(let x=-8;x<10;x+=3)line(c,[[x,-7],[x,-4]],hat.color,.7);ellipse(c,0,-20,3,3,'#e3bbbf');}
 if(hat?.id==='cap'){path(c,'M-10 -6 Q-10 -17 0 -17 Q10 -16 10 -6 Z',hat.color,INK,.6);path(c,side<0?'M-10 -6 Q-22 -5 -12 -2 L3 -3 Z':side>0?'M-3 -3 L12 -2 Q22 -5 10 -6 Z':back?'M-7 -7 L7 -7 L7 -4 L-7 -4 Z':'M-10 -6 Q0 -2 14 -5 Q15 -1 7 0 L-10 -3 Z',mix(hat.color,'#ebd5ae',.2),INK,.5);}
 if(hat?.id==='bow'){path(c,'M2 -12 Q-5 -24 -7 -14 Q-4 -8 2 -12 Q10 -21 11 -12 Q8 -7 2 -12 Z',hat.color,'#7b4b61',.6);ellipse(c,2,-12,2,2,'#ebbdc6');}
 if(face&&!back){for(const x of [-4,4]){if(face.id==='round-glasses')ellipse(c,x+side,0,3.6,3.3,'#e5f2e826',face.color,1);else rect(c,x-3.4+side,-2.5,6.8,4.8,face.color,1.5,'#d6b786',.7);}line(c,[[-.8,0],[.8,0]],face.color,1);}

}
export function person(c,x,y,n={},frame=0,dir='down',scale=1){const p=identity(n),step=Math.sin(frame)*2.2,bob=Math.abs(Math.sin(frame))*.6,back=dir==='up',side=dir==='left'?-1:dir==='right'?1:0;
 c.save();c.translate(x,y);c.scale(scale,scale);shadow(c,2,1,12,4,.25);
 // Tapered trousers, laced sneakers and alternating weight give a readable walk.
 for(const [xx,off]of [[-4,step],[4,-step]]){path(c,`M${xx-3.1} -15 L${xx+3} -15 L${xx+2.2} ${-3+off} L${xx-2.5} ${-3+off} Z`,'#465567',INK,.6);rect(c,xx-3,-4+off,6.8,4.5,'#f6e9ce',1.8,INK,.5);line(c,[[xx-1,-2+off],[xx+2,-2+off]],'#75828a',.55);}
 c.translate(0,-bob);
 // Rounded shoulders and stitched garments, plus classmate-specific accessories.
 path(c,'M-5 -29 Q-10 -28 -10 -20 L-8 -12 Q0 -9 8 -12 L10 -20 Q10 -28 5 -29 Z',gradient(c,-7,-29,16,18,mix(p.color,'#fff3d7',.2),p.color),mix(p.color,'#3b4447',.35),.7);
 path(c,'M-4 -29 L0 -23 L4 -29 L1 -30 Z','#f5ead8');
 for(const [xx,off]of [[-10,-step],[10,step]]){line(c,[[xx,-24],[xx+side,-17+off]],p.color,5);ellipse(c,xx+side,-15+off,2.2,3.2,p.skin, mix(p.skin,'#53413c',.25),.45);}
 if(back){if(!n.wardrobe)drawBag(c,n,true);}
 else if(p.id==='leo'){path(c,'M-7 -28 L-3 -26 L-3 -12 M7 -28 L3 -26 L3 -12',null,'#efdfbc',1.2);textPatch(c,'B',5,-20);}
 else if(p.id==='maya'){path(c,'M-5 -28 L-1 -23 L-4 -21 M5 -28 L1 -23 L4 -21',null,'#8e5d51',.8);path(c,'M0 -26 L-1.2 -19 L0 -16 L1.5 -19 Z','#efd4a5');ellipse(c,5,-24,1.1,1.1,'#efd195');}
 else if(p.id==='omar'){path(c,'M-5 -24 L5 -24 L7 -11 L-7 -11 Z','#d4ba87','#8e795b',.6);rect(c,-3,-18,6,4,'#b49b6c',1);line(c,[[-5,-24],[-4,-29],[4,-29],[5,-24]],'#b49b6c',1);}
 else if(p.id==='jun'){rect(c,-6,-21,4,5,'#d7d6dc',.8);line(c,[[-4,-23],[-4,-19]],'#d1b26b',1);line(c,[[1,-25],[1,-12]],'#756b95',.6);}
 else if(p.id==='ash'){path(c,'M-6 -28 L7 -12',null,'#5a614f',2.6);ellipse(c,5,-18,1,1,'#efc983');}
 else if(p.id==='bea'){rect(c,5,-21,6,9,'#e9d5aa',1,'#6d7e79',.6);line(c,[[6,-18],[10,-18]],'#968771',.5);}
 else if(p.id==='imani'){rect(c,-5,-21,10,9,'#d7c3a2',1);for(const [a,b,col]of [[-2,-17,'#738da6'],[2,-15,'#be775e'],[1,-19,'#79956d']])ellipse(c,a,b,1,1,col);}
 else if(p.id==='pip'){path(c,'M-6 -28 Q-8 -20 0 -21 Q8 -20 6 -28',null,'#53606a',1.8);ellipse(c,-6,-23,2,3,'#7a6a8a');ellipse(c,6,-23,2,3,'#7a6a8a');}
 else {line(c,[[0,-24],[0,-12]],mix(p.color,'#52625b',.25),.65);rect(c,3,-22,3,4,mix(p.color,'#fff',.12),.6);}
 if(n.wardrobe){drawGarment(c,n,p,back);if(back)drawBag(c,n,true);if(!back)drawBag(c,n,false);drawNeckwear(c,n,back);}
 rect(c,-2.5,-32,5,5,p.skin,1);c.translate(side*.6,-35);head(c,n,dir);c.restore();
}

function drawGarment(c,n,p,back){const cut=garment(n).cut,col=p.color;
 if(cut==='varsity'){for(const sign of [-1,1])line(c,[[sign*9,-25],[sign*10,-18]],'#e5cdb3',5);line(c,[[-7,-12],[7,-12]],'#efdcb7',1.8);if(!back)textPatch(c,'B',5,-20);}
 if(cut==='hoodie'){path(c,'M-6 -29 Q0 -35 6 -29 L5 -24 Q0 -21 -5 -24 Z',mix(col,'#354d55',.16),INK,.5);if(!back){line(c,[[-2,-24],[-2,-20]],'#ede3c9',.7);line(c,[[2,-24],[2,-20]],'#ede3c9',.7);rect(c,-5,-17,10,4,mix(col,'#fff',.14),1);}}
 if(cut==='overalls'){path(c,'M-6 -29 L-4 -29 L-4 -23 L4 -23 L4 -29 L6 -29 L6 -12 L-6 -12 Z','#526d88',INK,.5);if(!back){rect(c,-4,-21,8,5,'#7d9db3',1);for(const x of [-4,4])ellipse(c,x,-24,.8,.8,'#e5c78e');}}
 if(cut==='dress'){path(c,'M-6 -20 L6 -20 L11 -7 Q0 -3 -11 -7 Z',gradient(c,-9,-20,18,17,mix(col,'#fff2d5',.12),col),INK,.6);for(const x of [-6,0,6])line(c,[[x*.6,-18],[x,-8]],'#d4b9d877',.6);line(c,[[-6,-20],[6,-20]],'#e5cb9c',1.5);}
 if(cut==='blazer'&&!back){path(c,'M-6 -29 L0 -24 L6 -29 L3 -21 L0 -24 L-3 -21 Z','#d9cbb5','#375d59',.6);for(const y of [-19,-15])ellipse(c,1,y,.7,.7,'#ebcd8d');rect(c,4,-19,3,1,'#ede0bb');}
 if(cut==='raincoat'){path(c,'M-6 -27 L6 -27 L10 -7 Q0 -4 -10 -7 Z',col,INK,.6);path(c,'M-6 -28 Q0 -35 6 -28 L4 -23 L-4 -23 Z',mix(col,'#fff1c4',.2),INK,.5);if(!back){line(c,[[0,-23],[0,-8]],'#a27b44',.7);for(const y of [-20,-15,-10])ellipse(c,1,y,.8,.8,'#805e42');for(const x of [-6,3])rect(c,x,-14,4,4,'#e5c984',.5);}}
}
function drawBag(c,n,back){const id=n.wardrobe?.bag??'schoolbag';if(id==='none')return;const col=clothing(id)?.color||'#ae815f';
 if(back&&id!=='satchel'){rect(c,-7,-27,14,15,col,4,'#53605f',.6);rect(c,-5,-19,10,6,mix(col,'#ffe2b2',.2),2);path(c,'M-7 -27 Q-10 -31 -9 -18 M7 -27 Q10 -31 9 -18',null,'#775f50',1.5);if(id==='starpack')path(c,'M0 -25 l1.3 3 l3 .1 l-2.3 2 l.8 3 l-2.8 -1.7 l-2.7 1.7 l.8 -3 l-2.3 -2 l3 -.1 Z','#f1d58f');}
 else if(id==='satchel'){line(c,[[-7,-28],[8,-13]],'#6e5b4e',1.7);rect(c,5,-17,9,9,col,2,'#6c5949',.6);line(c,[[6,-14],[13,-14]],'#d7b792',1);}
 else if(!back){for(const x of [-7,7])line(c,[[x,-28],[x,-18]],col,1.3);}
}
function drawNeckwear(c,n,back){const item=clothing(n.wardrobe.neck);if(!item)return;if(item.id==='scarf'){path(c,'M-7 -30 Q0 -26 7 -30 L7 -26 Q0 -23 -7 -26 Z',item.color,INK,.4);if(!back){path(c,'M3 -27 L7 -25 L6 -14 L2 -15 Z',item.color,INK,.4);line(c,[[3,-17],[6,-16]],'#efd4aa',1);}}else{path(c,'M-8 -29 Q-10 -21 0 -22 Q10 -21 8 -29',null,item.color,2);for(const x of [-7,7])ellipse(c,x,-25,2.5,3.6,item.color,INK,.6);}}

function textPatch(c,t,x,y){c.font='bold 4px sans-serif';c.textAlign='center';c.fillStyle='#f5e5c5';c.fillText(t,x,y);}
const portraits=new Map();
export function portrait(n,size=96){const key=[n.id,n.color,n.look,JSON.stringify(n.wardrobe),size].join(':');if(portraits.has(key))return portraits.get(key);const {canvas,c}=surface(size,size,2),p=identity(n);rect(c,0,0,size,size,gradient(c,0,0,size,size,'#faf2e3',mix(p.color,'#e3e9d3',.6)),14);ellipse(c,size*.72,size*.3,size*.43,size*.43,'#ffffff38');
 c.save();c.translate(size/2,size*.8);c.scale(size/42,size/42);path(c,'M-17 13 Q-16 -3 -6 -3 L6 -3 Q17 -1 18 13 Z',gradient(c,-10,-3,20,18,mix(p.color,'#fff3db',.14),p.color),mix(p.color,'#46525a',.25),.4);path(c,'M-5 -3 L0 3 L5 -3 L0 -5 Z','#f6e8cd');rect(c,-3,-8,6,7,p.skin,1);c.translate(0,-12);head(c,n);c.restore();const url=canvas.toDataURL();portraits.set(key,url);return url;}
