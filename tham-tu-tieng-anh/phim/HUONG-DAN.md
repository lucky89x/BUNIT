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

### Quay hình trước, lồng tiếng sau

Khi chưa có giọng đọc (hết lượt Gemini trong ngày, hoặc muốn nhờ người thật đọc), khoá thời lượng từng câu rồi quay luôn:

```
node tools/phim/long-tieng.js tap-03 --khoa --khong-loi   # 1. khoá thời lượng, trộn nhạc và tiếng động (chưa có lời)
node tools/phim/quay.js tap-03                             # 2. quay hình
node tools/phim/ngan.js tap-03                             # 3. cắt video ngắn
# … khi đã có giọng:
node tools/phim/long-tieng.js tap-03 --giong gemini        # 4. đọc lời, đặt từng câu vào đúng chỗ đã khoá
node tools/phim/quay.js tap-03 --chi-tieng                 # 5. ghép tiếng mới vào hình cũ (vài giây)
node tools/phim/ngan.js tap-03 --chi-tieng                 # 6. video ngắn cũng vậy
```

- Thời lượng khoá ghi ở `phim/ban-dung/tap-03/khoa.json`: câu đã có giọng giữ độ dài thật, câu chưa có được ước từ số chữ và dấu câu (rộng hơn một chút).
- Giọng ngắn hơn chỗ dành sẵn thì có một quãng nghỉ; giọng dài hơn thì được đọc nhanh lên, nhiều nhất 1,2 lần. Bước 4 in ra những câu phải đọc nhanh và những câu "VẪN DÀI".
- `loi-thoai.srt` trong cùng thư mục ghi từng câu tiếng Việt kèm giờ bắt đầu và kết thúc: dùng cho người đọc lồng tiếng, hoặc làm phụ đề tiếng Việt trên YouTube.
- Sửa lời một câu sau khi khoá thì phải quay lại phim. Muốn hình lại chạy theo giọng (nhịp khít hơn): `node tools/phim/long-tieng.js tap-03 --mo-khoa`, rồi quay lại.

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

- Thỉnh thoảng Gemini đọc lặp một câu trong lần gọi dài, làm các câu sau bị cắt lệch (nghe thấy lời của câu khác). Khi đó xoá ghi chú của vai đó trong `phim/ban-dung/tap-01/loi.json` rồi đọc lại với ít câu mỗi lần gọi: `GEMINI_LINES=6 node tools/phim/long-tieng.js tap-01 --giong gemini`.

**Hạn mức của khoá miễn phí:** 3 lần gọi mỗi phút và 10 lần gọi mỗi ngày cho mỗi mẫu giọng. Vì vậy công cụ gộp các câu của cùng một vai vào một lần gọi rồi tự cắt ra ở chỗ nghỉ dài; một tập khoảng 100 câu cần chừng 9 lần gọi, vừa đủ một ngày. Hết lượt của mẫu chính (`gemini-3.8-flash-tts`) thì công cụ đọc tiếp bằng mẫu nhẹ (`gemini-3.8-flash-lite-tts`); hết cả hai thì hôm sau chạy lại lệnh là đọc tiếp. Khoá trả phí không bị giới hạn này (đặt `GEMINI_RPM=30` cho nhanh) và tốn rất ít: khoảng 0,002 đô la cho 10 giây tiếng, theo bảng giá của Google cuối năm 2026.

## Đi lại và tiếng bước chân

Trong kịch bản chỉ cần viết `walk('me', [[x, y], …], tốc độ)`; phim tự làm cho tự nhiên:

- Người đi lấy đà lúc đầu, chậm dần trước khi dừng, và rẽ theo đường cong thay vì quay ngoắt ở góc.
- Chân bước theo quãng đường đi được; người hơi ngả về phía trước và lắc nhẹ theo nhịp chân.
- Tốc độ khoảng 2–2,7 ô/giây là đi bộ, từ 3 trở lên là chạy (bước dài hơn, ngả người nhiều hơn). Chỉ để nhân vật chạy khi câu chuyện cần.
- Tiếng bước chân là tiếng thu thật (`phim/am-thanh/buoc-chan/`, giấy phép CC0, nguồn ghi ở `phim/am-thanh/NGUON.md`), đặt đúng lúc bàn chân chạm đất. Mỗi bước khác nhau một chút; lớp học có tiếng vọng nhẹ, thư viện êm hơn, sân trường có tiếng sạn; ai đi ra khỏi khung hình thì nhỏ dần.

## Cho phim cuốn hút: các quy tắc dựng

Rút từ mấy bộ "skill" dựng video trên GitHub (HyperFrames của HeyGen: phần kể chuyện, chuyển động, âm thanh, soát phim; animation-principles: 12 nguyên tắc hoạt hình của Disney; motion-design của LottieFiles). Các bộ đó viết cho công cụ khác (Remotion, HyperFrames), nên ở đây chỉ lấy nguyên tắc và làm thẳng vào máy quay của mình. Viết tập mới thì giữ đúng các điều sau:

- **Mở đầu bằng hình, không bằng màn đen.** Khung hình đầu tiên là vật gây tò mò của tập (Tập 1: hộp bút màu đỏ, quay cận), kèm câu hỏi của tập bằng chữ lớn: `card({ kind: 'hook', text: 'Who takes the red pencil case?', hot: ['red', 'pencil', 'case'] })`, cảnh đặt `in: 0`. Sau đó máy quay mới lùi ra.
- **Máy quay không đứng yên.** Khi có người nói, máy tự nghiêng về phía người nói và tiến lại gần, câu sau thì lướt sang người kế tiếp; không phải viết gì thêm. `cam(...)` trong kịch bản chỉ để chọn khung chung.
- **Nhân vật biết diễn.** Người nói nhún theo lời; `mood: 'happy'` nhảy lên hai nhịp, `'surprised'` giật nảy, `'worried'`/`'sad'` chùng xuống; `['emote', ai, '!']` làm người đó bật lên; trước khi đi thì lấy đà, dừng lại thì lún nhẹ. Muốn cảnh sống hơn thì ghi `mood` và thêm `emote` ở chỗ nhân vật phản ứng, đừng thêm lời.
- **Khuôn mặt to.** Bong bóng thoại mang chân dung lớn có nét mặt theo `mood` (năm nét mặt trong `hinh-anh/chan-dung/`). Nhân vật mới phải có tấm chân dung này.
- **Đổi địa điểm bằng dải màu lướt ngang** (`via: 'wipe'` ở cảnh mới) kèm tiếng "vút"; chỉ dùng mờ qua đen cho hồi tưởng và lúc hết phim. Cả phim chỉ nên có hai, ba kiểu chuyển cảnh.
- **Thẻ nền sáng, chữ đến từng từ.** Thẻ tiêu đề (`who`, `pic`, `other`, `hot`), thẻ tập sau, góc tiếng Anh (`who`: gương mặt cô giáo) đều có nền màu tươi; không dùng nền tối với vài thứ nhỏ trôi nổi. Trả lời đúng câu đố và lúc đóng dấu "CASE CLOSED" thì có giấy màu tung lên.
- **Dừng một nhịp trước điều bất ngờ** (`wait(0.3)` đến `wait(0.7)` giữa hành động và kết quả), và không để hình đứng im quá ba giây: luôn có người nói, người đi, máy quay lướt hoặc một thẻ đang hiện.
- **Nhạc và tiếng động là một nửa cảm giác.** Nhạc nền là nhạc thu thật: `['music', 'calm']` (trong trường), `'march'` (vui, mở đầu và kết), `'tense'` (kiểu thám tử), `'soft'` (góc tiếng Anh), `'off'`. Dưới giọng nói nhạc tự nhỏ đi. Tiếng động chỉ đặt ở thứ nhìn thấy được: bước chân, tiếng "vút" khi chuyển cảnh, tiếng "póc" khi hiện dấu trên đầu hoặc đáp án.

Nguồn và giấy phép của nhạc, tiếng động: `phim/am-thanh/NGUON.md` (tất cả CC0, dùng thương mại được).

Soát lại sau khi quay: chụp ảnh ở đầu và giữa mỗi cảnh (`--anh`), xem từng ảnh như người lạ: có hiểu ngay ai đang làm gì không, chữ có đọc kịp không, có khung nào trống hay tối không.

## Làm tập mới

Chép `tap-01.js` thành `tap-02.js`, đổi `case:` sang vụ án tương ứng, viết lại các cảnh; thêm dòng `'tap-02': '<mã vụ án>'` vào bảng `CASES` trong `phim/phim.html`; thêm giọng cho nhân vật mới vào bảng `CASTS`.

- Nhân vật cải trang: ghi `look: { … }` (kiểu tóc, mũ, áo như ở `cases/chung.js`) ngay trong `cast` của cảnh đó.
- Gemini không tạo giọng trẻ nhỏ (chính sách an toàn): lời của em bé để người dẫn chuyện thuật lại.
- Thẻ `pic` chiếu to một hình của vụ án không phải manh mối (bản đồ phố), vẽ thêm được đường đi (`route`) và một dòng chữ (`text`).

## Ảnh bìa, video ngắn và đăng YouTube

Mỗi tập cho ra **một video cả tập** (ngang, 1920 × 1080) và **mấy video ngắn dọc** (1080 × 1920, YouTube Shorts) cắt từ chính tập đó: nối các video ngắn lại thì vừa đúng cả tập.

| Việc | Lệnh | Kết quả trong `phim/ban-dung/tap-01/` |
|---|---|---|
| Ảnh bìa video cả tập (1280 × 720) | `node tools/phim/bia.js tap-01` | `bia-a.png`, `bia-b.png`, `bia-c.png` |
| Cắt video ngắn + ảnh bìa từng video | `node tools/phim/ngan.js tap-01` | `ngan/phan-1.mp4`, `ngan/phan-1.png`, … |
| Gom gói đăng (thư mục + zip) | `node tools/phim/goi.js tap-01` | `dang-youtube-tap-01/`, `dang-youtube-tap-01-shorts/` |

- **Ảnh bìa:** chữ, hình và màu nền của từng tập nằm ở bảng `TAP` trong `phim/bia/bia.html`. Mẫu c (hai nghi phạm) cần chân dung vẽ tay của hai người đó.
- **Video ngắn:** chỗ cắt, chữ gọi, tên và khuôn mặt trên bìa của từng video ghi ở `shorts` trong kịch bản (`phim/tap-01.js`). Mỗi video bắt đầu ở đầu một cảnh và không dài quá 3 phút. Khung dọc vẽ bằng `phim/bia/ngan.html`: chữ gọi ở trên, hình phim ở giữa, câu đang nói (tiếng Anh và tiếng Việt) viết to ở dưới. Phải quay cả tập xong mới cắt được.
- **Chữ để đăng:** của video cả tập ở `phim/dang-tai/tap-01.md`; của video ngắn do `goi.js` tự viết từ `shorts`.
- **Gói đăng:** mỗi thư mục có sẵn tệp `0-LOI-NHAC-CHO-CLAUDE.txt` để dán cho Claude Desktop (kèm Claude in Chrome) tự đăng ở chế độ Không công khai.
