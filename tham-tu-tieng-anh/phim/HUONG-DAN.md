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

Cần có: Node, Playwright kèm trình duyệt, ffmpeg; giọng nháp cần thêm `pip install piper-tts`.

## Sửa gì ở đâu

| Muốn sửa | Sửa ở |
|---|---|
| Lời thoại, lời dẫn, đường đi, góc máy, thẻ manh mối, câu đố | `phim/tap-01.js` (cách viết từng bước: đầu tệp `phim/may-quay.js`) |
| Tên người dẫn gọi thám tử (đang là "An") | dòng `const HERO = 'An'` trong `phim/tap-01.js` |
| Thám tử là bạn nam hay bạn nữ | `hero: 'girl'` trong `phim/tap-01.js` |
| Giọng đọc của từng nhân vật | bảng `CASTS` trong `tools/phim/long-tieng.js` |
| Cỡ chữ, màu bong bóng thoại, kiểu thẻ | phần `<style>` trong `phim/phim.html` |

## Tiếng và chữ

Tập 1 đặt `speak: 'vi'`: **mọi giọng đều nói tiếng Việt, chữ trên hình là tiếng Anh** (bong bóng thoại, phụ đề lời dẫn, các thẻ). Chữ tiếng Anh được giữ trên hình đủ lâu để đọc, kể cả khi câu tiếng Việt ngắn. Riêng "English corner" cuối tập đọc từ mới và câu ví dụ bằng tiếng Anh, vì ở đó cần nghe cách phát âm.

Trong kịch bản: `say(ai, 'câu tiếng Anh', 'câu tiếng Việt')` thì nhân vật nói câu tiếng Việt, bong bóng hiện câu tiếng Anh; `nar('lời dẫn tiếng Việt', 'English on the picture')` là người dẫn. Bỏ `speak: 'vi'` thì quay về kiểu nhân vật nói tiếng Anh, phụ đề tiếng Việt.

## Giọng đọc

Có hai "người đọc", chọn bằng `--giong`:

```
node tools/phim/long-tieng.js tap-01                  # piper: giọng nháp, chạy ngay trên máy, không cần khoá
node tools/phim/long-tieng.js tap-01 --giong gemini   # gemini: giọng tốt, cần khoá API Gemini
```

**Giọng Gemini** (mẫu `gemini-3.8-flash-tts`) cần khoá API lấy ở https://aistudio.google.com/apikey:

- Chạy trên máy của mình: đặt biến môi trường `GEMINI_API_KEY` bằng khoá đó rồi chạy lệnh trên (Windows: `set GEMINI_API_KEY=...`).
- Chạy trong phiên Claude trên mây: mở cài đặt môi trường, mục **Network secrets**, thêm khoá cho máy chủ `generativelanguage.googleapis.com` với tên header `x-goog-api-key`. Không dán khoá vào khung chat, không ghi khoá vào tệp nào trong kho mã.

Mỗi nhân vật có một giọng riêng do Gemini "thiết kế" theo lời tả (bảng `CASTS` trong `tools/phim/long-tieng.js`), lưu trong tài khoản Google của khoá; mã các giọng nằm ở `tools/phim/giong-gemini.json`. Gemini không tạo giọng trẻ em, nên các bạn học sinh do giọng người lớn trẻ, trong và cao đóng, như phần lớn phim hoạt hình.

- Đổi giọng một nhân vật: sửa lời tả của người đó trong `CASTS` rồi chạy `node tools/phim/long-tieng.js tap-01 --tao-giong minh` (tên vai). Giọng mẫu để nghe thử nằm ở `phim/ban-dung/giong-mau/`.
- Dùng khoá khác, hoặc thêm nhân vật mới: `node tools/phim/long-tieng.js tap-01 --tao-giong` tạo giọng cho những vai chưa có.
- Câu nào đã đọc thì lần sau không đọc lại; đổi giọng hay đổi lời thì chỉ những câu đó được đọc lại.

**Hạn mức của khoá miễn phí:** 3 lần gọi mỗi phút và 10 lần gọi mỗi ngày cho mỗi mẫu giọng. Vì vậy công cụ gộp các câu của cùng một vai vào một lần gọi rồi tự cắt ra ở chỗ nghỉ dài; một tập khoảng 100 câu cần chừng 9 lần gọi, vừa đủ một ngày. Hết lượt của mẫu chính (`gemini-3.8-flash-tts`) thì công cụ đọc tiếp bằng mẫu nhẹ (`gemini-3.8-flash-lite-tts`); hết cả hai thì hôm sau chạy lại lệnh là đọc tiếp. Khoá trả phí không bị giới hạn này (đặt `GEMINI_RPM=30` cho nhanh) và tốn rất ít: khoảng 0,002 đô la cho 10 giây tiếng, theo bảng giá của Google cuối năm 2026.

## Đi lại và tiếng bước chân

Trong kịch bản chỉ cần viết `walk('me', [[x, y], …], tốc độ)`; phim tự làm cho tự nhiên:

- Người đi lấy đà lúc đầu, chậm dần trước khi dừng, và rẽ theo đường cong thay vì quay ngoắt ở góc.
- Chân bước theo quãng đường đi được; người hơi ngả về phía trước và lắc nhẹ theo nhịp chân.
- Tốc độ khoảng 2–2,7 ô/giây là đi bộ, từ 3 trở lên là chạy (bước dài hơn, ngả người nhiều hơn). Chỉ để nhân vật chạy khi câu chuyện cần.
- Tiếng bước chân là tiếng thu thật (`phim/am-thanh/buoc-chan/`, giấy phép CC0, nguồn ghi ở `phim/am-thanh/NGUON.md`), đặt đúng lúc bàn chân chạm đất. Mỗi bước khác nhau một chút; lớp học có tiếng vọng nhẹ, thư viện êm hơn, sân trường có tiếng sạn; ai đi ra khỏi khung hình thì nhỏ dần.

## Làm tập mới

Chép `tap-01.js` thành `tap-02.js`, đổi `case:` sang vụ án tương ứng, viết lại các cảnh; thêm dòng `'tap-02': '<mã vụ án>'` vào bảng `CASES` trong `phim/phim.html`; thêm giọng cho nhân vật mới vào bảng `CASTS`.
