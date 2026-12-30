// Spots two spellings of what is probably one person. Used by check.js and the test site.
const words = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’.]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);

function oneLetterApart(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const rest = (s, n) => s.slice(i + n);
  return rest(a, 1) === rest(b, 1) || rest(a, 1) === rest(b, 0) || rest(a, 0) === rest(b, 1);
}
const SHORT = { mike: 'michael', bill: 'william', will: 'william', bob: 'robert', rob: 'robert', jim: 'james', tony: 'anthony', dave: 'david', nate: 'nathan', jeff: 'jeffrey', drew: 'andrew', kenny: 'kenneth', jake: 'jacob', zack: 'zachary' };
const full = w => SHORT[w] || w;
const unnamed = s => /^(fill ?in|sub|guest|unknown|player)( \d+)?$/.test(words(s).join(' '));

function likelySame(one, two) {
  if (unnamed(one) || unnamed(two)) return false;
  let a = words(one), b = words(two);
  if (!a.length || !b.length) return false;
  if (a.join('') === b.join('')) return true;
  if (a.length > b.length) [a, b] = [b, a];
  // "DJ" and "DJ Beckford", or "K.L" and "Kevin Lambert".
  if (a.length === 1 && b.length > 1) return a[0] === b[0] || a[0] === b.map(w => w[0]).join('');
  if (a.length === 1) return a[0].length > 4 && oneLetterApart(a[0], b[0]);
  // Same last name, and "Mike" or "M" for "Michael".
  const last = a[a.length - 1] === b[b.length - 1], short = (x, y) => y.startsWith(x) || (x.length > 2 && y.startsWith(x.slice(0, 3)));
  if (last && (full(a[0]) === full(b[0]) || short(a[0], b[0]) || short(b[0], a[0]))) return true;
  return oneLetterApart(a.join(' '), b.join(' '));
}
module.exports = { likelySame };
