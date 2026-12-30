import { createSixEvent, sixPlan } from './six-team-core.js';
import { toolText } from './tools-text.js';
import { ToolError } from './tools-core.js';

const form = document.getElementById('six-form');
const fields = form.elements;
const copy = form.dataset;
const result = document.getElementById('six-result');
const error = document.getElementById('six-error');
const summary = form.querySelector('output');
const formatTip = document.getElementById('six-format-tip');
const heading = document.getElementById('six-setup-title');
const setupTitle = heading.textContent;

function estimate() {
  if (!fields.play.validity.valid || !fields.swap.validity.valid) {
    summary.textContent = '';
    return;
  }
  const { matches, total } = sixPlan(fields.format.value, fields.play.valueAsNumber, fields.swap.valueAsNumber);
  const message = copy.estimate.replace('{n}', matches).replace('{play}', fields.play.valueAsNumber).replace('{swap}', fields.swap.valueAsNumber).replace('{total}', total);
  summary.textContent = total > 30 ? message + ' ' + copy.over.replace('{extra}', total - 30) : message;
}

form.hidden = false;
estimate();
form.addEventListener('input', ({ target }) => {
  error.textContent = '';
  if (target === fields.format) formatTip.textContent = formatTip.dataset[fields.format.value];
  if ([fields.format, fields.play, fields.swap].includes(target)) estimate();
});

// Reveal collapsed controls before the browser focuses an invalid field.
form.addEventListener('invalid', event => {
  const group = event.target.closest('details');
  if (group) group.open = true;
}, true);

form.addEventListener('submit', event => {
  event.preventDefault();
  if (form.hidden) return;
  try {
    const created = createSixEvent(localStorage, {
      format: fields.format.value,
      play: fields.play.valueAsNumber,
      swap: fields.swap.valueAsNumber,
      teams: fields.teams.value,
      roster: fields.roster.value,
      title: copy.title,
      match: copy.match,
      turn: copy.turn,
    });
    for (const link of result.querySelectorAll('[data-six-open]')) {
      const url = new URL(link.href);
      url.searchParams.set('event', created.id);
      if (link.dataset.sixOpen !== 'workspace') url.searchParams.set('resume', '1');
      link.href = url.href;
    }
    form.hidden = true;
    result.hidden = false;
    heading.textContent = result.dataset.ready;
    heading.focus();
  } catch (cause) {
    const field = { badTeams: fields.teams, badRoster: fields.roster }[cause.code];
    if (field) {
      error.textContent = copy[cause.code];
      const details = field.closest('details');
      if (details) details.open = true;
      field.focus();
    } else {
      const key = cause instanceof ToolError ? cause.code : 'storageError';
      error.textContent = toolText(key, document.documentElement.lang);
    }
  }
});

result.querySelector('[data-another]').addEventListener('click', () => {
  result.hidden = true;
  form.hidden = false;
  heading.textContent = setupTitle;
  fields.format.focus();
});
