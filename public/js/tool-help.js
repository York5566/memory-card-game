import {T,el,button} from './tool-ui.js';
import {containDialogFocus} from './site-dialog.js';

export function initToolHelp() {
  const source = document.querySelector('.tool-guide[id],.game-help');
  if (!source) return;
  let dialog, prior;
  const kind = document.body.dataset.page;
  function open(trigger) {
    if (dialog?.open) return;
    prior = trigger;
    const stage = trigger.closest('.focus-stage') || document.querySelector('.focus-stage');
    stage?.dispatchEvent(new Event('focus-menu-opening'));
    dialog = el('dialog','site-dialog tool-help-dialog');
    containDialogFocus(dialog);
    dialog.setAttribute('aria-labelledby','tool-help-title');
    const title = el('h2','',T('how')+' · '+(kind==='game'?T('memory'):T(kind)));
    title.id = 'tool-help-title';
    const top = el('div','site-dialog-top'), close = button('×',()=>dialog.close(),'button small');
    close.ariaLabel = T('close'); top.append(title,close);
    const content = source.cloneNode(true); content.className = 'site-dialog-body tool-help-content';
    content.removeAttribute('id'); content.removeAttribute('aria-labelledby');
    content.querySelectorAll('[id]').forEach(node=>node.removeAttribute('id'));
    content.querySelectorAll('img,.tool-note,[data-ad-placement]').forEach(node=>node.remove());
    content.querySelector('h2')?.remove();
    const footer = el('div','site-dialog-footer');
    footer.append(button(T('uxBackToWork'),()=>dialog.close(),'button primary'));
    dialog.append(top,content,footer);
    // Native and fallback fullscreen keep their help within the visible stage.
    (document.fullscreenElement || document.querySelector('.focus-expanded') || document.body).append(dialog);
    dialog.addEventListener('close',()=>{
      dialog.remove(); dialog=null;
      if (prior?.isConnected) prior.focus({preventScroll:true});
    },{once:true});
    dialog.showModal(); close.focus();
  }
  document.addEventListener('click',event=>{
    const trigger = event.target.closest('[data-tool-help],.tool-heading a[href^="#"],.game-tool-links a[href$="help/"]');
    if (!trigger || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (!trigger.hasAttribute('data-tool-help') && kind!=='game' && trigger.hash!=='#'+source.id) return;
    event.preventDefault(); open(trigger);
  });
}
