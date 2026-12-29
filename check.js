/* Answer checking shared by the 9I1 Learning Arena (adapted from the 10I1 Arena):
   flexible number / expression / word matching, and instant marking without AI (keywords for short answers, a checklist for writing). */
(function () {
const words = t => (String(t || '').trim().match(/\S+/g) || []).length;
const SUP = {'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-'};

/* ---------- Flexible answer checking (accept every reasonable way of writing a correct answer) ---------- */
const FX = {};
FX.clean = s => String(s == null ? '' : s).replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '^' + [...m].map(c => SUP[c]).join('')).replace(/½/g, ' 1/2').replace(/¼/g, ' 1/4').replace(/¾/g, ' 3/4').replace(/⅓/g, ' 1/3').replace(/⅔/g, ' 2/3').normalize('NFKC').replace(/⁄/g, '/').replace(/[−–—‒﹣－]/g, '-').replace(/[×✕·⋅]/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/½/g, ' 1/2').replace(/¼/g, ' 1/4').replace(/¾/g, ' 3/4').replace(/⅓/g, ' 1/3').replace(/⅔/g, ' 2/3').trim();
FX.sup = s => s.replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '^' + [...m].map(c => SUP[c]).join(''));
// numbers -----------------------------------------------------------
FX.num = raw => {   // -> number or null; accepts 6,40 · 1 234 · 20 000 · 35% · 3 1/2 · 4.56×10^5 · 4.56e5 · $18 · 12 cm²
  let s = FX.sup(FX.clean(raw)).toLowerCase();
  s = s.replace(/^[a-z]\s*=\s*/, '').replace(/^(about|approx\.?|≈)\s*/, '');
  s = s.replace(/[$£€¥₫]/g, '').replace(/\s*(degrees?|°|cm\^?[23]?|mm\^?[23]?|km\^?[23]?|m\^?[23]?|kg|g|mg|ml|l|litres?|liters?|s|sec|seconds?|mins?|minutes?|h|hours?|hz|khz|j|kj|w|kw|n|v|a|ohms?|Ω|%|pa|kpa|mol|moles?|dm\^?3|years?|days?|units?|people|students|cm3|cm2|m2|m3)\.?$/i, m => /%/.test(m) ? '%' : '');
  s = s.trim();
  let pct = false; if (s.endsWith('%')) { pct = true; s = s.slice(0, -1).trim(); }
  let m = s.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);   // mixed number 3 1/2
  if (m) { const v = Math.abs(+m[1]) + +m[2] / +m[3]; return {v: m[1].startsWith('-') ? -v : v, pct, mixed: true}; }
  s = s.replace(/(\d)\s+(?=\d{3}\b)/g, '$1');          // 20 000
  if (/^-?[1-9]\d{0,2},\d{3}(,\d{3})*(\.\d+)?$/.test(s)) s = s.replace(/,/g, ''); // 1,234
  else s = s.replace(/^(-?\d+),(\d+)$/, '$1.$2');       // 6,40
  m = s.match(/^(-?\d*\.?\d+)\s*(?:\*|x)?\s*10\s*\^\s*\(?(-?\d+)\)?$/) || s.match(/^(-?\d*\.?\d+)e(-?\d+)$/);
  if (m) return {v: +m[1] * Math.pow(10, +m[2]), pct, sf: true};
  m = s.match(/^(-?\d*\.?\d+)\s*\/\s*(\d*\.?\d+)$/); if (m && +m[2]) return {v: +m[1] / +m[2], pct, frac: true};
  if (/^-?\d*\.?\d+$/.test(s)) return {v: +s, pct, dec: (s.split('.')[1] || '').length, sig: s.replace(/^-?0*\.?0*/, '').replace('.', '').length};
  return null;
};
// expressions (algebra, surds, π): compare by value at random points --------
FX.expr = (raw, vars) => {
  let s = FX.sup(FX.clean(raw)).toLowerCase().replace(/\s+/g, '').replace(/^[a-z]=(?=.)/, '').replace(/\*\*/g, '^');
  if (!s || /[=<>]/.test(s) || s.length > 60) return null;
  const toks = []; let k = 0;
  while (k < s.length) { const c = s[k];
    if (/[\d.]/.test(c)) { let j = k; while (j < s.length && /[\d.]/.test(s[j])) j++; toks.push({t: 'n', v: +s.slice(k, j)}); k = j; continue; }
    if (s.startsWith('sqrt', k)) { toks.push({t: 'f'}); k += 4; continue; }
    if (s.startsWith('pi', k)) { toks.push({t: 'n', v: Math.PI}); k += 2; continue; }
    if (/[a-z]/.test(c)) { if (c === 'x' && !vars.has('x') && toks.length && toks[toks.length - 1].t === 'n' && /\d/.test(s[k + 1] || '')) { toks.push({t: 'o', v: '*'}); k++; continue; } toks.push({t: 'v', v: c}); k++; continue; }
    if ('+-*/^()'.includes(c)) { toks.push({t: c === '(' || c === ')' ? c : 'o', v: c}); k++; continue; }
    return null; }
  const out = []; for (let j = 0; j < toks.length; j++) { const a = toks[j - 1], b = toks[j];   // implicit ×
    if (a && (a.t === 'n' || a.t === 'v' || a.t === ')') && (b.t === 'n' || b.t === 'v' || b.t === '(' || b.t === 'f')) out.push({t: 'o', v: '*'}); out.push(b); }
  let p = 0; const peek = () => out[p], eat = () => out[p++];
  const prim = env => { const t = eat(); if (!t) throw 0;
    if (t.t === 'n') return t.v; if (t.t === 'v') { if (!(t.v in env)) throw 0; return env[t.v]; }
    if (t.t === 'f') { const v = (peek() && peek().t === '(') ? (eat(), (() => { const r = add(env); if (!eat() ) throw 0; return r; })()) : pow(env); return Math.sqrt(v); }
    if (t.t === '(') { const v = add(env); const c = eat(); if (!c || c.t !== ')') throw 0; return v; }
    if (t.t === 'o' && t.v === '-') return -pow(env); if (t.t === 'o' && t.v === '+') return pow(env); throw 0; };
  const pow = env => { const b = prim(env); if (peek() && peek().v === '^') { eat(); return Math.pow(b, unary(env)); } return b; };
  const unary = env => { if (peek() && peek().t === 'o' && (peek().v === '-' || peek().v === '+')) { const o = eat().v; const v = unary(env); return o === '-' ? -v : v; } return pow(env); };
  const mul = env => { let v = unary(env); while (peek() && peek().t === 'o' && (peek().v === '*' || peek().v === '/')) { const o = eat().v, r = unary(env); v = o === '*' ? v * r : v / r; } return v; };
  const add = env => { let v = mul(env); while (peek() && peek().t === 'o' && (peek().v === '+' || peek().v === '-')) { const o = eat().v, r = mul(env); v = o === '+' ? v + r : v - r; } return v; };
  const used = new Set(out.filter(t => t.t === 'v').map(t => t.v));
  return {used, ev: env => { p = 0; const v = add(env); if (p !== out.length) throw 0; return v; }};
};
FX.sameExpr = (a, b, q) => {
  const vars = new Set(FX.clean(a).toLowerCase().replace(/sqrt|pi/g, '').match(/[a-z]/g) || []);
  const ea = FX.expr(a, vars), eb = FX.expr(b, vars); if (!ea || !eb) return false;
  const all = [...new Set([...ea.used, ...eb.used])];
  for (let r = 0; r < 4; r++) { const env = {}; all.forEach((v, j) => env[v] = 1.3 + 0.71 * j + 0.37 * r + 0.113 * r * j);
    let x, y; try { x = ea.ev(env); y = eb.ev(env); } catch(e) { return false; }
    if (!isFinite(x) || !isFinite(y) || Math.abs(x - y) > 1e-6 * Math.max(1, Math.abs(x))) return false; }
  return true;
};
// words (science / English) ----------------------------------------------
FX.words = s => FX.clean(s).toLowerCase().replace(/[“”"'’.,;:!?]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^(the|a|an)\s+/, '');
FX.lev = (a, b) => { if (Math.abs(a.length - b.length) > 2) return 9; const d = Array.from({length: a.length + 1}, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
FX.sing = w => w.replace(/(ies)$/, 'y').replace(/(ches|shes|sses|xes)$/, m => m.slice(0, -2)).replace(/([^s])s$/, '$1');
FX.wordOk = (exp, got) => {
  const e = FX.words(exp), g = FX.words(got); if (!e || !g) return false; if (e === g) return true;
  if (/\d/.test(e) && !/^[\d\s.,]+$/.test(e)) return e.replace(/\s/g, '') === g.replace(/\s/g, '');   // formulas, codes: exact apart from spaces/case
  const ew = e.split(' ').map(FX.sing), gw = g.split(' ').map(FX.sing);
  if (ew.join(' ') === gw.join(' ')) return true;
  const tol = w => Math.min(FX.cap == null ? 9 : FX.cap, w.length >= 9 ? 2 : w.length >= 5 ? 1 : 0);   // small spelling slips
  if (ew.length === gw.length && ew.every((w, i) => w === gw[i] || (!/\d/.test(w) && FX.lev(w, gw[i]) <= tol(w)))) return true;
  if (e.length >= 3 && gw.length <= ew.length + 3 && (' ' + gw.join(' ') + ' ').includes(' ' + ew.join(' ') + ' ')) return true;   // "his cousin" for "cousin"
  return false;
};
// main ---------------------------------------------------------------------
FX.need = q => { const t = String(q.t || q.ask || '').toLowerCase(); return {
  fact: /factoris/.test(t), expand: /expand|multiply out/.test(t), prime: /prime factor/.test(t), std: /standard form/.test(t),
  mixed: /mixed number/.test(t), exact: /in terms of (π|pi)|exact|surd|simplest form|rationalise|leave your answer/.test(t), frac: /as a fraction|fraction in its/.test(t), pct: /percentage|%/.test(t) }; };
function checkFlex(q, input){
  const raw = String(input == null ? '' : input).trim(); if (!raw) return false;
  const need = FX.need(q), ans = (q.ans || []).filter(a => typeof a !== 'object');
  const g = FX.num(raw);
  for (const a of q.ans || []) {
    if (typeof a === 'object') { if (g && !g.pct && g.v >= a.min - 1e-9 && g.v <= a.max + 1e-9) return true; if (g && g.pct && g.v / 100 >= a.min - 1e-9 && g.v / 100 <= a.max + 1e-9) return true; continue; }
    const e = FX.num(a);
    if (e && g) {
      if (need.std && !g.sf && Math.abs(e.v) >= 1000) continue;     // must be in standard form
      if (need.mixed && e.mixed && !g.mixed) continue;
      if (need.frac && e.frac && !g.frac) continue;
      const ev = e.pct ? e.v / 100 : e.v, gv = g.pct ? g.v / 100 : g.v;
      const close = (x, y) => Math.abs(x - y) <= 1e-9 * Math.max(1, Math.abs(y));
      if (close(gv, ev) || close(g.v, e.v)) return true;
      if (e.pct && !g.pct && close(g.v, e.v)) return true;   // 35 for 35%
      // student gave more or slightly fewer digits: accept if it rounds to the expected answer (at least 3 s.f.)
      if (e.dec != null && g.dec != null && !e.frac && !!e.pct === !!g.pct) {
        if (g.dec > e.dec && Math.abs(g.v - e.v) <= 0.5 * Math.pow(10, -e.dec) + 1e-12) return true;
        if (g.dec < e.dec && g.sig >= 3 && /s\.?f\b|significant/i.test(String(q.t || '')) && Math.abs(g.v - e.v) <= 0.5 * Math.pow(10, -g.dec) + 1e-12) return true;
      }
      continue;
    }
    const sa = String(a);
    if (/[a-z]/i.test(sa.replace(/sqrt|pi|π|√/gi, '')) || /sqrt|√|pi|π|\^|[()]/i.test(sa) || /\d\s*[*×x]\s*\d/.test(sa)) {   // expression answers
      const gs = FX.sup(FX.clean(raw)).toLowerCase();
      if (need.fact && !/\(/.test(gs)) continue;
      if (need.expand && /\(/.test(gs)) continue;
      if (need.exact && /sqrt|pi/.test(FX.clean(sa).toLowerCase()) && !/sqrt|pi/.test(gs)) continue;
      if (need.prime && (gs.match(/\d+/g) || []).some((n, j, arr) => { const x = +n; const isExp = gs.indexOf('^' + n) >= 0; return !isExp && (x < 2 || [...Array(Math.floor(Math.sqrt(x)) + 1).keys()].slice(2).some(d => x % d === 0)); })) continue;
      if (FX.sameExpr(sa, raw, q)) return true;
    }
    // coordinates / lists: (3, 4) = 3,4 = (3 , 4)
    const lst = s => FX.clean(s).toLowerCase().replace(/[()\[\]{}\s]/g, '').replace(/;/g, ',');
    if (/,/.test(sa) && lst(sa) === lst(raw)) return true;
    // "m = 2, n = 3" in any order
    const pairs = s => { const m = FX.clean(s).toLowerCase().replace(/\s/g, '').match(/[a-z]=-?[\d./]+/g); return m && m.length > 1 ? m.sort().join(',') : null; };
    if (pairs(sa) && pairs(sa) === pairs(raw)) return true;
    if (!e && !g && FX.wordOk(sa, raw)) return true;
  }
  return false;
}


/* ---------- Chấm tự động không cần AI (từ khoá + tiêu chí) ---------- */
const STOPW = new Set('the a an and or of to in on at for by with from is are was were be been it its this that these those as than then so but not no any each one two three mark marks award accept allow ignore must say e.g eg i.e ie also can could should would will may might do does did has have had which who what when where why how there their they them he she his her you your we our us very more most less least only just into onto out up down over under about'.split(' '));
const normW = w => w.toLowerCase().replace(/[’']/g, '').replace(/[^0-9a-zà-ỹ²³½¼¾⅓⅔.\/+−-]/gi, '').replace(/^[.\/+−-]+|[.\/+−-]+$/g, '');
const keyW = t => String(t || '').replace(/\(.*?\)/g, ' ').split(/[\s,:;()"“”=×→]+/).map(normW).filter(w => w && (w.length >= 3 || /\d/.test(w)) && !STOPW.has(w));
const stemW = w => /\d/.test(w) ? w : w.slice(0, Math.max(4, Math.min(6, w.length - 1)));
function localShort(q, ans){
  const guide = String(q.guide || q.ask || '').replace(/\b\d+\s*marks?\s*[:–-]?/gi, ' ').replace(/\bmax(imum)?\s*\d+\b/gi, ' ');
  const have = new Set(keyW(ans).map(stemW)), hasW = w => have.has(stemW(w)) || [...have].some(h => h.length >= 4 && (h.startsWith(stemW(w)) || stemW(w).startsWith(h)));
  const META = new Set(['correct','formulae','formula','balanced','state','symbols','symbol','required','accept','ignore','allow','award','answer','answers','reference','working','method','units','unit','spelling','marks','mark','any','other','sensible','valid','point','points','credit','alternative','alternatives','equivalent','full','condone','penalise','reject']);
  const pts = guide.split(/;|\n|\.\s+/).map(x => x.trim()).filter(x => keyW(x).filter(w => !META.has(w)).length);
  const hit = pt => pt.split(/\s+\/\s+|\s+or\s+|\//).some(alt => { const k = keyW(alt); if (!k.length) return false; const n = k.filter(hasW).length; return n >= Math.min(2, Math.max(1, Math.ceil(k.length * 0.3))); });
  const got = pts.filter(hit).length, M = q.marks || 1;
  let sc = pts.length >= M ? Math.min(M, got) : (pts.length ? Math.round(M * got / pts.length) : 0);
  if (!sc && words(ans) >= 3) { const all = keyW(guide); const n = all.filter(hasW).length; if (all.length && n / all.length >= 0.4) sc = Math.max(1, Math.round(M * n / all.length)); }
  return {score: Math.min(M, sc), feedback_en: `Marked automatically by comparing your answer with the mark scheme (${got}/${pts.length || 1} key points found). Read the marking guide below and check what you missed.`, feedback_vi: `Chấm tự động bằng cách so với đáp án (tìm thấy ${got}/${pts.length || 1} ý chính). Em đọc phần đáp án bên dưới để xem còn thiếu ý nào.`, auto: true};
}
const LINKW = ['however','although','because','firstly','first of all','secondly','finally','in addition','moreover','furthermore','for example','for instance','therefore','as a result','on the other hand','in conclusion','to sum up','also','besides','while','whereas','so that','since','overall','in my opinion','i believe','unfortunately','luckily','then','after that','next'];
function localWrite(q, v){
  const w = words(v), rg = String(q.words || '').match(/(\d+)\D+(\d+)/), lo = rg ? +rg[1] : 100, hi = rg ? +rg[2] : 200;
  const paras = String(v).split(/\n\s*\n|\n(?=\s*\S)/).filter(p => words(p) >= 8).length;
  const low = ' ' + String(v).toLowerCase() + ' ', links = LINKW.filter(l => low.includes(' ' + l + ' ') || low.includes(' ' + l + ',')).length;
  const task = String(q.task || q.t || ''), inc = (task.match(/(?:Include|include|Here are some comments)[:\s]*(.*?)(?:\bLength\b|\bAbout \d|The comments|You can use|$)/) || [])[1] || '';
  const bullets = inc.split(/;|·|“|”/).map(x => x.trim()).filter(x => keyW(x).length >= 2);
  const have = new Set(keyW(v).map(stemW)), cover = bullets.filter(b => { const k = keyW(b); return k.filter(x => have.has(stemW(x))).length >= Math.max(1, Math.ceil(k.length * 0.3)); }).length;
  const sentences = String(v).split(/[.!?]+/).filter(x => words(x) >= 3), avgLen = sentences.length ? w / sentences.length : w;
  const caps = (String(v).match(/(^|[.!?]\s+)[A-Z]/g) || []).length / Math.max(1, sentences.length);
  const chk = [
    [w >= lo && w <= hi + 20, `Length: ${w} words (target ${lo}–${hi})`, `Độ dài: ${w} từ (yêu cầu ${lo}–${hi})`],
    [bullets.length ? cover >= bullets.length : w >= lo, bullets.length ? `Content: ${cover}/${bullets.length} points of the task covered` : 'Content: answers the task', bullets.length ? `Nội dung: có ${cover}/${bullets.length} ý của đề` : 'Nội dung: trả lời đúng đề'],
    [paras >= 3, `Organisation: ${paras} paragraph${paras === 1 ? '' : 's'} (aim for 3 or more)`, `Bố cục: ${paras} đoạn (nên từ 3 đoạn)`],
    [links >= 4, `Linking words: ${links} different (aim for 4 or more)`, `Từ nối: ${links} từ khác nhau (nên từ 4)`],
    [avgLen >= 8 && avgLen <= 25 && caps >= 0.8, 'Sentences: clear length, capital letters and full stops', 'Câu: độ dài vừa phải, viết hoa và chấm câu đúng']
  ];
  const content = bullets.length ? 6 * cover / bullets.length : (w >= lo ? 6 : 3), org = Math.min(2, paras >= 3 ? 2 : paras >= 2 ? 1 : 0) + Math.min(2, links / 2), lang = (avgLen >= 8 && avgLen <= 25 ? 1 : 0) + (caps >= 0.8 ? 1 : 0) + Math.min(1, w / lo);
  let sc10 = Math.round((content * 0.5 + org * 0.9 + lang * 0.7) * 10) / 10; if (w < lo * 0.6) sc10 = Math.min(sc10, 4); { const all = String(v).toLowerCase().match(/[a-z']+/g) || []; if (all.length && new Set(all).size / all.length < 0.35) sc10 = Math.min(sc10, 2); } sc10 = Math.max(0, Math.min(10, sc10));
  return {score: sc10, chk, auto: true, feedback_en: 'Self-check result: marked automatically against the checklist below (content, organisation, language). Your teacher may change the mark.', feedback_vi: 'Chấm tự động theo bảng tiêu chí bên dưới (nội dung, bố cục, ngôn ngữ). Cô có thể điều chỉnh điểm.'};
}

/* ---------- 9I1 adapters ---------- */
const plain = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ');
const oldNorm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[-–_]/g, ' ').replace(/[^a-z0-9 .]/g, '').replace(/\s+/g, ' ').trim();
function numOK(q, raw) {
  const text = plain(q.e && q.e.q), need = FX.need({t: text});
  if (/decimals? (are|is) (also )?accepted/i.test(text)) need.frac = false;
  if (q.unit && q.unit !== '$') raw = raw.replace(new RegExp('\\s*' + q.unit.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$', 'i'), '');
  raw = raw.replace(/\s*°\s*[cf]?\s*$/i, '');
  const g = FX.num(raw); if (!g) return null;
  const A = +q.ans, v = g.pct ? g.v / 100 : g.v, nonInt = Math.abs(A - Math.round(A)) > 1e-9;
  if (need.frac && nonInt && !g.frac) return false;            // "write as a fraction": a decimal is not enough
  const close = (x, y) => Math.abs(x - y) <= 1e-9 * Math.max(1, Math.abs(y));
  if (close(v, A) || close(g.v, A)) return true;
  if (q.tol != null && q.tol !== 0.011 && Math.abs(g.v - A) <= q.tol + 1e-9) return true;   // tolerance written for this question
  if (nonInt && g.dec != null && !g.frac) {                       // rounded answers: 2+ d.p. or 3+ s.f., rounded correctly
    const d = g.dec; if ((d >= 2 || g.sig >= 3) && Math.abs(v - A) <= 0.5 * Math.pow(10, -d) + 1e-12) return true;
  }
  if (g.frac && nonInt && Math.abs(v - A) <= 1e-6) return true;
  return false;
}
function ansOK(q, val) {
  const raw = String(val == null ? '' : val).trim().replace(/^([−–—-])\s+(?=\d)/, '-'); if (!raw) return false;
  const text = plain(q.e && q.e.q);
  try {
    if (q.type === 'calc') { const r = numOK(q, raw); if (r != null) return r; return checkFlex({ans: [String(q.ans)], t: text}, raw); }
    const ans = [].concat(q.ans);
    if (ans.some(a => oldNorm(a) === oldNorm(raw))) return true;
    FX.cap = /^e\d+-/.test(q.id || '') ? 1 : null;   /* English word forms: educate ≠ education */
    try { return checkFlex({ans, t: text}, raw); } finally { FX.cap = null; }
  } catch (e) { return false; }
}
window.CHK = {FX, checkFlex, ansOK, numOK, localShort, localWrite, words, keyW, stemW};
})();
