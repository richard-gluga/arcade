// Original synthesized arcade sounds; no network assets or copyrighted recordings.
export class GameAudio {
  constructor(){this.enabled=true;this.active=false;this.step=0;this.next=0;this.lastRing=0;}
  unlock(){try{this.context??=new(window.AudioContext||window.webkitAudioContext)();if(!this.master){this.master=this.context.createGain();this.master.gain.value=.18;this.master.connect(this.context.destination);}void this.context.resume().catch(()=>{});}catch{}}
  setEnabled(value){this.enabled=value;if(this.master)this.master.gain.setTargetAtTime(value?.18:0,this.context.currentTime,.03);}
  tone(freq,duration=.12,type='sine',volume=.35,delay=0,endFreq){if(!this.context||!this.enabled)return;const t=this.context.currentTime+delay,osc=this.context.createOscillator(),gain=this.context.createGain();osc.type=type;osc.frequency.setValueAtTime(freq,t);if(endFreq)osc.frequency.exponentialRampToValueAtTime(endFreq,t+duration);gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(volume,t+.008);gain.gain.exponentialRampToValueAtTime(.001,t+duration);osc.connect(gain);gain.connect(this.master);osc.start(t);osc.stop(t+duration+.02);osc.onended=()=>{osc.disconnect();gain.disconnect();};}
  play(name){if(!this.context||!this.enabled)return;const t=this.context.currentTime;
    if(name==='ring'){if(t-this.lastRing<.045)return;this.lastRing=t;this.tone(1320,.12,'sine',.5);this.tone(1980,.18,'sine',.3,.05);}
    else if(name==='emerald_collected'){[784,988,1175,1568].forEach((n,i)=>this.tone(n,.4,'sine',.4,i*.11));}
    else if(name==='super_transform'){[392,494,587,784,988,1175,1568].forEach((n,i)=>this.tone(n,.5,'triangle',.4,i*.07));}
    else if(name==='powerup'){[660,880,1320,1760].forEach((n,i)=>this.tone(n,.2,'sine',.35,i*.055));}
    else if(name==='shield_break'){this.tone(1500,.22,'sine',.4,0,300);this.tone(2100,.15,'triangle',.25);}
    else if(name==='air_jump'){this.tone(580,.2,'triangle',.35,0,1600);}
    else if(name==='jump')this.tone(320,.18,'square',.16,0,840);
    else if(name==='spring'){this.tone(220,.4,'triangle',.6,0,1800);this.tone(440,.3,'sine',.3,.06,2200);}
    else if(name==='dash'||name==='charge')this.tone(name==='charge'?200:100,.22,'sawtooth',.13,0,1000);
    else if(name==='hurt'||name==='death'||name==='special_hit'){this.tone(360,.4,'sawtooth',.2,0,60);}
    else if(name==='break'){this.tone(170,.12,'sawtooth',.22,0,55);this.tone(600,.16,'triangle',.2);}
    else if(name==='gust')this.tone(180,.3,'triangle',.25,0,900);
    else if(name==='enemy'){this.tone(120,.12,'square',.25,0,40);this.tone(600,.13,'triangle',.3);}
    else if(name==='boss_warning'){this.tone(220,.14,'triangle',.28);this.tone(330,.18,'triangle',.25,.16);}
    else if(name==='boss_hit'){this.tone(100,.16,'sawtooth',.18,0,45);this.tone(880,.22,'triangle',.4,.05,1320);}
    else if(name==='boss_start'){[165,196,247].forEach((n,i)=>this.tone(n,.3,'triangle',.3,i*.13));}
    else if(name==='boss_defeated'){[392,523,659,784,1046].forEach((n,i)=>this.tone(n,.4,'triangle',.4,i*.12));}
    else if(['checkpoint','loop','complete','special_start','special_end'].includes(name)){[523,659,784,1046].forEach((n,i)=>this.tone(n,.23,'triangle',.4,i*.09));}
  }
  update(active){if(!this.context)return;this.active=active;if(!active||!this.enabled){this.next=this.context.currentTime;return;}const now=this.context.currentTime;if(this.next<now-.2)this.next=now;
    const melody=[76,0,79,83,81,79,76,74,72,0,76,79,78,76,74,71,69,0,72,76,79,76,72,71,67,71,74,79,78,74,71,74];
    while(this.next<now+.1){const beat=this.step%32,n=melody[beat],delay=Math.max(0,this.next-now);if(n)this.tone(440*2**((n-69)/12),.17,'triangle',.16,delay);if(beat%2===0){const bass=[48,43,45,43][Math.floor(beat/8)];this.tone(440*2**((bass-69)/12),.23,'sine',.3,delay);}if(beat%4===0)this.tone(90,.09,'sine',.28,delay,35);this.next+=.158;this.step++;}
  }
}
