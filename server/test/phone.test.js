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
  site = await start(); tap = net.createServer(k => {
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

  const oc = await browser.newContext({ ...devices['Pixel 7'], extraHTTPHeaders: { 'Cf-Access-Jwt-Assertion': pass() } }), o = watch(await oc.newPage());
  o.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await o.goto(site.url + '/approve'); await says(o, '#title', '1 game to approve'); await shot(o, '3-list');
  await o.click('button.go'); await says(o, '#title', 'All caught up');

  const h = watch(await c.newPage()); await h.goto(site.url + '/practice/');
  assert.match(await h.textContent('#recent-results'), /3–2/); assert.match(await h.textContent('#standings-body'), /Harbor Hawks/);
  await h.evaluate(() => openBoxScore('W1-harborhawks-backdoorcuts')); await shot(h, '4-hub');

  // The scorer fixes a mistake after sending.
  await p.evaluate(() => backToGame()); await stat(p, 'ftm', 'Leon Ackerby'); await finish(p, '3', '4');
  await p.fill('#official-away', '3'); await says(p, '#send-msg', 'changed this game');
  await p.fill('#official-home', '5'); await p.check('#official-ack'); await p.click('#send-btn'); await says(p, '#send-msg', 'Game sent');
  await o.reload(); await says(o, '#waiting', 'Leon Ackerby: points 2 to 3'); await says(o, '#waiting', 'Needs a look'); await shot(o, '5-correction');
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
