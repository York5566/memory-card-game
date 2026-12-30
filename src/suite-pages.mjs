import {sixCopy} from './six-team-copy.mjs';
import {workflowProfile} from '../public/js/workflow-core.js';
import {toolText} from '../public/js/tools-text.js';
import {MINI_KINDS} from '../public/js/mini-core.js';
import {TOOL_CATALOG,CATEGORIES,SUITE_KINDS} from '../public/js/tool-catalog.js';
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const categoryKey=id=>'category'+id[0].toUpperCase()+id.slice(1);
export function hubPage(lang,base,lb){
 const t=(key,...args)=>esc(toolText(key,lang,...args));
 return `<div class="tool-hub"> <section class="hub-hero">
   <div><h1>${t('hubTitle')}</h1><p class="hub-lead">${t('hubIntro')}</p>
     <div class="tool-row"><a class="button primary" href="#tools">${t('uxSearchAction')}</a><a class="button" data-home-example href="${lb}guide/six-team-tournament/">${esc(sixCopy(lang).link)}</a>
     <button type="button" class="button small" data-open-guide hidden>${t('guideButton')}</button></div>
   </div>
   <div class="hub-art"><img src="${base}assets/previews/tools-portal.png" width="1200" height="900" alt="${t('hubMetaTitle')}"></div>
 </section>
 <section id="tools" class="hub-directory"><div class="hub-directory-top"><div><h2>${t('categoryAll')}</h2></div><label class="hub-search"><span>${t('findTool')}</span><input id="catalog-search" type="search" maxlength="100" autocomplete="off" aria-controls="catalog-grid"></label></div>
 <div class="hub-filters" role="group" aria-label="${t('categoryAll')}">${CATEGORIES.map(id=>`<button type="button" class="button small" data-category="${id}" aria-pressed="${id==='all'}">${t(categoryKey(id))}</button>`).join('')}</div>
 <p id="catalog-count" class="tool-note" role="status" aria-live="polite">${t('foundTools',TOOL_CATALOG.length)}</p><div id="catalog-grid" class="hub-grid">${TOOL_CATALOG.map(({id,path,category})=>`<article class="hub-card" data-tool-category="${category}"><a href="${lb}${path}"><div class="hub-card-art"><img loading="lazy" src="${base}${id==='memory'?'assets/tools/memory.svg':'assets/previews/tools-'+id+'.png'}" width="600" height="450" alt=""></div><div class="hub-card-copy"><span class="hub-category">${t(categoryKey(category))}</span><h3>${t(id)} <span aria-hidden="true">↗</span></h3><p>${t(id+'Intro')}</p></div></a></article>`).join('')}</div><p id="catalog-empty" hidden>${t('noTools')}</p></section>
<script type="module" src="${base}js/catalog.js"></script></div>`;
}
function toolGuidePath({id, path}) {
  if (id === 'memory') return 'help/';
  if (SUITE_KINDS.includes(id)) return path + '#suite-guide';
  if (MINI_KINDS.includes(id) || id === 'materials') return path + '#mini-guide';
  if (id === 'scoreboard' || id === 'timer') return path + '#activity-guide';
  if (id === 'picker' || id === 'groups') return path + '#tool-guide';
  return path + '#play-guide';
}

export function guidePage(lang, base, lb) {
  const t = key => esc(toolText(key, lang));
  const routes = [
    ['guideCup', 'guideCupBody', sixCopy(lang).link, 'guide/six-team-tournament/'],
    ['guideTeams', 'guideTeamsBody', toolText('groups', lang), 'tools/random-groups/'],
    ['guidePrint', 'guidePrintBody', toolText('badges', lang), 'tools/badges/'],
  ];
  return `<div class="toolbox-guide">
    <header class="guide-heading"><div><h1>${t('toolboxGuide')}</h1><a href="#tool-instructions">${t('guideIndex')} ↓</a></div>
    <img src="${base}assets/previews/tools-portal.png" width="1200" height="900" alt="${t('hubMetaTitle')}"></header>
    <section class="guide-routes"><h2>${t('guideTasks')}</h2>
    ${routes.map(([title, body, label, path]) => `<article><h3>${t(title)}</h3><p>${t(body)}</p><a href="${lb}${path}">${esc(label)} →</a></article>`).join('')}</section>
    <section class="guide-index" id="tool-instructions"><h2>${t('guideIndex')}</h2>
    ${CATEGORIES.filter(category => category !== 'all').map(category => {
      const tools = TOOL_CATALOG.filter(tool => tool.category === category);
      return `<details><summary>${t(categoryKey(category))}</summary><ul>${tools.map(tool =>
        `<li><a href="${lb}${toolGuidePath(tool)}">${t(tool.id)}</a></li>`).join('')}</ul></details>`;
    }).join('')}</section></div>`;
}
export function suitePage(kind,lang,base,lb){const t=(key,...args)=>esc(toolText(key,lang,...args));return `<div class="suite-tool" data-suite="${kind}"><a class="tool-back" href="${lb}#tools">← ${t('allTools')}</a><header class="tool-heading"><div><p class="eyebrow">${t('free')} · ${t('noAccount')}</p><h1>${t(kind)}</h1><p>${t(kind+'Intro')}</p></div><a class="button" href="#suite-guide">${t('how')}</a></header><noscript><p>${t('jsRequired')}</p></noscript>
 <div class="suite-workspace"><section class="suite-settings"><h2>${t('setup')}</h2><fieldset id="suite-fields"><legend class="sr-only">${t('setup')}</legend></fieldset><details class="tool-details suite-files"><summary>${t('files')}</summary><p class="tool-note">${t('suiteFileHint')}</p><div id="suite-backup" class="tool-row"></div></details><button type="button" class="button primary suite-mobile-go" id="suite-go">${t('sPreview')} ↓</button></section><section id="suite-stage" class="suite-stage" aria-label="${t('sPreview')}"><div class="suite-stage-top"><h2>${t(workflowProfile(kind).resultLabel||'sPreview')}</h2>${workflowProfile(kind).fullscreen?`<button type="button" class="button small" id="suite-fullscreen">${t(workflowProfile(kind).fullscreenLabel)}</button>`:''}</div><div id="suite-preview" class="suite-preview"></div><p id="suite-status" class="suite-status" role="status" aria-live="polite">${t('suiteStart')}</p><div id="suite-actions" class="tool-row suite-actions"></div></section></div>
 <section id="suite-guide" class="tool-guide"><div class="tool-guide-intro"><img src="${base}assets/previews/tools-${kind}.png" width="600" height="450" loading="lazy" alt="${t(kind)}"><div><h2>${t('how')}</h2><p>${t(kind+'How')}</p></div></div><article class="tool-example"><h3>${t('exampleTitle')}</h3><p>${t(kind+'Example')}</p></article><p class="tool-note">${t('suiteLocal')} <a href="${lb}privacy/">${t('privacy')}</a></p></section><script type="module" src="${base}js/suite.js"></script></div>`;}

