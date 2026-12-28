// Checks every league folder before publishing. Run: node tools/check.js
// The main folder and each subfolder with a league.js count as a league.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const folders = ['.'].concat(fs.readdirSync(root).filter(d => fs.existsSync(path.join(root, d, 'league.js'))));
const problems = [], ids = {};
const withoutTitle = f => fs.readFileSync(f, 'utf8').replace(/<title>.*<\/title>/, '');

folders.forEach(folder => {
  const dir = path.join(root, folder), bad = m => problems.push(folder + ': ' + m);
  const read = f => fs.readFileSync(path.join(dir, f), 'utf8');
  const code = ['league.js', 'roster.js', 'logos.js', 'stats.js'].map(read).join('\n');
  const L = vm.runInNewContext(code + '\n;({LEAGUE, SCHEDULE, TEAMS_BASE, PLAYERS_BASE, TEAM_LOGOS, GAME_STATS})');

  if (ids[L.LEAGUE.id]) bad('league id "' + L.LEAGUE.id + '" is already used by ' + ids[L.LEAGUE.id]);
  ids[L.LEAGUE.id] = folder;
  if (read('sw.js') !== fs.readFileSync(path.join(root, 'sw.js'), 'utf8')) bad('sw.js differs from the main copy');
  ['index.html', 'scorekeeper.html'].forEach(f => {
    if (withoutTitle(path.join(dir, f)) !== withoutTitle(path.join(root, f))) bad(f + ' differs from the main copy');
  });
  if (!read('index.html').includes('<title>' + L.LEAGUE.name)) bad('index.html <title> does not start with the league name');

  const teams = {}, players = {};
  L.TEAMS_BASE.forEach(t => { if (teams[t.name]) bad('two teams are named ' + t.name); teams[t.name] = t.id; });
  const teamIds = Object.values(teams);
  L.PLAYERS_BASE.forEach(p => {
    if (players[p.id]) bad('player id ' + p.id + ' is used twice');
    if (teams[p.teamName] !== p.team) bad(p.name + ': team and teamName do not match a team');
    players[p.id] = p;
  });
  Object.keys(L.TEAM_LOGOS).forEach(id => { if (!teamIds.includes(id)) bad('logo for unknown team ' + id); });

  const games = {}, weeks = {};
  L.SCHEDULE.forEach(w => {
    if (weeks[w.week]) bad('round ' + w.week + ' is listed twice');
    weeks[w.week] = true;
    w.games.forEach(g => {
      const h = teams[g.home], a = teams[g.away];
      if (typeof w.week === 'number' && (!h || !a)) bad('week ' + w.week + ': unknown team in ' + g.home + ' vs ' + g.away);
      if (g.status === 'final') {
        if (!h || !a) bad(w.label + ': a final game needs real team names');
        if (typeof g.homeScore !== 'number' || typeof g.awayScore !== 'number') bad(w.label + ': final without scores, ' + g.home + ' vs ' + g.away);
        else if (g.homeScore === g.awayScore) bad(w.label + ': tied final, ' + g.home + ' vs ' + g.away);
      }
      if (h && a) games['W' + w.week + '-' + h + '-' + a] = g;
    });
  });
  Object.entries(L.GAME_STATS).forEach(([key, s]) => {
    const g = games[key];
    if (!g) return bad('box score ' + key + ' does not match a scheduled game (check home and away)');
    if (key !== 'W' + s.week + '-' + s.homeId + '-' + s.awayId) bad(key + ': key does not match its week and teams');
    if (g.homeScore !== s.homeScore || g.awayScore !== s.awayScore) bad(key + ': scores differ from the schedule');
    s.homePlayers.concat(s.awayPlayers).forEach(p => {
      if (!players[p.pid]) bad(key + ': ' + p.name + ' (' + p.pid + ') is not in roster.js');
      if (p.pts !== 2 * p.fgm + p.tpm + p.ftm || p.fgm > p.fga || p.tpm > p.tpa || p.ftm > p.fta || p.tpm > p.fgm)
        bad(key + ': ' + p.name + ' has points or shots that do not add up');
    });
  });
  console.log(folder + ': ' + L.LEAGUE.name + ', ' + L.TEAMS_BASE.length + ' teams, ' + Object.keys(L.GAME_STATS).length + ' box scores');
});
if (problems.length) { console.error('\nPROBLEMS\n' + problems.join('\n')); process.exit(1); }
console.log('All checks passed');
