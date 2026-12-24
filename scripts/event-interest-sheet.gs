// Deploy this Apps Script as a web app executed as the owner/editor of BOTH spreadsheets.
// Set EVENT_INTEREST_SHEET_SECRET in Script Properties (at least 32 random characters).
// Restrict both spreadsheets to authorized staff BEFORE enabling the website integration.
const REGISTRATION_SHEETS = Object.freeze({
  'january-2027': {
    id: '117MPf28aeal2wHiPgzIaW-ODpZXWAug4ozVve9kl3BQ',
    headers: ['Submitted at (UTC)','Submission ID','Event','Email','Selected tickers','Selected companies','Suggested companies','Source','Environment']
  },
  'february-2027': {
    id: '1ARwTTu0YuP-zRX290ohUEDcwmFAgKvGPb5kbkyy1ZJ8',
    headers: ['Submitted at (UTC)','Submission ID','Event','First name','Last name','Email','Phone','Likelihood','Role','Source','Environment']
  }
});

function doPost(e) {
  const reply = body => ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
  let p;
  try { p = JSON.parse(e.postData.contents); } catch (_) { return reply({ok:false}); }
  const secret = PropertiesService.getScriptProperties().getProperty('EVENT_INTEREST_SHEET_SECRET');
  if (!secret || secret.length < 32 || !p || p.secret !== secret || !Object.prototype.hasOwnProperty.call(REGISTRATION_SHEETS,p.event_id) || !p.email || !p.submission_id || !p.submitted_at || !['preview','production'].includes(p.environment)) return reply({ok:false});
  const cfg = REGISTRATION_SHEETS[p.event_id];
  // Quote all formula-leading user text, including phone numbers and suggested companies.
  const cell = v => { const s = String(v == null ? '' : v); return /^[\s]*[=+\-@]|^[\t\r\n]/.test(s) ? "'" + s : s; };
  const lock = LockService.getScriptLock();
  try {
    let values;
    if (p.event_id === 'january-2027') {
      if (!Array.isArray(p.selected) || !Array.isArray(p.suggestions) || (!p.selected.length && !p.suggestions.length)) return reply({ok:false});
      values = [p.submitted_at,p.submission_id,p.event_id,p.email,p.selected.map(c=>c.ticker).join('\n'),p.selected.map(c=>c.name).join('\n'),p.suggestions.join('\n'),p.src,p.environment];
    } else {
      if (!p.first_name || !p.last_name || !p.role || !p.likelihood) return reply({ok:false});
      values = [p.submitted_at,p.submission_id,p.event_id,p.first_name,p.last_name,p.email,p.phone,p.likelihood,p.role,p.src,p.environment];
    }
    lock.waitLock(10000);
    const ss = SpreadsheetApp.openById(cfg.id);
    const sheet = ss.getSheetByName('Sheet1');
    if (!sheet) return reply({ok:false});
    if (!sheet.getLastRow()) {
      sheet.appendRow(cfg.headers);
      sheet.setFrozenRows(1);
    } else {
      const headers = sheet.getRange(1,1,1,cfg.headers.length).getValues()[0];
      if (JSON.stringify(headers) !== JSON.stringify(cfg.headers)) return reply({ok:false});
    }
    // No email deduplication: every successful submission creates its own row.
    const row = sheet.getLastRow() + 1;
    if (row > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 100);
    const range = sheet.getRange(row,1,1,values.length);
    range.setNumberFormat('@'); // Preserve leading zeros, plus signs, timestamps and text.
    range.setValues([values.map(cell)]);
    SpreadsheetApp.flush();
    // Confirm all values were written as displayed, without interpreting formulas.
    const stored = range.getDisplayValues()[0];
    const expected = values.map(v => String(v == null ? '' : v));
    if (JSON.stringify(stored) !== JSON.stringify(expected)) return reply({ok:false});
    return reply({ok:true,spreadsheetId:ss.getId(),event_id:p.event_id,submission_id:p.submission_id,row});
  } catch (_) { return reply({ok:false}); }
  finally { if (lock.hasLock()) lock.releaseLock(); }
}
