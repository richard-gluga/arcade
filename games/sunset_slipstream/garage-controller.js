import {testBuild,comparisonHTML} from './garage-workshop.js';
import {saveSetup,loadSetup,deleteSetup} from './sunset-slipstream-setups.js';
import {garageHTML,specHTML} from './garage-view.js';
import {CARS,TUNING,PRESETS,newBuild,selectedBuild,buyCar,selectCar,buyPart,fitPart,applyTune,customize,presetTune} from './sunset-slipstream-garage.js';
export class GarageController{
 constructor(adapter){this.a=adapter;this.tab='cars';this.preview=0;this.draft=null;}
 open(){this.tab='cars';this.preview=this.a.career().garage.selected;this.draft=null;this.render();}
 render({keepScroll=false,focus=null}={}){
  const c=this.a.career(),dialog=document.getElementById('race-menu'),top=keepScroll?dialog.scrollTop:0;
  if(this.tab==='setup'&&!this.draft)this.draft={...selectedBuild(c).tune};
  this.a.show('Built for your line.',garageHTML(c,{tab:this.tab,preview:this.preview,draft:this.draft}),'garage');
  const panel=document.getElementById('menu-body'),$=selector=>panel.querySelector(selector);
  if(this.a.backLabel)$('#garage-career').textContent='← '+this.a.backLabel();
  $('#garage-career').onclick=()=>this.a.back();$('[data-garage-back]').onclick=()=>this.a.back();
  panel.querySelectorAll('[data-garage-tab]').forEach(button=>button.onclick=()=>{this.tab=button.dataset.garageTab;this.draft=null;this.render();});
  panel.querySelectorAll('[data-car-preview]').forEach(button=>button.onclick=()=>{this.preview=Number(button.dataset.carPreview);this.render({focus:'#garage-car-action'});});
  if($('#garage-car-action'))$('#garage-car-action').onclick=()=>{
   const id=Number($('#garage-car-action').dataset.id),owned=!!c.garage.cars[id],changed=owned?selectCar(c,id):buyCar(c,id);
   if(changed){this.a.track('sunset_garage',{action:owned?'select_car':'buy_car',car:id,item:'none'});this.changed(`${CARS[id].name.toUpperCase()} · READY FOR THE NEXT RACE`);}
  };
  panel.querySelectorAll('[data-upgrade]').forEach(button=>button.onclick=()=>{const key=button.dataset.upgrade;if(buyPart(c,key)){this.a.track('sunset_upgrade',{item:key,level:selectedBuild(c).parts[key]});this.changed('PART PURCHASED & FITTED',`[data-upgrade="${key}"]`);}});
  panel.querySelectorAll('[data-fit]').forEach(select=>select.onchange=()=>{const key=select.dataset.fit;if(fitPart(c,key,Number(select.value))){this.a.track('sunset_garage',{action:'fit_part',car:c.garage.selected,item:key});this.changed('PART FITTED · SETUP UPDATED',`[data-fit="${key}"]`);}});
  panel.querySelectorAll('[data-tune]').forEach(input=>input.oninput=()=>{const key=input.dataset.tune;this.draft[key]=Number(input.value);this.previewTune();});
  panel.querySelectorAll('[data-preset]').forEach(button=>button.onclick=()=>{this.draft=presetTune(selectedBuild(c),button.dataset.preset);this.render({keepScroll:true,focus:`[data-preset="${button.dataset.preset}"]`});$('#preset-description').textContent=PRESETS[button.dataset.preset].description;});
  if($('#factory-setup'))$('#factory-setup').onclick=()=>{this.draft=presetTune(selectedBuild(c),'balanced');this.render({keepScroll:true,focus:'#apply-setup'});};
  if($('#apply-setup'))$('#apply-setup').onclick=()=>{if(applyTune(c,this.draft)){this.a.track('sunset_garage',{action:'tune',car:c.garage.selected,item:'none'});this.changed('SETUP SAVED FOR THIS CAR','#apply-setup');}else this.a.notice('SETUP ALREADY SAVED');};
  if($('#garage-test-drive'))$('#garage-test-drive').onclick=()=>this.a.testDrive(testBuild(c,{tab:this.tab,preview:this.preview,draft:this.draft}),Number($('#test-track').value));
  panel.querySelectorAll('[data-test-part]').forEach(button=>button.onclick=()=>this.a.testDrive(testBuild(c,{part:button.dataset.testPart}),Number($('#test-track').value)));
  panel.querySelectorAll('[data-save-setup]').forEach(button=>button.onclick=()=>{const slot=Number(button.dataset.saveSetup);if(saveSetup(c,slot,$('#setup-name-'+slot).value,this.draft||selectedBuild(c).tune)){this.a.track('sunset_garage',{action:'save_setup',car:c.garage.selected,item:'none'});this.changed('NAMED SETUP SAVED');}else this.a.notice('ENTER A NAME, OR CHANGE THE SAVED SETUP');});
  panel.querySelectorAll('[data-load-setup]').forEach(button=>button.onclick=()=>{if(loadSetup(c,Number(button.dataset.loadSetup))){this.a.track('sunset_garage',{action:'load_setup',car:c.garage.selected,item:'none'});this.changed('PARTS AND TUNE LOADED');}else this.a.notice('THIS SETUP IS ALREADY FITTED');});
  panel.querySelectorAll('[data-delete-setup]').forEach(button=>button.onclick=()=>{if(deleteSetup(c,Number(button.dataset.deleteSetup))){this.a.track('sunset_garage',{action:'delete_setup',car:c.garage.selected,item:'none'});this.changed('SETUP SLOT CLEARED');}});
  panel.querySelectorAll('[data-style]').forEach(button=>button.onclick=()=>{const key=button.dataset.style;if(customize(c,key,Number(button.dataset.value))){this.a.track('sunset_garage',{action:'style',car:c.garage.selected,item:key});this.changed('STYLE SAVED',`[data-style="${key}"][data-value="${button.dataset.value}"]`);}});
  dialog.scrollTop=top;if(focus){const element=$(focus);if(element&&!element.disabled)element.focus({preventScroll:keepScroll});else element?.closest('.part-card')?.querySelector('select:not(:disabled)')?.focus({preventScroll:true});}
 }
 previewTune(){
  const b=selectedBuild(this.a.career());for(const[k,t]of Object.entries(TUNING))document.getElementById('value-'+k).textContent=t.labels[this.draft[k]-t.min];
  document.getElementById('garage-specification').innerHTML=specHTML({...b,tune:this.draft},newBuild(b.car));
  document.querySelector('.build-comparison').outerHTML=comparisonHTML(b,{...b,tune:this.draft});
  document.getElementById('setup-status').textContent=Object.keys(this.draft).some(k=>this.draft[k]!==b.tune[k])?'UNSAVED SETUP':'CURRENT SETUP';
 }
 changed(message,focus=null){this.a.save();this.a.sound();this.a.notice(message);this.draft=null;this.render({keepScroll:!!focus,focus});}
}
