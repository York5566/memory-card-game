import {T,el,button} from './tool-ui.js';

// Explicit apply tools expose their draft separately from the current activity.
export function draftControls({form,stage,apply,isDirty,restore}) {
  const row=el('div','settings-apply-row'),note=el('p','settings-draft-note',T('uxDraftPending'));
  note.setAttribute('role','status');
  const reset=button(T('uxDraftRestore'),()=>{
    if (!confirm(T('uxDraftConfirm'))) return;
    restore();sync();apply.focus({preventScroll:true});
  });
  apply.before(row,note);row.append(apply,reset);
  const banner=el('div','settings-pending-notice');banner.dataset.focusDetail='';
  banner.append(el('span','',T('uxDraftPending')),button(T('uxDraftReview'),()=>stage.dispatchEvent(new Event('focus-request-settings'))));
  const heading=stage.querySelector('.tool-stage-top,.mini-stage-header');
  if (heading) heading.after(banner); else stage.prepend(banner);
  function sync() {
    const changed=isDirty();
    note.hidden=!changed;reset.hidden=!changed;banner.hidden=!changed;
    form.dataset.pendingSettings=String(changed);
  }
  let scheduled=false;
  function later() {
    if (scheduled) return;
    scheduled=true;
    queueMicrotask(()=>{scheduled=false;sync();});
  }
  form.addEventListener('input',later);form.addEventListener('change',later);
  sync();
  return {sync};
}
