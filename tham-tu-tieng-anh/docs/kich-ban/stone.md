# Vụ 5 — The Stone in the Glass Case / Viên đá trong tủ kính (kịch bản)

Mã vụ: `stone` · tiền tố manh mối, phòng, nhịp (beat), thử thách: `st_` · tên đồ đạc và kiểu sàn/tường tự vẽ: `stone_…`
Đã đối chiếu với `docs/kich-ban/00-chung.md` (tên, hạt giống, con hạc, tiền tố, ngữ pháp) và với `rules()` trong `tests/content.test.js` (dòng `stone` của bảng `ALL`: 4 phòng, 2 chương, 3 nghi phạm, 5–8 manh mối, 14–20 từ, 2–3 bài học, 24–34 thử thách). Không cần sửa dòng ấy.

**Ngữ pháp được dùng (tới Unit 5):** hiện tại đơn, trạng từ tần suất, there is / there are, giới từ chỉ vị trí, ’s, hiện tại tiếp diễn, tả người, chỉ đường và nơi chốn (*opposite, next to*), so sánh hơn, **danh từ đếm được / không đếm được (a, some, many, much, How many…? How much…?)**, **must / mustn’t**, can / can’t, câu mệnh lệnh, let’s.
**Không có thì quá khứ** (không was / were / did / -ed). Chuyện đã qua kể bằng lời dẫn tiếng Việt, hoặc bằng hiện tại đơn kiểu “kể chuyện” như Vụ 2, 3 (*I lose my badge at eleven o’clock*). Không dùng *should*, *any* (Unit 6), *because*, *so*, *why* (Unit 7) trong câu tiếng Anh. Câu hỏi tiếng Anh chỉ dùng *What / Where / How many / How much / What time / Who* ở dạng đơn giản đã gặp từ các vụ trước.

---

## 0. Bản “Tự điều tra” (rev 1, Bản 1.1)

Vụ này là vụ đầu tiên viết lại theo cách chơi mới (`docs/cach-choi-tu-dieu-tra.md`, mục 2 và “Lưu ý về thời gian”). Trong `data.js`: `tuDieuTra: true, rev: 1`. Bản 1.1 **chưa có** tranh phóng to, bắt bẻ lời khai và báo cáo ghép câu, nên: con bấm thẳng vào tủ kính và mô hình vịnh; bắt bẻ anh Bình bằng cách **đưa** tấm ảnh của anh cho chính anh; báo cáo chương 1 là một bài đọc có câu hỏi suy luận, không có lời gợi trước.

**Những gì đã đổi so với bản Mùa 1:**
- Mỗi chương có **câu hỏi** (`q`, `qVi`) thay cho danh sách việc. Mục tiêu (`goals`) vẫn là điều kiện kết thúc chương; mức 0 vẫn hiện như danh sách việc.
- Bỏ câu chỉ đường: Lan không còn bảo “hỏi chú Hùng trước”; lời dẫn không còn chỉ “vật nhỏ màu trắng sát chân tủ”; bác Long không còn bảo xem nội quy, xem quanh ghế, đếm đảo.
- Bỏ câu nói hộ kết luận: “Kẻ gian đã lấy chìa…”, “Vậy là kẻ gian tráo viên đá sau 12:10”, “Chỉ nhân viên mới làm được thế”, “Trong gương… cả đồng hồ cũng thế”, bảng chứng cứ ngoại phạm điền sẵn, lời dẫn liệt kê manh mối trước khi kết luận.
- Lời tả manh mối chỉ kể điều mắt thấy (`st_namphoto`, `st_backwards`, `st_real`). Thẻ `st_backwards` đổi tên hiện ra thành “tấm ảnh soi gương” (mã giữ nguyên).
- **Dấu vết có từ đầu thì tìm được từ chương 1:** tấm bảng tên dưới ghế (không còn chờ bác Long), con hạc, viên đá thật trong mô hình (chỉ cần đã biết viên trong tủ là đá giả). Vẫn giữ `!clue:st_crane` để con hạc biến mất sau khi nhặt.
- **Đưa ra…:** bảng tên cho chú Hùng (chú nhớ ra cái áo sơ mi trắng, lời khai mới `hung_shirt`); bảng tên cho anh Bình ở chương 2 (anh nói đánh rơi lúc 11 giờ); rồi tấm ảnh của anh cho chính anh (thay cho thử thách “tìm lời khai sai” cũ, vốn báo trước có lời nói dối); tấm ảnh tới bức tường gương sau khi Phong kêu “chữ ngược!”: con tự đọc 11:45.
- **Câu hỏi suy luận** (`deduce: true`, từ mức 1 không giải thích, không lộ đáp án) không có lời dẫn gợi trước.
- **Kết luận kiểu mới** (2 thẻ khác loại): anh Bình + ⏰ tấm ảnh soi gương + 📍 bảng tên dưới ghế. Sổ bán hàng (dòng STAFF) và tấm ảnh gốc là thẻ “weak”: đúng nhưng một mình chưa đủ.
- Gợi ý “Hỏi bác Long” (`hints2`) cho từng mục tiêu. Bảng thời gian có `noTimes` (từ mức 1 các ô không ghi giờ).
- Hai dấu vết đánh lừa người đọc vội: vết tay to và vết tròn trên mặt kính tủ (của ông Toàn lúc 12:25, khi ai cũng thấy ông dí kính lúp vào tủ); chín viên đá mô phỏng trên kệ quầy chị Hiền (`C.propText.stone_desk`, đúng bằng con số sổ bán hàng cho phép đếm: 10 − 1).

**Những chỗ con tự nối hai chứng cứ mà không ai nói trước** (yêu cầu: ít nhất 5):
1. Tấm thẻ trên nóc tủ (đá thật nặng, có đường trắng) với viên đá đang cầm (nhẹ, nhãn MUSEUM SHOP) → đá mô phỏng của cửa hàng (`st_q_fake`).
2. Ảnh của Nam 12:10 (còn đường trắng) với lời chú Hùng 12:15 → viên đá bị tráo sau 12:10 (`st_q_namphoto`).
3. Lời Phong buộc tội ông Toàn với vé 12:25 trong sổ bán hàng → không phải ông Toàn (`st_q_toan`).
4. Ba chứng cứ ngoại phạm với sổ tay: con tự điền cột “Ai hoặc cái gì chứng minh?”, và thấy anh Bình chỉ có tấm ảnh (`st_read_alibi`, báo cáo chương 1).
5. Lời anh Bình “đánh rơi bảng tên lúc 11 giờ ở Phòng Vịnh Hạ Long” với tấm ảnh chụp ở Phòng Động (đoàn tới lúc 11:30), trong ảnh anh vẫn đeo → con chọn đưa tấm ảnh cho anh (Đưa ra…).
6. Chữ ngược trong ảnh với bức tường gương → con mang ảnh tới gương, tự đọc 11:45 (`st_q_backwards`, `st_q_realtime`), rồi tự kết luận lúc 12:15 anh không có ai làm chứng (`st_q_alibi2`).
7. Tấm biển “20 islands” với số đảo đếm được (21) → viên đá thật (`st_q_islands`); nội quy “chỉ một cửa” với quầy chị Hiền cạnh cửa → kẻ gian phải giấu đá trong phòng và quay lại sau giờ làm (`st_q_hide`).
8. (Không chấm điểm) Bảng tên dưới ghế, cái áo sơ mi trắng chú Hùng túm được, hai lỗ kim trên túi áo anh Bình.

**Khoá đáp án cho máy chơi thử** (`TT.state.answerKey`, dùng ở `tests/autoplay.js`, `tools/choi-thu.js`): Đưa ra `st_badge` → `st_hung`; `st_badge` → `st_binh2`; `st_selfie` → `st_binh2` (khi đã có lời khai `binh_badge`); `st_selfie` → `st_mirror` (sau nhịp `st_phong_mirror`). Kết luận `st_who`: `binh` + `st_backwards`, `st_badge`. `npm run e2e:mua1` chơi vụ này ở mức 1 và cả mức 0.

---

## 1. Thẻ vụ án

| Trường | Giá trị |
|---|---|
| id | `stone` |
| title / titleVi | The Stone in the Glass Case / Viên đá trong tủ kính |
| grade · unit · order · size | 6 · 5 · 5 · `short` |
| place | `museum` (Bảo tàng) |
| after | `['recipe']` |
| minutes | 30 |
| cover | `st_fake` |
| tuDieuTra · rev | `true` · `1` (vụ kiểu mới đầu tiên, xem mục 0) |
| culprit | `binh` |
| start | `{ room: 'st_bay', x: 2.6, y: 4.4 }` (ngay trong cửa Phòng Vịnh Hạ Long) |
| focus | Kỳ quan thiên nhiên Việt Nam · must / mustn’t: You mustn’t touch the glass · Danh từ đếm được và không đếm được: a, some, many, much, How many…? How much…? |
| blurb | Thứ Sáu, hai lớp 6A và 6B đi tham quan bảo tàng. Chú bảo vệ Hùng bị xô ngã, viên đá quý từ vịnh Hạ Long trong tủ kính bị tráo bằng đá giả. Ai cũng có chứng cứ ngoại phạm, có người còn có cả một tấm ảnh chụp đồng hồ. Nhưng chiếc đồng hồ ấy có nói thật không? |
| names (tên riêng, không cần nghĩa) | Hung, Binh, Toan, Hien, Long, Mai, Lan, Phong, Nam, Vy, Thu, Ha, Nha, Mui, Ne, Ban, Gioc, Viet, Hai, Duong, Bach, Dang, Mr, Mrs, Ms, SAVE, THE, OLD, SHOPS, STAFF, BINH, HNIB, EVAC, VND |
| ranks (34 thử thách × 10 = tối đa 340) | 0 Thám tử tập sự · 180 Thám tử nhí · 250 Thám tử tài ba · 290 Thám tử lừng danh |

**Mẹo của vụ:** chứng cứ ngoại phạm bằng đồng hồ. Anh hướng dẫn viên **Bình** đưa ra một tấm ảnh tự chụp ở Phòng Động Phong Nha, phía sau là chiếc đồng hồ đứng chỉ **12:15**, đúng lúc chú Hùng bị xô ngã ở phòng khác. Nhưng đó là ảnh **chụp vào bức tường gương** của Phòng Động. Trong gương, trái thành phải: chiếc đồng hồ **không có số** (chỉ có vạch) đang chỉ **11:45** trông y như **12:15**. Dấu vết để lộ: chữ trên bảng tên của anh Bình và tấm biển phía sau đều bị **ngược** (BINH thành HNIB, CAVE thành EVAC). **Phong** là người phát hiện ra chữ ngược. Soi tấm ảnh vào gương một lần nữa, mọi thứ quay về đúng chiều: đồng hồ chỉ 11:45.

Hai mảnh còn lại khớp vào: **bảng tên** của Bình nằm dưới ghế chú Hùng (khi ngã, chú túm phải áo kẻ gian, kim cài gãy). Bình nói đánh rơi nó lúc 11 giờ, nhưng trong chính tấm ảnh của anh (chụp ở Phòng Động, sau 11 giờ 30) anh vẫn đeo nó. Và **viên đá thật** được giấu ngay trong phòng, giữa những hòn đảo của mô hình vịnh Hạ Long: kẻ gian định tối quay lại lấy, việc mà chỉ nhân viên bảo tàng làm được.

---

## 2. Nhân vật

| Mã | Tên hiện trong game | Vai | Nghi phạm? | Ghi chú tính cách |
|---|---|---|---|---|
| `me` | (thám tử, người chơi) | | | nói “I”, được gọi là “detective” |
| `mai` | Ms. Mai | cô chủ nhiệm 6A, dẫn đoàn | | ân cần, lo cho chú Hùng; cho thám tử mượn điện thoại có ảnh của anh Bình |
| `lan` | Lan | 6A, bạn thân | | tốt bụng, giàu cảm xúc; là người thấy chú Hùng nằm dưới sàn; muốn mua bưu thiếp vịnh Hạ Long tặng bà vì tiệm bánh vắng khách, bà buồn; đọc ra câu “Save the old shops” |
| `nam` | Nam | 6A, đeo kính, mê máy ảnh | | chính xác, “máy ảnh tớ luôn ghi giờ” (như Vụ 3); ảnh 12:10 của Nam là ảnh viên đá thật |
| `phong` | Phong | 6B, “thám tử” tự phong | | vẫn tự tin quá mức, đoán nhanh (đổ cho ông Toàn, rồi chị Hiền), chạy trong bảo tàng nên bị nhắc nội quy; tức cười khi hoá ra chính mình là chứng cứ ngoại phạm của chị Hiền; **chính Phong phát hiện chữ trong ảnh bị ngược**; cuối vụ: “Chúng mình là một đội!” |
| `vy` | Vy | 6B | | rất ít nói, đứng gấp giấy trắng bên ghế dài Phòng Đồi Cát; chỉ nói một câu ngắn xác nhận cả lớp 6B ở quầy lúc 12:15 |
| `hung` | Mr. Hung | chú bảo vệ Phòng Vịnh Hạ Long, bạn cũ của bác Long | | hiền lành nhưng nghiêm, thuộc nội quy. Bị xô ngã từ phía sau lúc 12:15, **ngất một lúc rồi tỉnh, không bị thương, ngồi nghỉ là khỏi** |
| `long` | Mr. Long | bác bảo vệ trường | | 12:40 tới bảo tàng thăm ông bạn cũ là chú Hùng, tiện mang cơm hộp cho hai lớp; thấy bạn cũ vừa bị xô ngã; kể **mình là công an đã nghỉ hưu**; từ đây dẫn dắt thám tử |
| `thuha` | Thu Ha | phóng viên | | **vắng mặt lúc tìm thấy con hạc**: cả buổi sáng ở bệnh viện phỏng vấn một bác sĩ, **12:50 mới tới**, khi con hạc đã nằm trong sổ tay của thám tử từ 12:30 |
| `binh` | Binh | anh hướng dẫn viên bảo tàng | **có — thủ phạm** | trẻ, đeo kính, sơ mi trắng, vui tính, nói rất hay về kỳ quan Việt Nam; lúc gặp ở Phòng Đồi Cát, trên túi áo có hai lỗ kim nhỏ nhưng **không đeo bảng tên** (trái nội quy) |
| `toan` (mới) | Mr. Toan | ông khách mê sưu tầm đá | **có** | tóc hoa râm, áo khoác nâu, đeo ba lô to, cầm kính lúp; ở nhà có hai trăm viên đá; rất muốn mua viên đá xanh; **chạm vào tủ kính và không gửi ba lô** (trái nội quy); là người đầu tiên nói “đá giả!”; vào bảo tàng lúc 12:25 |
| `hien` (mới) | Ms. Hien | chị bán vé và đồ lưu niệm ở sảnh | **có** | nhanh nhảu, tận tâm; quầy của chị cạnh cửa ra vào duy nhất; bán vé, bưu thiếp và **đá mô phỏng** giống hệt viên đá xanh |

Đúng 3 người `suspect: true`: `binh`, `toan`, `hien`.

Hình tạm cho nhân vật mới (khai trong `data.js`: `TT.cast.looks.<mã> = TT.cast.looks.<mã> || {…}`):
- `toan`: nam, người lớn, da `#dcae84`, tóc bạc xám `#9a9aa0` kiểu `short`, áo khoác nâu `#8a5a3a`, quần `#3a3f4a`, ba lô to màu rêu `#5a6b3a`, không đeo kính (để khác anh Bình).
- `hien`: nữ, người lớn, da `#f2c9a2`, tóc đen `#2a1d16` kiểu `bun`, áo đồng phục bảo tàng xanh mòng két `#2f8f8a`, quần `#34405a`.
(`hung`, `binh` đã có hình trong `cases/chung.js`. Chú Hùng và bác Long trông hơi giống nhau: cùng mũ, cùng ria, “hai ông bạn cũ”.)

---

## 3. Bốn phòng (bảo tàng thành phố)

Bản đồ: `st_hall` (sảnh, ở giữa) ↔ (phải) `st_bay` · ↔ (trái) `st_cave` · ↔ (trên) `st_dunes`.
Cửa ra vào duy nhất của bảo tàng nằm ở tường dưới của sảnh (chỉ vẽ trang trí, không đi ra được), ngay cạnh quầy chị Hiền: ai vào cũng phải mua vé, và kẻ gian không mang được viên đá ra ngoài mà không đi qua quầy.
Mỗi phòng dùng kiểu sàn/tường **do vụ này tự đăng ký** (`stone_…`), nên không trùng nơi nào.

### `st_hall` — Museum Hall / Sảnh bảo tàng (trong nhà)
- Sàn `stone_marble` (đá hoa kem ô lớn, viền xanh rêu sẫm) · tường `stone_gallery` (tường xám xanh nhạt, ảnh đóng khung các kỳ quan: vịnh, hang, đồi cát, thác; nẹp đồng), màu tường `#dfe3d6`.
- Cửa: tường trái (0, 4) → `st_cave` (tới 18, 4), nhãn “Phong Nha Cave Room”; tường phải (19, 4) → `st_bay` (tới 1, 4), nhãn “Ha Long Bay Room”; tường trên (10, 0) → `st_dunes` (tới 10, 7), nhãn “Sand Dunes Room”.
- Đồ đạc:
  - `stone_rules` — bảng nội quy lớn “MUSEUM RULES” (phẳng, trên tường). **Bấm được** (`st_rules`), tường trên, bên trái cửa Phòng Đồi Cát (6.2, 0.7), 2.6 × 0.8.
  - `stone_map` — bảng sơ đồ bảo tàng, tranh 4 phòng (phẳng, trên tường) (13.2, 0.7), 1.8 × 0.8. Không đặt gì ở x 9–11 sát tường trên.
  - `lockers` (có sẵn) — tủ gửi đồ “LOCKERS”, góc trên bên phải (16.0, 1.5), 2.6 × 0.9.
  - `stone_desk` — quầy bán vé và đồ lưu niệm: biển “TICKETS · SHOP”, giá bưu thiếp, khay **9 viên đá mô phỏng** màu xanh, cuốn sổ bán hàng. Phía dưới, ngay bên trái cửa trước (6.8, 5.6), 3.4 × 0.9 (rắn): ai ra vào cũng phải đi qua quầy.
  - `stone_frontdoor` — cửa kính hai cánh, biển “WAY OUT” (phẳng, sát tường dưới) (10, 7.6), 3 × 0.6, chỉ trang trí.
  - `bench` (14.6, 6.9), 2.4 × 0.7 · `plant` (1.5, 1.5) · `plant` (18.4, 7.3).
- Người: chị Hiền (6.8, 4.5) **sau quầy** (phía trên quầy) · cô Mai (13.4, 3.6) · chị Thu Hà (11.4, 5.4, chỉ chương 2, ngay phía trên cửa ra vào).

### `st_bay` — Ha Long Bay Room / Phòng Vịnh Hạ Long (trong nhà, phòng bắt đầu, nơi xảy ra vụ án)
- Sàn `stone_waves` (gạch xanh ngọc có những đường sóng trắng mảnh) · tường `stone_sea` (tranh tường biển xanh với những núi đá vôi nhô lên, thuyền buồm nâu ở xa), màu tường `#bfe0e0`.
- Cửa: tường trái (0, 4) → `st_hall` (tới 18, 4), nhãn “Hall”.
- Đồ đạc:
  - `stone_case` — tủ kính trên bệ gỗ: bên trong có tấm nhung đỏ, viên đá xanh lục, 6 vỏ sò, một ít cát trắng; thẻ nhỏ trên nóc tủ. **Bấm được** (`st_case`), giữa phòng phía trên (10, 2.6), 1.6 × 1.2 (rắn, đi vòng quanh được).
  - `stone_crane` — con hạc giấy trắng nhỏ trên sàn, **sát chân tủ bên trái**. Vật riêng, **bấm được** (`st_cranething`) (9.0, 3.15), 0.45 × 0.3, when `['!clue:st_crane']`: biến khỏi phòng ngay khi con hạc đã vào sổ tay.
  - `stone_chair` — ghế gỗ của chú bảo vệ, ngay bên phải tủ kính. **Bấm được** (`st_chair`) (12.2, 2.5), 0.8 × 0.8.
  - `stone_model` — mô hình vịnh Hạ Long: cái bàn thấp, mặt nước xanh, **20 hòn đảo đá xám nhỏ và một “hòn đảo” màu xanh lục** gần mép nước (tổng 21, đúng như hình đếm `st_islands`), biển nhỏ “20 islands”. **Bấm được** (`st_model`), giữa phía dưới (10, 6.0), 4.4 × 1.6.
  - `stone_junk` — mô hình thuyền buồm nâu trên giá, góc trên bên phải (16.6, 1.6), 1.6 × 1.0, trang trí.
  - `bench` — ghế dài, góc dưới bên trái (4.2, 6.9), 2.4 × 0.7 · `plant` (1.5, 1.5) · `plant` (18.4, 7.3).
- Người: chú Hùng (2.3, 6.8) đứng ở đầu bên trái ghế dài · ông Toàn (8.2, 3.2) ngay bên trái tủ kính · Nam (14.4, 3.4) bên phải ghế bảo vệ · Lan (15.4, 5.8) · bác Long (3.5, 5.9, chỉ chương 2) bên phải chú Hùng, sau ghế dài.

### `st_cave` — Phong Nha Cave Room / Phòng Động Phong Nha (trong nhà, tối)
- Sàn `stone_rock` (đá xám nâu sẫm, vài vũng nước nhỏ ánh xanh) · tường `stone_cave` (vách đá tối, thạch nhũ rủ xuống, đèn hắt xanh tím), màu tường `#3d3a4a`.
- Cửa: tường phải (19, 4) → `st_hall` (tới 1, 4), nhãn “Hall”.
- Đồ đạc:
  - `stone_mirror` — **bức tường gương** lớn (phẳng, trên tường trên) có biển nhỏ “MIRROR WALL”. **Bấm được** (`st_mirror`) (11, 0.7), 6 × 0.9.
  - `stone_clock` — **đồng hồ đứng bằng gỗ, mặt không có số, chỉ có vạch** (vạch số 12 to nhất), quay mặt về phía bức tường gương. **Bấm được** (`st_clock`), giữa phía dưới (11, 6.9), 0.9 × 1.0.
  - `stone_cavesign` — biển đứng “PHONG NHA CAVE”, ngay bên trái đồng hồ (9.0, 7.0), 1.4 × 0.6, trang trí. (Trong ảnh của anh Bình, biển này hiện ngược.)
  - `stone_rocks` ×3 — măng đá: (3.2, 2.2) 1.6 × 1.2 · (3.6, 6.6) 1.4 × 1.0 · (16.4, 1.8) 1.4 × 1.0.
- Người (chỉ chương 2): Phong (8.6, 3.4) trước bức tường gương · anh Bình (15.2, 5.2) bên phải phòng.
- Chương 1 không có ai ở đây; gương và đồng hồ chỉ có lời tả (idle). Trẻ tò mò sang xem sẽ được “mớm” trước: gương làm hang dài gấp đôi, đồng hồ không có số.

### `st_dunes` — Sand Dunes and Waterfall Room / Phòng Đồi Cát và Thác Nước (trong nhà)
- Sàn `stone_sand` (màu cát vàng cam, gợn sóng như đồi cát) · tường `stone_falls` (tranh thác Bản Giốc trắng xoá giữa đồi xanh), màu tường `#d9e8d0`.
- Cửa: tường dưới (10, 8) → `st_hall` (tới 10, 1), nhãn “Hall”.
- Đồ đạc:
  - `stone_sandbox` — hộp kính thấp đựng cát đỏ Mũi Né, nặn thành những đồi cát nhỏ, biển “RED SAND FROM MUI NE”. **Bấm được** (`st_sandbox`), góc trên bên trái (6.4, 2.4), 3.6 × 1.4.
  - `stone_waterfall` — mô hình thác Bản Giốc (nước nhựa trắng xanh, đá xám), góc trên bên phải (14.6, 1.8), 3.2 × 1.3, trang trí.
  - `bench` (4.6, 6.9), 2.4 × 0.7 · `plant` (18.4, 7.3) · `plant` (1.5, 7.3). Không đặt gì ở x 9–11 sát tường dưới.
- Người: anh Bình (11.2, 3.6, chỉ chương 1) · Phong (14.4, 5.4, chỉ chương 1) · Vy (6.5, 6.8) đứng ở đầu bên phải ghế dài.

### Đồ đạc và kiểu mới vụ này tự vẽ (`art.js`)
Đồ: `stone_rules`, `stone_map`, `stone_desk`, `stone_frontdoor`, `stone_case`, `stone_chair`, `stone_model`, `stone_junk`, `stone_mirror`, `stone_clock`, `stone_cavesign`, `stone_rocks`, `stone_sandbox`, `stone_waterfall`; đồ vật trong phim: `stone_gem` (viên đá xanh nhỏ), `stone_badge` (tấm bảng tên nhỏ), `stone_patch` (một mảng nước nhỏ che chỗ “hòn đảo” xanh của mô hình cho tới khi cái bóng đặt viên đá vào).
Kiểu: sàn `stone_marble`, `stone_waves`, `stone_rock`, `stone_sand`; tường `stone_gallery`, `stone_sea`, `stone_cave`, `stone_falls`.
Hình manh mối (`TT.art.clues`): `st_fake`, `st_crane`, `st_namphoto`, `st_book`, `st_selfie`, `st_badge`, `st_backwards`, `st_real`; thêm hình cho thử thách: `st_islands` (mô hình nhìn từ trên xuống, đếm được 21 hòn đảo). Chi tiết hình ở mục 17.

---

## 4. Phim mở đầu (`C.opening`)

- room `st_bay` · when `['Friday, 12:15 p.m.', 'Thứ Sáu, 12 giờ 15 trưa']` · light 0.05.
- cast: `hung { x: 11.6, y: 3.8, dir: 'up' }` · `culprit { x: 0.8, y: 4.4, dir: 'right', hidden: true }` (bóng đen bình thường).
- items: `gem { prop: 'stone_gem', x: 10, y: 2.5, w: 0.4, h: 0.3, lift: 1.27 }` (viên đá thật, trong tủ; 1.27 để viên đá nằm đúng chỗ viên đá vẽ trong tủ kính) · `fake { prop: 'stone_gem', x: 10, y: 2.5, w: 0.4, h: 0.3, lift: 1.27, hidden: true }` (viên giả: trông y hệt) · `badge { prop: 'stone_badge', x: 11.4, y: 3.6, w: 0.3, h: 0.2, hidden: true }` · `patch { prop: 'stone_patch', x: 11.41, y: 6.15, w: 0.34, h: 0.34, lift: 0.75 }` (mảng nước che “hòn đảo” xanh: trước 12:15 mô hình chỉ có 20 đảo xám; nếu không che, phim sẽ cho thấy viên đá thật đã nằm trong mô hình từ trước khi bị tráo).

| # | Bước | Chữ (EN / VI) |
|---|---|---|
| 1 | line | Friday, lunchtime. The museum is quiet. / Thứ Sáu, giờ trưa. Bảo tàng thật yên tĩnh. |
| 2 | line | Every day at 12:15, Mr. Hung checks the green stone. / Ngày nào cũng vậy, lúc 12 giờ 15, chú Hùng kiểm tra viên đá xanh. |
| 3 | walk hung → (10.9, 3.7), 1.4 | |
| 4 | sfx `steps`; show culprit; walk culprit → (5.5, 4.4), (10.2, 4.4), 2.6 | |
| 5 | line | Someone is coming… from behind. / Có ai đó đang đến… từ phía sau. |
| 6 | together: sfx `thud`, shake 0.6, walk hung → (11.8, 4.0) nhanh (3), show badge, fall badge (12.1, 3.15); rồi face hung down | |
| 7 | line | A push! Mr. Hung falls. His hand holds the person’s shirt. / Một cú xô! Chú Hùng ngã. Tay chú túm được áo người đó một chút. |
| 8 | walk culprit → (10, 3.5), 1.6; take culprit gem; sfx `click` | |
| 9 | line | Click! The glass case opens. The green stone goes out… / Cạch! Tủ kính mở ra. Viên đá xanh bị lấy ra… |
| 10 | show fake | |
| 11 | line | …and a green stone goes in. Is it the same stone? / …và một viên đá xanh được đặt vào. Có phải cùng một viên không? |
| 12 | walk culprit → (9.0, 4.6), (10.6, 5.0), 2.0; together: put gem (11.41, 6.15, 0.75), hide patch | |
| 13 | line | The figure stops next to the island model… / Cái bóng dừng lại cạnh mô hình những hòn đảo… |
| 14 | walk culprit → (5.5, 4.4), (0.8, 4.4), 3.2; hide culprit | |
| 15 | sfx `tense` | |
| 16 | line | A few minutes later, Mr. Hung opens his eyes. He is OK. / Vài phút sau, chú Hùng mở mắt ra. Chú không sao. |
| 17 | wait 0.5; clear | |

Không câu nào chứa tên thủ phạm (kể cả chuỗi “binh”: kiểm tra lại từng chữ, ví dụ *behind* không chứa “binh”). Dài khoảng 50 giây (bài kiểm tra cho phép 15–50 giây; khi dựng, phim 57 giây nên đã rút ngắn hai câu đầu và cho người đi nhanh hơn).
Phim cho trẻ tinh mắt thấy hai điều công bằng: viên đá trong tủ được thay bằng một viên trông y hệt, và cái bóng dừng lại ở mô hình đảo (viên đá thật nằm lại đó, hơi xanh giữa những hòn đảo xám). Tấm bảng tên rơi xuống sàn ngay chỗ chiếc ghế.
Lưu ý dựng: máy phim không có bước “người ngã”; giống Vụ 3, chỉ rung hình và có chữ “Mr. Hung falls”.

---

## 5. Mở đầu (`C.intro`) — ở `st_bay`

1. nar: Thứ Sáu. Lớp 6A và lớp 6B đi tham quan bảo tàng thành phố, xem triển lãm “Kỳ quan thiên nhiên Việt Nam”: vịnh Hạ Long, động Phong Nha, đồi cát Mũi Né, thác Bản Giốc… Cô Mai dẫn đoàn, anh hướng dẫn viên Bình dẫn cả hai lớp đi xem từng phòng.
2. doc `st_plan`
3. vocab `natural_wonder`
4. nar: Đúng 12 giờ, anh Bình cho cả đoàn nghỉ tự do. Khoảng 12 giờ 20, bạn đang đứng ở sảnh thì nghe tiếng Lan gọi thất thanh từ Phòng Vịnh Hạ Long. Bạn chạy sang.
5. nar: Chú bảo vệ Hùng nằm cạnh tủ kính, mắt nhắm. Một lúc sau chú từ từ mở mắt, ngồi dậy. Cô Mai chạy tới đỡ chú ra chỗ ghế dài cho chú nghỉ.
6. say hung: **Ooh… my head. I’m OK, children. I’m OK.** / Ôi… cái đầu của chú. Chú không sao, các cháu ạ. Chú không sao.
7. nar: Chú Hùng chỉ bị choáng, ngất đi một lúc rồi tỉnh. Cô y tá của bảo tàng xem kỹ cho chú: chú không bị thương, chỉ cần ngồi nghỉ một lát.
8. say lan: **I come back to see the stone again, and Mr. Hung is on the floor!** / Tớ quay lại để ngắm viên đá thêm lần nữa, thế mà chú Hùng đang nằm dưới sàn!
9. say hung: **The stone! Is it in the glass case?** / Viên đá! Nó còn trong tủ kính không?
10. vocab `stone`, `glass_case`
11. nar: Viên đá xanh vẫn nằm trên tấm nhung đỏ. Mọi người thở phào. Vài phút sau, một ông khách đeo ba lô to bước vào, đi thẳng tới tủ kính, dí sát chiếc kính lúp vào mặt kính. Ông bỗng kêu lên.
12. say toan: **Oh no! Look at it! This stone isn’t real. It’s a fake!** / Ôi không! Nhìn kìa! Viên đá này không phải đá thật. Nó là đá giả!
13. vocab `fake`
14. **mcq `st_missing`** — words: stone, fake
   Q: Ông khách nói: “This stone isn’t real. It’s a fake!” Ông ấy nói gì?
   - ✔ Viên đá trong tủ kính là đá giả, không phải đá thật.
   - ✘ Viên đá đã biến mất khỏi tủ kính. — *Viên đá vẫn nằm trong tủ. Ông nói “isn’t real” (không phải thật) và “a fake” (đồ giả): đó là đá giả.*
   - ✘ Viên đá này rất đẹp và rất quý. — *“fake” là giả, không phải quý. Viên đá trong tủ là một viên đá giả.*
15. say lan: **A fake? Then where is the real stone?** / Đá giả á? Thế viên đá thật ở đâu?
16. flag `st_intro`

---

## 6. Các thứ trong thế giới, các nhịp (beat) và “Đưa ra…” (show)

Ký hiệu: **say** người: EN / VI · **nar** lời dẫn · **vocab** · **lesson** · **stmt** lời khai · **clue** manh mối · **doc** tài liệu · **flag** · **suy luận** = câu hỏi `deduce: true` (từ mức 1: sai thì chỉ báo “Chưa đúng, nghĩ thêm nhé”, không giải thích, không lộ đáp án).
**Đưa ra…** (`show`): con chọn một thẻ trong sổ tay và đưa cho người hoặc đồ vật đang đứng cạnh. Thẻ đúng chỗ thì chạy các dòng bên dưới (một lần; đưa lại chỉ nghe lại). Thẻ khác chạy dòng `*`, hoặc người đó nhún vai “Sorry, I don’t know.” / đồ vật “Nothing happens.”

### 6.1. `st_bay` — Phòng Vịnh Hạ Long

#### `st_hung` — npc `hung`, nhãn “Chú Hùng” (2.3, 6.8)
**Beat `st_hung_talk`** — when `['ch=1']`
1. say hung: **I’m Hung. I’m the guard of this room. I’m here every day.** / Chú là Hùng. Chú là bảo vệ của phòng này. Ngày nào chú cũng ở đây.
2. vocab `guard`
3. say hung: **That stone is from Ha Long Bay. It’s green, and it has a white line like a little boat. It’s very precious.** / Viên đá đó lấy từ vịnh Hạ Long. Nó màu xanh lục, có một đường trắng như hình chiếc thuyền nhỏ. Nó rất quý.
4. vocab `bay`, `precious`
5. say hung: **Every day, at a quarter past twelve, I check the stone. Today, at 12:15, I’m looking at it. Then someone pushes me from behind!** / Ngày nào chú cũng kiểm tra viên đá lúc mười hai giờ mười lăm. Hôm nay, lúc 12 giờ 15, chú đang nhìn nó. Rồi có người xô chú từ phía sau!
6. stmt `hung_time`
7. **mcq `st_hung_time`** — listen: *At a quarter past twelve, I’m looking at the stone. Then someone pushes me from behind.* (speaker hung) · words: stone, guard
   Q: Nghe chú Hùng kể. Chú bị xô ngã lúc mấy giờ?
   - ✔ 12:15 (mười hai giờ mười lăm).
   - ✘ 12:45. — *“a quarter past twelve” là 12 giờ 15 (mười hai giờ “hơn” mười lăm phút). 12:45 là “a quarter to one”.*
   - ✘ 11:45. — *11:45 là “a quarter to twelve” (kém mười lăm phút là mười hai giờ). Chú Hùng nói “a quarter PAST twelve”: 12 giờ 15.*
8. **order `st_ask_know`** — Hỏi chú Hùng: “Chú có biết người đó không ạ?” → **Do you know the person?** (extra: `does`)
9. say hung: **No. The person is behind me. I can’t see a face. I fall… and then I can’t remember anything.** / Không. Người đó ở sau lưng chú. Chú không nhìn thấy mặt. Chú ngã… rồi sau đó chú không nhớ gì nữa.
10. say hung: **My keys are on the floor, next to me. But the glass case is closed.** / Chùm chìa khoá của chú nằm dưới sàn, ngay cạnh chú. Nhưng tủ kính thì vẫn đóng.

**Đưa ra `st_badge`**
1. say hung: **BINH — GUIDE… It’s Binh’s badge. Under my chair?** / BINH — GUIDE… Bảng tên của Bình. Dưới ghế của chú à?
2. say hung: **Wait… now I remember! When I fall, my hand holds a shirt. A white shirt!** / Khoan… giờ thì chú nhớ ra rồi! Lúc chú ngã, tay chú túm được một cái áo. Một cái áo sơ mi trắng!
3. stmt `hung_shirt`

idle: say hung: **My head is OK now. Thank you, detective.** / Đầu chú đỡ rồi. Cảm ơn cháu, thám tử.

#### `st_case` — prop `stone_case`, nhãn “Tủ kính” (10, 2.6, 1.6 × 1.2)
**Beat `st_case_look`** — when `['ch=1']`
1. nar: Tủ kính đứng trên một cái bệ gỗ. Bên trong, trên tấm nhung đỏ: một viên đá xanh, mấy cái vỏ sò và một ít cát trắng. Trên nóc tủ có một tấm thẻ nhỏ.
2. vocab `shell`, `sand`
3. **read `st_read_label`** — words: shell, sand, stone · doc `st_label`
   - `st_rl1` How many shells are in the case?
     - ✔ six
     - ✘ one — *“1” là viên đá (1 green stone). Vỏ sò thì có 6: “6 shells”.*
     - ✘ much — *“much” chỉ dùng cho thứ không đếm được. Vỏ sò đếm được, nên hỏi “How many…?” và trả lời bằng một con số: six.*
   - `st_rl2` How much sand is in the case?
     - ✔ some white sand
     - ✘ six sands — *“sand” (cát) không đếm được, không nói “six sands”. Tấm thẻ ghi “some white sand”: một ít cát trắng.*
     - ✘ a sand — *Không dùng “a” với danh từ không đếm được như sand. Nói “some sand”.*
   - `st_rl3` What is special about the real stone?
     - ✔ It has a white line like a little boat.
     - ✘ It is very small and light. — *Tấm thẻ ghi viên đá thật rất nặng: “very heavy: 2 kilos”.*
     - ✘ It is red. — *Viên đá thật màu xanh lục (green) và có một đường trắng như hình chiếc thuyền nhỏ.*
4. lesson `count`
5. nar: Chú Hùng nhặt chùm chìa khoá lên, mở tủ cho bạn xem. Bạn cầm viên đá xanh lên tay.
6. say me: **This stone is very light. There is a small sticker under it: MUSEUM SHOP.** / Viên đá này rất nhẹ. Dưới đáy có một mẩu giấy dán nhỏ: MUSEUM SHOP.
7. **mcq `st_q_fake`** — **suy luận** (deduce) · words: fake, stone
   Q: Đặt tấm thẻ trên nóc tủ cạnh viên đá bạn đang cầm. Câu nào đúng?
   - ✔ It isn’t the stone on the card. It’s a copy stone from the museum shop.
   - ✘ It’s the stone on the card: the real stone from Ha Long Bay. — *Tấm thẻ ghi viên đá thật rất nặng (2 kilos) và có đường trắng như chiếc thuyền nhỏ. Viên này nhẹ, không có đường trắng, dưới đáy dán chữ MUSEUM SHOP.*
   - ✘ It’s a stone from Mr. Toan’s house. — *Dưới đáy viên đá dán chữ MUSEUM SHOP: đó là đá mô phỏng bán ở cửa hàng của bảo tàng.*
8. clue `st_fake`
9. nar: Bạn đặt viên đá về chỗ cũ. Trên mặt kính phía trước có mấy vết tay to và một vết tròn nhỏ.

idle: nar: Tủ kính của viên đá vịnh Hạ Long. Viên đá giả nằm trên tấm nhung đỏ, cạnh sáu vỏ sò. Trên mặt kính có mấy vết tay to và một vết tròn nhỏ.

#### `st_cranething` — prop `stone_crane`, nhãn “Con hạc giấy” (9, 3.15, 0.45 × 0.3), thing when `['!clue:st_crane']`
**Beat `st_crane_look`** — when không có (có từ đầu vụ)
1. nar: Bạn cúi xuống nhìn kỹ. Sát chân tủ bên trái là một con hạc gấp bằng giấy trắng. Trên cánh hạc có một chữ viết bằng mực xanh.
2. say me: **A paper crane! There is a word on it: SHOPS.** / Một con hạc giấy! Trên đó có một chữ: SHOPS.
3. say lan: **SAVE… THE… OLD… and now SHOPS. Save the old shops! Our bakery is an old shop!** / SAVE… THE… OLD… giờ là SHOPS. Hãy cứu những cửa hàng cũ! Tiệm bánh nhà tớ cũng là một cửa hàng cũ!
4. **mcq `st_q_crane`** — words: glass_case
   Q: Where is the paper crane?
   - ✔ It’s next to the glass case.
   - ✘ It’s in the glass case, on the red cloth. — *Trong tủ chỉ có viên đá, vỏ sò và cát. Con hạc nằm ở bên ngoài, sát chân tủ: next to the glass case.*
   - ✘ It’s on the island model. — *Mô hình các hòn đảo ở phía dưới phòng. Con hạc nằm cạnh tủ kính (next to the glass case).*
5. clue `st_crane`
6. nar: Bây giờ là 12 giờ 30. Ai đã đặt con hạc ở đây? Hôm nay cả lớp 6A và 6B đều ở bảo tàng: Lan, Nam, Phong, Vy… Bạn cẩn thận kẹp con hạc vào sổ tay.

idle: nar: Một con hạc gấp bằng giấy trắng nằm trên sàn, sát chân tủ kính.

#### `st_toan` — npc `toan`, nhãn “Ông khách đeo ba lô” (8.2, 3.2)
**Beat `st_toan_talk`** — when `['ch=1', 'beat:st_hung_talk']`
1. nar: Ông khách tóc hoa râm, mặc áo khoác nâu, đeo một cái ba lô to tướng. Ông vẫn áp kính lúp sát mặt kính tủ.
2. say toan: **I’m Toan. I love stones. I have many stones at home: two hundred stones!** / Tôi là Toàn. Tôi mê đá lắm. Ở nhà tôi có rất nhiều đá: hai trăm viên!
3. say toan: **Every Friday I come here and look at this stone. I want it for my collection. I can pay a lot of money for it!** / Thứ Sáu nào tôi cũng đến đây ngắm viên đá này. Tôi muốn có nó trong bộ sưu tập của mình. Tôi có thể trả rất nhiều tiền cho nó!
4. say me: **Mr. Toan, where are you at 12:15?** / Ông Toàn, lúc 12 giờ 15 ông ở đâu ạ?
5. say toan: **At 12:15? I’m in the café opposite the museum. I come in at 12:25. Here’s my ticket.** / Lúc 12 giờ 15 à? Tôi đang ở quán cà phê đối diện bảo tàng. 12 giờ 25 tôi mới vào. Vé của tôi đây.
6. vocab `ticket`
7. stmt `toan_time`
8. **mcq `st_toan_time`** — listen: *At 12:15 I’m in the café opposite the museum. I come in at 12:25.* (speaker toan) · words: ticket
   Q: Nghe ông Toàn nói. Ông vào bảo tàng lúc mấy giờ?
   - ✔ Lúc 12 giờ 25.
   - ✘ Lúc 12 giờ 15. — *Lúc 12:15 ông còn ở quán cà phê đối diện bảo tàng (opposite the museum). Ông vào lúc 12:25.*
   - ✘ Lúc 10 giờ 30. — *10:30 là lúc hai lớp 6A, 6B mua vé vào bảo tàng. Ông Toàn nói “I come in at 12:25”.*
9. say hung: **Mr. Toan! You mustn’t touch the glass. And you must leave your big bag in the lockers!** / Ông Toàn! Ông không được chạm vào mặt kính. Và ông phải để cái ba lô to vào tủ gửi đồ!
10. say toan: **Sorry, sorry! Look in my bag, detective. There isn’t a stone in it.** / Xin lỗi, xin lỗi! Cháu xem ba lô của tôi đi, thám tử. Trong đó không có viên đá nào đâu.
11. nar: Trong ba lô có hai cuốn sách về đá, một chai nước và ít bánh mì. Không có viên đá nào.
12. **fill `st_fill_some`** — words: stone — `There is some ___ in Mr. Toan’s bag.` · đáp án `bread` · lựa chọn bread / books / stones
   why: *“There is some” đi với danh từ không đếm được như bread (bánh mì), water (nước). “books” và “stones” là danh từ đếm được số nhiều: phải nói “There are some books”.*

idle: say toan: **This museum has many beautiful stones. But the green one is my favourite.** / Bảo tàng này có nhiều viên đá đẹp lắm. Nhưng tôi thích nhất viên màu xanh.

#### `st_nam` — npc `nam`, nhãn “Nam” (14.4, 3.4)
**Beat `st_nam_talk`** — when `['ch=1', 'clue:st_fake']`
1. say nam: **Detective! My camera always shows the time. I have a photo of the stone!** / Thám tử! Máy ảnh của tớ luôn ghi giờ. Tớ có ảnh chụp viên đá đấy!
2. say nam: **Ha Long Bay has about two thousand islands. I love it!** / Vịnh Hạ Long có khoảng hai nghìn hòn đảo. Tớ thích vịnh lắm!
3. vocab `island`
4. **mcq `st_q_namphoto`** — **suy luận** (deduce) · art: `st_namphoto` · words: stone, glass_case
   Q: Nhìn kỹ ảnh Nam chụp lúc 12:10, rồi nhớ lời chú Hùng. Câu nào đúng?
   - ✔ At 12:10, the stone has a white line. Someone changes it after 12:10.
   - ✘ At 12:10, the stone in the case is the copy stone. — *Trong ảnh, viên đá có đường trắng như chiếc thuyền nhỏ, giống tấm thẻ trên nóc tủ: lúc 12:10 vẫn là đá thật. Nó bị tráo sau 12:10.*
   - ✘ At 12:10, Mr. Hung is on the floor. — *Trong ảnh, chú Hùng đang đứng cạnh tủ kính. Chú bị xô ngã lúc 12:15, sau khi Nam chụp ảnh.*
5. clue `st_namphoto`
6. say nam: **My camera is always right!** / Máy ảnh của tớ không bao giờ sai!

idle: say nam: **I have many photos of the museum. But I can’t take photos in the dark Cave Room.** / Tớ chụp được nhiều ảnh bảo tàng lắm. Nhưng trong Phòng Động tối om thì tớ không chụp được.

#### `st_lan` — npc `lan`, nhãn “Lan” (15.4, 5.8)
**Beat `st_lan_quarter`** — when `['clue:st_backwards']`
1. say lan: **11:45? Wait… yes! At a quarter to twelve, we’re in the Cave Room. Binh says: “Go to the Sand Dunes Room with Ms. Mai. I’m coming in five minutes.”** / 11:45 á? Khoan… đúng rồi! Lúc mười hai giờ kém mười lăm, lớp mình đang ở Phòng Động. Anh Bình bảo: “Các em sang Phòng Đồi Cát với cô Mai nhé. Năm phút nữa anh sang.”
2. stmt `lan_1145`

idle: say lan: **I want a postcard of Ha Long Bay for Grandma. Our bakery is very quiet these days, and Grandma is sad.** / Tớ muốn mua một tấm bưu thiếp vịnh Hạ Long tặng bà. Dạo này tiệm bánh nhà tớ vắng lắm, bà buồn.

#### `st_chair` — prop `stone_chair`, nhãn “Ghế của chú bảo vệ” (12.2, 2.5, 0.8 × 0.8)
**Beat `st_chair_look`** — when không có (có từ đầu vụ)
1. nar: Bạn cúi xuống nhìn gầm ghế của chú bảo vệ, sát chân tủ kính. Dưới gầm ghế có một tấm bảng tên nhỏ. Cái kim cài phía sau đã gãy.
2. say me: **A name badge! It says: BINH — GUIDE.** / Một tấm bảng tên! Trên đó ghi: BINH — GUIDE (Bình — hướng dẫn viên).
3. clue `st_badge`
4. **fill `st_fill_must`** — words: name_badge, rule — `Staff ___ wear their name badges.` · đáp án `must` · lựa chọn must / mustn’t / can’t
   why: *Nội quy ghi “Staff must wear their name badges”: nhân viên PHẢI đeo bảng tên. “mustn’t” là không được (cấm), “can’t” là không thể.*

idle: nar: Chiếc ghế gỗ của chú bảo vệ, ngay cạnh tủ kính. Dưới gầm ghế không còn gì nữa.

#### `st_model` — prop `stone_model`, nhãn “Mô hình vịnh Hạ Long” (10, 6, 4.4 × 1.6)
**Beat `st_model_count`** — when `['clue:st_fake']`
1. nar: Mô hình vịnh Hạ Long: mặt nước xanh, những hòn đảo đá xám nhỏ nhô lên. Tấm biển nhỏ ghi: “Ha Long Bay has about 2,000 islands. In this model, there are 20 islands.”
2. **mcq `st_q_islands`** — **suy luận** (deduce) · art: `st_islands` · words: island
   Q: Đếm các hòn đảo trong mô hình. How many islands are there?
   - ✔ There are twenty-one.
   - ✘ There are twenty. — *Tấm biển ghi 20, nhưng đếm lại thì có 21 hòn: thừa một hòn!*
   - ✘ There is much islands. — *“islands” đếm được, phải dùng “many” và “are”. Mà đếm thì có 21 hòn: There are twenty-one.*
3. nar: Bạn nhấc thử từng hòn đảo. Có một hòn màu xanh lục, nằm sát mép nước, nặng trịch. Trên đó có một đường trắng như hình chiếc thuyền nhỏ.
4. say me: **It’s heavy, and it has a white line like a little boat!** / Nó nặng, và có một đường trắng như chiếc thuyền nhỏ!
5. clue `st_real`
6. say hung: **My stone! Thank you, detective!** / Viên đá của chú! Cảm ơn cháu, thám tử!
7. **mcq `st_q_hide`** — **suy luận** (deduce) · words: stone
   Q: Kẻ gian giấu viên đá thật ngay trong phòng này. Vì sao không mang nó ra ngoài?
   - ✔ Bảo tàng chỉ có một cửa, ngay cạnh quầy chị Hiền: mang đá ra là bị thấy. Lát nữa, hết giờ làm, một nhân viên có thể quay lại lấy.
   - ✘ Vì viên đá thật rất nhẹ, giấu ở đâu cũng được. — *Viên đá thật rất nặng: 2 cân. Nội quy ghi chỉ có một cửa cho khách, ngay cạnh quầy chị Hiền: mang đá ra là bị thấy.*
   - ✘ Vì kẻ gian muốn trả viên đá lại cho chú Hùng. — *Kẻ gian giấu viên đá giữa các hòn đảo để không ai thấy. Bảo tàng chỉ có một cửa, ngay cạnh quầy chị Hiền, nên phải để lát nữa quay lại lấy.*
8. **write `st_w_real`** — words: stone, bay — Ghi vào sổ tay. Viết câu: “Viên đá thật ở trong mô hình vịnh Hạ Long.”
   model: **The real stone is in the Ha Long Bay model.**
   accepted:
   - `The {real |green |}stone is in the {Ha Long Bay |island |bay |}model{| between the islands| between the small islands}.`
   - `The {real |green |}stone’s in the {Ha Long Bay |island |bay |}model{| between the islands}.`
   - `The {real |green |}stone is {between|with} the {small |}islands in the {Ha Long Bay |}model.`
   - `{It|The real stone|The stone} is in the model of Ha Long Bay{| between the islands}.`
   - `It is in the {Ha Long Bay |island |bay |}model{| between the islands}.`

idle: nar: Mô hình vịnh Hạ Long: mặt nước xanh và những hòn đảo đá nhỏ. Tấm biển ghi: “20 islands”.

#### `st_long` — npc `long`, nhãn “Bác Long” (3.5, 5.9), thing when `['ch>=2']`
**Beat `st_long_time`** — when `['ch>=2', 'clue:st_real', 'clue:st_backwards']`
1. say long: **A good police officer puts the times in order. Let’s do it together.** / Một người công an giỏi phải xếp các việc theo đúng giờ. Mình cùng làm nhé.
2. **timeline `st_time`** — `noTimes` (từ mức 1 các ô ghi “Thứ 1…5”, không ghi giờ)
   - `10:50` — Somebody takes a copy stone at the shop and leaves a note: STAFF.
   - `11:45` — Binh takes a photo of himself in the mirror wall of the Cave Room.
   - `12:10` — Nam takes a photo of the real stone.
   - `12:15` — Someone pushes Mr. Hung from behind.
   - `12:25` — Mr. Toan buys a ticket and comes in.
3. say long: **Good work. Now call everybody to this room, detective.** / Giỏi lắm. Giờ cháu gọi mọi người tới phòng này đi, thám tử.
4. flag `st_timeline`

idle: say long: **Hung and I are old friends. I must help him!** / Bác với Hùng là bạn cũ. Bác phải giúp cậu ấy!


### 6.2. `st_hall` — Sảnh bảo tàng

#### `st_rules` — prop `stone_rules`, nhãn “Bảng nội quy” (6.2, 0.7, 2.6 × 0.8)
**Beat `st_rules_look`** — when không có (có từ đầu vụ)
1. nar: Tấm bảng nội quy lớn treo ngay giữa sảnh. Ai vào bảo tàng cũng đi ngang qua nó.
2. vocab `rule`
3. lesson `must`
4. **read `st_read_rules`** — words: rule, glass_case, cave · doc `st_rules`
   - `st_rr1` Where must visitors leave their big bags?
     - ✔ in the lockers
     - ✘ in the glass cases — *Không ai được chạm vào tủ kính, nói gì đến để túi vào đó! Nội quy ghi: “You must leave big bags in the lockers.”*
     - ✘ at the shop desk — *Nội quy ghi phải để túi to vào tủ gửi đồ: “in the lockers”.*
   - `st_rr2` Can you use flash in the Phong Nha Cave Room?
     - ✔ No. You mustn’t use flash there.
     - ✘ Yes. You must use flash there. — *Nội quy ghi “You mustn’t use flash in the Phong Nha Cave Room”: KHÔNG được dùng đèn flash ở Phòng Động.*
     - ✘ Yes, but only at 12:15. — *Nội quy không nói gì về giờ giấc ở đây. Ở Phòng Động thì không bao giờ được dùng đèn flash.*
   - `st_rr3` How many doors are there for visitors?
     - ✔ only one: the front door
     - ✘ many doors — *Nội quy ghi “There is only one door for visitors: the front door.” Chỉ có một cửa.*
     - ✘ two doors — *Chỉ có một cửa ra vào: cửa trước, ngay cạnh quầy bán vé.*
5. **mcq `st_q_toanrule`** — words: rule, glass_case
   Q: Đọc nội quy, rồi nhớ lại ông khách đeo ba lô ở tủ kính. Ông ấy làm trái nội quy ở chỗ nào?
   - ✔ He’s touching the glass case, and his big bag isn’t in the lockers.
   - ✘ He’s running in the museum. — *Ông Toàn không chạy. Ông dí kính lúp sát mặt kính (“You mustn’t touch the glass cases”) và đeo ba lô to vào phòng (“You must leave big bags in the lockers”).*
   - ✘ He’s using flash in the Cave Room. — *Không ai thấy ông dùng đèn flash. Ông chạm vào tủ kính và không gửi ba lô to.*

idle: doc `st_rules`

#### `st_hien` — npc `hien`, nhãn “Chị Hiền bán vé” (6.8, 4.5)
**Beat `st_hien_talk`** — when `['ch=1', 'clue:st_fake']`
1. say hien: **Hello! I’m Hien. I sell tickets, postcards and copy stones here.** / Chào em! Chị là Hiền. Chị bán vé, bưu thiếp và đá mô phỏng ở đây.
2. say me: **The stone in the glass case is a copy stone from your shop!** / Viên đá trong tủ kính là đá mô phỏng của cửa hàng chị!
3. say hien: **From my shop? Oh no! Let’s look at my book.** / Của cửa hàng chị á? Ôi không! Mình xem sổ của chị đi.
4. **read `st_read_book`** — words: ticket, stone · doc `st_book`
   - `st_rb1` Who pays for the copy stone at 10:50?
     - ✔ Somebody from the staff. There is a note: STAFF.
     - ✘ Mr. Toan. — *Ông Toàn chỉ mua một vé, lúc 12:25. Người lấy đá lúc 10:50 để lại tờ giấy ghi STAFF (nhân viên).*
     - ✘ Ms. Mai. — *Cô Mai mua vé cho hai lớp lúc 10:30–10:55. Tờ giấy để lại ghi STAFF: một nhân viên bảo tàng.*
   - `st_rb2` What is happening at the desk from 12:12 to 12:18?
     - ✔ Students of 6B are buying fourteen postcards.
     - ✘ A man with a big bag is buying a ticket. — *Người đàn ông đeo ba lô to mua vé lúc 12:25, không phải 12:12–12:18.*
     - ✘ Somebody is buying a copy stone. — *Đá mô phỏng được lấy lúc 10:50. Lúc 12:12–12:18, lớp 6B đang mua 14 tấm bưu thiếp.*
   - `st_rb3` How many copy stones are there on the shelf now?
     - ✔ nine
     - ✘ ten — *Lúc 8 giờ sáng có 10 viên. Lúc 10:50 có người lấy 1 viên, nên bây giờ còn 9.*
     - ✘ much — *“copy stones” đếm được. Hỏi “How many…?” thì trả lời bằng con số, không dùng “much”.*
5. clue `st_book`
6. say hien: **At 10:50 I’m very busy: sixty-two tickets for your classes! Somebody takes a copy stone and puts the money on my desk, with a note: STAFF. I can’t see who.** / Lúc 10:50 chị bận lắm: sáu mươi hai vé cho lớp các em! Có người lấy một viên đá mô phỏng, để tiền lên quầy kèm một tờ giấy ghi: STAFF (nhân viên). Chị không thấy là ai.
7. say hien: **There are three staff members here: Mr. Hung, Binh and me.** / Ở đây có ba nhân viên: chú Hùng, Bình và chị.
8. say me: **Ms. Hien, where are you at 12:15?** / Chị Hiền, lúc 12 giờ 15 chị ở đâu ạ?
9. say hien: **Here, at my desk. Many students from 6B are buying postcards.** / Ở đây, ở quầy của chị. Rất nhiều học sinh lớp 6B đang mua bưu thiếp.
10. stmt `hien_desk`

idle: say hien: **Postcards: five thousand dong. Copy stones: fifty thousand dong!** / Bưu thiếp: năm nghìn đồng. Đá mô phỏng: năm mươi nghìn đồng!

#### `st_mai` — npc `mai`, nhãn “Cô Mai” (13.4, 3.6)
idle: say mai: **Lunch is at 12:30, children. But first, let’s help Mr. Hung.** / Các em, 12 giờ 30 mình ăn trưa. Nhưng trước hết, mình giúp chú Hùng đã.

#### `st_thuha` — npc `thuha`, nhãn “Chị Thu Hà” (11.4, 5.4), thing when `['ch>=2']`
**Beat `st_thuha_talk`** — when `['ch>=2']`
1. nar: 12 giờ 50. Chị Thu Hà hớt hải chạy vào sảnh, máy ảnh lủng lẳng trên cổ, tay còn cầm cuốn sổ ghi chép.
2. say thuha: **Hello, detective! Sorry, I’m late. I’m at the hospital all morning. I’m interviewing a doctor for my story.** / Chào em, thám tử! Xin lỗi, chị đến muộn. Cả buổi sáng chị ở bệnh viện. Chị đang phỏng vấn một bác sĩ để viết bài.
3. stmt `thuha_hosp`
4. **mcq `st_thuha_hosp`** — listen: *I’m at the hospital all morning. I’m interviewing a doctor for my story.* (speaker thuha)
   Q: Nghe chị Thu Hà nói. Cả buổi sáng chị ở đâu?
   - ✔ Ở bệnh viện, phỏng vấn một bác sĩ.
   - ✘ Ở bảo tàng, chụp ảnh viên đá. — *Chị nói “at the hospital”: ở bệnh viện. Chị vừa mới tới bảo tàng.*
   - ✘ Ở tiệm bánh nhà Lan. — *Chị không nhắc gì tới tiệm bánh. Chị nói “at the hospital… interviewing a doctor”: ở bệnh viện, phỏng vấn một bác sĩ.*
5. say thuha: **What’s happening here? Can I see your notebook, detective?** / Ở đây có chuyện gì thế? Chị xem sổ tay của em được không, thám tử?
6. nar: Chị Thu Hà nhìn con hạc giấy SHOPS trong sổ tay của bạn rất lâu.
7. say thuha: **A paper crane at 12:30? At 12:30 I’m at the hospital.** / Một con hạc giấy lúc 12 giờ 30 à? Lúc 12 giờ 30 chị còn ở bệnh viện.

idle: say thuha: **I’m writing a story about the old shops in Bach Dang Street.** / Chị đang viết một bài về những cửa hàng cũ trên phố Bạch Đằng.


### 6.3. `st_dunes` — Phòng Đồi Cát và Thác Nước

#### `st_binh1` — npc `binh`, nhãn “Anh Bình hướng dẫn viên” (11.2, 3.6), thing when `['ch=1']`
**Beat `st_binh_talk`** — when `['ch=1', 'beat:st_hung_talk']`
1. nar: Anh hướng dẫn viên Bình trẻ, đeo kính, mặc sơ mi trắng, nói chuyện rất có duyên. Trên túi áo có hai lỗ kim nhỏ.
2. say binh: **Hello, detective! I’m Binh, the guide. This room has two wonders: the sand dunes of Mui Ne and Ban Gioc Waterfall!** / Chào em, thám tử! Anh là Bình, hướng dẫn viên. Phòng này có hai kỳ quan: đồi cát Mũi Né và thác Bản Giốc!
3. vocab `sand_dune`, `waterfall`
4. say me: **Binh, where are you at a quarter past twelve?** / Anh Bình, lúc mười hai giờ mười lăm anh ở đâu ạ?
5. say binh: **At 12:15? I’m in the Cave Room. I’m checking the lights for the afternoon groups. Look, I always take a photo for my boss.** / Lúc 12 giờ 15 à? Anh ở Phòng Động. Anh đang kiểm tra đèn cho các đoàn buổi chiều. Xem này, anh luôn chụp một tấm ảnh gửi sếp.
6. vocab `cave`
7. stmt `binh_cave`
8. nar: Anh Bình chìa điện thoại ra. Trong ảnh là anh Bình đứng trong Phòng Động Phong Nha, tay cầm điện thoại, áo có đeo bảng tên. Phía sau anh là chiếc đồng hồ đứng của bảo tàng và tấm biển tên phòng. Anh gửi tấm ảnh sang điện thoại của cô Mai; cô Mai cho bạn mượn điện thoại để điều tra.
9. **mcq `st_q_selfie`** — art: `st_selfie` · words: cave
   Q: Nhìn ảnh của anh Bình. Đồng hồ phía sau anh trông như đang chỉ mấy giờ?
   - ✔ It says a quarter past twelve: 12:15.
   - ✘ It says half past twelve: 12:30. — *Kim dài chỉ sang ngang bên phải, đúng chỗ của số 3: 15 phút. Nếu là 12:30 thì kim dài phải chỉ thẳng xuống dưới.*
   - ✘ It says three o’clock. — *Kim ngắn ở gần vạch 12, kim dài ở vị trí số 3: đó là 12 giờ 15, không phải 3 giờ.*
10. clue `st_selfie`
11. say binh: **See? It isn’t me. Sorry, I’m busy now. Class 6B is waiting for me!** / Thấy chưa? Không phải anh đâu. Xin lỗi em, giờ anh bận. Lớp 6B đang đợi anh!

**Đưa ra `*`**
1. say binh: **Sorry, detective, I’m busy now. Class 6B is waiting for me!** / Xin lỗi em, giờ anh bận. Lớp 6B đang đợi anh!

idle: say binh: **Ban Gioc Waterfall is very big and beautiful. You must visit it one day!** / Thác Bản Giốc to và đẹp lắm. Một ngày nào đó em phải đến thăm nhé!

#### `st_sandbox` — prop `stone_sandbox`, nhãn “Hộp cát đỏ Mũi Né” (6.4, 2.4, 3.6 × 1.4)
**Beat `st_sand_look`** — when `['ch=1']`
1. nar: Trong hộp kính thấp là cát đỏ của Mũi Né, nặn thành những đồi cát nhỏ xíu. Tấm biển ghi: “RED SAND FROM MUI NE. There is a lot of sand in this box: 200 kilos! You mustn’t take the sand.”
2. say me: **How much sand is there? A lot! Two hundred kilos!** / Có bao nhiêu cát à? Nhiều lắm! Hai trăm cân!
3. lesson `much`
4. say me: **Sand: how much. Stones: how many. I can remember that!** / Cát: how much. Đá: how many. Mình nhớ được rồi!

idle: nar: Hộp cát đỏ Mũi Né. Không ai được lấy cát mang về, dù chỉ một chút.

#### `st_phong1` — npc `phong`, nhãn “Phong” (14.4, 5.4), thing when `['ch=1']`
**Beat `st_phong_talk`** — when `['ch=1', 'beat:st_hien_talk']`
1. nar: Phong chạy ào tới, suýt va vào mô hình thác nước.
2. say binh: **Phong! You mustn’t run in the museum!** / Phong! Em không được chạy trong bảo tàng!
3. say phong: **Sorry! Detective, I know the answer! The man with the big bag loves stones. It’s him!** / Em xin lỗi! Thám tử, tớ biết đáp án rồi! Ông khách đeo ba lô to mê đá lắm. Chính là ông ấy!
4. **mcq `st_q_toan`** — **suy luận** (deduce) · words: ticket
   Q: Phong nói ông khách đeo ba lô là kẻ gian. Bạn trả lời Phong thế nào?
   - ✔ No, Phong. Look at Ms. Hien’s book: his ticket is from 12:25.
   - ✘ Yes. He loves stones. It’s him! — *Mê đá chưa phải là chứng cứ. Sổ bán hàng của chị Hiền ghi ông mua vé lúc 12:25, mười phút sau khi chú Hùng bị xô.*
   - ✘ No, Phong. His bag is in the lockers. — *Ông Toàn đeo ba lô vào tận phòng, không gửi tủ. Mà cái ba lô cũng không cho biết ông ở đâu lúc 12:15. Xem giờ trên vé của ông trong sổ của chị Hiền.*
5. say phong: **Oh. Then… the fake stone is from the shop. Ms. Hien has many copy stones. It’s her!** / Ơ. Thế thì… viên đá giả là của cửa hàng. Chị Hiền có rất nhiều đá mô phỏng. Chính là chị ấy!
6. say me: **Phong, where are you at 12:15?** / Phong, lúc 12 giờ 15 cậu ở đâu?
7. say phong: **Me? I’m at the shop desk. I’m buying a postcard from… Ms. Hien. Oh.** / Tớ á? Tớ ở quầy cửa hàng. Tớ đang mua bưu thiếp của… chị Hiền. Ơ.
8. say vy: **…We’re all at the desk. Fourteen postcards.** / …Cả lớp tớ đều ở quầy. Mười bốn tấm bưu thiếp.
9. stmt `phong_desk`
10. say phong: **OK, OK. I’m her alibi. It isn’t Ms. Hien.** / Thôi được, thôi được. Tớ chính là chứng cứ ngoại phạm của chị ấy. Không phải chị Hiền.
11. vocab `alibi`
12. **mcq `st_q_alibi`** — words: alibi
   Q: Phong nói: “I’m her alibi.” Nghĩa là gì?
   - ✔ Lúc 12:15 Phong ở cùng chị Hiền, nên chị Hiền không thể ở Phòng Vịnh Hạ Long.
   - ✘ Phong là người đã tráo viên đá. — *“alibi” là chứng cứ ngoại phạm: bằng chứng một người đang ở NƠI KHÁC lúc vụ án xảy ra. Phong nói mình là bằng chứng cho chị Hiền.*
   - ✘ Phong muốn mua một viên đá mô phỏng. — *Phong mua bưu thiếp chứ không mua đá. Phong ở cùng chị Hiền lúc 12:15, nên Phong là chứng cứ ngoại phạm của chị.*
13. **write `st_w_hien`** — words: alibi — Ghi vào sổ tay. Viết câu: “Lúc 12 giờ 15, chị Hiền đang ở quầy của chị ấy.”
   model: **At 12:15, Ms. Hien is at her desk.**
   accepted:
   - `{At 12:15|At 12.15|At a quarter past twelve|At twelve fifteen}{,|} {Ms. Hien|Hien|she} is at her desk{| with 6B| with the students}.`
   - `{At 12:15|At 12.15|At a quarter past twelve|At twelve fifteen}{,|} {Ms. Hien|Hien}’s at her desk{| with 6B}.`
   - `{Ms. Hien|Hien|She} is at her desk at {12:15|12.15|a quarter past twelve|twelve fifteen}.`
   - `{Ms. Hien|Hien}’s at her desk at {12:15|12.15|a quarter past twelve}.`
   - `{At 12:15|At 12.15|At a quarter past twelve}{,|} {Ms. Hien|Hien|she} is at {her|the} {shop |ticket |}desk.`
14. say phong: **But I’m still a fast detective!** / Nhưng tớ vẫn là một thám tử nhanh nhạy đấy nhé!

idle: say phong: **A good detective is fast. I’m very fast… but sometimes I’m wrong.** / Thám tử giỏi thì phải nhanh. Tớ nhanh lắm… nhưng đôi khi tớ sai.

#### `st_vy` — npc `vy`, nhãn “Vy” (6.5, 6.8)
**Beat `st_vy_hello`** — when `['ch=1']`
1. nar: Vy đứng một mình ở đầu bên phải chiếc ghế dài, lặng lẽ gấp một tờ giấy trắng. Thấy bạn, Vy ngẩng lên, mỉm cười rất khẽ.
2. say me: **Hi, Vy. Do you like the museum?** / Chào Vy. Cậu có thích bảo tàng không?
3. say vy: **Yes. I like the old things.** / Có. Tớ thích những thứ cũ.

idle: nar: Vy cúi đầu gấp giấy. Những ngón tay nhỏ gấp thoăn thoắt, không nói gì.


### 6.4. `st_cave` — Phòng Động Phong Nha

#### `st_mirror` — prop `stone_mirror`, nhãn “Bức tường gương” (11, 0.7, 6 × 0.9)
**Đưa ra `st_selfie`** — when `['beat:st_phong_mirror']`
1. nar: Bạn giơ điện thoại lên trước bức tường gương. Trong gương, tấm ảnh quay lại đúng chiều: bảng tên ghi BINH, tấm biển ghi PHONG NHA CAVE. Còn chiếc đồng hồ không có số…
2. **mcq `st_q_realtime`** — **suy luận** (deduce) · art: `st_backwards` · words: mirror, backwards
   Q: Nhìn tấm ảnh trong gương. Đồng hồ chỉ mấy giờ?
   - ✔ It’s a quarter to twelve: 11:45.
   - ✘ It’s a quarter past twelve: 12:15. — *12:15 là giờ “trông thấy” trong ảnh bị ngược. Soi vào gương thì kim dài chỉ sang trái (vị trí số 9): 45 phút; kim ngắn ở gần vạch 12 nhưng chưa tới. Đó là 11 giờ 45.*
   - ✘ It’s half past eleven: 11:30. — *Nếu là 11:30 thì kim dài phải chỉ thẳng xuống dưới. Ở đây kim dài chỉ sang trái, vị trí số 9: 11 giờ 45.*
3. clue `st_backwards`
4. **mcq `st_q_alibi2`** — **suy luận** (deduce) · words: alibi
   Q: Bây giờ, tấm ảnh còn chứng minh được lúc 12:15 anh Bình ở Phòng Động không?
   - ✔ Không. Ảnh chụp lúc 11:45, nên lúc 12:15 không ai biết anh ấy ở đâu.
   - ✘ Có. Đồng hồ trong ảnh chỉ 12:15. — *12:15 chỉ là giờ trông thấy trong ảnh bị ngược. Soi vào gương thì đồng hồ chỉ 11:45: ảnh chụp lúc 11:45.*
   - ✘ Có. Lúc 12:15 cả lớp 6B ở cùng anh ấy. — *Lúc 12:15 lớp 6B đang mua bưu thiếp ở quầy chị Hiền (sổ bán hàng: 12:12–12:18).*
5. say phong: **The letters are my idea, and the mirror is your idea. We are a great team!** / Chữ ngược là tớ thấy, còn cái gương là cậu nghĩ ra. Chúng mình là một đội cừ khôi!

**Đưa ra `*`**
1. nar: Bạn nhìn vào bức tường gương. Trong gương chỉ có bạn và Phòng Động, dài gấp đôi.

idle: nar: Một bức tường gương thật lớn. Nhờ tấm gương, Phòng Động trông dài gấp đôi. Tấm biển nhỏ ghi: “MIRROR WALL: The cave looks very big!”

#### `st_clock` — prop `stone_clock`, nhãn “Đồng hồ đứng” (11, 6.9, 0.9 × 1)
idle: nar: Chiếc đồng hồ đứng bằng gỗ, quay mặt về phía bức tường gương, nên từ đây bạn chỉ thấy lưng nó. Mặt đồng hồ không có số, chỉ có những vạch nhỏ.

#### `st_binh2` — npc `binh`, nhãn “Anh Bình” (15.2, 5.2), thing when `['ch>=2']`
**Đưa ra `st_badge`**
1. nar: Anh Bình đang ở trong Phòng Động, bật tắt mấy ngọn đèn hắt lên vách đá. Phong đứng gần đó, khoanh tay quan sát.
2. say me: **Binh, is this your name badge? It’s under Mr. Hung’s chair.** / Anh Bình, đây có phải bảng tên của anh không? Nó nằm dưới ghế của chú Hùng.
3. say binh: **My badge! Thank you! I lose it at eleven o’clock, on the tour. We’re all in the Ha Long Bay Room at eleven.** / Bảng tên của anh! Cảm ơn em! Anh đánh rơi nó lúc 11 giờ, lúc dẫn đoàn. Lúc 11 giờ cả đoàn đều ở Phòng Vịnh Hạ Long mà.
4. stmt `binh_badge`

**Đưa ra `st_selfie`** — when `['stmt:binh_badge']`
1. say me: **Binh, look at your photo. You’re in the Cave Room, and you’re wearing your badge. The tour is in the Cave Room at 11:30, after the Ha Long Bay Room.** / Anh Bình, anh xem ảnh của anh này. Anh đang ở Phòng Động, và anh vẫn đeo bảng tên. Đoàn tới Phòng Động lúc 11:30, sau Phòng Vịnh Hạ Long.
2. say binh: **OK, OK… maybe not at eleven. But at 12:15 I’m here, in the Cave Room! Look at the clock in my photo!** / Thôi được… có thể không phải lúc 11 giờ. Nhưng lúc 12 giờ 15 anh ở đây, trong Phòng Động! Cứ nhìn đồng hồ trong ảnh của anh mà xem!
3. flag `st_binh_lie`

**Đưa ra `*`**
1. say binh: **Sorry, detective. I’m busy with the lights.** / Xin lỗi em, anh đang bận với mấy ngọn đèn.

idle: say binh: **The lights in the Cave Room are OK now…** / Đèn ở Phòng Động ổn rồi…

#### `st_phong2` — npc `phong`, nhãn “Phong” (8.6, 3.4), thing when `['ch>=2']`
**Beat `st_phong_mirror`** — when `['ch>=2', 'flag:st_binh_lie']`
1. say phong: **Detective, can I see Binh’s photo again?** / Thám tử, cho tớ xem lại ảnh của anh Bình được không?
2. nar: Phong cầm điện thoại của cô Mai, nhìn tấm ảnh thật lâu, nhíu mày, rồi bỗng reo lên.
3. say phong: **Look at his badge in the photo! H… N… I… B! The letters are backwards!** / Nhìn bảng tên của anh ấy trong ảnh kìa! H… N… I… B! Chữ bị ngược!
4. vocab `backwards`
5. say phong: **And the sign behind him: EVAC… It’s CAVE, backwards!** / Còn tấm biển phía sau anh ấy nữa: EVAC… Là chữ CAVE viết ngược!
6. **mcq `st_q_backwards`** — **suy luận** (deduce) · art: `st_selfie` · words: backwards, mirror
   Q: Mọi chữ trong ảnh đều bị ngược. Điều đó cho biết gì về bức ảnh?
   - ✔ It’s a photo in a mirror. Binh is in front of the mirror wall.
   - ✘ Binh can’t write. — *Chữ trên bảng tên được in sẵn, đâu phải anh Bình viết. Chữ ngược vì đó là ảnh chụp vào gương: trong gương, trái thành phải.*
   - ✘ The photo is from a museum in another country. — *Tấm biển ghi PHONG NHA CAVE, chỉ là bị ngược. Ảnh chụp ngay ở đây, vào bức tường gương.*
7. vocab `mirror`
8. say phong: **A photo in a mirror! But what time is it in the photo?** / Ảnh chụp vào gương! Nhưng thật ra trong ảnh là mấy giờ?

idle: say phong: **I’m watching Binh. A good detective watches everything!** / Tớ đang để mắt tới anh Bình. Thám tử giỏi phải quan sát mọi thứ!

---

## 7. Lời khai (`C.statements`)

| Mã | Ai | EN | VI |
|---|---|---|---|
| `hung_time` | hung | At 12:15, a quarter past twelve, I’m looking at the stone. Then someone pushes me from behind. | Lúc 12 giờ 15, chú đang nhìn viên đá. Rồi có người xô chú từ phía sau. |
| `hung_shirt` | hung | When I fall, my hand holds a shirt. A white shirt! | Lúc chú ngã, tay chú túm được một cái áo. Một cái áo sơ mi trắng! |
| `toan_time` | toan | At 12:15 I’m in the café opposite the museum. I come in at 12:25. | Lúc 12:15 tôi ở quán cà phê đối diện bảo tàng. 12:25 tôi mới vào. |
| `hien_desk` | hien | At 12:15 I’m at my desk. Many students from 6B are buying postcards. | Lúc 12:15 chị ở quầy của chị. Rất nhiều học sinh lớp 6B đang mua bưu thiếp. |
| `phong_desk` | phong | At 12:15 I’m at the shop desk with my class. I’m buying a postcard from Ms. Hien. | Lúc 12:15 tớ ở quầy cửa hàng với cả lớp. Tớ đang mua bưu thiếp của chị Hiền. |
| `binh_cave` | binh | At 12:15 I’m in the Cave Room. I’m checking the lights. Look at the clock in my photo. | Lúc 12:15 anh ở Phòng Động. Anh đang kiểm tra đèn. Cứ nhìn đồng hồ trong ảnh của anh. |
| `binh_badge` | binh | I lose my badge at eleven o’clock, on the tour. We’re all in the Ha Long Bay Room at eleven. | Anh đánh rơi bảng tên lúc 11 giờ, lúc dẫn đoàn. Lúc 11 giờ cả đoàn ở Phòng Vịnh Hạ Long. |
| `thuha_hosp` | thuha | I’m at the hospital all morning. I’m interviewing a doctor for my story. | Cả buổi sáng chị ở bệnh viện. Chị phỏng vấn một bác sĩ để viết bài. |
| `lan_1145` | lan | At 11:45, a quarter to twelve, Binh says: “Go to the Sand Dunes Room with Ms. Mai. I’m coming in five minutes.” | Lúc 11:45, anh Bình bảo: “Các em sang Phòng Đồi Cát với cô Mai nhé. Năm phút nữa anh sang.” |

---

## 8. Manh mối (`C.clues`) — 8 cái (lời tả chỉ kể điều mắt thấy)

| Mã | en / vi | desc (EN) | descVi | where | Loại khi kết luận |
|---|---|---|---|---|---|
| `st_fake` | fake stone / viên đá giả | The stone in the glass case is very light. There isn’t a white line on it. Under it, there is a small sticker: MUSEUM SHOP. | Viên đá trong tủ kính rất nhẹ, không có đường trắng. Dưới đáy có một mẩu giấy dán nhỏ: MUSEUM SHOP (cửa hàng bảo tàng). | Ha Long Bay Room | 🔧 object |
| `st_crane` | paper crane / con hạc giấy | A white paper crane next to the glass case. There is a word on it in blue: SHOPS. | Một con hạc giấy trắng cạnh tủ kính. Trên đó có một chữ viết bằng mực xanh: SHOPS (những cửa hàng). | Ha Long Bay Room | 🔧 object |
| `st_namphoto` | Nam’s photo / bức ảnh của Nam | Nam’s photo, 12:10 p.m. The green stone is in the glass case. It has a white line like a little boat. Mr. Hung is next to the case. | Ảnh của Nam, 12 giờ 10. Viên đá xanh ở trong tủ kính, có một đường trắng như chiếc thuyền nhỏ. Chú Hùng đứng cạnh tủ. | Ha Long Bay Room | ⏰ time |
| `st_book` | Ms. Hien’s shop book / sổ bán hàng của chị Hiền | 10:50: somebody takes a copy stone and leaves the money with a note: STAFF. 12:12–12:18: fourteen postcards for students of 6B. 12:25: one ticket for a man with a big bag. | 10:50: có người lấy một viên đá mô phỏng, để tiền lại kèm tờ giấy ghi STAFF (nhân viên). 12:12–12:18: lớp 6B mua mười bốn tấm bưu thiếp. 12:25: một vé cho người đàn ông đeo ba lô to. | Museum Hall | ⏰ time (weak) |
| `st_selfie` | Binh’s photo / bức ảnh của anh Bình | Binh’s photo of himself in the Phong Nha Cave Room. He is wearing his name badge. Behind him, the clock says 12:15. | Ảnh anh Bình tự chụp trong Phòng Động Phong Nha. Anh đang đeo bảng tên. Phía sau anh, đồng hồ chỉ 12 giờ 15. | Sand Dunes and Waterfall Room | ⏰ time (weak) |
| `st_badge` | Binh’s name badge / bảng tên của anh Bình | A name badge under Mr. Hung’s chair, next to the glass case: BINH — GUIDE. Its pin is broken. | Một tấm bảng tên dưới ghế của chú Hùng, cạnh tủ kính: BINH — GUIDE. Cái kim cài bị gãy. | Ha Long Bay Room | 📍 place (chứng minh) |
| `st_backwards` | the photo in the mirror / tấm ảnh soi gương | In Binh’s photo the letters are backwards: HNIB, EVAC. In the mirror wall, the photo looks right again: BINH, PHONG NHA CAVE. The clock says 11:45. | Trong ảnh của anh Bình, chữ bị ngược: HNIB, EVAC. Soi vào bức tường gương, ảnh trở về đúng chiều: BINH, PHONG NHA CAVE. Đồng hồ chỉ 11:45. | Phong Nha Cave Room | ⏰ time (chứng minh) |
| `st_real` | the real stone / viên đá thật | A green island in the Ha Long Bay model, between the small grey islands. It is heavy, and it has a white line like a little boat. | Một hòn đảo màu xanh lục trong mô hình vịnh Hạ Long, giữa những hòn đảo xám nhỏ. Nó nặng và có một đường trắng như chiếc thuyền nhỏ. | Ha Long Bay Room | 📍 place |

---

## 9. Tài liệu (`C.docs`)

### `st_plan` — 6A AND 6B AT THE MUSEUM — FRIDAY (notice)
- 10:30 Tickets, the museum rules and the hall
- 11:00 Ha Long Bay Room, with Binh, the guide
- 11:30 Phong Nha Cave Room
- 11:45 Sand Dunes Room
- 12:00 Free time
- 12:30 Lunch in the hall

vi: 6A VÀ 6B Ở BẢO TÀNG — THỨ SÁU · 10:30 Mua vé, đọc nội quy, xem sảnh · 11:00 Phòng Vịnh Hạ Long, cùng anh hướng dẫn viên Bình · 11:30 Phòng Động Phong Nha · 11:45 Phòng Đồi Cát · 12:00 Nghỉ tự do · 12:30 Ăn trưa ở sảnh

### `st_label` — HA LONG BAY (notice)
- In this glass case:
- 1 green stone from Ha Long Bay. It has a white line like a little boat.
- It is very heavy: 2 kilos.
- 6 shells
- some white sand from a beach in Ha Long Bay
- You mustn’t touch the glass.

vi: VỊNH HẠ LONG · Trong tủ kính này: · 1 viên đá xanh lục từ vịnh Hạ Long. Nó có một đường trắng như hình chiếc thuyền nhỏ. · Nó rất nặng: 2 cân. · 6 vỏ sò · một ít cát trắng từ một bãi biển ở vịnh Hạ Long · Không được chạm vào mặt kính.

### `st_rules` — MUSEUM RULES (notice)
- Visitors must buy a ticket.
- There is only one door for visitors: the front door.
- You must leave big bags in the lockers.
- You mustn’t touch the glass cases.
- You mustn’t eat or drink in the rooms.
- You mustn’t run.
- You mustn’t use flash in the Phong Nha Cave Room.
- Staff must wear their name badges.

vi: NỘI QUY BẢO TÀNG · Khách tham quan phải mua vé. · Chỉ có một cửa cho khách ra vào: cửa trước. · Phải để túi, ba lô to vào tủ gửi đồ. · Không được chạm vào tủ kính. · Không được ăn uống trong các phòng. · Không được chạy. · Không được dùng đèn flash trong Phòng Động Phong Nha. · Nhân viên phải đeo bảng tên.

### `st_book` — MUSEUM SHOP — FRIDAY (table)
| Time | What | How many | Who |
|---|---|---|---|
| 8:00 | copy stones on the shelf | 10 | — |
| 10:30 – 10:55 | tickets | 62 | 6A, 6B and Ms. Mai |
| 10:50 | copy stone | 1 | money on the desk, with a note: STAFF |
| 12:12 – 12:18 | postcards | 14 | students of 6B |
| 12:25 | ticket | 1 | a man with a big bag |

vi: CỬA HÀNG BẢO TÀNG — THỨ SÁU · Cột: Giờ · Bán gì · Bao nhiêu · Ai · 8:00 — đá mô phỏng trên kệ — 10 — (không có) · 10:30 – 10:55 — vé — 62 — 6A, 6B và cô Mai · 10:50 — đá mô phỏng — 1 — tiền để trên quầy, kèm tờ giấy ghi: STAFF (nhân viên) · 12:12 – 12:18 — bưu thiếp — 14 — học sinh lớp 6B · 12:25 — vé — 1 — một người đàn ông đeo ba lô to

### `st_alibi` — WHERE ARE THEY AT 12:15? (table)
| Person | Where? | Who or what says so? |
|---|---|---|
| Mr. Toan | in the café opposite the museum | ? |
| Ms. Hien | at her desk, with 6B | ? |
| Binh | in the Phong Nha Cave Room | ? |

vi: HỌ Ở ĐÂU LÚC 12:15? · Cột: Người · Ở đâu? · Ai hoặc cái gì chứng minh? · Ông Toàn — ở quán cà phê đối diện bảo tàng — ? · Chị Hiền — ở quầy, cùng lớp 6B — ? · Anh Bình — ở Phòng Động Phong Nha — ?


---

## 10. Từ vựng chính (`C.vocab`) — 20 từ

| id | en | IPA | vi | ví dụ | dạy ở | dùng trong thử thách |
|---|---|---|---|---|---|---|
| `natural_wonder` | natural wonder | /ˌnætʃrəl ˈwʌndə/ | kỳ quan thiên nhiên | Ha Long Bay is a natural wonder of Viet Nam. — Vịnh Hạ Long là một kỳ quan thiên nhiên của Việt Nam. (forms: natural wonders) | intro | (bước vocab) |
| `stone` | stone | /stəʊn/ | đá, viên đá | There is a green stone in the glass case. — Có một viên đá xanh trong tủ kính. (forms: stones) | intro | st_missing, st_hung_time, st_read_label, st_q_fake, st_fill_some, st_q_namphoto, st_read_book, st_order_stone, st_w_real |
| `glass_case` | glass case | /ˌɡlɑːs ˈkeɪs/ | tủ kính | You mustn’t touch the glass case. — Không được chạm vào tủ kính. (forms: glass cases) | intro | st_q_crane, st_q_namphoto, st_read_rules, st_q_toanrule, st_order_stone |
| `fake` | fake | /feɪk/ | giả, đồ giả | This stone isn’t real. It’s a fake. — Viên đá này không phải thật. Nó là đồ giả. (forms: fakes) | intro | st_missing, st_q_fake |
| `guard` | guard | /ɡɑːd/ | người bảo vệ | Mr. Hung is the guard of this room. — Chú Hùng là bảo vệ của phòng này. (forms: guards) | st_hung_talk | st_hung_time |
| `bay` | bay | /beɪ/ | vịnh | There are many islands in Ha Long Bay. — Có rất nhiều đảo ở vịnh Hạ Long. (forms: bays) | st_hung_talk | st_w_real |
| `precious` | precious | /ˈpreʃəs/ | quý, quý giá | The green stone is very precious. — Viên đá xanh rất quý. | st_hung_talk | (bước vocab) |
| `shell` | shell | /ʃel/ | vỏ sò, vỏ ốc | There are six shells in the case. — Có sáu vỏ sò trong tủ. (forms: shells) | st_case_look | st_read_label |
| `sand` | sand | /sænd/ | cát | There is some white sand in the case. — Có một ít cát trắng trong tủ. | st_case_look | st_read_label |
| `island` | island | /ˈaɪlənd/ | hòn đảo | Ha Long Bay has about two thousand islands. — Vịnh Hạ Long có khoảng hai nghìn hòn đảo. (forms: islands) | st_nam_talk | st_q_islands |
| `ticket` | ticket | /ˈtɪkɪt/ | vé | Visitors must buy a ticket. — Khách tham quan phải mua vé. (forms: tickets) | st_toan_talk | st_toan_time, st_read_book |
| `rule` | rule | /ruːl/ | nội quy, quy định | Please read the museum rules. — Hãy đọc nội quy của bảo tàng. (forms: rules) | st_rules_look | st_read_rules, st_q_toanrule, st_fill_must |
| `sand_dune` | sand dune | /ˈsænd djuːn/ | đồi cát | The sand dunes in Mui Ne are red and yellow. — Đồi cát ở Mũi Né màu đỏ và vàng. (forms: sand dunes) | st_binh_talk | (bước vocab) |
| `waterfall` | waterfall | /ˈwɔːtəfɔːl/ | thác nước | Ban Gioc Waterfall is very big. — Thác Bản Giốc rất lớn. (forms: waterfalls) | st_binh_talk | (bước vocab) |
| `cave` | cave | /keɪv/ | hang, động | The Cave Room is very dark. — Phòng Động rất tối. (forms: caves) | st_binh_talk | st_q_selfie, st_read_rules |
| `alibi` | alibi | /ˈæləbaɪ/ | chứng cứ ngoại phạm | Phong is Ms. Hien’s alibi. — Phong là chứng cứ ngoại phạm của chị Hiền. (forms: alibis) | st_phong_talk | st_q_alibi, st_w_hien |
| `police_officer` | police officer | /pəˈliːs ˌɒfɪsə/ | công an, cảnh sát | Mr. Long is a retired police officer. — Bác Long là công an đã nghỉ hưu. (forms: police officers) | cuối chương 1 | st_q_long |
| `name_badge` | name badge | /ˈneɪm bædʒ/ | bảng tên (đeo trên áo) | Staff must wear their name badges. — Nhân viên phải đeo bảng tên. (forms: name badges) | st_long_badge | st_q_badge, st_fill_must |
| `mirror` | mirror | /ˈmɪrə/ | cái gương | In a mirror, left is right. — Trong gương, bên trái thành bên phải. (forms: mirrors) | st_phong_mirror | st_q_backwards, st_q_realtime |
| `backwards` | backwards | /ˈbækwədz/ | ngược, ngược chiều | The letters in the photo are backwards. — Chữ trong ảnh bị ngược. | st_phong_mirror | st_q_backwards, st_q_realtime |

*(Bốn từ chỉ có bước vocab, không có thử thách riêng: natural_wonder, precious, sand_dune, waterfall. Bài kiểm tra chỉ đòi “được dạy ở đâu đó”, bước vocab là đủ.)*

## 11. Bài học (`C.lessons`) — 3 bài

### `count` — Danh từ đếm được và không đếm được: a, some (hiện ở `st_case_look`)
- Danh từ đếm được: đếm được từng cái, có số nhiều: a stone → two stones · a shell → six shells · an island → many islands.
- Danh từ không đếm được: không đếm từng cái, không thêm s, không dùng a / an: sand (cát), water (nước), bread (bánh mì), money (tiền).
- a / an + MỘT vật đếm được: a stone, an island.
- some + vật đếm được số nhiều HOẶC + vật không đếm được: some shells, some sand.
- There is + vật không đếm được: There is some sand. · There are + số nhiều: There are some shells.
Ví dụ: There is a green stone in the case. — Có một viên đá xanh trong tủ. · There are six shells. — Có sáu vỏ sò. · There is some white sand. — Có một ít cát trắng. · There is some bread in his bag. — Có ít bánh mì trong ba lô của ông ấy.
**quick `st_q_count`** (words: sand) — Trong tủ có một ít cát trắng. Chọn câu đúng.
- ✔ There is some sand in the case.
- ✘ There are some sands in the case. — *“sand” không đếm được: không thêm s, và đi với “There is”: There is some sand.*
- ✘ There is a sand in the case. — *Không dùng “a” với danh từ không đếm được. Nói “some sand”.*

### `must` — must / mustn’t (hiện ở `st_rules_look`)
- must + động từ nguyên thể = phải (việc bắt buộc): You must buy a ticket.
- mustn’t (must not) + động từ nguyên thể = không được (việc bị cấm): You mustn’t run.
- must dùng giống nhau cho mọi người: I must, he must, they must (không thêm s, không có “to”).
- Sau must / mustn’t là động từ nguyên thể: must wear (không nói “must to wear”, “must wears”).
- Nội quy, biển báo hay dùng must / mustn’t.
Ví dụ: Visitors must buy a ticket. — Khách tham quan phải mua vé. · You mustn’t touch the glass cases. — Không được chạm vào tủ kính. · Staff must wear their name badges. — Nhân viên phải đeo bảng tên. · You mustn’t use flash in the Cave Room. — Không được dùng đèn flash trong Phòng Động.
**quick `st_q_must`** (words: rule) — Trong bảo tàng, chạy là trái nội quy. Chọn câu đúng.
- ✔ You mustn’t run in the museum.
- ✘ You must run in the museum. — *“must” là PHẢI. Chạy là bị cấm, nên dùng “mustn’t” (không được).*
- ✘ You mustn’t to run in the museum. — *Sau “mustn’t” là động từ nguyên thể, không có “to”: You mustn’t run.*

### `much` — many / much · How many…? / How much…? (hiện ở `st_sand_look`)
- many + danh từ đếm được số nhiều: many stones, many islands, many students.
- much + danh từ không đếm được: much sand, much water, much money (hay dùng trong câu hỏi và câu phủ định).
- a lot of dùng được cho cả hai: a lot of stones, a lot of sand.
- Hỏi số lượng thứ đếm được: How many shells are there? — There are six.
- Hỏi lượng thứ không đếm được: How much sand is there? — There is a lot.
Ví dụ: How many islands are there? — Có bao nhiêu hòn đảo? · How much sand is there? — Có bao nhiêu cát? · Mr. Toan has many stones. — Ông Toàn có nhiều đá. · There isn’t much water in the bottle. — Trong chai không có nhiều nước.
**quick `st_q_much`** (words: sand) — Muốn hỏi “Trong hộp có bao nhiêu cát?”, câu nào đúng?
- ✔ How much sand is there in the box?
- ✘ How many sand is there in the box? — *“sand” không đếm được nên hỏi “How much”, không phải “How many”.*
- ✘ How many sands are there in the box? — *“sand” không đếm được: không thêm s và không hỏi “How many”. Nói: How much sand is there?*

---

## 12. Hai chương

### Chương 1 — The Stone in the Glass Case / Viên đá trong tủ kính

**Câu hỏi của chương** (`q` / `qVi`, hiện trên đầu màn hình từ mức 1): **Is the stone in the glass case real? Where is everybody at 12:15?** / Viên đá trong tủ có phải đá thật không? Lúc 12:15 mọi người ở đâu?

**recap:** Thứ Sáu, lớp 6A và 6B đi tham quan triển lãm “Kỳ quan thiên nhiên Việt Nam” ở bảo tàng. 12 giờ, anh Bình cho cả đoàn nghỉ tự do. Khoảng 12 giờ 20, Lan thấy chú bảo vệ Hùng nằm cạnh tủ kính: chú bị xô ngã từ phía sau, ngất một lúc rồi tỉnh, không bị thương. Rồi ông khách Toàn kêu lên: viên đá quý từ vịnh Hạ Long trong tủ kính là đá giả!

**Mục tiêu** (điều kiện ẩn để kết thúc chương; mức 0 hiện như danh sách việc). Mỗi mục: hai gợi ý cũ (mức 0) và ba bậc “Hỏi bác Long” `hints2` (mức 1):
1. Hỏi chú Hùng, xem tủ kính và sàn nhà quanh tủ — done `beat:st_hung_talk`, `clue:st_fake`, `clue:st_crane`
   - Chú Hùng đang nghỉ cạnh ghế dài. Hãy hỏi chú, rồi nhìn thật kỹ cái tủ kính giữa phòng, cả dưới chân tủ nữa.
   - Ở Phòng Vịnh Hạ Long, bấm vào chú Hùng đứng ở đầu bên trái chiếc ghế dài, góc dưới bên trái. Rồi bấm vào tủ kính ở giữa phòng, phía trên; cuối cùng bấm vào con hạc giấy trên sàn, sát chân tủ bên trái.
   - 🔍 bậc 1 (chỗ, 5 sao): Phòng này còn vài chỗ cháu chưa xem kỹ: người bị xô, cái tủ, và cả sàn nhà quanh tủ.
   - 🔍 bậc 3 (lộ bớt đáp án, 20 sao): Sát chân tủ kính bên trái có một con hạc giấy nhỏ. Còn tủ kính thì có một tấm thẻ trên nóc.
2. Hỏi ông khách đeo ba lô và hỏi Nam — done `stmt:toan_time`, `clue:st_namphoto`
   - Ông khách đeo ba lô to đứng ngay cạnh tủ kính. Nam đeo kính, cầm máy ảnh. Hỏi chú Hùng và xem tủ kính trước đã.
   - Ở Phòng Vịnh Hạ Long, bấm vào ông khách đứng ngay bên trái tủ kính. Rồi bấm vào Nam đứng bên phải chiếc ghế của chú bảo vệ.
   - 🔍 bậc 1 (chỗ, 5 sao): Trong phòng này còn hai người cháu chưa hỏi: một ông khách và một bạn có máy ảnh.
   - 🔍 bậc 2 (so hai thẻ, 10 sao): `st_namphoto` + `hung_time`
   - 🔍 bậc 3 (lộ bớt đáp án, 20 sao): Nam có một tấm ảnh chụp viên đá. Máy ảnh của bạn ấy luôn ghi giờ.
3. Ra sảnh: đọc nội quy và hỏi chị bán vé — done `beat:st_rules_look`, `clue:st_book`
   - Sảnh là cửa ghi “Hall” ở tường bên trái Phòng Vịnh Hạ Long. Ở đó có bảng nội quy và chị bán vé.
   - Ở sảnh, bấm vào tấm bảng nội quy trên tường phía trên, bên trái cửa “Sand Dunes Room”. Rồi bấm vào chị Hiền đứng sau quầy bán vé, ở phía dưới, ngay bên trái cửa ra vào.
   - 🔍 bậc 1 (chỗ, 5 sao): Ở sảnh có một tấm bảng ai cũng đi ngang qua, và một người bán vé.
   - 🔍 bậc 2 (so hai thẻ, 10 sao): `st_fake` + `st_book`
   - 🔍 bậc 3 (lộ bớt đáp án, 20 sao): Viên đá giả có nhãn MUSEUM SHOP. Hỏi chị bán vé ở sảnh, chị có sổ bán hàng.
4. Sang Phòng Đồi Cát: hỏi anh hướng dẫn viên, xem hộp cát, nói chuyện với Phong — done `clue:st_selfie`, `beat:st_sand_look`, `stmt:phong_desk`
   - Phòng Đồi Cát là cửa ghi “Sand Dunes Room” ở tường trên của sảnh. Hỏi chị Hiền trước khi gặp Phong.
   - Ở Phòng Đồi Cát, bấm vào anh Bình đeo kính, áo trắng, đứng giữa phòng; rồi bấm vào hộp cát đỏ ở phía trên bên trái; cuối cùng bấm vào Phong ở phía dưới bên phải.
   - 🔍 bậc 1 (chỗ, 5 sao): Phòng Đồi Cát còn một người lớn, một cái hộp và một bạn lớp 6B cháu chưa gặp.
   - 🔍 bậc 2 (so hai thẻ, 10 sao): `phong_desk` + `st_book`
   - 🔍 bậc 3 (lộ bớt đáp án, 20 sao): Hỏi Phong xem lúc 12:15 bạn ấy ở đâu.

**Cảnh cuối chương 1 (`end`):**
1. nar: 12 giờ 40. Cô Mai gọi mọi người ra sảnh. Đúng lúc ấy, cửa kính mở ra: bác Long, bác bảo vệ trường, bước vào. Hôm nay bác tới thăm ông bạn cũ là chú Hùng, tiện tay bê luôn một thùng cơm hộp cho hai lớp.
2. say long: **Lunch for the children! And Hung, I’m here to see you, my old friend… Hung? Are you OK?** / Cơm trưa cho các cháu đây! Còn Hùng, tôi tới thăm cậu đây, ông bạn cũ… Hùng? Cậu có sao không?
3. say hung: **Long! I’m OK. Don’t worry.** / Anh Long! Tôi không sao. Anh đừng lo.
4. nar: Bác Long kể: hơn hai mươi năm trước, bác và chú Hùng cùng làm công an ở thành phố này. Rồi cả hai nghỉ hưu: bác Long về làm bảo vệ trường, chú Hùng về làm bảo vệ bảo tàng. Hai ông bạn già vẫn hay ngồi uống trà với nhau.
5. say long: **Detective, I have a secret. I’m a retired police officer. Hung and I are old friends.** / Thám tử, bác có một bí mật. Bác là công an đã nghỉ hưu. Bác và chú Hùng là bạn cũ.
6. vocab `police_officer`
7. say long: **Do you remember the thin wire at the restaurant? I know that trick from my old job.** / Cháu còn nhớ sợi dây thép nhỏ ở nhà hàng không? Bác biết mẹo đó là nhờ công việc cũ.
8. **mcq `st_q_long`** — words: police_officer
   Q: Bác Long nói: “I’m a retired police officer.” Nghĩa là gì?
   - ✔ Bác Long từng là công an, bây giờ đã nghỉ hưu.
   - ✘ Bác Long đang làm công an ở bảo tàng. — *“retired” là đã nghỉ hưu. Bác từng là công an, giờ bác làm bảo vệ trường.*
   - ✘ Bác Long là hướng dẫn viên của bảo tàng. — *Hướng dẫn viên là anh Bình. Bác Long nói mình là “police officer” (công an) đã nghỉ hưu.*
9. say long: **Now, let’s look at your notebook. Three people, three alibis. Who or what says so?** / Nào, mình xem sổ tay của cháu nhé. Ba người, ba chứng cứ ngoại phạm. Ai hoặc cái gì chứng minh điều đó?
10. **read `st_read_alibi`** — words: alibi · doc `st_alibi`
   - `st_ra1` Mr. Toan is in the café at 12:15. What says so? *(suy luận)*
     - ✔ Ms. Hien’s book: his ticket is from 12:25.
     - ✘ Nam’s photo. — *Ảnh của Nam chụp viên đá lúc 12:10, trong ảnh không có ông Toàn. Sổ bán hàng của chị Hiền ghi vé của ông mua lúc 12:25.*
     - ✘ His big bag. — *Cái ba lô không cho biết ông ở đâu lúc 12:15. Sổ bán hàng của chị Hiền ghi vé của ông mua lúc 12:25.*
   - `st_ra2` Ms. Hien is at her desk at 12:15. Who says so? *(suy luận)*
     - ✔ Phong, Vy and her book: fourteen postcards for 6B.
     - ✘ Mr. Toan. — *Lúc 12:15 ông Toàn còn ở quán cà phê, ông vào lúc 12:25. Phong, Vy và sổ bán hàng (12:12–12:18, lớp 6B mua bưu thiếp) mới chứng minh được.*
     - ✘ Mr. Hung. — *Lúc 12:15 chú Hùng ở Phòng Vịnh Hạ Long và bị xô ngã. Phong, Vy và sổ bán hàng mới chứng minh chị Hiền ở quầy.*
   - `st_ra3` Binh is in the Cave Room at 12:15. What says so? *(suy luận)*
     - ✔ Only his photo: the clock in it says 12:15.
     - ✘ Ms. Mai and the students. — *Lúc 12:15 cả đoàn đang nghỉ tự do, không ai ở cùng anh Bình. Chỉ có tấm ảnh của anh.*
     - ✘ Ms. Hien’s book. — *Sổ bán hàng không ghi gì về anh Bình lúc 12:15. Chỉ có tấm ảnh của anh, đồng hồ trong ảnh chỉ 12:15.*
11. say long: **A good detective must check every alibi. And a good detective mustn’t believe everything.** / Thám tử giỏi phải kiểm tra mọi chứng cứ ngoại phạm. Và thám tử giỏi không được tin tất cả mọi điều.
12. **order `st_order_must`** — words: alibi — Xếp lại lời bác Long dặn: “Một thám tử phải kiểm tra mọi chứng cứ ngoại phạm.” → **A detective must check every alibi.** (extra: `mustn’t`)
13. say long: **From today, I can help you. You can always come and talk to me.** / Từ hôm nay, bác sẽ giúp cháu. Lúc nào cháu cũng có thể đến nói chuyện với bác.
14. say phong: **A police officer! Cool! Can I be a police officer too?** / Công an á! Tuyệt quá! Cháu cũng làm công an được không ạ?
15. say long: **First, you must eat your lunch, Phong!** / Trước hết, cháu phải ăn cơm trưa đã, Phong!
16. chapter

### Chương 2 — Backwards! / Ngược rồi!

**Câu hỏi của chương** (`q` / `qVi`, hiện trên đầu màn hình từ mức 1): **Who pushes Mr. Hung? Where is the real stone?** / Ai đã xô chú Hùng? Viên đá thật đang ở đâu?

**recap:** Viên đá trong tủ là đá mô phỏng của cửa hàng bảo tàng. Ảnh của Nam lúc 12:10 vẫn có viên đá có đường trắng; lúc 12:15 chú Hùng bị xô ngã. Sổ của chị Hiền ghi: 10:50 có người lấy một viên đá mô phỏng và để lại tờ giấy STAFF; 12:12–12:18 lớp 6B mua bưu thiếp; 12:25 ông Toàn mua vé. Anh Bình có một tấm ảnh: đồng hồ phía sau anh chỉ 12:15. Bác Long, công an đã nghỉ hưu, bạn cũ của chú Hùng, nhắc: “Thám tử phải kiểm tra mọi chứng cứ ngoại phạm.”

**Mục tiêu** (điều kiện ẩn để kết thúc chương; mức 0 hiện như danh sách việc). Mỗi mục: hai gợi ý cũ (mức 0) và ba bậc “Hỏi bác Long” `hints2` (mức 1):
1. Gặp chị Thu Hà vừa tới sảnh — done `beat:st_thuha_talk`
   - Chị Thu Hà vừa tới, đang đứng giữa sảnh với chiếc máy ảnh.
   - Ở sảnh, bấm vào chị Thu Hà đứng ở nửa dưới của sảnh, ngay phía trên cửa ra vào, bên phải quầy bán vé.
   - 🔍 bậc 1 (chỗ, 5 sao): Có người vừa tới sảnh bảo tàng.
   - 🔍 bậc 3 (lộ bớt đáp án, 20 sao): Chị Thu Hà đang đứng giữa sảnh.
2. Xem gầm ghế của chú bảo vệ — done `clue:st_badge`
   - Lúc ngã, chú Hùng ở ngay cạnh tủ kính và chiếc ghế của chú. Nhìn xuống dưới gầm ghế xem.
   - Ở Phòng Vịnh Hạ Long, bấm vào chiếc ghế gỗ của chú bảo vệ, ngay bên phải tủ kính.
   - 🔍 bậc 1 (chỗ, 5 sao): Cháu đã nhìn kỹ dưới các đồ đạc quanh tủ kính chưa?
   - 🔍 bậc 3 (lộ bớt đáp án, 20 sao): Nhìn dưới gầm ghế của chú bảo vệ, cạnh tủ kính.
3. Đưa tấm bảng tên cho anh Bình, rồi đưa anh xem tấm ảnh của chính anh — done `flag:st_binh_lie`
   - Anh Bình đã sang Phòng Động Phong Nha. Đứng cạnh anh, bấm “Đưa ra…” (phím F) và chọn tấm bảng tên. Nghe anh nói xong, đưa anh tấm ảnh của chính anh.
   - Phòng Động là cửa ghi “Phong Nha Cave Room” ở tường trái của sảnh. Đứng cạnh anh Bình ở phía bên phải phòng, bấm “Đưa ra…”, chọn “bảng tên của anh Bình”; rồi bấm “Đưa ra…” lần nữa, chọn “bức ảnh của anh Bình”.
   - 🔍 bậc 1 (chỗ, 5 sao): Chủ của tấm bảng tên đang ở Phòng Động. Cứ đưa nó ra.
   - 🔍 bậc 2 (so hai thẻ, 10 sao): `binh_badge` + `st_selfie`
   - 🔍 bậc 3 (lộ bớt đáp án, 20 sao): Trong tấm ảnh chụp ở Phòng Động, người đó vẫn đeo bảng tên. Đưa tấm ảnh cho chính người ấy.
4. Cùng Phong xem lại tấm ảnh, rồi soi tấm ảnh vào bức tường gương — done `clue:st_backwards`
   - Phong ở Phòng Động muốn xem lại tấm ảnh. Nghe Phong nói xong, mang tấm ảnh tới bức tường gương.
   - Ở Phòng Động, bấm vào Phong ở nửa trên của phòng. Rồi đứng trước bức tường gương, bấm “Đưa ra…”, chọn “bức ảnh của anh Bình”.
   - 🔍 bậc 1 (chỗ, 5 sao): Phong ở Phòng Động đang muốn xem lại tấm ảnh.
   - 🔍 bậc 2 (so hai thẻ, 10 sao): `st_selfie` + `binh_cave`
   - 🔍 bậc 3 (lộ bớt đáp án, 20 sao): Chữ trong ảnh bị ngược. Đứng trước bức tường gương rồi đưa tấm ảnh ra.
5. Tìm viên đá thật — done `clue:st_real`
   - Kẻ gian không mang viên đá ra ngoài được. Nhớ lại phim mở đầu: cái bóng dừng lại ở đâu? Giấu một viên đá ở đâu thì khó tìm nhất?
   - Ở Phòng Vịnh Hạ Long, bấm vào mô hình vịnh Hạ Long (cái bàn có nước xanh và những hòn đảo nhỏ) ở giữa phía dưới phòng.
   - 🔍 bậc 1 (chỗ, 5 sao): Viên đá thật chưa ra khỏi bảo tàng. Nhớ lại phim mở đầu: cái bóng dừng lại ở đâu?
   - 🔍 bậc 2 (so hai thẻ, 10 sao): `st_fake` + `st_namphoto`
   - 🔍 bậc 3 (lộ bớt đáp án, 20 sao): Đếm các hòn đảo trong mô hình vịnh Hạ Long.
6. Cùng bác Long xếp lại các việc theo thứ tự — done `flag:st_timeline`
   - Bác Long muốn cùng bạn xếp các việc từ sáng tới trưa. Sổ tay đã đủ giờ giấc.
   - Ở Phòng Vịnh Hạ Long, bấm vào bác Long đứng bên phải chú Hùng, góc dưới bên trái.
   - 🔍 bậc 1 (chỗ, 5 sao): Bác đang chờ cháu ở Phòng Vịnh Hạ Long đây.
   - 🔍 bậc 3 (lộ bớt đáp án, 20 sao): Nói chuyện với bác ở Phòng Vịnh Hạ Long, rồi xếp các việc theo thứ tự.

**Cảnh cuối chương 2 (`end`):**
1. nar: Mọi người tập trung ở Phòng Vịnh Hạ Long: cô Mai, chú Hùng, bác Long, ông Toàn, chị Hiền, anh Bình, Lan, Nam, Phong, Vy và chị Thu Hà.
2. say hung: **Detective, do you know the answer?** / Thám tử, cháu biết đáp án rồi chứ?
3. **accuse `st_who`**
   - q: Ai đã xô chú Hùng và tráo viên đá? Thẻ nào chứng minh?
   - whoQ: 1. Người đó là ai?
   - who: `binh`, `toan`, `hien` · culprit: `binh`
   - evid: `st_fake`, `st_crane`, `st_namphoto`, `st_book`, `st_selfie`, `st_badge`, `st_backwards`, `st_real`
   - ⏰ time (Lúc nào?): `st_namphoto`, `st_book`, `st_selfie`, `st_backwards`
   - 📍 place (Ở đâu?): `st_badge`, `st_real`
   - 🔧 object (Đồ vật gì?): `st_fake`, `st_crane`
   - ev (thẻ chứng minh): `st_backwards`, `st_badge` · weak (đúng nhưng một mình chưa đủ): `st_book`, `st_selfie` · need: 2
   - excludes: `st_book` loại toan, hien
   - whyWho (câu ngắn, từ mức 1 chỉ hiện câu này):
     - `toan`: **Look at the shop book again.** / Xem lại sổ bán hàng của chị Hiền đi.
     - `hien`: **Who is at the shop desk at 12:15?** / Lúc 12:15 ai đứng ở quầy cùng chị Hiền?
   - whyEv (mức 0): Thẻ này chưa nối kẻ gian với một người cụ thể. Hãy chọn thẻ phá được chứng cứ ngoại phạm của một người, hoặc cho thấy người đó đã ở ngay cạnh tủ kính.
   - whyE (mức 0):
     - `st_fake`: Viên đá giả cho biết kẻ gian dùng đá mô phỏng của cửa hàng bảo tàng, nhưng chưa cho biết là ai.
     - `st_crane`: Con hạc giấy là một bí ẩn khác. Nó không cho biết ai tráo viên đá.
     - `st_namphoto`: Ảnh của Nam cho biết lúc 12:10 viên đá vẫn là đá thật, nên viên đá bị tráo sau 12:10. Nó không chỉ ra là ai.
     - `st_real`: Tìm được viên đá thật cho biết kẻ gian giấu nó ở đâu để sau này quay lại lấy, nhưng chưa cho biết là ai.
   - why: Đúng rồi! Soi tấm ảnh vào gương thì chiếc đồng hồ không số chỉ 11:45, không phải 12:15: lúc 12:15 anh Bình không có chứng cứ ngoại phạm. Còn bảng tên của anh nằm dưới ghế chú Hùng, ngay cạnh tủ kính: lúc ngã, chú túm phải áo sơ mi trắng của anh, kim cài gãy. Anh nói đánh rơi nó lúc 11 giờ, nhưng trong ảnh chụp ở Phòng Động sau đó anh vẫn đeo. Người tráo viên đá chính là anh Bình!
4. say binh: **Yes… it’s me. I need money. I’m so sorry, Mr. Hung.** / Vâng… là em. Em cần tiền. Em xin lỗi chú Hùng nhiều lắm.
5. nar: Bình kể hết. Anh nợ một khoản tiền lớn, không biết lấy đâu ra mà trả, nên định bán viên đá cho một tiệm đồ cổ ở thành phố xa. Lúc 10 giờ 50, khi chị Hiền đang bận bán vé, anh lấy một viên đá mô phỏng, để tiền lại với tờ giấy STAFF. Lúc 11 giờ 45, khi đoàn sang Phòng Đồi Cát, anh ở lại Phòng Động, đứng trước bức tường gương tự chụp một tấm ảnh, phía sau là chiếc đồng hồ không có số: anh biết trong gương, 11:45 trông y như 12:15. 12 giờ 15, giữa giờ nghỉ tự do, chẳng ai để ý một anh hướng dẫn viên đi lại trong bảo tàng. Anh lẻn vào Phòng Vịnh Hạ Long, xô chú Hùng từ phía sau, lấy chìa khoá mở tủ, tráo viên đá, rồi giấu viên đá thật giữa những hòn đảo của mô hình, định tối nay quay lại lấy. Anh không ngờ lúc ngã, chú Hùng túm phải áo mình làm rơi tấm bảng tên.
6. say binh: **I never want to hurt you, Mr. Hung. I’m really sorry.** / Em không bao giờ muốn làm chú đau. Em thật sự xin lỗi.
7. **mcq `st_why_mirror`** — words: mirror
   Q: Vì sao anh Bình chụp ảnh vào bức tường gương, với chiếc đồng hồ không có số phía sau?
   - ✔ Để trong ảnh, 11:45 trông giống 12:15: một chứng cứ ngoại phạm giả.
   - ✘ Để gửi sếp một tấm ảnh thật đẹp về đèn trong hang. — *Đó chỉ là lời anh Bình nói. Thật ra anh cần một tấm ảnh có đồng hồ “chỉ” 12:15 để làm chứng cứ ngoại phạm giả.*
   - ✘ Vì Phòng Động quá tối, không chụp thẳng được. — *Anh vẫn chụp được, ảnh rất rõ. Anh chọn gương vì trong gương, đồng hồ không số chỉ 11:45 sẽ trông như 12:15.*
8. say hung: **Binh, you mustn’t take things from the museum. It’s wrong. Now you must tell the police everything.** / Bình, cháu không được lấy đồ của bảo tàng. Như thế là sai. Bây giờ cháu phải kể hết với công an.
9. nar: Bác Long gọi điện cho công an phường. Bình cúi đầu đi theo hai chú công an. Chú Hùng tự tay đặt viên đá thật trở lại tủ kính, trên tấm nhung đỏ, cạnh sáu vỏ sò. Đường trắng hình chiếc thuyền nhỏ lại sáng lên dưới ánh đèn.
10. **write `st_w_truth`** — Viết vào sổ tay bài học hôm nay: “Chúng ta phải nói sự thật.”
   model: **We must tell the truth.**
   accepted:
   - `{We|You|Everybody|Everyone|People} must {always |}tell the truth{|, Binh}.`
   - `{Binh, |}{we|you} must {always |}tell the truth.`
11. say phong: **Detective… the backwards letters are MY idea, right?** / Thám tử… vụ chữ ngược là ý của TỚ, đúng không?
12. say me: **Yes, Phong. It’s your idea. You’re a good detective.** / Đúng rồi, Phong. Là ý của cậu. Cậu là một thám tử giỏi.
13. say phong: **No. We’re good detectives. Together!** / Không. Chúng mình là những thám tử giỏi. Cùng nhau!
14. say lan: **And the paper crane… SAVE THE OLD SHOPS. Who folds these cranes? And who wants to save the old shops?** / Còn con hạc giấy… SAVE THE OLD SHOPS (Hãy cứu những cửa hàng cũ). Ai gấp những con hạc này nhỉ? Và ai muốn cứu những cửa hàng cũ?
15. say thuha: **I’m writing a story about the old shops in Bach Dang Street. Can I write about the museum too?** / Chị đang viết bài về những cửa hàng cũ trên phố Bạch Đằng. Chị viết thêm về chuyện ở bảo tàng được không?
16. say me: **Yes, please!** / Dạ, chị viết đi ạ!
17. say long: **Well done, detective. An old police officer has many stories. Come and see me after school.** / Giỏi lắm, thám tử. Một ông công an già có rất nhiều chuyện để kể. Tan học thì ghé chỗ bác nhé.
18. nar: Bạn nhìn quanh. Ở góc phòng, Vy lặng lẽ gấp một tờ giấy trắng, rồi cất vội vào ba lô. SAVE… THE… OLD… SHOPS… Câu ấy vẫn còn thiếu một đoạn. Hãy xem Bảng điều tra ở nhà bạn.
19. finish

---

## 13. Đếm thử thách: 34 (trong khoảng 24–34)

`st_hung_time` · `st_ask_know` · `st_read_label` · `st_q_fake` (suy luận) · `st_q_crane` · `st_toan_time` · `st_fill_some` · `st_q_namphoto` (suy luận) · `st_fill_must` · `st_q_islands` (suy luận) · `st_q_hide` (suy luận) · `st_w_real` · `st_time` · `st_read_rules` · `st_q_toanrule` · `st_read_book` · `st_thuha_hosp` · `st_q_selfie` · `st_q_toan` (suy luận) · `st_q_alibi` · `st_w_hien` · `st_q_realtime` (suy luận) · `st_q_alibi2` (suy luận) · `st_q_backwards` (suy luận) · `st_missing` · `st_q_long` · `st_read_alibi` · `st_order_must` · `st_who` · `st_why_mirror` · `st_w_truth` · `st_q_count` · `st_q_must` · `st_q_much`

Câu hỏi suy luận (kể cả câu trong bài đọc): 11. Lần “Đưa ra…” làm câu chuyện đi tiếp: 4.

## 14. Phần của vụ trong câu chuyện lớn (`cases/mua-1.js`)

**Con hạc:** `C.crane = { n: 4, word: 'SHOPS' }` — cạnh tủ kính trưng bày viên đá ở Phòng Vịnh Hạ Long. Giấy trắng, chữ in hoa mực xanh. Tìm thấy lúc 12 giờ 30.

**Ghi chú trên Bảng điều tra (`C.notes`):**
- `st_crane4` · `cranes` · Con hạc giấy thứ tư: cạnh tủ kính trưng bày viên đá ở Phòng Vịnh Hạ Long, bảo tàng thành phố, tìm thấy lúc 12 giờ 30. Giấy trắng, chữ SHOPS in hoa bằng mực xanh. Hôm ấy cả lớp 6A và 6B đi tham quan: Lan, Nam, Phong, Vy đều có mặt ở bảo tàng. SAVE THE OLD SHOPS: hãy cứu những cửa hàng cũ! Nhưng cửa hàng nào, ở đâu?
- `st_thuha` · `cranes` · Chị Thu Hà KHÔNG có mặt khi con hạc SHOPS được tìm thấy. Cả buổi sáng chị ở bệnh viện phỏng vấn một bác sĩ; 12 giờ 50 chị mới tới bảo tàng, hai mươi phút sau khi con hạc đã nằm trong sổ tay của em. Vậy chị không thể đặt con hạc SHOPS.
- `st_vy` · `cranes` · Vy (6B) cũng đi tham quan cùng lớp. Giờ nghỉ tự do, Vy đứng một mình bên chiếc ghế dài ở Phòng Đồi Cát, gấp giấy trắng. Vy nói: “Tớ thích những thứ cũ.”
- `st_long` · `long` · Bác Long kể bí mật: bác là công an đã nghỉ hưu. Chú Hùng, bảo vệ bảo tàng, là bạn cũ cùng làm công an với bác hơn hai mươi năm trước. Mẹo mở khoá bằng sợi dây thép nhỏ ở nhà hàng là bác biết từ hồi đó. Từ nay bác Long giúp em phá án: “Thám tử phải kiểm tra mọi chứng cứ ngoại phạm.”
- `st_phong` · `phong` · Vụ viên đá: Phong đoán sai hai lần (ông Toàn, rồi chị Hiền: hoá ra chính Phong là chứng cứ ngoại phạm của chị Hiền!). Nhưng chính Phong là người kêu lên chữ trong ảnh của anh Bình bị ngược, và em mang tấm ảnh tới bức tường gương để đọc giờ thật. Phong nói: “Chúng mình là những thám tử giỏi. Cùng nhau!”
- `st_bakery` · `bakery` · Lan muốn mua bưu thiếp vịnh Hạ Long tặng bà vì dạo này tiệm bánh vắng khách, bà buồn. Đọc chữ trên các con hạc, Lan nói: “Hãy cứu những cửa hàng cũ! Tiệm bánh nhà tớ cũng là một cửa hàng cũ!” Chị Thu Hà đang viết bài về những cửa hàng cũ trên phố Bạch Đằng.

*(Hạt giống cho Vụ 8 theo 00-chung.md §4: hạc ở cạnh tủ kính; có mặt Nam, Vy, Phong, Lan; chị Thu Hà vắng và chỉ tới sau khi con hạc đã được tìm thấy. Anh Tuấn không đi tham quan; vụ này không cần nhắc tới anh.)*

**Sợi chỉ đỏ (`C.links`):** `[['cranes', 'bakery'], ['long', 'quach']]`
*(cranes–bakery: “SAVE THE OLD SHOPS” và tiệm bánh nhà Lan; long–quach: bác Long nhận ra mẹo sợi dây thép của Khang ở Vụ 4 là nhờ nghề công an cũ. Vụ trộm viên đá **không** liên quan tới Công ty Quách Phát: Bình làm vì tiền của riêng mình.)*

**Bài báo (`C.news`)** — no 4 · by Thu Ha · picture `st_backwards`
- headline: **The Clock in the Mirror** / Chiếc đồng hồ trong gương
- Classes 6A and 6B visit the city museum on Friday. / Thứ Sáu, lớp 6A và 6B đi tham quan bảo tàng thành phố.
- Someone pushes Mr. Hung, the guard, and puts a fake stone in the glass case. Mr. Hung is OK now. / Có người xô ngã chú Hùng, bảo vệ bảo tàng, rồi đặt một viên đá giả vào tủ kính. Giờ chú Hùng đã ổn.
- A man has a photo with a clock: 12:15. But it is a photo in a mirror. The real time is 11:45! / Một người có tấm ảnh chụp đồng hồ chỉ 12:15. Nhưng đó là ảnh chụp vào gương. Giờ thật là 11:45!
- Phong from 6B and the young detective find the truth. The precious stone is back in its glass case. / Phong lớp 6B và cậu thám tử nhỏ đã tìm ra sự thật. Viên đá quý đã về lại tủ kính.
- Remember: in a museum, you mustn’t touch the glass cases! / Nhớ nhé: ở bảo tàng, không được chạm vào tủ kính!
- next: Số sau: Tết đến rồi! Chợ Tết đông vui, nhưng một sạp bánh chưng nhỏ lại gặp chuyện lạ. Và con hạc giấy thứ năm sẽ mang chữ gì?

---

## 15. Từ cho `C.dict` (dự kiến; chạy bài kiểm tra để bổ sung từ còn thiếu)

museum=bảo tàng · room / rooms=phòng · hall=sảnh · dunes=đồi cát (số nhiều) · glass=kính · case / cases=tủ trưng bày · folds=gấp · cranes=những con hạc · classes=các lớp · children=các cháu, các em · everybody=mọi người · buy / buys=mua · takes / puts=lấy / đặt · natural=thuộc về thiên nhiên · wonder / wonders=kỳ quan · real=thật · copy=bản sao (copy stone = đá mô phỏng) · shop=cửa hàng · shops=những cửa hàng · sticker=nhãn dán · light=nhẹ; ánh đèn · lights=đèn (số nhiều) · heavy=nặng · kilos=cân, ki-lô-gam · line=đường kẻ · boat=con thuyền · cloth=tấm vải · special=đặc biệt · beach=bãi biển · white=màu trắng · keys=chùm chìa khoá · floor=sàn nhà · closed=đóng · push / pushes=xô, đẩy · behind=phía sau (from behind = từ phía sau) · fall=ngã · head=cái đầu · bench=ghế dài · quarter=một phần tư (a quarter past twelve = 12 giờ 15; a quarter to twelve = 11 giờ 45) · past=hơn (giờ) · lunchtime=giờ ăn trưa · quiet=yên tĩnh · check=kiểm tra · hold / holds=cầm, túm · shirt=áo sơ mi · moment=khoảnh khắc (for a moment = một lúc) · figure=hình người, cái bóng · model=mô hình · thief=kẻ gian, kẻ trộm · changes=thay, tráo · collection=bộ sưu tập · pay=trả tiền · money=tiền · café=quán cà phê · opposite=đối diện · bag=túi, ba lô · bread=bánh mì · bottle=cái chai · favourite=yêu thích nhất · visitors=khách tham quan · leave=để lại; rời đi · lockers=tủ gửi đồ · touch=chạm vào · eat / drink=ăn / uống · run=chạy · flash=đèn flash · staff=nhân viên · member / members=thành viên (staff member = nhân viên) · wear=đeo, mặc · front=phía trước (front door = cửa trước) · only=chỉ, duy nhất · postcard / postcards=bưu thiếp · desk=quầy, bàn · note=mẩu giấy ghi chú · busy=bận · sixty=sáu mươi · fourteen=mười bốn · twenty=hai mươi · thousand=nghìn · hundred=trăm · dong=đồng (tiền Việt) · students=học sinh · guide=hướng dẫn viên · tour=chuyến tham quan có người dẫn · boss=sếp · groups=đoàn khách · afternoon=buổi chiều · photo=bức ảnh · himself=chính anh ấy · says=nói; (đồng hồ) chỉ · clock=đồng hồ · letters=chữ cái · sign=tấm biển · left / right=trái / phải · idea=ý tưởng · brilliant=tuyệt vời · team=đội · together=cùng nhau · hide / hides=giấu · later=lát nữa, sau này · after=sau · work=công việc · count=đếm · clear=rõ ràng · retired=đã nghỉ hưu · secret=bí mật · remember=nhớ · thin=mỏng, nhỏ · wire=sợi dây thép · trick=mẹo · job=công việc · old=cũ; già · friend=bạn · cool=tuyệt · first=trước hết · hospital=bệnh viện · interviewing=đang phỏng vấn · doctor=bác sĩ · story=câu chuyện, bài báo · late=muộn · happening=đang xảy ra · notebook=sổ tay · need=cần · hurt=làm đau · wrong=sai · police=công an · truth=sự thật · everything=mọi thứ · pin=kim cài · broken=bị gãy · alone=một mình · minutes=phút · sand=cát (có trong vocab) · red / yellow / green=đỏ / vàng / xanh lá · dark=tối · beautiful=đẹp · visit=thăm · country=đất nước · fun=vui · write=viết · twenty-one=hai mươi mốt · two=hai.

---

## 16. Vì sao vụ này công bằng (để người duyệt kiểm tra)

- **Giờ vụ án:** chú Hùng bị xô lúc 12:15 (lời chú: ngày nào cũng kiểm tra lúc 12:15; phim mở đầu cũng ghi 12:15). Ảnh của Nam lúc 12:10 cho thấy viên đá còn là đá thật. Vậy viên đá bị tráo lúc 12:15.
- **Kẻ gian là nhân viên:** đá giả là đá mô phỏng của cửa hàng (nhãn MUSEUM SHOP), được lấy lúc 10:50 với tờ giấy STAFF; viên đá thật được giấu ngay trong phòng để “tối quay lại lấy”, việc chỉ nhân viên làm được (con tự rút ra ở câu suy luận `st_q_hide`). Dòng STAFF một mình không đủ để kết luận, vì chị Hiền cũng là nhân viên. Bảo tàng có ba nhân viên: chú Hùng (nạn nhân), chị Hiền, anh Bình.
- **Ông Toàn** bị loại vì: sổ bán hàng ghi ông mua vé lúc 12:25; nội quy ghi chỉ có một cửa cho khách, ngay cạnh quầy vé. Ông bị nghi vì mê đá, muốn mua đá, đeo ba lô to, chạm vào tủ kính và là người đầu tiên biết đó là đá giả (vì ông có kính lúp và ngắm viên đá mỗi thứ Sáu). Trẻ tinh ý còn thấy ngay ở phần mở đầu: ông bước vào bảo tàng vài phút sau khi mọi người đã tới chỗ chú Hùng.
- **Chị Hiền** bị loại vì: sổ bán hàng ghi 12:12–12:18 chị bán 14 tấm bưu thiếp cho lớp 6B; Phong và Vy đều ở đó. Chị bị nghi vì có đá mô phỏng và là nhân viên.
- **Anh Bình**: lời khai “12:15 ở Phòng Động” dựa vào tấm ảnh. Gợi ý công bằng có từ chương 1: Phòng Động có bức tường gương (lời tả gương), chiếc đồng hồ không có số và quay mặt về phía gương (lời tả đồng hồ), trên túi áo anh Bình chỉ có hai lỗ kim nhỏ dù nội quy bắt buộc nhân viên đeo bảng tên (lời tả lúc gặp anh, bảng nội quy), trong ảnh anh lại có đeo; bảng tên nằm dưới ghế chú Hùng từ đầu vụ (phim mở đầu cho thấy nó rơi), và chú Hùng nhớ ra cái áo sơ mi trắng khi được đưa xem nó. Chương 2: lời khai “đánh rơi lúc 11 giờ” bị chính tấm ảnh chụp ở Phòng Động (sau 11:30) bác bỏ; chữ ngược trong ảnh cho thấy đó là ảnh qua gương; soi lại vào gương, đồng hồ chỉ 11:45; Lan nhớ ra lúc 11:45 anh Bình ở lại Phòng Động một mình.
- **Phép tính đồng hồ trong gương** không bắt trẻ tự tính: Phong kêu lên chữ ngược, trẻ tự nghĩ ra đó là ảnh chụp vào gương (câu suy luận), tự mang ảnh tới bức tường gương (Đưa ra…) và đọc giờ trên hình đã lật lại (câu suy luận có hình). Câu hỏi nghe ở đầu vụ (`st_hung_time`) đã cho trẻ làm quen “a quarter past twelve / a quarter to twelve”.
- Con hạc giấy, chị Thu Hà, Vy: hạt giống cho Vụ 8, không liên quan đến viên đá; lời giải thích khi chọn sai đã nói rõ.

## 17. Ghi chú cho người dựng (`data.js`, `story.js`, `art.js`)

- **Hình `st_selfie`** (quan trọng nhất): khung ảnh điện thoại. Anh Bình (kính, sơ mi trắng) cầm điện thoại giơ lên trước mặt (kiểu chụp gương); trên ngực trái **của hình** có bảng tên với chữ **BINH viết ngược** (dùng `<g transform="scale(-1,1)">` quanh chữ, ra HNIB lật gương); phía sau anh là chiếc **đồng hồ đứng không có số** (12 vạch, vạch 12 to nhất), kim ngắn hơi lệch phải vạch 12, **kim dài chỉ sang phải** (vị trí số 3) → trông như 12:15; cạnh đồng hồ là tấm biển “PHONG NHA CAVE” **viết ngược**; nền vách đá tối, thạch nhũ. Không ghi giờ chụp trên ảnh.
- **Hình `st_backwards`**: chính tấm ảnh ấy đã lật lại (cả hình `scale(-1,1)`), nên chữ đọc đúng: BINH, PHONG NHA CAVE; kim dài chỉ sang trái (vị trí số 9), kim ngắn hơi lệch trái vạch 12 → 11:45. Thêm viền gương bạc và một bóng đèn nhỏ màu vàng ở góc (ý tưởng của Phong).
- **Hình `st_namphoto`**: tủ kính, viên đá xanh có đường trắng hình chiếc thuyền nhỏ, sáu vỏ sò, chú Hùng (mũ, ria) đứng bên phải tủ; góc ảnh ghi “12:10”.
- **Hình `st_fake`**: tủ kính, viên đá xanh không có đường trắng, một nhãn nhỏ “MUSEUM SHOP” lật ra cạnh viên đá. Đây là ảnh bìa của vụ trên bản đồ.
- **Hình `st_crane`**: hạc giấy trắng chữ SHOPS mực xanh, sát chân bệ tủ gỗ (dùng lại kiểu vẽ hạc của `cases/bracelet/art.js`).
- **Hình `st_book`**: cuốn sổ mở, các dòng của bảng `st_book`, một tờ giấy nhỏ ghi “STAFF” kẹp bên cạnh.
- **Hình `st_badge`**: bảng tên chữ nhật trắng viền xanh mòng két, chữ “BINH — GUIDE”, kim cài gãy, nằm trên sàn gạch sóng xanh dưới chân ghế gỗ.
- **Hình `st_real`**: viên đá xanh có đường trắng hình chiếc thuyền, giữa những hòn đảo đá xám trên mặt nước xanh.
- **Hình `st_islands`** (chỉ cho thử thách `st_q_islands`): mô hình nhìn từ trên xuống, **đúng 21 hòn đảo** tách rời nhau, dễ đếm (ví dụ 3 hàng × 7, xếp hơi lệch cho tự nhiên); 20 hòn xám, 1 hòn xanh lục sát mép nước; tấm biển nhỏ “20 islands”. Đếm lại kỹ số hòn trong SVG.
- Prop `stone_model` trong phòng vẽ đúng 20 đảo xám và một “hòn đảo” hơi xanh (21, khớp hình `st_islands`); trong phim, item `patch` che hòn xanh cho tới khi cái bóng đặt viên đá vào.
- `st_binh1` (chương 1, Phòng Đồi Cát; đưa thẻ nào anh cũng bảo đang bận) và `st_binh2` (chương 2, Phòng Động; nhận thẻ bảng tên và tấm ảnh) là cùng một người `binh`; tương tự `st_phong1` / `st_phong2`. Hai `thing` dùng `when` theo chương.
- Trong phim mở đầu: không có bước “người ngã”; tấm bảng tên (`badge`) dùng `fall` ngay khi rung hình; viên đá thật `gem` được `take` rồi `put` ở mô hình; viên giả `fake` là `show`. Không chữ nào trong phim chứa “binh”.
- Tiền tố: mọi manh mối, phòng, nhịp (beat), cờ (flag), thử thách đều bắt đầu bằng `st_`. Mã lời khai (`hung_time`, `binh_badge`…) giữ như Vụ 3, không cần tiền tố; chú ý `st_binh_badge` là nhịp, còn `binh_badge` là lời khai.
- Câu “Ten / five thousand dong”: `dong` vào `C.dict`. Các chuỗi ngược `HNIB`, `EVAC` và `STAFF`, `BINH` (chữ in hoa trong lời thoại) vào `C.names` để không bị bắt nghĩa.
- Ms. Mai không cần có beat riêng; cô chỉ có câu idle ở sảnh và lời dẫn.
- Toạ độ ở mục 3 và 6 đã đặt để người không đứng trong đồ đạc: chị Hiền đứng phía trên quầy; ông Toàn bên trái tủ kính (tủ trải x 9.2–10.8); Nam bên phải ghế bảo vệ; Phong (chương 2) trước gương nhưng cách gương một khoảng (y 3.4). Chạy `node tools/choi-thu.js stone …` và xem ảnh để chỉnh.
- Sửa khi dựng: lời khai `hung_time` và `lan_1145` có thêm giờ bằng số (12:15, 11:45) để Bảng điều tra tự xếp chúng vào dòng thời gian (máy chỉ nhận giờ dạng `12:15` hoặc `o'clock`).
- Sửa khi dựng: trước các thử thách `read` không cần bước `doc` riêng (thử thách read đã hiện tài liệu). `C.names` có thêm `H`, `N`, `B` (các chữ cái lẻ trong lời đánh vần tên ngược).
