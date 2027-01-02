"""9I1 Learning Arena – parent report images (one PNG per student).

Usage:
  python report.py --data data.json --log log.json --from 2026-12-29 --to 2026-12-30 [--final] --out out/
  data.json : {"Betty": <saved app state>, ...}  (Google Sheet 9I1, tab Data: column C onwards joined)
  log.json  : rows of the NhatKy tab (first row = headers)
Each student's saved work is loaded into the real app (headless Chromium) so tasks and scores are
computed exactly as the students see them.
"""
import argparse, asyncio, base64, datetime as dt, html, json, os, pathlib
from playwright.async_api import async_playwright

HERE = pathlib.Path(__file__).resolve().parent
APP = HERE.parent.parent            # repository root (index.html, app.js …)
SUBJ = [('math', 'Toán', '#2f6fde'), ('sci', 'Science', '#8a4fd8'), ('eng', 'ESL (Tiếng Anh)', '#e0484f'), ('bus', 'Business', '#2fa45a')]
LOGMAP = [('Toán', 'math'), ('Science', 'sci'), ('English', 'eng'), ('Business', 'bus')]
TASKS = ['Quiz', 'Mock', 'Unit test']
WDAY = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật']
DEADLINE = '23:59 thứ Ba 05/01/2027'
FOOT = 'Đây là tin nhắn tự động của 9I1 Learning Arena. Nếu Quý Phụ huynh thấy phiền, có thể nhắn Ms. Sunny để ngưng cập nhật.'

def days(a, b):
    d = dt.date.fromisoformat(a)
    while d <= dt.date.fromisoformat(b):
        yield d; d += dt.timedelta(days=1)

def log_by_day(rows):
    out = {}
    for r in rows[1:]:
        try:
            t = dt.datetime.strptime(r[0].strip(), '%m/%d/%Y %H:%M:%S').date()
        except Exception:
            continue
        sid = next((s for k, s in LOGMAP if str(r[2]).startswith(k)), None)
        if sid:
            out.setdefault((r[1], t.isoformat()), set()).add(sid)
    return out

def card(name, rep, act, a, b, final):
    esc = html.escape
    sname = {s: n for s, n, _ in SUBJ}; scol = {s: c for s, _, c in SUBJ}
    rows = []
    for d in days(a, b):
        key = d.isoformat(); subs = act.get((name, key), set())
        worked = bool(subs) or key in rep['wd']
        chips = ''.join(f'<span class="chip" style="background:{scol[s]}">{esc(sname[s])}</span>' for s, _, _ in SUBJ if s in subs)
        status = '<span class="ok">✅ Có vào làm bài</span>' if worked else '<span class="no">⭕ Chưa vào làm bài</span>'
        rows.append(f'<tr><td class="day">{WDAY[d.weekday()]}<br><small>{d:%d/%m/%Y}</small></td><td>{status}<div class="chips">{chips or ("<small>(môn chưa ghi nhận)</small>" if worked else "")}</div></td></tr>')
    units = rep['units']; done = total = 0; prog = []
    for s, n, c in SUBJ:
        cells = []
        for w in (2, 3):
            u = next((u for u in units.values() if u['w'] == w and u['sid'] == s), None)
            if not u:
                cells.append('<td>—</td>'); continue
            k = sum(1 for t in u['tasks'] if t['done']); done += k; total += 3
            dots = ''.join(f'<span class="dot {"y" if t["done"] else "n"}">{"✓" if t["done"] else "✗"} {TASKS[i]}</span>' for i, t in enumerate(u['tasks']))
            cells.append(f'<td><b class="{"full" if k == 3 else "part" if k else "zero"}">{k}/3 nhiệm vụ</b> · {u["score"]}%<div class="dots">{dots}</div></td>')
        prog.append(f'<tr><td class="sub" style="border-left:8px solid {c}">{esc(n)}</td>{"".join(cells)}</tr>')
    catrows = []; cat = (rep.get('cat') or [{}])[0]; cv = []
    for s, n, c in SUBJ:
        w2 = next((u for u in units.values() if u['w'] == 2 and u['sid'] == s), {}); w3 = next((u for u in units.values() if u['w'] == 3 and u['sid'] == s), {})
        m = ((cat.get('subj') or {}).get(s) or {}).get('mark')
        if m is not None: cv.append(m)
        mk = '—' if m is None else f'{m:.1f}'
        cls = 'a' if m is not None and m >= 8 else 'b' if m is not None and m >= 6.5 else 'c' if m is not None and m >= 5 else 'd'
        catrows.append(f'<tr><td class="sub" style="border-left:8px solid {c}">{esc(n)}</td><td>{w2.get("week", 0)}%</td><td>{w3.get("week", 0)}%</td><td><span class="mark {cls}">{mk}</span></td></tr>')
    left = total - done
    if final:
        warn = f'<div class="warn"><b>⚠️ Hạn chót là {DEADLINE}.</b> Con cần hoàn thành tất cả bài trước hạn. Sau hạn, điểm hiện tại sẽ được tính luôn là điểm thường xuyên, không thể làm lại hay gỡ điểm.<br><small>Con còn {left} nhiệm vụ chưa xong.</small></div>' if left else '<div class="good">🎉 Con đã hoàn thành tất cả nhiệm vụ của Tuần 2 và Tuần 3.</div>'
    else:
        warn = f'<div class="warn"><b>⚠️ Con còn {left} nhiệm vụ chưa hoàn thành.</b> Hạn chót: {DEADLINE}. Sau hạn hệ thống tự khóa, không ghi điểm.</div>' if left else '<div class="good">🎉 Con đã hoàn thành tất cả nhiệm vụ của Tuần 2 và Tuần 3.</div>'
    da, db = dt.date.fromisoformat(a), dt.date.fromisoformat(b)
    css = (HERE / 'card.css').read_text(encoding='utf-8')
    for f in (HERE / 'fonts').glob('*.woff2'):
        css = css.replace('url(FONTDIR/' + f.name + ')', 'url(data:font/woff2;base64,' + base64.b64encode(f.read_bytes()).decode() + ')')
    return f'''<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><style>{css}</style></head><body><div class="card">
<div class="head"><div class="brand">9I1 Learning Arena</div><h1>Báo cáo học tập · {esc(name)}</h1><p>{da:%d/%m} – {db:%d/%m/%Y} · điểm thường xuyên Toán, Science, ESL, Business</p></div>
<h2>Hoạt động từng ngày</h2><table class="act">{"".join(rows)}</table>
<h2>Tiến độ nhiệm vụ <small>(mỗi môn mỗi tuần có 3 nhiệm vụ)</small></h2>
<table class="prog"><tr><th>Môn</th><th>Tuần 2</th><th>Tuần 3</th></tr>{"".join(prog)}</table>
<p class="sum">Đã hoàn thành <b>{done}/{total}</b> nhiệm vụ</p>
<h2>Điểm thường xuyên (tạm tính) <small>= trung bình điểm Tuần 2 và Tuần 3, thang 10</small></h2>
<table class="prog cat"><tr><th>Môn</th><th>Tuần 2</th><th>Tuần 3</th><th>Điểm TX /10</th></tr>{"".join(catrows)}</table>
<p class="note2">Điểm tuần = trung bình điểm cao nhất của 3 nhiệm vụ (+10% nếu làm bài đủ 7 ngày). Điểm còn thay đổi đến hạn chót {DEADLINE}.</p>{warn}
<p class="foot">{FOOT}</p></div></body></html>'''

async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--data', required=True); ap.add_argument('--log', required=True)
    ap.add_argument('--from', dest='a', required=True); ap.add_argument('--to', dest='b', required=True)
    ap.add_argument('--final', action='store_true'); ap.add_argument('--out', default='out')
    ap.add_argument('--only', default=''); ap.add_argument('--names', default='')
    o = ap.parse_args()
    data = json.load(open(o.data, encoding='utf-8')); act = log_by_day(json.load(open(o.log, encoding='utf-8')))
    names = [n for n in (o.names.split(',') if o.names else data.keys()) if n and '(test)' not in n]
    if o.only: names = [n for n in names if n in o.only.split(',')]
    out = pathlib.Path(o.out); out.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch()
        async def rt(r):
            u = r.request.url
            if u.endswith('/config.js'): await r.fulfill(body='', content_type='text/javascript')   # offline: no Google Sheet
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        shot = await b.new_page(viewport={'width': 1080, 'height': 800}, device_scale_factor=1)
        for n in names:
            R = data.get(n) or {'v': 2, 'name': n, 'subj': {}, 'stats': {}, 'wd': []}
            ctx = await b.new_context(); page = await ctx.new_page(); await page.route('**/*', rt)
            await page.add_init_script('localStorage.clear(); localStorage.setItem("bc-ibs-v2", ' + json.dumps(json.dumps(R)) + ');')
            await page.goto((APP / 'index.html').as_uri()); await page.wait_for_timeout(500)
            rep = await page.evaluate("window.__report()"); await ctx.close()
            await shot.set_content(card(n, rep, act, o.a, o.b, o.final)); await shot.wait_for_timeout(300)
            el = await shot.query_selector('.card')
            await el.screenshot(path=str(out / f'{n}.png'))
            print('ok', n)
        await b.close()

if __name__ == '__main__':
    asyncio.run(main())
