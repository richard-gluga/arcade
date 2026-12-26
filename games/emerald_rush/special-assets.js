// One shared set of local paintings; all sprite bounds are measured once at load.
export class CircuitArtwork {
 constructor(){
  this.errors=[];
  this.ready=Promise.all([this.load('background','circuit-sanctuary'),this.load('props','circuit-relics',2),this.load('hero','circuit-runner',4)]);
  this.paving=this.makePaving();
 }
 load(key,name,columns){return new Promise(resolve=>{
  const image=new Image();image.decoding='async';
  image.onload=()=>{this[key]=image;if(columns)this[key+'Frames']=this.frames(image,columns);resolve(true);};
  image.onerror=()=>{this.errors.push(key);resolve(false);};image.src=new URL('./assets/'+name+'.webp',import.meta.url).href;
 });}
 frames(image,columns){
  const canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
  const c=canvas.getContext('2d');c.drawImage(image,0,0);const data=c.getImageData(0,0,canvas.width,canvas.height).data,frames=[];
  // The jumping glove extends past the nominal first cell; its real gutter is at 27.4%.
  for(let row=0;row<2;row++)for(let col=0;col<columns;col++){
   const x0=columns===4&&row===1&&col===1?Math.round(canvas.width*.274):Math.round(col*canvas.width/columns),x1=columns===4&&row===1&&col===0?Math.round(canvas.width*.274):Math.round((col+1)*canvas.width/columns),y0=Math.round(row*canvas.height/2),y1=Math.round((row+1)*canvas.height/2);
   let left=x1,right=x0,top=y1,bottom=y0;
   for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)if(data[(y*canvas.width+x)*4+3]>40){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}
   frames.push({x:left,y:top,w:Math.max(1,right-left+1),h:Math.max(1,bottom-top+1)});
  }return frames;
 }
 makePaving(){
  const tile=document.createElement('canvas');tile.width=384;tile.height=384;const c=tile.getContext('2d');
  const stone=c.createLinearGradient(0,0,384,384);stone.addColorStop(0,'#345f65');stone.addColorStop(.35,'#244950');stone.addColorStop(.7,'#436d71');stone.addColorStop(1,'#183f49');c.fillStyle=stone;c.fillRect(0,0,384,384);
  let seed=1741;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  for(let i=0;i<7000;i++){c.fillStyle=i%2?'#d7eee30b':'#011b260b';c.fillRect(random()*384,random()*384,random()*5+1,random()*3+1);}
  for(let i=0;i<28;i++){let x=random()*384,y=-20;c.beginPath();c.moveTo(x,y);while(y<410){x+=(random()-.42)*90;y+=20+random()*30;c.lineTo(x,y);}c.strokeStyle=i%3?'#bde3d316':'#0c28372c';c.lineWidth=i%3?.8:3;c.stroke();}
  for(const inset of [5,12]){c.strokeStyle=inset===5?'#b8ab7066':'#dcdfa829';c.lineWidth=inset===5?2:1;c.strokeRect(inset,inset,384-inset*2,384-inset*2);}
  c.translate(192,192);c.rotate(Math.PI/4);c.strokeStyle='#d4c38863';c.lineWidth=2;c.strokeRect(-38,-38,76,76);c.strokeStyle='#a3d9ca33';c.strokeRect(-29,-29,58,58);c.fillStyle='#8edcc529';c.fillRect(-12,-12,24,24);
  const road=document.createElement('canvas');road.width=1152;road.height=384;const paint=road.getContext('2d');for(let i=0;i<3;i++)paint.drawImage(tile,i*384,0);return road;
 }
}
export function circuitSprite(c,art,key,index,x,y,width,height){
 const image=art[key],f=art[key+'Frames']?.[index];if(!image||!f)return false;
 c.drawImage(image,f.x,f.y,f.w,f.h,x-width/2,y-height,width,height);return true;
}
