import {SurfaceWar} from './render-planet-war.js';
// Presentation only: reuse the painted planet, with a fixed limb and slow weather.
// All rasters are bounded to the visible planet and rebuilt with the sky cache.
const clamp=v=>Math.max(0,Math.min(1,v));
const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});

export class Planet {
 constructor(graphics){this.graphics=graphics;this.builds=0;this.phase=0;this.war=new SurfaceWar(graphics);}
 prepare(sky,{width,height,dpr,image}){
  this.builds++;
  const scale=image?Math.max(width/image.naturalWidth,height/image.naturalHeight):height/1024;
  const imageLeft=image?(width-image.naturalWidth*scale)/2:0;
  const imageTop=image?height-image.naturalHeight*scale:0;
  // The art's limb is a shallow parabola. The procedural fallback uses an ellipse.
  const horizon=x=>image?imageTop+(621+96*((x-imageLeft)/scale/768-1)**2)*scale:
   height*(1.6-.85*Math.sqrt(Math.max(0,1-((x-width/2)/(width*.9))**2)));
  this.horizon=horizon;
  this.top=Math.max(0,Math.floor(horizon(width/2)-20*scale));
  this.width=width;this.height=height-this.top;this.scale=scale;
  const density=Math.min(dpr,this.graphics.compact?1:1.5);
  const w=Math.ceil(width*density),h=Math.ceil(this.height*density);
  const pad=Math.ceil(78*scale*density),pw=w+pad*2;
  this.pad=pad;this.density=density;
  this.surface=canvas(pw,h);this.frame=canvas(w,h);
  this.mask=canvas(w,h);this.atmosphere=canvas(w,h);this.clouds=null;
  const c=this.surface.getContext('2d');
  c.drawImage(sky,0,this.top*dpr,sky.width,sky.height-this.top*dpr,pad,0,w,h);
  // Reflect a narrow overscan margin so drift never exposes transparent edges.
  c.save();c.translate(pad,0);c.scale(-1,1);
  c.drawImage(this.surface,pad,0,pad,h,0,0,pad,h);c.restore();
  c.save();c.translate(pad+w,0);c.scale(-1,1);
  c.drawImage(this.surface,pad+w-pad,0,pad,h,-pad,0,pad,h);c.restore();
  const mask=this.mask.getContext('2d'),rim=this.atmosphere.getContext('2d');
  const maskPixels=mask.createImageData(w,h),rimPixels=rim.createImageData(w,h);
  for(let x=0;x<w;x++){
   const limb=(horizon(x/density)-this.top)*density;
   for(let y=0;y<h;y++){
    const i=(y*w+x)*4,depth=(y-limb)/(scale*density);
    const fade=clamp((depth-12)/48);
    maskPixels.data[i+3]=Math.round(fade*fade*(3-2*fade)*255);
    // A soft, stationary atmospheric halo, strongest at the actual horizon.
    const glow=Math.exp(-(((depth+1)/7)**2))*.48+Math.exp(-(((depth+4)/17)**2))*.12;
    rimPixels.data[i]=91;rimPixels.data[i+1]=197;rimPixels.data[i+2]=255;
    rimPixels.data[i+3]=Math.round(glow*255);
   }
  }
  mask.putImageData(maskPixels,0,0);rim.putImageData(rimPixels,0,0);
  if(!this.graphics.compact&&image){
   this.clouds=canvas(pw,h);
   // Isolate pale cloud highlights once; ocean blue and amber cities stay below.
   const pixels=c.getImageData(0,0,pw,h),p=pixels.data;
   for(let i=0;i<p.length;i+=4){
    const low=Math.min(p[i],p[i+1],p[i+2]),high=Math.max(p[i],p[i+1],p[i+2]);
    const cloud=clamp((low-55)/140)*clamp((low/Math.max(1,high)-.58)/.25);
    p[i]=190;p[i+1]=223;p[i+2]=240;p[i+3]=Math.round(cloud*210);
   }
   this.clouds.getContext('2d').putImageData(pixels,0,0);
  }
 }
 draw(c,time){
  // Motion preferences leave the original matte untouched, including its rim.
  this.phase=this.graphics.motion?time:0;
  if(!this.graphics.motion||!this.frame){this.war.visible=0;return;}
  const t=this.phase,d=this.density,s=this.scale;
  const drift=Math.sin(t/110)*42*s*d,wind=Math.sin(t/67)*24*s*d;
  const f=this.frame.getContext('2d');
  f.clearRect(0,0,this.frame.width,this.frame.height);
  f.drawImage(this.surface,-this.pad+drift,0);
  if(this.clouds){
   f.globalCompositeOperation='screen';f.globalAlpha=.075;
   f.drawImage(this.clouds,-this.pad+drift+wind,0);
   f.globalAlpha=1;f.globalCompositeOperation='source-over';
  }
  f.save();f.scale(d,d);this.war.draw(f,t,{width:this.width,height:this.height,horizon:x=>this.horizon(x)-this.top,scale:s,drift:drift/d});f.restore();
  f.globalCompositeOperation='destination-in';f.drawImage(this.mask,0,0);
  f.globalCompositeOperation='source-over';
  c.save();c.drawImage(this.frame,0,this.top,this.width,this.height);
  c.globalCompositeOperation='screen';c.globalAlpha=.09+.035*Math.sin(t/9);
  c.drawImage(this.atmosphere,0,this.top,this.width,this.height);c.restore();
 }
}
