// Makes each league's Home Screen icon: icon-180.png, icon-192.png, icon-512.png and app.webmanifest.
// Run after changing a league's name, colors or logo: CHROME=/path/to/chrome node tools/icons.js [folder]
// Needs "npm ci" in server/ first.
const fs = require('fs'), path = require('path'), crypto = require('crypto'), vm = require('vm');
const { root, leagues } = require('./leagues.js');
const SIZES = [180, 192, 512];

const initials = name => name.split(/\s+/).map(w => w[0]).join('').slice(0, 3).toUpperCase();
// Changes when the icon needs making again. tools/check.js compares it.
const mark = (L, logo) => crypto.createHash('sha1').update(JSON.stringify([L.name, L.colors.background, L.colors.accent, logo])).digest('hex').slice(0, 8);

function manifest(L, logo) {
  const v = '?v=' + mark(L, logo);
  return JSON.stringify({
    name: L.name, short_name: L.shortName || L.name, start_url: './', scope: './', display: 'standalone',
    background_color: L.colors.background, theme_color: L.colors.background,
    icons: [192, 512].map(n => ({ src: 'icon-' + n + '.png' + v, sizes: n + 'x' + n, type: 'image/png', purpose: 'any' }))
  }, null, 2) + '\n';
}

// The logo on the league's background color, or white initials on its accent color.
function page(L, logo, n) {
  const inside = logo ? `<img src="${logo}" style="width:76%;height:76%;object-fit:contain">`
    : `<b style="font:800 ${n * (initials(L.name).length > 2 ? 0.36 : 0.48)}px Arial,sans-serif;color:#fff;letter-spacing:-.02em">${initials(L.name).replace(/[<&]/g, '')}</b>`;
  return `<body style="margin:0;width:${n}px;height:${n}px;display:flex;align-items:center;justify-content:center;background:${logo ? L.colors.background : L.colors.accent}">${inside}`;
}

async function main() {
  const { chromium } = require(path.join(root, 'server/node_modules/playwright-core'));
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] });
  const only = process.argv[2] && path.normalize(process.argv[2]).replace(/\/$/, '');
  for (const { dir, files } of leagues().filter(l => !only || l.dir === only)) {
    const { L, logo } = vm.runInNewContext(files['league.js'] + '\n' + files['logos.js'] + '\n;({ L: LEAGUE, logo: LEAGUE_LOGO })');
    for (const n of SIZES) {
      const p = await browser.newPage({ viewport: { width: n, height: n } });
      await p.setContent(page(L, logo, n));
      await p.evaluate(() => Promise.all([...document.images].map(i => i.decode())));
      await p.screenshot({ path: path.join(root, dir, 'icon-' + n + '.png') });
      await p.close();
    }
    fs.writeFileSync(path.join(root, dir, 'app.webmanifest'), manifest(L, logo));
    console.log(dir + ': ' + L.name);
  }
  await browser.close();
}
module.exports = { SIZES, manifest };
if (require.main === module) main();
