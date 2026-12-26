import {TRAIN_TYPES,LIVERY_ART} from './fleet.js';
import {round,ellipse,polygon} from './scenery.js';
// One illustration is shared by moving trains, placement previews and the journal.
export function paintEngine(c,kind='local',livery='heritage'){
  const type=TRAIN_TYPES[kind]||TRAIN_TYPES.local,paint=LIVERY_ART[livery]||LIVERY_ART.heritage,body=paint.body||type.color,trim=paint.trim;
  const wheels=kind==='freight'?[-23,-12,-1,10]:[-17,-4,9];
  for(const x of wheels){ellipse(c,x,-8,4,3,'#253e35');ellipse(c,x,8,4,3,'#253e35');ellipse(c,x,8,2.5,1.5,trim);}
  round(c,kind==='freight'?-30:-23,-8,kind==='freight'?49:40,16,4,'#263f35');
  if(kind==='courier'){
    polygon(c,[[-23,-7],[6,-7],[23,0],[6,7],[-23,7]],body);round(c,-18,-6,10,12,3,trim);round(c,-16,-4,6,8,2,'#315c52');c.strokeStyle=trim;c.lineWidth=2;c.beginPath();c.moveTo(-5,0);c.lineTo(18,0);c.stroke();
  }else{
    round(c,kind==='freight'?-27:-20,-8,14,16,3,trim);round(c,kind==='freight'?-25:-18,-6,8,12,2,'#315c52');round(c,kind==='freight'?-13:-6,-7,kind==='freight'?30:23,14,4,body);round(c,kind==='freight'?-12:-5,-6,kind==='freight'?27:20,3,2,trim);
    if(kind==='freight'){round(c,-5,-6,3,12,1,trim);round(c,9,-6,3,12,1,trim);}
    ellipse(c,7,0,4,5,'#433d30');ellipse(c,7,-1,2.5,3,trim);
  }
  round(c,kind==='courier'?20:16,-3,4,6,1,trim);c.strokeStyle=trim;c.lineWidth=1.5;c.beginPath();c.moveTo(wheels[0],9);c.lineTo(9,9);c.stroke();
}
export function enginePortrait(canvas,kind='local',livery='heritage'){
  const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height,cars=kind==='freight'?3:kind==='courier'?1:2,left=-38-(cars-1)*12,right=24,scale=Math.min(w/(right-left+16),h/50);c.clearRect(0,0,w,h);c.save();c.translate((w-(left+right)*scale)/2,h*.5);c.scale(scale,scale);ellipse(c,(left+right)/2,9,(right-left)/2+3,12,'#274e3921');
  for(let i=0;i<cars;i++){round(c,-38-i*12,-5,10,11,2,'#a48050');round(c,-36-i*12,-3,6,7,1,'#dfc88c');}paintEngine(c,kind,livery);c.restore();
}
