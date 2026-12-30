import LEAGUES from './leagues.generated.js';
import APPROVE_PAGE from './approve.html';
import { readGame, matchSchedule, checkGame, boxScore, changes, cleanText } from './checks.js';
import { isOwner } from './access.js';
import { setupPublic, setupOwner } from './setup.js';

const MAX_BODY = 64 * 1024, MAX_SENDS_PER_HOUR = 60, HOUR = 3600e3;
const reply = (data, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
const fail = (error, status) => reply({ error }, status);

async function sha(text) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}
const bearer = request => (request.headers.get('Authorization') || '').replace(/^Bearer /, '');
async function readBody(request) {
  if (+request.headers.get('Content-Length') > MAX_BODY) return null;
  const text = await request.text();
  if (text.length > MAX_BODY) return null;
  try { return JSON.parse(text); } catch (e) { return null; }
}

// ── Scorers ──────────────────────────────────────────
async function send(request, env) {
  const token = bearer(request);
  const link = token && await env.DB.prepare('SELECT * FROM links WHERE token_hash = ? AND off_at IS NULL').bind(await sha(token)).first();
  if (!link || !LEAGUES[link.league]) return fail('This link is switched off.', 401);
  const raw = await readBody(request), sent = readGame(raw);
  if (!sent) return fail('This game could not be read.', 400);
  if (raw.league !== link.league) return fail('This link is for another league.', 403);

  const { key, game, swapped } = matchSchedule(LEAGUES[link.league], sent);
  const body = JSON.stringify({ ...game, swapped }), hash = await sha(body), now = Date.now();
  const mine = (await env.DB.prepare("SELECT id, status, body_hash FROM games WHERE league = ? AND device_game = ? AND status IN ('waiting','live')")
    .bind(link.league, game.gameId).all()).results;
  const waiting = mine.find(g => g.status === 'waiting'), live = mine.find(g => g.status === 'live');
  // A phone that lost signal mid-send tries again. The same game is only listed once.
  if (waiting && waiting.body_hash === hash) return reply({ ok: true, status: 'waiting' });
  const setAside = env.DB.prepare("UPDATE games SET status = 'replaced', decided_at = ? WHERE league = ? AND device_game = ? AND status = 'waiting'")
    .bind(now, link.league, game.gameId);
  if (live && live.body_hash === hash) { await setAside.run(); return reply({ ok: true, status: 'live' }); }

  const recent = await env.DB.prepare('SELECT COUNT(*) AS n FROM games WHERE link_id = ? AND sent_at > ?').bind(link.id, now - HOUR).first();
  if (recent.n >= MAX_SENDS_PER_HOUR) return fail('Too many games sent. Try again later.', 429);
  await env.DB.batch([setAside, env.DB.prepare(
    "INSERT INTO games (league, game_key, device_game, link_id, body, body_hash, status, sent_at) VALUES (?, ?, ?, ?, ?, ?, 'waiting', ?)")
    .bind(link.league, key, game.gameId, link.id, body, hash, now)]);
  return reply({ ok: true, status: 'waiting' });
}

// ── The Hub ──────────────────────────────────────────
const liveGames = async (env, league) => (await env.DB.prepare(
  "SELECT game_key, body FROM games WHERE status = 'live' AND league = ? ORDER BY id").bind(league).all())
  .results.map(r => ({ key: r.game_key, game: JSON.parse(r.body) }));

function newPlayers(league, live) {
  const found = {};
  live.forEach(({ game: g }) => [[g.homePlayers, g.homeId], [g.awayPlayers, g.awayId]].forEach(([list, team]) => list.forEach(p => {
    if (!league.players[p.pid]) found[p.pid] = { id: p.pid, name: p.name, team, teamName: league.teams[team] || team, num: p.num, fillIn: true };
  })));
  return Object.values(found);
}

// Approved games are added to the end of the league's own files as they are served.
async function hubFile(env, id, file, asset) {
  const league = LEAGUES[id];
  let live;
  try { live = await liveGames(env, id); }
  catch (e) { console.error('Hub is showing published files only', e.message); return asset; }
  const text = await asset.text();
  const data = file === 'roster.js' ? newPlayers(league, live)
    : live.map(({ key, game }) => ({ key, box: boxScore(league, key, game) }));
  const code = file === 'roster.js'
    ? data.length ? '\n' + JSON.stringify(data) + '.forEach(function(p){ if (!PLAYERS_BASE.some(function(x){ return x.id===p.id; })) PLAYERS_BASE.push(p); });\n' : ''
    : '\n' + JSON.stringify(data) + `.forEach(function(g){
  if (g.box.forfeit) delete GAME_STATS[g.key]; else GAME_STATS[g.key]=g.box;
  SCHEDULE.forEach(function(w){ if (w.week===g.box.week) w.games.forEach(function(s){
    if (s.home===g.box.home && s.away===g.box.away) { s.homeScore=g.box.homeScore; s.awayScore=g.box.awayScore; s.status='final'; s.forfeit=g.box.forfeit; }
  }); });
});\n`;
  return new Response(text.trimEnd().replace(/;?$/, ';') + code, { headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-cache' } });
}

// ── The approval list ────────────────────────────────
async function overview(env, now) {
  const open = (await env.DB.prepare(
    "SELECT g.*, l.scorer FROM games g JOIN links l ON l.id = g.link_id WHERE g.status IN ('waiting','live') ORDER BY g.sent_at, g.id").all()).results
    .filter(r => LEAGUES[r.league]).map(r => ({ ...r, game: JSON.parse(r.body) }));
  const at = r => r.league + '|' + r.game_key, liveAt = {}, copies = {};
  open.forEach(r => { if (r.status === 'live') liveAt[at(r)] = r; else copies[at(r)] = (copies[at(r)] || 0) + 1; });
  const added = r => Object.fromEntries(newPlayers(LEAGUES[r.league], open.filter(o => o.status === 'live' && o.league === r.league && o.game_key !== r.game_key)).map(p => [p.id, p]));
  const waiting = open.filter(r => r.status === 'waiting').map(r => {
    const league = LEAGUES[r.league], on = liveAt[at(r)],
      { stop, look, info, needsName } = checkGame(league, r.game_key, r.game, { now, other: !!on && on.device_game !== r.device_game, newBefore: added(r) }), box = boxScore(league, r.game_key, r.game);
    const before = on ? boxScore(league, r.game_key, on.game) : league.stats[r.game_key];
    if (copies[at(r)] > 1) look.push('This game was sent more than once by different phones. Approve one and dismiss the other.');
    if (r.game.swapped) info.push('Home and away were switched to match the schedule.');
    return {
      id: r.id, league: league.name, week: weekName(league, r.game.week), scorer: r.scorer, sentAt: r.sent_at, box, stop, look, info, needsName,
      changes: before ? changes(before, box) : null
    };
  });
  const missing = [];
  Object.entries(LEAGUES).forEach(([id, league]) => Object.entries(league.games).forEach(([key, s]) => {
    if (s.final || !s.startsAt || s.startsAt + 3 * HOUR > now) return;
    if (!copies[id + '|' + key] && !liveAt[id + '|' + key]) missing.push({ league: league.name, week: weekName(league, s.week), home: s.home, away: s.away, startsAt: s.startsAt });
  }));
  missing.sort((a, b) => a.startsAt - b.startsAt);
  return { waiting, missing };
}
const weekName = (league, week) => league.weeks[week] || 'Week ' + week;

async function list(env) {
  const now = Date.now(), { waiting, missing } = await overview(env, now);
  const decided = (await env.DB.prepare(
    "SELECT g.id, g.league, g.game_key, g.status, g.body, g.decided_at, l.scorer FROM games g JOIN links l ON l.id = g.link_id WHERE g.status IN ('live','dismissed') ORDER BY g.decided_at DESC LIMIT 20").all())
    .results.filter(r => LEAGUES[r.league]).map(r => {
      const box = boxScore(LEAGUES[r.league], r.game_key, JSON.parse(r.body));
      return { id: r.id, league: LEAGUES[r.league].name, week: weekName(LEAGUES[r.league], box.week), status: r.status, decidedAt: r.decided_at, box: { home: box.home, away: box.away, homeScore: box.homeScore, awayScore: box.awayScore, forfeit: box.forfeit } };
    });
  const links = (await env.DB.prepare('SELECT id, league, scorer, created_at FROM links WHERE off_at IS NULL ORDER BY league, scorer').all())
    .results.map(l => ({ id: l.id, scorer: l.scorer, league: LEAGUES[l.league] ? LEAGUES[l.league].name : l.league }));
  return reply({ now, waiting, missing, decided, links, leagues: Object.entries(LEAGUES).map(([id, l]) => ({ id, name: l.name })) });
}

async function decide(env, { id, action, confirmedBy }) {
  const row = Number.isInteger(id) && await env.DB.prepare('SELECT * FROM games WHERE id = ?').bind(id).first();
  if (!row || !LEAGUES[row.league]) return fail('That game was not found.', 404);
  const now = Date.now(), db = env.DB, stale = () => fail('This game changed since the list loaded. The list has been refreshed.', 409);
  let result;
  if (action === 'approve') {
    if (row.status !== 'waiting') return stale();
    const game = JSON.parse(row.body), { stop, needsName } = checkGame(LEAGUES[row.league], row.game_key, game);
    if (stop.length) return fail(stop.join(' '), 422);
    if (needsName) {
      game.confirmedBy = cleanText(confirmedBy, 60);
      if (game.confirmedBy.length < 2) return fail('Type the name of the person at the league who confirmed the official score.', 422);
    }
    const still = "EXISTS (SELECT 1 FROM games WHERE id = ? AND status = 'waiting')";
    result = await db.batch([
      db.prepare(`UPDATE games SET previous_id = (SELECT id FROM games WHERE league = ? AND game_key = ? AND status = 'live') WHERE id = ? AND status = 'waiting'`).bind(row.league, row.game_key, id),
      db.prepare(`UPDATE games SET status = 'old' WHERE league = ? AND game_key = ? AND status = 'live' AND ${still}`).bind(row.league, row.game_key, id),
      db.prepare("UPDATE games SET status = 'live', decided_at = ?, body = ? WHERE id = ? AND status = 'waiting'").bind(now, JSON.stringify(game), id)]);
  } else if (action === 'dismiss') {
    result = [await db.prepare("UPDATE games SET status = 'dismissed', decided_at = ? WHERE id = ? AND status = 'waiting'").bind(now, id).run()];
  } else if (action === 'undo') {
    if (row.status !== 'live' && row.status !== 'dismissed') return stale();
    // Back to the list, unless the scorer has already sent a newer version.
    const back = db.prepare(`UPDATE games SET decided_at = NULL, status = CASE WHEN EXISTS (SELECT 1 FROM games n WHERE n.league = games.league AND n.device_game = games.device_game AND n.status = 'waiting')
      THEN 'replaced' ELSE 'waiting' END WHERE id = ? AND status = ?`).bind(id, row.status);
    const restore = db.prepare("UPDATE games SET status = 'live' WHERE id = ? AND status = 'old' AND EXISTS (SELECT 1 FROM games WHERE id = ? AND status IN ('waiting','replaced'))").bind(row.previous_id, id);
    result = await db.batch(row.status === 'live' && row.previous_id ? [back, restore] : [back]);
    if (!result[0].meta.changes) return stale();
    return reply({ ok: true });
  } else return fail('Unknown action.', 400);
  return result[result.length - 1].meta.changes ? reply({ ok: true }) : stale();
}

async function addLink(env, { league, scorer }, origin) {
  const name = cleanText(scorer, 40);
  if (!Object.hasOwn(LEAGUES, league) || !name) return fail('Choose a league and type the scorer\'s name.', 400);
  const token = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(24)))).replace(/\+/g, '-').replace(/\//g, '_');
  await env.DB.prepare('INSERT INTO links (league, scorer, token_hash, created_at) VALUES (?, ?, ?, ?)').bind(league, name, await sha(token), Date.now()).run();
  return reply({ ok: true, url: origin + '/' + league + '/scorekeeper.html#k=' + token });
}

async function owner(request, env, url) {
  if (!await isOwner(request, env)) return new Response('This page is private.', { status: 403, headers: { 'Cache-Control': 'no-store' } });
  if (request.method === 'GET' && url.pathname === '/approve') {
    const nonce = crypto.randomUUID();
    return new Response(APPROVE_PAGE.replaceAll('NONCE', nonce), { headers: {
      'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Referrer-Policy': 'same-origin',
      'Content-Security-Policy': `default-src 'none'; script-src 'nonce-${nonce}'; style-src 'nonce-${nonce}'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'` } });
  }
  if (url.pathname.startsWith('/approve/setups')) return setupOwner(request, env, url);
  if (request.method === 'GET' && url.pathname === '/approve/list') return list(env);
  if (request.method !== 'POST') return fail('Not found.', 404);
  // Another website must not be able to press these buttons.
  if (request.headers.get('Origin') !== url.origin) return fail('Not allowed.', 403);
  const body = await readBody(request);
  if (!body) return fail('Could not read that.', 400);
  if (url.pathname === '/approve/decide') return decide(env, body);
  if (url.pathname === '/approve/add-link') return addLink(env, body, url.origin);
  if (url.pathname === '/approve/remove-link') {
    await env.DB.prepare('UPDATE links SET off_at = ? WHERE id = ? AND off_at IS NULL').bind(Date.now(), +body.id || 0).run();
    return reply({ ok: true });
  }
  return fail('Not found.', 404);
}

// Numbers only, for the dashboard's Google Sheet. No names, scores or stats.
async function counts(request, env) {
  if (!env.COUNTS_KEY || await sha(bearer(request)) !== await sha(env.COUNTS_KEY)) return fail('Not allowed.', 401);
  const now = Date.now(), { waiting, missing } = await overview(env, now);
  return reply({
    waiting: waiting.length, needsLook: waiting.filter(g => g.stop.length || g.look.length).length,
    longestWaitHours: waiting.length ? Math.floor((now - waiting[0].sentAt) / HOUR) : 0, notReceived: missing.length
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url), path = url.pathname;
    try {
      if (path === '/api/send') return request.method === 'POST' ? await send(request, env) : fail('Not found.', 404);
      if (path === '/setup' || path === '/api/setup' || path === '/api/setup/file') return await setupPublic(request, env, url);
      if (path === '/api/counts') return request.method === 'GET' ? await counts(request, env) : fail('Not found.', 404);
      if (path === '/approve' || path.startsWith('/approve/')) return await owner(request, env, url);
      if (request.method !== 'GET' && request.method !== 'HEAD') return fail('Not found.', 404);
      const [, id, file, more] = path.split('/');
      if (!Object.hasOwn(LEAGUES, id) || more !== undefined) return new Response('Not found', { status: 404 });
      if (file === undefined) return Response.redirect(url.origin + '/' + id + '/', 301);
      if (file === '') return env.ASSETS.fetch(new Request(url.origin + '/' + id + '/index.html', request));
      if (request.method === 'GET' && (file === 'stats.js' || file === 'roster.js')) {
        // No If-None-Match here: the file changes when a game is approved, even if the original has not.
        return await hubFile(env, id, file, await env.ASSETS.fetch(url.origin + path));
      }
      return env.ASSETS.fetch(request);
    } catch (e) {
      console.error(path, e.stack);
      return fail('Something went wrong. Try again.', 500);
    }
  }
};
