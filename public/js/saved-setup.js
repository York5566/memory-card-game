import {T,el,button} from './tool-ui.js';
// Only announce an existing saved configuration; never replace current work automatically.
export function savedSetupNotice(root,{read,load,mini=false}) {
 const box=el('aside','saved-setup'),copy=el('div'),actions=el('div','tool-row');
 box.hidden=true;
 copy.append(el('strong','',T('uxSavedAvailable')),el('p','',T(mini?'uxSavedMiniHint':root.dataset.suite==='image'?'imgBackup':'uxSavedHint')));
 let dismissed=false,pending=false;
 const dismiss=()=>{dismissed=true;box.hidden=true;};
 function focusEditor(){
  const controls=root.querySelectorAll('.mini-entry button, .editor-navigation [aria-selected=true], .focus-settings-wrap summary, #suite-fields :is(input,select,textarea,button), #suite-actions button');
  const next=[...controls].find(n=>!n.matches(':disabled')&&n.getClientRects().length&&!n.closest('[inert]'));
  next?.focus({preventScroll:true});
 }
 const use=button(T('uxLoadSaved'),async()=>{
  if(pending)return;pending=true;use.disabled=true;
  try{if(await load()){dismiss();if(!mini)focusEditor();}}finally{pending=false;use.disabled=false;}
 },'button small primary');
 actions.append(use,button(T('uxSavedLater'),()=>{
  dismiss();
  focusEditor();
 }));
 box.append(copy,actions);root.querySelector('.tool-heading').after(box);
 Promise.resolve().then(read).then(value=>{if(value&&!dismissed)box.hidden=false;}).catch(()=>{});
 return {dismiss};
}
