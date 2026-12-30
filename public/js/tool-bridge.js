import { listEvents, readEvent, newEvent, createEventWithSlot, saveSlot, validateEvent, validateProgress, presentationDefaults } from './event-core.js';
import { ToolError } from './tools-core.js';
import { activityURL } from './activity-handoff.js';
import { T, el, button, input, label, download } from './tool-ui.js';
export function toolBridge(host,adapter){
 const bar=el('details','event-bridge tool-details'),summary=el('summary','',T('uxSavedTools')),body=el('div'),notice=el('p','tool-feedback');notice.setAttribute('role','status');
 const selection=el('select'),row=el('div','tool-row'),saves=el('div','tool-row bridge-actions'),stateNote=el('p','bridge-save-state'),advanced=el('details','bridge-advanced'),other=el('div','tool-row');stateNote.setAttribute('role','status');
 let id='',revision=0,room=crypto.randomUUID(),channel=null,saved='',loaded=false,prefs=presentationDefaults(),lastView='',closed=false;
 const announce=(message,error=false)=>{notice.textContent=message;notice.classList.toggle('is-error',error);if(error)bar.open=true;};
 const fail=e=>announce(T(e instanceof ToolError?e.code:'storageError'),true);
 const fingerprint=()=>JSON.stringify({config:adapter.config(),progress:validateProgress(adapter.config(),adapter.progress())});
 function refresh(){const value=selection.value;selection.replaceChildren();const empty=el('option','',T('eventNone'));empty.value='';selection.append(empty);for(const event of listEvents(localStorage)){const option=el('option','',event.title);option.value=event.id;selection.append(option);}selection.value=id||value;updateActions();}
 function publish(force=false){if(!channel||closed)return;try{const view=adapter.view(),json=JSON.stringify(view);if(!id){const next={...presentationDefaults(),background:view.background,accent:view.accent,scale:view.scale};if(JSON.stringify(next)!==JSON.stringify(prefs)){prefs=next;channel.postMessage({type:'preferences',value:prefs});}}if(force||json!==lastView){channel.postMessage({type:'view',kind:adapter.kind,view,at:Date.now()});lastView=json;}else channel.postMessage({type:'heartbeat',kind:adapter.kind});}catch{/* Host remains usable without presentation. */}}
 function connect(){channel?.close();channel=null;try{channel=new BroadcastChannel('activity-display-v1:'+room);channel.onmessage=e=>{if(e.data?.type==='hello'){publish(true);channel.postMessage({type:'preferences',value:prefs});}};publish();}catch{announce(T('displayUnavailable'),true);}}
 function updateActions(){
  let slot=null;
  try{if(id)slot=readEvent(localStorage,id).slots[adapter.kind];}catch{}
  const suggested=slot&&!loaded?(slot.progress?resumeButton:loadButton):null;
  for(const action of [loadButton,resumeButton]){
   if(action===suggested){if(saves.firstElementChild!==action)saves.prepend(action);action.classList.remove('small');action.classList.add('primary');}
   else if(action.parentElement===saves){other.append(action);action.classList.add('small');action.classList.remove('primary');}
  }
  primary.classList.toggle('primary',!suggested);
  for(const b of bar.querySelectorAll('[data-needs-event]'))b.disabled=!id||(b.dataset.needsEvent==='restore'&&!slot)||(b.dataset.needsEvent==='resume'&&!slot?.progress);
  primary.textContent=T(id?'eventSaveProgress':'uxActivityFirstSave');
  link.href=activityURL('workspace',document.body.dataset.base,document.documentElement.lang)+(id?'?event='+encodeURIComponent(id):'');
  updateState();
 }
 function updateState(){let key='uxActivityNotSaved';if(id){try{const slot=readEvent(localStorage,id).slots[adapter.kind];key=slot&&slot.revision!==revision?'eventConflict':!loaded&&slot?'uxActivityNotLoaded':saved&&saved===fingerprint()?'uxActivitySaved':'uxActivityChanged';}catch{key='eventMissing';}}const text=T(key);if(stateNote.textContent!==text)stateNote.textContent=text;stateNote.dataset.saved=String(key==='uxActivitySaved');}
 function bind(next){id=next;selection.value=id;revision=id?(readEvent(localStorage,id).slots[adapter.kind]?.revision||0):0;loaded=false;saved='';room=id||crypto.randomUUID();lastView='';prefs=id?readEvent(localStorage,id).presentation:presentationDefaults();connect();updateActions();}
 function restore(resume,initial=false){if(adapter.busy?.()){announce(T('pickerDrawing'));return;}if(!id)throw new ToolError('eventMissing');const event=readEvent(localStorage,id),slot=event.slots[adapter.kind];if(!slot)throw new ToolError('eventMissing');if(!initial&&!confirm(T('eventReplace')))return;adapter.load(slot.config,resume?slot.progress:null);revision=slot.revision;loaded=true;saved=resume?fingerprint():'';announce(T('loaded'));updateActions();if(!initial)primary.focus({preventScroll:true});}
 function save(progress){if(!id){create();return;}if(adapter.prepare&&!adapter.prepare())return;try{const event=readEvent(localStorage,id),slot=event.slots[adapter.kind];if(!loaded&&slot&&!confirm(T('uxActivityReplaceSaved')))return;if(!progress&&slot?.progress&&!confirm(T('eventEraseProgress')))return;const updated=saveSlot(localStorage,id,adapter.kind,adapter.config(),progress?adapter.progress():null,revision);revision=updated.slots[adapter.kind].revision;loaded=true;saved=progress?fingerprint():'';announce(T('eventSaved'));refresh();}catch(e){fail(e);}}
 const create=()=>{
  if(adapter.prepare&&!adapter.prepare())return;
  const dialog=el('dialog','tool-move-dialog event-editor'),heading=el('h2','',T('uxActivityFirstSave')),form=el('form'),name=input('text',adapter.config().title||T(adapter.kind),{maxlength:80,required:''}),error=el('p','tool-feedback'),actions=el('div','dialog-actions');heading.id='bridge-create-title';dialog.setAttribute('aria-labelledby',heading.id);error.setAttribute('role','alert');const submit=el('button','button primary',T('uxActivityCreateSave'));submit.type='submit';actions.append(button(T('cancel'),()=>dialog.close()),submit);form.append(label(T('eventName'),name),el('p','tool-note',T('uxActivityFirstHint')),error,actions);dialog.append(heading,form);document.body.append(dialog);
  form.onsubmit=e=>{e.preventDefault();try{if(adapter.prepare&&!adapter.prepare()){dialog.close();return;}const event=createEventWithSlot(localStorage,name.value,adapter.kind,adapter.config(),adapter.progress());bind(event.id);loaded=true;saved=fingerprint();refresh();announce(T('eventSaved'));dialog.close();}catch(e){error.textContent=T(e instanceof ToolError?e.code:'storageError');error.classList.add('is-error');}};
  dialog.addEventListener('close',()=>{dialog.remove();primary.focus();},{once:true});dialog.showModal();name.select();
 };
 const display=button(T('openDisplay'),()=>{if(!channel){announce(T('displayUnavailable'),true);return;}const base=document.body.dataset.base,lang=document.documentElement.lang,url=base+(lang==='zh-Hant'?'':lang+'/')+'display/#'+room;const win=window.open(url,'activity-display-'+room,'popup,width=1200,height=800');if(!win)announce(T('popupBlocked'),true);else{publish();announce(T('displayHint'));}},'button');
 const link=el('a','button small',T('workspace')+' ↗');link.href=activityURL('workspace',document.body.dataset.base,document.documentElement.lang);link.target='_blank';link.rel='noopener';
 const primary=button(T('uxActivityFirstSave'),()=>save(true),'button primary');primary.dataset.eventSave='';row.append(label(T('eventChoose'),selection),link);other.append(button(T('toolBackup'),()=>{if(adapter.prepare&&!adapter.prepare())return;try{let backup;try{backup=id?readEvent(localStorage,id):null;}catch{}backup||=newEvent(adapter.config().title||T(adapter.kind));backup.slots[adapter.kind]={config:adapter.config(),progress:validateProgress(adapter.config(),adapter.progress()),revision:0};download(JSON.stringify(validateEvent(backup)),'activity-backup.json');announce(T('saved'));}catch(e){fail(e);}}),button(T('eventSave'),()=>save(false)),button(T('eventLoad'),()=>{try{restore(false);}catch(e){fail(e);}}),button(T('eventResume'),()=>{try{restore(true);}catch(e){fail(e);}}));
 for(const [i,b]of [...other.children].entries())if(i>=1&&i<=3)b.dataset.needsEvent=i===1?'save':i===2?'restore':'resume';other.children[1].textContent=T('uxActivitySettingsOnly');saves.append(primary,display,other.firstElementChild);
 const loadButton=other.querySelector('[data-needs-event=restore]'),resumeButton=other.querySelector('[data-needs-event=resume]');
 advanced.append(el('summary','',T('uxActivitySaveOptions')),other,button(T('uxActivitySaveCopy'),create),el('p','tool-note',T('uxActivityOverwriteHint')));body.append(row,stateNote,saves,advanced,el('p','tool-note',T('uxActivityReturnSave')),notice);bar.append(summary,body);const workspace=host.querySelector('.tool-workspace,.play-workspace');if(workspace)workspace.after(bar);else host.querySelector('.tool-heading')?.after(bar);
 selection.onchange=()=>{try{bind(selection.value);}catch(e){fail(e);}};
 connect();
 try{refresh();const requested=new URL(location.href).searchParams.get('event');if(requested){bind(requested);bar.open=true;if(new URL(location.href).searchParams.get('handoff')!=='1')restore(new URL(location.href).searchParams.get('resume')==='1',true);} }catch(e){fail(e);}
 const tick=()=>{publish();if(bar.open)updateState();};
 let interval=setInterval(tick,700);
 window.addEventListener('pageshow',event=>{
  if(!event.persisted||!closed)return;
  closed=false;
  try{refresh();if(id)prefs=readEvent(localStorage,id).presentation;}catch(e){fail(e);}
  lastView='';connect();interval=setInterval(tick,700);
 });
 window.addEventListener('pagehide',()=>{closed=true;clearInterval(interval);channel?.close();});
 window.addEventListener('storage',e=>{if(e.key?.startsWith('activity-workspace-v1:'))try{refresh();if(id){prefs=readEvent(localStorage,id).presentation;channel?.postMessage({type:'preferences',value:prefs});}}catch{}});
 return {get eventID(){return id;},isSaved(){try{return saved!==''&&saved===fingerprint();}catch{return false;}},publish};
}
