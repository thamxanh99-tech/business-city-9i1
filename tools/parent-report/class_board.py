import asyncio, json, pathlib, base64, html, sys
from playwright.async_api import async_playwright
HERE=pathlib.Path(__file__).resolve().parent; APP=HERE.parent.parent
SUBJ=[('math','Toán','#2f6fde'),('sci','Science','#8a4fd8'),('eng','ESL','#e0484f'),('bus','Business','#2fa45a')]
NAMES=['Betty','Ally','Tina','Hannah','Elsa','Jessica','Katie','Jerry','Lina']
DEADLINE='23:59 thứ Ba 05/01/2027'
async def reports(data):
    async def rt(r):
        u=r.request.url
        if u.endswith('/config.js'): await r.fulfill(body='',content_type='text/javascript')
        elif u.startswith('file:'): await r.continue_()
        else: await r.abort()
    out={}
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for n in NAMES:
            R=data.get(n)
            if not R: out[n]=None; continue
            ctx=await b.new_context(); pg=await ctx.new_page(); await pg.route('**/*',rt)
            await pg.add_init_script('localStorage.clear(); localStorage.setItem("bc-ibs-v2", '+json.dumps(json.dumps(R))+');')
            await pg.goto((APP/'index.html').as_uri()); await pg.wait_for_timeout(500)
            out[n]=await pg.evaluate("window.__report()"); await ctx.close()
        await b.close()
    return out
def cls(m): return 'a' if m>=8 else 'b' if m>=6.5 else 'c' if m>=5 else 'd'
def build(reps):
    rows=[]
    for n,rep in reps.items():
        done=0; cells=[]; marks=[]
        for s,_,_ in SUBJ:
            w={}
            for wk in (2,3):
                u=next((u for u in (rep or {}).get('units',{}).values() if u['w']==wk and u['sid']==s),None) if rep else None
                k=sum(1 for t in u['tasks'] if t['done']) if u else 0; done+=k
                w[wk]=(k,u.get('week',0) if u else 0)
            m=((((rep or {}).get('cat') or [{}])[0].get('subj') or {}).get(s) or {}).get('mark') or 0
            marks.append(m)
            cells.append(f'<td class="w {"z" if w[2][0]==0 else ""}">{w[2][0]}/3<small>{w[2][1]}%</small></td><td class="w {"z" if w[3][0]==0 else ""}">{w[3][0]}/3<small>{w[3][1]}%</small></td><td><span class="mark {cls(m)}">{m:.1f}</span></td>')
        avg=sum(marks)/4
        rows.append((done,avg,n,''.join(cells)))
    rows.sort(key=lambda r:(-r[0],-r[1]))
    body=''
    for i,(done,avg,n,cells) in enumerate(rows,1):
        pct=done/24*100
        bar=f'<div class="bar"><i style="width:{pct:.0f}%"></i></div>'
        body+=f'<tr><td class="rk">{i}</td><td class="nm">{html.escape(n)}</td><td class="pg"><b>{done}/24</b>{bar}</td>{cells}<td><span class="mark big {cls(avg)}">{avg:.1f}</span></td></tr>'
    hd=''.join(f'<th colspan="3" style="background:{c}">{s}</th>' for _,s,c in SUBJ)
    sub=''.join('<th>Tuần 2</th><th>Tuần 3</th><th>TX</th>' for _ in SUBJ)
    css=(HERE/'card.css').read_text(encoding='utf-8')
    fonts=css[:css.find('}',css.rfind('@font-face'))+1]
    for f in (HERE/'fonts').glob('*.woff2'):
        fonts=fonts.replace('url(FONTDIR/'+f.name+')','url(data:font/woff2;base64,'+base64.b64encode(f.read_bytes()).decode()+')')
    return f'''<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><style>{fonts}
*{{box-sizing:border-box}}body{{margin:0;font-family:BVP,sans-serif;background:#f4f6fb;color:#1c2540}}
.card{{width:1920px;padding:0 0 36px;background:#fffdf8}}
.head{{background:linear-gradient(120deg,#1d2b5a,#2d6fe0);color:#fff;padding:34px 56px 30px;display:flex;justify-content:space-between;align-items:flex-end}}
.brand{{display:inline-block;background:#ffd84d;color:#1d2b5a;font-weight:800;padding:6px 18px;border-radius:20px;font-size:22px}}
h1{{margin:12px 0 4px;font-size:50px;font-weight:800}}.head p{{margin:0;font-size:24px;opacity:.9}}
.dl{{background:#fff;color:#c62828;font-weight:800;font-size:26px;padding:14px 24px;border-radius:14px;text-align:right}}.dl small{{display:block;color:#1c2540;font-weight:400;font-size:18px}}
table{{border-collapse:separate;border-spacing:0 8px;margin:18px 40px 0;width:1840px;font-size:22px}}
th{{background:#1d2b5a;color:#fff;font-weight:700;padding:10px 6px;font-size:21px}}tr.s th{{background:#e9edf7;color:#1d2b5a;font-size:17px;padding:6px}}
td{{background:#fff;text-align:center;padding:12px 6px;border-top:1px solid #eef0f5;border-bottom:1px solid #eef0f5}}
td.rk{{font-weight:800;color:#8a93ad;width:50px}}td.nm{{text-align:left;font-weight:800;font-size:26px;width:150px}}
td.pg{{width:190px}}td.pg b{{font-size:24px}}.bar{{height:10px;background:#eceff5;border-radius:6px;margin-top:6px;overflow:hidden}}.bar i{{display:block;height:100%;background:#2fa45a}}
td.w{{font-weight:700;color:#2fa45a}}td.w small{{display:block;font-weight:400;color:#6b7390;font-size:16px}}td.w.z{{color:#d23c3c}}
.mark{{display:inline-block;min-width:62px;padding:4px 10px;border-radius:10px;color:#fff;font-weight:800}}.mark.big{{font-size:26px;min-width:80px}}
.a{{background:#1f9d55}}.b{{background:#3b82f6}}.c{{background:#e69b00}}.d{{background:#d23c3c}}
.note{{margin:16px 56px 0;font-size:19px;color:#4a5370}}</style></head><body><div class="card">
<div class="head"><div><div class="brand">9I1 Learning Arena</div><h1>Tiến độ &amp; điểm thường xuyên cả lớp</h1><p>Cập nhật 02/01/2027 · Điểm TX = trung bình điểm Tuần 2 và Tuần 3, thang 10</p></div>
<div class="dl">⏰ Hạn chót {DEADLINE}<small>Sau hạn khóa bài, không làm lại</small></div></div>
<table><tr><th rowspan="2">#</th><th rowspan="2">Học sinh</th><th rowspan="2">Nhiệm vụ xong</th>{hd}<th rowspan="2">TX trung bình</th></tr><tr class="s">{sub}</tr>{body}</table>
<p class="note">Mỗi môn mỗi tuần có 3 nhiệm vụ (Quiz · Mock test · Unit test), tối đa 3 lần làm, lấy lần cao nhất. Ô <b style="color:#d23c3c">đỏ</b> = chưa xong nhiệm vụ nào. Tuần 2: bấm nút <b>“Week 2”</b> trên web. Đây cũng là bài ôn cho kiểm tra giữa kỳ tuần sau.</p>
</div></body></html>'''
async def main():
    data=json.load(open(sys.argv[1])); reps=await reports(data)
    h=build(reps); pathlib.Path('/tmp/class.html').write_text(h,encoding='utf-8')
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1920,'height':800},device_scale_factor=1)
        await pg.set_content(h); await pg.wait_for_timeout(500)
        await pg.locator('.card').screenshot(path=sys.argv[2]); await b.close()
asyncio.run(main())
