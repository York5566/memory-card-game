import {T,el,button,input,label,select,imagePicker,download} from './tool-ui.js';
import {savedSetupNotice} from './saved-setup.js';
import {containDialogFocus} from './site-dialog.js';
import {draftControls} from './settings-draft.js';
import {MiniError,MINI_LIMIT,validateItems,validatePack,validateMini,defaultsMini} from './mini-core.js';
import {listMaterials,saveMaterials,deleteMaterials,saveMini,hasMini,loadMini,deleteMini} from './mini-store.js';
export {T,el,button,input,label,select,download,MiniError};
export const pictureURL=value=>value?.startsWith('data:')?value:(document.body.dataset.base||'/')+'assets/games/'+(value||'scene')+'.svg';
export function starterItems(kind){
 const i=['zh-Hant','en','ja','ko'].indexOf(document.documentElement.lang),n=Math.max(0,i);
 const words=[['貓','Cat','猫','고양이'],['狗','Dog','犬','강아지'],['太陽','Sun','太陽','태양'],['花','Flower','花','꽃'],['蘋果','Apple','りんご','사과'],['火箭','Rocket','ロケット','로켓'],['雨傘','Umbrella','傘','우산'],['星星','Star','星','별']];
 if(['puzzle','reveal','differences'].includes(kind))return [{label:['遊樂場','Playground','遊び場','놀이터'][n],answer:['遊樂場|公園','playground|park','遊び場|公園','놀이터|공원'][n],hint:['戶外玩的地方','A place to play outside','外で遊ぶ場所','밖에서 노는 곳'][n],taboo:'',image:'scene',image2:'scene-different',spots:[{x:17.9167,y:61.1111,r:7.5},{x:50.8333,y:26.1111,r:6.8},{x:82.75,y:38.6667,r:3.7},{x:49.9583,y:73.3889,r:3.4},{x:25,y:83.8889,r:6}]}];
 return words.map((s,j)=>({label:['🐱','🐶','☀️','🌸','🍎','🚀','☂️','⭐'][j]+' '+s[n],answer:s[n],hint:'',taboo:'',image:'',image2:'',spots:[]}));
}
export async function checkImages(value){const images=new Set();function walk(v){if(!v||typeof v!=='object')return;for(const[k,x]of Object.entries(v)){if(['image','image2'].includes(k)&&typeof x==='string'&&x.startsWith('data:'))images.add(x);else if(x&&typeof x==='object')walk(x);}}walk(value);for(const src of images){const img=new Image();img.src=src;try{await img.decode();if(!img.naturalWidth||Math.max(img.naturalWidth,img.naturalHeight)>640)throw Error();}catch{throw new MiniError();}}}
export async function readMiniFile(file,kind){if(!file||file.size>MINI_LIMIT)throw new MiniError('miniTooLarge');let value;try{value=JSON.parse(await file.text());value=kind?validateMini(value,kind):validatePack(value);await checkImages(value);}catch(e){throw e instanceof MiniError?e:new MiniError();}return value;}
export function editorItems(host,items,onChange,onError,initial=0,kind='materials'){
 let index=Math.max(0,Math.min(initial,items.length-1)),removed=[];
 host.replaceChildren();const top=el('div','mini-item-navigation'),operations=el('details','tool-details mini-item-operations'),commands=el('div','tool-row'),status=el('p','tool-note mini-item-status'),content=el('div','mini-item-editor');
 operations.append(el('summary','',T('uxItemOptions')),commands);status.setAttribute('role','status');status.hidden=true;host.append(top,operations,status,content);
 const name=item=>item.label||item.answer||T('uxItemBlank');
 const blank=()=>({label:'',answer:'',hint:'',taboo:'',image:'',image2:'',spots:[]});
 const tell=text=>{status.textContent=text;status.hidden=!text;};
 const act=(key,fn,disabled=false)=>{const b=button(T(key),fn);b.dataset.itemAction=key;b.disabled=disabled;return b;};
 function render(focusField=false){
  top.replaceChildren();commands.replaceChildren();content.replaceChildren();const item=items[index];
  const chooser=select(items.map((v,i)=>[String(i),(i+1)+'. '+name(v).slice(0,48)]),String(index));chooser.ariaLabel=T('uxItemChoose');chooser.onchange=()=>{index=Number(chooser.value);render();host.querySelector('select').focus({preventScroll:true});};
  const prev=button('←',()=>{index--;render();host.querySelector('select').focus({preventScroll:true});}),next=button('→',()=>{index++;render();host.querySelector('select').focus({preventScroll:true});});
  prev.ariaLabel=T('matPrevious');next.ariaLabel=T('matNext');prev.disabled=index===0;next.disabled=index===items.length-1;
  const add=act('matAdd',()=>{items.push(blank());index=items.length-1;onChange();render(true);},items.length>=80);
  top.append(prev,chooser,next,add);
  commands.append(
   act('uxItemDuplicate',()=>{items.splice(index+1,0,structuredClone(item));index++;onChange();render(true);},items.length>=80),
   act('uxItemEarlier',()=>{[items[index-1],items[index]]=[items[index],items[index-1]];index--;onChange();render();},index===0),
   act('uxItemLater',()=>{[items[index+1],items[index]]=[items[index],items[index+1]];index++;onChange();render();},index===items.length-1),
   act('matRemove',()=>{removed.push({index,item:structuredClone(item)});while(removed.length>5)removed.shift();items.splice(index,1);index=Math.min(index,items.length-1);onChange();tell(T('uxItemRemoved',name(item)));render();},items.length===1),
   act('uxItemUndo',()=>{const last=removed.pop();index=Math.min(last.index,items.length);items.splice(index,0,last.item);onChange();tell(T('uxItemRestored'));render(true);},!removed.length||items.length>=80)
  );
  for(const[key,msg,max]of [['label','matName',120],['answer','matAnswer',300],['hint','matHint',300],['taboo','matTaboo',300]]){
   if(!({puzzle:['label'],reveal:['label','answer','hint'],sequence:['label'],reaction:['label'],differences:['label'],charades:['label','answer','taboo'],drawing:['label','answer']}[kind]||['label','answer','hint','taboo']).includes(key))continue;
   const f=input('text',item[key]||'',{maxlength:max});f.dataset.materialField=key;f.oninput=()=>{item[key]=f.value;chooser.options[index].textContent=(index+1)+'. '+name(item).slice(0,48);onChange();};content.append(label(T(msg),f));
  }
  for(const[key,msg]of [['image','matImage'],['image2','matImage2']]){
   if(kind==='drawing'||key==='image2'&&!['materials','differences'].includes(kind))continue;
   const section=el('details','tool-details');section.open=key==='image';section.append(el('summary','',T(msg)));const box=el('div');section.append(box);
   const draw=()=>{box.replaceChildren(imagePicker(item[key]?.startsWith('data:')?item[key]:'',v=>{item[key]=v;if(key==='image2')item.spots=[];onChange();if(items[index]===item&&box.isConnected){draw();spots();}},onError));if(item[key]&&!item[key].startsWith('data:')){const img=el('img','mini-source-thumb');img.src=pictureURL(item[key]);img.alt=item.label;box.prepend(img);}};
   draw();content.append(section);
  }
  const spotBox=el('details','tool-details'),area=el('div','mini-spot-editor'),radius=input('number',6,{min:1,max:20,step:1});spotBox.append(el('summary','',T('miniSpotEdit')),label(T('miniSpotRadius'),radius),area);if(['materials','differences'].includes(kind))content.append(spotBox);
  function spots(){area.replaceChildren();if(!item.image2)return;const img=el('img');img.src=pictureURL(item.image2);img.alt=T('matImage2');area.append(img);img.onclick=e=>{if(item.spots.length>=20||!radius.checkValidity())return;const r=img.getBoundingClientRect();item.spots.push({x:100*(e.clientX-r.left)/r.width,y:100*(e.clientY-r.top)/r.height,r:Number(radius.value)});onChange();spots();};item.spots.forEach((p,j)=>{const b=button(String(j+1),()=>{item.spots.splice(j,1);onChange();spots();},'mini-spot');b.style.left=p.x+'%';b.style.top=p.y+'%';b.style.width=(2*p.r)+'%';b.style.height=(2*p.r)+'%';b.ariaLabel=T('matRemove')+' '+(j+1);area.append(b);});}spots();
  if(focusField)content.querySelector('input')?.focus({preventScroll:true});
 }render();
}
export async function chooseMaterials(){
 const prior=document.activeElement;
 const packs=(await listMaterials()).sort((a,b)=>b.updated-a.updated);
 return new Promise(resolve=>{
  const d=el('dialog','site-dialog material-picker'),top=el('div','site-dialog-top'),body=el('div','site-dialog-body');
  const title=el('h2','',T('matUse')),close=button('×',()=>d.close());
  title.id='material-picker-title';d.setAttribute('aria-labelledby',title.id);close.ariaLabel=T('close');top.append(title,close);
  const box=el('div','material-choices'),empty=el('p','tool-note',T('matBlank')),search=input('search','',{maxlength:100,autocomplete:'off'});
  empty.setAttribute('role','status');let result=null;
  if(packs.length>1)body.append(label(T('uxMaterialSearch'),search));
  for(const pack of packs){
   const choice=button('',()=>{result=pack.data;d.close();},'material-choice');
   choice.append(el('strong','',pack.data.title||T('materials')),el('span','',T('uxMaterialCount',pack.data.items.length)));
   box.append(choice);
  }
  function filter(){
   const q=search.value.trim().normalize('NFKC').toLowerCase();
   for(const b of box.children)b.hidden=!b.firstChild.textContent.normalize('NFKC').toLowerCase().includes(q);
   empty.textContent=T(packs.length?'uxMaterialNone':'matBlank');empty.hidden=Boolean(box.querySelector('button:not([hidden])'));
  }
  search.oninput=filter;
  search.onkeydown=e=>{
   if(e.isComposing||!['Enter','ArrowDown'].includes(e.key))return;
   const choices=box.querySelectorAll('button:not([hidden])');e.preventDefault();
   if(e.key==='Enter'&&choices.length===1)choices[0].click();else choices[0]?.focus();
  };
  filter();body.append(box,empty);d.append(top,body);containDialogFocus(d);
  d.addEventListener('close',()=>{d.remove();if(prior?.isConnected)prior.focus({preventScroll:true});resolve(result);},{once:true});
  (document.fullscreenElement||document.querySelector('.focus-expanded')||document.body).append(d);
  d.showModal();(search.isConnected?search:box.firstElementChild||close).focus();
 });
}
export function miniShell(kind){
 const root=document.querySelector('[data-mini]'),form=root.querySelector('#mini-fields'),stage=root.querySelector('#mini-content'),status=root.querySelector('#mini-status');let draft=defaultsMini(kind,starterItems(kind)),baseline=JSON.stringify(draft),onStart=()=>{},cleanup=()=>{},busy=false;
 let applied=structuredClone(draft),draftUI=null;
 const note=(s,error=false)=>{status.textContent=s;status.classList.toggle('is-error',error);};
 const fail=e=>{const text=T(e instanceof MiniError?e.code:'miniInvalid');note(text,true);form.querySelector('.mini-settings-feedback')?.remove();const n=el('p','tool-feedback is-error mini-settings-feedback',text);n.setAttribute('role','alert');form.prepend(n);root.querySelector('#mini-settings').open=true;form.querySelector('[data-mini-materials]').open=true;n.scrollIntoView({block:'nearest'});};
 const run=async fn=>{if(busy)return;busy=true;try{return await fn();}catch(e){fail(e);}finally{busy=false;}};
 const field=(key,msg,type='number',attrs={},parent=form)=>{const f=Array.isArray(type)?select(type,draft[key]):input(type,draft[key],attrs);if(type==='checkbox')f.checked=draft[key];f.dataset.miniField=key;f.oninput=()=>{draft[key]=f.type==='checkbox'?f.checked:['number','range'].includes(f.type)?Number(f.value):f.value;};parent.append(label(T(msg),f));return f;};
 async function restoreSaved(){
  const data=await loadMini(kind);
  if(!data){savedNotice.dismiss();note(T('suiteMissing'));return false;}
  await checkImages(data);
  if(unsaved()&&!confirm(T('miniReplace')))return false;
  draft=data;baseline=JSON.stringify(data);build();savedNotice.dismiss();note(T('loaded'));
  const panel=root.querySelector('#mini-settings');
  if(!panel.closest('dialog[open]'))root.querySelector('#mini-stage').dispatchEvent(new Event('focus-request-settings'));
  panel.open=true;
  const first=form.querySelector('input,select,textarea');
  first?.focus({preventScroll:true});first?.scrollIntoView({block:'nearest'});
  return true;
 }
 function build(){form.replaceChildren();const rules=el('div','mini-rule-grid');form.append(rules);const pairs=kind==='puzzle'?[['rows','miniRows',2,8],['cols','miniCols',2,8]]:kind==='sequence'?[['startLength','miniStartLength',1,12],['lives','miniLifeSetting',1,10],['speed','uxSequenceInterval',1,30]]:kind==='reaction'?[['grid','miniGrid',2,8],['penalty','miniPenalty',0,30]]:kind==='reveal'?[['speed','miniSpeed',1,30]]:kind==='differences'?[['penalty','miniPenalty',0,30]]:kind==='charades'?[['skips','miniSkips',0,30],['points','miniPoints',1,100]]:kind==='drawing'?[['points','miniPoints',1,100]]:[];
  for(const[k,msg,min,max]of [...pairs,['seconds','miniSeconds',0,1800],['rounds','miniRounds',1,30],...(['puzzle','reveal','sequence','differences'].includes(kind)?[['hints','miniHints',0,20]]:[])])field(k,msg,'number',{min,max,step:1,required:''},rules);
  form.append(el('p','tool-note',T('uxMiniApplyHint')));if(kind==='sequence')form.append(el('p','tool-note',T('uxSequenceClockHint')));if(kind==='puzzle'){field('rotate','miniRotate','checkbox',{},rules);field('reference','miniReference','checkbox',{},rules);}
  if(kind==='reaction')field('reactionMode','miniReactionMode',[['numbers',T('miniNumbers')],['target',T('miniTarget')]],{},rules);
  if(kind==='reveal')field('revealStyle','miniRevealStyle',[['tiles',T('miniTiles')],['blur',T('miniBlur')]],{},rules);
  if(kind==='charades'){const f=el('textarea');f.rows=3;f.maxLength=1000;f.value=draft.teams;f.oninput=()=>draft.teams=f.value;rules.append(label(T('miniTeams'),f));}
  const style=el('details','tool-details');style.append(el('summary','',T('miniAppearance')));form.append(style);field('title','sTitle','text',{maxlength:120},style);field('accent','sColor','color',{},style);field('background','sBackground','color',{},style);field('sound','sound','checkbox',{},style);
  const materials=el('details','tool-details');materials.dataset.miniMaterials='';materials.append(el('summary','',T('miniContent')),el('p','tool-note',T('uxGameMaterialHint')));form.append(materials);const row=el('div','tool-row'),editor=el('div');materials.append(row,editor);row.append(button(T('matUse'),()=>run(async()=>{const pack=await chooseMaterials();if(pack&&confirm(T('miniReplace'))){draft.items=pack.items;build();note(T('matImported'));}})),button(T('matSave'),()=>run(async()=>{await saveMaterials({version:1,type:'game-materials',title:draft.title||T(kind),items:validateItems(draft.items)});note(T('matSaved'));})));editorItems(editor,draft.items,()=>draftUI?.sync(),fail,0,kind);
  const files=el('details','tool-details'),buttons=el('div','tool-row');files.append(el('summary','',T('miniFile')),buttons,el('p','tool-note',T('miniLocal')));form.append(files);const upload=input('file','',{accept:'.json,application/json'});upload.hidden=true;files.append(upload);upload.onchange=()=>run(async()=>{const f=upload.files[0];upload.value='';if(!f)return;const data=await readMiniFile(f,kind);if(confirm(T('miniReplace'))){draft=data;build();note(T('loaded'));}});
  const acts=[['miniSave',async()=>{await saveMini(validateMini(draft));baseline=JSON.stringify(draft);savedNotice.dismiss();note(T('suiteSaved'));}],['miniLoad',restoreSaved],['miniDelete',async()=>{if(confirm(T('miniReplace'))){await deleteMini(kind);savedNotice.dismiss();note(T('suiteDeleted'));}}],['exportConfig',()=>{download(JSON.stringify(validateMini(draft)),kind+'-game.json');baseline=JSON.stringify(draft);note(T('saved'));}],['importConfig',()=>upload.click()]];
  for(const[k,fn]of acts)buttons.append(button(T(k),()=>run(fn)));
  draftUI?.sync();
 }
 const start=({restart=false}={})=>run(async()=>{const invalid=[...form.querySelectorAll('input,textarea,select')].find(n=>!n.validity.valid);if(invalid){let d=invalid.closest('details');while(d){d.open=true;d=d.parentElement?.closest('details');}invalid.focus();invalid.reportValidity();return;}form.querySelector('.mini-settings-feedback')?.remove();const c=validateMini(draft);await checkImages(c);if(await onStart(c,{restart})===false)return;draft=structuredClone(c);applied=structuredClone(c);build();root.querySelector('#mini-settings').open=false;root.querySelector('#mini-stage').dispatchEvent(new Event('focus-settings-applied'));});root.querySelector('#mini-direct').onclick=()=>start({restart:true});root.querySelector('#mini-start').onclick=()=>start();root.querySelector('#mini-settings').addEventListener('toggle',()=>{if(root.querySelector('#mini-settings').open)root.querySelector('#mini-stage').dispatchEvent(new Event('focus-menu-opening'));});root.querySelector('#mini-customize').onclick=()=>{root.querySelector('#mini-stage').dispatchEvent(new Event('focus-menu-opening'));root.querySelector('#mini-settings').open=true;root.querySelector('#mini-settings').scrollIntoView({behavior:'smooth',block:'start'});};

 let leaving=false;const unsaved=()=>baseline!==JSON.stringify(draft);window.addEventListener('beforeunload',e=>{if(!leaving&&unsaved()){e.preventDefault();e.returnValue='';}});document.addEventListener('languagechange-request',e=>{if(unsaved()&&!confirm(T('miniUnsaved')))e.preventDefault();else leaving=true;});document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.hasAttribute('download')||a.target==='_blank'||a.hasAttribute('data-language-link'))return;const u=new URL(a.href,location.href);if(!/^https?:$/.test(u.protocol)||u.pathname===location.pathname&&u.search===location.search)return;if(unsaved()&&!confirm(T('miniUnsaved')))e.preventDefault();else leaving=true;});
 window.addEventListener('pagehide',()=>cleanup());
 build();
 draftUI=draftControls({form,stage:root.querySelector('#mini-stage'),apply:root.querySelector('#mini-start'),isDirty:()=>JSON.stringify(draft)!==JSON.stringify(applied),restore:()=>{
  draft=structuredClone(applied);build();note(T('uxDraftRestored'));
 }});
 const savedNotice=savedSetupNotice(root,{mini:true,read:()=>hasMini(kind),load:()=>run(restoreSaved)});
 const ready=button(T('miniDirect'),start,'button primary mini-ready-start');stage.append(ready);return {kind,root,stage,note,fail,run,get config(){return validateMini(draft);},replaceItems(items){draft.items=validateItems(items);build();},onStart(fn){onStart=fn;},onCleanup(fn){cleanup=fn;},start};
}
