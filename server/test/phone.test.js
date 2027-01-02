// A scorer's phone and the owner's approval page, in a real browser.
const test = require('node:test'), assert = require('node:assert'), net = require('net');
const { chromium, devices } = require('playwright-core');
const { start, pass } = require('./site.js');
const shots = process.env.SHOTS; // set to a folder to keep screenshots
let site, browser, link, errors = [];

const phone = async () => { const c = await browser.newContext(devices['Pixel 7']); c.on('weberror', e => errors.push(e.error().message)); return c; };
// A tap between the phone and the site. Turning it off is a real outage, unlike the browser's
// offline switch, which can miss requests from a page that is just opening.
let tap, open = true; const sockets = new Set();
const signal = async (c, on) => { open = on; if (!on) sockets.forEach(k => k.destroy()); await c.setOffline(!on); };
const watch = p => { p.on('dialog', d => d.accept()); return p; };
const shot = async (p, name) => { if (shots) await p.screenshot({ path: shots + '/' + name + '.png', fullPage: true }); };
async function stat(p, type, player, then) {
  await p.evaluate(t => selectStat(t), type);
  await p.locator('#player-list .player-row-btn', { hasText: player }).click();
  if (then) await p.evaluate(f => window[f](), then);
}
async function score(p, week, home, away) {
  await p.locator('.week-btn').nth(week - 1).click();
  await p.selectOption('#sel-home', { label: home }); await p.selectOption('#sel-away', { label: away });
  await p.click('#start-btn'); await p.evaluate(() => startGame());
}
const finish = async (p, h, a) => { await p.evaluate(() => showFinish()); await p.fill('#official-home', h); await p.fill('#official-away', a); };
const saved = async p => p.waitForFunction(async () => { const r = await navigator.serviceWorker.ready; return !!r.active && !!navigator.serviceWorker.controller && !!(await caches.match(location.href.split('#')[0])); });
const says = (p, sel, t) => p.waitForFunction(([s, x]) => document.querySelector(s).textContent.includes(x), [sel, t], { timeout: 8000 });

test.before(async () => {
  site = await start({ now: Date.parse('2027-01-05T21:00:00-05:00') }); tap = net.createServer(k => {
    sockets.add(k); k.on('close', () => sockets.delete(k)).on('error', () => {});
    if (!open) return k.destroy();
    const to = net.connect(+new URL(site.url).port, '127.0.0.1'); to.on('error', () => k.destroy()).on('close', () => k.destroy()); k.on('close', () => to.destroy());
    k.pipe(to).pipe(k);
  });
  await new Promise(r => tap.listen(0, '127.0.0.1', r));
  link = (await site.link('practice', 'Jo Scorer')).replace(site.url, 'http://127.0.0.1:' + tap.address().port);
  browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] });
});
test.after(async () => { await browser.close(); tap.close(); await site.mf.dispose(); });

test('score, send, approve, correct, undo', async () => {
  const c = await phone(), p = watch(await c.newPage());
  await p.goto(link);
  await score(p, 1, 'Harbor Hawks', 'Backdoor Cuts');
  await stat(p, 'tpm', 'Marcus Ellery', 'noAssist'); await stat(p, 'fgm', 'Leon Ackerby', 'noAssist');
  await finish(p, '3', '2'); await shot(p, '1-finish');
  assert.equal(await p.isVisible('#copy-area'), false);
  await p.click('#send-btn'); await says(p, '#send-msg', 'Game sent'); await shot(p, '2-sent');

  const oc = await browser.newContext({ ...devices['Pixel 7'], extraHTTPHeaders: { 'Cf-Access-Jwt-Assertion': pass({ exp: 4e9 }) } }), o = watch(await oc.newPage());
  o.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await o.goto(site.url + '/approve'); await says(o, '#title', '1 game to approve'); await shot(o, '3-list');
  await o.click('button.go'); await says(o, '#title', 'All caught up');

  const h = watch(await c.newPage()); await h.goto(site.url + '/practice/');
  assert.match(await h.textContent('#recent-results'), /3–2/); assert.match(await h.textContent('#standings-body'), /Harbor Hawks/);
  await h.evaluate(() => openBoxScore('W1-harborhawks-backdoorcuts')); await shot(h, '4-hub');

  // The scorer fixes a mistake after sending.
  await p.evaluate(() => backToGame()); await stat(p, 'ftm', 'Leon Ackerby'); await finish(p, '3', '4');
  await p.fill('#official-away', '3'); await says(p, '#send-msg', 'changed this game');
  await p.fill('#official-home', '5'); await p.check('#official-ack'); assert.equal(await p.isEnabled('#send-btn'), false);
  await p.fill('#official-by', 'Pat, director'); await shot(p, '4b-confirm'); await p.click('#send-btn'); await says(p, '#send-msg', 'Game sent');
  await o.reload(); await says(o, '#waiting', 'Leon Ackerby: points 2 to 3'); await says(o, '#waiting', 'Needs a look'); await says(o, '#waiting', 'confirmed by Pat, director'); await shot(o, '5-correction');
  await o.click('button.go'); await says(o, 'button.go', 'Tap again'); await o.click('button.go'); await says(o, '#title', 'All caught up');
  const undo = o.locator('#decided button').first(); await undo.click(); await undo.click(); await says(o, '#title', '1 game to approve');
  await h.reload(); assert.match(await h.textContent('#recent-results'), /3–2/);

  await o.fill('#links input', 'Sam Scorer'); await o.click('text=Make link'); await o.waitForSelector('input.link');
  assert.match(await o.inputValue('input.link'), /\/demo\/scorekeeper\.html#k=/); await shot(o, '6-links');
  assert.deepEqual(errors, []);
});

test('no signal: the page reopens, the game waits, then sends by itself', async () => {
  const c = await phone(); let p = watch(await c.newPage());
  await p.goto(link); await saved(p); await p.reload();
  await signal(c, false);
  await p.close(); p = watch(await c.newPage()); await p.goto(link);
  await score(p, 1, 'Uptown Five', 'Ironworks'); await stat(p, 'fgm', 'Terrence Vail', 'noAssist');
  await finish(p, '0', '2'); await p.check('#official-ack').catch(() => {});
  await p.click('#send-btn'); await says(p, '#send-msg', 'Waiting for signal'); await shot(p, '7-waiting');
  await p.reload(); await says(p, '#send-banner', '1 game is waiting');
  assert.equal((await site.owner('/list')).data.waiting.some(g => g.box.home === 'Uptown Five'), false);
  await signal(c, true); await p.waitForFunction(() => document.getElementById('send-banner').style.display === 'none', null, { timeout: 8000 });
  assert.match(await p.textContent('#saved-games'), /Sent/);
  assert.equal((await site.owner('/list')).data.waiting.filter(g => g.box.home === 'Uptown Five').length, 1);
});

test('no signal: closing the page and opening it later still sends', async () => {
  const c = await phone(); let p = watch(await c.newPage());
  await p.goto(link); await saved(p); await signal(c, false);
  await score(p, 2, 'Night Shift', 'Ironworks'); await stat(p, 'fgm', 'Terrence Vail', 'noAssist');
  await finish(p, '0', '2'); await p.click('#send-btn'); await says(p, '#send-msg', 'Waiting for signal'); await p.close();
  await signal(c, true); p = watch(await c.newPage()); await p.goto(link); await says(p, '#saved-games', 'Sent');
  assert.equal((await site.owner('/list')).data.waiting.filter(g => g.box.home === 'Night Shift').length, 1);
});

test('a switched-off link keeps the game, and a new link sends it', async () => {
  const old = await site.link('practice', 'Temp'), c = await phone(), p = watch(await c.newPage());
  await p.goto(old); await score(p, 2, 'Backdoor Cuts', 'Bricklayers'); await stat(p, 'fgm', 'Leon Ackerby', 'noAssist'); await finish(p, '2', '0');
  await site.owner('/remove-link', { id: (await site.owner('/list')).data.links.find(l => l.scorer === 'Temp').id });
  await p.click('#send-btn'); await says(p, '#send-msg', 'switched off');
  await p.goto(await site.link('practice', 'Temp 2')); await says(p, '#saved-games', 'Sent');
});

test('without a scorer link the Scorekeeper works as before', async () => {
  const c = await phone(), p = watch(await c.newPage());
  await p.goto(site.url + '/demo/scorekeeper.html'); await score(p, 1, 'Harbor Hawks', 'Backdoor Cuts');
  await stat(p, 'fgm', 'Marcus Ellery', 'noAssist'); await finish(p, '2', '0');
  assert.equal(await p.isVisible('#send-area'), false); assert.equal(await p.isEnabled('#copy-btn'), true);
  assert.match(await p.textContent('#export-code'), /W1-harborhawks-backdoorcuts/);
  assert.deepEqual(errors, []);
});

test('a matchup that is not on the schedule gets a warning before the game starts', async () => {
  const c = await phone(), p = watch(await c.newPage()), warn = p.locator('#schedule-warning');
  const pick = async (week, home, away) => { await p.locator('.week-btn').nth(week).click(); await p.selectOption('#sel-home', { label: home }); await p.selectOption('#sel-away', { label: away }); };
  await p.goto(link);
  assert.equal(await warn.isVisible(), false);
  await pick(0, 'Harbor Hawks', 'Night Shift');
  assert.match(await warn.innerText(), /not scheduled to play each other this week[^]*Harbor Hawks vs Backdoor Cuts/); await shot(p, '7-not-scheduled');
  assert.equal(await p.isEnabled('#start-btn'), true);
  await pick(0, 'Backdoor Cuts', 'Harbor Hawks'); assert.equal(await warn.isVisible(), false); // either way round
  await pick(2, 'Harbor Hawks', 'Night Shift'); assert.equal(await warn.isVisible(), false); // playoff teams not decided
  await c.close();
});

test('a late player joins mid-game, keeps every total, and survives a reload', async () => {
  const c = await phone(), p = watch(await c.newPage());
  await p.goto(site.url + '/demo/scorekeeper.html'); await score(p, 1, 'Harbor Hawks', 'Backdoor Cuts');
  await stat(p, 'fgm', 'Marcus Ellery', 'noAssist'); await stat(p, 'tpm', 'Leon Ackerby', 'noAssist');
  // From the middle of a stat: the player is not on the list.
  await p.evaluate(() => selectStat('reb')); await p.click('text=+ Player not listed');
  assert.equal(await p.isEnabled('#late-add'), false);
  await p.click('#late-home'); await p.fill('#late-name', 'marcus ellery'); await says(p, '#late-msg', 'already in this game'); assert.equal(await p.isEnabled('#late-add'), false);
  await p.fill('#late-name', 'Terry Lowe'); await p.fill('#late-num', '32'); await says(p, '#late-msg', 'Marcus Ellery also has #32'); await shot(p, '8-late');
  await p.fill('#late-num', '55'); await p.click('#late-add');
  await p.locator('#player-list .player-row-btn', { hasText: 'Terry Lowe' }).click(); await stat(p, 'fgm', 'Terry Lowe', 'noAssist');
  await p.click('text=+ ADD A LATE PLAYER'); await p.click('#late-away'); await p.fill('#late-name', 'Quiet Sub'); await p.click('#late-add');
  assert.deepEqual([await p.textContent('#h-pts'), await p.textContent('#a-pts')], ['4', '3']);
  await p.reload(); await p.locator('.saved-week-head').first().click().catch(() => {}); 
  if (!await p.locator('.open-game').first().isVisible()) await p.locator('.saved-week-head').first().click();
  await p.locator('.open-game').first().click();
  assert.deepEqual([await p.textContent('#h-pts'), await p.textContent('#a-pts')], ['4', '3']);
  await finish(p, '4', '3');
  let g = await p.evaluate(() => buildGame());
  assert.deepEqual(g.homePlayers.map(x => [x.name, x.pts, x.reb]), [['Marcus Ellery', 2, 0], ['Terry Lowe', 2, 1]]);
  assert.deepEqual(g.awayPlayers.map(x => [x.name, x.pts]), [['Leon Ackerby', 3], ['Quiet Sub', 0]]);
  // Someone on the roster who played without a stat.
  await p.locator('.played-row', { hasText: 'Devin Okafor' }).click(); await p.locator('.played-row', { hasText: 'Quiet Sub' }).click(); await shot(p, '9-played');
  g = await p.evaluate(() => buildGame());
  assert.deepEqual([g.homePlayers.length, g.awayPlayers.length], [3, 1]); assert.match(await p.textContent('#export-code'), /Devin Okafor[^]*Terry Lowe[^]*fillIn:true/);
  await c.close();
});

test('a forfeit is recorded, approved, and shown on the Hub', async () => {
  const c = await phone(), p = watch(await c.newPage());
  await p.goto(link); assert.equal(await p.isEnabled('#forfeit-btn'), false);
  await p.locator('.week-btn').nth(0).click(); await p.selectOption('#sel-home', { label: 'Night Shift' }); await p.selectOption('#sel-away', { label: 'Bricklayers' });
  await p.click('#forfeit-btn'); await shot(p, '10-forfeit'); await p.click('#forfeit-away'); await says(p, '#finish-sub-label', 'Night Shift wins. Bricklayers forfeited.');
  assert.equal(await p.isVisible('#score-check'), false); await p.click('#send-btn'); await says(p, '#send-msg', 'Game sent'); await shot(p, '11-forfeit-sent');
  const oc = await browser.newContext({ ...devices['Pixel 7'], extraHTTPHeaders: { 'Cf-Access-Jwt-Assertion': pass({ exp: 4e9 }) } }), o = watch(await oc.newPage());
  await o.goto(site.url + '/approve'); const card = o.locator('.card', { hasText: 'Night Shift beat Bricklayers by forfeit' }); await card.first().waitFor(); await shot(o, '12-forfeit-list');
  await card.locator('button.go').click(); await card.locator('button.go').click(); await says(o, '#decided', 'beat Bricklayers by forfeit');
  const h = watch(await c.newPage()); await h.goto(site.url + '/practice/');
  assert.match(await h.textContent('#recent-results'), /Bricklayers forfeited/);
  const t = await h.evaluate(() => TEAMS.filter(x => ['Night Shift', 'Bricklayers'].includes(x.name)).map(x => [x.name, x.w, x.l, x.pf, x.pa]));
  assert.deepEqual(t.sort(), [['Bricklayers', 0, 1, 0, 0], ['Night Shift', 1, 0, 0, 0]]); assert.equal(await h.evaluate(() => PLAYERS.some(x => x.gp > 0 && /nightshift|bricklayers/.test(x.team))), false);
  await h.evaluate(() => showPage('schedule', document.querySelector('.nav-tab[onclick*="schedule"]'))); await shot(h, '13-schedule');
  assert.match(await h.textContent('#full-schedule'), /Main Court · Wed, Jan 13, 2027, 8:00 PM/);
  await c.close(); await oc.close();
});

test('the owner types who confirmed a score that does not match', async () => {
  const key = (await site.link('practice', 'Old phone')).split('#k=')[1], pl = (pid, n) => ({ pid, name: 'x', num: '4', pts: 2 * n, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, fgm: n, fga: n, tpm: 0, tpa: 0, ftm: 0, fta: 0 });
  await fetch(site.url + '/api/send', { method: 'POST', headers: { Authorization: 'Bearer ' + key }, body: JSON.stringify({ league: 'practice', gameId: 'old1', week: 1, homeId: 'uptownfive', awayId: 'ironworks', homeScore: 13, awayScore: 8, homePlayers: [pl('q1', 6)], awayPlayers: [pl('q2', 4)] }) });
  const oc = await browser.newContext({ ...devices['Pixel 7'], extraHTTPHeaders: { 'Cf-Access-Jwt-Assertion': pass({ exp: 4e9 }) } }), o = watch(await oc.newPage());
  await o.goto(site.url + '/approve'); const card = o.locator('.card', { hasText: 'Uptown Five 13' }), go = card.locator('button.go');
  assert.equal(await go.isEnabled(), false); await card.locator('input').fill('Pat, director'); await shot(o, '14-who'); await go.click(); await go.click(); await says(o, '#decided', 'Uptown Five 13');
  const h = watch(await oc.newPage()); await h.goto(site.url + '/practice/'); await h.evaluate(() => openBoxScore('W1-uptownfive-ironworks'));
  assert.match(await h.textContent('#modal-boxscore'), /Box score under review.*12–8/); await shot(h, '15-review');
  await oc.close();
});

test('ties are decided by games among the tied teams, for two and three teams', async () => {
  const c = await phone(), p = watch(await c.newPage()); await p.goto(site.url + '/demo/'); await shot(p, '16-standings');
  const rank = games => p.evaluate(list => {
    const names = ['Harbor Hawks', 'Night Shift', 'Ironworks', 'Uptown Five'];
    SCHEDULE.length = 0; SCHEDULE.push({ week: 1, date: 'Tue, Jan 5, 2027', label: 'Week 1', games: list.map(([h, a, hs, as, forfeit]) => ({ home: names[h], away: names[a], homeScore: hs, awayScore: as, status: 'final', forfeit })) });
    TEAMS = buildTeams(); return sortedStandings().filter(t => t.w + t.l).map(t => names.indexOf(t.name));
  }, games);
  // 0, 1 and 2 are all 2-1. Each beat one of the others. 2 ran up the score on 3, but among the three it is 0 (+5), 1 (-1), 2 (-4).
  const three = [[0, 1, 50, 40], [1, 2, 50, 41], [2, 0, 50, 45], [0, 3, 50, 49], [1, 3, 50, 49], [2, 3, 99, 20]];
  assert.deepEqual(await rank(three), [0, 1, 2, 3]);
  await p.evaluate(() => { LEAGUE.rules.tiebreak = 'point difference'; }); assert.deepEqual(await rank(three), [2, 0, 1, 3]);
  await p.evaluate(() => { LEAGUE.rules.tiebreak = 'head to head'; });
  // Two teams at 1-1: the winner between them is first, even with a worse point difference.
  assert.deepEqual((await rank([[0, 1, 50, 49], [2, 0, 90, 40], [1, 3, 90, 40]])).filter(x => x < 2), [0, 1]);
  // A forfeit between tied teams counts as the win.
  assert.deepEqual((await rank([[0, 1, 0, 0, 'home'], [0, 2, 90, 40], [3, 1, 60, 50]])).filter(x => x < 2), [1, 0]);
  await c.close();
});

test('the same name as a roster player is only joined when the scorer says so', async () => {
  const c = await phone(), p = watch(await c.newPage()); await p.goto(site.url + '/demo/scorekeeper.html');
  await p.locator('.week-btn').nth(0).click(); await p.selectOption('#sel-home', { label: 'Harbor Hawks' }); await p.selectOption('#sel-away', { label: 'Backdoor Cuts' }); await p.click('#start-btn');
  const remove = n => p.locator('#home-roster-list .roster-item', { hasText: n }).locator('.roster-remove-btn').click();
  await remove('Devin Okafor'); await remove('Theo Brandt');
  await p.fill('#add-home-name', 'devin okafor'); await p.click('#screen-verify .add-player-btn >> nth=0');
  await says(p, '#late-msg', 'Is this Devin Okafor #24'); await shot(p, '17-same-name'); await p.click('#late-other');
  await p.evaluate(() => startGame());
  await p.click('text=+ ADD A LATE PLAYER'); await p.click('#late-home'); await p.fill('#late-name', 'Theo Brandt'); await p.click('text=YES, SAME PERSON');
  const last = await p.evaluate(() => state.homePlayers.slice(-2).map(x => [x.id, x.name, !!x.isNew]));
  assert.match(last[0][0], /^p-[a-z0-9]{12}$/); assert.deepEqual([last[0].slice(1), last[1]], [['devin okafor', true], ['d3', 'Theo Brandt', false]]);
  await c.close();
});

test('a new player gets a random id, and keeps it in a later game only when the scorer picks them', async () => {
  const c = await phone(), p = watch(await c.newPage()); await p.goto(site.url + '/demo/scorekeeper.html');
  const setup = async (home, away) => { await p.locator('.week-btn').nth(0).click(); await p.selectOption('#sel-home', { label: home }); await p.selectOption('#sel-away', { label: away }); await p.click('#start-btn'); };
  const add = async name => { await p.fill('#add-home-name', name); await p.fill('#add-home-num', '55'); await p.click('#screen-verify .add-player-btn >> nth=0'); };
  const last = () => p.evaluate(() => { const x = state.homePlayers.slice(-1)[0]; return [x.id, !!x.isNew]; });
  await setup('Harbor Hawks', 'Backdoor Cuts'); await add('Jo Bell'); const [jo, isNew] = await last(); await add('Guest');
  assert.match(jo, /^p-[a-z0-9]{12}$/); assert.ok(isNew); await p.evaluate(() => { startGame(); saveGame(); });
  // Another team doesn't see Jo, and the same name there is someone else.
  await p.reload(); await setup('Night Shift', 'Bricklayers'); assert.doesNotMatch(await p.textContent('#home-fillins'), /Jo Bell/);
  await add('Jo Bell'); assert.notEqual((await last())[0], jo);
  // Jo's own team does, as a button and when the name is typed again.
  await p.reload(); await setup('Harbor Hawks', 'Backdoor Cuts'); assert.doesNotMatch(await p.textContent('#home-fillins'), /Guest/);
  await p.click('#home-fillins >> text=Jo Bell #55'); assert.deepEqual(await last(), [jo, true]);
  await p.reload(); await setup('Harbor Hawks', 'Backdoor Cuts'); await add('jo bell'); await says(p, '#late-msg', 'Is this Jo Bell #55');
  await p.click('#late-other'); assert.notEqual((await last())[0], jo);
  await c.close();
});

test('each league opens in its own colors, font and Home Screen icon', async () => {
  const c = await phone(), p = watch(await c.newPage());
  await p.goto(site.url + '/parkside/');
  const look = () => p.evaluate(() => { const s = getComputedStyle(document.documentElement); return [s.getPropertyValue('--orange').trim(), s.getPropertyValue('--head').trim()]; });
  assert.deepEqual(await look(), ['#1F7BFF', "'Oswald'"]);
  assert.equal(await p.isVisible('#brand-logo'), false); assert.equal(await p.textContent('#brand-name'), 'Parkside League');
  assert.equal(await p.getAttribute('meta[name="apple-mobile-web-app-title"]', 'content'), 'Parkside');
  const app = await p.evaluate(async () => { const m = await (await fetch(document.querySelector('link[rel=manifest]').href)).json();
    const sizes = await Promise.all([document.querySelector('link[rel=apple-touch-icon]').href, ...m.icons.map(i => i.src)].map(async u => (await createImageBitmap(await (await fetch(u)).blob())).width)); return [m.name, m.short_name, sizes]; });
  assert.deepEqual(app, ['Parkside League', 'Parkside', [180, 192, 512]]);
  await p.goto(site.url + '/parkside/scorekeeper.html'); assert.deepEqual(await look(), ['#1F7BFF', "'Oswald'"]);
  assert.equal(await p.locator('link[rel=manifest]').count(), 0); // it would drop the scorer's own link
  await p.goto(site.url + '/demo/'); assert.deepEqual(await look(), ['#2DB38A', "'Barlow Condensed'"]);
  await c.close();
});

test('nothing went wrong on any page', () => assert.deepEqual(errors, []));
