import {T,el} from './tool-ui.js';
import {FAVORITES_KEY,readFavorites,toggleFavorite} from './favorites-core.js';

export function favorites(){
 try{return readFavorites(localStorage);}catch{return [];}
}
export function watchFavorites(update) {
 function refresh(){
  const ids=favorites();
  const active=document.activeElement;
  const container=active?.closest('[data-tool-category],.tool-nav-list li');
  const list=container?.parentElement;
  const index=list?[...list.children].indexOf(container):-1;
  update(ids);
  if(container?.hidden && active?.matches('[data-favorite]')){
   const next=[...list.children].slice(index+1).find(n=>!n.hidden) || [...list.children].reverse().find(n=>!n.hidden);
   const fallback=list.closest('dialog,.hub-directory')?.querySelector('[data-category=favorites]');
   (next?.querySelector('[data-favorite]')||fallback)?.focus({preventScroll:true});
  }
 }
 window.addEventListener('tool-favorites-change',refresh);
 window.addEventListener('storage',event=>{if(event.key===FAVORITES_KEY||event.key===null)refresh();});
 window.addEventListener('pageshow',event=>{if(event.persisted)refresh();});
}
export function favoriteButton(id,onError) {
 const b=el('button','tool-favorite');b.type='button';b.dataset.favorite=id;
 b.onclick=()=>{
  try {toggleFavorite(localStorage,id);window.dispatchEvent(new Event('tool-favorites-change'));}
  catch {onError(T('uxFavoriteUnavailable'));}
 };
 return b;
}
export function showFavorite(container,selected){
 const b=container.querySelector('[data-favorite]');
 if(b.getAttribute('aria-pressed')===String(selected))return;
 b.textContent=selected?'★':'☆';b.setAttribute('aria-pressed',String(selected));
 b.ariaLabel=T(selected?'uxUnfavorite':'uxFavorite',T(b.dataset.favorite));b.title=b.ariaLabel;
}

// Keep the full category names for accessibility, with shorter labels on narrow screens.
export function compactCategory(button){
 const full=el('span','category-full',button.textContent);
 const short=el('span','category-short',T('uxFilter_'+button.dataset.category));
 button.ariaLabel=button.textContent;button.title=button.textContent;
 button.replaceChildren(full,short);
}
