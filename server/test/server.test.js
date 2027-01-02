const test = require('node:test'), assert = require('node:assert'), vm = require('vm');
const { start, pass, other } = require('./site.js');

const row = (pid, name, made, o = {}) => ({ pid, name, num: '1', pts: made * 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, fgm: made, fga: made + 1, tpm: 0, tpa: 0, ftm: 0, fta: 0, ...o });
const game = (o = {}) => ({ league: 'practice', gameId: 'phone1', week: 1, homeId: 'harborhawks', awayId: 'backdoorcuts', homeScore: 40, awayScore: 30,
  homePlayers: [row('d1', 'Marcus Ellery', 20)], awayPlayers: [row('d41', 'x', 15)], ...o });
let site, key, cuts;
const post = async (g, k = key) => { const r = await fetch(site.url + '/api/send', { method: 'POST', body: typeof g === 'string' ? g : JSON.stringify(g), headers: { Authorization: 'Bearer ' + k } }); return { status: r.status, data: await r.json() }; };
const list = async () => (await site.owner('/list')).data;
const decide = (id, action, confirmedBy) => site.owner('/decide', { id, action, confirmedBy });
const flagged = async () => (await list()).waiting[0];
const text = async p => (await fetch(site.url + p)).text();
async function hub(league) {
  const code = (await Promise.all(['league', 'roster', 'logos', 'stats'].map(f => text(`/${league}/${f}.js`)))).join('\n');
  return vm.runInNewContext(code + '\n;({SCHEDULE, PLAYERS_BASE, GAME_STATS})');
}
const slot = h => h.SCHEDULE[0].games[0];

test.before(async () => {
  site = await start({ now: Date.parse('2027-01-05T21:00:00-05:00') }); // the first practice game has been played
  key = (await site.link('practice', 'Jo Scorer')).split('#k=')[1];
  cuts = (await hub('practice')).PLAYERS_BASE.find(p => p.team === 'backdoorcuts');
});
test.after(() => site.mf.dispose());
test.beforeEach(() => site.db.prepare('DELETE FROM games').run());
const ok = (o = {}) => game({ awayPlayers: [row(cuts.id, cuts.name, 15)], ...o });

test('a game goes to the list, then to its own league\'s Hub only after approval', async () => {
  const demoBefore = await text('/demo/stats.js');
  assert.equal((await post(ok())).status, 200);
  assert.equal(slot(await hub('practice')).status, 'upcoming');
  let l = await list();
  assert.equal(l.waiting.length, 1); assert.equal(l.waiting[0].scorer, 'Jo Scorer');
  assert.deepEqual([l.waiting[0].stop, l.waiting[0].look, l.waiting[0].info, l.waiting[0].changes], [[], [], [], null]);
  assert.equal((await decide(l.waiting[0].id, 'approve')).status, 200);
  const h = await hub('practice');
  assert.deepEqual([slot(h).homeScore, slot(h).awayScore, slot(h).status], [40, 30, 'final']);
  assert.equal(h.GAME_STATS['W1-harborhawks-backdoorcuts'].homePlayers[0].pts, 40);
  assert.equal(await text('/demo/stats.js'), demoBefore);
  assert.equal((await list()).waiting.length, 0);
});

test('sending twice lists one game, also when both arrive together', async () => {
  await Promise.all([post(ok()), post(ok()), post(ok())]); await post(ok());
  assert.equal((await list()).waiting.length, 1);
});

test('a correction shows what changed, waits for approval, and can be undone', async () => {
  await post(ok()); await decide((await list()).waiting[0].id, 'approve');
  await post(ok({ homeScore: 42, homePlayers: [row('d1', 'Marcus Ellery', 21)] }));
  assert.equal(slot(await hub('practice')).homeScore, 40);
  const w = (await list()).waiting[0];
  assert.deepEqual(w.changes, ['Final score: 40–30 to 42–30', 'Marcus Ellery: points 40 to 42, shots made 20 to 21, shots taken 21 to 22']);
  await decide(w.id, 'approve');
  assert.equal(slot(await hub('practice')).homeScore, 42);
  assert.equal((await decide(w.id, 'undo')).status, 200);
  assert.equal(slot(await hub('practice')).homeScore, 40);
  assert.equal((await list()).waiting[0].id, w.id);
  // Undoing the first approval as well takes the game off the Hub.
  await decide((await list()).decided[0].id, 'undo');
  assert.equal(slot(await hub('practice')).homeScore, null);
});

test('a newer version replaces the one still waiting, and an old button press is refused', async () => {
  await post(ok()); const first = (await list()).waiting[0].id;
  await post(ok({ homeScore: 42, homePlayers: [row('d1', 'Marcus Ellery', 21)] }));
  const l = await list(); assert.equal(l.waiting.length, 1); assert.equal(l.waiting[0].box.homeScore, 42);
  assert.equal((await decide(first, 'approve')).status, 409);
  assert.equal(slot(await hub('practice')).homeScore, null);
});

test('home and away picked the wrong way round is put right', async () => {
  const g = ok(); await post({ ...g, homeId: g.awayId, awayId: g.homeId, homeScore: 30, awayScore: 40, homePlayers: g.awayPlayers, awayPlayers: g.homePlayers });
  const w = (await list()).waiting[0];
  assert.deepEqual([w.box.home, w.box.homeScore, w.box.homePlayers[0].name], ['Harbor Hawks', 40, 'Marcus Ellery']);
  assert.match(w.info.join(), /switched/);
});

test('problems are flagged, and broken games cannot be approved', async () => {
  await post(ok({ homeScore: 41 })); let w = (await list()).waiting[0];
  assert.match(w.look.join(), /add up to 40, final score says 41/);
  await decide(w.id, 'approve', 'Pat, league director');
  assert.equal((await hub('practice')).GAME_STATS['W1-harborhawks-backdoorcuts'].needsReview, true);
  for (const [bad, why] of [[{ gameId: 'a', week: 2 }, /not on the schedule/], [{ gameId: 'b', homeScore: 30 }, /tie/], [{ gameId: 'c', homePlayers: [row('d1', 'M', 20, { pts: 41 })] }, /do not add up/]]) {
    await post(ok(bad)); w = (await list()).waiting.find(g => g.stop.some(s => why.test(s)));
    assert.ok(w, String(why)); assert.equal((await decide(w.id, 'approve')).status, 422);
  }
});

test('the same game from two phones shows both', async () => {
  await post(ok()); await post(ok({ gameId: 'phone2' }));
  const l = await list(); assert.equal(l.waiting.length, 2); assert.ok(l.waiting.every(g => /more than once/.test(g.look.join())));
  await decide(l.waiting[0].id, 'approve');
  assert.equal((await list()).waiting[0].changes.length, 0);
  await decide(l.waiting[1].id, 'dismiss'); assert.equal((await list()).waiting.length, 0);
  await decide(l.waiting[1].id, 'undo'); assert.equal((await list()).waiting.length, 1);
});

test('new players join the Scorekeeper as fill-ins, and names cannot carry code', async () => {
  await post(ok({ homePlayers: [row('d1', 'M', 10), row('harborhawks-new', '<img src=x onerror=alert(1)>O\'Neil</script>', 10)] }));
  await decide((await list()).waiting[0].id, 'approve');
  const p = (await hub('practice')).PLAYERS_BASE.find(x => x.id === 'harborhawks-new');
  assert.equal(p.fillIn, true); assert.equal(p.team, 'harborhawks'); assert.doesNotMatch(p.name, /[<>"&]/); assert.match(p.name, /O'Neil/);
  assert.equal((await post(ok({ homePlayers: [row("x');alert(1)//", 'M', 20)] }))).status, 400);
});

test('scorer links only work for their own league, and stop when switched off', async () => {
  assert.equal((await post(ok({ league: 'demo' }))).status, 403);
  assert.equal((await post(ok(), 'wrong')).status, 401); assert.equal((await post(ok(), '')).status, 401);
  assert.equal((await post('{nope')).status, 400); assert.equal((await post('"' + 'x'.repeat(70000) + '"')).status, 400);
  const k = (await site.link('practice', 'Temp')).split('#k=')[1];
  assert.equal((await post(ok(), k)).status, 200);
  await site.owner('/remove-link', { id: (await list()).links.find(l => l.scorer === 'Temp').id });
  assert.equal((await post(ok({ gameId: 'z' }), k)).status, 401);
  assert.equal((await list()).waiting.length, 1);
  assert.equal((await site.owner('/add-link', { league: 'toString', scorer: 'x' })).status, 400);
  assert.ok(!JSON.stringify((await site.db.prepare('SELECT * FROM links').all()).results).includes(k));
});

test('only the owner can open the list', async () => {
  const get = (h, p = '/approve/list') => fetch(site.url + p, { headers: h }).then(r => r.status), H = 'Cf-Access-Jwt-Assertion';
  assert.equal(await get({}), 403); assert.equal(await get({}, '/approve'), 403); assert.equal(await get({ [H]: pass() }), 200);
  for (const bad of [pass({ email: 'someone@example.com' }), pass({ aud: ['other'] }), pass({ exp: 1 }), pass({ iss: 'https://evil.cloudflareaccess.com' }), pass({}, { key: other.privateKey }), pass({}, { alg: 'none' }), 'a.b.c'])
    assert.equal(await get({ [H]: bad }), 403);
  assert.equal((await site.owner('/decide', { id: 1, action: 'approve' }, { Origin: 'https://evil.example' })).status, 403);
});

test('counts need the key and hold numbers only', async () => {
  await post(ok({ homeScore: 41 }));
  assert.equal((await fetch(site.url + '/api/counts')).status, 401);
  const r = await fetch(site.url + '/api/counts', { headers: { Authorization: 'Bearer count-secret' } });
  assert.deepEqual(await r.json(), { waiting: 1, needsLook: 1, longestWaitHours: 0, notReceived: 0 });
});

test('games that were played but never sent are listed three hours after tip-off', async () => {
  const at = async iso => { const s = await start({ now: Date.parse(iso) }); const d = (await s.owner('/list')).data.missing.map(m => m.home); await s.mf.dispose(); return d; };
  assert.deepEqual(await at('2027-01-05T21:59:00-05:00'), []);
  assert.deepEqual(await at('2027-01-05T22:01:00-05:00'), ['Harbor Hawks']);
  assert.equal((await at('2027-02-01T00:00:00-05:00')).length, 6);
});

test('pages are served, and server files and other folders are not', async () => {
  const status = async p => (await fetch(site.url + p, { redirect: 'manual' })).status;
  for (const p of ['/practice/', '/practice/scorekeeper.html', '/practice/sw.js', '/demo/']) assert.equal(await status(p), 200, p);
  assert.equal(await status('/demo'), 301);
  for (const p of ['/', '/schema.sql', '/practice/nope.js', '/byl/', '/practice/x/y']) assert.equal(await status(p), 404, p);
});

test('one link cannot flood the list', async () => {
  let last; for (let i = 0; i < 61; i++) last = await post(ok({ gameId: 'g' + i }));
  assert.equal(last.status, 429); assert.equal((await list()).waiting.length, 60);
});

test('a score that does not match needs the name of who confirmed it, and the name stays private', async () => {
  await post(ok({ homeScore: 41 })); let w = await flagged();
  assert.equal(w.needsName, true);
  for (const name of [undefined, '', ' ', 'P']) assert.equal((await decide(w.id, 'approve', name)).status, 422);
  assert.equal(slot(await hub('practice')).homeScore, null);
  assert.equal((await decide(w.id, 'approve', 'Pat Quill, league director')).status, 200);
  assert.doesNotMatch(await text('/practice/stats.js'), /Quill/);
  await decide(w.id, 'undo'); w = await flagged();
  assert.equal(w.needsName, false); assert.match(w.info.join(), /confirmed by Pat Quill, league director/);
  // A phone that tries the same send again does not lose the name.
  await post(ok({ homeScore: 41 })); assert.equal((await flagged()).needsName, false);
  await site.db.prepare('DELETE FROM games').run();
  await post(ok({ homeScore: 41, confirmedBy: 'Lee <b>Ortiz' })); w = await flagged();
  assert.equal(w.needsName, false); assert.match(w.info.join(), /confirmed by Lee bOrtiz/); assert.match(w.look.join(), /add up to 40/);
  assert.equal((await decide(w.id, 'approve')).status, 200);
});

test('repeated numbers and a second spelling of a player are flagged', async () => {
  await post(ok({ homePlayers: [row('d1', 'M', 10), row('d2', 'D', 5), row('harborhawks-marcus-elery', 'Marcus Elery', 5, { num: '9' })] }));
  const w = await flagged();
  assert.match(w.look.join(), /Marcus Ellery and Devin Okafor both have #1|M and D both have #1/);
  assert.match(w.look.join(), /Marcus Elery was added as a new player but may be Marcus Ellery/);
  assert.deepEqual(w.stop, []);
});

test('games already final, and games that have not happened, are flagged', async () => {
  await post(ok()); await decide((await flagged()).id, 'approve');
  await post(ok({ gameId: 'phone2' })); assert.match((await flagged()).look.join(), /already final on the Hub, from another phone/);
  await decide((await flagged()).id, 'dismiss');
  await post(ok({ homeScore: 42, homePlayers: [row('d1', 'M', 21)] })); assert.deepEqual((await flagged()).look, []); // the same phone's correction
  await decide((await flagged()).id, 'dismiss');
  await post(ok({ gameId: 'w2', week: 2, homeId: 'nightshift', awayId: 'ironworks' }));
  assert.match((await flagged()).look.join(), /not scheduled until Wed, Jan 13, 2027/); // its own night, not the week's
  const demo = (await site.link('demo', 'D')).split('#k=')[1];
  await post(ok({ league: 'demo' }), demo); assert.match((await list()).waiting.find(g => g.league !== 'Practice League').look.join(), /already final/);
});

test('a forfeit gives a win without points or player games, and can be undone', async () => {
  const before = await text('/practice/roster.js');
  // Sent with home and away the wrong way round, and with stats that must be ignored.
  await post(ok({ homeId: 'backdoorcuts', awayId: 'harborhawks', forfeit: 'home', homeScore: 99 }));
  const w = await flagged();
  assert.deepEqual([w.box.home, w.box.forfeit, w.box.homeScore, w.box.awayScore, w.needsName, w.stop], ['Harbor Hawks', 'away', 0, 0, false, []]);
  assert.match(w.look.join(), /Backdoor Cuts forfeited/);
  assert.equal((await decide(w.id, 'approve')).status, 200);
  let h = await hub('practice');
  assert.deepEqual([slot(h).status, slot(h).forfeit, slot(h).homeScore], ['final', 'away', 0]);
  assert.deepEqual(Object.keys(h.GAME_STATS), []); assert.equal(await text('/practice/roster.js'), before);
  // The league says it was played after all.
  await post(ok({ gameId: 'phone2' })); assert.match((await flagged()).changes.join(), /forfeit by Backdoor Cuts to 40–30/);
  await decide((await flagged()).id, 'approve'); h = await hub('practice');
  assert.deepEqual([slot(h).forfeit, slot(h).homeScore, Object.keys(h.GAME_STATS).length], [undefined, 40, 1]);
});

test('a player with no stats still counts as having played', async () => {
  await post(ok({ homePlayers: [row('d1', 'M', 20), row('d2', 'D', 0, { num: '2', reb: 0, fga: 0 })] }));
  const w = await flagged(); assert.deepEqual([w.stop, w.look], [[], []]);
  await decide(w.id, 'approve');
  assert.equal((await hub('practice')).GAME_STATS['W1-harborhawks-backdoorcuts'].homePlayers.length, 2);
});

test('a game on another night has its own date in the box score', async () => {
  await post(ok({ week: 2, homeId: 'nightshift', awayId: 'ironworks', homePlayers: [row('n-a', 'Nn', 20)], awayPlayers: [row('i-a', 'Ii', 15)] }));
  await decide((await flagged()).id, 'approve');
  assert.equal((await hub('practice')).GAME_STATS['W2-nightshift-ironworks'].date, 'Wed, Jan 13, 2027');
});

test('a typed-in player who shares a record with someone else is flagged, never joined silently', async () => {
  const jo = row('harborhawks-jo-bell', 'Jo Bell', 20, { isNew: true });
  await post(ok({ homePlayers: [jo] })); let w = await flagged(); assert.deepEqual(w.look, []); assert.match(w.info.join(), /New player: Jo Bell/);
  await decide(w.id, 'approve');
  assert.doesNotMatch(await text('/practice/stats.js'), /isNew/);
  await post(ok({ gameId: 'wk2', week: 2, homeId: 'uptownfive', awayId: 'harborhawks', homePlayers: [row('u-1', 'Uu', 20)], awayPlayers: [{ ...jo, num: '8', pts: 30, fgm: 15, fga: 15 }] }));
  assert.match((await flagged()).look.join(), /Jo Bell #8 was typed in and shares a record with Jo Bell #1/);
});

test('a random id is trusted when it is used again, and a second id for the same name is flagged', async () => {
  const jo = row('p-23456789abcd', 'Jo Bell', 20, { isNew: true }), next = (gameId, p) => ok({ gameId, week: 2, homeId: 'uptownfive', awayId: 'harborhawks', homePlayers: [row('u-1', 'Uu', 20)], awayPlayers: [{ ...p, pts: 30, fgm: 15, fga: 15 }] });
  await post(ok({ homePlayers: [jo] })); await decide((await flagged()).id, 'approve');
  await post(next('wk2', jo)); let w = await flagged(); assert.doesNotMatch(w.look.concat(w.info).join(), /Jo Bell/);
  await decide(w.id, 'dismiss');
  await post(next('wk2b', { ...jo, pid: 'p-bcdefghjkmnp' })); w = await flagged();
  assert.match(w.look.join(), /Jo Bell was added as a new player but may be Jo Bell/); assert.deepEqual(w.stop, []);
});
