import { newEvent, writeEvent } from './event-core.js';
import { playDefaults } from './play-core.js';
import { activityDefaults, TEAM_COLORS } from './activity-core.js';
import { ToolError } from './tools-core.js';

export function sixPlan(format, play, swap) {
  if (!['knockout', 'roundRobin'].includes(format) ||
      !Number.isInteger(play) || play < 1 || play > 60 ||
      !Number.isInteger(swap) || swap < 0 || swap > 60) {
    throw new ToolError('durationError');
  }
  const matches = format === 'knockout' ? 5 : 15;
  const period = play + swap;
  return { matches, period, total: 5 + matches * period };
}

function nonemptyLines(value) {
  return value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
}

export function createSixEvent(storage, { format, play, swap, teams, roster, title, match, turn }) {
  const plan = sixPlan(format, play, swap);
  const names = nonemptyLines(teams);
  const members = nonemptyLines(roster);
  if (names.length !== 6 || new Set(names).size !== 6 || names.some(name => name.length > 80)) {
    throw new ToolError('badTeams');
  }
  if ((members.length > 0 && members.length < 6) ||
      members.length > 500 || members.some(name => name.length > 80)) {
    throw new ToolError('badRoster');
  }

  const bracket = playDefaults('tournament');
  bracket.format = format;
  bracket.teams = names.map((name, index) => ({ name, color: TEAM_COLORS[index], members: [] }));
  members.forEach((name, index) => bracket.teams[index % names.length].members.push(name));

  const timer = activityDefaults('timer');
  timer.phases = [{ name: match, seconds: play * 60 }];
  if (swap > 0) timer.phases.push({ name: turn, seconds: swap * 60 });
  timer.cycles = plan.matches;

  const event = newEvent(title);
  for (const config of [bracket, timer]) {
    event.slots[config.kind] = { config, progress: null, revision: 1 };
  }
  return writeEvent(storage, event);
}
