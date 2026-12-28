// Google Sheet script. Every hour it writes how many games are waiting, and emails the
// sheet's owner once a day if one has waited 24 hours. It only ever sees counts.
// Project Settings > Script properties: SITE (https://...) and COUNTS_KEY. Then run setUp once.
function setUp() {
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('update').timeBased().everyHours(1).create();
  update();
}

function update() {
  var props = PropertiesService.getScriptProperties(), site = props.getProperty('SITE').replace(/\/$/, '');
  var res = UrlFetchApp.fetch(site + '/api/counts', { headers: { Authorization: 'Bearer ' + props.getProperty('COUNTS_KEY') }, muteHttpExceptions: true });
  // Leave the old numbers and their time in place, so stale numbers look stale.
  if (res.getResponseCode() !== 200) throw new Error('Could not read the counts: ' + res.getResponseCode());
  var c = JSON.parse(res.getContentText()), book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName('Waiting games') || book.insertSheet('Waiting games');
  sheet.getRange(1, 1, 2, 5).setValues([
    ['Waiting', 'Needs a look', 'Longest wait (hours)', 'Not received', 'Updated'],
    [c.waiting, c.needsLook, c.longestWaitHours, c.notReceived, new Date().toISOString()]
  ]);
  if (c.longestWaitHours < 24) return;
  var today = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
  if (props.getProperty('LAST_EMAIL') === today) return;
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'A game has waited ' + c.longestWaitHours + ' hours for you',
    c.waiting + (c.waiting === 1 ? ' game is' : ' games are') + ' waiting to be approved.\n\n' + site + '/approve');
  props.setProperty('LAST_EMAIL', today);
}
