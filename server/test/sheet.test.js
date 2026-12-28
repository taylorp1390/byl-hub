const test = require('node:test'), assert = require('node:assert'), vm = require('vm'), fs = require('fs'), path = require('path');
const code = fs.readFileSync(path.join(__dirname, '../waiting-games-sheet.gs'), 'utf8');
function run(counts, props = {}, status = 200) {
  const mail = [], cells = []; Object.assign(props, { SITE: 'https://x.test/', COUNTS_KEY: 'k' });
  const sheet = { getRange: () => ({ setValues: v => cells.push(v) }) };
  const go = () => vm.runInNewContext(code + '\nupdate()', {
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k] || null, setProperty: (k, v) => { props[k] = v; } }) },
    UrlFetchApp: { fetch: url => { assert.equal(url, 'https://x.test/api/counts'); return { getResponseCode: () => status, getContentText: () => JSON.stringify(counts) }; } },
    SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: () => null, insertSheet: () => sheet }) },
    Utilities: { formatDate: () => '2027-01-06' }, Session: { getScriptTimeZone: () => 'x', getEffectiveUser: () => ({ getEmail: () => 'me' }) },
    MailApp: { sendEmail: (...a) => mail.push(a) }
  });
  return { go, mail, cells };
}
test('writes counts, and emails once a day only after 24 hours', () => {
  const early = run({ waiting: 1, needsLook: 0, longestWaitHours: 23, notReceived: 2 }); early.go();
  assert.equal(early.mail.length, 0); assert.deepEqual([...early.cells[0][1]].slice(0, 4), [1, 0, 23, 2]);
  const late = run({ waiting: 2, needsLook: 1, longestWaitHours: 24, notReceived: 0 }); late.go(); late.go();
  assert.equal(late.mail.length, 1); assert.match(late.mail[0][2], /2 games are waiting[^]*https:\/\/x\.test\/approve/);
});
test('a failed read leaves the old numbers alone', () => {
  const r = run({}, {}, 500); assert.throws(r.go); assert.equal(r.cells.length, 0);
});
