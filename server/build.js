// Gathers the leagues for the test site. Run: node build.js
// Only the leagues listed here are published. Everything comes out in public/ and src/leagues.generated.js.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), out = path.join(__dirname, 'public');
const { borrowed } = require('../tools/leagues.js'), { SIZES } = require('../tools/icons.js');
const FILES = ['index.html', 'scorekeeper.html', 'sw.js', 'league.js', 'roster.js', 'logos.js', 'stats.js'];
const ICONS = ['app.webmanifest', ...SIZES.map(n => 'icon-' + n + '.png')];
const SITES = [
  { from: 'demo' },
  // The demo's teams with its own schedule and no results yet.
  { from: 'demo', settings: 'server/practice' },
  // The demo's results in another league's colors and font.
  { from: 'demo', settings: 'server/parkside' }
];

// "Tue, Jan 5, 2027" and "7:00 PM" in the league's time zone, as a moment in time.
function startsAt(date, time, zone) {
  const d = /(\w{3}) (\d+), (\d{4})$/.exec(date), t = /^(\d+):(\d\d) ([AP])M$/.exec(time || '');
  if (!d) return null;
  const month = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].indexOf(d[1]);
  if (month < 0) return null;
  const hour = t ? (+t[1] % 12) + (t[3] === 'P' ? 12 : 0) : 23, wall = Date.UTC(+d[3], month, +d[2], hour, t ? +t[2] : 0);
  const shown = ms => { const p = {}; new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year:'numeric', month:'numeric', day:'numeric', hour:'numeric', minute:'numeric' })
    .formatToParts(ms).forEach(x => { p[x.type] = +x.value; }); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute); };
  let guess = wall; for (let i = 0; i < 2; i++) guess += wall - shown(guess);
  return guess;
}

fs.rmSync(out, { recursive: true, force: true });
const leagues = {};
SITES.forEach(site => {
  const src = {};
  FILES.forEach(f => { src[f] = fs.readFileSync(path.join(root, site.from, f), 'utf8'); });
  if (site.settings) Object.assign(src, borrowed(site.settings).files);
  const L = vm.runInNewContext(['league.js', 'roster.js', 'stats.js'].map(f => src[f]).join('\n') + '\n;({LEAGUE, SCHEDULE, TEAMS_BASE, PLAYERS_BASE, GAME_STATS})');
  const id = L.LEAGUE.id;
  if (!/^[a-z0-9-]+$/.test(id) || ['api', 'approve', 'setup'].includes(id) || leagues[id]) throw new Error('Bad or repeated league id: ' + id);
  src['index.html'] = src['index.html'].replace(/<title>.*<\/title>/, '<title>' + L.LEAGUE.name + '</title>');
  src['scorekeeper.html'] = src['scorekeeper.html'].replace(/<title>.*<\/title>/, '<title>' + L.LEAGUE.name + ' Scorekeeper</title>');
  const ids = {}, games = {}, weeks = {};
  L.TEAMS_BASE.forEach(t => { ids[t.name] = t.id; });
  L.SCHEDULE.forEach(w => {
    weeks[w.week] = typeof w.week === 'number' ? 'Week ' + w.week : w.label.replace(/^[^A-Za-z0-9]+/, '');
    w.games.forEach(g => {
      if (!ids[g.home] || !ids[g.away]) return; // playoff places not decided yet
      games['W' + w.week + '-' + ids[g.home] + '-' + ids[g.away]] = {
        week: w.week, date: g.date || w.date, home: g.home, away: g.away, final: g.status !== 'upcoming',
        startsAt: startsAt(g.date || w.date, g.time, L.LEAGUE.timeZone || 'America/New_York')
      };
    });
  });
  leagues[id] = {
    name: L.LEAGUE.name, weeks, games, forfeitPoints: L.LEAGUE.rules.forfeitPoints || 0, stats: L.GAME_STATS,
    teams: Object.fromEntries(L.TEAMS_BASE.map(t => [t.id, t.name])),
    players: Object.fromEntries(L.PLAYERS_BASE.map(p => [p.id, { name: p.name, team: p.team, num: p.num }]))
  };
  fs.mkdirSync(path.join(out, id), { recursive: true });
  FILES.forEach(f => fs.writeFileSync(path.join(out, id, f), src[f]));
  ICONS.forEach(f => fs.copyFileSync(path.join(root, site.settings || site.from, f), path.join(out, id, f)));
});
fs.writeFileSync(path.join(__dirname, 'src/leagues.generated.js'), '// Made by build.js. Do not edit.\nexport default ' + JSON.stringify(leagues) + ';\n');
console.log('Built: ' + Object.values(leagues).map(l => l.name).join(', '));
