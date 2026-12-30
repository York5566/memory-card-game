import {toolText} from './tools-text.js';

const scope = '#tool-form,#activity-form,#play-form,#suite-fields,#mini-fields,#event-create,.event-editor form';
const errors = new WeakMap();
let serial = 0, pendingFocus = null, initialized = false;

export function validationHint(control, language) {
  const v = control.validity, T = (key,...values) => toolText(key,language,...values);
  if (v.badInput) return T('uxFieldNumber');
  if (v.valueMissing) return T('uxFieldRequired');
  if (v.rangeUnderflow || v.rangeOverflow) {
    if (control.min !== '' && control.max !== '') return T('uxFieldRange',control.min,control.max);
    return control.min !== '' ? T('uxFieldMin',control.min) : T('uxFieldMax',control.max);
  }
  if (v.stepMismatch) return control.step === '1' || !control.step ? T('uxFieldInteger') : T('uxFieldStep',control.step);
  return T('uxFieldInvalid');
}
function clear(control) {
  const item = errors.get(control);
  if (!item) return;
  item.note.remove();
  const ids = (control.getAttribute('aria-describedby') || '').split(/\s+/).filter(id=>id && id!==item.note.id);
  if (ids.length) control.setAttribute('aria-describedby',ids.join(' '));
  else control.removeAttribute('aria-describedby');
  if (item.invalid === null) control.removeAttribute('aria-invalid');
  else control.setAttribute('aria-invalid',item.invalid);
  control.classList.remove('has-field-error'); errors.delete(control);
}
function mark(control) {
  let item = errors.get(control);
  if (!item) {
    const note = document.createElement('span'); note.className = 'field-error'; note.id = 'field-error-'+(++serial);
    item = {note,invalid:control.getAttribute('aria-invalid')}; errors.set(control,item);
    control.after(note);
    const ids = (control.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
    control.setAttribute('aria-describedby',[...ids,note.id].join(' '));
  }
  item.note.textContent = validationHint(control,document.documentElement.lang);
  control.setAttribute('aria-invalid','true'); control.classList.add('has-field-error');
}
export function initFormFeedback() {
  if (initialized) return;
  initialized = true;
  document.addEventListener('invalid',event=>{
    const control = event.target;
    if (!control.closest(scope)) return;
    event.preventDefault(); mark(control);
    for (let node=control.parentElement;node;node=node.parentElement) if (node.tagName==='DETAILS') node.open=true;
    if (pendingFocus) return;
    pendingFocus=control;
    requestAnimationFrame(()=>{
      const first=pendingFocus; pendingFocus=null;
      if (!first?.isConnected || first.validity.valid) return;
      first.closest('.suite-tool')?.dispatchEvent(new Event('workflow-show-editor'));
      first.focus({preventScroll:true});
      first.scrollIntoView({block:'center',behavior:'instant'});
    });
  },true);
  function recheck(event) {
    const control=event.target;
    if (!errors.has(control)) return;
    if (control.validity.valid) clear(control); else mark(control);
  }
  document.addEventListener('input',recheck);
  document.addEventListener('change',recheck);
  document.addEventListener('reset',event=>queueMicrotask(()=>{
    event.target.querySelectorAll('.has-field-error').forEach(clear);
  }));
}
