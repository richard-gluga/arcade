import test from 'node:test';
import assert from 'node:assert/strict';
import {viewports,paneAt,normalizedPoint,overheadFrame} from '../views.js';

test('split panes preserve both cameras with a non-interactive divider on desktop and phone',()=>{
  for(const [width,height]of [[1200,500],[800,440],[799,600],[360,500]]){
    const panes=viewports('split',width,height);assert.deepEqual(panes.map(p=>p.view),['top','cue']);
    for(const pane of panes){
      assert(pane.x>=0&&pane.y>=0&&pane.x+pane.width<=width&&pane.y+pane.height<=height);
      assert.equal(paneAt(panes,pane.x+pane.width/2,pane.y+pane.height/2),pane);
      assert.deepEqual(normalizedPoint(pane,pane.x+pane.width/2,pane.y+pane.height/2),{x:0,y:0});
    }
    const [top,cue]=panes;
    assert.equal(paneAt(panes,width>=800?top.width+2:width/2,width>=800?height/2:top.height+2),null);
    assert.equal(paneAt(panes,-1,20),null);assert.equal(paneAt(panes,width,height),null);
    assert.equal(cue.y>0,width<800);
  }
});
test('single camera and pane-local pointer coordinates cover the full viewport correctly',()=>{
  for(const view of ['top','cue'])assert.deepEqual(viewports(view,640,400),[{view,x:0,y:0,width:640,height:400}]);
  const pane=viewports('split',1200,500)[1];
  assert.deepEqual(normalizedPoint(pane,pane.x,pane.y),{x:-1,y:1});
  assert.deepEqual(normalizedPoint(pane,pane.x+pane.width,pane.y+pane.height),{x:1,y:-1});
  assert.deepEqual(viewports('unknown',640,400),[]);assert.deepEqual(viewports('split',0,0),[]);
});

test('floating HUD leaves every table rail clear on wide, portrait and short screens',()=>{
  for(const [width,height,insets]of [
    [1440,900,{top:154,bottom:190,left:28,right:28}],
    [390,844,{top:144,bottom:188,left:12,right:12}],
    [320,568,{top:126,bottom:166,left:12,right:12}],
    [844,390,{top:120,bottom:54,left:12,right:202}],
  ]){
    const frame=overheadFrame(width,height,insets);
    for(const x of [-2.36,2.36])for(const z of [-1.36,1.36]){
      const sx=frame.portrait?z:x,sy=frame.portrait?-x:-z;
      const px=(sx-frame.left)/(frame.right-frame.left)*width,py=(frame.top-sy)/(frame.top-frame.bottom)*height;
      assert(px>insets.left&&px<width-insets.right,`rail clears side HUD at ${width}x${height}`);
      assert(py>insets.top&&py<height-insets.bottom,`rail clears top and bottom HUD at ${width}x${height}`);
    }
    assert.equal(frame.portrait,width<600);
  }
});
