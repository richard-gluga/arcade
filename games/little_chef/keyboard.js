// One control vocabulary for direct play, accessible menus and the action finder.
// Keystrokes and search text stay on this device; actions use the normal game handlers.
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const SHORTCUTS=[
 ['estate','shift+u','My venues and restaurant brigade','Menus','[data-panel="estate"]'],['seat','shift+s','Seat next table','Dining','#venue-seat'],['clearTable','shift+x','Clear a table','Dining','#venue-clear'],['rally','shift+q','Team huddle','Dining','#venue-rally'],['houseTreats','shift+d','House treats · settle service pressure','Dining','#venue-fix'],
 ['open','e','Open for business','Kitchen','#open-cart'],
 ...['g','h','j','k'].map((key,i)=>['grill'+i,key,`Grill ${i+1} · cook / technique / collect`,'Kitchen',`[data-grill="${i}"]`]),
 ...['1','2','3'].map((key,i)=>['sauce'+i,key,`Topping ${i+1} · toggle`,'Kitchen',`[data-topping="${1<<i}"]`]),
 ['drink','4','Lemonade · toggle','Kitchen','#drink'],['serve',' ','Serve selected order','Kitchen','#serve'],
 ['clear','x','Clear the board','Kitchen','#clear-tray'],['restock','t','Order ingredients','Kitchen','#restock'],
 ['power','q','Chef special power','Kitchen','#chef-power'],['kindness','r','Kindness for the queue','Kitchen','#cheer'],['flourish','f','Finishing flourish','Kitchen','#flourish'],
 ...['Hot dog','Burger','Pancakes','Noodles','Parfait'].map((name,i)=>['food'+i,String(i+5),'Prepare '+name,'Kitchen',`[data-food="${i}"],[data-select-food="${i}"]`]),
 ['previous','z','Previous customer ticket','Orders'],['next','v','Next customer ticket','Orders'],['urgent','shift+v','Select least patient customer','Orders'],
 ['pack','l','Pack up / leave challenge…','Kitchen','#pack'],['price-down',',','Lower menu price','Planning'],['price-up','.','Raise menu price','Planning'],
 ['map','m','City map · travel to a pitch','Menus','[data-panel="map"]'],['shop','u','Upgrades workshop','Menus','[data-panel="shop"]'],
 ['skills','p','Chef skills and ability points','Menus','[data-panel="skills"]'],['rivals','b','Rival chef circuit','Menus','[data-panel="rivals"]'],
 ['career','i','My story and career','Menus','[data-panel="career"]'],['radio','n','Town radio','Menus','[data-business-tab="radio"]'],
 ['craft','shift+n','Kitchen notebook','Menus','[data-business-tab="craft"]'],['regulars','shift+i','Regular customers and requests','Menus','[data-business-tab="regulars"]'],
 ['brand','shift+f','Brand, signature dish and stations','Menus','[data-business-tab="brand"]'],['team','shift+t','Team and apprentices','Menus','[data-business-tab="team"]'],
 ['jobs','shift+b','Catering bookings','Menus','[data-business-tab="jobs"]'],['prix','y','Grand Prix championship','Menus','[data-ambition-tab="prix"]'],
 ['rig','shift+e','Equipment loadout','Menus','[data-ambition-tab="rig"]'],['recipes','shift+r','Regional recipe laboratory','Menus','[data-ambition-tab="recipes"]'],
 ['districts','shift+p','Neighbourhood projects','Menus','[data-ambition-tab="districts"]'],
 ['settings','o','Sound and settings','Menus','[data-panel="settings"]'],['help','?','Handbook and keyboard guide','Menus','[data-panel="help"]'],
 ['account','shift+a','Account and arcade menu','Menus'],['friends','shift+c','Friends and chat','Menus'],
 ['mute','shift+m','Toggle master mute','Audio'],['receipt','enter','Reopen closing receipt','Planning','#reopen-receipt']
].map(([id,key,label,section,selector])=>({id,key,label,section,selector}));
export function keyName(e){if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return '';const k=e.key.toLowerCase();if(k==='?'||k==='+'||k==='_')return k;const digit=/^(?:Digit|Numpad)([0-9])$/.exec(e.code||'');return(e.shiftKey?'shift+':'')+(digit?digit[1]:k);}
export const displayKey=key=>key===' '?'Space':key==='enter'?'Enter':key.replace('shift+','⇧ ').toUpperCase();
export const editable=el=>!!el&&(el.isContentEditable||el.matches?.('input,select,textarea'));
const interactive='button,a[href],input:not([type="hidden"]),select,textarea,summary,[role="button"][tabindex]';
export const usable=el=>!!el&&el.isConnected&&!el.matches(':disabled,[aria-disabled="true"]')&&!el.closest('[hidden],[inert]')&&el.getClientRects().length>0&&getComputedStyle(el).visibility!=='hidden';
function fingerprint(el){if(!el?.matches?.(interactive))return null;const attrs=[...el.attributes].filter(a=>a.name==='id'||a.name==='name'||a.name==='type'||a.name==='value'||a.name.startsWith('data-')&&!['data-hotkey','data-key-label'].includes(a.name));return{tag:el.tagName,attrs:attrs.map(a=>[a.name,a.value])};}
function same(el,mark){return mark&&el.tagName===mark.tag&&mark.attrs.every(([k,v])=>el.getAttribute(k)===v);}
function controlName(el){
 const clone=el.cloneNode(true);clone.querySelectorAll('kbd,svg,img,small,.patience,.grill-fill').forEach(n=>n.remove());
 let name=el.getAttribute('aria-label')||[...(el.labels||[])].map(n=>{const label=n.cloneNode(true);label.querySelectorAll('input,select,textarea,small').forEach(x=>x.remove());return label.textContent.trim();}).join(' ')||clone.textContent.trim()||el.title||el.name;
 const card=el.closest('article,fieldset,.friend-card,.upgrade-card,.skill-card,.ability-card,.gear-card,.district-card');
 const heading=card?.querySelector('h3,h4,legend')?.textContent.trim();if(heading&&!name.includes(heading))name=heading+' · '+name;
 return name.replace(/\s+/g,' ').slice(0,180);
}
export function keyboardHelp(){return `<section class="keyboard-guide"><h3>Fast hands, happy customers.</h3><p><kbd>F2</kbd> or <kbd>/</kbd> opens Quick actions. Search any available button or field, use ↑ / ↓, then Enter. Menus pause the shift. Direct cooking and menu keys work during play; typing in forms never cooks. <b>Tab / Shift+Tab</b> reaches every control; Enter or Space activates it. Escape closes one overlay at a time.</p><p><b>Travel:</b> M, pitch number (1–32), Enter. In the city map, / searches places; Enter travels to the first match. <b>Tickets:</b> Z / V cycles, Shift+V picks the least patient guest, Shift+1…9 selects a visible queue position.</p><p><b>View:</b> WASD / arrows move your chef. Shift+arrows pans the camera; + / − zooms; [ / ] rotates; C follows your chef; 0 resets. <b>Chef selection:</b> 1…6 selects, Ctrl+Enter confirms. In menus, arrows move between buttons; form fields keep their normal typing and arrow controls.</p><div class="shortcut-grid">${SHORTCUTS.filter(b=>b.id!=='receipt').map(b=>`<div><kbd>${displayKey(b.key)}</kbd><span>${b.label}</span></div>`).join('')}</div></section>`;}

export class ChefKeyboard{
 constructor({canvas,modal,context,run,hold,clear,onToggle}){
  Object.assign(this,{canvas,modal,context,run,hold,clear,onToggle});this.navigation=false;this.lastFocus=null;this.index=0;
  const dialog=document.createElement('dialog');dialog.id='keyboard-menu';dialog.setAttribute('aria-labelledby','keyboard-title');
  dialog.innerHTML='<div class="keyboard-shell"><header><div><span class="eyebrow">KEYBOARD · F2</span><h2 id="keyboard-title">Quick actions</h2></div><button id="keyboard-close" aria-label="Close quick actions">×</button></header><label class="keyboard-search">Find an action or field<input id="keyboard-search" type="search" autocomplete="off" placeholder="Restock, chef skills, equipment…" role="combobox" aria-autocomplete="list" aria-controls="keyboard-results" aria-expanded="true"></label><p class="keyboard-instructions">↑ ↓ choose · Enter use · Esc back · Tab reaches every control</p><div id="keyboard-results" role="listbox" aria-label="Available actions"></div><p id="keyboard-status" role="status"></p></div>';
  document.querySelector('#game').append(dialog);this.dialog=dialog;this.search=dialog.querySelector('input');this.results=dialog.querySelector('#keyboard-results');
  dialog.querySelector('#keyboard-close').onclick=()=>this.close();dialog.addEventListener('cancel',e=>{e.preventDefault();this.close();});
  this.search.addEventListener('input',()=>{this.index=0;this.render();});
  this.results.addEventListener('click',e=>{const b=e.target.closest('[data-command]');if(b)this.choose(Number(b.dataset.command));});
  document.addEventListener('click',e=>{if(e.target.closest('[data-keyboard]'))this.open();});
  document.addEventListener('pointerdown',()=>{this.navigation=false;document.body.classList.remove('keyboard-mode');},true);
  document.addEventListener('focusin',e=>{if(editable(e.target)||this.modal.open)this.clear();if(!this.opened)this.lastFocus={el:e.target,mark:fingerprint(e.target),panel:this.context().panel};});
  const observer=new MutationObserver(()=>{this.annotate();const f=this.lastFocus;if(this.navigation&&f&&!f.el.isConnected&&!this.opened&&f.panel===this.context().panel&&(document.activeElement===document.body||document.activeElement===this.modal)){if(!this.restoreFocus(f.mark))this.canvas.focus({preventScroll:true});}});
  for(const id of ['modal-body','tickets','grills','venue-floor'])observer.observe(document.getElementById(id),{childList:true,subtree:true});this.annotate();
 }
 get opened(){return this.dialog.open;}
 captureFocus(){return fingerprint(document.activeElement);}
 restoreFocus(mark){const root=this.modal.open?this.modal:document.querySelector('#game'),el=[...root.querySelectorAll(interactive)].find(el=>same(el,mark)&&usable(el));if(!el)return false;el.focus({preventScroll:true});el.scrollIntoView({block:'nearest',inline:'nearest'});return true;}
 annotate(){
  for(const b of SHORTCUTS)if(b.selector)for(const el of document.querySelectorAll(b.selector)){el.setAttribute('aria-keyshortcuts',b.key===' '?'Space':b.key.replace('shift+','Shift+'));el.dataset.hotkey=displayKey(b.key);}
  [...document.querySelectorAll('[data-order]')].forEach((el,i)=>{if(i<9){el.dataset.hotkey='⇧ '+(i+1);el.setAttribute('aria-keyshortcuts','Shift+'+(i+1));}});
  for(const el of document.querySelectorAll('[data-chef]'))el.setAttribute('aria-keyshortcuts',String(Number(el.dataset.chef)+1));
 }
 open(){
  if(this.context().blocked||this.opened)return;this.navigation=true;document.body.classList.add('keyboard-mode');this.returnFocus=document.activeElement;
  const root=this.modal.open?this.modal:document.querySelector('#game'),seen=new Set();this.commands=[];
  for(const b of SHORTCUTS)if(this.run(b.id,null,true)){const el=b.selector&&[...root.querySelectorAll(b.selector)].find(usable),detail=el&&controlName(el);this.commands.push({label:b.label+(detail&&!b.label.includes(detail)?' · '+detail:''),key:displayKey(b.key),action:()=>this.run(b.id)});if(b.selector)root.querySelectorAll(b.selector).forEach(el=>seen.add(el));}
  for(const el of root.querySelectorAll(interactive)){if(!usable(el)||seen.has(el)||el.closest('#keyboard-menu')||el.matches('[data-keyboard]'))continue;const label=controlName(el);if(!label)continue;const field=editable(el);this.commands.push({label:(field?'Edit · ':'')+label,key:el.dataset.hotkey||'',action:()=>{if(!usable(el))return;if(field){el.focus();if(el.matches('input:not([type=checkbox]):not([type=range]):not([type=number])'))el.select();}else{el.focus();el.click();}}});}
  this.index=0;this.search.value='';this.render();this.dialog.showModal();this.clear();this.onToggle();this.search.focus();
 }
 close(restore=true){if(!this.opened)return;this.dialog.close();if(restore){const previous=usable(this.returnFocus)&&(this.returnFocus.matches(interactive)||this.returnFocus===this.canvas)?this.returnFocus:null;const fallback=this.modal.open?document.getElementById('modal-close'):this.context().inGame?this.canvas:[...document.querySelectorAll('#welcome button')].find(usable);(previous||fallback)?.focus({preventScroll:true});}this.onToggle();}
 render(){const terms=this.search.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);this.matches=this.commands.filter(c=>terms.every(w=>(c.label+' '+c.key).toLocaleLowerCase().includes(w)));this.index=Math.max(0,Math.min(this.index,this.matches.length-1));
  this.results.innerHTML=this.matches.map((c,i)=>`<button role="option" id="keyboard-option-${i}" aria-selected="${i===this.index}" data-command="${i}" tabindex="-1"><span>${escape(c.label)}</span>${c.key?`<kbd>${escape(c.key)}</kbd>`:''}</button>`).join('');this.search.setAttribute('aria-activedescendant',this.matches.length?'keyboard-option-'+this.index:'');this.dialog.querySelector('#keyboard-status').textContent=this.matches.length?`${this.matches.length} available actions · Esc to return`:'No matches. Try a shorter action name.';this.results.querySelector('[aria-selected=true]')?.scrollIntoView({block:'nearest'});
 }
 choose(i=this.index){const command=this.matches[i];if(!command)return;this.close();command.action();}
 focusNext(e){const group=document.activeElement.closest('.chef-roster,.spot-list,.book-tabs,.ambition-tabs,.station-picker')||this.modal;const nodes=[...group.querySelectorAll(interactive)].filter(usable),at=nodes.indexOf(document.activeElement);if(!nodes.length)return;const direction=['ArrowUp','ArrowLeft'].includes(e.key)?-1:1;const index=e.key==='Home'?0:e.key==='End'?nodes.length-1:(at+direction+nodes.length)%nodes.length;nodes[index].focus();nodes[index].scrollIntoView({block:'nearest',inline:'nearest'});}
 handle(e){
  const ctx=this.context(),target=e.composedPath()[0]||e.target,k=keyName(e);if(ctx.blocked||e.target.closest?.('#account-menu')||e.isComposing)return;
  if(e.key==='Tab'){this.navigation=true;document.body.classList.add('keyboard-mode');return;}
  if(this.opened){if(['ArrowDown','ArrowUp','Enter','Escape','F2'].includes(e.key)){e.preventDefault();if(e.key==='Escape'||e.key==='F2'){this.close();return;}if(e.key==='Enter'){if(e.target===this.search&&!e.repeat)this.choose();else if(e.target.id==='keyboard-close')this.close();return;}this.index=(this.index+(e.key==='ArrowDown'?1:-1)+this.matches.length)%Math.max(1,this.matches.length);this.render();}return;}
  if(k==='f2'||k==='/'&&!editable(target)&&ctx.panel!=='map'){e.preventDefault();if(!e.repeat)this.open();return;}
  if(e.key==='Escape'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();if(!e.repeat)this.run('escape');return;}
  if(e.repeat&&['Enter',' '].includes(e.key)&&target.closest?.('button,summary')){e.preventDefault();return;}
  if(ctx.panel&&e.ctrlKey&&!e.altKey&&!e.metaKey&&e.key==='Enter'){e.preventDefault();if(!e.repeat)this.run('confirm');return;}
  if(ctx.panel==='map'&&k==='/'&&(target.id==='city-pitch'||!editable(target))){e.preventDefault();document.querySelector('#city-search')?.focus();return;}
  if(editable(target)){this.clear();return;}
  if(!k)return;
  if(ctx.panel){
   if(ctx.panel==='map'&&k==='/'){e.preventDefault();document.querySelector('#city-search')?.focus();return;}
   if(ctx.panel==='casting'&&/^[1-6]$/.test(k)){e.preventDefault();if(!e.repeat){this.navigation=true;document.querySelector(`[data-chef="${Number(k)-1}"]`)?.click();document.querySelector(`[data-chef="${Number(k)-1}"]`)?.focus();}return;}
   if(ctx.panel==='stations'&&/^[5-9]$/.test(k)){e.preventDefault();if(!e.repeat)this.run('food'+(Number(k)-5));return;}
   if(['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();this.navigation=true;this.focusNext(e);}return;
  }
  if(ctx.inGame&&e.shiftKey&&/^Arrow/.test(e.key)){e.preventDefault();this.clear();this.run('pan',e.key);return;}
  if(ctx.inGame&&['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){e.preventDefault();this.hold(k);return;}
  if(ctx.inGame&&(!e.shiftKey||k==='+'||k==='_')&&this.run('camera',e))return;
  if(ctx.service&&/^shift\+[1-9]$/.test(k)){e.preventDefault();if(!e.repeat)this.run('ticket',Number(k.at(-1))-1);return;}
  if(k==='enter'&&!target.closest?.(interactive)){e.preventDefault();if(!e.repeat)this.run('primary');return;}
  const binding=SHORTCUTS.find(b=>b.key===k);
  if(binding){
   if(k===' '&&(this.navigation&&target.closest?.(interactive)||!target.closest?.('#kitchen')&&target!==this.canvas&&target!==document.body))return;
   if(k==='enter'&&target.closest?.(interactive))return;
   if(!ctx.inGame&&!['settings','help','mute','account','friends'].includes(binding.id))return;
   e.preventDefault();if(!e.repeat){this.navigation=false;document.body.classList.add('keyboard-mode');this.run(binding.id);}return;
  }
 }
}
