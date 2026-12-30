import {favorites,favoriteButton,watchFavorites,showFavorite,compactCategory} from './favorite-tools.js';
import {toolText} from './tools-text.js';
import {TOOL_CATALOG,catalogMatches,catalogFilter} from './catalog-core.js';
const search=document.querySelector('#catalog-search'),cards=[...document.querySelectorAll('[data-tool-category]')],filters=[...document.querySelectorAll('[data-category]')],lang=document.documentElement.lang;
let {category,query}=catalogFilter(location.hash);search.value=query;
const favoritesFilter=document.createElement('button');favoritesFilter.type='button';favoritesFilter.className='button small';favoritesFilter.dataset.category='favorites';favoritesFilter.textContent=toolText('uxFavorites',lang);filters[0].after(favoritesFilter);filters.splice(1,0,favoritesFilter);
filters.forEach(compactCategory);
const favoriteHint=document.createElement('p');favoriteHint.className='tool-note favorite-hint';favoriteHint.textContent=toolText('uxFavoriteLocal',lang);document.querySelector('#catalog-count').before(favoriteHint);
for(const [i,card]of cards.entries())card.append(favoriteButton(TOOL_CATALOG[i].id,message=>document.querySelector('#catalog-count').textContent=message));
const clear=document.createElement('button');clear.type='button';clear.className='button small catalog-clear';clear.textContent=toolText('uxCatalogReset',lang);search.parentElement.append(clear);
search.placeholder=toolText('uxCatalogHint',lang);
function update(write=true,pinned=favorites()){
 const q=search.value;let n=0;favoriteHint.hidden=pinned.length>0||category==='favorites';
 for(const [i,c]of cards.entries()){showFavorite(c,pinned.includes(TOOL_CATALOG[i].id));c.hidden=!catalogMatches(TOOL_CATALOG[i],lang,q,category,pinned);if(!c.hidden)n++;}
 for(const b of filters)b.setAttribute('aria-pressed',String(b.dataset.category===category));
 document.querySelector('#catalog-count').textContent=toolText('foundTools',lang,n);document.querySelector('#catalog-empty').hidden=n>0;clear.hidden=!q&&category==='all';
 document.querySelector('#catalog-empty').textContent=toolText(category==='favorites'&&!pinned.length?'uxFavoritesEmpty':'noTools',lang);
 if(write){const p=new URLSearchParams();if(q)p.set('q',q);if(category!=='all')p.set('category',category);const hash=p.size?'#tools?'+p:'#tools';history.replaceState(history.state,'',location.pathname+location.search+hash);}
}
clear.onclick=()=>{search.value='';category='all';update();search.focus();};
search.addEventListener('input',()=>update());search.addEventListener('keydown',e=>{
 if(e.isComposing)return;
 if(e.key==='Escape'){e.preventDefault();clear.click();return;}
 if(!['Enter','ArrowDown'].includes(e.key))return;
 const links=cards.filter(card=>!card.hidden).map(card=>card.querySelector('a'));
 if(!links.length)return;
 e.preventDefault();
 if(e.key==='Enter'&&links.length===1)links[0].click();else links[0].focus();
});
for(const b of filters)b.addEventListener('click',()=>{category=b.dataset.category;update();});
window.addEventListener('hashchange',()=>{const state=catalogFilter(location.hash);category=state.category;search.value=state.query;update(false);});
watchFavorites(ids=>update(false,ids));
update(false);
