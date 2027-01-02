/**
 * Business City – lớp 9I1 (Business Studies · Mathematics · Science)
 * Apps Script gắn với một Google Sheet. Học sinh mở link Web App, chọn tên, học;
 * tiến độ tự lưu vào Sheet để giáo viên theo dõi hằng tuần.
 *
 * Cài đặt: xem file HUONG-DAN.md. Chạy hàm setup() một lần sau khi dán code.
 */
const CLASS_NAME = '9I1';
const STUDENTS = ['Betty', 'Ally', 'Tina', 'Hannah', 'Elsa', 'Jessica', 'Katie', 'Jerry', 'Lina'];
const TZ = 'Asia/Ho_Chi_Minh';
const MIN_PER_WEEK = 10;          // số câu tối thiểu mỗi tuần để được tính "Đạt"
const CHUNK = 45000;              // một ô Google Sheet chứa tối đa 50 000 ký tự
/* Coursework (điểm thường xuyên) – Weeks 2–3 of Term 3: average % correct (first try, out of all questions)
   of the Week 2 and Week 3 chapters + up to 1 point (10%) for logging in every day from 21/12 to 03/01. */
/* Weeks: open 0:00 on 'from', close 23:59 on 'to' (Asia/Ho_Chi_Minh). Each subject unit has 3 tasks (quiz, mock, unit test),
   best of 3 tries each; week score = average of the 3 (stats[pk].w) + 10 if the student worked on 7 different days that week (max 100).
   CAT: every 2 weeks = 1 column per subject, /10. Saves for a closed week are ignored 30 minutes after it closes. */
const WEEKS = [
  {w: 2, from: '2026-12-16', to: '2027-01-05', units: {Business: 'business', 'Toán': 'math', Science: 'science', English: 'english9'}},
  {w: 3, from: '2026-12-23', to: '2027-01-05', units: {Business: 'business7', 'Toán': 'math9', Science: 'science2', English: 'english10'}},
  {w: 4, from: '2027-01-04', to: '2027-01-10', units: {}}
];
const CATS = [{n: 1, weeks: [2, 3]}, {n: 2, weeks: [4]}];
const CAT_SUBJ = ['Business', 'Toán', 'Science', 'English'];
/* optional Midterm 3 review (100 questions, Week 3 Science): finishing it adds 1.5 points (15%) to Science CAT 1, max 10 */
const REV = {pk: 'science2', cat: 1, subj: 'Science', add: 1.5};
const revDone_ = st => { const r = st && st[REV.pk] && st[REV.pk].rv; return !!(r && r.n && r.ans >= r.n); };
const GRACE_MIN = 30;
const isTester_ = n => /\(test\)/i.test(n || '');
const weekClosedAt_ = W => new Date(W.to + 'T23:59:59+07:00').getTime() + GRACE_MIN * 60000;
const SUBJ = {business: 'Business Ch6', business7: 'Business Ch7', math: 'Toán Ch8', math9: 'Toán Ch9', science: 'Science C1', science2: 'Science C2', english9: 'English U9', english10: 'English U10'};

function ss_() { return SpreadsheetApp.getActiveSpreadsheet(); }
function sh_(name) { return ss_().getSheetByName(name); }

function doGet() {
  return HtmlService.createTemplateFromFile('Index').evaluate()
    .setTitle('Business City – ' + CLASS_NAME)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
/* JSON API for the Vercel version of the app (POST {fn, args}) */
function doPost(e) {
  const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  try {
    const req = JSON.parse(e.postData.contents || '{}'), a = req.args || [];
    const API = {getStudents: () => getStudents(), loadProgress: () => loadProgress(String(a[0] || '')), saveProgress: () => saveProgress(String(a[0] || ''), String(a[1] || ''), String(a[2] || '{}')), getBoard: () => getBoard()};
    if (!API[req.fn]) return out({ok: false, error: 'unknown function'});
    return out({ok: true, data: API[req.fn]()});
  } catch (err) { return out({ok: false, error: String(err && err.message || err)}); }
}
function include(name) { return HtmlService.createHtmlOutputFromFile(name).getContent(); }

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Business City')
    .addItem('Cập nhật tổng quan tuần này', 'refreshOverview')
    .addItem('Cài đặt lại các tab (giữ dữ liệu)', 'setup')
    .addToUi();
}

/* ---------- setup ---------- */
function setup() {
  const SS = ss_();
  const ds = tab_('DanhSach', ['Học sinh', 'Ghi chú']);
  if (ds.getLastRow() < 2) ds.getRange(2, 1, STUDENTS.length, 1).setValues(STUDENTS.map(n => [n]));
  const tq = tab_('TongQuan', ['Học sinh', 'Tuần này (số câu)', 'Trạng thái tuần này', 'Số tuần đã làm', 'Lần cuối vào', 'Tổng số câu', 'Business %', 'Toán %', 'Science %', 'Chính xác lần đầu', 'Tổng XP', 'Phần còn yếu', 'English %', 'TB 4 môn % (hạn 04/01/2027)']);
  const tt = tab_('TheoTuan', ['Học sinh']);
  tab_('NhatKy', ['Thời gian', 'Học sinh', 'Môn', 'Tuần', 'Số câu mới', 'Đúng lần đầu', 'Đọc bài', 'Tự luận tự chấm', 'Nhiệm vụ hoàn thành']);
  const data = tab_('Data', ['Học sinh', 'Cập nhật', 'Dữ liệu (tự động – không sửa)']);
  data.hideSheet();
  tq.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('Chưa làm').setBackground('#f8d7d3').setRanges([tq.getRange('C2:C')]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('Làm ít').setBackground('#fde3c8').setRanges([tq.getRange('C2:C')]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('Đạt').setBackground('#d5ecdc').setRanges([tq.getRange('C2:C')]).build()
  ]);
  tt.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule().whenNumberGreaterThanOrEqualTo(MIN_PER_WEEK).setBackground('#d5ecdc').setRanges([tt.getRange('B2:BZ')]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenNumberBetween(1, MIN_PER_WEEK - 1).setBackground('#fde3c8').setRanges([tt.getRange('B2:BZ')]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenNumberEqualTo(0).setBackground('#f8d7d3').setRanges([tt.getRange('B2:BZ')]).build()
  ]);
  ['TongQuan', 'TheoTuan', 'NhatKy', 'DanhSach'].forEach((n, i) => { SS.setActiveSheet(sh_(n)); SS.moveActiveSheet(i + 1); });
  ['Sheet1', 'Trang tính1'].forEach(n => { const s = sh_(n); if (s && s.getLastRow() === 0) SS.deleteSheet(s); });
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'refreshOverview').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('refreshOverview').timeBased().everyDays(1).atHour(6).create();
  refreshOverview();
}
function tab_(name, headers) {
  let s = sh_(name);
  if (!s) s = ss_().insertSheet(name);
  if (s.getLastRow() === 0) s.getRange(1, 1, 1, headers.length).setValues([headers]);
  s.getRange(1, 1, 1, Math.max(headers.length, s.getLastColumn())).setFontWeight('bold').setBackground('#243B53').setFontColor('#ffffff');
  s.setFrozenRows(1); s.setFrozenColumns(1);
  return s;
}

/* ---------- students ---------- */
function getStudents() {
  const s = sh_('DanhSach');
  if (!s || s.getLastRow() < 2) return STUDENTS;
  return s.getRange(2, 1, s.getLastRow() - 1, 1).getValues().map(r => String(r[0]).trim()).filter(Boolean);
}
function check_(name) { if (getStudents().indexOf(name) < 0) throw new Error('Tên không có trong danh sách lớp'); }

/* ---------- weeks (Monday-based, Vietnam time) ---------- */
function weekLabel_(d) {
  const day = Number(Utilities.formatDate(d, TZ, 'u'));            // 1 = Monday … 7 = Sunday
  const mon = new Date(d.getTime() - (day - 1) * 86400000);
  return 'Tuần ' + Utilities.formatDate(mon, TZ, 'dd/MM/yyyy');
}
function weekCol_(label) {
  const s = sh_('TheoTuan'), last = s.getLastColumn();
  const heads = s.getRange(1, 1, 1, last).getValues()[0];
  let c = heads.indexOf(label) + 1;
  if (!c) {
    c = last + 1;
    s.getRange(1, c).setValue(label).setFontWeight('bold').setBackground('#243B53').setFontColor('#ffffff');
    const n = Math.max(s.getLastRow() - 1, 0);
    if (n) s.getRange(2, c, n, 1).setValue(0);
  }
  return c;
}
function rowOf_(s, name, create) {
  const n = s.getLastRow();
  if (n >= 2) { const names = s.getRange(2, 1, n - 1, 1).getValues(); for (let i = 0; i < names.length; i++) if (names[i][0] === name) return i + 2; }
  if (!create) return 0;
  s.getRange(n + 1, 1).setValue(name);
  return n + 1;
}

/* ---------- class leaderboard (visible to every student) ---------- */
function getBoard() {
  const cache = CacheService.getScriptCache(), hit = cache.get('board');
  if (hit) return JSON.parse(hit);
  const d = sh_('Data'), n = d.getLastRow(), w = Math.max(d.getLastColumn(), 3);
  const rows = n >= 2 ? d.getRange(2, 1, n - 1, w).getValues() : [];
  const out = getStudents().map(name => {
    const r = rows.find(x => x[0] === name); let stats = {}, xp = 0, last = '', days = [], wd = [], subjMd = {};
    if (r) {
      if (r[1]) last = new Date(r[1]).toISOString();
      try {
        const R = JSON.parse(r.slice(2).join(''));
        Object.keys(R.stats || {}).forEach(k => { const s = R.stats[k] || {}; stats[k] = {pct: s.pct || 0, acc: s.acc == null ? null : s.acc, sc: s.sc || 0, weak: s.weak || [], u: s.u || 0, up: s.up || 0, w: s.w || 0, l: s.l || 0, a: s.a == null ? null : s.a, st: s.st || 0, t: s.t || [], rv: s.rv || null}; });
        days = (R.days || []).slice(-40); wd = (R.wd || []).slice(-60);
        subjMd = {}; Object.keys(R.subj || {}).forEach(k => subjMd[k] = {md: (R.subj[k] || {}).md || {}});
        xp = Object.keys(R.subj || {}).reduce((a, k) => a + ((R.subj[k] || {}).xp || 0), 0);
      } catch (e) {}
    }
    return {name: name, last: last, xp: xp, stats: stats, days: days, wd: wd, subj: subjMd};
  });
  try { cache.put('board', JSON.stringify(out), 60); } catch (e) {}
  return out;
}

/* ---------- progress ---------- */
function loadProgress(name) {
  check_(name);
  const s = sh_('Data'), r = rowOf_(s, name, false);
  if (!r) return '';
  const vals = s.getRange(r, 3, 1, Math.max(s.getLastColumn() - 2, 1)).getValues()[0];
  return vals.join('');
}
function saveProgress(name, json, sumJson) {
  check_(name);
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const now = new Date(), sum = JSON.parse(sumJson || '{}');
    /* full state, split across cells */
    const d = sh_('Data'), r = rowOf_(d, name, true);
    json = keepClosedWeeks_(d, r, name, json, sum, now.getTime());
    const parts = []; for (let i = 0; i < json.length; i += CHUNK) parts.push(json.slice(i, i + CHUNK));
    const width = Math.max(d.getLastColumn() - 2, parts.length);
    const row = parts.concat(Array(width - parts.length).fill(''));
    d.getRange(r, 2).setValue(now);
    d.getRange(r, 3, 1, row.length).setValues([row]);
    /* weekly counts + log */
    const week = weekLabel_(now);
    let n = 0;
    Object.keys(sum.act || {}).forEach(k => {
      const a = sum.act[k]; n += a.n || 0;
      if (a.n || a.reads || a.self || (a.ev && a.ev.length)) sh_('NhatKy').appendRow([now, name, SUBJ[k] || k, week, a.n || 0, a.c || 0, a.reads || 0, a.self || 0, (a.ev || []).join(', ')]);
    });
    const tt = sh_('TheoTuan'), c = weekCol_(week), tr = rowOf_(tt, name, true);
    const cell = tt.getRange(tr, c); cell.setValue((Number(cell.getValue()) || 0) + n);
    /* overview row */
    updateOverviewRow_(name, sum, now);
    try { updateCw_(name, JSON.parse(json)); } catch (e) {}
    try { CacheService.getScriptCache().remove('board'); } catch (e) {}
  } finally { lock.releaseLock(); }
  return true;
}
/* a closed week cannot change any more: put back what was saved before it closed */
function keepClosedWeeks_(d, r, name, json, sum, now) {
  if (isTester_(name)) return json;
  const closed = WEEKS.filter(W => now > weekClosedAt_(W)); if (!closed.length) return json;
  let oldR = {}; try { const w = d.getLastColumn(); if (w >= 3) oldR = JSON.parse(d.getRange(r, 3, 1, w - 2).getValues()[0].join('') || '{}'); } catch (e) { oldR = {}; }
  let R; try { R = JSON.parse(json); } catch (e) { return json; }
  R.subj = R.subj || {}; R.stats = R.stats || {};
  closed.forEach(W => Object.keys(W.units).forEach(k => { const pk = W.units[k];
    if (oldR.subj && oldR.subj[pk]) R.subj[pk] = oldR.subj[pk]; else delete R.subj[pk];
    if (oldR.stats && oldR.stats[pk]) R.stats[pk] = oldR.stats[pk]; else delete R.stats[pk];
    if (sum.stats) { if (oldR.stats && oldR.stats[pk]) sum.stats[pk] = oldR.stats[pk]; else delete sum.stats[pk]; }
    if (sum.act) delete sum.act[pk]; }));
  R.wd = (R.wd || []).filter(x => !closed.some(W => x >= W.from && x <= W.to) || (oldR.wd || []).indexOf(x) >= 0);
  return JSON.stringify(R);
}
function updateOverviewRow_(name, sum, now) {
  const tq = sh_('TongQuan'), r = rowOf_(tq, name, true);
  const st0 = sum.stats || {}, st = {}; Object.keys(st0).forEach(k => { if (st0[k]) st[k] = Object.assign({}, st0[k], {pct: st0[k].up != null ? st0[k].up : st0[k].pct}); });
  const g = k => st[k] ? st[k].pct + '%' : '';
  const bp = ['business', 'business7'].filter(k => st[k]).map(k => st[k].pct), busPct = bp.length ? Math.round(bp.reduce((a, b) => a + b, 0) / 2) : 0;
  const mp = ['math', 'math9'].filter(k => st[k]).map(k => st[k].pct), mathPct = mp.length ? Math.round(mp.reduce((a, b) => a + b, 0) / 2) : 0;
  const accs = Object.keys(st).filter(k => st[k] && st[k].acc != null).map(k => st[k].acc);
  const weak = Object.keys(st).filter(k => st[k] && st[k].weak && st[k].weak.length).map(k => (SUBJ[k] || k) + ': ' + st[k].weak.join(', '));
  if (tq.getRange(1, 13).getValue() !== 'English %') tq.getRange(1, 13, 1, 2).setValues([['English %', 'TB 4 môn % (hạn 04/01/2027)']]).setFontWeight('bold').setBackground('#243B53').setFontColor('#ffffff');
  const sp = ['science', 'science2'].filter(k => st[k]).map(k => st[k].pct), sciPct = sp.length ? Math.round(sp.reduce((a, b) => a + b, 0) / 2) : 0;
  const four = [busPct, mathPct, sciPct, st.english9 ? st.english9.pct : 0];
  const ep = ['english9', 'english10'].filter(k => st[k]).map(k => st[k].pct), engPct = ep.length ? Math.round(ep.reduce((a, b) => a + b, 0) / 2) : 0; four[3] = engPct;
  tq.getRange(r, 13, 1, 2).setValues([[ep.length ? engPct + '%' : '', Math.round(four.reduce((a, b) => a + b, 0) / 4) + '%']]);
  tq.getRange(r, 5).setValue(now);
  tq.getRange(r, 7, 1, 6).setValues([[bp.length ? busPct + '%' : '', mp.length ? mathPct + '%' : '', sp.length ? sciPct + '%' : '', accs.length ? Math.round(accs.reduce((a, b) => a + b, 0) / accs.length) + '%' : '', sum.xp || 0, weak.join(' | ')]]);
  refreshRow_(name);
}
function refreshRow_(name) {
  const tq = sh_('TongQuan'), tt = sh_('TheoTuan');
  const r = rowOf_(tq, name, true), c = weekCol_(weekLabel_(new Date())), tr = rowOf_(tt, name, true);
  const last = tt.getLastColumn(), vals = last > 1 ? tt.getRange(tr, 2, 1, last - 1).getValues()[0].map(v => Number(v) || 0) : [];
  const thisWeek = Number(tt.getRange(tr, c).getValue()) || 0;
  const status = thisWeek === 0 ? 'Chưa làm' : thisWeek < MIN_PER_WEEK ? 'Làm ít' : 'Đạt';
  tq.getRange(r, 2, 1, 3).setValues([[thisWeek, status, vals.filter(v => v > 0).length]]);
  tq.getRange(r, 6).setValue(vals.reduce((a, b) => a + b, 0));
}
/* Runs daily (trigger) and from the menu: makes sure every student and the current week appear. */
function refreshOverview() {
  const names = getStudents(), tt = sh_('TheoTuan');
  weekCol_(weekLabel_(new Date()));
  names.forEach(n => { const tr = rowOf_(tt, n, true); const last = tt.getLastColumn(); for (let c = 2; c <= last; c++) { const cell = tt.getRange(tr, c); if (cell.getValue() === '') cell.setValue(0); } refreshRow_(n); });
}

/* ---------- coursework tab (DiemTX) ---------- */
function cwHeaders_() {
  const h = ['Học sinh'];
  WEEKS.filter(W => Object.keys(W.units).length).forEach(W => { CAT_SUBJ.forEach(c => h.push('Tuần ' + W.w + ' · ' + c + ' (% điểm tuần)')); h.push('Tuần ' + W.w + ' · ngày làm bài (/7)', 'Tuần ' + W.w + ' · thưởng +10%'); });
  h.push('Ôn Midterm 3 (100 câu) · đã làm', 'Thưởng +15% CAT 1 Science');
  CATS.forEach(C => CAT_SUBJ.forEach(c => h.push('CAT ' + C.n + ' (Tuần ' + C.weeks.join('+') + ') · ' + c + ' /10')));
  return h;
}
function updateCw_(name, R) {
  const H = cwHeaders_();
  let s = sh_('DiemTX'); if (!s) s = tab_('DiemTX', H);
  if (s.getLastRow() > 1 && s.getRange(1, 2).getValue() !== H[1]) s.getRange(2, 1, s.getLastRow() - 1, Math.max(s.getLastColumn(), H.length)).clearContent();
  if (s.getLastColumn() > H.length) s.getRange(1, H.length + 1, Math.max(s.getLastRow(), 1), s.getLastColumn() - H.length).clearContent();
  s.getRange(1, 1, 1, H.length).setValues([H]).setFontWeight('bold').setBackground('#b3261e').setFontColor('#ffffff').setWrap(true);
  const st = R.stats || {}, wd = R.wd || [], today = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd');
  const days = W => wd.filter((x, i, a) => a.indexOf(x) === i && x >= W.from && x <= W.to).length;
  const score = (W, c) => { const pk = W.units[c]; if (!pk) return null; return Math.min(100, ((st[pk] && st[pk].w) || 0) + (days(W) >= 7 ? 10 : 0)); };
  const row = [name];
  WEEKS.filter(W => Object.keys(W.units).length).forEach(W => { const open = today >= W.from; CAT_SUBJ.forEach(c => row.push(open ? score(W, c) : '')); row.push(open ? days(W) : '', open ? (days(W) >= 7 ? 'Có' : 'Chưa') : ''); });
  const rv = (st[REV.pk] && st[REV.pk].rv) || null, rb = revDone_(st);
  row.push(rv ? rv.ans + '/' + rv.n : '', rb ? 'Có' : 'Chưa');
  CATS.forEach(C => CAT_SUBJ.forEach(c => { const v = WEEKS.filter(W => C.weeks.indexOf(W.w) >= 0 && W.units[c] && today >= W.from).map(W => score(W, c)); const bonus = C.n === REV.cat && c === REV.subj && rb ? REV.add : 0; row.push(v.length ? Math.min(10, Math.round(v.reduce((a, b) => a + b, 0) / v.length) / 10 + bonus) : ''); }));
  const r = rowOf_(s, name, true);
  s.getRange(r, 1, 1, row.length).setValues([row]);
}

/* Rebuild every row of the DiemTX tab from the saved data (run once after the column layout changes). */
function rebuildDiemTX() {
  const d = sh_('Data'), n = d.getLastRow(), w = Math.max(d.getLastColumn(), 3);
  const rows = n >= 2 ? d.getRange(2, 1, n - 1, w).getValues() : [];
  const s = sh_('DiemTX'); if (s && s.getLastRow() > 1) s.getRange(2, 1, s.getLastRow() - 1, s.getLastColumn()).clearContent();
  rows.forEach(r => { if (!r[0]) return; try { updateCw_(r[0], JSON.parse(r.slice(2).join(''))); } catch (e) {} });
}
