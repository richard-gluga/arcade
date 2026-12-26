// Model text is always assigned through textContent. Only opaque choice IDs leave this UI.
const node=(tag,text,cls)=>{const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el;};
function voiceControls(root,voice,onReplay,onStop){
  const box=root.querySelector('.ai-voice-controls'),key=JSON.stringify(voice);if(box.dataset.key===key)return;
  const focused=box.contains(document.activeElement)?document.activeElement.textContent:null;box.dataset.key=key;box.replaceChildren();
  if(voice.blocking||voice.active){const skip=node('button','Skip voice','secondary');skip.type='button';skip.onclick=onStop;box.append(skip);}
  if(voice.replay){const replay=node('button','Replay reply','secondary');replay.type='button';replay.disabled=!voice.enabled;replay.onclick=onReplay;box.append(replay);}
  if(['limit','unavailable'].includes(voice.state))box.append(node('small',voice.state==='limit'?'Voices are resting for today. You can keep playing.':'Voice unavailable. You can keep playing.'));
  if(focused&&true)([...box.querySelectorAll('button')].find(button=>button.textContent===focused)||root.querySelector('[data-ai-choice]'))?.focus({preventScroll:true});
}
export function renderAiDialogue(root,result,{busy=false,beat=null,reduced=false,onChoice=()=>{},onDone=()=>{},onRecover=()=>{},doneLabel='Back to the lot',practice=false,quota=null,voice={},onReplay=()=>{},onStop=()=>{},messages=[],conversationId=null,historyState='',onHistoryRetry=()=>{}}={}){
  const remaining=quota?.personalRemaining,slow=busy&&beat&&performance.now()-beat.startedAt>=8000;
  const key=JSON.stringify([result?.operationId,busy,beat?.id,beat?.recovering,slow,practice,remaining,reduced,voice.blocking,messages.map(m=>[m.id,m.text]),historyState,conversationId]);
  if(root.dataset.aiKey===key){voiceControls(root,voice,onReplay,onStop);return;}
  const focus=document.activeElement,canFocus=root.contains(focus)||focus===document.body,focusedChoice=focus?.dataset?.aiChoice;
  root.dataset.aiKey=key;root.classList.toggle('ai-awaiting',busy);root.classList.toggle('ai-reduced',reduced);
  let body=root.querySelector('.ai-conversation-body');
  if(!body){
    body=node('div',undefined,'ai-conversation-body');
    const log=node('div',undefined,'ai-chat-log');log.setAttribute('role','log');log.setAttribute('aria-label','Conversation history');log.setAttribute('aria-live','polite');log.setAttribute('aria-relevant','additions');log.tabIndex=0;
    const latest=node('button','Latest messages ↓','secondary ai-latest');latest.type='button';latest.hidden=true;latest.onclick=()=>{log.scrollTop=log.scrollHeight;latest.hidden=true;};
    log.addEventListener('scroll',()=>{latest.hidden=log.scrollHeight-log.clientHeight-log.scrollTop<40;});
    body.append(node('span',undefined,'eyebrow'),log,latest,node('div',undefined,'ai-voice-controls'),node('div',undefined,'ai-composer'));root.replaceChildren(body);
  }
  body.querySelector('.eyebrow').textContent=practice?'DEB’S PRACTICE DEAL · NO CAREER REWARDS':'SUNSET MOTORS · CONVERSATION';
  const log=body.querySelector('.ai-chat-log'),latest=body.querySelector('.ai-latest'),composer=body.querySelector('.ai-composer');
  const changedConversation=root.dataset.chatId!==(conversationId||''),atBottom=changedConversation||log.scrollHeight-log.clientHeight-log.scrollTop<40,scrollTop=log.scrollTop;
  root.dataset.chatId=conversationId||'';
  const desired=new Set(messages.map(m=>m.id));for(const el of [...log.querySelectorAll('[data-message]')])if(!desired.has(el.dataset.message))el.remove();
  let anchor=log.firstElementChild;
  for(const message of messages){
    let bubble=[...log.children].find(el=>el.dataset.message===message.id);
    if(!bubble){bubble=node('article',undefined,message.player?'ai-you ai-message':'ai-npc ai-message');bubble.dataset.message=message.id;bubble.append(node('span',message.speaker,'ai-speaker-label'),node('p',message.text,'ai-line'));}
    if(bubble!==anchor)log.insertBefore(bubble,anchor);anchor=bubble.nextElementSibling;
  }
  log.querySelector('.ai-considering')?.remove();
  if(busy){
    const reply=node('div',undefined,'ai-considering'),portrait=node('div',undefined,'ai-speaker-portrait');portrait.setAttribute('aria-hidden','true');
    if(beat?.portrait){const img=node('img');img.src=beat.portrait;img.alt='';portrait.append(img);}else portrait.textContent=(beat?.speaker||'…').slice(0,1);
    const words=node('div');words.append(node('h3',beat?.speaker||'At the dealership'));
    words.append(node('p',beat?.recovering?'Picking up the conversation…':`${beat?.speaker||'Your customer'} considers your reply.`,'ai-stage-direction'));
    const dots=node('span',undefined,'ai-thought-dots');dots.setAttribute('aria-hidden','true');for(let i=0;i<3;i++)dots.append(node('i'));words.append(dots);reply.append(portrait,words);log.append(reply);
  }
  composer.replaceChildren();
  if(historyState){const history=node('p',historyState==='loading'?'Loading earlier messages…':'Earlier messages could not be loaded.','ai-history-note');if(historyState==='error'){const retry=node('button','Retry history','secondary');retry.onclick=onHistoryRetry;history.append(retry);}composer.append(history);}
  const locked=busy||voice.blocking;
  if(result?.mechanics&&!locked){const m=result.mechanics,parts=[];if(m.car)parts.push(m.car);if(Number.isFinite(m.quote))parts.push('$'+m.quote.toLocaleString()+' quote');if(Number.isFinite(m.commitment)&&!result.terminal)parts.push(Math.round(m.commitment)+'% commitment');if(m.result)parts.push(m.result.replaceAll('_',' '));if(parts.length)composer.append(node('p',parts.join(' · '),'ai-mechanics'));}
  const choices=node('div',undefined,'ai-choices');
  if(!locked)for(const [i,choice]of(result?.choices||[]).entries()){
    const button=node('button',undefined,'choice ai-choice');button.type='button';button.dataset.aiChoice=choice.choiceId;button.append(node('span',String(i+1),'choice-num'),node('strong',choice.text));if(choice.hint)button.append(node('small',choice.hint));button.onclick=()=>onChoice(choice.choiceId);choices.append(button);
  }
  if(!locked&&(result?.terminal||result?.scene.kind==='staff'||practice&&result)){const done=node('button',doneLabel,'secondary');done.type='button';done.onclick=onDone;choices.append(done);}
  composer.append(choices);
  if(!locked&&!result){const resume=node('button','Continue conversation','primary');resume.onclick=onDone;composer.append(resume);}
  if(busy&&beat?.recovering){const recover=node('button','Check for reply','secondary');recover.onclick=onRecover;composer.append(recover);}
  const status=node('p',busy?(slow||beat?.recovering?'The reply is taking a little longer. Your choice is kept; no extra shift time will pass.':''):voice.blocking?'Listening… Skip voice to continue sooner.':'Choose a reply. Each new response uses one AI turn.','ai-dialogue-note');status.setAttribute('role','status');composer.append(status);
  if(Number.isInteger(remaining)){const allowance=node('p',`${remaining.toLocaleString()} AI turns left today${remaining<=20?' · Almost time for a break.':remaining<=100?' · Your daily allowance is running low.':'.'} Shared daily availability also applies.`,'ai-allowance');if(remaining<=100)allowance.classList.add('low');composer.append(allowance);}
  voiceControls(root,voice,onReplay,onStop);
  if(atBottom){log.scrollTop=log.scrollHeight;latest.hidden=true;}else{log.scrollTop=scrollTop;latest.hidden=false;}
  // Reading older messages must not be interrupted by automatic focus/scroll.
  if(!locked&&canFocus&&atBottom&&true)([...choices.querySelectorAll('button')].find(b=>b.dataset.aiChoice===focusedChoice)||choices.querySelector('button'))?.focus({preventScroll:true});
}
export function createDialogueGate({onRetry=()=>{},onAccount=()=>{},onPrivacy=()=>{}}={}){
  const dialog=node('dialog',undefined,'ai-gate');dialog.setAttribute('aria-labelledby','ai-gate-title');dialog.addEventListener('cancel',e=>e.preventDefault());document.body.append(dialog);
  let key='';
  return {show(state,{inline=false}={}){
    if(state.kind==='ready'||inline&&['thinking','pending'].includes(state.kind)){if(dialog.open)dialog.close();key='';return;}
    const next=JSON.stringify([state.kind,state.reason,state.quota?.reason,state.quota?.resetAt,state.resetAt]);if(key===next)return;key=next;
    const reason=state.quota?.reason||state.reason,limit=state.kind==='limit',signin=['signin','account'].includes(state.kind),verify=state.kind==='verify',thinking=state.kind==='thinking',pending=state.kind==='pending';
    const heading=node('h2',limit?'Time for a break.':signin?'Your career starts with an account.':verify?'Verify your email to play.':thinking?'One moment at the dealership…':pending?'Recovering your last reply…':'The lot is paused.');heading.id='ai-gate-title';
    const explanations={AI_OUTAGE:'The conversation service is having trouble. Your career is safe. Reconnect in a couple of minutes.',MEMORY_CLEARING:'Your private conversation memory is being cleared. Reconnect shortly.',AI_ROLLOUT:'Lot Legend II is opening gradually. This account does not have access yet.',PROFILE_REQUIRED:'Open Account and choose your display name before starting.',RATE_LIMIT:'Give the dealership a moment, then reconnect.',SESSION_AUTH_REQUIRED:'Your sign-in has expired. Open Account to sign in again.',APP_VERIFICATION:'Account or app verification failed. Open Account, or reload the official game page.'};
    const message=limit?(reason==='GLOBAL_DAILY_LIMIT'?'Players have used today’s shared allowance of 10,000 AI turns. Come back tomorrow.':reason==='PERSONAL_DAILY_LIMIT'?'You’ve used your 1,000 AI turns for today. Take a break and come back tomorrow.':'Today’s conversation budget is used up. Come back tomorrow.'):signin?'Sign in to play Lot Legend II. Your career and returning customers stay with your account.':verify?'Open Account to verify your email, then reconnect.':thinking?'Your shift is paused while the next response is written.':pending?'Your accepted choice is safe. Reconnecting retrieves the same response.':state.kind==='reload'?'This career or its choices changed in another tab or session. Reload to continue from the saved state.':explanations[reason]||'Your career is safe. Reconnect when the service is available.';
    dialog.replaceChildren(node('span','LOT LEGEND II','eyebrow'),heading,node('p',message));
    const resetAt=state.quota?.resetAt||state.resetAt;if(limit&&resetAt)dialog.append(node('p','The allowance resets '+new Date(resetAt).toLocaleString()+'.','ai-reset'));
    if(!thinking){const retry=node('button',state.kind==='reload'?'Reload career':signin||verify?'Check account & reconnect':'Reconnect','primary');retry.onclick=onRetry;dialog.append(retry);}
    if(!thinking){const privacy=node('button','Conversation privacy','secondary');privacy.onclick=()=>{dialog.close();key='';onPrivacy();};dialog.append(privacy);}
    const account=node('button','Account','secondary');account.onclick=()=>{dialog.close();onAccount();};dialog.append(account);
    const home=node('a','Back to the arcade');home.href='/';dialog.append(home);
    if(!dialog.open)dialog.showModal();
  },close(){dialog.close();key='';},dispose(){dialog.remove();}};
}
