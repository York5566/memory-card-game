import { t } from './i18n.js';
import {initFormFeedback} from './form-feedback.js';
initFormFeedback();
import {initToolNavigation} from './tool-navigation.js';
import {initToolHelp} from './tool-help.js';
initToolNavigation();
initToolHelp();
import { initFocusUI } from './focus-ui.js';
if(document.readyState==='complete')initFocusUI();else document.addEventListener('DOMContentLoaded',initFocusUI,{once:true});
import config from './site-config.js';
import { initTutorial } from './tutorial.js';
initTutorial();
export function navigateLanguage(href, language) {
  const current = new URL(window.location.href);
  const destination = new URL(href, current);
  const eventID = current.searchParams.get('event');
  if (eventID && /^[a-zA-Z0-9-]{8,80}$/.test(eventID)) {
    destination.searchParams.set('event', eventID);
    destination.searchParams.set('resume', '1');
  }
  const guideSection = /^#(?:tool-instructions|six-setup|(?:suite|tool|activity|play|mini)-guide)$/.test(current.hash);
  if (document.body.dataset.page === 'home' || document.body.dataset.page === 'display' || guideSection || /^#pk=[a-f0-9]{48}$/.test(current.hash)) {
    destination.hash = current.hash;
  }
  if (window.memoryGameLanguage) window.memoryGameLanguage.navigate(destination.href, language);
  else window.location.assign(destination.href);
}
document.querySelectorAll('[data-language-link]').forEach(link => link.addEventListener('click', event => {
  const language = link.lang;
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) {
    window.memoryGameLanguage?.remember(language); return;
  }
  event.preventDefault();
  if (language === document.documentElement.lang) {
    window.memoryGameLanguage?.remember(language);
    link.closest('details')?.removeAttribute('open'); return;
  }
  const change = new CustomEvent('languagechange-request', { cancelable: true, detail: { href: link.href, language } });
  if (document.dispatchEvent(change)) navigateLanguage(link.href, language);
}));
const current = document.querySelector(`[data-nav="${document.body.dataset.page}"]`);
if (current) current.setAttribute('aria-current', 'page');
// An inactive ad configuration never contacts Google. Demo placements work fully offline.
for (const host of document.querySelectorAll('[data-ad-placement]')) {
  if (config.ads.demo) {
    host.className = 'ad-demo'; host.textContent = t('廣告版位示意（未載入真實廣告）');
  } else if (config.ads.enabled && config.ads.consentReady && /^ca-pub-\d{16}$/.test(config.ads.publisher) && /^\d+$/.test(config.ads.slot)) {
    const ad = document.createElement('ins'); ad.className = 'adsbygoogle'; ad.style.display = 'block';
    ad.dataset.adClient = config.ads.publisher; ad.dataset.adSlot = config.ads.slot; ad.dataset.adFormat = 'auto'; ad.dataset.fullWidthResponsive = 'true';
    host.className = 'ad-live'; host.append(ad);
    const script = document.createElement('script'); script.async = true; script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${config.ads.publisher}`;
    script.addEventListener('load', () => { try { (window.adsbygoogle ||= []).push({}); } catch { host.hidden = true; } });
    script.addEventListener('error', () => host.hidden = true); document.head.append(script);
  }
}
export function toast(text) { const box = document.querySelector('#toast'); box.textContent = text; box.classList.add('visible'); clearTimeout(toast.timer); toast.timer = setTimeout(() => box.classList.remove('visible'), 4500); }
export function confirmAction(title, message, label = t('確定')) {
  return new Promise(resolve => {
    const dialog = document.querySelector('#confirm-dialog'); const prior = document.activeElement;
    dialog.querySelector('#confirm-title').textContent = title; dialog.querySelector('#confirm-message').textContent = message;
    dialog.querySelector('#confirm-ok').textContent = label;
    const finish = value => { dialog.close(); dialog.removeEventListener('cancel', cancel); dialog.querySelector('#confirm-ok').onclick = null; dialog.querySelector('#confirm-cancel').onclick = null; prior?.focus(); resolve(value); };
    const cancel = event => { event.preventDefault(); finish(false); };
    dialog.addEventListener('cancel', cancel); dialog.querySelector('#confirm-ok').onclick = () => finish(true); dialog.querySelector('#confirm-cancel').onclick = () => finish(false);
    dialog.showModal(); dialog.querySelector('#confirm-cancel').focus();
  });
}
