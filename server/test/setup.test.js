// The league setup form: what the server accepts, and a commissioner filling it in on a phone.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), os = require('os'), path = require('path');
const { chromium, devices } = require('playwright-core');
const { start } = require('./site.js');
const shots = process.env.SHOTS;
const id = n => String(n).padStart(32, '0');
const good = (o = {}) => ({ league: 'Sample League', name: 'Sam', phone: '555', email: 's@example.com', sched: 'later', adult: true, told: true, teams: [{ n: 'Hawks', c: '#aa0000' }], ...o });
let site, browser;
const call = async (p, { form = id(1), method = 'POST', origin = site.url, body, type = 'application/json' } = {}) => {
  const r = await fetch(site.url + '/api/setup' + p, { method, body, headers: { 'X-Form': form, 'Content-Type': type, ...(origin ? { Origin: origin } : {}) } });
  return { status: r.status, data: await r.json() };
};
const send = (o, more) => call('', { body: JSON.stringify(good(o)), ...more });
const list = async () => (await site.owner('/setups/list')).data;

test.before(async () => { site = await start(); browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] }); });
test.after(async () => { await browser.close(); await site.mf.dispose(); });
test.beforeEach(async () => { await site.db.prepare('DELETE FROM setups').run(); await site.db.prepare('DELETE FROM setup_files').run(); });

test('only the owner can read setup forms and files', async () => {
  await send();
  await call('/file?id=' + id(9) + '&kind=logo&name=a.png', { body: 'x', type: 'image/png' });
  for (const p of ['/approve/setups', '/approve/setups/list', '/approve/setups/file?id=' + id(9)]) {
    const r = await fetch(site.url + p); assert.ok(r.status === 403 || r.status === 401, p + ' ' + r.status); assert.ok(!(await r.text()).includes('Sample'));
  }
  assert.equal((await list()).length, 1);
});

test('sending again updates the same league and keeps the first version', async () => {
  await send(); await send(); await send({ league: 'New Name' }); await send({}, { form: id(2) });
  const l = await list();
  assert.deepEqual(l.map(x => [x.answers.league, x.times]).sort(), [['New Name', 2], ['Sample League', 1]]);
});

test('bad forms are refused, and unknown answers are dropped', async () => {
  assert.equal((await send({ league: ' ' })).status, 400); assert.equal((await send({ told: false })).status, 400);
  assert.equal((await call('', { body: 'nope' })).status, 400);
  assert.equal((await send({}, { origin: 'https://evil.example' })).status, 403); assert.equal((await send({}, { form: 'x' })).status, 400);
  assert.equal((await send({ avoid: 'x'.repeat(70000) })).status, 413);
  assert.equal((await send({ c1: 'red;x', teams: [{ n: 'A', c: 'url(x)' }, null, {}], extra: 1, files: { logo: ['../x', id(5)] } })).status, 200);
  const a = (await list())[0].answers;
  assert.deepEqual([a.c1, a.teams, a.extra, a.files.logo], ['', [{ n: 'A', c: '' }], undefined, []]);
});

test('files: size limit, only the form that added one can remove it, and only pictures open in the page', async () => {
  const file = (n, o) => call('/file?id=' + id(n) + '&kind=roster&name=' + encodeURIComponent('a "b".html'), { body: '<script>1</script>', type: 'text/html', ...o });
  assert.equal((await file(1)).status, 200); assert.equal((await file(2, { body: Buffer.alloc(1.6e6) })).status, 413); assert.equal((await file(3, { body: '' })).status, 400);
  await call('/file?id=' + id(1), { method: 'DELETE', form: id(2) });
  const { pass } = require('./site.js');
  const r = await fetch(site.url + '/approve/setups/file?id=' + id(1), { headers: { 'Cf-Access-Jwt-Assertion': pass({ exp: 4e9 }) } });
  assert.equal(r.status, 200); assert.match(r.headers.get('Content-Disposition'), /^attachment/); assert.equal(r.headers.get('Content-Type'), 'application/octet-stream');
  assert.equal(await r.text(), '<script>1</script>');
  await call('/file?id=' + id(1), { method: 'DELETE' });
  assert.equal((await site.db.prepare('SELECT COUNT(*) AS n FROM setup_files').first()).n, 0);
});

test('too many forms in an hour are refused', async () => {
  for (let i = 0; i < 60; i++) await site.db.prepare('INSERT INTO setups (form_id, body, sent_at) VALUES (?, ?, ?)').bind(id(i), '{}', Date.now()).run();
  assert.equal((await send({}, { form: id(99) })).status, 429);
});

test('a commissioner fills it in on a phone, loses signal, sends it, then adds more', async () => {
  const c = await browser.newContext(devices['Pixel 7']), p = await c.newPage(), errors = []; let n = 0;
  c.on('weberror', e => errors.push(e.error().message)); p.on('console', m => m.type() === 'error' && /Content Security/.test(m.text()) && !/fonts\./.test(m.text()) && errors.push(m.text()));
  const next = async () => { assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'fits the screen'); if (shots) await p.screenshot({ path: `${shots}/setup${n++}.png`, fullPage: true }); await p.click('#next'); };
  const pick = s => p.check(s, { force: true });
  await p.goto(site.url + '/setup');
  await p.fill('#league', 'Sample City'); await next();
  await p.fill('#name', 'Sam Lee'); await p.fill('#phone', '813 555 0100'); await p.fill('#email', 'sam@example.com'); await next();
  await p.fill('#team0', 'Hawks'); await p.fill('#team1', 'Kings'); await next();
  // A photo bigger than the limit is made smaller on the phone.
  const big = path.join(os.tmpdir(), 'big.png'), art = await p.context().newPage(); await art.setViewportSize({ width: 1800, height: 1400 });
  await art.evaluate(() => { const k = document.createElement('canvas'); k.width = 1800; k.height = 1400; const x = k.getContext('2d'), d = x.createImageData(1800, 1400); for (let i = 0; i < d.data.length; i++) d.data[i] = i % 4 === 3 ? 255 : (i * 7919 % 251) ^ (i >> 9 & 255); x.putImageData(d, 0, 0); document.body.style.margin = 0; document.body.append(k); });
  await art.screenshot({ path: big }); await art.close(); assert.ok(fs.statSync(big).size > 1.5e6, 'big ' + fs.statSync(big).size);
  await p.setInputFiles('#file-logo', big); await p.waitForFunction(() => document.querySelector('.files li') && !document.querySelector('.files small')); await next();
  await next();
  await pick('#po1'); await pick('#tie0'); await next();
  await pick('#sched-make'); await pick('#days0'); await p.fill('#alt', 'Week 3 on Wed'); await next();
  assert.match(await p.innerText('#form'), /player emails[\s\S]*Only we see them/); await p.fill('#rosterText', 'Hawks: Jo 3'); await next();
  await pick('#adult'); await pick('#told');
  await c.setOffline(true); await next(); await p.waitForFunction(() => /No connection/.test(document.body.innerText)); assert.equal((await list()).length, 0);
  await c.setOffline(false); await next(); await p.waitForFunction(() => /Got it, Sam/.test(document.body.innerText));
  if (shots) await p.screenshot({ path: `${shots}/setup-done.png` });
  let l = await list();
  assert.deepEqual([l[0].answers.tie, l[0].answers.alt, l[0].answers.days, l[0].answers.files.logo.map(f => [f.name, f.image])], ['Head to head', 'Week 3 on Wed', ['Mon'], [['big.png', true]]]);
  await p.reload(); await p.click('#next'); await p.click('[data-go="7"]'); await p.fill('#rosterText', 'Hawks: Jo 3, Al 4'); await p.click('#next'); assert.equal(await p.innerText('#next'), 'Send update'); await p.click('#next');
  await p.waitForFunction(() => /Got it, Sam/.test(document.body.innerText));
  l = await list(); assert.deepEqual([l.length, l[0].times, l[0].answers.rosterText], [1, 2, 'Hawks: Jo 3, Al 4']);
  await p.click('#back'); assert.equal(await p.inputValue('#league'), '');
  const { pass } = require('./site.js'); const o = await browser.newContext({ ...devices['Pixel 7'], extraHTTPHeaders: { 'Cf-Access-Jwt-Assertion': pass({ exp: 4e9 }) } }), q = await o.newPage(); o.on('weberror', e => errors.push(e.error().message));
  await q.goto(site.url + '/approve/setups'); await q.waitForSelector('section'); await q.waitForFunction(() => { const i = document.querySelector('section img'); i.scrollIntoView(); return i.complete && i.naturalWidth > 0; });
  assert.match(await q.innerText('section'), /Different night: Week 3 on Wed/); if (shots) await q.screenshot({ path: `${shots}/setup-owner.png`, fullPage: true });
  assert.deepEqual(errors, []);
});
