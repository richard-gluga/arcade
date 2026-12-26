import {createSimulation,cloneBalls} from './physics.js';

// One calculation in flight, one latest request. Old results can never overwrite a new aim.
export class ShotPredictor {
  constructor(onResult){
    this.onResult=onResult;this.revision=0;this.busy=false;this.pending=null;
    try{this.worker=new Worker(new URL('./prediction-worker.js',import.meta.url),{type:'module'});
      this.worker.onmessage=({data})=>{this.busy=false;if(data.revision===this.revision)this.onResult(data.result);this.pump();};
      this.worker.onerror=event=>{event.preventDefault();this.worker.terminate();this.worker=null;this.busy=false;this.pending=this.latest?.revision===this.revision?this.latest:null;this.pump();};
    }catch{this.worker=null;}
  }
  request({balls,angle,power,side,roll}){
    this.pending={revision:++this.revision,balls:cloneBalls(balls),angle,power,side,roll};this.latest=this.pending;this.pump();
  }
  invalidate(){this.revision++;this.pending=this.latest=null;}
  pump(){
    if(this.busy||!this.pending)return;
    const request=this.pending;this.pending=null;this.busy=true;
    if(this.worker){this.worker.postMessage(request);return;}
    // Some embedded browsers disallow workers. Yield in short chunks there too.
    const job=createSimulation(request.balls,request.angle,request.power,request.side,request.roll);
    const run=()=>{
      if(request.revision!==this.revision){this.busy=false;this.pump();return;}
      const start=performance.now();let done=false;
      do{done=job.advance(48);}while(!done&&performance.now()-start<3);
      if(done){this.busy=false;this.onResult(job.result);this.pump();}else setTimeout(run,0);
    };
    setTimeout(run,0);
  }
  dispose(){this.invalidate();this.worker?.terminate();this.worker=null;}
}
