// Cloudflare Access signs every request it lets through. This checks the signature, so the
// approval page stays shut if Access is ever switched off or set up wrongly.
let cached = { url: '', at: 0, keys: [] };
const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const json = s => JSON.parse(new TextDecoder().decode(bytes(s)));

async function signingKeys(url, fresh) {
  if (!fresh && cached.url === url && Date.now() - cached.at < 3600e3) return cached.keys;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Access keys: ' + res.status);
  cached = { url, at: Date.now(), keys: (await res.json()).keys };
  return cached.keys;
}

export async function isOwner(request, env) {
  if (!env.ACCESS_TEAM || !env.ACCESS_AUD || !env.OWNER_EMAIL) return false;
  const parts = (request.headers.get('Cf-Access-Jwt-Assertion') || '').split('.');
  if (parts.length !== 3) return false;
  try {
    const head = json(parts[0]), claims = json(parts[1]), issuer = 'https://' + env.ACCESS_TEAM + '.cloudflareaccess.com';
    if (head.alg !== 'RS256' || claims.iss !== issuer) return false;
    const find = keys => keys.find(k => k.kid === head.kid), url = issuer + '/cdn-cgi/access/certs';
    const jwk = find(await signingKeys(url)) || find(await signingKeys(url, true));
    if (!jwk) return false;
    const key = await crypto.subtle.importKey('jwk', { kty: jwk.kty, n: jwk.n, e: jwk.e }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const signed = new TextEncoder().encode(parts[0] + '.' + parts[1]);
    if (!await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, bytes(parts[2]), signed)) return false;
    const now = Date.now() / 1000;
    return claims.exp > now && (!claims.nbf || claims.nbf <= now + 60) && [].concat(claims.aud).includes(env.ACCESS_AUD) &&
      String(claims.email || '').toLowerCase() === env.OWNER_EMAIL.toLowerCase();
  } catch (e) { console.error('Access check failed', e.message); return false; }
}
