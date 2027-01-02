// Each check has a made-up league with one thing wrong. Run: node --test tools/
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const { checkLeague, load } = require('./check.js'), { likelySame } = require('./names.js');
const demo = ['league.js', 'roster.js', 'logos.js', 'stats.js'].map(f => fs.readFileSync(path.join(__dirname, '../demo', f), 'utf8')).join('\n');
const run = change => { const L = load(demo); change(L); return checkLeague(L); };
const box = L => L.GAME_STATS['W1-harborhawks-backdoorcuts'], week = (L, i = 0) => L.SCHEDULE[i];

test('the demo league is clean', () => { const r = run(() => {}); assert.deepEqual([r.problems, r.look], [[], []]); });

const cases = [
  ['a day that does not exist', L => { week(L).date = 'Thu, Feb 30, 2027'; }, 'problems', /does not exist/],
  ['the wrong weekday', L => { week(L).date = 'Fri, Oct 22, 2026'; }, 'problems', /is a Thu/],
  ['a badly written date on one game', L => { week(L).games[0].date = '10/23/26'; }, 'problems', /should look like/],
  ['a badly written time', L => { week(L).games[0].time = '7pm'; }, 'problems', /should look like "7:00 PM"/],
  ['two games on one court', L => { week(L).games[1].time = '7:00 PM'; }, 'problems', /Main Court already has/],
  ['a team in two places at once', L => { Object.assign(week(L).games[1], { time: '7:00 PM', court: 'Court 2', home: 'Harbor Hawks' }); }, 'problems', /Harbor Hawks has two games/],
  ['the same matchup twice in a week', L => { week(L).games.push({ ...week(L).games[0], time: '10:00 PM' }); }, 'problems', /listed twice in the same week/],
  ['a score on a game that is not final', L => { week(L).games[0].status = 'upcoming'; }, 'problems', /not final/],
  ['a box score with the wrong date', L => { box(L).date = 'Fri, Oct 23, 2026'; }, 'problems', /the schedule says/],
  ['a forfeit with a box score', L => { week(L).games[0].forfeit = 'away'; }, 'problems', /forfeited game has a box score/],
  ['a badly written forfeit', L => { week(L).games[0].forfeit = 'Backdoor Cuts'; }, 'problems', /"home" or "away"/],
  ['a player listed twice in a box score', L => { box(L).homePlayers.push(box(L).homePlayers[0]); }, 'problems', /listed twice/],
  ['a player email', L => { L.PLAYERS_BASE[0].note = 'sam@example.com'; }, 'problems', /private player list/],
  ['a player phone number', L => { L.PLAYERS_BASE[0].phone = '555'; }, 'problems', /private player list/],
  ['an unknown font', L => { L.LEAGUE.font = 'comic'; }, 'problems', /font must be one of: classic, bold/],
  ['a badly written color', L => { L.LEAGUE.colors.accent = 'blue'; }, 'problems', /color accent/],
  ['an unknown tie rule', L => { L.LEAGUE.rules.tiebreak = 'coin'; }, 'problems', /tiebreak/],
  ['a box score that does not match the final', L => { const p = box(L).homePlayers[0]; p.pts += 2; p.fgm++; }, 'look', /add up to 96, the final says 94/],
  ['a repeated number on a roster', L => { L.PLAYERS_BASE[1].num = L.PLAYERS_BASE[0].num; }, 'look', /both have #32/],
  ['a repeated number in a game', L => { box(L).homePlayers[1].num = '32'; }, 'look', /both wore #32/],
  ['one person under two names', L => { L.PLAYERS_BASE.push({ ...L.PLAYERS_BASE[0], id: 'x', name: 'Marcus Elery', num: '99' }); }, 'look', /may be the same person/]
];
cases.forEach(([name, change, list, says]) => test('finds ' + name, () => { const r = run(change); assert.match(r[list].join('\n'), says); }));

test('a forfeit without a box score is fine', () => {
  const r = run(L => { Object.assign(week(L).games[0], { forfeit: 'away', homeScore: 0, awayScore: 0 }); delete L.GAME_STATS['W1-harborhawks-backdoorcuts']; });
  assert.deepEqual(r.problems, []);
});
test('names that are probably one person', () => {
  [['TJ', 'TJ Rowland'], ['O.P', 'Oscar Penfield'], ['Mike Rowland', 'Michael Rowland'], ['Jon Smith', 'John Smith'], ['José Díaz', 'Jose Diaz'], ["O'Neil", 'ONeil']].forEach(([a, b]) => assert.ok(likelySame(a, b), a + ' / ' + b));
  [['Mark Smith', 'Mike Smith'], ['Fill-In', 'Fill-In 2'], ['Jo', 'Al'], ['Ryan Osgoode', 'Ryan Penfield'], ['Andre Whitlock', 'Caleb Norwood']].forEach(([a, b]) => assert.ok(!likelySame(a, b), a + ' / ' + b));
});
