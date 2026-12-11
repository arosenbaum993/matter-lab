/**
 * Matter Lab results backend (Google Apps Script, bound to a Google Sheet).
 * Students POST their station submissions here. The teacher page reads results
 * and saves writing scores, but only with the password stored in Script Properties.
 *
 * Setup: Project Settings > Script Properties > add TEACHER_PASSWORD = (your password)
 */
const SHEET_NAME = 'Results';
const HEAD = ['id', 'timestamp', 'student', 'period', 'week', 'station', 'stationPart', 'stationTitle', 'std',
  'auto', 'autoMax', 'tasks', 'writing', 'writingScores'];

function doGet() {
  return out_({ ok: true, msg: 'Matter Lab endpoint is running.' });
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, error: 'Bad request' }); }
  if (d.action === 'submit') return submit_(d);
  if (!checkPw_(d.pw)) return out_({ ok: false, error: 'Wrong password' });
  if (d.action === 'results') return results_();
  if (d.action === 'score') return score_(d);
  return out_({ ok: false, error: 'Unknown action' });
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEAD);
    sh.setFrozenRows(1);
  }
  return sh;
}

function checkPw_(pw) {
  const real = PropertiesService.getScriptProperties().getProperty('TEACHER_PASSWORD');
  return !!real && String(pw || '') === real;
}

function submit_(d) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = sheet_();
    const id = String(d.id || '');
    if (id && sh.getRange('A:A').createTextFinder(id).matchEntireCell(true).findNext()) {
      return out_({ ok: true, duplicate: true });
    }
    sh.appendRow([
      id, d.ts || new Date().toISOString(), clean_(d.student), clean_(d.period), d.week, clean_(d.station),
      clean_(d.stationPart), clean_(d.stationTitle), clean_(d.std), d.auto, d.autoMax,
      JSON.stringify(d.tasks || []), JSON.stringify(d.writing || []), '{}'
    ]);
    return out_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function results_() {
  const sh = sheet_();
  const vals = sh.getDataRange().getValues();
  const head = vals.shift();
  const rows = vals.filter(r => r[0] !== '').map(r => {
    const o = {};
    head.forEach((h, i) => o[h] = r[i]);
    ['tasks', 'writing', 'writingScores'].forEach(k => { try { o[k] = JSON.parse(o[k] || (k === 'writingScores' ? '{}' : '[]')); } catch (e) { o[k] = k === 'writingScores' ? {} : []; } });
    if (o.timestamp instanceof Date) o.timestamp = o.timestamp.toISOString();
    return o;
  });
  return out_({ ok: true, rows: rows });
}

function score_(d) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = sheet_();
    const cell = sh.getRange('A:A').createTextFinder(String(d.id)).matchEntireCell(true).findNext();
    if (!cell) return out_({ ok: false, error: 'Submission not found' });
    const col = HEAD.indexOf('writingScores') + 1;
    const rng = sh.getRange(cell.getRow(), col);
    let cur = {};
    try { cur = JSON.parse(rng.getValue() || '{}'); } catch (e) { }
    if (d.score === '' || d.score == null) delete cur[d.writeId]; else cur[d.writeId] = Number(d.score);
    rng.setValue(JSON.stringify(cur));
    return out_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function clean_(v) {
  // Block spreadsheet formula injection from student-typed text.
  const s = String(v == null ? '' : v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
