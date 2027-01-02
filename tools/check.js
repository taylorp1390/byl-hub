// Checks every league before publishing. Run: node tools/check.js
// The main folder and each subfolder with a league.js count as a league, plus the test site's made-up ones.
// Problems stop a release. "Look at" lines don't, because a league can have a good reason for them.
const fs = require('fs'), path = require('path'), vm = require('vm');
const { likelySame } = require('./names.js'), { leagues } = require('./leagues.js'), { SIZES, manifest } = require('./icons.js');
const root = path.join(__dirname, '..');
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// The heading fonts are listed in the Hub, so this reads them from there.
const FONTS = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').match(/const FONTS = \{([\s\S]*?)\n\};/)[1].matchAll(/^ {2}(\w+):/gm)].map(m => m[1]);

const load = code => vm.runInNewContext(code + '\n;({LEAGUE, SCHEDULE, TEAMS_BASE, PLAYERS_BASE, LEAGUE_LOGO, TEAM_LOGOS, GAME_STATS})');

// What is wrong with a date like "Tue, Jan 5, 2027", or null.
function dateProblem(text) {
  const d = /^(\w{3}), (\w{3}) (\d{1,2}), (\d{4})$/.exec(text || '');
  if (!d) return 'date "' + text + '" should look like "Tue, Jan 5, 2027"';
  const month = MONTHS.indexOf(d[2]), real = new Date(Date.UTC(+d[4], month, +d[3]));
  if (month < 0 || real.getUTCMonth() !== month || real.getUTCDate() !== +d[3]) return 'date "' + text + '" does not exist';
  if (DAYS[real.getUTCDay()] !== d[1]) return 'date "' + text + '" is a ' + DAYS[real.getUTCDay()];
  return null;
}

function checkLeague(L) {
  const problems = [], look = [], bad = m => problems.push(m), warn = m => look.push(m);
  const teams = {}, players = {}, rules = L.LEAGUE.rules;
  if (rules.tiebreak && !['head to head', 'point difference'].includes(rules.tiebreak)) bad('rules.tiebreak must be "head to head" or "point difference"');
  if (rules.forfeitPoints !== undefined && !(Number.isInteger(rules.forfeitPoints) && rules.forfeitPoints >= 0)) bad('rules.forfeitPoints must be 0 or more');

  if (L.LEAGUE.font !== undefined && !FONTS.includes(L.LEAGUE.font)) bad('font must be one of: ' + FONTS.join(', '));
  Object.entries(L.LEAGUE.colors).forEach(([name, c]) => { if (!/^#[0-9a-f]{6}$/i.test(c)) bad('color ' + name + ' should look like "#1F7BFF"'); });

  L.TEAMS_BASE.forEach(t => { if (teams[t.name]) bad('two teams are named ' + t.name); teams[t.name] = t.id; });
  const teamIds = Object.values(teams);
  L.PLAYERS_BASE.forEach((p, i) => {
    if (players[p.id]) bad('player id ' + p.id + ' is used twice');
    if (teams[p.teamName] !== p.team) bad(p.name + ': team and teamName do not match a team');
    players[p.id] = p;
    L.PLAYERS_BASE.slice(0, i).filter(q => q.team === p.team).forEach(q => {
      if (!p.fillIn && !q.fillIn && p.num === q.num && p.num !== '—') warn(p.teamName + ': ' + q.name + ' and ' + p.name + ' both have #' + p.num);
      if (likelySame(p.name, q.name)) warn(p.teamName + ': ' + q.name + ' and ' + p.name + ' may be the same person');
    });
  });
  // These files are public, so contact details must never be in them.
  const hidden = JSON.stringify([L.TEAMS_BASE, L.PLAYERS_BASE, L.GAME_STATS]);
  if (/[^\s"@]+@[^\s"@]+\.[a-z]{2,}/i.test(hidden) || /"(e-?mail|phone)":/i.test(hidden)) bad('roster.js or stats.js has an email or phone number. Keep those in the private player list');
  Object.keys(L.TEAM_LOGOS).forEach(id => { if (!teamIds.includes(id)) bad('logo for unknown team ' + id); });

  const games = {}, weeks = {}, courts = {}, busy = {};
  L.SCHEDULE.forEach(w => {
    if (weeks[w.week]) bad('round ' + w.week + ' is listed twice');
    weeks[w.week] = true;
    const wrong = dateProblem(w.date); if (wrong) bad(w.label + ': ' + wrong);
    w.games.forEach(g => {
      const h = teams[g.home], a = teams[g.away], name = w.label + ', ' + g.home + ' vs ' + g.away, date = g.date || w.date;
      const off = g.date && dateProblem(g.date); if (off) bad(name + ': ' + off);
      if (typeof w.week === 'number' && (!h || !a)) bad('week ' + w.week + ': unknown team in ' + g.home + ' vs ' + g.away);
      if (h && h === a) bad(name + ': a team is playing itself');
      if (!/^(1[0-2]|[1-9]):[0-5]\d [AP]M$/.test(g.time)) bad(name + ': time "' + g.time + '" should look like "7:00 PM"');
      const when = date + ', ' + g.time, court = when + '|' + g.court;
      if (g.court && courts[court]) bad(name + ': ' + g.court + ' already has ' + courts[court] + ' at ' + when);
      courts[court] = g.home + ' vs ' + g.away;
      [[h, g.home], [a, g.away]].forEach(([id, team]) => {
        if (!id) return;
        if (busy[when + '|' + id]) bad(name + ': ' + team + ' has two games at ' + when);
        busy[when + '|' + id] = true;
      });
      if (g.forfeit && (g.status !== 'final' || !['home', 'away'].includes(g.forfeit))) bad(name + ': a forfeit is "home" or "away", with status "final"');
      if (g.status === 'final') {
        if (!h || !a) bad(w.label + ': a final game needs real team names');
        if (typeof g.homeScore !== 'number' || typeof g.awayScore !== 'number') bad(w.label + ': final without scores, ' + g.home + ' vs ' + g.away);
        else if (g.homeScore === g.awayScore && !g.forfeit) bad(w.label + ': tied final, ' + g.home + ' vs ' + g.away);
      } else if (g.homeScore !== null || g.awayScore !== null) bad(name + ': has a score but is not final');
      if (h && a) {
        const key = 'W' + w.week + '-' + h + '-' + a;
        if (games[key] || games['W' + w.week + '-' + a + '-' + h]) bad(name + ': listed twice in the same week');
        games[key] = g; g.playedOn = date;
      }
    });
  });

  Object.entries(L.GAME_STATS).forEach(([key, s]) => {
    const g = games[key];
    if (!g) return bad('box score ' + key + ' does not match a scheduled game (check home and away)');
    if (key !== 'W' + s.week + '-' + s.homeId + '-' + s.awayId) bad(key + ': key does not match its week and teams');
    if (g.forfeit) bad(key + ': a forfeited game has a box score');
    if (g.homeScore !== s.homeScore || g.awayScore !== s.awayScore) bad(key + ': scores differ from the schedule');
    if (s.date !== g.playedOn) bad(key + ': box score says ' + s.date + ', the schedule says ' + g.playedOn);
    [[s.home, s.homePlayers, s.homeScore], [s.away, s.awayPlayers, s.awayScore]].forEach(([team, list, score]) => {
      const box = list.reduce((n, p) => n + p.pts, 0), seen = {}, nums = {};
      if (box !== score) warn(key + ': ' + team + ' player points add up to ' + box + ', the final says ' + score);
      list.forEach(p => {
        if (seen[p.pid]) bad(key + ': ' + p.name + ' is listed twice');
        seen[p.pid] = true;
        if (p.num !== '—' && nums[p.num]) warn(key + ': ' + nums[p.num] + ' and ' + p.name + ' both wore #' + p.num);
        nums[p.num] = p.name;
        if (!players[p.pid]) bad(key + ': ' + p.name + ' (' + p.pid + ') is not in roster.js');
        if (p.pts !== 2 * p.fgm + p.tpm + p.ftm || p.fgm > p.fga || p.tpm > p.tpa || p.ftm > p.fta || p.tpm > p.fgm)
          bad(key + ': ' + p.name + ' has points or shots that do not add up');
      });
    });
  });
  return { problems, look };
}

// The files themselves: every league folder must hold the current copy of the shared pages.
function checkFiles(dir, L) {
  const problems = [], withoutTitle = f => fs.readFileSync(f, 'utf8').replace(/<title>.*<\/title>/, '');
  if (fs.readFileSync(path.join(dir, 'sw.js'), 'utf8') !== fs.readFileSync(path.join(root, 'sw.js'), 'utf8')) problems.push('sw.js differs from the main copy');
  ['index.html', 'scorekeeper.html'].forEach(f => {
    if (withoutTitle(path.join(dir, f)) !== withoutTitle(path.join(root, f))) problems.push(f + ' differs from the main copy');
  });
  if (!fs.readFileSync(path.join(dir, 'index.html'), 'utf8').includes('<title>' + L.LEAGUE.name)) problems.push('index.html <title> does not start with the league name');
  return problems;
}

// The Home Screen icon must match the league's current name, colors and logo.
function checkIcon(dir, L) {
  const has = f => fs.existsSync(path.join(dir, f)), file = path.join(dir, 'app.webmanifest');
  const ok = SIZES.every(n => has('icon-' + n + '.png')) && has('app.webmanifest') && fs.readFileSync(file, 'utf8') === manifest(L.LEAGUE, L.LEAGUE_LOGO);
  return ok ? [] : ['the Home Screen icon is missing or out of date (run node tools/icons.js)'];
}

function main() {
  const ids = {}; let failed = false;
  const report = (where, L, extra) => {
    const { problems, look } = checkLeague(L); problems.push(...extra);
    if (ids[L.LEAGUE.id]) problems.push('league id "' + L.LEAGUE.id + '" is already used by ' + ids[L.LEAGUE.id]);
    ids[L.LEAGUE.id] = where;
    console.log(where + ': ' + L.LEAGUE.name + ', ' + L.TEAMS_BASE.length + ' teams, ' + Object.keys(L.GAME_STATS).length + ' box scores');
    look.forEach(m => console.log('  Look at: ' + m));
    problems.forEach(m => console.error('  PROBLEM: ' + m));
    if (problems.length) failed = true;
  };
  leagues().forEach(({ dir, files, own }) => {
    const L = load(Object.values(files).join('\n')), at = path.join(root, dir);
    report(dir, L, [...(own ? checkFiles(at, L) : []), ...checkIcon(at, L)]);
  });
  if (failed) { console.error('\nFix the problems before publishing.'); process.exit(1); }
  console.log('All checks passed');
}
module.exports = { checkLeague, dateProblem, load };
if (require.main === module) main();
