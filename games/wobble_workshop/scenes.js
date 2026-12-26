import {steps} from './contract.js';
import {box,oval,dot,path,line,group as at,many,svg,friend,star,shadow,ghost,shape,wheel,ladder,plank,peg,
  pipe,sock,keyHead,bell,blocks,fan,sun,button,seed,wateringCan,flower,piece} from './toys.js';

const dome = (x,y,w) => oval(x,y,w,w*.22,'green');
const waves = y => oval(304,y,274,27,'blue')+many(4,i=>line('M'+(105+i*120)+' '+y+'q24 -12 48 0t48 0','#abf8ff',7));
const stripe = (x,y) => line('M'+x+' '+y+'h44','#ffffff88',7);
const moving = (art,cls) => at(0,0,1,art,cls);

// All board coordinates use the same 600 × 340 stage. A trial is shown on
// the machine itself before springing back to the unchanged puzzle.
export function scene(p, trial = '') {
  const {job,step,plan,pet,answer} = p;
  const done = step === steps[job];
  const animal = (x=134,y=305,w=203) => moving(friend(pet,x,y,w), done?'hop':'peek');
  const socket = (x,y,k,art,current) => at(x,y,k,ghost(art),current?"socket":"later");
  const use = (x,y,k,i,render) => {
    const part = i < step ? plan[i] : i===step ? trial : '';
    return part ? at(x,y,k,render(part), i===step?'rattle':'') : socket(x,y,k,render(plan[i]),i===step);
  };
  const clue = (x,y,art,k=1) => at(x,y,k,dot(0,3,55,'#b86b31')+dot(0,0,55,'milk')+at(0,0,.83,art),'clue');
  let art = '';
  switch (job) {
    case 0: {
      const rolling = done || trial;
      const tyre = x => rolling ? at(x,259,1.42,wheel(done?'circle':trial),'turn') :
        at(x,259,1.42,dot(0,0,44,'#642f30')+ghost(dot(0,0,40,'white'))+dot(0,0,12,'metal'));
      const car = box(121,111,55,124,24,'wood')+
        line('M334 196Q343 107 394 148L433 188','#eee',15)+path('M348 189Q342 116 398 157L422 190Z','mint')+
        moving(friend(0,257,198,188), trial?'jolt':'peek')+
        path('M68 238Q51 166 115 148L166 152Q181 188 247 184L415 168Q515 153 530 230Q536 271 493 276H106Q67 274 68 238Z','red')+
        box(46,238,80,27,14,'metal')+box(468,236,85,27,14,'metal')+oval(507,204,21,25,'yellow')+
        dot(510,200,11,'#fffad4')+stripe(94,186)+stripe(390,184)+star(297,224,.74)+tyre(167)+tyre(425);
      art = shadow(300,311,250)+moving(car,done?'drive':trial==='triangle'?'wobble':trial?'bump':'');
      break;
    }
    case 1:
      art = shadow(300,305,177)+animal(300,312,272)+use(300,64,2.05,0,n=>piece(n,1));
      break;
    case 2:
      art = shadow(331,302,233)+box(253,134,249,168,14,'milk')+
        use(377,98,1,0,c=>path('M-146 42 0 -73 146 42Z',c,c,21))+
        box(277,175,73,74,12,'wood')+box(283,182,61,60,7,'blue')+
        line('M314 187v52M285 212h58','#fff9dd',7)+
        use(416,242,1,1,c=>box(-38,-58,76,116,32,c)+box(-38,4,76,54,4,c)+dot(22,3,8,'yellow'))+
        animal(157,310,198)+(done?'':clue(147,63,dot(0,0,43,answer)));
      break;
    case 3: {
      const heights = {'short ladder':40,'middle ladder':66,'tall ladder':96};
      const climb = n=>at(0,0,2.55,ladder(heights[n]));
      art = dome(313,305,228)+box(449,38,52,257,20,'wood')+oval(478,66,92,57,'green')+
        use(345,306,1,0,climb)+
        (done?moving(friend(pet,339,215,161),'climb'):animal(155,304,214))+star(345,53,1.04);
      break;
    }
    case 4:
      art = dome(300,289,260)+animal(242,225,206)+box(61,173,484,33,8,'wood')+box(61,254,484,33,8,'wood')+
        many(6,i=>i<4?at(91+83*i,229,1.43,peg(plan[i%2])):use(91+83*i,229,1.43,i-4,peg));
      break;
    case 5:
      art = shadow(300,298,248)+animal(147,302,236)+line('M283 203Q383 -105 511 203','#964c27',22)+
        box(254,169,283,128,42,'wood')+many(6,i=>box(270+44*i,188,25,98,12,'yellow'))+
        use(329,151,1.38,0,n=>piece(n,5))+use(459,149,1.38,1,n=>piece(n,5))+
        box(237,180,315,37,16,'red')+many(8,i=>box(249+39*i,180,18,35,3,'milk'));
      break;
    case 6: {
      const widths = {'short plank':41,'middle plank':70,'long plank':98};
      art = waves(277)+box(12,195,165,113,30,'wood')+box(423,195,165,113,30,'wood')+
        box(7,185,176,46,20,'green')+box(417,185,176,46,20,'green')+
        use(300,210,2.95,0,n=>plank(widths[n]))+star(507,118,1.06)+
        moving(friend(pet,103,193,160),done?'across':'peek');
      break;
    }
    case 7:
      art = shadow(301,301,200)+box(146,268,310,41,19,'mint')+
        moving(use(300,219,1.15,0,n=>piece(n,7)),done?'stretch':'')+
        moving(box(204,144,192,32,15,'red')+friend(pet,300,150,151),done?'boing':'peek')+
        (step?at(491,262,.98,button,done?'':'clue'):'');
      break;
    case 8: {
      const corner = plan[0]==='corner pipe';
      const outlet = corner?'M351 168V244':'M417 76H493V244';
      const tube = d=>line(d,'#1675a6',38)+line(d,'#32bef5',28)+line(d,'#adfbff',6);
      art = waves(293)+animal(135,300,175)+tube('M170 76H293')+tube(outlet)+
        dot(164,76,42,'metal')+dot(164,76,32,'blue')+line('M165 59V93M148 76H182','#fff',9)+
        (done||trial?use(351,121,1.5,0,pipe):line(corner?'M290 76H351V159':'M290 76H418','#fff9df',31)+line(corner?'M290 76H351V159':'M290 76H418','#a5662e',4))+many(3,i=>at((done?(corner?351:493):266)+i*10,done?248:95,1,
          oval(0,0,7,12,'blue'),'drip drop'+i));
      break;
    }
    case 9:
      art = box(82,53,18,245,8,'wood')+box(491,53,18,245,8,'wood')+line('M92 67Q304 93 499 68','#ac6029',8)+
        animal(289,320,141)+many(2,i=>at(151+204*i,132,1.44,sock(plan[i]))+
          use(243+204*i,132,1.44,i,sock)+box(139+204*i,57,16,27,4,'yellow')+box(231+204*i,58,16,27,4,'yellow'));
      break;
    case 10:
      art = shadow(300,302,244)+animal(127,306,214)+box(229,148,294,149,22,'wood')+
        moving(box(217,98,318,87,28,'red')+box(217,158,318,24,8,'yellow'),done?'open':'')+
        box(266,182,24,114,5,'yellow')+box(464,182,24,114,5,'yellow')+
        (done?moving(star(372,89,1.47)+star(480,62,.7)+star(269,58,.64),'hop'):
          dot(377,196,69,'yellow')+dot(377,196,55,'ink')+use(377,196,.86,0,keyHead));
      break;
    case 11:
      art = animal(300,224,190)+box(67,171,466,136,52,'wood')+
        plan.map((n,i)=>at(154+146*i,236,1.25,dot(0,0,52,i<step?'#8eef7e':'#fff9e3')+bell(n)+
          (i===step?path('M-16 -78H16L0 -57Z','yellow','#b66b20',3):''),i===step?'note clue':'note')).join('');
      break;
    case 12:
      art = waves(292)+moving(box(339,33,13,203,5,'wood')+animal(231,238,161)+
        use(411,120,1.63,0,n=>piece(n,12))+path('M117 219H512L454 287H179Z','red','red',10)+
        many(4,i=>dot(205+i*72,247,15,'milk')+dot(205+i*72,247,10,'blue')),done?'sail':'')+
        (step?at(91,111,1,trial?piece(trial,12):fan,done?'spin':trial?'rattle':'clue'):'')+
        (done?moving(line('M127 74h82M144 95h98M122 116h62','#fff',7),'breeze'):'');
      break;
    case 13: {
      const values = ['one block','two blocks','three blocks'];
      const tilt = done?0:(values.indexOf(trial)-values.indexOf(plan[0]))*4;
      art = shadow(300,308,184)+animal(300,199,179)+path('M210 305 300 182 390 305Z','red','red',12)+
        `<g transform="rotate(${tilt} 300 213)">`+box(57,195,486,35,15,'wood')+dot(300,211,21,'yellow')+
        at(137,193,1.42,blocks(plan[0]))+use(462,193,1.42,0,blocks)+'</g>';
      break;
    }
    case 14:
      art = shadow(283,304,223)+animal(137,306,212)+
        path('M260 195H488L456 296H288Z','orange','orange',9)+box(237,171,276,41,15,'red')+oval(374,173,116,14,'#723c2c')+
        (done?at(376,116,1.88,flower,'hop'):step?at(370,156,.69,seed):use(370,144,.8,0,n=>piece(n,14)))+
        (step && trial?at(462,77,1.2,piece(trial,14),'rattle'):step===1?clue(463,83,wateringCan):
          step===2?line('M372 169Q377 148 365 113','green',9)+path('M371 138Q328 144 323 111Q360 107 371 138','green')+clue(456,78,sun):
          done?at(513,75,.95,sun,'spin'):'');
      break;
    case 15:
      art = shadow(301,318,178)+moving((done?path('M260 285 300 352 340 285Z','orange','yellow',11):'')+
        path('M231 182 162 285 262 268H338L438 285 369 182Z','red','red',14)+
        box(214,108,172,177,26,'milk')+box(224,265,152,34,12,'blue')+
        use(300,63,1.64,0,n=>shape(n,n==='triangle'?'red':undefined))+use(300,185,1.32,1,n=>shape(n,'blue'))+
        (step>=2?friend(pet,300,232,94):''),done?'launch':'')+(step===2?at(488,223,1,button,'clue'):'');
  }
  return svg('0 0 600 340',art);
}
