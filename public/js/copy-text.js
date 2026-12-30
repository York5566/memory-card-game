import {T,el,button,download} from './tool-ui.js';
import {containDialogFocus} from './site-dialog.js';

export async function copyText(text, filename='results.txt') {
  const write = async () => {
    if (typeof navigator.clipboard?.writeText !== 'function') throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(text);
  };
  const prior=document.activeElement;
  try { await write(); return true; } catch { /* Offer a usable fallback. */ }
  return new Promise(resolve=>{
    let copied=false;
    const dialog=el('dialog','site-dialog manual-copy-dialog');
    containDialogFocus(dialog);dialog.setAttribute('aria-labelledby','manual-copy-title');
    const top=el('div','site-dialog-top'),title=el('h2','',T('uxManualCopy'));
    title.id='manual-copy-title';
    const close=button('×',()=>dialog.close());close.ariaLabel=T('close');top.append(title,close);
    const body=el('div','site-dialog-body'),hint=el('p','',T('uxManualCopyHint'));
    hint.id='manual-copy-hint';
    const area=el('textarea');area.value=String(text);area.readOnly=true;area.rows=8;
    area.ariaLabel=T('results');area.setAttribute('aria-describedby',hint.id);
    const note=el('p','tool-feedback');note.setAttribute('role','status');
    const select=()=>{area.focus();area.select();};
    const actions=el('div','tool-row'),retry=button(T('uxCopyRetry'),async()=>{
      retry.disabled=true;
      try { await write(); copied=true;dialog.close(); }
      catch { note.textContent=T('uxManualCopyHint');select(); }
      finally { retry.disabled=false; }
    });
    actions.append(button(T('uxSelectText'),select),retry,
      button(T('uxTextDownload'),()=>download(text,filename,'text/plain;charset=utf-8')));
    body.append(hint,area,actions,note);
    const footer=el('div','site-dialog-footer');footer.append(button(T('close'),()=>dialog.close(),'button primary'));
    dialog.append(top,body,footer);
    (document.fullscreenElement || document.querySelector('.focus-expanded') || document.body).append(dialog);
    dialog.addEventListener('close',()=>{dialog.remove();if(prior?.isConnected)prior.focus({preventScroll:true});resolve(copied);},{once:true});
    dialog.showModal();select();
  });
}
