import test from 'node:test';
import assert from 'node:assert/strict';
import { sixPlan, createSixEvent } from '../public/js/six-team-core.js';
import { readEvent } from '../public/js/event-core.js';
import { initialTournament, tournamentMatches } from '../public/js/play-core.js';

const config = {
  format: 'knockout', play: 4, swap: 1,
  teams: 'A\nB\nC\nD\nE\nF',
  roster: Array.from({ length: 24 }, (_, i) => 'P' + (i + 1)).join('\n'),
  title: 'Cup', match: 'Play', turn: 'Switch',
};

function store() {
  const entries = new Map();
  return {
    get length() { return entries.size; },
    key: index => [...entries.keys()][index],
    getItem: key => entries.get(key) ?? null,
    setItem: (key, value) => entries.set(key, value),
  };
}

test('six-team plan matches the actual draw and the saved timer, for both formats', () => {
  const storage = store();
  for (const format of ['knockout', 'roundRobin']) {
    const { id } = createSixEvent(storage, { ...config, format });
    const { slots } = readEvent(storage, id);
    const bracket = slots.tournament.config;
    const timer = slots.timer.config;
    const plan = sixPlan(format, config.play, config.swap);
    const matchSeconds = timer.phases.reduce((sum, phase) => sum + phase.seconds, 0);
    const matches = tournamentMatches(bracket, initialTournament(bracket)).filter(match => !match.bye);
    assert.equal(plan.total, format === 'knockout' ? 30 : 80);
    assert.equal(timer.cycles * matchSeconds / 60 + 5, plan.total);
    assert.equal(matches.length, plan.matches);
    assert.deepEqual(bracket.teams[0].members, ['P1', 'P7', 'P13', 'P19']);
    assert.ok(bracket.teams.every(team => team.members.length === 4));
  }
  assert.equal(storage.length, 2);
});

test('invalid names, times or rosters never leave a partial activity', () => {
  const storage = store();
  for (const change of [{ teams: 'A\nB\nC\nD\nE\nA' }, { play: 0 }, { swap: -1 }, { roster: 'One person' }]) {
    assert.throws(() => createSixEvent(storage, { ...config, ...change }));
  }
  assert.equal(storage.length, 0);
  const event = createSixEvent(storage, { ...config, swap: 0, roster: '' });
  assert.equal(event.slots.timer.config.phases.length, 1);
  assert.deepEqual(event.slots.tournament.config.teams[0].members, []);
});
