import { sixCopy } from './six-team-copy.mjs';
import { toolText } from '../public/js/tools-text.js';

const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export function sixPage(lang, base, local) {
  const c = sixCopy(lang);
  const t = key => esc(toolText(key, lang));
  const slots = ['00:00–05:00', '05:00–15:00', '15:00–25:00', '25:00–30:00'];
  const toolLink = (key, primary = false) => `<a class="button${primary ? ' primary' : ''}" data-six-open="${key}" href="${local}tools/${key}/" target="_blank" rel="noopener">${t(key)} ↗</a>`;

  return `<article class="six-guide">
    <header class="six-hero"><div>
      <h1>${esc(c.title)}</h1><p>${esc(c.intro)}</p></div>
      <img src="${base}assets/previews/tools-tournament.png" width="1200" height="900" alt="${t('tournament')}">
    </header>
    <section id="six-setup" aria-labelledby="six-setup-title">
      <h2 id="six-setup-title" tabindex="-1">${esc(c.setup)}</h2>
      <noscript><p>${t('jsRequired')}</p><a href="${local}tools/tournament/">${t('tournament')}</a> · <a href="${local}tools/timer/">${t('timer')}</a></noscript>
      <form id="six-form" hidden data-estimate="${esc(c.estimate)}" data-over="${esc(c.over)}"
        data-bad-teams="${esc(c.badTeams)}" data-bad-roster="${esc(c.badRoster)}"
        data-title="${esc(c.event)}" data-match="${esc(c.match)}" data-turn="${esc(c.turn)}">
        <label>${esc(c.format)}<select name="format" aria-describedby="six-format-tip"><option value="knockout">${esc(c.formats[0])}</option><option value="roundRobin">${esc(c.formats[1])}</option></select></label>
        <p class="tool-note" id="six-format-tip" data-knockout="${esc(c.knockoutTip)}" data-round-robin="${esc(c.roundRobinTip)}">${esc(c.knockoutTip)}</p>
        <output class="six-estimate" aria-live="polite"></output>
        <details><summary>${esc(c.editTime)}</summary><div class="six-fields">
          <label>${esc(c.play)}<input required type="number" name="play" min="1" max="60" step="1" value="4"></label>
          <label>${esc(c.swap)}<input required type="number" name="swap" min="0" max="60" step="1" value="1"></label>
        </div></details>
        <details><summary>${esc(c.editTeams)}</summary>
          <label>${esc(c.teams)}<textarea name="teams" rows="6" required maxlength="1000">${esc(c.names.join('\n'))}</textarea></label>
          <label>${esc(c.roster)}<textarea name="roster" rows="4" maxlength="40500" aria-describedby="six-roster-hint"></textarea></label>
          <p class="tool-note" id="six-roster-hint">${esc(c.rosterHint)}</p>
        </details>
        <p id="six-error" class="tool-feedback is-error" role="alert"></p>
        <button class="button primary" type="submit">${esc(c.create)}</button><p class="tool-note">${esc(c.hint)}</p>
      </form>
      <div id="six-result" hidden data-ready="${esc(c.ready)}">
        <ol class="six-next"><li><p>${esc(c.openBracket)}</p>${toolLink('tournament', true)}</li>
        <li><p>${esc(c.openTimer)}</p>${toolLink('timer')}</li></ol>
        <p>${esc(c.openHint)}</p><div class="tool-row">${toolLink('workspace')}<button class="button small" type="button" data-another>${esc(c.again)}</button></div>
      </div>
    </section>
    <details class="six-reference"><summary>${esc(c.compare)}</summary>
      <div class="six-formats"><p>${esc(c.koText)}</p><p>${esc(c.rrText)}</p></div>
    </details>
    <details class="six-reference"><summary>${esc(c.schedule)}</summary>
      <ol class="six-timeline">${slots.map((slot, index) => `<li><b>${slot}</b><span>${esc(c.times[index])}</span></li>`).join('')}</ol>
    </details>
    <script type="module" src="${base}js/six-team.js"></script>
  </article>`;
}
