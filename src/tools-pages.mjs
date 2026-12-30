import {hubPage} from './suite-pages.mjs';
import { toolText } from '../public/js/tools-text.js';
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function toolPage(page, language, base, localizedBase) {
  const text = (key,...values) => escape(toolText(key,language,...values));
  const image = (type, extra='') => `<img src="${base}${type === 'memory' ? 'assets/tools/memory.svg' : 'assets/previews/tools-'+type+'.png'}" width="600" height="${type === 'memory' ? 400 : 450}" alt="${text(type === 'portal' ? 'homeMetaTitle' : type)}" ${extra}>`;
  if (page === 'home') return hubPage(language,base,localizedBase);
  const kind = page === 'picker' ? 'picker' : 'groups';
  const field = (key, type, attrs='') => `<label class="tool-field"><span>${text(key)}</span><input name="${key}" type="${type}" ${attrs}></label>`;
  const check = (key, checked=false) => `<label class="tool-check"><input type="checkbox" name="${key}" ${checked?'checked':''}><span>${text(key)}</span></label>`;
  const copyResults = `<button type="button" class="button small" id="tool-copy">${text(kind==='picker'?'pickerCopyAll':'copy')}</button>
    <button type="button" class="button small" id="tool-csv">${text(kind==='picker'?'pickerCsvAll':'csv')}</button>`;
  const groupActions = `<div id="tool-result-actions" class="tool-result-actions group-actions" hidden>
    <div class="tool-row"><button type="button" class="button primary" id="tool-transfer-scoreboard">${text('transferScoreboard')} →</button>
    <details><summary>${text('groupOtherActions')}</summary><div class="tool-row">
      <button type="button" class="button small" id="tool-transfer-tournament">${text('transferTournament')}</button>
      <button type="button" class="button small" id="tool-transfer-quiz">${text('transferQuiz')}</button>
      ${copyResults}</div></details></div><p class="tool-note">${text('groupAdjustHint')}</p></div>`;
  const settingsFeedback = '<p id="tool-settings-feedback" class="tool-feedback" role="status" aria-live="polite"></p>';
  const transferList = `<div class="tool-transfer"><button type="button" class="button small" id="tool-transfer-list">${text(kind==='picker'?'transferGroups':'transferPicker')}</button><p class="tool-note">${text('transferHint')}</p></div>`;
  const advanced = kind === 'picker' ? `<details class="tool-details"><summary>${text('moreRules')}</summary><div>${check('weighted')}<p class="tool-note">${text('weightHint')}</p>${field('duration','number','min="0" max="10" step="1" value="4" required')}</div></details>` : `<details class="tool-details"><summary>${text('members')}</summary><div><label class="tool-field"><span>${text('teamNames')}</span><textarea name="teamNames" rows="3" maxlength="4000"></textarea></label><p class="tool-note">${text('teamNamesHint')}</p><p class="tool-note">${text('fixedHint')}</p><div id="tool-assignments" class="tool-assignments"></div><button type="button" class="button small" id="tool-unpin">${text('unpinAll')}</button></div></details>`;
  return `<div class="activity-tool" data-tool="${kind}">
    <a class="tool-back" href="${localizedBase}">← ${text('back')}</a>
    <header class="tool-heading"><div><p class="eyebrow">${text('free')} · ${text('noAccount')}</p><h1>${text(kind)}</h1><p>${text(kind+'Intro')}</p></div><a class="button" href="#tool-guide">${text('how')}</a></header>
    <noscript><p>${text('readyHint')}</p><p>${text('jsRequired')}</p></noscript>
    <div class="tool-workspace"><form id="tool-form" class="tool-settings" aria-label="${text('setup')}"><fieldset id="tool-fields"><legend class="sr-only">${text('setup')}</legend>
      <section class="tool-setting-section"><h2>${text('step1')}</h2><label class="tool-field"><span>${text(kind === 'picker'?'names':'participants')}</span><textarea id="tool-names" name="names" rows="7" maxlength="60000" placeholder="${text('placeholder')}" spellcheck="false" aria-describedby="tool-list-help tool-count"></textarea></label><p id="tool-list-help" class="tool-note">${text('namesHint')}</p><div class="tool-row"><button type="button" class="button small" id="tool-sample">${text('sample')}</button><button type="button" class="button small" id="tool-import-list">${text('importList')}</button></div>${check('dedupe',true)}<p id="tool-count" class="tool-list-count" role="status"></p>${kind === 'picker' ? `<p id="tool-duplicates-hint" class="tool-note" hidden>${text('duplicateHint')}</p><p class="tool-note">${text('importHint')}</p>` : ''}</section>
      <section class="tool-setting-section"><h2>${text('step2')}</h2>${kind === 'picker' ? `${field('count','number','min="1" max="50" step="1" value="1" required')}${check('replacement')}<p id="tool-repeat-hint" class="tool-note">${text('noRepeatHint')}</p>${settingsFeedback}<button type="button" id="tool-go-stage" class="button primary">${text('draw')}</button>` : `<label class="tool-field"><span>${text('grouping')}</span><select name="mode"><option value="count">${text('byCount')}</option><option value="size">${text('bySize')}</option></select></label>${field('groupNumber','number','min="1" max="50" step="1" value="2" required')}<p class="tool-note" id="tool-group-plan" role="status"></p>${settingsFeedback}<button type="button" id="tool-go-stage" class="button primary group-generate">${text('makeGroups')}</button>`}${advanced}</section>
      <details class="tool-details"><summary>${text('style')}</summary><div>${field('title','text',`maxlength="80" placeholder="${text('titleHint')}"`)}<label class="tool-field"><span>${text('theme')}</span><select name="theme">${['forest','sunset','ocean'].map(v=>`<option value="${v}">${text(v)}</option>`).join('')}</select></label><label class="tool-field"><span>${text('textSize')} <output id="tool-font-value">24</output> px</span><input name="textSize" type="range" min="16" max="48" value="24" step="1"></label>${check('sound')}</div></details>
      <details class="tool-details"><summary>${text('files')}</summary><div>${transferList}${check('remember')}<p class="tool-note">${text('rememberHint')}</p><div class="tool-row"><button type="button" class="button small" id="tool-export-config">${text('exportConfig')}</button><button type="button" class="button small" id="tool-import-config">${text('importConfig')}</button></div><p class="tool-note">${text('configNote')}</p><button type="button" class="button small tool-danger" id="tool-clear">${text('clear')}</button></div></details>
    </fieldset></form>
    <section id="tool-stage" class="tool-stage" data-theme="forest" aria-label="${text('screen')}"><div class="tool-stage-top"><span id="tool-stage-title">${text(kind)}</span><button type="button" class="button small" id="tool-fullscreen">${text('fullscreen')}</button></div><p id="tool-summary" class="tool-summary"></p>
      ${kind==='groups' ? groupActions : ''}
      <div class="tool-stage-body">${kind === 'picker' ? `<div class="wheel-wrap"><span class="wheel-pointer" aria-hidden="true"></span><canvas id="tool-wheel" width="800" height="800" role="img" aria-label="${text('wheelLabel')}"></canvas><span class="wheel-center" aria-hidden="true">✦</span></div><p class="tool-note wheel-note">${text('wheelHint')}</p>` : ''}
      <div id="tool-empty" class="tool-empty"><h2>${text(kind === 'picker'?'readyPicker':'results')}</h2><p>${text(kind==='groups'?'groupReadyHint':'readyHint')}</p></div>
      <div id="tool-results" class="tool-results" tabindex="-1" aria-label="${text('results')}"></div></div>
      <div id="tool-feedback" class="tool-feedback" role="status" aria-live="polite" aria-atomic="true"></div>
      ${kind==='picker' ? '<p id="tool-pool-hint" class="tool-note tool-pool-hint" role="status"></p>' : ''}
      <div class="tool-stage-controls"><button type="button" class="button primary" id="tool-run" form="tool-form">${text(kind === 'picker'?'draw':'makeGroups')}</button>${kind==='picker' ? '<button type="button" class="button primary" id="tool-draw-remaining" hidden></button>' : ''}<button type="button" class="button" id="tool-skip" hidden>${text('skip')}</button><button type="button" class="button" id="tool-undo" disabled>${text('undo')}</button><button type="button" class="button quiet" id="tool-reset" disabled>${text(kind === 'picker'?'resetDraw':'resetGroups')}</button></div>
      ${kind==='picker' ? `<div id="tool-result-actions" class="picker-result-actions" hidden>
        <button type="button" class="button small" id="tool-copy-round">${text('pickerCopyRound')}</button>
        <details id="tool-history" class="tool-history"><summary>${text('pickerHistoryExport')}</summary><div class="tool-row">${copyResults}</div><ol id="tool-history-list"></ol></details>
      </div>` : ''}<p class="tool-session-note">${text('resultReminder')}</p>
    </section></div>
    <section id="tool-guide" class="tool-guide"><div class="tool-guide-intro">${image(kind,'loading="lazy"')}<div><h2>${text('how')}</h2><p>${text(kind+'How')}</p></div></div><article class="tool-example"><h3>${text('exampleTitle')}</h3><p>${text(kind+'Example')}</p></article><div class="tool-faq"><details><summary>${text(kind === 'picker'?'fairness':'balanced')}</summary><p>${text(kind === 'picker'?'fairnessBody':'balancedBody')}</p></details><details><summary>${text('dataQuestion')}</summary><p>${text('dataAnswer')}</p></details></div><p class="tool-note">${text('localNote')} <a href="${localizedBase}privacy/">${text('privacy')}</a></p></section>
    <input type="file" id="tool-file" accept=".txt,.csv,.json,text/plain,text/csv,application/json" hidden>
    <script type="module" src="${base}js/tools.js"></script>
  </div>`;
}
