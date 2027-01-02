// Every league in this repository, and where its files and Home Screen icon are kept.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const read = (...p) => fs.readFileSync(path.join(root, ...p), 'utf8');

// The main folder and each subfolder with a league.js, then the test site's two made-up leagues,
// which borrow the demo's teams.
function leagues() {
  const own = ['.'].concat(fs.readdirSync(root).filter(d => fs.existsSync(path.join(root, d, 'league.js'))))
    .map(dir => ({ dir, files: Object.fromEntries(['league.js', 'roster.js', 'logos.js', 'stats.js'].map(f => [f, read(dir, f)])), own: true }));
  return own.concat(borrowed('server/practice'), borrowed('server/parkside'));
}

// practice has its own schedule and no results yet. parkside has its own look and no logo.
function borrowed(dir) {
  const files = Object.fromEntries(['roster.js', 'logos.js', 'stats.js'].map(f => [f, read('demo', f)]));
  files['league.js'] = read(dir, 'league.js');
  if (dir === 'server/practice') files['stats.js'] = 'const GAME_STATS = {};\n';
  else {
    files['league.js'] += '\n' + read('demo', 'league.js').replace(/^[\s\S]*?\n(?=const SCHEDULE)/, '');
    files['logos.js'] = files['logos.js'].replace(/const LEAGUE_LOGO = ".*";/, 'const LEAGUE_LOGO = "";');
  }
  return { dir, files, own: false };
}
module.exports = { root, leagues, borrowed };
