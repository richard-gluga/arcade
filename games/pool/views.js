export const VIEWS=['split','top','cue'];
// Rectangles use CSS pixels with a top-left origin, including pointer mapping.
export function viewports(view,width,height){
  if(!VIEWS.includes(view)||!(width>0)||!(height>0))return [];
  if(view!=='split')return [{view,x:0,y:0,width,height}];
  const gap=6;
  if(width<800){const top=Math.floor((height-gap)*.54);return [
    {view:'top',x:0,y:0,width,height:top},
    {view:'cue',x:0,y:top+gap,width,height:height-top-gap},
  ];}
  const left=Math.floor((width-gap)*.58);return [
    {view:'top',x:0,y:0,width:left,height},
    {view:'cue',x:left+gap,y:0,width:width-left-gap,height},
  ];
}
export function paneAt(panes,x,y){return panes.find(p=>x>=p.x&&x<p.x+p.width&&y>=p.y&&y<p.y+p.height)??null;}
export function normalizedPoint(pane,x,y){return {x:(x-pane.x)/pane.width*2-1,y:1-(y-pane.y)/pane.height*2};}

// Fit the rails inside the clear area between floating HUD controls. The
// projection still covers the full canvas, so screen-to-table aiming stays exact.
export function overheadFrame(width,height,{top=0,bottom=0,left=0,right=0}={}){
  const usableWidth=Math.max(1,width-left-right),usableHeight=Math.max(1,height-top-bottom);
  const portrait=usableWidth<usableHeight*1.15;
  const scale=Math.max((portrait?3.05:5.1)/usableWidth,(portrait?5.1:3.05)/usableHeight);
  const centerX=(right-left)*scale/2,centerY=(top-bottom)*scale/2;
  return {portrait,left:centerX-width*scale/2,right:centerX+width*scale/2,top:centerY+height*scale/2,bottom:centerY-height*scale/2};
}
