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
/* Coursework (CAT): every 2 weeks = 1 column per subject. CAT 1 = Week 2; CAT 2 = Weeks 3 + 4 (Week 4 units added later).
   Mark /10 = average "% correct first try" (u) of the units + up to 1 point for logging in every day in that period. */
const CATS = [
  {n: 1, from: '2026-12-16', to: '2026-12-27', subj: [['Business', ['business']], ['Toán', ['math']], ['Science', ['science']], ['English', ['english9']]]},
  {n: 2, from: '2026-12-28', to: '2027-01-10', subj: [['Business', ['business7']], ['Toán', ['math9']], ['Science', ['science2']], ['English', ['english10']]]}
];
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
    const r = rows.find(x => x[0] === name); let stats = {}, xp = 0, last = '', days = [], subjMd = {};
    if (r) {
      if (r[1]) last = new Date(r[1]).toISOString();
      try {
        const R = JSON.parse(r.slice(2).join(''));
        Object.keys(R.stats || {}).forEach(k => { const s = R.stats[k] || {}; stats[k] = {pct: s.pct || 0, acc: s.acc == null ? null : s.acc, sc: s.sc || 0, weak: s.weak || [], u: s.u || 0, up: s.up || 0}; });
        days = (R.days || []).slice(-40);
        subjMd = {}; Object.keys(R.subj || {}).forEach(k => subjMd[k] = {md: (R.subj[k] || {}).md || {}});
        xp = Object.keys(R.subj || {}).reduce((a, k) => a + ((R.subj[k] || {}).xp || 0), 0);
      } catch (e) {}
    }
    return {name: name, last: last, xp: xp, stats: stats, days: days, subj: subjMd};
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
  CATS.forEach(C => {
    C.subj.forEach(c => h.push('CAT ' + C.n + ' · ' + c[0] + ' (% đúng)'));
    h.push('CAT ' + C.n + ' · ngày vào học (' + C.from.slice(8) + '/' + C.from.slice(5, 7) + '–' + C.to.slice(8) + '/' + C.to.slice(5, 7) + ')', 'CAT ' + C.n + ' · điểm cộng (tối đa 1)');
    C.subj.forEach(c => h.push('CAT ' + C.n + ' · ' + c[0] + ' /10'));
  });
  return h;
}
function updateCw_(name, R) {
  const H = cwHeaders_();
  let s = sh_('DiemTX'); if (!s) s = tab_('DiemTX', H);
  if (s.getLastRow() > 1 && s.getRange(1, 2).getValue() !== H[1]) s.getRange(2, 1, s.getLastRow() - 1, Math.max(s.getLastColumn(), H.length)).clearContent();
  if (s.getLastColumn() > H.length) s.getRange(1, H.length + 1, Math.max(s.getLastRow(), 1), s.getLastColumn() - H.length).clearContent();
  s.getRange(1, 1, 1, H.length).setValues([H]).setFontWeight('bold').setBackground('#b3261e').setFontColor('#ffffff').setWrap(true);
  const st = R.stats || {}, u = k => (st[k] && st[k].u) || 0;
  const today = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'), dnow = new Date(today + 'T00:00:00Z').getTime();
  const row = [name];
  CATS.forEach(C => {
    const d0 = new Date(C.from + 'T00:00:00Z').getTime(), len = Math.round((new Date(C.to + 'T00:00:00Z').getTime() - d0) / 86400000) + 1;
    const elapsed = Math.max(0, Math.min(len, Math.round((dnow - d0) / 86400000) + 1));
    const n = (R.days || []).filter(x => x >= C.from && x <= C.to).length, bonus = elapsed ? Math.min(1, n / elapsed) : 0;
    C.subj.forEach(c => row.push(elapsed ? Math.round(c[1].reduce((a, k) => a + u(k), 0) / c[1].length) : ''));
    row.push(elapsed ? n + '/' + elapsed : '', elapsed ? Math.round(bonus * 10) / 10 : '');
    C.subj.forEach(c => { const avg = c[1].reduce((a, k) => a + u(k), 0) / c[1].length; row.push(elapsed ? Math.round(Math.min(10, avg / 10 + bonus) * 10) / 10 : ''); });
  });
  const r = rowOf_(s, name, true);
  s.getRange(r, 1, 1, row.length).setValues([row]);
}
