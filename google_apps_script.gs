// Paste into Extensions > Apps Script of a Google Sheet, then Deploy > New deployment > Web app
// (Execute as: Me, Who has access: Anyone). Copy the Web App URL into config.js.
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var d = JSON.parse(e.postData.contents);
  var keys = Object.keys(d);
  if (sheet.getLastRow() === 0) sheet.appendRow(["Timestamp"].concat(keys));
  sheet.appendRow([new Date()].concat(keys.map(function (k) { return d[k]; })));
  return ContentService.createTextOutput("ok");
}
