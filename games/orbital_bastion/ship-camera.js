const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// View state only. Neither camera gestures nor automatic framing alter a ship.
export class ShipCamera{
 constructor(){this.manual=null;this.overview=false;this.revision=0;}
 reset(){this.manual=null;this.overview=false;this.revision++;}
 toggleOverview(){if(this.manual||this.overview)this.reset();else{this.overview=true;this.revision++;}}
 frame(bounds,width,height,maxScale=2.2,focus=null){
  this.bounds=bounds;this.width=width;this.height=height;
  const fit=Math.min(maxScale,(width-24)/(bounds.right-bounds.left),(height-100)/(bounds.bottom-bounds.top));
  this.fit=Math.max(.0001,fit);
  const view=this.manual||(!this.overview&&focus)||{x:(bounds.left+bounds.right)/2,y:(bounds.top+bounds.bottom)/2,scale:this.fit};
  if(this.manual){view.scale=clamp(view.scale,this.fit*.35,3);view.x=clamp(view.x,bounds.left,bounds.right);view.y=clamp(view.y,bounds.top,bounds.bottom);}
  this.view={...view};return {scale:view.scale,ox:width/2-view.x*view.scale,oy:(height-20)/2-view.y*view.scale};
 }
 pan(dx,dy){if(!this.view)return;this.manual={...this.view,x:this.view.x-dx/this.view.scale,y:this.view.y-dy/this.view.scale};this.view={...this.manual};this.revision++;}
 zoom(factor,x=this.width/2,y=(this.height-20)/2){
  if(!this.view)return;const v=this.view,scale=clamp(v.scale*factor,this.fit*.35,3),dx=x-this.width/2,dy=y-(this.height-20)/2;
  this.manual={scale,x:v.x+dx/v.scale-dx/scale,y:v.y+dy/v.scale-dy/scale};this.view={...this.manual};this.revision++;
 }
 reveal(x,y){if(!this.view)return;const v=this.view,px=this.width/2+(x-v.x)*v.scale,py=(this.height-20)/2+(y-v.y)*v.scale;
  const margin=Math.min(70,this.height*.23);
  if(px<40||px>this.width-40||py<margin||py>this.height-margin){this.manual={...v,x,y};this.view={...this.manual};this.revision++;}
 }
}
