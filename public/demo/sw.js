// Lets the Scorekeeper open without a connection. The same file sits in every league folder.
// With signal, the newest files are used. Without it, the last ones that loaded. The Hub is left alone.
const CACHE = 'scorekeeper:' + self.registration.scope, HERE = self.registration.scope;
const PAGE = HERE + 'scorekeeper.html', FILES = [PAGE, HERE + 'league.js', HERE + 'roster.js'];
const WAIT = 4000; // a weak gym signal should not hold up the page

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const url = e.request.url.split(/[?#]/)[0];
  if (e.request.method !== 'GET' || !FILES.includes(url)) return;
  if (url !== PAGE && e.request.referrer.split(/[?#]/)[0] !== PAGE) return;
  const fresh = fetch(url, { cache: 'no-cache' }).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(url, res.clone());
    return res;
  });
  const saved = () => caches.open(CACHE).then(c => c.match(url));
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith((async () => {
    const first = await Promise.race([fresh.catch(() => null), new Promise(r => setTimeout(r, WAIT, null))]);
    if (first && first.ok) return first;
    return (await saved()) || fresh;
  })());
});
