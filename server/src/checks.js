// Checks a sent game against the league's schedule and roster. Pure functions, no storage.
const STATS = ['pts', 'reb', 'ast', 'stl', 'blk', 'to', 'fgm', 'fga', 'tpm', 'tpa', 'ftm', 'fta'];
const isCount = n => Number.isInteger(n) && n >= 0 && n <= 300;
// The Hub writes names straight into the page, so characters that could become code are removed.
export const cleanText = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f<>&"`\\]/g, '').trim().slice(0, max);

// Returns a tidy copy of what the phone sent, or null if it is not a game at all.
export function readGame(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const idOk = v => typeof v === 'string' && /^[A-Za-z0-9-]{1,100}$/.test(v);
  const weekOk = isCount(raw.week) || (typeof raw.week === 'string' && /^[A-Za-z0-9]{1,8}$/.test(raw.week));
  if (!weekOk || !idOk(raw.gameId) || !idOk(raw.homeId) || !idOk(raw.awayId)) return null;
  if (!isCount(raw.homeScore) || !isCount(raw.awayScore)) return null;
  const side = list => {
    if (!Array.isArray(list) || list.length > 40) return null;
    const out = list.map(p => {
      if (!p || !idOk(p.pid) || !STATS.every(s => isCount(p[s]))) return null;
      const row = { pid: p.pid, name: cleanText(p.name, 60) || 'Unknown', num: cleanText(p.num, 3) || '—' };
      STATS.forEach(s => { row[s] = p[s]; });
      return row;
    });
    return out.includes(null) ? null : out;
  };
  const homePlayers = side(raw.homePlayers), awayPlayers = side(raw.awayPlayers);
  if (!homePlayers || !awayPlayers) return null;
  return {
    gameId: raw.gameId, week: raw.week, homeId: raw.homeId, awayId: raw.awayId,
    homeScore: raw.homeScore, awayScore: raw.awayScore, homePlayers, awayPlayers
  };
}

const keyOf = (week, h, a) => 'W' + week + '-' + h + '-' + a;

// Scorers can pick home and away the wrong way round. The schedule decides.
export function matchSchedule(league, g) {
  const key = keyOf(g.week, g.homeId, g.awayId), flipped = keyOf(g.week, g.awayId, g.homeId);
  if (league.games[key] || !league.games[flipped]) return { key, game: g, swapped: false };
  return {
    key: flipped, swapped: true,
    game: {
      ...g, homeId: g.awayId, awayId: g.homeId, homeScore: g.awayScore, awayScore: g.homeScore,
      homePlayers: g.awayPlayers, awayPlayers: g.homePlayers
    }
  };
}

const total = list => list.reduce((n, p) => n + p.pts, 0);

// stop: can't go on the Hub. look: Taylor should check first. info: worth knowing.
export function checkGame(league, key, g) {
  const stop = [], look = [], info = [], slot = league.games[key];
  const home = league.teams[g.homeId], away = league.teams[g.awayId];
  if (!slot) stop.push('This game is not on the schedule.');
  if (g.homeScore === g.awayScore) stop.push('The final score is a tie.');
  const seen = {};
  [[g.homePlayers, g.homeId], [g.awayPlayers, g.awayId]].forEach(([list, team]) => list.forEach(p => {
    if (seen[p.pid]) stop.push(p.name + ' is listed twice.');
    seen[p.pid] = true;
    if (p.pts !== 2 * p.fgm + p.tpm + p.ftm || p.fgm > p.fga || p.tpm > p.tpa || p.ftm > p.fta || p.tpm > p.fgm || p.tpa > p.fga)
      stop.push(p.name + ': points and shots do not add up.');
    const known = league.players[p.pid];
    if (!known) info.push('New player: ' + p.name + ' #' + p.num + ' (' + (league.teams[team] || team) + ').');
    else if (known.team !== team) look.push(known.name + ' is on another team\'s roster.');
  }));
  [[home, g.homePlayers, g.homeScore], [away, g.awayPlayers, g.awayScore]].forEach(([name, list, score]) => {
    const box = total(list);
    if (!list.length) look.push((name || 'One team') + ' has no player stats.');
    else if (box !== score) look.push((name || 'One team') + ': player points add up to ' + box + ', final score says ' + score + '.');
  });
  return { stop, look, info };
}

// The box score exactly as the Hub's stats.js expects it.
export function boxScore(league, key, g) {
  const slot = league.games[key], bh = total(g.homePlayers), ba = total(g.awayPlayers);
  const rows = list => list.map(({ pid, name, num, ...stats }) =>
    ({ pid, name: league.players[pid] ? league.players[pid].name : name, num, ...stats }));
  return {
    week: g.week, date: slot ? slot.date : '',
    home: league.teams[g.homeId] || g.homeId, homeId: g.homeId, homeScore: g.homeScore,
    away: league.teams[g.awayId] || g.awayId, awayId: g.awayId, awayScore: g.awayScore,
    ...(bh !== g.homeScore || ba !== g.awayScore ? { needsReview: true, boxHome: bh, boxAway: ba } : {}),
    homePlayers: rows(g.homePlayers), awayPlayers: rows(g.awayPlayers)
  };
}

// Plain list of what a correction changes.
export function changes(before, after) {
  const out = [], label = { pts: 'points', reb: 'rebounds', ast: 'assists', stl: 'steals', blk: 'blocks', to: 'turnovers', fgm: 'shots made', fga: 'shots taken', tpm: 'threes made', tpa: 'threes taken', ftm: 'free throws made', fta: 'free throws taken' };
  if (before.homeScore !== after.homeScore || before.awayScore !== after.awayScore)
    out.push('Final score: ' + before.homeScore + '–' + before.awayScore + ' to ' + after.homeScore + '–' + after.awayScore);
  const all = g => Object.fromEntries(g.homePlayers.concat(g.awayPlayers).map(p => [p.pid, p]));
  const a = all(before), b = all(after);
  Object.values(b).forEach(p => {
    if (!a[p.pid]) return out.push(p.name + ': added, ' + p.pts + ' points');
    const diff = STATS.filter(s => (a[p.pid][s] || 0) !== p[s]).map(s => label[s] + ' ' + (a[p.pid][s] || 0) + ' to ' + p[s]);
    if (diff.length) out.push(p.name + ': ' + diff.join(', '));
  });
  Object.values(a).forEach(p => { if (!b[p.pid]) out.push(p.name + ': removed'); });
  return out;
}
