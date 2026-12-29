# Báo cáo phụ huynh 9I1 (ảnh PNG, 1 ảnh/học sinh)

1. Lấy dữ liệu từ Google Sheet **9I1** (id `1NeVE6k6B56zdm7MU0d7zDVdWCVXIcSAtTyK72laiNBs`):
   - tab `Data`: mỗi dòng = tên HS, ngày, rồi JSON trạng thái (nối các cột từ C trở đi) → `data.json` dạng `{"Betty": {...}}`
   - tab `NhatKy` (A:I, cả dòng tiêu đề) → `log.json`
2. `pip install playwright && playwright install chromium`
3. `python tools/parent-report/report.py --data data.json --log log.json --from 2026-12-29 --to 2026-12-30 --out out --names Betty,Ally,Tina,Hannah,Elsa,Jessica,Katie,Jerry,Lina`
   (lần 2 thêm `--final`, ngày 2026-12-31 → 2027-01-01)
