import {favorites,favoriteButton,watchFavorites,showFavorite,compactCategory} from './favorite-tools.js';
import {T,el,button} from './tool-ui.js';
import {containDialogFocus} from './site-dialog.js';
import {TOOL_CATALOG,catalogMatches} from './catalog-core.js';
import {CATEGORIES} from './tool-catalog.js';

export function initToolNavigation() {
  const home = document.querySelector('.header-tools [data-nav="home"]');
  if (!home || ['display','join'].includes(document.body.dataset.page)) return;
  const base = new URL(home.href);
  base.hash = ''; base.search = '';
  home.hash = 'tools';
  if (document.body.dataset.page === 'home') return;
  const trigger = button(home.textContent.trim(), open, 'tool-nav-trigger');
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.setAttribute('aria-controls','tool-navigation');
  home.replaceWith(trigger);
  document.body.classList.add('has-tool-navigation');
  let dialog, search, list, count, empty, clear, filters, category = 'all';

  function render(pinned=favorites()) {
    let found = 0;
    for (const item of list.children) {
      const tool = TOOL_CATALOG.find(tool => tool.id === item.dataset.tool);
      showFavorite(item,pinned.includes(tool.id));
      item.hidden = !catalogMatches(tool, document.documentElement.lang, search.value, category, pinned);
      if (!item.hidden) found++;
    }
    count.textContent = T('foundTools',found);
    dialog.querySelector('.favorite-hint').hidden=pinned.length>0||category==='favorites';
    empty.hidden = found > 0;
    empty.textContent=T(category==='favorites'&&!pinned.length?'uxFavoritesEmpty':'uxEmptySearch');
    clear.hidden = !search.value && category === 'all';
    for (const filter of filters.children) filter.setAttribute('aria-pressed',String(filter.dataset.category === category));
  }
  watchFavorites(ids=>{if(dialog)render(ids);});
  function open() {
    if (!dialog) {
      dialog = el('dialog','site-dialog tool-navigation'); containDialogFocus(dialog); dialog.id = 'tool-navigation';
      dialog.setAttribute('aria-labelledby','tool-navigation-title');
      const top = el('div','site-dialog-top'), title = el('h2','',T('uxToolMenu'));
      title.id = 'tool-navigation-title';
      const close = button('×',()=>dialog.close(),'button small');
      close.ariaLabel = T('close');
      top.append(title,close);
      const field = el('label','tool-nav-search'), label = el('span','',T('findTool'));
      search = el('input'); search.type = 'search'; search.maxLength = 100;
      search.autocomplete = 'off'; search.placeholder = T('uxCatalogHint');
      search.setAttribute('aria-controls','tool-navigation-list');
      field.append(label,search);
      filters = el('div','hub-filters'); filters.setAttribute('role','group'); filters.ariaLabel = T('categoryAll');
      for (const id of ['all','favorites',...CATEGORIES.slice(1)]) {
        const filter = button(T(id==='favorites'?'uxFavorites':'category'+id[0].toUpperCase()+id.slice(1)),()=>{category=id;render();});
        filter.dataset.category=id; compactCategory(filter);filters.append(filter);
      }
      const status = el('div','tool-nav-status');
      count = el('p','tool-note'); count.setAttribute('role','status');
      clear = button(T('uxCatalogReset'),()=>{category='all';search.value='';render();search.focus();});
      status.append(count,clear);
      list = el('ul','tool-nav-list'); list.id = 'tool-navigation-list';
      for (const tool of TOOL_CATALOG) {
        const item = el('li'); item.dataset.tool = tool.id;
        const link = el('a'); link.href = new URL(tool.path,base).href;
        const name = el('strong','',T(tool.id)), description = el('span','',T(tool.id+'Intro'));
        link.append(name,description);
        const current = tool.id === document.body.dataset.page || tool.id === 'memory' && document.body.dataset.page === 'game';
        if (current) {link.setAttribute('aria-current','page'); name.append(el('small','',T('uxCurrentTool')));}
        item.append(link,favoriteButton(tool.id,message=>count.textContent=message)); list.append(item);
      }
      empty = el('p','tool-nav-empty',T('uxEmptySearch'));
      const content = el('div','site-dialog-body');content.append(field,filters,el('p','tool-note favorite-hint',T('uxFavoriteLocal')),status,list,empty);
      const footer = el('div','site-dialog-footer');
      for (const [path,key] of [['#tools','allTools'],['guide/','toolboxGuide']]) {
        const link = el('a','button small',T(key)); link.href = new URL(path,base).href; footer.append(link);
      }
      dialog.append(top,content,footer); document.body.append(dialog);
      dialog.addEventListener('close',()=>trigger.focus({preventScroll:true}));
      // Keep normal links: existing unsaved-change guards and new-tab clicks still apply.
      dialog.addEventListener('click',event=>{
        const link = event.target.closest('a[href]');
        if (link?.hasAttribute('aria-current') && event.button===0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
          event.preventDefault(); dialog.close(); return;
        }
        if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && event.button===0) {
          queueMicrotask(()=>{if (!event.defaultPrevented) dialog.close();});
        }
      });
      search.addEventListener('input',()=>render());
      search.addEventListener('keydown',event=>{
        if (!['ArrowDown','Enter'].includes(event.key) || event.isComposing) return;
        const links = [...list.querySelectorAll('li:not([hidden]) a')];
        if (!links.length) return;
        event.preventDefault();
        if (event.key === 'Enter' && links.length === 1) links[0].click();
        else links[0].focus();
      });
    }
    render(); dialog.showModal(); search.focus();
  }
}
