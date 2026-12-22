# Phim hoạt hình dựng từ game

Mỗi tập phim là một tệp kịch bản (`tap-01.js`). Máy quay đọc kịch bản, vẽ từng khung hình bằng chính hình vẽ của game, rồi ghép thành MP4. Thiết kế chung: `docs/superpowers/specs/2026-12-22-phim-hoat-hinh-design.md`.

## Dựng lại một tập

Chạy trong thư mục `tham-tu-tieng-anh`:

```
node tools/phim/long-tieng.js tap-01     # 1. đọc lời thoại, trộn nhạc và tiếng động (khoảng 1 phút)
node tools/phim/quay.js tap-01           # 2. quay ra phim/ban-dung/tap-01/tap-01.mp4 (khoảng 10 phút)
```

Phải lồng tiếng trước khi quay, vì hình chạy theo độ dài của từng câu nói. Sửa một câu thoại thì chạy lại cả hai lệnh; lệnh 1 chỉ đọc lại những câu đã đổi.

Xem nhanh mà không quay cả tập:

```
node tools/phim/quay.js tap-01 --anh 42.5,120      # ảnh của giây 42,5 và giây 120
node tools/phim/quay.js tap-01 --tu 150 --den 170  # chỉ quay từ giây 150 đến giây 170
```

Hoặc mở `phim/phim.html?tap=tap-01&t=42.5` trong trình duyệt (thêm `&play=1` để xem chạy, không có tiếng).

Cần có: Node, Playwright kèm trình duyệt, ffmpeg, và `pip install piper-tts` cho giọng đọc.

## Sửa gì ở đâu

| Muốn sửa | Sửa ở |
|---|---|
| Lời thoại, lời dẫn, đường đi, góc máy, thẻ manh mối, câu đố | `phim/tap-01.js` (cách viết từng bước: đầu tệp `phim/may-quay.js`) |
| Tên người dẫn gọi thám tử (đang là "An") | dòng `const HERO = 'An'` trong `phim/tap-01.js` |
| Thám tử là bạn nam hay bạn nữ | `hero: 'girl'` trong `phim/tap-01.js` |
| Giọng đọc của từng nhân vật | bảng `CAST` trong `tools/phim/long-tieng.js` |
| Cỡ chữ, màu bong bóng thoại, kiểu thẻ | phần `<style>` trong `phim/phim.html` |

## Giọng đọc

Giọng hiện tại là giọng máy Piper, chạy ngay trên máy, không cần khoá và không cần mạng. Đây là **giọng nháp** để xem nhịp phim. Trước khi đăng nên thay bằng giọng tốt hơn (ví dụ Gemini TTS): thêm một "người đọc" vào `READERS` trong `tools/phim/long-tieng.js`, rồi đổi `reader` trong bảng `CAST`. Kịch bản và máy quay không phải sửa gì.

## Làm tập mới

Chép `tap-01.js` thành `tap-02.js`, đổi `case:` sang vụ án tương ứng, viết lại các cảnh; thêm dòng `'tap-02': '<mã vụ án>'` vào bảng `CASES` trong `phim/phim.html`; thêm giọng cho nhân vật mới vào bảng `CAST`.
