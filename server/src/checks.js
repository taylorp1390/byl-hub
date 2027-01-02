// Checks a sent game against the league's schedule and roster. Pure functions, no storage.
import { likelySame } from '../../tools/names.js';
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
      if (p.isNew === true) row.isNew = true;
      return row;
    });
    return out.includes(null) ? null : out;
  };
  const base = { gameId: raw.gameId, week: raw.week, homeId: raw.homeId, awayId: raw.awayId };
  // A forfeit has a winner and no stats, so anything else the phone sent is left out.
  if (raw.forfeit === 'home' || raw.forfeit === 'away') return { ...base, forfeit: raw.forfeit, homeScore: 0, awayScore: 0, homePlayers: [], awayPlayers: [] };
  const homePlayers = side(raw.homePlayers), awayPlayers = side(raw.awayPlayers), confirmedBy = cleanText(raw.confirmedBy, 60);
  if (!homePlayers || !awayPlayers) return null;
  return { ...base, homeScore: raw.homeScore, awayScore: raw.awayScore, homePlayers, awayPlayers, ...(confirmedBy ? { confirmedBy } : {}) };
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
      homePlayers: g.awayPlayers, awayPlayers: g.homePlayers,
      ...(g.forfeit ? { forfeit: g.forfeit === 'home' ? 'away' : 'home' } : {})
    }
  };
}

const total = list => list.reduce((n, p) => n + p.pts, 0);

// Points for each side as the Hub shows them. Leagues choose what a forfeit is worth, usually nothing.
function finalScore(league, g) {
  const won = league.forfeitPoints || 0;
  return g.forfeit ? { homeScore: g.forfeit === 'home' ? 0 : won, awayScore: g.forfeit === 'away' ? 0 : won } : { homeScore: g.homeScore, awayScore: g.awayScore };
}

// stop: can't go on the Hub. look: the owner should check first. info: worth knowing.
// needsName: the final differs from the box score and nobody at the league is named as confirming it.
// newBefore holds players that approved games added. now is the time, and other is true when another phone's version of this game is on the Hub.
export function checkGame(league, key, g, { now = 0, other = false, newBefore = {} } = {}) {
  const stop = [], look = [], info = [], slot = league.games[key];
  if (slot && now && slot.startsAt && slot.startsAt > now) look.push('This game is not scheduled until ' + slot.date + '.');
  if (other) look.push('This game is already final on the Hub, from another phone. Approving replaces it.');
  else if (slot && slot.final) look.push('This game was already final on the Hub. Approving replaces it.');
  const home = league.teams[g.homeId], away = league.teams[g.awayId];
  if (!slot) stop.push('This game is not on the schedule.');
  if (g.forfeit) {
    look.push((g.forfeit === 'home' ? home : away) + ' forfeited. Check with the league before approving.');
    return { stop, look, info, needsName: false };
  }
  if (g.homeScore === g.awayScore) stop.push('The final score is a tie.');
  const seen = {};
  [[g.homePlayers, g.homeId], [g.awayPlayers, g.awayId]].forEach(([list, team]) => list.forEach((p, i) => {
    list.slice(0, i).forEach(q => {
      if (p.num !== '—' && p.num === q.num) look.push(q.name + ' and ' + p.name + ' both have #' + p.num + ' for ' + (league.teams[team] || team) + '.');
    });
    if (seen[p.pid]) stop.push(p.name + ' is listed twice.');
    seen[p.pid] = true;
    if (p.pts !== 2 * p.fgm + p.tpm + p.ftm || p.fgm > p.fga || p.tpm > p.tpa || p.ftm > p.fta || p.tpm > p.fgm || p.tpa > p.fga)
      stop.push(p.name + ': points and shots do not add up.');
    const known = league.players[p.pid];
    // Older copies of the Scorekeeper build a new player's id from the name, so two people can end up with one.
    // A random id (p-...) is only used again when the scorer picked that person.
    const earlier = p.isNew && !/^p-[a-z0-9]{12}$/.test(p.pid) && (known || newBefore[p.pid]);
    if (earlier) look.push(p.name + ' #' + p.num + ' was typed in and shares a record with ' + earlier.name + ' #' + earlier.num + '. Make sure they are the same person before approving.');
    if (!known && !newBefore[p.pid]) {
      info.push('New player: ' + p.name + ' #' + p.num + ' (' + (league.teams[team] || team) + ').');
      const alike = Object.entries({ ...league.players, ...newBefore }).filter(([, k]) => k.team === team && likelySame(k.name, p.name)).map(([, k]) => k.name)
        .concat(list.filter(q => q !== p && !league.players[q.pid] && list.indexOf(q) < i && likelySame(q.name, p.name)).map(q => q.name));
      if (alike.length) look.push(p.name + ' was added as a new player but may be ' + alike.join(' or ') + '. Approving gives them separate stats.');
    }
    else if ((known || newBefore[p.pid]).team !== team) look.push((known || newBefore[p.pid]).name + ' is on another team\'s roster.');
  }));
  let differs = false;
  [[home, g.homePlayers, g.homeScore], [away, g.awayPlayers, g.awayScore]].forEach(([name, list, score]) => {
    const box = total(list); if (box !== score) differs = true;
    if (!list.length) look.push((name || 'One team') + ' has no player stats.');
    else if (box !== score) look.push((name || 'One team') + ': player points add up to ' + box + ', final score says ' + score + '.');
  });
  if (differs && g.confirmedBy) info.push('Official score confirmed by ' + g.confirmedBy + '.');
  return { stop, look, info, needsName: differs && !g.confirmedBy };
}

// The box score exactly as the Hub's stats.js expects it.
export function boxScore(league, key, g) {
  const slot = league.games[key], score = finalScore(league, g), bh = total(g.homePlayers), ba = total(g.awayPlayers);
  const rows = list => list.map(({ pid, name, num, isNew, ...stats }) =>
    ({ pid, name: league.players[pid] ? league.players[pid].name : name, num, ...stats }));
  return {
    week: g.week, date: slot ? slot.date : '',
    home: league.teams[g.homeId] || g.homeId, homeId: g.homeId, homeScore: score.homeScore,
    away: league.teams[g.awayId] || g.awayId, awayId: g.awayId, awayScore: score.awayScore,
    ...(g.forfeit ? { forfeit: g.forfeit } : bh !== g.homeScore || ba !== g.awayScore ? { needsReview: true, boxHome: bh, boxAway: ba } : {}),
    homePlayers: rows(g.homePlayers), awayPlayers: rows(g.awayPlayers)
  };
}

// Plain list of what a correction changes.
export function changes(before, after) {
  const out = [], label = { pts: 'points', reb: 'rebounds', ast: 'assists', stl: 'steals', blk: 'blocks', to: 'turnovers', fgm: 'shots made', fga: 'shots taken', tpm: 'threes made', tpa: 'threes taken', ftm: 'free throws made', fta: 'free throws taken' };
  const result = g => g.forfeit ? 'forfeit by ' + (g.forfeit === 'home' ? g.home : g.away) : g.homeScore + '–' + g.awayScore;
  if ((before.forfeit || after.forfeit) && before.forfeit !== after.forfeit) out.push('Result: ' + result(before) + ' to ' + result(after));
  else if (before.homeScore !== after.homeScore || before.awayScore !== after.awayScore)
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
