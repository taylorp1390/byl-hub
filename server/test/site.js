// Runs the real Worker locally with a real local database and a stand-in for Cloudflare's sign-in keys.
const { Miniflare, Response } = require('miniflare'), esbuild = require('esbuild'), fs = require('fs'), path = require('path');
const { generateKeyPairSync, sign } = require('crypto');
const dir = path.join(__dirname, '..');
// The server hangs up after refusing an oversized upload, and the next request can catch that
// closing connection. Browsers retry on a new one, so the tests do too, once.
const plainFetch = globalThis.fetch;
globalThis.fetch = (...a) => plainFetch(...a).catch(e => {
  if (!e.cause || !['ECONNRESET', 'EPIPE', 'UND_ERR_SOCKET'].includes(e.cause.code)) throw e;
  return plainFetch(...a);
});
const pair = generateKeyPairSync('rsa', { modulusLength: 2048 }), other = generateKeyPairSync('rsa', { modulusLength: 2048 });
const b64 = v => Buffer.from(v).toString('base64url');

function pass(claims = {}, { key = pair.privateKey, alg = 'RS256' } = {}) {
  const body = b64(JSON.stringify({ alg, kid: 'k1' })) + '.' + b64(JSON.stringify({ iss: 'https://team.cloudflareaccess.com', aud: ['aud1'], email: 'owner@example.com', exp: 4e9, ...claims }));
  return body + '.' + sign('sha256', Buffer.from(body), key).toString('base64url');
}

async function start({ port = 0, now } = {}) {
  let script = esbuild.buildSync({ entryPoints: [path.join(dir, 'src/index.js')], bundle: true, format: 'esm', write: false, loader: { '.html': 'text' } }).outputFiles[0].text;
  // Tests can move the clock forward, to check waiting times and games that never arrived.
  script = script.replaceAll('Date.now()', '(Date.now()+(globalThis.__skew||0))');
  if (now) script = `globalThis.__skew=${now - Date.now()};\n` + script;
  const mf = new Miniflare({
    port, modules: true, script, compatibilityDate: '2026-08-01',
    d1Databases: { DB: 'test' },
    assets: { directory: path.join(dir, 'public'), binding: 'ASSETS', routerConfig: { has_user_worker: true, invoke_user_worker_ahead_of_assets: true }, assetConfig: { html_handling: 'none', not_found_handling: 'none' } },
    bindings: { ACCESS_TEAM: 'team', ACCESS_AUD: 'aud1', OWNER_EMAIL: 'owner@example.com', COUNTS_KEY: 'count-secret' },
    outboundService: req => req.url === 'https://team.cloudflareaccess.com/cdn-cgi/access/certs'
      ? Response.json({ keys: [{ kid: 'k1', ...pair.publicKey.export({ format: 'jwk' }) }] }) : new Response('no', { status: 502 })
  });
  const url = (await mf.ready).origin, db = await mf.getD1Database('DB');
  for (const q of fs.readFileSync(path.join(dir, 'schema.sql'), 'utf8').replace(/--.*$/gm, '').split(';').map(s => s.trim()).filter(Boolean)) await db.prepare(q).run();
  const owner = async (p, body, headers = {}) => {
    const res = await fetch(url + '/approve' + p, { method: body ? 'POST' : 'GET', body: body && JSON.stringify(body), headers: { 'Cf-Access-Jwt-Assertion': pass({ exp: 4e9 }), ...(body ? { Origin: url } : {}), ...headers } });
    return { status: res.status, data: await res.json().catch(() => null) };
  };
  const link = async (league, scorer) => (await owner('/add-link', { league, scorer })).data.url;
  return { mf, url, db, owner, link };
}
module.exports = { start, pass, other };
