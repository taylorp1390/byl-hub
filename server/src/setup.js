// The league setup form. Anyone with the address can fill one in; only the owner can read them.
import FORM_PAGE from './setup.html';
import LIST_PAGE from './setups.html';

const HOUR = 3600e3, MAX_FILE = 1.5e6, MAX_BODY = 64 * 1024;
// The form is open to anyone, so these keep a prankster from filling the free database.
const LIMITS = { sendsPerForm: 20, sendsPerHour: 60, filesPerForm: 40, filesPerHour: 200, allFiles: 250e6 };
const ID = /^[0-9a-f]{32}$/, KINDS = ['logo', 'sched', 'roster'], SHOWN = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];
const reply = (data, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
const fail = (error, status) => reply({ error }, status);
// Kept as typed apart from control characters. Pages always show it as text, never as code.
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, '').trim().slice(0, max);

function page(html, style) {
  const nonce = crypto.randomUUID();
  return new Response(html.replaceAll('NONCE', nonce), { headers: {
    'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Referrer-Policy': 'same-origin', 'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': `default-src 'none'; script-src 'nonce-${nonce}'; style-src ${style}; font-src https://fonts.gstatic.com; img-src 'self' blob: data:; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'` } });
}

const SHORT = ['league', 'season', 'gym', 'name', 'phone', 'email', 'format', 'bonus', 'dbl', 'pf', 'to', 'po', 'tie', 'sched', 'alt', 'first', 'start', 'slots', 'courts', 'weeks'];
const LONG = ['schedText', 'avoid', 'rosterText'], COLOR = /^#[0-9a-f]{6}$/i;
export function readForm(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const out = {};
  SHORT.forEach(k => { out[k] = clean(raw[k], 200); });
  LONG.forEach(k => { out[k] = clean(raw[k], 15000); });
  ['c1', 'c2'].forEach(k => { out[k] = COLOR.test(raw[k]) ? raw[k] : ''; });
  out.days = (Array.isArray(raw.days) ? raw.days : []).slice(0, 7).map(d => clean(d, 3));
  out.teams = (Array.isArray(raw.teams) ? raw.teams : []).slice(0, 40).map(t => ({ n: clean(t && t.n, 80), c: COLOR.test(t && t.c) ? t.c : '' })).filter(t => t.n);
  out.files = Object.fromEntries(KINDS.map(k => [k, (Array.isArray(raw.files && raw.files[k]) ? raw.files[k] : []).filter(id => ID.test(id)).slice(0, LIMITS.filesPerForm)]));
  out.adult = raw.adult === true; out.told = raw.told === true;
  return out.league && out.name && out.phone && out.email && out.adult && out.told ? out : null;
}

export async function setupPublic(request, env, url) {
  if (url.pathname === '/setup') return request.method === 'GET' || request.method === 'HEAD' ? page(FORM_PAGE, "'unsafe-inline' https://fonts.googleapis.com") : fail('Not found.', 404);
  if (request.headers.get('Origin') !== url.origin) return fail('Not allowed.', 403);
  const form = request.headers.get('X-Form') || '', now = Date.now(), db = env.DB;
  if (!ID.test(form)) return fail('Please reload the page and try again.', 400);
  const one = (q, ...v) => db.prepare(q).bind(...v).first();

  if (url.pathname === '/api/setup/file') {
    const id = url.searchParams.get('id') || '', kind = url.searchParams.get('kind');
    if (!ID.test(id)) return fail('That file could not be read.', 400);
    if (request.method === 'DELETE') {
      await db.prepare('DELETE FROM setup_files WHERE id = ? AND form_id = ?').bind(id, form).run();
      return reply({ ok: true });
    }
    if (request.method !== 'POST' || !KINDS.includes(kind)) return fail('Not found.', 404);
    const tooBig = () => fail('Too big. Try a photo of it, or paste the text.', 413);
    if (+request.headers.get('Content-Length') > MAX_FILE) return tooBig();
    const data = await request.arrayBuffer();
    if (data.byteLength > MAX_FILE) return tooBig();
    if (!data.byteLength) return fail('That file is empty.', 400);
    const mine = await one('SELECT COUNT(*) AS n FROM setup_files WHERE form_id = ?', form);
    if (mine.n >= LIMITS.filesPerForm) return fail('That is the most files one form can hold.', 429);
    const hour = await one('SELECT COUNT(*) AS n FROM setup_files WHERE added_at > ?', now - HOUR), all = await one('SELECT COALESCE(SUM(size), 0) AS n FROM setup_files');
    if (hour.n >= LIMITS.filesPerHour || all.n + data.byteLength > LIMITS.allFiles) return fail('We can’t take files right now. Please send it to us another way.', 429);
    await db.prepare('INSERT OR IGNORE INTO setup_files (id, form_id, kind, name, type, size, data, added_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(id, form, kind, clean(url.searchParams.get('name'), 120).replace(/\n/g, ' ') || 'file', clean((request.headers.get('Content-Type') || '').split(';')[0], 100), data.byteLength, data, now).run();
    return reply({ ok: true });
  }

  if (request.method !== 'POST') return fail('Not found.', 404);
  const text = await request.text();
  if (text.length > MAX_BODY) return fail('That is too much text for one form. Please send long lists as a file.', 413);
  let raw = null; try { raw = JSON.parse(text); } catch (e) { /* handled below */ }
  const answers = readForm(raw);
  if (!answers) return fail('Some answers are missing. Please check the form.', 400);
  const body = JSON.stringify(answers), last = await one('SELECT body FROM setups WHERE form_id = ? ORDER BY id DESC LIMIT 1', form);
  if (last && last.body === body) return reply({ ok: true }); // the same form sent twice on weak signal
  const mine = await one('SELECT COUNT(*) AS n FROM setups WHERE form_id = ? AND sent_at > ?', form, now - HOUR), hour = await one('SELECT COUNT(*) AS n FROM setups WHERE sent_at > ?', now - HOUR);
  if (mine.n >= LIMITS.sendsPerForm || hour.n >= LIMITS.sendsPerHour) return fail('Too many forms sent. Please try again later.', 429);
  await db.prepare('INSERT INTO setups (form_id, body, sent_at) VALUES (?, ?, ?)').bind(form, body, now).run();
  return reply({ ok: true });
}

// The caller has already checked that this is the owner.
export async function setupOwner(request, env, url) {
  if (request.method !== 'GET') return fail('Not found.', 404);
  if (url.pathname === '/approve/setups') return page(LIST_PAGE, "'unsafe-inline'");
  if (url.pathname === '/approve/setups/list') {
    const rows = (await env.DB.prepare('SELECT s.form_id, s.body, s.sent_at, m.first_at, m.n FROM setups s JOIN (SELECT MAX(id) AS id, MIN(sent_at) AS first_at, COUNT(*) AS n FROM setups GROUP BY form_id) m ON m.id = s.id ORDER BY s.sent_at DESC LIMIT 100').all()).results;
    const files = (await env.DB.prepare('SELECT id, form_id, name, type FROM setup_files WHERE form_id IN (SELECT form_id FROM setups)').all()).results, byId = {};
    files.forEach(f => { byId[f.form_id + f.id] = { id: f.id, name: f.name, image: SHOWN.includes(f.type) }; });
    return reply(rows.map(r => {
      const a = JSON.parse(r.body);
      KINDS.forEach(k => { a.files[k] = a.files[k].map(id => byId[r.form_id + id]).filter(Boolean); });
      return { sentAt: r.sent_at, firstAt: r.first_at, times: r.n, answers: a };
    }));
  }
  if (url.pathname === '/approve/setups/file') {
    const f = await env.DB.prepare('SELECT name, type, data FROM setup_files WHERE id = ?').bind(url.searchParams.get('id') || '').first();
    if (!f) return new Response('Not found', { status: 404 });
    const shown = SHOWN.includes(f.type);
    return new Response(new Uint8Array(f.data), { headers: {
      'Content-Type': shown ? f.type : 'application/octet-stream', 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'; sandbox",
      'Content-Disposition': (shown ? 'inline' : 'attachment') + "; filename*=UTF-8''" + encodeURIComponent(f.name).replace(/['()*]/g, c => '%' + c.charCodeAt(0).toString(16)) } });
  }
  return fail('Not found.', 404);
}
